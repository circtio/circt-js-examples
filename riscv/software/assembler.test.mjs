import assert from 'node:assert/strict';
import test from 'node:test';
import { Assembler as A, assemble, Memory } from './index.mjs';

test('forward and backward labels use byte offsets including multiword li expansion', () => {
  const source = [
    'li t0, 3',
    'loop: beqz t0, done  # skip both halves of li',
    '  li t1, 0x1234fffe',
    '  addi t0, t0, -1',
    '  j loop',
    'done:',
    '  sw t1, -4(sp)',
    '  lbu a0, -2(sp)',
    '  ret',
  ].join('\n');
  const words = assemble(source, { origin: 0x80000000 });
  assert.deepEqual(words, [
    0x00300293, 0x00028a63, 0x12350337, 0xffe30313, 0xfff28293,
    0xff1ff06f, 0xfe612e23, 0xffe14503, 0x00008067,
  ]);
  assert.deepEqual(new A().assemble(source), words);
  const ram = new Memory().loadProgram(words);
  assert.equal(ram.readWord(4), A.beq(5, 0, 20));
  assert.equal(ram.readWord(24), A.sw(6, 2, -4));
  assert.equal(ram.readWord(28), A.lbu(10, 2, -2));
});

test('RV32 instruction forms match reference encodings and ABI register names', () => {
  const words = A.assemble([
    'lui fp, 0xfff80', 'auipc a1, 0x12345', 'srai a1, s0, 31',
    'add x10, zero, x8', 'mulhu t0, t1, t2', 'jal ra, -8', 'jalr zero, 4(ra)',
    'bltu x2, x3, -8', 'fence', 'fence.i', 'csrrwi x3, 0x300, 5', 'ecall', 'ebreak',
  ].join('\n'));
  assert.deepEqual(words, [
    0xfff80437, 0x12345597, 0x41f45593, 0x00800533, 0x027332b3, 0xff9ff0ef, 0x00408067,
    0xfe316ce3, 0x0ff0000f, 0x0000100f, 0x3002d1f3, 0x00000073, 0x00100073,
  ]);
  assert.equal(A.addi(1, 0, -1), 0xfff00093);
  assert.equal(A.lw(2, 3, -4), 0xffc1a103);
  assert.equal(A.li(1, -2048), 0x80000093);
  assert.deepEqual(A.li(1, 0xffffffffn), [0x000000b7, 0xfff08093]);
  assert.deepEqual(assemble('jal finish\nnop\nfinish: jalr zero,ra,0'),
    [A.jal(1, 8), A.nop(), A.ret()]);
});

test('assembler reports invalid input with line numbers and rejects silent truncation', () => {
  for (const [line, error] of [
    ['j missing', /line 2.*label.*missing/i], ['here: nop', /line 2.*duplicate/i],
    ['junk', /line 2.*instruction/i], ['mv a0, x32', /line 2.*register/i],
    ['lw a1', /line 2.*operand/i], ['addi a1,a2,2048', /line 2.*immediate/i],
    ['beq a1,a2,3', /line 2.*offset/i], ['j 1048576', /line 2.*offset/i],
  ]) assert.throws(() => assemble('here: nop\n' + line), error);
  assert.throws(() => A.slli(1, 1, 32), /shift/i);
  assert.throws(() => A.bne(0, 1, -4098), /offset/i);
});
