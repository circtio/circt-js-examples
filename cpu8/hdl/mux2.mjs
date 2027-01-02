// Mux2 from circt-rb, rhdl/hdl/combinational/mux2.rb.

import { defineModule } from '@circt/circt';

export const Mux2 = defineModule('mux2', { width: 8 }, (m, { width }) => {
  const a = m.input('a', width);
  const b = m.input('b', width);
  const sel = m.input('sel', 1);
  const y = m.output('y', width);

  y.connect(sel.mux(b, a));
});
