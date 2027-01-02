// Moore and Slang have already resolved each module, width and procedural
// update. Emit the public JS builder API directly, without serializing a
// private expression graph or requiring the importer to load these modules.
import { resolvePackedWires } from './packed.mjs';

const quote = JSON.stringify;
const reserved = new Set((
  'arguments await break case catch class const continue debugger default delete do else enum eval ' +
  'export extends false finally for function if implements import in instanceof interface let new ' +
  'null package private protected public return static super switch this throw true try typeof ' +
  'var void while with yield m p Array Math defineModule source'
).split(' '));

function checkName(name, kind = 'signal') {
  if (typeof name !== 'string' || !/^[a-zA-Z_][a-zA-Z0-9_$]*$/.test(name)) {
    throw new Error(`Invalid ${kind} name ${quote(name)}`);
  }
  return name;
}

function unique(names, base) {
  let name = checkName(base);
  for (let i = 1; names.has(name); ++i) name = base + '_' + i;
  names.add(name);
  return name;
}

function number(value) {
  if (typeof value !== 'bigint' && !Number.isSafeInteger(value)) throw new Error('Expected an integer literal');
  const n = BigInt(value);
  const digits = n > 255n ? '0x' + n.toString(16) : n.toString();
  return typeof value === 'bigint' ? digits + 'n' : digits;
}

function parameter(value) {
  return typeof value === 'string' ? 'p.' + checkName(value, 'parameter') : number(value);
}

function index(value, kind, minimum = 0) {
  if (!Number.isSafeInteger(value) || value < minimum) throw new Error('Invalid ' + kind);
  return value;
}

function options(params) {
  const fields = Object.entries(params).map(([key, value]) => {
    const name = key === '__proto__' ? "['__proto__']" : checkName(key, 'parameter');
    return `${name}: ${parameter(value)}`;
  });
  return fields.length ? `{ ${fields.join(', ')} }` : '{}';
}

function width(bits) {
  return Array.isArray(bits) ? `Math.max(${bits.map(width).join(', ')})` : parameter(bits);
}

function comments(text) {
  return text.split(/[\r\n\u2028\u2029]/).map(line => ('// ' + line).trimEnd());
}

function concatenate(args) {
  if (args.join(', ').length < 85) return `m.cat(${args.join(', ')})`;
  const lines = [];
  for (const item of args) {
    if (!lines.length || lines.at(-1).length + item.length >= 85) lines.push(item);
    else lines[lines.length - 1] += ', ' + item;
  }
  return `m.cat(\n    ${lines.join(',\n    ')}\n  )`;
}

function operands([op, , ...args]) {
  switch (op) {
    case 'signal': case 'parameter': case 'literal': return [];
    case 'part': case 'repeat': return args.slice(0, 1);
    case 'read': return args.slice(1);
    default: return args;
  }
}

const binary = new Map(Object.entries({
  '&': 'and', '|': 'or', '^': 'xor', '<': 'lt', '>': 'gt', ule: 'leq', uge: 'geq', '==': 'eq', '!=': 'neq',
  '<<': 'shlWrap', '>>': 'shr'
}));
const signed = new Map(Object.entries({ slt: 'lt', sgt: 'gt', sle: 'leq', sge: 'geq' }));

// Verilog signedness belongs to the operation. Ports and stored words
// retain the bit pattern so the same word can be used both ways.
function expression([op, bits, a, b], args, names) {
  const [x, y, z] = args;
  const n = width(bits);
  const ref = name => {
    if (!names.has(name)) throw new Error(`Unresolved reference ${quote(name)}`);
    return names.get(name);
  };
  if (binary.has(op)) return `${x}.${binary.get(op)}(${y})`;
  if (signed.has(op)) return `${x}.asSInt().${signed.get(op)}(${y}.asSInt())`;
  switch (op) {
    case 'signal': return ref(a);
    case 'parameter': return `m.lit(${parameter(a)}, ${n})`;
    case 'literal': return `m.lit(${b ? ref(b) : number(a)}, ${n})`;
    case 'resize': return `${x}.resize(${n})`;
    case 'signed_resize': return `${x}.asSInt().resize(${n}).asUInt()`;
    case 'read': return `${ref(a)}.read(${x})`;
    case 'part': {
      const low = index(b, 'slice offset');
      const high = index(low + index(bits, 'slice width', 1) - 1, 'slice offset');
      return low === high ? `${x}.bits(${low})` : `${x}.bits(${high}, ${low})`;
    }
    case 'mux': return `m.mux(${x}, ${y}, ${z})`;
    case 'cat': return concatenate(args);
    case 'repeat': return `m.cat(...Array(${parameter(b)}).fill(${x}))`;
    case 'or': case 'and': case 'xor': return `${x}.${op}R()`;
    case '~': return `${x}.not()`;
    case 'xnor': return `${x}.xor(${y}).not()`;
    case 'shrs': return `${x}.asSInt().shr(${y}).asUInt()`;
    case 'divs': case 'mods':
      return `${x}.asSInt().${op === 'divs' ? 'div' : 'rem'}(${y}.asSInt()).asUInt().resize(${n})`;
    case '+': case '-': case '*': case '/': case '%': {
      const method = { '+': 'add', '-': 'sub', '*': 'mul', '/': 'div', '%': 'rem' }[op];
      return `${x}.${method}(${y}).resize(${n})`;
    }
    default: throw new Error(`Unsupported source operation ${op}`);
  }
}

