import { BusDevice } from './device.mjs';

const data = 0, ier = 1, iir = 2, lcr = 3, mcr = 4, lsr = 5, scratch = 7;

// 16550-style register window with a one-byte receive buffer and TX strobe.
// Addresses are decoded externally. Bit 7 in LCR maps slots 0/1 to the divisor.
export class Uart extends BusDevice {
  static BASE_ADDR = 0x10000000;

  constructor() {
    super({ rx_valid: 1, rx_data: 0xff }, ['irq', 'tx_valid', 'tx_data', 'rx_accept']);
    this.resetState();
  }

  resetState() {
    this.rxByte = this.txByte = 0;
    this.rxReady = this.txPending = false;
    this.ier = this.lcr = this.mcr = this.scratch = 0;
    this.dll = this.dlm = 0;
  }

  #write(offset, byte, dlab, out) {
    switch (offset) {
      case data:
        if (dlab) this.dll = byte;
        else {
          this.txByte = byte;
          this.txPending = true;
          out.tx_valid = 1;
        }
        break;
      case ier:
        if (dlab) this.dlm = byte;
        else {
          if (!(byte & 2)) this.txPending = false;
          else if (!(this.ier & 2)) this.txPending = true;
          this.ier = byte & 15;
        }
        break;
      case iir:
        if (byte & 2) this.rxReady = false;
        break;
      case lcr: this.lcr = byte; break;
      case mcr: this.mcr = byte; break;
      case scratch: this.scratch = byte; break;
    }
  }

  update({ addr, write_data, mem_read, mem_write, funct3, rx_valid, rx_data }, out, rising) {
    const offset = addr & 7;
    const access = funct3 === 0 || funct3 === 4 || funct3 === 2;
    const dlab = this.lcr & 0x80;
    const pop = mem_read && access && offset === data && !dlab && this.rxReady;
    out.tx_valid = out.rx_accept = 0;
    if (rising) {
      if (rx_valid && !this.rxReady) {
        this.rxByte = rx_data;
        this.rxReady = true;
        out.rx_accept = 1;
      }
      if (mem_write && access) this.#write(offset, write_data & 0xff, dlab, out);
      if (pop) this.rxReady = false;
    }

    // Sampling IIR acknowledges a transmit interrupt after reporting it.
    const rxPending = (this.ier & 1) && this.rxReady;
    const interrupt = rxPending ? 4 : this.txPending ? 2 : 1;
    let byte = 0;
    if (mem_read && access) {
      switch (offset) {
        case data: byte = dlab ? this.dll : this.rxByte; break;
        case ier: byte = dlab ? this.dlm : this.ier; break;
        case iir:
          byte = interrupt;
          if (interrupt === 2) this.txPending = false;
          break;
        case lcr: byte = this.lcr; break;
        case mcr: byte = this.mcr; break;
        case lsr: byte = 0x60 | Number(this.rxReady); break;
        case scratch: byte = this.scratch; break;
      }
    }
    out.read_data = funct3 === 0 ? (byte << 24 >> 24) >>> 0 : byte;
    out.tx_data = this.txByte;
    out.irq = Number(interrupt !== 1);
  }
}
