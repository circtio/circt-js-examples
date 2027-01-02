// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: bw_r_irf.v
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
// T1-common/srams/bw_r_irf.v:1029 (fixed configuration)
import { defineModule } from '@circt/circt';
import dff_sModule from './dff_s.mjs';
import dff_s_17Module from './dff_s_17.mjs';
import dff_s_4Module from './dff_s_4.mjs';
import bw_r_irf_coreModule from './bw_r_irf_core.mjs';

const source = "T1-common/srams/bw_r_irf.v";
export default defineModule("bw_r_irf", m => m.at(source, 1029, () => {
  const so = m.output("so", 1);
  const irf_byp_rs1_data_d_l = m.output("irf_byp_rs1_data_d_l", 72);
  const irf_byp_rs2_data_d_l = m.output("irf_byp_rs2_data_d_l", 72);
  const irf_byp_rs3_data_d_l = m.output("irf_byp_rs3_data_d_l", 72);
  const irf_byp_rs3h_data_d_l = m.output("irf_byp_rs3h_data_d_l", 32);
  const rclk = m.input("rclk", 1);
  const reset_l = m.input("reset_l", 1);
  const si = m.input("si", 1);
  const se = m.input("se", 1);
  const sehold = m.input("sehold", 1);
  const rst_tri_en = m.input("rst_tri_en", 1);
  const ifu_exu_tid_s2 = m.input("ifu_exu_tid_s2", 2);
  const ifu_exu_rs1_s = m.input("ifu_exu_rs1_s", 5);
  const ifu_exu_rs2_s = m.input("ifu_exu_rs2_s", 5);
  const ifu_exu_rs3_s = m.input("ifu_exu_rs3_s", 5);
  const ifu_exu_ren1_s = m.input("ifu_exu_ren1_s", 1);
  const ifu_exu_ren2_s = m.input("ifu_exu_ren2_s", 1);
  const ifu_exu_ren3_s = m.input("ifu_exu_ren3_s", 1);
  const ecl_irf_wen_w = m.input("ecl_irf_wen_w", 1);
  const ecl_irf_wen_w2 = m.input("ecl_irf_wen_w2", 1);
  const ecl_irf_rd_m = m.input("ecl_irf_rd_m", 5);
  const ecl_irf_rd_g = m.input("ecl_irf_rd_g", 5);
  const byp_irf_rd_data_w = m.input("byp_irf_rd_data_w", 72);
  const byp_irf_rd_data_w2 = m.input("byp_irf_rd_data_w2", 72);
  const ecl_irf_tid_m = m.input("ecl_irf_tid_m", 2);
  const ecl_irf_tid_g = m.input("ecl_irf_tid_g", 2);
  const rml_irf_old_lo_cwp_e = m.input("rml_irf_old_lo_cwp_e", 3);
  const rml_irf_new_lo_cwp_e = m.input("rml_irf_new_lo_cwp_e", 3);
  const rml_irf_old_e_cwp_e = m.input("rml_irf_old_e_cwp_e", 2);
  const rml_irf_new_e_cwp_e = m.input("rml_irf_new_e_cwp_e", 2);
  const rml_irf_swap_even_e = m.input("rml_irf_swap_even_e", 1);
  const rml_irf_swap_odd_e = m.input("rml_irf_swap_odd_e", 1);
  const rml_irf_swap_local_e = m.input("rml_irf_swap_local_e", 1);
  const rml_irf_kill_restore_w = m.input("rml_irf_kill_restore_w", 1);
  const rml_irf_cwpswap_tid_e = m.input("rml_irf_cwpswap_tid_e", 2);
  const rml_irf_old_agp = m.input("rml_irf_old_agp", 2);
  const rml_irf_new_agp = m.input("rml_irf_new_agp", 2);
  const rml_irf_swap_global = m.input("rml_irf_swap_global", 1);
  const rml_irf_global_tid = m.input("rml_irf_global_tid", 2);

  const irf_byp_rs1_data_d = m.wire("irf_byp_rs1_data_d", 72);
  const irf_byp_rs2_data_d = m.wire("irf_byp_rs2_data_d", 72);
  const irf_byp_rs3_data_d = m.wire("irf_byp_rs3_data_d", 72);
  const irf_byp_rs3h_data_d = m.wire("irf_byp_rs3h_data_d", 72);
  const ecl_irf_tid_w = m.wire("ecl_irf_tid_w", 2);
  const ecl_irf_tid_w2 = m.wire("ecl_irf_tid_w2", 2);
  const ecl_irf_rd_w = m.wire("ecl_irf_rd_w", 5);
  const ecl_irf_rd_w2 = m.wire("ecl_irf_rd_w2", 5);
  const ifu_exu_thr_d = m.wire("ifu_exu_thr_d", 2);
  const ifu_exu_ren1_d = m.wire("ifu_exu_ren1_d", 1);
  const ifu_exu_ren2_d = m.wire("ifu_exu_ren2_d", 1);
  const ifu_exu_ren3_d = m.wire("ifu_exu_ren3_d", 1);
  const ifu_exu_rs1_d = m.wire("ifu_exu_rs1_d", 5);
  const ifu_exu_rs2_d = m.wire("ifu_exu_rs2_d", 5);
  const ifu_exu_rs3_d = m.wire("ifu_exu_rs3_d", 5);
  const thr_rs1 = m.wire("thr_rs1", 7);
  const thr_rs2 = m.wire("thr_rs2", 7);
  const thr_rs3 = m.wire("thr_rs3", 7);
  const thr_rs3h = m.wire("thr_rs3h", 7);
  const thr_rd_w = m.wire("thr_rd_w", 7);
  const thr_rd_w2 = m.wire("thr_rd_w2", 7);
  const cwpswap_tid_m = m.wire("cwpswap_tid_m", 2);
  const cwpswap_tid_w = m.wire("cwpswap_tid_w", 2);
  const old_lo_cwp_m = m.wire("old_lo_cwp_m", 3);
  const new_lo_cwp_m = m.wire("new_lo_cwp_m", 3);
  const new_lo_cwp_w = m.wire("new_lo_cwp_w", 3);
  const old_e_cwp_m = m.wire("old_e_cwp_m", 2);
  const new_e_cwp_m = m.wire("new_e_cwp_m", 2);
  const new_e_cwp_w = m.wire("new_e_cwp_w", 2);
  const swap_local_m = m.wire("swap_local_m", 1);
  const swap_local_w = m.wire("swap_local_w", 1);
  const swap_even_m = m.wire("swap_even_m", 1);
  const swap_even_w = m.wire("swap_even_w", 1);
  const swap_odd_m = m.wire("swap_odd_m", 1);
  const swap_odd_w = m.wire("swap_odd_w", 1);
  const kill_restore_d1 = m.wire("kill_restore_d1", 1);
  const swap_global_d1 = m.wire("swap_global_d1", 1);
  const swap_global_d2 = m.wire("swap_global_d2", 1);
  const global_tid_d1 = m.wire("global_tid_d1", 2);
  const global_tid_d2 = m.wire("global_tid_d2", 2);
  const old_agp_d1 = m.wire("old_agp_d1", 2);
  const new_agp_d1 = m.wire("new_agp_d1", 2);
  const new_agp_d2 = m.wire("new_agp_d2", 2);
  const active_win_thr_rd_w_neg = m.wire("active_win_thr_rd_w_neg", 72);
  const active_win_thr_rd_w2_neg = m.wire("active_win_thr_rd_w2_neg", 72);
  const thr_rd_w_neg = m.wire("thr_rd_w_neg", 7);
  const thr_rd_w2_neg = m.wire("thr_rd_w2_neg", 7);
  const active_win_thr_rd_w_neg_wr_en = m.wire("active_win_thr_rd_w_neg_wr_en", 1);
  const active_win_thr_rd_w2_neg_wr_en = m.wire("active_win_thr_rd_w2_neg_wr_en", 1);
  const rst_tri_en_neg = m.wire("rst_tri_en_neg", 1);
  const clk = m.wire("clk", 1);
  const ren1_s = m.wire("ren1_s", 1);
  const ren2_s = m.wire("ren2_s", 1);
  const ren3_s = m.wire("ren3_s", 1);
  const rs1_s = m.wire("rs1_s", 5);
  const rs2_s = m.wire("rs2_s", 5);
  const rs3_s = m.wire("rs3_s", 5);
  const tid_s = m.wire("tid_s", 2);
  const tid_g = m.wire("tid_g", 2);
  const tid_m = m.wire("tid_m", 2);
  const rd_m = m.wire("rd_m", 5);
  const rd_g = m.wire("rd_g", 5);
  const kill_restore_w = m.wire("kill_restore_w", 1);
  const swap_global_d1_vld = m.wire("swap_global_d1_vld", 1);
  const swap_local_m_vld = m.wire("swap_local_m_vld", 1);
  const swap_even_m_vld = m.wire("swap_even_m_vld", 1);
  const swap_odd_m_vld = m.wire("swap_odd_m_vld", 1);
  const wr_en = m.wire("wr_en", 1);
  const wr_en2 = m.wire("wr_en2", 1);
  const clk_n = m.wire("clk_n", 1);
  const dff_ren1_s2d_si = m.wire("dff_ren1_s2d_si", 1);
  const dff_ren2_s2d_si = m.wire("dff_ren2_s2d_si", 1);
  const dff_ren3_s2d_si = m.wire("dff_ren3_s2d_si", 1);
  const dff_rs1_s2d_q = m.wire("dff_rs1_s2d_q", 5);
  const dff_rs1_s2d_si = m.wire("dff_rs1_s2d_si", 5);
  const dff_rs2_s2d_q = m.wire("dff_rs2_s2d_q", 5);
  const dff_rs2_s2d_si = m.wire("dff_rs2_s2d_si", 5);
  const dff_rs3_s2d_q = m.wire("dff_rs3_s2d_q", 5);
  const dff_rs3_s2d_si = m.wire("dff_rs3_s2d_si", 5);
  const dff_thr_s2d_q = m.wire("dff_thr_s2d_q", 2);
  const dff_thr_s2d_si = m.wire("dff_thr_s2d_si", 2);
  const dff_thr_g2w2_q = m.wire("dff_thr_g2w2_q", 2);
  const dff_thr_g2w2_si = m.wire("dff_thr_g2w2_si", 2);
  const dff_thr_m2w_q = m.wire("dff_thr_m2w_q", 2);
  const dff_thr_m2w_si = m.wire("dff_thr_m2w_si", 2);
  const dff_rd_m2w_q = m.wire("dff_rd_m2w_q", 5);
  const dff_rd_m2w_si = m.wire("dff_rd_m2w_si", 5);
  const dff_rd_g2w2_q = m.wire("dff_rd_g2w2_q", 5);
  const dff_rd_g2w2_si = m.wire("dff_rd_g2w2_si", 5);

  const dff_ren1_s2d = m.instance("dff_ren1_s2d", dff_sModule, { SIZE: 1 });
  dff_ren1_s2d.field("din").connect(ren1_s);
  dff_ren1_s2d.field("clk").connect(clk);
  ifu_exu_ren1_d.connect(dff_ren1_s2d.field("q"));
  dff_ren1_s2d.field("se").connect(se);
  dff_ren1_s2d.field("si").connect(dff_ren1_s2d_si);

  const dff_ren2_s2d = m.instance("dff_ren2_s2d", dff_sModule, { SIZE: 1 });
  dff_ren2_s2d.field("din").connect(ren2_s);
  dff_ren2_s2d.field("clk").connect(clk);
  ifu_exu_ren2_d.connect(dff_ren2_s2d.field("q"));
  dff_ren2_s2d.field("se").connect(se);
  dff_ren2_s2d.field("si").connect(dff_ren2_s2d_si);

  const dff_ren3_s2d = m.instance("dff_ren3_s2d", dff_sModule, { SIZE: 1 });
  dff_ren3_s2d.field("din").connect(ren3_s);
  dff_ren3_s2d.field("clk").connect(clk);
  ifu_exu_ren3_d.connect(dff_ren3_s2d.field("q"));
  dff_ren3_s2d.field("se").connect(se);
  dff_ren3_s2d.field("si").connect(dff_ren3_s2d_si);

  const dff_rs1_s2d = m.instance("dff_rs1_s2d", dff_s_17Module, { SIZE: 5 });
  dff_rs1_s2d.field("din").connect(rs1_s);
  dff_rs1_s2d.field("clk").connect(clk);
  dff_rs1_s2d_q.connect(dff_rs1_s2d.field("q"));
  dff_rs1_s2d.field("se").connect(se);
  dff_rs1_s2d.field("si").connect(dff_rs1_s2d_si);

  const dff_rs2_s2d = m.instance("dff_rs2_s2d", dff_s_17Module, { SIZE: 5 });
  dff_rs2_s2d.field("din").connect(rs2_s);
  dff_rs2_s2d.field("clk").connect(clk);
  dff_rs2_s2d_q.connect(dff_rs2_s2d.field("q"));
  dff_rs2_s2d.field("se").connect(se);
  dff_rs2_s2d.field("si").connect(dff_rs2_s2d_si);

  const dff_rs3_s2d = m.instance("dff_rs3_s2d", dff_s_17Module, { SIZE: 5 });
  dff_rs3_s2d.field("din").connect(rs3_s);
  dff_rs3_s2d.field("clk").connect(clk);
  dff_rs3_s2d_q.connect(dff_rs3_s2d.field("q"));
  dff_rs3_s2d.field("se").connect(se);
  dff_rs3_s2d.field("si").connect(dff_rs3_s2d_si);

  const dff_thr_s2d = m.instance("dff_thr_s2d", dff_s_4Module, { SIZE: 2 });
  dff_thr_s2d.field("din").connect(tid_s);
  dff_thr_s2d.field("clk").connect(clk);
  dff_thr_s2d_q.connect(dff_thr_s2d.field("q"));
  dff_thr_s2d.field("se").connect(se);
  dff_thr_s2d.field("si").connect(dff_thr_s2d_si);

  const dff_thr_g2w2 = m.instance("dff_thr_g2w2", dff_s_4Module, { SIZE: 2 });
  dff_thr_g2w2.field("din").connect(tid_g);
  dff_thr_g2w2.field("clk").connect(clk);
  dff_thr_g2w2_q.connect(dff_thr_g2w2.field("q"));
  dff_thr_g2w2.field("se").connect(se);
  dff_thr_g2w2.field("si").connect(dff_thr_g2w2_si);

  const dff_thr_m2w = m.instance("dff_thr_m2w", dff_s_4Module, { SIZE: 2 });
  dff_thr_m2w.field("din").connect(tid_m);
  dff_thr_m2w.field("clk").connect(clk);
  dff_thr_m2w_q.connect(dff_thr_m2w.field("q"));
  dff_thr_m2w.field("se").connect(se);
  dff_thr_m2w.field("si").connect(dff_thr_m2w_si);

  const dff_rd_m2w = m.instance("dff_rd_m2w", dff_s_17Module, { SIZE: 5 });
  dff_rd_m2w.field("din").connect(rd_m);
  dff_rd_m2w.field("clk").connect(clk);
  dff_rd_m2w_q.connect(dff_rd_m2w.field("q"));
  dff_rd_m2w.field("se").connect(se);
  dff_rd_m2w.field("si").connect(dff_rd_m2w_si);

  const dff_rd_g2w2 = m.instance("dff_rd_g2w2", dff_s_17Module, { SIZE: 5 });
  dff_rd_g2w2.field("din").connect(rd_g);
  dff_rd_g2w2.field("clk").connect(clk);
  dff_rd_g2w2_q.connect(dff_rd_g2w2.field("q"));
  dff_rd_g2w2.field("se").connect(se);
  dff_rd_g2w2.field("si").connect(dff_rd_g2w2_si);

  const bw_r_irf_core = m.instance("bw_r_irf_core", bw_r_irf_coreModule);
  bw_r_irf_core.field("clk").connect(clk);
  bw_r_irf_core.field("ifu_exu_ren1_d").connect(ifu_exu_ren1_d);
  bw_r_irf_core.field("ifu_exu_ren2_d").connect(ifu_exu_ren2_d);
  bw_r_irf_core.field("ifu_exu_ren3_d").connect(ifu_exu_ren3_d);
  bw_r_irf_core.field("thr_rs1").connect(thr_rs1);
  bw_r_irf_core.field("thr_rs2").connect(thr_rs2);
  bw_r_irf_core.field("thr_rs3").connect(thr_rs3);
  bw_r_irf_core.field("thr_rs3h").connect(thr_rs3h);
  irf_byp_rs1_data_d.connect(bw_r_irf_core.field("irf_byp_rs1_data_d"));
  irf_byp_rs2_data_d.connect(bw_r_irf_core.field("irf_byp_rs2_data_d"));
  irf_byp_rs3_data_d.connect(bw_r_irf_core.field("irf_byp_rs3_data_d"));
  irf_byp_rs3h_data_d.connect(bw_r_irf_core.field("irf_byp_rs3h_data_d"));
  bw_r_irf_core.field("wr_en").connect(wr_en);
  bw_r_irf_core.field("wr_en2").connect(wr_en2);
  bw_r_irf_core.field("active_win_thr_rd_w_neg").connect(active_win_thr_rd_w_neg);
  bw_r_irf_core.field("active_win_thr_rd_w2_neg").connect(active_win_thr_rd_w2_neg);
  bw_r_irf_core.field("thr_rd_w_neg").connect(thr_rd_w_neg);
  bw_r_irf_core.field("thr_rd_w2_neg").connect(thr_rd_w2_neg);
  bw_r_irf_core.field("swap_global_d1_vld").connect(swap_global_d1_vld);
  bw_r_irf_core.field("swap_global_d2").connect(swap_global_d2);
  bw_r_irf_core.field("global_tid_d1").connect(global_tid_d1);
  bw_r_irf_core.field("global_tid_d2").connect(global_tid_d2);
  bw_r_irf_core.field("old_agp_d1").connect(old_agp_d1);
  bw_r_irf_core.field("new_agp_d2").connect(new_agp_d2);
  bw_r_irf_core.field("swap_local_m_vld").connect(swap_local_m_vld);
  bw_r_irf_core.field("swap_local_w").connect(swap_local_w);
  bw_r_irf_core.field("old_lo_cwp_m").connect(old_lo_cwp_m);
  bw_r_irf_core.field("new_lo_cwp_w").connect(new_lo_cwp_w);
  bw_r_irf_core.field("swap_even_m_vld").connect(swap_even_m_vld);
  bw_r_irf_core.field("swap_even_w").connect(swap_even_w);
  bw_r_irf_core.field("old_e_cwp_m").connect(old_e_cwp_m);
  bw_r_irf_core.field("new_e_cwp_w").connect(new_e_cwp_w);
  bw_r_irf_core.field("swap_odd_m_vld").connect(swap_odd_m_vld);
  bw_r_irf_core.field("swap_odd_w").connect(swap_odd_w);
  bw_r_irf_core.field("cwpswap_tid_m").connect(cwpswap_tid_m);
  bw_r_irf_core.field("cwpswap_tid_w").connect(cwpswap_tid_w);
  bw_r_irf_core.field("kill_restore_w").connect(kill_restore_w);

  m.at(source, 1151, () => clk.connect(rclk));
  const rd_g_part = m.cat(
    ifu_exu_ren1_s, ifu_exu_ren2_s, ifu_exu_ren3_s, ifu_exu_rs1_s, ifu_exu_rs2_s,
    ifu_exu_rs3_s, ifu_exu_tid_s2, ecl_irf_tid_g, ecl_irf_tid_m, ecl_irf_rd_m,
    ecl_irf_rd_g
  );
  const rd_g_part_1 = m.cat(
    ifu_exu_ren1_d, ifu_exu_ren2_d, ifu_exu_ren3_d, ifu_exu_rs1_d, ifu_exu_rs2_d,
    ifu_exu_rs3_d, ifu_exu_thr_d, ecl_irf_tid_w2, ecl_irf_tid_w, ecl_irf_rd_w,
    ecl_irf_rd_w2
  );
  const rd_g_part_2 = m.mux(sehold, rd_g_part_1, rd_g_part);
  m.at(source, 1152, () => rd_g.connect(rd_g_part_2.bits(4, 0)));
  m.at(source, 1152, () => rd_m.connect(rd_g_part_2.bits(9, 5)));
  m.at(source, 1152, () => tid_m.connect(rd_g_part_2.bits(11, 10)));
  m.at(source, 1152, () => tid_g.connect(rd_g_part_2.bits(13, 12)));
  m.at(source, 1152, () => tid_s.connect(rd_g_part_2.bits(15, 14)));
  m.at(source, 1152, () => rs3_s.connect(rd_g_part_2.bits(20, 16)));
  m.at(source, 1152, () => rs2_s.connect(rd_g_part_2.bits(25, 21)));
  m.at(source, 1152, () => rs1_s.connect(rd_g_part_2.bits(30, 26)));
  m.at(source, 1152, () => ren3_s.connect(rd_g_part_2.bits(31)));
  m.at(source, 1152, () => ren2_s.connect(rd_g_part_2.bits(32)));
  m.at(source, 1152, () => ren1_s.connect(rd_g_part_2.bits(33)));
  m.at(source, 1162, () => thr_rs1.connect(m.cat(ifu_exu_thr_d, ifu_exu_rs1_d)));
  m.at(source, 1163, () => thr_rs2.connect(m.cat(ifu_exu_thr_d, ifu_exu_rs2_d)));
  m.at(source, 1164, () => thr_rs3.connect(m.cat(ifu_exu_thr_d, ifu_exu_rs3_d)));
  m.at(source, 1165, () => thr_rs3h.connect(m.cat(ifu_exu_thr_d, ifu_exu_rs3_d.bits(4, 1), m.lit(1, 1))));
  m.at(source, 1166, () => thr_rd_w.connect(m.cat(ecl_irf_tid_w, ecl_irf_rd_w)));
  m.at(source, 1167, () => thr_rd_w2.connect(m.cat(ecl_irf_tid_w2, ecl_irf_rd_w2)));
  m.at(source, 1168, () => irf_byp_rs1_data_d_l.connect(irf_byp_rs1_data_d.not()));
  m.at(source, 1169, () => irf_byp_rs2_data_d_l.connect(irf_byp_rs2_data_d.not()));
  m.at(source, 1170, () => irf_byp_rs3_data_d_l.connect(irf_byp_rs3_data_d.not()));
  m.at(source, 1171, () => irf_byp_rs3h_data_d_l.connect(irf_byp_rs3h_data_d.bits(31, 0).not()));
  m.at(source, 1172, () => kill_restore_w.connect(m.mux(sehold, kill_restore_d1, rml_irf_kill_restore_w)));
  const swap_local_m_vld_part = rst_tri_en.not();
  m.at(source, 1174, () => swap_local_m_vld.connect(swap_local_m.and(swap_local_m_vld_part)));
  m.at(source, 1175, () => swap_odd_m_vld.connect(swap_odd_m.and(swap_local_m_vld_part)));
  m.at(source, 1176, () => swap_even_m_vld.connect(swap_even_m.and(swap_local_m_vld_part)));
  m.at(source, 1177, () => swap_global_d1_vld.connect(swap_global_d1.and(swap_local_m_vld_part)));
  const wr_en_part = swap_local_m_vld_part.or(rst_tri_en_neg.not());
  m.at(source, 1178, () => wr_en.connect(active_win_thr_rd_w_neg_wr_en.and(wr_en_part)));
  m.at(source, 1180, () => wr_en2.connect(active_win_thr_rd_w2_neg_wr_en.and(wr_en_part)));
  clk_n.connect(clk.not());
  dff_ren1_s2d_si.connect(m.lit(0, 1));
  dff_ren2_s2d_si.connect(m.lit(0, 1));
  dff_ren3_s2d_si.connect(m.lit(0, 1));
  m.at(source, 1201, () => ifu_exu_rs1_d.connect(dff_rs1_s2d_q));
  dff_rs1_s2d_si.connect(m.lit(0, 5));
  m.at(source, 1206, () => ifu_exu_rs2_d.connect(dff_rs2_s2d_q));
  dff_rs2_s2d_si.connect(m.lit(0, 5));
  m.at(source, 1211, () => ifu_exu_rs3_d.connect(dff_rs3_s2d_q));
  dff_rs3_s2d_si.connect(m.lit(0, 5));
  m.at(source, 1216, () => ifu_exu_thr_d.connect(dff_thr_s2d_q));
  dff_thr_s2d_si.connect(m.lit(0, 2));
  m.at(source, 1221, () => ecl_irf_tid_w2.connect(dff_thr_g2w2_q));
  dff_thr_g2w2_si.connect(m.lit(0, 2));
  m.at(source, 1226, () => ecl_irf_tid_w.connect(dff_thr_m2w_q));
  dff_thr_m2w_si.connect(m.lit(0, 2));
  m.at(source, 1231, () => ecl_irf_rd_w.connect(dff_rd_m2w_q));
  dff_rd_m2w_si.connect(m.lit(0, 5));
  m.at(source, 1236, () => ecl_irf_rd_w2.connect(dff_rd_g2w2_q));
  dff_rd_g2w2_si.connect(m.lit(0, 5));
  so.connect(m.lit(0, 1));

  const clk_n_clock = clk_n.asClock();
  const rst_tri_en_neg_reg = m.reg("rst_tri_en_neg_reg", 1, { clock: clk_n_clock });
  m.dontTouch(rst_tri_en_neg_reg);
  rst_tri_en_neg.connect(rst_tri_en_neg_reg);
  m.at(source, 1277, () => rst_tri_en_neg_reg.connect(rst_tri_en));
  const active_win_thr_rd_w_neg_reg = m.reg("active_win_thr_rd_w_neg_reg", 72, { clock: clk_n_clock });
  m.dontTouch(active_win_thr_rd_w_neg_reg);
  active_win_thr_rd_w_neg.connect(active_win_thr_rd_w_neg_reg);
  const active_win_thr_rd_w_neg_part = ecl_irf_wen_w.and(thr_rd_w.bits(4, 0).neq(m.lit(0, 5)));
  const active_win_thr_rd_w_neg_part_1 = m.mux(active_win_thr_rd_w_neg_part, byp_irf_rd_data_w, active_win_thr_rd_w_neg);
  const active_win_thr_rd_w_neg_part_2 = ecl_irf_wen_w.and(ecl_irf_wen_w2).and(thr_rd_w.eq(thr_rd_w2));
  m.at(source, 1277, () => active_win_thr_rd_w_neg_reg.connect(m.mux(active_win_thr_rd_w_neg_part_2, m.lit(0, 72), active_win_thr_rd_w_neg_part_1)));
  const thr_rd_w_neg_reg = m.reg("thr_rd_w_neg_reg", 7, { clock: clk_n_clock });
  m.dontTouch(thr_rd_w_neg_reg);
  thr_rd_w_neg.connect(thr_rd_w_neg_reg);
  m.at(source, 1277, () => thr_rd_w_neg_reg.connect(m.mux(active_win_thr_rd_w_neg_part_2, thr_rd_w, m.mux(active_win_thr_rd_w_neg_part, thr_rd_w, thr_rd_w_neg))));
  const active_win_thr_rd_w_neg_wr_en_reg = m.reg("active_win_thr_rd_w_neg_wr_en_reg", 1, { clock: clk_n_clock });
  m.dontTouch(active_win_thr_rd_w_neg_wr_en_reg);
  active_win_thr_rd_w_neg_wr_en.connect(active_win_thr_rd_w_neg_wr_en_reg);
  m.at(source, 1277, () => active_win_thr_rd_w_neg_wr_en_reg.connect(m.mux(active_win_thr_rd_w_neg_part_2, m.lit(1, 1), active_win_thr_rd_w_neg_part)));
  const active_win_thr_rd_w2_neg_wr_en_reg = m.reg("active_win_thr_rd_w2_neg_wr_en_reg", 1, { clock: clk_n_clock });
  m.dontTouch(active_win_thr_rd_w2_neg_wr_en_reg);
  active_win_thr_rd_w2_neg_wr_en.connect(active_win_thr_rd_w2_neg_wr_en_reg);
  const active_win_thr_rd_w2_neg_wr_en_part = ecl_irf_wen_w2.and(thr_rd_w2.bits(4, 0).neq(m.lit(0, 5)));
  m.at(source, 1277, () => active_win_thr_rd_w2_neg_wr_en_reg.connect(m.mux(active_win_thr_rd_w_neg_part_2, m.lit(0, 1), active_win_thr_rd_w2_neg_wr_en_part)));
  const active_win_thr_rd_w2_neg_reg = m.reg("active_win_thr_rd_w2_neg_reg", 72, { clock: clk_n_clock });
  m.dontTouch(active_win_thr_rd_w2_neg_reg);
  active_win_thr_rd_w2_neg.connect(active_win_thr_rd_w2_neg_reg);
  const active_win_thr_rd_w2_neg_part = m.mux(active_win_thr_rd_w2_neg_wr_en_part, byp_irf_rd_data_w2, active_win_thr_rd_w2_neg);
  m.at(source, 1277, () => active_win_thr_rd_w2_neg_reg.connect(m.mux(active_win_thr_rd_w_neg_part_2, active_win_thr_rd_w2_neg, active_win_thr_rd_w2_neg_part)));
  const thr_rd_w2_neg_reg = m.reg("thr_rd_w2_neg_reg", 7, { clock: clk_n_clock });
  m.dontTouch(thr_rd_w2_neg_reg);
  thr_rd_w2_neg.connect(thr_rd_w2_neg_reg);
  const thr_rd_w2_neg_part = m.mux(active_win_thr_rd_w2_neg_wr_en_part, thr_rd_w2, thr_rd_w2_neg);
  m.at(source, 1277, () => thr_rd_w2_neg_reg.connect(m.mux(active_win_thr_rd_w_neg_part_2, thr_rd_w2_neg, thr_rd_w2_neg_part)));

  const clk_clock = clk.asClock();
  const cwpswap_tid_m_reg = m.reg("cwpswap_tid_m_reg", 2, { clock: clk_clock });
  m.dontTouch(cwpswap_tid_m_reg);
  cwpswap_tid_m.connect(cwpswap_tid_m_reg);
  m.at(source, 1306, () => cwpswap_tid_m_reg.connect(m.mux(sehold, cwpswap_tid_m, rml_irf_cwpswap_tid_e)));
  const cwpswap_tid_w_reg = m.reg("cwpswap_tid_w_reg", 2, { clock: clk_clock });
  m.dontTouch(cwpswap_tid_w_reg);
  cwpswap_tid_w.connect(cwpswap_tid_w_reg);
  m.at(source, 1306, () => cwpswap_tid_w_reg.connect(cwpswap_tid_m));
  const old_lo_cwp_m_reg = m.reg("old_lo_cwp_m_reg", 3, { clock: clk_clock });
  m.dontTouch(old_lo_cwp_m_reg);
  old_lo_cwp_m.connect(old_lo_cwp_m_reg);
  m.at(source, 1306, () => old_lo_cwp_m_reg.connect(m.mux(sehold, old_lo_cwp_m, rml_irf_old_lo_cwp_e)));
  const new_lo_cwp_m_reg = m.reg("new_lo_cwp_m_reg", 3, { clock: clk_clock });
  m.dontTouch(new_lo_cwp_m_reg);
  new_lo_cwp_m.connect(new_lo_cwp_m_reg);
  m.at(source, 1306, () => new_lo_cwp_m_reg.connect(m.mux(sehold, new_lo_cwp_m, rml_irf_new_lo_cwp_e)));
  const new_lo_cwp_w_reg = m.reg("new_lo_cwp_w_reg", 3, { clock: clk_clock });
  m.dontTouch(new_lo_cwp_w_reg);
  new_lo_cwp_w.connect(new_lo_cwp_w_reg);
  m.at(source, 1306, () => new_lo_cwp_w_reg.connect(new_lo_cwp_m));
  const old_e_cwp_m_reg = m.reg("old_e_cwp_m_reg", 2, { clock: clk_clock });
  m.dontTouch(old_e_cwp_m_reg);
  old_e_cwp_m.connect(old_e_cwp_m_reg);
  m.at(source, 1306, () => old_e_cwp_m_reg.connect(m.mux(sehold, old_e_cwp_m, rml_irf_old_e_cwp_e)));
  const new_e_cwp_m_reg = m.reg("new_e_cwp_m_reg", 2, { clock: clk_clock });
  m.dontTouch(new_e_cwp_m_reg);
  new_e_cwp_m.connect(new_e_cwp_m_reg);
  m.at(source, 1306, () => new_e_cwp_m_reg.connect(m.mux(sehold, new_e_cwp_m, rml_irf_new_e_cwp_e)));
  const new_e_cwp_w_reg = m.reg("new_e_cwp_w_reg", 2, { clock: clk_clock });
  m.dontTouch(new_e_cwp_w_reg);
  new_e_cwp_w.connect(new_e_cwp_w_reg);
  m.at(source, 1306, () => new_e_cwp_w_reg.connect(new_e_cwp_m));
  const swap_local_m_reg = m.reg("swap_local_m_reg", 1, { clock: clk_clock });
  m.dontTouch(swap_local_m_reg);
  swap_local_m.connect(swap_local_m_reg);
  m.at(source, 1306, () => swap_local_m_reg.connect(m.mux(sehold, swap_local_m.and(rst_tri_en), rml_irf_swap_local_e)));
  const swap_local_w_reg = m.reg("swap_local_w_reg", 1, { clock: clk_clock });
  m.dontTouch(swap_local_w_reg);
  swap_local_w.connect(swap_local_w_reg);
  m.at(source, 1306, () => swap_local_w_reg.connect(swap_local_m_vld));
  const swap_odd_m_reg = m.reg("swap_odd_m_reg", 1, { clock: clk_clock });
  m.dontTouch(swap_odd_m_reg);
  swap_odd_m.connect(swap_odd_m_reg);
  m.at(source, 1306, () => swap_odd_m_reg.connect(m.mux(sehold, swap_odd_m.and(rst_tri_en), rml_irf_swap_odd_e)));
  const swap_odd_w_reg = m.reg("swap_odd_w_reg", 1, { clock: clk_clock });
  m.dontTouch(swap_odd_w_reg);
  swap_odd_w.connect(swap_odd_w_reg);
  m.at(source, 1306, () => swap_odd_w_reg.connect(swap_odd_m_vld));
  const swap_even_m_reg = m.reg("swap_even_m_reg", 1, { clock: clk_clock });
  m.dontTouch(swap_even_m_reg);
  swap_even_m.connect(swap_even_m_reg);
  m.at(source, 1306, () => swap_even_m_reg.connect(m.mux(sehold, swap_even_m.and(rst_tri_en), rml_irf_swap_even_e)));
  const swap_even_w_reg = m.reg("swap_even_w_reg", 1, { clock: clk_clock });
  m.dontTouch(swap_even_w_reg);
  swap_even_w.connect(swap_even_w_reg);
  m.at(source, 1306, () => swap_even_w_reg.connect(swap_even_m_vld));
  const kill_restore_d1_reg = m.reg("kill_restore_d1_reg", 1, { clock: clk_clock });
  m.dontTouch(kill_restore_d1_reg);
  kill_restore_d1.connect(kill_restore_d1_reg);
  m.at(source, 1306, () => kill_restore_d1_reg.connect(kill_restore_w));

  const clk_clock_1 = clk.asClock();
  const swap_global_d1_reg = m.reg("swap_global_d1_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(swap_global_d1_reg);
  swap_global_d1.connect(swap_global_d1_reg);
  m.at(source, 1331, () => swap_global_d1_reg.connect(m.mux(sehold, swap_global_d1.and(rst_tri_en), rml_irf_swap_global)));
  const swap_global_d2_reg = m.reg("swap_global_d2_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(swap_global_d2_reg);
  swap_global_d2.connect(swap_global_d2_reg);
  m.at(source, 1331, () => swap_global_d2_reg.connect(swap_global_d1_vld));
  const global_tid_d1_reg = m.reg("global_tid_d1_reg", 2, { clock: clk_clock_1 });
  m.dontTouch(global_tid_d1_reg);
  global_tid_d1.connect(global_tid_d1_reg);
  m.at(source, 1331, () => global_tid_d1_reg.connect(m.mux(sehold, global_tid_d1, rml_irf_global_tid)));
  const global_tid_d2_reg = m.reg("global_tid_d2_reg", 2, { clock: clk_clock_1 });
  m.dontTouch(global_tid_d2_reg);
  global_tid_d2.connect(global_tid_d2_reg);
  m.at(source, 1331, () => global_tid_d2_reg.connect(global_tid_d1));
  const old_agp_d1_reg = m.reg("old_agp_d1_reg", 2, { clock: clk_clock_1 });
  m.dontTouch(old_agp_d1_reg);
  old_agp_d1.connect(old_agp_d1_reg);
  m.at(source, 1331, () => old_agp_d1_reg.connect(m.mux(sehold, old_agp_d1, rml_irf_old_agp)));
  const new_agp_d1_reg = m.reg("new_agp_d1_reg", 2, { clock: clk_clock_1 });
  m.dontTouch(new_agp_d1_reg);
  new_agp_d1.connect(new_agp_d1_reg);
  m.at(source, 1331, () => new_agp_d1_reg.connect(m.mux(sehold, new_agp_d1, rml_irf_new_agp)));
  const new_agp_d2_reg = m.reg("new_agp_d2_reg", 2, { clock: clk_clock_1 });
  m.dontTouch(new_agp_d2_reg);
  new_agp_d2.connect(new_agp_d2_reg);
  m.at(source, 1331, () => new_agp_d2_reg.connect(new_agp_d1));
}));
