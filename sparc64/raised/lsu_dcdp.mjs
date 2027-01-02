// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: lsu_dcdp.v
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
// T1-CPU/lsu/lsu_dcdp.v:37 (fixed configuration)
import { defineModule } from '@circt/circt';
import mux4ds_15Module from './mux4ds_15.mjs';
import dff_s_16Module from './dff_s_16.mjs';
import dff_s_17Module from './dff_s_17.mjs';
import dff_s_3Module from './dff_s_3.mjs';
import dff_s_32Module from './dff_s_32.mjs';
import dff_s_117Module from './dff_s_117.mjs';

const source = "T1-CPU/lsu/lsu_dcdp.v";
export default defineModule("lsu_dcdp", m => m.at(source, 37, () => {
  const so = m.output("so", 1);
  const dcache_rdata_wb_buf = m.output("dcache_rdata_wb_buf", 64);
  const mbist_dcache_data_in = m.output("mbist_dcache_data_in", 72);
  const lsu_exu_dfill_data_w2 = m.output("lsu_exu_dfill_data_w2", 64);
  const lsu_ffu_ld_data = m.output("lsu_ffu_ld_data", 64);
  const stb_rdata_ramc_buf = m.output("stb_rdata_ramc_buf", 6);
  const rclk = m.input("rclk", 1);
  const si = m.input("si", 1);
  const se = m.input("se", 1);
  const rst_tri_en = m.input("rst_tri_en", 1);
  const dcache_rdata_wb = m.input("dcache_rdata_wb", 64);
  const dcache_rparity_wb = m.input("dcache_rparity_wb", 8);
  const dcache_rdata_msb_w0_m = m.input("dcache_rdata_msb_w0_m", 8);
  const dcache_rdata_msb_w1_m = m.input("dcache_rdata_msb_w1_m", 8);
  const dcache_rdata_msb_w2_m = m.input("dcache_rdata_msb_w2_m", 8);
  const dcache_rdata_msb_w3_m = m.input("dcache_rdata_msb_w3_m", 8);
  const lsu_bist_rsel_way_e = m.input("lsu_bist_rsel_way_e", 4);
  const dcache_alt_mx_sel_e = m.input("dcache_alt_mx_sel_e", 1);
  const cache_way_hit_buf2 = m.input("cache_way_hit_buf2", 4);
  const morphed_addr_m = m.input("morphed_addr_m", 8);
  const signed_ldst_byte_m = m.input("signed_ldst_byte_m", 1);
  const signed_ldst_hw_m = m.input("signed_ldst_hw_m", 1);
  const signed_ldst_w_m = m.input("signed_ldst_w_m", 1);
  const merge7_sel_byte0_m = m.input("merge7_sel_byte0_m", 1);
  const merge7_sel_byte7_m = m.input("merge7_sel_byte7_m", 1);
  const merge6_sel_byte1_m = m.input("merge6_sel_byte1_m", 1);
  const merge6_sel_byte6_m = m.input("merge6_sel_byte6_m", 1);
  const merge5_sel_byte2_m = m.input("merge5_sel_byte2_m", 1);
  const merge5_sel_byte5_m = m.input("merge5_sel_byte5_m", 1);
  const merge4_sel_byte3_m = m.input("merge4_sel_byte3_m", 1);
  const merge4_sel_byte4_m = m.input("merge4_sel_byte4_m", 1);
  const merge3_sel_byte0_m = m.input("merge3_sel_byte0_m", 1);
  const merge3_sel_byte3_m = m.input("merge3_sel_byte3_m", 1);
  const merge3_sel_byte4_m = m.input("merge3_sel_byte4_m", 1);
  const merge3_sel_byte7_default_m = m.input("merge3_sel_byte7_default_m", 1);
  const merge3_sel_byte_m = m.input("merge3_sel_byte_m", 1);
  const merge2_sel_byte1_m = m.input("merge2_sel_byte1_m", 1);
  const merge2_sel_byte2_m = m.input("merge2_sel_byte2_m", 1);
  const merge2_sel_byte5_m = m.input("merge2_sel_byte5_m", 1);
  const merge2_sel_byte6_default_m = m.input("merge2_sel_byte6_default_m", 1);
  const merge2_sel_byte_m = m.input("merge2_sel_byte_m", 1);
  const merge0_sel_byte0_m = m.input("merge0_sel_byte0_m", 1);
  const merge0_sel_byte1_m = m.input("merge0_sel_byte1_m", 1);
  const merge0_sel_byte2_m = m.input("merge0_sel_byte2_m", 1);
  const merge0_sel_byte3_default_m = m.input("merge0_sel_byte3_default_m", 1);
  const merge0_sel_byte4_m = m.input("merge0_sel_byte4_m", 1);
  const merge0_sel_byte5_m = m.input("merge0_sel_byte5_m", 1);
  const merge0_sel_byte6_m = m.input("merge0_sel_byte6_m", 1);
  const merge0_sel_byte7_default_m = m.input("merge0_sel_byte7_default_m", 1);
  const merge1_sel_byte0_m = m.input("merge1_sel_byte0_m", 1);
  const merge1_sel_byte1_m = m.input("merge1_sel_byte1_m", 1);
  const merge1_sel_byte2_m = m.input("merge1_sel_byte2_m", 1);
  const merge1_sel_byte3_default_m = m.input("merge1_sel_byte3_default_m", 1);
  const merge1_sel_byte4_m = m.input("merge1_sel_byte4_m", 1);
  const merge1_sel_byte5_m = m.input("merge1_sel_byte5_m", 1);
  const merge1_sel_byte6_m = m.input("merge1_sel_byte6_m", 1);
  const merge1_sel_byte7_default_m = m.input("merge1_sel_byte7_default_m", 1);
  const merge0_sel_byte_1h_m = m.input("merge0_sel_byte_1h_m", 1);
  const merge1_sel_byte_1h_m = m.input("merge1_sel_byte_1h_m", 1);
  const merge1_sel_byte_2h_m = m.input("merge1_sel_byte_2h_m", 1);
  const stb_rdata_ramc = m.input("stb_rdata_ramc", 6);

  const lsu_byp_byte_sign_extend = m.wire("lsu_byp_byte_sign_extend", 7);
  const byte0 = m.wire("byte0", 8);
  const byte1 = m.wire("byte1", 8);
  const byte2 = m.wire("byte2", 8);
  const byte3 = m.wire("byte3", 8);
  const byte4 = m.wire("byte4", 8);
  const byte5 = m.wire("byte5", 8);
  const byte6 = m.wire("byte6", 8);
  const byte7 = m.wire("byte7", 8);
  const sign_extend_g = m.wire("sign_extend_g", 7);
  const align_byte3 = m.wire("align_byte3", 8);
  const align_byte2 = m.wire("align_byte2", 8);
  const align_byte1_1h = m.wire("align_byte1_1h", 8);
  const align_byte1_2h = m.wire("align_byte1_2h", 8);
  const align_byte0_1h = m.wire("align_byte0_1h", 8);
  const align_byte0_2h = m.wire("align_byte0_2h", 8);
  const align_byte = m.wire("align_byte", 64);
  const merge7_sel_byte0 = m.wire("merge7_sel_byte0", 1);
  const merge7_sel_byte7 = m.wire("merge7_sel_byte7", 1);
  const merge6_sel_byte1 = m.wire("merge6_sel_byte1", 1);
  const merge6_sel_byte6 = m.wire("merge6_sel_byte6", 1);
  const merge5_sel_byte2 = m.wire("merge5_sel_byte2", 1);
  const merge5_sel_byte5 = m.wire("merge5_sel_byte5", 1);
  const merge4_sel_byte3 = m.wire("merge4_sel_byte3", 1);
  const merge4_sel_byte4 = m.wire("merge4_sel_byte4", 1);
  const merge3_sel_byte0 = m.wire("merge3_sel_byte0", 1);
  const merge3_sel_byte3 = m.wire("merge3_sel_byte3", 1);
  const merge3_sel_byte4 = m.wire("merge3_sel_byte4", 1);
  const merge3_sel_byte7 = m.wire("merge3_sel_byte7", 1);
  const merge3_sel_byte = m.wire("merge3_sel_byte", 1);
  const merge2_sel_byte1 = m.wire("merge2_sel_byte1", 1);
  const merge2_sel_byte2 = m.wire("merge2_sel_byte2", 1);
  const merge2_sel_byte5 = m.wire("merge2_sel_byte5", 1);
  const merge2_sel_byte6 = m.wire("merge2_sel_byte6", 1);
  const merge2_sel_byte = m.wire("merge2_sel_byte", 1);
  const merge0_sel_byte0 = m.wire("merge0_sel_byte0", 1);
  const merge0_sel_byte1 = m.wire("merge0_sel_byte1", 1);
  const merge0_sel_byte2 = m.wire("merge0_sel_byte2", 1);
  const merge0_sel_byte3 = m.wire("merge0_sel_byte3", 1);
  const merge0_sel_byte4 = m.wire("merge0_sel_byte4", 1);
  const merge0_sel_byte5 = m.wire("merge0_sel_byte5", 1);
  const merge0_sel_byte6 = m.wire("merge0_sel_byte6", 1);
  const merge0_sel_byte7 = m.wire("merge0_sel_byte7", 1);
  const merge1_sel_byte0 = m.wire("merge1_sel_byte0", 1);
  const merge1_sel_byte1 = m.wire("merge1_sel_byte1", 1);
  const merge1_sel_byte2 = m.wire("merge1_sel_byte2", 1);
  const merge1_sel_byte3 = m.wire("merge1_sel_byte3", 1);
  const merge1_sel_byte4 = m.wire("merge1_sel_byte4", 1);
  const merge1_sel_byte5 = m.wire("merge1_sel_byte5", 1);
  const merge1_sel_byte6 = m.wire("merge1_sel_byte6", 1);
  const merge1_sel_byte7 = m.wire("merge1_sel_byte7", 1);
  const merge0_sel_byte_1h = m.wire("merge0_sel_byte_1h", 1);
  const merge1_sel_byte_1h = m.wire("merge1_sel_byte_1h", 1);
  const merge1_sel_byte_2h = m.wire("merge1_sel_byte_2h", 1);
  const clk = m.wire("clk", 1);
  const merge0_sel_byte0_mxsel0 = m.wire("merge0_sel_byte0_mxsel0", 1);
  const merge0_sel_byte1_mxsel1 = m.wire("merge0_sel_byte1_mxsel1", 1);
  const merge0_sel_byte2_mxsel2 = m.wire("merge0_sel_byte2_mxsel2", 1);
  const merge0_sel_byte3_mxsel3 = m.wire("merge0_sel_byte3_mxsel3", 1);
  const merge0_sel_byte4_mxsel0 = m.wire("merge0_sel_byte4_mxsel0", 1);
  const merge0_sel_byte5_mxsel1 = m.wire("merge0_sel_byte5_mxsel1", 1);
  const merge0_sel_byte6_mxsel2 = m.wire("merge0_sel_byte6_mxsel2", 1);
  const merge0_sel_byte7_mxsel3 = m.wire("merge0_sel_byte7_mxsel3", 1);
  const merge1_sel_byte0_mxsel0 = m.wire("merge1_sel_byte0_mxsel0", 1);
  const merge1_sel_byte1_mxsel1 = m.wire("merge1_sel_byte1_mxsel1", 1);
  const merge1_sel_byte2_mxsel2 = m.wire("merge1_sel_byte2_mxsel2", 1);
  const merge1_sel_byte3_mxsel3 = m.wire("merge1_sel_byte3_mxsel3", 1);
  const merge1_sel_byte4_mxsel0 = m.wire("merge1_sel_byte4_mxsel0", 1);
  const merge1_sel_byte5_mxsel1 = m.wire("merge1_sel_byte5_mxsel1", 1);
  const merge1_sel_byte6_mxsel2 = m.wire("merge1_sel_byte6_mxsel2", 1);
  const merge1_sel_byte7_mxsel3 = m.wire("merge1_sel_byte7_mxsel3", 1);
  const merge2_sel_byte1_mxsel0 = m.wire("merge2_sel_byte1_mxsel0", 1);
  const merge2_sel_byte2_mxsel1 = m.wire("merge2_sel_byte2_mxsel1", 1);
  const merge2_sel_byte5_mxsel2 = m.wire("merge2_sel_byte5_mxsel2", 1);
  const merge2_sel_byte6_mxsel3 = m.wire("merge2_sel_byte6_mxsel3", 1);
  const merge3_sel_byte0_mxsel0 = m.wire("merge3_sel_byte0_mxsel0", 1);
  const merge3_sel_byte3_mxsel1 = m.wire("merge3_sel_byte3_mxsel1", 1);
  const merge3_sel_byte4_mxsel2 = m.wire("merge3_sel_byte4_mxsel2", 1);
  const merge3_sel_byte7_mxsel3 = m.wire("merge3_sel_byte7_mxsel3", 1);
  const ld_data_msb_w0_m = m.wire("ld_data_msb_w0_m", 8);
  const ld_data_msb_w1_m = m.wire("ld_data_msb_w1_m", 8);
  const ld_data_msb_w2_m = m.wire("ld_data_msb_w2_m", 8);
  const ld_data_msb_w3_m = m.wire("ld_data_msb_w3_m", 8);
  const ld_data_msb_w0_g = m.wire("ld_data_msb_w0_g", 8);
  const ld_data_msb_w1_g = m.wire("ld_data_msb_w1_g", 8);
  const ld_data_msb_w2_g = m.wire("ld_data_msb_w2_g", 8);
  const ld_data_msb_w3_g = m.wire("ld_data_msb_w3_g", 8);
  const dcache_alt_rsel_way_m = m.wire("dcache_alt_rsel_way_m", 4);
  const dcache_alt_mx_sel_m = m.wire("dcache_alt_mx_sel_m", 1);
  const dcache_alt_rsel_way_g = m.wire("dcache_alt_rsel_way_g", 4);
  const dcache_alt_mx_sel_g = m.wire("dcache_alt_mx_sel_g", 1);
  const cache_way_mx_sel = m.wire("cache_way_mx_sel", 4);
  const signed_ldst_byte_g = m.wire("signed_ldst_byte_g", 1);
  const signed_ldst_hw_g = m.wire("signed_ldst_hw_g", 1);
  const signed_ldst_w_g = m.wire("signed_ldst_w_g", 1);
  const morphed_addr_g = m.wire("morphed_addr_g", 8);
  const sign_bit_w0_g = m.wire("sign_bit_w0_g", 1);
  const sign_bit_w1_g = m.wire("sign_bit_w1_g", 1);
  const sign_bit_w2_g = m.wire("sign_bit_w2_g", 1);
  const sign_bit_w3_g = m.wire("sign_bit_w3_g", 1);
  const lsu_byp_byte_sign_extend_w0 = m.wire("lsu_byp_byte_sign_extend_w0", 7);
  const lsu_byp_byte_sign_extend_w1 = m.wire("lsu_byp_byte_sign_extend_w1", 7);
  const lsu_byp_byte_sign_extend_w2 = m.wire("lsu_byp_byte_sign_extend_w2", 7);
  const lsu_byp_byte_sign_extend_w3 = m.wire("lsu_byp_byte_sign_extend_w3", 7);
  const align_byte0_1h_mx_dout = m.wire("align_byte0_1h_mx_dout", 8);
  const align_byte0_2h_mx_dout = m.wire("align_byte0_2h_mx_dout", 8);
  const align_byte1_1h_mx_dout = m.wire("align_byte1_1h_mx_dout", 8);
  const align_byte1_2h_mx_dout = m.wire("align_byte1_2h_mx_dout", 8);
  const align_byte2_1st_mx_dout = m.wire("align_byte2_1st_mx_dout", 8);
  const align_byte3_1st_mx_dout = m.wire("align_byte3_1st_mx_dout", 8);
  const ld_data_msb_stgg_din = m.wire("ld_data_msb_stgg_din", 32);
  const ld_data_msb_stgg_q = m.wire("ld_data_msb_stgg_q", 32);
  const ld_data_msb_stgg_si = m.wire("ld_data_msb_stgg_si", 32);
  const dcache_alt_stgm_din = m.wire("dcache_alt_stgm_din", 5);
  const dcache_alt_stgm_q = m.wire("dcache_alt_stgm_q", 5);
  const dcache_alt_stgm_si = m.wire("dcache_alt_stgm_si", 5);
  const dcache_alt_stgg_din = m.wire("dcache_alt_stgg_din", 5);
  const dcache_alt_stgg_q = m.wire("dcache_alt_stgg_q", 5);
  const dcache_alt_stgg_si = m.wire("dcache_alt_stgg_si", 5);
  const ldst_size_stgg_din = m.wire("ldst_size_stgg_din", 3);
  const ldst_size_stgg_q = m.wire("ldst_size_stgg_q", 3);
  const ldst_size_stgg_si = m.wire("ldst_size_stgg_si", 3);
  const stgg_morphadd_q = m.wire("stgg_morphadd_q", 8);
  const stgg_morphadd_si = m.wire("stgg_morphadd_si", 8);
  const stgg_mergesel_din = m.wire("stgg_mergesel_din", 37);
  const stgg_mergesel_q = m.wire("stgg_mergesel_q", 37);
  const stgg_mergesel_si = m.wire("stgg_mergesel_si", 37);
  const align_byte_7_0 = m.wire("align_byte_7_0", 8);
  const align_byte_15_8 = m.wire("align_byte_15_8", 8);
  const align_byte_23_16 = m.wire("align_byte_23_16", 8);
  const align_byte_31_24 = m.wire("align_byte_31_24", 8);
  const align_byte_39_32 = m.wire("align_byte_39_32", 8);
  const align_byte_47_40 = m.wire("align_byte_47_40", 8);
  const align_byte_55_48 = m.wire("align_byte_55_48", 8);
  const align_byte_63_56 = m.wire("align_byte_63_56", 8);
  const lsu_byp_byte_sign_extend_w0_0_0 = m.wire("lsu_byp_byte_sign_extend_w0_0_0", 1);
  const lsu_byp_byte_sign_extend_w0_1_1 = m.wire("lsu_byp_byte_sign_extend_w0_1_1", 1);
  const lsu_byp_byte_sign_extend_w0_2_2 = m.wire("lsu_byp_byte_sign_extend_w0_2_2", 1);
  const lsu_byp_byte_sign_extend_w0_3_3 = m.wire("lsu_byp_byte_sign_extend_w0_3_3", 1);
  const lsu_byp_byte_sign_extend_w0_4_4 = m.wire("lsu_byp_byte_sign_extend_w0_4_4", 1);
  const lsu_byp_byte_sign_extend_w0_5_5 = m.wire("lsu_byp_byte_sign_extend_w0_5_5", 1);
  const lsu_byp_byte_sign_extend_w0_6_6 = m.wire("lsu_byp_byte_sign_extend_w0_6_6", 1);
  const lsu_byp_byte_sign_extend_w1_0_0 = m.wire("lsu_byp_byte_sign_extend_w1_0_0", 1);
  const lsu_byp_byte_sign_extend_w1_1_1 = m.wire("lsu_byp_byte_sign_extend_w1_1_1", 1);
  const lsu_byp_byte_sign_extend_w1_2_2 = m.wire("lsu_byp_byte_sign_extend_w1_2_2", 1);
  const lsu_byp_byte_sign_extend_w1_3_3 = m.wire("lsu_byp_byte_sign_extend_w1_3_3", 1);
  const lsu_byp_byte_sign_extend_w1_4_4 = m.wire("lsu_byp_byte_sign_extend_w1_4_4", 1);
  const lsu_byp_byte_sign_extend_w1_5_5 = m.wire("lsu_byp_byte_sign_extend_w1_5_5", 1);
  const lsu_byp_byte_sign_extend_w1_6_6 = m.wire("lsu_byp_byte_sign_extend_w1_6_6", 1);
  const lsu_byp_byte_sign_extend_w2_0_0 = m.wire("lsu_byp_byte_sign_extend_w2_0_0", 1);
  const lsu_byp_byte_sign_extend_w2_1_1 = m.wire("lsu_byp_byte_sign_extend_w2_1_1", 1);
  const lsu_byp_byte_sign_extend_w2_2_2 = m.wire("lsu_byp_byte_sign_extend_w2_2_2", 1);
  const lsu_byp_byte_sign_extend_w2_3_3 = m.wire("lsu_byp_byte_sign_extend_w2_3_3", 1);
  const lsu_byp_byte_sign_extend_w2_4_4 = m.wire("lsu_byp_byte_sign_extend_w2_4_4", 1);
  const lsu_byp_byte_sign_extend_w2_5_5 = m.wire("lsu_byp_byte_sign_extend_w2_5_5", 1);
  const lsu_byp_byte_sign_extend_w2_6_6 = m.wire("lsu_byp_byte_sign_extend_w2_6_6", 1);
  const lsu_byp_byte_sign_extend_w3_0_0 = m.wire("lsu_byp_byte_sign_extend_w3_0_0", 1);
  const lsu_byp_byte_sign_extend_w3_1_1 = m.wire("lsu_byp_byte_sign_extend_w3_1_1", 1);
  const lsu_byp_byte_sign_extend_w3_2_2 = m.wire("lsu_byp_byte_sign_extend_w3_2_2", 1);
  const lsu_byp_byte_sign_extend_w3_3_3 = m.wire("lsu_byp_byte_sign_extend_w3_3_3", 1);
  const lsu_byp_byte_sign_extend_w3_4_4 = m.wire("lsu_byp_byte_sign_extend_w3_4_4", 1);
  const lsu_byp_byte_sign_extend_w3_5_5 = m.wire("lsu_byp_byte_sign_extend_w3_5_5", 1);
  const lsu_byp_byte_sign_extend_w3_6_6 = m.wire("lsu_byp_byte_sign_extend_w3_6_6", 1);

  const align_byte0_1h_mx = m.instance("align_byte0_1h_mx", mux4ds_15Module, { SIZE: 8 });
  align_byte0_1h_mx_dout.connect(align_byte0_1h_mx.field("dout"));
  align_byte0_1h_mx.field("in0").connect(byte0);
  align_byte0_1h_mx.field("in1").connect(byte1);
  align_byte0_1h_mx.field("in2").connect(byte2);
  align_byte0_1h_mx.field("in3").connect(byte3);
  align_byte0_1h_mx.field("sel0").connect(merge0_sel_byte0_mxsel0);
  align_byte0_1h_mx.field("sel1").connect(merge0_sel_byte1_mxsel1);
  align_byte0_1h_mx.field("sel2").connect(merge0_sel_byte2_mxsel2);
  align_byte0_1h_mx.field("sel3").connect(merge0_sel_byte3_mxsel3);

  const align_byte0_2h_mx = m.instance("align_byte0_2h_mx", mux4ds_15Module, { SIZE: 8 });
  align_byte0_2h_mx_dout.connect(align_byte0_2h_mx.field("dout"));
  align_byte0_2h_mx.field("in0").connect(byte4);
  align_byte0_2h_mx.field("in1").connect(byte5);
  align_byte0_2h_mx.field("in2").connect(byte6);
  align_byte0_2h_mx.field("in3").connect(byte7);
  align_byte0_2h_mx.field("sel0").connect(merge0_sel_byte4_mxsel0);
  align_byte0_2h_mx.field("sel1").connect(merge0_sel_byte5_mxsel1);
  align_byte0_2h_mx.field("sel2").connect(merge0_sel_byte6_mxsel2);
  align_byte0_2h_mx.field("sel3").connect(merge0_sel_byte7_mxsel3);

  const align_byte1_1h_mx = m.instance("align_byte1_1h_mx", mux4ds_15Module, { SIZE: 8 });
  align_byte1_1h_mx_dout.connect(align_byte1_1h_mx.field("dout"));
  align_byte1_1h_mx.field("in0").connect(byte0);
  align_byte1_1h_mx.field("in1").connect(byte1);
  align_byte1_1h_mx.field("in2").connect(byte2);
  align_byte1_1h_mx.field("in3").connect(byte3);
  align_byte1_1h_mx.field("sel0").connect(merge1_sel_byte0_mxsel0);
  align_byte1_1h_mx.field("sel1").connect(merge1_sel_byte1_mxsel1);
  align_byte1_1h_mx.field("sel2").connect(merge1_sel_byte2_mxsel2);
  align_byte1_1h_mx.field("sel3").connect(merge1_sel_byte3_mxsel3);

  const align_byte1_2h_mx = m.instance("align_byte1_2h_mx", mux4ds_15Module, { SIZE: 8 });
  align_byte1_2h_mx_dout.connect(align_byte1_2h_mx.field("dout"));
  align_byte1_2h_mx.field("in0").connect(byte4);
  align_byte1_2h_mx.field("in1").connect(byte5);
  align_byte1_2h_mx.field("in2").connect(byte6);
  align_byte1_2h_mx.field("in3").connect(byte7);
  align_byte1_2h_mx.field("sel0").connect(merge1_sel_byte4_mxsel0);
  align_byte1_2h_mx.field("sel1").connect(merge1_sel_byte5_mxsel1);
  align_byte1_2h_mx.field("sel2").connect(merge1_sel_byte6_mxsel2);
  align_byte1_2h_mx.field("sel3").connect(merge1_sel_byte7_mxsel3);

  const align_byte2_1st_mx = m.instance("align_byte2_1st_mx", mux4ds_15Module, { SIZE: 8 });
  align_byte2_1st_mx_dout.connect(align_byte2_1st_mx.field("dout"));
  align_byte2_1st_mx.field("in0").connect(byte1);
  align_byte2_1st_mx.field("in1").connect(byte2);
  align_byte2_1st_mx.field("in2").connect(byte5);
  align_byte2_1st_mx.field("in3").connect(byte6);
  align_byte2_1st_mx.field("sel0").connect(merge2_sel_byte1_mxsel0);
  align_byte2_1st_mx.field("sel1").connect(merge2_sel_byte2_mxsel1);
  align_byte2_1st_mx.field("sel2").connect(merge2_sel_byte5_mxsel2);
  align_byte2_1st_mx.field("sel3").connect(merge2_sel_byte6_mxsel3);

  const align_byte3_1st_mx = m.instance("align_byte3_1st_mx", mux4ds_15Module, { SIZE: 8 });
  align_byte3_1st_mx_dout.connect(align_byte3_1st_mx.field("dout"));
  align_byte3_1st_mx.field("in0").connect(byte0);
  align_byte3_1st_mx.field("in1").connect(byte3);
  align_byte3_1st_mx.field("in2").connect(byte4);
  align_byte3_1st_mx.field("in3").connect(byte7);
  align_byte3_1st_mx.field("sel0").connect(merge3_sel_byte0_mxsel0);
  align_byte3_1st_mx.field("sel1").connect(merge3_sel_byte3_mxsel1);
  align_byte3_1st_mx.field("sel2").connect(merge3_sel_byte4_mxsel2);
  align_byte3_1st_mx.field("sel3").connect(merge3_sel_byte7_mxsel3);

  const ld_data_msb_stgg = m.instance("ld_data_msb_stgg", dff_s_16Module, { SIZE: 32 });
  ld_data_msb_stgg.field("din").connect(ld_data_msb_stgg_din);
  ld_data_msb_stgg.field("clk").connect(clk);
  ld_data_msb_stgg_q.connect(ld_data_msb_stgg.field("q"));
  ld_data_msb_stgg.field("se").connect(se);
  ld_data_msb_stgg.field("si").connect(ld_data_msb_stgg_si);

  const dcache_alt_stgm = m.instance("dcache_alt_stgm", dff_s_17Module, { SIZE: 5 });
  dcache_alt_stgm.field("din").connect(dcache_alt_stgm_din);
  dcache_alt_stgm.field("clk").connect(clk);
  dcache_alt_stgm_q.connect(dcache_alt_stgm.field("q"));
  dcache_alt_stgm.field("se").connect(se);
  dcache_alt_stgm.field("si").connect(dcache_alt_stgm_si);

  const dcache_alt_stgg = m.instance("dcache_alt_stgg", dff_s_17Module, { SIZE: 5 });
  dcache_alt_stgg.field("din").connect(dcache_alt_stgg_din);
  dcache_alt_stgg.field("clk").connect(clk);
  dcache_alt_stgg_q.connect(dcache_alt_stgg.field("q"));
  dcache_alt_stgg.field("se").connect(se);
  dcache_alt_stgg.field("si").connect(dcache_alt_stgg_si);

  const ldst_size_stgg = m.instance("ldst_size_stgg", dff_s_3Module, { SIZE: 3 });
  ldst_size_stgg.field("din").connect(ldst_size_stgg_din);
  ldst_size_stgg.field("clk").connect(clk);
  ldst_size_stgg_q.connect(ldst_size_stgg.field("q"));
  ldst_size_stgg.field("se").connect(se);
  ldst_size_stgg.field("si").connect(ldst_size_stgg_si);

  const stgg_morphadd = m.instance("stgg_morphadd", dff_s_32Module, { SIZE: 8 });
  stgg_morphadd.field("din").connect(morphed_addr_m);
  stgg_morphadd.field("clk").connect(clk);
  stgg_morphadd_q.connect(stgg_morphadd.field("q"));
  stgg_morphadd.field("se").connect(se);
  stgg_morphadd.field("si").connect(stgg_morphadd_si);

  const stgg_mergesel = m.instance("stgg_mergesel", dff_s_117Module, { SIZE: 37 });
  stgg_mergesel.field("din").connect(stgg_mergesel_din);
  stgg_mergesel.field("clk").connect(clk);
  stgg_mergesel_q.connect(stgg_mergesel.field("q"));
  stgg_mergesel.field("se").connect(se);
  stgg_mergesel.field("si").connect(stgg_mergesel_si);

  m.at(source, 197, () => clk.connect(rclk));
  m.at(source, 199, () => stb_rdata_ramc_buf.connect(stb_rdata_ramc));
  m.at(source, 215, () => byte7.connect(dcache_rdata_wb.bits(63, 56)));
  m.at(source, 216, () => byte6.connect(dcache_rdata_wb.bits(55, 48)));
  m.at(source, 217, () => byte5.connect(dcache_rdata_wb.bits(47, 40)));
  m.at(source, 218, () => byte4.connect(dcache_rdata_wb.bits(39, 32)));
  m.at(source, 219, () => byte3.connect(dcache_rdata_wb.bits(31, 24)));
  m.at(source, 220, () => byte2.connect(dcache_rdata_wb.bits(23, 16)));
  m.at(source, 221, () => byte1.connect(dcache_rdata_wb.bits(15, 8)));
  m.at(source, 222, () => byte0.connect(dcache_rdata_wb.bits(7, 0)));
  m.at(source, 225, () => sign_extend_g.connect(lsu_byp_byte_sign_extend));
  m.at(source, 228, () => dcache_rdata_wb_buf.connect(dcache_rdata_wb));
  m.at(source, 229, () => mbist_dcache_data_in.connect(m.cat(dcache_rdata_wb_buf, dcache_rparity_wb)));
  const merge0_sel_byte0_mxsel0_part = rst_tri_en.not();
  m.at(source, 240, () => merge0_sel_byte0_mxsel0.connect(merge0_sel_byte0.and(merge0_sel_byte0_mxsel0_part)));
  m.at(source, 241, () => merge0_sel_byte1_mxsel1.connect(merge0_sel_byte1.and(merge0_sel_byte0_mxsel0_part)));
  m.at(source, 242, () => merge0_sel_byte2_mxsel2.connect(merge0_sel_byte2.and(merge0_sel_byte0_mxsel0_part)));
  m.at(source, 243, () => merge0_sel_byte3_mxsel3.connect(merge0_sel_byte3.or(rst_tri_en)));
  m.at(source, 265, () => merge0_sel_byte4_mxsel0.connect(merge0_sel_byte4.and(merge0_sel_byte0_mxsel0_part)));
  m.at(source, 266, () => merge0_sel_byte5_mxsel1.connect(merge0_sel_byte5.and(merge0_sel_byte0_mxsel0_part)));
  m.at(source, 267, () => merge0_sel_byte6_mxsel2.connect(merge0_sel_byte6.and(merge0_sel_byte0_mxsel0_part)));
  m.at(source, 268, () => merge0_sel_byte7_mxsel3.connect(merge0_sel_byte7.or(rst_tri_en)));
  m.at(source, 301, () => merge1_sel_byte0_mxsel0.connect(merge1_sel_byte0.and(merge0_sel_byte0_mxsel0_part)));
  m.at(source, 302, () => merge1_sel_byte1_mxsel1.connect(merge1_sel_byte1.and(merge0_sel_byte0_mxsel0_part)));
  m.at(source, 303, () => merge1_sel_byte2_mxsel2.connect(merge1_sel_byte2.and(merge0_sel_byte0_mxsel0_part)));
  m.at(source, 304, () => merge1_sel_byte3_mxsel3.connect(merge1_sel_byte3.or(rst_tri_en)));
  m.at(source, 326, () => merge1_sel_byte4_mxsel0.connect(merge1_sel_byte4.and(merge0_sel_byte0_mxsel0_part)));
  m.at(source, 327, () => merge1_sel_byte5_mxsel1.connect(merge1_sel_byte5.and(merge0_sel_byte0_mxsel0_part)));
  m.at(source, 328, () => merge1_sel_byte6_mxsel2.connect(merge1_sel_byte6.and(merge0_sel_byte0_mxsel0_part)));
  m.at(source, 329, () => merge1_sel_byte7_mxsel3.connect(merge1_sel_byte7.or(rst_tri_en)));
  m.at(source, 379, () => merge2_sel_byte1_mxsel0.connect(merge2_sel_byte1.and(merge0_sel_byte0_mxsel0_part)));
  m.at(source, 380, () => merge2_sel_byte2_mxsel1.connect(merge2_sel_byte2.and(merge0_sel_byte0_mxsel0_part)));
  m.at(source, 381, () => merge2_sel_byte5_mxsel2.connect(merge2_sel_byte5.and(merge0_sel_byte0_mxsel0_part)));
  m.at(source, 382, () => merge2_sel_byte6_mxsel3.connect(merge2_sel_byte6.or(rst_tri_en)));
  m.at(source, 425, () => merge3_sel_byte0_mxsel0.connect(merge3_sel_byte0.and(merge0_sel_byte0_mxsel0_part)));
  m.at(source, 426, () => merge3_sel_byte3_mxsel1.connect(merge3_sel_byte3.and(merge0_sel_byte0_mxsel0_part)));
  m.at(source, 427, () => merge3_sel_byte4_mxsel2.connect(merge3_sel_byte4.and(merge0_sel_byte0_mxsel0_part)));
  m.at(source, 428, () => merge3_sel_byte7_mxsel3.connect(merge3_sel_byte7.or(rst_tri_en)));
  m.at(source, 577, () => ld_data_msb_w0_m.connect(dcache_rdata_msb_w0_m));
  m.at(source, 578, () => ld_data_msb_w1_m.connect(dcache_rdata_msb_w1_m));
  m.at(source, 579, () => ld_data_msb_w2_m.connect(dcache_rdata_msb_w2_m));
  m.at(source, 580, () => ld_data_msb_w3_m.connect(dcache_rdata_msb_w3_m));
  m.at(source, 610, () => cache_way_mx_sel.connect(m.mux(dcache_alt_mx_sel_g, dcache_alt_rsel_way_g, cache_way_hit_buf2)));
  const sign_bit_w0_g_part = morphed_addr_g.bits(7);
  const sign_bit_w0_g_part_1 = morphed_addr_g.bits(6);
  const sign_bit_w0_g_part_2 = morphed_addr_g.bits(5);
  const sign_bit_w0_g_part_3 = morphed_addr_g.bits(4);
  const sign_bit_w0_g_part_4 = morphed_addr_g.bits(3);
  const sign_bit_w0_g_part_5 = morphed_addr_g.bits(2);
  const sign_bit_w0_g_part_6 = morphed_addr_g.bits(1);
  const sign_bit_w0_g_part_7 = morphed_addr_g.bits(0);
  const sign_bit_w0_g_part_8 = sign_bit_w0_g_part_7.and(ld_data_msb_w0_g.bits(7)).or(sign_bit_w0_g_part_6.and(ld_data_msb_w0_g.bits(6)));
  const sign_bit_w0_g_part_9 = sign_bit_w0_g_part_8.or(sign_bit_w0_g_part_5.and(ld_data_msb_w0_g.bits(5)));
  const sign_bit_w0_g_part_10 = sign_bit_w0_g_part_9.or(sign_bit_w0_g_part_4.and(ld_data_msb_w0_g.bits(4)));
  const sign_bit_w0_g_part_11 = sign_bit_w0_g_part_10.or(sign_bit_w0_g_part_3.and(ld_data_msb_w0_g.bits(3)));
  const sign_bit_w0_g_part_12 = sign_bit_w0_g_part_11.or(sign_bit_w0_g_part_2.and(ld_data_msb_w0_g.bits(2)));
  const sign_bit_w0_g_part_13 = sign_bit_w0_g_part_12.or(sign_bit_w0_g_part_1.and(ld_data_msb_w0_g.bits(1)));
  m.at(source, 648, () => sign_bit_w0_g.connect(sign_bit_w0_g_part_13.or(sign_bit_w0_g_part.and(ld_data_msb_w0_g.bits(0)))));
  const sign_bit_w1_g_part = sign_bit_w0_g_part_7.and(ld_data_msb_w1_g.bits(7)).or(sign_bit_w0_g_part_6.and(ld_data_msb_w1_g.bits(6)));
  const sign_bit_w1_g_part_1 = sign_bit_w1_g_part.or(sign_bit_w0_g_part_5.and(ld_data_msb_w1_g.bits(5)));
  const sign_bit_w1_g_part_2 = sign_bit_w1_g_part_1.or(sign_bit_w0_g_part_4.and(ld_data_msb_w1_g.bits(4)));
  const sign_bit_w1_g_part_3 = sign_bit_w1_g_part_2.or(sign_bit_w0_g_part_3.and(ld_data_msb_w1_g.bits(3)));
  const sign_bit_w1_g_part_4 = sign_bit_w1_g_part_3.or(sign_bit_w0_g_part_2.and(ld_data_msb_w1_g.bits(2)));
  const sign_bit_w1_g_part_5 = sign_bit_w1_g_part_4.or(sign_bit_w0_g_part_1.and(ld_data_msb_w1_g.bits(1)));
  m.at(source, 658, () => sign_bit_w1_g.connect(sign_bit_w1_g_part_5.or(sign_bit_w0_g_part.and(ld_data_msb_w1_g.bits(0)))));
  const sign_bit_w2_g_part = sign_bit_w0_g_part_7.and(ld_data_msb_w2_g.bits(7)).or(sign_bit_w0_g_part_6.and(ld_data_msb_w2_g.bits(6)));
  const sign_bit_w2_g_part_1 = sign_bit_w2_g_part.or(sign_bit_w0_g_part_5.and(ld_data_msb_w2_g.bits(5)));
  const sign_bit_w2_g_part_2 = sign_bit_w2_g_part_1.or(sign_bit_w0_g_part_4.and(ld_data_msb_w2_g.bits(4)));
  const sign_bit_w2_g_part_3 = sign_bit_w2_g_part_2.or(sign_bit_w0_g_part_3.and(ld_data_msb_w2_g.bits(3)));
  const sign_bit_w2_g_part_4 = sign_bit_w2_g_part_3.or(sign_bit_w0_g_part_2.and(ld_data_msb_w2_g.bits(2)));
  const sign_bit_w2_g_part_5 = sign_bit_w2_g_part_4.or(sign_bit_w0_g_part_1.and(ld_data_msb_w2_g.bits(1)));
  m.at(source, 668, () => sign_bit_w2_g.connect(sign_bit_w2_g_part_5.or(sign_bit_w0_g_part.and(ld_data_msb_w2_g.bits(0)))));
  const sign_bit_w3_g_part = sign_bit_w0_g_part_7.and(ld_data_msb_w3_g.bits(7)).or(sign_bit_w0_g_part_6.and(ld_data_msb_w3_g.bits(6)));
  const sign_bit_w3_g_part_1 = sign_bit_w3_g_part.or(sign_bit_w0_g_part_5.and(ld_data_msb_w3_g.bits(5)));
  const sign_bit_w3_g_part_2 = sign_bit_w3_g_part_1.or(sign_bit_w0_g_part_4.and(ld_data_msb_w3_g.bits(4)));
  const sign_bit_w3_g_part_3 = sign_bit_w3_g_part_2.or(sign_bit_w0_g_part_3.and(ld_data_msb_w3_g.bits(3)));
  const sign_bit_w3_g_part_4 = sign_bit_w3_g_part_3.or(sign_bit_w0_g_part_2.and(ld_data_msb_w3_g.bits(2)));
  const sign_bit_w3_g_part_5 = sign_bit_w3_g_part_4.or(sign_bit_w0_g_part_1.and(ld_data_msb_w3_g.bits(1)));
  m.at(source, 678, () => sign_bit_w3_g.connect(sign_bit_w3_g_part_5.or(sign_bit_w0_g_part.and(ld_data_msb_w3_g.bits(0)))));
  const lsu_byp_byte_sign_extend_part = m.mux(cache_way_mx_sel.bits(3), lsu_byp_byte_sign_extend_w3, m.lit(0, 7));
  const lsu_byp_byte_sign_extend_part_1 = m.mux(cache_way_mx_sel.bits(2), lsu_byp_byte_sign_extend_w2, m.lit(0, 7));
  const lsu_byp_byte_sign_extend_part_2 = m.mux(cache_way_mx_sel.bits(1), lsu_byp_byte_sign_extend_w1, m.lit(0, 7));
  const lsu_byp_byte_sign_extend_part_3 = m.mux(cache_way_mx_sel.bits(0), lsu_byp_byte_sign_extend_w0, m.lit(0, 7));
  const lsu_byp_byte_sign_extend_part_4 = lsu_byp_byte_sign_extend_part_3.or(lsu_byp_byte_sign_extend_part_2);
  const lsu_byp_byte_sign_extend_part_5 = lsu_byp_byte_sign_extend_part_4.or(lsu_byp_byte_sign_extend_part_1);
  m.at(source, 890, () => lsu_byp_byte_sign_extend.connect(lsu_byp_byte_sign_extend_part_5.or(lsu_byp_byte_sign_extend_part)));
  m.at(source, 942, () => lsu_exu_dfill_data_w2.connect(align_byte));
  m.at(source, 943, () => lsu_ffu_ld_data.connect(align_byte));
  m.at(source, 254, () => align_byte0_1h.connect(align_byte0_1h_mx_dout));
  m.at(source, 279, () => align_byte0_2h.connect(align_byte0_2h_mx_dout));
  m.at(source, 315, () => align_byte1_1h.connect(align_byte1_1h_mx_dout));
  m.at(source, 340, () => align_byte1_2h.connect(align_byte1_2h_mx_dout));
  m.at(source, 393, () => align_byte2.connect(align_byte2_1st_mx_dout));
  m.at(source, 439, () => align_byte3.connect(align_byte3_1st_mx_dout));
  ld_data_msb_stgg_din.connect(m.cat(ld_data_msb_w0_m, ld_data_msb_w1_m, ld_data_msb_w2_m, ld_data_msb_w3_m));
  m.at(source, 584, () => ld_data_msb_w3_g.connect(ld_data_msb_stgg_q.bits(7, 0)));
  m.at(source, 584, () => ld_data_msb_w2_g.connect(ld_data_msb_stgg_q.bits(15, 8)));
  m.at(source, 584, () => ld_data_msb_w1_g.connect(ld_data_msb_stgg_q.bits(23, 16)));
  m.at(source, 584, () => ld_data_msb_w0_g.connect(ld_data_msb_stgg_q.bits(31, 24)));
  ld_data_msb_stgg_si.connect(m.lit(0, 32));
  dcache_alt_stgm_din.connect(m.cat(lsu_bist_rsel_way_e, dcache_alt_mx_sel_e));
  m.at(source, 594, () => dcache_alt_mx_sel_m.connect(dcache_alt_stgm_q.bits(0)));
  m.at(source, 594, () => dcache_alt_rsel_way_m.connect(dcache_alt_stgm_q.bits(4, 1)));
  dcache_alt_stgm_si.connect(m.lit(0, 5));
  dcache_alt_stgg_din.connect(m.cat(dcache_alt_rsel_way_m, dcache_alt_mx_sel_m));
  m.at(source, 604, () => dcache_alt_mx_sel_g.connect(dcache_alt_stgg_q.bits(0)));
  m.at(source, 604, () => dcache_alt_rsel_way_g.connect(dcache_alt_stgg_q.bits(4, 1)));
  dcache_alt_stgg_si.connect(m.lit(0, 5));
  ldst_size_stgg_din.connect(m.cat(signed_ldst_byte_m, signed_ldst_hw_m, signed_ldst_w_m));
  m.at(source, 632, () => signed_ldst_w_g.connect(ldst_size_stgg_q.bits(0)));
  m.at(source, 632, () => signed_ldst_hw_g.connect(ldst_size_stgg_q.bits(1)));
  m.at(source, 632, () => signed_ldst_byte_g.connect(ldst_size_stgg_q.bits(2)));
  ldst_size_stgg_si.connect(m.lit(0, 3));
  m.at(source, 641, () => morphed_addr_g.connect(stgg_morphadd_q));
  stgg_morphadd_si.connect(m.lit(0, 8));
  stgg_mergesel_din.connect(m.cat(
    merge7_sel_byte0_m, merge7_sel_byte7_m, merge6_sel_byte1_m, merge6_sel_byte6_m,
    merge5_sel_byte2_m, merge5_sel_byte5_m, merge4_sel_byte3_m, merge4_sel_byte4_m,
    merge3_sel_byte0_m, merge3_sel_byte3_m, merge3_sel_byte4_m, merge3_sel_byte7_default_m,
    merge3_sel_byte_m, merge2_sel_byte1_m, merge2_sel_byte2_m, merge2_sel_byte5_m,
    merge2_sel_byte6_default_m, merge2_sel_byte_m, merge0_sel_byte0_m, merge0_sel_byte1_m,
    merge0_sel_byte2_m, merge0_sel_byte3_default_m, merge0_sel_byte4_m, merge0_sel_byte5_m,
    merge0_sel_byte6_m, merge0_sel_byte7_default_m, merge1_sel_byte0_m, merge1_sel_byte1_m,
    merge1_sel_byte2_m, merge1_sel_byte3_default_m, merge1_sel_byte4_m, merge1_sel_byte5_m,
    merge1_sel_byte6_m, merge1_sel_byte7_default_m, merge0_sel_byte_1h_m,
    merge1_sel_byte_1h_m, merge1_sel_byte_2h_m
  ));
  m.at(source, 918, () => merge1_sel_byte_2h.connect(stgg_mergesel_q.bits(0)));
  m.at(source, 918, () => merge1_sel_byte_1h.connect(stgg_mergesel_q.bits(1)));
  m.at(source, 918, () => merge0_sel_byte_1h.connect(stgg_mergesel_q.bits(2)));
  m.at(source, 918, () => merge1_sel_byte7.connect(stgg_mergesel_q.bits(3)));
  m.at(source, 918, () => merge1_sel_byte6.connect(stgg_mergesel_q.bits(4)));
  m.at(source, 918, () => merge1_sel_byte5.connect(stgg_mergesel_q.bits(5)));
  m.at(source, 918, () => merge1_sel_byte4.connect(stgg_mergesel_q.bits(6)));
  m.at(source, 918, () => merge1_sel_byte3.connect(stgg_mergesel_q.bits(7)));
  m.at(source, 918, () => merge1_sel_byte2.connect(stgg_mergesel_q.bits(8)));
  m.at(source, 918, () => merge1_sel_byte1.connect(stgg_mergesel_q.bits(9)));
  m.at(source, 918, () => merge1_sel_byte0.connect(stgg_mergesel_q.bits(10)));
  m.at(source, 918, () => merge0_sel_byte7.connect(stgg_mergesel_q.bits(11)));
  m.at(source, 918, () => merge0_sel_byte6.connect(stgg_mergesel_q.bits(12)));
  m.at(source, 918, () => merge0_sel_byte5.connect(stgg_mergesel_q.bits(13)));
  m.at(source, 918, () => merge0_sel_byte4.connect(stgg_mergesel_q.bits(14)));
  m.at(source, 918, () => merge0_sel_byte3.connect(stgg_mergesel_q.bits(15)));
  m.at(source, 918, () => merge0_sel_byte2.connect(stgg_mergesel_q.bits(16)));
  m.at(source, 918, () => merge0_sel_byte1.connect(stgg_mergesel_q.bits(17)));
  m.at(source, 918, () => merge0_sel_byte0.connect(stgg_mergesel_q.bits(18)));
  m.at(source, 918, () => merge2_sel_byte.connect(stgg_mergesel_q.bits(19)));
  m.at(source, 918, () => merge2_sel_byte6.connect(stgg_mergesel_q.bits(20)));
  m.at(source, 918, () => merge2_sel_byte5.connect(stgg_mergesel_q.bits(21)));
  m.at(source, 918, () => merge2_sel_byte2.connect(stgg_mergesel_q.bits(22)));
  m.at(source, 918, () => merge2_sel_byte1.connect(stgg_mergesel_q.bits(23)));
  m.at(source, 918, () => merge3_sel_byte.connect(stgg_mergesel_q.bits(24)));
  m.at(source, 918, () => merge3_sel_byte7.connect(stgg_mergesel_q.bits(25)));
  m.at(source, 918, () => merge3_sel_byte4.connect(stgg_mergesel_q.bits(26)));
  m.at(source, 918, () => merge3_sel_byte3.connect(stgg_mergesel_q.bits(27)));
  m.at(source, 918, () => merge3_sel_byte0.connect(stgg_mergesel_q.bits(28)));
  m.at(source, 918, () => merge4_sel_byte4.connect(stgg_mergesel_q.bits(29)));
  m.at(source, 918, () => merge4_sel_byte3.connect(stgg_mergesel_q.bits(30)));
  m.at(source, 918, () => merge5_sel_byte5.connect(stgg_mergesel_q.bits(31)));
  m.at(source, 918, () => merge5_sel_byte2.connect(stgg_mergesel_q.bits(32)));
  m.at(source, 918, () => merge6_sel_byte6.connect(stgg_mergesel_q.bits(33)));
  m.at(source, 918, () => merge6_sel_byte1.connect(stgg_mergesel_q.bits(34)));
  m.at(source, 918, () => merge7_sel_byte7.connect(stgg_mergesel_q.bits(35)));
  m.at(source, 918, () => merge7_sel_byte0.connect(stgg_mergesel_q.bits(36)));
  stgg_mergesel_si.connect(m.lit(0, 37));
  align_byte_7_0.connect(m.mux(merge0_sel_byte_1h, align_byte0_1h, align_byte0_2h));
  const align_byte_15_8_part = m.mux(sign_extend_g.bits(0), m.lit(255, 8), m.lit(0, 8)).or(m.mux(merge1_sel_byte_1h, align_byte1_1h, m.lit(0, 8)));
  align_byte_15_8.connect(align_byte_15_8_part.or(m.mux(merge1_sel_byte_2h, align_byte1_2h, m.lit(0, 8))));
  align_byte_23_16.connect(m.mux(sign_extend_g.bits(1), m.lit(255, 8), m.lit(0, 8)).or(m.mux(merge2_sel_byte, align_byte2, m.lit(0, 8))));
  align_byte_31_24.connect(m.mux(sign_extend_g.bits(2), m.lit(255, 8), m.lit(0, 8)).or(m.mux(merge3_sel_byte, align_byte3, m.lit(0, 8))));
  const align_byte_39_32_part = m.mux(sign_extend_g.bits(3), m.lit(255, 8), m.lit(0, 8)).or(m.mux(merge4_sel_byte3, byte3, m.lit(0, 8)));
  align_byte_39_32.connect(align_byte_39_32_part.or(m.mux(merge4_sel_byte4, byte4, m.lit(0, 8))));
  const align_byte_47_40_part = m.mux(sign_extend_g.bits(4), m.lit(255, 8), m.lit(0, 8)).or(m.mux(merge5_sel_byte2, byte2, m.lit(0, 8)));
  align_byte_47_40.connect(align_byte_47_40_part.or(m.mux(merge5_sel_byte5, byte5, m.lit(0, 8))));
  const align_byte_55_48_part = m.mux(sign_extend_g.bits(5), m.lit(255, 8), m.lit(0, 8)).or(m.mux(merge6_sel_byte1, byte1, m.lit(0, 8)));
  align_byte_55_48.connect(align_byte_55_48_part.or(m.mux(merge6_sel_byte6, byte6, m.lit(0, 8))));
  const align_byte_63_56_part = m.mux(sign_extend_g.bits(6), m.lit(255, 8), m.lit(0, 8)).or(m.mux(merge7_sel_byte0, byte0, m.lit(0, 8)));
  align_byte_63_56.connect(align_byte_63_56_part.or(m.mux(merge7_sel_byte7, byte7, m.lit(0, 8))));
  m.at(source, 559, () => align_byte.connect(m.cat(
    align_byte_63_56, align_byte_55_48, align_byte_47_40, align_byte_39_32,
    align_byte_31_24, align_byte_23_16, align_byte_15_8, align_byte_7_0
  )));
  lsu_byp_byte_sign_extend_w0_0_0.connect(signed_ldst_byte_g.and(sign_bit_w0_g));
  lsu_byp_byte_sign_extend_w0_1_1.connect(signed_ldst_hw_g.and(sign_bit_w0_g));
  lsu_byp_byte_sign_extend_w0_2_2.connect(lsu_byp_byte_sign_extend_w0_1_1);
  lsu_byp_byte_sign_extend_w0_3_3.connect(signed_ldst_w_g.and(sign_bit_w0_g));
  lsu_byp_byte_sign_extend_w0_4_4.connect(lsu_byp_byte_sign_extend_w0_3_3);
  lsu_byp_byte_sign_extend_w0_5_5.connect(lsu_byp_byte_sign_extend_w0_3_3);
  lsu_byp_byte_sign_extend_w0_6_6.connect(lsu_byp_byte_sign_extend_w0_3_3);
  m.at(source, 745, () => lsu_byp_byte_sign_extend_w0.connect(m.cat(
    lsu_byp_byte_sign_extend_w0_6_6, lsu_byp_byte_sign_extend_w0_5_5,
    lsu_byp_byte_sign_extend_w0_4_4, lsu_byp_byte_sign_extend_w0_3_3,
    lsu_byp_byte_sign_extend_w0_2_2, lsu_byp_byte_sign_extend_w0_1_1,
    lsu_byp_byte_sign_extend_w0_0_0
  )));
  lsu_byp_byte_sign_extend_w1_0_0.connect(signed_ldst_byte_g.and(sign_bit_w1_g));
  lsu_byp_byte_sign_extend_w1_1_1.connect(signed_ldst_hw_g.and(sign_bit_w1_g));
  lsu_byp_byte_sign_extend_w1_2_2.connect(lsu_byp_byte_sign_extend_w1_1_1);
  lsu_byp_byte_sign_extend_w1_3_3.connect(signed_ldst_w_g.and(sign_bit_w1_g));
  lsu_byp_byte_sign_extend_w1_4_4.connect(lsu_byp_byte_sign_extend_w1_3_3);
  lsu_byp_byte_sign_extend_w1_5_5.connect(lsu_byp_byte_sign_extend_w1_3_3);
  lsu_byp_byte_sign_extend_w1_6_6.connect(lsu_byp_byte_sign_extend_w1_3_3);
  m.at(source, 786, () => lsu_byp_byte_sign_extend_w1.connect(m.cat(
    lsu_byp_byte_sign_extend_w1_6_6, lsu_byp_byte_sign_extend_w1_5_5,
    lsu_byp_byte_sign_extend_w1_4_4, lsu_byp_byte_sign_extend_w1_3_3,
    lsu_byp_byte_sign_extend_w1_2_2, lsu_byp_byte_sign_extend_w1_1_1,
    lsu_byp_byte_sign_extend_w1_0_0
  )));
  lsu_byp_byte_sign_extend_w2_0_0.connect(signed_ldst_byte_g.and(sign_bit_w2_g));
  lsu_byp_byte_sign_extend_w2_1_1.connect(signed_ldst_hw_g.and(sign_bit_w2_g));
  lsu_byp_byte_sign_extend_w2_2_2.connect(lsu_byp_byte_sign_extend_w2_1_1);
  lsu_byp_byte_sign_extend_w2_3_3.connect(signed_ldst_w_g.and(sign_bit_w2_g));
  lsu_byp_byte_sign_extend_w2_4_4.connect(lsu_byp_byte_sign_extend_w2_3_3);
  lsu_byp_byte_sign_extend_w2_5_5.connect(lsu_byp_byte_sign_extend_w2_3_3);
  lsu_byp_byte_sign_extend_w2_6_6.connect(lsu_byp_byte_sign_extend_w2_3_3);
  m.at(source, 827, () => lsu_byp_byte_sign_extend_w2.connect(m.cat(
    lsu_byp_byte_sign_extend_w2_6_6, lsu_byp_byte_sign_extend_w2_5_5,
    lsu_byp_byte_sign_extend_w2_4_4, lsu_byp_byte_sign_extend_w2_3_3,
    lsu_byp_byte_sign_extend_w2_2_2, lsu_byp_byte_sign_extend_w2_1_1,
    lsu_byp_byte_sign_extend_w2_0_0
  )));
  lsu_byp_byte_sign_extend_w3_0_0.connect(signed_ldst_byte_g.and(sign_bit_w3_g));
  lsu_byp_byte_sign_extend_w3_1_1.connect(signed_ldst_hw_g.and(sign_bit_w3_g));
  lsu_byp_byte_sign_extend_w3_2_2.connect(lsu_byp_byte_sign_extend_w3_1_1);
  lsu_byp_byte_sign_extend_w3_3_3.connect(signed_ldst_w_g.and(sign_bit_w3_g));
  lsu_byp_byte_sign_extend_w3_4_4.connect(lsu_byp_byte_sign_extend_w3_3_3);
  lsu_byp_byte_sign_extend_w3_5_5.connect(lsu_byp_byte_sign_extend_w3_3_3);
  lsu_byp_byte_sign_extend_w3_6_6.connect(lsu_byp_byte_sign_extend_w3_3_3);
  m.at(source, 868, () => lsu_byp_byte_sign_extend_w3.connect(m.cat(
    lsu_byp_byte_sign_extend_w3_6_6, lsu_byp_byte_sign_extend_w3_5_5,
    lsu_byp_byte_sign_extend_w3_4_4, lsu_byp_byte_sign_extend_w3_3_3,
    lsu_byp_byte_sign_extend_w3_2_2, lsu_byp_byte_sign_extend_w3_1_1,
    lsu_byp_byte_sign_extend_w3_0_0
  )));
  so.connect(m.lit(0, 1));
}));
