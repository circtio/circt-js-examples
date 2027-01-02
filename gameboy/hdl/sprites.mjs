// Sprites from circt-rb-examples, gameboy/hdl/ppu/sprites.rb.

import { defineModule } from '@circt/circt';

export const Sprites = defineModule('game_boy_sprites', (m) => {
  const clk = m.input('clk', 1);
  const ce = m.input('ce', 1);
  m.input('ce_cpu', 1);
  const size16 = m.input('size16', 1);
  const is_gbc = m.input('is_gbc', 1);
  const sprite_en = m.input('sprite_en', 1);
  m.input('lcd_on', 1);
  const v_cnt = m.input('v_cnt', 8);
  const h_cnt = m.input('h_cnt', 8);
  const oam_eval = m.input('oam_eval', 1);
  const oam_fetch = m.input('oam_fetch', 1);
  const oam_eval_reset = m.input('oam_eval_reset', 1);
  const oam_eval_end = m.output('oam_eval_end', 1);
  const sprite_clip = m.output('sprite_clip', 3);
  const sprite_fetch = m.output('sprite_fetch', 1);
  const sprite_addr = m.output('sprite_addr', 11);
  const sprite_attr = m.output('sprite_attr', 8);
  const sprite_index = m.output('sprite_index', 4);
  m.input('sprite_fetch_c1', 1);
  const sprite_fetch_done = m.input('sprite_fetch_done', 1);
  m.input('dma_active', 1);
  const oam_wr = m.input('oam_wr', 1);
  const oam_addr_in = m.input('oam_addr_in', 8);
  const oam_di = m.input('oam_di', 8);
  const oam_do = m.output('oam_do', 8);
  m.input('extra_spr_en', 1);
  m.input('extra_wait', 1);
  m.input('tile_data_in', 8);
  const extra_tile_fetch = m.output('extra_tile_fetch', 1);
  const extra_tile_addr = m.output('extra_tile_addr', 12);
  const spr_extra_found = m.output('spr_extra_found', 1);
  const spr_extra_tile0 = m.output('spr_extra_tile0', 8);
  const spr_extra_tile1 = m.output('spr_extra_tile1', 8);
  const spr_extra_pal = m.output('spr_extra_pal', 1);
  const spr_extra_prio = m.output('spr_extra_prio', 1);
  const spr_extra_cgb_pal = m.output('spr_extra_cgb_pal', 3);
  const spr_extra_index = m.output('spr_extra_index', 4);
  const savestate_oamram_addr = m.input('savestate_oamram_addr', 8);
  const savestate_oamram_wren = m.input('savestate_oamram_wren', 1);
  const savestate_oamram_write_data = m.input('savestate_oamram_write_data', 8);
  const savestate_oamram_read_data = m.output('savestate_oamram_read_data', 8);

  // Four bytes per object. During mode 2 all four bytes of each entry are inspected together on the second dot of its two-dot slot.
  const oam_write = m.wire('oam_write', 1);
  const write_addr = m.wire('write_addr', 8);
  const write_data = m.wire('write_data', 8);
  const search_idx = m.wire('search_idx', 6);
  const sprites_found = m.wire('sprites_found', 4);
  const scan_y = m.wire('scan_y', 8);
  const scan_x = m.wire('scan_x', 8);
  const scan_tile = m.wire('scan_tile', 8);
  const scan_flags = m.wire('scan_flags', 8);
  const scan_row = m.wire('scan_row', 8);
  const match_row = m.wire('match_row', 1);
  const candidate = m.wire('candidate', 27);
  const selected_idx = m.wire('selected_idx', 4);
  const selected = m.wire('selected', 27);
  const consumed = m.wire('consumed', 10);
  const render_idx = m.wire('render_idx', 4);

  // Store up to ten visible candidates in OAM order. Hidden X positions count against the limit. The packed entry is X, tile row and flags.
  const obj_0 = m.wire('obj_0', 27);
  const obj_1 = m.wire('obj_1', 27);
  const obj_2 = m.wire('obj_2', 27);
  const obj_3 = m.wire('obj_3', 27);
  const obj_4 = m.wire('obj_4', 27);
  const obj_5 = m.wire('obj_5', 27);
  const obj_6 = m.wire('obj_6', 27);
  const obj_7 = m.wire('obj_7', 27);
  const obj_8 = m.wire('obj_8', 27);
  const obj_9 = m.wire('obj_9', 27);

  const oam = m.memory('oam', 8, { depth: 256 });
  const oam_read = oam.read(oam_addr_in, { clock: clk.asUInt().asClock() });
  const oam_read_2 = oam.read(savestate_oamram_addr, { clock: clk.asUInt().asClock() });
  const oam_read_3 = oam.read(search_idx.cat(m.lit(0, 2)), { clock: clk.asUInt().asClock() });
  const oam_read_4 = oam.read(search_idx.cat(m.lit(1, 2)), { clock: clk.asUInt().asClock() });
  const oam_read_5 = oam.read(search_idx.cat(m.lit(2, 2)), { clock: clk.asUInt().asClock() });
  const oam_read_6 = oam.read(search_idx.cat(m.lit(3, 2)), { clock: clk.asUInt().asClock() });
  const render_idx_reset = oam_eval_reset.asUInt().asUInt().asAsyncReset();

  const search_idx_reg = m.dontTouch(
    m.reg('search_idx_reg', 6, { clock: clk.asUInt().asClock(), reset: render_idx_reset, init: m.lit(0, 6) })
  );
  const sprites_found_reg = m.dontTouch(
    m.reg('sprites_found_reg', 4, { clock: clk.asUInt().asClock(), reset: render_idx_reset, init: m.lit(0, 4) })
  );
  const obj_0_reg = m.dontTouch(
    m.reg('obj_0_reg', 27, { clock: clk.asUInt().asClock(), reset: render_idx_reset, init: m.lit(0, 27) })
  );
  const obj_1_reg = m.dontTouch(
    m.reg('obj_1_reg', 27, { clock: clk.asUInt().asClock(), reset: render_idx_reset, init: m.lit(0, 27) })
  );
  const obj_2_reg = m.dontTouch(
    m.reg('obj_2_reg', 27, { clock: clk.asUInt().asClock(), reset: render_idx_reset, init: m.lit(0, 27) })
  );
  const obj_3_reg = m.dontTouch(
    m.reg('obj_3_reg', 27, { clock: clk.asUInt().asClock(), reset: render_idx_reset, init: m.lit(0, 27) })
  );
  const obj_4_reg = m.dontTouch(
    m.reg('obj_4_reg', 27, { clock: clk.asUInt().asClock(), reset: render_idx_reset, init: m.lit(0, 27) })
  );
  const obj_5_reg = m.dontTouch(
    m.reg('obj_5_reg', 27, { clock: clk.asUInt().asClock(), reset: render_idx_reset, init: m.lit(0, 27) })
  );
  const obj_6_reg = m.dontTouch(
    m.reg('obj_6_reg', 27, { clock: clk.asUInt().asClock(), reset: render_idx_reset, init: m.lit(0, 27) })
  );
  const obj_7_reg = m.dontTouch(
    m.reg('obj_7_reg', 27, { clock: clk.asUInt().asClock(), reset: render_idx_reset, init: m.lit(0, 27) })
  );
  const obj_8_reg = m.dontTouch(
    m.reg('obj_8_reg', 27, { clock: clk.asUInt().asClock(), reset: render_idx_reset, init: m.lit(0, 27) })
  );
  const obj_9_reg = m.dontTouch(
    m.reg('obj_9_reg', 27, { clock: clk.asUInt().asClock(), reset: render_idx_reset, init: m.lit(0, 27) })
  );
  const consumed_reg = m.dontTouch(
    m.reg('consumed_reg', 10, { clock: clk.asUInt().asClock(), reset: render_idx_reset, init: m.lit(0, 10) })
  );
  const render_idx_reg = m.dontTouch(
    m.reg('render_idx_reg', 4, { clock: clk.asUInt().asClock(), reset: render_idx_reset, init: m.lit(0, 4) })
  );
  oam.write(write_addr, write_data, { clock: clk.asUInt().asClock(), enable: oam_write.bits(0) });

  const scan = ce.and(oam_eval).and(oam_eval_end.not());
  search_idx_reg.connect(scan.mux(search_idx.add(m.lit(1, 6)), search_idx.pad(7)));
  sprites_found_reg.connect(scan.and(match_row).mux(sprites_found.add(m.lit(1, 4)), sprites_found.pad(5)));
  obj_0_reg.connect(
    scan
      .and(match_row)
      .and(sprites_found.eq(m.lit(0, 4)))
      .mux(candidate, obj_0)
  );
  obj_1_reg.connect(
    scan
      .and(match_row)
      .and(sprites_found.eq(m.lit(1, 4)))
      .mux(candidate, obj_1)
  );
  obj_2_reg.connect(
    scan
      .and(match_row)
      .and(sprites_found.eq(m.lit(2, 4)))
      .mux(candidate, obj_2)
  );
  obj_3_reg.connect(
    scan
      .and(match_row)
      .and(sprites_found.eq(m.lit(3, 4)))
      .mux(candidate, obj_3)
  );
  obj_4_reg.connect(
    scan
      .and(match_row)
      .and(sprites_found.eq(m.lit(4, 4)))
      .mux(candidate, obj_4)
  );
  obj_5_reg.connect(
    scan
      .and(match_row)
      .and(sprites_found.eq(m.lit(5, 4)))
      .mux(candidate, obj_5)
  );
  obj_6_reg.connect(
    scan
      .and(match_row)
      .and(sprites_found.eq(m.lit(6, 4)))
      .mux(candidate, obj_6)
  );
  obj_7_reg.connect(
    scan
      .and(match_row)
      .and(sprites_found.eq(m.lit(7, 4)))
      .mux(candidate, obj_7)
  );
  obj_8_reg.connect(
    scan
      .and(match_row)
      .and(sprites_found.eq(m.lit(8, 4)))
      .mux(candidate, obj_8)
  );
  obj_9_reg.connect(
    scan
      .and(match_row)
      .and(sprites_found.eq(m.lit(9, 4)))
      .mux(candidate, obj_9)
  );
  consumed_reg.connect(sprite_fetch_done.mux(consumed.or(m.lit(1, 10).shlWrap(selected_idx)), consumed));
  render_idx_reg.connect(sprite_fetch_done.mux(render_idx.add(m.lit(1, 4)), render_idx.pad(5)));
  oam_write.connect(oam_wr.or(savestate_oamram_wren));
  write_addr.connect(savestate_oamram_wren.mux(savestate_oamram_addr, oam_addr_in));
  write_data.connect(savestate_oamram_wren.mux(savestate_oamram_write_data, oam_di));
  oam_do.connect(oam_read);
  savestate_oamram_read_data.connect(oam_read_2);
  scan_y.connect(oam_read_3);
  scan_x.connect(oam_read_4);
  scan_tile.connect(oam_read_5);
  scan_flags.connect(oam_read_6);
  const scan_row_part = v_cnt.add(m.lit(0x10, 8)).subWrap(oam_read_3).bits(7, 0);
  scan_row.connect(scan_row_part);
  match_row.connect(scan_row_part.lt(size16.mux(m.lit(0x10, 8), m.lit(8, 8))));
  const row = oam_read_6.bits(6).mux(scan_row_part.bits(3, 0).not(), scan_row_part.bits(3, 0));

  // In tall mode row bit three replaces bit zero of the tile number.
  candidate.connect(
    oam_read_4
      .cat(oam_read_5.bits(7, 1))
      .cat(size16.mux(row.bits(3), oam_read_5.bits(0)).asUInt())
      .cat(row.bits(2, 0))
      .cat(oam_read_6)
  );
  oam_eval_end.connect(
    search_idx
      .eq(m.lit(0x28, 6))
      .or(sprites_found.eq(m.lit(0xa, 4)))
      .asUInt()
  );
  const first = sprites_found
    .gt(m.lit(9, 4))
    .and(consumed.bits(9).not().asUInt())
    .asUInt()
    .and(h_cnt.eq(obj_9.bits(26, 19)))
    .asUInt()
    .mux(m.lit(9, 4), m.lit(0xf, 4));
  const first_2 = sprites_found
    .gt(m.lit(8, 4))
    .and(consumed.bits(8).not().asUInt())
    .asUInt()
    .and(h_cnt.eq(obj_8.bits(26, 19)))
    .asUInt()
    .mux(m.lit(8, 4), first);
  const first_3 = sprites_found
    .gt(m.lit(7, 4))
    .and(consumed.bits(7).not().asUInt())
    .asUInt()
    .and(h_cnt.eq(obj_7.bits(26, 19)))
    .asUInt()
    .mux(m.lit(7, 4), first_2);
  const first_4 = sprites_found
    .gt(m.lit(6, 4))
    .and(consumed.bits(6).not().asUInt())
    .asUInt()
    .and(h_cnt.eq(obj_6.bits(26, 19)))
    .asUInt()
    .mux(m.lit(6, 4), first_3);
  const first_5 = sprites_found
    .gt(m.lit(5, 4))
    .and(consumed.bits(5).not().asUInt())
    .asUInt()
    .and(h_cnt.eq(obj_5.bits(26, 19)))
    .asUInt()
    .mux(m.lit(5, 4), first_4);
  const first_6 = sprites_found
    .gt(m.lit(4, 4))
    .and(consumed.bits(4).not().asUInt())
    .asUInt()
    .and(h_cnt.eq(obj_4.bits(26, 19)))
    .asUInt()
    .mux(m.lit(4, 4), first_5);
  const first_7 = sprites_found
    .gt(m.lit(3, 4))
    .and(consumed.bits(3).not().asUInt())
    .asUInt()
    .and(h_cnt.eq(obj_3.bits(26, 19)))
    .asUInt()
    .mux(m.lit(3, 4), first_6);
  const first_8 = sprites_found
    .gt(m.lit(2, 4))
    .and(consumed.bits(2).not().asUInt())
    .asUInt()
    .and(h_cnt.eq(obj_2.bits(26, 19)))
    .asUInt()
    .mux(m.lit(2, 4), first_7);
  const first_9 = sprites_found
    .gt(m.lit(1, 4))
    .and(consumed.bits(1).not().asUInt())
    .asUInt()
    .and(h_cnt.eq(obj_1.bits(26, 19)))
    .asUInt()
    .mux(m.lit(1, 4), first_8);
  const first_10 = sprites_found
    .gt(m.lit(0, 4))
    .and(consumed.bits(0).not().asUInt())
    .asUInt()
    .and(h_cnt.eq(obj_0.bits(26, 19)))
    .asUInt()
    .mux(m.lit(0, 4), first_9);
  selected_idx.connect(first_10);
  const selected_choice = first_10
    .eq(m.lit(6, 3))
    .mux(
      obj_6,
      first_10
        .eq(m.lit(7, 3))
        .mux(obj_7, first_10.eq(m.lit(8, 4)).mux(obj_8, first_10.eq(m.lit(9, 4)).mux(obj_9, m.lit(0, 27))))
    );
  const selected_choice_2 = first_10
    .eq(m.lit(2, 2))
    .mux(
      obj_2,
      first_10
        .eq(m.lit(3, 2))
        .mux(obj_3, first_10.eq(m.lit(4, 3)).mux(obj_4, first_10.eq(m.lit(5, 3)).mux(obj_5, selected_choice)))
    );
  const selected_choice_3 = first_10
    .eq(m.lit(0, 1))
    .mux(obj_0, first_10.eq(m.lit(1, 1)).mux(obj_1, selected_choice_2));
  selected.connect(selected_choice_3);
  const sprite_fetch_enabled = sprite_en
    .or(is_gbc)
    .and(oam_fetch)
    .and(first_10.neq(m.lit(0xf, 4)));
  sprite_fetch.connect(sprite_fetch_enabled);
  sprite_index.connect(sprite_fetch_enabled.mux(first_10, render_idx));
  sprite_addr.connect(selected_choice_3.bits(18, 8));
  sprite_attr.connect(selected_choice_3.bits(7, 0));
  sprite_clip.connect(
    selected_choice_3
      .bits(26, 19)
      .lt(m.lit(8, 8))
      .mux(m.lit(8, 4).subWrap(selected_choice_3.bits(21, 19)).bits(2, 0), m.lit(0, 3))
  );

  // Defaults for extra sprite output
  spr_extra_found.connect(m.lit(0, 1));
  extra_tile_fetch.connect(m.lit(0, 1));
  extra_tile_addr.connect(m.lit(0, 12));
  spr_extra_tile0.connect(m.lit(0, 8));
  spr_extra_tile1.connect(m.lit(0, 8));
  spr_extra_pal.connect(m.lit(0, 1));
  spr_extra_prio.connect(m.lit(0, 1));
  spr_extra_cgb_pal.connect(m.lit(0, 3));
  spr_extra_index.connect(m.lit(0, 4));
  search_idx.connect(search_idx_reg);
  sprites_found.connect(sprites_found_reg);
  obj_0.connect(obj_0_reg);
  obj_1.connect(obj_1_reg);
  obj_2.connect(obj_2_reg);
  obj_3.connect(obj_3_reg);
  obj_4.connect(obj_4_reg);
  obj_5.connect(obj_5_reg);
  obj_6.connect(obj_6_reg);
  obj_7.connect(obj_7_reg);
  obj_8.connect(obj_8_reg);
  obj_9.connect(obj_9_reg);
  consumed.connect(consumed_reg);
  render_idx.connect(render_idx_reg);
});
