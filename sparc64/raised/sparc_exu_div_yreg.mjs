// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_exu_div_yreg.v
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
// T1-CPU/exu/sparc_exu_div_yreg.v:28 (fixed configuration)
import { defineModule } from '@circt/circt';
import mux4ds_148Module from './mux4ds_148.mjs';
import dff_s_16Module from './dff_s_16.mjs';

const source = "T1-CPU/exu/sparc_exu_div_yreg.v";
export default defineModule("sparc_exu_div_yreg", m => m.at(source, 28, () => {
  const yreg_mdq_y_e = m.output("yreg_mdq_y_e", 32);
  const div_ecl_yreg_0_l = m.output("div_ecl_yreg_0_l", 4);
  const clk = m.input("clk", 1);
  const se = m.input("se", 1);
  const byp_div_yreg_data_w = m.input("byp_div_yreg_data_w", 32);
  const mul_div_yreg_data_g = m.input("mul_div_yreg_data_g", 32);
  const ecl_div_thr_e = m.input("ecl_div_thr_e", 4);
  const ecl_div_yreg_wen_w = m.input("ecl_div_yreg_wen_w", 4);
  const ecl_div_yreg_wen_g = m.input("ecl_div_yreg_wen_g", 4);
  const ecl_div_yreg_wen_l = m.input("ecl_div_yreg_wen_l", 4);
  const ecl_div_yreg_data_31_g = m.input("ecl_div_yreg_data_31_g", 1);
  const ecl_div_yreg_shift_g = m.input("ecl_div_yreg_shift_g", 4);

  const next_yreg_thr0 = m.wire("next_yreg_thr0", 32);
  const next_yreg_thr1 = m.wire("next_yreg_thr1", 32);
  const next_yreg_thr2 = m.wire("next_yreg_thr2", 32);
  const next_yreg_thr3 = m.wire("next_yreg_thr3", 32);
  const yreg_thr0 = m.wire("yreg_thr0", 32);
  const yreg_thr1 = m.wire("yreg_thr1", 32);
  const yreg_thr2 = m.wire("yreg_thr2", 32);
  const yreg_thr3 = m.wire("yreg_thr3", 32);
  const div_ecl_yreg_0 = m.wire("div_ecl_yreg_0", 4);
  const yreg_data_w1 = m.wire("yreg_data_w1", 32);
  const mux_yreg_out_dout = m.wire("mux_yreg_out_dout", 32);
  const mux_yreg_out_sel0 = m.wire("mux_yreg_out_sel0", 1);
  const mux_yreg_out_sel1 = m.wire("mux_yreg_out_sel1", 1);
  const mux_yreg_out_sel2 = m.wire("mux_yreg_out_sel2", 1);
  const mux_yreg_out_sel3 = m.wire("mux_yreg_out_sel3", 1);
  const yreg_dff_w2w2_q = m.wire("yreg_dff_w2w2_q", 32);
  const yreg_dff_w2w2_si = m.wire("yreg_dff_w2w2_si", 32);
  const mux_yregin0_dout = m.wire("mux_yregin0_dout", 32);
  const mux_yregin0_in3 = m.wire("mux_yregin0_in3", 32);
  const mux_yregin0_sel0 = m.wire("mux_yregin0_sel0", 1);
  const mux_yregin0_sel1 = m.wire("mux_yregin0_sel1", 1);
  const mux_yregin0_sel2 = m.wire("mux_yregin0_sel2", 1);
  const mux_yregin0_sel3 = m.wire("mux_yregin0_sel3", 1);
  const mux_yregin1_dout = m.wire("mux_yregin1_dout", 32);
  const mux_yregin1_in3 = m.wire("mux_yregin1_in3", 32);
  const mux_yregin1_sel0 = m.wire("mux_yregin1_sel0", 1);
  const mux_yregin1_sel1 = m.wire("mux_yregin1_sel1", 1);
  const mux_yregin1_sel2 = m.wire("mux_yregin1_sel2", 1);
  const mux_yregin1_sel3 = m.wire("mux_yregin1_sel3", 1);
  const mux_yregin2_dout = m.wire("mux_yregin2_dout", 32);
  const mux_yregin2_in3 = m.wire("mux_yregin2_in3", 32);
  const mux_yregin2_sel0 = m.wire("mux_yregin2_sel0", 1);
  const mux_yregin2_sel1 = m.wire("mux_yregin2_sel1", 1);
  const mux_yregin2_sel2 = m.wire("mux_yregin2_sel2", 1);
  const mux_yregin2_sel3 = m.wire("mux_yregin2_sel3", 1);
  const mux_yregin3_dout = m.wire("mux_yregin3_dout", 32);
  const mux_yregin3_in3 = m.wire("mux_yregin3_in3", 32);
  const mux_yregin3_sel0 = m.wire("mux_yregin3_sel0", 1);
  const mux_yregin3_sel1 = m.wire("mux_yregin3_sel1", 1);
  const mux_yregin3_sel2 = m.wire("mux_yregin3_sel2", 1);
  const mux_yregin3_sel3 = m.wire("mux_yregin3_sel3", 1);
  const dff_yreg_thr0_q = m.wire("dff_yreg_thr0_q", 32);
  const dff_yreg_thr0_si = m.wire("dff_yreg_thr0_si", 32);
  const dff_yreg_thr1_q = m.wire("dff_yreg_thr1_q", 32);
  const dff_yreg_thr1_si = m.wire("dff_yreg_thr1_si", 32);
  const dff_yreg_thr2_q = m.wire("dff_yreg_thr2_q", 32);
  const dff_yreg_thr2_si = m.wire("dff_yreg_thr2_si", 32);
  const dff_yreg_thr3_q = m.wire("dff_yreg_thr3_q", 32);
  const dff_yreg_thr3_si = m.wire("dff_yreg_thr3_si", 32);

  const mux_yreg_out = m.instance("mux_yreg_out", mux4ds_148Module, { SIZE: 32 });
  mux_yreg_out_dout.connect(mux_yreg_out.field("dout"));
  mux_yreg_out.field("in0").connect(yreg_thr0);
  mux_yreg_out.field("in1").connect(yreg_thr1);
  mux_yreg_out.field("in2").connect(yreg_thr2);
  mux_yreg_out.field("in3").connect(yreg_thr3);
  mux_yreg_out.field("sel0").connect(mux_yreg_out_sel0);
  mux_yreg_out.field("sel1").connect(mux_yreg_out_sel1);
  mux_yreg_out.field("sel2").connect(mux_yreg_out_sel2);
  mux_yreg_out.field("sel3").connect(mux_yreg_out_sel3);

  const yreg_dff_w2w2 = m.instance("yreg_dff_w2w2", dff_s_16Module, { SIZE: 32 });
  yreg_dff_w2w2.field("din").connect(byp_div_yreg_data_w);
  yreg_dff_w2w2.field("clk").connect(clk);
  yreg_dff_w2w2_q.connect(yreg_dff_w2w2.field("q"));
  yreg_dff_w2w2.field("se").connect(se);
  yreg_dff_w2w2.field("si").connect(yreg_dff_w2w2_si);

  const mux_yregin0 = m.instance("mux_yregin0", mux4ds_148Module, { SIZE: 32 });
  mux_yregin0_dout.connect(mux_yregin0.field("dout"));
  mux_yregin0.field("in0").connect(yreg_data_w1);
  mux_yregin0.field("in1").connect(mul_div_yreg_data_g);
  mux_yregin0.field("in2").connect(yreg_thr0);
  mux_yregin0.field("in3").connect(mux_yregin0_in3);
  mux_yregin0.field("sel0").connect(mux_yregin0_sel0);
  mux_yregin0.field("sel1").connect(mux_yregin0_sel1);
  mux_yregin0.field("sel2").connect(mux_yregin0_sel2);
  mux_yregin0.field("sel3").connect(mux_yregin0_sel3);

  const mux_yregin1 = m.instance("mux_yregin1", mux4ds_148Module, { SIZE: 32 });
  mux_yregin1_dout.connect(mux_yregin1.field("dout"));
  mux_yregin1.field("in0").connect(yreg_data_w1);
  mux_yregin1.field("in1").connect(mul_div_yreg_data_g);
  mux_yregin1.field("in2").connect(yreg_thr1);
  mux_yregin1.field("in3").connect(mux_yregin1_in3);
  mux_yregin1.field("sel0").connect(mux_yregin1_sel0);
  mux_yregin1.field("sel1").connect(mux_yregin1_sel1);
  mux_yregin1.field("sel2").connect(mux_yregin1_sel2);
  mux_yregin1.field("sel3").connect(mux_yregin1_sel3);

  const mux_yregin2 = m.instance("mux_yregin2", mux4ds_148Module, { SIZE: 32 });
  mux_yregin2_dout.connect(mux_yregin2.field("dout"));
  mux_yregin2.field("in0").connect(yreg_data_w1);
  mux_yregin2.field("in1").connect(mul_div_yreg_data_g);
  mux_yregin2.field("in2").connect(yreg_thr2);
  mux_yregin2.field("in3").connect(mux_yregin2_in3);
  mux_yregin2.field("sel0").connect(mux_yregin2_sel0);
  mux_yregin2.field("sel1").connect(mux_yregin2_sel1);
  mux_yregin2.field("sel2").connect(mux_yregin2_sel2);
  mux_yregin2.field("sel3").connect(mux_yregin2_sel3);

  const mux_yregin3 = m.instance("mux_yregin3", mux4ds_148Module, { SIZE: 32 });
  mux_yregin3_dout.connect(mux_yregin3.field("dout"));
  mux_yregin3.field("in0").connect(yreg_data_w1);
  mux_yregin3.field("in1").connect(mul_div_yreg_data_g);
  mux_yregin3.field("in2").connect(yreg_thr3);
  mux_yregin3.field("in3").connect(mux_yregin3_in3);
  mux_yregin3.field("sel0").connect(mux_yregin3_sel0);
  mux_yregin3.field("sel1").connect(mux_yregin3_sel1);
  mux_yregin3.field("sel2").connect(mux_yregin3_sel2);
  mux_yregin3.field("sel3").connect(mux_yregin3_sel3);

  const dff_yreg_thr0 = m.instance("dff_yreg_thr0", dff_s_16Module, { SIZE: 32 });
  dff_yreg_thr0.field("din").connect(next_yreg_thr0);
  dff_yreg_thr0.field("clk").connect(clk);
  dff_yreg_thr0_q.connect(dff_yreg_thr0.field("q"));
  dff_yreg_thr0.field("se").connect(se);
  dff_yreg_thr0.field("si").connect(dff_yreg_thr0_si);

  const dff_yreg_thr1 = m.instance("dff_yreg_thr1", dff_s_16Module, { SIZE: 32 });
  dff_yreg_thr1.field("din").connect(next_yreg_thr1);
  dff_yreg_thr1.field("clk").connect(clk);
  dff_yreg_thr1_q.connect(dff_yreg_thr1.field("q"));
  dff_yreg_thr1.field("se").connect(se);
  dff_yreg_thr1.field("si").connect(dff_yreg_thr1_si);

  const dff_yreg_thr2 = m.instance("dff_yreg_thr2", dff_s_16Module, { SIZE: 32 });
  dff_yreg_thr2.field("din").connect(next_yreg_thr2);
  dff_yreg_thr2.field("clk").connect(clk);
  dff_yreg_thr2_q.connect(dff_yreg_thr2.field("q"));
  dff_yreg_thr2.field("se").connect(se);
  dff_yreg_thr2.field("si").connect(dff_yreg_thr2_si);

  const dff_yreg_thr3 = m.instance("dff_yreg_thr3", dff_s_16Module, { SIZE: 32 });
  dff_yreg_thr3.field("din").connect(next_yreg_thr3);
  dff_yreg_thr3.field("clk").connect(clk);
  dff_yreg_thr3_q.connect(dff_yreg_thr3.field("q"));
  dff_yreg_thr3.field("se").connect(se);
  dff_yreg_thr3.field("si").connect(dff_yreg_thr3_si);

  m.at(source, 66, () => div_ecl_yreg_0.connect(m.cat(yreg_thr3.bits(0), yreg_thr2.bits(0), yreg_thr1.bits(0), yreg_thr0.bits(0))));
  m.at(source, 67, () => div_ecl_yreg_0_l.connect(div_ecl_yreg_0.not()));
  m.at(source, 76, () => yreg_mdq_y_e.connect(mux_yreg_out_dout));
  mux_yreg_out_sel0.connect(ecl_div_thr_e.bits(0));
  mux_yreg_out_sel1.connect(ecl_div_thr_e.bits(1));
  mux_yreg_out_sel2.connect(ecl_div_thr_e.bits(2));
  mux_yreg_out_sel3.connect(ecl_div_thr_e.bits(3));
  m.at(source, 87, () => yreg_data_w1.connect(yreg_dff_w2w2_q));
  yreg_dff_w2w2_si.connect(m.lit(0, 32));
  m.at(source, 92, () => next_yreg_thr0.connect(mux_yregin0_dout));
  mux_yregin0_in3.connect(m.cat(ecl_div_yreg_data_31_g, yreg_thr0.bits(31, 1)));
  mux_yregin0_sel0.connect(ecl_div_yreg_wen_w.bits(0));
  mux_yregin0_sel1.connect(ecl_div_yreg_wen_g.bits(0));
  mux_yregin0_sel2.connect(ecl_div_yreg_wen_l.bits(0));
  mux_yregin0_sel3.connect(ecl_div_yreg_shift_g.bits(0));
  m.at(source, 108, () => next_yreg_thr1.connect(mux_yregin1_dout));
  mux_yregin1_in3.connect(m.cat(ecl_div_yreg_data_31_g, yreg_thr1.bits(31, 1)));
  mux_yregin1_sel0.connect(ecl_div_yreg_wen_w.bits(1));
  mux_yregin1_sel1.connect(ecl_div_yreg_wen_g.bits(1));
  mux_yregin1_sel2.connect(ecl_div_yreg_wen_l.bits(1));
  mux_yregin1_sel3.connect(ecl_div_yreg_shift_g.bits(1));
  m.at(source, 117, () => next_yreg_thr2.connect(mux_yregin2_dout));
  mux_yregin2_in3.connect(m.cat(ecl_div_yreg_data_31_g, yreg_thr2.bits(31, 1)));
  mux_yregin2_sel0.connect(ecl_div_yreg_wen_w.bits(2));
  mux_yregin2_sel1.connect(ecl_div_yreg_wen_g.bits(2));
  mux_yregin2_sel2.connect(ecl_div_yreg_wen_l.bits(2));
  mux_yregin2_sel3.connect(ecl_div_yreg_shift_g.bits(2));
  m.at(source, 126, () => next_yreg_thr3.connect(mux_yregin3_dout));
  mux_yregin3_in3.connect(m.cat(ecl_div_yreg_data_31_g, yreg_thr3.bits(31, 1)));
  mux_yregin3_sel0.connect(ecl_div_yreg_wen_w.bits(3));
  mux_yregin3_sel1.connect(ecl_div_yreg_wen_g.bits(3));
  mux_yregin3_sel2.connect(ecl_div_yreg_wen_l.bits(3));
  mux_yregin3_sel3.connect(ecl_div_yreg_shift_g.bits(3));
  m.at(source, 138, () => yreg_thr0.connect(dff_yreg_thr0_q));
  dff_yreg_thr0_si.connect(m.lit(0, 32));
  m.at(source, 140, () => yreg_thr1.connect(dff_yreg_thr1_q));
  dff_yreg_thr1_si.connect(m.lit(0, 32));
  m.at(source, 142, () => yreg_thr2.connect(dff_yreg_thr2_q));
  dff_yreg_thr2_si.connect(m.lit(0, 32));
  m.at(source, 144, () => yreg_thr3.connect(dff_yreg_thr3_q));
  dff_yreg_thr3_si.connect(m.lit(0, 32));
}));
