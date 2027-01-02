import assert from 'node:assert/strict';
import test from 'node:test';

import { elaborate, exportGraph, openGraph } from '@circt/circt';
import { openColdGraph } from '../import/testbench.mjs';
import { W1, dffe, arbiter } from './index.mjs';

test('W1 contains two SPARC cores and the full hierarchy lowers through CIRCT', () => {
  const graph = elaborate(W1);
  assert.equal(graph.modules.length, 493);
  const s1 = graph.modules.find(m => m.name === 's1_top');
  const cores = s1.items.filter(op => op.op === 'instance' && op.module === 'sparc');
  assert.deepEqual(cores.map(op => op.name), ['sparc_0', 'sparc_1']);
  const { top, text } = exportGraph(graph, 'hw_mlir');
  assert.equal(top, 'W1');
  assert.ok(text.includes('hw.module @W1('));
  assert.ok(text.includes('hw.module @s1_top('));
  assert.ok(text.includes('hw.module @sparc('));
});

test('W1 clears four words of DRAM then fetches both lanes from boot ROM', t => {
  const sim = openColdGraph(elaborate(W1));
  t.after(() => sim.close());
  // Two SPARC NOPs per 64-bit response. Each memory acknowledges a
  // request on the next rising edge, matching the Verilator bench.
  const nopPair = 0x0100000001000000n;
  sim.poke('s0_dat_i', nopPair).poke('s1_dat_i', nopPair);
  const inputs = ['wb_clk_i', 'wb_rst_i', 's0_ack_i', 's1_ack_i'];
  const outputs = ['m0_cyc_i', 'm0_stb_i', 'm0_adr_i', 'm0_we_i', 'm0_sel_i', 'm0_dat_i',
    's0_stb_o', 's1_stb_o'];
  let dram = 0n, rom = 0n;
  const requests = [];
  for (let clock = 0; clock < 216; clock++) {
    const reset = Number(clock < 4);
    const rows = [[0, reset, dram, rom], [1, reset, dram, rom]];
    const [, sample] = sim.batch({ inputs, outputs, rows, commit: true });
    const [cycle, strobe, address, write, select, data] = sample;
    [dram, rom] = sample.slice(6);
    if (cycle && strobe) requests.push([clock, address, write, select, data, dram, rom]);
  }

  // Reference samples at the module's Wishbone master outputs, obtained
  // from the pinned Verilog s1_top with all other inputs held low.
  const expected = [0, 8, 16, 24].map((address, i) => [132 + 2 * i, BigInt(address), 1n, 0xffn, 0n, 1n, 0n]);
  for (let i = 0; i < 4; i++) {
    const address = i < 2 ? 0x800000fff0000020n : 0x800000fff0000028n;
    for (const offset of [0, 1]) {
      expected.push([166 + 16 * i + offset, address, 0n, i % 2 ? 0x0fn : 0xf0n, 0n, 0n, 1n]);
    }
  }
  assert.deepEqual(requests, expected);
});

test('enabled OpenSPARC registers capture and hold unsigned words of varying widths', t => {
  for (const SIZE of [1, 33, 71]) {
    const sim = openGraph(elaborate(dffe, { SIZE }));
    t.after(() => sim.close());
    const word = 1n << BigInt(SIZE - 1);
    sim.poke('se', 0).poke('si', 0).poke('din', word).poke('en', 1);
    assert.equal(sim.peek('q'), null);
    sim.step(1, 'clk');
    assert.equal(sim.peek('q'), word);
    sim.poke('din', 0).poke('en', 0).step(3, 'clk');
    assert.equal(sim.peek('q'), word);
    sim.poke('en', 1).step(1, 'clk');
    assert.equal(sim.peek('q'), 0n);
  }
});

test('Wishbone arbiter holds the grant until the selected master releases the bus', t => {
  const sim = openGraph(elaborate(arbiter));
  t.after(() => sim.close());
  sim.poke('rst', 1).poke('req', 0).step(1, 'clk');
  assert.equal(sim.peek('gnt'), 0n);
  sim.poke('rst', 0);
  for (const [requests, owner] of [[8, 3n], [12, 3n], [4, 2n], [20, 2n], [16, 4n], [2, 1n]]) {
    sim.poke('req', requests).step(1, 'clk');
    assert.equal(sim.peek('gnt'), owner);
  }
});
