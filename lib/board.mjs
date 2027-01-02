import { elaborate, openGraph } from '@circt/circt';

// These boards use the zero-filled startup convention of the Ruby
// harnesses. Explicit presets and initialized ROMs take precedence.
export function openBoard(definition, options) {
  return openColdGraph(elaborate(definition), options);
}

export function openColdGraph(graph, { library } = {}) {
  const modules = new Map(graph.modules.map((module) => [module.name, module]));
  const registers = {},
    memories = {};
  function visit(name, prefix) {
    for (const item of modules.get(name).items) {
      const path = prefix + item.name;
      if (item.op === 'instance') visit(item.module, path + '.');
      if (item.op === 'reg' && !item.preset) registers[path] = 0;
      if (item.op === 'memory' && !item.initial) memories[path] = 0;
    }
  }
  visit(graph.top, '');
  const session = openGraph(graph, { library, registers, memories });
  for (const port of session.describe().signals) {
    if (port.direction === 'input') session.poke(port.name, 0);
  }
  return session;
}
