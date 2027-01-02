import assert from 'node:assert/strict';
import test from 'node:test';
import { elaborate, exportGraph } from '@circt/circt';
import { definitions, variants } from './catalog.mjs';
import { ao486 } from '../ao486/index.mjs';
import { W1 } from '../sparc64/index.mjs';

for (const [definition, params] of [...definitions.map((d) => [d]), ...variants, [ao486], [W1]]) {
  const name = definition.name;
  test('compile ' + name + (params ? ' ' + JSON.stringify(params) : ''), () => {
    const graph = elaborate(definition, params);
    const { top, text } = exportGraph(graph, 'hw_mlir');
    assert.equal(top, name);
    // CIRCT inserts the formal parameter list before the port list on
    // specialized generators, for example hw.module @alu<width: i4 = -8>(...
    assert.ok(
      ['<', '('].some((first) => text.includes('hw.module @' + name + first)),
      name
    );
    if (definition === ao486) assert.ok(/\bhw\.module @simple_mult\b/.test(text));
    if (definition === W1) {
      assert.ok(text.includes('hw.module @s1_top('));
      assert.ok(text.includes('hw.module @sparc('));
    }
  });
}
