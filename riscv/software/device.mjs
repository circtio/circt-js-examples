export function u32(value) {
  if (typeof value === 'bigint') return Number(BigInt.asUintN(32, value));
  if (typeof value === 'boolean' || Number.isSafeInteger(value)) return value >>> 0;
  throw new TypeError('Expected an integer or BigInt');
}

// Software devices sample a shared RV32 bus. A partial drive retains other pin
// values, so repeated propagation at the same level never produces a new edge.
export class BusDevice {
  #masks;
  #lastClock = 0;

  constructor(extraInputs = {}, extraOutputs = []) {
    this.#masks = {
      clk: 1, rst: 1, addr: 0xffffffff, write_data: 0xffffffff,
      mem_read: 1, mem_write: 1, funct3: 7, ...extraInputs,
    };
    this.inputs = Object.fromEntries(Object.keys(this.#masks).map(name => [name, 0]));
    this.outputs = Object.fromEntries(['read_data', ...extraOutputs].map(name => [name, 0]));
  }

  poke(name, value) {
    if (!Object.hasOwn(this.#masks, name)) throw new RangeError('Unknown input ' + name);
    this.inputs[name] = (u32(value) & this.#masks[name]) >>> 0;
    return this;
  }

  peek(name) {
    if (Object.hasOwn(this.outputs, name)) return this.outputs[name];
    if (Object.hasOwn(this.inputs, name)) return this.inputs[name];
    throw new RangeError('Unknown pin ' + name);
  }

  resetState() {}

  propagate() {
    const { clk, rst } = this.inputs;
    if (rst) {
      this.resetState();
      for (const name of Object.keys(this.outputs)) this.outputs[name] = 0;
    } else {
      this.update(this.inputs, this.outputs, !this.#lastClock && !!clk);
    }
    this.#lastClock = clk;
    return this;
  }

  run(inputs = {}) {
    for (const [name, value] of Object.entries(inputs)) this.poke(name, value);
    this.propagate();
    return { ...this.outputs };
  }
}
