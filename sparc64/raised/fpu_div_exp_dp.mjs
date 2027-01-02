// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: fpu_div_exp_dp.v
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
// T1-FPU/fpu_div_exp_dp.v:27 (fixed configuration)
import { defineModule } from '@circt/circt';
import clken_bufModule from './clken_buf.mjs';
import dffe_s_115Module from './dffe_s_115.mjs';
import dffe_s_95Module from './dffe_s_95.mjs';

const source = "T1-FPU/fpu_div_exp_dp.v";
export default defineModule("fpu_div_exp_dp", m => m.at(source, 27, () => {
  const inq_in1 = m.input("inq_in1", 11);
  const inq_in2 = m.input("inq_in2", 11);
  const d1stg_step = m.input("d1stg_step", 1);
  const d234stg_fdiv = m.input("d234stg_fdiv", 1);
  const div_expadd1_in1_dbl = m.input("div_expadd1_in1_dbl", 1);
  const div_expadd1_in1_sng = m.input("div_expadd1_in1_sng", 1);
  const div_expadd1_in2_exp_in2_dbl = m.input("div_expadd1_in2_exp_in2_dbl", 1);
  const div_expadd1_in2_exp_in2_sng = m.input("div_expadd1_in2_exp_in2_sng", 1);
  const d3stg_fdiv = m.input("d3stg_fdiv", 1);
  const d4stg_fdiv = m.input("d4stg_fdiv", 1);
  const div_shl_cnt = m.input("div_shl_cnt", 6);
  const div_exp1_expadd1 = m.input("div_exp1_expadd1", 1);
  const div_exp1_0835 = m.input("div_exp1_0835", 1);
  const div_exp1_0118 = m.input("div_exp1_0118", 1);
  const div_exp1_zero = m.input("div_exp1_zero", 1);
  const div_exp1_load = m.input("div_exp1_load", 1);
  const div_expadd2_in1_exp_out = m.input("div_expadd2_in1_exp_out", 1);
  const d5stg_fdiva = m.input("d5stg_fdiva", 1);
  const d5stg_fdivd = m.input("d5stg_fdivd", 1);
  const d5stg_fdivs = m.input("d5stg_fdivs", 1);
  const d6stg_fdiv = m.input("d6stg_fdiv", 1);
  const d7stg_fdiv = m.input("d7stg_fdiv", 1);
  const div_expadd2_no_decr_inv = m.input("div_expadd2_no_decr_inv", 1);
  const div_expadd2_cin = m.input("div_expadd2_cin", 1);
  const div_exp_out_expadd2 = m.input("div_exp_out_expadd2", 1);
  const div_exp_out_expadd22_inv = m.input("div_exp_out_expadd22_inv", 1);
  const div_exp_out_of = m.input("div_exp_out_of", 1);
  const d7stg_to_0_inv = m.input("d7stg_to_0_inv", 1);
  const d7stg_fdivd = m.input("d7stg_fdivd", 1);
  const div_exp_out_exp_out = m.input("div_exp_out_exp_out", 1);
  const d7stg_rndup_inv = m.input("d7stg_rndup_inv", 1);
  const div_frac_add_52_inv = m.input("div_frac_add_52_inv", 1);
  const div_exp_out_load = m.input("div_exp_out_load", 1);
  const fdiv_clken_l = m.input("fdiv_clken_l", 1);
  const rclk = m.input("rclk", 1);
  const div_exp1 = m.output("div_exp1", 13);
  const div_expadd2_12 = m.output("div_expadd2_12", 1);
  const div_exp_out = m.output("div_exp_out", 13);
  const div_exp_outa = m.output("div_exp_outa", 11);
  const se = m.input("se", 1);
  const si = m.input("si", 1);
  const so = m.output("so", 1);

  const div_exp_in1 = m.wire("div_exp_in1", 11);
  const div_exp_in2 = m.wire("div_exp_in2", 11);
  const div_expadd1_in1 = m.wire("div_expadd1_in1", 13);
  const div_expadd1_in2 = m.wire("div_expadd1_in2", 13);
  const div_expadd1 = m.wire("div_expadd1", 13);
  const div_exp1_in = m.wire("div_exp1_in", 13);
  const div_expadd2_in1 = m.wire("div_expadd2_in1", 13);
  const div_expadd2_in2 = m.wire("div_expadd2_in2", 13);
  const div_expadd2 = m.wire("div_expadd2", 13);
  const div_exp_out_in = m.wire("div_exp_out_in", 13);
  const se_l = m.wire("se_l", 1);
  const clk = m.wire("clk", 1);
  const i_div_exp_in1_q = m.wire("i_div_exp_in1_q", 11);
  const i_div_exp_in1_si = m.wire("i_div_exp_in1_si", 11);
  const i_div_exp_in2_q = m.wire("i_div_exp_in2_q", 11);
  const i_div_exp_in2_si = m.wire("i_div_exp_in2_si", 11);
  const i_div_exp1_q = m.wire("i_div_exp1_q", 13);
  const i_div_exp1_si = m.wire("i_div_exp1_si", 13);
  const i_div_exp_out_q = m.wire("i_div_exp_out_q", 13);
  const i_div_exp_out_si = m.wire("i_div_exp_out_si", 13);

  const ckbuf_div_exp_dp = m.instance("ckbuf_div_exp_dp", clken_bufModule);
  clk.connect(ckbuf_div_exp_dp.field("clk"));
  ckbuf_div_exp_dp.field("rclk").connect(rclk);
  ckbuf_div_exp_dp.field("enb_l").connect(fdiv_clken_l);
  ckbuf_div_exp_dp.field("tmb_l").connect(se_l);

  const i_div_exp_in1 = m.instance("i_div_exp_in1", dffe_s_115Module, { SIZE: 11 });
  i_div_exp_in1.field("din").connect(inq_in1);
  i_div_exp_in1.field("en").connect(d1stg_step);
  i_div_exp_in1.field("clk").connect(clk);
  i_div_exp_in1_q.connect(i_div_exp_in1.field("q"));
  i_div_exp_in1.field("se").connect(se);
  i_div_exp_in1.field("si").connect(i_div_exp_in1_si);

  const i_div_exp_in2 = m.instance("i_div_exp_in2", dffe_s_115Module, { SIZE: 11 });
  i_div_exp_in2.field("din").connect(inq_in2);
  i_div_exp_in2.field("en").connect(d1stg_step);
  i_div_exp_in2.field("clk").connect(clk);
  i_div_exp_in2_q.connect(i_div_exp_in2.field("q"));
  i_div_exp_in2.field("se").connect(se);
  i_div_exp_in2.field("si").connect(i_div_exp_in2_si);

  const i_div_exp1 = m.instance("i_div_exp1", dffe_s_95Module, { SIZE: 13 });
  i_div_exp1.field("din").connect(div_exp1_in);
  i_div_exp1.field("en").connect(div_exp1_load);
  i_div_exp1.field("clk").connect(clk);
  i_div_exp1_q.connect(i_div_exp1.field("q"));
  i_div_exp1.field("se").connect(se);
  i_div_exp1.field("si").connect(i_div_exp1_si);

  const i_div_exp_out = m.instance("i_div_exp_out", dffe_s_95Module, { SIZE: 13 });
  i_div_exp_out.field("din").connect(div_exp_out_in);
  i_div_exp_out.field("en").connect(div_exp_out_load);
  i_div_exp_out.field("clk").connect(clk);
  i_div_exp_out_q.connect(i_div_exp_out.field("q"));
  i_div_exp_out.field("se").connect(se);
  i_div_exp_out.field("si").connect(i_div_exp_out_si);

  m.at(source, 139, () => se_l.connect(se.not()));
  const div_expadd1_in1_part = m.cat(...Array(13).fill(div_expadd1_in1_sng));
  const div_expadd1_in1_part_1 = div_expadd1_in1_part.and(m.cat(m.lit(0, 5), div_exp_in1.bits(10, 3)));
  const div_expadd1_in1_part_2 = m.cat(...Array(13).fill(div_expadd1_in1_dbl));
  const div_expadd1_in1_part_3 = m.cat(...Array(13).fill(d234stg_fdiv)).and(div_exp1).or(div_expadd1_in1_part_2.and(m.cat(m.lit(0, 2), div_exp_in1)));
  m.at(source, 185, () => div_expadd1_in1.connect(div_expadd1_in1_part_3.or(div_expadd1_in1_part_1)));
  const div_expadd1_in2_part = m.cat(m.lit(0, 7), div_shl_cnt);
  const div_expadd1_in2_part_1 = m.cat(...Array(13).fill(d3stg_fdiv)).and(div_expadd1_in2_part.not());
  const div_expadd1_in2_part_2 = m.cat(...Array(13).fill(div_expadd1_in2_exp_in2_sng)).and(m.cat(m.lit(0, 5), div_exp_in2.bits(10, 3)).not());
  const div_expadd1_in2_part_3 = m.cat(...Array(13).fill(div_expadd1_in2_exp_in2_dbl)).and(m.cat(m.lit(0, 2), div_exp_in2).not());
  const div_expadd1_in2_part_4 = div_expadd1_in1_part_2.and(m.lit(0x436, 13)).or(div_expadd1_in1_part.and(m.lit(153, 13)));
  const div_expadd1_in2_part_5 = div_expadd1_in2_part_4.or(div_expadd1_in2_part_3).or(div_expadd1_in2_part_2);
  m.at(source, 192, () => div_expadd1_in2.connect(div_expadd1_in2_part_5.or(div_expadd1_in2_part_1).or(m.cat(...Array(13).fill(d4stg_fdiv)).and(div_expadd1_in2_part))));
  m.at(source, 205, () => div_expadd1.connect(div_expadd1_in1.add(div_expadd1_in2).resize(13)));
  const div_exp1_in_part = m.cat(...Array(13).fill(div_exp1_expadd1)).and(div_expadd1).or(m.cat(...Array(13).fill(div_exp1_0835)).and(m.lit(0x835, 13)));
  const div_exp1_in_part_1 = div_exp1_in_part.or(m.cat(...Array(13).fill(div_exp1_0118)).and(m.lit(0x118, 13)));
  m.at(source, 208, () => div_exp1_in.connect(div_exp1_in_part_1.or(m.cat(...Array(13).fill(div_exp1_zero)).and(m.lit(0, 13)))));
  const div_expadd2_in1_part = m.cat(...Array(13).fill(d5stg_fdiva));
  const div_expadd2_in1_part_1 = m.cat(...Array(13).fill(div_expadd2_in1_exp_out)).and(div_exp_out);
  m.at(source, 236, () => div_expadd2_in1.connect(div_expadd2_in1_part_1.or(div_expadd2_in1_part.and(div_exp1))));
  const div_expadd2_in2_part = m.cat(...Array(13).fill(d6stg_fdiv)).and(m.cat(...Array(13).fill(div_expadd2_no_decr_inv)));
  const div_expadd2_in2_part_1 = m.cat(
    m.lit(127, 7), d5stg_fdivs, m.lit(0, 1), d5stg_fdivd, d5stg_fdivs, m.lit(1, 1),
    d5stg_fdivs
  );
  const div_expadd2_in2_part_2 = div_expadd2_in1_part.and(div_expadd2_in2_part_1).or(div_expadd2_in2_part);
  m.at(source, 241, () => div_expadd2_in2.connect(div_expadd2_in2_part_2.or(m.cat(...Array(13).fill(d7stg_fdiv)).and(m.lit(0, 13)))));
  m.at(source, 249, () => div_expadd2.connect(div_expadd2_in1.add(div_expadd2_in2).resize(13).add(m.cat(m.lit(0, 12), div_expadd2_cin)).resize(13)));
  m.at(source, 252, () => div_expadd2_12.connect(div_expadd2.bits(12)));
  const div_exp_out_in_part = div_exp_out_exp_out.and(div_frac_add_52_inv.or(d7stg_rndup_inv));
  const div_exp_out_in_part_1 = m.cat(m.lit(0, 2), m.cat(...Array(3).fill(d7stg_fdivd)), m.lit(127, 7), d7stg_to_0_inv);
  const div_exp_out_in_part_2 = m.cat(...Array(13).fill(div_exp_out_of)).and(div_exp_out_in_part_1);
  const div_exp_out_in_part_3 = div_exp_out_expadd2.and(div_frac_add_52_inv.and(div_exp_out_expadd22_inv).not());
  const div_exp_out_in_part_4 = m.cat(...Array(13).fill(div_exp_out_in_part_3)).and(div_expadd2);
  m.at(source, 254, () => div_exp_out_in.connect(div_exp_out_in_part_4.or(div_exp_out_in_part_2).or(m.cat(...Array(13).fill(div_exp_out_in_part)).and(div_exp_out))));
  m.at(source, 276, () => div_exp_outa.connect(div_exp_out.bits(10, 0)));
  m.at(source, 159, () => div_exp_in1.connect(i_div_exp_in1_q));
  i_div_exp_in1_si.connect(m.lit(0, 11));
  m.at(source, 171, () => div_exp_in2.connect(i_div_exp_in2_q));
  i_div_exp_in2_si.connect(m.lit(0, 11));
  m.at(source, 222, () => div_exp1.connect(i_div_exp1_q));
  i_div_exp1_si.connect(m.lit(0, 13));
  m.at(source, 269, () => div_exp_out.connect(i_div_exp_out_q));
  i_div_exp_out_si.connect(m.lit(0, 13));
  so.connect(m.lit(0, 1));
}));
