// StatusRegister from circt-rb-examples, mos6502/hdl/registers/status_register.rb.

import { defineModule } from '@circt/circt';

export const StatusRegister = defineModule('mos6502_status_register', (m) => {
  const clk = m.input('clk', 1);
  const rst = m.input('rst', 1);
  const load_all = m.input('load_all', 1);
  const load_flags = m.input('load_flags', 1);
  const load_n = m.input('load_n', 1);
  const load_z = m.input('load_z', 1);
  const load_c = m.input('load_c', 1);
  const load_v = m.input('load_v', 1);
  const load_i = m.input('load_i', 1);
  const load_d = m.input('load_d', 1);
  const load_b = m.input('load_b', 1);
  const n_in = m.input('n_in', 1);
  const z_in = m.input('z_in', 1);
  const c_in = m.input('c_in', 1);
  const v_in = m.input('v_in', 1);
  const i_in = m.input('i_in', 1);
  const d_in = m.input('d_in', 1);
  const b_in = m.input('b_in', 1);
  const data_in = m.input('data_in', 8);
  const p = m.output('p', 8);
  const n = m.output('n', 1);
  const v = m.output('v', 1);
  const b = m.output('b', 1);
  const d = m.output('d', 1);
  const i = m.output('i', 1);
  const z = m.output('z', 1);
  const c = m.output('c', 1);

  // Final priority mux
  const p_reg = m.dontTouch(
    m.reg('p_reg', 8, {
      clock: clk.asUInt().asClock(),
      reset: rst.asUInt().asUInt().asAsyncReset(),
      init: m.lit(0x24, 8),
    })
  );

  const ind_val = load_n
    .mux(n_in, p.bits(7))
    .cat(load_v.mux(v_in, p.bits(6)))
    .cat(m.lit(1, 1))
    .cat(load_b.mux(b_in, p.bits(4)))
    .cat(load_d.mux(d_in, p.bits(3)));
  const p_reg_choice = load_flags.mux(
    n_in
      .cat(v_in)
      .cat(m.lit(1, 1))
      .cat(p.bits(4).asUInt())
      .cat(p.bits(3).asUInt())
      .cat(p.bits(2).asUInt())
      .cat(z_in)
      .cat(c_in),
    ind_val
      .cat(load_i.mux(i_in, p.bits(2)))
      .cat(load_z.mux(z_in, p.bits(1)))
      .cat(load_c.mux(c_in, p.bits(0)))
  );
  p_reg.connect(load_all.mux(data_in.or(m.lit(0x20, 8)).and(m.lit(0xef, 8)), p_reg_choice));
  n.connect(p.bits(7));
  v.connect(p.bits(6));
  b.connect(p.bits(4));
  d.connect(p.bits(3));
  i.connect(p.bits(2));
  z.connect(p.bits(1));
  c.connect(p.bits(0));
  p.connect(p_reg);
});
