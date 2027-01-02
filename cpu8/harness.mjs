import { elaborate, openGraph } from '@circt/circt';
import { CPU } from './hdl/cpu.mjs';

const FETCH = 1n;
const outputs = [
  'mem_addr',
  'mem_write_en',
  'mem_data_out',
  'pc_out',
  'acc_out',
  'sp_out',
  'halted',
  'state_out',
  'zero_flag_out',
];

/** Byte-addressed RAM outside the educational processor. Every instruction
 * goes through the generated controller, ALU and program counter. */
export class Harness {
  constructor({ memoryContents = [], library } = {}) {
    this.memory = new Uint8Array(65536);
    this.loadProgram(memoryContents);
    this.cpu = openGraph(elaborate(CPU), { library });
    this.reset();
  }

  loadProgram(bytes, start = 0) {
    this.memory.set(bytes, start);
    return this;
  }
  readMemory(address) {
    return this.memory[address & 0xffff];
  }
  writeMemory(address, data) {
    this.memory[address & 0xffff] = data;
  }

  reset() {
    this.cpu.reset();
    this.cpu.poke('rst', 1).step(1, 'clk');
    this.pins = this.cpu.run({ inputs: { rst: 0 }, outputs });
    this.cycles = 0;
    return this;
  }
  get state() {
    return Number(this.pins.state_out);
  }
  get pc() {
    return Number(this.pins.pc_out);
  }
  get acc() {
    return Number(this.pins.acc_out);
  }
  get sp() {
    return Number(this.pins.sp_out);
  }
  get zero() {
    return this.pins.zero_flag_out === 1n;
  }
  get halted() {
    return this.pins.halted === 1n;
  }

  tick() {
    const address = Number(this.pins.mem_addr);
    if (this.pins.mem_write_en === 1n) this.writeMemory(address, Number(this.pins.mem_data_out));
    const [, next] = this.cpu.vectors([
      { inputs: { clk: 0, mem_data_in: this.readMemory(address) }, commit: true, outputs: [] },
      { inputs: { clk: 1 }, commit: true, outputs },
    ]);
    this.pins = next;
    ++this.cycles;
    return this;
  }

  step() {
    if (this.halted) return 0;
    const start = this.cycles;
    let fetching = this.pins.state_out === FETCH;
    while (this.cycles - start < 100) {
      const previous = this.pins.state_out;
      this.tick();
      if (this.halted) break;
      if (this.pins.state_out !== FETCH) continue;
      if (fetching && previous !== FETCH) break;
      fetching = true;
    }
    if (this.cycles - start === 100) throw new Error('CPU8 did not return to fetch');
    return this.cycles - start;
  }

  run(maxCycles = 10_000) {
    const start = this.cycles;
    while (!this.halted && this.cycles - start < maxCycles) this.tick();
    return this.cycles - start;
  }
  close() {
    this.cpu.close();
  }
  [Symbol.dispose]() {
    this.close();
  }
}
