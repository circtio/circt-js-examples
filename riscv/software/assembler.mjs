// RV32 test-program assembler. Instruction helpers and text assembly share the
// encoders below. All instruction words are unsigned, even when bit 31 is set.
const abi = [
  'zero', 'ra', 'sp', 'gp', 'tp', 't0', 't1', 't2', 's0', 's1',
  'a0', 'a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7',
  's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9', 's10', 's11',
  't3', 't4', 't5', 't6',
];

function reg(value) {
  if (typeof value === 'string') {
    const name = value.toLowerCase();
    if (name === 'fp') return 8;
    const index = /^x\d+$/.test(name) ? Number(name.slice(1)) : abi.indexOf(name);
    if (index >= 0 && index < 32) return index;
  } else if (Number.isInteger(value) && value >= 0 && value < 32) return value;
  throw new RangeError('Invalid register ' + value);
}

function immediate(value, min = -2048, max = 2047, kind = 'immediate') {
  let n = value;
  if (typeof value === 'string' && /^[+-]?(?:\d+|0x[\da-f]+|0b[01]+)$/i.test(value)) {
    n = value.startsWith('-') ? -Number(value.slice(1)) : Number(value.replace(/^\+/, ''));
  }
  if (typeof n === 'bigint') n = Number(n);
  if (!Number.isInteger(n) || n < min || n > max) throw new RangeError('Invalid ' + kind + ' ' + value);
  return n;
}

function offset(value, limit) {
  const n = immediate(value, -limit, limit - 2, 'offset');
  if (n % 2) throw new RangeError('Unaligned offset ' + n);
  return n;
}

function iType(opcode, funct3, rd, rs1, imm) {
  return (imm << 20 | reg(rs1) << 15 | funct3 << 12 | reg(rd) << 7 | opcode) >>> 0;
}

function branch(funct3, rs1, rs2, target) {
  const n = offset(target, 4096);
  // B immediates contain bits 12, 10:5, 4:1 and 11 in that order.
  return ((n & 0x1000) << 19 | (n & 0x7e0) << 20 | reg(rs2) << 20 | reg(rs1) << 15 |
    funct3 << 12 | (n & 0x1e) << 7 | (n & 0x800) >> 4 | 0x63) >>> 0;
}

const encoders = {
  lui: (rd, n) => (immediate(n, -0x80000, 0xfffff) << 12 | reg(rd) << 7 | 0x37) >>> 0,
  auipc: (rd, n) => (immediate(n, -0x80000, 0xfffff) << 12 | reg(rd) << 7 | 0x17) >>> 0,
  jal(rd, target) {
    const n = offset(target, 1048576);
    return ((n & 0x100000) << 11 | (n & 0x7fe) << 20 | (n & 0x800) << 9 |
      (n & 0xff000) | reg(rd) << 7 | 0x6f) >>> 0;
  },
  jalr: (rd, rs1, n) => iType(0x67, 0, rd, rs1, immediate(n)),
  ecall: () => 0x00000073,
  ebreak: () => 0x00100073,
  mret: () => 0x30200073,
  sret: () => 0x10200073,
  wfi: () => 0x10500073,
  fence: (pred = 15, succ = 15, fm = 0) => iType(0x0f, 0, 0, 0,
    immediate(fm, 0, 15) << 8 | immediate(pred, 0, 15) << 4 | immediate(succ, 0, 15)),
  fenceI: () => 0x0000100f,
  nop: () => encoders.addi(0, 0, 0),
  mv: (rd, rs) => encoders.addi(rd, rs, 0),
  not: (rd, rs) => encoders.xori(rd, rs, -1),
  neg: (rd, rs) => encoders.sub(rd, 0, rs),
  seqz: (rd, rs) => encoders.sltiu(rd, rs, 1),
  snez: (rd, rs) => encoders.sltu(rd, 0, rs),
  beqz: (rs, n) => branch(0, rs, 0, n),
  bnez: (rs, n) => branch(1, rs, 0, n),
  j: n => encoders.jal(0, n),
  jr: rs => encoders.jalr(0, rs, 0),
  ret: () => encoders.jr(1),
  li(rd, value) {
    const n = immediate(value, -0x80000000, 0xffffffff);
    if (n >= -2048 && n <= 2047) return encoders.addi(rd, 0, n);
    const upper = Math.floor((n + 0x800) / 4096);
    return [encoders.lui(rd, upper & 0xfffff), encoders.addi(rd, rd, n - upper * 4096)];
  },
};

