import assert from 'node:assert/strict';
import test from 'node:test';
import { Harness as CPU8 } from '../cpu8/index.mjs';
import { Harness as MOS6502, assemble } from '../mos6502/index.mjs';
import { instructions } from '../mos6502/instructions.mjs';

test('CPU8 loads the immediate, fetches the next instruction, and halts', () => {
  for (const value of [0, 5, 42, 255]) {
    const board = new CPU8({ memoryContents: [0xa0, value, 0xf0] });
    try {
      assert.ok(board.step() > 0);
      assert.equal(board.acc, value);
      assert.equal(board.halted, false);
      board.step();
      assert.equal(board.halted, true);
      assert.equal(board.run(), 0);
      board.reset().run(20);
      assert.equal(board.acc, value);
      assert.equal(board.halted, true);
    } finally {
      board.close();
    }
  }
});

test('6502 assembler shares all 151 hardware decoder entries', () => {
  const forms = {
    imp: '',
    acc: 'A',
    imm: '#$2a',
    abs: '$1234',
    absx: '$1234,x',
    absy: '$1234,y',
    zp: '$20',
    zpx: '$20,x',
    zpy: '$20,y',
    ind: '($1234)',
    indx: '($34,x)',
    indy: '($34),y',
    rel: '*',
  };
  assert.equal(new Set(instructions.map((r) => r[0])).size, 151);
  for (const [opcode, mnemonic, mode, size] of instructions) {
    const code = assemble(mnemonic + ' ' + forms[mode]);
    assert.equal(code.length, size, mnemonic + ' ' + mode);
    assert.equal(code[0], opcode, mnemonic + ' ' + mode);
  }
  const source = 'counter = $20\nstart: INC counter\nBNE start\n.word start\n.byte "a;b", %11, <start, >start';
  assert.deepEqual([...assemble(source)], [0xe6, 0x20, 0xd0, 0xfc, 0, 0x80, 97, 59, 98, 3, 0, 0x80]);
  assert.throws(() => assemble('BNE $7000'), /branch target/);
  assert.throws(() => assemble('JMP missing'), /unknown label/);
});

test('6502 matches the Ruby LDA, STA, INX and NOP trace including cycle counts', () => {
  const board = new MOS6502();
  try {
    board.assembleAndLoad('LDA #42\nSTA $2000\nINX\nNOP');
    const trace = Array.from({ length: 4 }, () => {
      board.step();
      return [board.pc, board.a, board.x, board.readMemory(0x2000), board.cycles];
    });
    assert.deepEqual(trace, [
      [0x8002, 42, 0, 0, 11],
      [0x8005, 42, 0, 42, 16],
      [0x8006, 42, 1, 42, 19],
      [0x8007, 42, 1, 42, 22],
    ]);
  } finally {
    board.close();
  }
});
