import { elaborate, openGraph } from '@circt/circt';
import { CPU } from './hdl/cpu.mjs';
import { PipelineCPU } from './hdl/pipelined-cpu.mjs';
import { Memory, assemble } from './software/index.mjs';

const bus = ['data_addr', 'data_funct3', 'data_we', 'data_re', 'data_wdata'];
const status = ['inst_addr', 'debug_pc', 'debug_inst'];

/** Harvard memories for both RV32 implementations. The CPU, including
 * forwarding, interlocks, branches and register state, runs in the graph. */
export class Harness {
  constructor({ pipeline = false, library, instructions = new Memory(), data = new Memory() } = {}) {
    this.instructions = instructions;
    this.data = data;
    const graph = elaborate(pipeline ? PipelineCPU : CPU);
    this.cpu = openGraph(graph, {
      library,
      memories: {
        'regfile.regs': 0,
        'fp_regfile.regs': 0,
        'vregfile.regs': 0,
        'csrfile.csrs': 0,
      },
    });
    this.reset();
  }

  reset() {
    this.cpu.reset();
    this.cpu.poke('rst', 1).step(1, 'clk');
    this.pins = this.cpu.run({ inputs: { rst: 0 }, outputs: status });
    this.cycles = 0;
    return this;
  }
  get pc() {
    return Number(this.pins.debug_pc);
  }
  loadProgram(words, address = 0) {
    this.instructions.loadProgram(
      typeof words === 'string' ? assemble(words, { origin: address }) : words,
      address
    );
    return this;
  }
  readReg(index) {
    if (!Number.isInteger(index) || index < 0 || index > 31)
      throw new RangeError('register must be x0 through x31');
    return this.cpu.run({ inputs: { debug_reg_addr: index }, outputs: ['debug_reg_data'] }).debug_reg_data;
  }
  writeReg(index, value) {
    if (!Number.isInteger(index) || index < 1 || index > 31)
      throw new RangeError('register must be x1 through x31');
    this.cpu.writeMemory('regfile.regs', [value], index);
    return this;
  }

  tick() {
    const address = this.pins.inst_addr;
    if (address === null) throw new Error('unknown instruction address at cycle ' + this.cycles);
    const inst_data = this.instructions.readWord(address);
    const d = this.cpu.run({ inputs: { clk: 0, inst_data }, outputs: bus, commit: true });
    const data_rdata = d.data_re ? this.data.readValue(d.data_addr, d.data_funct3) : 0;
    if (d.data_re && d.data_we) {
      Object.assign(d, this.cpu.run({ inputs: { data_rdata }, outputs: bus }));
    }
    this.pins = this.cpu.run({ inputs: { clk: 1, data_rdata }, outputs: status, commit: true });
    if (d.data_we) this.data.writeValue(d.data_addr, d.data_wdata, d.data_funct3);
    ++this.cycles;
    return this;
  }
  run(cycles) {
    if (!Number.isSafeInteger(cycles) || cycles < 0) throw new RangeError('invalid cycle count');
    for (let i = 0; i < cycles; ++i) this.tick();
    return this;
  }
  close() {
    this.cpu.close();
  }
  [Symbol.dispose]() {
    this.close();
  }
}