// A source expression can be a DAG with thousands of bit slices. Emit
// dependencies before their users and share intermediate values instead
// of recursively expanding them (or assigning to synthetic registers).
function expressions(nodes, names, used, emit) {
  const inputs = nodes.map(operands);
  const refs = new Uint32Array(nodes.length);
  for (const deps of inputs) for (const dep of deps) refs[dep]++;
  const built = [];
  return (root, name) => {
    const pending = [[root, false]];
    const active = new Set();
    while (pending.length) {
      const [id, ready] = pending.pop();
      if (built[id]) continue;
      const deps = inputs[id];
      if (!Number.isInteger(id) || !deps) {
        throw new Error(`Invalid source expression ${id}`);
      }
      if (!ready && deps.length) {
        if (active.has(id)) throw new Error(`Cyclic source expression ${id}`);
        active.add(id);
        pending.push([id, true]);
        for (const dep of deps) if (!built[dep]) pending.push([dep, false]);
        continue;
      }
      active.delete(id);
      const node = nodes[id];
      let code = expression(node, deps.map(dep => built[dep]), names);
      if (deps.length && (refs[id] > 1 || (id !== root && code.length > 63))) {
        const local = unique(used, name + '_part');
        emit(`const ${local} = ${code};`);
        code = local;
      }
      built[id] = code;
    }
    return built[root];
  };
}

