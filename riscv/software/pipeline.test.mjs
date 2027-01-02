import assert from 'node:assert/strict';
import test from 'node:test';
import { elaborate, openGraph } from '@circt/circt';
import { Harness, PipelineCPU } from '../index.mjs';
import { assemble } from './index.mjs';

test('PipelinedCPU program forwards a store, stalls on a load and flushes the wrong path', t => {
  const machine = new Harness({ pipeline: true });
  t.after(() => machine.close());
  machine.loadProgram([
    'li x1, 40', 'addi x2, x1, 2', 'sw x2, 128(zero)', 'lw x10, 128(zero)',
    'addi x11, x10, 1', 'bne x11, x10, taken', 'li x2, 99',
    'taken: add x11, x11, x2', 'stop: j stop', 'nop', 'nop'
  ].join('\n')).reset();

  // PC and instruction in decode after each legacy PipelinedCPU.clock_cycle.
  const expected = [
    [4, 0x02800093n], [8, 0x00208113n], [12, 0x08202023n], [16, 0x08002503n],
    [20, 0x00150593n], [20, 0x00150593n], [24, 0x00a59463n], [28, 0x06300113n],
    [28, 0n], [32, 0x002585b3n], [36, 0x6fn], [40, 0x13n], [32, 0n],
    [36, 0x6fn], [40, 0x13n], [32, 0n], [36, 0x6fn], [40, 0x13n], [32, 0n], [36, 0x6fn]
  ];
  for (const [i, [pc, instruction]] of expected.entries()) {
    machine.tick();
    const cycle = i + 1;
    const x11 = cycle < 10 ? 0n : cycle < 14 ? 43n : 85n;
    assert.deepEqual([
      machine.pc, machine.pins.debug_inst, machine.readReg(1), machine.readReg(2),
      machine.readReg(10), machine.readReg(11), machine.data.readWord(128)
    ], [
      pc, instruction, cycle < 5 ? 0n : 40n, cycle < 6 ? 0n : 42n,
      cycle < 8 ? 0n : 42n, x11, cycle < 6 ? 0 : 42
    ], 'cycle ' + cycle);
  }
});

test('PipelinedDatapath accepts external instruction and data buses across a load-use hazard', t => {
  const cpu = openGraph(elaborate(PipelineCPU), {
    memories: { 'regfile.regs': 0, 'fp_regfile.regs': 0, 'vregfile.regs': 0, 'csrfile.csrs': 0 }
  });
  t.after(() => cpu.close());
  const words = assemble('lw x1, 64(zero)\naddi x2, x1, -1\nsw x2, 68(zero)\nstop: j stop\nnop\nnop');
  cpu.poke('rst', 1).step(1, 'clk');
  let { inst_addr } = cpu.run({ inputs: { rst: 0 }, outputs: ['inst_addr'] });

  // The standalone Ruby PipelinedDatapath holds the fetch address on cycle 3.
  const fetches = [0, 4, 8, 8, 12, 16, 20, 12, 16, 20, 12, 16, 20, 12];
  for (const [i, address] of fetches.entries()) {
    const cycle = i + 1;
    assert.equal(inst_addr, BigInt(address), 'fetch on cycle ' + cycle);
    const bus = cpu.run({
      inputs: { clk: 0, inst_data: words[address / 4] }, commit: true,
      outputs: ['data_re', 'data_we', 'data_addr', 'data_wdata', 'data_funct3']
    });
    assert.equal(bus.data_re, cycle === 4 ? 1n : 0n);
    assert.equal(bus.data_we, cycle === 7 ? 1n : 0n);
    if (bus.data_re) assert.deepEqual([bus.data_addr, bus.data_funct3], [64n, 2n]);
    if (bus.data_we) assert.deepEqual([bus.data_addr, bus.data_funct3, bus.data_wdata], [68n, 2n, 42n]);

    const pins = cpu.run({
      inputs: { clk: 1, data_rdata: bus.data_re ? 43 : 0 }, commit: true,
      outputs: ['inst_addr', 'debug_pc', 'debug_x1', 'debug_x2']
    });
    inst_addr = pins.inst_addr;
    assert.equal(pins.debug_pc, inst_addr);
    assert.equal(pins.debug_x1, cycle < 5 ? 0n : 43n);
    assert.equal(pins.debug_x2, cycle < 7 ? 0n : 42n);
  }
});