function registerOp(funct7, funct3) {
  return (rd, rs1, rs2) => iType(0x33, funct3, rd, rs1, funct7 << 5 | reg(rs2));
}
['add', 'sll', 'slt', 'sltu', 'xor', 'srl', 'or', 'and'].forEach((name, f) => {
  encoders[name] = registerOp(0, f);
});
['mul', 'mulh', 'mulhsu', 'mulhu', 'div', 'divu', 'rem', 'remu'].forEach((name, f) => {
  encoders[name] = registerOp(1, f);
});
encoders.sub = registerOp(32, 0);
encoders.sra = registerOp(32, 5);
for (const [name, f] of Object.entries({ addi: 0, slti: 2, sltiu: 3, xori: 4, ori: 6, andi: 7 })) {
  encoders[name] = (rd, rs1, n) => iType(0x13, f, rd, rs1, immediate(n));
}
for (const name of ['slli', 'srli', 'srai']) {
  encoders[name] = (rd, rs1, n) => iType(0x13, name === 'slli' ? 1 : 5, rd, rs1,
    immediate(n, 0, 31, 'shift') | (name === 'srai' ? 0x400 : 0));
}
for (const [name, f] of Object.entries({ lb: 0, lh: 1, lw: 2, lbu: 4, lhu: 5 })) {
  encoders[name] = (rd, rs1, n) => iType(0x03, f, rd, rs1, immediate(n));
}
for (const [name, f] of Object.entries({ sb: 0, sh: 1, sw: 2 })) {
  encoders[name] = (rs2, rs1, value) => {
    const n = immediate(value);
    return ((n & 0xfe0) << 20 | reg(rs2) << 20 | reg(rs1) << 15 |
      f << 12 | (n & 31) << 7 | 0x23) >>> 0;
  };
}
for (const [name, f] of Object.entries({ csrrw: 1, csrrs: 2, csrrc: 3 })) {
  encoders[name] = (rd, csr, rs1) => iType(0x73, f, rd, rs1, immediate(csr, 0, 4095));
  encoders[name + 'i'] = (rd, csr, n) => iType(0x73, f + 4, rd, immediate(n, 0, 31), immediate(csr, 0, 4095));
}
const branches = { beq: 0, bne: 1, blt: 4, bge: 5, bltu: 6, bgeu: 7 };
for (const [name, f] of Object.entries(branches)) {
  encoders[name] = (rs1, rs2, n) => branch(f, rs1, rs2, n);
}
const relative = new Set([...Object.keys(branches), 'beqz', 'bnez', 'j', 'jal']);

function parseInstruction(line) {
  const [mnemonic, ...args] = line.split(/[,\s]+/);
  const name = mnemonic.toLowerCase() === 'fence.i' ? 'fenceI' : mnemonic.toLowerCase();
  if (!Object.hasOwn(encoders, name)) throw new Error('Unknown instruction ' + mnemonic);
  const memory = args.at(-1)?.match(/^([^()]*)\((\w+)\)$/);
  if (memory) args.splice(-1, 1, memory[2], memory[1] || '0');
  if (name === 'jal' && args.length === 1) args.unshift('ra');
  if (args.length !== encoders[name].length) throw new Error('Invalid operands for ' + mnemonic);
  return { name, args };
}

export function assemble(source, { origin = 0 } = {}) {
  let pc = immediate(origin, 0, 0xffffffff, 'origin');
  const labels = new Map();
  const instructions = [];
  let lineNumber = 0;
  try {
    for (const raw of source.split('\n')) {
      lineNumber++;
      let line = raw.split('#', 1)[0].trim();
      const label = line.match(/^([A-Za-z_.$][\w.$]*):/);
      if (label) {
        if (labels.has(label[1])) throw new Error('Duplicate label ' + label[1]);
        labels.set(label[1], pc);
        line = line.slice(label[0].length).trim();
      }
      if (!line) continue;
      const { name, args } = parseInstruction(line);
      // li can emit two words. Resolve it before computing any label offsets.
      const literal = name === 'li' ? encoders.li(...args) : undefined;
      instructions.push({ pc, lineNumber, name, args, literal });
      pc += Array.isArray(literal) ? 8 : 4;
    }
    return instructions.flatMap(inst => {
      lineNumber = inst.lineNumber;
      const { name, args, literal } = inst;
      if (relative.has(name) && /^[A-Za-z_.$]/.test(args.at(-1))) {
        const label = args.pop();
        if (!labels.has(label)) throw new Error('Unknown label ' + label);
        args.push(labels.get(label) - inst.pc);
      }
      return literal ?? encoders[name](...args);
    });
  } catch (error) {
    throw new SyntaxError('Assembly line ' + lineNumber + ': ' + error.message, { cause: error });
  }
}

export class Assembler {
  static assemble = assemble;
  assemble(source, options) { return assemble(source, options); }
}

Object.assign(Assembler, encoders);
