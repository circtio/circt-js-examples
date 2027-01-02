// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: lsu_stb_rwdp.v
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
// T1-CPU/lsu/lsu_stb_rwdp.v:38 (fixed configuration)
import { defineModule } from '@circt/circt';
import mux4ds_92Module from './mux4ds_92.mjs';
import dff_s_61Module from './dff_s_61.mjs';
import dff_s_32Module from './dff_s_32.mjs';
import mux4ds_15Module from './mux4ds_15.mjs';
import mux3ds_119Module from './mux3ds_119.mjs';

const source = "T1-CPU/lsu/lsu_stb_rwdp.v";
export default defineModule("lsu_stb_rwdp", m => m.at(source, 38, () => {
  const so = m.output("so", 1);
  const stb_rdata_ramd_buf = m.output("stb_rdata_ramd_buf", 70);
  const stb_rdata_ramd_b74_buf = m.output("stb_rdata_ramd_b74_buf", 1);
  const lsu_stb_st_data_g = m.output("lsu_stb_st_data_g", 64);
  const rclk = m.input("rclk", 1);
  const si = m.input("si", 1);
  const se = m.input("se", 1);
  const rst_tri_en = m.input("rst_tri_en", 1);
  const exu_lsu_rs3_data_e = m.input("exu_lsu_rs3_data_e", 64);
  const lsu_stb_data_early_sel_e = m.input("lsu_stb_data_early_sel_e", 4);
  const lsu_stb_data_final_sel_m = m.input("lsu_stb_data_final_sel_m", 1);
  const exu_lsu_rs2_data_e = m.input("exu_lsu_rs2_data_e", 64);
  const lsu_st_sz_bhww_m = m.input("lsu_st_sz_bhww_m", 1);
  const lsu_st_sz_dw_m = m.input("lsu_st_sz_dw_m", 1);
  const lsu_st_sz_bhw_m = m.input("lsu_st_sz_bhw_m", 1);
  const lsu_st_sz_wdw_m = m.input("lsu_st_sz_wdw_m", 1);
  const lsu_st_sz_b_m = m.input("lsu_st_sz_b_m", 1);
  const lsu_st_sz_w_m = m.input("lsu_st_sz_w_m", 1);
  const lsu_st_sz_hw_m = m.input("lsu_st_sz_hw_m", 1);
  const lsu_st_sz_hww_m = m.input("lsu_st_sz_hww_m", 1);
  const ffu_lsu_data = m.input("ffu_lsu_data", 64);
  const lsu_st_hw_le_g = m.input("lsu_st_hw_le_g", 1);
  const lsu_st_w_or_dbl_le_g = m.input("lsu_st_w_or_dbl_le_g", 1);
  const lsu_st_x_le_g = m.input("lsu_st_x_le_g", 1);
  const lsu_swap_sel_default_g = m.input("lsu_swap_sel_default_g", 1);
  const lsu_swap_sel_default_byte_7_2_g = m.input("lsu_swap_sel_default_byte_7_2_g", 1);
  const stb_rdata_ramd = m.input("stb_rdata_ramd", 70);
  const stb_rdata_ramd_b74 = m.input("stb_rdata_ramd_b74", 1);

  const byte0 = m.wire("byte0", 8);
  const byte1 = m.wire("byte1", 8);
  const byte2 = m.wire("byte2", 8);
  const byte3 = m.wire("byte3", 8);
  const byte4 = m.wire("byte4", 8);
  const byte5 = m.wire("byte5", 8);
  const byte6 = m.wire("byte6", 8);
  const byte7 = m.wire("byte7", 8);
  const swap_byte0 = m.wire("swap_byte0", 8);
  const swap_byte1 = m.wire("swap_byte1", 8);
  const swap_byte2 = m.wire("swap_byte2", 8);
  const swap_byte3 = m.wire("swap_byte3", 8);
  const swap_byte4 = m.wire("swap_byte4", 8);
  const swap_byte5 = m.wire("swap_byte5", 8);
  const swap_byte6 = m.wire("swap_byte6", 8);
  const swap_byte7 = m.wire("swap_byte7", 8);
  const stb_st_data_g = m.wire("stb_st_data_g", 64);
  const stb_st_data_early_e = m.wire("stb_st_data_early_e", 64);
  const stb_st_data_early_m = m.wire("stb_st_data_early_m", 64);
  const stb_st_data_final_m = m.wire("stb_st_data_final_m", 64);
  const st_sz_bhww_g = m.wire("st_sz_bhww_g", 1);
  const st_sz_dw_g = m.wire("st_sz_dw_g", 1);
  const st_sz_bhw_g = m.wire("st_sz_bhw_g", 1);
  const st_sz_wdw_g = m.wire("st_sz_wdw_g", 1);
  const st_sz_b_g = m.wire("st_sz_b_g", 1);
  const st_sz_w_g = m.wire("st_sz_w_g", 1);
  const st_sz_hw_g = m.wire("st_sz_hw_g", 1);
  const st_sz_hww_g = m.wire("st_sz_hww_g", 1);
  const clk = m.wire("clk", 1);
  const st_sz_b_g_sel = m.wire("st_sz_b_g_sel", 1);
  const st_sz_hw_g_sel = m.wire("st_sz_hw_g_sel", 1);
  const st_sz_wdw_g_sel = m.wire("st_sz_wdw_g_sel", 1);
  const st_sz_hww_g_sel = m.wire("st_sz_hww_g_sel", 1);
  const st_sz_dw_g_sel = m.wire("st_sz_dw_g_sel", 1);
  const st_sz_bhw_g_sel = m.wire("st_sz_bhw_g_sel", 1);
  const st_sz_w_g_sel = m.wire("st_sz_w_g_sel", 1);
  const stb_st_data_early_e_mx_dout = m.wire("stb_st_data_early_e_mx_dout", 64);
  const stb_st_data_early_e_mx_in0 = m.wire("stb_st_data_early_e_mx_in0", 64);
  const stb_st_data_early_e_mx_in3 = m.wire("stb_st_data_early_e_mx_in3", 64);
  const stb_st_data_early_e_mx_sel0 = m.wire("stb_st_data_early_e_mx_sel0", 1);
  const stb_st_data_early_e_mx_sel1 = m.wire("stb_st_data_early_e_mx_sel1", 1);
  const stb_st_data_early_e_mx_sel2 = m.wire("stb_st_data_early_e_mx_sel2", 1);
  const stb_st_data_early_e_mx_sel3 = m.wire("stb_st_data_early_e_mx_sel3", 1);
  const stgm_rs2_q = m.wire("stgm_rs2_q", 64);
  const stgm_rs2_si = m.wire("stgm_rs2_si", 64);
  const stgg_rs2_q = m.wire("stgg_rs2_q", 64);
  const stgg_rs2_si = m.wire("stgg_rs2_si", 64);
  const stgm_sel_din = m.wire("stgm_sel_din", 8);
  const stgm_sel_q = m.wire("stgm_sel_q", 8);
  const stgm_sel_si = m.wire("stgm_sel_si", 8);
  const swap_byte0_mx_dout = m.wire("swap_byte0_mx_dout", 8);
  const swap_byte1_mx_dout = m.wire("swap_byte1_mx_dout", 8);
  const swap_byte2_mx_dout = m.wire("swap_byte2_mx_dout", 8);
  const swap_byte3_mx_dout = m.wire("swap_byte3_mx_dout", 8);
  const swap_byte4_mx_dout = m.wire("swap_byte4_mx_dout", 8);
  const swap_byte5_mx_dout = m.wire("swap_byte5_mx_dout", 8);
  const swap_byte6_mx_dout = m.wire("swap_byte6_mx_dout", 8);
  const swap_byte7_mx_dout = m.wire("swap_byte7_mx_dout", 8);
  const rpl_byte3_mx_dout = m.wire("rpl_byte3_mx_dout", 8);
  const rpl_byte5_mx_dout = m.wire("rpl_byte5_mx_dout", 8);
  const rpl_byte6_mx_dout = m.wire("rpl_byte6_mx_dout", 8);
  const rpl_byte7_mx_dout = m.wire("rpl_byte7_mx_dout", 8);
  const lsu_stb_st_data_g_15_8 = m.wire("lsu_stb_st_data_g_15_8", 8);
  const lsu_stb_st_data_g_23_16 = m.wire("lsu_stb_st_data_g_23_16", 8);
  const lsu_stb_st_data_g_39_32 = m.wire("lsu_stb_st_data_g_39_32", 8);

  const stb_st_data_early_e_mx = m.instance("stb_st_data_early_e_mx", mux4ds_92Module, { SIZE: 64 });
  stb_st_data_early_e_mx_dout.connect(stb_st_data_early_e_mx.field("dout"));
  stb_st_data_early_e_mx.field("in0").connect(stb_st_data_early_e_mx_in0);
  stb_st_data_early_e_mx.field("in1").connect(exu_lsu_rs2_data_e);
  stb_st_data_early_e_mx.field("in2").connect(exu_lsu_rs3_data_e);
  stb_st_data_early_e_mx.field("in3").connect(stb_st_data_early_e_mx_in3);
  stb_st_data_early_e_mx.field("sel0").connect(stb_st_data_early_e_mx_sel0);
  stb_st_data_early_e_mx.field("sel1").connect(stb_st_data_early_e_mx_sel1);
  stb_st_data_early_e_mx.field("sel2").connect(stb_st_data_early_e_mx_sel2);
  stb_st_data_early_e_mx.field("sel3").connect(stb_st_data_early_e_mx_sel3);

  const stgm_rs2 = m.instance("stgm_rs2", dff_s_61Module, { SIZE: 64 });
  stgm_rs2.field("din").connect(stb_st_data_early_e);
  stgm_rs2.field("clk").connect(clk);
  stgm_rs2_q.connect(stgm_rs2.field("q"));
  stgm_rs2.field("se").connect(se);
  stgm_rs2.field("si").connect(stgm_rs2_si);

  const stgg_rs2 = m.instance("stgg_rs2", dff_s_61Module, { SIZE: 64 });
  stgg_rs2.field("din").connect(stb_st_data_final_m);
  stgg_rs2.field("clk").connect(clk);
  stgg_rs2_q.connect(stgg_rs2.field("q"));
  stgg_rs2.field("se").connect(se);
  stgg_rs2.field("si").connect(stgg_rs2_si);

  const stgm_sel = m.instance("stgm_sel", dff_s_32Module, { SIZE: 8 });
  stgm_sel.field("din").connect(stgm_sel_din);
  stgm_sel.field("clk").connect(clk);
  stgm_sel_q.connect(stgm_sel.field("q"));
  stgm_sel.field("se").connect(se);
  stgm_sel.field("si").connect(stgm_sel_si);

  const swap_byte0_mx = m.instance("swap_byte0_mx", mux4ds_15Module, { SIZE: 8 });
  swap_byte0_mx_dout.connect(swap_byte0_mx.field("dout"));
  swap_byte0_mx.field("in0").connect(byte0);
  swap_byte0_mx.field("in1").connect(byte1);
  swap_byte0_mx.field("in2").connect(byte3);
  swap_byte0_mx.field("in3").connect(byte7);
  swap_byte0_mx.field("sel0").connect(lsu_swap_sel_default_g);
  swap_byte0_mx.field("sel1").connect(lsu_st_hw_le_g);
  swap_byte0_mx.field("sel2").connect(lsu_st_w_or_dbl_le_g);
  swap_byte0_mx.field("sel3").connect(lsu_st_x_le_g);

  const swap_byte1_mx = m.instance("swap_byte1_mx", mux4ds_15Module, { SIZE: 8 });
  swap_byte1_mx_dout.connect(swap_byte1_mx.field("dout"));
  swap_byte1_mx.field("in0").connect(byte1);
  swap_byte1_mx.field("in1").connect(byte0);
  swap_byte1_mx.field("in2").connect(byte2);
  swap_byte1_mx.field("in3").connect(byte6);
  swap_byte1_mx.field("sel0").connect(lsu_swap_sel_default_g);
  swap_byte1_mx.field("sel1").connect(lsu_st_hw_le_g);
  swap_byte1_mx.field("sel2").connect(lsu_st_w_or_dbl_le_g);
  swap_byte1_mx.field("sel3").connect(lsu_st_x_le_g);

  const swap_byte2_mx = m.instance("swap_byte2_mx", mux3ds_119Module, { SIZE: 8 });
  swap_byte2_mx_dout.connect(swap_byte2_mx.field("dout"));
  swap_byte2_mx.field("in0").connect(byte2);
  swap_byte2_mx.field("in1").connect(byte1);
  swap_byte2_mx.field("in2").connect(byte5);
  swap_byte2_mx.field("sel0").connect(lsu_swap_sel_default_byte_7_2_g);
  swap_byte2_mx.field("sel1").connect(lsu_st_w_or_dbl_le_g);
  swap_byte2_mx.field("sel2").connect(lsu_st_x_le_g);

  const swap_byte3_mx = m.instance("swap_byte3_mx", mux3ds_119Module, { SIZE: 8 });
  swap_byte3_mx_dout.connect(swap_byte3_mx.field("dout"));
  swap_byte3_mx.field("in0").connect(byte3);
  swap_byte3_mx.field("in1").connect(byte0);
  swap_byte3_mx.field("in2").connect(byte4);
  swap_byte3_mx.field("sel0").connect(lsu_swap_sel_default_byte_7_2_g);
  swap_byte3_mx.field("sel1").connect(lsu_st_w_or_dbl_le_g);
  swap_byte3_mx.field("sel2").connect(lsu_st_x_le_g);

  const swap_byte4_mx = m.instance("swap_byte4_mx", mux3ds_119Module, { SIZE: 8 });
  swap_byte4_mx_dout.connect(swap_byte4_mx.field("dout"));
  swap_byte4_mx.field("in0").connect(byte4);
  swap_byte4_mx.field("in1").connect(byte7);
  swap_byte4_mx.field("in2").connect(byte3);
  swap_byte4_mx.field("sel0").connect(lsu_swap_sel_default_byte_7_2_g);
  swap_byte4_mx.field("sel1").connect(lsu_st_w_or_dbl_le_g);
  swap_byte4_mx.field("sel2").connect(lsu_st_x_le_g);

  const swap_byte5_mx = m.instance("swap_byte5_mx", mux3ds_119Module, { SIZE: 8 });
  swap_byte5_mx_dout.connect(swap_byte5_mx.field("dout"));
  swap_byte5_mx.field("in0").connect(byte5);
  swap_byte5_mx.field("in1").connect(byte6);
  swap_byte5_mx.field("in2").connect(byte2);
  swap_byte5_mx.field("sel0").connect(lsu_swap_sel_default_byte_7_2_g);
  swap_byte5_mx.field("sel1").connect(lsu_st_w_or_dbl_le_g);
  swap_byte5_mx.field("sel2").connect(lsu_st_x_le_g);

  const swap_byte6_mx = m.instance("swap_byte6_mx", mux3ds_119Module, { SIZE: 8 });
  swap_byte6_mx_dout.connect(swap_byte6_mx.field("dout"));
  swap_byte6_mx.field("in0").connect(byte6);
  swap_byte6_mx.field("in1").connect(byte5);
  swap_byte6_mx.field("in2").connect(byte1);
  swap_byte6_mx.field("sel0").connect(lsu_swap_sel_default_byte_7_2_g);
  swap_byte6_mx.field("sel1").connect(lsu_st_w_or_dbl_le_g);
  swap_byte6_mx.field("sel2").connect(lsu_st_x_le_g);

  const swap_byte7_mx = m.instance("swap_byte7_mx", mux3ds_119Module, { SIZE: 8 });
  swap_byte7_mx_dout.connect(swap_byte7_mx.field("dout"));
  swap_byte7_mx.field("in0").connect(byte7);
  swap_byte7_mx.field("in1").connect(byte4);
  swap_byte7_mx.field("in2").connect(byte0);
  swap_byte7_mx.field("sel0").connect(lsu_swap_sel_default_byte_7_2_g);
  swap_byte7_mx.field("sel1").connect(lsu_st_w_or_dbl_le_g);
  swap_byte7_mx.field("sel2").connect(lsu_st_x_le_g);

  const rpl_byte3_mx = m.instance("rpl_byte3_mx", mux3ds_119Module, { SIZE: 8 });
  rpl_byte3_mx_dout.connect(rpl_byte3_mx.field("dout"));
  rpl_byte3_mx.field("in0").connect(swap_byte0);
  rpl_byte3_mx.field("in1").connect(swap_byte1);
  rpl_byte3_mx.field("in2").connect(swap_byte3);
  rpl_byte3_mx.field("sel0").connect(st_sz_b_g_sel);
  rpl_byte3_mx.field("sel1").connect(st_sz_hw_g_sel);
  rpl_byte3_mx.field("sel2").connect(st_sz_wdw_g_sel);

  const rpl_byte5_mx = m.instance("rpl_byte5_mx", mux3ds_119Module, { SIZE: 8 });
  rpl_byte5_mx_dout.connect(rpl_byte5_mx.field("dout"));
  rpl_byte5_mx.field("in0").connect(swap_byte0);
  rpl_byte5_mx.field("in1").connect(swap_byte1);
  rpl_byte5_mx.field("in2").connect(swap_byte5);
  rpl_byte5_mx.field("sel0").connect(st_sz_b_g_sel);
  rpl_byte5_mx.field("sel1").connect(st_sz_hww_g_sel);
  rpl_byte5_mx.field("sel2").connect(st_sz_dw_g_sel);

  const rpl_byte6_mx = m.instance("rpl_byte6_mx", mux3ds_119Module, { SIZE: 8 });
  rpl_byte6_mx_dout.connect(rpl_byte6_mx.field("dout"));
  rpl_byte6_mx.field("in0").connect(swap_byte0);
  rpl_byte6_mx.field("in1").connect(swap_byte2);
  rpl_byte6_mx.field("in2").connect(swap_byte6);
  rpl_byte6_mx.field("sel0").connect(st_sz_bhw_g_sel);
  rpl_byte6_mx.field("sel1").connect(st_sz_w_g_sel);
  rpl_byte6_mx.field("sel2").connect(st_sz_dw_g_sel);

  const rpl_byte7_mx = m.instance("rpl_byte7_mx", mux4ds_15Module, { SIZE: 8 });
  rpl_byte7_mx_dout.connect(rpl_byte7_mx.field("dout"));
  rpl_byte7_mx.field("in0").connect(swap_byte0);
  rpl_byte7_mx.field("in1").connect(swap_byte1);
  rpl_byte7_mx.field("in2").connect(swap_byte3);
  rpl_byte7_mx.field("in3").connect(swap_byte7);
  rpl_byte7_mx.field("sel0").connect(st_sz_b_g_sel);
  rpl_byte7_mx.field("sel1").connect(st_sz_hw_g_sel);
  rpl_byte7_mx.field("sel2").connect(st_sz_w_g_sel);
  rpl_byte7_mx.field("sel3").connect(st_sz_dw_g_sel);

  m.at(source, 109, () => clk.connect(rclk));
  m.at(source, 139, () => stb_st_data_final_m.connect(m.mux(lsu_stb_data_final_sel_m, stb_st_data_early_m, ffu_lsu_data)));
  m.at(source, 163, () => byte0.connect(stb_st_data_g.bits(7, 0)));
  m.at(source, 164, () => byte1.connect(stb_st_data_g.bits(15, 8)));
  m.at(source, 165, () => byte2.connect(stb_st_data_g.bits(23, 16)));
  m.at(source, 166, () => byte3.connect(stb_st_data_g.bits(31, 24)));
  m.at(source, 167, () => byte4.connect(stb_st_data_g.bits(39, 32)));
  m.at(source, 168, () => byte5.connect(stb_st_data_g.bits(47, 40)));
  m.at(source, 169, () => byte6.connect(stb_st_data_g.bits(55, 48)));
  m.at(source, 170, () => byte7.connect(stb_st_data_g.bits(63, 56)));
  const st_sz_b_g_sel_part = rst_tri_en.not();
  m.at(source, 304, () => st_sz_b_g_sel.connect(st_sz_b_g.and(st_sz_b_g_sel_part)));
  m.at(source, 305, () => st_sz_hw_g_sel.connect(st_sz_hw_g.and(st_sz_b_g_sel_part)));
  m.at(source, 306, () => st_sz_wdw_g_sel.connect(st_sz_wdw_g.or(rst_tri_en)));
  m.at(source, 327, () => st_sz_hww_g_sel.connect(st_sz_hww_g.and(st_sz_b_g_sel_part)));
  m.at(source, 328, () => st_sz_dw_g_sel.connect(st_sz_dw_g.or(rst_tri_en)));
  m.at(source, 344, () => st_sz_bhw_g_sel.connect(st_sz_bhw_g.and(st_sz_b_g_sel_part)));
  m.at(source, 345, () => st_sz_w_g_sel.connect(st_sz_w_g.and(st_sz_b_g_sel_part)));
  m.at(source, 374, () => stb_rdata_ramd_buf.connect(stb_rdata_ramd));
  m.at(source, 375, () => stb_rdata_ramd_b74_buf.connect(stb_rdata_ramd_b74));
  m.at(source, 128, () => stb_st_data_early_e.connect(stb_st_data_early_e_mx_dout));
  stb_st_data_early_e_mx_in0.connect(m.lit(0xffffffffffffffffn, 64));
  stb_st_data_early_e_mx_in3.connect(m.cat(exu_lsu_rs2_data_e.bits(31, 0), exu_lsu_rs3_data_e.bits(31, 0)));
  stb_st_data_early_e_mx_sel0.connect(lsu_stb_data_early_sel_e.bits(0));
  stb_st_data_early_e_mx_sel1.connect(lsu_stb_data_early_sel_e.bits(1));
  stb_st_data_early_e_mx_sel2.connect(lsu_stb_data_early_sel_e.bits(2));
  stb_st_data_early_e_mx_sel3.connect(lsu_stb_data_early_sel_e.bits(3));
  m.at(source, 134, () => stb_st_data_early_m.connect(stgm_rs2_q));
  stgm_rs2_si.connect(m.lit(0, 64));
  m.at(source, 148, () => stb_st_data_g.connect(stgg_rs2_q));
  stgg_rs2_si.connect(m.lit(0, 64));
  stgm_sel_din.connect(m.cat(
    lsu_st_sz_bhww_m, lsu_st_sz_dw_m, lsu_st_sz_bhw_m, lsu_st_sz_wdw_m, lsu_st_sz_b_m,
    lsu_st_sz_w_m, lsu_st_sz_hw_m, lsu_st_sz_hww_m
  ));
  m.at(source, 156, () => st_sz_hww_g.connect(stgm_sel_q.bits(0)));
  m.at(source, 156, () => st_sz_hw_g.connect(stgm_sel_q.bits(1)));
  m.at(source, 156, () => st_sz_w_g.connect(stgm_sel_q.bits(2)));
  m.at(source, 156, () => st_sz_b_g.connect(stgm_sel_q.bits(3)));
  m.at(source, 156, () => st_sz_wdw_g.connect(stgm_sel_q.bits(4)));
  m.at(source, 156, () => st_sz_bhw_g.connect(stgm_sel_q.bits(5)));
  m.at(source, 156, () => st_sz_dw_g.connect(stgm_sel_q.bits(6)));
  m.at(source, 156, () => st_sz_bhww_g.connect(stgm_sel_q.bits(7)));
  stgm_sel_si.connect(m.lit(0, 8));
  m.at(source, 195, () => swap_byte0.connect(swap_byte0_mx_dout));
  m.at(source, 209, () => swap_byte1.connect(swap_byte1_mx_dout));
  m.at(source, 221, () => swap_byte2.connect(swap_byte2_mx_dout));
  m.at(source, 233, () => swap_byte3.connect(swap_byte3_mx_dout));
  m.at(source, 245, () => swap_byte4.connect(swap_byte4_mx_dout));
  m.at(source, 257, () => swap_byte5.connect(swap_byte5_mx_dout));
  m.at(source, 269, () => swap_byte6.connect(swap_byte6_mx_dout));
  m.at(source, 281, () => swap_byte7.connect(swap_byte7_mx_dout));
  lsu_stb_st_data_g_15_8.connect(m.mux(st_sz_b_g, swap_byte0, swap_byte1));
  lsu_stb_st_data_g_23_16.connect(m.mux(st_sz_bhw_g, swap_byte0, swap_byte2));
  lsu_stb_st_data_g_39_32.connect(m.mux(st_sz_bhww_g, swap_byte0, swap_byte4));
  m.at(source, 370, () => lsu_stb_st_data_g.connect(m.cat(
    rpl_byte7_mx_dout, rpl_byte6_mx_dout, rpl_byte5_mx_dout, lsu_stb_st_data_g_39_32,
    rpl_byte3_mx_dout, lsu_stb_st_data_g_23_16, lsu_stb_st_data_g_15_8, swap_byte0
  )));
  so.connect(m.lit(0, 1));
}));
