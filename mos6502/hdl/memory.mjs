// Memory from circt-rb-examples, mos6502/hdl/memory.rb.

import { defineModule } from '@circt/circt';

export const Memory = defineModule('mos6502_memory', (m) => {
  m.input('clk', 1);
  const addr = m.input('addr', 16);
  m.input('data_in', 8);
  m.input('rw', 1);
  const cs = m.input('cs', 1);
  const data_out = m.output('data_out', 8);

  const ram = m.memory('ram', 8, { depth: 32768 });
  const rom = m.memory('rom', 8, { depth: 32768 });

  const is_rom = m.node('is_rom', addr.bits(15));
  const ram_addr = m.node('ram_addr', addr.bits(14, 0));
  const rom_addr = m.node('rom_addr', addr.bits(14, 0));
  const rom_read = rom.read(rom_addr, { clock: m.lit(false).asUInt().asClock() });
  const ram_read = ram.read(ram_addr, { clock: m.lit(false).asUInt().asClock() });

  data_out.connect(cs.mux(is_rom.mux(rom_read, ram_read), m.lit(0, 8)));
});
