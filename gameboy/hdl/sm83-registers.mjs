// SM83_Registers from circt-rb-examples, gameboy/hdl/cpu/registers.rb.

import { defineModule } from '@circt/circt';

export const SM83Registers = defineModule('game_boy_sm83_registers', (m) => {
  const clk = m.input('clk', 1);
  const rst = m.input('rst', 1);
  const cen = m.input('cen', 1);
  const we_a = m.input('we_a', 1);
  const we_f = m.input('we_f', 1);
  const we_b = m.input('we_b', 1);
  const we_c = m.input('we_c', 1);
  const we_d = m.input('we_d', 1);
  const we_e = m.input('we_e', 1);
  const we_h = m.input('we_h', 1);
  const we_l = m.input('we_l', 1);
  const we_sp_h = m.input('we_sp_h', 1);
  const we_sp_l = m.input('we_sp_l', 1);
  const we_pc = m.input('we_pc', 1);
  const pc_inc = m.input('pc_inc', 1);
  const di_a = m.input('di_a', 8);
  const di_f = m.input('di_f', 8);
  const di_b = m.input('di_b', 8);
  const di_c = m.input('di_c', 8);
  const di_d = m.input('di_d', 8);
  const di_e = m.input('di_e', 8);
  const di_h = m.input('di_h', 8);
  const di_l = m.input('di_l', 8);
  const di_sp_h = m.input('di_sp_h', 8);
  const di_sp_l = m.input('di_sp_l', 8);
  const di_pc = m.input('di_pc', 16);
  const acc_out = m.output('acc_out', 8);
  const f_out = m.output('f_out', 8);
  const bc_out = m.output('bc_out', 16);
  const de_out = m.output('de_out', 16);
  const hl_out = m.output('hl_out', 16);
  const sp_out = m.output('sp_out', 16);
  const pc_out = m.output('pc_out', 16);
  const b_out = m.output('b_out', 8);
  const c_out = m.output('c_out', 8);
  const d_out = m.output('d_out', 8);
  const e_out = m.output('e_out', 8);
  const h_out = m.output('h_out', 8);
  const l_out = m.output('l_out', 8);

  // Internal registers
  const reg_A = m.wire('reg_A', 8);
  const reg_F = m.wire('reg_F', 8);
  const reg_B = m.wire('reg_B', 8);
  const reg_C = m.wire('reg_C', 8);
  const reg_D = m.wire('reg_D', 8);
  const reg_E = m.wire('reg_E', 8);
  const reg_H = m.wire('reg_H', 8);
  const reg_L = m.wire('reg_L', 8);
  const reg_SP = m.wire('reg_SP', 16);
  const reg_PC = m.wire('reg_PC', 16);
  const reg_PC_reset = rst.asUInt().asUInt().asAsyncReset();

  // Accumulator
  const reg_A_reg = m.dontTouch(
    m.reg('reg_A_reg', 8, { clock: clk.asUInt().asClock(), reset: reg_PC_reset, init: m.lit(1, 8) })
  );

  // Flags (lower 4 bits always 0 on GB)
  const reg_F_reg = m.dontTouch(
    m.reg('reg_F_reg', 8, { clock: clk.asUInt().asClock(), reset: reg_PC_reset, init: m.lit(0xb0, 8) })
  );

  // bc
  const reg_B_reg = m.dontTouch(
    m.reg('reg_B_reg', 8, { clock: clk.asUInt().asClock(), reset: reg_PC_reset, init: m.lit(0, 8) })
  );
  const reg_C_reg = m.dontTouch(
    m.reg('reg_C_reg', 8, { clock: clk.asUInt().asClock(), reset: reg_PC_reset, init: m.lit(0x13, 8) })
  );

  // de
  const reg_D_reg = m.dontTouch(
    m.reg('reg_D_reg', 8, { clock: clk.asUInt().asClock(), reset: reg_PC_reset, init: m.lit(0, 8) })
  );
  const reg_E_reg = m.dontTouch(
    m.reg('reg_E_reg', 8, { clock: clk.asUInt().asClock(), reset: reg_PC_reset, init: m.lit(0xd8, 8) })
  );

  // hl
  const reg_H_reg = m.dontTouch(
    m.reg('reg_H_reg', 8, { clock: clk.asUInt().asClock(), reset: reg_PC_reset, init: m.lit(1, 8) })
  );
  const reg_L_reg = m.dontTouch(
    m.reg('reg_L_reg', 8, { clock: clk.asUInt().asClock(), reset: reg_PC_reset, init: m.lit(0x4d, 8) })
  );

  // sp
  const reg_SP_reg = m.dontTouch(
    m.reg('reg_SP_reg', 16, { clock: clk.asUInt().asClock(), reset: reg_PC_reset, init: m.lit(0xfffe, 16) })
  );

  // pc with increment
  const reg_PC_reg = m.dontTouch(
    m.reg('reg_PC_reg', 16, { clock: clk.asUInt().asClock(), reset: reg_PC_reset, init: m.lit(0x100, 16) })
  );

  reg_A_reg.connect(cen.and(we_a).mux(di_a, reg_A));
  reg_F_reg.connect(cen.and(we_f).mux(di_f.and(m.lit(0xf0, 8)), reg_F));
  reg_B_reg.connect(cen.and(we_b).mux(di_b, reg_B));
  reg_C_reg.connect(cen.and(we_c).mux(di_c, reg_C));
  reg_D_reg.connect(cen.and(we_d).mux(di_d, reg_D));
  reg_E_reg.connect(cen.and(we_e).mux(di_e, reg_E));
  reg_H_reg.connect(cen.and(we_h).mux(di_h, reg_H));
  reg_L_reg.connect(cen.and(we_l).mux(di_l, reg_L));
  reg_SP_reg.connect(
    cen
      .and(we_sp_h)
      .mux(di_sp_h.cat(reg_SP.bits(7, 0)), cen.and(we_sp_l).mux(reg_SP.bits(15, 8).cat(di_sp_l), reg_SP))
  );
  reg_PC_reg.connect(
    cen.and(we_pc).mux(
      di_pc,
      cen
        .and(pc_inc)
        .mux(reg_PC.add(m.lit(1, 16)), reg_PC.pad(17))
        .bits(15, 0)
    )
  );
  acc_out.connect(reg_A);
  f_out.connect(reg_F);
  b_out.connect(reg_B);
  c_out.connect(reg_C);
  d_out.connect(reg_D);
  e_out.connect(reg_E);
  h_out.connect(reg_H);
  l_out.connect(reg_L);
  bc_out.connect(reg_B.cat(reg_C));
  de_out.connect(reg_D.cat(reg_E));
  hl_out.connect(reg_H.cat(reg_L));
  sp_out.connect(reg_SP);
  pc_out.connect(reg_PC);
  reg_A.connect(reg_A_reg);
  reg_F.connect(reg_F_reg);
  reg_B.connect(reg_B_reg);
  reg_C.connect(reg_C_reg);
  reg_D.connect(reg_D_reg);
  reg_E.connect(reg_E_reg);
  reg_H.connect(reg_H_reg);
  reg_L.connect(reg_L_reg);
  reg_SP.connect(reg_SP_reg);
  reg_PC.connect(reg_PC_reg);
});
