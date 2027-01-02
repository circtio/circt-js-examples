// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: tlu_mmu_dp.v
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
// T1-CPU/tlu/tlu_mmu_dp.v:43 (fixed configuration)
import { defineModule } from '@circt/circt';
import dffrl_asyncModule from './dffrl_async.mjs';
import dff_s_192Module from './dff_s_192.mjs';
import dff_s_25Module from './dff_s_25.mjs';
import dff_s_193Module from './dff_s_193.mjs';
import dp_mux2es_194Module from './dp_mux2es_194.mjs';
import dffrle_sModule from './dffrle_s.mjs';
import mux3ds_102Module from './mux3ds_102.mjs';
import dff_s_118Module from './dff_s_118.mjs';
import mux3ds_103Module from './mux3ds_103.mjs';
import dp_mux2es_195Module from './dp_mux2es_195.mjs';
import dff_s_11Module from './dff_s_11.mjs';
import dffe_s_98Module from './dffe_s_98.mjs';
import dffe_s_196Module from './dffe_s_196.mjs';
import dffe_s_197Module from './dffe_s_197.mjs';
import dffe_s_78Module from './dffe_s_78.mjs';
import dff_s_4Module from './dff_s_4.mjs';
import dffe_s_130Module from './dffe_s_130.mjs';
import mux4ds_198Module from './mux4ds_198.mjs';
import dp_mux2es_199Module from './dp_mux2es_199.mjs';
import dffe_s_200Module from './dffe_s_200.mjs';
import dffrle_s_201Module from './dffrle_s_201.mjs';
import dp_mux4ds_202Module from './dp_mux4ds_202.mjs';
import mux3ds_127Module from './mux3ds_127.mjs';
import dff_s_61Module from './dff_s_61.mjs';

