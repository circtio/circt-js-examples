// PrivModeReg from circt-rb-examples, riscv/hdl/priv_mode_reg.rb.

import { defineModule } from '@circt/circt';

export const PrivModeReg = defineModule('riscv_priv_mode_reg', (m) => {
  const clk = m.input('clk', 1);
  const rst = m.input('rst', 1);
  const mode_next = m.input('mode_next', 2);
  const mode_we = m.input('mode_we', 1);
  const mode = m.output('mode', 2);

  const mode_reg = m.dontTouch(
    m.reg('mode_reg', 2, {
      clock: clk.asUInt().asClock(),
      reset: rst.asUInt().asUInt().asAsyncReset(),
      init: m.lit(3, 2),
    })
  );

  mode_reg.connect(mode_we.mux(mode_next, mode));
  mode.connect(mode_reg);
});
