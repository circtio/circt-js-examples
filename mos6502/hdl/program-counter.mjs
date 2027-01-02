// ProgramCounter from circt-rb-examples, mos6502/hdl/registers/program_counter.rb.

import { defineModule } from '@circt/circt';

export const ProgramCounter = defineModule('mos6502_program_counter', (m) => {
  const clk = m.input('clk', 1);
  const rst = m.input('rst', 1);
  const inc = m.input('inc', 1);
  const load = m.input('load', 1);
  const addr_in = m.input('addr_in', 16);
  const pc = m.output('pc', 16);
  const pc_hi = m.output('pc_hi', 8);
  const pc_lo = m.output('pc_lo', 8);

  const pc_reg = m.dontTouch(
    m.reg('pc_reg', 16, {
      clock: clk.asUInt().asClock(),
      reset: rst.asUInt().asUInt().asAsyncReset(),
      init: m.lit(0xfffc, 16),
    })
  );

  pc_reg.connect(
    load.mux(inc.mux(addr_in.add(m.lit(1, 16)), addr_in.pad(17)), inc.mux(pc.add(m.lit(1, 16)), pc.pad(17)))
  );
  pc_hi.connect(pc.bits(15, 8));
  pc_lo.connect(pc.bits(7, 0));
  pc.connect(pc_reg);
});