function moduleSource(module, metadata, modification) {
  const { name, configuration, template, position, notice, parameters, ports, wires, memories, instances } = module;
  index(position.line, 'source line', 1);
  const lines = [];
  if (notice) lines.push(...comments(notice).map(line => line.replace(/^\/\/ \/\//, '//')), '');
  if (modification) lines.push(...comments(modification));
  lines.push(...comments(`${position.source}:${position.line} (${configuration} configuration)`));
  if (configuration === 'fixed' && metadata.fixed_reason) {
    const { code, source, line } = metadata.fixed_reason;
    lines.push(...comments(`Specialized for ${code} at ${source}:${line}.`));
  }
  lines.push("import { defineModule } from '@circt/circt';");
  if (template && template !== name) {
    lines.push(`import base from './${checkName(template, 'module')}.mjs';`, '',
      `export default defineModule(${quote(name)}, ${options(parameters)}, base.generate);`);
    return lines.join('\n') + '\n';
  }

  const used = new Set(reserved);
  const names = new Map();
  const declare = key => {
    if (names.has(key)) throw new Error(`Duplicate source name ${key}`);
    const local = unique(used, key);
    names.set(key, local);
    return local;
  };
  const ref = key => {
    if (!names.has(key)) throw new Error(`Missing source name ${key}`);
    return names.get(key);
  };
  const children = new Map();
  for (const [, child] of instances) {
    if (children.has(child)) continue;
    children.set(child, unique(used, checkName(child, 'module') + 'Module'));
    lines.push(`import ${children.get(child)} from './${child}.mjs';`);
  }
  lines.push('', `const source = ${quote(position.source)};`);
  const generator = Object.keys(parameters).length ? `${options(parameters)}, (m, p)` : 'm';
  lines.push(`export default defineModule(${quote(name)}, ${generator} => m.at(source, ${position.line}, () => {`);
  const emit = text => lines.push('  ' + text);
  const separate = () => { if (lines.at(-1) !== '') lines.push(''); };
  const widths = new Map();
  for (const [key, value] of Object.entries(module.constants)) {
    emit(`const ${declare(key)} = ${number(value)};`);
  }
  if (Object.keys(module.constants).length) separate();
  for (const [direction, key, size] of ports) {
    if (direction !== 'in' && direction !== 'out') throw new Error('Unsupported port direction ' + direction);
    emit(`const ${declare(key)} = m.${direction}put(${quote(key)}, ${width(size)});`);
    widths.set(key, width(size));
  }
  // Unrolled loops and disabled clock gates leave declarations with no
  // drivers or readers. FIRRTL rejects a dangling wire. Omit it, while
  // still diagnosing a read through ref() if any logic actually needs it.
  const driven = new Set(Object.keys(module.behavior));
  for (const seq of module.sequential) for (const key of Object.keys(seq.assignments)) driven.add(key);
  for (const [, , , links] of instances) {
    for (const [direction, , wire] of links) if (direction === 'out') driven.add(wire);
  }
  if (Object.keys(wires).length) separate();
  for (const [key, size] of Object.entries(wires)) {
    if (!driven.has(key)) continue;
    emit(`const ${declare(key)} = m.wire(${quote(key)}, ${width(size)});`);
    widths.set(key, width(size));
  }
  for (const [key, [depth, size]] of Object.entries(memories)) {
    const initial = module.memory_initial[key];
    const image = initial ? `, initial: [${initial.map(number).join(', ')}]` : '';
    emit(`const ${declare(key)} = m.memory(${quote(key)}, ${width(size)}, { depth: ${index(depth, 'memory depth', 1)}${image} });`);
  }
  for (const [key, child, params, links] of instances) {
    separate();
    const value = declare(key);
    const binding = Object.keys(params).length ? ', ' + options(params) : '';
    emit(`const ${value} = m.instance(${quote(key)}, ${children.get(child)}${binding});`);
    for (const [direction, port, wire] of links) {
      const pin = `${value}.field(${quote(port)})`;
      if (direction === 'in') emit(`${pin}.connect(${ref(wire)});`);
      else if (direction === 'out') emit(`${ref(wire)}.connect(${pin});`);
      else throw new Error('Unsupported connection ' + direction);
    }
  }

  const expr = expressions(module.nodes, names, used, emit);
  function connect(key, id, target = ref(key)) {
    const rhs = expr(id, ref(key));
    const statement = `${target}.connect(${rhs})`;
    const origin = metadata.locations[key];
    if (!origin) { emit(statement + ';'); return; }
    const source = origin.source === position.source ? 'source' : quote(origin.source);
    emit(`m.at(${source}, ${index(origin.line, 'source line', 1)}, () => ${statement});`);
  }
  if (Object.keys(module.behavior).length) separate();
  for (const [key, id] of Object.entries(module.behavior)) connect(key, id);
  const signals = new Set(names.keys());
  for (const seq of module.sequential) {
    separate();
    const clock = unique(used, ref(seq.clock) + '_clock');
    emit(`const ${clock} = ${ref(seq.clock)}.asClock();`);
    for (const [key, id] of Object.entries(seq.assignments)) {
      const hardware = unique(signals, key + '_reg');
      const state = unique(used, hardware);
      const opts = [`clock: ${clock}`];
      if (seq.reset && Object.hasOwn(seq.reset_values, key)) {
        const reset = ref(seq.reset) + (seq.reset_active_low ? '.not()' : '');
        opts.push(`reset: ${reset}.asAsyncReset()`, `init: ${number(seq.reset_values[key])}`);
      }
      if (Object.hasOwn(seq.initial_values, key)) opts.push(`preset: ${number(seq.initial_values[key])}`);
      emit(`const ${state} = m.reg(${quote(hardware)}, ${widths.get(key)}, { ${opts.join(', ')} });`);
      emit(`m.dontTouch(${state});`);
      emit(`${ref(key)}.connect(${state});`);
      connect(key, id, state);
    }
  }
  if (module.writes.length) separate();
  for (const [key, clk, enable, addr, data] of module.writes) {
    emit(`${ref(key)}.write(${ref(addr)}, ${ref(data)}, { clock: ${ref(clk)}.asClock(), enable: ${ref(enable)} });`);
  }
  lines.push('}));', '');
  return lines.join('\n');
}

export function emitModules(unit, { modification } = {}) {
  const files = new Map();
  const entries = Object.entries(unit.modules);
  if (!entries.length || !Object.hasOwn(unit.modules, unit.top)) throw new Error('Missing top module');
  for (const [key, mod] of entries) {
    if (checkName(mod.name, 'module') !== key) throw new Error('Mismatched module name ' + key);
    for (const child of [...mod.instances.map(item => item[1]), mod.template].filter(Boolean)) {
      if (!Object.hasOwn(unit.modules, child)) throw new Error(`Unresolved module ${child} in ${key}`);
    }
    try {
      const resolved = resolvePackedWires(mod, unit.modules);
      files.set(key + '.mjs', moduleSource(resolved, unit.metadata.modules[key], modification));
    } catch (error) {
      throw new Error(`${key}: ${error.message}`, { cause: error });
    }
  }
  return files;
}
