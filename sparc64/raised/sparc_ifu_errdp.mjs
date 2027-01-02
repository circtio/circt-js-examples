// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_ifu_errdp.v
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
// T1-CPU/ifu/sparc_ifu_errdp.v:32 (fixed configuration)
import { defineModule } from '@circt/circt';
import dff_s_58Module from './dff_s_58.mjs';
import dff_s_5Module from './dff_s_5.mjs';
import sparc_ifu_par32Module from './sparc_ifu_par32.mjs';
import dp_mux4dsModule from './dp_mux4ds.mjs';
import sparc_ifu_par34Module from './sparc_ifu_par34.mjs';
import sparc_ifu_par16Module from './sparc_ifu_par16.mjs';
import dp_mux2es_59Module from './dp_mux2es_59.mjs';
import dp_mux4ds_60Module from './dp_mux4ds_60.mjs';
import dp_mux3ds_20Module from './dp_mux3ds_20.mjs';
import dff_s_61Module from './dff_s_61.mjs';
import dff_s_25Module from './dff_s_25.mjs';
import dff_s_62Module from './dff_s_62.mjs';
import dff_s_63Module from './dff_s_63.mjs';
import dff_s_42Module from './dff_s_42.mjs';
import dff_s_11Module from './dff_s_11.mjs';
import dp_mux4ds_64Module from './dp_mux4ds_64.mjs';
import dp_mux2es_65Module from './dp_mux2es_65.mjs';
import dffr_s_66Module from './dffr_s_66.mjs';
import sinkModule from './sink.mjs';

