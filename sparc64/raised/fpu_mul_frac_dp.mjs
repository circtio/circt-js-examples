// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: fpu_mul_frac_dp.v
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
// T1-FPU/fpu_mul_frac_dp.v:28 (fixed configuration)
import { defineModule } from '@circt/circt';
import clken_bufModule from './clken_buf.mjs';
import dffe_s_231Module from './dffe_s_231.mjs';
import fpu_cnt_lead0_53bModule from './fpu_cnt_lead0_53b.mjs';
import dffe_s_104Module from './dffe_s_104.mjs';
import dff_s_234Module from './dff_s_234.mjs';
import dffe_s_235Module from './dffe_s_235.mjs';

const source = "T1-FPU/fpu_mul_frac_dp.v";
export default defineModule("fpu_mul_frac_dp", m => m.at(source, 28, () => {
  const inq_in1 = m.input("inq_in1", 55);
  const inq_in2 = m.input("inq_in2", 55);
  const m6stg_step = m.input("m6stg_step", 1);
  const m2stg_frac1_dbl_norm = m.input("m2stg_frac1_dbl_norm", 1);
  const m2stg_frac1_dbl_dnrm = m.input("m2stg_frac1_dbl_dnrm", 1);
  const m2stg_frac1_sng_norm = m.input("m2stg_frac1_sng_norm", 1);
  const m2stg_frac1_sng_dnrm = m.input("m2stg_frac1_sng_dnrm", 1);
  const m2stg_frac1_inf = m.input("m2stg_frac1_inf", 1);
  const m1stg_snan_dbl_in1 = m.input("m1stg_snan_dbl_in1", 1);
  const m1stg_snan_sng_in1 = m.input("m1stg_snan_sng_in1", 1);
  const m2stg_frac2_dbl_norm = m.input("m2stg_frac2_dbl_norm", 1);
  const m2stg_frac2_dbl_dnrm = m.input("m2stg_frac2_dbl_dnrm", 1);
  const m2stg_frac2_sng_norm = m.input("m2stg_frac2_sng_norm", 1);
  const m2stg_frac2_sng_dnrm = m.input("m2stg_frac2_sng_dnrm", 1);
  const m2stg_frac2_inf = m.input("m2stg_frac2_inf", 1);
  const m1stg_snan_dbl_in2 = m.input("m1stg_snan_dbl_in2", 1);
  const m1stg_snan_sng_in2 = m.input("m1stg_snan_sng_in2", 1);
  const m1stg_inf_zero_in = m.input("m1stg_inf_zero_in", 1);
  const m1stg_inf_zero_in_dbl = m.input("m1stg_inf_zero_in_dbl", 1);
  const m1stg_dblop = m.input("m1stg_dblop", 1);
  const m1stg_dblop_inv = m.input("m1stg_dblop_inv", 1);
  const m4stg_frac = m.input("m4stg_frac", 106);
  const m4stg_sh_cnt_in = m.input("m4stg_sh_cnt_in", 6);
  const m3bstg_ld0_inv = m.input("m3bstg_ld0_inv", 7);
  const m4stg_left_shift_step = m.input("m4stg_left_shift_step", 1);
  const m4stg_right_shift_step = m.input("m4stg_right_shift_step", 1);
  const m5stg_fmuls = m.input("m5stg_fmuls", 1);
  const m5stg_fmulda = m.input("m5stg_fmulda", 1);
  const mul_frac_out_fracadd = m.input("mul_frac_out_fracadd", 1);
  const mul_frac_out_frac = m.input("mul_frac_out_frac", 1);
  const m5stg_in_of = m.input("m5stg_in_of", 1);
  const m5stg_to_0 = m.input("m5stg_to_0", 1);
  const fmul_clken_l = m.input("fmul_clken_l", 1);
  const rclk = m.input("rclk", 1);
  const m2stg_frac1_array_in = m.output("m2stg_frac1_array_in", 53);
  const m2stg_frac2_array_in = m.output("m2stg_frac2_array_in", 53);
  const m1stg_ld0_1 = m.output("m1stg_ld0_1", 6);
  const m1stg_ld0_2 = m.output("m1stg_ld0_2", 6);
  const m4stg_frac_105 = m.output("m4stg_frac_105", 1);
  const m3stg_ld0_inv = m.output("m3stg_ld0_inv", 7);
  const m4stg_shl_54 = m.output("m4stg_shl_54", 1);
  const m4stg_shl_55 = m.output("m4stg_shl_55", 1);
  const m5stg_frac_32_0 = m.output("m5stg_frac_32_0", 33);
  const m5stg_frac_dbl_nx = m.output("m5stg_frac_dbl_nx", 1);
  const m5stg_frac_sng_nx = m.output("m5stg_frac_sng_nx", 1);
  const m5stg_frac_neq_0 = m.output("m5stg_frac_neq_0", 1);
  const m5stg_fracadd_cout = m.output("m5stg_fracadd_cout", 1);
  const mul_frac_out = m.output("mul_frac_out", 52);
  const se = m.input("se", 1);
  const si = m.input("si", 1);
  const so = m.output("so", 1);

  const mul_frac_in1 = m.wire("mul_frac_in1", 55);
  const mul_frac_in2 = m.wire("mul_frac_in2", 55);
  const m2stg_frac1_in = m.wire("m2stg_frac1_in", 53);
  const m2stg_frac2_in = m.wire("m2stg_frac2_in", 53);
  const m1stg_ld0_1_din = m.wire("m1stg_ld0_1_din", 53);
  const m1stg_ld0_2_din = m.wire("m1stg_ld0_2_din", 53);
  const m4stg_sh_cnt_5 = m.wire("m4stg_sh_cnt_5", 6);
  const m4stg_sh_cnt_4 = m.wire("m4stg_sh_cnt_4", 6);
  const m4stg_sh_cnt = m.wire("m4stg_sh_cnt", 6);
  const m4stg_shl_tmp = m.wire("m4stg_shl_tmp", 106);
  const m4stg_shl = m.wire("m4stg_shl", 56);
  const m4stg_shr_tmp = m.wire("m4stg_shr_tmp", 169);
  const m4stg_shr = m.wire("m4stg_shr", 56);
  const m5stg_frac_pre1_in = m.wire("m5stg_frac_pre1_in", 55);
  const m5stg_frac_pre1 = m.wire("m5stg_frac_pre1", 55);
  const m5stg_frac_pre2_in = m.wire("m5stg_frac_pre2_in", 55);
  const m5stg_frac_pre2 = m.wire("m5stg_frac_pre2", 55);
  const m5stg_frac_pre3_in = m.wire("m5stg_frac_pre3_in", 55);
  const m5stg_frac_pre3 = m.wire("m5stg_frac_pre3", 55);
  const m5stg_frac_pre4_in = m.wire("m5stg_frac_pre4_in", 55);
  const m5stg_frac_pre4 = m.wire("m5stg_frac_pre4", 55);
  const m5stg_frac_54_33 = m.wire("m5stg_frac_54_33", 22);
  const m5stg_fraca = m.wire("m5stg_fraca", 52);
  const m5stg_fracb = m.wire("m5stg_fracb", 55);
  const m5stg_fracadd_tmp = m.wire("m5stg_fracadd_tmp", 53);
  const m5stg_fracadd = m.wire("m5stg_fracadd", 52);
  const mul_frac_out_in = m.wire("mul_frac_out_in", 52);
  const mstg_xtra_regs = m.wire("mstg_xtra_regs", 31);
  const se_l = m.wire("se_l", 1);
  const clk = m.wire("clk", 1);
  const i_mul_frac_in1_q = m.wire("i_mul_frac_in1_q", 55);
  const i_mul_frac_in1_si = m.wire("i_mul_frac_in1_si", 55);
  const i_mul_frac_in2_q = m.wire("i_mul_frac_in2_q", 55);
  const i_mul_frac_in2_si = m.wire("i_mul_frac_in2_si", 55);
  const i_m1stg_ld0_1_lead0 = m.wire("i_m1stg_ld0_1_lead0", 6);
  const i_m1stg_ld0_2_lead0 = m.wire("i_m1stg_ld0_2_lead0", 6);
  const i_mstg_xtra_regs_din = m.wire("i_mstg_xtra_regs_din", 56);
  const i_mstg_xtra_regs_q = m.wire("i_mstg_xtra_regs_q", 56);
  const i_mstg_xtra_regs_si = m.wire("i_mstg_xtra_regs_si", 56);
  const i_m5stg_frac_pre1_q = m.wire("i_m5stg_frac_pre1_q", 55);
  const i_m5stg_frac_pre1_si = m.wire("i_m5stg_frac_pre1_si", 55);
  const i_m5stg_frac_pre2_q = m.wire("i_m5stg_frac_pre2_q", 55);
  const i_m5stg_frac_pre2_si = m.wire("i_m5stg_frac_pre2_si", 55);
  const i_m5stg_frac_pre3_q = m.wire("i_m5stg_frac_pre3_q", 55);
  const i_m5stg_frac_pre3_si = m.wire("i_m5stg_frac_pre3_si", 55);
  const i_m5stg_frac_pre4_q = m.wire("i_m5stg_frac_pre4_q", 55);
  const i_m5stg_frac_pre4_si = m.wire("i_m5stg_frac_pre4_si", 55);
  const i_mul_frac_out_q = m.wire("i_mul_frac_out_q", 52);
  const i_mul_frac_out_si = m.wire("i_mul_frac_out_si", 52);

  const ckbuf_mul_frac_dp = m.instance("ckbuf_mul_frac_dp", clken_bufModule);
  clk.connect(ckbuf_mul_frac_dp.field("clk"));
  ckbuf_mul_frac_dp.field("rclk").connect(rclk);
  ckbuf_mul_frac_dp.field("enb_l").connect(fmul_clken_l);
  ckbuf_mul_frac_dp.field("tmb_l").connect(se_l);

  const i_mul_frac_in1 = m.instance("i_mul_frac_in1", dffe_s_231Module, { SIZE: 55 });
  i_mul_frac_in1.field("din").connect(inq_in1);
  i_mul_frac_in1.field("en").connect(m6stg_step);
  i_mul_frac_in1.field("clk").connect(clk);
  i_mul_frac_in1_q.connect(i_mul_frac_in1.field("q"));
  i_mul_frac_in1.field("se").connect(se);
  i_mul_frac_in1.field("si").connect(i_mul_frac_in1_si);

  const i_mul_frac_in2 = m.instance("i_mul_frac_in2", dffe_s_231Module, { SIZE: 55 });
  i_mul_frac_in2.field("din").connect(inq_in2);
  i_mul_frac_in2.field("en").connect(m6stg_step);
  i_mul_frac_in2.field("clk").connect(clk);
  i_mul_frac_in2_q.connect(i_mul_frac_in2.field("q"));
  i_mul_frac_in2.field("se").connect(se);
  i_mul_frac_in2.field("si").connect(i_mul_frac_in2_si);

  const i_m1stg_ld0_1 = m.instance("i_m1stg_ld0_1", fpu_cnt_lead0_53bModule);
  i_m1stg_ld0_1.field("din").connect(m1stg_ld0_1_din);
  i_m1stg_ld0_1_lead0.connect(i_m1stg_ld0_1.field("lead0"));

  const i_m1stg_ld0_2 = m.instance("i_m1stg_ld0_2", fpu_cnt_lead0_53bModule);
  i_m1stg_ld0_2.field("din").connect(m1stg_ld0_2_din);
  i_m1stg_ld0_2_lead0.connect(i_m1stg_ld0_2.field("lead0"));

  const i_mstg_xtra_regs = m.instance("i_mstg_xtra_regs", dffe_s_104Module, { SIZE: 56 });
  i_mstg_xtra_regs.field("din").connect(i_mstg_xtra_regs_din);
  i_mstg_xtra_regs.field("en").connect(m6stg_step);
  i_mstg_xtra_regs.field("clk").connect(clk);
  i_mstg_xtra_regs_q.connect(i_mstg_xtra_regs.field("q"));
  i_mstg_xtra_regs.field("se").connect(se);
  i_mstg_xtra_regs.field("si").connect(i_mstg_xtra_regs_si);

  const i_m5stg_frac_pre1 = m.instance("i_m5stg_frac_pre1", dff_s_234Module, { SIZE: 55 });
  i_m5stg_frac_pre1.field("din").connect(m5stg_frac_pre1_in);
  i_m5stg_frac_pre1.field("clk").connect(clk);
  i_m5stg_frac_pre1_q.connect(i_m5stg_frac_pre1.field("q"));
  i_m5stg_frac_pre1.field("se").connect(se);
  i_m5stg_frac_pre1.field("si").connect(i_m5stg_frac_pre1_si);

  const i_m5stg_frac_pre2 = m.instance("i_m5stg_frac_pre2", dff_s_234Module, { SIZE: 55 });
  i_m5stg_frac_pre2.field("din").connect(m5stg_frac_pre2_in);
  i_m5stg_frac_pre2.field("clk").connect(clk);
  i_m5stg_frac_pre2_q.connect(i_m5stg_frac_pre2.field("q"));
  i_m5stg_frac_pre2.field("se").connect(se);
  i_m5stg_frac_pre2.field("si").connect(i_m5stg_frac_pre2_si);

  const i_m5stg_frac_pre3 = m.instance("i_m5stg_frac_pre3", dff_s_234Module, { SIZE: 55 });
  i_m5stg_frac_pre3.field("din").connect(m5stg_frac_pre3_in);
  i_m5stg_frac_pre3.field("clk").connect(clk);
  i_m5stg_frac_pre3_q.connect(i_m5stg_frac_pre3.field("q"));
  i_m5stg_frac_pre3.field("se").connect(se);
  i_m5stg_frac_pre3.field("si").connect(i_m5stg_frac_pre3_si);

  const i_m5stg_frac_pre4 = m.instance("i_m5stg_frac_pre4", dff_s_234Module, { SIZE: 55 });
  i_m5stg_frac_pre4.field("din").connect(m5stg_frac_pre4_in);
  i_m5stg_frac_pre4.field("clk").connect(clk);
  i_m5stg_frac_pre4_q.connect(i_m5stg_frac_pre4.field("q"));
  i_m5stg_frac_pre4.field("se").connect(se);
  i_m5stg_frac_pre4.field("si").connect(i_m5stg_frac_pre4_si);

  const i_mul_frac_out = m.instance("i_mul_frac_out", dffe_s_235Module, { SIZE: 52 });
  i_mul_frac_out.field("din").connect(mul_frac_out_in);
  i_mul_frac_out.field("en").connect(m6stg_step);
  i_mul_frac_out.field("clk").connect(clk);
  i_mul_frac_out_q.connect(i_mul_frac_out.field("q"));
  i_mul_frac_out.field("se").connect(se);
  i_mul_frac_out.field("si").connect(i_mul_frac_out_si);

  m.at(source, 189, () => se_l.connect(se.not()));
  const m2stg_frac1_in_part = m.cat(...Array(53).fill(m2stg_frac1_inf)).and(m.lit(0x10000000000000, 53));
  const m2stg_frac1_in_part_1 = m.cat(mul_frac_in1.bits(54, 32), m.lit(0, 30));
  const m2stg_frac1_in_part_2 = m.cat(...Array(53).fill(m2stg_frac1_sng_dnrm)).and(m2stg_frac1_in_part_1);
  const m2stg_frac1_in_part_3 = m.cat(
    m.lit(1, 1), mul_frac_in1.bits(54).or(m1stg_snan_sng_in1), mul_frac_in1.bits(53, 32),
    m.lit(0, 29)
  );
  const m2stg_frac1_in_part_4 = m.cat(...Array(53).fill(m2stg_frac1_sng_norm)).and(m2stg_frac1_in_part_3);
  const m2stg_frac1_in_part_5 = m.cat(mul_frac_in1.bits(51, 0), m.lit(0, 1));
  const m2stg_frac1_in_part_6 = m.cat(...Array(53).fill(m2stg_frac1_dbl_dnrm)).and(m2stg_frac1_in_part_5);
  const m2stg_frac1_in_part_7 = m.cat(m.lit(1, 1), mul_frac_in1.bits(51).or(m1stg_snan_dbl_in1), mul_frac_in1.bits(50, 0));
  const m2stg_frac1_in_part_8 = m.cat(...Array(53).fill(m2stg_frac1_dbl_norm)).and(m2stg_frac1_in_part_7);
  const m2stg_frac1_in_part_9 = m2stg_frac1_in_part_8.or(m2stg_frac1_in_part_6).or(m2stg_frac1_in_part_4);
  m.at(source, 239, () => m2stg_frac1_in.connect(m2stg_frac1_in_part_9.or(m2stg_frac1_in_part_2).or(m2stg_frac1_in_part)));
  m.at(source, 252, () => m2stg_frac1_array_in.connect(m2stg_frac1_in.not()));
  const m2stg_frac2_in_part = m.cat(
    m.lit(1, 1), m.cat(...Array(23).fill(m1stg_inf_zero_in)),
    m.cat(...Array(29).fill(m1stg_inf_zero_in_dbl))
  );
  const m2stg_frac2_in_part_1 = m.cat(...Array(53).fill(m2stg_frac2_inf)).and(m2stg_frac2_in_part);
  const m2stg_frac2_in_part_2 = m.cat(mul_frac_in2.bits(54, 32), m.lit(0, 30));
  const m2stg_frac2_in_part_3 = m.cat(...Array(53).fill(m2stg_frac2_sng_dnrm)).and(m2stg_frac2_in_part_2);
  const m2stg_frac2_in_part_4 = m.cat(
    m.lit(1, 1), mul_frac_in2.bits(54).or(m1stg_snan_sng_in2), mul_frac_in2.bits(53, 32),
    m.lit(0, 29)
  );
  const m2stg_frac2_in_part_5 = m.cat(...Array(53).fill(m2stg_frac2_sng_norm)).and(m2stg_frac2_in_part_4);
  const m2stg_frac2_in_part_6 = m.cat(mul_frac_in2.bits(51, 0), m.lit(0, 1));
  const m2stg_frac2_in_part_7 = m.cat(...Array(53).fill(m2stg_frac2_dbl_dnrm)).and(m2stg_frac2_in_part_6);
  const m2stg_frac2_in_part_8 = m.cat(m.lit(1, 1), mul_frac_in2.bits(51).or(m1stg_snan_dbl_in2), mul_frac_in2.bits(50, 0));
  const m2stg_frac2_in_part_9 = m.cat(...Array(53).fill(m2stg_frac2_dbl_norm)).and(m2stg_frac2_in_part_8);
  const m2stg_frac2_in_part_10 = m2stg_frac2_in_part_9.or(m2stg_frac2_in_part_7).or(m2stg_frac2_in_part_5);
  m.at(source, 254, () => m2stg_frac2_in.connect(m2stg_frac2_in_part_10.or(m2stg_frac2_in_part_3).or(m2stg_frac2_in_part_1)));
  m.at(source, 268, () => m2stg_frac2_array_in.connect(m2stg_frac2_in));
  const m1stg_ld0_1_din_part = m.cat(...Array(53).fill(m1stg_dblop));
  const m1stg_ld0_1_din_part_1 = m.cat(...Array(53).fill(m1stg_dblop_inv));
  m.at(source, 279, () => m1stg_ld0_1_din.connect(m1stg_ld0_1_din_part_1.and(m2stg_frac1_in_part_1).or(m1stg_ld0_1_din_part.and(m2stg_frac1_in_part_5))));
  m.at(source, 290, () => m1stg_ld0_2_din.connect(m1stg_ld0_1_din_part_1.and(m2stg_frac2_in_part_2).or(m1stg_ld0_1_din_part.and(m2stg_frac2_in_part_6))));
  m.at(source, 310, () => m4stg_frac_105.connect(m4stg_frac.bits(105)));
  m.at(source, 334, () => m4stg_shl_tmp.connect(m4stg_frac.shlWrap(m.cat(m4stg_sh_cnt_5.bits(0), m4stg_sh_cnt.bits(4, 0)))));
  m.at(source, 337, () => m4stg_shl.connect(m.cat(m4stg_shl_tmp.bits(105, 51), m4stg_shl_tmp.bits(50, 0).orR())));
  m.at(source, 338, () => m4stg_shl_54.connect(m4stg_shl.bits(54)));
  const m4stg_shl_55_part = m4stg_shl.bits(55);
  m.at(source, 340, () => m4stg_shl_55.connect(m4stg_shl_55_part));
  m.at(source, 348, () => m4stg_shr_tmp.connect(m.cat(m4stg_frac, m.lit(0, 63)).shr(m4stg_sh_cnt)));
  m.at(source, 351, () => m4stg_shr.connect(m.cat(m4stg_shr_tmp.bits(168, 114), m4stg_shr_tmp.bits(113, 0).orR())));
  const m5stg_frac_pre1_in_part = m.cat(...Array(55).fill(m4stg_left_shift_step.and(m4stg_shl_55_part)));
  const m5stg_frac_pre1_in_part_1 = m5stg_frac_pre1_in_part.and(m4stg_shl.bits(54, 0)).or(m.cat(...Array(55).fill(m6stg_step.not())).and(m5stg_fracb));
  m.at(source, 368, () => m5stg_frac_pre1_in.connect(m5stg_frac_pre1_in_part_1.not()));
  const m5stg_frac_pre2_in_part = m.cat(...Array(55).fill(m4stg_left_shift_step.and(m4stg_shl_55_part.not())));
  const m5stg_frac_pre2_in_part_1 = m5stg_frac_pre2_in_part.and(m.cat(m4stg_shl.bits(53, 0), m.lit(0, 1)));
  m.at(source, 390, () => m5stg_frac_pre2_in.connect(m5stg_frac_pre2_in_part_1.not()));
  const m5stg_frac_pre3_in_part = m4stg_shr.bits(55);
  const m5stg_frac_pre3_in_part_1 = m.cat(...Array(55).fill(m4stg_right_shift_step.and(m5stg_frac_pre3_in_part)));
  m.at(source, 410, () => m5stg_frac_pre3_in.connect(m5stg_frac_pre3_in_part_1.and(m4stg_shr.bits(54, 0)).not()));
  const m5stg_frac_pre4_in_part = m.cat(...Array(55).fill(m4stg_right_shift_step.and(m5stg_frac_pre3_in_part.not())));
  const m5stg_frac_pre4_in_part_1 = m5stg_frac_pre4_in_part.and(m.cat(m4stg_shr.bits(53, 0), m.lit(0, 1)));
  m.at(source, 430, () => m5stg_frac_pre4_in.connect(m5stg_frac_pre4_in_part_1.not()));
  const m5stg_frac_32_0_part = m5stg_frac_pre1.and(m5stg_frac_pre2).and(m5stg_frac_pre3).and(m5stg_frac_pre4);
  const m5stg_frac_32_0_part_1 = m5stg_frac_32_0_part.not();
  m.at(source, 451, () => m5stg_frac_32_0.connect(m5stg_frac_32_0_part_1.bits(32, 0)));
  m.at(source, 451, () => m5stg_frac_54_33.connect(m5stg_frac_32_0_part_1.bits(54, 33)));
  m.at(source, 457, () => m5stg_fraca.connect(m.cat(m5stg_frac_54_33, m5stg_frac_32_0.bits(32, 3))));
  m.at(source, 459, () => m5stg_fracb.connect(m.cat(m5stg_frac_54_33, m5stg_frac_32_0)));
  m.at(source, 470, () => m5stg_frac_dbl_nx.connect(m5stg_fracb.bits(2, 0).orR()));
  m.at(source, 472, () => m5stg_frac_sng_nx.connect(m5stg_frac_dbl_nx.or(m5stg_fracb.bits(31, 3).orR())));
  m.at(source, 474, () => m5stg_frac_neq_0.connect(m5stg_frac_sng_nx.or(m5stg_fracb.bits(54, 32).orR())));
  m.at(source, 476, () => m5stg_fracadd_tmp.connect(m.cat(m.lit(0, 1), m5stg_fraca).add(m.cat(m.lit(0, 23), m5stg_fmuls, m.lit(0, 28), m5stg_fmulda)).resize(53)));
  m.at(source, 479, () => m5stg_fracadd_cout.connect(m5stg_fracadd_tmp.bits(52)));
  m.at(source, 481, () => m5stg_fracadd.connect(m5stg_fracadd_tmp.bits(51, 0)));
  const mul_frac_out_in_part = m.cat(...Array(52).fill(m5stg_in_of)).and(m.cat(...Array(52).fill(m5stg_to_0)));
  const mul_frac_out_in_part_1 = m.cat(...Array(52).fill(mul_frac_out_frac)).and(m5stg_fracb.bits(54, 3));
  const mul_frac_out_in_part_2 = m.cat(...Array(52).fill(mul_frac_out_fracadd)).and(m5stg_fracadd);
  m.at(source, 483, () => mul_frac_out_in.connect(mul_frac_out_in_part_2.or(mul_frac_out_in_part_1).or(mul_frac_out_in_part)));
  m.at(source, 211, () => mul_frac_in1.connect(i_mul_frac_in1_q));
  i_mul_frac_in1_si.connect(m.lit(0, 55));
  m.at(source, 223, () => mul_frac_in2.connect(i_mul_frac_in2_q));
  i_mul_frac_in2_si.connect(m.lit(0, 55));
  m.at(source, 287, () => m1stg_ld0_1.connect(i_m1stg_ld0_1_lead0));
  m.at(source, 298, () => m1stg_ld0_2.connect(i_m1stg_ld0_2_lead0));
  i_mstg_xtra_regs_din.connect(m.cat(
    m.cat(...Array(6).fill(m4stg_sh_cnt_in.bits(5))),
    m.cat(...Array(6).fill(m4stg_sh_cnt_in.bits(4))), m4stg_sh_cnt_in, m3bstg_ld0_inv,
    m.lit(0, 31)
  ));
  m.at(source, 321, () => mstg_xtra_regs.connect(i_mstg_xtra_regs_q.bits(30, 0)));
  m.at(source, 321, () => m3stg_ld0_inv.connect(i_mstg_xtra_regs_q.bits(37, 31)));
  m.at(source, 321, () => m4stg_sh_cnt.connect(i_mstg_xtra_regs_q.bits(43, 38)));
  m.at(source, 321, () => m4stg_sh_cnt_4.connect(i_mstg_xtra_regs_q.bits(49, 44)));
  m.at(source, 321, () => m4stg_sh_cnt_5.connect(i_mstg_xtra_regs_q.bits(55, 50)));
  i_mstg_xtra_regs_si.connect(m.lit(0, 56));
  m.at(source, 377, () => m5stg_frac_pre1.connect(i_m5stg_frac_pre1_q));
  i_m5stg_frac_pre1_si.connect(m.lit(0, 55));
  m.at(source, 398, () => m5stg_frac_pre2.connect(i_m5stg_frac_pre2_q));
  i_m5stg_frac_pre2_si.connect(m.lit(0, 55));
  m.at(source, 418, () => m5stg_frac_pre3.connect(i_m5stg_frac_pre3_q));
  i_m5stg_frac_pre3_si.connect(m.lit(0, 55));
  m.at(source, 438, () => m5stg_frac_pre4.connect(i_m5stg_frac_pre4_q));
  i_m5stg_frac_pre4_si.connect(m.lit(0, 55));
  m.at(source, 495, () => mul_frac_out.connect(i_mul_frac_out_q));
  i_mul_frac_out_si.connect(m.lit(0, 52));
  so.connect(m.lit(0, 1));
}));
