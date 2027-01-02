import test from 'node:test';
import assert from 'node:assert/strict';
import { Harness as Apple2 } from '../apple2/index.mjs';
import { Harness as GameBoy } from '../gameboy/index.mjs';
import { assemble } from '../mos6502/index.mjs';

test('Apple II fetches its reset vector, executes ROM code and writes RAM through the clocked bus', (t) => {
  const apple = new Apple2();
  t.after(() => apple.close());
  const program = assemble('LDA #42\nSTA $2000\nLDX #12\nhere: JMP here', { origin: 0xd000 });
  apple.loadProgram(program).run(120);
  assert.equal(apple.pc, 0xd005);
  assert.equal(apple.a, 42);
  assert.equal(apple.memory[0x2000], 42);
  apple.run(120);
  assert.equal(apple.x, 12);
  assert.equal(apple.pins.opcode_debug, 0x4cn);
  assert.equal(apple.pc, 0xd007);
  apple.memory[0x2000] = 0;
  apple.reset().run(240);
  assert.equal(apple.memory[0x2000], 42);
});

test('Game Boy switches from boot ROM to a cartridge, enables LCD, executes and halts while video advances', (t) => {
  // JP $00fc, LD A,1, LDH ($50),A. The final instruction unmaps the boot ROM.
  const boot = new Uint8Array(256);
  boot.set([0xc3, 0xfc, 0x00]);
  boot.set([0x3e, 1, 0xe0, 0x50], 0xfc);
  // LD A,$91, LDH ($40),A, LD A,42, LD B,A, INC A, HALT.
  const cartridge = new Uint8Array(32768);
  cartridge.set([0x3e, 0x91, 0xe0, 0x40, 0x3e, 42, 0x47, 0x3c, 0x76, 0], 0x100);
  const gb = new GameBoy({ boot, cartridge });
  t.after(() => gb.close());
  const bootEnabled = () => gb.board.peek('gb_core.boot_rom_enabled');
  const scanline = () => gb.board.peek('gb_core.video_unit.v_cnt');
  assert.equal(bootEnabled(), 1n);
  gb.run(128);
  assert.equal(bootEnabled(), 0n);
  assert.equal(gb.halted, true);
  assert.equal(gb.pc, 0x109);
  assert.equal(gb.pins.debug_b, 42n);
  assert.equal(gb.a, 43);
  assert.equal(gb.pins.lcd_on, 1n);
  assert.equal(scanline(), 0n);
  gb.run(456);
  assert.equal(scanline(), 1n);
  gb.run(456);
  assert.equal(scanline(), 2n);
  assert.equal(gb.pc, 0x109);
  gb.reset();
  assert.equal(bootEnabled(), 1n);
});
