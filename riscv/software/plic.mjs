import { BusDevice } from './device.mjs';

const priority1 = 4, priority10 = 0x28, pending = 0x1000;
const enable = 0x2000, threshold = 0x200000, claim = 0x200004;
const sources = (1 << 1) | (1 << 10);

// One interrupt context. Supervisor and machine register windows alias it.
function register(addr) {
  const offset = addr - Plic.BASE_ADDR;
  switch (offset) {
    case 0x2080: return enable;
    case 0x201000: return threshold;
    case 0x201004: return claim;
    default: return offset;
  }
}

export class Plic extends BusDevice {
  static BASE_ADDR = 0x0c000000;

  constructor() {
    super({ source1: 1, source10: 1 }, ['irq_external']);
    this.resetState();
  }

  resetState() {
    this.pending = this.enable = this.threshold = this.inService = 0;
    this.priority1 = this.priority10 = 0;
  }

  #select() {
    if (this.inService) return 0;
    const ready = this.pending & this.enable;
    const first = (ready & (1 << 1)) && this.priority1 > this.threshold;
    const tenth = (ready & (1 << 10)) && this.priority10 > this.threshold;
    if (tenth && (!first || this.priority10 > this.priority1)) return 10;
    return first ? 1 : 0;
  }

  update({ source1, source10, addr, write_data, mem_read, mem_write, funct3 }, out, rising) {
    const offset = register(addr);
    const granted = this.#select();
    if (rising) {
      this.pending |= source1 << 1 | source10 << 10;
      if (mem_write && funct3 === 2) {
        switch (offset) {
          case priority1: this.priority1 = write_data & 7; break;
          case priority10: this.priority10 = write_data & 7; break;
          case enable: this.enable = write_data & sources; break;
          case threshold: this.threshold = write_data & 7; break;
          case claim:
            if ((write_data & 0x3ff) === this.inService) this.inService = 0;
            break;
        }
      }
      if (mem_read && offset === claim) {
        const id = this.#select();
        if (id) {
          this.inService = id;
          this.pending &= ~(1 << id);
        }
      }
    }

    out.read_data = 0;
    if (mem_read) {
      switch (offset) {
        case priority1: out.read_data = this.priority1; break;
        case priority10: out.read_data = this.priority10; break;
        case pending: out.read_data = this.pending; break;
        case enable: out.read_data = this.enable; break;
        case threshold: out.read_data = this.threshold; break;
        case claim: out.read_data = granted || this.#select(); break;
      }
    }
    out.irq_external = Number(this.#select() !== 0);
  }
}
