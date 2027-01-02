// LCD from circt-rb-examples, gameboy/hdl/ppu/lcd.rb.

import { defineModule } from '@circt/circt';

export const LCD = defineModule('game_boy_lcd', (m) => {
  const clk = m.input('clk', 1);
  const ce = m.input('ce', 1);
  const reset = m.input('reset', 1);
  const lcd_on = m.input('lcd_on', 1);
  m.input('is_gbc', 1);
  const pixel_data = m.input('pixel_data', 15);
  m.input('pixel_valid', 1);
  const lcd_clk = m.output('lcd_clk', 1);
  const lcd_de = m.output('lcd_de', 1);
  const lcd_hsync = m.output('lcd_hsync', 1);
  const lcd_vsync = m.output('lcd_vsync', 1);
  const lcd_r = m.output('lcd_r', 5);
  const lcd_g = m.output('lcd_g', 5);
  const lcd_b = m.output('lcd_b', 5);

  // Internal counters
  const h_counter = m.wire('h_counter', 9);
  const v_counter = m.wire('v_counter', 8);
  const visible_area = m.wire('visible_area', 1);
  const v_counter_reset = reset.asUInt().asUInt().asAsyncReset();

  const h_counter_reg = m.dontTouch(
    m.reg('h_counter_reg', 9, { clock: clk.asUInt().asClock(), reset: v_counter_reset, init: m.lit(0, 9) })
  );
  const v_counter_reg = m.dontTouch(
    m.reg('v_counter_reg', 8, { clock: clk.asUInt().asClock(), reset: v_counter_reset, init: m.lit(0, 8) })
  );

  h_counter_reg.connect(
    lcd_on.mux(
      ce.mux(h_counter.eq(m.lit(0x1c7, 9)).mux(m.lit(0, 9), h_counter.add(m.lit(1, 9)).bits(8, 0)), h_counter),
      m.lit(0, 9)
    )
  );
  const v_counter_reg_choice = lcd_on.mux(
    ce
      .and(h_counter.eq(m.lit(0x1c7, 9)))
      .mux(v_counter.eq(m.lit(0x99, 8)).mux(m.lit(0, 8), v_counter.add(m.lit(1, 8)).bits(7, 0)), v_counter),
    m.lit(0, 8)
  );
  v_counter_reg.connect(v_counter_reg_choice);
  const lcd_de_enabled = lcd_on.and(h_counter.lt(m.lit(0xa0, 9))).and(v_counter.lt(m.lit(0x90, 8)));

  // Visible area detection
  visible_area.connect(lcd_de_enabled);

  // Output signals
  lcd_de.connect(lcd_de_enabled);
  lcd_clk.connect(ce);

  // Sync signals (active low)
  lcd_hsync.connect(
    h_counter
      .geq(m.lit(0xa8, 9))
      .and(h_counter.lt(m.lit(0xc8, 9)))
      .asUInt()
      .not()
      .asUInt()
  );
  lcd_vsync.connect(
    v_counter
      .geq(m.lit(0x91, 8))
      .and(v_counter.lt(m.lit(0x95, 8)))
      .asUInt()
      .not()
      .asUInt()
  );

  // RGB output
  lcd_r.connect(lcd_de_enabled.mux(pixel_data.bits(4, 0), m.lit(0, 5)));
  lcd_g.connect(lcd_de_enabled.mux(pixel_data.bits(9, 5), m.lit(0, 5)));
  lcd_b.connect(lcd_de_enabled.mux(pixel_data.bits(14, 10), m.lit(0, 5)));
  h_counter.connect(h_counter_reg);
  v_counter.connect(v_counter_reg);
});
