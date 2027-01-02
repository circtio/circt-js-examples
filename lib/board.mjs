import { elaborate, openGraph } from '@circt/circt';

// Ruby board declarations use literal reset values for simulation startup.
// The Apple II vertical counter also has a software power-on value but no
// reset pin. Keep it out of the exported hardware, including its presets.
const powerOn = new Map([['apple2_timing_generator.v_reg', 0xfa]]);

export function openBoard(definition, options) {
  return openColdGraph(elaborate(definition), options);
}

export function openColdGraph(graph, { library } = {}) {
  const modules = new Map(graph.modules.map((module) => [module.name, module]));
  const registers = {},
    memories = {};
  function visit(name, prefix) {
    const { items } = modules.get(name);
    for (const item of items) {
      const path = prefix + item.name;
      if (item.op === 'instance') visit(item.module, path + '.');
      if (item.op === 'reg' && !item.preset) {
        const initial = items[item.init];
        registers[path] =
          powerOn.get(name + '.' + item.name) ?? (initial?.op === 'literal' ? initial.value : 0);
      }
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
