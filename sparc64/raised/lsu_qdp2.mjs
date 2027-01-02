// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: lsu_qdp2.v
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
// T1-CPU/lsu/lsu_qdp2.v:45 (fixed configuration)
import { defineModule } from '@circt/circt';
import dffe_s_136Module from './dffe_s_136.mjs';
import mux4ds_137Module from './mux4ds_137.mjs';
import dffe_s_138Module from './dffe_s_138.mjs';
import mux2ds_139Module from './mux2ds_139.mjs';
import dffe_s_140Module from './dffe_s_140.mjs';
import mux4ds_99Module from './mux4ds_99.mjs';
import mux2ds_141Module from './mux2ds_141.mjs';
import mux4ds_12Module from './mux4ds_12.mjs';
import dff_s_61Module from './dff_s_61.mjs';
import mux2ds_128Module from './mux2ds_128.mjs';
import mux2ds_142Module from './mux2ds_142.mjs';
import lsu_dc_parity_gen_143Module from './lsu_dc_parity_gen_143.mjs';
import mux2ds_144Module from './mux2ds_144.mjs';
import dff_s_32Module from './dff_s_32.mjs';
import mux2ds_145Module from './mux2ds_145.mjs';

const source = "T1-CPU/lsu/lsu_qdp2.v";
export default defineModule("lsu_qdp2", m => m.at(source, 45, () => {
  const so = m.output("so", 1);
  const lsu_l2fill_data = m.output("lsu_l2fill_data", 64);
  const dfq_wdata = m.output("dfq_wdata", 152);
  const dfq_tid = m.output("dfq_tid", 2);
  const lsu_dcache_fill_data_e = m.output("lsu_dcache_fill_data_e", 144);
  const lsu_ifill_pkt = m.output("lsu_ifill_pkt", 144);
  const lsu_pcx_fwd_pkt = m.output("lsu_pcx_fwd_pkt", 108);
  const lsu_cpx_pkt_strm_ack = m.output("lsu_cpx_pkt_strm_ack", 1);
  const lsu_cpx_pkt_vld = m.output("lsu_cpx_pkt_vld", 1);
  const lsu_cpx_pkt_atm_st_cmplt = m.output("lsu_cpx_pkt_atm_st_cmplt", 1);
  const lsu_cpx_pkt_tid = m.output("lsu_cpx_pkt_tid", 2);
  const lsu_cpx_pkt_invwy = m.output("lsu_cpx_pkt_invwy", 2);
  const lsu_cpx_pkt_inv_pa = m.output("lsu_cpx_pkt_inv_pa", 5);
  const lsu_cpx_pkt_l2miss = m.output("lsu_cpx_pkt_l2miss", 1);
  const lsu_dfq_byp_invwy_vld = m.output("lsu_dfq_byp_invwy_vld", 1);
  const lsu_dfq_byp_type = m.output("lsu_dfq_byp_type", 6);
  const lsu_dfq_byp_flush = m.output("lsu_dfq_byp_flush", 1);
  const lsu_dfq_byp_tid = m.output("lsu_dfq_byp_tid", 2);
  const lsu_cpu_inv_data_b13to9 = m.output("lsu_cpu_inv_data_b13to9", 5);
  const lsu_cpu_inv_data_b7to2 = m.output("lsu_cpu_inv_data_b7to2", 6);
  const lsu_cpu_inv_data_b0 = m.output("lsu_cpu_inv_data_b0", 1);
  const lsu_iobrdge_wr_data = m.output("lsu_iobrdge_wr_data", 44);
  const lsu_iobrdge_tap_rq_type = m.output("lsu_iobrdge_tap_rq_type", 9);
  const lsu_cpx_pkt_perror_dinv = m.output("lsu_cpx_pkt_perror_dinv", 1);
  const lsu_cpx_pkt_perror_iinv = m.output("lsu_cpx_pkt_perror_iinv", 1);
  const lsu_cpx_pkt_perror_set = m.output("lsu_cpx_pkt_perror_set", 2);
  const lsu_cpx_pkt_ld_err = m.output("lsu_cpx_pkt_ld_err", 2);
  const lsu_dfq_byp_binit_st = m.output("lsu_dfq_byp_binit_st", 1);
  const lsu_cpx_pkt_binit_st = m.output("lsu_cpx_pkt_binit_st", 1);
  const lsu_cpx_pkt_prefetch = m.output("lsu_cpx_pkt_prefetch", 1);
  const lsu_cpx_pkt_prefetch2 = m.output("lsu_cpx_pkt_prefetch2", 1);
  const lsu_dfq_byp_cpx_inv = m.output("lsu_dfq_byp_cpx_inv", 1);
  const lsu_dfq_byp_stack_adr_b54 = m.output("lsu_dfq_byp_stack_adr_b54", 2);
  const lsu_dfq_byp_stack_wrway = m.output("lsu_dfq_byp_stack_wrway", 2);
  const lsu_dfq_byp_atm = m.output("lsu_dfq_byp_atm", 1);
  const dcache_iob_addr_e = m.output("dcache_iob_addr_e", 8);
  const st_dcfill_addr = m.output("st_dcfill_addr", 11);
  const lsu_st_way_e = m.output("lsu_st_way_e", 2);
  const lsu_dcache_iob_way_e = m.output("lsu_dcache_iob_way_e", 2);
  const lsu_st_dcfill_size_e = m.output("lsu_st_dcfill_size_e", 2);
  const lsu_cpx_pkt_ifill_type = m.output("lsu_cpx_pkt_ifill_type", 1);
  const lsu_cpx_pkt_atomic = m.output("lsu_cpx_pkt_atomic", 1);
  const rst_tri_en = m.input("rst_tri_en", 1);
  const rclk = m.input("rclk", 1);
  const si = m.input("si", 1);
  const se = m.input("se", 1);
  const lsu_dfill_data_sel_hi = m.input("lsu_dfill_data_sel_hi", 1);
  const dfq_byp_ff_en = m.input("dfq_byp_ff_en", 1);
  const dfq_rd_vld_d1 = m.input("dfq_rd_vld_d1", 1);
  const dfq_rdata = m.input("dfq_rdata", 152);
  const cpx_spc_data_cx = m.input("cpx_spc_data_cx", 145);
  const stb_rdata_ramd_buf = m.input("stb_rdata_ramd_buf", 70);
  const stb_rdata_ramd_b74_buf = m.input("stb_rdata_ramd_b74_buf", 1);
  const stb_rdata_ramc_buf = m.input("stb_rdata_ramc_buf", 6);
  const lsu_stb_pcx_rvld_d1 = m.input("lsu_stb_pcx_rvld_d1", 1);
  const lsu_diagnstc_wr_data_e = m.input("lsu_diagnstc_wr_data_e", 64);
  const lsu_diagnstc_dc_prty_invrt_e = m.input("lsu_diagnstc_dc_prty_invrt_e", 8);
  const mbist_write_data = m.input("mbist_write_data", 8);
  const cpx_fwd_pkt_en_cx = m.input("cpx_fwd_pkt_en_cx", 1);
  const lsu_cpu_dcd_sel = m.input("lsu_cpu_dcd_sel", 8);
  const lsu_cpu_uhlf_sel = m.input("lsu_cpu_uhlf_sel", 1);
  const lsu_cpxpkt_type_dcd_cx = m.input("lsu_cpxpkt_type_dcd_cx", 6);
  const lsu_dc_iob_access_e = m.input("lsu_dc_iob_access_e", 1);
  const lsu_dcfill_data_mx_sel_e = m.input("lsu_dcfill_data_mx_sel_e", 1);
  const lsu_cpx_spc_inv_vld = m.input("lsu_cpx_spc_inv_vld", 1);
  const lsu_cpx_thrdid = m.input("lsu_cpx_thrdid", 4);
  const lsu_cpx_stack_dcfill_vld = m.input("lsu_cpx_stack_dcfill_vld", 1);
  const pcx_rq_for_stb_d1 = m.input("pcx_rq_for_stb_d1", 4);
  const lsu_dfq_ld_vld = m.input("lsu_dfq_ld_vld", 1);
  const lsu_dfq_st_vld = m.input("lsu_dfq_st_vld", 1);
  const lsu_dfq_ldst_vld = m.input("lsu_dfq_ldst_vld", 1);

  const cpx_cpulo_inv_data = m.wire("cpx_cpulo_inv_data", 14);
  const cpx_cpuhi_inv_data = m.wire("cpx_cpuhi_inv_data", 14);
  const stb_dfq_data_in = m.wire("stb_dfq_data_in", 83);
  const dfq_byp_mx_data = m.wire("dfq_byp_mx_data", 152);
  const dfq_byp_ff_data = m.wire("dfq_byp_ff_data", 151);
  const st_dcfill_data = m.wire("st_dcfill_data", 128);
  const dcache_wr_data = m.wire("dcache_wr_data", 64);
  const ldinv_dcfill_data = m.wire("ldinv_dcfill_data", 128);
  const lsu_dcfill_data = m.wire("lsu_dcfill_data", 128);
  const dcache_wr_parity_mod = m.wire("dcache_wr_parity_mod", 16);
  const cpx_fwd_pkt_din = m.wire("cpx_fwd_pkt_din", 108);
  const cpx_st_dcfill_wrway = m.wire("cpx_st_dcfill_wrway", 2);
  const stb_dcfill_data_mx = m.wire("stb_dcfill_data_mx", 83);
  const clk = m.wire("clk", 1);
  const lsu_cpu_inv_data = m.wire("lsu_cpu_inv_data", 14);
  const stb_dfq_pkt_data0 = m.wire("stb_dfq_pkt_data0", 83);
  const stb_dfq_pkt_data1 = m.wire("stb_dfq_pkt_data1", 83);
  const stb_dfq_pkt_data2 = m.wire("stb_dfq_pkt_data2", 83);
  const stb_dfq_pkt_data3 = m.wire("stb_dfq_pkt_data3", 83);
  const dcache_iob_data_e = m.wire("dcache_iob_data_e", 64);
  const dfq_st_data = m.wire("dfq_st_data", 152);
  const dfq_cpx_raw_wdata = m.wire("dfq_cpx_raw_wdata", 152);
  const cpx_st_ack_addr_b54 = m.wire("cpx_st_ack_addr_b54", 2);
  const cpx_cpulo_dcfill_wrway = m.wire("cpx_cpulo_dcfill_wrway", 14);
  const cpx_cpuhi_dcfill_wrway = m.wire("cpx_cpuhi_dcfill_wrway", 14);
  const cpx_st_dcfill_wrway_sel = m.wire("cpx_st_dcfill_wrway_sel", 14);
  const st_dcfill_wrway_mxsel = m.wire("st_dcfill_wrway_mxsel", 4);
  const diagnstc_wr_data = m.wire("diagnstc_wr_data", 64);
  const dcache_wr_parity = m.wire("dcache_wr_parity", 16);
  const ld_unc_error = m.wire("ld_unc_error", 1);
  const parity_byte_flip = m.wire("parity_byte_flip", 16);
  const diagnstc_wr_parity = m.wire("diagnstc_wr_parity", 16);
  const misc_fill_data_e = m.wire("misc_fill_data_e", 64);
  const mbist_write_data_d1 = m.wire("mbist_write_data_d1", 8);
  const misc_fill_parity_e = m.wire("misc_fill_parity_e", 4);
  const l2fill_data_e = m.wire("l2fill_data_e", 64);
  const stb_dfq_byp0_ff_en = m.wire("stb_dfq_byp0_ff_en", 1);
  const stb_dfq_byp0_ff_q = m.wire("stb_dfq_byp0_ff_q", 83);
  const stb_dfq_byp0_ff_se = m.wire("stb_dfq_byp0_ff_se", 1);
  const stb_dfq_byp0_ff_si = m.wire("stb_dfq_byp0_ff_si", 83);
  const stb_dfq_byp1_ff_en = m.wire("stb_dfq_byp1_ff_en", 1);
  const stb_dfq_byp1_ff_q = m.wire("stb_dfq_byp1_ff_q", 83);
  const stb_dfq_byp1_ff_se = m.wire("stb_dfq_byp1_ff_se", 1);
  const stb_dfq_byp1_ff_si = m.wire("stb_dfq_byp1_ff_si", 83);
  const stb_dfq_byp2_ff_en = m.wire("stb_dfq_byp2_ff_en", 1);
  const stb_dfq_byp2_ff_q = m.wire("stb_dfq_byp2_ff_q", 83);
  const stb_dfq_byp2_ff_se = m.wire("stb_dfq_byp2_ff_se", 1);
  const stb_dfq_byp2_ff_si = m.wire("stb_dfq_byp2_ff_si", 83);
  const stb_dfq_byp3_ff_en = m.wire("stb_dfq_byp3_ff_en", 1);
  const stb_dfq_byp3_ff_q = m.wire("stb_dfq_byp3_ff_q", 83);
  const stb_dfq_byp3_ff_se = m.wire("stb_dfq_byp3_ff_se", 1);
  const stb_dfq_byp3_ff_si = m.wire("stb_dfq_byp3_ff_si", 83);
  const stb_data_mx_dout = m.wire("stb_data_mx_dout", 83);
  const stb_data_mx_sel0 = m.wire("stb_data_mx_sel0", 1);
  const stb_data_mx_sel1 = m.wire("stb_data_mx_sel1", 1);
  const stb_data_mx_sel2 = m.wire("stb_data_mx_sel2", 1);
  const stb_data_mx_sel3 = m.wire("stb_data_mx_sel3", 1);
  const fwdpkt_ff_q = m.wire("fwdpkt_ff_q", 108);
  const fwdpkt_ff_se = m.wire("fwdpkt_ff_se", 1);
  const fwdpkt_ff_si = m.wire("fwdpkt_ff_si", 108);
  const dfq_st_data_mx_dout = m.wire("dfq_st_data_mx_dout", 152);
  const dfq_st_data_mx_sel1 = m.wire("dfq_st_data_mx_sel1", 1);
  const dfq_byp_mx_dout = m.wire("dfq_byp_mx_dout", 152);
  const dfq_byp_mx_sel1 = m.wire("dfq_byp_mx_sel1", 1);
  const dfq_data_stg_din = m.wire("dfq_data_stg_din", 151);
  const dfq_data_stg_q = m.wire("dfq_data_stg_q", 151);
  const dfq_data_stg_se = m.wire("dfq_data_stg_se", 1);
  const dfq_data_stg_si = m.wire("dfq_data_stg_si", 151);
  const invfld_lo_sel_dout = m.wire("invfld_lo_sel_dout", 14);
  const invfld_lo_sel_in0 = m.wire("invfld_lo_sel_in0", 14);
  const invfld_lo_sel_in1 = m.wire("invfld_lo_sel_in1", 14);
  const invfld_lo_sel_in2 = m.wire("invfld_lo_sel_in2", 14);
  const invfld_lo_sel_in3 = m.wire("invfld_lo_sel_in3", 14);
  const invfld_lo_sel_sel0 = m.wire("invfld_lo_sel_sel0", 1);
  const invfld_lo_sel_sel1 = m.wire("invfld_lo_sel_sel1", 1);
  const invfld_lo_sel_sel2 = m.wire("invfld_lo_sel_sel2", 1);
  const invfld_lo_sel_sel3 = m.wire("invfld_lo_sel_sel3", 1);
  const invfld_hi_sel_dout = m.wire("invfld_hi_sel_dout", 14);
  const invfld_hi_sel_in0 = m.wire("invfld_hi_sel_in0", 14);
  const invfld_hi_sel_in1 = m.wire("invfld_hi_sel_in1", 14);
  const invfld_hi_sel_in2 = m.wire("invfld_hi_sel_in2", 14);
  const invfld_hi_sel_in3 = m.wire("invfld_hi_sel_in3", 14);
  const invfld_hi_sel_sel0 = m.wire("invfld_hi_sel_sel0", 1);
  const invfld_hi_sel_sel1 = m.wire("invfld_hi_sel_sel1", 1);
  const invfld_hi_sel_sel2 = m.wire("invfld_hi_sel_sel2", 1);
  const invfld_hi_sel_sel3 = m.wire("invfld_hi_sel_sel3", 1);
  const invfld_sel_dout = m.wire("invfld_sel_dout", 14);
  const invfld_sel_sel0 = m.wire("invfld_sel_sel0", 1);
  const st_dcfill_wrway_lo_dout = m.wire("st_dcfill_wrway_lo_dout", 14);
  const st_dcfill_wrway_lo_in0 = m.wire("st_dcfill_wrway_lo_in0", 14);
  const st_dcfill_wrway_lo_in1 = m.wire("st_dcfill_wrway_lo_in1", 14);
  const st_dcfill_wrway_lo_in2 = m.wire("st_dcfill_wrway_lo_in2", 14);
  const st_dcfill_wrway_lo_in3 = m.wire("st_dcfill_wrway_lo_in3", 14);
  const st_dcfill_wrway_lo_sel0 = m.wire("st_dcfill_wrway_lo_sel0", 1);
  const st_dcfill_wrway_lo_sel1 = m.wire("st_dcfill_wrway_lo_sel1", 1);
  const st_dcfill_wrway_lo_sel2 = m.wire("st_dcfill_wrway_lo_sel2", 1);
  const st_dcfill_wrway_lo_sel3 = m.wire("st_dcfill_wrway_lo_sel3", 1);
  const st_dcfill_wrway_hi_dout = m.wire("st_dcfill_wrway_hi_dout", 14);
  const st_dcfill_wrway_hi_in0 = m.wire("st_dcfill_wrway_hi_in0", 14);
  const st_dcfill_wrway_hi_in1 = m.wire("st_dcfill_wrway_hi_in1", 14);
  const st_dcfill_wrway_hi_in2 = m.wire("st_dcfill_wrway_hi_in2", 14);
  const st_dcfill_wrway_hi_in3 = m.wire("st_dcfill_wrway_hi_in3", 14);
  const st_dcfill_wrway_hi_sel0 = m.wire("st_dcfill_wrway_hi_sel0", 1);
  const st_dcfill_wrway_hi_sel1 = m.wire("st_dcfill_wrway_hi_sel1", 1);
  const st_dcfill_wrway_hi_sel2 = m.wire("st_dcfill_wrway_hi_sel2", 1);
  const st_dcfill_wrway_hi_sel3 = m.wire("st_dcfill_wrway_hi_sel3", 1);
  const st_dcfill_wrway_sel_dout = m.wire("st_dcfill_wrway_sel_dout", 14);
  const st_dcfill_wrway_sel_sel0 = m.wire("st_dcfill_wrway_sel_sel0", 1);
  const st_dcfill_wrway_sel_b54_dout = m.wire("st_dcfill_wrway_sel_b54_dout", 2);
  const st_dcfill_wrway_sel_b54_in0 = m.wire("st_dcfill_wrway_sel_b54_in0", 2);
  const st_dcfill_wrway_sel_b54_in1 = m.wire("st_dcfill_wrway_sel_b54_in1", 2);
  const st_dcfill_wrway_sel_b54_in2 = m.wire("st_dcfill_wrway_sel_b54_in2", 2);
  const st_dcfill_wrway_sel_b54_in3 = m.wire("st_dcfill_wrway_sel_b54_in3", 2);
  const st_dcfill_wrway_sel_b54_sel0 = m.wire("st_dcfill_wrway_sel_b54_sel0", 1);
  const st_dcfill_wrway_sel_b54_sel1 = m.wire("st_dcfill_wrway_sel_b54_sel1", 1);
  const st_dcfill_wrway_sel_b54_sel2 = m.wire("st_dcfill_wrway_sel_b54_sel2", 1);
  const st_dcfill_wrway_sel_b54_sel3 = m.wire("st_dcfill_wrway_sel_b54_sel3", 1);
  const diagnstc_wr_data_ff_q = m.wire("diagnstc_wr_data_ff_q", 64);
  const diagnstc_wr_data_ff_se = m.wire("diagnstc_wr_data_ff_se", 1);
  const diagnstc_wr_data_ff_si = m.wire("diagnstc_wr_data_ff_si", 64);
  const dcwr_sel_dout = m.wire("dcwr_sel_dout", 64);
  const dcwr_sel_in0 = m.wire("dcwr_sel_in0", 64);
  const dcwr_sel_sel1 = m.wire("dcwr_sel_sel1", 1);
  const dfq_pkt_src_dout = m.wire("dfq_pkt_src_dout", 128);
  const dfq_pkt_src_sel0 = m.wire("dfq_pkt_src_sel0", 1);
  const parity_gen_parity_out = m.wire("parity_gen_parity_out", 16);
  const dcache_wr_parity_mod_mux_dout = m.wire("dcache_wr_parity_mod_mux_dout", 16);
  const dcache_wr_parity_mod_mux_sel0 = m.wire("dcache_wr_parity_mod_mux_sel0", 1);
  const mbist_write_data_ff_q = m.wire("mbist_write_data_ff_q", 8);
  const mbist_write_data_ff_se = m.wire("mbist_write_data_ff_se", 1);
  const mbist_write_data_ff_si = m.wire("mbist_write_data_ff_si", 8);
  const misc_fill_data_e_mux_dout = m.wire("misc_fill_data_e_mux_dout", 64);
  const misc_fill_data_e_mux_in1 = m.wire("misc_fill_data_e_mux_in1", 64);
  const misc_fill_data_e_mux_sel1 = m.wire("misc_fill_data_e_mux_sel1", 1);
  const lsu_dcache_fill_data_e_mux_dout = m.wire("lsu_dcache_fill_data_e_mux_dout", 144);
  const lsu_dcache_fill_data_e_mux_in0 = m.wire("lsu_dcache_fill_data_e_mux_in0", 144);
  const lsu_dcache_fill_data_e_mux_in1 = m.wire("lsu_dcache_fill_data_e_mux_in1", 144);
  const lsu_dcache_fill_data_e_mux_sel1 = m.wire("lsu_dcache_fill_data_e_mux_sel1", 1);
  const half_sel_dout = m.wire("half_sel_dout", 64);
  const half_sel_in0 = m.wire("half_sel_in0", 64);
  const half_sel_in1 = m.wire("half_sel_in1", 64);
  const half_sel_sel1 = m.wire("half_sel_sel1", 1);
  const stgm_l2fd_q = m.wire("stgm_l2fd_q", 64);
  const stgm_l2fd_si = m.wire("stgm_l2fd_si", 64);
  const lsu_dfq_byp_type_1_0 = m.wire("lsu_dfq_byp_type_1_0", 2);
  const lsu_dfq_byp_type_2_2 = m.wire("lsu_dfq_byp_type_2_2", 1);
  const lsu_dfq_byp_type_5_3 = m.wire("lsu_dfq_byp_type_5_3", 3);
  const st_dcfill_wrway_mxsel_0_0 = m.wire("st_dcfill_wrway_mxsel_0_0", 1);
  const st_dcfill_wrway_mxsel_1_1 = m.wire("st_dcfill_wrway_mxsel_1_1", 1);
  const st_dcfill_wrway_mxsel_2_2 = m.wire("st_dcfill_wrway_mxsel_2_2", 1);
  const st_dcfill_wrway_mxsel_3_3 = m.wire("st_dcfill_wrway_mxsel_3_3", 1);
  const cpx_st_ack_addr_b54_0_0 = m.wire("cpx_st_ack_addr_b54_0_0", 1);
  const cpx_st_ack_addr_b54_1_1 = m.wire("cpx_st_ack_addr_b54_1_1", 1);

  const stb_dfq_byp0_ff = m.instance("stb_dfq_byp0_ff", dffe_s_136Module, { SIZE: 83 });
  stb_dfq_byp0_ff.field("din").connect(stb_dfq_data_in);
  stb_dfq_byp0_ff.field("en").connect(stb_dfq_byp0_ff_en);
  stb_dfq_byp0_ff.field("clk").connect(clk);
  stb_dfq_byp0_ff_q.connect(stb_dfq_byp0_ff.field("q"));
  stb_dfq_byp0_ff.field("se").connect(stb_dfq_byp0_ff_se);
  stb_dfq_byp0_ff.field("si").connect(stb_dfq_byp0_ff_si);

  const stb_dfq_byp1_ff = m.instance("stb_dfq_byp1_ff", dffe_s_136Module, { SIZE: 83 });
  stb_dfq_byp1_ff.field("din").connect(stb_dfq_data_in);
  stb_dfq_byp1_ff.field("en").connect(stb_dfq_byp1_ff_en);
  stb_dfq_byp1_ff.field("clk").connect(clk);
  stb_dfq_byp1_ff_q.connect(stb_dfq_byp1_ff.field("q"));
  stb_dfq_byp1_ff.field("se").connect(stb_dfq_byp1_ff_se);
  stb_dfq_byp1_ff.field("si").connect(stb_dfq_byp1_ff_si);

  const stb_dfq_byp2_ff = m.instance("stb_dfq_byp2_ff", dffe_s_136Module, { SIZE: 83 });
  stb_dfq_byp2_ff.field("din").connect(stb_dfq_data_in);
  stb_dfq_byp2_ff.field("en").connect(stb_dfq_byp2_ff_en);
  stb_dfq_byp2_ff.field("clk").connect(clk);
  stb_dfq_byp2_ff_q.connect(stb_dfq_byp2_ff.field("q"));
  stb_dfq_byp2_ff.field("se").connect(stb_dfq_byp2_ff_se);
  stb_dfq_byp2_ff.field("si").connect(stb_dfq_byp2_ff_si);

  const stb_dfq_byp3_ff = m.instance("stb_dfq_byp3_ff", dffe_s_136Module, { SIZE: 83 });
  stb_dfq_byp3_ff.field("din").connect(stb_dfq_data_in);
  stb_dfq_byp3_ff.field("en").connect(stb_dfq_byp3_ff_en);
  stb_dfq_byp3_ff.field("clk").connect(clk);
  stb_dfq_byp3_ff_q.connect(stb_dfq_byp3_ff.field("q"));
  stb_dfq_byp3_ff.field("se").connect(stb_dfq_byp3_ff_se);
  stb_dfq_byp3_ff.field("si").connect(stb_dfq_byp3_ff_si);

  const stb_data_mx = m.instance("stb_data_mx", mux4ds_137Module, { SIZE: 83 });
  stb_data_mx_dout.connect(stb_data_mx.field("dout"));
  stb_data_mx.field("in0").connect(stb_dfq_pkt_data0);
  stb_data_mx.field("in1").connect(stb_dfq_pkt_data1);
  stb_data_mx.field("in2").connect(stb_dfq_pkt_data2);
  stb_data_mx.field("in3").connect(stb_dfq_pkt_data3);
  stb_data_mx.field("sel0").connect(stb_data_mx_sel0);
  stb_data_mx.field("sel1").connect(stb_data_mx_sel1);
  stb_data_mx.field("sel2").connect(stb_data_mx_sel2);
  stb_data_mx.field("sel3").connect(stb_data_mx_sel3);

  const fwdpkt_ff = m.instance("fwdpkt_ff", dffe_s_138Module, { SIZE: 108 });
  fwdpkt_ff.field("din").connect(cpx_fwd_pkt_din);
  fwdpkt_ff.field("en").connect(cpx_fwd_pkt_en_cx);
  fwdpkt_ff.field("clk").connect(clk);
  fwdpkt_ff_q.connect(fwdpkt_ff.field("q"));
  fwdpkt_ff.field("se").connect(fwdpkt_ff_se);
  fwdpkt_ff.field("si").connect(fwdpkt_ff_si);

  const dfq_st_data_mx = m.instance("dfq_st_data_mx", mux2ds_139Module, { SIZE: 152 });
  dfq_st_data_mx_dout.connect(dfq_st_data_mx.field("dout"));
  dfq_st_data_mx.field("in0").connect(dfq_st_data);
  dfq_st_data_mx.field("in1").connect(dfq_cpx_raw_wdata);
  dfq_st_data_mx.field("sel0").connect(lsu_cpx_stack_dcfill_vld);
  dfq_st_data_mx.field("sel1").connect(dfq_st_data_mx_sel1);

  const dfq_byp_mx = m.instance("dfq_byp_mx", mux2ds_139Module, { SIZE: 152 });
  dfq_byp_mx_dout.connect(dfq_byp_mx.field("dout"));
  dfq_byp_mx.field("in0").connect(dfq_rdata);
  dfq_byp_mx.field("in1").connect(dfq_cpx_raw_wdata);
  dfq_byp_mx.field("sel0").connect(dfq_rd_vld_d1);
  dfq_byp_mx.field("sel1").connect(dfq_byp_mx_sel1);

  const dfq_data_stg = m.instance("dfq_data_stg", dffe_s_140Module, { SIZE: 151 });
  dfq_data_stg.field("din").connect(dfq_data_stg_din);
  dfq_data_stg.field("en").connect(dfq_byp_ff_en);
  dfq_data_stg.field("clk").connect(clk);
  dfq_data_stg_q.connect(dfq_data_stg.field("q"));
  dfq_data_stg.field("se").connect(dfq_data_stg_se);
  dfq_data_stg.field("si").connect(dfq_data_stg_si);

  const invfld_lo_sel = m.instance("invfld_lo_sel", mux4ds_99Module, { SIZE: 14 });
  invfld_lo_sel_dout.connect(invfld_lo_sel.field("dout"));
  invfld_lo_sel.field("in0").connect(invfld_lo_sel_in0);
  invfld_lo_sel.field("in1").connect(invfld_lo_sel_in1);
  invfld_lo_sel.field("in2").connect(invfld_lo_sel_in2);
  invfld_lo_sel.field("in3").connect(invfld_lo_sel_in3);
  invfld_lo_sel.field("sel0").connect(invfld_lo_sel_sel0);
  invfld_lo_sel.field("sel1").connect(invfld_lo_sel_sel1);
  invfld_lo_sel.field("sel2").connect(invfld_lo_sel_sel2);
  invfld_lo_sel.field("sel3").connect(invfld_lo_sel_sel3);

  const invfld_hi_sel = m.instance("invfld_hi_sel", mux4ds_99Module, { SIZE: 14 });
  invfld_hi_sel_dout.connect(invfld_hi_sel.field("dout"));
  invfld_hi_sel.field("in0").connect(invfld_hi_sel_in0);
  invfld_hi_sel.field("in1").connect(invfld_hi_sel_in1);
  invfld_hi_sel.field("in2").connect(invfld_hi_sel_in2);
  invfld_hi_sel.field("in3").connect(invfld_hi_sel_in3);
  invfld_hi_sel.field("sel0").connect(invfld_hi_sel_sel0);
  invfld_hi_sel.field("sel1").connect(invfld_hi_sel_sel1);
  invfld_hi_sel.field("sel2").connect(invfld_hi_sel_sel2);
  invfld_hi_sel.field("sel3").connect(invfld_hi_sel_sel3);

  const invfld_sel = m.instance("invfld_sel", mux2ds_141Module, { SIZE: 14 });
  invfld_sel_dout.connect(invfld_sel.field("dout"));
  invfld_sel.field("in0").connect(cpx_cpulo_inv_data);
  invfld_sel.field("in1").connect(cpx_cpuhi_inv_data);
  invfld_sel.field("sel0").connect(invfld_sel_sel0);
  invfld_sel.field("sel1").connect(lsu_cpu_uhlf_sel);

  const st_dcfill_wrway_lo = m.instance("st_dcfill_wrway_lo", mux4ds_99Module, { SIZE: 14 });
  st_dcfill_wrway_lo_dout.connect(st_dcfill_wrway_lo.field("dout"));
  st_dcfill_wrway_lo.field("in0").connect(st_dcfill_wrway_lo_in0);
  st_dcfill_wrway_lo.field("in1").connect(st_dcfill_wrway_lo_in1);
  st_dcfill_wrway_lo.field("in2").connect(st_dcfill_wrway_lo_in2);
  st_dcfill_wrway_lo.field("in3").connect(st_dcfill_wrway_lo_in3);
  st_dcfill_wrway_lo.field("sel0").connect(st_dcfill_wrway_lo_sel0);
  st_dcfill_wrway_lo.field("sel1").connect(st_dcfill_wrway_lo_sel1);
  st_dcfill_wrway_lo.field("sel2").connect(st_dcfill_wrway_lo_sel2);
  st_dcfill_wrway_lo.field("sel3").connect(st_dcfill_wrway_lo_sel3);

  const st_dcfill_wrway_hi = m.instance("st_dcfill_wrway_hi", mux4ds_99Module, { SIZE: 14 });
  st_dcfill_wrway_hi_dout.connect(st_dcfill_wrway_hi.field("dout"));
  st_dcfill_wrway_hi.field("in0").connect(st_dcfill_wrway_hi_in0);
  st_dcfill_wrway_hi.field("in1").connect(st_dcfill_wrway_hi_in1);
  st_dcfill_wrway_hi.field("in2").connect(st_dcfill_wrway_hi_in2);
  st_dcfill_wrway_hi.field("in3").connect(st_dcfill_wrway_hi_in3);
  st_dcfill_wrway_hi.field("sel0").connect(st_dcfill_wrway_hi_sel0);
  st_dcfill_wrway_hi.field("sel1").connect(st_dcfill_wrway_hi_sel1);
  st_dcfill_wrway_hi.field("sel2").connect(st_dcfill_wrway_hi_sel2);
  st_dcfill_wrway_hi.field("sel3").connect(st_dcfill_wrway_hi_sel3);

  const st_dcfill_wrway_sel = m.instance("st_dcfill_wrway_sel", mux2ds_141Module, { SIZE: 14 });
  st_dcfill_wrway_sel_dout.connect(st_dcfill_wrway_sel.field("dout"));
  st_dcfill_wrway_sel.field("in0").connect(cpx_cpulo_dcfill_wrway);
  st_dcfill_wrway_sel.field("in1").connect(cpx_cpuhi_dcfill_wrway);
  st_dcfill_wrway_sel.field("sel0").connect(st_dcfill_wrway_sel_sel0);
  st_dcfill_wrway_sel.field("sel1").connect(lsu_cpu_uhlf_sel);

  const st_dcfill_wrway_sel_b54 = m.instance("st_dcfill_wrway_sel_b54", mux4ds_12Module, { SIZE: 2 });
  st_dcfill_wrway_sel_b54_dout.connect(st_dcfill_wrway_sel_b54.field("dout"));
  st_dcfill_wrway_sel_b54.field("in0").connect(st_dcfill_wrway_sel_b54_in0);
  st_dcfill_wrway_sel_b54.field("in1").connect(st_dcfill_wrway_sel_b54_in1);
  st_dcfill_wrway_sel_b54.field("in2").connect(st_dcfill_wrway_sel_b54_in2);
  st_dcfill_wrway_sel_b54.field("in3").connect(st_dcfill_wrway_sel_b54_in3);
  st_dcfill_wrway_sel_b54.field("sel0").connect(st_dcfill_wrway_sel_b54_sel0);
  st_dcfill_wrway_sel_b54.field("sel1").connect(st_dcfill_wrway_sel_b54_sel1);
  st_dcfill_wrway_sel_b54.field("sel2").connect(st_dcfill_wrway_sel_b54_sel2);
  st_dcfill_wrway_sel_b54.field("sel3").connect(st_dcfill_wrway_sel_b54_sel3);

  const diagnstc_wr_data_ff = m.instance("diagnstc_wr_data_ff", dff_s_61Module, { SIZE: 64 });
  diagnstc_wr_data_ff.field("din").connect(lsu_diagnstc_wr_data_e);
  diagnstc_wr_data_ff.field("clk").connect(clk);
  diagnstc_wr_data_ff_q.connect(diagnstc_wr_data_ff.field("q"));
  diagnstc_wr_data_ff.field("se").connect(diagnstc_wr_data_ff_se);
  diagnstc_wr_data_ff.field("si").connect(diagnstc_wr_data_ff_si);

  const dcwr_sel = m.instance("dcwr_sel", mux2ds_128Module, { SIZE: 64 });
  dcwr_sel_dout.connect(dcwr_sel.field("dout"));
  dcwr_sel.field("in0").connect(dcwr_sel_in0);
  dcwr_sel.field("in1").connect(diagnstc_wr_data);
  dcwr_sel.field("sel0").connect(lsu_dfq_st_vld);
  dcwr_sel.field("sel1").connect(dcwr_sel_sel1);

  const dfq_pkt_src = m.instance("dfq_pkt_src", mux2ds_142Module, { SIZE: 128 });
  dfq_pkt_src_dout.connect(dfq_pkt_src.field("dout"));
  dfq_pkt_src.field("in0").connect(st_dcfill_data);
  dfq_pkt_src.field("in1").connect(ldinv_dcfill_data);
  dfq_pkt_src.field("sel0").connect(dfq_pkt_src_sel0);
  dfq_pkt_src.field("sel1").connect(lsu_dfq_ld_vld);

  const parity_gen = m.instance("parity_gen", lsu_dc_parity_gen_143Module);
  parity_gen_parity_out.connect(parity_gen.field("parity_out"));
  parity_gen.field("data_in").connect(lsu_dcfill_data);

  const dcache_wr_parity_mod_mux = m.instance("dcache_wr_parity_mod_mux", mux2ds_144Module, { SIZE: 16 });
  dcache_wr_parity_mod_mux_dout.connect(dcache_wr_parity_mod_mux.field("dout"));
  dcache_wr_parity_mod_mux.field("in0").connect(diagnstc_wr_parity);
  dcache_wr_parity_mod_mux.field("in1").connect(parity_byte_flip);
  dcache_wr_parity_mod_mux.field("sel0").connect(dcache_wr_parity_mod_mux_sel0);
  dcache_wr_parity_mod_mux.field("sel1").connect(lsu_dfq_ldst_vld);

  const mbist_write_data_ff = m.instance("mbist_write_data_ff", dff_s_32Module, { SIZE: 8 });
  mbist_write_data_ff.field("din").connect(mbist_write_data);
  mbist_write_data_ff.field("clk").connect(clk);
  mbist_write_data_ff_q.connect(mbist_write_data_ff.field("q"));
  mbist_write_data_ff.field("se").connect(mbist_write_data_ff_se);
  mbist_write_data_ff.field("si").connect(mbist_write_data_ff_si);

  const misc_fill_data_e_mux = m.instance("misc_fill_data_e_mux", mux2ds_128Module, { SIZE: 64 });
  misc_fill_data_e_mux_dout.connect(misc_fill_data_e_mux.field("dout"));
  misc_fill_data_e_mux.field("in0").connect(dcache_iob_data_e);
  misc_fill_data_e_mux.field("in1").connect(misc_fill_data_e_mux_in1);
  misc_fill_data_e_mux.field("sel0").connect(lsu_dc_iob_access_e);
  misc_fill_data_e_mux.field("sel1").connect(misc_fill_data_e_mux_sel1);

  const lsu_dcache_fill_data_e_mux = m.instance("lsu_dcache_fill_data_e_mux", mux2ds_145Module, { SIZE: 144 });
  lsu_dcache_fill_data_e_mux_dout.connect(lsu_dcache_fill_data_e_mux.field("dout"));
  lsu_dcache_fill_data_e_mux.field("in0").connect(lsu_dcache_fill_data_e_mux_in0);
  lsu_dcache_fill_data_e_mux.field("in1").connect(lsu_dcache_fill_data_e_mux_in1);
  lsu_dcache_fill_data_e_mux.field("sel0").connect(lsu_dcfill_data_mx_sel_e);
  lsu_dcache_fill_data_e_mux.field("sel1").connect(lsu_dcache_fill_data_e_mux_sel1);

  const half_sel = m.instance("half_sel", mux2ds_128Module, { SIZE: 64 });
  half_sel_dout.connect(half_sel.field("dout"));
  half_sel.field("in0").connect(half_sel_in0);
  half_sel.field("in1").connect(half_sel_in1);
  half_sel.field("sel0").connect(lsu_dfill_data_sel_hi);
  half_sel.field("sel1").connect(half_sel_sel1);

  const stgm_l2fd = m.instance("stgm_l2fd", dff_s_61Module, { SIZE: 64 });
  stgm_l2fd.field("din").connect(l2fill_data_e);
  stgm_l2fd.field("clk").connect(clk);
  stgm_l2fd_q.connect(stgm_l2fd.field("q"));
  stgm_l2fd.field("se").connect(se);
  stgm_l2fd.field("si").connect(stgm_l2fd_si);

  m.at(source, 232, () => clk.connect(rclk));
  m.at(source, 258, () => stb_dfq_data_in.connect(m.cat(
    lsu_stb_pcx_rvld_d1, stb_rdata_ramd_b74_buf, m.lit(0, 2), m.lit(0, 3),
    stb_rdata_ramd_buf.bits(69, 68),
    m.cat(stb_rdata_ramc_buf, stb_rdata_ramd_buf.bits(67, 64)),
    stb_rdata_ramd_buf.bits(63, 0)
  )));
  m.at(source, 452, () => cpx_fwd_pkt_din.connect(m.cat(
    cpx_spc_data_cx.bits(136), cpx_spc_data_cx.bits(133, 131),
    cpx_spc_data_cx.bits(103, 0)
  )));
  m.at(source, 502, () => dcache_iob_addr_e.connect(lsu_pcx_fwd_pkt.bits(74, 67)));
  m.at(source, 510, () => lsu_dcache_iob_way_e.connect(m.cat(lsu_pcx_fwd_pkt.bits(76), lsu_pcx_fwd_pkt.bits(75))));
  m.at(source, 513, () => dcache_iob_data_e.connect(lsu_pcx_fwd_pkt.bits(63, 0)));
  m.at(source, 515, () => lsu_iobrdge_wr_data.connect(lsu_pcx_fwd_pkt.bits(43, 0)));
  m.at(source, 516, () => lsu_iobrdge_tap_rq_type.connect(m.cat(lsu_pcx_fwd_pkt.bits(107), lsu_pcx_fwd_pkt.bits(103, 96))));
  m.at(source, 536, () => dfq_cpx_raw_wdata.connect(m.cat(lsu_cpx_spc_inv_vld, lsu_cpxpkt_type_dcd_cx, cpx_spc_data_cx)));
  m.at(source, 539, () => dfq_st_data.connect(m.cat(
    lsu_cpx_spc_inv_vld, lsu_cpxpkt_type_dcd_cx, cpx_spc_data_cx.bits(144, 87),
    cpx_st_ack_addr_b54, cpx_st_dcfill_wrway, stb_dcfill_data_mx
  )));
  m.at(source, 565, () => lsu_dfq_byp_cpx_inv.connect(dfq_byp_mx_data.bits(151)));
  m.at(source, 566, () => lsu_dfq_byp_tid.connect(dfq_byp_mx_data.bits(135, 134)));
  m.at(source, 568, () => lsu_dfq_byp_flush.connect(dfq_byp_mx_data.bits(136)));
  m.at(source, 569, () => lsu_dfq_byp_invwy_vld.connect(dfq_byp_mx_data.bits(133)));
  m.at(source, 577, () => lsu_dfq_byp_binit_st.connect(dfq_byp_mx_data.bits(125)));
  m.at(source, 581, () => lsu_dfq_byp_stack_adr_b54.connect(dfq_byp_mx_data.bits(86, 85)));
  m.at(source, 582, () => lsu_dfq_byp_stack_wrway.connect(dfq_byp_mx_data.bits(84, 83)));
  m.at(source, 584, () => lsu_ifill_pkt.connect(dfq_byp_mx_data.bits(143, 0)));
  m.at(source, 587, () => lsu_dfq_byp_atm.connect(dfq_byp_mx_data.bits(129)));
  m.at(source, 630, () => dfq_tid.connect(dfq_byp_ff_data.bits(135, 134)));
  m.at(source, 637, () => lsu_cpx_pkt_ifill_type.connect(dfq_byp_ff_data.bits(149)));
  m.at(source, 638, () => lsu_cpx_pkt_tid.connect(dfq_byp_ff_data.bits(135, 134)));
  m.at(source, 639, () => lsu_cpx_pkt_vld.connect(dfq_byp_ff_data.bits(144)));
  m.at(source, 640, () => lsu_cpx_pkt_atm_st_cmplt.connect(dfq_byp_ff_data.bits(129)));
  m.at(source, 641, () => lsu_cpx_pkt_invwy.connect(dfq_byp_ff_data.bits(132, 131)));
  m.at(source, 643, () => lsu_cpx_pkt_strm_ack.connect(dfq_byp_ff_data.bits(146)));
  m.at(source, 645, () => lsu_cpx_pkt_inv_pa.connect(dfq_byp_ff_data.bits(116, 112)));
  m.at(source, 646, () => lsu_cpx_pkt_atomic.connect(dfq_byp_ff_data.bits(129).or(dfq_byp_ff_data.bits(131))));
  m.at(source, 649, () => lsu_cpx_pkt_binit_st.connect(dfq_byp_ff_data.bits(125)));
  m.at(source, 650, () => lsu_cpx_pkt_prefetch.connect(dfq_byp_ff_data.bits(128)));
  m.at(source, 651, () => lsu_cpx_pkt_prefetch2.connect(dfq_byp_ff_data.bits(128)));
  m.at(source, 654, () => lsu_cpx_pkt_perror_iinv.connect(dfq_byp_ff_data.bits(124)));
  m.at(source, 655, () => lsu_cpx_pkt_perror_dinv.connect(dfq_byp_ff_data.bits(123)));
  m.at(source, 656, () => lsu_cpx_pkt_perror_set.connect(dfq_byp_ff_data.bits(122, 121)));
  m.at(source, 659, () => lsu_cpx_pkt_ld_err.connect(dfq_byp_ff_data.bits(138, 137)));
  m.at(source, 660, () => lsu_cpx_pkt_l2miss.connect(dfq_byp_ff_data.bits(139)));
  m.at(source, 725, () => lsu_cpu_inv_data_b13to9.connect(lsu_cpu_inv_data.bits(13, 9)));
  m.at(source, 726, () => lsu_cpu_inv_data_b7to2.connect(lsu_cpu_inv_data.bits(7, 2)));
  m.at(source, 727, () => lsu_cpu_inv_data_b0.connect(lsu_cpu_inv_data.bits(0)));
  m.at(source, 865, () => st_dcfill_data.connect(m.cat(dcache_wr_data, dcache_wr_data)));
  m.at(source, 878, () => st_dcfill_addr.connect(m.cat(
    dfq_byp_ff_data.bits(116, 112), dfq_byp_ff_data.bits(86, 85),
    dfq_byp_ff_data.bits(67, 64)
  )));
  m.at(source, 887, () => lsu_st_way_e.connect(dfq_byp_ff_data.bits(84, 83)));
  m.at(source, 888, () => lsu_st_dcfill_size_e.connect(dfq_byp_ff_data.bits(75, 74)));
  m.at(source, 890, () => ldinv_dcfill_data.connect(dfq_byp_ff_data.bits(127, 0)));
  m.at(source, 926, () => ld_unc_error.connect(dfq_byp_ff_data.bits(138).and(dfq_byp_ff_data.bits(150))));
  m.at(source, 933, () => parity_byte_flip.connect(dcache_wr_parity.xor(m.cat(...Array(16).fill(ld_unc_error)))));
  const diagnstc_wr_parity_part = m.cat(lsu_diagnstc_dc_prty_invrt_e, lsu_diagnstc_dc_prty_invrt_e);
  m.at(source, 942, () => diagnstc_wr_parity.connect(diagnstc_wr_parity_part.xor(dcache_wr_parity)));
  m.at(source, 994, () => misc_fill_parity_e.connect(m.cat(...Array(4).fill(lsu_dc_iob_access_e.not())).and(mbist_write_data_d1.bits(3, 0))));
  stb_dfq_byp0_ff_en.connect(pcx_rq_for_stb_d1.bits(0));
  m.at(source, 309, () => stb_dfq_pkt_data0.connect(stb_dfq_byp0_ff_q));
  stb_dfq_byp0_ff_se.connect(m.lit(0, 1));
  stb_dfq_byp0_ff_si.connect(m.lit(0, 83));
  stb_dfq_byp1_ff_en.connect(pcx_rq_for_stb_d1.bits(1));
  m.at(source, 333, () => stb_dfq_pkt_data1.connect(stb_dfq_byp1_ff_q));
  stb_dfq_byp1_ff_se.connect(m.lit(0, 1));
  stb_dfq_byp1_ff_si.connect(m.lit(0, 83));
  stb_dfq_byp2_ff_en.connect(pcx_rq_for_stb_d1.bits(2));
  m.at(source, 357, () => stb_dfq_pkt_data2.connect(stb_dfq_byp2_ff_q));
  stb_dfq_byp2_ff_se.connect(m.lit(0, 1));
  stb_dfq_byp2_ff_si.connect(m.lit(0, 83));
  stb_dfq_byp3_ff_en.connect(pcx_rq_for_stb_d1.bits(3));
  m.at(source, 381, () => stb_dfq_pkt_data3.connect(stb_dfq_byp3_ff_q));
  stb_dfq_byp3_ff_se.connect(m.lit(0, 1));
  stb_dfq_byp3_ff_si.connect(m.lit(0, 83));
  m.at(source, 402, () => stb_dcfill_data_mx.connect(stb_data_mx_dout));
  stb_data_mx_sel0.connect(lsu_cpx_thrdid.bits(0));
  stb_data_mx_sel1.connect(lsu_cpx_thrdid.bits(1));
  stb_data_mx_sel2.connect(lsu_cpx_thrdid.bits(2));
  stb_data_mx_sel3.connect(lsu_cpx_thrdid.bits(3));
  m.at(source, 480, () => lsu_pcx_fwd_pkt.connect(fwdpkt_ff_q));
  fwdpkt_ff_se.connect(m.lit(0, 1));
  fwdpkt_ff_si.connect(m.lit(0, 108));
  m.at(source, 551, () => dfq_wdata.connect(dfq_st_data_mx_dout));
  dfq_st_data_mx_sel1.connect(lsu_cpx_stack_dcfill_vld.not());
  m.at(source, 562, () => dfq_byp_mx_data.connect(dfq_byp_mx_dout));
  dfq_byp_mx_sel1.connect(dfq_rd_vld_d1.not());
  dfq_data_stg_din.connect(dfq_byp_mx_data.bits(150, 0));
  m.at(source, 615, () => dfq_byp_ff_data.connect(dfq_data_stg_q));
  dfq_data_stg_se.connect(m.lit(0, 1));
  dfq_data_stg_si.connect(m.lit(0, 151));
  m.at(source, 689, () => cpx_cpulo_inv_data.connect(invfld_lo_sel_dout));
  invfld_lo_sel_in0.connect(m.cat(
    dfq_byp_mx_data.bits(90, 88), dfq_byp_mx_data.bits(59, 56),
    dfq_byp_mx_data.bits(34, 32), dfq_byp_mx_data.bits(3, 0)
  ));
  invfld_lo_sel_in1.connect(m.cat(
    dfq_byp_mx_data.bits(93, 91), dfq_byp_mx_data.bits(63, 60),
    dfq_byp_mx_data.bits(37, 35), dfq_byp_mx_data.bits(7, 4)
  ));
  invfld_lo_sel_in2.connect(m.cat(
    dfq_byp_mx_data.bits(96, 94), dfq_byp_mx_data.bits(67, 64),
    dfq_byp_mx_data.bits(40, 38), dfq_byp_mx_data.bits(11, 8)
  ));
  invfld_lo_sel_in3.connect(m.cat(
    dfq_byp_mx_data.bits(99, 97), dfq_byp_mx_data.bits(71, 68),
    dfq_byp_mx_data.bits(43, 41), dfq_byp_mx_data.bits(15, 12)
  ));
  invfld_lo_sel_sel0.connect(lsu_cpu_dcd_sel.bits(0));
  invfld_lo_sel_sel1.connect(lsu_cpu_dcd_sel.bits(1));
  invfld_lo_sel_sel2.connect(lsu_cpu_dcd_sel.bits(2));
  invfld_lo_sel_sel3.connect(lsu_cpu_dcd_sel.bits(3));
  m.at(source, 713, () => cpx_cpuhi_inv_data.connect(invfld_hi_sel_dout));
  invfld_hi_sel_in0.connect(m.cat(
    dfq_byp_mx_data.bits(102, 100), dfq_byp_mx_data.bits(75, 72),
    dfq_byp_mx_data.bits(46, 44), dfq_byp_mx_data.bits(19, 16)
  ));
  invfld_hi_sel_in1.connect(m.cat(
    dfq_byp_mx_data.bits(105, 103), dfq_byp_mx_data.bits(79, 76),
    dfq_byp_mx_data.bits(49, 47), dfq_byp_mx_data.bits(23, 20)
  ));
  invfld_hi_sel_in2.connect(m.cat(
    dfq_byp_mx_data.bits(108, 106), dfq_byp_mx_data.bits(83, 80),
    dfq_byp_mx_data.bits(52, 50), dfq_byp_mx_data.bits(27, 24)
  ));
  invfld_hi_sel_in3.connect(m.cat(
    dfq_byp_mx_data.bits(111, 109), dfq_byp_mx_data.bits(87, 84),
    dfq_byp_mx_data.bits(55, 53), dfq_byp_mx_data.bits(31, 28)
  ));
  invfld_hi_sel_sel0.connect(lsu_cpu_dcd_sel.bits(4));
  invfld_hi_sel_sel1.connect(lsu_cpu_dcd_sel.bits(5));
  invfld_hi_sel_sel2.connect(lsu_cpu_dcd_sel.bits(6));
  invfld_hi_sel_sel3.connect(lsu_cpu_dcd_sel.bits(7));
  m.at(source, 722, () => lsu_cpu_inv_data.connect(invfld_sel_dout));
  invfld_sel_sel0.connect(lsu_cpu_uhlf_sel.not());
  m.at(source, 756, () => cpx_cpulo_dcfill_wrway.connect(st_dcfill_wrway_lo_dout));
  st_dcfill_wrway_lo_in0.connect(m.cat(
    cpx_spc_data_cx.bits(90, 88), cpx_spc_data_cx.bits(59, 56),
    cpx_spc_data_cx.bits(34, 32), cpx_spc_data_cx.bits(3, 0)
  ));
  st_dcfill_wrway_lo_in1.connect(m.cat(
    cpx_spc_data_cx.bits(93, 91), cpx_spc_data_cx.bits(63, 60),
    cpx_spc_data_cx.bits(37, 35), cpx_spc_data_cx.bits(7, 4)
  ));
  st_dcfill_wrway_lo_in2.connect(m.cat(
    cpx_spc_data_cx.bits(96, 94), cpx_spc_data_cx.bits(67, 64),
    cpx_spc_data_cx.bits(40, 38), cpx_spc_data_cx.bits(11, 8)
  ));
  st_dcfill_wrway_lo_in3.connect(m.cat(
    cpx_spc_data_cx.bits(99, 97), cpx_spc_data_cx.bits(71, 68),
    cpx_spc_data_cx.bits(43, 41), cpx_spc_data_cx.bits(15, 12)
  ));
  st_dcfill_wrway_lo_sel0.connect(lsu_cpu_dcd_sel.bits(0));
  st_dcfill_wrway_lo_sel1.connect(lsu_cpu_dcd_sel.bits(1));
  st_dcfill_wrway_lo_sel2.connect(lsu_cpu_dcd_sel.bits(2));
  st_dcfill_wrway_lo_sel3.connect(lsu_cpu_dcd_sel.bits(3));
  m.at(source, 780, () => cpx_cpuhi_dcfill_wrway.connect(st_dcfill_wrway_hi_dout));
  st_dcfill_wrway_hi_in0.connect(m.cat(
    cpx_spc_data_cx.bits(102, 100), cpx_spc_data_cx.bits(75, 72),
    cpx_spc_data_cx.bits(46, 44), cpx_spc_data_cx.bits(19, 16)
  ));
  st_dcfill_wrway_hi_in1.connect(m.cat(
    cpx_spc_data_cx.bits(105, 103), cpx_spc_data_cx.bits(79, 76),
    cpx_spc_data_cx.bits(49, 47), cpx_spc_data_cx.bits(23, 20)
  ));
  st_dcfill_wrway_hi_in2.connect(m.cat(
    cpx_spc_data_cx.bits(108, 106), cpx_spc_data_cx.bits(83, 80),
    cpx_spc_data_cx.bits(52, 50), cpx_spc_data_cx.bits(27, 24)
  ));
  st_dcfill_wrway_hi_in3.connect(m.cat(
    cpx_spc_data_cx.bits(111, 109), cpx_spc_data_cx.bits(87, 84),
    cpx_spc_data_cx.bits(55, 53), cpx_spc_data_cx.bits(31, 28)
  ));
  st_dcfill_wrway_hi_sel0.connect(lsu_cpu_dcd_sel.bits(4));
  st_dcfill_wrway_hi_sel1.connect(lsu_cpu_dcd_sel.bits(5));
  st_dcfill_wrway_hi_sel2.connect(lsu_cpu_dcd_sel.bits(6));
  st_dcfill_wrway_hi_sel3.connect(lsu_cpu_dcd_sel.bits(7));
  m.at(source, 790, () => cpx_st_dcfill_wrway_sel.connect(st_dcfill_wrway_sel_dout));
  st_dcfill_wrway_sel_sel0.connect(lsu_cpu_uhlf_sel.not());
  m.at(source, 813, () => cpx_st_dcfill_wrway.connect(st_dcfill_wrway_sel_b54_dout));
  st_dcfill_wrway_sel_b54_in0.connect(cpx_st_dcfill_wrway_sel.bits(3, 2));
  st_dcfill_wrway_sel_b54_in1.connect(cpx_st_dcfill_wrway_sel.bits(6, 5));
  st_dcfill_wrway_sel_b54_in2.connect(cpx_st_dcfill_wrway_sel.bits(10, 9));
  st_dcfill_wrway_sel_b54_in3.connect(cpx_st_dcfill_wrway_sel.bits(13, 12));
  st_dcfill_wrway_sel_b54_sel0.connect(st_dcfill_wrway_mxsel_0_0);
  st_dcfill_wrway_sel_b54_sel1.connect(st_dcfill_wrway_mxsel_1_1);
  st_dcfill_wrway_sel_b54_sel2.connect(st_dcfill_wrway_mxsel_2_2);
  st_dcfill_wrway_sel_b54_sel3.connect(st_dcfill_wrway_mxsel_3_3);
  m.at(source, 844, () => diagnstc_wr_data.connect(diagnstc_wr_data_ff_q));
  diagnstc_wr_data_ff_se.connect(m.lit(0, 1));
  diagnstc_wr_data_ff_si.connect(m.lit(0, 64));
  m.at(source, 857, () => dcache_wr_data.connect(dcwr_sel_dout));
  dcwr_sel_in0.connect(dfq_byp_ff_data.bits(63, 0));
  dcwr_sel_sel1.connect(lsu_dfq_st_vld.not());
  m.at(source, 911, () => lsu_dcfill_data.connect(dfq_pkt_src_dout));
  dfq_pkt_src_sel0.connect(lsu_dfq_ld_vld.not());
  m.at(source, 918, () => dcache_wr_parity.connect(parity_gen_parity_out));
  m.at(source, 952, () => dcache_wr_parity_mod.connect(dcache_wr_parity_mod_mux_dout));
  dcache_wr_parity_mod_mux_sel0.connect(lsu_dfq_ldst_vld.not());
  m.at(source, 987, () => mbist_write_data_d1.connect(mbist_write_data_ff_q));
  mbist_write_data_ff_se.connect(m.lit(0, 1));
  mbist_write_data_ff_si.connect(m.lit(0, 8));
  m.at(source, 1001, () => misc_fill_data_e.connect(misc_fill_data_e_mux_dout));
  misc_fill_data_e_mux_in1.connect(m.cat(...Array(8).fill(mbist_write_data_d1)));
  misc_fill_data_e_mux_sel1.connect(lsu_dc_iob_access_e.not());
  m.at(source, 1009, () => lsu_dcache_fill_data_e.connect(lsu_dcache_fill_data_e_mux_dout));
  lsu_dcache_fill_data_e_mux_in0.connect(m.cat(misc_fill_data_e, misc_fill_data_e, m.cat(...Array(4).fill(misc_fill_parity_e))));
  lsu_dcache_fill_data_e_mux_in1.connect(m.cat(lsu_dcfill_data, dcache_wr_parity_mod));
  lsu_dcache_fill_data_e_mux_sel1.connect(lsu_dcfill_data_mx_sel_e.not());
  m.at(source, 1132, () => l2fill_data_e.connect(half_sel_dout));
  half_sel_in0.connect(lsu_dcfill_data.bits(127, 64));
  half_sel_in1.connect(lsu_dcfill_data.bits(63, 0));
  half_sel_sel1.connect(lsu_dfill_data_sel_hi.not());
  m.at(source, 1137, () => lsu_l2fill_data.connect(stgm_l2fd_q));
  stgm_l2fd_si.connect(m.lit(0, 64));
  lsu_dfq_byp_type_1_0.connect(dfq_byp_mx_data.bits(146, 145));
  lsu_dfq_byp_type_2_2.connect(dfq_byp_mx_data.bits(147).and(dfq_rd_vld_d1));
  lsu_dfq_byp_type_5_3.connect(dfq_byp_mx_data.bits(150, 148));
  m.at(source, 574, () => lsu_dfq_byp_type.connect(m.cat(lsu_dfq_byp_type_5_3, lsu_dfq_byp_type_2_2, lsu_dfq_byp_type_1_0)));
  const st_dcfill_wrway_mxsel_0_0_part = rst_tri_en.not();
  const st_dcfill_wrway_mxsel_0_0_part_1 = lsu_cpxpkt_type_dcd_cx.bits(2);
  const st_dcfill_wrway_mxsel_0_0_part_2 = st_dcfill_wrway_mxsel_0_0_part_1.and(cpx_st_dcfill_wrway_sel.bits(0));
  st_dcfill_wrway_mxsel_0_0.connect(st_dcfill_wrway_mxsel_0_0_part_2.and(st_dcfill_wrway_mxsel_0_0_part));
  const st_dcfill_wrway_mxsel_1_1_part = cpx_st_dcfill_wrway_sel.bits(4);
  const st_dcfill_wrway_mxsel_1_1_part_1 = st_dcfill_wrway_mxsel_0_0_part_1.and(st_dcfill_wrway_mxsel_1_1_part);
  st_dcfill_wrway_mxsel_1_1.connect(st_dcfill_wrway_mxsel_1_1_part_1.and(st_dcfill_wrway_mxsel_0_0_part));
  const st_dcfill_wrway_mxsel_2_2_part = cpx_st_dcfill_wrway_sel.bits(7);
  const st_dcfill_wrway_mxsel_2_2_part_1 = st_dcfill_wrway_mxsel_0_0_part_1.and(st_dcfill_wrway_mxsel_2_2_part);
  st_dcfill_wrway_mxsel_2_2.connect(st_dcfill_wrway_mxsel_2_2_part_1.and(st_dcfill_wrway_mxsel_0_0_part));
  const st_dcfill_wrway_mxsel_3_3_part = m.cat(st_dcfill_wrway_mxsel_2_2, st_dcfill_wrway_mxsel_1_1, st_dcfill_wrway_mxsel_0_0);
  st_dcfill_wrway_mxsel_3_3.connect(st_dcfill_wrway_mxsel_3_3_part.orR().not().or(rst_tri_en));
  m.at(source, 802, () => st_dcfill_wrway_mxsel.connect(m.cat(
    st_dcfill_wrway_mxsel_3_3, st_dcfill_wrway_mxsel_2_2, st_dcfill_wrway_mxsel_1_1,
    st_dcfill_wrway_mxsel_0_0
  )));
  const cpx_st_ack_addr_b54_0_0_part = cpx_st_dcfill_wrway_sel.bits(11);
  cpx_st_ack_addr_b54_0_0.connect(st_dcfill_wrway_mxsel_1_1_part.or(cpx_st_ack_addr_b54_0_0_part));
  cpx_st_ack_addr_b54_1_1.connect(st_dcfill_wrway_mxsel_2_2_part.or(cpx_st_ack_addr_b54_0_0_part));
  m.at(source, 818, () => cpx_st_ack_addr_b54.connect(m.cat(cpx_st_ack_addr_b54_1_1, cpx_st_ack_addr_b54_0_0)));
  so.connect(m.lit(0, 1));
}));