const source = "T1-CPU/tlu/tlu_mmu_dp.v";
export default defineModule("tlu_mmu_dp", m => m.at(source, 43, () => {
  const tlu_dtsb_split_w2 = m.output("tlu_dtsb_split_w2", 1);
  const tlu_dtsb_size_w2 = m.output("tlu_dtsb_size_w2", 4);
  const tlu_dtag_access_w2 = m.output("tlu_dtag_access_w2", 35);
  const tlu_itsb_split_w2 = m.output("tlu_itsb_split_w2", 1);
  const tlu_itsb_size_w2 = m.output("tlu_itsb_size_w2", 4);
  const tlu_itlb_tte_tag_w2 = m.output("tlu_itlb_tte_tag_w2", 59);
  const tlu_itlb_tte_data_w2 = m.output("tlu_itlb_tte_data_w2", 43);
  const tlu_dtlb_tte_tag_w2 = m.output("tlu_dtlb_tte_tag_w2", 59);
  const tlu_dtlb_tte_data_w2 = m.output("tlu_dtlb_tte_data_w2", 43);
  const tlu_idtlb_dmp_key_g = m.output("tlu_idtlb_dmp_key_g", 41);
  const tlu_dsfsr_flt_vld = m.output("tlu_dsfsr_flt_vld", 4);
  const tlu_isfsr_flt_vld = m.output("tlu_isfsr_flt_vld", 4);
  const mra_wdata = m.output("mra_wdata", 156);
  const tlu_ctxt_cfg_w2 = m.output("tlu_ctxt_cfg_w2", 6);
  const tlu_tag_access_ctxt_g = m.output("tlu_tag_access_ctxt_g", 13);
  const lsu_exu_ldxa_data_g = m.output("lsu_exu_ldxa_data_g", 64);
  const so = m.output("so", 1);
  const tlu_tsb_base_w2_d1 = m.output("tlu_tsb_base_w2_d1", 35);
  const tlu_addr_msk_g = m.input("tlu_addr_msk_g", 1);
  const dmmu_any_sfsr_wr = m.input("dmmu_any_sfsr_wr", 1);
  const dmmu_sfsr_wr_en_l = m.input("dmmu_sfsr_wr_en_l", 4);
  const dmmu_sfar_wr_en_l = m.input("dmmu_sfar_wr_en_l", 4);
  const immu_any_sfsr_wr = m.input("immu_any_sfsr_wr", 1);
  const immu_sfsr_wr_en_l = m.input("immu_sfsr_wr_en_l", 4);
  const tlu_lng_ltncy_en_l = m.input("tlu_lng_ltncy_en_l", 1);
  const lsu_tlu_dside_ctxt_m = m.input("lsu_tlu_dside_ctxt_m", 13);
  const lsu_tlu_pctxt_m = m.input("lsu_tlu_pctxt_m", 13);
  const tlu_tag_access_ctxt_sel_m = m.input("tlu_tag_access_ctxt_sel_m", 3);
  const lsu_tlu_st_rs3_data_b63t59_g = m.input("lsu_tlu_st_rs3_data_b63t59_g", 5);
  const lsu_tlu_st_rs3_data_b47t0_g = m.input("lsu_tlu_st_rs3_data_b47t0_g", 48);
  const exu_lsu_ldst_va_e = m.input("exu_lsu_ldst_va_e", 48);
  const tlu_idtsb_8k_ptr = m.input("tlu_idtsb_8k_ptr", 48);
  const lsu_tlu_tlb_dmp_va_m = m.input("lsu_tlu_tlb_dmp_va_m", 35);
  const ifu_tlu_pc_m = m.input("ifu_tlu_pc_m", 35);
  const tlu_slxa_thrd_sel = m.input("tlu_slxa_thrd_sel", 4);
  const tlu_tte_tag_g = m.input("tlu_tte_tag_g", 3);
  const tlu_dmp_key_vld_g = m.input("tlu_dmp_key_vld_g", 5);
  const tlb_access_rst_l = m.input("tlb_access_rst_l", 1);
  const tag_access_wdata_sel = m.input("tag_access_wdata_sel", 3);
  const mra_rdata = m.input("mra_rdata", 150);
  const tlu_admp_key_sel = m.input("tlu_admp_key_sel", 1);
  const tlu_isfsr_din_g = m.input("tlu_isfsr_din_g", 24);
  const tlu_dsfsr_din_g = m.input("tlu_dsfsr_din_g", 24);
  const tlu_tte_wr_pid_g = m.input("tlu_tte_wr_pid_g", 3);
  const tlu_tte_real_g = m.input("tlu_tte_real_g", 1);
  const tlu_ldxa_l1mx1_sel = m.input("tlu_ldxa_l1mx1_sel", 4);
  const tlu_ldxa_l1mx2_sel = m.input("tlu_ldxa_l1mx2_sel", 4);
  const tlu_ldxa_l2mx1_sel = m.input("tlu_ldxa_l2mx1_sel", 3);
  const rclk = m.input("rclk", 1);
  const grst_l = m.input("grst_l", 1);
  const arst_l = m.input("arst_l", 1);
  const tlu_tlb_tag_invrt_parity = m.input("tlu_tlb_tag_invrt_parity", 1);
  const tlu_tlb_data_invrt_parity = m.input("tlu_tlb_data_invrt_parity", 1);
  const tlu_sun4r_tte_g = m.input("tlu_sun4r_tte_g", 1);
  const tlu_tsb_rd_ps0_sel = m.input("tlu_tsb_rd_ps0_sel", 1);
  const si = m.input("si", 1);
  const se = m.input("se", 1);
  const tlu_tlb_access_en_l_d1 = m.input("tlu_tlb_access_en_l_d1", 1);

  const ldst_va_m = m.wire("ldst_va_m", 48);
  const ldst_va_g = m.wire("ldst_va_g", 48);
  const st_rs3_data_b63t59_g = m.wire("st_rs3_data_b63t59_g", 5);
  const st_rs3_data_b39t8_g = m.wire("st_rs3_data_b39t8_g", 32);
  const st_rs3_data_b6t1_g = m.wire("st_rs3_data_b6t1_g", 6);
  const tag_target = m.wire("tag_target", 64);
  const dtag_access_w2 = m.wire("dtag_access_w2", 35);
  const dsfsr = m.wire("dsfsr", 24);
  const isfsr = m.wire("isfsr", 24);
  const dsfsr0 = m.wire("dsfsr0", 24);
  const isfsr0 = m.wire("isfsr0", 24);
  const dsfsr1 = m.wire("dsfsr1", 24);
  const isfsr1 = m.wire("isfsr1", 24);
  const dsfsr2 = m.wire("dsfsr2", 24);
  const isfsr2 = m.wire("isfsr2", 24);
  const dsfsr3 = m.wire("dsfsr3", 24);
  const isfsr3 = m.wire("isfsr3", 24);
  const dsfar = m.wire("dsfar", 48);
  const dsfar0 = m.wire("dsfar0", 48);
  const dsfar1 = m.wire("dsfar1", 48);
  const dsfar2 = m.wire("dsfar2", 48);
  const dsfar3 = m.wire("dsfar3", 48);
  const dsfsr_din = m.wire("dsfsr_din", 24);
  const isfsr_din = m.wire("isfsr_din", 24);
  const dmp_key = m.wire("dmp_key", 41);
  const tag_access_w2 = m.wire("tag_access_w2", 48);
  const idtte_data_w2 = m.wire("idtte_data_w2", 42);
  const idtlb_dmp_key_pend = m.wire("idtlb_dmp_key_pend", 41);
  const tag_access_wdata = m.wire("tag_access_wdata", 48);
  const tag_access_ctxt_m = m.wire("tag_access_ctxt_m", 13);
  const tag_access_ctxt_g = m.wire("tag_access_ctxt_g", 13);
  const idtte_tag_b58t55_g = m.wire("idtte_tag_b58t55_g", 4);
  const idtte_tag_b53t0_g = m.wire("idtte_tag_b53t0_g", 54);
  const idtte_tag_b58t55_w2 = m.wire("idtte_tag_b58t55_w2", 4);
  const idtte_tag_b53t0_w2 = m.wire("idtte_tag_b53t0_w2", 54);
  const idtte_data_g = m.wire("idtte_data_g", 42);
  const tlb_dmp_va_g = m.wire("tlb_dmp_va_g", 35);
  const ldxa_l1mx1_dout_e = m.wire("ldxa_l1mx1_dout_e", 48);
  const ldxa_l1mx1_dout_m = m.wire("ldxa_l1mx1_dout_m", 48);
  const clk = m.wire("clk", 1);
  const rst_l = m.wire("rst_l", 1);
  const pc_g = m.wire("pc_g", 35);
  const tlu_dmp_key_vld_d1 = m.wire("tlu_dmp_key_vld_d1", 5);
  const tlb_dmp_va_d1 = m.wire("tlb_dmp_va_d1", 35);
  const tlu_tte_tag_d1 = m.wire("tlu_tte_tag_d1", 3);
  const tlu_tte_wr_pid_d1 = m.wire("tlu_tte_wr_pid_d1", 3);
  const tlu_tte_real_d1 = m.wire("tlu_tte_real_d1", 1);
  const tlu_tlb_tag_invrt_parity_d1 = m.wire("tlu_tlb_tag_invrt_parity_d1", 1);
  const dmp_va_d1 = m.wire("dmp_va_d1", 35);
  const dmp_key_vld_d1 = m.wire("dmp_key_vld_d1", 6);
  const ldst_va_masked_g = m.wire("ldst_va_masked_g", 16);
  const dsfar_wdata = m.wire("dsfar_wdata", 48);
  const tsb_ps0 = m.wire("tsb_ps0", 48);
  const tsb_ps1 = m.wire("tsb_ps1", 48);
  const ptr_ctxt_cfg = m.wire("ptr_ctxt_cfg", 6);
  const tsb_base = m.wire("tsb_base", 35);
  const idtte_tag_vld_g = m.wire("idtte_tag_vld_g", 1);
  const idtte_tag_vld_d1 = m.wire("idtte_tag_vld_d1", 1);
  const idtte_tag_lock_g = m.wire("idtte_tag_lock_g", 1);
  const idtte_tag_lock_d1 = m.wire("idtte_tag_lock_d1", 1);
  const idtte_data_sun4r_g = m.wire("idtte_data_sun4r_g", 42);
  const idtte_data_sun4v_g = m.wire("idtte_data_sun4v_g", 42);
  const parity_tag = m.wire("parity_tag", 1);
  const parity_data = m.wire("parity_data", 1);
  const parity_tag_d1 = m.wire("parity_tag_d1", 1);
  const parity_data_d1 = m.wire("parity_data_d1", 1);
  const tlu_tlb_tag_invrt_parity_d2 = m.wire("tlu_tlb_tag_invrt_parity_d2", 1);
  const tlu_tlb_data_invrt_parity_d1 = m.wire("tlu_tlb_data_invrt_parity_d1", 1);
  const dsfar_din = m.wire("dsfar_din", 48);
  const ldxa_l1mx1_dout_final = m.wire("ldxa_l1mx1_dout_final", 64);
  const ldxa_l1mx2_dout = m.wire("ldxa_l1mx2_dout", 48);
  const tlu_ldxa_data_m = m.wire("tlu_ldxa_data_m", 64);
  const rstff_si = m.wire("rstff_si", 1);
  const stg_w_q = m.wire("stg_w_q", 35);
  const stg_w_se = m.wire("stg_w_se", 1);
  const stg_w_si = m.wire("stg_w_si", 35);
  const stg_m_q = m.wire("stg_m_q", 48);
  const stg_m_se = m.wire("stg_m_se", 1);
  const stg_m_si = m.wire("stg_m_si", 48);
  const stg_g_q = m.wire("stg_g_q", 48);
  const stg_g_se = m.wire("stg_g_se", 1);
  const stg_g_si = m.wire("stg_g_si", 48);
  const dstg_g_q = m.wire("dstg_g_q", 35);
  const dstg_g_se = m.wire("dstg_g_se", 1);
  const dstg_g_si = m.wire("dstg_g_si", 35);
  const dstg_d1_din = m.wire("dstg_d1_din", 40);
  const dstg_d1_q = m.wire("dstg_d1_q", 40);
  const dstg_d1_se = m.wire("dstg_d1_se", 1);
  const dstg_d1_si = m.wire("dstg_d1_si", 40);
  const dmp_key_sel_dout = m.wire("dmp_key_sel_dout", 41);
  const dmp_key_sel_in0 = m.wire("dmp_key_sel_in0", 41);
  const dmp_key_sel_in1 = m.wire("dmp_key_sel_in1", 41);
  const stg_w2_en = m.wire("stg_w2_en", 1);
  const stg_w2_q = m.wire("stg_w2_q", 41);
  const stg_w2_se = m.wire("stg_w2_se", 1);
  const stg_w2_si = m.wire("stg_w2_si", 41);
  const tag_acc_ctxtmx_dout = m.wire("tag_acc_ctxtmx_dout", 13);
  const tag_acc_ctxtmx_in1 = m.wire("tag_acc_ctxtmx_in1", 13);
  const tag_acc_ctxtmx_sel0 = m.wire("tag_acc_ctxtmx_sel0", 1);
  const tag_acc_ctxtmx_sel1 = m.wire("tag_acc_ctxtmx_sel1", 1);
  const tag_acc_ctxtmx_sel2 = m.wire("tag_acc_ctxtmx_sel2", 1);
  const ctxt_stgg_q = m.wire("ctxt_stgg_q", 13);
  const ctxt_stgg_se = m.wire("ctxt_stgg_se", 1);
  const ctxt_stgg_si = m.wire("ctxt_stgg_si", 13);
  const dtag_access_dsel_dout = m.wire("dtag_access_dsel_dout", 48);
  const dtag_access_dsel_in0 = m.wire("dtag_access_dsel_in0", 48);
  const dtag_access_dsel_in1 = m.wire("dtag_access_dsel_in1", 48);
  const dtag_access_dsel_sel0 = m.wire("dtag_access_dsel_sel0", 1);
  const dtag_access_dsel_sel1 = m.wire("dtag_access_dsel_sel1", 1);
  const dtag_access_dsel_sel2 = m.wire("dtag_access_dsel_sel2", 1);
  const dsfar_dsel_dout = m.wire("dsfar_dsel_dout", 48);
  const dsfar_dsel_in0 = m.wire("dsfar_dsel_in0", 48);
  const pctxt_stgm_din = m.wire("pctxt_stgm_din", 6);
  const pctxt_stgm_q = m.wire("pctxt_stgm_q", 6);
  const pctxt_stgm_se = m.wire("pctxt_stgm_se", 1);
  const pctxt_stgm_si = m.wire("pctxt_stgm_si", 6);
  const tsbbase_stgm_q = m.wire("tsbbase_stgm_q", 35);
  const tsbbase_stgm_se = m.wire("tsbbase_stgm_se", 1);
  const tsbbase_stgm_si = m.wire("tsbbase_stgm_si", 35);
  const stgd1_idttetg_din = m.wire("stgd1_idttetg_din", 10);
  const stgd1_idttetg_en = m.wire("stgd1_idttetg_en", 1);
  const stgd1_idttetg_q = m.wire("stgd1_idttetg_q", 10);
  const stgd1_idttetg_se = m.wire("stgd1_idttetg_se", 1);
  const stgd1_idttetg_si = m.wire("stgd1_idttetg_si", 10);
  const stgw2_ttetg_din = m.wire("stgw2_ttetg_din", 58);
  const stgw2_ttetg_en = m.wire("stgw2_ttetg_en", 1);
  const stgw2_ttetg_q = m.wire("stgw2_ttetg_q", 58);
  const stgw2_ttetg_se = m.wire("stgw2_ttetg_se", 1);
  const stgw2_ttetg_si = m.wire("stgw2_ttetg_si", 58);
  const stgw2_ttedt_en = m.wire("stgw2_ttedt_en", 1);
  const stgw2_ttedt_q = m.wire("stgw2_ttedt_q", 42);
  const stgw2_ttedt_se = m.wire("stgw2_ttedt_se", 1);
  const stgw2_ttedt_si = m.wire("stgw2_ttedt_si", 42);
  const stgw2_ttetgpar_en = m.wire("stgw2_ttetgpar_en", 1);
  const stgw2_ttetgpar_se = m.wire("stgw2_ttetgpar_se", 1);
  const stgw2_ttetgpar_si = m.wire("stgw2_ttetgpar_si", 1);
  const stgw2_ttedtpar_en = m.wire("stgw2_ttedtpar_en", 1);
  const stgw2_ttedtpar_se = m.wire("stgw2_ttedtpar_se", 1);
  const stgw2_ttedtpar_si = m.wire("stgw2_ttedtpar_si", 1);
  const stg_partd_din = m.wire("stg_partd_din", 2);
  const stg_partd_q = m.wire("stg_partd_q", 2);
  const stg_partd_se = m.wire("stg_partd_se", 1);
  const stg_partd_si = m.wire("stg_partd_si", 2);
  const dsfar0_ff_en = m.wire("dsfar0_ff_en", 1);
  const dsfar0_ff_q = m.wire("dsfar0_ff_q", 48);
  const dsfar0_ff_se = m.wire("dsfar0_ff_se", 1);
  const dsfar0_ff_si = m.wire("dsfar0_ff_si", 48);
  const dsfar1_ff_en = m.wire("dsfar1_ff_en", 1);
  const dsfar1_ff_q = m.wire("dsfar1_ff_q", 48);
  const dsfar1_ff_se = m.wire("dsfar1_ff_se", 1);
  const dsfar1_ff_si = m.wire("dsfar1_ff_si", 48);
  const dsfar2_ff_en = m.wire("dsfar2_ff_en", 1);
  const dsfar2_ff_q = m.wire("dsfar2_ff_q", 48);
  const dsfar2_ff_se = m.wire("dsfar2_ff_se", 1);
  const dsfar2_ff_si = m.wire("dsfar2_ff_si", 48);
  const dsfar3_ff_en = m.wire("dsfar3_ff_en", 1);
  const dsfar3_ff_q = m.wire("dsfar3_ff_q", 48);
  const dsfar3_ff_se = m.wire("dsfar3_ff_se", 1);
  const dsfar3_ff_si = m.wire("dsfar3_ff_si", 48);
  const dsfar_mx_dout = m.wire("dsfar_mx_dout", 48);
  const dsfar_mx_sel0 = m.wire("dsfar_mx_sel0", 1);
  const dsfar_mx_sel1 = m.wire("dsfar_mx_sel1", 1);
  const dsfar_mx_sel2 = m.wire("dsfar_mx_sel2", 1);
  const dsfar_mx_sel3 = m.wire("dsfar_mx_sel3", 1);
  const dsfsr_wdsel_dout = m.wire("dsfsr_wdsel_dout", 24);
  const dsfsr_wdsel_in1 = m.wire("dsfsr_wdsel_in1", 24);
  const dsfsr0_ff_din = m.wire("dsfsr0_ff_din", 23);
  const dsfsr0_ff_en = m.wire("dsfsr0_ff_en", 1);
  const dsfsr0_ff_q = m.wire("dsfsr0_ff_q", 23);
  const dsfsr0_ff_se = m.wire("dsfsr0_ff_se", 1);
  const dsfsr0_ff_si = m.wire("dsfsr0_ff_si", 23);
  const dsfsr0vld_ff_din = m.wire("dsfsr0vld_ff_din", 1);
  const dsfsr0vld_ff_en = m.wire("dsfsr0vld_ff_en", 1);
  const dsfsr0vld_ff_q = m.wire("dsfsr0vld_ff_q", 1);
  const dsfsr0vld_ff_se = m.wire("dsfsr0vld_ff_se", 1);
  const dsfsr0vld_ff_si = m.wire("dsfsr0vld_ff_si", 1);
  const dsfsr1_ff_din = m.wire("dsfsr1_ff_din", 23);
  const dsfsr1_ff_en = m.wire("dsfsr1_ff_en", 1);
  const dsfsr1_ff_q = m.wire("dsfsr1_ff_q", 23);
  const dsfsr1_ff_se = m.wire("dsfsr1_ff_se", 1);
  const dsfsr1_ff_si = m.wire("dsfsr1_ff_si", 23);
  const dsfsr1vld_ff_din = m.wire("dsfsr1vld_ff_din", 1);
  const dsfsr1vld_ff_en = m.wire("dsfsr1vld_ff_en", 1);
  const dsfsr1vld_ff_q = m.wire("dsfsr1vld_ff_q", 1);
  const dsfsr1vld_ff_se = m.wire("dsfsr1vld_ff_se", 1);
  const dsfsr1vld_ff_si = m.wire("dsfsr1vld_ff_si", 1);
  const dsfsr2_ff_din = m.wire("dsfsr2_ff_din", 23);
  const dsfsr2_ff_en = m.wire("dsfsr2_ff_en", 1);
  const dsfsr2_ff_q = m.wire("dsfsr2_ff_q", 23);
  const dsfsr2_ff_se = m.wire("dsfsr2_ff_se", 1);
  const dsfsr2_ff_si = m.wire("dsfsr2_ff_si", 23);
  const dsfsr2vld_ff_din = m.wire("dsfsr2vld_ff_din", 1);
  const dsfsr2vld_ff_en = m.wire("dsfsr2vld_ff_en", 1);
  const dsfsr2vld_ff_q = m.wire("dsfsr2vld_ff_q", 1);
  const dsfsr2vld_ff_se = m.wire("dsfsr2vld_ff_se", 1);
  const dsfsr2vld_ff_si = m.wire("dsfsr2vld_ff_si", 1);
  const dsfsr3_ff_din = m.wire("dsfsr3_ff_din", 23);
  const dsfsr3_ff_en = m.wire("dsfsr3_ff_en", 1);
  const dsfsr3_ff_q = m.wire("dsfsr3_ff_q", 23);
  const dsfsr3_ff_se = m.wire("dsfsr3_ff_se", 1);
  const dsfsr3_ff_si = m.wire("dsfsr3_ff_si", 23);
  const dsfsr3vld_ff_din = m.wire("dsfsr3vld_ff_din", 1);
  const dsfsr3vld_ff_en = m.wire("dsfsr3vld_ff_en", 1);
  const dsfsr3vld_ff_q = m.wire("dsfsr3vld_ff_q", 1);
  const dsfsr3vld_ff_se = m.wire("dsfsr3vld_ff_se", 1);
  const dsfsr3vld_ff_si = m.wire("dsfsr3vld_ff_si", 1);
  const dsfsr_msel_dout = m.wire("dsfsr_msel_dout", 24);
  const dsfsr_msel_sel0_l = m.wire("dsfsr_msel_sel0_l", 1);
  const dsfsr_msel_sel1_l = m.wire("dsfsr_msel_sel1_l", 1);
  const dsfsr_msel_sel2_l = m.wire("dsfsr_msel_sel2_l", 1);
  const dsfsr_msel_sel3_l = m.wire("dsfsr_msel_sel3_l", 1);
  const isfsr_wdsel_dout = m.wire("isfsr_wdsel_dout", 24);
  const isfsr_wdsel_in1 = m.wire("isfsr_wdsel_in1", 24);
  const isfsr0_ff_din = m.wire("isfsr0_ff_din", 23);
  const isfsr0_ff_en = m.wire("isfsr0_ff_en", 1);
  const isfsr0_ff_q = m.wire("isfsr0_ff_q", 23);
  const isfsr0_ff_se = m.wire("isfsr0_ff_se", 1);
  const isfsr0_ff_si = m.wire("isfsr0_ff_si", 23);
  const isfsrvld0_ff_din = m.wire("isfsrvld0_ff_din", 1);
  const isfsrvld0_ff_en = m.wire("isfsrvld0_ff_en", 1);
  const isfsrvld0_ff_q = m.wire("isfsrvld0_ff_q", 1);
  const isfsrvld0_ff_se = m.wire("isfsrvld0_ff_se", 1);
  const isfsrvld0_ff_si = m.wire("isfsrvld0_ff_si", 1);
  const isfsr1_ff_din = m.wire("isfsr1_ff_din", 23);
  const isfsr1_ff_en = m.wire("isfsr1_ff_en", 1);
  const isfsr1_ff_q = m.wire("isfsr1_ff_q", 23);
  const isfsr1_ff_se = m.wire("isfsr1_ff_se", 1);
  const isfsr1_ff_si = m.wire("isfsr1_ff_si", 23);
  const isfsrvld1_ff_din = m.wire("isfsrvld1_ff_din", 1);
  const isfsrvld1_ff_en = m.wire("isfsrvld1_ff_en", 1);
  const isfsrvld1_ff_q = m.wire("isfsrvld1_ff_q", 1);
  const isfsrvld1_ff_se = m.wire("isfsrvld1_ff_se", 1);
  const isfsrvld1_ff_si = m.wire("isfsrvld1_ff_si", 1);
  const isfsr2_ff_din = m.wire("isfsr2_ff_din", 23);
  const isfsr2_ff_en = m.wire("isfsr2_ff_en", 1);
  const isfsr2_ff_q = m.wire("isfsr2_ff_q", 23);
  const isfsr2_ff_se = m.wire("isfsr2_ff_se", 1);
  const isfsr2_ff_si = m.wire("isfsr2_ff_si", 23);
  const isfsrvld2_ff_din = m.wire("isfsrvld2_ff_din", 1);
  const isfsrvld2_ff_en = m.wire("isfsrvld2_ff_en", 1);
  const isfsrvld2_ff_q = m.wire("isfsrvld2_ff_q", 1);
  const isfsrvld2_ff_se = m.wire("isfsrvld2_ff_se", 1);
  const isfsrvld2_ff_si = m.wire("isfsrvld2_ff_si", 1);
  const isfsr3_ff_din = m.wire("isfsr3_ff_din", 23);
  const isfsr3_ff_en = m.wire("isfsr3_ff_en", 1);
  const isfsr3_ff_q = m.wire("isfsr3_ff_q", 23);
  const isfsr3_ff_se = m.wire("isfsr3_ff_se", 1);
  const isfsr3_ff_si = m.wire("isfsr3_ff_si", 23);
  const isfsrvld3_ff_din = m.wire("isfsrvld3_ff_din", 1);
  const isfsrvld3_ff_en = m.wire("isfsrvld3_ff_en", 1);
  const isfsrvld3_ff_q = m.wire("isfsrvld3_ff_q", 1);
  const isfsrvld3_ff_se = m.wire("isfsrvld3_ff_se", 1);
  const isfsrvld3_ff_si = m.wire("isfsrvld3_ff_si", 1);
  const isfsr_msel_dout = m.wire("isfsr_msel_dout", 24);
  const isfsr_msel_sel0_l = m.wire("isfsr_msel_sel0_l", 1);
  const isfsr_msel_sel1_l = m.wire("isfsr_msel_sel1_l", 1);
  const isfsr_msel_sel2_l = m.wire("isfsr_msel_sel2_l", 1);
  const isfsr_msel_sel3_l = m.wire("isfsr_msel_sel3_l", 1);
  const ldxa_l1mx1_e_dout = m.wire("ldxa_l1mx1_e_dout", 48);
  const ldxa_l1mx1_e_sel0 = m.wire("ldxa_l1mx1_e_sel0", 1);
  const ldxa_l1mx1_e_sel1 = m.wire("ldxa_l1mx1_e_sel1", 1);
  const ldxa_l1mx1_e_sel2 = m.wire("ldxa_l1mx1_e_sel2", 1);
  const l1mx1_ff_q = m.wire("l1mx1_ff_q", 48);
  const l1mx1_ff_se = m.wire("l1mx1_ff_se", 1);
  const l1mx1_ff_si = m.wire("l1mx1_ff_si", 48);
  const ldxa_l1mx2_dout_2 = m.wire("ldxa_l1mx2_dout_2", 48);
  const ldxa_l1mx2_in0 = m.wire("ldxa_l1mx2_in0", 48);
  const ldxa_l1mx2_in2 = m.wire("ldxa_l1mx2_in2", 48);
  const ldxa_l1mx2_in3 = m.wire("ldxa_l1mx2_in3", 48);
  const ldxa_l1mx2_sel0 = m.wire("ldxa_l1mx2_sel0", 1);
  const ldxa_l1mx2_sel1 = m.wire("ldxa_l1mx2_sel1", 1);
  const ldxa_l1mx2_sel2 = m.wire("ldxa_l1mx2_sel2", 1);
  const ldxa_l1mx2_sel3 = m.wire("ldxa_l1mx2_sel3", 1);
  const ldxa_fmx_dout = m.wire("ldxa_fmx_dout", 64);
  const ldxa_fmx_in1 = m.wire("ldxa_fmx_in1", 64);
  const ldxa_fmx_in2 = m.wire("ldxa_fmx_in2", 64);
  const ldxa_fmx_sel0 = m.wire("ldxa_fmx_sel0", 1);
  const ldxa_fmx_sel1 = m.wire("ldxa_fmx_sel1", 1);
  const ldxa_fmx_sel2 = m.wire("ldxa_fmx_sel2", 1);
  const stgg_eldxa_q = m.wire("stgg_eldxa_q", 64);
  const stgg_eldxa_se = m.wire("stgg_eldxa_se", 1);
  const stgg_eldxa_si = m.wire("stgg_eldxa_si", 64);
  const tlu_dsfsr_flt_vld_0_0 = m.wire("tlu_dsfsr_flt_vld_0_0", 1);
  const tlu_dsfsr_flt_vld_1_1 = m.wire("tlu_dsfsr_flt_vld_1_1", 1);
  const tlu_dsfsr_flt_vld_2_2 = m.wire("tlu_dsfsr_flt_vld_2_2", 1);
  const tlu_dsfsr_flt_vld_3_3 = m.wire("tlu_dsfsr_flt_vld_3_3", 1);
  const tlu_isfsr_flt_vld_0_0 = m.wire("tlu_isfsr_flt_vld_0_0", 1);
  const tlu_isfsr_flt_vld_1_1 = m.wire("tlu_isfsr_flt_vld_1_1", 1);
  const tlu_isfsr_flt_vld_2_2 = m.wire("tlu_isfsr_flt_vld_2_2", 1);
  const tlu_isfsr_flt_vld_3_3 = m.wire("tlu_isfsr_flt_vld_3_3", 1);

  const rstff = m.instance("rstff", dffrl_asyncModule, { SIZE: 1 });
  rstff.field("din").connect(grst_l);
  rstff.field("clk").connect(clk);
  rstff.field("rst_l").connect(arst_l);
  rst_l.connect(rstff.field("q"));
  rstff.field("se").connect(se);
  rstff.field("si").connect(rstff_si);

  const stg_w = m.instance("stg_w", dff_s_192Module, { SIZE: 35 });
  stg_w.field("din").connect(ifu_tlu_pc_m);
  stg_w.field("clk").connect(clk);
  stg_w_q.connect(stg_w.field("q"));
  stg_w.field("se").connect(stg_w_se);
  stg_w.field("si").connect(stg_w_si);

  const stg_m = m.instance("stg_m", dff_s_25Module, { SIZE: 48 });
  stg_m.field("din").connect(exu_lsu_ldst_va_e);
  stg_m.field("clk").connect(clk);
  stg_m_q.connect(stg_m.field("q"));
  stg_m.field("se").connect(stg_m_se);
  stg_m.field("si").connect(stg_m_si);

  const stg_g = m.instance("stg_g", dff_s_25Module, { SIZE: 48 });
  stg_g.field("din").connect(ldst_va_m);
  stg_g.field("clk").connect(clk);
  stg_g_q.connect(stg_g.field("q"));
  stg_g.field("se").connect(stg_g_se);
  stg_g.field("si").connect(stg_g_si);

  const dstg_g = m.instance("dstg_g", dff_s_192Module, { SIZE: 35 });
  dstg_g.field("din").connect(lsu_tlu_tlb_dmp_va_m);
  dstg_g.field("clk").connect(clk);
  dstg_g_q.connect(dstg_g.field("q"));
  dstg_g.field("se").connect(dstg_g_se);
  dstg_g.field("si").connect(dstg_g_si);

  const dstg_d1 = m.instance("dstg_d1", dff_s_193Module, { SIZE: 40 });
  dstg_d1.field("din").connect(dstg_d1_din);
  dstg_d1.field("clk").connect(clk);
  dstg_d1_q.connect(dstg_d1.field("q"));
  dstg_d1.field("se").connect(dstg_d1_se);
  dstg_d1.field("si").connect(dstg_d1_si);

  const dmp_key_sel = m.instance("dmp_key_sel", dp_mux2es_194Module, { SIZE: 41 });
  dmp_key_sel_dout.connect(dmp_key_sel.field("dout"));
  dmp_key_sel.field("in0").connect(dmp_key_sel_in0);
  dmp_key_sel.field("in1").connect(dmp_key_sel_in1);
  dmp_key_sel.field("sel").connect(tlu_admp_key_sel);

  const stg_w2 = m.instance("stg_w2", dffrle_sModule, { SIZE: 41 });
  stg_w2.field("din").connect(dmp_key);
  stg_w2.field("rst_l").connect(tlb_access_rst_l);
  stg_w2.field("en").connect(stg_w2_en);
  stg_w2.field("clk").connect(clk);
  stg_w2_q.connect(stg_w2.field("q"));
  stg_w2.field("se").connect(stg_w2_se);
  stg_w2.field("si").connect(stg_w2_si);

  const tag_acc_ctxtmx = m.instance("tag_acc_ctxtmx", mux3ds_102Module, { SIZE: 13 });
  tag_acc_ctxtmx_dout.connect(tag_acc_ctxtmx.field("dout"));
  tag_acc_ctxtmx.field("in0").connect(lsu_tlu_pctxt_m);
  tag_acc_ctxtmx.field("in1").connect(tag_acc_ctxtmx_in1);
  tag_acc_ctxtmx.field("in2").connect(lsu_tlu_dside_ctxt_m);
  tag_acc_ctxtmx.field("sel0").connect(tag_acc_ctxtmx_sel0);
  tag_acc_ctxtmx.field("sel1").connect(tag_acc_ctxtmx_sel1);
  tag_acc_ctxtmx.field("sel2").connect(tag_acc_ctxtmx_sel2);

  const ctxt_stgg = m.instance("ctxt_stgg", dff_s_118Module, { SIZE: 13 });
  ctxt_stgg.field("din").connect(tag_access_ctxt_m);
  ctxt_stgg.field("clk").connect(clk);
  ctxt_stgg_q.connect(ctxt_stgg.field("q"));
  ctxt_stgg.field("se").connect(ctxt_stgg_se);
  ctxt_stgg.field("si").connect(ctxt_stgg_si);

  const dtag_access_dsel = m.instance("dtag_access_dsel", mux3ds_103Module, { SIZE: 48 });
  dtag_access_dsel_dout.connect(dtag_access_dsel.field("dout"));
  dtag_access_dsel.field("in0").connect(dtag_access_dsel_in0);
  dtag_access_dsel.field("in1").connect(dtag_access_dsel_in1);
  dtag_access_dsel.field("in2").connect(lsu_tlu_st_rs3_data_b47t0_g);
  dtag_access_dsel.field("sel0").connect(dtag_access_dsel_sel0);
  dtag_access_dsel.field("sel1").connect(dtag_access_dsel_sel1);
  dtag_access_dsel.field("sel2").connect(dtag_access_dsel_sel2);

  const dsfar_dsel = m.instance("dsfar_dsel", dp_mux2es_195Module, { SIZE: 48 });
  dsfar_dsel_dout.connect(dsfar_dsel.field("dout"));
  dsfar_dsel.field("in0").connect(dsfar_dsel_in0);
  dsfar_dsel.field("in1").connect(lsu_tlu_st_rs3_data_b47t0_g);
  dsfar_dsel.field("sel").connect(dmmu_any_sfsr_wr);

  const pctxt_stgm = m.instance("pctxt_stgm", dff_s_11Module, { SIZE: 6 });
  pctxt_stgm.field("din").connect(pctxt_stgm_din);
  pctxt_stgm.field("clk").connect(clk);
  pctxt_stgm_q.connect(pctxt_stgm.field("q"));
  pctxt_stgm.field("se").connect(pctxt_stgm_se);
  pctxt_stgm.field("si").connect(pctxt_stgm_si);

  const tsbbase_stgm = m.instance("tsbbase_stgm", dff_s_192Module, { SIZE: 35 });
  tsbbase_stgm.field("din").connect(tsb_base);
  tsbbase_stgm.field("clk").connect(clk);
  tsbbase_stgm_q.connect(tsbbase_stgm.field("q"));
  tsbbase_stgm.field("se").connect(tsbbase_stgm_se);
  tsbbase_stgm.field("si").connect(tsbbase_stgm_si);

  const stgd1_idttetg = m.instance("stgd1_idttetg", dffe_s_98Module, { SIZE: 10 });
  stgd1_idttetg.field("din").connect(stgd1_idttetg_din);
  stgd1_idttetg.field("en").connect(stgd1_idttetg_en);
  stgd1_idttetg.field("clk").connect(clk);
  stgd1_idttetg_q.connect(stgd1_idttetg.field("q"));
  stgd1_idttetg.field("se").connect(stgd1_idttetg_se);
  stgd1_idttetg.field("si").connect(stgd1_idttetg_si);

  const stgw2_ttetg = m.instance("stgw2_ttetg", dffe_s_196Module, { SIZE: 58 });
  stgw2_ttetg.field("din").connect(stgw2_ttetg_din);
  stgw2_ttetg.field("en").connect(stgw2_ttetg_en);
  stgw2_ttetg.field("clk").connect(clk);
  stgw2_ttetg_q.connect(stgw2_ttetg.field("q"));
  stgw2_ttetg.field("se").connect(stgw2_ttetg_se);
  stgw2_ttetg.field("si").connect(stgw2_ttetg_si);

  const stgw2_ttedt = m.instance("stgw2_ttedt", dffe_s_197Module, { SIZE: 42 });
  stgw2_ttedt.field("din").connect(idtte_data_g);
  stgw2_ttedt.field("en").connect(stgw2_ttedt_en);
  stgw2_ttedt.field("clk").connect(clk);
  stgw2_ttedt_q.connect(stgw2_ttedt.field("q"));
  stgw2_ttedt.field("se").connect(stgw2_ttedt_se);
  stgw2_ttedt.field("si").connect(stgw2_ttedt_si);

  const stgw2_ttetgpar = m.instance("stgw2_ttetgpar", dffe_s_78Module, { SIZE: 1 });
  stgw2_ttetgpar.field("din").connect(tlu_tlb_tag_invrt_parity_d1);
  stgw2_ttetgpar.field("en").connect(stgw2_ttetgpar_en);
  stgw2_ttetgpar.field("clk").connect(clk);
  tlu_tlb_tag_invrt_parity_d2.connect(stgw2_ttetgpar.field("q"));
  stgw2_ttetgpar.field("se").connect(stgw2_ttetgpar_se);
  stgw2_ttetgpar.field("si").connect(stgw2_ttetgpar_si);

  const stgw2_ttedtpar = m.instance("stgw2_ttedtpar", dffe_s_78Module, { SIZE: 1 });
  stgw2_ttedtpar.field("din").connect(tlu_tlb_data_invrt_parity);
  stgw2_ttedtpar.field("en").connect(stgw2_ttedtpar_en);
  stgw2_ttedtpar.field("clk").connect(clk);
  tlu_tlb_data_invrt_parity_d1.connect(stgw2_ttedtpar.field("q"));
  stgw2_ttedtpar.field("se").connect(stgw2_ttedtpar_se);
  stgw2_ttedtpar.field("si").connect(stgw2_ttedtpar_si);

  const stg_partd = m.instance("stg_partd", dff_s_4Module, { SIZE: 2 });
  stg_partd.field("din").connect(stg_partd_din);
  stg_partd.field("clk").connect(clk);
  stg_partd_q.connect(stg_partd.field("q"));
  stg_partd.field("se").connect(stg_partd_se);
  stg_partd.field("si").connect(stg_partd_si);

  const dsfar0_ff = m.instance("dsfar0_ff", dffe_s_130Module, { SIZE: 48 });
  dsfar0_ff.field("din").connect(dsfar_din);
  dsfar0_ff.field("en").connect(dsfar0_ff_en);
  dsfar0_ff.field("clk").connect(clk);
  dsfar0_ff_q.connect(dsfar0_ff.field("q"));
  dsfar0_ff.field("se").connect(dsfar0_ff_se);
  dsfar0_ff.field("si").connect(dsfar0_ff_si);

  const dsfar1_ff = m.instance("dsfar1_ff", dffe_s_130Module, { SIZE: 48 });
  dsfar1_ff.field("din").connect(dsfar_din);
  dsfar1_ff.field("en").connect(dsfar1_ff_en);
  dsfar1_ff.field("clk").connect(clk);
  dsfar1_ff_q.connect(dsfar1_ff.field("q"));
  dsfar1_ff.field("se").connect(dsfar1_ff_se);
  dsfar1_ff.field("si").connect(dsfar1_ff_si);

  const dsfar2_ff = m.instance("dsfar2_ff", dffe_s_130Module, { SIZE: 48 });
  dsfar2_ff.field("din").connect(dsfar_din);
  dsfar2_ff.field("en").connect(dsfar2_ff_en);
  dsfar2_ff.field("clk").connect(clk);
  dsfar2_ff_q.connect(dsfar2_ff.field("q"));
  dsfar2_ff.field("se").connect(dsfar2_ff_se);
  dsfar2_ff.field("si").connect(dsfar2_ff_si);

  const dsfar3_ff = m.instance("dsfar3_ff", dffe_s_130Module, { SIZE: 48 });
  dsfar3_ff.field("din").connect(dsfar_din);
  dsfar3_ff.field("en").connect(dsfar3_ff_en);
  dsfar3_ff.field("clk").connect(clk);
  dsfar3_ff_q.connect(dsfar3_ff.field("q"));
  dsfar3_ff.field("se").connect(dsfar3_ff_se);
  dsfar3_ff.field("si").connect(dsfar3_ff_si);

  const dsfar_mx = m.instance("dsfar_mx", mux4ds_198Module, { SIZE: 48 });
  dsfar_mx_dout.connect(dsfar_mx.field("dout"));
  dsfar_mx.field("in0").connect(dsfar0);
  dsfar_mx.field("in1").connect(dsfar1);
  dsfar_mx.field("in2").connect(dsfar2);
  dsfar_mx.field("in3").connect(dsfar3);
  dsfar_mx.field("sel0").connect(dsfar_mx_sel0);
  dsfar_mx.field("sel1").connect(dsfar_mx_sel1);
  dsfar_mx.field("sel2").connect(dsfar_mx_sel2);
  dsfar_mx.field("sel3").connect(dsfar_mx_sel3);

  const dsfsr_wdsel = m.instance("dsfsr_wdsel", dp_mux2es_199Module, { SIZE: 24 });
  dsfsr_wdsel_dout.connect(dsfsr_wdsel.field("dout"));
  dsfsr_wdsel.field("in0").connect(tlu_dsfsr_din_g);
  dsfsr_wdsel.field("in1").connect(dsfsr_wdsel_in1);
  dsfsr_wdsel.field("sel").connect(dmmu_any_sfsr_wr);

  const dsfsr0_ff = m.instance("dsfsr0_ff", dffe_s_200Module, { SIZE: 23 });
  dsfsr0_ff.field("din").connect(dsfsr0_ff_din);
  dsfsr0_ff.field("en").connect(dsfsr0_ff_en);
  dsfsr0_ff.field("clk").connect(clk);
  dsfsr0_ff_q.connect(dsfsr0_ff.field("q"));
  dsfsr0_ff.field("se").connect(dsfsr0_ff_se);
  dsfsr0_ff.field("si").connect(dsfsr0_ff_si);

  const dsfsr0vld_ff = m.instance("dsfsr0vld_ff", dffrle_s_201Module, { SIZE: 1 });
  dsfsr0vld_ff.field("din").connect(dsfsr0vld_ff_din);
  dsfsr0vld_ff.field("rst_l").connect(rst_l);
  dsfsr0vld_ff.field("en").connect(dsfsr0vld_ff_en);
  dsfsr0vld_ff.field("clk").connect(clk);
  dsfsr0vld_ff_q.connect(dsfsr0vld_ff.field("q"));
  dsfsr0vld_ff.field("se").connect(dsfsr0vld_ff_se);
  dsfsr0vld_ff.field("si").connect(dsfsr0vld_ff_si);

  const dsfsr1_ff = m.instance("dsfsr1_ff", dffe_s_200Module, { SIZE: 23 });
  dsfsr1_ff.field("din").connect(dsfsr1_ff_din);
  dsfsr1_ff.field("en").connect(dsfsr1_ff_en);
  dsfsr1_ff.field("clk").connect(clk);
  dsfsr1_ff_q.connect(dsfsr1_ff.field("q"));
  dsfsr1_ff.field("se").connect(dsfsr1_ff_se);
  dsfsr1_ff.field("si").connect(dsfsr1_ff_si);

  const dsfsr1vld_ff = m.instance("dsfsr1vld_ff", dffrle_s_201Module, { SIZE: 1 });
  dsfsr1vld_ff.field("din").connect(dsfsr1vld_ff_din);
  dsfsr1vld_ff.field("rst_l").connect(rst_l);
  dsfsr1vld_ff.field("en").connect(dsfsr1vld_ff_en);
  dsfsr1vld_ff.field("clk").connect(clk);
  dsfsr1vld_ff_q.connect(dsfsr1vld_ff.field("q"));
  dsfsr1vld_ff.field("se").connect(dsfsr1vld_ff_se);
  dsfsr1vld_ff.field("si").connect(dsfsr1vld_ff_si);

  const dsfsr2_ff = m.instance("dsfsr2_ff", dffe_s_200Module, { SIZE: 23 });
  dsfsr2_ff.field("din").connect(dsfsr2_ff_din);
  dsfsr2_ff.field("en").connect(dsfsr2_ff_en);
  dsfsr2_ff.field("clk").connect(clk);
  dsfsr2_ff_q.connect(dsfsr2_ff.field("q"));
  dsfsr2_ff.field("se").connect(dsfsr2_ff_se);
  dsfsr2_ff.field("si").connect(dsfsr2_ff_si);

  const dsfsr2vld_ff = m.instance("dsfsr2vld_ff", dffrle_s_201Module, { SIZE: 1 });
  dsfsr2vld_ff.field("din").connect(dsfsr2vld_ff_din);
  dsfsr2vld_ff.field("rst_l").connect(rst_l);
  dsfsr2vld_ff.field("en").connect(dsfsr2vld_ff_en);
  dsfsr2vld_ff.field("clk").connect(clk);
  dsfsr2vld_ff_q.connect(dsfsr2vld_ff.field("q"));
  dsfsr2vld_ff.field("se").connect(dsfsr2vld_ff_se);
  dsfsr2vld_ff.field("si").connect(dsfsr2vld_ff_si);

  const dsfsr3_ff = m.instance("dsfsr3_ff", dffe_s_200Module, { SIZE: 23 });
  dsfsr3_ff.field("din").connect(dsfsr3_ff_din);
  dsfsr3_ff.field("en").connect(dsfsr3_ff_en);
  dsfsr3_ff.field("clk").connect(clk);
  dsfsr3_ff_q.connect(dsfsr3_ff.field("q"));
  dsfsr3_ff.field("se").connect(dsfsr3_ff_se);
  dsfsr3_ff.field("si").connect(dsfsr3_ff_si);

  const dsfsr3vld_ff = m.instance("dsfsr3vld_ff", dffrle_s_201Module, { SIZE: 1 });
  dsfsr3vld_ff.field("din").connect(dsfsr3vld_ff_din);
  dsfsr3vld_ff.field("rst_l").connect(rst_l);
  dsfsr3vld_ff.field("en").connect(dsfsr3vld_ff_en);
  dsfsr3vld_ff.field("clk").connect(clk);
  dsfsr3vld_ff_q.connect(dsfsr3vld_ff.field("q"));
  dsfsr3vld_ff.field("se").connect(dsfsr3vld_ff_se);
  dsfsr3vld_ff.field("si").connect(dsfsr3vld_ff_si);

  const dsfsr_msel = m.instance("dsfsr_msel", dp_mux4ds_202Module, { SIZE: 24 });
  dsfsr_msel_dout.connect(dsfsr_msel.field("dout"));
  dsfsr_msel.field("in0").connect(dsfsr0);
  dsfsr_msel.field("in1").connect(dsfsr1);
  dsfsr_msel.field("in2").connect(dsfsr2);
  dsfsr_msel.field("in3").connect(dsfsr3);
  dsfsr_msel.field("sel0_l").connect(dsfsr_msel_sel0_l);
  dsfsr_msel.field("sel1_l").connect(dsfsr_msel_sel1_l);
  dsfsr_msel.field("sel2_l").connect(dsfsr_msel_sel2_l);
  dsfsr_msel.field("sel3_l").connect(dsfsr_msel_sel3_l);

  const isfsr_wdsel = m.instance("isfsr_wdsel", dp_mux2es_199Module, { SIZE: 24 });
  isfsr_wdsel_dout.connect(isfsr_wdsel.field("dout"));
  isfsr_wdsel.field("in0").connect(tlu_isfsr_din_g);
  isfsr_wdsel.field("in1").connect(isfsr_wdsel_in1);
  isfsr_wdsel.field("sel").connect(immu_any_sfsr_wr);

  const isfsr0_ff = m.instance("isfsr0_ff", dffe_s_200Module, { SIZE: 23 });
  isfsr0_ff.field("din").connect(isfsr0_ff_din);
  isfsr0_ff.field("en").connect(isfsr0_ff_en);
  isfsr0_ff.field("clk").connect(clk);
  isfsr0_ff_q.connect(isfsr0_ff.field("q"));
  isfsr0_ff.field("se").connect(isfsr0_ff_se);
  isfsr0_ff.field("si").connect(isfsr0_ff_si);

  const isfsrvld0_ff = m.instance("isfsrvld0_ff", dffrle_s_201Module, { SIZE: 1 });
  isfsrvld0_ff.field("din").connect(isfsrvld0_ff_din);
  isfsrvld0_ff.field("rst_l").connect(rst_l);
  isfsrvld0_ff.field("en").connect(isfsrvld0_ff_en);
  isfsrvld0_ff.field("clk").connect(clk);
  isfsrvld0_ff_q.connect(isfsrvld0_ff.field("q"));
  isfsrvld0_ff.field("se").connect(isfsrvld0_ff_se);
  isfsrvld0_ff.field("si").connect(isfsrvld0_ff_si);

  const isfsr1_ff = m.instance("isfsr1_ff", dffe_s_200Module, { SIZE: 23 });
  isfsr1_ff.field("din").connect(isfsr1_ff_din);
  isfsr1_ff.field("en").connect(isfsr1_ff_en);
  isfsr1_ff.field("clk").connect(clk);
  isfsr1_ff_q.connect(isfsr1_ff.field("q"));
  isfsr1_ff.field("se").connect(isfsr1_ff_se);
  isfsr1_ff.field("si").connect(isfsr1_ff_si);

  const isfsrvld1_ff = m.instance("isfsrvld1_ff", dffrle_s_201Module, { SIZE: 1 });
  isfsrvld1_ff.field("din").connect(isfsrvld1_ff_din);
  isfsrvld1_ff.field("rst_l").connect(rst_l);
  isfsrvld1_ff.field("en").connect(isfsrvld1_ff_en);
  isfsrvld1_ff.field("clk").connect(clk);
  isfsrvld1_ff_q.connect(isfsrvld1_ff.field("q"));
  isfsrvld1_ff.field("se").connect(isfsrvld1_ff_se);
  isfsrvld1_ff.field("si").connect(isfsrvld1_ff_si);

  const isfsr2_ff = m.instance("isfsr2_ff", dffe_s_200Module, { SIZE: 23 });
  isfsr2_ff.field("din").connect(isfsr2_ff_din);
  isfsr2_ff.field("en").connect(isfsr2_ff_en);
  isfsr2_ff.field("clk").connect(clk);
  isfsr2_ff_q.connect(isfsr2_ff.field("q"));
  isfsr2_ff.field("se").connect(isfsr2_ff_se);
  isfsr2_ff.field("si").connect(isfsr2_ff_si);

  const isfsrvld2_ff = m.instance("isfsrvld2_ff", dffrle_s_201Module, { SIZE: 1 });
  isfsrvld2_ff.field("din").connect(isfsrvld2_ff_din);
  isfsrvld2_ff.field("rst_l").connect(rst_l);
  isfsrvld2_ff.field("en").connect(isfsrvld2_ff_en);
  isfsrvld2_ff.field("clk").connect(clk);
  isfsrvld2_ff_q.connect(isfsrvld2_ff.field("q"));
  isfsrvld2_ff.field("se").connect(isfsrvld2_ff_se);
  isfsrvld2_ff.field("si").connect(isfsrvld2_ff_si);

  const isfsr3_ff = m.instance("isfsr3_ff", dffe_s_200Module, { SIZE: 23 });
  isfsr3_ff.field("din").connect(isfsr3_ff_din);
  isfsr3_ff.field("en").connect(isfsr3_ff_en);
  isfsr3_ff.field("clk").connect(clk);
  isfsr3_ff_q.connect(isfsr3_ff.field("q"));
  isfsr3_ff.field("se").connect(isfsr3_ff_se);
  isfsr3_ff.field("si").connect(isfsr3_ff_si);

  const isfsrvld3_ff = m.instance("isfsrvld3_ff", dffrle_s_201Module, { SIZE: 1 });
  isfsrvld3_ff.field("din").connect(isfsrvld3_ff_din);
  isfsrvld3_ff.field("rst_l").connect(rst_l);
  isfsrvld3_ff.field("en").connect(isfsrvld3_ff_en);
  isfsrvld3_ff.field("clk").connect(clk);
  isfsrvld3_ff_q.connect(isfsrvld3_ff.field("q"));
  isfsrvld3_ff.field("se").connect(isfsrvld3_ff_se);
  isfsrvld3_ff.field("si").connect(isfsrvld3_ff_si);

  const isfsr_msel = m.instance("isfsr_msel", dp_mux4ds_202Module, { SIZE: 24 });
  isfsr_msel_dout.connect(isfsr_msel.field("dout"));
  isfsr_msel.field("in0").connect(isfsr0);
  isfsr_msel.field("in1").connect(isfsr1);
  isfsr_msel.field("in2").connect(isfsr2);
  isfsr_msel.field("in3").connect(isfsr3);
  isfsr_msel.field("sel0_l").connect(isfsr_msel_sel0_l);
  isfsr_msel.field("sel1_l").connect(isfsr_msel_sel1_l);
  isfsr_msel.field("sel2_l").connect(isfsr_msel_sel2_l);
  isfsr_msel.field("sel3_l").connect(isfsr_msel_sel3_l);

  const ldxa_l1mx1_e = m.instance("ldxa_l1mx1_e", mux3ds_103Module, { SIZE: 48 });
  ldxa_l1mx1_e_dout.connect(ldxa_l1mx1_e.field("dout"));
  ldxa_l1mx1_e.field("in0").connect(tsb_ps0);
  ldxa_l1mx1_e.field("in1").connect(tsb_ps1);
  ldxa_l1mx1_e.field("in2").connect(tag_access_w2);
  ldxa_l1mx1_e.field("sel0").connect(ldxa_l1mx1_e_sel0);
  ldxa_l1mx1_e.field("sel1").connect(ldxa_l1mx1_e_sel1);
  ldxa_l1mx1_e.field("sel2").connect(ldxa_l1mx1_e_sel2);

  const l1mx1_ff = m.instance("l1mx1_ff", dff_s_25Module, { SIZE: 48 });
  l1mx1_ff.field("din").connect(ldxa_l1mx1_dout_e);
  l1mx1_ff.field("clk").connect(clk);
  l1mx1_ff_q.connect(l1mx1_ff.field("q"));
  l1mx1_ff.field("se").connect(l1mx1_ff_se);
  l1mx1_ff.field("si").connect(l1mx1_ff_si);

  const ldxa_l1mx2 = m.instance("ldxa_l1mx2", mux4ds_198Module, { SIZE: 48 });
  ldxa_l1mx2_dout_2.connect(ldxa_l1mx2.field("dout"));
  ldxa_l1mx2.field("in0").connect(ldxa_l1mx2_in0);
  ldxa_l1mx2.field("in1").connect(dsfar);
  ldxa_l1mx2.field("in2").connect(ldxa_l1mx2_in2);
  ldxa_l1mx2.field("in3").connect(ldxa_l1mx2_in3);
  ldxa_l1mx2.field("sel0").connect(ldxa_l1mx2_sel0);
  ldxa_l1mx2.field("sel1").connect(ldxa_l1mx2_sel1);
  ldxa_l1mx2.field("sel2").connect(ldxa_l1mx2_sel2);
  ldxa_l1mx2.field("sel3").connect(ldxa_l1mx2_sel3);

  const ldxa_fmx = m.instance("ldxa_fmx", mux3ds_127Module, { SIZE: 64 });
  ldxa_fmx_dout.connect(ldxa_fmx.field("dout"));
  ldxa_fmx.field("in0").connect(ldxa_l1mx1_dout_final);
  ldxa_fmx.field("in1").connect(ldxa_fmx_in1);
  ldxa_fmx.field("in2").connect(ldxa_fmx_in2);
  ldxa_fmx.field("sel0").connect(ldxa_fmx_sel0);
  ldxa_fmx.field("sel1").connect(ldxa_fmx_sel1);
  ldxa_fmx.field("sel2").connect(ldxa_fmx_sel2);

  const stgg_eldxa = m.instance("stgg_eldxa", dff_s_61Module, { SIZE: 64 });
  stgg_eldxa.field("din").connect(tlu_ldxa_data_m);
  stgg_eldxa.field("clk").connect(clk);
  stgg_eldxa_q.connect(stgg_eldxa.field("q"));
  stgg_eldxa.field("se").connect(stgg_eldxa_se);
  stgg_eldxa.field("si").connect(stgg_eldxa_si);

  m.at(source, 196, () => clk.connect(rclk));
  m.at(source, 266, () => dmp_key.connect(m.cat(
    dmp_va_d1.bits(34, 15), dmp_key_vld_d1.bits(5), dmp_va_d1.bits(14, 9),
    dmp_key_vld_d1.bits(4), dmp_va_d1.bits(8, 3), dmp_key_vld_d1.bits(3),
    dmp_va_d1.bits(2, 0), dmp_key_vld_d1.bits(2), dmp_key_vld_d1.bits(1),
    dmp_key_vld_d1.bits(0)
  )));
  m.at(source, 325, () => tlu_idtlb_dmp_key_g.connect(idtlb_dmp_key_pend));
  m.at(source, 370, () => ldst_va_masked_g.connect(ldst_va_g.bits(47, 32).and(m.cat(...Array(16).fill(tlu_addr_msk_g.not())))));
  m.at(source, 384, () => tlu_tag_access_ctxt_g.connect(tag_access_ctxt_g));
  const mra_wdata_part = lsu_tlu_st_rs3_data_b47t0_g.bits(3, 0);
  const mra_wdata_part_1 = lsu_tlu_st_rs3_data_b47t0_g.bits(47, 12);
  m.at(source, 396, () => mra_wdata.connect(m.cat(
    mra_wdata_part_1, m.lit(0, 8), mra_wdata_part, mra_wdata_part_1, m.lit(0, 8),
    mra_wdata_part, tag_access_wdata, lsu_tlu_st_rs3_data_b47t0_g.bits(10, 8),
    lsu_tlu_st_rs3_data_b47t0_g.bits(2, 0), m.lit(0, 6)
  )));
  m.at(source, 418, () => dtag_access_w2.connect(mra_rdata.bits(53, 19)));
  m.at(source, 421, () => tlu_dtag_access_w2.connect(dtag_access_w2));
  const tag_target_part = m.cat(...Array(16).fill(ldxa_l1mx1_dout_m.bits(47)));
  m.at(source, 450, () => tag_target.connect(m.cat(
    m.lit(0, 3), ldxa_l1mx1_dout_m.bits(12, 0), m.lit(0, 6), tag_target_part,
    ldxa_l1mx1_dout_m.bits(47, 22)
  )));
  m.at(source, 467, () => tsb_ps0.connect(mra_rdata.bits(149, 102)));
  m.at(source, 468, () => tsb_ps1.connect(mra_rdata.bits(101, 54)));
  m.at(source, 470, () => tlu_dtsb_split_w2.connect(tsb_ps0.bits(12)));
  m.at(source, 472, () => tlu_dtsb_size_w2.connect(tsb_ps0.bits(3, 0)));
  m.at(source, 479, () => tlu_ctxt_cfg_w2.connect(mra_rdata.bits(5, 0)));
  m.at(source, 492, () => tlu_itsb_split_w2.connect(tsb_ps1.bits(12)));
  m.at(source, 493, () => tlu_itsb_size_w2.connect(tsb_ps1.bits(3, 0)));
  m.at(source, 500, () => tsb_base.connect(m.mux(tlu_tsb_rd_ps0_sel, tsb_ps0.bits(47, 13), tsb_ps1.bits(47, 13))));
  m.at(source, 534, () => st_rs3_data_b63t59_g.connect(lsu_tlu_st_rs3_data_b63t59_g));
  m.at(source, 535, () => st_rs3_data_b39t8_g.connect(lsu_tlu_st_rs3_data_b47t0_g.bits(39, 8)));
  m.at(source, 536, () => st_rs3_data_b6t1_g.connect(lsu_tlu_st_rs3_data_b47t0_g.bits(6, 1)));
  m.at(source, 538, () => tag_access_w2.connect(mra_rdata.bits(53, 6)));
  const idtte_tag_vld_g_part = st_rs3_data_b63t59_g.bits(4);
  m.at(source, 541, () => idtte_tag_vld_g.connect(idtte_tag_vld_g_part));
  const idtte_tag_lock_g_part = st_rs3_data_b63t59_g.bits(2);
  const idtte_tag_lock_g_part_1 = st_rs3_data_b6t1_g.bits(5);
  m.at(source, 544, () => idtte_tag_lock_g.connect(m.mux(tlu_sun4r_tte_g, idtte_tag_lock_g_part_1, idtte_tag_lock_g_part)));
  m.at(source, 594, () => idtte_tag_b53t0_g.connect(m.cat(
    tag_access_w2.bits(47, 22), tlu_tte_tag_d1.bits(2), idtte_tag_vld_d1,
    idtte_tag_lock_d1, m.lit(1, 1), tag_access_w2.bits(21, 16), tlu_tte_tag_d1.bits(1),
    tag_access_w2.bits(15, 13), tlu_tte_tag_d1.bits(0), tag_access_w2.bits(12, 0)
  )));
  m.at(source, 607, () => idtte_tag_b58t55_g.connect(m.cat(tlu_tte_wr_pid_d1, tlu_tte_real_d1)));
  const idtte_data_sun4r_g_part = tlu_tte_tag_g.bits(0).not();
  const idtte_data_sun4r_g_part_1 = st_rs3_data_b39t8_g.bits(7, 5);
  const idtte_data_sun4r_g_part_2 = tlu_tte_tag_g.bits(1).not();
  const idtte_data_sun4r_g_part_3 = st_rs3_data_b39t8_g.bits(13, 8);
  const idtte_data_sun4r_g_part_4 = tlu_tte_tag_g.bits(2).not();
  const idtte_data_sun4r_g_part_5 = st_rs3_data_b39t8_g.bits(31, 14);
  m.at(source, 615, () => idtte_data_sun4r_g.connect(m.cat(
    idtte_data_sun4r_g_part_5, idtte_data_sun4r_g_part_4, idtte_data_sun4r_g_part_3,
    idtte_data_sun4r_g_part_2, idtte_data_sun4r_g_part_1, idtte_data_sun4r_g_part,
    idtte_tag_vld_g_part, st_rs3_data_b63t59_g.bits(1), st_rs3_data_b63t59_g.bits(0),
    idtte_tag_lock_g_part_1, st_rs3_data_b6t1_g.bits(4, 3), st_rs3_data_b6t1_g.bits(2),
    st_rs3_data_b6t1_g.bits(1), st_rs3_data_b6t1_g.bits(0), m.lit(0, 3)
  )));
  m.at(source, 633, () => idtte_data_sun4v_g.connect(m.cat(
    idtte_data_sun4r_g_part_5, idtte_data_sun4r_g_part_4, idtte_data_sun4r_g_part_3,
    idtte_data_sun4r_g_part_2, idtte_data_sun4r_g_part_1, idtte_data_sun4r_g_part,
    idtte_tag_vld_g_part, st_rs3_data_b63t59_g.bits(3), st_rs3_data_b39t8_g.bits(4),
    idtte_tag_lock_g_part, st_rs3_data_b39t8_g.bits(2, 1), st_rs3_data_b39t8_g.bits(3),
    st_rs3_data_b39t8_g.bits(0), idtte_tag_lock_g_part_1, m.lit(0, 3)
  )));
  m.at(source, 650, () => idtte_data_g.connect(m.mux(tlu_sun4r_tte_g, idtte_data_sun4r_g, idtte_data_sun4v_g)));
  m.at(source, 765, () => tlu_dtlb_tte_tag_w2.connect(m.cat(idtte_tag_b58t55_w2, parity_tag_d1, idtte_tag_b53t0_w2)));
  m.at(source, 766, () => tlu_itlb_tte_tag_w2.connect(m.cat(idtte_tag_b58t55_w2, parity_tag_d1, idtte_tag_b53t0_w2)));
  m.at(source, 767, () => tlu_dtlb_tte_data_w2.connect(m.cat(parity_data_d1, idtte_data_w2)));
  m.at(source, 768, () => tlu_itlb_tte_data_w2.connect(m.cat(parity_data_d1, idtte_data_w2)));
  const parity_tag_part = m.cat(
    idtte_tag_b58t55_w2, idtte_tag_b53t0_w2.bits(53, 27), idtte_tag_b53t0_w2.bits(25),
    idtte_tag_b53t0_w2.bits(23, 0)
  );
  m.at(source, 830, () => parity_tag.connect(tlu_tlb_tag_invrt_parity_d2.xor(parity_tag_part.xorR())));
  m.at(source, 833, () => parity_data.connect(tlu_tlb_data_invrt_parity_d1.xor(idtte_data_w2.xorR())));
  m.at(source, 854, () => dsfar_din.connect(dsfar_wdata));
  m.at(source, 1690, () => ldxa_l1mx1_dout_final.connect(m.mux(tlu_ldxa_l1mx1_sel.bits(0), tag_target, m.cat(tag_target_part, ldxa_l1mx1_dout_m))));
  rstff_si.connect(m.lit(0, 1));
  m.at(source, 214, () => pc_g.connect(stg_w_q));
  stg_w_se.connect(m.lit(0, 1));
  stg_w_si.connect(m.lit(0, 35));
  m.at(source, 224, () => ldst_va_m.connect(stg_m_q));
  stg_m_se.connect(m.lit(0, 1));
  stg_m_si.connect(m.lit(0, 48));
  m.at(source, 231, () => ldst_va_g.connect(stg_g_q));
  stg_g_se.connect(m.lit(0, 1));
  stg_g_si.connect(m.lit(0, 48));
  m.at(source, 238, () => tlb_dmp_va_g.connect(dstg_g_q));
  dstg_g_se.connect(m.lit(0, 1));
  dstg_g_si.connect(m.lit(0, 35));
  dstg_d1_din.connect(m.cat(tlb_dmp_va_g, tlu_dmp_key_vld_g));
  m.at(source, 249, () => tlu_dmp_key_vld_d1.connect(dstg_d1_q.bits(4, 0)));
  m.at(source, 249, () => tlb_dmp_va_d1.connect(dstg_d1_q.bits(39, 5)));
  dstg_d1_se.connect(m.lit(0, 1));
  dstg_d1_si.connect(m.lit(0, 40));
  m.at(source, 263, () => dmp_key_vld_d1.connect(dmp_key_sel_dout.bits(5, 0)));
  m.at(source, 263, () => dmp_va_d1.connect(dmp_key_sel_dout.bits(40, 6)));
  dmp_key_sel_in0.connect(m.cat(tlb_dmp_va_d1, tlu_dmp_key_vld_d1, tlu_tte_real_d1));
  dmp_key_sel_in1.connect(m.cat(
    tag_access_w2.bits(47, 13), m.lit(1, 1), tlu_tte_tag_d1, tlu_tte_real_d1,
    tlu_tte_real_d1
  ));
  stg_w2_en.connect(tlu_tlb_access_en_l_d1.not());
  m.at(source, 300, () => idtlb_dmp_key_pend.connect(stg_w2_q));
  stg_w2_se.connect(m.lit(0, 1));
  stg_w2_si.connect(m.lit(0, 41));
  m.at(source, 352, () => tag_access_ctxt_m.connect(tag_acc_ctxtmx_dout));
  tag_acc_ctxtmx_in1.connect(m.lit(0, 13));
  tag_acc_ctxtmx_sel0.connect(tlu_tag_access_ctxt_sel_m.bits(0));
  tag_acc_ctxtmx_sel1.connect(tlu_tag_access_ctxt_sel_m.bits(1));
  tag_acc_ctxtmx_sel2.connect(tlu_tag_access_ctxt_sel_m.bits(2));
  m.at(source, 363, () => tag_access_ctxt_g.connect(ctxt_stgg_q));
  ctxt_stgg_se.connect(m.lit(0, 1));
  ctxt_stgg_si.connect(m.lit(0, 13));
  m.at(source, 379, () => tag_access_wdata.connect(dtag_access_dsel_dout));
  dtag_access_dsel_in0.connect(m.cat(ldst_va_masked_g, ldst_va_g.bits(31, 13), tag_access_ctxt_g));
  dtag_access_dsel_in1.connect(m.cat(pc_g, tag_access_ctxt_g));
  dtag_access_dsel_sel0.connect(tag_access_wdata_sel.bits(0));
  dtag_access_dsel_sel1.connect(tag_access_wdata_sel.bits(1));
  dtag_access_dsel_sel2.connect(tag_access_wdata_sel.bits(2));
  m.at(source, 391, () => dsfar_wdata.connect(dsfar_dsel_dout));
  dsfar_dsel_in0.connect(m.cat(ldst_va_masked_g, ldst_va_g.bits(31, 0)));
  pctxt_stgm_din.connect(mra_rdata.bits(5, 0));
  m.at(source, 483, () => ptr_ctxt_cfg.connect(pctxt_stgm_q));
  pctxt_stgm_se.connect(m.lit(0, 1));
  pctxt_stgm_si.connect(m.lit(0, 6));
  m.at(source, 506, () => tlu_tsb_base_w2_d1.connect(tsbbase_stgm_q));
  tsbbase_stgm_se.connect(m.lit(0, 1));
  tsbbase_stgm_si.connect(m.lit(0, 35));
  stgd1_idttetg_din.connect(m.cat(
    idtte_tag_vld_g, idtte_tag_lock_g, tlu_tte_tag_g, tlu_tte_wr_pid_g, tlu_tte_real_g,
    tlu_tlb_tag_invrt_parity
  ));
  stgd1_idttetg_en.connect(tlu_lng_ltncy_en_l.not());
  m.at(source, 565, () => tlu_tlb_tag_invrt_parity_d1.connect(stgd1_idttetg_q.bits(0)));
  m.at(source, 565, () => tlu_tte_real_d1.connect(stgd1_idttetg_q.bits(1)));
  m.at(source, 565, () => tlu_tte_wr_pid_d1.connect(stgd1_idttetg_q.bits(4, 2)));
  m.at(source, 565, () => tlu_tte_tag_d1.connect(stgd1_idttetg_q.bits(7, 5)));
  m.at(source, 565, () => idtte_tag_lock_d1.connect(stgd1_idttetg_q.bits(8)));
  m.at(source, 565, () => idtte_tag_vld_d1.connect(stgd1_idttetg_q.bits(9)));
  stgd1_idttetg_se.connect(m.lit(0, 1));
  stgd1_idttetg_si.connect(m.lit(0, 10));
  stgw2_ttetg_din.connect(m.cat(idtte_tag_b58t55_g, idtte_tag_b53t0_g));
  stgw2_ttetg_en.connect(tlu_tlb_access_en_l_d1.not());
  m.at(source, 692, () => idtte_tag_b53t0_w2.connect(stgw2_ttetg_q.bits(53, 0)));
  m.at(source, 692, () => idtte_tag_b58t55_w2.connect(stgw2_ttetg_q.bits(57, 54)));
  stgw2_ttetg_se.connect(m.lit(0, 1));
  stgw2_ttetg_si.connect(m.lit(0, 58));
  stgw2_ttedt_en.connect(tlu_lng_ltncy_en_l.not());
  m.at(source, 741, () => idtte_data_w2.connect(stgw2_ttedt_q));
  stgw2_ttedt_se.connect(m.lit(0, 1));
  stgw2_ttedt_si.connect(m.lit(0, 42));
  stgw2_ttetgpar_en.connect(tlu_tlb_access_en_l_d1.not());
  stgw2_ttetgpar_se.connect(m.lit(0, 1));
  stgw2_ttetgpar_si.connect(m.lit(0, 1));
  stgw2_ttedtpar_en.connect(tlu_lng_ltncy_en_l.not());
  stgw2_ttedtpar_se.connect(m.lit(0, 1));
  stgw2_ttedtpar_si.connect(m.lit(0, 1));
  stg_partd_din.connect(m.cat(parity_tag, parity_data));
  m.at(source, 840, () => parity_data_d1.connect(stg_partd_q.bits(0)));
  m.at(source, 840, () => parity_tag_d1.connect(stg_partd_q.bits(1)));
  stg_partd_se.connect(m.lit(0, 1));
  stg_partd_si.connect(m.lit(0, 2));
  dsfar0_ff_en.connect(dmmu_sfar_wr_en_l.bits(0).not());
  m.at(source, 874, () => dsfar0.connect(dsfar0_ff_q));
  dsfar0_ff_se.connect(m.lit(0, 1));
  dsfar0_ff_si.connect(m.lit(0, 48));
  dsfar1_ff_en.connect(dmmu_sfar_wr_en_l.bits(1).not());
  m.at(source, 915, () => dsfar1.connect(dsfar1_ff_q));
  dsfar1_ff_se.connect(m.lit(0, 1));
  dsfar1_ff_si.connect(m.lit(0, 48));
  dsfar2_ff_en.connect(dmmu_sfar_wr_en_l.bits(2).not());
  m.at(source, 955, () => dsfar2.connect(dsfar2_ff_q));
  dsfar2_ff_se.connect(m.lit(0, 1));
  dsfar2_ff_si.connect(m.lit(0, 48));
  dsfar3_ff_en.connect(dmmu_sfar_wr_en_l.bits(3).not());
  m.at(source, 996, () => dsfar3.connect(dsfar3_ff_q));
  dsfar3_ff_se.connect(m.lit(0, 1));
  dsfar3_ff_si.connect(m.lit(0, 48));
  m.at(source, 1027, () => dsfar.connect(dsfar_mx_dout));
  dsfar_mx_sel0.connect(tlu_slxa_thrd_sel.bits(0));
  dsfar_mx_sel1.connect(tlu_slxa_thrd_sel.bits(1));
  dsfar_mx_sel2.connect(tlu_slxa_thrd_sel.bits(2));
  dsfar_mx_sel3.connect(tlu_slxa_thrd_sel.bits(3));
  m.at(source, 1042, () => dsfsr_din.connect(dsfsr_wdsel_dout));
  dsfsr_wdsel_in1.connect(m.cat(
    lsu_tlu_st_rs3_data_b47t0_g.bits(23, 16), m.lit(0, 2),
    lsu_tlu_st_rs3_data_b47t0_g.bits(13, 0)
  ));
  dsfsr0_ff_din.connect(dsfsr_din.bits(23, 1));
  dsfsr0_ff_en.connect(dmmu_sfsr_wr_en_l.bits(0).not());
  dsfsr0_ff_se.connect(m.lit(0, 1));
  dsfsr0_ff_si.connect(m.lit(0, 23));
  dsfsr0vld_ff_din.connect(dsfsr_din.bits(0));
  dsfsr0vld_ff_en.connect(dmmu_sfsr_wr_en_l.bits(0).not());
  dsfsr0vld_ff_se.connect(m.lit(0, 1));
  dsfsr0vld_ff_si.connect(m.lit(0, 1));
  dsfsr1_ff_din.connect(dsfsr_din.bits(23, 1));
  dsfsr1_ff_en.connect(dmmu_sfsr_wr_en_l.bits(1).not());
  dsfsr1_ff_se.connect(m.lit(0, 1));
  dsfsr1_ff_si.connect(m.lit(0, 23));
  dsfsr1vld_ff_din.connect(dsfsr_din.bits(0));
  dsfsr1vld_ff_en.connect(dmmu_sfsr_wr_en_l.bits(1).not());
  dsfsr1vld_ff_se.connect(m.lit(0, 1));
  dsfsr1vld_ff_si.connect(m.lit(0, 1));
  dsfsr2_ff_din.connect(dsfsr_din.bits(23, 1));
  dsfsr2_ff_en.connect(dmmu_sfsr_wr_en_l.bits(2).not());
  dsfsr2_ff_se.connect(m.lit(0, 1));
  dsfsr2_ff_si.connect(m.lit(0, 23));
  dsfsr2vld_ff_din.connect(dsfsr_din.bits(0));
  dsfsr2vld_ff_en.connect(dmmu_sfsr_wr_en_l.bits(2).not());
  dsfsr2vld_ff_se.connect(m.lit(0, 1));
  dsfsr2vld_ff_si.connect(m.lit(0, 1));
  dsfsr3_ff_din.connect(dsfsr_din.bits(23, 1));
  dsfsr3_ff_en.connect(dmmu_sfsr_wr_en_l.bits(3).not());
  dsfsr3_ff_se.connect(m.lit(0, 1));
  dsfsr3_ff_si.connect(m.lit(0, 23));
  dsfsr3vld_ff_din.connect(dsfsr_din.bits(0));
  dsfsr3vld_ff_en.connect(dmmu_sfsr_wr_en_l.bits(3).not());
  dsfsr3vld_ff_se.connect(m.lit(0, 1));
  dsfsr3vld_ff_si.connect(m.lit(0, 1));
  m.at(source, 1334, () => dsfsr.connect(dsfsr_msel_dout));
  dsfsr_msel_sel0_l.connect(tlu_slxa_thrd_sel.bits(0).not());
  dsfsr_msel_sel1_l.connect(tlu_slxa_thrd_sel.bits(1).not());
  dsfsr_msel_sel2_l.connect(tlu_slxa_thrd_sel.bits(2).not());
  dsfsr_msel_sel3_l.connect(tlu_slxa_thrd_sel.bits(3).not());
  m.at(source, 1350, () => isfsr_din.connect(isfsr_wdsel_dout));
  isfsr_wdsel_in1.connect(m.cat(
    lsu_tlu_st_rs3_data_b47t0_g.bits(23, 16), m.lit(0, 2),
    lsu_tlu_st_rs3_data_b47t0_g.bits(13, 0)
  ));
  isfsr0_ff_din.connect(isfsr_din.bits(23, 1));
  isfsr0_ff_en.connect(immu_sfsr_wr_en_l.bits(0).not());
  isfsr0_ff_se.connect(m.lit(0, 1));
  isfsr0_ff_si.connect(m.lit(0, 23));
  isfsrvld0_ff_din.connect(isfsr_din.bits(0));
  isfsrvld0_ff_en.connect(immu_sfsr_wr_en_l.bits(0).not());
  isfsrvld0_ff_se.connect(m.lit(0, 1));
  isfsrvld0_ff_si.connect(m.lit(0, 1));
  isfsr1_ff_din.connect(isfsr_din.bits(23, 1));
  isfsr1_ff_en.connect(immu_sfsr_wr_en_l.bits(1).not());
  isfsr1_ff_se.connect(m.lit(0, 1));
  isfsr1_ff_si.connect(m.lit(0, 23));
  isfsrvld1_ff_din.connect(isfsr_din.bits(0));
  isfsrvld1_ff_en.connect(immu_sfsr_wr_en_l.bits(1).not());
  isfsrvld1_ff_se.connect(m.lit(0, 1));
  isfsrvld1_ff_si.connect(m.lit(0, 1));
  isfsr2_ff_din.connect(isfsr_din.bits(23, 1));
  isfsr2_ff_en.connect(immu_sfsr_wr_en_l.bits(2).not());
  isfsr2_ff_se.connect(m.lit(0, 1));
  isfsr2_ff_si.connect(m.lit(0, 23));
  isfsrvld2_ff_din.connect(isfsr_din.bits(0));
  isfsrvld2_ff_en.connect(immu_sfsr_wr_en_l.bits(2).not());
  isfsrvld2_ff_se.connect(m.lit(0, 1));
  isfsrvld2_ff_si.connect(m.lit(0, 1));
  isfsr3_ff_din.connect(isfsr_din.bits(23, 1));
  isfsr3_ff_en.connect(immu_sfsr_wr_en_l.bits(3).not());
  isfsr3_ff_se.connect(m.lit(0, 1));
  isfsr3_ff_si.connect(m.lit(0, 23));
  isfsrvld3_ff_din.connect(isfsr_din.bits(0));
  isfsrvld3_ff_en.connect(immu_sfsr_wr_en_l.bits(3).not());
  isfsrvld3_ff_se.connect(m.lit(0, 1));
  isfsrvld3_ff_si.connect(m.lit(0, 1));
  m.at(source, 1634, () => isfsr.connect(isfsr_msel_dout));
  isfsr_msel_sel0_l.connect(tlu_slxa_thrd_sel.bits(0).not());
  isfsr_msel_sel1_l.connect(tlu_slxa_thrd_sel.bits(1).not());
  isfsr_msel_sel2_l.connect(tlu_slxa_thrd_sel.bits(2).not());
  isfsr_msel_sel3_l.connect(tlu_slxa_thrd_sel.bits(3).not());
  m.at(source, 1676, () => ldxa_l1mx1_dout_e.connect(ldxa_l1mx1_e_dout));
  ldxa_l1mx1_e_sel0.connect(tlu_ldxa_l1mx1_sel.bits(1));
  ldxa_l1mx1_e_sel1.connect(tlu_ldxa_l1mx1_sel.bits(2));
  ldxa_l1mx1_e_sel2.connect(tlu_ldxa_l1mx1_sel.bits(3));
  m.at(source, 1682, () => ldxa_l1mx1_dout_m.connect(l1mx1_ff_q));
  l1mx1_ff_se.connect(m.lit(0, 1));
  l1mx1_ff_si.connect(m.lit(0, 48));
  m.at(source, 1719, () => ldxa_l1mx2_dout.connect(ldxa_l1mx2_dout_2));
  ldxa_l1mx2_in0.connect(m.cat(m.lit(0, 24), dsfsr));
  ldxa_l1mx2_in2.connect(m.cat(m.lit(0, 24), isfsr));
  ldxa_l1mx2_in3.connect(m.cat(m.lit(0, 37), ptr_ctxt_cfg.bits(5, 3), m.lit(0, 5), ptr_ctxt_cfg.bits(2, 0)));
  ldxa_l1mx2_sel0.connect(tlu_ldxa_l1mx2_sel.bits(0));
  ldxa_l1mx2_sel1.connect(tlu_ldxa_l1mx2_sel.bits(1));
  ldxa_l1mx2_sel2.connect(tlu_ldxa_l1mx2_sel.bits(2));
  ldxa_l1mx2_sel3.connect(tlu_ldxa_l1mx2_sel.bits(3));
  m.at(source, 1731, () => tlu_ldxa_data_m.connect(ldxa_fmx_dout));
  ldxa_fmx_in1.connect(m.cat(m.cat(...Array(16).fill(ldxa_l1mx2_dout.bits(47))), ldxa_l1mx2_dout));
  ldxa_fmx_in2.connect(m.cat(m.cat(...Array(16).fill(tlu_idtsb_8k_ptr.bits(47))), tlu_idtsb_8k_ptr));
  ldxa_fmx_sel0.connect(tlu_ldxa_l2mx1_sel.bits(0));
  ldxa_fmx_sel1.connect(tlu_ldxa_l2mx1_sel.bits(1));
  ldxa_fmx_sel2.connect(tlu_ldxa_l2mx1_sel.bits(2));
  m.at(source, 1737, () => lsu_exu_ldxa_data_g.connect(stgg_eldxa_q));
  stgg_eldxa_se.connect(m.lit(0, 1));
  stgg_eldxa_si.connect(m.lit(0, 64));
  tlu_dsfsr_flt_vld_0_0.connect(dsfsr0vld_ff_q);
  tlu_dsfsr_flt_vld_1_1.connect(dsfsr1vld_ff_q);
  tlu_dsfsr_flt_vld_2_2.connect(dsfsr2vld_ff_q);
  tlu_dsfsr_flt_vld_3_3.connect(dsfsr3vld_ff_q);
  m.at(source, 1323, () => tlu_dsfsr_flt_vld.connect(m.cat(
    tlu_dsfsr_flt_vld_3_3, tlu_dsfsr_flt_vld_2_2, tlu_dsfsr_flt_vld_1_1,
    tlu_dsfsr_flt_vld_0_0
  )));
  tlu_isfsr_flt_vld_0_0.connect(isfsrvld0_ff_q);
  tlu_isfsr_flt_vld_1_1.connect(isfsrvld1_ff_q);
  tlu_isfsr_flt_vld_2_2.connect(isfsrvld2_ff_q);
  tlu_isfsr_flt_vld_3_3.connect(isfsrvld3_ff_q);
  m.at(source, 1623, () => tlu_isfsr_flt_vld.connect(m.cat(
    tlu_isfsr_flt_vld_3_3, tlu_isfsr_flt_vld_2_2, tlu_isfsr_flt_vld_1_1,
    tlu_isfsr_flt_vld_0_0
  )));
  m.at(source, 1088, () => dsfsr0.connect(m.cat(dsfsr0_ff_q, dsfsr0vld_ff_q)));
  m.at(source, 1158, () => dsfsr1.connect(m.cat(dsfsr1_ff_q, dsfsr1vld_ff_q)));
  m.at(source, 1228, () => dsfsr2.connect(m.cat(dsfsr2_ff_q, dsfsr2vld_ff_q)));
  m.at(source, 1298, () => dsfsr3.connect(m.cat(dsfsr3_ff_q, dsfsr3vld_ff_q)));
  m.at(source, 1397, () => isfsr0.connect(m.cat(isfsr0_ff_q, isfsrvld0_ff_q)));
  m.at(source, 1465, () => isfsr1.connect(m.cat(isfsr1_ff_q, isfsrvld1_ff_q)));
  m.at(source, 1533, () => isfsr2.connect(m.cat(isfsr2_ff_q, isfsrvld2_ff_q)));
  m.at(source, 1601, () => isfsr3.connect(m.cat(isfsr3_ff_q, isfsrvld3_ff_q)));
  so.connect(m.lit(0, 1));
}));
