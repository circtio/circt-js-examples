// Video from circt-rb-examples, gameboy/hdl/ppu/video.rb.

import { defineModule } from '@circt/circt';
import { Sprites } from './sprites.mjs';

// The boot ROM starts the LCD disabled. Standalone video starts with LCDC set.
export const Video = defineModule('game_boy_video', { reset_lcdc: 0x91 }, (m, { reset_lcdc }) => {
  const reset = m.input('reset', 1);
  const clk = m.input('clk', 1);
  const ce = m.input('ce', 1);
  m.input('ce_n', 1);
  const ce_cpu = m.input('ce_cpu', 1);
  const is_gbc = m.input('is_gbc', 1);
  const isGBC_mode = m.input('isGBC_mode', 1);
  const megaduck = m.input('megaduck', 1);
  const boot_rom_en = m.input('boot_rom_en', 1);
  const cpu_sel_oam = m.input('cpu_sel_oam', 1);
  const cpu_sel_reg = m.input('cpu_sel_reg', 1);
  const cpu_addr = m.input('cpu_addr', 8);
  const cpu_wr = m.input('cpu_wr', 1);
  const cpu_di = m.input('cpu_di', 8);
  const cpu_do = m.output('cpu_do', 8);
  const lcd_on = m.output('lcd_on', 1);
  const lcd_clkena = m.output('lcd_clkena', 1);
  const lcd_data = m.output('lcd_data', 15);
  const lcd_data_gb = m.output('lcd_data_gb', 2);
  const lcd_vsync = m.output('lcd_vsync', 1);
  const irq = m.output('irq', 1);
  const vblank_irq = m.output('vblank_irq', 1);
  const mode = m.output('mode', 2);
  const oam_cpu_allow = m.output('oam_cpu_allow', 1);
  const vram_cpu_allow = m.output('vram_cpu_allow', 1);
  const vram_rd = m.output('vram_rd', 1);
  const vram_addr = m.output('vram_addr', 13);
  const vram_data = m.input('vram_data', 8);
  const vram1_data = m.input('vram1_data', 8);
  const dma_rd = m.output('dma_rd', 1);
  const dma_addr = m.output('dma_addr', 16);
  const dma_data = m.input('dma_data', 8);
  m.input('extra_spr_en', 1);
  m.input('extra_wait', 1);
  const savestate_oamram_addr = m.input('savestate_oamram_addr', 8);
  const savestate_oamram_wren = m.input('savestate_oamram_wren', 1);
  const savestate_oamram_write_data = m.input('savestate_oamram_write_data', 8);
  const savestate_oamram_read_data = m.output('savestate_oamram_read_data', 8);

  // Internal registers FF40 - LCDC (LCD Control)
  const lcdc = m.wire('lcdc', 8);
  const lcdc_on = m.wire('lcdc_on', 1);
  const lcdc_win_tile_map = m.wire('lcdc_win_tile_map', 1);
  const lcdc_win_ena = m.wire('lcdc_win_ena', 1);
  const lcdc_tile_data_sel = m.wire('lcdc_tile_data_sel', 1);
  const lcdc_bg_tile_map = m.wire('lcdc_bg_tile_map', 1);
  const lcdc_spr_siz = m.wire('lcdc_spr_siz', 1);
  const lcdc_spr_ena = m.wire('lcdc_spr_ena', 1);
  const lcdc_bg_ena = m.wire('lcdc_bg_ena', 1);

  // FF41 - STAT (LCD Status)
  const stat = m.wire('stat', 8);

  // FF42-FF43 - SCY, SCX (Scroll)
  const scy = m.wire('scy', 8);
  const scx = m.wire('scx', 8);

  // FF44 - LY (Line counter, read-only)
  const h_cnt = m.wire('h_cnt', 7);
  const h_div_cnt = m.wire('h_div_cnt', 2);
  const v_cnt = m.wire('v_cnt', 8);
  const ly = m.wire('ly', 8);
  const lyc_match = m.wire('lyc_match', 1);

  // FF45 - LYC (LY Compare)
  const lyc = m.wire('lyc', 8);

  // FF46 - DMA
  const dma_reg = m.wire('dma_reg', 8);
  const dma_active = m.wire('dma_active', 1);
  const dma_cnt = m.wire('dma_cnt', 10);

  // FF47-FF49 - Palettes (DMG)
  const bgp = m.wire('bgp', 8);
  const obp0 = m.wire('obp0', 8);
  const obp1 = m.wire('obp1', 8);

  // FF4A-FF4B - WY, WX (Window position)
  const wy = m.wire('wy', 8);
  const wx = m.wire('wx', 8);

  // FF68-FF6B - Color palettes (GBC)
  const bgpi = m.wire('bgpi', 6);
  const bgpi_ai = m.wire('bgpi_ai', 1);
  const obpi = m.wire('obpi', 6);
  const obpi_ai = m.wire('obpi_ai', 1);
  const opri = m.wire('opri', 1);
  const prio_dmg = m.wire('prio_dmg', 1);
  const palette_wr = m.wire('palette_wr', 1);
  const palette_addr = m.wire('palette_addr', 7);
  const palette_data = m.wire('palette_data', 8);
  const color_lo = m.wire('color_lo', 8);
  const color_hi = m.wire('color_hi', 8);

  // Mode signals
  const stat_level = m.wire('stat_level', 1);
  const stat_last = m.wire('stat_last', 1);
  const mode_wire = m.wire('mode_wire', 2);
  const vblank = m.wire('vblank', 1);
  const oam_eval = m.wire('oam_eval', 1);
  const mode3 = m.wire('mode3', 1);
  const drawing_last_dot = m.wire('drawing_last_dot', 1);
  const line_end = m.wire('line_end', 1);
  const dot = m.wire('dot', 9);
  const fetch_active = m.wire('fetch_active', 1);
  const row_valid = m.wire('row_valid', 1);
  const window_start = m.wire('window_start', 1);
  const window_active = m.wire('window_active', 1);
  const window_carry = m.wire('window_carry', 1);
  const window_clip = m.wire('window_clip', 3);
  const pcnt = m.wire('pcnt', 8);
  const win_line = m.wire('win_line', 8);
  const discard = m.wire('discard', 3);
  const fetch_phase = m.wire('fetch_phase', 3);
  const fetch_col = m.wire('fetch_col', 5);
  const tile_num = m.wire('tile_num', 8);
  const tile_attr = m.wire('tile_attr', 8);
  const tile_lo = m.wire('tile_lo', 8);
  const tile_byte = m.wire('tile_byte', 8);
  const fifo_lo = m.wire('fifo_lo', 8);
  const fifo_hi = m.wire('fifo_hi', 8);
  const fifo_attr = m.wire('fifo_attr', 8);
  const pixel_color = m.wire('pixel_color', 2);
  const palette_color = m.wire('palette_color', 2);
  const pixel_pop = m.wire('pixel_pop', 1);

  // Bit 7 enables the DMG shade, bit 6 selects OBJ and bits 5..3 select the CGB palette. Bit 2 selects OBP1 and bits 1..0 are color.
  const palette_index = m.wire('palette_index', 8);
  const palette_valid = m.wire('palette_valid', 1);
  const lcd_valid = m.wire('lcd_valid', 1);
  const lcd_shade = m.wire('lcd_shade', 2);
  const lcd_rgb = m.wire('lcd_rgb', 15);

  // OAM search, DMA and OBJ tile fetch. Each queue entry carries the rank, BG priority, CGB palette, DMG palette and color (4+1+3+1+2).
  const draw_dot = m.wire('draw_dot', 9);
  const obj_ce = m.wire('obj_ce', 1);
  const obj_scan_ready = m.wire('obj_scan_ready', 1);
  const obj_x = m.wire('obj_x', 8);
  const obj_tile = m.wire('obj_tile', 6);
  const last_obj_tile = m.wire('last_obj_tile', 6);
  const obj_elapsed = m.wire('obj_elapsed', 4);
  const obj_delay = m.wire('obj_delay', 3);
  const obj_reset = m.wire('obj_reset', 1);
  const obj_match = m.wire('obj_match', 1);
  const obj_active = m.wire('obj_active', 1);
  const obj_done = m.wire('obj_done', 1);
  const obj_addr = m.wire('obj_addr', 11);
  const obj_attr = m.wire('obj_attr', 8);
  const obj_index = m.wire('obj_index', 4);
  const obj_clip = m.wire('obj_clip', 3);
  const obj_phase = m.wire('obj_phase', 3);
  const obj_byte = m.wire('obj_byte', 8);
  const obj_lo = m.wire('obj_lo', 8);
  const obj_bits_lo = m.wire('obj_bits_lo', 8);
  const obj_bits_hi = m.wire('obj_bits_hi', 8);
  const obj_visible = m.wire('obj_visible', 1);
  const oam_we = m.wire('oam_we', 1);
  const oam_addr = m.wire('oam_addr', 8);
  const oam_data = m.wire('oam_data', 8);
  const oam_byte = m.wire('oam_byte', 8);
  const fifo_obj_0 = m.wire('fifo_obj_0', 11);
  const fifo_obj_1 = m.wire('fifo_obj_1', 11);
  const fifo_obj_2 = m.wire('fifo_obj_2', 11);
  const fifo_obj_3 = m.wire('fifo_obj_3', 11);
  const fifo_obj_4 = m.wire('fifo_obj_4', 11);
  const fifo_obj_5 = m.wire('fifo_obj_5', 11);
  const fifo_obj_6 = m.wire('fifo_obj_6', 11);
  const fifo_obj_7 = m.wire('fifo_obj_7', 11);

  // FF69 and FF6B expose two banks of 32 little-endian RGB555 colors.
  const palettes = m.memory('palettes', 8, { depth: 128 });

  const sprites_unit = m.instance('sprites_unit', Sprites);
  const palettes_read = palettes.read(palette_addr, { clock: clk.asUInt().asClock() });
  const color = palette_index.bits(6, 3).cat(palette_index.bits(1, 0));
  const palettes_read_2 = palettes.read(color.cat(m.lit(0, 1)), { clock: clk.asUInt().asClock() });
  const palettes_read_3 = palettes.read(color.cat(m.lit(1, 1)), { clock: clk.asUInt().asClock() });
  const wx_reset = reset.asUInt().asUInt().asAsyncReset();

  const h_div_cnt_reg = m.dontTouch(
    m.reg('h_div_cnt_reg', 2, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 2) })
  );
  const h_cnt_reg = m.dontTouch(
    m.reg('h_cnt_reg', 7, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 7) })
  );
  const v_cnt_reg = m.dontTouch(
    m.reg('v_cnt_reg', 8, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 8) })
  );
  const pcnt_reg = m.dontTouch(
    m.reg('pcnt_reg', 8, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 8) })
  );
  const palette_index_reg = m.dontTouch(
    m.reg('palette_index_reg', 8, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 8) })
  );
  const palette_valid_reg = m.dontTouch(
    m.reg('palette_valid_reg', 1, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 1) })
  );
  const lcd_valid_reg = m.dontTouch(
    m.reg('lcd_valid_reg', 1, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 1) })
  );
  const lcd_shade_reg = m.dontTouch(
    m.reg('lcd_shade_reg', 2, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 2) })
  );
  const lcd_rgb_reg = m.dontTouch(
    m.reg('lcd_rgb_reg', 15, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 15) })
  );
  const draw_dot_reg = m.dontTouch(
    m.reg('draw_dot_reg', 9, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0x50, 9) })
  );
  const drawing_last_dot_reg = m.dontTouch(
    m.reg('drawing_last_dot_reg', 1, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 1) })
  );
  const obj_scan_ready_reg = m.dontTouch(
    m.reg('obj_scan_ready_reg', 1, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(1, 1) })
  );
  const window_active_reg = m.dontTouch(
    m.reg('window_active_reg', 1, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 1) })
  );
  const win_line_reg = m.dontTouch(
    m.reg('win_line_reg', 8, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 8) })
  );
  const window_carry_reg = m.dontTouch(
    m.reg('window_carry_reg', 1, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 1) })
  );
  const fetch_phase_reg = m.dontTouch(
    m.reg('fetch_phase_reg', 3, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 3) })
  );
  const fetch_col_reg = m.dontTouch(
    m.reg('fetch_col_reg', 5, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 5) })
  );
  const tile_num_reg = m.dontTouch(
    m.reg('tile_num_reg', 8, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 8) })
  );
  const tile_attr_reg = m.dontTouch(
    m.reg('tile_attr_reg', 8, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 8) })
  );
  const tile_lo_reg = m.dontTouch(
    m.reg('tile_lo_reg', 8, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 8) })
  );
  const discard_reg = m.dontTouch(
    m.reg('discard_reg', 3, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 3) })
  );
  const row_valid_reg = m.dontTouch(
    m.reg('row_valid_reg', 1, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 1) })
  );
  const fifo_attr_reg = m.dontTouch(
    m.reg('fifo_attr_reg', 8, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 8) })
  );
  const fifo_lo_reg = m.dontTouch(
    m.reg('fifo_lo_reg', 8, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 8) })
  );
  const fifo_hi_reg = m.dontTouch(
    m.reg('fifo_hi_reg', 8, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 8) })
  );
  const obj_elapsed_reg = m.dontTouch(
    m.reg('obj_elapsed_reg', 4, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 4) })
  );

  // Non-window tile 31 is outside the fetched range of X + fine scroll.
  const last_obj_tile_reg = m.dontTouch(
    m.reg('last_obj_tile_reg', 6, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0x1f, 6) })
  );
  const obj_lo_reg = m.dontTouch(
    m.reg('obj_lo_reg', 8, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 8) })
  );
  const fifo_obj_0_reg = m.dontTouch(
    m.reg('fifo_obj_0_reg', 11, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 11) })
  );
  const fifo_obj_1_reg = m.dontTouch(
    m.reg('fifo_obj_1_reg', 11, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 11) })
  );
  const fifo_obj_2_reg = m.dontTouch(
    m.reg('fifo_obj_2_reg', 11, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 11) })
  );
  const fifo_obj_3_reg = m.dontTouch(
    m.reg('fifo_obj_3_reg', 11, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 11) })
  );
  const fifo_obj_4_reg = m.dontTouch(
    m.reg('fifo_obj_4_reg', 11, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 11) })
  );
  const fifo_obj_5_reg = m.dontTouch(
    m.reg('fifo_obj_5_reg', 11, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 11) })
  );
  const fifo_obj_6_reg = m.dontTouch(
    m.reg('fifo_obj_6_reg', 11, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 11) })
  );
  const fifo_obj_7_reg = m.dontTouch(
    m.reg('fifo_obj_7_reg', 11, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 11) })
  );

  // IF samples requests only on a CPU enable. Hold the edge until that sample, including when the clock divider is active.
  const stat_last_reg = m.dontTouch(
    m.reg('stat_last_reg', 1, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 1) })
  );
  const bgpi_reg = m.dontTouch(
    m.reg('bgpi_reg', 6, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 6) })
  );
  const bgpi_ai_reg = m.dontTouch(
    m.reg('bgpi_ai_reg', 1, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 1) })
  );
  const obpi_reg = m.dontTouch(
    m.reg('obpi_reg', 6, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 6) })
  );
  const obpi_ai_reg = m.dontTouch(
    m.reg('obpi_ai_reg', 1, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 1) })
  );
  const opri_reg = m.dontTouch(
    m.reg('opri_reg', 1, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 1) })
  );
  const prio_dmg_reg = m.dontTouch(
    m.reg('prio_dmg_reg', 1, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 1) })
  );

  // DMA engine
  const dma_active_reg = m.dontTouch(
    m.reg('dma_active_reg', 1, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 1) })
  );
  const dma_cnt_reg = m.dontTouch(
    m.reg('dma_cnt_reg', 10, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 10) })
  );

  // Register writes
  const lcdc_reg = m.dontTouch(
    m.reg('lcdc_reg', 8, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(reset_lcdc, 8) })
  );
  const stat_reg = m.dontTouch(
    m.reg('stat_reg', 8, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 8) })
  );
  const scy_reg = m.dontTouch(
    m.reg('scy_reg', 8, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 8) })
  );
  const scx_reg = m.dontTouch(
    m.reg('scx_reg', 8, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 8) })
  );
  const lyc_reg = m.dontTouch(
    m.reg('lyc_reg', 8, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 8) })
  );
  const dma_reg_reg = m.dontTouch(
    m.reg('dma_reg_reg', 8, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 8) })
  );
  const bgp_reg = m.dontTouch(
    m.reg('bgp_reg', 8, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0xfc, 8) })
  );
  const obp0_reg = m.dontTouch(
    m.reg('obp0_reg', 8, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0xff, 8) })
  );
  const obp1_reg = m.dontTouch(
    m.reg('obp1_reg', 8, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0xff, 8) })
  );
  const wy_reg = m.dontTouch(
    m.reg('wy_reg', 8, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 8) })
  );
  const wx_reg = m.dontTouch(
    m.reg('wx_reg', 8, { clock: clk.asUInt().asClock(), reset: wx_reset, init: m.lit(0, 8) })
  );
  palettes.write(palette_addr, cpu_di, { clock: clk.asUInt().asClock(), enable: palette_wr.bits(0) });

  sprites_unit.field('clk').connect(clk);
  sprites_unit.field('ce').connect(obj_ce);
  sprites_unit.field('ce_cpu').connect(ce_cpu);
  sprites_unit.field('size16').connect(lcdc_spr_siz);
  sprites_unit.field('sprite_en').connect(lcdc_spr_ena);
  sprites_unit.field('is_gbc').connect(is_gbc);
  sprites_unit.field('lcd_on').connect(lcdc_on);
  sprites_unit.field('v_cnt').connect(v_cnt);
  sprites_unit.field('h_cnt').connect(obj_x);
  sprites_unit.field('oam_eval').connect(oam_eval);
  sprites_unit.field('oam_fetch').connect(obj_match);
  sprites_unit.field('oam_eval_reset').connect(obj_reset);
  sprites_unit.field('sprite_fetch_done').connect(obj_done);
  obj_active.connect(sprites_unit.field('sprite_fetch'));
  obj_index.connect(sprites_unit.field('sprite_index'));
  obj_addr.connect(sprites_unit.field('sprite_addr'));
  obj_attr.connect(sprites_unit.field('sprite_attr'));
  obj_clip.connect(sprites_unit.field('sprite_clip'));
  sprites_unit.field('dma_active').connect(dma_active);
  sprites_unit.field('oam_wr').connect(oam_we);
  sprites_unit.field('oam_addr_in').connect(oam_addr);
  sprites_unit.field('oam_di').connect(oam_data);
  oam_byte.connect(sprites_unit.field('oam_do'));
  sprites_unit.field('savestate_oamram_addr').connect(savestate_oamram_addr);
  sprites_unit.field('savestate_oamram_wren').connect(savestate_oamram_wren);
  sprites_unit.field('savestate_oamram_write_data').connect(savestate_oamram_write_data);
  savestate_oamram_read_data.connect(sprites_unit.field('savestate_oamram_read_data'));
  sprites_unit.field('sprite_fetch_c1').connect(m.lit(0, 1));
  sprites_unit.field('extra_spr_en').connect(m.lit(0, 1));
  sprites_unit.field('extra_wait').connect(m.lit(0, 1));
  sprites_unit.field('tile_data_in').connect(m.lit(0, 1));
  const h_div_cnt_reg_choice = lcdc_on.not().mux(
    ce_cpu
      .and(cpu_sel_reg)
      .and(cpu_wr)
      .and(cpu_addr.eq(m.lit(0x40, 8)))
      .and(cpu_di.bits(7))
      .mux(m.lit(3, 2), m.lit(0, 2)),
    ce.mux(h_div_cnt.add(m.lit(1, 2)), h_div_cnt.pad(3)).bits(1, 0)
  );
  h_div_cnt_reg.connect(h_div_cnt_reg_choice);
  h_cnt_reg.connect(
    lcdc_on
      .not()
      .or(line_end)
      .mux(
        m.lit(0, 7),
        ce
          .and(h_div_cnt.eq(m.lit(3, 2)))
          .mux(h_cnt.add(m.lit(1, 7)), h_cnt.pad(8))
          .bits(6, 0)
      )
  );
  v_cnt_reg.connect(
    lcdc_on
      .not()
      .mux(
        m.lit(0, 8),
        line_end.mux(v_cnt.eq(m.lit(0x99, 8)).mux(m.lit(0, 8), v_cnt.add(m.lit(1, 8)).bits(7, 0)), v_cnt)
      )
  );
  pcnt_reg.connect(
    lcdc_on
      .not()
      .or(line_end)
      .mux(m.lit(0, 8), pixel_pop.mux(pcnt.add(m.lit(1, 8)), pcnt.pad(9)).bits(7, 0))
  );
  const index = lcdc_bg_ena
    .or(obj_visible)
    .cat(obj_visible)
    .cat(obj_visible.mux(fifo_obj_0.bits(5, 3), fifo_attr.bits(2, 0)))
    .cat(fifo_obj_0.bits(2).asUInt());
  palette_index_reg.connect(pixel_pop.mux(index.cat(pixel_color), palette_index));
  palette_valid_reg.connect(lcdc_on.and(ce.mux(pixel_pop, palette_valid)));
  lcd_valid_reg.connect(lcdc_on.and(ce.mux(palette_valid, lcd_valid)));
  lcd_shade_reg.connect(
    ce.and(palette_valid).mux(palette_index.bits(7).mux(palette_color, m.lit(0, 2)), lcd_shade)
  );
  lcd_rgb_reg.connect(ce.and(palette_valid).mux(color_hi.bits(6, 0).cat(color_lo), lcd_rgb));
  draw_dot_reg.connect(
    mode3.not().mux(
      m.lit(0x50, 9),
      ce
        .and(obj_active.not())
        .mux(draw_dot.add(m.lit(1, 9)), draw_dot.pad(10))
        .bits(8, 0)
    )
  );
  drawing_last_dot_reg.connect(lcdc_on.and(ce.mux(mode3, drawing_last_dot)));
  obj_scan_ready_reg.connect(lcdc_on.and(obj_scan_ready.or(line_end)));
  const start_window = ce.and(window_start).and(obj_active.not());
  window_active_reg.connect(lcdc_on.not().or(line_end).mux(m.lit(0, 1), window_active.or(start_window)));
  win_line_reg.connect(
    lcdc_on
      .not()
      .or(vblank)
      .mux(
        m.lit(0, 8),
        line_end
          .and(window_active)
          .mux(win_line.add(m.lit(1, 8)), win_line.pad(9))
          .bits(7, 0)
      )
  );
  window_carry_reg.connect(
    lcdc_on.not().mux(
      m.lit(0, 1),
      line_end.and(vblank.not()).mux(
        is_gbc
          .not()
          .and(wx.eq(m.lit(0xa6, 8)))
          .and(v_cnt.geq(wy)),
        window_carry
      )
    )
  );
  const fetch = ce.and(fetch_active).and(window_start.not()).and(obj_active.not());
  fetch_phase_reg.connect(
    mode3
      .not()
      .mux(
        m.lit(0, 3),
        start_window.mux(m.lit(1, 3), fetch.mux(fetch_phase.add(m.lit(1, 3)), fetch_phase.pad(4)).bits(2, 0))
      )
  );
  const push = fetch.and(fetch_phase.eq(m.lit(5, 3)));
  fetch_col_reg.connect(
    mode3
      .not()
      .mux(
        scx.bits(7, 3),
        start_window.mux(m.lit(0, 5), push.mux(fetch_col.add(m.lit(1, 5)), fetch_col.pad(6)).bits(4, 0))
      )
  );
  const read_id = fetch.and(fetch_phase.eq(m.lit(1, 3)));
  tile_num_reg.connect(read_id.mux(vram_data, tile_num));
  tile_attr_reg.connect(read_id.mux(is_gbc.and(isGBC_mode).mux(vram1_data, m.lit(0, 8)), tile_attr));
  tile_lo_reg.connect(fetch.and(fetch_phase.eq(m.lit(3, 3))).mux(tile_byte, tile_lo));
  const discard_reg_choice = mode3.not().mux(
    scx.bits(2, 0),
    start_window.mux(
      window_clip,
      fetch
        .and(row_valid)
        .and(discard.neq(m.lit(0, 3)))
        .mux(discard.subWrap(m.lit(1, 3)), discard)
    )
  );
  discard_reg.connect(discard_reg_choice);
  row_valid_reg.connect(mode3.not().or(start_window).mux(m.lit(0, 1), row_valid.or(push)));
  fifo_attr_reg.connect(push.mux(tile_attr, fifo_attr));
  const next_lo = tile_lo
    .bits(0)
    .asUInt()
    .cat(tile_lo.bits(1).asUInt())
    .cat(tile_lo.bits(2).asUInt())
    .cat(tile_lo.bits(3).asUInt())
    .cat(tile_lo.bits(4).asUInt());
  const fifo_lo_reg_choice = push.mux(
    tile_attr
      .bits(5)
      .mux(
        next_lo.cat(tile_lo.bits(5).asUInt()).cat(tile_lo.bits(6).asUInt()).cat(tile_lo.bits(7).asUInt()),
        tile_lo
      ),
    fetch.and(row_valid).mux(fifo_lo.bits(6, 0).cat(m.lit(0, 1)), fifo_lo)
  );
  fifo_lo_reg.connect(fifo_lo_reg_choice);
  const next_hi = tile_byte
    .bits(0)
    .asUInt()
    .cat(tile_byte.bits(1).asUInt())
    .cat(tile_byte.bits(2).asUInt())
    .cat(tile_byte.bits(3).asUInt())
    .cat(tile_byte.bits(4).asUInt());
  const next_hi_2 = tile_attr
    .bits(5)
    .mux(
      next_hi.cat(tile_byte.bits(5).asUInt()).cat(tile_byte.bits(6).asUInt()).cat(tile_byte.bits(7).asUInt()),
      tile_byte
    );
  fifo_hi_reg.connect(
    push.mux(next_hi_2, fetch.and(row_valid).mux(fifo_hi.bits(6, 0).cat(m.lit(0, 1)), fifo_hi))
  );
  obj_elapsed_reg.connect(
    obj_active
      .not()
      .or(obj_done)
      .mux(m.lit(0, 4), ce.mux(obj_elapsed.add(m.lit(1, 4)), obj_elapsed.pad(5)).bits(3, 0))
  );
  last_obj_tile_reg.connect(mode3.not().mux(m.lit(0x1f, 6), obj_done.mux(obj_tile, last_obj_tile)));
  obj_lo_reg.connect(
    ce
      .and(obj_active)
      .and(obj_phase.eq(m.lit(3, 3)))
      .mux(obj_byte, obj_lo)
  );
  const pixel = obj_bits_hi.bits(7).asUInt().cat(obj_bits_lo.bits(7).asUInt());
  const rank_order = is_gbc.and(isGBC_mode).and(prio_dmg.not());
  const insert = obj_done
    .and(obj_x.neq(m.lit(0, 8)))
    .and(pixel.neq(m.lit(0, 2)))
    .and(
      fifo_obj_0
        .bits(1, 0)
        .eq(m.lit(0, 2))
        .or(rank_order.and(obj_index.lt(fifo_obj_0.bits(10, 7))))
        .asUInt()
    );
  const fifo_obj_0_reg_choice = insert.mux(
    obj_index.cat(obj_attr.bits(7).asUInt()).cat(obj_attr.bits(2, 0)).cat(obj_attr.bits(4).asUInt()).cat(pixel),
    pixel_pop.mux(fifo_obj_1, fifo_obj_0)
  );
  fifo_obj_0_reg.connect(mode3.not().mux(m.lit(0, 11), fifo_obj_0_reg_choice));
  const pixel_2 = obj_bits_hi.bits(6).asUInt().cat(obj_bits_lo.bits(6).asUInt());
  const insert_2 = obj_done
    .and(obj_x.neq(m.lit(0, 8)))
    .and(pixel_2.neq(m.lit(0, 2)))
    .and(
      fifo_obj_1
        .bits(1, 0)
        .eq(m.lit(0, 2))
        .or(rank_order.and(obj_index.lt(fifo_obj_1.bits(10, 7))))
        .asUInt()
    );
  const fifo_obj_1_reg_choice = insert_2.mux(
    obj_index
      .cat(obj_attr.bits(7).asUInt())
      .cat(obj_attr.bits(2, 0))
      .cat(obj_attr.bits(4).asUInt())
      .cat(pixel_2),
    pixel_pop.mux(fifo_obj_2, fifo_obj_1)
  );
  fifo_obj_1_reg.connect(mode3.not().mux(m.lit(0, 11), fifo_obj_1_reg_choice));
  const pixel_3 = obj_bits_hi.bits(5).asUInt().cat(obj_bits_lo.bits(5).asUInt());
  const insert_3 = obj_done
    .and(obj_x.neq(m.lit(0, 8)))
    .and(pixel_3.neq(m.lit(0, 2)))
    .and(
      fifo_obj_2
        .bits(1, 0)
        .eq(m.lit(0, 2))
        .or(rank_order.and(obj_index.lt(fifo_obj_2.bits(10, 7))))
        .asUInt()
    );
  const fifo_obj_2_reg_choice = insert_3.mux(
    obj_index
      .cat(obj_attr.bits(7).asUInt())
      .cat(obj_attr.bits(2, 0))
      .cat(obj_attr.bits(4).asUInt())
      .cat(pixel_3),
    pixel_pop.mux(fifo_obj_3, fifo_obj_2)
  );
  fifo_obj_2_reg.connect(mode3.not().mux(m.lit(0, 11), fifo_obj_2_reg_choice));
  const pixel_4 = obj_bits_hi.bits(4).asUInt().cat(obj_bits_lo.bits(4).asUInt());
  const insert_4 = obj_done
    .and(obj_x.neq(m.lit(0, 8)))
    .and(pixel_4.neq(m.lit(0, 2)))
    .and(
      fifo_obj_3
        .bits(1, 0)
        .eq(m.lit(0, 2))
        .or(rank_order.and(obj_index.lt(fifo_obj_3.bits(10, 7))))
        .asUInt()
    );
  const fifo_obj_3_reg_choice = insert_4.mux(
    obj_index
      .cat(obj_attr.bits(7).asUInt())
      .cat(obj_attr.bits(2, 0))
      .cat(obj_attr.bits(4).asUInt())
      .cat(pixel_4),
    pixel_pop.mux(fifo_obj_4, fifo_obj_3)
  );
  fifo_obj_3_reg.connect(mode3.not().mux(m.lit(0, 11), fifo_obj_3_reg_choice));
  const pixel_5 = obj_bits_hi.bits(3).asUInt().cat(obj_bits_lo.bits(3).asUInt());
  const insert_5 = obj_done
    .and(obj_x.neq(m.lit(0, 8)))
    .and(pixel_5.neq(m.lit(0, 2)))
    .and(
      fifo_obj_4
        .bits(1, 0)
        .eq(m.lit(0, 2))
        .or(rank_order.and(obj_index.lt(fifo_obj_4.bits(10, 7))))
        .asUInt()
    );
  const fifo_obj_4_reg_choice = insert_5.mux(
    obj_index
      .cat(obj_attr.bits(7).asUInt())
      .cat(obj_attr.bits(2, 0))
      .cat(obj_attr.bits(4).asUInt())
      .cat(pixel_5),
    pixel_pop.mux(fifo_obj_5, fifo_obj_4)
  );
  fifo_obj_4_reg.connect(mode3.not().mux(m.lit(0, 11), fifo_obj_4_reg_choice));
  const pixel_6 = obj_bits_hi.bits(2).asUInt().cat(obj_bits_lo.bits(2).asUInt());
  const insert_6 = obj_done
    .and(obj_x.neq(m.lit(0, 8)))
    .and(pixel_6.neq(m.lit(0, 2)))
    .and(
      fifo_obj_5
        .bits(1, 0)
        .eq(m.lit(0, 2))
        .or(rank_order.and(obj_index.lt(fifo_obj_5.bits(10, 7))))
        .asUInt()
    );
  const fifo_obj_5_reg_choice = insert_6.mux(
    obj_index
      .cat(obj_attr.bits(7).asUInt())
      .cat(obj_attr.bits(2, 0))
      .cat(obj_attr.bits(4).asUInt())
      .cat(pixel_6),
    pixel_pop.mux(fifo_obj_6, fifo_obj_5)
  );
  fifo_obj_5_reg.connect(mode3.not().mux(m.lit(0, 11), fifo_obj_5_reg_choice));
  const pixel_7 = obj_bits_hi.bits(1).asUInt().cat(obj_bits_lo.bits(1).asUInt());
  const insert_7 = obj_done
    .and(obj_x.neq(m.lit(0, 8)))
    .and(pixel_7.neq(m.lit(0, 2)))
    .and(
      fifo_obj_6
        .bits(1, 0)
        .eq(m.lit(0, 2))
        .or(rank_order.and(obj_index.lt(fifo_obj_6.bits(10, 7))))
        .asUInt()
    );
  const fifo_obj_6_reg_choice = insert_7.mux(
    obj_index
      .cat(obj_attr.bits(7).asUInt())
      .cat(obj_attr.bits(2, 0))
      .cat(obj_attr.bits(4).asUInt())
      .cat(pixel_7),
    pixel_pop.mux(fifo_obj_7, fifo_obj_6)
  );
  fifo_obj_6_reg.connect(mode3.not().mux(m.lit(0, 11), fifo_obj_6_reg_choice));
  const pixel_8 = obj_bits_hi.bits(0).asUInt().cat(obj_bits_lo.bits(0).asUInt());
  const insert_8 = obj_done
    .and(obj_x.neq(m.lit(0, 8)))
    .and(pixel_8.neq(m.lit(0, 2)))
    .and(
      fifo_obj_7
        .bits(1, 0)
        .eq(m.lit(0, 2))
        .or(rank_order.and(obj_index.lt(fifo_obj_7.bits(10, 7))))
        .asUInt()
    );
  const fifo_obj_7_reg_choice = insert_8.mux(
    obj_index
      .cat(obj_attr.bits(7).asUInt())
      .cat(obj_attr.bits(2, 0))
      .cat(obj_attr.bits(4).asUInt())
      .cat(pixel_8),
    pixel_pop.mux(m.lit(0, 11), fifo_obj_7)
  );
  fifo_obj_7_reg.connect(mode3.not().mux(m.lit(0, 11), fifo_obj_7_reg_choice));
  stat_last_reg.connect(ce_cpu.mux(stat_level, stat_last));
  const color_wr = ce_cpu.and(cpu_sel_reg).and(cpu_wr).and(is_gbc);
  const set_bg = color_wr.and(cpu_addr.eq(m.lit(0x68, 8)));
  const bgpi_reg_choice = set_bg.mux(
    cpu_di.bits(5, 0),
    color_wr
      .and(isGBC_mode)
      .and(cpu_addr.eq(m.lit(0x69, 8)))
      .and(bgpi_ai)
      .mux(bgpi.add(m.lit(1, 6)), bgpi.pad(7))
      .bits(5, 0)
  );
  bgpi_reg.connect(bgpi_reg_choice);
  bgpi_ai_reg.connect(set_bg.mux(cpu_di.bits(7), bgpi_ai));
  const set_obj = color_wr.and(cpu_addr.eq(m.lit(0x6a, 8)));
  const obpi_reg_choice = set_obj.mux(
    cpu_di.bits(5, 0),
    color_wr
      .and(isGBC_mode)
      .and(cpu_addr.eq(m.lit(0x6b, 8)))
      .and(obpi_ai)
      .mux(obpi.add(m.lit(1, 6)), obpi.pad(7))
      .bits(5, 0)
  );
  obpi_reg.connect(obpi_reg_choice);
  obpi_ai_reg.connect(set_obj.mux(cpu_di.bits(7), obpi_ai));
  const set_opri = color_wr.and(cpu_addr.eq(m.lit(0x6c, 8)));
  opri_reg.connect(set_opri.and(boot_rom_en.or(isGBC_mode)).mux(cpu_di.bits(0), opri));
  prio_dmg_reg.connect(set_opri.and(boot_rom_en).mux(cpu_di.bits(0), prio_dmg));
  const dma_active_reg_choice = ce_cpu
    .and(cpu_sel_reg)
    .and(cpu_wr)
    .and(cpu_addr.eq(m.lit(0x46, 8)))
    .mux(m.lit(1, 1), ce_cpu.and(dma_cnt.eq(m.lit(0x27f, 10))).mux(m.lit(0, 1), dma_active));
  dma_active_reg.connect(dma_active_reg_choice);
  const dma_cnt_reg_choice = ce_cpu
    .and(cpu_sel_reg)
    .and(cpu_wr)
    .and(cpu_addr.eq(m.lit(0x46, 8)))
    .mux(
      m.lit(0, 10),
      dma_active
        .and(ce_cpu)
        .mux(dma_cnt.add(m.lit(1, 10)), dma_cnt.pad(11))
        .bits(9, 0)
    );
  dma_cnt_reg.connect(dma_cnt_reg_choice);
  lcdc_reg.connect(
    ce_cpu
      .and(cpu_sel_reg)
      .and(cpu_wr)
      .and(cpu_addr.eq(m.lit(0x40, 8)))
      .mux(cpu_di, lcdc)
  );
  stat_reg.connect(
    ce_cpu
      .and(cpu_sel_reg)
      .and(cpu_wr)
      .and(cpu_addr.eq(m.lit(0x41, 8)))
      .mux(cpu_di, stat)
  );
  scy_reg.connect(
    ce_cpu
      .and(cpu_sel_reg)
      .and(cpu_wr)
      .and(cpu_addr.eq(m.lit(0x42, 8)))
      .mux(cpu_di, scy)
  );
  scx_reg.connect(
    ce_cpu
      .and(cpu_sel_reg)
      .and(cpu_wr)
      .and(cpu_addr.eq(m.lit(0x43, 8)))
      .mux(cpu_di, scx)
  );
  lyc_reg.connect(
    ce_cpu
      .and(cpu_sel_reg)
      .and(cpu_wr)
      .and(cpu_addr.eq(m.lit(0x45, 8)))
      .mux(cpu_di, lyc)
  );
  dma_reg_reg.connect(
    ce_cpu
      .and(cpu_sel_reg)
      .and(cpu_wr)
      .and(cpu_addr.eq(m.lit(0x46, 8)))
      .mux(cpu_di, dma_reg)
  );
  bgp_reg.connect(
    ce_cpu
      .and(cpu_sel_reg)
      .and(cpu_wr)
      .and(cpu_addr.eq(m.lit(0x47, 8)))
      .mux(cpu_di, bgp)
  );
  obp0_reg.connect(
    ce_cpu
      .and(cpu_sel_reg)
      .and(cpu_wr)
      .and(cpu_addr.eq(m.lit(0x48, 8)))
      .mux(cpu_di, obp0)
  );
  obp1_reg.connect(
    ce_cpu
      .and(cpu_sel_reg)
      .and(cpu_wr)
      .and(cpu_addr.eq(m.lit(0x49, 8)))
      .mux(cpu_di, obp1)
  );
  wy_reg.connect(
    ce_cpu
      .and(cpu_sel_reg)
      .and(cpu_wr)
      .and(cpu_addr.eq(m.lit(0x4a, 8)))
      .mux(cpu_di, wy)
  );
  wx_reg.connect(
    ce_cpu
      .and(cpu_sel_reg)
      .and(cpu_wr)
      .and(cpu_addr.eq(m.lit(0x4b, 8)))
      .mux(cpu_di, wx)
  );
  const lcd_on_choice = megaduck.mux(lcdc.bits(7), lcdc.bits(7));

  // LCDC bit extraction (with Megaduck differences)
  lcdc_on.connect(lcd_on_choice);
  const lcdc_win_tile_map_choice = megaduck.mux(lcdc.bits(3), lcdc.bits(6));
  lcdc_win_tile_map.connect(lcdc_win_tile_map_choice);
  const lcdc_win_ena_choice = megaduck.mux(lcdc.bits(5), lcdc.bits(5));
  lcdc_win_ena.connect(lcdc_win_ena_choice);
  const lcdc_tile_data_sel_choice = megaduck.mux(lcdc.bits(4), lcdc.bits(4));
  lcdc_tile_data_sel.connect(lcdc_tile_data_sel_choice);
  const lcdc_bg_tile_map_choice = megaduck.mux(lcdc.bits(2), lcdc.bits(3));
  lcdc_bg_tile_map.connect(lcdc_bg_tile_map_choice);
  lcdc_spr_siz.connect(megaduck.mux(lcdc.bits(1), lcdc.bits(2)));
  const lcdc_spr_ena_choice = megaduck.mux(lcdc.bits(0), lcdc.bits(1));
  lcdc_spr_ena.connect(lcdc_spr_ena_choice);
  const lcdc_bg_ena_asUInt = megaduck.mux(lcdc.bits(6), lcdc.bits(0)).or(is_gbc.and(isGBC_mode)).asUInt();
  lcdc_bg_ena.connect(lcdc_bg_ena_asUInt);

  // LCD on output
  lcd_on.connect(lcd_on_choice);
  dot.connect(h_cnt.cat(h_div_cnt));
  const line_end_enabled = ce.and(h_cnt.cat(h_div_cnt).eq(m.lit(0x1c7, 9)));
  line_end.connect(line_end_enabled);
  const vblank_enabled = lcd_on_choice.and(v_cnt.geq(m.lit(0x90, 8)));
  vblank.connect(vblank_enabled);
  const oam_eval_enabled = lcd_on_choice
    .and(vblank_enabled.not())
    .and(h_cnt.cat(h_div_cnt).lt(obj_scan_ready.not().mux(m.lit(0x51, 9), m.lit(0x50, 9))));
  oam_eval.connect(oam_eval_enabled);
  const vram_rd_enabled = lcd_on_choice
    .and(vblank_enabled.not())
    .and(oam_eval_enabled.not())
    .and(pcnt.lt(m.lit(0xa0, 8)));
  mode3.connect(vram_rd_enabled);
  fetch_active.connect(vram_rd_enabled.and(draw_dot.geq(m.lit(0x56, 9))));
  const wx_zero = wx
    .eq(m.lit(0, 8))
    .and(scx.bits(2, 0).neq(m.lit(0, 3)))
    .asUInt();
  const window_clip_choice = wx_zero.mux(
    scx.bits(2, 0).eq(m.lit(7, 3)).mux(m.lit(6, 3), scx.bits(2, 0)),
    wx.lt(m.lit(7, 8)).mux(m.lit(7, 3).subWrap(wx.bits(2, 0)), m.lit(0, 3))
  );
  window_clip.connect(window_clip_choice);
  const visible = row_valid.and(discard.eq(m.lit(0, 3)));
  const ordinary = wx
    .lt(m.lit(8, 8))
    .and(draw_dot.eq(m.lit(0x5c, 9).add(scx.bits(2, 0)).add(wx_zero).subWrap(window_clip_choice)))
    .asUInt()
    .or(
      wx
        .geq(m.lit(8, 8))
        .and(visible)
        .asUInt()
        .and(pcnt.eq(wx.subWrap(m.lit(7, 8)).bits(7, 0)))
        .asUInt()
    );
  const window_start_match = ordinary
    .asUInt()
    .and(v_cnt.geq(wy))
    .asUInt()
    .and(is_gbc.or(wx.neq(m.lit(0xa6, 8))))
    .asUInt()
    .or(window_carry.and(draw_dot.eq(m.lit(0x56, 9))));
  const window_start_enabled = vram_rd_enabled
    .and(lcdc_win_ena_choice)
    .and(lcdc_bg_ena_asUInt)
    .and(window_active.not())
    .and(window_start_match.asUInt());
  window_start.connect(window_start_enabled);

  // The first line following LCD enable bypasses OAM search. Otherwise mode 2 evaluates one entry every two dots.
  obj_ce.connect(ce.and(oam_eval_enabled.not().or(obj_scan_ready.and(h_div_cnt.bits(0)))));
  obj_reset.connect(reset.or(lcd_on_choice.not()).or(line_end_enabled));
  const hidden = draw_dot
    .geq(m.lit(0x54, 9))
    .and(draw_dot.lt(m.lit(0x5c, 9)))
    .asUInt();
  const obj_x_choice = hidden.mux(
    draw_dot.subWrap(m.lit(0x54, 9)).bits(7, 0),
    pcnt.add(m.lit(8, 8)).bits(7, 0)
  );
  obj_x.connect(obj_x_choice);
  obj_match.connect(vram_rd_enabled.and(hidden.or(visible.and(window_start_enabled.not())).asUInt()));
  const position = window_active.mux(
    obj_x_choice.subWrap(wx).subWrap(m.lit(1, 8)).bits(7, 0),
    obj_x_choice.add(scx.bits(2, 0)).bits(7, 0)
  );
  const obj_tile_part = window_active.cat(position.bits(7, 3));
  obj_tile.connect(obj_tile_part);
  const obj_delay_choice = obj_tile_part
    .neq(last_obj_tile)
    .and(position.bits(2, 0).lt(m.lit(5, 3)))
    .asUInt()
    .mux(m.lit(5, 3).subWrap(position.bits(2, 0)), m.lit(0, 3));
  obj_delay.connect(obj_delay_choice);
  const obj_phase_choice = obj_elapsed
    .lt(obj_delay_choice)
    .mux(m.lit(0, 3), obj_elapsed.subWrap(obj_delay_choice).bits(2, 0));
  obj_phase.connect(obj_phase_choice);
  const obj_done_enabled = ce.and(obj_active).and(obj_phase_choice.eq(m.lit(5, 3)));
  obj_done.connect(obj_done_enabled);
  pixel_pop.connect(ce.and(vram_rd_enabled).and(visible).and(window_start_enabled.not()).and(obj_active.not()));
  const lcd_clkena_enabled = ce.and(lcd_on_choice).and(lcd_valid);
  lcd_clkena.connect(lcd_clkena_enabled);
  const window = window_start_enabled.or(window_active);
  const vram_addr_choice = window.mux(win_line, v_cnt.add(scy).bits(7, 0));
  const tile_addr = lcdc_tile_data_sel_choice
    .not()
    .and(tile_num.bits(7).not().asUInt())
    .cat(tile_num)
    .cat(tile_attr.bits(6).mux(vram_addr_choice.bits(2, 0).not(), vram_addr_choice.bits(2, 0)));
  const map_addr = m
    .lit(3, 2)
    .cat(window.mux(lcdc_win_tile_map_choice, lcdc_bg_tile_map_choice))
    .cat(vram_addr_choice.bits(7, 3))
    .cat(window_start_enabled.mux(m.lit(0, 5), fetch_col));
  const bg_addr = fetch_phase
    .bits(2, 1)
    .eq(m.lit(1, 2))
    .or(fetch_phase.bits(2, 1).eq(m.lit(2, 2)))
    .asUInt()
    .and(window_start_enabled.not())
    .asUInt()
    .mux(tile_addr.cat(fetch_phase.bits(2).asUInt()), map_addr);
  vram_addr.connect(
    obj_active
      .and(obj_done_enabled.not())
      .mux(m.lit(0, 1).cat(obj_addr).cat(obj_phase_choice.bits(2).asUInt()), bg_addr)
  );
  tile_byte.connect(tile_attr.bits(3).mux(vram1_data, vram_data));
  const obj_byte_choice = is_gbc.and(isGBC_mode).and(obj_attr.bits(3)).mux(vram1_data, vram_data);
  obj_byte.connect(obj_byte_choice);
  const obj_bits_lo_part = obj_lo
    .bits(0)
    .asUInt()
    .cat(obj_lo.bits(1).asUInt())
    .cat(obj_lo.bits(2).asUInt())
    .cat(obj_lo.bits(3).asUInt())
    .cat(obj_lo.bits(4).asUInt());
  const obj_bits_lo_shlWrap = obj_attr
    .bits(5)
    .mux(
      obj_bits_lo_part.cat(obj_lo.bits(5).asUInt()).cat(obj_lo.bits(6).asUInt()).cat(obj_lo.bits(7).asUInt()),
      obj_lo
    )
    .shlWrap(obj_clip);
  obj_bits_lo.connect(obj_bits_lo_shlWrap);
  const obj_bits_hi_part = obj_byte_choice
    .bits(0)
    .asUInt()
    .cat(obj_byte_choice.bits(1).asUInt())
    .cat(obj_byte_choice.bits(2).asUInt())
    .cat(obj_byte_choice.bits(3).asUInt());
  const obj_bits_hi_part_2 = obj_bits_hi_part
    .cat(obj_byte_choice.bits(4).asUInt())
    .cat(obj_byte_choice.bits(5).asUInt())
    .cat(obj_byte_choice.bits(6).asUInt())
    .cat(obj_byte_choice.bits(7).asUInt());
  obj_bits_hi.connect(obj_attr.bits(5).mux(obj_bits_hi_part_2, obj_byte_choice).shlWrap(obj_clip));
  const bg_color = fifo_hi.bits(7).asUInt().cat(fifo_lo.bits(7).asUInt());
  const obj_visible_enabled = lcdc_bg_ena_asUInt.and(bg_color.neq(m.lit(0, 2))).and(
    is_gbc.and(isGBC_mode).mux(
      lcdc
        .bits(0)
        .and(fifo_obj_0.bits(6).or(fifo_attr.bits(7)).asUInt())
        .asUInt(),
      fifo_obj_0.bits(6)
    )
  );
  const obj_visible_enabled_2 = lcdc_spr_ena_choice
    .and(fifo_obj_0.bits(1, 0).neq(m.lit(0, 2)))
    .and(obj_visible_enabled.not());
  obj_visible.connect(obj_visible_enabled_2);
  pixel_color.connect(obj_visible_enabled_2.mux(fifo_obj_0.bits(1, 0), bg_color));
  const palette = palette_index.bits(6).mux(palette_index.bits(2).mux(obp1, obp0), bgp);
  const palette_color_choice = palette_index
    .bits(1, 0)
    .eq(m.lit(1, 2))
    .mux(
      palette.bits(3, 2),
      palette_index.bits(1, 0).eq(m.lit(2, 2)).mux(palette.bits(5, 4), palette.bits(7, 6))
    );
  palette_color.connect(palette_index.bits(1, 0).eq(m.lit(0, 2)).mux(palette.bits(1, 0), palette_color_choice));
  const lcd_data_gb_choice = lcd_clkena_enabled.mux(lcd_shade, m.lit(0, 2));
  lcd_data_gb.connect(lcd_data_gb_choice);
  palette_addr.connect(cpu_addr.bits(1).asUInt().cat(cpu_addr.bits(1).mux(obpi, bgpi)));
  const palette_wr_enabled = is_gbc
    .and(isGBC_mode)
    .and(ce_cpu)
    .and(cpu_sel_reg)
    .and(cpu_wr)
    .and(
      cpu_addr
        .eq(m.lit(0x69, 8))
        .or(cpu_addr.eq(m.lit(0x6b, 8)))
        .asUInt()
    );
  palette_wr.connect(palette_wr_enabled.and(vram_rd_enabled.not()));
  palette_data.connect(palettes_read);
  color_lo.connect(palettes_read_2);
  color_hi.connect(palettes_read_3);
  const grayscale = lcd_data_gb_choice
    .eq(m.lit(0, 1))
    .mux(
      m.lit(0x7fff, 15),
      lcd_data_gb_choice
        .eq(m.lit(1, 1))
        .mux(m.lit(0x5294, 15), lcd_data_gb_choice.eq(m.lit(2, 2)).mux(m.lit(0x294a, 15), m.lit(0, 15)))
    );
  lcd_data.connect(lcd_clkena_enabled.mux(is_gbc.and(isGBC_mode).mux(lcd_rgb, grayscale), m.lit(0, 15)));

  // VSync signal - high during first line of VBlank
  lcd_vsync.connect(
    v_cnt
      .eq(m.lit(0x90, 8))
      .and(h_cnt.lt(m.lit(0x14, 7)))
      .asUInt()
  );
  const mode_choice = vblank_enabled
    .and(
      is_gbc
        .not()
        .and(v_cnt.eq(m.lit(0x99, 8)))
        .and(h_cnt.cat(h_div_cnt).eq(m.lit(0x1c7, 9)))
        .not()
    )
    .mux(
      m.lit(1, 2),
      oam_eval_enabled.and(obj_scan_ready).mux(m.lit(2, 2), vram_rd_enabled.mux(m.lit(3, 2), m.lit(0, 2)))
    );
  mode_wire.connect(mode_choice);
  mode.connect(mode_choice);
  const before_search = v_cnt
    .lt(m.lit(0x8f, 8))
    .or(v_cnt.eq(m.lit(0x99, 8)))
    .asUInt()
    .and(h_cnt.cat(h_div_cnt).eq(m.lit(0x1c7, 9)))
    .asUInt();
  const video_bus = vblank_enabled
    .not()
    .and(h_cnt.cat(h_div_cnt).eq(obj_scan_ready.not().mux(m.lit(0x50, 9), m.lit(0x4f, 9))))
    .or(vram_rd_enabled)
    .or(drawing_last_dot);
  const oam_cpu_allow_not = oam_eval_enabled
    .and(obj_scan_ready)
    .or(lcd_on_choice.and(before_search))
    .or(lcd_on_choice.and(video_bus))
    .or(dma_active)
    .not();
  oam_cpu_allow.connect(oam_cpu_allow_not);
  vram_cpu_allow.connect(lcd_on_choice.and(video_bus).not());

  // VRAM read always active during mode 3
  vram_rd.connect(vram_rd_enabled);
  const cpu_oam = oam_cpu_allow_not.and(cpu_addr.lt(m.lit(0xa0, 8)));
  oam_we.connect(
    ce_cpu.and(dma_active.and(dma_cnt.bits(1, 0).eq(m.lit(3, 2))).or(cpu_sel_oam.and(cpu_wr).and(cpu_oam)))
  );
  oam_addr.connect(dma_active.mux(dma_cnt.bits(9, 2), cpu_addr));
  oam_data.connect(dma_active.mux(dma_data, cpu_di));
  dma_addr.connect(dma_reg.cat(dma_cnt.bits(9, 2)));
  dma_rd.connect(dma_active);
  const ly_choice = v_cnt
    .eq(m.lit(0x99, 8))
    .and(h_cnt.cat(h_div_cnt).geq(is_gbc.mux(m.lit(5, 9), m.lit(3, 9))))
    .asUInt()
    .mux(
      m.lit(0, 8),
      h_cnt
        .cat(h_div_cnt)
        .geq(m.lit(0x1c5, 9))
        .mux(v_cnt.add(m.lit(1, 8)), v_cnt)
    );
  ly.connect(ly_choice);
  const lyc_match_enabled = v_cnt
    .eq(m.lit(0x99, 8))
    .and(h_cnt.cat(h_div_cnt).geq(m.lit(8, 9)))
    .asUInt()
    .mux(m.lit(0, 8), v_cnt)
    .eq(lyc)
    .and(
      is_gbc.or(
        v_cnt
          .eq(m.lit(0x99, 8))
          .mux(h_cnt.cat(h_div_cnt).eq(m.lit(7, 9)), h_cnt.cat(h_div_cnt).eq(m.lit(0x1c7, 9)))
          .not()
          .asUInt()
      )
    );
  lyc_match.connect(lyc_match_enabled.asUInt());

  // Interrupts
  vblank_irq.connect(
    v_cnt
      .eq(m.lit(0x90, 8))
      .and(h_cnt.eq(m.lit(0, 7)))
      .asUInt()
      .and(h_div_cnt.eq(m.lit(0, 2)))
      .asUInt()
  );
  const sources = ce_cpu
    .and(cpu_sel_reg)
    .and(cpu_wr)
    .and(cpu_addr.eq(m.lit(0x41, 8)))
    .and(is_gbc.not())
    .mux(m.lit(0xff, 8), stat);
  const oam_source = vblank_enabled.not().and(
    h_cnt
      .cat(h_div_cnt)
      .geq(m.lit(0x1c6, 9))
      .or(obj_scan_ready.and(h_cnt.cat(h_div_cnt).lt(m.lit(2, 9))))
      .asUInt()
  );
  const stat_level_match = sources
    .bits(6)
    .and(lyc_match_enabled.asUInt())
    .asUInt()
    .or(sources.bits(5).and(oam_source).asUInt())
    .asUInt()
    .or(sources.bits(4).and(vblank_enabled).asUInt());
  const hblank = vblank_enabled
    .not()
    .and(oam_eval_enabled.not())
    .and(vram_rd_enabled.not())
    .and(drawing_last_dot.not())
    .and(before_search.not().asUInt());
  const stat_level_enabled = lcd_on_choice.and(
    stat_level_match.asUInt().or(sources.bits(3).and(hblank).asUInt()).asUInt()
  );
  stat_level.connect(stat_level_enabled);
  irq.connect(stat_level_enabled.and(stat_last.not()));
  const color_data = is_gbc.and(isGBC_mode).and(vram_rd_enabled.not()).mux(palettes_read, m.lit(0xff, 8));
  const cpu_do_choice = cpu_addr
    .eq(m.lit(0x6b, 7))
    .mux(
      color_data,
      cpu_addr.eq(m.lit(0x6c, 7)).mux(is_gbc.mux(m.lit(0x7f, 7).cat(opri), m.lit(0xff, 8)), m.lit(0xff, 8))
    );
  const cpu_do_choice_2 = cpu_addr
    .eq(m.lit(0x69, 7))
    .mux(
      color_data,
      cpu_addr
        .eq(m.lit(0x6a, 7))
        .mux(is_gbc.mux(obpi_ai.cat(m.lit(1, 1)).cat(obpi), m.lit(0xff, 8)), cpu_do_choice)
    );
  const cpu_do_choice_3 = cpu_addr
    .eq(m.lit(0x4b, 7))
    .mux(
      wx,
      cpu_addr
        .eq(m.lit(0x68, 7))
        .mux(is_gbc.mux(bgpi_ai.cat(m.lit(1, 1)).cat(bgpi), m.lit(0xff, 8)), cpu_do_choice_2)
    );
  const cpu_do_choice_4 = cpu_addr
    .eq(m.lit(0x47, 7))
    .mux(
      bgp,
      cpu_addr
        .eq(m.lit(0x48, 7))
        .mux(obp0, cpu_addr.eq(m.lit(0x49, 7)).mux(obp1, cpu_addr.eq(m.lit(0x4a, 7)).mux(wy, cpu_do_choice_3)))
    );
  const cpu_do_choice_5 = cpu_addr
    .eq(m.lit(0x44, 7))
    .mux(
      ly_choice.bits(7, 0),
      cpu_addr.eq(m.lit(0x45, 7)).mux(lyc, cpu_addr.eq(m.lit(0x46, 7)).mux(dma_reg, cpu_do_choice_4))
    );
  const cpu_do_choice_6 = cpu_addr
    .eq(m.lit(0x41, 7))
    .mux(
      m.lit(1, 1).cat(stat.bits(6, 3)).cat(lyc_match_enabled.asUInt()).cat(mode_choice),
      cpu_addr.eq(m.lit(0x42, 7)).mux(scy, cpu_addr.eq(m.lit(0x43, 7)).mux(scx, cpu_do_choice_5))
    );
  cpu_do.connect(
    cpu_sel_oam.mux(
      cpu_oam.mux(oam_byte, m.lit(0xff, 8)),
      cpu_addr.eq(m.lit(0x40, 7)).mux(lcdc, cpu_do_choice_6)
    )
  );
  h_div_cnt.connect(h_div_cnt_reg);
  h_cnt.connect(h_cnt_reg);
  v_cnt.connect(v_cnt_reg);
  pcnt.connect(pcnt_reg);
  palette_index.connect(palette_index_reg);
  palette_valid.connect(palette_valid_reg);
  lcd_valid.connect(lcd_valid_reg);
  lcd_shade.connect(lcd_shade_reg);
  lcd_rgb.connect(lcd_rgb_reg);
  draw_dot.connect(draw_dot_reg);
  drawing_last_dot.connect(drawing_last_dot_reg);
  obj_scan_ready.connect(obj_scan_ready_reg);
  window_active.connect(window_active_reg);
  win_line.connect(win_line_reg);
  window_carry.connect(window_carry_reg);
  fetch_phase.connect(fetch_phase_reg);
  fetch_col.connect(fetch_col_reg);
  tile_num.connect(tile_num_reg);
  tile_attr.connect(tile_attr_reg);
  tile_lo.connect(tile_lo_reg);
  discard.connect(discard_reg);
  row_valid.connect(row_valid_reg);
  fifo_attr.connect(fifo_attr_reg);
  fifo_lo.connect(fifo_lo_reg);
  fifo_hi.connect(fifo_hi_reg);
  obj_elapsed.connect(obj_elapsed_reg);
  last_obj_tile.connect(last_obj_tile_reg);
  obj_lo.connect(obj_lo_reg);
  fifo_obj_0.connect(fifo_obj_0_reg);
  fifo_obj_1.connect(fifo_obj_1_reg);
  fifo_obj_2.connect(fifo_obj_2_reg);
  fifo_obj_3.connect(fifo_obj_3_reg);
  fifo_obj_4.connect(fifo_obj_4_reg);
  fifo_obj_5.connect(fifo_obj_5_reg);
  fifo_obj_6.connect(fifo_obj_6_reg);
  fifo_obj_7.connect(fifo_obj_7_reg);
  stat_last.connect(stat_last_reg);
  bgpi.connect(bgpi_reg);
  bgpi_ai.connect(bgpi_ai_reg);
  obpi.connect(obpi_reg);
  obpi_ai.connect(obpi_ai_reg);
  opri.connect(opri_reg);
  prio_dmg.connect(prio_dmg_reg);
  dma_active.connect(dma_active_reg);
  dma_cnt.connect(dma_cnt_reg);
  lcdc.connect(lcdc_reg);
  stat.connect(stat_reg);
  scy.connect(scy_reg);
  scx.connect(scx_reg);
  lyc.connect(lyc_reg);
  dma_reg.connect(dma_reg_reg);
  bgp.connect(bgp_reg);
  obp0.connect(obp0_reg);
  obp1.connect(obp1_reg);
  wy.connect(wy_reg);
  wx.connect(wx_reg);
});
