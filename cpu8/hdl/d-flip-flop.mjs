// DFlipFlop from circt-rb, rhdl/hdl/sequential/d_flip_flop.rb.

import { defineModule } from '@circt/circt';

export const DFlipFlop = defineModule('d_flip_flop', (m) => {
  const d = m.input('d', 1);
  const clk = m.input('clk', 1);
  const rst = m.input('rst', 1);
  const en = m.input('en', 1);
  const q = m.output('q', 1);
  const qn = m.output('qn', 1);

  const q_reg = m.dontTouch(
    m.reg('q_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: rst.asUInt().asUInt().asAsyncReset(),
      init: m.lit(0, 1),
    })
  );

  q_reg.connect(en.mux(d, q));
  qn.connect(q.not());
  q.connect(q_reg);
});
