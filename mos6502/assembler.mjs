import { instructions } from './instructions.mjs';

const isa = new Map();
for (const [opcode, name, mode, size] of instructions) {
  if (!isa.has(name)) isa.set(name, new Map());
  isa.get(name).set(mode, { opcode, size });
}

function expression(text, labels, pc, first) {
  text = text.trim();
  if (text.startsWith('<')) return expression(text.slice(1), labels, pc, first) & 255;
  if (text.startsWith('>')) return (expression(text.slice(1), labels, pc, first) >> 8) & 255;
  if (/^'.'$/u.test(text)) return text.codePointAt(1);
  const sum = text.match(/^(.+)([+-])([^+-]+)$/);
  if (sum) {
    const a = expression(sum[1], labels, pc, first);
    const b = expression(sum[3], labels, pc, first);
    return sum[2] === '+' ? a + b : a - b;
  }
  if (text === '*') return pc;
  if (/^\$[\da-f]+$/i.test(text)) return Number.parseInt(text.slice(1), 16);
  if (/^%[01]+$/.test(text)) return Number.parseInt(text.slice(1), 2);
  if (/^-?\d+$/.test(text)) return Number(text);
  const name = text.toUpperCase();
  if (labels.has(name)) return labels.get(name);
  if (first && /^[a-z_]\w*$/i.test(text)) return NaN;
  throw new Error('invalid value or unknown label ' + text);
}

function operandMode(operand, modes, resolve) {
  if (!operand) return [modes.has('imp') ? 'imp' : 'acc', 0];
  if (operand.toUpperCase() === 'A' && modes.has('acc')) return ['acc', 0];
  if (modes.has('rel')) return ['rel', resolve(operand)];
  if (operand.startsWith('#')) return ['imm', resolve(operand.slice(1))];
  const indexedIndirect = operand.match(/^\((.+),\s*x\)$/i);
  if (indexedIndirect) return ['indx', resolve(indexedIndirect[1])];
  const indirectIndexed = operand.match(/^\((.+)\),\s*y$/i);
  if (indirectIndexed) return ['indy', resolve(indirectIndexed[1])];
  const indirect = operand.match(/^\((.+)\)$/);
  if (indirect) return ['ind', resolve(indirect[1])];
  const [, base, suffix = ''] = operand.match(/^(.+?)(?:,\s*([xy]))?$/i);
  const value = resolve(base);
  const index = suffix.toLowerCase();
  const zero = 'zp' + index,
    absolute = 'abs' + index;
  const small = value >= 0 && value <= 255;
  return [modes.has(zero) && (small || !modes.has(absolute)) ? zero : absolute, value];
}

function fields(text) {
  const result = [],
    pattern = /\s*("(?:[^"\\]|\\.)*"|'[^']'|[^,]+)\s*(?:,|$)/gy;
  let pos = 0;
  while (pos < text.length) {
    const match = pattern.exec(text);
    if (!match) throw new Error('invalid data directive');
    result.push(match[1].trim());
    pos = pattern.lastIndex;
  }
  if (result.length === 0 || text.endsWith(',')) throw new Error('empty data directive');
  return result;
}

/** Assemble the documented NMOS 6502 instructions. Forward labels use
 * absolute addressing unless the instruction only supports zero page. */
export class Assembler {
  assemble(source, { origin = 0x8000 } = {}) {
    if (!Number.isInteger(origin) || origin < 0 || origin > 0xffff) throw new RangeError('invalid origin');
    const labels = new Map(),
      modes = new Map();
    const lines = source.split(/\r?\n/);
    const output = [];
    for (const first of [true, false]) {
      let pc = origin;
      const resolve = (text) => expression(text, labels, pc, first);
      const emit = (value, bytes) => {
        if (pc + bytes > 65536) throw new RangeError('program exceeds 6502 memory');
        if (!first) {
          if (!Number.isInteger(value) || value < -(2 ** (bytes * 8 - 1)) || value >= 2 ** (bytes * 8)) {
            throw new RangeError('operand does not fit ' + bytes + ' byte(s)');
          }
          while (output.length < pc - origin) output.push(0);
          output.push(value & 255);
          if (bytes === 2) output.push((value >> 8) & 255);
        }
        pc += bytes;
      };
      const define = (name, value) => {
        if (!first) return;
        const id = name.toUpperCase();
        if (labels.has(id)) throw new Error('duplicate label ' + name);
        if (!Number.isInteger(value)) throw new Error('invalid constant ' + name);
        labels.set(id, value);
      };
      for (const [index, raw] of lines.entries()) {
        try {
          let line = raw.replace(/("(?:[^"\\]|\\.)*"|'[^']')|;.*/g, (_, literal) => literal ?? '').trim();
          const label = line.match(/^([a-z_]\w*):/i);
          if (label) {
            define(label[1], pc);
            line = line.slice(label[0].length).trim();
          }
          if (!line) continue;
          const assignment = line.match(/^([a-z_]\w*)\s*=\s*(.+)$/i);
          if (assignment) {
            if (first) define(assignment[1], resolve(assignment[2]));
            continue;
          }
          const address = line.match(/^(?:\*\s*=\s*|\.org\s+)(.+)$/i);
          if (address) {
            const target = resolve(address[1]);
            if (!Number.isInteger(target) || target < pc || target >= 65536)
              throw new Error('invalid origin change');
            pc = target;
            continue;
          }
          const [, op, rest = ''] = line.match(/^(\S+)(?:\s+(.+))?$/);
          const mnemonic = op.toUpperCase();
          if (mnemonic === '.END') break;
          if (mnemonic === '.BYTE' || mnemonic === '.WORD') {
            for (const value of fields(rest)) {
              if (mnemonic === '.BYTE' && value.startsWith('"')) {
                for (const ch of JSON.parse(value)) emit(ch.codePointAt(0), 1);
              } else emit(resolve(value), mnemonic === '.WORD' ? 2 : 1);
            }
            continue;
          }
          const choices = isa.get(mnemonic);
          if (!choices) throw new Error('unknown operation ' + op);
          const [inferred, value] = operandMode(rest, choices, resolve);
          if (first) modes.set(index, inferred);
          const mode = modes.get(index);
          const instruction = choices.get(mode);
          if (!instruction) throw new Error('unsupported ' + mnemonic + ' operand ' + rest);
          const start = pc;
          emit(instruction.opcode, 1);
          if (mode === 'rel') {
            const delta = value - (start + 2);
            if (!first && (delta < -128 || delta > 127)) throw new RangeError('branch target out of range');
            emit(delta, 1);
          } else if (instruction.size > 1) emit(value, instruction.size - 1);
        } catch (error) {
          throw new Error('line ' + (index + 1) + ' ' + error.message, { cause: error });
        }
      }
    }
    this.labels = Object.fromEntries(labels);
    return Uint8Array.from(output);
  }
}

export function assemble(source, options) {
  return new Assembler().assemble(source, options);
}
