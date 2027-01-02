// VGAOutput from circt-rb-examples, apple2/hdl/apple2.rb.

import { defineModule } from '@circt/circt';

export const VGAOutput = defineModule('apple2_vga_output', (m) => {
  const clk_14m = m.input('clk_14m', 1);
  const video = m.input('video', 1);
  m.input('color_line', 1);
  const hbl = m.input('hbl', 1);
  const vbl = m.input('vbl', 1);
  const vga_r = m.output('vga_r', 4);
  const vga_g = m.output('vga_g', 4);
  const vga_b = m.output('vga_b', 4);
  const vga_hsync = m.output('vga_hsync', 1);
  const vga_vsync = m.output('vga_vsync', 1);

  // Internal registers
  const pixel_count = m.wire('pixel_count', 10);
  const line_count = m.wire('line_count', 10);
  const pixel_data = m.wire('pixel_data', 1);

  const pixel_count_reg = m.dontTouch(m.reg('pixel_count_reg', 10, { clock: clk_14m.asUInt().asClock() }));
  const line_count_reg = m.dontTouch(m.reg('line_count_reg', 10, { clock: clk_14m.asUInt().asClock() }));

  // Capture video data
  const pixel_data_reg = m.dontTouch(m.reg('pixel_data_reg', 1, { clock: clk_14m.asUInt().asClock() }));

  pixel_count_reg.connect(
    pixel_count.eq(m.lit(0x38e, 10)).mux(m.lit(0, 10), pixel_count.add(m.lit(1, 10)).bits(9, 0))
  );
  const line_count_reg_choice = pixel_count
    .eq(m.lit(0x38e, 10))
    .mux(
      line_count.eq(m.lit(0x20c, 10)).mux(m.lit(0, 10), line_count.add(m.lit(1, 10)).bits(9, 0)),
      line_count
    );
  line_count_reg.connect(line_count_reg_choice);
  pixel_data_reg.connect(video);

  // Generate sync signals
  vga_hsync.connect(
    pixel_count
      .geq(m.lit(0x290, 10))
      .and(pixel_count.lt(m.lit(0x2f0, 10)))
      .asUInt()
      .not()
      .asUInt()
  );
  vga_vsync.connect(
    line_count
      .geq(m.lit(0x1ea, 10))
      .and(line_count.lt(m.lit(0x1ec, 10)))
      .asUInt()
      .not()
      .asUInt()
  );
  vga_r.connect(hbl.not().and(vbl.not()).and(pixel_data).mux(m.lit(0xf, 4), m.lit(0, 4)));
  vga_g.connect(hbl.not().and(vbl.not()).and(pixel_data).mux(m.lit(0xf, 4), m.lit(0, 4)));
  vga_b.connect(hbl.not().and(vbl.not()).and(pixel_data).mux(m.lit(0xf, 4), m.lit(0, 4)));
  pixel_count.connect(pixel_count_reg);
  line_count.connect(line_count_reg);
  pixel_data.connect(pixel_data_reg);
});
