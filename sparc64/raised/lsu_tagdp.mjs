// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: lsu_tagdp.v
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
// T1-CPU/lsu/lsu_tagdp.v:21 (fixed configuration)
import { defineModule } from '@circt/circt';
import mux4ds_90Module from './mux4ds_90.mjs';
import dff_s_91Module from './dff_s_91.mjs';
import mux4ds_92Module from './mux4ds_92.mjs';
import dff_s_61Module from './dff_s_61.mjs';
import dff_s_5Module from './dff_s_5.mjs';

const source = "T1-CPU/lsu/lsu_tagdp.v";
export default defineModule("lsu_tagdp", m => m.at(source, 21, () => {
  const so = m.output("so", 1);
  const lsu_misc_rdata_w2 = m.output("lsu_misc_rdata_w2", 64);
  const lsu_rd_dtag_parity_g = m.output("lsu_rd_dtag_parity_g", 4);
  const rclk = m.input("rclk", 1);
  const si = m.input("si", 1);
  const se = m.input("se", 1);
  const lsu_va_wtchpt_addr = m.input("lsu_va_wtchpt_addr", 45);
  const lsu_va_wtchpt_sel_g = m.input("lsu_va_wtchpt_sel_g", 1);
  const dva_vld_m = m.input("dva_vld_m", 4);
  const dtag_rdata_w0_m = m.input("dtag_rdata_w0_m", 30);
  const dtag_rdata_w1_m = m.input("dtag_rdata_w1_m", 30);
  const dtag_rdata_w2_m = m.input("dtag_rdata_w2_m", 30);
  const dtag_rdata_w3_m = m.input("dtag_rdata_w3_m", 30);
  const lsu_dtag_rsel_m = m.input("lsu_dtag_rsel_m", 4);
  const lsu_local_ldxa_data_g = m.input("lsu_local_ldxa_data_g", 48);
  const lsu_local_ldxa_sel_g = m.input("lsu_local_ldxa_sel_g", 1);
  const lsu_tlb_rd_data = m.input("lsu_tlb_rd_data", 64);
  const lsu_local_ldxa_tlbrd_sel_g = m.input("lsu_local_ldxa_tlbrd_sel_g", 1);
  const lsu_local_diagnstc_tagrd_sel_g = m.input("lsu_local_diagnstc_tagrd_sel_g", 1);

  const dtag_rdata_w0_parity_g = m.wire("dtag_rdata_w0_parity_g", 1);
  const dtag_rdata_w1_parity_g = m.wire("dtag_rdata_w1_parity_g", 1);
  const dtag_rdata_w2_parity_g = m.wire("dtag_rdata_w2_parity_g", 1);
  const dtag_rdata_w3_parity_g = m.wire("dtag_rdata_w3_parity_g", 1);
  const dtag_rdata_sel_m = m.wire("dtag_rdata_sel_m", 30);
  const dtag_rdata_sel_g = m.wire("dtag_rdata_sel_g", 30);
  const dtag_rdata_w0_8b_parity_m = m.wire("dtag_rdata_w0_8b_parity_m", 4);
  const dtag_rdata_w1_8b_parity_m = m.wire("dtag_rdata_w1_8b_parity_m", 4);
  const dtag_rdata_w2_8b_parity_m = m.wire("dtag_rdata_w2_8b_parity_m", 4);
  const dtag_rdata_w3_8b_parity_m = m.wire("dtag_rdata_w3_8b_parity_m", 4);
  const dtag_rdata_w0_8b_parity_g = m.wire("dtag_rdata_w0_8b_parity_g", 4);
  const dtag_rdata_w1_8b_parity_g = m.wire("dtag_rdata_w1_8b_parity_g", 4);
  const dtag_rdata_w2_8b_parity_g = m.wire("dtag_rdata_w2_8b_parity_g", 4);
  const dtag_rdata_w3_8b_parity_g = m.wire("dtag_rdata_w3_8b_parity_g", 4);
  const lsu_misc_rdata_g = m.wire("lsu_misc_rdata_g", 64);
  const dtag_vld_sel_m = m.wire("dtag_vld_sel_m", 1);
  const dtag_vld_sel_g = m.wire("dtag_vld_sel_g", 1);
  const clk = m.wire("clk", 1);
  const dtag_rdata_sel_dout = m.wire("dtag_rdata_sel_dout", 31);
  const dtag_rdata_sel_in0 = m.wire("dtag_rdata_sel_in0", 31);
  const dtag_rdata_sel_in1 = m.wire("dtag_rdata_sel_in1", 31);
  const dtag_rdata_sel_in2 = m.wire("dtag_rdata_sel_in2", 31);
  const dtag_rdata_sel_in3 = m.wire("dtag_rdata_sel_in3", 31);
  const dtag_rdata_sel_sel0 = m.wire("dtag_rdata_sel_sel0", 1);
  const dtag_rdata_sel_sel1 = m.wire("dtag_rdata_sel_sel1", 1);
  const dtag_rdata_sel_sel2 = m.wire("dtag_rdata_sel_sel2", 1);
  const dtag_rdata_sel_sel3 = m.wire("dtag_rdata_sel_sel3", 1);
  const dtag_rdata_sel_g_ff_din = m.wire("dtag_rdata_sel_g_ff_din", 31);
  const dtag_rdata_sel_g_ff_q = m.wire("dtag_rdata_sel_g_ff_q", 31);
  const dtag_rdata_sel_g_ff_si = m.wire("dtag_rdata_sel_g_ff_si", 31);
  const lsu_misc_rdata_sel_dout = m.wire("lsu_misc_rdata_sel_dout", 64);
  const lsu_misc_rdata_sel_in0 = m.wire("lsu_misc_rdata_sel_in0", 64);
  const lsu_misc_rdata_sel_in2 = m.wire("lsu_misc_rdata_sel_in2", 64);
  const lsu_misc_rdata_sel_in3 = m.wire("lsu_misc_rdata_sel_in3", 64);
  const lsu_misc_rdata_w2_ff_q = m.wire("lsu_misc_rdata_w2_ff_q", 64);
  const lsu_misc_rdata_w2_ff_si = m.wire("lsu_misc_rdata_w2_ff_si", 64);
  const dtag_rdata_parity_g_ff_din = m.wire("dtag_rdata_parity_g_ff_din", 4);
  const dtag_rdata_parity_g_ff_q = m.wire("dtag_rdata_parity_g_ff_q", 4);
  const dtag_rdata_parity_g_ff_si = m.wire("dtag_rdata_parity_g_ff_si", 4);
  const dtag_rdata_w0_8b_parity_g_ff_q = m.wire("dtag_rdata_w0_8b_parity_g_ff_q", 4);
  const dtag_rdata_w0_8b_parity_g_ff_si = m.wire("dtag_rdata_w0_8b_parity_g_ff_si", 4);
  const dtag_rdata_w1_8b_parity_g_ff_q = m.wire("dtag_rdata_w1_8b_parity_g_ff_q", 4);
  const dtag_rdata_w1_8b_parity_g_ff_si = m.wire("dtag_rdata_w1_8b_parity_g_ff_si", 4);
  const dtag_rdata_w2_8b_parity_g_ff_q = m.wire("dtag_rdata_w2_8b_parity_g_ff_q", 4);
  const dtag_rdata_w2_8b_parity_g_ff_si = m.wire("dtag_rdata_w2_8b_parity_g_ff_si", 4);
  const dtag_rdata_w3_8b_parity_g_ff_q = m.wire("dtag_rdata_w3_8b_parity_g_ff_q", 4);
  const dtag_rdata_w3_8b_parity_g_ff_si = m.wire("dtag_rdata_w3_8b_parity_g_ff_si", 4);
  const dtag_rdata_w0_8b_parity_m_0_0 = m.wire("dtag_rdata_w0_8b_parity_m_0_0", 1);
  const dtag_rdata_w0_8b_parity_m_1_1 = m.wire("dtag_rdata_w0_8b_parity_m_1_1", 1);
  const dtag_rdata_w0_8b_parity_m_2_2 = m.wire("dtag_rdata_w0_8b_parity_m_2_2", 1);
  const dtag_rdata_w0_8b_parity_m_3_3 = m.wire("dtag_rdata_w0_8b_parity_m_3_3", 1);
  const dtag_rdata_w1_8b_parity_m_0_0 = m.wire("dtag_rdata_w1_8b_parity_m_0_0", 1);
  const dtag_rdata_w1_8b_parity_m_1_1 = m.wire("dtag_rdata_w1_8b_parity_m_1_1", 1);
  const dtag_rdata_w1_8b_parity_m_2_2 = m.wire("dtag_rdata_w1_8b_parity_m_2_2", 1);
  const dtag_rdata_w1_8b_parity_m_3_3 = m.wire("dtag_rdata_w1_8b_parity_m_3_3", 1);
  const dtag_rdata_w2_8b_parity_m_0_0 = m.wire("dtag_rdata_w2_8b_parity_m_0_0", 1);
  const dtag_rdata_w2_8b_parity_m_1_1 = m.wire("dtag_rdata_w2_8b_parity_m_1_1", 1);
  const dtag_rdata_w2_8b_parity_m_2_2 = m.wire("dtag_rdata_w2_8b_parity_m_2_2", 1);
  const dtag_rdata_w2_8b_parity_m_3_3 = m.wire("dtag_rdata_w2_8b_parity_m_3_3", 1);
  const dtag_rdata_w3_8b_parity_m_0_0 = m.wire("dtag_rdata_w3_8b_parity_m_0_0", 1);
  const dtag_rdata_w3_8b_parity_m_1_1 = m.wire("dtag_rdata_w3_8b_parity_m_1_1", 1);
  const dtag_rdata_w3_8b_parity_m_2_2 = m.wire("dtag_rdata_w3_8b_parity_m_2_2", 1);
  const dtag_rdata_w3_8b_parity_m_3_3 = m.wire("dtag_rdata_w3_8b_parity_m_3_3", 1);
  const lsu_rd_dtag_parity_g_0_0 = m.wire("lsu_rd_dtag_parity_g_0_0", 1);
  const lsu_rd_dtag_parity_g_1_1 = m.wire("lsu_rd_dtag_parity_g_1_1", 1);
  const lsu_rd_dtag_parity_g_2_2 = m.wire("lsu_rd_dtag_parity_g_2_2", 1);
  const lsu_rd_dtag_parity_g_3_3 = m.wire("lsu_rd_dtag_parity_g_3_3", 1);

  const dtag_rdata_sel = m.instance("dtag_rdata_sel", mux4ds_90Module, { SIZE: 31 });
  dtag_rdata_sel_dout.connect(dtag_rdata_sel.field("dout"));
  dtag_rdata_sel.field("in0").connect(dtag_rdata_sel_in0);
  dtag_rdata_sel.field("in1").connect(dtag_rdata_sel_in1);
  dtag_rdata_sel.field("in2").connect(dtag_rdata_sel_in2);
  dtag_rdata_sel.field("in3").connect(dtag_rdata_sel_in3);
  dtag_rdata_sel.field("sel0").connect(dtag_rdata_sel_sel0);
  dtag_rdata_sel.field("sel1").connect(dtag_rdata_sel_sel1);
  dtag_rdata_sel.field("sel2").connect(dtag_rdata_sel_sel2);
  dtag_rdata_sel.field("sel3").connect(dtag_rdata_sel_sel3);

  const dtag_rdata_sel_g_ff = m.instance("dtag_rdata_sel_g_ff", dff_s_91Module, { SIZE: 31 });
  dtag_rdata_sel_g_ff.field("din").connect(dtag_rdata_sel_g_ff_din);
  dtag_rdata_sel_g_ff.field("clk").connect(clk);
  dtag_rdata_sel_g_ff_q.connect(dtag_rdata_sel_g_ff.field("q"));
  dtag_rdata_sel_g_ff.field("se").connect(se);
  dtag_rdata_sel_g_ff.field("si").connect(dtag_rdata_sel_g_ff_si);

  const lsu_misc_rdata_sel = m.instance("lsu_misc_rdata_sel", mux4ds_92Module, { SIZE: 64 });
  lsu_misc_rdata_sel_dout.connect(lsu_misc_rdata_sel.field("dout"));
  lsu_misc_rdata_sel.field("in0").connect(lsu_misc_rdata_sel_in0);
  lsu_misc_rdata_sel.field("in1").connect(lsu_tlb_rd_data);
  lsu_misc_rdata_sel.field("in2").connect(lsu_misc_rdata_sel_in2);
  lsu_misc_rdata_sel.field("in3").connect(lsu_misc_rdata_sel_in3);
  lsu_misc_rdata_sel.field("sel0").connect(lsu_local_ldxa_sel_g);
  lsu_misc_rdata_sel.field("sel1").connect(lsu_local_ldxa_tlbrd_sel_g);
  lsu_misc_rdata_sel.field("sel2").connect(lsu_va_wtchpt_sel_g);
  lsu_misc_rdata_sel.field("sel3").connect(lsu_local_diagnstc_tagrd_sel_g);

  const lsu_misc_rdata_w2_ff = m.instance("lsu_misc_rdata_w2_ff", dff_s_61Module, { SIZE: 64 });
  lsu_misc_rdata_w2_ff.field("din").connect(lsu_misc_rdata_g);
  lsu_misc_rdata_w2_ff.field("clk").connect(clk);
  lsu_misc_rdata_w2_ff_q.connect(lsu_misc_rdata_w2_ff.field("q"));
  lsu_misc_rdata_w2_ff.field("se").connect(se);
  lsu_misc_rdata_w2_ff.field("si").connect(lsu_misc_rdata_w2_ff_si);

  const dtag_rdata_parity_g_ff = m.instance("dtag_rdata_parity_g_ff", dff_s_5Module, { SIZE: 4 });
  dtag_rdata_parity_g_ff.field("din").connect(dtag_rdata_parity_g_ff_din);
  dtag_rdata_parity_g_ff.field("clk").connect(clk);
  dtag_rdata_parity_g_ff_q.connect(dtag_rdata_parity_g_ff.field("q"));
  dtag_rdata_parity_g_ff.field("se").connect(se);
  dtag_rdata_parity_g_ff.field("si").connect(dtag_rdata_parity_g_ff_si);

  const dtag_rdata_w0_8b_parity_g_ff = m.instance("dtag_rdata_w0_8b_parity_g_ff", dff_s_5Module, { SIZE: 4 });
  dtag_rdata_w0_8b_parity_g_ff.field("din").connect(dtag_rdata_w0_8b_parity_m);
  dtag_rdata_w0_8b_parity_g_ff.field("clk").connect(clk);
  dtag_rdata_w0_8b_parity_g_ff_q.connect(dtag_rdata_w0_8b_parity_g_ff.field("q"));
  dtag_rdata_w0_8b_parity_g_ff.field("se").connect(se);
  dtag_rdata_w0_8b_parity_g_ff.field("si").connect(dtag_rdata_w0_8b_parity_g_ff_si);

  const dtag_rdata_w1_8b_parity_g_ff = m.instance("dtag_rdata_w1_8b_parity_g_ff", dff_s_5Module, { SIZE: 4 });
  dtag_rdata_w1_8b_parity_g_ff.field("din").connect(dtag_rdata_w1_8b_parity_m);
  dtag_rdata_w1_8b_parity_g_ff.field("clk").connect(clk);
  dtag_rdata_w1_8b_parity_g_ff_q.connect(dtag_rdata_w1_8b_parity_g_ff.field("q"));
  dtag_rdata_w1_8b_parity_g_ff.field("se").connect(se);
  dtag_rdata_w1_8b_parity_g_ff.field("si").connect(dtag_rdata_w1_8b_parity_g_ff_si);

  const dtag_rdata_w2_8b_parity_g_ff = m.instance("dtag_rdata_w2_8b_parity_g_ff", dff_s_5Module, { SIZE: 4 });
  dtag_rdata_w2_8b_parity_g_ff.field("din").connect(dtag_rdata_w2_8b_parity_m);
  dtag_rdata_w2_8b_parity_g_ff.field("clk").connect(clk);
  dtag_rdata_w2_8b_parity_g_ff_q.connect(dtag_rdata_w2_8b_parity_g_ff.field("q"));
  dtag_rdata_w2_8b_parity_g_ff.field("se").connect(se);
  dtag_rdata_w2_8b_parity_g_ff.field("si").connect(dtag_rdata_w2_8b_parity_g_ff_si);

  const dtag_rdata_w3_8b_parity_g_ff = m.instance("dtag_rdata_w3_8b_parity_g_ff", dff_s_5Module, { SIZE: 4 });
  dtag_rdata_w3_8b_parity_g_ff.field("din").connect(dtag_rdata_w3_8b_parity_m);
  dtag_rdata_w3_8b_parity_g_ff.field("clk").connect(clk);
  dtag_rdata_w3_8b_parity_g_ff_q.connect(dtag_rdata_w3_8b_parity_g_ff.field("q"));
  dtag_rdata_w3_8b_parity_g_ff.field("se").connect(se);
  dtag_rdata_w3_8b_parity_g_ff.field("si").connect(dtag_rdata_w3_8b_parity_g_ff_si);

  m.at(source, 83, () => clk.connect(rclk));
  m.at(source, 99, () => dtag_vld_sel_m.connect(dtag_rdata_sel_dout.bits(0)));
  m.at(source, 99, () => dtag_rdata_sel_m.connect(dtag_rdata_sel_dout.bits(30, 1)));
  dtag_rdata_sel_in0.connect(m.cat(dtag_rdata_w0_m, dva_vld_m.bits(0)));
  dtag_rdata_sel_in1.connect(m.cat(dtag_rdata_w1_m, dva_vld_m.bits(1)));
  dtag_rdata_sel_in2.connect(m.cat(dtag_rdata_w2_m, dva_vld_m.bits(2)));
  dtag_rdata_sel_in3.connect(m.cat(dtag_rdata_w3_m, dva_vld_m.bits(3)));
  dtag_rdata_sel_sel0.connect(lsu_dtag_rsel_m.bits(0));
  dtag_rdata_sel_sel1.connect(lsu_dtag_rsel_m.bits(1));
  dtag_rdata_sel_sel2.connect(lsu_dtag_rsel_m.bits(2));
  dtag_rdata_sel_sel3.connect(lsu_dtag_rsel_m.bits(3));
  dtag_rdata_sel_g_ff_din.connect(m.cat(dtag_rdata_sel_m, dtag_vld_sel_m));
  m.at(source, 104, () => dtag_vld_sel_g.connect(dtag_rdata_sel_g_ff_q.bits(0)));
  m.at(source, 104, () => dtag_rdata_sel_g.connect(dtag_rdata_sel_g_ff_q.bits(30, 1)));
  dtag_rdata_sel_g_ff_si.connect(m.lit(0, 31));
  m.at(source, 117, () => lsu_misc_rdata_g.connect(lsu_misc_rdata_sel_dout));
  lsu_misc_rdata_sel_in0.connect(m.cat(m.lit(0, 16), lsu_local_ldxa_data_g));
  lsu_misc_rdata_sel_in2.connect(m.cat(m.lit(0, 16), lsu_va_wtchpt_addr, m.lit(0, 3)));
  lsu_misc_rdata_sel_in3.connect(m.cat(m.lit(0, 33), dtag_rdata_sel_g, dtag_vld_sel_g));
  m.at(source, 122, () => lsu_misc_rdata_w2.connect(lsu_misc_rdata_w2_ff_q));
  lsu_misc_rdata_w2_ff_si.connect(m.lit(0, 64));
  dtag_rdata_parity_g_ff_din.connect(m.cat(
    dtag_rdata_w0_m.bits(29), dtag_rdata_w1_m.bits(29), dtag_rdata_w2_m.bits(29),
    dtag_rdata_w3_m.bits(29)
  ));
  m.at(source, 137, () => dtag_rdata_w3_parity_g.connect(dtag_rdata_parity_g_ff_q.bits(0)));
  m.at(source, 137, () => dtag_rdata_w2_parity_g.connect(dtag_rdata_parity_g_ff_q.bits(1)));
  m.at(source, 137, () => dtag_rdata_w1_parity_g.connect(dtag_rdata_parity_g_ff_q.bits(2)));
  m.at(source, 137, () => dtag_rdata_w0_parity_g.connect(dtag_rdata_parity_g_ff_q.bits(3)));
  dtag_rdata_parity_g_ff_si.connect(m.lit(0, 4));
  m.at(source, 171, () => dtag_rdata_w0_8b_parity_g.connect(dtag_rdata_w0_8b_parity_g_ff_q));
  dtag_rdata_w0_8b_parity_g_ff_si.connect(m.lit(0, 4));
  m.at(source, 177, () => dtag_rdata_w1_8b_parity_g.connect(dtag_rdata_w1_8b_parity_g_ff_q));
  dtag_rdata_w1_8b_parity_g_ff_si.connect(m.lit(0, 4));
  m.at(source, 183, () => dtag_rdata_w2_8b_parity_g.connect(dtag_rdata_w2_8b_parity_g_ff_q));
  dtag_rdata_w2_8b_parity_g_ff_si.connect(m.lit(0, 4));
  m.at(source, 189, () => dtag_rdata_w3_8b_parity_g.connect(dtag_rdata_w3_8b_parity_g_ff_q));
  dtag_rdata_w3_8b_parity_g_ff_si.connect(m.lit(0, 4));
  dtag_rdata_w0_8b_parity_m_0_0.connect(dtag_rdata_w0_m.bits(7, 0).xorR());
  dtag_rdata_w0_8b_parity_m_1_1.connect(dtag_rdata_w0_m.bits(15, 8).xorR());
  dtag_rdata_w0_8b_parity_m_2_2.connect(dtag_rdata_w0_m.bits(23, 16).xorR());
  dtag_rdata_w0_8b_parity_m_3_3.connect(dtag_rdata_w0_m.bits(28, 24).xorR());
  m.at(source, 149, () => dtag_rdata_w0_8b_parity_m.connect(m.cat(
    dtag_rdata_w0_8b_parity_m_3_3, dtag_rdata_w0_8b_parity_m_2_2,
    dtag_rdata_w0_8b_parity_m_1_1, dtag_rdata_w0_8b_parity_m_0_0
  )));
  dtag_rdata_w1_8b_parity_m_0_0.connect(dtag_rdata_w1_m.bits(7, 0).xorR());
  dtag_rdata_w1_8b_parity_m_1_1.connect(dtag_rdata_w1_m.bits(15, 8).xorR());
  dtag_rdata_w1_8b_parity_m_2_2.connect(dtag_rdata_w1_m.bits(23, 16).xorR());
  dtag_rdata_w1_8b_parity_m_3_3.connect(dtag_rdata_w1_m.bits(28, 24).xorR());
  m.at(source, 154, () => dtag_rdata_w1_8b_parity_m.connect(m.cat(
    dtag_rdata_w1_8b_parity_m_3_3, dtag_rdata_w1_8b_parity_m_2_2,
    dtag_rdata_w1_8b_parity_m_1_1, dtag_rdata_w1_8b_parity_m_0_0
  )));
  dtag_rdata_w2_8b_parity_m_0_0.connect(dtag_rdata_w2_m.bits(7, 0).xorR());
  dtag_rdata_w2_8b_parity_m_1_1.connect(dtag_rdata_w2_m.bits(15, 8).xorR());
  dtag_rdata_w2_8b_parity_m_2_2.connect(dtag_rdata_w2_m.bits(23, 16).xorR());
  dtag_rdata_w2_8b_parity_m_3_3.connect(dtag_rdata_w2_m.bits(28, 24).xorR());
  m.at(source, 159, () => dtag_rdata_w2_8b_parity_m.connect(m.cat(
    dtag_rdata_w2_8b_parity_m_3_3, dtag_rdata_w2_8b_parity_m_2_2,
    dtag_rdata_w2_8b_parity_m_1_1, dtag_rdata_w2_8b_parity_m_0_0
  )));
  dtag_rdata_w3_8b_parity_m_0_0.connect(dtag_rdata_w3_m.bits(7, 0).xorR());
  dtag_rdata_w3_8b_parity_m_1_1.connect(dtag_rdata_w3_m.bits(15, 8).xorR());
  dtag_rdata_w3_8b_parity_m_2_2.connect(dtag_rdata_w3_m.bits(23, 16).xorR());
  dtag_rdata_w3_8b_parity_m_3_3.connect(dtag_rdata_w3_m.bits(28, 24).xorR());
  m.at(source, 164, () => dtag_rdata_w3_8b_parity_m.connect(m.cat(
    dtag_rdata_w3_8b_parity_m_3_3, dtag_rdata_w3_8b_parity_m_2_2,
    dtag_rdata_w3_8b_parity_m_1_1, dtag_rdata_w3_8b_parity_m_0_0
  )));
  lsu_rd_dtag_parity_g_0_0.connect(m.cat(dtag_rdata_w0_8b_parity_g, dtag_rdata_w0_parity_g).xorR());
  lsu_rd_dtag_parity_g_1_1.connect(m.cat(dtag_rdata_w1_8b_parity_g, dtag_rdata_w1_parity_g).xorR());
  lsu_rd_dtag_parity_g_2_2.connect(m.cat(dtag_rdata_w2_8b_parity_g, dtag_rdata_w2_parity_g).xorR());
  lsu_rd_dtag_parity_g_3_3.connect(m.cat(dtag_rdata_w3_8b_parity_g, dtag_rdata_w3_parity_g).xorR());
  m.at(source, 197, () => lsu_rd_dtag_parity_g.connect(m.cat(
    lsu_rd_dtag_parity_g_3_3, lsu_rd_dtag_parity_g_2_2, lsu_rd_dtag_parity_g_1_1,
    lsu_rd_dtag_parity_g_0_0
  )));
  so.connect(m.lit(0, 1));
}));
