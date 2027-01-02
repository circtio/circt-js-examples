// VideoGenerator from circt-rb-examples, apple2/hdl/video_generator.rb.

import { defineModule } from '@circt/circt';

export const VideoGenerator = defineModule('apple2_video_generator', (m) => {
  const clk_14m = m.input('clk_14m', 1);
  const clk_7m = m.input('clk_7m', 1);
  const ax = m.input('ax', 1);
  const cas_n = m.input('cas_n', 1);
  const text_mode = m.input('text_mode', 1);
  m.input('page2', 1);
  const hires_mode = m.input('hires_mode', 1);
  const mixed_mode = m.input('mixed_mode', 1);
  const h0 = m.input('h0', 1);
  const va = m.input('va', 1);
  const vb = m.input('vb', 1);
  const vc = m.input('vc', 1);
  const v2 = m.input('v2', 1);
  const v4 = m.input('v4', 1);
  const blank = m.input('blank', 1);
  const ldps_n = m.input('ldps_n', 1);
  const ld194 = m.input('ld194', 1);
  const dl = m.input('dl', 8);
  const flash_clk = m.input('flash_clk', 1);
  const hires = m.output('hires', 1);
  const video = m.output('video', 1);
  const color_line = m.output('color_line', 1);

  // Internal registers (declared as wires for sequential access)
  const text_shiftreg = m.wire('text_shiftreg', 6);
  const invert_character = m.wire('invert_character', 1);
  const graph_shiftreg = m.wire('graph_shiftreg', 8);
  const graphics_time_1 = m.wire('graphics_time_1', 1);
  const graphics_time_2 = m.wire('graphics_time_2', 1);
  const graphics_time_3 = m.wire('graphics_time_3', 1);
  const pixel_select = m.wire('pixel_select', 2);
  const hires_delayed = m.wire('hires_delayed', 1);
  const blank_delayed = m.wire('blank_delayed', 1);
  const video_sig = m.wire('video_sig', 1);

  const text_shiftreg_reg = m.dontTouch(m.reg('text_shiftreg_reg', 6, { clock: clk_14m.asUInt().asClock() }));

  // Flash/invert character latch
  const invert_character_reg = m.dontTouch(
    m.reg('invert_character_reg', 1, { clock: clk_14m.asUInt().asClock() })
  );
  const graphics_time_3_reg = m.dontTouch(
    m.reg('graphics_time_3_reg', 1, { clock: clk_14m.asUInt().asClock() })
  );
  const graphics_time_2_reg = m.dontTouch(
    m.reg('graphics_time_2_reg', 1, { clock: clk_14m.asUInt().asClock() })
  );
  const graphics_time_1_reg = m.dontTouch(
    m.reg('graphics_time_1_reg', 1, { clock: clk_14m.asUInt().asClock() })
  );

  // Pixel select register (74LS194)
  const pixel_select_reg = m.dontTouch(m.reg('pixel_select_reg', 2, { clock: clk_14m.asUInt().asClock() }));

  // Hires delay flip-flop (74LS74)
  const hires_delayed_reg = m.dontTouch(m.reg('hires_delayed_reg', 1, { clock: clk_14m.asUInt().asClock() }));
  const graph_shiftreg_reg = m.dontTouch(m.reg('graph_shiftreg_reg', 8, { clock: clk_14m.asUInt().asClock() }));

  // Blank delay
  const blank_delayed_reg = m.dontTouch(m.reg('blank_delayed_reg', 1, { clock: clk_14m.asUInt().asClock() }));
  const video_sig_reg = m.dontTouch(m.reg('video_sig_reg', 1, { clock: clk_14m.asUInt().asClock() }));

  text_shiftreg_reg.connect(
    clk_7m.mux(text_shiftreg, ldps_n.mux(text_shiftreg.shr(1).pad(6), m.lit(0, 5).cat(m.lit(0, 1))))
  );
  invert_character_reg.connect(
    ld194.mux(invert_character, dl.bits(7).or(dl.bits(6).and(flash_clk).asUInt()).asUInt().not().asUInt())
  );
  graphics_time_3_reg.connect(ax.and(cas_n.not()).mux(graphics_time_2, graphics_time_3));
  graphics_time_2_reg.connect(ax.and(cas_n.not()).mux(graphics_time_1, graphics_time_2));
  graphics_time_1_reg.connect(
    ax.and(cas_n.not()).mux(text_mode.or(v2.and(v4).and(mixed_mode)).not(), graphics_time_1)
  );
  const lores_time = hires_mode.not().and(graphics_time_3);
  pixel_select_reg.connect(
    ld194.mux(pixel_select, lores_time.mux(vc.cat(h0), graphics_time_1.cat(dl.bits(7).asUInt())))
  );
  hires_delayed_reg.connect(graph_shiftreg.bits(0));
  const graph_shiftreg_reg_choice = lores_time.mux(
    graph_shiftreg
      .bits(4)
      .asUInt()
      .cat(graph_shiftreg.bits(7, 5))
      .cat(graph_shiftreg.bits(0).asUInt())
      .cat(graph_shiftreg.bits(3, 1)),
    clk_7m.mux(graph_shiftreg, graph_shiftreg.bits(4).asUInt().cat(graph_shiftreg.bits(7, 1)))
  );
  graph_shiftreg_reg.connect(ld194.mux(graph_shiftreg_reg_choice, dl));
  blank_delayed_reg.connect(ld194.mux(blank_delayed, blank));
  const lores_pixel = pixel_select
    .eq(m.lit(2, 2))
    .mux(
      graph_shiftreg.bits(4),
      pixel_select.eq(m.lit(3, 2)).mux(graph_shiftreg.bits(6), graph_shiftreg.bits(0))
    );
  const video_sig_reg_choice = pixel_select
    .bits(1)
    .mux(
      pixel_select.bits(0).mux(hires_delayed, graph_shiftreg.bits(0)),
      text_shiftreg.bits(0).xor(invert_character).asUInt()
    );
  const video_sig_reg_choice_2 = lores_time.mux(
    pixel_select
      .eq(m.lit(0, 1))
      .mux(graph_shiftreg.bits(0), pixel_select.eq(m.lit(1, 1)).mux(graph_shiftreg.bits(2), lores_pixel)),
    video_sig_reg_choice
  );
  video_sig_reg.connect(blank_delayed.mux(m.lit(0, 1), video_sig_reg_choice_2));
  video.connect(video_sig);
  color_line.connect(graphics_time_1);
  hires.connect(hires_mode.and(graphics_time_3));
  text_shiftreg.connect(text_shiftreg_reg);
  invert_character.connect(invert_character_reg);
  graphics_time_3.connect(graphics_time_3_reg);
  graphics_time_2.connect(graphics_time_2_reg);
  graphics_time_1.connect(graphics_time_1_reg);
  pixel_select.connect(pixel_select_reg);
  hires_delayed.connect(hires_delayed_reg);
  graph_shiftreg.connect(graph_shiftreg_reg);
  blank_delayed.connect(blank_delayed_reg);
  video_sig.connect(video_sig_reg);
});
