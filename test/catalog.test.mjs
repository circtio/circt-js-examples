import assert from 'node:assert/strict';
import test from 'node:test';
import { elaborate, openGraph } from '@circt/circt';
import { definitions, variants } from './catalog.mjs';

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
