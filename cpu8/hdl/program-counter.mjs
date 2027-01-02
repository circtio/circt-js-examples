// ProgramCounter from circt-rb, rhdl/hdl/sequential/program_counter.rb.

import { defineModule } from '@circt/circt';

export const ProgramCounter = defineModule('program_counter', { width: 0x10 }, (m, { width }) => {
  const clk = m.input('clk', 1);
  const rst = m.input('rst', 1);
  const en = m.input('en', 1);
  const load = m.input('load', 1);
  const d = m.input('d', width);
  const inc = m.input('inc', width);
  const q = m.output('q', width);

  const q_reg = m.dontTouch(
    m.reg('q_reg', width, {
      clock: clk.asUInt().asClock(),
      reset: rst.asUInt().asUInt().asAsyncReset(),
      init: m.lit(0, width),
    })
  );

  q_reg.connect(
    load.mux(
      d,
      en.mux(q.add(inc.eq(m.lit(0, width)).mux(m.lit(1, width), inc)), q.pad(width + 1)).bits(width - 1, 0)
    )
  );
  q.connect(q_reg);
});
