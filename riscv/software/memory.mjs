import { BusDevice, u32 } from './device.mjs';

// Byte-addressed RV32 memory. Reads are asynchronous, writes happen on rising edges.
export class Memory extends BusDevice {
  #mask;
  #bytes;
  #sparse;

  constructor({ size = 65536, sparse = size > 2 ** 20 } = {}) {
    super();
    if (!Number.isInteger(size) || size < 1 || size > 2 ** 32 || (size & (size - 1))) {
      throw new RangeError('Memory size must be a power of two from 1 to 2**32 bytes');
    }
    this.#mask = size - 1;
    this.#sparse = sparse;
    this.#bytes = sparse ? new Map() : new Uint8Array(size);
  }

  readByte(addr) {
    const index = (u32(addr) & this.#mask) >>> 0;
    return this.#sparse ? this.#bytes.get(index) ?? 0 : this.#bytes[index];
  }

  writeByte(addr, data) {
    const index = (u32(addr) & this.#mask) >>> 0;
    const byte = u32(data) & 255;
    if (!this.#sparse) this.#bytes[index] = byte;
    else if (byte) this.#bytes.set(index, byte);
    else this.#bytes.delete(index);
  }

  readWord(addr) {
    const a = u32(addr);
    return (this.readByte(a) | this.readByte(a + 1) << 8 |
      this.readByte(a + 2) << 16 | this.readByte(a + 3) << 24) >>> 0;
  }

  writeWord(addr, data) {
    const a = u32(addr), word = u32(data);
    for (let i = 0; i < 4; i++) this.writeByte(a + i, word >>> (8 * i));
  }

  readValue(addr, funct3) {
    const a = u32(addr);
    switch (u32(funct3)) {
      case 0: return (this.readByte(a) << 24 >> 24) >>> 0;
      case 1: return ((this.readByte(a) | this.readByte(a + 1) << 8) << 16 >> 16) >>> 0;
      case 2: case 3: return this.readWord(a);
      case 4: return this.readByte(a);
      case 5: return this.readByte(a) | this.readByte(a + 1) << 8;
      default: return 0;
    }
  }

  writeValue(addr, data, funct3) {
    const a = u32(addr), word = u32(data);
    switch (u32(funct3)) {
      case 0: case 4:
        this.writeByte(a, word);
        break;
      case 1: case 5:
        this.writeByte(a, word);
        this.writeByte(a + 1, word >>> 8);
        break;
      case 2: case 3:
        this.writeWord(a, word);
    }
  }

  loadProgram(words, startAddr = 0) {
    let addr = u32(startAddr);
    for (const word of words) {
      this.writeWord(addr, word);
      addr += 4;
    }
    return this;
  }

  update({ addr, write_data, mem_read, mem_write, funct3 }, out, rising) {
    // An atomic read-modify-write returns the data from before the write.
    out.read_data = mem_read ? this.readValue(addr, funct3) : 0;
    if (rising && mem_write) this.writeValue(addr, write_data, funct3);
  }
}
