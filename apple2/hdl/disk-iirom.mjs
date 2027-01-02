// DiskIIROM from circt-rb-examples, apple2/hdl/disk_ii.rb.

import { defineModule } from '@circt/circt';

export const DiskIIROM = defineModule('apple2_disk_iirom', (m) => {
  m.input('clk', 1);
  const addr = m.input('addr', 8);
  const dout = m.output('dout', 8);

  const rom = m.memory('rom', 8, { depth: 256 });
  const rom_read = rom.read(addr, { clock: m.lit(false).asUInt().asClock() });

  dout.connect(rom_read);
});
