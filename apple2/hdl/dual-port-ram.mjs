// DualPortRAM from circt-rb-examples, apple2/hdl/ram.rb.

import { defineModule } from '@circt/circt';
// The board's physical bank is 48 KiB. The address and data parameters
// shape the user ports. Reads outside the bank return zero.
export const DualPortRAM = defineModule(
  'apple2_dual_port_ram',
  { addr_width: 16, data_width: 8, depth: 49152 },
  (m, { addr_width, data_width }) => {
    function port(suffix, writable) {
      const clk = m.input('clk' + suffix, 1);
      const cs = m.input('cs' + suffix, 1);
      const we = writable ? m.input('we' + suffix, 1) : undefined;
      const addr = m.input('addr' + suffix, addr_width);
      const din = writable ? m.input('din' + suffix, data_width) : undefined;
      const dout = m.output('dout' + suffix, data_width);
      return { clk, cs, we, addr, din, dout };
    }
    const a = port('_a', true);
    const b = port('_b', false);
    const clock = a.clk.asUInt().asClock();
    const bank = m.memory('mem', 8, { depth: 49152, clock });
    function route({ cs, we, addr, din, dout }) {
      const selected = cs.bits(0);
      const inRange = addr_width >= 16 ? addr.lt(m.lit(49152, addr_width)) : undefined;
      const safe = inRange ? inRange.mux(addr, m.lit(0)) : addr;
      const address = safe.resize(16);
      if (we) {
        const write = selected.and(we.bits(0));
        bank.write(address, din.resize(8), { enable: inRange ? write.and(inRange) : write });
      }
      const data = bank.read(address);
      const valid = inRange ? inRange.mux(data, m.lit(0)) : data;
      dout.connect(selected.mux(valid, m.lit(0)));
    }
    route(a);
    route(b);
  }
);
