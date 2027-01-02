import { openBoard } from '../lib/board.mjs';
import { Apple2 } from './hdl/apple2.mjs';

const signals = [
  'ram_addr',
  'ram_we',
  'd',
  'pc_debug',
  'opcode_debug',
  'a_debug',
  'x_debug',
  'y_debug',
  'video',
  'speaker',
];

/** External RAM and system ROM share the Apple II data bus. The board
 * selects video and CPU addresses using its own generated clocks. */
export class Harness {
  constructor({ library, rom } = {}) {
    this.memory = new Uint8Array(65536);
    if (rom) this.memory.set(rom, 0xd000);
    this.board = openBoard(Apple2, { library });
    this.reset();
  }
  reset() {
    this.board.reset();
    this.cycles = 0;
    this.pins = this.board.run({
      inputs: { reset: 1, pause: 0, ps2_clk: 1, ps2_data: 1, clk_14m: 0 },
      outputs: signals,
    });
    this.run(14);
    this.board.poke('reset', 0).evaluate();
    this.cycles = 0;
    return this;
  }
  loadProgram(bytes, start = 0xd000) {
    this.memory.set(bytes, start);
    this.memory[0xfffc] = start & 255;
    this.memory[0xfffd] = start >> 8;
    return this.reset();
  }
  get pc() {
    return Number(this.pins.pc_debug);
  }
  get a() {
    return Number(this.pins.a_debug);
  }
  get x() {
    return Number(this.pins.x_debug);
  }
  tick() {
    // Address changes on the falling phase. Settle RAM before the rising
    // edge creates the board's derived Q3 and CPU clock transitions.
    const low = this.board.run({ inputs: { clk_14m: 0 }, outputs: ['ram_addr'], commit: true });
    if (low.ram_addr === null) throw new Error('unknown Apple II memory address');
    const ram_do = this.memory[Number(low.ram_addr)];
    [, this.pins] = this.board.vectors([
      { inputs: { ram_do }, outputs: [] },
      { inputs: { clk_14m: 1 }, outputs: signals, commit: true },
    ]);
    const { ram_addr, ram_we, d } = this.pins;
    if (ram_we && ram_addr < 0xc000n) this.memory[Number(ram_addr)] = Number(d);
    ++this.cycles;
    return this;
  }
  run(cycles) {
    for (let i = 0; i < cycles; ++i) this.tick();
    return this;
  }
  close() {
    this.board.close();
  }
  [Symbol.dispose]() {
    this.close();
  }
}
