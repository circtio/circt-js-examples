// VirtIO block device for the RV32 example. The guest prepares a split ring,
// notifies queue 0, and the host calls serviceQueues with its physical memory.
import { BusDevice, u32 } from './device.mjs';

const sectorBytes = 512;
const deviceFeatureSel = 0x14, driverFeatures = 0x20, driverFeatureSel = 0x24;
const pageSize = 0x28, queueSel = 0x30, queueMax = 0x34, queueNum = 0x38;
const queueAlign = 0x3c, queuePFN = 0x40, ready = 0x44, notify = 0x50;
const interrupt = 0x60, ack = 0x64, status = 0x70;
const desc = 0x80, driver = 0x90, device = 0xa0;
const driverOK = 4, next = 1;

function read16(mem, addr) {
  return mem.readByte(addr) | mem.readByte(addr + 1) << 8;
}

function read64(mem, addr) {
  return BigInt(mem.readWord(addr)) | BigInt(mem.readWord(addr + 4)) << 32n;
}

export class VirtioBlk extends BusDevice {
  static BASE_ADDR = 0x10001000;
  #disk;
  #max;
  #registers;
  #features;
  #pending;
  #lastAvailable;

  constructor({ diskSize = 8 * 1024 ** 2, queueNumMax = 8 } = {}) {
    super({}, ['irq']);
    if (!Number.isInteger(queueNumMax) || queueNumMax < 1 || queueNumMax > 0xffff) {
      throw new RangeError('Invalid queue size');
    }
    this.#disk = new Uint8Array(diskSize);
    this.#max = queueNumMax;
    this.resetState();
  }

  loadDiskBytes(bytes, offset = 0) {
    let pos = u32(offset);
    for (const byte of bytes) {
      if (pos >= this.#disk.length) break;
      this.#disk[pos++] = u32(byte) & 0xff;
    }
    return this;
  }

  readDiskByte(offset) {
    return this.#disk[u32(offset)] ?? 0;
  }

  resetState() {
    this.#features = [0, 0];
    this.#pending = false;
    this.#lastAvailable = 0;
    // Only listed word offsets accept writes. Other reads return zero.
    this.#registers = {
      [deviceFeatureSel]: 0, [driverFeatureSel]: 0, [pageSize]: 0,
      [queueSel]: 0, [queueNum]: 0, [queueAlign]: 0, [queuePFN]: 0, [ready]: 0,
      [interrupt]: 0, [status]: 0, [desc]: 0, [desc + 4]: 0, [driver]: 0,
      [driver + 4]: 0, [device]: 0, [device + 4]: 0,
    };
  }

  #read(offset) {
    const r = this.#registers;
    switch (offset) {
      case 0: return 0x74726976;
      case 4: case 8: return 2;
      case 12: return 0x554d4551;
      case driverFeatures: return this.#features[r[driverFeatureSel]];
      case queueMax: return r[queueSel] ? 0 : this.#max;
      case queueNum: case ready: return r[queueSel] ? 0 : r[offset];
      case 0x100: return Math.floor(this.#disk.length / sectorBytes);
      default: return r[offset] ?? 0;
    }
  }

  #write(offset, value) {
    const r = this.#registers;
    switch (offset) {
      case deviceFeatureSel: case driverFeatureSel:
        r[offset] = value & 1;
        break;
      case driverFeatures:
        this.#features[r[driverFeatureSel]] = value;
        break;
      case queueSel:
        r[queueSel] = value;
        if (value) this.#lastAvailable = 0;
        break;
      case queueNum:
        r[queueNum] = r[queueSel] ? 0 : Math.min(this.#max, Math.max(1, value & 0xffff));
        break;
      case ready:
        r[ready] = r[queueSel] ? 0 : value & 1;
        if (!r[ready]) this.#lastAvailable = 0;
        break;
      case notify:
        if (!(value & 0xffff)) this.#pending = true;
        break;
      case ack:
        r[interrupt] &= ~(value & 3);
        break;
      case status:
        r[status] = value & 255;
        if (!r[status]) this.resetState();
        break;
      case pageSize: case queueAlign: case queuePFN:
      case desc: case desc + 4: case driver: case driver + 4: case device: case device + 4:
        r[offset] = value;
        break;
    }
  }

