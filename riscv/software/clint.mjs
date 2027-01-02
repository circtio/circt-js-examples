import { BusDevice, u32 } from './device.mjs';

const msip = 0, cmpLow = 0x4000, cmpHigh = 0x4004, timeLow = 0xbff8, timeHigh = 0xbffc;
const lowMask = 0xffffffffn;

export class Clint extends BusDevice {
  static BASE_ADDR = 0x02000000;

  constructor() {
    super({}, ['irq_software', 'irq_timer']);
    this.resetState();
  }

  resetState() {
    this.msip = 0;
    this.time = 0n;
    this.compare = 0xffffffffffffffffn;
  }

  update({ addr, write_data, mem_write, mem_read, funct3 }, out, rising) {
    const offset = addr - Clint.BASE_ADDR;
    if (rising) {
      this.time = BigInt.asUintN(64, this.time + 1n);
      if (mem_write && funct3 === 2) {
        const word = BigInt(write_data);
        switch (offset) {
          case msip: this.msip = write_data & 1; break;
          case cmpLow: this.compare = (this.compare & ~lowMask) | word; break;
          case cmpHigh: this.compare = (this.compare & lowMask) | word << 32n; break;
          case timeLow: this.time = (this.time & ~lowMask) | word; break;
          case timeHigh: this.time = (this.time & lowMask) | word << 32n; break;
        }
      }
    }

    out.read_data = 0;
    if (mem_read) {
      switch (offset) {
        case msip: out.read_data = this.msip; break;
        case cmpLow: out.read_data = u32(this.compare); break;
        case cmpHigh: out.read_data = u32(this.compare >> 32n); break;
        case timeLow: out.read_data = u32(this.time); break;
        case timeHigh: out.read_data = u32(this.time >> 32n); break;
      }
    }
    out.irq_software = this.msip;
    out.irq_timer = Number(this.time >= this.compare);
  }
}
