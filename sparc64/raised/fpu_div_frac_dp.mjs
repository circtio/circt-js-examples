// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: fpu_div_frac_dp.v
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
// T1-FPU/fpu_div_frac_dp.v:28 (fixed configuration)
import { defineModule } from '@circt/circt';
import clken_bufModule from './clken_buf.mjs';
import dffe_s_231Module from './dffe_s_231.mjs';
import dff_s_236Module from './dff_s_236.mjs';
import fpu_cnt_lead0_53bModule from './fpu_cnt_lead0_53b.mjs';
import dff_s_113Module from './dff_s_113.mjs';

const source = "T1-FPU/fpu_div_frac_dp.v";
export default defineModule("fpu_div_frac_dp", m => m.at(source, 28, () => {
  const inq_in1 = m.input("inq_in1", 55);
  const inq_in2 = m.input("inq_in2", 55);
  const d1stg_step = m.input("d1stg_step", 1);
  const div_norm_frac_in1_dbl_norm = m.input("div_norm_frac_in1_dbl_norm", 1);
  const div_norm_frac_in1_dbl_dnrm = m.input("div_norm_frac_in1_dbl_dnrm", 1);
  const div_norm_frac_in1_sng_norm = m.input("div_norm_frac_in1_sng_norm", 1);
  const div_norm_frac_in1_sng_dnrm = m.input("div_norm_frac_in1_sng_dnrm", 1);
  const div_norm_frac_in2_dbl_norm = m.input("div_norm_frac_in2_dbl_norm", 1);
  const div_norm_frac_in2_dbl_dnrm = m.input("div_norm_frac_in2_dbl_dnrm", 1);
  const div_norm_frac_in2_sng_norm = m.input("div_norm_frac_in2_sng_norm", 1);
  const div_norm_frac_in2_sng_dnrm = m.input("div_norm_frac_in2_sng_dnrm", 1);
  const div_norm_inf = m.input("div_norm_inf", 1);
  const div_norm_qnan = m.input("div_norm_qnan", 1);
  const d1stg_dblop = m.input("d1stg_dblop", 1);
  const div_norm_zero = m.input("div_norm_zero", 1);
  const d1stg_snan_dbl_in1 = m.input("d1stg_snan_dbl_in1", 1);
  const d1stg_snan_sng_in1 = m.input("d1stg_snan_sng_in1", 1);
  const d1stg_snan_dbl_in2 = m.input("d1stg_snan_dbl_in2", 1);
  const d1stg_snan_sng_in2 = m.input("d1stg_snan_sng_in2", 1);
  const d3stg_fdiv = m.input("d3stg_fdiv", 1);
  const d6stg_fdiv = m.input("d6stg_fdiv", 1);
  const d6stg_fdivd = m.input("d6stg_fdivd", 1);
  const d6stg_fdivs = m.input("d6stg_fdivs", 1);
  const div_frac_add_in2_load = m.input("div_frac_add_in2_load", 1);
  const d6stg_frac_out_shl1 = m.input("d6stg_frac_out_shl1", 1);
  const d6stg_frac_out_nosh = m.input("d6stg_frac_out_nosh", 1);
  const d4stg_fdiv = m.input("d4stg_fdiv", 1);
  const div_frac_add_in1_add = m.input("div_frac_add_in1_add", 1);
  const div_frac_add_in1_load = m.input("div_frac_add_in1_load", 1);
  const d5stg_fdivb = m.input("d5stg_fdivb", 1);
  const div_frac_out_add_in1 = m.input("div_frac_out_add_in1", 1);
  const div_frac_out_add = m.input("div_frac_out_add", 1);
  const div_frac_out_shl1_dbl = m.input("div_frac_out_shl1_dbl", 1);
  const div_frac_out_shl1_sng = m.input("div_frac_out_shl1_sng", 1);
  const div_frac_out_of = m.input("div_frac_out_of", 1);
  const d7stg_to_0 = m.input("d7stg_to_0", 1);
  const div_frac_out_load = m.input("div_frac_out_load", 1);
  const fdiv_clken_l = m.input("fdiv_clken_l", 1);
  const rclk = m.input("rclk", 1);
  const div_shl_cnt = m.output("div_shl_cnt", 6);
  const d6stg_frac_0 = m.output("d6stg_frac_0", 1);
  const d6stg_frac_1 = m.output("d6stg_frac_1", 1);
  const d6stg_frac_2 = m.output("d6stg_frac_2", 1);
  const d6stg_frac_29 = m.output("d6stg_frac_29", 1);
  const d6stg_frac_30 = m.output("d6stg_frac_30", 1);
  const d6stg_frac_31 = m.output("d6stg_frac_31", 1);
  const div_frac_add_in1_neq_0 = m.output("div_frac_add_in1_neq_0", 1);
  const div_frac_add_52_inv = m.output("div_frac_add_52_inv", 1);
  const div_frac_add_52_inva = m.output("div_frac_add_52_inva", 1);
  const div_frac_out_54_53 = m.output("div_frac_out_54_53", 2);
  const div_frac_outa = m.output("div_frac_outa", 52);
  const se = m.input("se", 1);
  const si = m.input("si", 1);
  const so = m.output("so", 1);

  const div_frac_in1 = m.wire("div_frac_in1", 55);
  const div_frac_in2 = m.wire("div_frac_in2", 55);
  const div_norm_inv_in = m.wire("div_norm_inv_in", 53);
  const div_norm_inv = m.wire("div_norm_inv", 53);
  const div_norm = m.wire("div_norm", 53);
  const div_lead0 = m.wire("div_lead0", 6);
  const div_shl_cnta = m.wire("div_shl_cnta", 6);
  const div_shl_data = m.wire("div_shl_data", 53);
  const div_shl_tmp = m.wire("div_shl_tmp", 53);
  const div_shl = m.wire("div_shl", 53);
  const div_shl_save = m.wire("div_shl_save", 55);
  const div_frac_add_in2_in = m.wire("div_frac_add_in2_in", 55);
  const div_frac_add_in2 = m.wire("div_frac_add_in2", 55);
  const d6stg_frac = m.wire("d6stg_frac", 54);
  const div_frac_add_in1_in = m.wire("div_frac_add_in1_in", 55);
  const div_frac_add_in1 = m.wire("div_frac_add_in1", 55);
  const div_frac_add_in1a = m.wire("div_frac_add_in1a", 55);
  const div_frac_add = m.wire("div_frac_add", 55);
  const div_frac_out_in = m.wire("div_frac_out_in", 55);
  const div_frac_out = m.wire("div_frac_out", 55);
  const se_l = m.wire("se_l", 1);
  const clk = m.wire("clk", 1);
  const i_div_frac_in1_q = m.wire("i_div_frac_in1_q", 55);
  const i_div_frac_in1_si = m.wire("i_div_frac_in1_si", 55);
  const i_div_frac_in2_q = m.wire("i_div_frac_in2_q", 55);
  const i_div_frac_in2_si = m.wire("i_div_frac_in2_si", 55);
  const i_div_norm_inv_q = m.wire("i_div_norm_inv_q", 53);
  const i_div_norm_inv_si = m.wire("i_div_norm_inv_si", 53);
  const i_div_lead0_lead0 = m.wire("i_div_lead0_lead0", 6);
  const i_dstg_xtra_regs_din = m.wire("i_dstg_xtra_regs_din", 12);
  const i_dstg_xtra_regs_q = m.wire("i_dstg_xtra_regs_q", 12);
  const i_dstg_xtra_regs_si = m.wire("i_dstg_xtra_regs_si", 12);
  const i_div_shl_data_q = m.wire("i_div_shl_data_q", 53);
  const i_div_shl_data_si = m.wire("i_div_shl_data_si", 53);
  const i_div_shl_save_din = m.wire("i_div_shl_save_din", 55);
  const i_div_shl_save_q = m.wire("i_div_shl_save_q", 55);
  const i_div_shl_save_si = m.wire("i_div_shl_save_si", 55);
  const i_div_frac_add_in2_q = m.wire("i_div_frac_add_in2_q", 55);
  const i_div_frac_add_in2_si = m.wire("i_div_frac_add_in2_si", 55);
  const i_div_frac_add_in1_q = m.wire("i_div_frac_add_in1_q", 55);
  const i_div_frac_add_in1_si = m.wire("i_div_frac_add_in1_si", 55);
  const i_div_frac_add_in1a_q = m.wire("i_div_frac_add_in1a_q", 55);
  const i_div_frac_add_in1a_si = m.wire("i_div_frac_add_in1a_si", 55);
  const i_div_frac_out_q = m.wire("i_div_frac_out_q", 55);
  const i_div_frac_out_si = m.wire("i_div_frac_out_si", 55);

  const ckbuf_div_frac_dp = m.instance("ckbuf_div_frac_dp", clken_bufModule);
  clk.connect(ckbuf_div_frac_dp.field("clk"));
  ckbuf_div_frac_dp.field("rclk").connect(rclk);
  ckbuf_div_frac_dp.field("enb_l").connect(fdiv_clken_l);
  ckbuf_div_frac_dp.field("tmb_l").connect(se_l);

  const i_div_frac_in1 = m.instance("i_div_frac_in1", dffe_s_231Module, { SIZE: 55 });
  i_div_frac_in1.field("din").connect(inq_in1);
  i_div_frac_in1.field("en").connect(d1stg_step);
  i_div_frac_in1.field("clk").connect(clk);
  i_div_frac_in1_q.connect(i_div_frac_in1.field("q"));
  i_div_frac_in1.field("se").connect(se);
  i_div_frac_in1.field("si").connect(i_div_frac_in1_si);

  const i_div_frac_in2 = m.instance("i_div_frac_in2", dffe_s_231Module, { SIZE: 55 });
  i_div_frac_in2.field("din").connect(inq_in2);
  i_div_frac_in2.field("en").connect(d1stg_step);
  i_div_frac_in2.field("clk").connect(clk);
  i_div_frac_in2_q.connect(i_div_frac_in2.field("q"));
  i_div_frac_in2.field("se").connect(se);
  i_div_frac_in2.field("si").connect(i_div_frac_in2_si);

  const i_div_norm_inv = m.instance("i_div_norm_inv", dff_s_236Module, { SIZE: 53 });
  i_div_norm_inv.field("din").connect(div_norm_inv_in);
  i_div_norm_inv.field("clk").connect(clk);
  i_div_norm_inv_q.connect(i_div_norm_inv.field("q"));
  i_div_norm_inv.field("se").connect(se);
  i_div_norm_inv.field("si").connect(i_div_norm_inv_si);

  const i_div_lead0 = m.instance("i_div_lead0", fpu_cnt_lead0_53bModule);
  i_div_lead0.field("din").connect(div_norm);
  i_div_lead0_lead0.connect(i_div_lead0.field("lead0"));

  const i_dstg_xtra_regs = m.instance("i_dstg_xtra_regs", dff_s_113Module, { SIZE: 12 });
  i_dstg_xtra_regs.field("din").connect(i_dstg_xtra_regs_din);
  i_dstg_xtra_regs.field("clk").connect(clk);
  i_dstg_xtra_regs_q.connect(i_dstg_xtra_regs.field("q"));
  i_dstg_xtra_regs.field("se").connect(se);
  i_dstg_xtra_regs.field("si").connect(i_dstg_xtra_regs_si);

  const i_div_shl_data = m.instance("i_div_shl_data", dff_s_236Module, { SIZE: 53 });
  i_div_shl_data.field("din").connect(div_norm);
  i_div_shl_data.field("clk").connect(clk);
  i_div_shl_data_q.connect(i_div_shl_data.field("q"));
  i_div_shl_data.field("se").connect(se);
  i_div_shl_data.field("si").connect(i_div_shl_data_si);

  const i_div_shl_save = m.instance("i_div_shl_save", dffe_s_231Module, { SIZE: 55 });
  i_div_shl_save.field("din").connect(i_div_shl_save_din);
  i_div_shl_save.field("en").connect(d3stg_fdiv);
  i_div_shl_save.field("clk").connect(clk);
  i_div_shl_save_q.connect(i_div_shl_save.field("q"));
  i_div_shl_save.field("se").connect(se);
  i_div_shl_save.field("si").connect(i_div_shl_save_si);

  const i_div_frac_add_in2 = m.instance("i_div_frac_add_in2", dffe_s_231Module, { SIZE: 55 });
  i_div_frac_add_in2.field("din").connect(div_frac_add_in2_in);
  i_div_frac_add_in2.field("en").connect(div_frac_add_in2_load);
  i_div_frac_add_in2.field("clk").connect(clk);
  i_div_frac_add_in2_q.connect(i_div_frac_add_in2.field("q"));
  i_div_frac_add_in2.field("se").connect(se);
  i_div_frac_add_in2.field("si").connect(i_div_frac_add_in2_si);

  const i_div_frac_add_in1 = m.instance("i_div_frac_add_in1", dffe_s_231Module, { SIZE: 55 });
  i_div_frac_add_in1.field("din").connect(div_frac_add_in1_in);
  i_div_frac_add_in1.field("en").connect(div_frac_add_in1_load);
  i_div_frac_add_in1.field("clk").connect(clk);
  i_div_frac_add_in1_q.connect(i_div_frac_add_in1.field("q"));
  i_div_frac_add_in1.field("se").connect(se);
  i_div_frac_add_in1.field("si").connect(i_div_frac_add_in1_si);

  const i_div_frac_add_in1a = m.instance("i_div_frac_add_in1a", dffe_s_231Module, { SIZE: 55 });
  i_div_frac_add_in1a.field("din").connect(div_frac_add_in1_in);
  i_div_frac_add_in1a.field("en").connect(div_frac_add_in1_load);
  i_div_frac_add_in1a.field("clk").connect(clk);
  i_div_frac_add_in1a_q.connect(i_div_frac_add_in1a.field("q"));
  i_div_frac_add_in1a.field("se").connect(se);
  i_div_frac_add_in1a.field("si").connect(i_div_frac_add_in1a_si);

  const i_div_frac_out = m.instance("i_div_frac_out", dffe_s_231Module, { SIZE: 55 });
  i_div_frac_out.field("din").connect(div_frac_out_in);
  i_div_frac_out.field("en").connect(div_frac_out_load);
  i_div_frac_out.field("clk").connect(clk);
  i_div_frac_out_q.connect(i_div_frac_out.field("q"));
  i_div_frac_out.field("se").connect(se);
  i_div_frac_out.field("si").connect(i_div_frac_out_si);

  m.at(source, 182, () => se_l.connect(se.not()));
  const div_norm_inv_in_part = m.cat(m.lit(0xffffff, 24), m.cat(...Array(29).fill(d1stg_dblop)));
  const div_norm_inv_in_part_1 = m.cat(...Array(53).fill(div_norm_qnan)).and(div_norm_inv_in_part);
  const div_norm_inv_in_part_2 = m.cat(...Array(53).fill(div_norm_inf)).and(m.lit(0x10000000000000, 53));
  const div_norm_inv_in_part_3 = m.cat(...Array(53).fill(div_norm_frac_in2_sng_dnrm)).and(m.cat(div_frac_in2.bits(54, 32), m.lit(0, 30)));
  const div_norm_inv_in_part_4 = m.cat(
    m.lit(1, 1), div_frac_in2.bits(54).or(d1stg_snan_sng_in2), div_frac_in2.bits(53, 32),
    m.lit(0, 29)
  );
  const div_norm_inv_in_part_5 = m.cat(...Array(53).fill(div_norm_frac_in2_sng_norm)).and(div_norm_inv_in_part_4);
  const div_norm_inv_in_part_6 = m.cat(...Array(53).fill(div_norm_frac_in2_dbl_dnrm)).and(m.cat(div_frac_in2.bits(51, 0), m.lit(0, 1)));
  const div_norm_inv_in_part_7 = m.cat(m.lit(1, 1), div_frac_in2.bits(51).or(d1stg_snan_dbl_in2), div_frac_in2.bits(50, 0));
  const div_norm_inv_in_part_8 = m.cat(...Array(53).fill(div_norm_frac_in2_dbl_norm)).and(div_norm_inv_in_part_7);
  const div_norm_inv_in_part_9 = m.cat(...Array(53).fill(div_norm_frac_in1_sng_dnrm)).and(m.cat(div_frac_in1.bits(54, 32), m.lit(0, 30)));
  const div_norm_inv_in_part_10 = m.cat(
    m.lit(1, 1), div_frac_in1.bits(54).or(d1stg_snan_sng_in1), div_frac_in1.bits(53, 32),
    m.lit(0, 29)
  );
  const div_norm_inv_in_part_11 = m.cat(...Array(53).fill(div_norm_frac_in1_sng_norm)).and(div_norm_inv_in_part_10);
  const div_norm_inv_in_part_12 = m.cat(...Array(53).fill(div_norm_frac_in1_dbl_dnrm)).and(m.cat(div_frac_in1.bits(51, 0), m.lit(0, 1)));
  const div_norm_inv_in_part_13 = m.cat(m.lit(1, 1), div_frac_in1.bits(51).or(d1stg_snan_dbl_in1), div_frac_in1.bits(50, 0));
  const div_norm_inv_in_part_14 = m.cat(...Array(53).fill(div_norm_frac_in1_dbl_norm)).and(div_norm_inv_in_part_13);
  const div_norm_inv_in_part_15 = div_norm_inv_in_part_14.or(div_norm_inv_in_part_12).or(div_norm_inv_in_part_11);
  const div_norm_inv_in_part_16 = div_norm_inv_in_part_15.or(div_norm_inv_in_part_9).or(div_norm_inv_in_part_8);
  const div_norm_inv_in_part_17 = div_norm_inv_in_part_16.or(div_norm_inv_in_part_6).or(div_norm_inv_in_part_5);
  const div_norm_inv_in_part_18 = div_norm_inv_in_part_17.or(div_norm_inv_in_part_3).or(div_norm_inv_in_part_2);
  const div_norm_inv_in_part_19 = div_norm_inv_in_part_18.or(div_norm_inv_in_part_1).or(m.cat(...Array(53).fill(div_norm_zero)).and(m.lit(0, 53)));
  m.at(source, 228, () => div_norm_inv_in.connect(div_norm_inv_in_part_19.not()));
  m.at(source, 266, () => div_norm.connect(div_norm_inv.not()));
  m.at(source, 312, () => div_shl_tmp.connect(div_shl_data.shlWrap(div_shl_cnta)));
  m.at(source, 314, () => div_shl.connect(div_shl_tmp));
  const div_frac_add_in2_in_part = m.cat(...Array(55).fill(d6stg_fdiv));
  const div_frac_add_in2_in_part_1 = div_frac_add_in2_in_part.and(m.cat(m.lit(0, 25), d6stg_fdivs, m.lit(0, 28), d6stg_fdivd));
  const div_frac_add_in2_in_part_2 = m.cat(...Array(55).fill(d4stg_fdiv));
  const div_frac_add_in2_in_part_3 = div_frac_add_in2_in_part_2.and(m.cat(m.lit(0, 2), div_shl).not());
  m.at(source, 328, () => div_frac_add_in2_in.connect(div_frac_add_in2_in_part_3.or(div_frac_add_in2_in_part_1)));
  const d6stg_frac_part = div_frac_out.bits(53, 0);
  const d6stg_frac_part_1 = m.cat(...Array(54).fill(d6stg_frac_out_nosh)).and(d6stg_frac_part);
  const d6stg_frac_part_2 = m.cat(...Array(54).fill(d6stg_frac_out_shl1)).and(m.cat(div_frac_out.bits(52, 0), m.lit(0, 1)));
  m.at(source, 352, () => d6stg_frac.connect(d6stg_frac_part_2.or(d6stg_frac_part_1)));
  m.at(source, 357, () => d6stg_frac_0.connect(d6stg_frac.bits(0)));
  m.at(source, 358, () => d6stg_frac_1.connect(d6stg_frac.bits(1)));
  m.at(source, 359, () => d6stg_frac_2.connect(d6stg_frac.bits(2)));
  m.at(source, 360, () => d6stg_frac_29.connect(d6stg_frac.bits(29)));
  m.at(source, 361, () => d6stg_frac_30.connect(d6stg_frac.bits(30)));
  m.at(source, 362, () => d6stg_frac_31.connect(d6stg_frac.bits(31)));
  const div_frac_add_in1_in_part = d6stg_frac.bits(30, 2).and(m.cat(...Array(29).fill(d6stg_fdivd)));
  const div_frac_add_in1_in_part_1 = m.cat(m.lit(0, 3), d6stg_frac.bits(53, 31), div_frac_add_in1_in_part);
  const div_frac_add_in1_in_part_2 = div_frac_add.bits(54);
  const div_frac_add_in1_in_part_3 = m.cat(...Array(55).fill(div_frac_add_in1_add.and(div_frac_add_in1_in_part_2)));
  const div_frac_add_in1_in_part_4 = div_frac_add_in1_in_part_3.and(m.cat(div_frac_add_in1.bits(53, 0), m.lit(0, 1)));
  const div_frac_add_in1_in_part_5 = div_frac_add_in1_in_part_2.not();
  const div_frac_add_in1_in_part_6 = m.cat(...Array(55).fill(div_frac_add_in1_add.and(div_frac_add_in1_in_part_5)));
  const div_frac_add_in1_in_part_7 = div_frac_add_in1_in_part_6.and(m.cat(div_frac_add.bits(53, 0), m.lit(0, 1)));
  const div_frac_add_in1_in_part_8 = div_frac_add_in2_in_part_2.and(div_shl_save).or(div_frac_add_in1_in_part_7);
  m.at(source, 364, () => div_frac_add_in1_in.connect(div_frac_add_in1_in_part_8.or(div_frac_add_in1_in_part_4).or(div_frac_add_in2_in_part.and(div_frac_add_in1_in_part_1))));
  m.at(source, 398, () => div_frac_add_in1_neq_0.connect(div_frac_add_in1.orR()));
  m.at(source, 407, () => div_frac_add.connect(div_frac_add_in1a.add(div_frac_add_in2).resize(55).add(m.cat(m.lit(0, 54), d5stg_fdivb)).resize(55)));
  m.at(source, 411, () => div_frac_add_52_inv.connect(div_frac_add.bits(52).not()));
  m.at(source, 412, () => div_frac_add_52_inva.connect(div_frac_add.bits(52).not()));
  const div_frac_out_in_part = m.cat(...Array(55).fill(div_frac_out_of)).and(m.cat(...Array(55).fill(d7stg_to_0)));
  const div_frac_out_in_part_1 = m.cat(div_frac_out.bits(53, 29), div_frac_add_in1_in_part_5, m.lit(0, 29));
  const div_frac_out_in_part_2 = m.cat(...Array(55).fill(div_frac_out_shl1_sng)).and(div_frac_out_in_part_1);
  const div_frac_out_in_part_3 = m.cat(...Array(55).fill(div_frac_out_shl1_dbl)).and(m.cat(d6stg_frac_part, div_frac_add_in1_in_part_5));
  const div_frac_out_in_part_4 = m.cat(...Array(55).fill(div_frac_out_add_in1)).and(div_frac_add_in1);
  const div_frac_out_in_part_5 = div_frac_add_in2_in_part_2.and(m.lit(0, 55)).or(div_frac_out_in_part_4);
  const div_frac_out_in_part_6 = div_frac_out_in_part_5.or(m.cat(...Array(55).fill(div_frac_out_add)).and(div_frac_add));
  const div_frac_out_in_part_7 = div_frac_out_in_part_6.or(div_frac_out_in_part_3).or(div_frac_out_in_part_2);
  m.at(source, 414, () => div_frac_out_in.connect(div_frac_out_in_part_7.or(div_frac_out_in_part)));
  m.at(source, 439, () => div_frac_out_54_53.connect(div_frac_out.bits(54, 53)));
  m.at(source, 441, () => div_frac_outa.connect(div_frac_out.bits(51, 0)));
  m.at(source, 202, () => div_frac_in1.connect(i_div_frac_in1_q));
  i_div_frac_in1_si.connect(m.lit(0, 55));
  m.at(source, 214, () => div_frac_in2.connect(i_div_frac_in2_q));
  i_div_frac_in2_si.connect(m.lit(0, 55));
  m.at(source, 259, () => div_norm_inv.connect(i_div_norm_inv_q));
  i_div_norm_inv_si.connect(m.lit(0, 53));
  m.at(source, 279, () => div_lead0.connect(i_div_lead0_lead0));
  i_dstg_xtra_regs_din.connect(m.cat(div_lead0, div_lead0));
  m.at(source, 286, () => div_shl_cnt.connect(i_dstg_xtra_regs_q.bits(5, 0)));
  m.at(source, 286, () => div_shl_cnta.connect(i_dstg_xtra_regs_q.bits(11, 6)));
  i_dstg_xtra_regs_si.connect(m.lit(0, 12));
  m.at(source, 304, () => div_shl_data.connect(i_div_shl_data_q));
  i_div_shl_data_si.connect(m.lit(0, 53));
  i_div_shl_save_din.connect(m.cat(m.lit(0, 2), div_shl));
  m.at(source, 321, () => div_shl_save.connect(i_div_shl_save_q));
  i_div_shl_save_si.connect(m.lit(0, 55));
  m.at(source, 338, () => div_frac_add_in2.connect(i_div_frac_add_in2_q));
  i_div_frac_add_in2_si.connect(m.lit(0, 55));
  m.at(source, 379, () => div_frac_add_in1.connect(i_div_frac_add_in1_q));
  i_div_frac_add_in1_si.connect(m.lit(0, 55));
  m.at(source, 391, () => div_frac_add_in1a.connect(i_div_frac_add_in1a_q));
  i_div_frac_add_in1a_si.connect(m.lit(0, 55));
  m.at(source, 432, () => div_frac_out.connect(i_div_frac_out_q));
  i_div_frac_out_si.connect(m.lit(0, 55));
  so.connect(m.lit(0, 1));
}));
