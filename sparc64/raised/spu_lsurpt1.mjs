// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: spu_lsurpt1.v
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
// T1-CPU/spu/spu_lsurpt1.v:23 (fixed configuration)
import { defineModule } from '@circt/circt';
import dffe_s_206Module from './dffe_s_206.mjs';
import dffe_s_47Module from './dffe_s_47.mjs';
import dp_mux2es_49Module from './dp_mux2es_49.mjs';
import dff_s_61Module from './dff_s_61.mjs';
import dff_s_4Module from './dff_s_4.mjs';
import dffr_s_7Module from './dffr_s_7.mjs';
import dff_s_5Module from './dff_s_5.mjs';
import dff_sModule from './dff_s.mjs';

const source = "T1-CPU/spu/spu_lsurpt1.v";
export default defineModule("spu_lsurpt1", m => m.at(source, 23, () => {
  const so = m.output("so", 1);
  const spu_lsu_ldxa_data_w2 = m.output("spu_lsu_ldxa_data_w2", 64);
  const spu_lsu_ldxa_data_vld_w2 = m.output("spu_lsu_ldxa_data_vld_w2", 1);
  const spu_lsu_ldxa_tid_w2 = m.output("spu_lsu_ldxa_tid_w2", 2);
  const spu_lsu_ldst_pckt = m.output("spu_lsu_ldst_pckt", 123);
  const spu_lsurpt1_rs3_data_g2 = m.output("spu_lsurpt1_rs3_data_g2", 64);
  const spu_lsu_ldxa_illgl_va_w2 = m.output("spu_lsu_ldxa_illgl_va_w2", 1);
  const spu_lsurpt1_stb_empty = m.output("spu_lsurpt1_stb_empty", 4);
  const spu_lsurpt_cpx_data_out = m.output("spu_lsurpt_cpx_data_out", 135);
  const spu_ifu_ttype_tid_w2 = m.output("spu_ifu_ttype_tid_w2", 2);
  const spu_lsu_unc_error_w2 = m.output("spu_lsu_unc_error_w2", 1);
  const spu_ifu_err_addr_w2 = m.output("spu_ifu_err_addr_w2", 36);
  const spu_lsu_stxa_ack_tid = m.output("spu_lsu_stxa_ack_tid", 2);
  const spu_ctl_ldxa_illgl_va_w = m.input("spu_ctl_ldxa_illgl_va_w", 1);
  const spu_madp_ldxa_data = m.input("spu_madp_ldxa_data", 64);
  const spu_ldstreq_pcx = m.input("spu_ldstreq_pcx", 123);
  const spu_ctl_ldxa_data_vld_w2 = m.input("spu_ctl_ldxa_data_vld_w2", 1);
  const spu_ctl_ldxa_tid_w2 = m.input("spu_ctl_ldxa_tid_w2", 2);
  const exu_lsu_rs3_data_e = m.input("exu_lsu_rs3_data_e", 64);
  const lsu_spu_stb_empty = m.input("lsu_spu_stb_empty", 4);
  const spu_lsurpt_cpx_data_in = m.input("spu_lsurpt_cpx_data_in", 135);
  const spu_wen_pcx_wen = m.input("spu_wen_pcx_wen", 1);
  const spu_wen_pcx_7170_sel = m.input("spu_wen_pcx_7170_sel", 1);
  const spu_ifu_ttype_tid_w = m.input("spu_ifu_ttype_tid_w", 2);
  const spu_lsu_unc_error_w = m.input("spu_lsu_unc_error_w", 1);
  const spu_lsu_stxa_ack_tid_ctl = m.input("spu_lsu_stxa_ack_tid_ctl", 2);
  const si = m.input("si", 1);
  const se = m.input("se", 1);
  const reset_l = m.input("reset_l", 1);
  const rclk = m.input("rclk", 1);

  const spu_ldstreq_pcx_q = m.wire("spu_ldstreq_pcx_q", 2);
  const reset = m.wire("reset", 1);
  const spu_lsurpt1_rs3_data_m = m.wire("spu_lsurpt1_rs3_data_m", 64);
  const spu_lsurpt1_rs3_data_g = m.wire("spu_lsurpt1_rs3_data_g", 64);
  const pcx_ff_din = m.wire("pcx_ff_din", 121);
  const pcx_ff_q = m.wire("pcx_ff_q", 121);
  const pcx_ff_se = m.wire("pcx_ff_se", 1);
  const pcx_ff_si = m.wire("pcx_ff_si", 121);
  const pcx_7170_ff_din = m.wire("pcx_7170_ff_din", 2);
  const pcx_7170_ff_q = m.wire("pcx_7170_ff_q", 2);
  const pcx_7170_ff_se = m.wire("pcx_7170_ff_se", 1);
  const pcx_7170_ff_si = m.wire("pcx_7170_ff_si", 2);
  const pcx_7170_mx_dout = m.wire("pcx_7170_mx_dout", 2);
  const pcx_7170_mx_in1 = m.wire("pcx_7170_mx_in1", 2);
  const ldxa_data_ff_q = m.wire("ldxa_data_ff_q", 64);
  const ldxa_data_ff_se = m.wire("ldxa_data_ff_se", 1);
  const ldxa_data_ff_si = m.wire("ldxa_data_ff_si", 64);
  const ldxa_tid_ff_q = m.wire("ldxa_tid_ff_q", 2);
  const ldxa_tid_ff_se = m.wire("ldxa_tid_ff_se", 1);
  const ldxa_tid_ff_si = m.wire("ldxa_tid_ff_si", 2);
  const ldxa_vld_ff_se = m.wire("ldxa_vld_ff_se", 1);
  const ldxa_vld_ff_si = m.wire("ldxa_vld_ff_si", 1);
  const illgl_va_ff_se = m.wire("illgl_va_ff_se", 1);
  const illgl_va_ff_si = m.wire("illgl_va_ff_si", 1);
  const exu_rs3_data_e_ff_q = m.wire("exu_rs3_data_e_ff_q", 64);
  const exu_rs3_data_e_ff_se = m.wire("exu_rs3_data_e_ff_se", 1);
  const exu_rs3_data_e_ff_si = m.wire("exu_rs3_data_e_ff_si", 64);
  const spu_rs3_data_m_ff_q = m.wire("spu_rs3_data_m_ff_q", 64);
  const spu_rs3_data_m_ff_se = m.wire("spu_rs3_data_m_ff_se", 1);
  const spu_rs3_data_m_ff_si = m.wire("spu_rs3_data_m_ff_si", 64);
  const spu_rs3_data_g_ff_q = m.wire("spu_rs3_data_g_ff_q", 64);
  const spu_rs3_data_g_ff_se = m.wire("spu_rs3_data_g_ff_se", 1);
  const spu_rs3_data_g_ff_si = m.wire("spu_rs3_data_g_ff_si", 64);
  const lsu_spu_stb_empty_ff_q = m.wire("lsu_spu_stb_empty_ff_q", 4);
  const lsu_spu_stb_empty_ff_se = m.wire("lsu_spu_stb_empty_ff_se", 1);
  const lsu_spu_stb_empty_ff_si = m.wire("lsu_spu_stb_empty_ff_si", 4);
  const spu_ifu_ttype_tid_w2_ff_q = m.wire("spu_ifu_ttype_tid_w2_ff_q", 2);
  const spu_ifu_ttype_tid_w2_ff_si = m.wire("spu_ifu_ttype_tid_w2_ff_si", 2);
  const spu_lsu_unc_error_w2_ff_si = m.wire("spu_lsu_unc_error_w2_ff_si", 1);
  const spu_lsu_stxa_ack_tid_ff_q = m.wire("spu_lsu_stxa_ack_tid_ff_q", 2);
  const spu_lsu_stxa_ack_tid_ff_si = m.wire("spu_lsu_stxa_ack_tid_ff_si", 2);
  const spu_ifu_err_addr_w2_1_0 = m.wire("spu_ifu_err_addr_w2_1_0", 2);
  const spu_ifu_err_addr_w2_3_2 = m.wire("spu_ifu_err_addr_w2_3_2", 2);
  const spu_ifu_err_addr_w2_35_4 = m.wire("spu_ifu_err_addr_w2_35_4", 32);
  const spu_lsu_ldst_pckt_69_0 = m.wire("spu_lsu_ldst_pckt_69_0", 70);
  const spu_lsu_ldst_pckt_122_72 = m.wire("spu_lsu_ldst_pckt_122_72", 51);

  const pcx_ff = m.instance("pcx_ff", dffe_s_206Module, { SIZE: 121 });
  pcx_ff.field("din").connect(pcx_ff_din);
  pcx_ff.field("en").connect(spu_wen_pcx_wen);
  pcx_ff.field("clk").connect(rclk);
  pcx_ff_q.connect(pcx_ff.field("q"));
  pcx_ff.field("se").connect(pcx_ff_se);
  pcx_ff.field("si").connect(pcx_ff_si);

  const pcx_7170_ff = m.instance("pcx_7170_ff", dffe_s_47Module, { SIZE: 2 });
  pcx_7170_ff.field("din").connect(pcx_7170_ff_din);
  pcx_7170_ff.field("en").connect(spu_wen_pcx_wen);
  pcx_7170_ff.field("clk").connect(rclk);
  pcx_7170_ff_q.connect(pcx_7170_ff.field("q"));
  pcx_7170_ff.field("se").connect(pcx_7170_ff_se);
  pcx_7170_ff.field("si").connect(pcx_7170_ff_si);

  const pcx_7170_mx = m.instance("pcx_7170_mx", dp_mux2es_49Module, { SIZE: 2 });
  pcx_7170_mx_dout.connect(pcx_7170_mx.field("dout"));
  pcx_7170_mx.field("in0").connect(spu_ldstreq_pcx_q);
  pcx_7170_mx.field("in1").connect(pcx_7170_mx_in1);
  pcx_7170_mx.field("sel").connect(spu_wen_pcx_7170_sel);

  const ldxa_data_ff = m.instance("ldxa_data_ff", dff_s_61Module, { SIZE: 64 });
  ldxa_data_ff.field("din").connect(spu_madp_ldxa_data);
  ldxa_data_ff.field("clk").connect(rclk);
  ldxa_data_ff_q.connect(ldxa_data_ff.field("q"));
  ldxa_data_ff.field("se").connect(ldxa_data_ff_se);
  ldxa_data_ff.field("si").connect(ldxa_data_ff_si);

  const ldxa_tid_ff = m.instance("ldxa_tid_ff", dff_s_4Module, { SIZE: 2 });
  ldxa_tid_ff.field("din").connect(spu_ctl_ldxa_tid_w2);
  ldxa_tid_ff.field("clk").connect(rclk);
  ldxa_tid_ff_q.connect(ldxa_tid_ff.field("q"));
  ldxa_tid_ff.field("se").connect(ldxa_tid_ff_se);
  ldxa_tid_ff.field("si").connect(ldxa_tid_ff_si);

  const ldxa_vld_ff = m.instance("ldxa_vld_ff", dffr_s_7Module, { SIZE: 1 });
  ldxa_vld_ff.field("din").connect(spu_ctl_ldxa_data_vld_w2);
  ldxa_vld_ff.field("clk").connect(rclk);
  ldxa_vld_ff.field("rst").connect(reset);
  spu_lsu_ldxa_data_vld_w2.connect(ldxa_vld_ff.field("q"));
  ldxa_vld_ff.field("se").connect(ldxa_vld_ff_se);
  ldxa_vld_ff.field("si").connect(ldxa_vld_ff_si);

  const illgl_va_ff = m.instance("illgl_va_ff", dffr_s_7Module, { SIZE: 1 });
  illgl_va_ff.field("din").connect(spu_ctl_ldxa_illgl_va_w);
  illgl_va_ff.field("clk").connect(rclk);
  illgl_va_ff.field("rst").connect(reset);
  spu_lsu_ldxa_illgl_va_w2.connect(illgl_va_ff.field("q"));
  illgl_va_ff.field("se").connect(illgl_va_ff_se);
  illgl_va_ff.field("si").connect(illgl_va_ff_si);

  const exu_rs3_data_e_ff = m.instance("exu_rs3_data_e_ff", dff_s_61Module, { SIZE: 64 });
  exu_rs3_data_e_ff.field("din").connect(exu_lsu_rs3_data_e);
  exu_rs3_data_e_ff.field("clk").connect(rclk);
  exu_rs3_data_e_ff_q.connect(exu_rs3_data_e_ff.field("q"));
  exu_rs3_data_e_ff.field("se").connect(exu_rs3_data_e_ff_se);
  exu_rs3_data_e_ff.field("si").connect(exu_rs3_data_e_ff_si);

  const spu_rs3_data_m_ff = m.instance("spu_rs3_data_m_ff", dff_s_61Module, { SIZE: 64 });
  spu_rs3_data_m_ff.field("din").connect(spu_lsurpt1_rs3_data_m);
  spu_rs3_data_m_ff.field("clk").connect(rclk);
  spu_rs3_data_m_ff_q.connect(spu_rs3_data_m_ff.field("q"));
  spu_rs3_data_m_ff.field("se").connect(spu_rs3_data_m_ff_se);
  spu_rs3_data_m_ff.field("si").connect(spu_rs3_data_m_ff_si);

  const spu_rs3_data_g_ff = m.instance("spu_rs3_data_g_ff", dff_s_61Module, { SIZE: 64 });
  spu_rs3_data_g_ff.field("din").connect(spu_lsurpt1_rs3_data_g);
  spu_rs3_data_g_ff.field("clk").connect(rclk);
  spu_rs3_data_g_ff_q.connect(spu_rs3_data_g_ff.field("q"));
  spu_rs3_data_g_ff.field("se").connect(spu_rs3_data_g_ff_se);
  spu_rs3_data_g_ff.field("si").connect(spu_rs3_data_g_ff_si);

  const lsu_spu_stb_empty_ff = m.instance("lsu_spu_stb_empty_ff", dff_s_5Module, { SIZE: 4 });
  lsu_spu_stb_empty_ff.field("din").connect(lsu_spu_stb_empty);
  lsu_spu_stb_empty_ff.field("clk").connect(rclk);
  lsu_spu_stb_empty_ff_q.connect(lsu_spu_stb_empty_ff.field("q"));
  lsu_spu_stb_empty_ff.field("se").connect(lsu_spu_stb_empty_ff_se);
  lsu_spu_stb_empty_ff.field("si").connect(lsu_spu_stb_empty_ff_si);

  const spu_ifu_ttype_tid_w2_ff = m.instance("spu_ifu_ttype_tid_w2_ff", dff_s_4Module, { SIZE: 2 });
  spu_ifu_ttype_tid_w2_ff.field("din").connect(spu_ifu_ttype_tid_w);
  spu_ifu_ttype_tid_w2_ff.field("clk").connect(rclk);
  spu_ifu_ttype_tid_w2_ff_q.connect(spu_ifu_ttype_tid_w2_ff.field("q"));
  spu_ifu_ttype_tid_w2_ff.field("se").connect(se);
  spu_ifu_ttype_tid_w2_ff.field("si").connect(spu_ifu_ttype_tid_w2_ff_si);

  const spu_lsu_unc_error_w2_ff = m.instance("spu_lsu_unc_error_w2_ff", dff_sModule, { SIZE: 1 });
  spu_lsu_unc_error_w2_ff.field("din").connect(spu_lsu_unc_error_w);
  spu_lsu_unc_error_w2_ff.field("clk").connect(rclk);
  spu_lsu_unc_error_w2.connect(spu_lsu_unc_error_w2_ff.field("q"));
  spu_lsu_unc_error_w2_ff.field("se").connect(se);
  spu_lsu_unc_error_w2_ff.field("si").connect(spu_lsu_unc_error_w2_ff_si);

  const spu_lsu_stxa_ack_tid_ff = m.instance("spu_lsu_stxa_ack_tid_ff", dff_s_4Module, { SIZE: 2 });
  spu_lsu_stxa_ack_tid_ff.field("din").connect(spu_lsu_stxa_ack_tid_ctl);
  spu_lsu_stxa_ack_tid_ff.field("clk").connect(rclk);
  spu_lsu_stxa_ack_tid_ff_q.connect(spu_lsu_stxa_ack_tid_ff.field("q"));
  spu_lsu_stxa_ack_tid_ff.field("se").connect(se);
  spu_lsu_stxa_ack_tid_ff.field("si").connect(spu_lsu_stxa_ack_tid_ff_si);

  m.at(source, 194, () => reset.connect(reset_l.not()));
  m.at(source, 249, () => spu_lsurpt_cpx_data_out.connect(spu_lsurpt_cpx_data_in));
  pcx_ff_din.connect(m.cat(spu_ldstreq_pcx.bits(122, 72), spu_ldstreq_pcx.bits(69, 0)));
  pcx_ff_se.connect(m.lit(0, 1));
  pcx_ff_si.connect(m.lit(0, 121));
  pcx_7170_ff_din.connect(spu_ldstreq_pcx.bits(71, 70));
  m.at(source, 162, () => spu_ldstreq_pcx_q.connect(pcx_7170_ff_q));
  pcx_7170_ff_se.connect(m.lit(0, 1));
  pcx_7170_ff_si.connect(m.lit(0, 2));
  pcx_7170_mx_in1.connect(spu_ldstreq_pcx.bits(71, 70));
  m.at(source, 183, () => spu_lsu_ldxa_data_w2.connect(ldxa_data_ff_q));
  ldxa_data_ff_se.connect(m.lit(0, 1));
  ldxa_data_ff_si.connect(m.lit(0, 64));
  m.at(source, 189, () => spu_lsu_ldxa_tid_w2.connect(ldxa_tid_ff_q));
  ldxa_tid_ff_se.connect(m.lit(0, 1));
  ldxa_tid_ff_si.connect(m.lit(0, 2));
  ldxa_vld_ff_se.connect(m.lit(0, 1));
  ldxa_vld_ff_si.connect(m.lit(0, 1));
  illgl_va_ff_se.connect(m.lit(0, 1));
  illgl_va_ff_si.connect(m.lit(0, 1));
  m.at(source, 216, () => spu_lsurpt1_rs3_data_m.connect(exu_rs3_data_e_ff_q));
  exu_rs3_data_e_ff_se.connect(m.lit(0, 1));
  exu_rs3_data_e_ff_si.connect(m.lit(0, 64));
  m.at(source, 222, () => spu_lsurpt1_rs3_data_g.connect(spu_rs3_data_m_ff_q));
  spu_rs3_data_m_ff_se.connect(m.lit(0, 1));
  spu_rs3_data_m_ff_si.connect(m.lit(0, 64));
  m.at(source, 228, () => spu_lsurpt1_rs3_data_g2.connect(spu_rs3_data_g_ff_q));
  spu_rs3_data_g_ff_se.connect(m.lit(0, 1));
  spu_rs3_data_g_ff_si.connect(m.lit(0, 64));
  m.at(source, 240, () => spu_lsurpt1_stb_empty.connect(lsu_spu_stb_empty_ff_q));
  lsu_spu_stb_empty_ff_se.connect(m.lit(0, 1));
  lsu_spu_stb_empty_ff_si.connect(m.lit(0, 4));
  m.at(source, 261, () => spu_ifu_ttype_tid_w2.connect(spu_ifu_ttype_tid_w2_ff_q));
  spu_ifu_ttype_tid_w2_ff_si.connect(m.lit(0, 2));
  spu_lsu_unc_error_w2_ff_si.connect(m.lit(0, 1));
  m.at(source, 272, () => spu_lsu_stxa_ack_tid.connect(spu_lsu_stxa_ack_tid_ff_q));
  spu_lsu_stxa_ack_tid_ff_si.connect(m.lit(0, 2));
  spu_ifu_err_addr_w2_1_0.connect(spu_ldstreq_pcx.bits(69, 68));
  spu_ifu_err_addr_w2_3_2.connect(spu_ldstreq_pcx.bits(71, 70));
  spu_ifu_err_addr_w2_35_4.connect(spu_ldstreq_pcx.bits(103, 72));
  m.at(source, 176, () => spu_ifu_err_addr_w2.connect(m.cat(spu_ifu_err_addr_w2_35_4, spu_ifu_err_addr_w2_3_2, spu_ifu_err_addr_w2_1_0)));
  spu_lsu_ldst_pckt_69_0.connect(pcx_ff_q.bits(69, 0));
  spu_lsu_ldst_pckt_122_72.connect(pcx_ff_q.bits(120, 70));
  m.at(source, 170, () => spu_lsu_ldst_pckt.connect(m.cat(spu_lsu_ldst_pckt_122_72, pcx_7170_mx_dout, spu_lsu_ldst_pckt_69_0)));
  so.connect(m.lit(0, 1));
}));
