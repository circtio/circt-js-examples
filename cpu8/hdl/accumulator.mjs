// Accumulator from circt-rb, rhdl/hdl/sequential/register.rb.

import { defineModule } from '@circt/circt';

export const Accumulator = defineModule('cpu_accumulator', { width: 8 }, (m, { width }) => {
  const d = m.input('d', width);
  const clk = m.input('clk', 1);
  const rst = m.input('rst', 1);
  const en = m.input('en', 1);
  const q = m.output('q', width);

  const q_reg = m.dontTouch(
    m.reg('q_reg', width, {
      clock: clk.asUInt().asClock(),
      reset: rst.asUInt().asUInt().asAsyncReset(),
      init: m.lit(0, width),
    })
  );

  q_reg.connect(en.mux(d, q));
  q.connect(q_reg);
});
