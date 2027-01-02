import { elaborate, openGraph } from '@circt/circt';
import { CPU } from './hdl/cpu.mjs';
import { Memory } from './hdl/memory.mjs';
import { assemble } from './assembler.mjs';

const bus = ['addr', 'rw', 'data_out'];
const samples = ['reg_a', 'reg_x', 'reg_y', 'reg_sp', 'reg_pc', 'reg_p', 'opcode', 'state', 'halted'];

/** The hardware memory supplies combinational reads. As in the Ruby harness,
 * the host commits RAM stores on a rising edge and ignores stores to ROM. */
export class Harness {
  constructor({ library } = {}) {
    this.cpu = openGraph(elaborate(CPU), { library });
    this.memory = openGraph(elaborate(Memory), { library, memories: { ram: 0, rom: 0 } });
    this.reset();
  }

  readMemory(address) {
    return Number(this.memory.readMemory(address & 0x8000 ? 'rom' : 'ram', address & 0x7fff)[0]);
  }

  writeMemory(address, value) {
    this.memory.writeMemory(address & 0x8000 ? 'rom' : 'ram', [value], address & 0x7fff);
  }

  loadProgram(bytes, address = 0x8000) {
    if (!Number.isInteger(address) || address < 0 || address + bytes.length > 65536) {
      throw new RangeError('6502 program outside the address space');
    }
    const ramSize = Math.max(0, 0x8000 - address);
    if (ramSize) this.memory.writeMemory('ram', bytes.slice(0, ramSize), address);
    if (bytes.length > ramSize)
      this.memory.writeMemory('rom', bytes.slice(ramSize), Math.max(0, address - 0x8000));
    this.memory.writeMemory('rom', [address & 255, address >> 8], 0x7ffc);
    return this.reset();
  }

  assembleAndLoad(source, address = 0x8000) {
    const bytes = assemble(source, { origin: address });
    this.loadProgram(bytes, address);
    return bytes;
  }

  get pc() {
    return Number(this.pins.reg_pc);
  }
  get a() {
    return Number(this.pins.reg_a);
  }
  get x() {
    return Number(this.pins.reg_x);
  }
  get y() {
    return Number(this.pins.reg_y);
  }
  get sp() {
    return Number(this.pins.reg_sp);
  }
  get status() {
    return Number(this.pins.reg_p);
  }
  get halted() {
    return this.pins.halted === 1n;
  }

  reset() {
    this.cycles = 0;
    this.cpu.reset();
    this.tick({ rst: 1 });
    for (let i = 0; i < 5; ++i) this.tick();
    const target = this.readMemory(0xfffc) | (this.readMemory(0xfffd) << 8);
    this.cpu.run({
      inputs: { clk: 0, ext_pc_load_data: target, ext_pc_load_en: 1 },
      commit: true,
      outputs: [],
    });
    this.pins = this.cpu.run({
      inputs: { clk: 1, data_in: this.readMemory(target) },
      commit: true,
      outputs: samples,
    });
    ++this.cycles;
    return this;
  }

  tick({ rst = 0, rdy = 1, irq = 1, nmi = 1 } = {}) {
    const { addr, rw, data_out } = this.cpu.run({
      inputs: { clk: 0, rst, rdy, irq, nmi, ext_pc_load_en: 0 },
      outputs: bus,
      commit: true,
    });
    const { data_out: dataIn } = this.memory.run({
      inputs: { clk: 0, addr, rw, cs: 1, data_in: data_out },
      outputs: ['data_out'],
      commit: true,
    });
    this.pins = this.cpu.run({ inputs: { clk: 1, data_in: dataIn }, outputs: samples, commit: true });
    if (rw === 0n && addr !== null && addr < 0x8000n) this.writeMemory(Number(addr), data_out);
    this.memory.run({ inputs: { clk: 1 }, outputs: [], commit: true });
    ++this.cycles;
    return this;
  }

  step() {
    if (this.halted) return 0;
    for (let i = 1; i <= 20; ++i) {
      const previous = this.pins.state;
      this.tick();
      if (this.halted || (previous !== 1n && this.pins.state === 1n)) return i;
    }
    throw new Error('6502 did not return to fetch');
  }
  run(instructions = 1000) {
    let count = 0;
    while (count < instructions && !this.halted) {
      this.step();
      ++count;
    }
    return count;
  }
  close() {
    this.cpu.close();
    this.memory.close();
  }
  [Symbol.dispose]() {
    this.close();
  }
}
