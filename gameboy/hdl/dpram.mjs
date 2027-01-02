// DPRAM from circt-rb-examples, gameboy/hdl/memory/dpram.rb.

import { defineModule } from '@circt/circt';

// All three Ruby specializations declare the same physical 8 KiB bank.
// addr_width is the bus configuration preserved in the graph metadata.
export const DPRAM = defineModule('game_boy_dpram', { addr_width: null }, (m) => {
  const clock_a = m.input('clock_a', 1);
  const address_a = m.input('address_a', 13);
  const wren_a = m.input('wren_a', 1);
  const data_a = m.input('data_a', 8);
  const q_a = m.output('q_a', 8);
  const clock_b = m.input('clock_b', 1);
  const address_b = m.input('address_b', 13);
  const wren_b = m.input('wren_b', 1);
  const data_b = m.input('data_b', 8);
  const q_b = m.output('q_b', 8);

  // Define the dual-port memory Depth is 2^addr_width (default 8192 for 13-bit address)
  const mem = m.memory('mem', 8, { depth: 8192 });
  mem.write(address_a, data_a, { clock: clock_a.asUInt().asClock(), enable: wren_a.bits(0) });
  const mem_read = mem.read(address_a, { clock: clock_a.asUInt().asClock() });

  const _read_q_a_18 = m.reg('_read_q_a_18', 8, { clock: clock_a.asUInt().asClock() });
  mem.write(address_b, data_b, { clock: clock_b.asUInt().asClock(), enable: wren_b.bits(0) });
  const mem_read_2 = mem.read(address_b, { clock: clock_b.asUInt().asClock() });

  const _read_q_b_26 = m.reg('_read_q_b_26', 8, { clock: clock_b.asUInt().asClock() });

  _read_q_a_18.connect(mem_read);
  q_a.connect(_read_q_a_18);
  _read_q_b_26.connect(mem_read_2);
  q_b.connect(_read_q_b_26);
});
