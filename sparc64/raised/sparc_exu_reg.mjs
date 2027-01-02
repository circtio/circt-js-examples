// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_exu_reg.v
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
// T1-CPU/exu/sparc_exu_reg.v:21 (fixed configuration)
// Specialized for child_instance at T1-CPU/exu/sparc_exu_reg.v:69.
import { defineModule } from '@circt/circt';
import mux4dsModule from './mux4ds.mjs';
import mux2ds_153Module from './mux2ds_153.mjs';
import dff_s_3Module from './dff_s_3.mjs';

const source = "T1-CPU/exu/sparc_exu_reg.v";
export default defineModule("sparc_exu_reg", m => m.at(source, 21, () => {
  const data_out = m.output("data_out", 3);
  const clk = m.input("clk", 1);
  const se = m.input("se", 1);
  const thr_out = m.input("thr_out", 4);
  const wen_w = m.input("wen_w", 1);
  const thr_w = m.input("thr_w", 4);
  const data_in_w = m.input("data_in_w", 3);

  const data_thr0 = m.wire("data_thr0", 3);
  const data_thr1 = m.wire("data_thr1", 3);
  const data_thr2 = m.wire("data_thr2", 3);
  const data_thr3 = m.wire("data_thr3", 3);
  const data_thr0_next = m.wire("data_thr0_next", 3);
  const data_thr1_next = m.wire("data_thr1_next", 3);
  const data_thr2_next = m.wire("data_thr2_next", 3);
  const data_thr3_next = m.wire("data_thr3_next", 3);
  const wen_thr0_w = m.wire("wen_thr0_w", 1);
  const wen_thr1_w = m.wire("wen_thr1_w", 1);
  const wen_thr2_w = m.wire("wen_thr2_w", 1);
  const wen_thr3_w = m.wire("wen_thr3_w", 1);
  const mux_data_out1_dout = m.wire("mux_data_out1_dout", 3);
  const mux_data_out1_sel0 = m.wire("mux_data_out1_sel0", 1);
  const mux_data_out1_sel1 = m.wire("mux_data_out1_sel1", 1);
  const mux_data_out1_sel2 = m.wire("mux_data_out1_sel2", 1);
  const mux_data_out1_sel3 = m.wire("mux_data_out1_sel3", 1);
  const data_next0_mux_dout = m.wire("data_next0_mux_dout", 3);
  const data_next0_mux_sel0 = m.wire("data_next0_mux_sel0", 1);
  const data_next1_mux_dout = m.wire("data_next1_mux_dout", 3);
  const data_next1_mux_sel0 = m.wire("data_next1_mux_sel0", 1);
  const data_next2_mux_dout = m.wire("data_next2_mux_dout", 3);
  const data_next2_mux_sel0 = m.wire("data_next2_mux_sel0", 1);
  const data_next3_mux_dout = m.wire("data_next3_mux_dout", 3);
  const data_next3_mux_sel0 = m.wire("data_next3_mux_sel0", 1);
  const dff_reg_thr0_q = m.wire("dff_reg_thr0_q", 3);
  const dff_reg_thr0_si = m.wire("dff_reg_thr0_si", 3);
  const dff_reg_thr1_q = m.wire("dff_reg_thr1_q", 3);
  const dff_reg_thr1_si = m.wire("dff_reg_thr1_si", 3);
  const dff_reg_thr2_q = m.wire("dff_reg_thr2_q", 3);
  const dff_reg_thr2_si = m.wire("dff_reg_thr2_si", 3);
  const dff_reg_thr3_q = m.wire("dff_reg_thr3_q", 3);
  const dff_reg_thr3_si = m.wire("dff_reg_thr3_si", 3);

  const mux_data_out1 = m.instance("mux_data_out1", mux4dsModule, { SIZE: 3 });
  mux_data_out1_dout.connect(mux_data_out1.field("dout"));
  mux_data_out1.field("in0").connect(data_thr0);
  mux_data_out1.field("in1").connect(data_thr1);
  mux_data_out1.field("in2").connect(data_thr2);
  mux_data_out1.field("in3").connect(data_thr3);
  mux_data_out1.field("sel0").connect(mux_data_out1_sel0);
  mux_data_out1.field("sel1").connect(mux_data_out1_sel1);
  mux_data_out1.field("sel2").connect(mux_data_out1_sel2);
  mux_data_out1.field("sel3").connect(mux_data_out1_sel3);

  const data_next0_mux = m.instance("data_next0_mux", mux2ds_153Module, { SIZE: 3 });
  data_next0_mux_dout.connect(data_next0_mux.field("dout"));
  data_next0_mux.field("in0").connect(data_thr0);
  data_next0_mux.field("in1").connect(data_in_w);
  data_next0_mux.field("sel0").connect(data_next0_mux_sel0);
  data_next0_mux.field("sel1").connect(wen_thr0_w);

  const data_next1_mux = m.instance("data_next1_mux", mux2ds_153Module, { SIZE: 3 });
  data_next1_mux_dout.connect(data_next1_mux.field("dout"));
  data_next1_mux.field("in0").connect(data_thr1);
  data_next1_mux.field("in1").connect(data_in_w);
  data_next1_mux.field("sel0").connect(data_next1_mux_sel0);
  data_next1_mux.field("sel1").connect(wen_thr1_w);

  const data_next2_mux = m.instance("data_next2_mux", mux2ds_153Module, { SIZE: 3 });
  data_next2_mux_dout.connect(data_next2_mux.field("dout"));
  data_next2_mux.field("in0").connect(data_thr2);
  data_next2_mux.field("in1").connect(data_in_w);
  data_next2_mux.field("sel0").connect(data_next2_mux_sel0);
  data_next2_mux.field("sel1").connect(wen_thr2_w);

  const data_next3_mux = m.instance("data_next3_mux", mux2ds_153Module, { SIZE: 3 });
  data_next3_mux_dout.connect(data_next3_mux.field("dout"));
  data_next3_mux.field("in0").connect(data_thr3);
  data_next3_mux.field("in1").connect(data_in_w);
  data_next3_mux.field("sel0").connect(data_next3_mux_sel0);
  data_next3_mux.field("sel1").connect(wen_thr3_w);

  const dff_reg_thr0 = m.instance("dff_reg_thr0", dff_s_3Module, { SIZE: 3 });
  dff_reg_thr0.field("din").connect(data_thr0_next);
  dff_reg_thr0.field("clk").connect(clk);
  dff_reg_thr0_q.connect(dff_reg_thr0.field("q"));
  dff_reg_thr0.field("se").connect(se);
  dff_reg_thr0.field("si").connect(dff_reg_thr0_si);

  const dff_reg_thr1 = m.instance("dff_reg_thr1", dff_s_3Module, { SIZE: 3 });
  dff_reg_thr1.field("din").connect(data_thr1_next);
  dff_reg_thr1.field("clk").connect(clk);
  dff_reg_thr1_q.connect(dff_reg_thr1.field("q"));
  dff_reg_thr1.field("se").connect(se);
  dff_reg_thr1.field("si").connect(dff_reg_thr1_si);

  const dff_reg_thr2 = m.instance("dff_reg_thr2", dff_s_3Module, { SIZE: 3 });
  dff_reg_thr2.field("din").connect(data_thr2_next);
  dff_reg_thr2.field("clk").connect(clk);
  dff_reg_thr2_q.connect(dff_reg_thr2.field("q"));
  dff_reg_thr2.field("se").connect(se);
  dff_reg_thr2.field("si").connect(dff_reg_thr2_si);

  const dff_reg_thr3 = m.instance("dff_reg_thr3", dff_s_3Module, { SIZE: 3 });
  dff_reg_thr3.field("din").connect(data_thr3_next);
  dff_reg_thr3.field("clk").connect(clk);
  dff_reg_thr3_q.connect(dff_reg_thr3.field("q"));
  dff_reg_thr3.field("se").connect(se);
  dff_reg_thr3.field("si").connect(dff_reg_thr3_si);

  m.at(source, 79, () => wen_thr0_w.connect(thr_w.bits(0).and(wen_w)));
  m.at(source, 80, () => wen_thr1_w.connect(thr_w.bits(1).and(wen_w)));
  m.at(source, 81, () => wen_thr2_w.connect(thr_w.bits(2).and(wen_w)));
  m.at(source, 82, () => wen_thr3_w.connect(thr_w.bits(3).and(wen_w)));
  m.at(source, 69, () => data_out.connect(mux_data_out1_dout));
  mux_data_out1_sel0.connect(thr_out.bits(0));
  mux_data_out1_sel1.connect(thr_out.bits(1));
  mux_data_out1_sel2.connect(thr_out.bits(2));
  mux_data_out1_sel3.connect(thr_out.bits(3));
  m.at(source, 85, () => data_thr0_next.connect(data_next0_mux_dout));
  data_next0_mux_sel0.connect(wen_thr0_w.not());
  m.at(source, 90, () => data_thr1_next.connect(data_next1_mux_dout));
  data_next1_mux_sel0.connect(wen_thr1_w.not());
  m.at(source, 95, () => data_thr2_next.connect(data_next2_mux_dout));
  data_next2_mux_sel0.connect(wen_thr2_w.not());
  m.at(source, 100, () => data_thr3_next.connect(data_next3_mux_dout));
  data_next3_mux_sel0.connect(wen_thr3_w.not());
  m.at(source, 107, () => data_thr0.connect(dff_reg_thr0_q));
  dff_reg_thr0_si.connect(m.lit(0, 3));
  m.at(source, 109, () => data_thr1.connect(dff_reg_thr1_q));
  dff_reg_thr1_si.connect(m.lit(0, 3));
  m.at(source, 111, () => data_thr2.connect(dff_reg_thr2_q));
  dff_reg_thr2_si.connect(m.lit(0, 3));
  m.at(source, 113, () => data_thr3.connect(dff_reg_thr3_q));
  dff_reg_thr3_si.connect(m.lit(0, 3));
}));
