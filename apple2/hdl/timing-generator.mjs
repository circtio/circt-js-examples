// TimingGenerator from circt-rb-examples, apple2/hdl/timing_generator.rb.

import { defineModule } from '@circt/circt';

export const TimingGenerator = defineModule('apple2_timing_generator', (m) => {
  const clk_14m = m.input('clk_14m', 1);
  m.input('text_mode', 1);
  const page2 = m.input('page2', 1);
  const hires = m.input('hires', 1);
  const clk_7m = m.output('clk_7m', 1);
  const q3 = m.output('q3', 1);
  const ras_n = m.output('ras_n', 1);
  const cas_n = m.output('cas_n', 1);
  const ax = m.output('ax', 1);
  const phi0 = m.output('phi0', 1);
  const pre_phi0 = m.output('pre_phi0', 1);
  const color_ref = m.output('color_ref', 1);
  const video_address = m.output('video_address', 16);
  const h0 = m.output('h0', 1);
  const va = m.output('va', 1);
  const vb = m.output('vb', 1);
  const vc = m.output('vc', 1);
  const v2 = m.output('v2', 1);
  const v4 = m.output('v4', 1);
  const hbl = m.output('hbl', 1);
  const vbl = m.output('vbl', 1);
  const blank = m.output('blank', 1);
  const ldps_n = m.output('ldps_n', 1);
  const ld194 = m.output('ld194', 1);

  const h = m.wire('h', 7);
  const v = m.wire('v', 9);

  const q3_reg = m.dontTouch(m.reg('q3_reg', 1, { clock: clk_14m.asUInt().asClock() }));
  const cas_n_reg = m.dontTouch(m.reg('cas_n_reg', 1, { clock: clk_14m.asUInt().asClock() }));
  const ax_reg = m.dontTouch(m.reg('ax_reg', 1, { clock: clk_14m.asUInt().asClock() }));
  const ras_n_reg = m.dontTouch(m.reg('ras_n_reg', 1, { clock: clk_14m.asUInt().asClock() }));

  // Main clock signal generator (74S175)
  const color_ref_reg = m.dontTouch(m.reg('color_ref_reg', 1, { clock: clk_14m.asUInt().asClock() }));
  const clk_7m_reg = m.dontTouch(m.reg('clk_7m_reg', 1, { clock: clk_14m.asUInt().asClock() }));
  const phi0_reg = m.dontTouch(m.reg('phi0_reg', 1, { clock: clk_14m.asUInt().asClock() }));

  // Update pre_phi0 when ax is high
  const pre_phi0_reg = m.dontTouch(m.reg('pre_phi0_reg', 1, { clock: clk_14m.asUInt().asClock() }));
  const h_reg = m.dontTouch(m.reg('h_reg', 7, { clock: clk_14m.asUInt().asClock() }));
  const v_reg = m.dontTouch(m.reg('v_reg', 9, { clock: clk_14m.asUInt().asClock() }));

  q3_reg.connect(q3.mux(cas_n, ras_n));
  cas_n_reg.connect(q3.mux(ax, ax));
  const color_delay_n = color_ref
    .not()
    .and(ax.not().and(cas_n.not()))
    .and(phi0)
    .and(h.bits(6).not().asUInt())
    .not();
  ax_reg.connect(q3.mux(ras_n, color_delay_n));
  ras_n_reg.connect(q3.mux(m.lit(0, 1), ax));
  color_ref_reg.connect(clk_7m.xor(color_ref));
  clk_7m_reg.connect(clk_7m.not());
  phi0_reg.connect(pre_phi0);
  pre_phi0_reg.connect(ax.mux(q3.xor(phi0).not(), pre_phi0));
  const ldps_condition = phi0.and(ax.not()).and(q3.and(ras_n).or(q3.not().and(color_delay_n)));
  h_reg.connect(ldps_condition.mux(h.bits(6).mux(h.add(m.lit(1, 7)), m.lit(0x40, 7).pad(8)), h.pad(8)));
  v_reg.connect(
    ldps_condition.mux(
      h.eq(m.lit(0x7f, 7)).mux(v.eq(m.lit(0x1ff, 9)).mux(m.lit(0xfa, 9), v.add(m.lit(1, 9)).bits(8, 0)), v),
      v
    )
  );

  // LDPS_N and LD194 generation
  ldps_n.connect(phi0.and(ax.not()).and(cas_n.not()).not());
  ld194.connect(phi0.and(ax.not()).and(cas_n.not()).and(clk_7m.not()).not());

  // Horizontal counter output bits
  h0.connect(h.bits(0));

  // Vertical counter output bits
  va.connect(v.bits(0));
  vb.connect(v.bits(1));
  vc.connect(v.bits(2));
  v2.connect(v.bits(5));
  v4.connect(v.bits(7));
  const hbl_i = h
    .bits(5)
    .or(h.bits(3).and(h.bits(4)).asUInt())
    .asUInt()
    .not()
    .asUInt();
  hbl.connect(hbl_i);
  const vbl_i = v.bits(6).and(v.bits(7)).asUInt();
  vbl.connect(vbl_i);

  // Composite blanking
  blank.connect(hbl_i.or(vbl_i).asUInt());
  const video_address_part = m
    .lit(0, 1)
    .cat(
      hires.mux(
        page2.cat(page2.not()).cat(v.bits(2, 0)),
        m.lit(0, 2).cat(hbl_i.asUInt()).cat(page2).cat(page2.not())
      )
    )
    .cat(v.bits(5, 3));
  const video_address_add = h
    .bits(5)
    .not()
    .asUInt()
    .asUInt()
    .cat(v.bits(6).asUInt())
    .cat(h.bits(4).asUInt())
    .cat(h.bits(3).asUInt())
    .add(v.bits(7).asUInt().cat(h.bits(5).not().asUInt().asUInt()).cat(v.bits(7).asUInt()).cat(m.lit(1, 1)));
  video_address.connect(
    video_address_part
      .cat(video_address_add.add(m.lit(0, 3).cat(v.bits(6).asUInt())).bits(3, 0))
      .cat(h.bits(2, 0))
  );
  q3.connect(q3_reg);
  cas_n.connect(cas_n_reg);
  ax.connect(ax_reg);
  ras_n.connect(ras_n_reg);
  color_ref.connect(color_ref_reg);
  clk_7m.connect(clk_7m_reg);
  phi0.connect(phi0_reg);
  pre_phi0.connect(pre_phi0_reg);
  h.connect(h_reg);
  v.connect(v_reg);
});