const source = "T1-CPU/ifu/sparc_ifu_errdp.v";
export default defineModule("sparc_ifu_errdp", m => m.at(source, 32, () => {
  const so = m.output("so", 1);
  const ifu_lsu_ldxa_data_w2 = m.output("ifu_lsu_ldxa_data_w2", 64);
  const erb_dtu_imask = m.output("erb_dtu_imask", 39);
  const erd_erc_tlbt_pe_s1 = m.output("erd_erc_tlbt_pe_s1", 2);
  const erd_erc_tlbd_pe_s1 = m.output("erd_erc_tlbd_pe_s1", 2);
  const erd_erc_tagpe_s1 = m.output("erd_erc_tagpe_s1", 4);
  const erd_erc_nirpe_s1 = m.output("erd_erc_nirpe_s1", 1);
  const erd_erc_fetpe_s1 = m.output("erd_erc_fetpe_s1", 1);
  const erd_erc_tte_pgsz = m.output("erd_erc_tte_pgsz", 3);
  const rclk = m.input("rclk", 1);
  const se = m.input("se", 1);
  const si = m.input("si", 1);
  const erb_reset = m.input("erb_reset", 1);
  const itlb_rd_tte_data = m.input("itlb_rd_tte_data", 43);
  const itlb_rd_tte_tag = m.input("itlb_rd_tte_tag", 59);
  const itlb_ifq_paddr_s = m.input("itlb_ifq_paddr_s", 30);
  const wsel_fdp_fetdata_s1 = m.input("wsel_fdp_fetdata_s1", 34);
  const wsel_fdp_topdata_s1 = m.input("wsel_fdp_topdata_s1", 34);
  const wsel_erb_asidata_s = m.input("wsel_erb_asidata_s", 34);
  const ict_itlb_tags_f = m.input("ict_itlb_tags_f", 116);
  const icv_itlb_valid_f = m.input("icv_itlb_valid_f", 4);
  const lsu_ifu_err_addr = m.input("lsu_ifu_err_addr", 44);
  const spu_ifu_err_addr_w2 = m.input("spu_ifu_err_addr_w2", 36);
  const fdp_erb_pc_f = m.input("fdp_erb_pc_f", 48);
  const exu_ifu_err_reg_m = m.input("exu_ifu_err_reg_m", 8);
  const exu_ifu_err_synd_m = m.input("exu_ifu_err_synd_m", 8);
  const ffu_ifu_err_reg_w2 = m.input("ffu_ifu_err_reg_w2", 6);
  const ffu_ifu_err_synd_w2 = m.input("ffu_ifu_err_synd_w2", 14);
  const tlu_itlb_rw_index_g = m.input("tlu_itlb_rw_index_g", 6);
  const erc_erd_pgsz_b0 = m.input("erc_erd_pgsz_b0", 1);
  const erc_erd_pgsz_b1 = m.input("erc_erd_pgsz_b1", 1);
  const erc_erd_erren_asidata = m.input("erc_erd_erren_asidata", 2);
  const erc_erd_errstat_asidata = m.input("erc_erd_errstat_asidata", 23);
  const erc_erd_errinj_asidata = m.input("erc_erd_errinj_asidata", 32);
  const ifq_erb_asidata_i2 = m.input("ifq_erb_asidata_i2", 48);
  const ifq_erb_wrtag_f = m.input("ifq_erb_wrtag_f", 28);
  const ifq_erb_wrindex_f = m.input("ifq_erb_wrindex_f", 8);
  const erc_erd_asiway_s1_l = m.input("erc_erd_asiway_s1_l", 4);
  const fcl_erb_itlbrd_data_s = m.input("fcl_erb_itlbrd_data_s", 1);
  const erc_erd_ld_imask = m.input("erc_erd_ld_imask", 1);
  const erc_erd_asisrc_sel_icd_s_l = m.input("erc_erd_asisrc_sel_icd_s_l", 1);
  const erc_erd_asisrc_sel_misc_s_l = m.input("erc_erd_asisrc_sel_misc_s_l", 1);
  const erc_erd_asisrc_sel_err_s_l = m.input("erc_erd_asisrc_sel_err_s_l", 1);
  const erc_erd_asisrc_sel_itlb_s_l = m.input("erc_erd_asisrc_sel_itlb_s_l", 1);
  const erc_erd_errasi_sel_en_l = m.input("erc_erd_errasi_sel_en_l", 1);
  const erc_erd_errasi_sel_stat_l = m.input("erc_erd_errasi_sel_stat_l", 1);
  const erc_erd_errasi_sel_inj_l = m.input("erc_erd_errasi_sel_inj_l", 1);
  const erc_erd_errasi_sel_addr_l = m.input("erc_erd_errasi_sel_addr_l", 1);
  const erc_erd_miscasi_sel_ict_l = m.input("erc_erd_miscasi_sel_ict_l", 1);
  const erc_erd_miscasi_sel_imask_l = m.input("erc_erd_miscasi_sel_imask_l", 1);
  const erc_erd_miscasi_sel_other_l = m.input("erc_erd_miscasi_sel_other_l", 1);
  const erc_erd_asi_thr_l = m.input("erc_erd_asi_thr_l", 4);
  const erc_erd_eadr0_sel_irf_l = m.input("erc_erd_eadr0_sel_irf_l", 4);
  const erc_erd_eadr0_sel_itlb_l = m.input("erc_erd_eadr0_sel_itlb_l", 4);
  const erc_erd_eadr0_sel_frf_l = m.input("erc_erd_eadr0_sel_frf_l", 4);
  const erc_erd_eadr0_sel_lsu_l = m.input("erc_erd_eadr0_sel_lsu_l", 4);
  const erc_erd_eadr1_sel_pcd1_l = m.input("erc_erd_eadr1_sel_pcd1_l", 4);
  const erc_erd_eadr1_sel_l1pa_l = m.input("erc_erd_eadr1_sel_l1pa_l", 4);
  const erc_erd_eadr1_sel_l2pa_l = m.input("erc_erd_eadr1_sel_l2pa_l", 4);
  const erc_erd_eadr1_sel_other_l = m.input("erc_erd_eadr1_sel_other_l", 4);
  const erc_erd_eadr2_sel_mx1_l = m.input("erc_erd_eadr2_sel_mx1_l", 4);
  const erc_erd_eadr2_sel_wrt_l = m.input("erc_erd_eadr2_sel_wrt_l", 4);
  const erc_erd_eadr2_sel_mx0_l = m.input("erc_erd_eadr2_sel_mx0_l", 4);
  const erc_erd_eadr2_sel_old_l = m.input("erc_erd_eadr2_sel_old_l", 4);

  const lsu_err_addr = m.wire("lsu_err_addr", 44);
  const ictags_s1 = m.wire("ictags_s1", 116);
  const icv_data_s1 = m.wire("icv_data_s1", 4);
  const tag_asi_data = m.wire("tag_asi_data", 32);
  const t0_eadr_mx0_out = m.wire("t0_eadr_mx0_out", 44);
  const t1_eadr_mx0_out = m.wire("t1_eadr_mx0_out", 44);
  const t2_eadr_mx0_out = m.wire("t2_eadr_mx0_out", 44);
  const t3_eadr_mx0_out = m.wire("t3_eadr_mx0_out", 44);
  const t0_eadr_mx1_out = m.wire("t0_eadr_mx1_out", 44);
  const t1_eadr_mx1_out = m.wire("t1_eadr_mx1_out", 44);
  const t2_eadr_mx1_out = m.wire("t2_eadr_mx1_out", 44);
  const t3_eadr_mx1_out = m.wire("t3_eadr_mx1_out", 44);
  const t0_err_addr_nxt = m.wire("t0_err_addr_nxt", 44);
  const t0_err_addr = m.wire("t0_err_addr", 44);
  const t1_err_addr_nxt = m.wire("t1_err_addr_nxt", 44);
  const t1_err_addr = m.wire("t1_err_addr", 44);
  const t2_err_addr_nxt = m.wire("t2_err_addr_nxt", 44);
  const t2_err_addr = m.wire("t2_err_addr", 44);
  const t3_err_addr_nxt = m.wire("t3_err_addr_nxt", 44);
  const t3_err_addr = m.wire("t3_err_addr", 44);
  const err_addr_asidata = m.wire("err_addr_asidata", 44);
  const formatted_tte_data = m.wire("formatted_tte_data", 64);
  const formatted_tte_tag = m.wire("formatted_tte_tag", 64);
  const tlb_asi_data = m.wire("tlb_asi_data", 64);
  const misc_asi_data = m.wire("misc_asi_data", 64);
  const err_asi_data = m.wire("err_asi_data", 64);
  const ldxa_data_s = m.wire("ldxa_data_s", 64);
  const ldxa_data_d = m.wire("ldxa_data_d", 64);
  const paddr_s1 = m.wire("paddr_s1", 36);
  const paddr_d1 = m.wire("paddr_d1", 36);
  const ifet_addr_f = m.wire("ifet_addr_f", 36);
  const pc_s1 = m.wire("pc_s1", 48);
  const pc_d1 = m.wire("pc_d1", 44);
  const irfaddr_w = m.wire("irfaddr_w", 8);
  const irfsynd_w = m.wire("irfsynd_w", 8);
  const irfaddr_4_w = m.wire("irfaddr_4_w", 1);
  const itlb_asi_index = m.wire("itlb_asi_index", 6);
  const imask_next = m.wire("imask_next", 39);
  const clk = m.wire("clk", 1);
  const tags_reg_si = m.wire("tags_reg_si", 116);
  const vbits_reg_si = m.wire("vbits_reg_si", 4);
  const tag_par0_out = m.wire("tag_par0_out", 1);
  const tag_par0_in = m.wire("tag_par0_in", 32);
  const tag_par1_out = m.wire("tag_par1_out", 1);
  const tag_par1_in = m.wire("tag_par1_in", 32);
  const tag_par2_out = m.wire("tag_par2_out", 1);
  const tag_par2_in = m.wire("tag_par2_in", 32);
  const tag_par3_out = m.wire("tag_par3_out", 1);
  const tag_par3_in = m.wire("tag_par3_in", 32);
  const asitag_mux_dout = m.wire("asitag_mux_dout", 32);
  const asitag_mux_in0 = m.wire("asitag_mux_in0", 32);
  const asitag_mux_in1 = m.wire("asitag_mux_in1", 32);
  const asitag_mux_in2 = m.wire("asitag_mux_in2", 32);
  const asitag_mux_in3 = m.wire("asitag_mux_in3", 32);
  const asitag_mux_sel0_l = m.wire("asitag_mux_sel0_l", 1);
  const asitag_mux_sel1_l = m.wire("asitag_mux_sel1_l", 1);
  const asitag_mux_sel2_l = m.wire("asitag_mux_sel2_l", 1);
  const asitag_mux_sel3_l = m.wire("asitag_mux_sel3_l", 1);
  const tt_tag_par0_out = m.wire("tt_tag_par0_out", 1);
  const tt_tag_par0_in = m.wire("tt_tag_par0_in", 32);
  const tt_tag_par1_out = m.wire("tt_tag_par1_out", 1);
  const tt_tag_par1_in = m.wire("tt_tag_par1_in", 32);
  const tt_data_par0_out = m.wire("tt_data_par0_out", 1);
  const tt_data_par0_in = m.wire("tt_data_par0_in", 32);
  const tt_data_par1_out = m.wire("tt_data_par1_out", 1);
  const tt_data_par1_in = m.wire("tt_data_par1_in", 16);
  const itlbrd_mux_dout = m.wire("itlbrd_mux_dout", 64);
  const err_mux_dout = m.wire("err_mux_dout", 64);
  const err_mux_in0 = m.wire("err_mux_in0", 64);
  const err_mux_in1 = m.wire("err_mux_in1", 64);
  const err_mux_in2 = m.wire("err_mux_in2", 64);
  const err_mux_in3 = m.wire("err_mux_in3", 64);
  const misc_asi_mux_dout = m.wire("misc_asi_mux_dout", 64);
  const misc_asi_mux_in0 = m.wire("misc_asi_mux_in0", 64);
  const misc_asi_mux_in1 = m.wire("misc_asi_mux_in1", 64);
  const misc_asi_mux_in2 = m.wire("misc_asi_mux_in2", 64);
  const final_asi_mux_in3 = m.wire("final_asi_mux_in3", 64);
  const ldxa_reg_si = m.wire("ldxa_reg_si", 64);
  const pcs1_reg_q = m.wire("pcs1_reg_q", 48);
  const pcs1_reg_si = m.wire("pcs1_reg_si", 48);
  const padd_reg_q = m.wire("padd_reg_q", 36);
  const padd_reg_si = m.wire("padd_reg_si", 36);
  const pcd1_reg_din = m.wire("pcd1_reg_din", 44);
  const pcd1_reg_q = m.wire("pcd1_reg_q", 44);
  const pcd1_reg_si = m.wire("pcd1_reg_si", 44);
  const irf_reg_din = m.wire("irf_reg_din", 16);
  const irf_reg_q = m.wire("irf_reg_q", 16);
  const irf_reg_si = m.wire("irf_reg_si", 16);
  const itlbidx_reg_si = m.wire("itlbidx_reg_si", 6);
  const lsadr_reg_si = m.wire("lsadr_reg_si", 44);
  const t0_eadr_mx0_in0 = m.wire("t0_eadr_mx0_in0", 44);
  const t0_eadr_mx0_in1 = m.wire("t0_eadr_mx0_in1", 44);
  const t0_eadr_mx0_in2 = m.wire("t0_eadr_mx0_in2", 44);
  const t0_eadr_mx0_sel0_l = m.wire("t0_eadr_mx0_sel0_l", 1);
  const t0_eadr_mx0_sel1_l = m.wire("t0_eadr_mx0_sel1_l", 1);
  const t0_eadr_mx0_sel2_l = m.wire("t0_eadr_mx0_sel2_l", 1);
  const t0_eadr_mx0_sel3_l = m.wire("t0_eadr_mx0_sel3_l", 1);
  const t0_eadr_mx1_in1 = m.wire("t0_eadr_mx1_in1", 44);
  const t0_eadr_mx1_in2 = m.wire("t0_eadr_mx1_in2", 44);
  const t0_eadr_mx1_in3 = m.wire("t0_eadr_mx1_in3", 44);
  const t0_eadr_mx1_sel0_l = m.wire("t0_eadr_mx1_sel0_l", 1);
  const t0_eadr_mx1_sel1_l = m.wire("t0_eadr_mx1_sel1_l", 1);
  const t0_eadr_mx1_sel2_l = m.wire("t0_eadr_mx1_sel2_l", 1);
  const t0_eadr_mx1_sel3_l = m.wire("t0_eadr_mx1_sel3_l", 1);
  const t0_eadr_mx2_in2 = m.wire("t0_eadr_mx2_in2", 44);
  const t0_eadr_mx2_sel0_l = m.wire("t0_eadr_mx2_sel0_l", 1);
  const t0_eadr_mx2_sel1_l = m.wire("t0_eadr_mx2_sel1_l", 1);
  const t0_eadr_mx2_sel2_l = m.wire("t0_eadr_mx2_sel2_l", 1);
  const t0_eadr_mx2_sel3_l = m.wire("t0_eadr_mx2_sel3_l", 1);
  const t0_eadr_reg_si = m.wire("t0_eadr_reg_si", 44);
  const t1_eadr_mx0_in0 = m.wire("t1_eadr_mx0_in0", 44);
  const t1_eadr_mx0_in1 = m.wire("t1_eadr_mx0_in1", 44);
  const t1_eadr_mx0_in2 = m.wire("t1_eadr_mx0_in2", 44);
  const t1_eadr_mx0_sel0_l = m.wire("t1_eadr_mx0_sel0_l", 1);
  const t1_eadr_mx0_sel1_l = m.wire("t1_eadr_mx0_sel1_l", 1);
  const t1_eadr_mx0_sel2_l = m.wire("t1_eadr_mx0_sel2_l", 1);
  const t1_eadr_mx0_sel3_l = m.wire("t1_eadr_mx0_sel3_l", 1);
  const t1_eadr_mx1_in1 = m.wire("t1_eadr_mx1_in1", 44);
  const t1_eadr_mx1_in2 = m.wire("t1_eadr_mx1_in2", 44);
  const t1_eadr_mx1_in3 = m.wire("t1_eadr_mx1_in3", 44);
  const t1_eadr_mx1_sel0_l = m.wire("t1_eadr_mx1_sel0_l", 1);
  const t1_eadr_mx1_sel1_l = m.wire("t1_eadr_mx1_sel1_l", 1);
  const t1_eadr_mx1_sel2_l = m.wire("t1_eadr_mx1_sel2_l", 1);
  const t1_eadr_mx1_sel3_l = m.wire("t1_eadr_mx1_sel3_l", 1);
  const t1_eadr_mx2_in2 = m.wire("t1_eadr_mx2_in2", 44);
  const t1_eadr_mx2_sel0_l = m.wire("t1_eadr_mx2_sel0_l", 1);
  const t1_eadr_mx2_sel1_l = m.wire("t1_eadr_mx2_sel1_l", 1);
  const t1_eadr_mx2_sel2_l = m.wire("t1_eadr_mx2_sel2_l", 1);
  const t1_eadr_mx2_sel3_l = m.wire("t1_eadr_mx2_sel3_l", 1);
  const t1_eadr_reg_si = m.wire("t1_eadr_reg_si", 44);
  const t2_eadr_mx0_in0 = m.wire("t2_eadr_mx0_in0", 44);
  const t2_eadr_mx0_in1 = m.wire("t2_eadr_mx0_in1", 44);
  const t2_eadr_mx0_in2 = m.wire("t2_eadr_mx0_in2", 44);
  const t2_eadr_mx0_sel0_l = m.wire("t2_eadr_mx0_sel0_l", 1);
  const t2_eadr_mx0_sel1_l = m.wire("t2_eadr_mx0_sel1_l", 1);
  const t2_eadr_mx0_sel2_l = m.wire("t2_eadr_mx0_sel2_l", 1);
  const t2_eadr_mx0_sel3_l = m.wire("t2_eadr_mx0_sel3_l", 1);
  const t2_eadr_mx1_in1 = m.wire("t2_eadr_mx1_in1", 44);
  const t2_eadr_mx1_in2 = m.wire("t2_eadr_mx1_in2", 44);
  const t2_eadr_mx1_in3 = m.wire("t2_eadr_mx1_in3", 44);
  const t2_eadr_mx1_sel0_l = m.wire("t2_eadr_mx1_sel0_l", 1);
  const t2_eadr_mx1_sel1_l = m.wire("t2_eadr_mx1_sel1_l", 1);
  const t2_eadr_mx1_sel2_l = m.wire("t2_eadr_mx1_sel2_l", 1);
  const t2_eadr_mx1_sel3_l = m.wire("t2_eadr_mx1_sel3_l", 1);
  const t2_eadr_mx2_in2 = m.wire("t2_eadr_mx2_in2", 44);
  const t2_eadr_mx2_sel0_l = m.wire("t2_eadr_mx2_sel0_l", 1);
  const t2_eadr_mx2_sel1_l = m.wire("t2_eadr_mx2_sel1_l", 1);
  const t2_eadr_mx2_sel2_l = m.wire("t2_eadr_mx2_sel2_l", 1);
  const t2_eadr_mx2_sel3_l = m.wire("t2_eadr_mx2_sel3_l", 1);
  const t2_eadr_reg_si = m.wire("t2_eadr_reg_si", 44);
  const t3_eadr_mx0_in0 = m.wire("t3_eadr_mx0_in0", 44);
  const t3_eadr_mx0_in1 = m.wire("t3_eadr_mx0_in1", 44);
  const t3_eadr_mx0_in2 = m.wire("t3_eadr_mx0_in2", 44);
  const t3_eadr_mx0_sel0_l = m.wire("t3_eadr_mx0_sel0_l", 1);
  const t3_eadr_mx0_sel1_l = m.wire("t3_eadr_mx0_sel1_l", 1);
  const t3_eadr_mx0_sel2_l = m.wire("t3_eadr_mx0_sel2_l", 1);
  const t3_eadr_mx0_sel3_l = m.wire("t3_eadr_mx0_sel3_l", 1);
  const t3_eadr_mx1_in1 = m.wire("t3_eadr_mx1_in1", 44);
  const t3_eadr_mx1_in2 = m.wire("t3_eadr_mx1_in2", 44);
  const t3_eadr_mx1_in3 = m.wire("t3_eadr_mx1_in3", 44);
  const t3_eadr_mx1_sel0_l = m.wire("t3_eadr_mx1_sel0_l", 1);
  const t3_eadr_mx1_sel1_l = m.wire("t3_eadr_mx1_sel1_l", 1);
  const t3_eadr_mx1_sel2_l = m.wire("t3_eadr_mx1_sel2_l", 1);
  const t3_eadr_mx1_sel3_l = m.wire("t3_eadr_mx1_sel3_l", 1);
  const t3_eadr_mx2_in2 = m.wire("t3_eadr_mx2_in2", 44);
  const t3_eadr_mx2_sel0_l = m.wire("t3_eadr_mx2_sel0_l", 1);
  const t3_eadr_mx2_sel1_l = m.wire("t3_eadr_mx2_sel1_l", 1);
  const t3_eadr_mx2_sel2_l = m.wire("t3_eadr_mx2_sel2_l", 1);
  const t3_eadr_mx2_sel3_l = m.wire("t3_eadr_mx2_sel3_l", 1);
  const t3_eadr_reg_si = m.wire("t3_eadr_reg_si", 44);
  const asi_eadr_mx_sel0_l = m.wire("asi_eadr_mx_sel0_l", 1);
  const asi_eadr_mx_sel1_l = m.wire("asi_eadr_mx_sel1_l", 1);
  const asi_eadr_mx_sel2_l = m.wire("asi_eadr_mx_sel2_l", 1);
  const asi_eadr_mx_sel3_l = m.wire("asi_eadr_mx_sel3_l", 1);
  const imask_en_mux_in1 = m.wire("imask_en_mux_in1", 39);
  const imask_reg_si = m.wire("imask_reg_si", 39);
  const s0_in = m.wire("s0_in", 4);
  const paddr_s1_5_0 = m.wire("paddr_s1_5_0", 6);
  const irfaddr_w_3_0 = m.wire("irfaddr_w_3_0", 4);
  const irfaddr_w_4_4 = m.wire("irfaddr_w_4_4", 1);
  const irfaddr_w_7_5 = m.wire("irfaddr_w_7_5", 3);

  const tags_reg = m.instance("tags_reg", dff_s_58Module, { SIZE: 116 });
  tags_reg.field("din").connect(ict_itlb_tags_f);
  tags_reg.field("clk").connect(clk);
  ictags_s1.connect(tags_reg.field("q"));
  tags_reg.field("se").connect(se);
  tags_reg.field("si").connect(tags_reg_si);

  const vbits_reg = m.instance("vbits_reg", dff_s_5Module, { SIZE: 4 });
  vbits_reg.field("din").connect(icv_itlb_valid_f);
  vbits_reg.field("clk").connect(clk);
  icv_data_s1.connect(vbits_reg.field("q"));
  vbits_reg.field("se").connect(se);
  vbits_reg.field("si").connect(vbits_reg_si);

  const tag_par0 = m.instance("tag_par0", sparc_ifu_par32Module);
  tag_par0_out.connect(tag_par0.field("out"));
  tag_par0.field("in").connect(tag_par0_in);

  const tag_par1 = m.instance("tag_par1", sparc_ifu_par32Module);
  tag_par1_out.connect(tag_par1.field("out"));
  tag_par1.field("in").connect(tag_par1_in);

  const tag_par2 = m.instance("tag_par2", sparc_ifu_par32Module);
  tag_par2_out.connect(tag_par2.field("out"));
  tag_par2.field("in").connect(tag_par2_in);

  const tag_par3 = m.instance("tag_par3", sparc_ifu_par32Module);
  tag_par3_out.connect(tag_par3.field("out"));
  tag_par3.field("in").connect(tag_par3_in);

  const asitag_mux = m.instance("asitag_mux", dp_mux4dsModule, { SIZE: 32 });
  asitag_mux_dout.connect(asitag_mux.field("dout"));
  asitag_mux.field("in0").connect(asitag_mux_in0);
  asitag_mux.field("in1").connect(asitag_mux_in1);
  asitag_mux.field("in2").connect(asitag_mux_in2);
  asitag_mux.field("in3").connect(asitag_mux_in3);
  asitag_mux.field("sel0_l").connect(asitag_mux_sel0_l);
  asitag_mux.field("sel1_l").connect(asitag_mux_sel1_l);
  asitag_mux.field("sel2_l").connect(asitag_mux_sel2_l);
  asitag_mux.field("sel3_l").connect(asitag_mux_sel3_l);

  const nir_par = m.instance("nir_par", sparc_ifu_par34Module);
  erd_erc_nirpe_s1.connect(nir_par.field("out"));
  nir_par.field("in").connect(wsel_fdp_topdata_s1);

  const inst_par = m.instance("inst_par", sparc_ifu_par34Module);
  erd_erc_fetpe_s1.connect(inst_par.field("out"));
  inst_par.field("in").connect(wsel_fdp_fetdata_s1);

  const tt_tag_par0 = m.instance("tt_tag_par0", sparc_ifu_par32Module);
  tt_tag_par0_out.connect(tt_tag_par0.field("out"));
  tt_tag_par0.field("in").connect(tt_tag_par0_in);

  const tt_tag_par1 = m.instance("tt_tag_par1", sparc_ifu_par32Module);
  tt_tag_par1_out.connect(tt_tag_par1.field("out"));
  tt_tag_par1.field("in").connect(tt_tag_par1_in);

  const tt_data_par0 = m.instance("tt_data_par0", sparc_ifu_par32Module);
  tt_data_par0_out.connect(tt_data_par0.field("out"));
  tt_data_par0.field("in").connect(tt_data_par0_in);

  const tt_data_par1 = m.instance("tt_data_par1", sparc_ifu_par16Module);
  tt_data_par1_out.connect(tt_data_par1.field("out"));
  tt_data_par1.field("in").connect(tt_data_par1_in);

  const itlbrd_mux = m.instance("itlbrd_mux", dp_mux2es_59Module, { SIZE: 64 });
  itlbrd_mux_dout.connect(itlbrd_mux.field("dout"));
  itlbrd_mux.field("in0").connect(formatted_tte_tag);
  itlbrd_mux.field("in1").connect(formatted_tte_data);
  itlbrd_mux.field("sel").connect(fcl_erb_itlbrd_data_s);

  const err_mux = m.instance("err_mux", dp_mux4ds_60Module, { SIZE: 64 });
  err_mux_dout.connect(err_mux.field("dout"));
  err_mux.field("in0").connect(err_mux_in0);
  err_mux.field("in1").connect(err_mux_in1);
  err_mux.field("in2").connect(err_mux_in2);
  err_mux.field("in3").connect(err_mux_in3);
  err_mux.field("sel0_l").connect(erc_erd_errasi_sel_en_l);
  err_mux.field("sel1_l").connect(erc_erd_errasi_sel_stat_l);
  err_mux.field("sel2_l").connect(erc_erd_errasi_sel_inj_l);
  err_mux.field("sel3_l").connect(erc_erd_errasi_sel_addr_l);

  const misc_asi_mux = m.instance("misc_asi_mux", dp_mux3ds_20Module, { SIZE: 64 });
  misc_asi_mux_dout.connect(misc_asi_mux.field("dout"));
  misc_asi_mux.field("in0").connect(misc_asi_mux_in0);
  misc_asi_mux.field("in1").connect(misc_asi_mux_in1);
  misc_asi_mux.field("in2").connect(misc_asi_mux_in2);
  misc_asi_mux.field("sel0_l").connect(erc_erd_miscasi_sel_ict_l);
  misc_asi_mux.field("sel1_l").connect(erc_erd_miscasi_sel_imask_l);
  misc_asi_mux.field("sel2_l").connect(erc_erd_miscasi_sel_other_l);

  const final_asi_mux = m.instance("final_asi_mux", dp_mux4ds_60Module, { SIZE: 64 });
  ldxa_data_s.connect(final_asi_mux.field("dout"));
  final_asi_mux.field("in0").connect(tlb_asi_data);
  final_asi_mux.field("in1").connect(err_asi_data);
  final_asi_mux.field("in2").connect(misc_asi_data);
  final_asi_mux.field("in3").connect(final_asi_mux_in3);
  final_asi_mux.field("sel0_l").connect(erc_erd_asisrc_sel_itlb_s_l);
  final_asi_mux.field("sel1_l").connect(erc_erd_asisrc_sel_err_s_l);
  final_asi_mux.field("sel2_l").connect(erc_erd_asisrc_sel_misc_s_l);
  final_asi_mux.field("sel3_l").connect(erc_erd_asisrc_sel_icd_s_l);

  const ldxa_reg = m.instance("ldxa_reg", dff_s_61Module, { SIZE: 64 });
  ldxa_reg.field("din").connect(ldxa_data_s);
  ldxa_reg.field("clk").connect(clk);
  ldxa_data_d.connect(ldxa_reg.field("q"));
  ldxa_reg.field("se").connect(se);
  ldxa_reg.field("si").connect(ldxa_reg_si);

  const pcs1_reg = m.instance("pcs1_reg", dff_s_25Module, { SIZE: 48 });
  pcs1_reg.field("din").connect(fdp_erb_pc_f);
  pcs1_reg.field("clk").connect(clk);
  pcs1_reg_q.connect(pcs1_reg.field("q"));
  pcs1_reg.field("se").connect(se);
  pcs1_reg.field("si").connect(pcs1_reg_si);

  const padd_reg = m.instance("padd_reg", dff_s_62Module, { SIZE: 36 });
  padd_reg.field("din").connect(paddr_s1);
  padd_reg.field("clk").connect(clk);
  padd_reg_q.connect(padd_reg.field("q"));
  padd_reg.field("se").connect(se);
  padd_reg.field("si").connect(padd_reg_si);

  const pcd1_reg = m.instance("pcd1_reg", dff_s_63Module, { SIZE: 44 });
  pcd1_reg.field("din").connect(pcd1_reg_din);
  pcd1_reg.field("clk").connect(clk);
  pcd1_reg_q.connect(pcd1_reg.field("q"));
  pcd1_reg.field("se").connect(se);
  pcd1_reg.field("si").connect(pcd1_reg_si);

  const irf_reg = m.instance("irf_reg", dff_s_42Module, { SIZE: 16 });
  irf_reg.field("din").connect(irf_reg_din);
  irf_reg.field("clk").connect(clk);
  irf_reg_q.connect(irf_reg.field("q"));
  irf_reg.field("se").connect(se);
  irf_reg.field("si").connect(irf_reg_si);

  const itlbidx_reg = m.instance("itlbidx_reg", dff_s_11Module, { SIZE: 6 });
  itlbidx_reg.field("din").connect(tlu_itlb_rw_index_g);
  itlbidx_reg.field("clk").connect(clk);
  itlb_asi_index.connect(itlbidx_reg.field("q"));
  itlbidx_reg.field("se").connect(se);
  itlbidx_reg.field("si").connect(itlbidx_reg_si);

  const lsadr_reg = m.instance("lsadr_reg", dff_s_63Module, { SIZE: 44 });
  lsadr_reg.field("din").connect(lsu_ifu_err_addr);
  lsadr_reg.field("clk").connect(clk);
  lsu_err_addr.connect(lsadr_reg.field("q"));
  lsadr_reg.field("se").connect(se);
  lsadr_reg.field("si").connect(lsadr_reg_si);

  const t0_eadr_mx0 = m.instance("t0_eadr_mx0", dp_mux4ds_64Module, { SIZE: 44 });
  t0_eadr_mx0_out.connect(t0_eadr_mx0.field("dout"));
  t0_eadr_mx0.field("in0").connect(t0_eadr_mx0_in0);
  t0_eadr_mx0.field("in1").connect(t0_eadr_mx0_in1);
  t0_eadr_mx0.field("in2").connect(t0_eadr_mx0_in2);
  t0_eadr_mx0.field("in3").connect(lsu_err_addr);
  t0_eadr_mx0.field("sel0_l").connect(t0_eadr_mx0_sel0_l);
  t0_eadr_mx0.field("sel1_l").connect(t0_eadr_mx0_sel1_l);
  t0_eadr_mx0.field("sel2_l").connect(t0_eadr_mx0_sel2_l);
  t0_eadr_mx0.field("sel3_l").connect(t0_eadr_mx0_sel3_l);

  const t0_eadr_mx1 = m.instance("t0_eadr_mx1", dp_mux4ds_64Module, { SIZE: 44 });
  t0_eadr_mx1_out.connect(t0_eadr_mx1.field("dout"));
  t0_eadr_mx1.field("in0").connect(pc_d1);
  t0_eadr_mx1.field("in1").connect(t0_eadr_mx1_in1);
  t0_eadr_mx1.field("in2").connect(t0_eadr_mx1_in2);
  t0_eadr_mx1.field("in3").connect(t0_eadr_mx1_in3);
  t0_eadr_mx1.field("sel0_l").connect(t0_eadr_mx1_sel0_l);
  t0_eadr_mx1.field("sel1_l").connect(t0_eadr_mx1_sel1_l);
  t0_eadr_mx1.field("sel2_l").connect(t0_eadr_mx1_sel2_l);
  t0_eadr_mx1.field("sel3_l").connect(t0_eadr_mx1_sel3_l);

  const t0_eadr_mx2 = m.instance("t0_eadr_mx2", dp_mux4ds_64Module, { SIZE: 44 });
  t0_err_addr_nxt.connect(t0_eadr_mx2.field("dout"));
  t0_eadr_mx2.field("in0").connect(t0_eadr_mx0_out);
  t0_eadr_mx2.field("in1").connect(t0_eadr_mx1_out);
  t0_eadr_mx2.field("in2").connect(t0_eadr_mx2_in2);
  t0_eadr_mx2.field("in3").connect(t0_err_addr);
  t0_eadr_mx2.field("sel0_l").connect(t0_eadr_mx2_sel0_l);
  t0_eadr_mx2.field("sel1_l").connect(t0_eadr_mx2_sel1_l);
  t0_eadr_mx2.field("sel2_l").connect(t0_eadr_mx2_sel2_l);
  t0_eadr_mx2.field("sel3_l").connect(t0_eadr_mx2_sel3_l);

  const t0_eadr_reg = m.instance("t0_eadr_reg", dff_s_63Module, { SIZE: 44 });
  t0_eadr_reg.field("din").connect(t0_err_addr_nxt);
  t0_eadr_reg.field("clk").connect(clk);
  t0_err_addr.connect(t0_eadr_reg.field("q"));
  t0_eadr_reg.field("se").connect(se);
  t0_eadr_reg.field("si").connect(t0_eadr_reg_si);

  const t1_eadr_mx0 = m.instance("t1_eadr_mx0", dp_mux4ds_64Module, { SIZE: 44 });
  t1_eadr_mx0_out.connect(t1_eadr_mx0.field("dout"));
  t1_eadr_mx0.field("in0").connect(t1_eadr_mx0_in0);
  t1_eadr_mx0.field("in1").connect(t1_eadr_mx0_in1);
  t1_eadr_mx0.field("in2").connect(t1_eadr_mx0_in2);
  t1_eadr_mx0.field("in3").connect(lsu_err_addr);
  t1_eadr_mx0.field("sel0_l").connect(t1_eadr_mx0_sel0_l);
  t1_eadr_mx0.field("sel1_l").connect(t1_eadr_mx0_sel1_l);
  t1_eadr_mx0.field("sel2_l").connect(t1_eadr_mx0_sel2_l);
  t1_eadr_mx0.field("sel3_l").connect(t1_eadr_mx0_sel3_l);

  const t1_eadr_mx1 = m.instance("t1_eadr_mx1", dp_mux4ds_64Module, { SIZE: 44 });
  t1_eadr_mx1_out.connect(t1_eadr_mx1.field("dout"));
  t1_eadr_mx1.field("in0").connect(pc_d1);
  t1_eadr_mx1.field("in1").connect(t1_eadr_mx1_in1);
  t1_eadr_mx1.field("in2").connect(t1_eadr_mx1_in2);
  t1_eadr_mx1.field("in3").connect(t1_eadr_mx1_in3);
  t1_eadr_mx1.field("sel0_l").connect(t1_eadr_mx1_sel0_l);
  t1_eadr_mx1.field("sel1_l").connect(t1_eadr_mx1_sel1_l);
  t1_eadr_mx1.field("sel2_l").connect(t1_eadr_mx1_sel2_l);
  t1_eadr_mx1.field("sel3_l").connect(t1_eadr_mx1_sel3_l);

  const t1_eadr_mx2 = m.instance("t1_eadr_mx2", dp_mux4ds_64Module, { SIZE: 44 });
  t1_err_addr_nxt.connect(t1_eadr_mx2.field("dout"));
  t1_eadr_mx2.field("in0").connect(t1_eadr_mx0_out);
  t1_eadr_mx2.field("in1").connect(t1_eadr_mx1_out);
  t1_eadr_mx2.field("in2").connect(t1_eadr_mx2_in2);
  t1_eadr_mx2.field("in3").connect(t1_err_addr);
  t1_eadr_mx2.field("sel0_l").connect(t1_eadr_mx2_sel0_l);
  t1_eadr_mx2.field("sel1_l").connect(t1_eadr_mx2_sel1_l);
  t1_eadr_mx2.field("sel2_l").connect(t1_eadr_mx2_sel2_l);
  t1_eadr_mx2.field("sel3_l").connect(t1_eadr_mx2_sel3_l);

  const t1_eadr_reg = m.instance("t1_eadr_reg", dff_s_63Module, { SIZE: 44 });
  t1_eadr_reg.field("din").connect(t1_err_addr_nxt);
  t1_eadr_reg.field("clk").connect(clk);
  t1_err_addr.connect(t1_eadr_reg.field("q"));
  t1_eadr_reg.field("se").connect(se);
  t1_eadr_reg.field("si").connect(t1_eadr_reg_si);

  const t2_eadr_mx0 = m.instance("t2_eadr_mx0", dp_mux4ds_64Module, { SIZE: 44 });
  t2_eadr_mx0_out.connect(t2_eadr_mx0.field("dout"));
  t2_eadr_mx0.field("in0").connect(t2_eadr_mx0_in0);
  t2_eadr_mx0.field("in1").connect(t2_eadr_mx0_in1);
  t2_eadr_mx0.field("in2").connect(t2_eadr_mx0_in2);
  t2_eadr_mx0.field("in3").connect(lsu_err_addr);
  t2_eadr_mx0.field("sel0_l").connect(t2_eadr_mx0_sel0_l);
  t2_eadr_mx0.field("sel1_l").connect(t2_eadr_mx0_sel1_l);
  t2_eadr_mx0.field("sel2_l").connect(t2_eadr_mx0_sel2_l);
  t2_eadr_mx0.field("sel3_l").connect(t2_eadr_mx0_sel3_l);

  const t2_eadr_mx1 = m.instance("t2_eadr_mx1", dp_mux4ds_64Module, { SIZE: 44 });
  t2_eadr_mx1_out.connect(t2_eadr_mx1.field("dout"));
  t2_eadr_mx1.field("in0").connect(pc_d1);
  t2_eadr_mx1.field("in1").connect(t2_eadr_mx1_in1);
  t2_eadr_mx1.field("in2").connect(t2_eadr_mx1_in2);
  t2_eadr_mx1.field("in3").connect(t2_eadr_mx1_in3);
  t2_eadr_mx1.field("sel0_l").connect(t2_eadr_mx1_sel0_l);
  t2_eadr_mx1.field("sel1_l").connect(t2_eadr_mx1_sel1_l);
  t2_eadr_mx1.field("sel2_l").connect(t2_eadr_mx1_sel2_l);
  t2_eadr_mx1.field("sel3_l").connect(t2_eadr_mx1_sel3_l);

  const t2_eadr_mx2 = m.instance("t2_eadr_mx2", dp_mux4ds_64Module, { SIZE: 44 });
  t2_err_addr_nxt.connect(t2_eadr_mx2.field("dout"));
  t2_eadr_mx2.field("in0").connect(t2_eadr_mx0_out);
  t2_eadr_mx2.field("in1").connect(t2_eadr_mx1_out);
  t2_eadr_mx2.field("in2").connect(t2_eadr_mx2_in2);
  t2_eadr_mx2.field("in3").connect(t2_err_addr);
  t2_eadr_mx2.field("sel0_l").connect(t2_eadr_mx2_sel0_l);
  t2_eadr_mx2.field("sel1_l").connect(t2_eadr_mx2_sel1_l);
  t2_eadr_mx2.field("sel2_l").connect(t2_eadr_mx2_sel2_l);
  t2_eadr_mx2.field("sel3_l").connect(t2_eadr_mx2_sel3_l);

  const t2_eadr_reg = m.instance("t2_eadr_reg", dff_s_63Module, { SIZE: 44 });
  t2_eadr_reg.field("din").connect(t2_err_addr_nxt);
  t2_eadr_reg.field("clk").connect(clk);
  t2_err_addr.connect(t2_eadr_reg.field("q"));
  t2_eadr_reg.field("se").connect(se);
  t2_eadr_reg.field("si").connect(t2_eadr_reg_si);

  const t3_eadr_mx0 = m.instance("t3_eadr_mx0", dp_mux4ds_64Module, { SIZE: 44 });
  t3_eadr_mx0_out.connect(t3_eadr_mx0.field("dout"));
  t3_eadr_mx0.field("in0").connect(t3_eadr_mx0_in0);
  t3_eadr_mx0.field("in1").connect(t3_eadr_mx0_in1);
  t3_eadr_mx0.field("in2").connect(t3_eadr_mx0_in2);
  t3_eadr_mx0.field("in3").connect(lsu_err_addr);
  t3_eadr_mx0.field("sel0_l").connect(t3_eadr_mx0_sel0_l);
  t3_eadr_mx0.field("sel1_l").connect(t3_eadr_mx0_sel1_l);
  t3_eadr_mx0.field("sel2_l").connect(t3_eadr_mx0_sel2_l);
  t3_eadr_mx0.field("sel3_l").connect(t3_eadr_mx0_sel3_l);

  const t3_eadr_mx1 = m.instance("t3_eadr_mx1", dp_mux4ds_64Module, { SIZE: 44 });
  t3_eadr_mx1_out.connect(t3_eadr_mx1.field("dout"));
  t3_eadr_mx1.field("in0").connect(pc_d1);
  t3_eadr_mx1.field("in1").connect(t3_eadr_mx1_in1);
  t3_eadr_mx1.field("in2").connect(t3_eadr_mx1_in2);
  t3_eadr_mx1.field("in3").connect(t3_eadr_mx1_in3);
  t3_eadr_mx1.field("sel0_l").connect(t3_eadr_mx1_sel0_l);
  t3_eadr_mx1.field("sel1_l").connect(t3_eadr_mx1_sel1_l);
  t3_eadr_mx1.field("sel2_l").connect(t3_eadr_mx1_sel2_l);
  t3_eadr_mx1.field("sel3_l").connect(t3_eadr_mx1_sel3_l);

  const t3_eadr_mx2 = m.instance("t3_eadr_mx2", dp_mux4ds_64Module, { SIZE: 44 });
  t3_err_addr_nxt.connect(t3_eadr_mx2.field("dout"));
  t3_eadr_mx2.field("in0").connect(t3_eadr_mx0_out);
  t3_eadr_mx2.field("in1").connect(t3_eadr_mx1_out);
  t3_eadr_mx2.field("in2").connect(t3_eadr_mx2_in2);
  t3_eadr_mx2.field("in3").connect(t3_err_addr);
  t3_eadr_mx2.field("sel0_l").connect(t3_eadr_mx2_sel0_l);
  t3_eadr_mx2.field("sel1_l").connect(t3_eadr_mx2_sel1_l);
  t3_eadr_mx2.field("sel2_l").connect(t3_eadr_mx2_sel2_l);
  t3_eadr_mx2.field("sel3_l").connect(t3_eadr_mx2_sel3_l);

  const t3_eadr_reg = m.instance("t3_eadr_reg", dff_s_63Module, { SIZE: 44 });
  t3_eadr_reg.field("din").connect(t3_err_addr_nxt);
  t3_eadr_reg.field("clk").connect(clk);
  t3_err_addr.connect(t3_eadr_reg.field("q"));
  t3_eadr_reg.field("se").connect(se);
  t3_eadr_reg.field("si").connect(t3_eadr_reg_si);

  const asi_eadr_mx = m.instance("asi_eadr_mx", dp_mux4ds_64Module, { SIZE: 44 });
  err_addr_asidata.connect(asi_eadr_mx.field("dout"));
  asi_eadr_mx.field("in0").connect(t0_err_addr);
  asi_eadr_mx.field("in1").connect(t1_err_addr);
  asi_eadr_mx.field("in2").connect(t2_err_addr);
  asi_eadr_mx.field("in3").connect(t3_err_addr);
  asi_eadr_mx.field("sel0_l").connect(asi_eadr_mx_sel0_l);
  asi_eadr_mx.field("sel1_l").connect(asi_eadr_mx_sel1_l);
  asi_eadr_mx.field("sel2_l").connect(asi_eadr_mx_sel2_l);
  asi_eadr_mx.field("sel3_l").connect(asi_eadr_mx_sel3_l);

  const imask_en_mux = m.instance("imask_en_mux", dp_mux2es_65Module, { SIZE: 39 });
  imask_next.connect(imask_en_mux.field("dout"));
  imask_en_mux.field("in0").connect(erb_dtu_imask);
  imask_en_mux.field("in1").connect(imask_en_mux_in1);
  imask_en_mux.field("sel").connect(erc_erd_ld_imask);

  const imask_reg = m.instance("imask_reg", dffr_s_66Module, { SIZE: 39 });
  imask_reg.field("din").connect(imask_next);
  imask_reg.field("clk").connect(clk);
  imask_reg.field("rst").connect(erb_reset);
  erb_dtu_imask.connect(imask_reg.field("q"));
  imask_reg.field("se").connect(se);
  imask_reg.field("si").connect(imask_reg_si);

  const s0 = m.instance("s0", sinkModule, { SIZE: 4 });
  s0.field("in").connect(s0_in);

  m.at(source, 207, () => clk.connect(rclk));
  const erd_erc_tte_pgsz_part = itlb_rd_tte_data.bits(12);
  const erd_erc_tte_pgsz_part_1 = itlb_rd_tte_data.bits(16);
  const erd_erc_tte_pgsz_part_2 = itlb_rd_tte_data.bits(23);
  m.at(source, 283, () => erd_erc_tte_pgsz.connect(m.cat(erd_erc_tte_pgsz_part_2, erd_erc_tte_pgsz_part_1, erd_erc_tte_pgsz_part)));
  m.at(source, 287, () => formatted_tte_tag.connect(m.cat(
    itlb_rd_tte_tag.bits(58, 55), itlb_rd_tte_tag.bits(54), itlb_rd_tte_tag.bits(27),
    itlb_rd_tte_tag.bits(17), itlb_rd_tte_tag.bits(13),
    m.cat(...Array(8).fill(itlb_rd_tte_tag.bits(53))), itlb_rd_tte_tag.bits(53, 34),
    itlb_rd_tte_tag.bits(33, 28), itlb_rd_tte_tag.bits(23, 18),
    itlb_rd_tte_tag.bits(16, 14), itlb_rd_tte_tag.bits(12, 0)
  )));
  m.at(source, 330, () => formatted_tte_data.connect(m.cat(
    itlb_rd_tte_tag.bits(26), erc_erd_pgsz_b1, erc_erd_pgsz_b0, itlb_rd_tte_data.bits(10),
    itlb_rd_tte_data.bits(9), m.lit(0, 10), erd_erc_tte_pgsz_part_2,
    itlb_rd_tte_tag.bits(24), itlb_rd_tte_data.bits(42), erd_erc_tte_pgsz_part_2,
    erd_erc_tte_pgsz_part_1, erd_erc_tte_pgsz_part, m.lit(0, 2), m.lit(0, 1),
    itlb_rd_tte_data.bits(41, 30), itlb_rd_tte_data.bits(29, 24),
    itlb_rd_tte_data.bits(22, 17), itlb_rd_tte_data.bits(15, 13), m.lit(0, 6),
    itlb_rd_tte_data.bits(8), itlb_rd_tte_data.bits(7), itlb_rd_tte_data.bits(6),
    itlb_rd_tte_data.bits(5), itlb_rd_tte_data.bits(4), itlb_rd_tte_data.bits(3),
    m.lit(0, 1)
  )));
  m.at(source, 435, () => ifu_lsu_ldxa_data_w2.connect(ldxa_data_d));
  m.at(source, 442, () => ifet_addr_f.connect(m.cat(ifq_erb_wrtag_f, ifq_erb_wrindex_f)));
  tags_reg_si.connect(m.lit(0, 116));
  vbits_reg_si.connect(m.lit(0, 4));
  tag_par0_in.connect(m.cat(m.lit(0, 3), ictags_s1.bits(28, 0)));
  tag_par1_in.connect(m.cat(m.lit(0, 3), ictags_s1.bits(57, 29)));
  tag_par2_in.connect(m.cat(m.lit(0, 3), ictags_s1.bits(86, 58)));
  tag_par3_in.connect(m.cat(m.lit(0, 3), ictags_s1.bits(115, 87)));
  m.at(source, 231, () => tag_asi_data.connect(asitag_mux_dout));
  asitag_mux_in0.connect(m.cat(
    icv_data_s1.bits(0), m.lit(0, 1), ictags_s1.bits(28), m.lit(0, 1),
    ictags_s1.bits(27, 0)
  ));
  asitag_mux_in1.connect(m.cat(
    icv_data_s1.bits(1), m.lit(0, 1), ictags_s1.bits(57), m.lit(0, 1),
    ictags_s1.bits(56, 29)
  ));
  asitag_mux_in2.connect(m.cat(
    icv_data_s1.bits(2), m.lit(0, 1), ictags_s1.bits(86), m.lit(0, 1),
    ictags_s1.bits(85, 58)
  ));
  asitag_mux_in3.connect(m.cat(
    icv_data_s1.bits(3), m.lit(0, 1), ictags_s1.bits(115), m.lit(0, 1),
    ictags_s1.bits(114, 87)
  ));
  asitag_mux_sel0_l.connect(erc_erd_asiway_s1_l.bits(0));
  asitag_mux_sel1_l.connect(erc_erd_asiway_s1_l.bits(1));
  asitag_mux_sel2_l.connect(erc_erd_asiway_s1_l.bits(2));
  asitag_mux_sel3_l.connect(erc_erd_asiway_s1_l.bits(3));
  tt_tag_par0_in.connect(m.cat(itlb_rd_tte_tag.bits(33, 27), itlb_rd_tte_tag.bits(25), itlb_rd_tte_tag.bits(23, 0)));
  tt_tag_par1_in.connect(m.cat(m.lit(0, 7), itlb_rd_tte_tag.bits(58, 34)));
  tt_data_par0_in.connect(itlb_rd_tte_data.bits(31, 0));
  tt_data_par1_in.connect(m.cat(m.lit(0, 5), itlb_rd_tte_data.bits(42, 32)));
  m.at(source, 392, () => tlb_asi_data.connect(itlbrd_mux_dout));
  m.at(source, 397, () => err_asi_data.connect(err_mux_dout));
  err_mux_in0.connect(m.cat(m.lit(0, 62), erc_erd_erren_asidata));
  err_mux_in1.connect(m.cat(m.lit(0, 32), erc_erd_errstat_asidata, m.lit(0, 9)));
  err_mux_in2.connect(m.cat(m.lit(0, 32), erc_erd_errinj_asidata));
  err_mux_in3.connect(m.cat(m.lit(0, 16), err_addr_asidata, m.lit(0, 4)));
  m.at(source, 407, () => misc_asi_data.connect(misc_asi_mux_dout));
  misc_asi_mux_in0.connect(m.cat(m.lit(0, 29), tag_asi_data.bits(31, 28), m.lit(0, 3), tag_asi_data.bits(27, 0)));
  misc_asi_mux_in1.connect(m.cat(m.lit(0, 25), erb_dtu_imask));
  misc_asi_mux_in2.connect(m.lit(0, 64));
  final_asi_mux_in3.connect(m.cat(m.lit(0, 30), wsel_erb_asidata_s.bits(0), wsel_erb_asidata_s.bits(33, 1)));
  ldxa_reg_si.connect(m.lit(0, 64));
  m.at(source, 447, () => pc_s1.connect(pcs1_reg_q));
  pcs1_reg_si.connect(m.lit(0, 48));
  m.at(source, 454, () => paddr_d1.connect(padd_reg_q));
  padd_reg_si.connect(m.lit(0, 36));
  pcd1_reg_din.connect(pc_s1.bits(47, 4));
  m.at(source, 461, () => pc_d1.connect(pcd1_reg_q));
  pcd1_reg_si.connect(m.lit(0, 44));
  irf_reg_din.connect(m.cat(exu_ifu_err_reg_m, exu_ifu_err_synd_m));
  m.at(source, 467, () => irfsynd_w.connect(irf_reg_q.bits(7, 0)));
  m.at(source, 467, () => irfaddr_4_w.connect(irf_reg_q.bits(12)));
  irf_reg_si.connect(m.lit(0, 16));
  itlbidx_reg_si.connect(m.lit(0, 6));
  lsadr_reg_si.connect(m.lit(0, 44));
  t0_eadr_mx0_in0.connect(m.cat(m.lit(0, 24), irfsynd_w, m.lit(0, 4), irfaddr_w));
  t0_eadr_mx0_in1.connect(m.cat(m.lit(0, 38), itlb_asi_index));
  t0_eadr_mx0_in2.connect(m.cat(
    m.lit(0, 17), ffu_ifu_err_synd_w2.bits(13, 7), m.lit(0, 1),
    ffu_ifu_err_synd_w2.bits(6, 0), m.lit(0, 6), ffu_ifu_err_reg_w2
  ));
  t0_eadr_mx0_sel0_l.connect(erc_erd_eadr0_sel_irf_l.bits(0));
  t0_eadr_mx0_sel1_l.connect(erc_erd_eadr0_sel_itlb_l.bits(0));
  t0_eadr_mx0_sel2_l.connect(erc_erd_eadr0_sel_frf_l.bits(0));
  t0_eadr_mx0_sel3_l.connect(erc_erd_eadr0_sel_lsu_l.bits(0));
  t0_eadr_mx1_in1.connect(m.cat(m.lit(0, 8), paddr_d1));
  t0_eadr_mx1_in2.connect(m.cat(m.lit(0, 8), ifet_addr_f));
  t0_eadr_mx1_in3.connect(m.cat(m.lit(0, 8), spu_ifu_err_addr_w2));
  t0_eadr_mx1_sel0_l.connect(erc_erd_eadr1_sel_pcd1_l.bits(0));
  t0_eadr_mx1_sel1_l.connect(erc_erd_eadr1_sel_l1pa_l.bits(0));
  t0_eadr_mx1_sel2_l.connect(erc_erd_eadr1_sel_l2pa_l.bits(0));
  t0_eadr_mx1_sel3_l.connect(erc_erd_eadr1_sel_other_l.bits(0));
  t0_eadr_mx2_in2.connect(ifq_erb_asidata_i2.bits(47, 4));
  t0_eadr_mx2_sel0_l.connect(erc_erd_eadr2_sel_mx0_l.bits(0));
  t0_eadr_mx2_sel1_l.connect(erc_erd_eadr2_sel_mx1_l.bits(0));
  t0_eadr_mx2_sel2_l.connect(erc_erd_eadr2_sel_wrt_l.bits(0));
  t0_eadr_mx2_sel3_l.connect(erc_erd_eadr2_sel_old_l.bits(0));
  t0_eadr_reg_si.connect(m.lit(0, 44));
  t1_eadr_mx0_in0.connect(m.cat(m.lit(0, 24), irfsynd_w, m.lit(0, 4), irfaddr_w));
  t1_eadr_mx0_in1.connect(m.cat(m.lit(0, 38), itlb_asi_index));
  t1_eadr_mx0_in2.connect(m.cat(
    m.lit(0, 17), ffu_ifu_err_synd_w2.bits(13, 7), m.lit(0, 1),
    ffu_ifu_err_synd_w2.bits(6, 0), m.lit(0, 6), ffu_ifu_err_reg_w2
  ));
  t1_eadr_mx0_sel0_l.connect(erc_erd_eadr0_sel_irf_l.bits(1));
  t1_eadr_mx0_sel1_l.connect(erc_erd_eadr0_sel_itlb_l.bits(1));
  t1_eadr_mx0_sel2_l.connect(erc_erd_eadr0_sel_frf_l.bits(1));
  t1_eadr_mx0_sel3_l.connect(erc_erd_eadr0_sel_lsu_l.bits(1));
  t1_eadr_mx1_in1.connect(m.cat(m.lit(0, 8), paddr_d1));
  t1_eadr_mx1_in2.connect(m.cat(m.lit(0, 8), ifet_addr_f));
  t1_eadr_mx1_in3.connect(m.cat(m.lit(0, 8), spu_ifu_err_addr_w2));
  t1_eadr_mx1_sel0_l.connect(erc_erd_eadr1_sel_pcd1_l.bits(1));
  t1_eadr_mx1_sel1_l.connect(erc_erd_eadr1_sel_l1pa_l.bits(1));
  t1_eadr_mx1_sel2_l.connect(erc_erd_eadr1_sel_l2pa_l.bits(1));
  t1_eadr_mx1_sel3_l.connect(erc_erd_eadr1_sel_other_l.bits(1));
  t1_eadr_mx2_in2.connect(ifq_erb_asidata_i2.bits(47, 4));
  t1_eadr_mx2_sel0_l.connect(erc_erd_eadr2_sel_mx0_l.bits(1));
  t1_eadr_mx2_sel1_l.connect(erc_erd_eadr2_sel_mx1_l.bits(1));
  t1_eadr_mx2_sel2_l.connect(erc_erd_eadr2_sel_wrt_l.bits(1));
  t1_eadr_mx2_sel3_l.connect(erc_erd_eadr2_sel_old_l.bits(1));
  t1_eadr_reg_si.connect(m.lit(0, 44));
  t2_eadr_mx0_in0.connect(m.cat(m.lit(0, 24), irfsynd_w, m.lit(0, 4), irfaddr_w));
  t2_eadr_mx0_in1.connect(m.cat(m.lit(0, 38), itlb_asi_index));
  t2_eadr_mx0_in2.connect(m.cat(
    m.lit(0, 17), ffu_ifu_err_synd_w2.bits(13, 7), m.lit(0, 1),
    ffu_ifu_err_synd_w2.bits(6, 0), m.lit(0, 6), ffu_ifu_err_reg_w2
  ));
  t2_eadr_mx0_sel0_l.connect(erc_erd_eadr0_sel_irf_l.bits(2));
  t2_eadr_mx0_sel1_l.connect(erc_erd_eadr0_sel_itlb_l.bits(2));
  t2_eadr_mx0_sel2_l.connect(erc_erd_eadr0_sel_frf_l.bits(2));
  t2_eadr_mx0_sel3_l.connect(erc_erd_eadr0_sel_lsu_l.bits(2));
  t2_eadr_mx1_in1.connect(m.cat(m.lit(0, 8), paddr_d1));
  t2_eadr_mx1_in2.connect(m.cat(m.lit(0, 8), ifet_addr_f));
  t2_eadr_mx1_in3.connect(m.cat(m.lit(0, 8), spu_ifu_err_addr_w2));
  t2_eadr_mx1_sel0_l.connect(erc_erd_eadr1_sel_pcd1_l.bits(2));
  t2_eadr_mx1_sel1_l.connect(erc_erd_eadr1_sel_l1pa_l.bits(2));
  t2_eadr_mx1_sel2_l.connect(erc_erd_eadr1_sel_l2pa_l.bits(2));
  t2_eadr_mx1_sel3_l.connect(erc_erd_eadr1_sel_other_l.bits(2));
  t2_eadr_mx2_in2.connect(ifq_erb_asidata_i2.bits(47, 4));
  t2_eadr_mx2_sel0_l.connect(erc_erd_eadr2_sel_mx0_l.bits(2));
  t2_eadr_mx2_sel1_l.connect(erc_erd_eadr2_sel_mx1_l.bits(2));
  t2_eadr_mx2_sel2_l.connect(erc_erd_eadr2_sel_wrt_l.bits(2));
  t2_eadr_mx2_sel3_l.connect(erc_erd_eadr2_sel_old_l.bits(2));
  t2_eadr_reg_si.connect(m.lit(0, 44));
  t3_eadr_mx0_in0.connect(m.cat(m.lit(0, 24), irfsynd_w, m.lit(0, 4), irfaddr_w));
  t3_eadr_mx0_in1.connect(m.cat(m.lit(0, 38), itlb_asi_index));
  t3_eadr_mx0_in2.connect(m.cat(
    m.lit(0, 17), ffu_ifu_err_synd_w2.bits(13, 7), m.lit(0, 1),
    ffu_ifu_err_synd_w2.bits(6, 0), m.lit(0, 6), ffu_ifu_err_reg_w2
  ));
  t3_eadr_mx0_sel0_l.connect(erc_erd_eadr0_sel_irf_l.bits(3));
  t3_eadr_mx0_sel1_l.connect(erc_erd_eadr0_sel_itlb_l.bits(3));
  t3_eadr_mx0_sel2_l.connect(erc_erd_eadr0_sel_frf_l.bits(3));
  t3_eadr_mx0_sel3_l.connect(erc_erd_eadr0_sel_lsu_l.bits(3));
  t3_eadr_mx1_in1.connect(m.cat(m.lit(0, 8), paddr_d1));
  t3_eadr_mx1_in2.connect(m.cat(m.lit(0, 8), ifet_addr_f));
  t3_eadr_mx1_in3.connect(m.cat(m.lit(0, 8), spu_ifu_err_addr_w2));
  t3_eadr_mx1_sel0_l.connect(erc_erd_eadr1_sel_pcd1_l.bits(3));
  t3_eadr_mx1_sel1_l.connect(erc_erd_eadr1_sel_l1pa_l.bits(3));
  t3_eadr_mx1_sel2_l.connect(erc_erd_eadr1_sel_l2pa_l.bits(3));
  t3_eadr_mx1_sel3_l.connect(erc_erd_eadr1_sel_other_l.bits(3));
  t3_eadr_mx2_in2.connect(ifq_erb_asidata_i2.bits(47, 4));
  t3_eadr_mx2_sel0_l.connect(erc_erd_eadr2_sel_mx0_l.bits(3));
  t3_eadr_mx2_sel1_l.connect(erc_erd_eadr2_sel_mx1_l.bits(3));
  t3_eadr_mx2_sel2_l.connect(erc_erd_eadr2_sel_wrt_l.bits(3));
  t3_eadr_mx2_sel3_l.connect(erc_erd_eadr2_sel_old_l.bits(3));
  t3_eadr_reg_si.connect(m.lit(0, 44));
  asi_eadr_mx_sel0_l.connect(erc_erd_asi_thr_l.bits(0));
  asi_eadr_mx_sel1_l.connect(erc_erd_asi_thr_l.bits(1));
  asi_eadr_mx_sel2_l.connect(erc_erd_asi_thr_l.bits(2));
  asi_eadr_mx_sel3_l.connect(erc_erd_asi_thr_l.bits(3));
  imask_en_mux_in1.connect(ifq_erb_asidata_i2.bits(38, 0));
  imask_reg_si.connect(m.lit(0, 39));
  s0_in.connect(pc_s1.bits(3, 0));
  paddr_s1_5_0.connect(pc_s1.bits(9, 4));
  m.at(source, 452, () => paddr_s1.connect(m.cat(itlb_ifq_paddr_s, paddr_s1_5_0)));
  irfaddr_w_3_0.connect(irf_reg_q.bits(11, 8));
  irfaddr_w_4_4.connect(irfaddr_4_w.xor(irf_reg_q.bits(13).and(irf_reg_q.bits(11))));
  irfaddr_w_7_5.connect(irf_reg_q.bits(15, 13));
  m.at(source, 467, () => irfaddr_w.connect(m.cat(irfaddr_w_7_5, irfaddr_w_4_4, irfaddr_w_3_0)));
  m.at(source, 229, () => erd_erc_tagpe_s1.connect(m.cat(tag_par3_out, tag_par2_out, tag_par1_out, tag_par0_out)));
  m.at(source, 272, () => erd_erc_tlbt_pe_s1.connect(m.cat(tt_tag_par1_out, tt_tag_par0_out)));
  m.at(source, 277, () => erd_erc_tlbd_pe_s1.connect(m.cat(tt_data_par1_out, tt_data_par0_out)));
  so.connect(m.lit(0, 1));
}));
