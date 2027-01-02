// StackPointer from circt-rb-examples, mos6502/hdl/registers/stack_pointer.rb.

import { defineModule } from '@circt/circt';

export const StackPointer = defineModule('mos6502_stack_pointer', (m) => {
  const clk = m.input('clk', 1);
  const rst = m.input('rst', 1);
  const inc = m.input('inc', 1);
  const dec = m.input('dec', 1);
  const load = m.input('load', 1);
  const data_in = m.input('data_in', 8);
  const sp = m.output('sp', 8);
  const addr = m.output('addr', 16);
  const addr_plus1 = m.output('addr_plus1', 16);

  const sp_reg = m.dontTouch(
    m.reg('sp_reg', 8, {
      clock: clk.asUInt().asClock(),
      reset: rst.asUInt().asUInt().asAsyncReset(),
      init: m.lit(0xfd, 8),
    })
  );

  sp_reg.connect(
    load.mux(data_in, dec.mux(sp.subWrap(m.lit(1, 8)), inc.mux(sp.add(m.lit(1, 8)), sp.pad(9)).bits(7, 0)))
  );

  // addr = STACK_BASE | sp = 0x0100 | sp
  addr.connect(m.lit(1, 8).cat(sp));

  // addr_plus1 = STACK_BASE | (sp + 1), masked to 8 bits
  addr_plus1.connect(m.lit(1, 8).cat(sp.add(m.lit(1, 8)).bits(7, 0)));
  sp.connect(sp_reg);
});
