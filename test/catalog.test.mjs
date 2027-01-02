import assert from 'node:assert/strict';
import test from 'node:test';
import { elaborate, openGraph } from '@circt/circt';
import { openBoard } from '../lib/board.mjs';
import { catalog, definitions, variants } from './catalog.mjs';

test('the board harnesses reproduce Ruby power-on state before any reset pulse', () => {
  for (const [device, expected] of [
    [catalog.cpu8.CPU, { sp_out: 255n }],
    [catalog.mos6502.CPU, { reg_sp: 253n, reg_p: 36n, reg_pc: 65532n }],
    [catalog.apple2.Apple2, { vbl: 1n, ram_addr: 6112n, opcode_debug: 76n }],
    [catalog.gameboy.Gameboy, { debug_m_cycle: 1n, debug_t_state: 1n, cart_rd: 0n }],
    [catalog.riscv.PrivModeReg, { mode: 3n }],
  ]) {
    const sim = openBoard(device);
    try {
      const outputs = Object.keys(expected);
      assert.deepEqual(sim.run({ outputs }), expected, device.name);
      sim.reset();
      assert.deepEqual(sim.run({ outputs }), expected, device.name);
    } finally {
      sim.close();
    }
  }
});

test('every handwritten hardware generator and each alternate configuration elaborates and settles', () => {
  assert.equal(new Set(definitions.map((def) => def.name)).size, 86);
  for (const [definition, params] of [...definitions.map((d) => [d]), ...variants]) {
    const graph = elaborate(definition, params);
    assert.equal(graph.format, 'circt.construction.v2');
    assert.equal(graph.top, definition.name);
    for (const module of graph.modules) {
      assert.ok(module.loc?.[0].endsWith('.mjs'), module.name);
      assert.ok(
        module.items.every((op) => op.loc?.[0].endsWith('.mjs') && op.loc[1] > 0),
        module.name
      );
    }
    const sim = openGraph(graph);
    try {
      const inputs = sim.describe().signals.filter((info) => info.direction === 'input');
      const pins = sim.run({ inputs: Object.fromEntries(inputs.map((pin) => [pin.name, 0])) });
      assert.deepEqual(
        Object.keys(pins).sort(),
        sim
          .describe()
          .signals.filter((info) => info.direction === 'output')
          .map((pin) => pin.name)
          .sort()
      );
      const clocks = inputs.filter((pin) => /^(clk|clock|clk_sys|clk_14m|clk_[ab]|clock_[ab])$/.test(pin.name));
      if (clocks.length)
        sim.step(
          3,
          clocks.map((pin) => pin.name)
        );
    } finally {
      sim.close();
    }
  }
});
