// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: tlu_misctl.v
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
// T1-CPU/tlu/tlu_misctl.v:39 (fixed configuration)
import { defineModule } from '@circt/circt';
import dff_s_32Module from './dff_s_32.mjs';
import dff_s_3Module from './dff_s_3.mjs';
import dff_s_4Module from './dff_s_4.mjs';
import dff_s_159Module from './dff_s_159.mjs';
import dff_s_31Module from './dff_s_31.mjs';
import dff_s_5Module from './dff_s_5.mjs';
import mux4dsModule from './mux4ds.mjs';
import dff_sModule from './dff_s.mjs';
import dffe_s_110Module from './dffe_s_110.mjs';
import mux4ds_160Module from './mux4ds_160.mjs';
import mux2ds_161Module from './mux2ds_161.mjs';
import dff_s_22Module from './dff_s_22.mjs';
import mux3ds_162Module from './mux3ds_162.mjs';
import dffr_s_7Module from './dffr_s_7.mjs';

const source = "T1-CPU/tlu/tlu_misctl.v";
export default defineModule("tlu_misctl", m => m.at(source, 39, () => {
  const tlu_exu_cwp_m = m.output("tlu_exu_cwp_m", 3);
  const tlu_exu_ccr_m = m.output("tlu_exu_ccr_m", 8);
  const tlu_lsu_asi_m = m.output("tlu_lsu_asi_m", 8);
  const tlu_cwp_no_change_m = m.output("tlu_cwp_no_change_m", 1);
  const tlu_sscan_misctl_data = m.output("tlu_sscan_misctl_data", 9);
  const tlu_ifu_trappc_w2 = m.output("tlu_ifu_trappc_w2", 49);
  const tlu_ifu_trapnpc_w2 = m.output("tlu_ifu_trapnpc_w2", 49);
  const tlu_pc_new_w = m.output("tlu_pc_new_w", 49);
  const tlu_npc_new_w = m.output("tlu_npc_new_w", 49);
  const so = m.output("so", 1);
  const tlu_exu_pic_onebelow_m = m.output("tlu_exu_pic_onebelow_m", 1);
  const tlu_exu_pic_twobelow_m = m.output("tlu_exu_pic_twobelow_m", 1);
  const ctu_sscan_tid = m.input("ctu_sscan_tid", 4);
  const ifu_tlu_pc_m = m.input("ifu_tlu_pc_m", 49);
  const exu_tlu_cwp0 = m.input("exu_tlu_cwp0", 3);
  const exu_tlu_cwp1 = m.input("exu_tlu_cwp1", 3);
  const exu_tlu_cwp2 = m.input("exu_tlu_cwp2", 3);
  const exu_tlu_cwp3 = m.input("exu_tlu_cwp3", 3);
  const tlu_final_ttype_w2 = m.input("tlu_final_ttype_w2", 9);
  const tsa_wr_tid = m.input("tsa_wr_tid", 2);
  const tlu_true_pc_sel_w = m.input("tlu_true_pc_sel_w", 3);
  const tsa1_wr_vld = m.input("tsa1_wr_vld", 1);
  const tsa_ttype_en = m.input("tsa_ttype_en", 1);
  const tsa_rd_vld_e = m.input("tsa_rd_vld_e", 1);
  const tsa0_rdata_cwp = m.input("tsa0_rdata_cwp", 3);
  const tsa0_rdata_pstate = m.input("tsa0_rdata_pstate", 8);
  const tsa0_rdata_asi = m.input("tsa0_rdata_asi", 8);
  const tsa0_rdata_ccr = m.input("tsa0_rdata_ccr", 8);
  const tsa0_rdata_gl = m.input("tsa0_rdata_gl", 2);
  const tsa0_rdata_pc = m.input("tsa0_rdata_pc", 47);
  const tsa1_rdata_ttype = m.input("tsa1_rdata_ttype", 9);
  const tsa1_rdata_npc = m.input("tsa1_rdata_npc", 47);
  const tsa1_rdata_htstate = m.input("tsa1_rdata_htstate", 4);
  const tlu_thrd_rsel_e = m.input("tlu_thrd_rsel_e", 4);
  const tlu_final_offset_w1 = m.input("tlu_final_offset_w1", 9);
  const tlu_partial_trap_pc_w1 = m.input("tlu_partial_trap_pc_w1", 34);
  const tlu_restore_pc_w1 = m.input("tlu_restore_pc_w1", 49);
  const tlu_restore_npc_w1 = m.input("tlu_restore_npc_w1", 49);
  const ifu_npc_w = m.input("ifu_npc_w", 49);
  const tlu_restore_pc_sel_w1 = m.input("tlu_restore_pc_sel_w1", 1);
  const tlu_pic_cnt_en_m = m.input("tlu_pic_cnt_en_m", 1);
  const tlu_pic_onebelow_e = m.input("tlu_pic_onebelow_e", 1);
  const tlu_pic_twobelow_e = m.input("tlu_pic_twobelow_e", 1);
  const tlu_rst = m.input("tlu_rst", 1);
  const si = m.input("si", 1);
  const se = m.input("se", 1);
  const rclk = m.input("rclk", 1);

  const clk = m.wire("clk", 1);
  const thrd_sel_m = m.wire("thrd_sel_m", 4);
  const tsa_wsel_thrd_w2 = m.wire("tsa_wsel_thrd_w2", 4);
  const tsa_rd_vld_m = m.wire("tsa_rd_vld_m", 1);
  const tsa0_asi_m = m.wire("tsa0_asi_m", 8);
  const tsa0_cwp_m = m.wire("tsa0_cwp_m", 3);
  const tsa0_ccr_m = m.wire("tsa0_ccr_m", 8);
  const tsa0_pstate_m = m.wire("tsa0_pstate_m", 8);
  const tsa0_gl_m = m.wire("tsa0_gl_m", 2);
  const tsa0_pc_m = m.wire("tsa0_pc_m", 47);
  const tsa1_ttype_m = m.wire("tsa1_ttype_m", 9);
  const tsa1_htstate_m = m.wire("tsa1_htstate_m", 4);
  const tsa1_npc_m = m.wire("tsa1_npc_m", 47);
  const pc_new_w = m.wire("pc_new_w", 49);
  const npc_new_w = m.wire("npc_new_w", 49);
  const ifu_pc_w = m.wire("ifu_pc_w", 49);
  const tsa0_pc_w = m.wire("tsa0_pc_w", 47);
  const tsa1_npc_w = m.wire("tsa1_npc_w", 47);
  const sscan_tid_sel = m.wire("sscan_tid_sel", 4);
  const sscan_ttype_en = m.wire("sscan_ttype_en", 4);
  const sscan_tt_rd_sel = m.wire("sscan_tt_rd_sel", 4);
  const sscan_tt_wr_sel = m.wire("sscan_tt_wr_sel", 4);
  const sscan_tt0_data = m.wire("sscan_tt0_data", 9);
  const sscan_tt1_data = m.wire("sscan_tt1_data", 9);
  const sscan_tt2_data = m.wire("sscan_tt2_data", 9);
  const sscan_tt3_data = m.wire("sscan_tt3_data", 9);
  const sscan_tt0_din = m.wire("sscan_tt0_din", 9);
  const sscan_tt1_din = m.wire("sscan_tt1_din", 9);
  const sscan_tt2_din = m.wire("sscan_tt2_din", 9);
  const sscan_tt3_din = m.wire("sscan_tt3_din", 9);
  const misctl_sscan_test_data = m.wire("misctl_sscan_test_data", 9);
  const cwp_no_change_m = m.wire("cwp_no_change_m", 1);
  const cwp_xor_m = m.wire("cwp_xor_m", 3);
  const trap_old_cwp_m = m.wire("trap_old_cwp_m", 3);
  const normal_trap_pc_w1 = m.wire("normal_trap_pc_w1", 49);
  const normal_trap_npc_w1 = m.wire("normal_trap_npc_w1", 49);
  const trap_pc_w1 = m.wire("trap_pc_w1", 49);
  const trap_npc_w1 = m.wire("trap_npc_w1", 49);
  const trap_pc_w2 = m.wire("trap_pc_w2", 49);
  const trap_npc_w2 = m.wire("trap_npc_w2", 49);
  const tlu_pic_onebelow_m = m.wire("tlu_pic_onebelow_m", 1);
  const tlu_pic_twobelow_m = m.wire("tlu_pic_twobelow_m", 1);
  const local_rst = m.wire("local_rst", 1);
  const dff_tsa0_ccr_m_q = m.wire("dff_tsa0_ccr_m_q", 8);
  const dff_tsa0_ccr_m_si = m.wire("dff_tsa0_ccr_m_si", 8);
  const dff_tsa0_cwp_m_q = m.wire("dff_tsa0_cwp_m_q", 3);
  const dff_tsa0_cwp_m_si = m.wire("dff_tsa0_cwp_m_si", 3);
  const dff_lsu_asi_m_q = m.wire("dff_lsu_asi_m_q", 8);
  const dff_lsu_asi_m_si = m.wire("dff_lsu_asi_m_si", 8);
  const dff_tsa0_pstate_m_q = m.wire("dff_tsa0_pstate_m_q", 8);
  const dff_tsa0_pstate_m_si = m.wire("dff_tsa0_pstate_m_si", 8);
  const dff_tsa0_gl_m_q = m.wire("dff_tsa0_gl_m_q", 2);
  const dff_tsa0_gl_m_si = m.wire("dff_tsa0_gl_m_si", 2);
  const dff_tsa0_pc_m_q = m.wire("dff_tsa0_pc_m_q", 47);
  const dff_tsa0_pc_m_si = m.wire("dff_tsa0_pc_m_si", 47);
  const dff_tsa1_ttype_m_q = m.wire("dff_tsa1_ttype_m_q", 9);
  const dff_tsa1_ttype_m_si = m.wire("dff_tsa1_ttype_m_si", 9);
  const dff_tsa1_htstate_m_q = m.wire("dff_tsa1_htstate_m_q", 4);
  const dff_tsa1_htstate_m_si = m.wire("dff_tsa1_htstate_m_si", 4);
  const dff_tsa1_npc_m_q = m.wire("dff_tsa1_npc_m_q", 47);
  const dff_tsa1_npc_m_si = m.wire("dff_tsa1_npc_m_si", 47);
  const dff_thrd_sel_m_q = m.wire("dff_thrd_sel_m_q", 4);
  const dff_thrd_sel_m_si = m.wire("dff_thrd_sel_m_si", 4);
  const mux_trap_old_cwp_m_dout = m.wire("mux_trap_old_cwp_m_dout", 3);
  const mux_trap_old_cwp_m_sel0 = m.wire("mux_trap_old_cwp_m_sel0", 1);
  const mux_trap_old_cwp_m_sel1 = m.wire("mux_trap_old_cwp_m_sel1", 1);
  const mux_trap_old_cwp_m_sel2 = m.wire("mux_trap_old_cwp_m_sel2", 1);
  const mux_trap_old_cwp_m_sel3 = m.wire("mux_trap_old_cwp_m_sel3", 1);
  const dff_tsa_rd_vld_m_si = m.wire("dff_tsa_rd_vld_m_si", 1);
  const dffe_sscan_tt0_data_en = m.wire("dffe_sscan_tt0_data_en", 1);
  const dffe_sscan_tt0_data_q = m.wire("dffe_sscan_tt0_data_q", 9);
  const dffe_sscan_tt0_data_si = m.wire("dffe_sscan_tt0_data_si", 9);
  const dffe_sscan_tt1_data_en = m.wire("dffe_sscan_tt1_data_en", 1);
  const dffe_sscan_tt1_data_q = m.wire("dffe_sscan_tt1_data_q", 9);
  const dffe_sscan_tt1_data_si = m.wire("dffe_sscan_tt1_data_si", 9);
  const dffe_sscan_tt2_data_en = m.wire("dffe_sscan_tt2_data_en", 1);
  const dffe_sscan_tt2_data_q = m.wire("dffe_sscan_tt2_data_q", 9);
  const dffe_sscan_tt2_data_si = m.wire("dffe_sscan_tt2_data_si", 9);
  const dffe_sscan_tt3_data_en = m.wire("dffe_sscan_tt3_data_en", 1);
  const dffe_sscan_tt3_data_q = m.wire("dffe_sscan_tt3_data_q", 9);
  const dffe_sscan_tt3_data_si = m.wire("dffe_sscan_tt3_data_si", 9);
  const mx_sscan_test_data_dout = m.wire("mx_sscan_test_data_dout", 9);
  const mx_sscan_test_data_sel0 = m.wire("mx_sscan_test_data_sel0", 1);
  const mx_sscan_test_data_sel1 = m.wire("mx_sscan_test_data_sel1", 1);
  const mx_sscan_test_data_sel2 = m.wire("mx_sscan_test_data_sel2", 1);
  const mx_sscan_test_data_sel3 = m.wire("mx_sscan_test_data_sel3", 1);
  const mx_trap_pc_w1_dout = m.wire("mx_trap_pc_w1_dout", 49);
  const mx_trap_pc_w1_sel0 = m.wire("mx_trap_pc_w1_sel0", 1);
  const dff_trap_pc_w2_q = m.wire("dff_trap_pc_w2_q", 49);
  const dff_trap_pc_w2_si = m.wire("dff_trap_pc_w2_si", 49);
  const mx_trap_npc_w1_dout = m.wire("mx_trap_npc_w1_dout", 49);
  const mx_trap_npc_w1_sel0 = m.wire("mx_trap_npc_w1_sel0", 1);
  const dff_trap_npc_w2_q = m.wire("dff_trap_npc_w2_q", 49);
  const dff_trap_npc_w2_si = m.wire("dff_trap_npc_w2_si", 49);
  const dff_tsa0_pc_w_q = m.wire("dff_tsa0_pc_w_q", 47);
  const dff_tsa0_pc_w_si = m.wire("dff_tsa0_pc_w_si", 47);
  const dff_ifu_pc_w_q = m.wire("dff_ifu_pc_w_q", 49);
  const dff_ifu_pc_w_si = m.wire("dff_ifu_pc_w_si", 49);
  const mux_pc_new_w_dout = m.wire("mux_pc_new_w_dout", 49);
  const mux_pc_new_w_in0 = m.wire("mux_pc_new_w_in0", 49);
  const mux_pc_new_w_in1 = m.wire("mux_pc_new_w_in1", 49);
  const mux_pc_new_w_sel0 = m.wire("mux_pc_new_w_sel0", 1);
  const mux_pc_new_w_sel1 = m.wire("mux_pc_new_w_sel1", 1);
  const mux_pc_new_w_sel2 = m.wire("mux_pc_new_w_sel2", 1);
  const dff_tsa1_npc_w_q = m.wire("dff_tsa1_npc_w_q", 47);
  const dff_tsa1_npc_w_si = m.wire("dff_tsa1_npc_w_si", 47);
  const mux_npc_new_w_dout = m.wire("mux_npc_new_w_dout", 49);
  const mux_npc_new_w_in0 = m.wire("mux_npc_new_w_in0", 49);
  const mux_npc_new_w_sel0 = m.wire("mux_npc_new_w_sel0", 1);
  const mux_npc_new_w_sel1 = m.wire("mux_npc_new_w_sel1", 1);
  const dffr_tlu_exu_pic_onebelow_m_si = m.wire("dffr_tlu_exu_pic_onebelow_m_si", 1);
  const dffr_tlu_exu_pic_twobelow_m_si = m.wire("dffr_tlu_exu_pic_twobelow_m_si", 1);
  const tsa_wsel_thrd_w2_0_0 = m.wire("tsa_wsel_thrd_w2_0_0", 1);
  const tsa_wsel_thrd_w2_1_1 = m.wire("tsa_wsel_thrd_w2_1_1", 1);
  const tsa_wsel_thrd_w2_2_2 = m.wire("tsa_wsel_thrd_w2_2_2", 1);
  const tsa_wsel_thrd_w2_3_3 = m.wire("tsa_wsel_thrd_w2_3_3", 1);
  const sscan_tt_wr_sel_0_0 = m.wire("sscan_tt_wr_sel_0_0", 1);
  const sscan_tt_wr_sel_1_1 = m.wire("sscan_tt_wr_sel_1_1", 1);
  const sscan_tt_wr_sel_2_2 = m.wire("sscan_tt_wr_sel_2_2", 1);
  const sscan_tt_wr_sel_3_3 = m.wire("sscan_tt_wr_sel_3_3", 1);
  const sscan_tt_rd_sel_0_0 = m.wire("sscan_tt_rd_sel_0_0", 1);
  const sscan_tt_rd_sel_1_1 = m.wire("sscan_tt_rd_sel_1_1", 1);
  const sscan_tt_rd_sel_2_2 = m.wire("sscan_tt_rd_sel_2_2", 1);
  const sscan_tt_rd_sel_3_3 = m.wire("sscan_tt_rd_sel_3_3", 1);
  const sscan_ttype_en_0_0 = m.wire("sscan_ttype_en_0_0", 1);
  const sscan_ttype_en_1_1 = m.wire("sscan_ttype_en_1_1", 1);
  const sscan_ttype_en_2_2 = m.wire("sscan_ttype_en_2_2", 1);
  const sscan_ttype_en_3_3 = m.wire("sscan_ttype_en_3_3", 1);

  const dff_tsa0_ccr_m = m.instance("dff_tsa0_ccr_m", dff_s_32Module, { SIZE: 8 });
  dff_tsa0_ccr_m.field("din").connect(tsa0_rdata_ccr);
  dff_tsa0_ccr_m.field("clk").connect(clk);
  dff_tsa0_ccr_m_q.connect(dff_tsa0_ccr_m.field("q"));
  dff_tsa0_ccr_m.field("se").connect(se);
  dff_tsa0_ccr_m.field("si").connect(dff_tsa0_ccr_m_si);

  const dff_tsa0_cwp_m = m.instance("dff_tsa0_cwp_m", dff_s_3Module, { SIZE: 3 });
  dff_tsa0_cwp_m.field("din").connect(tsa0_rdata_cwp);
  dff_tsa0_cwp_m.field("clk").connect(clk);
  dff_tsa0_cwp_m_q.connect(dff_tsa0_cwp_m.field("q"));
  dff_tsa0_cwp_m.field("se").connect(se);
  dff_tsa0_cwp_m.field("si").connect(dff_tsa0_cwp_m_si);

  const dff_lsu_asi_m = m.instance("dff_lsu_asi_m", dff_s_32Module, { SIZE: 8 });
  dff_lsu_asi_m.field("din").connect(tsa0_rdata_asi);
  dff_lsu_asi_m.field("clk").connect(clk);
  dff_lsu_asi_m_q.connect(dff_lsu_asi_m.field("q"));
  dff_lsu_asi_m.field("se").connect(se);
  dff_lsu_asi_m.field("si").connect(dff_lsu_asi_m_si);

  const dff_tsa0_pstate_m = m.instance("dff_tsa0_pstate_m", dff_s_32Module, { SIZE: 8 });
  dff_tsa0_pstate_m.field("din").connect(tsa0_rdata_pstate);
  dff_tsa0_pstate_m.field("clk").connect(clk);
  dff_tsa0_pstate_m_q.connect(dff_tsa0_pstate_m.field("q"));
  dff_tsa0_pstate_m.field("se").connect(se);
  dff_tsa0_pstate_m.field("si").connect(dff_tsa0_pstate_m_si);

  const dff_tsa0_gl_m = m.instance("dff_tsa0_gl_m", dff_s_4Module, { SIZE: 2 });
  dff_tsa0_gl_m.field("din").connect(tsa0_rdata_gl);
  dff_tsa0_gl_m.field("clk").connect(clk);
  dff_tsa0_gl_m_q.connect(dff_tsa0_gl_m.field("q"));
  dff_tsa0_gl_m.field("se").connect(se);
  dff_tsa0_gl_m.field("si").connect(dff_tsa0_gl_m_si);

  const dff_tsa0_pc_m = m.instance("dff_tsa0_pc_m", dff_s_159Module, { SIZE: 47 });
  dff_tsa0_pc_m.field("din").connect(tsa0_rdata_pc);
  dff_tsa0_pc_m.field("clk").connect(clk);
  dff_tsa0_pc_m_q.connect(dff_tsa0_pc_m.field("q"));
  dff_tsa0_pc_m.field("se").connect(se);
  dff_tsa0_pc_m.field("si").connect(dff_tsa0_pc_m_si);

  const dff_tsa1_ttype_m = m.instance("dff_tsa1_ttype_m", dff_s_31Module, { SIZE: 9 });
  dff_tsa1_ttype_m.field("din").connect(tsa1_rdata_ttype);
  dff_tsa1_ttype_m.field("clk").connect(clk);
  dff_tsa1_ttype_m_q.connect(dff_tsa1_ttype_m.field("q"));
  dff_tsa1_ttype_m.field("se").connect(se);
  dff_tsa1_ttype_m.field("si").connect(dff_tsa1_ttype_m_si);

  const dff_tsa1_htstate_m = m.instance("dff_tsa1_htstate_m", dff_s_5Module, { SIZE: 4 });
  dff_tsa1_htstate_m.field("din").connect(tsa1_rdata_htstate);
  dff_tsa1_htstate_m.field("clk").connect(clk);
  dff_tsa1_htstate_m_q.connect(dff_tsa1_htstate_m.field("q"));
  dff_tsa1_htstate_m.field("se").connect(se);
  dff_tsa1_htstate_m.field("si").connect(dff_tsa1_htstate_m_si);

  const dff_tsa1_npc_m = m.instance("dff_tsa1_npc_m", dff_s_159Module, { SIZE: 47 });
  dff_tsa1_npc_m.field("din").connect(tsa1_rdata_npc);
  dff_tsa1_npc_m.field("clk").connect(clk);
  dff_tsa1_npc_m_q.connect(dff_tsa1_npc_m.field("q"));
  dff_tsa1_npc_m.field("se").connect(se);
  dff_tsa1_npc_m.field("si").connect(dff_tsa1_npc_m_si);

  const dff_thrd_sel_m = m.instance("dff_thrd_sel_m", dff_s_5Module, { SIZE: 4 });
  dff_thrd_sel_m.field("din").connect(tlu_thrd_rsel_e);
  dff_thrd_sel_m.field("clk").connect(clk);
  dff_thrd_sel_m_q.connect(dff_thrd_sel_m.field("q"));
  dff_thrd_sel_m.field("se").connect(se);
  dff_thrd_sel_m.field("si").connect(dff_thrd_sel_m_si);

  const mux_trap_old_cwp_m = m.instance("mux_trap_old_cwp_m", mux4dsModule, { SIZE: 3 });
  mux_trap_old_cwp_m_dout.connect(mux_trap_old_cwp_m.field("dout"));
  mux_trap_old_cwp_m.field("in0").connect(exu_tlu_cwp0);
  mux_trap_old_cwp_m.field("in1").connect(exu_tlu_cwp1);
  mux_trap_old_cwp_m.field("in2").connect(exu_tlu_cwp2);
  mux_trap_old_cwp_m.field("in3").connect(exu_tlu_cwp3);
  mux_trap_old_cwp_m.field("sel0").connect(mux_trap_old_cwp_m_sel0);
  mux_trap_old_cwp_m.field("sel1").connect(mux_trap_old_cwp_m_sel1);
  mux_trap_old_cwp_m.field("sel2").connect(mux_trap_old_cwp_m_sel2);
  mux_trap_old_cwp_m.field("sel3").connect(mux_trap_old_cwp_m_sel3);

  const dff_tsa_rd_vld_m = m.instance("dff_tsa_rd_vld_m", dff_sModule, { SIZE: 1 });
  dff_tsa_rd_vld_m.field("din").connect(tsa_rd_vld_e);
  dff_tsa_rd_vld_m.field("clk").connect(clk);
  tsa_rd_vld_m.connect(dff_tsa_rd_vld_m.field("q"));
  dff_tsa_rd_vld_m.field("se").connect(se);
  dff_tsa_rd_vld_m.field("si").connect(dff_tsa_rd_vld_m_si);

  const dffe_sscan_tt0_data = m.instance("dffe_sscan_tt0_data", dffe_s_110Module, { SIZE: 9 });
  dffe_sscan_tt0_data.field("din").connect(sscan_tt0_din);
  dffe_sscan_tt0_data.field("en").connect(dffe_sscan_tt0_data_en);
  dffe_sscan_tt0_data.field("clk").connect(clk);
  dffe_sscan_tt0_data_q.connect(dffe_sscan_tt0_data.field("q"));
  dffe_sscan_tt0_data.field("se").connect(se);
  dffe_sscan_tt0_data.field("si").connect(dffe_sscan_tt0_data_si);

  const dffe_sscan_tt1_data = m.instance("dffe_sscan_tt1_data", dffe_s_110Module, { SIZE: 9 });
  dffe_sscan_tt1_data.field("din").connect(sscan_tt1_din);
  dffe_sscan_tt1_data.field("en").connect(dffe_sscan_tt1_data_en);
  dffe_sscan_tt1_data.field("clk").connect(clk);
  dffe_sscan_tt1_data_q.connect(dffe_sscan_tt1_data.field("q"));
  dffe_sscan_tt1_data.field("se").connect(se);
  dffe_sscan_tt1_data.field("si").connect(dffe_sscan_tt1_data_si);

  const dffe_sscan_tt2_data = m.instance("dffe_sscan_tt2_data", dffe_s_110Module, { SIZE: 9 });
  dffe_sscan_tt2_data.field("din").connect(sscan_tt2_din);
  dffe_sscan_tt2_data.field("en").connect(dffe_sscan_tt2_data_en);
  dffe_sscan_tt2_data.field("clk").connect(clk);
  dffe_sscan_tt2_data_q.connect(dffe_sscan_tt2_data.field("q"));
  dffe_sscan_tt2_data.field("se").connect(se);
  dffe_sscan_tt2_data.field("si").connect(dffe_sscan_tt2_data_si);

  const dffe_sscan_tt3_data = m.instance("dffe_sscan_tt3_data", dffe_s_110Module, { SIZE: 9 });
  dffe_sscan_tt3_data.field("din").connect(sscan_tt3_din);
  dffe_sscan_tt3_data.field("en").connect(dffe_sscan_tt3_data_en);
  dffe_sscan_tt3_data.field("clk").connect(clk);
  dffe_sscan_tt3_data_q.connect(dffe_sscan_tt3_data.field("q"));
  dffe_sscan_tt3_data.field("se").connect(se);
  dffe_sscan_tt3_data.field("si").connect(dffe_sscan_tt3_data_si);

  const mx_sscan_test_data = m.instance("mx_sscan_test_data", mux4ds_160Module, { SIZE: 9 });
  mx_sscan_test_data_dout.connect(mx_sscan_test_data.field("dout"));
  mx_sscan_test_data.field("in0").connect(sscan_tt0_data);
  mx_sscan_test_data.field("in1").connect(sscan_tt1_data);
  mx_sscan_test_data.field("in2").connect(sscan_tt2_data);
  mx_sscan_test_data.field("in3").connect(sscan_tt3_data);
  mx_sscan_test_data.field("sel0").connect(mx_sscan_test_data_sel0);
  mx_sscan_test_data.field("sel1").connect(mx_sscan_test_data_sel1);
  mx_sscan_test_data.field("sel2").connect(mx_sscan_test_data_sel2);
  mx_sscan_test_data.field("sel3").connect(mx_sscan_test_data_sel3);

  const mx_trap_pc_w1 = m.instance("mx_trap_pc_w1", mux2ds_161Module, { SIZE: 49 });
  mx_trap_pc_w1_dout.connect(mx_trap_pc_w1.field("dout"));
  mx_trap_pc_w1.field("in0").connect(normal_trap_pc_w1);
  mx_trap_pc_w1.field("in1").connect(tlu_restore_pc_w1);
  mx_trap_pc_w1.field("sel0").connect(mx_trap_pc_w1_sel0);
  mx_trap_pc_w1.field("sel1").connect(tlu_restore_pc_sel_w1);

  const dff_trap_pc_w2 = m.instance("dff_trap_pc_w2", dff_s_22Module, { SIZE: 49 });
  dff_trap_pc_w2.field("din").connect(trap_pc_w1);
  dff_trap_pc_w2.field("clk").connect(clk);
  dff_trap_pc_w2_q.connect(dff_trap_pc_w2.field("q"));
  dff_trap_pc_w2.field("se").connect(se);
  dff_trap_pc_w2.field("si").connect(dff_trap_pc_w2_si);

  const mx_trap_npc_w1 = m.instance("mx_trap_npc_w1", mux2ds_161Module, { SIZE: 49 });
  mx_trap_npc_w1_dout.connect(mx_trap_npc_w1.field("dout"));
  mx_trap_npc_w1.field("in0").connect(normal_trap_npc_w1);
  mx_trap_npc_w1.field("in1").connect(tlu_restore_npc_w1);
  mx_trap_npc_w1.field("sel0").connect(mx_trap_npc_w1_sel0);
  mx_trap_npc_w1.field("sel1").connect(tlu_restore_pc_sel_w1);

  const dff_trap_npc_w2 = m.instance("dff_trap_npc_w2", dff_s_22Module, { SIZE: 49 });
  dff_trap_npc_w2.field("din").connect(trap_npc_w1);
  dff_trap_npc_w2.field("clk").connect(clk);
  dff_trap_npc_w2_q.connect(dff_trap_npc_w2.field("q"));
  dff_trap_npc_w2.field("se").connect(se);
  dff_trap_npc_w2.field("si").connect(dff_trap_npc_w2_si);

  const dff_tsa0_pc_w = m.instance("dff_tsa0_pc_w", dff_s_159Module, { SIZE: 47 });
  dff_tsa0_pc_w.field("din").connect(tsa0_pc_m);
  dff_tsa0_pc_w.field("clk").connect(clk);
  dff_tsa0_pc_w_q.connect(dff_tsa0_pc_w.field("q"));
  dff_tsa0_pc_w.field("se").connect(se);
  dff_tsa0_pc_w.field("si").connect(dff_tsa0_pc_w_si);

  const dff_ifu_pc_w = m.instance("dff_ifu_pc_w", dff_s_22Module, { SIZE: 49 });
  dff_ifu_pc_w.field("din").connect(ifu_tlu_pc_m);
  dff_ifu_pc_w.field("clk").connect(clk);
  dff_ifu_pc_w_q.connect(dff_ifu_pc_w.field("q"));
  dff_ifu_pc_w.field("se").connect(se);
  dff_ifu_pc_w.field("si").connect(dff_ifu_pc_w_si);

  const mux_pc_new_w = m.instance("mux_pc_new_w", mux3ds_162Module, { SIZE: 49 });
  mux_pc_new_w_dout.connect(mux_pc_new_w.field("dout"));
  mux_pc_new_w.field("in0").connect(mux_pc_new_w_in0);
  mux_pc_new_w.field("in1").connect(mux_pc_new_w_in1);
  mux_pc_new_w.field("in2").connect(ifu_pc_w);
  mux_pc_new_w.field("sel0").connect(mux_pc_new_w_sel0);
  mux_pc_new_w.field("sel1").connect(mux_pc_new_w_sel1);
  mux_pc_new_w.field("sel2").connect(mux_pc_new_w_sel2);

  const dff_tsa1_npc_w = m.instance("dff_tsa1_npc_w", dff_s_159Module, { SIZE: 47 });
  dff_tsa1_npc_w.field("din").connect(tsa1_npc_m);
  dff_tsa1_npc_w.field("clk").connect(clk);
  dff_tsa1_npc_w_q.connect(dff_tsa1_npc_w.field("q"));
  dff_tsa1_npc_w.field("se").connect(se);
  dff_tsa1_npc_w.field("si").connect(dff_tsa1_npc_w_si);

  const mux_npc_new_w = m.instance("mux_npc_new_w", mux2ds_161Module, { SIZE: 49 });
  mux_npc_new_w_dout.connect(mux_npc_new_w.field("dout"));
  mux_npc_new_w.field("in0").connect(mux_npc_new_w_in0);
  mux_npc_new_w.field("in1").connect(ifu_npc_w);
  mux_npc_new_w.field("sel0").connect(mux_npc_new_w_sel0);
  mux_npc_new_w.field("sel1").connect(mux_npc_new_w_sel1);

  const dffr_tlu_exu_pic_onebelow_m = m.instance("dffr_tlu_exu_pic_onebelow_m", dffr_s_7Module, { SIZE: 1 });
  dffr_tlu_exu_pic_onebelow_m.field("din").connect(tlu_pic_onebelow_e);
  dffr_tlu_exu_pic_onebelow_m.field("clk").connect(clk);
  dffr_tlu_exu_pic_onebelow_m.field("rst").connect(local_rst);
  tlu_pic_onebelow_m.connect(dffr_tlu_exu_pic_onebelow_m.field("q"));
  dffr_tlu_exu_pic_onebelow_m.field("se").connect(se);
  dffr_tlu_exu_pic_onebelow_m.field("si").connect(dffr_tlu_exu_pic_onebelow_m_si);

  const dffr_tlu_exu_pic_twobelow_m = m.instance("dffr_tlu_exu_pic_twobelow_m", dffr_s_7Module, { SIZE: 1 });
  dffr_tlu_exu_pic_twobelow_m.field("din").connect(tlu_pic_twobelow_e);
  dffr_tlu_exu_pic_twobelow_m.field("clk").connect(clk);
  dffr_tlu_exu_pic_twobelow_m.field("rst").connect(local_rst);
  tlu_pic_twobelow_m.connect(dffr_tlu_exu_pic_twobelow_m.field("q"));
  dffr_tlu_exu_pic_twobelow_m.field("se").connect(se);
  dffr_tlu_exu_pic_twobelow_m.field("si").connect(dffr_tlu_exu_pic_twobelow_m_si);

  m.at(source, 200, () => clk.connect(rclk));
  m.at(source, 291, () => tlu_exu_ccr_m.connect(tsa0_ccr_m));
  m.at(source, 293, () => tlu_exu_cwp_m.connect(tsa0_cwp_m));
  m.at(source, 295, () => tlu_lsu_asi_m.connect(tsa0_asi_m));
  m.at(source, 322, () => cwp_xor_m.connect(trap_old_cwp_m.xor(tlu_exu_cwp_m)));
  m.at(source, 325, () => cwp_no_change_m.connect(cwp_xor_m.orR().not()));
  m.at(source, 327, () => tlu_cwp_no_change_m.connect(cwp_no_change_m));
  m.at(source, 389, () => sscan_tt0_din.connect(m.mux(sscan_tt_wr_sel_0_0, tlu_final_ttype_w2, tsa1_ttype_m)));
  m.at(source, 393, () => sscan_tt1_din.connect(m.mux(sscan_tt_wr_sel_1_1, tlu_final_ttype_w2, tsa1_ttype_m)));
  m.at(source, 397, () => sscan_tt2_din.connect(m.mux(sscan_tt_wr_sel_2_2, tlu_final_ttype_w2, tsa1_ttype_m)));
  m.at(source, 401, () => sscan_tt3_din.connect(m.mux(sscan_tt_wr_sel_3_3, tlu_final_ttype_w2, tsa1_ttype_m)));
  m.at(source, 446, () => sscan_tid_sel.connect(ctu_sscan_tid));
  m.at(source, 461, () => tlu_sscan_misctl_data.connect(misctl_sscan_test_data));
  m.at(source, 466, () => normal_trap_pc_w1.connect(m.cat(m.lit(0, 1), tlu_partial_trap_pc_w1, tlu_final_offset_w1, m.lit(0, 5))));
  m.at(source, 469, () => normal_trap_npc_w1.connect(m.cat(m.lit(0, 1), tlu_partial_trap_pc_w1, tlu_final_offset_w1, m.lit(4, 5))));
  m.at(source, 491, () => tlu_ifu_trappc_w2.connect(trap_pc_w2));
  m.at(source, 510, () => tlu_ifu_trapnpc_w2.connect(trap_npc_w2));
  m.at(source, 546, () => tlu_pc_new_w.connect(pc_new_w));
  m.at(source, 570, () => tlu_npc_new_w.connect(npc_new_w));
  m.at(source, 577, () => local_rst.connect(tlu_rst));
  m.at(source, 599, () => tlu_exu_pic_onebelow_m.connect(tlu_pic_onebelow_m.and(tlu_pic_cnt_en_m)));
  m.at(source, 602, () => tlu_exu_pic_twobelow_m.connect(tlu_pic_twobelow_m.and(tlu_pic_cnt_en_m)));
  m.at(source, 208, () => tsa0_ccr_m.connect(dff_tsa0_ccr_m_q));
  dff_tsa0_ccr_m_si.connect(m.lit(0, 8));
  m.at(source, 217, () => tsa0_cwp_m.connect(dff_tsa0_cwp_m_q));
  dff_tsa0_cwp_m_si.connect(m.lit(0, 3));
  m.at(source, 226, () => tsa0_asi_m.connect(dff_lsu_asi_m_q));
  dff_lsu_asi_m_si.connect(m.lit(0, 8));
  m.at(source, 235, () => tsa0_pstate_m.connect(dff_tsa0_pstate_m_q));
  dff_tsa0_pstate_m_si.connect(m.lit(0, 8));
  m.at(source, 244, () => tsa0_gl_m.connect(dff_tsa0_gl_m_q));
  dff_tsa0_gl_m_si.connect(m.lit(0, 2));
  m.at(source, 253, () => tsa0_pc_m.connect(dff_tsa0_pc_m_q));
  dff_tsa0_pc_m_si.connect(m.lit(0, 47));
  m.at(source, 262, () => tsa1_ttype_m.connect(dff_tsa1_ttype_m_q));
  dff_tsa1_ttype_m_si.connect(m.lit(0, 9));
  m.at(source, 271, () => tsa1_htstate_m.connect(dff_tsa1_htstate_m_q));
  dff_tsa1_htstate_m_si.connect(m.lit(0, 4));
  m.at(source, 280, () => tsa1_npc_m.connect(dff_tsa1_npc_m_q));
  dff_tsa1_npc_m_si.connect(m.lit(0, 47));
  m.at(source, 303, () => thrd_sel_m.connect(dff_thrd_sel_m_q));
  dff_thrd_sel_m_si.connect(m.lit(0, 4));
  m.at(source, 319, () => trap_old_cwp_m.connect(mux_trap_old_cwp_m_dout));
  mux_trap_old_cwp_m_sel0.connect(thrd_sel_m.bits(0));
  mux_trap_old_cwp_m_sel1.connect(thrd_sel_m.bits(1));
  mux_trap_old_cwp_m_sel2.connect(thrd_sel_m.bits(2));
  mux_trap_old_cwp_m_sel3.connect(thrd_sel_m.bits(3));
  dff_tsa_rd_vld_m_si.connect(m.lit(0, 1));
  dffe_sscan_tt0_data_en.connect(sscan_ttype_en_0_0);
  m.at(source, 408, () => sscan_tt0_data.connect(dffe_sscan_tt0_data_q));
  dffe_sscan_tt0_data_si.connect(m.lit(0, 9));
  dffe_sscan_tt1_data_en.connect(sscan_ttype_en_1_1);
  m.at(source, 418, () => sscan_tt1_data.connect(dffe_sscan_tt1_data_q));
  dffe_sscan_tt1_data_si.connect(m.lit(0, 9));
  dffe_sscan_tt2_data_en.connect(sscan_ttype_en_2_2);
  m.at(source, 428, () => sscan_tt2_data.connect(dffe_sscan_tt2_data_q));
  dffe_sscan_tt2_data_si.connect(m.lit(0, 9));
  dffe_sscan_tt3_data_en.connect(sscan_ttype_en_3_3);
  m.at(source, 438, () => sscan_tt3_data.connect(dffe_sscan_tt3_data_q));
  dffe_sscan_tt3_data_si.connect(m.lit(0, 9));
  m.at(source, 458, () => misctl_sscan_test_data.connect(mx_sscan_test_data_dout));
  mx_sscan_test_data_sel0.connect(sscan_tid_sel.bits(0));
  mx_sscan_test_data_sel1.connect(sscan_tid_sel.bits(1));
  mx_sscan_test_data_sel2.connect(sscan_tid_sel.bits(2));
  mx_sscan_test_data_sel3.connect(sscan_tid_sel.bits(3));
  m.at(source, 479, () => trap_pc_w1.connect(mx_trap_pc_w1_dout));
  mx_trap_pc_w1_sel0.connect(tlu_restore_pc_sel_w1.not());
  m.at(source, 484, () => trap_pc_w2.connect(dff_trap_pc_w2_q));
  dff_trap_pc_w2_si.connect(m.lit(0, 49));
  m.at(source, 498, () => trap_npc_w1.connect(mx_trap_npc_w1_dout));
  mx_trap_npc_w1_sel0.connect(tlu_restore_pc_sel_w1.not());
  m.at(source, 503, () => trap_npc_w2.connect(dff_trap_npc_w2_q));
  dff_trap_npc_w2_si.connect(m.lit(0, 49));
  m.at(source, 520, () => tsa0_pc_w.connect(dff_tsa0_pc_w_q));
  dff_tsa0_pc_w_si.connect(m.lit(0, 47));
  m.at(source, 529, () => ifu_pc_w.connect(dff_ifu_pc_w_q));
  dff_ifu_pc_w_si.connect(m.lit(0, 49));
  m.at(source, 543, () => pc_new_w.connect(mux_pc_new_w_dout));
  mux_pc_new_w_in0.connect(m.cat(tsa0_pc_w, m.lit(0, 2)));
  mux_pc_new_w_in1.connect(m.cat(tsa1_npc_w, m.lit(0, 2)));
  mux_pc_new_w_sel0.connect(tlu_true_pc_sel_w.bits(0));
  mux_pc_new_w_sel1.connect(tlu_true_pc_sel_w.bits(1));
  mux_pc_new_w_sel2.connect(tlu_true_pc_sel_w.bits(2));
  m.at(source, 555, () => tsa1_npc_w.connect(dff_tsa1_npc_w_q));
  dff_tsa1_npc_w_si.connect(m.lit(0, 47));
  m.at(source, 567, () => npc_new_w.connect(mux_npc_new_w_dout));
  mux_npc_new_w_in0.connect(m.cat(tsa1_npc_w, m.lit(0, 2)));
  mux_npc_new_w_sel0.connect(tlu_true_pc_sel_w.bits(2).not());
  mux_npc_new_w_sel1.connect(tlu_true_pc_sel_w.bits(2));
  dffr_tlu_exu_pic_onebelow_m_si.connect(m.lit(0, 1));
  dffr_tlu_exu_pic_twobelow_m_si.connect(m.lit(0, 1));
  const tsa_wsel_thrd_w2_0_0_part = tsa_wr_tid.bits(0);
  const tsa_wsel_thrd_w2_0_0_part_1 = tsa_wsel_thrd_w2_0_0_part.not();
  const tsa_wsel_thrd_w2_0_0_part_2 = tsa_wr_tid.bits(1);
  const tsa_wsel_thrd_w2_0_0_part_3 = tsa_wsel_thrd_w2_0_0_part_2.not();
  tsa_wsel_thrd_w2_0_0.connect(tsa_wsel_thrd_w2_0_0_part_3.and(tsa_wsel_thrd_w2_0_0_part_1));
  tsa_wsel_thrd_w2_1_1.connect(tsa_wsel_thrd_w2_0_0_part_3.and(tsa_wsel_thrd_w2_0_0_part));
  tsa_wsel_thrd_w2_2_2.connect(tsa_wsel_thrd_w2_0_0_part_2.and(tsa_wsel_thrd_w2_0_0_part_1));
  tsa_wsel_thrd_w2_3_3.connect(tsa_wsel_thrd_w2_0_0_part_2.and(tsa_wsel_thrd_w2_0_0_part));
  m.at(source, 358, () => tsa_wsel_thrd_w2.connect(m.cat(
    tsa_wsel_thrd_w2_3_3, tsa_wsel_thrd_w2_2_2, tsa_wsel_thrd_w2_1_1, tsa_wsel_thrd_w2_0_0
  )));
  const sscan_tt_wr_sel_0_0_part = tsa_ttype_en.and(tsa1_wr_vld);
  sscan_tt_wr_sel_0_0.connect(sscan_tt_wr_sel_0_0_part.and(tsa_wsel_thrd_w2_0_0));
  sscan_tt_wr_sel_1_1.connect(sscan_tt_wr_sel_0_0_part.and(tsa_wsel_thrd_w2_1_1));
  sscan_tt_wr_sel_2_2.connect(sscan_tt_wr_sel_0_0_part.and(tsa_wsel_thrd_w2_2_2));
  sscan_tt_wr_sel_3_3.connect(sscan_tt_wr_sel_0_0_part.and(tsa_wsel_thrd_w2_3_3));
  m.at(source, 367, () => sscan_tt_wr_sel.connect(m.cat(sscan_tt_wr_sel_3_3, sscan_tt_wr_sel_2_2, sscan_tt_wr_sel_1_1, sscan_tt_wr_sel_0_0)));
  sscan_tt_rd_sel_0_0.connect(tsa_rd_vld_m.and(thrd_sel_m.bits(0)));
  sscan_tt_rd_sel_1_1.connect(tsa_rd_vld_m.and(thrd_sel_m.bits(1)));
  sscan_tt_rd_sel_2_2.connect(tsa_rd_vld_m.and(thrd_sel_m.bits(2)));
  sscan_tt_rd_sel_3_3.connect(tsa_rd_vld_m.and(thrd_sel_m.bits(3)));
  m.at(source, 377, () => sscan_tt_rd_sel.connect(m.cat(sscan_tt_rd_sel_3_3, sscan_tt_rd_sel_2_2, sscan_tt_rd_sel_1_1, sscan_tt_rd_sel_0_0)));
  sscan_ttype_en_0_0.connect(sscan_tt_rd_sel_0_0.or(sscan_tt_wr_sel_0_0));
  sscan_ttype_en_1_1.connect(sscan_tt_rd_sel_1_1.or(sscan_tt_wr_sel_1_1));
  sscan_ttype_en_2_2.connect(sscan_tt_rd_sel_2_2.or(sscan_tt_wr_sel_2_2));
  sscan_ttype_en_3_3.connect(sscan_tt_rd_sel_3_3.or(sscan_tt_wr_sel_3_3));
  m.at(source, 386, () => sscan_ttype_en.connect(m.cat(sscan_ttype_en_3_3, sscan_ttype_en_2_2, sscan_ttype_en_1_1, sscan_ttype_en_0_0)));
  so.connect(m.lit(0, 1));
}));