  update({ addr, mem_write, mem_read, funct3, write_data }, out, rising) {
    const offset = addr - VirtioBlk.BASE_ADDR;
    if (rising && mem_write && funct3 === 2) this.#write(offset, write_data);
    out.read_data = mem_read && funct3 === 2 ? this.#read(offset) : 0;
    out.irq = this.#registers[interrupt] & 1;
  }

  #layout() {
    const r = this.#registers;
    const count = r[queueNum];
    if (r[queueSel] || !count || !(r[status] & driverOK)) return;
    const address = reg => BigInt(r[reg]) | BigInt(r[reg + 4]) << 32n;
    let table = address(desc), available = address(driver), used = address(device);
    if (r[queuePFN]) {
      // A legacy queue stores the available ring directly after the descriptors
      // and aligns the used ring to the guest's requested boundary.
      table ||= BigInt(r[queuePFN]) * BigInt(r[pageSize] || 4096);
      available ||= table + BigInt(16 * count);
      const align = BigInt(r[queueAlign] || 4096);
      used ||= (available + BigInt(6 + count * 2) + align - 1n) / align * align;
    } else if (!r[ready] || !table || !available || !used) return;
    // The guest programs 64-bit register pairs. The memory bus is RV32.
    return { count, table: u32(table), available: u32(available), used: u32(used) };
  }

  serviceQueues(mem) {
    if (!this.#pending) return false;
    this.#pending = false;
    const layout = this.#layout();
    if (!layout) return false;
    const { available, count } = layout;
    // Bound work even for a corrupt or continuously modified guest ring.
    const limit = Math.max(count * 4, 16);
    let processed = 0;
    while (processed < limit && this.#lastAvailable !== read16(mem, available + 2)) {
      const slot = this.#lastAvailable % count;
      const head = read16(mem, available + 4 + slot * 2);
      this.#request(mem, layout, head);
      this.#lastAvailable = (this.#lastAvailable + 1) & 0xffff;
      processed++;
    }
    this.outputs.irq = this.#registers[interrupt] & 1;
    return processed > 0;
  }

  #request(mem, { table, count, used }, head) {
    const descriptor = index => {
      if (index >= count) return;
      const base = table + 16 * index;
      return {
        addr: mem.readWord(base), length: mem.readWord(base + 8),
        flags: read16(mem, base + 12), next: read16(mem, base + 14),
      };
    };
    const header = descriptor(head);
    if (!(header?.flags & next)) return;
    const data = descriptor(header.next);
    if (!(data?.flags & next)) return;
    const result = descriptor(data.next);
    if (!result) return;
    const type = mem.readWord(header.addr);
    const sector = read64(mem, header.addr + 8);
    const ok = this.#transfer(mem, type, sector, data);
    mem.writeByte(result.addr, ok ? 0 : 1);

    const index = read16(mem, used + 2);
    const entry = used + 4 + (index % count) * 8;
    mem.writeWord(entry, head);
    mem.writeWord(entry + 4, ok ? data.length : 0);
    mem.writeByte(used + 2, (index + 1) & 255);
    mem.writeByte(used + 3, (index + 1) >> 8 & 255);
    this.#registers[interrupt] |= 1;
  }

  #transfer(mem, type, sector, { addr, length }) {
    const offset = sector * BigInt(sectorBytes);
    if (offset >= this.#disk.length) return false;
    const base = Number(offset);
    if (type === 0) {
      for (let i = 0; i < length; i++) mem.writeByte(addr + i, this.#disk[base + i] ?? 0);
    } else if (type === 1) {
      const len = Math.min(length, this.#disk.length - base);
      for (let i = 0; i < len; i++) this.#disk[base + i] = mem.readByte(addr + i);
    } else return false;
    return true;
  }
}
