// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: fpu_out_dp.v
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
// T1-FPU/fpu_out_dp.v:28 (fixed configuration)
import { defineModule } from '@circt/circt';
import clken_bufModule from './clken_buf.mjs';
import dff_s_32Module from './dff_s_32.mjs';
import dff_s_237Module from './dff_s_237.mjs';

const source = "T1-FPU/fpu_out_dp.v";
export default defineModule("fpu_out_dp", m => m.at(source, 28, () => {
  const dest_rdy = m.input("dest_rdy", 3);
  const req_thread = m.input("req_thread", 2);
  const div_exc_out = m.input("div_exc_out", 5);
  const d8stg_fdivd = m.input("d8stg_fdivd", 1);
  const d8stg_fdivs = m.input("d8stg_fdivs", 1);
  const div_sign_out = m.input("div_sign_out", 1);
  const div_exp_out = m.input("div_exp_out", 11);
  const div_frac_out = m.input("div_frac_out", 52);
  const mul_exc_out = m.input("mul_exc_out", 5);
  const m6stg_fmul_dbl_dst = m.input("m6stg_fmul_dbl_dst", 1);
  const m6stg_fmuls = m.input("m6stg_fmuls", 1);
  const mul_sign_out = m.input("mul_sign_out", 1);
  const mul_exp_out = m.input("mul_exp_out", 11);
  const mul_frac_out = m.input("mul_frac_out", 52);
  const add_exc_out = m.input("add_exc_out", 5);
  const a6stg_fcmpop = m.input("a6stg_fcmpop", 1);
  const add_cc_out = m.input("add_cc_out", 2);
  const add_fcc_out = m.input("add_fcc_out", 2);
  const a6stg_dbl_dst = m.input("a6stg_dbl_dst", 1);
  const a6stg_sng_dst = m.input("a6stg_sng_dst", 1);
  const a6stg_long_dst = m.input("a6stg_long_dst", 1);
  const a6stg_int_dst = m.input("a6stg_int_dst", 1);
  const add_sign_out = m.input("add_sign_out", 1);
  const add_exp_out = m.input("add_exp_out", 11);
  const add_frac_out = m.input("add_frac_out", 64);
  const rclk = m.input("rclk", 1);
  const fp_cpx_data_ca = m.output("fp_cpx_data_ca", 145);
  const se = m.input("se", 1);
  const si = m.input("si", 1);
  const so = m.output("so", 1);

  const add_out = m.wire("add_out", 64);
  const mul_out = m.wire("mul_out", 64);
  const div_out = m.wire("div_out", 64);
  const fp_cpx_data_ca_84_77_in = m.wire("fp_cpx_data_ca_84_77_in", 8);
  const fp_cpx_data_ca_76_0_in = m.wire("fp_cpx_data_ca_76_0_in", 77);
  const fp_cpx_data_ca_84_77 = m.wire("fp_cpx_data_ca_84_77", 8);
  const fp_cpx_data_ca_76_0 = m.wire("fp_cpx_data_ca_76_0", 77);
  const se_l = m.wire("se_l", 1);
  const clk = m.wire("clk", 1);
  const ckbuf_out_dp_enb_l = m.wire("ckbuf_out_dp_enb_l", 1);
  const i_fp_cpx_data_ca_84_77_q = m.wire("i_fp_cpx_data_ca_84_77_q", 8);
  const i_fp_cpx_data_ca_84_77_si = m.wire("i_fp_cpx_data_ca_84_77_si", 8);
  const i_fp_cpx_data_ca_76_0_q = m.wire("i_fp_cpx_data_ca_76_0_q", 77);
  const i_fp_cpx_data_ca_76_0_si = m.wire("i_fp_cpx_data_ca_76_0_si", 77);

  const ckbuf_out_dp = m.instance("ckbuf_out_dp", clken_bufModule);
  clk.connect(ckbuf_out_dp.field("clk"));
  ckbuf_out_dp.field("rclk").connect(rclk);
  ckbuf_out_dp.field("enb_l").connect(ckbuf_out_dp_enb_l);
  ckbuf_out_dp.field("tmb_l").connect(se_l);

  const i_fp_cpx_data_ca_84_77 = m.instance("i_fp_cpx_data_ca_84_77", dff_s_32Module, { SIZE: 8 });
  i_fp_cpx_data_ca_84_77.field("din").connect(fp_cpx_data_ca_84_77_in);
  i_fp_cpx_data_ca_84_77.field("clk").connect(clk);
  i_fp_cpx_data_ca_84_77_q.connect(i_fp_cpx_data_ca_84_77.field("q"));
  i_fp_cpx_data_ca_84_77.field("se").connect(se);
  i_fp_cpx_data_ca_84_77.field("si").connect(i_fp_cpx_data_ca_84_77_si);

  const i_fp_cpx_data_ca_76_0 = m.instance("i_fp_cpx_data_ca_76_0", dff_s_237Module, { SIZE: 77 });
  i_fp_cpx_data_ca_76_0.field("din").connect(fp_cpx_data_ca_76_0_in);
  i_fp_cpx_data_ca_76_0.field("clk").connect(clk);
  i_fp_cpx_data_ca_76_0_q.connect(i_fp_cpx_data_ca_76_0.field("q"));
  i_fp_cpx_data_ca_76_0.field("se").connect(se);
  i_fp_cpx_data_ca_76_0.field("si").connect(i_fp_cpx_data_ca_76_0_si);

  m.at(source, 110, () => se_l.connect(se.not()));
  const add_out_part = m.cat(...Array(64).fill(a6stg_int_dst)).and(m.cat(add_frac_out.bits(63, 32), m.lit(0, 32)));
  const add_out_part_1 = m.cat(add_sign_out, add_exp_out.bits(7, 0), add_frac_out.bits(62, 40), m.lit(0, 32));
  const add_out_part_2 = m.cat(...Array(64).fill(a6stg_dbl_dst)).and(m.cat(add_sign_out, add_exp_out, add_frac_out.bits(62, 11)));
  const add_out_part_3 = add_out_part_2.or(m.cat(...Array(64).fill(a6stg_sng_dst)).and(add_out_part_1));
  const add_out_part_4 = add_out_part_3.or(m.cat(...Array(64).fill(a6stg_long_dst)).and(add_frac_out));
  m.at(source, 125, () => add_out.connect(add_out_part_4.or(add_out_part)));
  const mul_out_part = m.cat(mul_sign_out, mul_exp_out.bits(7, 0), mul_frac_out.bits(51, 29), m.lit(0, 32));
  const mul_out_part_1 = m.cat(...Array(64).fill(m6stg_fmul_dbl_dst)).and(m.cat(mul_sign_out, mul_exp_out, mul_frac_out));
  m.at(source, 143, () => mul_out.connect(mul_out_part_1.or(m.cat(...Array(64).fill(m6stg_fmuls)).and(mul_out_part))));
  const div_out_part = m.cat(div_sign_out, div_exp_out.bits(7, 0), div_frac_out.bits(51, 29), m.lit(0, 32));
  const div_out_part_1 = m.cat(...Array(64).fill(d8stg_fdivd)).and(m.cat(div_sign_out, div_exp_out, div_frac_out));
  m.at(source, 157, () => div_out.connect(div_out_part_1.or(m.cat(...Array(64).fill(d8stg_fdivs)).and(div_out_part))));
  m.at(source, 173, () => fp_cpx_data_ca_84_77_in.connect(m.cat(...Array(8).fill(dest_rdy.orR())).and(m.cat(m.lit(1, 1), m.lit(8, 4), m.lit(0, 1), req_thread))));
  const fp_cpx_data_ca_76_0_in_part = m.cat(
    add_exc_out, m.lit(0, 2), a6stg_fcmpop, add_cc_out, add_fcc_out, m.lit(0, 1), add_out
  );
  const fp_cpx_data_ca_76_0_in_part_1 = m.cat(...Array(77).fill(dest_rdy.bits(0))).and(fp_cpx_data_ca_76_0_in_part);
  const fp_cpx_data_ca_76_0_in_part_2 = m.cat(...Array(77).fill(dest_rdy.bits(1))).and(m.cat(mul_exc_out, m.lit(0, 8), mul_out));
  const fp_cpx_data_ca_76_0_in_part_3 = m.cat(...Array(77).fill(dest_rdy.bits(2))).and(m.cat(div_exc_out, m.lit(0, 8), div_out));
  m.at(source, 176, () => fp_cpx_data_ca_76_0_in.connect(fp_cpx_data_ca_76_0_in_part_3.or(fp_cpx_data_ca_76_0_in_part_2).or(fp_cpx_data_ca_76_0_in_part_1)));
  m.at(source, 207, () => fp_cpx_data_ca.connect(m.cat(
    fp_cpx_data_ca_84_77.bits(7, 3), m.lit(0, 3), fp_cpx_data_ca_84_77.bits(2, 0),
    m.lit(0, 57), fp_cpx_data_ca_76_0
  )));
  ckbuf_out_dp_enb_l.connect(m.lit(0, 1));
  m.at(source, 189, () => fp_cpx_data_ca_84_77.connect(i_fp_cpx_data_ca_84_77_q));
  i_fp_cpx_data_ca_84_77_si.connect(m.lit(0, 8));
  m.at(source, 200, () => fp_cpx_data_ca_76_0.connect(i_fp_cpx_data_ca_76_0_q));
  i_fp_cpx_data_ca_76_0_si.connect(m.lit(0, 77));
  so.connect(m.lit(0, 1));
}));
