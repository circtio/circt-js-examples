// Sv32Tlb from circt-rb-examples, riscv/hdl/sv32_tlb.rb.

import { defineModule } from '@circt/circt';

export const Sv32Tlb = defineModule('riscv_sv32_tlb', (m) => {
  const clk = m.input('clk', 1);
  const rst = m.input('rst', 1);
  const lookup_en = m.input('lookup_en', 1);
  const lookup_vpn = m.input('lookup_vpn', 20);
  const lookup_root_ppn = m.input('lookup_root_ppn', 20);
  const hit = m.output('hit', 1);
  const ppn = m.output('ppn', 20);
  const perm_r = m.output('perm_r', 1);
  const perm_w = m.output('perm_w', 1);
  const perm_x = m.output('perm_x', 1);
  const perm_u = m.output('perm_u', 1);
  const fill_en = m.input('fill_en', 1);
  const fill_vpn = m.input('fill_vpn', 20);
  const fill_root_ppn = m.input('fill_root_ppn', 20);
  const fill_ppn = m.input('fill_ppn', 20);
  const fill_perm_r = m.input('fill_perm_r', 1);
  const fill_perm_w = m.input('fill_perm_w', 1);
  const fill_perm_x = m.input('fill_perm_x', 1);
  const fill_perm_u = m.input('fill_perm_u', 1);
  const flush = m.input('flush', 1);
  const state_valid0 = m.output('state_valid0', 1);
  const state_valid1 = m.output('state_valid1', 1);
  const state_valid2 = m.output('state_valid2', 1);
  const state_valid3 = m.output('state_valid3', 1);
  const state_vpn0 = m.output('state_vpn0', 20);
  const state_vpn1 = m.output('state_vpn1', 20);
  const state_vpn2 = m.output('state_vpn2', 20);
  const state_vpn3 = m.output('state_vpn3', 20);
  const state_root_ppn0 = m.output('state_root_ppn0', 20);
  const state_root_ppn1 = m.output('state_root_ppn1', 20);
  const state_root_ppn2 = m.output('state_root_ppn2', 20);
  const state_root_ppn3 = m.output('state_root_ppn3', 20);
  const state_ppn0 = m.output('state_ppn0', 20);
  const state_ppn1 = m.output('state_ppn1', 20);
  const state_ppn2 = m.output('state_ppn2', 20);
  const state_ppn3 = m.output('state_ppn3', 20);
  const state_perm_r0 = m.output('state_perm_r0', 1);
  const state_perm_r1 = m.output('state_perm_r1', 1);
  const state_perm_r2 = m.output('state_perm_r2', 1);
  const state_perm_r3 = m.output('state_perm_r3', 1);
  const state_perm_w0 = m.output('state_perm_w0', 1);
  const state_perm_w1 = m.output('state_perm_w1', 1);
  const state_perm_w2 = m.output('state_perm_w2', 1);
  const state_perm_w3 = m.output('state_perm_w3', 1);
  const state_perm_x0 = m.output('state_perm_x0', 1);
  const state_perm_x1 = m.output('state_perm_x1', 1);
  const state_perm_x2 = m.output('state_perm_x2', 1);
  const state_perm_x3 = m.output('state_perm_x3', 1);
  const state_perm_u0 = m.output('state_perm_u0', 1);
  const state_perm_u1 = m.output('state_perm_u1', 1);
  const state_perm_u2 = m.output('state_perm_u2', 1);
  const state_perm_u3 = m.output('state_perm_u3', 1);
  const sel_valid_choice = lookup_vpn
    .bits(1, 0)
    .eq(m.lit(0, 2))
    .mux(
      state_valid0,
      lookup_vpn
        .bits(1, 0)
        .eq(m.lit(1, 2))
        .mux(state_valid1, lookup_vpn.bits(1, 0).eq(m.lit(2, 2)).mux(state_valid2, state_valid3))
    );

  const sel_valid = m.node('sel_valid', sel_valid_choice);
  const sel_vpn_choice = lookup_vpn
    .bits(1, 0)
    .eq(m.lit(0, 2))
    .mux(
      state_vpn0,
      lookup_vpn
        .bits(1, 0)
        .eq(m.lit(1, 2))
        .mux(state_vpn1, lookup_vpn.bits(1, 0).eq(m.lit(2, 2)).mux(state_vpn2, state_vpn3))
    );
  const sel_vpn = m.node('sel_vpn', sel_vpn_choice);
  const sel_root_choice = lookup_vpn
    .bits(1, 0)
    .eq(m.lit(0, 2))
    .mux(
      state_root_ppn0,
      lookup_vpn
        .bits(1, 0)
        .eq(m.lit(1, 2))
        .mux(state_root_ppn1, lookup_vpn.bits(1, 0).eq(m.lit(2, 2)).mux(state_root_ppn2, state_root_ppn3))
    );
  const sel_root = m.node('sel_root', sel_root_choice);
  const sel_ppn_choice = lookup_vpn
    .bits(1, 0)
    .eq(m.lit(0, 2))
    .mux(
      state_ppn0,
      lookup_vpn
        .bits(1, 0)
        .eq(m.lit(1, 2))
        .mux(state_ppn1, lookup_vpn.bits(1, 0).eq(m.lit(2, 2)).mux(state_ppn2, state_ppn3))
    );
  const sel_ppn = m.node('sel_ppn', sel_ppn_choice);
  const sel_perm_r_choice = lookup_vpn
    .bits(1, 0)
    .eq(m.lit(0, 2))
    .mux(
      state_perm_r0,
      lookup_vpn
        .bits(1, 0)
        .eq(m.lit(1, 2))
        .mux(state_perm_r1, lookup_vpn.bits(1, 0).eq(m.lit(2, 2)).mux(state_perm_r2, state_perm_r3))
    );
  const sel_perm_r = m.node('sel_perm_r', sel_perm_r_choice);
  const sel_perm_w_choice = lookup_vpn
    .bits(1, 0)
    .eq(m.lit(0, 2))
    .mux(
      state_perm_w0,
      lookup_vpn
        .bits(1, 0)
        .eq(m.lit(1, 2))
        .mux(state_perm_w1, lookup_vpn.bits(1, 0).eq(m.lit(2, 2)).mux(state_perm_w2, state_perm_w3))
    );
  const sel_perm_w = m.node('sel_perm_w', sel_perm_w_choice);
  const sel_perm_x_choice = lookup_vpn
    .bits(1, 0)
    .eq(m.lit(0, 2))
    .mux(
      state_perm_x0,
      lookup_vpn
        .bits(1, 0)
        .eq(m.lit(1, 2))
        .mux(state_perm_x1, lookup_vpn.bits(1, 0).eq(m.lit(2, 2)).mux(state_perm_x2, state_perm_x3))
    );
  const sel_perm_x = m.node('sel_perm_x', sel_perm_x_choice);
  const sel_perm_u_choice = lookup_vpn
    .bits(1, 0)
    .eq(m.lit(0, 2))
    .mux(
      state_perm_u0,
      lookup_vpn
        .bits(1, 0)
        .eq(m.lit(1, 2))
        .mux(state_perm_u1, lookup_vpn.bits(1, 0).eq(m.lit(2, 2)).mux(state_perm_u2, state_perm_u3))
    );
  const sel_perm_u = m.node('sel_perm_u', sel_perm_u_choice);
  const entry_match = m.node(
    'entry_match',
    sel_valid.and(lookup_en).and(sel_vpn.eq(lookup_vpn)).and(sel_root.eq(lookup_root_ppn))
  );
  const state_perm_u3_reset = rst.asUInt().asUInt().asAsyncReset();

  const state_valid0_reg = m.dontTouch(
    m.reg('state_valid0_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 1),
    })
  );
  const state_valid1_reg = m.dontTouch(
    m.reg('state_valid1_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 1),
    })
  );
  const state_valid2_reg = m.dontTouch(
    m.reg('state_valid2_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 1),
    })
  );
  const state_valid3_reg = m.dontTouch(
    m.reg('state_valid3_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 1),
    })
  );
  const state_vpn0_reg = m.dontTouch(
    m.reg('state_vpn0_reg', 20, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 20),
    })
  );
  const state_vpn1_reg = m.dontTouch(
    m.reg('state_vpn1_reg', 20, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 20),
    })
  );
  const state_vpn2_reg = m.dontTouch(
    m.reg('state_vpn2_reg', 20, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 20),
    })
  );
  const state_vpn3_reg = m.dontTouch(
    m.reg('state_vpn3_reg', 20, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 20),
    })
  );
  const state_root_ppn0_reg = m.dontTouch(
    m.reg('state_root_ppn0_reg', 20, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 20),
    })
  );
  const state_root_ppn1_reg = m.dontTouch(
    m.reg('state_root_ppn1_reg', 20, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 20),
    })
  );
  const state_root_ppn2_reg = m.dontTouch(
    m.reg('state_root_ppn2_reg', 20, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 20),
    })
  );
  const state_root_ppn3_reg = m.dontTouch(
    m.reg('state_root_ppn3_reg', 20, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 20),
    })
  );
  const state_ppn0_reg = m.dontTouch(
    m.reg('state_ppn0_reg', 20, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 20),
    })
  );
  const state_ppn1_reg = m.dontTouch(
    m.reg('state_ppn1_reg', 20, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 20),
    })
  );
  const state_ppn2_reg = m.dontTouch(
    m.reg('state_ppn2_reg', 20, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 20),
    })
  );
  const state_ppn3_reg = m.dontTouch(
    m.reg('state_ppn3_reg', 20, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 20),
    })
  );
  const state_perm_r0_reg = m.dontTouch(
    m.reg('state_perm_r0_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 1),
    })
  );
  const state_perm_r1_reg = m.dontTouch(
    m.reg('state_perm_r1_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 1),
    })
  );
  const state_perm_r2_reg = m.dontTouch(
    m.reg('state_perm_r2_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 1),
    })
  );
  const state_perm_r3_reg = m.dontTouch(
    m.reg('state_perm_r3_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 1),
    })
  );
  const state_perm_w0_reg = m.dontTouch(
    m.reg('state_perm_w0_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 1),
    })
  );
  const state_perm_w1_reg = m.dontTouch(
    m.reg('state_perm_w1_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 1),
    })
  );
  const state_perm_w2_reg = m.dontTouch(
    m.reg('state_perm_w2_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 1),
    })
  );
  const state_perm_w3_reg = m.dontTouch(
    m.reg('state_perm_w3_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 1),
    })
  );
  const state_perm_x0_reg = m.dontTouch(
    m.reg('state_perm_x0_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 1),
    })
  );
  const state_perm_x1_reg = m.dontTouch(
    m.reg('state_perm_x1_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 1),
    })
  );
  const state_perm_x2_reg = m.dontTouch(
    m.reg('state_perm_x2_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 1),
    })
  );
  const state_perm_x3_reg = m.dontTouch(
    m.reg('state_perm_x3_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 1),
    })
  );
  const state_perm_u0_reg = m.dontTouch(
    m.reg('state_perm_u0_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 1),
    })
  );
  const state_perm_u1_reg = m.dontTouch(
    m.reg('state_perm_u1_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 1),
    })
  );
  const state_perm_u2_reg = m.dontTouch(
    m.reg('state_perm_u2_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 1),
    })
  );
  const state_perm_u3_reg = m.dontTouch(
    m.reg('state_perm_u3_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: state_perm_u3_reset,
      init: m.lit(0, 1),
    })
  );

  const fill_e0 = fill_en.and(fill_vpn.bits(1, 0).eq(m.lit(0, 2)));
  state_valid0_reg.connect(flush.mux(m.lit(0, 1), fill_e0.mux(m.lit(1, 1), state_valid0)));
  const fill_e1 = fill_en.and(fill_vpn.bits(1, 0).eq(m.lit(1, 2)));
  state_valid1_reg.connect(flush.mux(m.lit(0, 1), fill_e1.mux(m.lit(1, 1), state_valid1)));
  const fill_e2 = fill_en.and(fill_vpn.bits(1, 0).eq(m.lit(2, 2)));
  state_valid2_reg.connect(flush.mux(m.lit(0, 1), fill_e2.mux(m.lit(1, 1), state_valid2)));
  const fill_e3 = fill_en.and(fill_vpn.bits(1, 0).eq(m.lit(3, 2)));
  state_valid3_reg.connect(flush.mux(m.lit(0, 1), fill_e3.mux(m.lit(1, 1), state_valid3)));
  state_vpn0_reg.connect(fill_e0.mux(fill_vpn, state_vpn0));
  state_vpn1_reg.connect(fill_e1.mux(fill_vpn, state_vpn1));
  state_vpn2_reg.connect(fill_e2.mux(fill_vpn, state_vpn2));
  state_vpn3_reg.connect(fill_e3.mux(fill_vpn, state_vpn3));
  state_root_ppn0_reg.connect(fill_e0.mux(fill_root_ppn, state_root_ppn0));
  state_root_ppn1_reg.connect(fill_e1.mux(fill_root_ppn, state_root_ppn1));
  state_root_ppn2_reg.connect(fill_e2.mux(fill_root_ppn, state_root_ppn2));
  state_root_ppn3_reg.connect(fill_e3.mux(fill_root_ppn, state_root_ppn3));
  state_ppn0_reg.connect(fill_e0.mux(fill_ppn, state_ppn0));
  state_ppn1_reg.connect(fill_e1.mux(fill_ppn, state_ppn1));
  state_ppn2_reg.connect(fill_e2.mux(fill_ppn, state_ppn2));
  state_ppn3_reg.connect(fill_e3.mux(fill_ppn, state_ppn3));
  state_perm_r0_reg.connect(fill_e0.mux(fill_perm_r, state_perm_r0));
  state_perm_r1_reg.connect(fill_e1.mux(fill_perm_r, state_perm_r1));
  state_perm_r2_reg.connect(fill_e2.mux(fill_perm_r, state_perm_r2));
  state_perm_r3_reg.connect(fill_e3.mux(fill_perm_r, state_perm_r3));
  state_perm_w0_reg.connect(fill_e0.mux(fill_perm_w, state_perm_w0));
  state_perm_w1_reg.connect(fill_e1.mux(fill_perm_w, state_perm_w1));
  state_perm_w2_reg.connect(fill_e2.mux(fill_perm_w, state_perm_w2));
  state_perm_w3_reg.connect(fill_e3.mux(fill_perm_w, state_perm_w3));
  state_perm_x0_reg.connect(fill_e0.mux(fill_perm_x, state_perm_x0));
  state_perm_x1_reg.connect(fill_e1.mux(fill_perm_x, state_perm_x1));
  state_perm_x2_reg.connect(fill_e2.mux(fill_perm_x, state_perm_x2));
  state_perm_x3_reg.connect(fill_e3.mux(fill_perm_x, state_perm_x3));
  state_perm_u0_reg.connect(fill_e0.mux(fill_perm_u, state_perm_u0));
  state_perm_u1_reg.connect(fill_e1.mux(fill_perm_u, state_perm_u1));
  state_perm_u2_reg.connect(fill_e2.mux(fill_perm_u, state_perm_u2));
  state_perm_u3_reg.connect(fill_e3.mux(fill_perm_u, state_perm_u3));
  hit.connect(entry_match);
  ppn.connect(entry_match.mux(sel_ppn, m.lit(0, 20)));
  perm_r.connect(entry_match.mux(sel_perm_r, m.lit(0, 1)));
  perm_w.connect(entry_match.mux(sel_perm_w, m.lit(0, 1)));
  perm_x.connect(entry_match.mux(sel_perm_x, m.lit(0, 1)));
  perm_u.connect(entry_match.mux(sel_perm_u, m.lit(0, 1)));
  state_valid0.connect(state_valid0_reg);
  state_valid1.connect(state_valid1_reg);
  state_valid2.connect(state_valid2_reg);
  state_valid3.connect(state_valid3_reg);
  state_vpn0.connect(state_vpn0_reg);
  state_vpn1.connect(state_vpn1_reg);
  state_vpn2.connect(state_vpn2_reg);
  state_vpn3.connect(state_vpn3_reg);
  state_root_ppn0.connect(state_root_ppn0_reg);
  state_root_ppn1.connect(state_root_ppn1_reg);
  state_root_ppn2.connect(state_root_ppn2_reg);
  state_root_ppn3.connect(state_root_ppn3_reg);
  state_ppn0.connect(state_ppn0_reg);
  state_ppn1.connect(state_ppn1_reg);
  state_ppn2.connect(state_ppn2_reg);
  state_ppn3.connect(state_ppn3_reg);
  state_perm_r0.connect(state_perm_r0_reg);
  state_perm_r1.connect(state_perm_r1_reg);
  state_perm_r2.connect(state_perm_r2_reg);
  state_perm_r3.connect(state_perm_r3_reg);
  state_perm_w0.connect(state_perm_w0_reg);
  state_perm_w1.connect(state_perm_w1_reg);
  state_perm_w2.connect(state_perm_w2_reg);
  state_perm_w3.connect(state_perm_w3_reg);
  state_perm_x0.connect(state_perm_x0_reg);
  state_perm_x1.connect(state_perm_x1_reg);
  state_perm_x2.connect(state_perm_x2_reg);
  state_perm_x3.connect(state_perm_x3_reg);
  state_perm_u0.connect(state_perm_u0_reg);
  state_perm_u1.connect(state_perm_u1_reg);
  state_perm_u2.connect(state_perm_u2_reg);
  state_perm_u3.connect(state_perm_u3_reg);
});
