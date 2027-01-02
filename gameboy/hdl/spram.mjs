// SPRAM from circt-rb-examples, gameboy/hdl/memory/spram.rb.

import { defineModule } from '@circt/circt';

export const SPRAM = defineModule('game_boy_spram', (m) => {
  const clock = m.input('clock', 1);
  const address = m.input('address', 13);
  const wren = m.input('wren', 1);
  const data_in = m.input('data_in', 8);
  const data_out = m.output('data_out', 8);

  const mem = m.memory('mem', 8, { depth: 8192 });
  mem.write(address, data_in, { clock: clock.asUInt().asClock(), enable: wren.bits(0) });
  const mem_read = mem.read(address, { clock: clock.asUInt().asClock() });

  // Synchronous read port
  const _read_data_out_13 = m.reg('_read_data_out_13', 8, { clock: clock.asUInt().asClock() });

  _read_data_out_13.connect(mem_read);
  data_out.connect(_read_data_out_13);
});
