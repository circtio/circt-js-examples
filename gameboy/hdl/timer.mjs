// Timer from circt-rb-examples, gameboy/hdl/timer.rb.

import { defineModule } from '@circt/circt';

export const Timer = defineModule('game_boy_timer', (m) => {
  const reset = m.input('reset', 1);
  const clk_sys = m.input('clk_sys', 1);
  const ce = m.input('ce', 1);
  const irq = m.output('irq', 1);
  const cpu_sel = m.input('cpu_sel', 1);
  const cpu_addr = m.input('cpu_addr', 2);
  const cpu_wr = m.input('cpu_wr', 1);
  const cpu_di = m.input('cpu_di', 8);
  const cpu_do = m.output('cpu_do', 8);

  // Internal registers
  const clk_div = m.wire('clk_div', 10);
  const div = m.wire('div', 8);
  const tima = m.wire('tima', 8);
  const tma = m.wire('tma', 8);
  const tac = m.wire('tac', 3);

  // Overflow detection chain (4 cycle delay as in reference)
  const tima_overflow = m.wire('tima_overflow', 1);
  const tima_overflow_1 = m.wire('tima_overflow_1', 1);
  const tima_overflow_2 = m.wire('tima_overflow_2', 1);
  const tima_overflow_3 = m.wire('tima_overflow_3', 1);
  const tima_overflow_4 = m.wire('tima_overflow_4', 1);

  // Sample the selected, enabled divider output. A TAC write can create the same falling edge as a normal tick or a DIV reset.
  const timer_gate = m.wire('timer_gate', 1);
  const previous_gate = m.wire('previous_gate', 1);
  const timer_tick = m.wire('timer_tick', 1);

  // write_sig to DIV resets internal counter
  const reset_div = m.wire('reset_div', 1);
  const tac_reset = reset.asUInt().asUInt().asAsyncReset();

  // Clock divider - reset_div clears it, else increment on ce
  const clk_div_reg = m.dontTouch(
    m.reg('clk_div_reg', 10, { clock: clk_sys.asUInt().asClock(), reset: tac_reset, init: m.lit(8, 10) })
  );
  const div_reg = m.dontTouch(
    m.reg('div_reg', 8, { clock: clk_sys.asUInt().asClock(), reset: tac_reset, init: m.lit(0, 8) })
  );
  const previous_gate_reg = m.dontTouch(
    m.reg('previous_gate_reg', 1, { clock: clk_sys.asUInt().asClock(), reset: tac_reset, init: m.lit(0, 1) })
  );
  const tima_overflow_reg = m.dontTouch(
    m.reg('tima_overflow_reg', 1, { clock: clk_sys.asUInt().asClock(), reset: tac_reset, init: m.lit(0, 1) })
  );

  // Overflow chain - tima_overflow_1 is also cleared on TIMA write
  const tima_overflow_1_reg = m.dontTouch(
    m.reg('tima_overflow_1_reg', 1, { clock: clk_sys.asUInt().asClock(), reset: tac_reset, init: m.lit(0, 1) })
  );
  const tima_overflow_2_reg = m.dontTouch(
    m.reg('tima_overflow_2_reg', 1, { clock: clk_sys.asUInt().asClock(), reset: tac_reset, init: m.lit(0, 1) })
  );
  const tima_overflow_3_reg = m.dontTouch(
    m.reg('tima_overflow_3_reg', 1, { clock: clk_sys.asUInt().asClock(), reset: tac_reset, init: m.lit(0, 1) })
  );
  const tima_overflow_4_reg = m.dontTouch(
    m.reg('tima_overflow_4_reg', 1, { clock: clk_sys.asUInt().asClock(), reset: tac_reset, init: m.lit(0, 1) })
  );
  const irq_reg = m.dontTouch(
    m.reg('irq_reg', 1, { clock: clk_sys.asUInt().asClock(), reset: tac_reset, init: m.lit(0, 1) })
  );
  const tima_reg = m.dontTouch(
    m.reg('tima_reg', 8, { clock: clk_sys.asUInt().asClock(), reset: tac_reset, init: m.lit(0, 8) })
  );

  // TMA register - simple write
  const tma_reg = m.dontTouch(
    m.reg('tma_reg', 8, { clock: clk_sys.asUInt().asClock(), reset: tac_reset, init: m.lit(0, 8) })
  );

  // TAC register - simple write (only bits 0-2)
  const tac_reg = m.dontTouch(
    m.reg('tac_reg', 3, { clock: clk_sys.asUInt().asClock(), reset: tac_reset, init: m.lit(0, 3) })
  );

  clk_div_reg.connect(
    reset_div.mux(m.lit(2, 10), ce.mux(clk_div.add(m.lit(1, 10)), clk_div.pad(11)).bits(9, 0))
  );
  const div_reg_choice = cpu_sel
    .and(cpu_wr)
    .and(cpu_addr.eq(m.lit(0, 2)))
    .mux(
      m.lit(0, 8),
      clk_div
        .bits(7, 0)
        .eq(m.lit(0, 8))
        .mux(div.add(m.lit(1, 8)), div.pad(9))
        .bits(7, 0)
    );
  div_reg.connect(ce.mux(div_reg_choice, div));
  previous_gate_reg.connect(ce.mux(timer_gate, previous_gate));
  tima_overflow_reg.connect(
    ce.mux(timer_tick.and(tima.eq(m.lit(0xff, 8))).mux(m.lit(1, 1), m.lit(0, 1)), tima_overflow)
  );
  tima_overflow_1_reg.connect(
    ce.mux(
      cpu_sel
        .and(cpu_wr)
        .and(cpu_addr.eq(m.lit(1, 2)))
        .mux(m.lit(0, 1), tima_overflow),
      tima_overflow_1
    )
  );
  tima_overflow_2_reg.connect(ce.mux(tima_overflow_1, tima_overflow_2));
  tima_overflow_3_reg.connect(ce.mux(tima_overflow_2, tima_overflow_3));
  tima_overflow_4_reg.connect(ce.mux(tima_overflow_3, tima_overflow_4));
  irq_reg.connect(ce.mux(tima_overflow_3.mux(m.lit(1, 1), m.lit(0, 1)), irq));
  const tima_reg_choice = cpu_sel
    .and(cpu_wr)
    .and(cpu_addr.eq(m.lit(1, 2)))
    .and(tima_overflow_4.not())
    .mux(cpu_di, tima_overflow_3.mux(tma, timer_tick.mux(tima.add(m.lit(1, 8)), tima.pad(9)).bits(7, 0)));
  tima_reg.connect(
    ce.mux(
      tima_overflow_4
        .and(cpu_sel)
        .and(cpu_wr)
        .and(cpu_addr.eq(m.lit(2, 2)))
        .mux(cpu_di, tima_reg_choice),
      tima
    )
  );
  tma_reg.connect(
    ce
      .and(cpu_sel)
      .and(cpu_wr)
      .and(cpu_addr.eq(m.lit(2, 2)))
      .mux(cpu_di, tma)
  );
  tac_reg.connect(
    ce
      .and(cpu_sel)
      .and(cpu_wr)
      .and(cpu_addr.eq(m.lit(3, 2)))
      .mux(cpu_di.bits(2, 0), tac)
  );
  reset_div.connect(cpu_sel.and(cpu_wr).and(cpu_addr.eq(m.lit(0, 2))));
  const timer_gate_choice = tac
    .bits(1, 0)
    .eq(m.lit(1, 1))
    .mux(
      clk_div.bits(3),
      tac
        .bits(1, 0)
        .eq(m.lit(2, 2))
        .mux(clk_div.bits(5), tac.bits(1, 0).eq(m.lit(3, 2)).mux(clk_div.bits(7), m.lit(0, 1)))
    );
  const timer_gate_asUInt = tac
    .bits(2)
    .and(tac.bits(1, 0).eq(m.lit(0, 1)).mux(clk_div.bits(9), timer_gate_choice))
    .asUInt();
  timer_gate.connect(timer_gate_asUInt);
  timer_tick.connect(previous_gate.and(timer_gate_asUInt.not()));
  const cpu_do_choice = cpu_addr
    .eq(m.lit(1, 1))
    .mux(
      tima,
      cpu_addr.eq(m.lit(2, 2)).mux(tma, cpu_addr.eq(m.lit(3, 2)).mux(m.lit(0x1f, 5).cat(tac), m.lit(0xff, 8)))
    );

  // CPU read data mux
  cpu_do.connect(cpu_addr.eq(m.lit(0, 1)).mux(div, cpu_do_choice));
  clk_div.connect(clk_div_reg);
  div.connect(div_reg);
  previous_gate.connect(previous_gate_reg);
  tima_overflow.connect(tima_overflow_reg);
  tima_overflow_1.connect(tima_overflow_1_reg);
  tima_overflow_2.connect(tima_overflow_2_reg);
  tima_overflow_3.connect(tima_overflow_3_reg);
  tima_overflow_4.connect(tima_overflow_4_reg);
  irq.connect(irq_reg);
  tima.connect(tima_reg);
  tma.connect(tma_reg);
  tac.connect(tac_reg);
});
