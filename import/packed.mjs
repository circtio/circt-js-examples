// FIRRTL treats a word as a single driver. An RTL repeater can pack
// {y, a} and {x, b} through two independent buffers, then take bit zero
// for x and y. That is not a loop at the lane level. Follow only exact
// wire routes, leaving logic, clocks, storage and the instances intact.

function bufferLinks(mod, modules) {
  const links = new Map();
  const widths = new Map([...Object.entries(mod.wires), ...mod.ports.map(([, name, bits]) => [name, bits])]);
  for (const [, name, , ports] of mod.instances) {
    const child = modules[name];
    for (const [direction, pin, net] of ports) {
      if (direction !== 'out') continue;
      const source = child.nodes[child.behavior[pin]];
      if (source?.[0] !== 'signal') continue;
      const incoming = child.ports.find(([d, k]) => d === 'in' && k === source[2]);
      const outgoing = child.ports.find(([d, k]) => d === 'out' && k === pin);
      if (!incoming || !outgoing || incoming[2] !== outgoing[2]) continue;
      const input = ports.find(([d, k]) => d === 'in' && k === incoming[1]);
      if (input && widths.get(net) === outgoing[2] && widths.get(input[2]) === incoming[2]) {
        links.set(net, input[2]);
      }
    }
  }
  return links;
}

function routes(mod, modules) {
  const { nodes } = mod;
  const paths = new Map();
  const buffers = bufferLinks(mod, modules);
  nodes.forEach(([op, bits, ...args], id) => {
    if (!Number.isInteger(bits)) return;
    if (op === 'signal') {
      // An instance-only input can be a net with a driver and no signal
      // expression of its own. Resolve the driver by name, not by use.
      let [name] = args;
      const seen = new Set();
      while (buffers.has(name)) {
        if (seen.has(name)) throw new Error(`Combinational cycle through ${name}`);
        seen.add(name);
        name = buffers.get(name);
      }
      const source = mod.behavior[name];
      if (nodes[source]?.[1] === bits) paths.set(id, [source]);
    }
    if (op === 'cat' && args.every(k => Number.isInteger(nodes[k][1])) &&
        args.reduce((sum, k) => sum + nodes[k][1], 0) === bits) paths.set(id, args);
    if (op === 'part' && Number.isInteger(args[1]) && Number.isInteger(nodes[args[0]][1]) &&
        args[1] >= 0 && args[1] + bits <= nodes[args[0]][1]) paths.set(id, [args[0]]);
  });
  // Remove acyclic paths in linear time. Most modules need no edits.
  const users = new Map(), wait = new Map(), queue = [];
  for (const [id, inputs] of paths) {
    let count = 0;
    for (const input of inputs) {
      if (!paths.has(input)) continue;
      if (!users.has(input)) users.set(input, []);
      users.get(input).push(id);
      count++;
    }
    wait.set(id, count);
    if (!count) queue.push(id);
  }
  while (queue.length) {
    const id = queue.pop();
    paths.delete(id);
    for (const user of users.get(id) ?? []) {
      const count = wait.get(user) - 1;
      wait.set(user, count);
      if (!count) queue.push(user);
    }
  }
  return paths;
}

export function resolvePackedWires(mod, modules) {
  if (!mod.nodes.some(n => n[0] === 'cat')) return mod;
  const paths = routes(mod, modules);
  if (!paths.size) return mod;
  const nodes = mod.nodes.slice();
  const active = new Set();

  function trace(id, low, length) {
    const [op, bits, , offset] = mod.nodes[id];
    const sources = paths.get(id);
    if (!sources) return length === bits ? id : nodes.push(['part', length, id, low]) - 1;
    const key = id + ':' + low + ':' + length;
    if (active.has(key)) throw new Error(`Combinational cycle in ${mod.name} at bit ${low}`);
    active.add(key);
    let result;
    if (op === 'cat') {
      const parts = [];
      let end = bits;
      for (const source of sources) {
        const start = end - mod.nodes[source][1];
        const first = Math.max(start, low), last = Math.min(end, low + length);
        if (first < last) parts.push(trace(source, first - start, last - first));
        end = start;
      }
      result = parts.length === 1 ? parts[0] : nodes.push(['cat', length, ...parts]) - 1;
    } else {
      result = trace(sources[0], low + (op === 'part' ? offset : 0), length);
    }
    active.delete(key);
    return result;
  }

  for (const id of paths.keys()) {
    const [op, bits] = mod.nodes[id];
    if (op === 'part') nodes[id] = nodes[trace(id, 0, bits)];
  }
  return { ...mod, nodes };
}
