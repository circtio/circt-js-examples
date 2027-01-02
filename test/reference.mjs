import { createHash } from 'node:crypto';
import { deepStrictEqual, equal, ok } from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { elaborate } from '@circt/circt';
import { openColdGraph } from '../lib/board.mjs';

const reference = process.argv[2];
if (!reference) throw new Error('Pass the output directory of test/ruby_reference.rb');
const generators = new Map();
for (const board of ['cpu8', 'mos6502', 'apple2', 'gameboy', 'riscv']) {
  const catalog = await import('../' + board + '/index.mjs');
  for (const def of Object.values(catalog)) {
    if (typeof def?.generate !== 'function') continue;
    ok(!generators.has(def.name), 'duplicate module ' + def.name);
    generators.set(def.name, def);
  }
}

// Named hardware and operation order at all observable boundaries are part
// of the contract. Inline expressions have language-specific construction
// order. Compare them by their operands, retaining width and signedness.
function digest(item) {
  const stable = JSON.stringify(item, (_key, value) =>
    value && typeof value === 'object' && !Array.isArray(value)
      ? Object.fromEntries(Object.entries(value).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)))
      : value
  );
  return createHash('sha256').update(stable).digest('hex');
}

function shape(module) {
  const { items, body, loc, ...metadata } = module;
  const id = [];
  const declarations = [],
    ports = [];
  function ref(index) {
    const key = id[index];
    if (key === undefined) throw new TypeError('invalid reference to item ' + index);
    return key;
  }
  for (const { loc, ...item } of items) {
    if (item.op === 'prim') item.args = item.args.map(ref);
    for (const key of ['arg', 'clock', 'reset', 'init', 'memory', 'enable', 'addr', 'data']) {
      if (item[key] !== undefined) item[key] = ref(item[key]);
    }
    switch (item.op) {
      case 'input':
      case 'output':
      case 'wire':
      case 'reg':
      case 'node':
      case 'instance':
      case 'memory':
        declarations.push(item);
        id.push(item.op + ':' + item.name);
        break;
      case 'read':
      case 'write':
        ports.push(item);
        id.push(digest(item));
        break;
      case 'literal':
      case 'field':
      case 'prim':
        id.push(digest(item));
        break;
      default:
        throw new Error('unhandled hardware operation ' + item.op);
    }
  }
  const connections = body.map(({ op, dst, src }) => {
    equal(op, 'connect');
    return [ref(dst), ref(src)];
  });
  return { metadata, declarations, ports, connections };
}

function checkWaveform(graph, vectors, file) {
  equal(vectors?.length, 12, file + ' needs a reference waveform');
  const sim = openColdGraph(graph);
  let observations = 0;
  try {
    for (const [index, { inputs, outputs }] of vectors.entries()) {
      const actual = sim.run({ inputs, commit: true });
      const sample = Object.fromEntries(
        Object.entries(actual).map(([pin, value]) => [pin, value === null ? null : String(value)])
      );
      deepStrictEqual(sample, outputs, file + ' sample ' + index);
      observations += Object.keys(outputs).length;
    }
  } finally {
    sim.close();
  }
  return observations;
}

let failures = 0,
  observations = 0,
  count = 0,
  modules = 0;
const seen = new Set();
for (const file of readdirSync(reference)
  .filter((f) => f.endsWith('.json'))
  .sort()) {
  const { graph, parameters, vectors } = JSON.parse(readFileSync(join(reference, file), 'utf8'));
  const definition = generators.get(graph.top);
  ok(definition, 'missing JavaScript generator ' + graph.top);
  const fresh = elaborate(definition, parameters, { locations: false });
  equal(fresh.format, graph.format);
  equal(fresh.top, graph.top);
  deepStrictEqual(
    fresh.modules.map((m) => m.name),
    graph.modules.map((m) => m.name)
  );
  seen.add(graph.top);
  for (const [index, expected] of graph.modules.entries()) {
    seen.add(expected.name);
    const got = shape(fresh.modules[index]);
    const want = shape(expected);
    try {
      deepStrictEqual(got, want);
    } catch (error) {
      ++failures;
      console.error(file, expected.name, error.message.slice(0, 1200));
    }
    ++modules;
  }
  observations += checkWaveform(fresh, vectors, file);
  ++count;
}
equal(failures, 0, 'inconsistent hardware modules');
equal(count, 86, 'expected all Ruby hardware examples and alternate configurations');
deepStrictEqual(
  [...generators.keys()].filter((key) => !seen.has(key)),
  []
);
console.log('Compared', count, 'configurations and', modules, 'module definitions across both frontends.');
console.log('Checked', observations, 'output values against the pure Ruby interpreter.');
