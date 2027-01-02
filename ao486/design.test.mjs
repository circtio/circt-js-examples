import assert from 'node:assert/strict';
import test from 'node:test';

import { elaborate, exportGraph, openGraph } from '@circt/circt';
import { openColdGraph } from '../import/testbench.mjs';
import { ao486, simpleMult } from './index.mjs';

test('all 54 ao486 modules elaborate and lower through CIRCT', () => {
  const graph = elaborate(ao486);
  assert.equal(graph.modules.length, 54);
  const { top, text } = exportGraph(graph, 'hw_mlir');
  assert.equal(top, 'ao486');
  assert.ok(text.includes('hw.module @ao486('));
  assert.ok(/\bhw\.module @simple_mult\b/.test(text));
});

test('the full CPU fetches from 0xffff0 and executes MOV AL,42h then OUT E9h,AL', t => {
  const sim = openColdGraph(elaborate(ao486));
  t.after(() => sim.close());
  sim.poke('a20_enable', 1).poke('cache_disable', 1);
  sim.step(3, 'clk');
  assert.equal(sim.peek('avm_read'), 0n);
  // The instruction cache first walks its invalidation counter.
  sim.poke('rst_n', 1).step(130, 'clk');
  assert.equal(sim.peek('avm_read'), 1n);
  assert.equal(sim.peek('avm_address') * 4n, 0xfffe0n);
  assert.equal(sim.peek('avm_burstcount'), 8n);

  const pending = [];
  for (let n = 0; n < 64; n++) {
    if (sim.peek('io_write_do') === 1n) {
      assert.equal(sim.peek('io_write_address'), 0xe9n);
      assert.equal(sim.peek('io_write_length'), 1n);
      assert.equal(sim.peek('io_write_data'), 0x42n);
      return;
    }
    const word = pending.shift();
    if (sim.peek('avm_read') === 1n) {
      const start = Number(sim.peek('avm_address')) * 4;
      const count = Number(sim.peek('avm_burstcount'));
      for (let i = 0; i < count; i++) {
        // Little-endian x86 code at the reset vector. Other bytes are HLT.
        pending.push(start + i * 4 === 0xffff0 ? 0xe9e642b0 : 0xf4f4f4f4);
      }
    }
    sim.poke('avm_readdatavalid', word === undefined ? 0 : 1);
    sim.poke('avm_readdata', word ?? 0).step(1, 'clk');
  }
  assert.fail('No port write after reset-vector fetch');
});

test('signed multiplier reports the unknown startup and two-clock pipeline at different widths', t => {
  for (const [widtha, widthb] of [[4, 4], [7, 13], [33, 33]]) {
    const widthp = widtha + widthb;
    const sim = openGraph(elaborate(simpleMult, { widtha, widthb, widthp }));
    t.after(() => sim.close());
    const a = -(1n << BigInt(widtha - 1)) + 1n;
    const b = (1n << BigInt(widthb - 1)) - 1n;
    sim.poke('a', BigInt.asUintN(widtha, a)).poke('b', b);
    assert.equal(sim.peek('out'), null);
    sim.step(1, 'clk');
    assert.equal(sim.peek('out'), null);
    sim.poke('a', 3).poke('b', 4).step(1, 'clk');
    assert.equal(sim.peek('out'), BigInt.asUintN(widthp, a * b));
    sim.step(1, 'clk');
    assert.equal(sim.peek('out'), 12n);
  }
});
