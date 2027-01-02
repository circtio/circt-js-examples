// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_ifu_wseldp.v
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
// T1-CPU/ifu/sparc_ifu_wseldp.v:28 (fixed configuration)
import { defineModule } from '@circt/circt';
import dff_s_4Module from './dff_s_4.mjs';
import dp_mux4ds_33Module from './dp_mux4ds_33.mjs';

const source = "T1-CPU/ifu/sparc_ifu_wseldp.v";
export default defineModule("sparc_ifu_wseldp", m => m.at(source, 28, () => {
  const wsel_fdp_fetdata_s1 = m.output("wsel_fdp_fetdata_s1", 34);
  const wsel_fdp_topdata_s1 = m.output("wsel_fdp_topdata_s1", 34);
  const wsel_mbist_icache_data = m.output("wsel_mbist_icache_data", 68);
  const so = m.output("so", 1);
  const rclk = m.input("rclk", 1);
  const se = m.input("se", 1);
  const si = m.input("si", 1);
  const icd_wsel_fetdata_s1 = m.input("icd_wsel_fetdata_s1", 136);
  const icd_wsel_topdata_s1 = m.input("icd_wsel_topdata_s1", 136);
  const itlb_wsel_waysel_s1 = m.input("itlb_wsel_waysel_s1", 4);
  const ifq_erb_asiway_f = m.input("ifq_erb_asiway_f", 2);

  const dec_asiway_s_l = m.wire("dec_asiway_s_l", 4);
  const waysel_buf_s1 = m.wire("waysel_buf_s1", 4);
  const asiway_s = m.wire("asiway_s", 2);
  const rdc_fetdata_s1 = m.wire("rdc_fetdata_s1", 34);
  const rdc_topdata_s1 = m.wire("rdc_topdata_s1", 34);
  const erb_asidata_s = m.wire("erb_asidata_s", 34);
  const asi_topdata_s = m.wire("asi_topdata_s", 34);
  const clk = m.wire("clk", 1);
  const asiway_reg_si = m.wire("asiway_reg_si", 2);
  const asid_mx_dout = m.wire("asid_mx_dout", 34);
  const asid_mx_in0 = m.wire("asid_mx_in0", 34);
  const asid_mx_in1 = m.wire("asid_mx_in1", 34);
  const asid_mx_in2 = m.wire("asid_mx_in2", 34);
  const asid_mx_in3 = m.wire("asid_mx_in3", 34);
  const asid_mx_sel0_l = m.wire("asid_mx_sel0_l", 1);
  const asid_mx_sel1_l = m.wire("asid_mx_sel1_l", 1);
  const asid_mx_sel2_l = m.wire("asid_mx_sel2_l", 1);
  const asid_mx_sel3_l = m.wire("asid_mx_sel3_l", 1);
  const asitop_mx_dout = m.wire("asitop_mx_dout", 34);
  const asitop_mx_in0 = m.wire("asitop_mx_in0", 34);
  const asitop_mx_in1 = m.wire("asitop_mx_in1", 34);
  const asitop_mx_in2 = m.wire("asitop_mx_in2", 34);
  const asitop_mx_in3 = m.wire("asitop_mx_in3", 34);
  const asitop_mx_sel0_l = m.wire("asitop_mx_sel0_l", 1);
  const asitop_mx_sel1_l = m.wire("asitop_mx_sel1_l", 1);
  const asitop_mx_sel2_l = m.wire("asitop_mx_sel2_l", 1);
  const asitop_mx_sel3_l = m.wire("asitop_mx_sel3_l", 1);
  const dec_asiway_s_l_0_0 = m.wire("dec_asiway_s_l_0_0", 1);
  const dec_asiway_s_l_1_1 = m.wire("dec_asiway_s_l_1_1", 1);
  const dec_asiway_s_l_2_2 = m.wire("dec_asiway_s_l_2_2", 1);
  const dec_asiway_s_l_3_3 = m.wire("dec_asiway_s_l_3_3", 1);

  const asiway_reg = m.instance("asiway_reg", dff_s_4Module, { SIZE: 2 });
  asiway_reg.field("din").connect(ifq_erb_asiway_f);
  asiway_reg.field("clk").connect(clk);
  asiway_s.connect(asiway_reg.field("q"));
  asiway_reg.field("se").connect(se);
  asiway_reg.field("si").connect(asiway_reg_si);

  const asid_mx = m.instance("asid_mx", dp_mux4ds_33Module, { SIZE: 34 });
  asid_mx_dout.connect(asid_mx.field("dout"));
  asid_mx.field("in0").connect(asid_mx_in0);
  asid_mx.field("in1").connect(asid_mx_in1);
  asid_mx.field("in2").connect(asid_mx_in2);
  asid_mx.field("in3").connect(asid_mx_in3);
  asid_mx.field("sel0_l").connect(asid_mx_sel0_l);
  asid_mx.field("sel1_l").connect(asid_mx_sel1_l);
  asid_mx.field("sel2_l").connect(asid_mx_sel2_l);
  asid_mx.field("sel3_l").connect(asid_mx_sel3_l);

  const asitop_mx = m.instance("asitop_mx", dp_mux4ds_33Module, { SIZE: 34 });
  asitop_mx_dout.connect(asitop_mx.field("dout"));
  asitop_mx.field("in0").connect(asitop_mx_in0);
  asitop_mx.field("in1").connect(asitop_mx_in1);
  asitop_mx.field("in2").connect(asitop_mx_in2);
  asitop_mx.field("in3").connect(asitop_mx_in3);
  asitop_mx.field("sel0_l").connect(asitop_mx_sel0_l);
  asitop_mx.field("sel1_l").connect(asitop_mx_sel1_l);
  asitop_mx.field("sel2_l").connect(asitop_mx_sel2_l);
  asitop_mx.field("sel3_l").connect(asitop_mx_sel3_l);

  m.at(source, 72, () => clk.connect(rclk));
  m.at(source, 89, () => waysel_buf_s1.connect(itlb_wsel_waysel_s1));
  const rdc_fetdata_s1_part = m.cat(...Array(34).fill(waysel_buf_s1.bits(3)));
  const rdc_fetdata_s1_part_1 = m.cat(...Array(34).fill(waysel_buf_s1.bits(2)));
  const rdc_fetdata_s1_part_2 = m.cat(...Array(34).fill(waysel_buf_s1.bits(1)));
  const rdc_fetdata_s1_part_3 = m.cat(...Array(34).fill(waysel_buf_s1.bits(0)));
  const rdc_fetdata_s1_part_4 = icd_wsel_fetdata_s1.bits(33, 0).and(rdc_fetdata_s1_part_3).or(icd_wsel_fetdata_s1.bits(67, 34).and(rdc_fetdata_s1_part_2));
  const rdc_fetdata_s1_part_5 = rdc_fetdata_s1_part_4.or(icd_wsel_fetdata_s1.bits(101, 68).and(rdc_fetdata_s1_part_1));
  m.at(source, 114, () => rdc_fetdata_s1.connect(rdc_fetdata_s1_part_5.or(icd_wsel_fetdata_s1.bits(135, 102).and(rdc_fetdata_s1_part))));
  const rdc_topdata_s1_part = icd_wsel_topdata_s1.bits(33, 0).and(rdc_fetdata_s1_part_3).or(icd_wsel_topdata_s1.bits(67, 34).and(rdc_fetdata_s1_part_2));
  const rdc_topdata_s1_part_1 = rdc_topdata_s1_part.or(icd_wsel_topdata_s1.bits(101, 68).and(rdc_fetdata_s1_part_1));
  m.at(source, 119, () => rdc_topdata_s1.connect(rdc_topdata_s1_part_1.or(icd_wsel_topdata_s1.bits(135, 102).and(rdc_fetdata_s1_part))));
  m.at(source, 125, () => wsel_fdp_fetdata_s1.connect(rdc_fetdata_s1));
  m.at(source, 126, () => wsel_fdp_topdata_s1.connect(rdc_topdata_s1));
  m.at(source, 150, () => wsel_mbist_icache_data.connect(m.cat(
    asi_topdata_s.bits(33, 32), erb_asidata_s.bits(33, 32), asi_topdata_s.bits(31, 0),
    erb_asidata_s.bits(31, 0)
  )));
  asiway_reg_si.connect(m.lit(0, 2));
  m.at(source, 129, () => erb_asidata_s.connect(asid_mx_dout));
  asid_mx_in0.connect(icd_wsel_fetdata_s1.bits(33, 0));
  asid_mx_in1.connect(icd_wsel_fetdata_s1.bits(67, 34));
  asid_mx_in2.connect(icd_wsel_fetdata_s1.bits(101, 68));
  asid_mx_in3.connect(icd_wsel_fetdata_s1.bits(135, 102));
  asid_mx_sel0_l.connect(dec_asiway_s_l_0_0);
  asid_mx_sel1_l.connect(dec_asiway_s_l_1_1);
  asid_mx_sel2_l.connect(dec_asiway_s_l_2_2);
  asid_mx_sel3_l.connect(dec_asiway_s_l_3_3);
  m.at(source, 139, () => asi_topdata_s.connect(asitop_mx_dout));
  asitop_mx_in0.connect(icd_wsel_topdata_s1.bits(33, 0));
  asitop_mx_in1.connect(icd_wsel_topdata_s1.bits(67, 34));
  asitop_mx_in2.connect(icd_wsel_topdata_s1.bits(101, 68));
  asitop_mx_in3.connect(icd_wsel_topdata_s1.bits(135, 102));
  asitop_mx_sel0_l.connect(dec_asiway_s_l_0_0);
  asitop_mx_sel1_l.connect(dec_asiway_s_l_1_1);
  asitop_mx_sel2_l.connect(dec_asiway_s_l_2_2);
  asitop_mx_sel3_l.connect(dec_asiway_s_l_3_3);
  const dec_asiway_s_l_0_0_part = asiway_s.bits(0);
  const dec_asiway_s_l_0_0_part_1 = dec_asiway_s_l_0_0_part.not();
  const dec_asiway_s_l_0_0_part_2 = asiway_s.bits(1);
  const dec_asiway_s_l_0_0_part_3 = dec_asiway_s_l_0_0_part_2.not();
  dec_asiway_s_l_0_0.connect(dec_asiway_s_l_0_0_part_3.and(dec_asiway_s_l_0_0_part_1).not());
  dec_asiway_s_l_1_1.connect(dec_asiway_s_l_0_0_part_3.and(dec_asiway_s_l_0_0_part).not());
  dec_asiway_s_l_2_2.connect(dec_asiway_s_l_0_0_part_2.and(dec_asiway_s_l_0_0_part_1).not());
  dec_asiway_s_l_3_3.connect(dec_asiway_s_l_0_0_part_2.and(dec_asiway_s_l_0_0_part).not());
  m.at(source, 81, () => dec_asiway_s_l.connect(m.cat(dec_asiway_s_l_3_3, dec_asiway_s_l_2_2, dec_asiway_s_l_1_1, dec_asiway_s_l_0_0)));
  so.connect(m.lit(0, 1));
}));
