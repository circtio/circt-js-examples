import { openBoard } from '../lib/board.mjs';
import { Gameboy } from './hdl/gameboy.mjs';

const signals = [
  'ext_bus_addr',
  'ext_bus_a15',
  'boot_rom_addr',
  'cart_wr',
  'cart_di',
  'debug_pc',
  'debug_ir',
  'debug_acc',
  'debug_b',
  'debug_halt_n',
  'lcd_clkena',
  'lcd_mode',
  'lcd_on',
  'lcd_data_gb',
  'lcd_vsync',
];

/** A DMG test bench with a supplied 256-byte boot image and an unbanked
 * 32 KiB cartridge. The generated CPU drives both memory addresses. */
export class Harness {
  constructor({ boot = [], cartridge = [], library } = {}) {
    this.rom = new Uint8Array(32768);
    this.boot = new Uint8Array(256);
    this.rom.set(cartridge);
    this.boot.set(boot);
    this.ram = new Uint8Array(8192);
    this.board = openBoard(Gameboy, { library });
    this.reset();
  }
  reset() {
    this.board.reset();
    this.cycles = 0;
    this.pins = this.board.run({
      inputs: { reset: 1, clk_sys: 0, speedup: 1, joystick: 0, is_gbc: 0, is_sgb: 0 },
      outputs: signals,
    });
    for (let i = 0; i < 8; ++i) this.tick();
    this.board.poke('reset', 0).evaluate();
    this.cycles = 0;
    return this;
  }
  get pc() {
    return Number(this.pins.debug_pc);
  }
  get a() {
    return Number(this.pins.debug_acc);
  }
  get halted() {
    return this.pins.debug_halt_n === 0n;
  }
  tick() {
    for (const clk_sys of [1, 0]) {
      const { ext_bus_addr, ext_bus_a15, boot_rom_addr, cart_wr, cart_di } = this.pins;
      const offset = Number(ext_bus_addr);
      const bank = ext_bus_a15 ? this.ram : this.rom;
      const address = offset & (bank.length - 1);
      if (cart_wr && ext_bus_a15) this.ram[address] = Number(cart_di);
      const drives = { clk_sys, boot_rom_do: this.boot[Number(boot_rom_addr)], cart_do: bank[address] };
      this.pins = this.board.run({ inputs: drives, commit: true, outputs: signals });
    }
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
