import { openGraph } from '@circt/circt';

// The initial state is a testbench choice for uninitialized storage.
// Do not replace explicit register presets or ROM images.
export function openColdGraph(graph) {
  const modules = new Map(graph.modules.map(m => [m.name, m]));
  const registers = {}, memories = {};
  function visit(mod, prefix) {
    for (const item of mod.items) {
      const name = prefix + item.name;
      if (item.op === 'instance') visit(modules.get(item.module), name + '.');
      if (item.op === 'reg' && item.preset == null) registers[name] = 0;
      if (item.op === 'memory' && item.initial == null) memories[name] = 0;
    }
  }
  const top = modules.get(graph.top);
  visit(top, '');
  const sim = openGraph(graph, { registers, memories });
  for (const item of top.items) if (item.op === 'input') sim.poke(item.name, 0);
  return sim;
}
