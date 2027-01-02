import assert from 'node:assert/strict';
import test from 'node:test';
import { Memory } from './index.mjs';

for (const sparse of [false, true]) {
  test('RAM loads little-endian words and wraps individual bytes, sparse=' + sparse, () => {
    const ram = new Memory({ size: 16, sparse });
    assert.equal(ram.loadProgram([0xaabbccdd, 0xfedcba98n], 14n), ram);
    assert.equal(ram.readByte(15), 0xcc);
    assert.equal(ram.readByte(0), 0xbb);
    assert.equal(ram.readWord(14), 0xaabbccdd);
    assert.equal(ram.readWord(2n), 0xfedcba98);
    assert.deepEqual([0, 1, 2, 3, 4, 5, 6, 7].map(funct3 => ram.readValue(14n, funct3)),
      [0xffffffdd, 0xffffccdd, 0xaabbccdd, 0xaabbccdd, 0xdd, 0xccdd, 0, 0]);
    ram.writeValue(15n, 0n, 5n);
    ram.writeValue(14, -2, 4);
    ram.writeValue(14, 0, 7);
    assert.equal(ram.readWord(14), 0xaa0000fe);
  });
}

test('a full RV32 address space supports large addresses and BigInt data', () => {
  const ram = new Memory({ size: 2 ** 32 });
  ram.writeWord(0x80000000n, 0xfeed000000001234n);
  ram.writeValue(-1n, -1n, 2n);
  assert.equal(ram.readWord(0x80000000), 0x1234);
  assert.equal(ram.readWord(0), 0x00ffffff);
  assert.equal(ram.readValue(0xffffffffn, 1n), 0xffffffff);
  ram.writeByte(0x1ffffffffffffffffn, 0n);
  assert.equal(ram.readWord(-1n), 0xffffff00);
});

test('async reads, pre-write AMO data, edge detection and reset preserve memory', () => {
  const ram = new Memory().loadProgram([11, 22]);
  assert.equal(ram.run({ mem_read: 1n, funct3: 2n }).read_data, 11);
  assert.equal(ram.poke('addr', 4n).propagate().peek('read_data'), 22);
  assert.equal(ram.run({ clk: 1, mem_write: 1, write_data: 33 }).read_data, 22);
  assert.equal(ram.run({ clk: 1, write_data: 44 }).read_data, 33);
  assert.equal(ram.run({ clk: 0, rst: 1 }).read_data, 0);
  ram.run({ clk: 1 });
  assert.equal(ram.run({ rst: 0 }).read_data, 33);
  assert.equal(ram.run({ mem_read: 0 }).read_data, 0);
  assert.throws(() => ram.poke('read_data', 7), /input/);
  assert.throws(() => ram.peek('unknown'), /unknown/i);
  assert.throws(() => ram.poke('clk', 0.5), /integer/i);
});
