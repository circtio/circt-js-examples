// StackPointer from circt-rb, rhdl/hdl/sequential/stack_pointer.rb.

import { defineModule } from '@circt/circt';

export const StackPointer = defineModule(
  'stack_pointer',
  { width: 8, initial_rhdl: 0xff },
  (m, { width, initial_rhdl }) => {
    const clk = m.input('clk', 1);
    const rst = m.input('rst', 1);
    const push = m.input('push', 1);
    const pop = m.input('pop', 1);
    const q = m.output('q', width);
    const empty = m.output('empty', 1);
    const full = m.output('full', 1);

    const q_reg = m.dontTouch(
      m.reg('q_reg', width, {
        clock: clk.asUInt().asClock(),
        reset: rst.asUInt().asUInt().asAsyncReset(),
        init: m.lit(initial_rhdl, width),
      })
    );

    q_reg.connect(
      push.mux(q.subWrap(m.lit(1, width)), pop.mux(q.add(m.lit(1, width)), q.pad(width + 1)).bits(width - 1, 0))
    );
    empty.connect(q.eq(m.lit(initial_rhdl, width)));
    full.connect(q.eq(m.lit(0, width)));
    q.connect(q_reg);
  }
);
