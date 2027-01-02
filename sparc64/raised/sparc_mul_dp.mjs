// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_mul_dp.v
// Copyright (c) 2006 Sun Microsystems, Inc.  All Rights Reserved.
// DO NOT ALTER OR REMOVE COPYRIGHT NOTICES.
//
// The above named program is free software; you can redistribute it and/or
// modify it under the terms of the GNU General Public
// License version 2 as published by the Free Software Foundation.
//
// The above named program is distributed in the hope that it will be
// useful, but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the GNU
// General Public License for more details.
//
// You should have received a copy of the GNU General Public
// License along with this work; if not, write to the Free Software
// Foundation, Inc., 51 Franklin St, Fifth Floor, Boston, MA 02110-1301, USA.
//
// ========== Copyright Header End ============================================

// Modified 2027-01-02 by circtio. Translated from W1 RTL to JavaScript for two-state simulation.
// T1-CPU/mul/sparc_mul_dp.v:27 (fixed configuration)
import { defineModule } from '@circt/circt';
import mul64Module from './mul64.mjs';
import dff_sModule from './dff_s.mjs';
import dffre_s_214Module from './dffre_s_214.mjs';

const source = "T1-CPU/mul/sparc_mul_dp.v";
export default defineModule("sparc_mul_dp", m => m.at(source, 27, () => {
  const ecl_mul_rs1_data = m.input("ecl_mul_rs1_data", 64);
  const ecl_mul_rs2_data = m.input("ecl_mul_rs2_data", 64);
  const spu_mul_op1_data = m.input("spu_mul_op1_data", 64);
  const spu_mul_op2_data = m.input("spu_mul_op2_data", 64);
  const valid = m.input("valid", 1);
  const spick = m.input("spick", 1);
  const byp_sel = m.input("byp_sel", 1);
  const byp_imm = m.input("byp_imm", 1);
  const acc_imm = m.input("acc_imm", 1);
  const acc_actc2 = m.input("acc_actc2", 1);
  const acc_actc3 = m.input("acc_actc3", 1);
  const acc_actc5 = m.input("acc_actc5", 1);
  const acc_reg_enb = m.input("acc_reg_enb", 1);
  const acc_reg_rst = m.input("acc_reg_rst", 1);
  const acc_reg_shf = m.input("acc_reg_shf", 1);
  const x2 = m.input("x2", 1);
  const mul_data_out = m.output("mul_data_out", 64);
  const rst_l = m.input("rst_l", 1);
  const si = m.input("si", 1);
  const so = m.output("so", 1);
  const se = m.input("se", 1);
  const rclk = m.input("rclk", 1);

  const mul_op1_d = m.wire("mul_op1_d", 64);
  const mul_op2_d = m.wire("mul_op2_d", 64);
  const bypreg = m.wire("bypreg", 64);
  const mux1_reg = m.wire("mux1_reg", 32);
  const mux1_mou = m.wire("mux1_mou", 32);
  const mux2_reg = m.wire("mux2_reg", 97);
  const areg = m.wire("areg", 97);
  const mout = m.wire("mout", 136);
  const acc_reg_in = m.wire("acc_reg_in", 136);
  const acc_reg = m.wire("acc_reg", 136);
  const op2_s0 = m.wire("op2_s0", 1);
  const op2_s1 = m.wire("op2_s1", 1);
  const op2_s2 = m.wire("op2_s2", 1);
  const acc_reg_shf2 = m.wire("acc_reg_shf2", 1);
  const clk = m.wire("clk", 1);
  const mulcore_rs1_l = m.wire("mulcore_rs1_l", 64);
  const mulcore_accreg = m.wire("mulcore_accreg", 7);
  const mulcore_si = m.wire("mulcore_si", 1);
  const mulcore_mul_step = m.wire("mulcore_mul_step", 1);
  const dffshf_si = m.wire("dffshf_si", 1);
  const accum_en = m.wire("accum_en", 1);
  const accum_si = m.wire("accum_si", 136);
  const areg_31_0 = m.wire("areg_31_0", 32);
  const areg_96_32 = m.wire("areg_96_32", 65);

  const mulcore = m.instance("mulcore", mul64Module);
  mulcore.field("rs1_l").connect(mulcore_rs1_l);
  mulcore.field("rs2").connect(mul_op2_d);
  mulcore.field("valid").connect(valid);
  mulcore.field("areg").connect(areg);
  mulcore.field("accreg").connect(mulcore_accreg);
  mulcore.field("x2").connect(x2);
  mout.connect(mulcore.field("out"));
  mulcore.field("rclk").connect(clk);
  mulcore.field("si").connect(mulcore_si);
  mulcore.field("se").connect(se);
  mulcore.field("mul_rst_l").connect(rst_l);
  mulcore.field("mul_step").connect(mulcore_mul_step);

  const dffshf = m.instance("dffshf", dff_sModule, { SIZE: 1 });
  dffshf.field("din").connect(acc_reg_shf);
  dffshf.field("clk").connect(clk);
  acc_reg_shf2.connect(dffshf.field("q"));
  dffshf.field("se").connect(se);
  dffshf.field("si").connect(dffshf_si);

  const accum = m.instance("accum", dffre_s_214Module, { SIZE: 136 });
  accum.field("din").connect(acc_reg_in);
  accum.field("rst").connect(acc_reg_rst);
  accum.field("en").connect(accum_en);
  accum.field("clk").connect(clk);
  acc_reg.connect(accum.field("q"));
  accum.field("se").connect(se);
  accum.field("si").connect(accum_si);

  m.at(source, 82, () => clk.connect(rclk));
  m.at(source, 88, () => mul_op1_d.connect(m.cat(...Array(64).fill(spick)).and(spu_mul_op1_data).or(m.cat(...Array(64).fill(spick.not())).and(ecl_mul_rs1_data))));
  m.at(source, 95, () => op2_s0.connect(spick.not()));
  m.at(source, 96, () => op2_s1.connect(spick.and(byp_sel)));
  m.at(source, 97, () => op2_s2.connect(spick.and(byp_sel.not())));
  const mul_op2_d_part = m.mux(op2_s1, bypreg, m.mux(op2_s2, spu_mul_op2_data, m.lit(0, 64)));
  const mul_op2_d_part_1 = op2_s0.and(op2_s1).or(op2_s0.and(op2_s2)).or(op2_s1.and(op2_s2));
  m.at(source, 98, () => mul_op2_d.connect(m.mux(mul_op2_d_part_1, m.lit(0, 64), m.mux(op2_s0, ecl_mul_rs2_data, mul_op2_d_part))));
  m.at(source, 109, () => mux1_reg.connect(m.mux(acc_actc2, acc_reg.bits(31, 0), acc_reg.bits(63, 32))));
  m.at(source, 123, () => mux1_mou.connect(m.mux(acc_actc2.and(acc_actc5), mout.bits(31, 0), mout.bits(63, 32))));
  m.at(source, 127, () => mux2_reg.connect(m.mux(acc_imm, m.cat(mout.bits(128, 64), mux1_mou), m.cat(acc_reg.bits(128, 64), mux1_reg))));
  m.at(source, 167, () => acc_reg_in.connect(m.mux(acc_reg_shf, m.cat(m.lit(0, 64), acc_reg.bits(135, 64)), mout)));
  const mul_data_out_part = mout.bits(63, 0);
  const mul_data_out_part_1 = acc_reg.bits(63, 0);
  m.at(source, 170, () => mul_data_out.connect(m.mux(acc_reg_shf2, mul_data_out_part_1, mul_data_out_part)));
  m.at(source, 199, () => bypreg.connect(m.mux(byp_imm, mul_data_out_part, mul_data_out_part_1)));
  mulcore_rs1_l.connect(mul_op1_d.not());
  mulcore_accreg.connect(acc_reg.bits(135, 129));
  mulcore_si.connect(m.lit(0, 1));
  mulcore_mul_step.connect(m.lit(1, 1));
  dffshf_si.connect(m.lit(0, 1));
  accum_en.connect(acc_reg_enb.or(acc_reg_rst));
  accum_si.connect(m.lit(0, 136));
  areg_31_0.connect(mux2_reg.bits(31, 0).and(m.cat(...Array(32).fill(acc_actc3.or(acc_actc2)))));
  areg_96_32.connect(mux2_reg.bits(96, 32).and(m.cat(...Array(65).fill(acc_actc3))));
  m.at(source, 132, () => areg.connect(m.cat(areg_96_32, areg_31_0)));
  so.connect(m.lit(0, 1));
}));
