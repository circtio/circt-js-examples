import assert from 'node:assert/strict';
import test from 'node:test';
import { Harness } from '../riscv/index.mjs';

const program = [
  'li t0, 4',
  'li t1, 0',
  'sum: add t1, t1, t0',
  'addi t0, t0, -1',
  'bne t0, zero, sum',
  'sw t1, 64(zero)',
  'lw t2, 64(zero)',
  'addi a0, t2, 32',
  'sw a0, 68(zero)',
  'done: j done',
].join('\n');

for (const pipeline of [false, true]) {
  test(
    (pipeline ? 'pipelined' : 'single-cycle') +
      ' RISC-V executes a dependency chain, branches and load-use hazard',
    () => {
      const board = new Harness({ pipeline });
      try {
        board.loadProgram(program).run(56);
        assert.equal(board.readReg(0), 0n);
        assert.equal(board.readReg(5), 0n);
        assert.equal(board.readReg(6), 10n);
        assert.equal(board.data.readWord(64), 10);
        assert.equal(board.readReg(7), 10n);
        assert.equal(board.readReg(10), 42n);
        assert.equal(board.data.readWord(68), 42);
        assert.throws(() => board.writeReg(0, 15n), RangeError);
        board.writeReg(11, -1n);
        assert.equal(board.readReg(11), 0xffff_ffffn);
      } finally {
        board.close();
      }
    }
  );
}
