// MBC3 from circt-rb-examples, gameboy/hdl/mappers/mbc3.rb.

import { defineModule } from '@circt/circt';

export const MBC3 = defineModule('game_boy_mbc3', (m) => {
  const clk = m.input('clk', 1);
  const ce = m.input('ce', 1);
  const reset = m.input('reset', 1);
  const enable = m.input('enable', 1);
  const savestate_load = m.input('savestate_load', 1);
  const savestate_data = m.input('savestate_data', 16);
  const savestate_back = m.output('savestate_back', 16);
  const mbc30 = m.input('mbc30', 1);
  const cpu_addr = m.input('cpu_addr', 16);
  const cpu_di = m.input('cpu_di', 8);
  const cpu_wr = m.input('cpu_wr', 1);
  const cpu_rd = m.input('cpu_rd', 1);
  const cram_di = m.input('cram_di', 8);
  const cram_do = m.output('cram_do', 8);
  const cart_oe = m.output('cart_oe', 1);
  const ce_32k = m.input('ce_32k', 1);
  const rtc_time = m.input('rtc_time', 33);
  const bk_rtc_wr = m.input('bk_rtc_wr', 1);
  const bk_addr = m.input('bk_addr', 17);
  const bk_data = m.input('bk_data', 16);
  const rtc_timestamp_out = m.output('rtc_timestamp_out', 32);
  const rtc_savedtime_out = m.output('rtc_savedtime_out', 48);
  const rtc_inuse = m.output('rtc_inuse', 1);
  const rom_mask = m.input('rom_mask', 8);
  const ram_mask = m.input('ram_mask', 3);
  const has_ram = m.input('has_ram', 1);
  const cart_mbc_type = m.input('cart_mbc_type', 8);
  const rom_bank = m.output('rom_bank', 8);
  const ram_bank = m.output('ram_bank', 3);
  const ram_enable = m.output('ram_enable', 1);
  const has_battery = m.output('has_battery', 1);
  const rtc_mode = m.output('rtc_mode', 1);
  const rtc_seconds = m.output('rtc_seconds', 6);
  const rtc_minutes = m.output('rtc_minutes', 6);
  const rtc_hours = m.output('rtc_hours', 5);
  const rtc_days = m.output('rtc_days', 9);
  const rtc_halt = m.output('rtc_halt', 1);
  const rtc_overflow = m.output('rtc_overflow', 1);

  // Internal registers
  const ram_en = m.wire('ram_en', 1);
  const rom_bank_reg = m.wire('rom_bank_reg', 8);
  const ram_bank_reg = m.wire('ram_bank_reg', 3);
  const mode = m.wire('mode', 1);
  const rtc_index = m.wire('rtc_index', 3);
  const rtc_subseconds = m.wire('rtc_subseconds', 15);
  const rtc_secs = m.wire('rtc_secs', 6);
  const rtc_mins = m.wire('rtc_mins', 6);
  const rtc_hrs = m.wire('rtc_hrs', 5);
  const rtc_dys = m.wire('rtc_dys', 9);
  const rtc_hlt = m.wire('rtc_hlt', 1);
  const rtc_ovf = m.wire('rtc_ovf', 1);
  const rtc_latch = m.wire('rtc_latch', 1);
  const timestamp_toggle = m.wire('timestamp_toggle', 1);
  const saved_timestamp = m.wire('saved_timestamp', 32);
  const saved_clock = m.wire('saved_clock', 32);
  const elapsed = m.wire('elapsed', 32);
  const advanced = m.wire('advanced', 1);
  const rtc_overflow_reset = reset.asUInt().asUInt().asAsyncReset();

  const ram_en_reg = m.dontTouch(
    m.reg('ram_en_reg', 1, { clock: clk.asUInt().asClock(), reset: rtc_overflow_reset, init: m.lit(0, 1) })
  );
  const rom_bank_reg_reg = m.dontTouch(
    m.reg('rom_bank_reg_reg', 8, {
      clock: clk.asUInt().asClock(),
      reset: rtc_overflow_reset,
      init: m.lit(1, 8),
    })
  );
  const ram_bank_reg_reg = m.dontTouch(
    m.reg('ram_bank_reg_reg', 3, {
      clock: clk.asUInt().asClock(),
      reset: rtc_overflow_reset,
      init: m.lit(0, 3),
    })
  );
  const mode_reg = m.dontTouch(
    m.reg('mode_reg', 1, { clock: clk.asUInt().asClock(), reset: rtc_overflow_reset, init: m.lit(0, 1) })
  );
  const rtc_index_reg = m.dontTouch(
    m.reg('rtc_index_reg', 3, { clock: clk.asUInt().asClock(), reset: rtc_overflow_reset, init: m.lit(0, 3) })
  );
  const saved_timestamp_reg = m.dontTouch(
    m.reg('saved_timestamp_reg', 32, {
      clock: clk.asUInt().asClock(),
      reset: rtc_overflow_reset,
      init: m.lit(0, 32),
    })
  );
  const saved_clock_reg = m.dontTouch(
    m.reg('saved_clock_reg', 32, {
      clock: clk.asUInt().asClock(),
      reset: rtc_overflow_reset,
      init: m.lit(0, 32),
    })
  );
  const rtc_inuse_reg = m.dontTouch(
    m.reg('rtc_inuse_reg', 1, { clock: clk.asUInt().asClock(), reset: rtc_overflow_reset, init: m.lit(0, 1) })
  );
  const rtc_subseconds_reg = m.dontTouch(
    m.reg('rtc_subseconds_reg', 15, {
      clock: clk.asUInt().asClock(),
      reset: rtc_overflow_reset,
      init: m.lit(0, 15),
    })
  );
  const timestamp_toggle_reg = m.dontTouch(
    m.reg('timestamp_toggle_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: rtc_overflow_reset,
      init: m.lit(0, 1),
    })
  );
  const rtc_timestamp_out_reg = m.dontTouch(
    m.reg('rtc_timestamp_out_reg', 32, {
      clock: clk.asUInt().asClock(),
      reset: rtc_overflow_reset,
      init: m.lit(0, 32),
    })
  );
  const elapsed_reg = m.dontTouch(
    m.reg('elapsed_reg', 32, { clock: clk.asUInt().asClock(), reset: rtc_overflow_reset, init: m.lit(0, 32) })
  );
  const advanced_reg = m.dontTouch(
    m.reg('advanced_reg', 1, { clock: clk.asUInt().asClock(), reset: rtc_overflow_reset, init: m.lit(0, 1) })
  );
  const rtc_secs_reg = m.dontTouch(
    m.reg('rtc_secs_reg', 6, { clock: clk.asUInt().asClock(), reset: rtc_overflow_reset, init: m.lit(0, 6) })
  );
  const rtc_mins_reg = m.dontTouch(
    m.reg('rtc_mins_reg', 6, { clock: clk.asUInt().asClock(), reset: rtc_overflow_reset, init: m.lit(0, 6) })
  );
  const rtc_hrs_reg = m.dontTouch(
    m.reg('rtc_hrs_reg', 5, { clock: clk.asUInt().asClock(), reset: rtc_overflow_reset, init: m.lit(0, 5) })
  );
  const rtc_dys_reg = m.dontTouch(
    m.reg('rtc_dys_reg', 9, { clock: clk.asUInt().asClock(), reset: rtc_overflow_reset, init: m.lit(0, 9) })
  );
  const rtc_hlt_reg = m.dontTouch(
    m.reg('rtc_hlt_reg', 1, { clock: clk.asUInt().asClock(), reset: rtc_overflow_reset, init: m.lit(0, 1) })
  );
  const rtc_ovf_reg = m.dontTouch(
    m.reg('rtc_ovf_reg', 1, { clock: clk.asUInt().asClock(), reset: rtc_overflow_reset, init: m.lit(0, 1) })
  );
  const rtc_latch_reg = m.dontTouch(
    m.reg('rtc_latch_reg', 1, { clock: clk.asUInt().asClock(), reset: rtc_overflow_reset, init: m.lit(0, 1) })
  );
  const rtc_seconds_reg = m.dontTouch(
    m.reg('rtc_seconds_reg', 6, { clock: clk.asUInt().asClock(), reset: rtc_overflow_reset, init: m.lit(0, 6) })
  );
  const rtc_minutes_reg = m.dontTouch(
    m.reg('rtc_minutes_reg', 6, { clock: clk.asUInt().asClock(), reset: rtc_overflow_reset, init: m.lit(0, 6) })
  );
  const rtc_hours_reg = m.dontTouch(
    m.reg('rtc_hours_reg', 5, { clock: clk.asUInt().asClock(), reset: rtc_overflow_reset, init: m.lit(0, 5) })
  );
  const rtc_days_reg = m.dontTouch(
    m.reg('rtc_days_reg', 9, { clock: clk.asUInt().asClock(), reset: rtc_overflow_reset, init: m.lit(0, 9) })
  );
  const rtc_halt_reg = m.dontTouch(
    m.reg('rtc_halt_reg', 1, { clock: clk.asUInt().asClock(), reset: rtc_overflow_reset, init: m.lit(0, 1) })
  );
  const rtc_overflow_reg = m.dontTouch(
    m.reg('rtc_overflow_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: rtc_overflow_reset,
      init: m.lit(0, 1),
    })
  );

  const write = enable.and(ce).and(cpu_wr).and(savestate_load.not());
  const ram_en_reg_choice = savestate_load.mux(
    savestate_data.bits(15),
    write.and(cpu_addr.bits(15, 13).eq(m.lit(0, 3))).mux(cpu_di.bits(3, 0).eq(m.lit(0xa, 4)), ram_en)
  );
  ram_en_reg.connect(enable.not().mux(m.lit(0, 1), ram_en_reg_choice));
  const rom_number = mbc30.mux(cpu_di, m.lit(0, 1).cat(cpu_di.bits(6, 0)));
  const rom_bank_reg_reg_choice = savestate_load.mux(
    savestate_data.bits(7, 0),
    write
      .and(cpu_addr.bits(15, 13).eq(m.lit(1, 3)))
      .mux(rom_number.eq(m.lit(0, 8)).mux(m.lit(1, 8), rom_number), rom_bank_reg)
  );
  rom_bank_reg_reg.connect(enable.not().mux(m.lit(1, 8), rom_bank_reg_reg_choice));
  const select_bank = write.and(cpu_addr.bits(15, 13).eq(m.lit(2, 3)));
  const ram_bank_reg_reg_choice = enable
    .not()
    .mux(
      m.lit(0, 3),
      savestate_load.mux(
        savestate_data.bits(11, 9),
        select_bank.and(cpu_di.bits(3).not().asUInt()).mux(cpu_di.bits(2, 0), ram_bank_reg)
      )
    );
  ram_bank_reg_reg.connect(ram_bank_reg_reg_choice);
  mode_reg.connect(
    enable
      .not()
      .mux(m.lit(0, 1), savestate_load.mux(savestate_data.bits(14), select_bank.mux(cpu_di.bits(3), mode)))
  );
  rtc_index_reg.connect(select_bank.and(cpu_di.bits(3)).mux(cpu_di.bits(2, 0), rtc_index));
  const saved_timestamp_reg_choice = enable
    .and(bk_rtc_wr)
    .and(bk_addr.bits(7, 0).eq(m.lit(0, 8)))
    .mux(
      saved_timestamp.bits(31, 16).cat(bk_data),
      enable
        .and(bk_rtc_wr)
        .and(bk_addr.bits(7, 0).eq(m.lit(1, 8)))
        .mux(bk_data.cat(saved_timestamp.bits(15, 0)), saved_timestamp)
    );
  saved_timestamp_reg.connect(saved_timestamp_reg_choice);
  const saved_clock_reg_choice = enable
    .and(bk_rtc_wr)
    .and(bk_addr.bits(7, 0).eq(m.lit(2, 8)))
    .mux(
      saved_clock.bits(31, 16).cat(bk_data),
      enable
        .and(bk_rtc_wr)
        .and(bk_addr.bits(7, 0).eq(m.lit(3, 8)))
        .mux(bk_data.cat(saved_clock.bits(15, 0)), saved_clock)
    );
  saved_clock_reg.connect(saved_clock_reg_choice);
  const restore = enable.and(bk_rtc_wr).and(bk_addr.bits(7, 0).eq(m.lit(4, 8)));
  rtc_inuse_reg.connect(rtc_inuse.or(restore).or(select_bank.and(cpu_di.bits(3))));
  const rtc_write = write
    .and(cpu_addr.bits(15, 13).eq(m.lit(5, 3)))
    .and(mode)
    .and(ram_en);
  const set_seconds = rtc_write.and(rtc_index.eq(m.lit(0, 3)));
  const count = ce_32k.and(rtc_hlt.not()).and(rtc_write.not());
  rtc_subseconds_reg.connect(
    restore
      .or(set_seconds)
      .mux(m.lit(0, 15), count.mux(rtc_subseconds.add(m.lit(1, 15)), rtc_subseconds.pad(16)).bits(14, 0))
  );
  timestamp_toggle_reg.connect(enable.mux(rtc_time.bits(32), timestamp_toggle));
  const second = count.and(rtc_subseconds.eq(m.lit(0x7fff, 15)));
  const rtc_timestamp_out_reg_choice = enable
    .and(rtc_time.bits(32).neq(timestamp_toggle))
    .mux(
      rtc_time.bits(31, 0),
      second.mux(rtc_timestamp_out.add(m.lit(1, 32)), rtc_timestamp_out.pad(33)).bits(31, 0)
    );
  rtc_timestamp_out_reg.connect(rtc_timestamp_out_reg_choice);
  const delta = rtc_timestamp_out
    .gt(saved_timestamp)
    .and(saved_clock.bits(28).not().asUInt())
    .asUInt()
    .mux(rtc_timestamp_out.subWrap(saved_timestamp), m.lit(0, 32));
  const fast_tick = elapsed
    .neq(m.lit(0, 32))
    .and(advanced.not())
    .asUInt()
    .and(second.not())
    .asUInt()
    .and(rtc_write.not())
    .asUInt()
    .and(rtc_hlt.not())
    .asUInt();
  elapsed_reg.connect(restore.mux(delta, fast_tick.mux(elapsed.subWrap(m.lit(1, 32)), elapsed)));
  advanced_reg.connect(restore.not().and(fast_tick.or(second).asUInt()));
  const tick_m = fast_tick
    .or(second)
    .asUInt()
    .and(rtc_secs.eq(m.lit(0x3b, 6)))
    .asUInt();
  const rtc_secs_reg_choice = set_seconds.mux(
    cpu_di.bits(5, 0),
    tick_m.mux(
      m.lit(0, 6),
      fast_tick
        .or(second)
        .asUInt()
        .mux(rtc_secs.add(m.lit(1, 6)), rtc_secs.pad(7))
        .bits(5, 0)
    )
  );
  rtc_secs_reg.connect(restore.mux(saved_clock.bits(5, 0), rtc_secs_reg_choice));
  const tick_h = tick_m.and(rtc_mins.eq(m.lit(0x3b, 6))).asUInt();
  const rtc_mins_reg_choice = rtc_write
    .and(rtc_index.eq(m.lit(1, 3)))
    .mux(
      cpu_di.bits(5, 0),
      tick_h.mux(m.lit(0, 6), tick_m.mux(rtc_mins.add(m.lit(1, 6)), rtc_mins.pad(7)).bits(5, 0))
    );
  rtc_mins_reg.connect(restore.mux(saved_clock.bits(11, 6), rtc_mins_reg_choice));
  const tick_d = tick_h.and(rtc_hrs.eq(m.lit(0x17, 5))).asUInt();
  const rtc_hrs_reg_choice = rtc_write
    .and(rtc_index.eq(m.lit(2, 3)))
    .mux(
      cpu_di.bits(4, 0),
      tick_d.mux(m.lit(0, 5), tick_h.mux(rtc_hrs.add(m.lit(1, 5)), rtc_hrs.pad(6)).bits(4, 0))
    );
  rtc_hrs_reg.connect(restore.mux(saved_clock.bits(16, 12), rtc_hrs_reg_choice));
  const set_control = rtc_write.and(rtc_index.eq(m.lit(4, 3)));
  const rtc_dys_reg_choice = rtc_write
    .and(rtc_index.eq(m.lit(3, 3)))
    .mux(
      rtc_dys.bits(8).asUInt().cat(cpu_di),
      set_control.mux(
        cpu_di.bits(0).asUInt().cat(rtc_dys.bits(7, 0)),
        tick_d.mux(rtc_dys.add(m.lit(1, 9)), rtc_dys.pad(10)).bits(8, 0)
      )
    );
  rtc_dys_reg.connect(restore.mux(saved_clock.bits(25, 17), rtc_dys_reg_choice));
  rtc_hlt_reg.connect(restore.mux(saved_clock.bits(28), set_control.mux(cpu_di.bits(6), rtc_hlt)));
  rtc_ovf_reg.connect(
    restore.mux(
      saved_clock.bits(27),
      set_control.mux(cpu_di.bits(7), rtc_ovf.or(tick_d.and(rtc_dys.eq(m.lit(0x1ff, 9))).asUInt()))
    )
  );
  const latch_write = write.and(cpu_addr.bits(15, 13).eq(m.lit(3, 3))).and(cpu_di.bits(7, 1).eq(m.lit(0, 7)));
  rtc_latch_reg.connect(latch_write.mux(cpu_di.bits(0), rtc_latch));
  const capture = latch_write.and(rtc_latch.not()).and(cpu_di.bits(0));
  rtc_seconds_reg.connect(capture.mux(rtc_secs, rtc_seconds));
  rtc_minutes_reg.connect(capture.mux(rtc_mins, rtc_minutes));
  rtc_hours_reg.connect(capture.mux(rtc_hrs, rtc_hours));
  rtc_days_reg.connect(capture.mux(rtc_dys, rtc_days));
  rtc_halt_reg.connect(capture.mux(rtc_hlt, rtc_halt));
  rtc_overflow_reg.connect(capture.mux(rtc_ovf, rtc_overflow));
  rtc_mode.connect(mode);
  ram_enable.connect(enable.and(ram_en).and(mode.not()).and(has_ram));
  rom_bank.connect(rom_bank_reg.eq(m.lit(0, 8)).mux(m.lit(1, 8), rom_bank_reg).and(rom_mask));
  ram_bank.connect(ram_bank_reg.and(ram_mask));
  has_battery.connect(
    cart_mbc_type
      .eq(m.lit(0xf, 8))
      .or(cart_mbc_type.eq(m.lit(0x10, 8)))
      .asUInt()
      .or(cart_mbc_type.eq(m.lit(0x13, 8)))
      .asUInt()
  );
  const cart_oe_enabled = enable
    .and(cpu_rd)
    .and(cpu_wr.not())
    .and(
      cpu_addr
        .bits(15)
        .not()
        .asUInt()
        .or(cpu_addr.bits(15, 13).eq(m.lit(5, 3)).and(ram_en).asUInt().and(mode.or(has_ram)).asUInt())
        .asUInt()
    );
  cart_oe.connect(cart_oe_enabled);
  const rtc_byte = rtc_index
    .eq(m.lit(3, 2))
    .mux(
      rtc_days.bits(7, 0),
      rtc_index
        .eq(m.lit(4, 3))
        .mux(rtc_overflow.cat(rtc_halt).cat(m.lit(0, 5)).cat(rtc_days.bits(8).asUInt()), m.lit(0xff, 8))
    );
  const rtc_byte_2 = rtc_index
    .eq(m.lit(0, 1))
    .mux(
      m.lit(0, 2).cat(rtc_seconds),
      rtc_index
        .eq(m.lit(1, 1))
        .mux(m.lit(0, 2).cat(rtc_minutes), rtc_index.eq(m.lit(2, 2)).mux(m.lit(0, 3).cat(rtc_hours), rtc_byte))
    );
  cram_do.connect(
    enable.and(ram_en).mux(mode.mux(rtc_byte_2, has_ram.mux(cram_di, m.lit(0xff, 8))), m.lit(0xff, 8))
  );

  // Match the mapper and RTC backup layouts, including reserved bits.
  savestate_back.connect(
    ram_en.cat(mode).cat(m.lit(0, 2)).cat(ram_bank_reg).cat(m.lit(0, 1)).cat(rom_bank_reg)
  );
  rtc_savedtime_out.connect(
    m
      .lit(0, 19)
      .cat(rtc_hlt)
      .cat(rtc_ovf)
      .cat(m.lit(0, 1))
      .cat(rtc_dys)
      .cat(rtc_hrs)
      .cat(rtc_mins)
      .cat(rtc_secs)
  );
  ram_en.connect(ram_en_reg);
  rom_bank_reg.connect(rom_bank_reg_reg);
  ram_bank_reg.connect(ram_bank_reg_reg);
  mode.connect(mode_reg);
  rtc_index.connect(rtc_index_reg);
  saved_timestamp.connect(saved_timestamp_reg);
  saved_clock.connect(saved_clock_reg);
  rtc_inuse.connect(rtc_inuse_reg);
  rtc_subseconds.connect(rtc_subseconds_reg);
  timestamp_toggle.connect(timestamp_toggle_reg);
  rtc_timestamp_out.connect(rtc_timestamp_out_reg);
  elapsed.connect(elapsed_reg);
  advanced.connect(advanced_reg);
  rtc_secs.connect(rtc_secs_reg);
  rtc_mins.connect(rtc_mins_reg);
  rtc_hrs.connect(rtc_hrs_reg);
  rtc_dys.connect(rtc_dys_reg);
  rtc_hlt.connect(rtc_hlt_reg);
  rtc_ovf.connect(rtc_ovf_reg);
  rtc_latch.connect(rtc_latch_reg);
  rtc_seconds.connect(rtc_seconds_reg);
  rtc_minutes.connect(rtc_minutes_reg);
  rtc_hours.connect(rtc_hours_reg);
  rtc_days.connect(rtc_days_reg);
  rtc_halt.connect(rtc_halt_reg);
  rtc_overflow.connect(rtc_overflow_reg);
});
