// SpeedControl from circt-rb-examples, gameboy/hdl/speedcontrol.rb.

import { defineModule } from '@circt/circt';

export const SpeedControl = defineModule('game_boy_speed_control', (m) => {
  const clk_sys = m.input('clk_sys', 1);
  const reset = m.input('reset', 1);
  const pause = m.input('pause', 1);
  const speedup = m.input('speedup', 1);
  m.input('cart_act', 1);
  m.input('dma_on', 1);
  const ce = m.output('ce', 1);
  const ce_n = m.output('ce_n', 1);
  const ce_2x = m.output('ce_2x', 1);

  // Internal state
  const clkdiv = m.wire('clkdiv', 3);

  const clkdiv_reg = m.dontTouch(
    m.reg('clkdiv_reg', 3, {
      clock: clk_sys.asUInt().asClock(),
      reset: reset.asUInt().asUInt().asAsyncReset(),
      init: m.lit(0, 3),
    })
  );

  clkdiv_reg.connect(
    pause.mux(clkdiv, speedup.mux(m.lit(0, 3), clkdiv.add(m.lit(1, 3)).and(m.lit(7, 3)).bits(2, 0)))
  );
  ce.connect(pause.not().and(speedup.or(clkdiv.eq(m.lit(0, 3)))));
  ce_n.connect(
    pause
      .not()
      .and(speedup.not())
      .and(clkdiv.eq(m.lit(4, 3)))
  );
  ce_2x.connect(pause.not().and(speedup.or(clkdiv.and(m.lit(3, 3)).eq(m.lit(0, 3)))));
  clkdiv.connect(clkdiv_reg);
});
