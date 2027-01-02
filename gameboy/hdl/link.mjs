// Link from circt-rb-examples, gameboy/hdl/link.rb.

import { defineModule } from '@circt/circt';

export const Link = defineModule('game_boy_link', (m) => {
  const clk_sys = m.input('clk_sys', 1);
  const ce = m.input('ce', 1);
  const rst = m.input('rst', 1);
  const sel_sc = m.input('sel_sc', 1);
  const sel_sb = m.input('sel_sb', 1);
  const cpu_wr_n = m.input('cpu_wr_n', 1);
  const sc_start_in = m.input('sc_start_in', 1);
  const sc_int_clock_in = m.input('sc_int_clock_in', 1);
  const sb_in = m.input('sb_in', 8);
  const serial_clk_in = m.input('serial_clk_in', 1);
  const serial_data_in = m.input('serial_data_in', 1);
  const serial_clk_out = m.output('serial_clk_out', 1);
  const serial_data_out = m.output('serial_data_out', 1);
  const sb = m.output('sb', 8);
  const serial_irq = m.output('serial_irq', 1);
  const sc_start = m.output('sc_start', 1);
  const sc_int_clock = m.output('sc_int_clock', 1);

  // Internal state
  const sb_reg = m.wire('sb_reg', 8);
  const shift_counter = m.wire('shift_counter', 3);
  const transfer_active = m.wire('transfer_active', 1);
  const clock_counter = m.wire('clock_counter', 9);
  const prev_ext_clk = m.wire('prev_ext_clk', 1);
  const serial_irq_reset = rst.asUInt().asUInt().asAsyncReset();

  // Detect changes between enabled samples of the external clock.
  const prev_ext_clk_reg = m.dontTouch(
    m.reg('prev_ext_clk_reg', 1, {
      clock: clk_sys.asUInt().asClock(),
      reset: serial_irq_reset,
      init: m.lit(0, 1),
    })
  );
  const sb_reg_reg = m.dontTouch(
    m.reg('sb_reg_reg', 8, { clock: clk_sys.asUInt().asClock(), reset: serial_irq_reset, init: m.lit(0, 8) })
  );

  // SC clock mode latch (bit 0 on SC writes).
  const sc_int_clock_reg = m.dontTouch(
    m.reg('sc_int_clock_reg', 1, {
      clock: clk_sys.asUInt().asClock(),
      reset: serial_irq_reset,
      init: m.lit(0, 1),
    })
  );

  // Transfer state machine.
  const transfer_active_reg = m.dontTouch(
    m.reg('transfer_active_reg', 1, {
      clock: clk_sys.asUInt().asClock(),
      reset: serial_irq_reset,
      init: m.lit(0, 1),
    })
  );
  const shift_counter_reg = m.dontTouch(
    m.reg('shift_counter_reg', 3, {
      clock: clk_sys.asUInt().asClock(),
      reset: serial_irq_reset,
      init: m.lit(0, 3),
    })
  );
  const clock_counter_reg = m.dontTouch(
    m.reg('clock_counter_reg', 9, {
      clock: clk_sys.asUInt().asClock(),
      reset: serial_irq_reset,
      init: m.lit(0, 9),
    })
  );

  // Keep the final bit request asserted until IF samples it.
  const serial_irq_reg = m.dontTouch(
    m.reg('serial_irq_reg', 1, {
      clock: clk_sys.asUInt().asClock(),
      reset: serial_irq_reset,
      init: m.lit(0, 1),
    })
  );

  prev_ext_clk_reg.connect(ce.mux(serial_clk_in, prev_ext_clk));
  const internal_clock_tick = sc_int_clock.and(clock_counter.eq(m.lit(0x1ff, 9)));
  const clock_tick = transfer_active.and(
    internal_clock_tick.or(sc_int_clock.not().and(prev_ext_clk).and(serial_clk_in.not()))
  );
  sb_reg_reg.connect(
    ce
      .and(sel_sb)
      .and(cpu_wr_n.not())
      .mux(sb_in, ce.and(clock_tick).mux(sb_reg.bits(6, 0).cat(serial_data_in), sb_reg))
  );
  sc_int_clock_reg.connect(ce.and(sel_sc).and(cpu_wr_n.not()).mux(sc_int_clock_in, sc_int_clock));
  const start_transfer = ce.and(sel_sc).and(cpu_wr_n.not()).and(sc_start_in);
  const transfer_done = ce.and(clock_tick).and(shift_counter.eq(m.lit(7, 3)));
  transfer_active_reg.connect(start_transfer.mux(m.lit(1, 1), transfer_done.mux(m.lit(0, 1), transfer_active)));
  shift_counter_reg.connect(
    start_transfer.mux(
      m.lit(0, 3),
      ce
        .and(clock_tick)
        .mux(shift_counter.add(m.lit(1, 3)), shift_counter.pad(4))
        .bits(2, 0)
    )
  );
  const clock_counter_reg_choice = ce.and(internal_clock_tick).mux(
    m.lit(0, 9),
    ce
      .and(transfer_active)
      .and(sc_int_clock)
      .mux(clock_counter.add(m.lit(1, 9)), clock_counter.pad(10))
      .bits(8, 0)
  );
  clock_counter_reg.connect(clock_counter_reg_choice);
  serial_irq_reg.connect(ce.mux(transfer_done, serial_irq));

  // Output current SB value
  sb.connect(sb_reg);

  // Control signals
  sc_start.connect(transfer_active);

  // Serial data output is MSB of shift register
  serial_data_out.connect(sb_reg.bits(7));

  // Clock output when using internal clock
  serial_clk_out.connect(sc_int_clock.and(transfer_active).mux(clock_counter.bits(8), m.lit(1, 1)));
  prev_ext_clk.connect(prev_ext_clk_reg);
  sb_reg.connect(sb_reg_reg);
  sc_int_clock.connect(sc_int_clock_reg);
  transfer_active.connect(transfer_active_reg);
  shift_counter.connect(shift_counter_reg);
  clock_counter.connect(clock_counter_reg);
  serial_irq.connect(serial_irq_reg);
});
