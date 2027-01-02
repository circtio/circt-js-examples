// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: fpu_mul_exp_dp.v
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
// T1-FPU/fpu_mul_exp_dp.v:28 (fixed configuration)
import { defineModule } from '@circt/circt';
import clken_bufModule from './clken_buf.mjs';
import dffe_s_115Module from './dffe_s_115.mjs';
import dffe_s_95Module from './dffe_s_95.mjs';
import dff_s_118Module from './dff_s_118.mjs';
import dff_s_17Module from './dff_s_17.mjs';

const source = "T1-FPU/fpu_mul_exp_dp.v";
export default defineModule("fpu_mul_exp_dp", m => m.at(source, 28, () => {
  const inq_in1 = m.input("inq_in1", 11);
  const inq_in2 = m.input("inq_in2", 11);
  const m6stg_step = m.input("m6stg_step", 1);
  const m1stg_dblop = m.input("m1stg_dblop", 1);
  const m1stg_sngop = m.input("m1stg_sngop", 1);
  const m2stg_exp_expadd = m.input("m2stg_exp_expadd", 1);
  const m2stg_exp_0bff = m.input("m2stg_exp_0bff", 1);
  const m2stg_exp_017f = m.input("m2stg_exp_017f", 1);
  const m2stg_exp_04ff = m.input("m2stg_exp_04ff", 1);
  const m2stg_exp_zero = m.input("m2stg_exp_zero", 1);
  const m1stg_fsmuld = m.input("m1stg_fsmuld", 1);
  const m2stg_fmuld = m.input("m2stg_fmuld", 1);
  const m2stg_fmuls = m.input("m2stg_fmuls", 1);
  const m2stg_fsmuld = m.input("m2stg_fsmuld", 1);
  const m3stg_ld0_inv = m.input("m3stg_ld0_inv", 7);
  const m5stg_fracadd_cout = m.input("m5stg_fracadd_cout", 1);
  const mul_exp_out_exp_plus1 = m.input("mul_exp_out_exp_plus1", 1);
  const mul_exp_out_exp = m.input("mul_exp_out_exp", 1);
  const m5stg_in_of = m.input("m5stg_in_of", 1);
  const m5stg_fmuld = m.input("m5stg_fmuld", 1);
  const m5stg_to_0_inv = m.input("m5stg_to_0_inv", 1);
  const m4stg_shl_54 = m.input("m4stg_shl_54", 1);
  const m4stg_shl_55 = m.input("m4stg_shl_55", 1);
  const m4stg_inc_exp_54 = m.input("m4stg_inc_exp_54", 1);
  const m4stg_inc_exp_55 = m.input("m4stg_inc_exp_55", 1);
  const m4stg_inc_exp_105 = m.input("m4stg_inc_exp_105", 1);
  const fmul_clken_l = m.input("fmul_clken_l", 1);
  const rclk = m.input("rclk", 1);
  const m3stg_exp = m.output("m3stg_exp", 13);
  const m3stg_expadd_eq_0 = m.output("m3stg_expadd_eq_0", 1);
  const m3stg_expadd_lte_0_inv = m.output("m3stg_expadd_lte_0_inv", 1);
  const m4stg_exp = m.output("m4stg_exp", 13);
  const m5stg_exp = m.output("m5stg_exp", 13);
  const mul_exp_out = m.output("mul_exp_out", 11);
  const se = m.input("se", 1);
  const si = m.input("si", 1);
  const so = m.output("so", 1);

  const m1stg_exp_in1 = m.wire("m1stg_exp_in1", 11);
  const m1stg_exp_in2 = m.wire("m1stg_exp_in2", 11);
  const m1stg_expadd_in1 = m.wire("m1stg_expadd_in1", 13);
  const m1stg_expadd_in2 = m.wire("m1stg_expadd_in2", 13);
  const m1stg_expadd = m.wire("m1stg_expadd", 13);
  const m2stg_exp_in = m.wire("m2stg_exp_in", 13);
  const m2stg_exp = m.wire("m2stg_exp", 13);
  const m2stg_expadd_in2 = m.wire("m2stg_expadd_in2", 13);
  const m2stg_expadd = m.wire("m2stg_expadd", 13);
  const m3astg_exp = m.wire("m3astg_exp", 13);
  const m3bstg_exp = m.wire("m3bstg_exp", 13);
  const m3stg_expa = m.wire("m3stg_expa", 13);
  const m3stg_expadd = m.wire("m3stg_expadd", 13);
  const m4stg_exp_in = m.wire("m4stg_exp_in", 13);
  const m4stg_exp_plus1 = m.wire("m4stg_exp_plus1", 13);
  const m5stg_exp_pre1_in = m.wire("m5stg_exp_pre1_in", 13);
  const m5stg_exp_pre1 = m.wire("m5stg_exp_pre1", 13);
  const m5stg_exp_pre2_in = m.wire("m5stg_exp_pre2_in", 13);
  const m5stg_exp_pre2 = m.wire("m5stg_exp_pre2", 13);
  const m5stg_exp_pre3_in = m.wire("m5stg_exp_pre3_in", 13);
  const m5stg_exp_pre3 = m.wire("m5stg_exp_pre3", 13);
  const m5stg_expa = m.wire("m5stg_expa", 13);
  const m5stg_exp_plus1 = m.wire("m5stg_exp_plus1", 13);
  const mul_exp_out_in = m.wire("mul_exp_out_in", 11);
  const se_l = m.wire("se_l", 1);
  const clk = m.wire("clk", 1);
  const m5stg_shl_55 = m.wire("m5stg_shl_55", 1);
  const m5stg_shl_54 = m.wire("m5stg_shl_54", 1);
  const m5stg_inc_exp_54 = m.wire("m5stg_inc_exp_54", 1);
  const m5stg_inc_exp_55 = m.wire("m5stg_inc_exp_55", 1);
  const m5stg_inc_exp_105 = m.wire("m5stg_inc_exp_105", 1);
  const i_m1stg_exp_in1_q = m.wire("i_m1stg_exp_in1_q", 11);
  const i_m1stg_exp_in1_si = m.wire("i_m1stg_exp_in1_si", 11);
  const i_m1stg_exp_in2_q = m.wire("i_m1stg_exp_in2_q", 11);
  const i_m1stg_exp_in2_si = m.wire("i_m1stg_exp_in2_si", 11);
  const i_m2stg_exp_q = m.wire("i_m2stg_exp_q", 13);
  const i_m2stg_exp_si = m.wire("i_m2stg_exp_si", 13);
  const i_m3astg_exp_q = m.wire("i_m3astg_exp_q", 13);
  const i_m3astg_exp_si = m.wire("i_m3astg_exp_si", 13);
  const i_m3bstg_exp_q = m.wire("i_m3bstg_exp_q", 13);
  const i_m3bstg_exp_si = m.wire("i_m3bstg_exp_si", 13);
  const i_m3stg_exp_q = m.wire("i_m3stg_exp_q", 13);
  const i_m3stg_exp_si = m.wire("i_m3stg_exp_si", 13);
  const i_m3stg_expa_q = m.wire("i_m3stg_expa_q", 13);
  const i_m3stg_expa_si = m.wire("i_m3stg_expa_si", 13);
  const i_m4stg_exp_q = m.wire("i_m4stg_exp_q", 13);
  const i_m4stg_exp_si = m.wire("i_m4stg_exp_si", 13);
  const i_m5stg_exp_pre1_q = m.wire("i_m5stg_exp_pre1_q", 13);
  const i_m5stg_exp_pre1_si = m.wire("i_m5stg_exp_pre1_si", 13);
  const i_m5stg_exp_pre2_q = m.wire("i_m5stg_exp_pre2_q", 13);
  const i_m5stg_exp_pre2_si = m.wire("i_m5stg_exp_pre2_si", 13);
  const i_m5stg_exp_pre3_q = m.wire("i_m5stg_exp_pre3_q", 13);
  const i_m5stg_exp_pre3_si = m.wire("i_m5stg_exp_pre3_si", 13);
  const i_m5stg_inc_exp_din = m.wire("i_m5stg_inc_exp_din", 5);
  const i_m5stg_inc_exp_q = m.wire("i_m5stg_inc_exp_q", 5);
  const i_m5stg_inc_exp_si = m.wire("i_m5stg_inc_exp_si", 5);
  const i_mul_exp_out_q = m.wire("i_mul_exp_out_q", 11);
  const i_mul_exp_out_si = m.wire("i_mul_exp_out_si", 11);

  const ckbuf_mul_exp_dp = m.instance("ckbuf_mul_exp_dp", clken_bufModule);
  clk.connect(ckbuf_mul_exp_dp.field("clk"));
  ckbuf_mul_exp_dp.field("rclk").connect(rclk);
  ckbuf_mul_exp_dp.field("enb_l").connect(fmul_clken_l);
  ckbuf_mul_exp_dp.field("tmb_l").connect(se_l);

  const i_m1stg_exp_in1 = m.instance("i_m1stg_exp_in1", dffe_s_115Module, { SIZE: 11 });
  i_m1stg_exp_in1.field("din").connect(inq_in1);
  i_m1stg_exp_in1.field("en").connect(m6stg_step);
  i_m1stg_exp_in1.field("clk").connect(clk);
  i_m1stg_exp_in1_q.connect(i_m1stg_exp_in1.field("q"));
  i_m1stg_exp_in1.field("se").connect(se);
  i_m1stg_exp_in1.field("si").connect(i_m1stg_exp_in1_si);

  const i_m1stg_exp_in2 = m.instance("i_m1stg_exp_in2", dffe_s_115Module, { SIZE: 11 });
  i_m1stg_exp_in2.field("din").connect(inq_in2);
  i_m1stg_exp_in2.field("en").connect(m6stg_step);
  i_m1stg_exp_in2.field("clk").connect(clk);
  i_m1stg_exp_in2_q.connect(i_m1stg_exp_in2.field("q"));
  i_m1stg_exp_in2.field("se").connect(se);
  i_m1stg_exp_in2.field("si").connect(i_m1stg_exp_in2_si);

  const i_m2stg_exp = m.instance("i_m2stg_exp", dffe_s_95Module, { SIZE: 13 });
  i_m2stg_exp.field("din").connect(m2stg_exp_in);
  i_m2stg_exp.field("en").connect(m6stg_step);
  i_m2stg_exp.field("clk").connect(clk);
  i_m2stg_exp_q.connect(i_m2stg_exp.field("q"));
  i_m2stg_exp.field("se").connect(se);
  i_m2stg_exp.field("si").connect(i_m2stg_exp_si);

  const i_m3astg_exp = m.instance("i_m3astg_exp", dffe_s_95Module, { SIZE: 13 });
  i_m3astg_exp.field("din").connect(m2stg_expadd);
  i_m3astg_exp.field("en").connect(m6stg_step);
  i_m3astg_exp.field("clk").connect(clk);
  i_m3astg_exp_q.connect(i_m3astg_exp.field("q"));
  i_m3astg_exp.field("se").connect(se);
  i_m3astg_exp.field("si").connect(i_m3astg_exp_si);

  const i_m3bstg_exp = m.instance("i_m3bstg_exp", dffe_s_95Module, { SIZE: 13 });
  i_m3bstg_exp.field("din").connect(m3astg_exp);
  i_m3bstg_exp.field("en").connect(m6stg_step);
  i_m3bstg_exp.field("clk").connect(clk);
  i_m3bstg_exp_q.connect(i_m3bstg_exp.field("q"));
  i_m3bstg_exp.field("se").connect(se);
  i_m3bstg_exp.field("si").connect(i_m3bstg_exp_si);

  const i_m3stg_exp = m.instance("i_m3stg_exp", dffe_s_95Module, { SIZE: 13 });
  i_m3stg_exp.field("din").connect(m3bstg_exp);
  i_m3stg_exp.field("en").connect(m6stg_step);
  i_m3stg_exp.field("clk").connect(clk);
  i_m3stg_exp_q.connect(i_m3stg_exp.field("q"));
  i_m3stg_exp.field("se").connect(se);
  i_m3stg_exp.field("si").connect(i_m3stg_exp_si);

  const i_m3stg_expa = m.instance("i_m3stg_expa", dffe_s_95Module, { SIZE: 13 });
  i_m3stg_expa.field("din").connect(m3bstg_exp);
  i_m3stg_expa.field("en").connect(m6stg_step);
  i_m3stg_expa.field("clk").connect(clk);
  i_m3stg_expa_q.connect(i_m3stg_expa.field("q"));
  i_m3stg_expa.field("se").connect(se);
  i_m3stg_expa.field("si").connect(i_m3stg_expa_si);

  const i_m4stg_exp = m.instance("i_m4stg_exp", dffe_s_95Module, { SIZE: 13 });
  i_m4stg_exp.field("din").connect(m4stg_exp_in);
  i_m4stg_exp.field("en").connect(m6stg_step);
  i_m4stg_exp.field("clk").connect(clk);
  i_m4stg_exp_q.connect(i_m4stg_exp.field("q"));
  i_m4stg_exp.field("se").connect(se);
  i_m4stg_exp.field("si").connect(i_m4stg_exp_si);

  const i_m5stg_exp_pre1 = m.instance("i_m5stg_exp_pre1", dff_s_118Module, { SIZE: 13 });
  i_m5stg_exp_pre1.field("din").connect(m5stg_exp_pre1_in);
  i_m5stg_exp_pre1.field("clk").connect(clk);
  i_m5stg_exp_pre1_q.connect(i_m5stg_exp_pre1.field("q"));
  i_m5stg_exp_pre1.field("se").connect(se);
  i_m5stg_exp_pre1.field("si").connect(i_m5stg_exp_pre1_si);

  const i_m5stg_exp_pre2 = m.instance("i_m5stg_exp_pre2", dff_s_118Module, { SIZE: 13 });
  i_m5stg_exp_pre2.field("din").connect(m5stg_exp_pre2_in);
  i_m5stg_exp_pre2.field("clk").connect(clk);
  i_m5stg_exp_pre2_q.connect(i_m5stg_exp_pre2.field("q"));
  i_m5stg_exp_pre2.field("se").connect(se);
  i_m5stg_exp_pre2.field("si").connect(i_m5stg_exp_pre2_si);

  const i_m5stg_exp_pre3 = m.instance("i_m5stg_exp_pre3", dff_s_118Module, { SIZE: 13 });
  i_m5stg_exp_pre3.field("din").connect(m5stg_exp_pre3_in);
  i_m5stg_exp_pre3.field("clk").connect(clk);
  i_m5stg_exp_pre3_q.connect(i_m5stg_exp_pre3.field("q"));
  i_m5stg_exp_pre3.field("se").connect(se);
  i_m5stg_exp_pre3.field("si").connect(i_m5stg_exp_pre3_si);

  const i_m5stg_inc_exp = m.instance("i_m5stg_inc_exp", dff_s_17Module, { SIZE: 5 });
  i_m5stg_inc_exp.field("din").connect(i_m5stg_inc_exp_din);
  i_m5stg_inc_exp.field("clk").connect(clk);
  i_m5stg_inc_exp_q.connect(i_m5stg_inc_exp.field("q"));
  i_m5stg_inc_exp.field("se").connect(se);
  i_m5stg_inc_exp.field("si").connect(i_m5stg_inc_exp_si);

  const i_mul_exp_out = m.instance("i_mul_exp_out", dffe_s_115Module, { SIZE: 11 });
  i_mul_exp_out.field("din").connect(mul_exp_out_in);
  i_mul_exp_out.field("en").connect(m6stg_step);
  i_mul_exp_out.field("clk").connect(clk);
  i_mul_exp_out_q.connect(i_mul_exp_out.field("q"));
  i_mul_exp_out.field("se").connect(se);
  i_mul_exp_out.field("si").connect(i_mul_exp_out_si);

  m.at(source, 146, () => se_l.connect(se.not()));
  const m1stg_expadd_in1_part = m.cat(...Array(13).fill(m1stg_sngop));
  const m1stg_expadd_in1_part_1 = m1stg_expadd_in1_part.and(m.cat(m.lit(0, 5), m1stg_exp_in1.bits(10, 3)));
  const m1stg_expadd_in1_part_2 = m.cat(...Array(13).fill(m1stg_dblop));
  m.at(source, 194, () => m1stg_expadd_in1.connect(m1stg_expadd_in1_part_2.and(m.cat(m.lit(0, 2), m1stg_exp_in1)).or(m1stg_expadd_in1_part_1)));
  const m1stg_expadd_in2_part = m1stg_expadd_in1_part.and(m.cat(m.lit(0, 5), m1stg_exp_in2.bits(10, 3)));
  m.at(source, 199, () => m1stg_expadd_in2.connect(m1stg_expadd_in1_part_2.and(m.cat(m.lit(0, 2), m1stg_exp_in2)).or(m1stg_expadd_in2_part)));
  m.at(source, 204, () => m1stg_expadd.connect(m1stg_expadd_in1.add(m1stg_expadd_in2).resize(13).add(m.lit(1, 13)).resize(13)));
  const m2stg_exp_in_part = m.cat(...Array(13).fill(m2stg_exp_zero)).and(m.cat(m.cat(...Array(3).fill(m1stg_fsmuld)), m.lit(0, 10)));
  const m2stg_exp_in_part_1 = m.cat(...Array(13).fill(m2stg_exp_expadd)).and(m1stg_expadd).or(m.cat(...Array(13).fill(m2stg_exp_0bff)).and(m.lit(0xbff, 13)));
  const m2stg_exp_in_part_2 = m2stg_exp_in_part_1.or(m.cat(...Array(13).fill(m2stg_exp_017f)).and(m.lit(0x17f, 13)));
  const m2stg_exp_in_part_3 = m2stg_exp_in_part_2.or(m.cat(...Array(13).fill(m2stg_exp_04ff)).and(m.lit(0x4ff, 13)));
  m.at(source, 208, () => m2stg_exp_in.connect(m2stg_exp_in_part_3.or(m2stg_exp_in_part)));
  const m2stg_expadd_in2_part = m.cat(...Array(13).fill(m2stg_fmuld)).and(m.lit(0x1c00, 13)).or(m.cat(...Array(13).fill(m2stg_fmuls)).and(m.lit(0x1f80, 13)));
  m.at(source, 240, () => m2stg_expadd_in2.connect(m2stg_expadd_in2_part.or(m.cat(...Array(13).fill(m2stg_fsmuld)).and(m.lit(0x300, 13)))));
  m.at(source, 247, () => m2stg_expadd.connect(m2stg_exp.add(m2stg_expadd_in2).resize(13)));
  const m3stg_expadd_part = m.cat(m.lit(63, 6), m3stg_ld0_inv);
  m.at(source, 325, () => m3stg_expadd.connect(m3stg_expa.add(m3stg_expadd_part).resize(13).add(m.lit(1, 13)).resize(13)));
  m.at(source, 329, () => m3stg_expadd_eq_0.connect(m3stg_exp.xor(m3stg_expadd_part).andR()));
  const m3stg_expadd_lte_0_inv_part = m3stg_expadd.bits(12);
  m.at(source, 331, () => m3stg_expadd_lte_0_inv.connect(m3stg_expadd_lte_0_inv_part.or(m3stg_expadd_eq_0).not()));
  m.at(source, 333, () => m4stg_exp_in.connect(m3stg_expadd.and(m.cat(...Array(13).fill(m3stg_expadd_lte_0_inv_part.not())))));
  m.at(source, 356, () => m4stg_exp_plus1.connect(m4stg_exp.add(m.lit(1, 13)).resize(13)));
  const m5stg_exp_pre1_in_part = m.cat(...Array(13).fill(m6stg_step));
  m.at(source, 367, () => m5stg_exp_pre1_in.connect(m5stg_exp_pre1_in_part.and(m4stg_exp_plus1)));
  m.at(source, 389, () => m5stg_exp_pre2_in.connect(m5stg_exp_pre1_in_part.and(m4stg_exp)));
  m.at(source, 403, () => m5stg_exp_pre3_in.connect(m.cat(...Array(13).fill(m6stg_step.not())).and(m5stg_expa).not()));
  const m5stg_exp_part = m5stg_shl_54.and(m5stg_inc_exp_54).or(m5stg_shl_55.and(m5stg_inc_exp_55));
  const m5stg_exp_part_1 = m.cat(...Array(13).fill(m5stg_exp_part.or(m5stg_inc_exp_105)));
  const m5stg_exp_part_2 = m5stg_exp_part_1.and(m5stg_exp_pre1).or(m5stg_exp_part_1.not().and(m5stg_exp_pre2));
  m.at(source, 439, () => m5stg_exp.connect(m5stg_exp_part_2.or(m5stg_exp_pre3.not())));
  m.at(source, 452, () => m5stg_expa.connect(m5stg_exp));
  m.at(source, 462, () => m5stg_exp_plus1.connect(m5stg_expa.add(m.lit(1, 13)).resize(13)));
  const mul_exp_out_in_part = m.cat(m.cat(...Array(3).fill(m5stg_fmuld)), m.lit(127, 7), m5stg_to_0_inv);
  const mul_exp_out_in_part_1 = m5stg_expa.bits(10, 0);
  const mul_exp_out_in_part_2 = m.cat(...Array(11).fill(m5stg_fracadd_cout.not().and(m5stg_in_of.not())));
  const mul_exp_out_in_part_3 = m.cat(...Array(11).fill(mul_exp_out_exp)).and(mul_exp_out_in_part_1);
  const mul_exp_out_in_part_4 = m.cat(...Array(11).fill(mul_exp_out_exp_plus1.and(m5stg_fracadd_cout)));
  const mul_exp_out_in_part_5 = mul_exp_out_in_part_4.and(m5stg_exp_plus1.bits(10, 0)).or(mul_exp_out_in_part_3);
  const mul_exp_out_in_part_6 = mul_exp_out_in_part_5.or(mul_exp_out_in_part_2.and(mul_exp_out_in_part_1));
  m.at(source, 465, () => mul_exp_out_in.connect(mul_exp_out_in_part_6.or(m.cat(...Array(11).fill(m5stg_in_of)).and(mul_exp_out_in_part))));
  m.at(source, 166, () => m1stg_exp_in1.connect(i_m1stg_exp_in1_q));
  i_m1stg_exp_in1_si.connect(m.lit(0, 11));
  m.at(source, 178, () => m1stg_exp_in2.connect(i_m1stg_exp_in2_q));
  i_m1stg_exp_in2_si.connect(m.lit(0, 11));
  m.at(source, 224, () => m2stg_exp.connect(i_m2stg_exp_q));
  i_m2stg_exp_si.connect(m.lit(0, 13));
  m.at(source, 255, () => m3astg_exp.connect(i_m3astg_exp_q));
  i_m3astg_exp_si.connect(m.lit(0, 13));
  m.at(source, 276, () => m3bstg_exp.connect(i_m3bstg_exp_q));
  i_m3bstg_exp_si.connect(m.lit(0, 13));
  m.at(source, 297, () => m3stg_exp.connect(i_m3stg_exp_q));
  i_m3stg_exp_si.connect(m.lit(0, 13));
  m.at(source, 309, () => m3stg_expa.connect(i_m3stg_expa_q));
  i_m3stg_expa_si.connect(m.lit(0, 13));
  m.at(source, 340, () => m4stg_exp.connect(i_m4stg_exp_q));
  i_m4stg_exp_si.connect(m.lit(0, 13));
  m.at(source, 374, () => m5stg_exp_pre1.connect(i_m5stg_exp_pre1_q));
  i_m5stg_exp_pre1_si.connect(m.lit(0, 13));
  m.at(source, 396, () => m5stg_exp_pre2.connect(i_m5stg_exp_pre2_q));
  i_m5stg_exp_pre2_si.connect(m.lit(0, 13));
  m.at(source, 410, () => m5stg_exp_pre3.connect(i_m5stg_exp_pre3_q));
  i_m5stg_exp_pre3_si.connect(m.lit(0, 13));
  i_m5stg_inc_exp_din.connect(m.cat(m4stg_shl_55, m4stg_shl_54, m4stg_inc_exp_54, m4stg_inc_exp_55, m4stg_inc_exp_105));
  m.at(source, 431, () => m5stg_inc_exp_105.connect(i_m5stg_inc_exp_q.bits(0)));
  m.at(source, 431, () => m5stg_inc_exp_55.connect(i_m5stg_inc_exp_q.bits(1)));
  m.at(source, 431, () => m5stg_inc_exp_54.connect(i_m5stg_inc_exp_q.bits(2)));
  m.at(source, 431, () => m5stg_shl_54.connect(i_m5stg_inc_exp_q.bits(3)));
  m.at(source, 431, () => m5stg_shl_55.connect(i_m5stg_inc_exp_q.bits(4)));
  i_m5stg_inc_exp_si.connect(m.lit(0, 5));
  m.at(source, 481, () => mul_exp_out.connect(i_mul_exp_out_q));
  i_mul_exp_out_si.connect(m.lit(0, 11));
  so.connect(m.lit(0, 1));
}));
