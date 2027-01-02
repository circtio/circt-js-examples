// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: spu_mared.v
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
// T1-CPU/spu/spu_mared.v:27 (fixed configuration)
import { defineModule } from '@circt/circt';
import dffre_sModule from './dffre_s.mjs';
import dff_sModule from './dff_s.mjs';
import dffr_s_7Module from './dffr_s_7.mjs';
import dff_s_4Module from './dff_s_4.mjs';
import dffr_s_167Module from './dffr_s_167.mjs';
import dff_s_3Module from './dff_s_3.mjs';
import mux3ds_30Module from './mux3ds_30.mjs';

const source = "T1-CPU/spu/spu_mared.v";
export default defineModule("spu_mared", m => m.at(source, 27, () => {
  const spu_mared_data_sel_l = m.output("spu_mared_data_sel_l", 4);
  const spu_mared_j_ptr_sel = m.output("spu_mared_j_ptr_sel", 1);
  const spu_mared_nm_rd_oprnd_sel = m.output("spu_mared_nm_rd_oprnd_sel", 1);
  const spu_mared_m_rd_oprnd_sel = m.output("spu_mared_m_rd_oprnd_sel", 1);
  const spu_mared_me_rd_oprnd_sel = m.output("spu_mared_me_rd_oprnd_sel", 1);
  const spu_mared_x_wr_oprnd_sel = m.output("spu_mared_x_wr_oprnd_sel", 1);
  const spu_mared_xe_wr_oprnd_sel = m.output("spu_mared_xe_wr_oprnd_sel", 1);
  const spu_mared_nr_rd_oprnd_sel = m.output("spu_mared_nr_rd_oprnd_sel", 1);
  const spu_mared_a_rd_oprnd_sel = m.output("spu_mared_a_rd_oprnd_sel", 1);
  const spu_mared_r_wr_oprnd_sel = m.output("spu_mared_r_wr_oprnd_sel", 1);
  const spu_mared_update_jptr = m.output("spu_mared_update_jptr", 1);
  const spu_mared_rst_jptr = m.output("spu_mared_rst_jptr", 1);
  const spu_mared_maxlen_wen = m.output("spu_mared_maxlen_wen", 1);
  const spu_mared_rdn_wen = m.output("spu_mared_rdn_wen", 1);
  const spu_mared_oprnd2_wen = m.output("spu_mared_oprnd2_wen", 1);
  const spu_mared_memren = m.output("spu_mared_memren", 1);
  const spu_mared_memwen = m.output("spu_mared_memwen", 1);
  const spu_mared_cin_set_4sub = m.output("spu_mared_cin_set_4sub", 1);
  const spu_mared_cin_oprnd_sub_mod = m.output("spu_mared_cin_oprnd_sub_mod", 1);
  const spu_mared_done_set = m.output("spu_mared_done_set", 1);
  const spu_mared_start_wen = m.output("spu_mared_start_wen", 1);
  const spu_mared_start_sel = m.output("spu_mared_start_sel", 1);
  const spu_mared_red_done = m.output("spu_mared_red_done", 1);
  const spu_mared_update_redwr_jptr = m.output("spu_mared_update_redwr_jptr", 1);
  const spu_mared_jjptr_wen = m.output("spu_mared_jjptr_wen", 1);
  const spu_mared_not_idle = m.output("spu_mared_not_idle", 1);
  const mul_data_out_0 = m.input("mul_data_out_0", 1);
  const spu_madp_m_eq_n = m.input("spu_madp_m_eq_n", 1);
  const spu_madp_m_lt_n = m.input("spu_madp_m_lt_n", 1);
  const spu_mactl_expop = m.input("spu_mactl_expop", 1);
  const spu_mactl_mulop = m.input("spu_mactl_mulop", 1);
  const spu_mactl_redop = m.input("spu_mactl_redop", 1);
  const spu_mamul_mul_done = m.input("spu_mamul_mul_done", 1);
  const spu_mactl_iss_pulse_dly = m.input("spu_mactl_iss_pulse_dly", 1);
  const spu_maaddr_jptr_eqz = m.input("spu_maaddr_jptr_eqz", 1);
  const spu_maaddr_len_eqmax = m.input("spu_maaddr_len_eqmax", 1);
  const spu_mast_stbuf_wen = m.input("spu_mast_stbuf_wen", 1);
  const spu_madp_cout_oprnd_sub_mod = m.input("spu_madp_cout_oprnd_sub_mod", 1);
  const spu_mactl_kill_op = m.input("spu_mactl_kill_op", 1);
  const spu_mactl_stxa_force_abort = m.input("spu_mactl_stxa_force_abort", 1);
  const se = m.input("se", 1);
  const reset = m.input("reset", 1);
  const rclk = m.input("rclk", 1);

  const m_gt_n_rst = m.wire("m_gt_n_rst", 1);
  const m_gt_n_set = m.wire("m_gt_n_set", 1);
  const m_lt_n_rst = m.wire("m_lt_n_rst", 1);
  const m_lt_n_set = m.wire("m_lt_n_set", 1);
  const start_op = m.wire("start_op", 1);
  const tr2idle_frm_wr0tox = m.wire("tr2idle_frm_wr0tox", 1);
  const tr2idle_frm_wrmtox = m.wire("tr2idle_frm_wrmtox", 1);
  const tr2idle_frm_wrstox = m.wire("tr2idle_frm_wrstox", 1);
  const tr2rdm_frm_wr0tox = m.wire("tr2rdm_frm_wr0tox", 1);
  const tr2rdm_frm_saveptrs = m.wire("tr2rdm_frm_saveptrs", 1);
  const dly_saveptrs_state = m.wire("dly_saveptrs_state", 1);
  const tr2rdm_frm_wrstox = m.wire("tr2rdm_frm_wrstox", 1);
  const tr2rdm_frm_wrmtox = m.wire("tr2rdm_frm_wrmtox", 1);
  const start_mtox_from_msw = m.wire("start_mtox_from_msw", 1);
  const local_stxa_abort = m.wire("local_stxa_abort", 1);
  const cur_rdm_state = m.wire("cur_rdm_state", 1);
  const state_reset = m.wire("state_reset", 1);
  const spu_mared_done_wen = m.wire("spu_mared_done_wen", 1);
  const spu_mared_done_rst = m.wire("spu_mared_done_rst", 1);
  const nxt_idle_state = m.wire("nxt_idle_state", 1);
  const cur_idle_state = m.wire("cur_idle_state", 1);
  const nxt_rdm_state = m.wire("nxt_rdm_state", 1);
  const nxt_rdmdly_state = m.wire("nxt_rdmdly_state", 1);
  const cur_rdmdly_state = m.wire("cur_rdmdly_state", 1);
  const nxt_rdn_state = m.wire("nxt_rdn_state", 1);
  const cur_rdn_state = m.wire("cur_rdn_state", 1);
  const nxt_cmpsub_state = m.wire("nxt_cmpsub_state", 1);
  const cur_cmpsub_state = m.wire("cur_cmpsub_state", 1);
  const nxt_wr0tox_state = m.wire("nxt_wr0tox_state", 1);
  const cur_wr0tox_state = m.wire("cur_wr0tox_state", 1);
  const nxt_wrmtox_state = m.wire("nxt_wrmtox_state", 1);
  const cur_wrmtox_state = m.wire("cur_wrmtox_state", 1);
  const nxt_wrstox_state = m.wire("nxt_wrstox_state", 1);
  const cur_wrstox_state = m.wire("cur_wrstox_state", 1);
  const nxt_saveptrs_state = m.wire("nxt_saveptrs_state", 1);
  const cur_saveptrs_state = m.wire("cur_saveptrs_state", 1);
  const nxt_submn_state = m.wire("nxt_submn_state", 1);
  const cur_submn_state = m.wire("cur_submn_state", 1);
  const m_gt_n_q = m.wire("m_gt_n_q", 1);
  const m_lt_n_q = m.wire("m_lt_n_q", 1);
  const spu_mared_m_eq_n = m.wire("spu_mared_m_eq_n", 1);
  const spu_mared_m_lt_n = m.wire("spu_mared_m_lt_n", 1);
  const mamulred_op_rst = m.wire("mamulred_op_rst", 1);
  const spu_mamul_mul_done_qual = m.wire("spu_mamul_mul_done_qual", 1);
  const mamulred_op_set = m.wire("mamulred_op_set", 1);
  const mulred_start = m.wire("mulred_start", 1);
  const mamulred_op_q = m.wire("mamulred_op_q", 1);
  const mulred_start_q = m.wire("mulred_start_q", 1);
  const mared_start_p1 = m.wire("mared_start_p1", 1);
  const mared_start_p1_q = m.wire("mared_start_p1_q", 1);
  const mared_start_q = m.wire("mared_start_q", 1);
  const spu_mared_red_done_pre = m.wire("spu_mared_red_done_pre", 1);
  const spu_mared_red_done_dly1 = m.wire("spu_mared_red_done_dly1", 1);
  const spu_mared_red_done_dly2 = m.wire("spu_mared_red_done_dly2", 1);
  const twodly_saveptrs_state = m.wire("twodly_saveptrs_state", 1);
  const nxt_wr0tox_state_dly1 = m.wire("nxt_wr0tox_state_dly1", 1);
  const nxt_wr0tox_state_dly2 = m.wire("nxt_wr0tox_state_dly2", 1);
  const nxt_wr0tox_state_dly3 = m.wire("nxt_wr0tox_state_dly3", 1);
  const nxt_wrstox_state_dly1 = m.wire("nxt_wrstox_state_dly1", 1);
  const nxt_wrstox_state_dly2 = m.wire("nxt_wrstox_state_dly2", 1);
  const nxt_wrstox_state_dly3 = m.wire("nxt_wrstox_state_dly3", 1);
  const nxt_wrmtox_state_dly1 = m.wire("nxt_wrmtox_state_dly1", 1);
  const nxt_wrmtox_state_dly2 = m.wire("nxt_wrmtox_state_dly2", 1);
  const spu_mared_start_wen_dly = m.wire("spu_mared_start_wen_dly", 1);
  const spu_mared_start_wen_dly2 = m.wire("spu_mared_start_wen_dly2", 1);
  const spu_mared_rst_jptr_dly = m.wire("spu_mared_rst_jptr_dly", 1);
  const spu_mared_rst_jptr_dly2 = m.wire("spu_mared_rst_jptr_dly2", 1);
  const spu_mared_memwen_dly = m.wire("spu_mared_memwen_dly", 1);
  const spu_mared_data_sel = m.wire("spu_mared_data_sel", 4);
  const sel_cout_frm_prev_stage = m.wire("sel_cout_frm_prev_stage", 1);
  const spu_mared_cin_oprnd_sub_mod_pre = m.wire("spu_mared_cin_oprnd_sub_mod_pre", 1);
  const dly_cur_wrstox_state = m.wire("dly_cur_wrstox_state", 1);
  const cin_cout_wen = m.wire("cin_cout_wen", 1);
  const spu_mared_cin_oprnd_sub_mod_q = m.wire("spu_mared_cin_oprnd_sub_mod_q", 1);
  const force_cin_to_zero = m.wire("force_cin_to_zero", 1);
  const force_cin_to_zero_q = m.wire("force_cin_to_zero_q", 1);
  const spu_mared_done_ff_din = m.wire("spu_mared_done_ff_din", 1);
  const spu_mared_done_ff_si = m.wire("spu_mared_done_ff_si", 1);
  const idle_state_ff_si = m.wire("idle_state_ff_si", 1);
  const rdm_state_ff_si = m.wire("rdm_state_ff_si", 1);
  const rdmdly_state_ff_si = m.wire("rdmdly_state_ff_si", 1);
  const rdn_state_ff_si = m.wire("rdn_state_ff_si", 1);
  const cmpsub_state_ff_si = m.wire("cmpsub_state_ff_si", 1);
  const wr0tox_state_ff_si = m.wire("wr0tox_state_ff_si", 1);
  const wrmtox_state_ff_si = m.wire("wrmtox_state_ff_si", 1);
  const wrstox_state_ff_si = m.wire("wrstox_state_ff_si", 1);
  const saveptrs_state_ff_si = m.wire("saveptrs_state_ff_si", 1);
  const submn_state_ff_si = m.wire("submn_state_ff_si", 1);
  const mamulred_op_ff_din = m.wire("mamulred_op_ff_din", 1);
  const mamulred_op_ff_si = m.wire("mamulred_op_ff_si", 1);
  const m_gt_n_ff_din = m.wire("m_gt_n_ff_din", 1);
  const m_gt_n_ff_si = m.wire("m_gt_n_ff_si", 1);
  const m_lt_n_ff_din = m.wire("m_lt_n_ff_din", 1);
  const m_lt_n_ff_si = m.wire("m_lt_n_ff_si", 1);
  const dly_start_mulred_ff_si = m.wire("dly_start_mulred_ff_si", 1);
  const dly_start_red_ff_din = m.wire("dly_start_red_ff_din", 2);
  const dly_start_red_ff_q = m.wire("dly_start_red_ff_q", 2);
  const dly_start_red_ff_si = m.wire("dly_start_red_ff_si", 2);
  const spu_mared_red_done_ff_din = m.wire("spu_mared_red_done_ff_din", 2);
  const spu_mared_red_done_ff_q = m.wire("spu_mared_red_done_ff_q", 2);
  const spu_mared_red_done_ff_si = m.wire("spu_mared_red_done_ff_si", 2);
  const dly_saveptrs_ff_si = m.wire("dly_saveptrs_ff_si", 1);
  const twodly_saveptrs_ff_si = m.wire("twodly_saveptrs_ff_si", 1);
  const nxt_wr0tox_state_ff_din = m.wire("nxt_wr0tox_state_ff_din", 3);
  const nxt_wr0tox_state_ff_q = m.wire("nxt_wr0tox_state_ff_q", 3);
  const nxt_wr0tox_state_ff_si = m.wire("nxt_wr0tox_state_ff_si", 3);
  const nxt_wrstox_state_ff_din = m.wire("nxt_wrstox_state_ff_din", 3);
  const nxt_wrstox_state_ff_q = m.wire("nxt_wrstox_state_ff_q", 3);
  const nxt_wrstox_state_ff_si = m.wire("nxt_wrstox_state_ff_si", 3);
  const nxt_wrmtox_state_ff_din = m.wire("nxt_wrmtox_state_ff_din", 2);
  const nxt_wrmtox_state_ff_q = m.wire("nxt_wrmtox_state_ff_q", 2);
  const nxt_wrmtox_state_ff_si = m.wire("nxt_wrmtox_state_ff_si", 2);
  const spu_mared_start_wen_ff_din = m.wire("spu_mared_start_wen_ff_din", 2);
  const spu_mared_start_wen_ff_q = m.wire("spu_mared_start_wen_ff_q", 2);
  const spu_mared_start_wen_ff_si = m.wire("spu_mared_start_wen_ff_si", 2);
  const spu_mared_rst_jptr_ff_din = m.wire("spu_mared_rst_jptr_ff_din", 2);
  const spu_mared_rst_jptr_ff_q = m.wire("spu_mared_rst_jptr_ff_q", 2);
  const spu_mared_rst_jptr_ff_si = m.wire("spu_mared_rst_jptr_ff_si", 2);
  const spu_mared_memwen_ff_si = m.wire("spu_mared_memwen_ff_si", 1);
  const cin_sel_mux_in0 = m.wire("cin_sel_mux_in0", 1);
  const cin_sel_mux_in1 = m.wire("cin_sel_mux_in1", 1);
  const cin_sel_mux_sel0 = m.wire("cin_sel_mux_sel0", 1);
  const cin_sel_mux_sel1 = m.wire("cin_sel_mux_sel1", 1);
  const cin_cout_ff_si = m.wire("cin_cout_ff_si", 1);
  const force_cin_to_zero_ff_si = m.wire("force_cin_to_zero_ff_si", 1);
  const dly_cur_wrstox_state_ff_si = m.wire("dly_cur_wrstox_state_ff_si", 1);
  const spu_mared_data_sel_0_0 = m.wire("spu_mared_data_sel_0_0", 1);
  const spu_mared_data_sel_1_1 = m.wire("spu_mared_data_sel_1_1", 1);
  const spu_mared_data_sel_2_2 = m.wire("spu_mared_data_sel_2_2", 1);
  const spu_mared_data_sel_3_3 = m.wire("spu_mared_data_sel_3_3", 1);

  const spu_mared_done_ff = m.instance("spu_mared_done_ff", dffre_sModule, { SIZE: 1 });
  spu_mared_done_ff.field("din").connect(spu_mared_done_ff_din);
  spu_mared_done_ff.field("rst").connect(spu_mared_done_rst);
  spu_mared_done_ff.field("en").connect(spu_mared_done_wen);
  spu_mared_done_ff.field("clk").connect(rclk);
  spu_mared_done_set.connect(spu_mared_done_ff.field("q"));
  spu_mared_done_ff.field("se").connect(se);
  spu_mared_done_ff.field("si").connect(spu_mared_done_ff_si);

  const idle_state_ff = m.instance("idle_state_ff", dff_sModule, { SIZE: 1 });
  idle_state_ff.field("din").connect(nxt_idle_state);
  idle_state_ff.field("clk").connect(rclk);
  cur_idle_state.connect(idle_state_ff.field("q"));
  idle_state_ff.field("se").connect(se);
  idle_state_ff.field("si").connect(idle_state_ff_si);

  const rdm_state_ff = m.instance("rdm_state_ff", dffr_s_7Module, { SIZE: 1 });
  rdm_state_ff.field("din").connect(nxt_rdm_state);
  rdm_state_ff.field("clk").connect(rclk);
  rdm_state_ff.field("rst").connect(state_reset);
  cur_rdm_state.connect(rdm_state_ff.field("q"));
  rdm_state_ff.field("se").connect(se);
  rdm_state_ff.field("si").connect(rdm_state_ff_si);

  const rdmdly_state_ff = m.instance("rdmdly_state_ff", dffr_s_7Module, { SIZE: 1 });
  rdmdly_state_ff.field("din").connect(nxt_rdmdly_state);
  rdmdly_state_ff.field("clk").connect(rclk);
  rdmdly_state_ff.field("rst").connect(state_reset);
  cur_rdmdly_state.connect(rdmdly_state_ff.field("q"));
  rdmdly_state_ff.field("se").connect(se);
  rdmdly_state_ff.field("si").connect(rdmdly_state_ff_si);

  const rdn_state_ff = m.instance("rdn_state_ff", dffr_s_7Module, { SIZE: 1 });
  rdn_state_ff.field("din").connect(nxt_rdn_state);
  rdn_state_ff.field("clk").connect(rclk);
  rdn_state_ff.field("rst").connect(state_reset);
  cur_rdn_state.connect(rdn_state_ff.field("q"));
  rdn_state_ff.field("se").connect(se);
  rdn_state_ff.field("si").connect(rdn_state_ff_si);

  const cmpsub_state_ff = m.instance("cmpsub_state_ff", dffr_s_7Module, { SIZE: 1 });
  cmpsub_state_ff.field("din").connect(nxt_cmpsub_state);
  cmpsub_state_ff.field("clk").connect(rclk);
  cmpsub_state_ff.field("rst").connect(state_reset);
  cur_cmpsub_state.connect(cmpsub_state_ff.field("q"));
  cmpsub_state_ff.field("se").connect(se);
  cmpsub_state_ff.field("si").connect(cmpsub_state_ff_si);

  const wr0tox_state_ff = m.instance("wr0tox_state_ff", dffr_s_7Module, { SIZE: 1 });
  wr0tox_state_ff.field("din").connect(nxt_wr0tox_state);
  wr0tox_state_ff.field("clk").connect(rclk);
  wr0tox_state_ff.field("rst").connect(state_reset);
  cur_wr0tox_state.connect(wr0tox_state_ff.field("q"));
  wr0tox_state_ff.field("se").connect(se);
  wr0tox_state_ff.field("si").connect(wr0tox_state_ff_si);

  const wrmtox_state_ff = m.instance("wrmtox_state_ff", dffr_s_7Module, { SIZE: 1 });
  wrmtox_state_ff.field("din").connect(nxt_wrmtox_state);
  wrmtox_state_ff.field("clk").connect(rclk);
  wrmtox_state_ff.field("rst").connect(state_reset);
  cur_wrmtox_state.connect(wrmtox_state_ff.field("q"));
  wrmtox_state_ff.field("se").connect(se);
  wrmtox_state_ff.field("si").connect(wrmtox_state_ff_si);

  const wrstox_state_ff = m.instance("wrstox_state_ff", dffr_s_7Module, { SIZE: 1 });
  wrstox_state_ff.field("din").connect(nxt_wrstox_state);
  wrstox_state_ff.field("clk").connect(rclk);
  wrstox_state_ff.field("rst").connect(state_reset);
  cur_wrstox_state.connect(wrstox_state_ff.field("q"));
  wrstox_state_ff.field("se").connect(se);
  wrstox_state_ff.field("si").connect(wrstox_state_ff_si);

  const saveptrs_state_ff = m.instance("saveptrs_state_ff", dffr_s_7Module, { SIZE: 1 });
  saveptrs_state_ff.field("din").connect(nxt_saveptrs_state);
  saveptrs_state_ff.field("clk").connect(rclk);
  saveptrs_state_ff.field("rst").connect(state_reset);
  cur_saveptrs_state.connect(saveptrs_state_ff.field("q"));
  saveptrs_state_ff.field("se").connect(se);
  saveptrs_state_ff.field("si").connect(saveptrs_state_ff_si);

  const submn_state_ff = m.instance("submn_state_ff", dffr_s_7Module, { SIZE: 1 });
  submn_state_ff.field("din").connect(nxt_submn_state);
  submn_state_ff.field("clk").connect(rclk);
  submn_state_ff.field("rst").connect(state_reset);
  cur_submn_state.connect(submn_state_ff.field("q"));
  submn_state_ff.field("se").connect(se);
  submn_state_ff.field("si").connect(submn_state_ff_si);

  const mamulred_op_ff = m.instance("mamulred_op_ff", dffre_sModule, { SIZE: 1 });
  mamulred_op_ff.field("din").connect(mamulred_op_ff_din);
  mamulred_op_ff.field("rst").connect(mamulred_op_rst);
  mamulred_op_ff.field("en").connect(mamulred_op_set);
  mamulred_op_ff.field("clk").connect(rclk);
  mamulred_op_q.connect(mamulred_op_ff.field("q"));
  mamulred_op_ff.field("se").connect(se);
  mamulred_op_ff.field("si").connect(mamulred_op_ff_si);

  const m_gt_n_ff = m.instance("m_gt_n_ff", dffre_sModule, { SIZE: 1 });
  m_gt_n_ff.field("din").connect(m_gt_n_ff_din);
  m_gt_n_ff.field("rst").connect(m_gt_n_rst);
  m_gt_n_ff.field("en").connect(m_gt_n_set);
  m_gt_n_ff.field("clk").connect(rclk);
  m_gt_n_q.connect(m_gt_n_ff.field("q"));
  m_gt_n_ff.field("se").connect(se);
  m_gt_n_ff.field("si").connect(m_gt_n_ff_si);

  const m_lt_n_ff = m.instance("m_lt_n_ff", dffre_sModule, { SIZE: 1 });
  m_lt_n_ff.field("din").connect(m_lt_n_ff_din);
  m_lt_n_ff.field("rst").connect(m_lt_n_rst);
  m_lt_n_ff.field("en").connect(m_lt_n_set);
  m_lt_n_ff.field("clk").connect(rclk);
  m_lt_n_q.connect(m_lt_n_ff.field("q"));
  m_lt_n_ff.field("se").connect(se);
  m_lt_n_ff.field("si").connect(m_lt_n_ff_si);

  const dly_start_mulred_ff = m.instance("dly_start_mulred_ff", dff_sModule, { SIZE: 1 });
  dly_start_mulred_ff.field("din").connect(mulred_start);
  dly_start_mulred_ff.field("clk").connect(rclk);
  mulred_start_q.connect(dly_start_mulred_ff.field("q"));
  dly_start_mulred_ff.field("se").connect(se);
  dly_start_mulred_ff.field("si").connect(dly_start_mulred_ff_si);

  const dly_start_red_ff = m.instance("dly_start_red_ff", dff_s_4Module, { SIZE: 2 });
  dly_start_red_ff.field("din").connect(dly_start_red_ff_din);
  dly_start_red_ff.field("clk").connect(rclk);
  dly_start_red_ff_q.connect(dly_start_red_ff.field("q"));
  dly_start_red_ff.field("se").connect(se);
  dly_start_red_ff.field("si").connect(dly_start_red_ff_si);

  const spu_mared_red_done_ff = m.instance("spu_mared_red_done_ff", dffr_s_167Module, { SIZE: 2 });
  spu_mared_red_done_ff.field("din").connect(spu_mared_red_done_ff_din);
  spu_mared_red_done_ff.field("clk").connect(rclk);
  spu_mared_red_done_ff.field("rst").connect(state_reset);
  spu_mared_red_done_ff_q.connect(spu_mared_red_done_ff.field("q"));
  spu_mared_red_done_ff.field("se").connect(se);
  spu_mared_red_done_ff.field("si").connect(spu_mared_red_done_ff_si);

  const dly_saveptrs_ff = m.instance("dly_saveptrs_ff", dffr_s_7Module, { SIZE: 1 });
  dly_saveptrs_ff.field("din").connect(cur_saveptrs_state);
  dly_saveptrs_ff.field("clk").connect(rclk);
  dly_saveptrs_ff.field("rst").connect(state_reset);
  dly_saveptrs_state.connect(dly_saveptrs_ff.field("q"));
  dly_saveptrs_ff.field("se").connect(se);
  dly_saveptrs_ff.field("si").connect(dly_saveptrs_ff_si);

  const twodly_saveptrs_ff = m.instance("twodly_saveptrs_ff", dffr_s_7Module, { SIZE: 1 });
  twodly_saveptrs_ff.field("din").connect(dly_saveptrs_state);
  twodly_saveptrs_ff.field("clk").connect(rclk);
  twodly_saveptrs_ff.field("rst").connect(state_reset);
  twodly_saveptrs_state.connect(twodly_saveptrs_ff.field("q"));
  twodly_saveptrs_ff.field("se").connect(se);
  twodly_saveptrs_ff.field("si").connect(twodly_saveptrs_ff_si);

  const nxt_wr0tox_state_ff = m.instance("nxt_wr0tox_state_ff", dff_s_3Module, { SIZE: 3 });
  nxt_wr0tox_state_ff.field("din").connect(nxt_wr0tox_state_ff_din);
  nxt_wr0tox_state_ff.field("clk").connect(rclk);
  nxt_wr0tox_state_ff_q.connect(nxt_wr0tox_state_ff.field("q"));
  nxt_wr0tox_state_ff.field("se").connect(se);
  nxt_wr0tox_state_ff.field("si").connect(nxt_wr0tox_state_ff_si);

  const nxt_wrstox_state_ff = m.instance("nxt_wrstox_state_ff", dff_s_3Module, { SIZE: 3 });
  nxt_wrstox_state_ff.field("din").connect(nxt_wrstox_state_ff_din);
  nxt_wrstox_state_ff.field("clk").connect(rclk);
  nxt_wrstox_state_ff_q.connect(nxt_wrstox_state_ff.field("q"));
  nxt_wrstox_state_ff.field("se").connect(se);
  nxt_wrstox_state_ff.field("si").connect(nxt_wrstox_state_ff_si);

  const nxt_wrmtox_state_ff = m.instance("nxt_wrmtox_state_ff", dff_s_4Module, { SIZE: 2 });
  nxt_wrmtox_state_ff.field("din").connect(nxt_wrmtox_state_ff_din);
  nxt_wrmtox_state_ff.field("clk").connect(rclk);
  nxt_wrmtox_state_ff_q.connect(nxt_wrmtox_state_ff.field("q"));
  nxt_wrmtox_state_ff.field("se").connect(se);
  nxt_wrmtox_state_ff.field("si").connect(nxt_wrmtox_state_ff_si);

  const spu_mared_start_wen_ff = m.instance("spu_mared_start_wen_ff", dff_s_4Module, { SIZE: 2 });
  spu_mared_start_wen_ff.field("din").connect(spu_mared_start_wen_ff_din);
  spu_mared_start_wen_ff.field("clk").connect(rclk);
  spu_mared_start_wen_ff_q.connect(spu_mared_start_wen_ff.field("q"));
  spu_mared_start_wen_ff.field("se").connect(se);
  spu_mared_start_wen_ff.field("si").connect(spu_mared_start_wen_ff_si);

  const spu_mared_rst_jptr_ff = m.instance("spu_mared_rst_jptr_ff", dff_s_4Module, { SIZE: 2 });
  spu_mared_rst_jptr_ff.field("din").connect(spu_mared_rst_jptr_ff_din);
  spu_mared_rst_jptr_ff.field("clk").connect(rclk);
  spu_mared_rst_jptr_ff_q.connect(spu_mared_rst_jptr_ff.field("q"));
  spu_mared_rst_jptr_ff.field("se").connect(se);
  spu_mared_rst_jptr_ff.field("si").connect(spu_mared_rst_jptr_ff_si);

  const spu_mared_memwen_ff = m.instance("spu_mared_memwen_ff", dff_sModule, { SIZE: 1 });
  spu_mared_memwen_ff.field("din").connect(spu_mared_memwen);
  spu_mared_memwen_ff.field("clk").connect(rclk);
  spu_mared_memwen_dly.connect(spu_mared_memwen_ff.field("q"));
  spu_mared_memwen_ff.field("se").connect(se);
  spu_mared_memwen_ff.field("si").connect(spu_mared_memwen_ff_si);

  const cin_sel_mux = m.instance("cin_sel_mux", mux3ds_30Module, { SIZE: 1 });
  spu_mared_cin_oprnd_sub_mod_pre.connect(cin_sel_mux.field("dout"));
  cin_sel_mux.field("in0").connect(cin_sel_mux_in0);
  cin_sel_mux.field("in1").connect(cin_sel_mux_in1);
  cin_sel_mux.field("in2").connect(spu_madp_cout_oprnd_sub_mod);
  cin_sel_mux.field("sel0").connect(cin_sel_mux_sel0);
  cin_sel_mux.field("sel1").connect(cin_sel_mux_sel1);
  cin_sel_mux.field("sel2").connect(sel_cout_frm_prev_stage);

  const cin_cout_ff = m.instance("cin_cout_ff", dffre_sModule, { SIZE: 1 });
  cin_cout_ff.field("din").connect(spu_mared_cin_oprnd_sub_mod_pre);
  cin_cout_ff.field("rst").connect(reset);
  cin_cout_ff.field("en").connect(cin_cout_wen);
  cin_cout_ff.field("clk").connect(rclk);
  spu_mared_cin_oprnd_sub_mod_q.connect(cin_cout_ff.field("q"));
  cin_cout_ff.field("se").connect(se);
  cin_cout_ff.field("si").connect(cin_cout_ff_si);

  const force_cin_to_zero_ff = m.instance("force_cin_to_zero_ff", dff_sModule, { SIZE: 1 });
  force_cin_to_zero_ff.field("din").connect(force_cin_to_zero);
  force_cin_to_zero_ff.field("clk").connect(rclk);
  force_cin_to_zero_q.connect(force_cin_to_zero_ff.field("q"));
  force_cin_to_zero_ff.field("se").connect(se);
  force_cin_to_zero_ff.field("si").connect(force_cin_to_zero_ff_si);

  const dly_cur_wrstox_state_ff = m.instance("dly_cur_wrstox_state_ff", dff_sModule, { SIZE: 1 });
  dly_cur_wrstox_state_ff.field("din").connect(cur_wrstox_state);
  dly_cur_wrstox_state_ff.field("clk").connect(rclk);
  dly_cur_wrstox_state.connect(dly_cur_wrstox_state_ff.field("q"));
  dly_cur_wrstox_state_ff.field("se").connect(se);
  dly_cur_wrstox_state_ff.field("si").connect(dly_cur_wrstox_state_ff_si);

  m.at(source, 164, () => state_reset.connect(reset.or(spu_mared_red_done).or(spu_mactl_kill_op).or(local_stxa_abort)));
  m.at(source, 174, () => spu_mared_done_wen.connect(spu_mared_red_done.or(spu_mactl_kill_op).or(local_stxa_abort).and(spu_mactl_mulop.or(spu_mactl_redop))));
  m.at(source, 176, () => spu_mared_done_rst.connect(reset.or(spu_mactl_iss_pulse_dly)));
  m.at(source, 203, () => local_stxa_abort.connect(cur_rdm_state.and(spu_mactl_stxa_force_abort)));
  const spu_mared_m_eq_n_part = m_lt_n_q.or(m_gt_n_q).not();
  m.at(source, 259, () => spu_mared_m_eq_n.connect(spu_madp_m_eq_n.and(spu_mared_m_eq_n_part)));
  m.at(source, 261, () => spu_mared_m_lt_n.connect(spu_madp_m_eq_n.or(m_gt_n_q).not().and(spu_madp_m_lt_n)));
  m.at(source, 265, () => mamulred_op_rst.connect(state_reset));
  m.at(source, 267, () => spu_mamul_mul_done_qual.connect(spu_mamul_mul_done.and(spu_mactl_kill_op.not())));
  const mamulred_op_set_part = spu_mactl_mulop.or(spu_mactl_expop);
  m.at(source, 269, () => mamulred_op_set.connect(mamulred_op_set_part.and(spu_mamul_mul_done_qual)));
  m.at(source, 270, () => mulred_start.connect(mamulred_op_set));
  m.at(source, 282, () => m_gt_n_rst.connect(state_reset));
  const m_gt_n_set_part = m_lt_n_q.not();
  const m_gt_n_set_part_1 = mamulred_op_set_part.and(mul_data_out_0).and(spu_mamul_mul_done_qual);
  m.at(source, 284, () => m_gt_n_set.connect(m_gt_n_set_part_1.or(cur_saveptrs_state.and(m_gt_n_set_part))));
  m.at(source, 295, () => m_lt_n_rst.connect(state_reset));
  m.at(source, 296, () => m_lt_n_set.connect(cur_cmpsub_state.and(spu_mared_m_lt_n)));
  m.at(source, 321, () => mared_start_p1.connect(spu_mactl_redop.and(spu_mactl_iss_pulse_dly)));
  const spu_mared_start_wen_part = mared_start_p1_q.or(start_mtox_from_msw);
  m.at(source, 330, () => spu_mared_start_wen.connect(spu_mared_start_wen_part.or(spu_mamul_mul_done_qual)));
  m.at(source, 331, () => spu_mared_start_sel.connect(spu_mared_start_wen_part.or(spu_mamul_mul_done)));
  m.at(source, 333, () => start_op.connect(mulred_start_q.or(mared_start_q)));
  m.at(source, 336, () => tr2idle_frm_wr0tox.connect(cur_wr0tox_state.and(spu_maaddr_jptr_eqz)));
  m.at(source, 337, () => tr2idle_frm_wrmtox.connect(cur_wrmtox_state.and(spu_maaddr_jptr_eqz)));
  m.at(source, 338, () => tr2idle_frm_wrstox.connect(cur_wrstox_state.and(spu_maaddr_len_eqmax)));
  m.at(source, 340, () => spu_mared_red_done_pre.connect(tr2idle_frm_wr0tox.or(tr2idle_frm_wrmtox).or(tr2idle_frm_wrstox)));
  m.at(source, 349, () => spu_mared_red_done.connect(spu_mared_red_done_dly2.or(local_stxa_abort)));
  m.at(source, 353, () => spu_mared_not_idle.connect(cur_idle_state.not()));
  const nxt_idle_state_part = start_op.not();
  m.at(source, 356, () => nxt_idle_state.connect(state_reset.or(spu_mared_red_done).or(cur_idle_state.and(nxt_idle_state_part))));
  const tr2rdm_frm_wr0tox_part = spu_maaddr_jptr_eqz.not();
  m.at(source, 366, () => tr2rdm_frm_wr0tox.connect(cur_wr0tox_state.and(tr2rdm_frm_wr0tox_part)));
  m.at(source, 367, () => tr2rdm_frm_saveptrs.connect(twodly_saveptrs_state.and(cur_idle_state.not())));
  m.at(source, 368, () => tr2rdm_frm_wrstox.connect(cur_wrstox_state.and(spu_maaddr_len_eqmax.not())));
  m.at(source, 369, () => tr2rdm_frm_wrmtox.connect(cur_wrmtox_state.and(m_lt_n_q).and(tr2rdm_frm_wr0tox_part)));
  const nxt_rdm_state_part = cur_idle_state.and(start_op);
  const nxt_rdm_state_part_1 = tr2rdm_frm_wrmtox.or(tr2rdm_frm_wr0tox).or(tr2rdm_frm_saveptrs).or(tr2rdm_frm_wrstox);
  m.at(source, 371, () => nxt_rdm_state.connect(nxt_rdm_state_part_1.or(nxt_rdm_state_part.and(spu_mared_m_eq_n_part))));
  m.at(source, 380, () => spu_mared_oprnd2_wen.connect(cur_rdm_state));
  m.at(source, 386, () => nxt_rdmdly_state.connect(cur_rdm_state.and(m_lt_n_q)));
  m.at(source, 393, () => nxt_rdn_state.connect(cur_rdm_state.and(m_gt_n_set_part)));
  m.at(source, 398, () => spu_mared_rdn_wen.connect(cur_rdn_state.or(spu_mast_stbuf_wen)));
  m.at(source, 403, () => nxt_cmpsub_state.connect(cur_rdn_state.and(spu_mared_m_eq_n_part)));
  m.at(source, 409, () => nxt_wr0tox_state.connect(cur_cmpsub_state.and(spu_mared_m_eq_n)));
  m.at(source, 415, () => nxt_wrmtox_state.connect(cur_rdmdly_state));
  m.at(source, 421, () => nxt_wrstox_state.connect(cur_submn_state));
  m.at(source, 427, () => nxt_saveptrs_state.connect(nxt_rdm_state_part.and(m_gt_n_q).or(cur_cmpsub_state.and(spu_mared_m_eq_n.not()))));
  m.at(source, 444, () => spu_mared_maxlen_wen.connect(cur_saveptrs_state.and(m_gt_n_set_part)));
  m.at(source, 445, () => spu_mared_rst_jptr.connect(dly_saveptrs_state.and(m_gt_n_set_part)));
  m.at(source, 447, () => start_mtox_from_msw.connect(cur_saveptrs_state.and(m_lt_n_q)));
  m.at(source, 460, () => nxt_submn_state.connect(cur_rdn_state.and(m_gt_n_q)));
  m.at(source, 475, () => spu_mared_update_jptr.connect(tr2rdm_frm_wr0tox.or(tr2rdm_frm_wrmtox).or(tr2rdm_frm_wrstox)));
  m.at(source, 484, () => spu_mared_memren.connect(nxt_rdm_state.or(nxt_rdn_state).and(spu_mactl_stxa_force_abort.not())));
  m.at(source, 487, () => spu_mared_jjptr_wen.connect(nxt_wr0tox_state.or(nxt_wrmtox_state).or(nxt_wrstox_state)));
  m.at(source, 509, () => spu_mared_memwen.connect(nxt_wr0tox_state_dly3.or(nxt_wrmtox_state_dly2).or(nxt_wrstox_state_dly3)));
  m.at(source, 531, () => spu_mared_update_redwr_jptr.connect(spu_mared_rst_jptr_dly2.or(spu_mared_start_wen_dly2).or(spu_mared_memwen_dly)));
  m.at(source, 543, () => spu_mared_m_rd_oprnd_sel.connect(nxt_rdm_state.and(spu_mactl_mulop)));
  m.at(source, 544, () => spu_mared_nm_rd_oprnd_sel.connect(nxt_rdn_state.and(mamulred_op_set_part)));
  m.at(source, 545, () => spu_mared_x_wr_oprnd_sel.connect(spu_mared_memwen.and(spu_mactl_mulop)));
  m.at(source, 547, () => spu_mared_me_rd_oprnd_sel.connect(nxt_rdm_state.and(spu_mactl_expop)));
  m.at(source, 548, () => spu_mared_xe_wr_oprnd_sel.connect(spu_mared_memwen.and(spu_mactl_expop)));
  m.at(source, 550, () => spu_mared_a_rd_oprnd_sel.connect(nxt_rdm_state.and(spu_mactl_redop)));
  m.at(source, 551, () => spu_mared_nr_rd_oprnd_sel.connect(nxt_rdn_state.and(spu_mactl_redop)));
  m.at(source, 552, () => spu_mared_r_wr_oprnd_sel.connect(spu_mared_memwen.and(spu_mactl_redop)));
  m.at(source, 555, () => spu_mared_j_ptr_sel.connect(spu_mared_memren));
  m.at(source, 566, () => spu_mared_data_sel_l.connect(spu_mared_data_sel.not()));
  m.at(source, 569, () => spu_mared_cin_set_4sub.connect(spu_mared_data_sel_2_2.or(spu_mared_data_sel_1_1)));
  m.at(source, 575, () => sel_cout_frm_prev_stage.connect(tr2rdm_frm_wr0tox_part.and(m_gt_n_q).and(nxt_idle_state_part)));
  m.at(source, 591, () => cin_cout_wen.connect(start_op.or(dly_cur_wrstox_state)));
  m.at(source, 604, () => force_cin_to_zero.connect(spu_mactl_expop.or(spu_mactl_mulop).or(spu_mactl_redop)));
  m.at(source, 613, () => spu_mared_cin_oprnd_sub_mod.connect(spu_mared_cin_oprnd_sub_mod_q.and(force_cin_to_zero_q)));
  spu_mared_done_ff_din.connect(m.lit(1, 1));
  spu_mared_done_ff_si.connect(m.lit(0, 1));
  idle_state_ff_si.connect(m.lit(0, 1));
  rdm_state_ff_si.connect(m.lit(0, 1));
  rdmdly_state_ff_si.connect(m.lit(0, 1));
  rdn_state_ff_si.connect(m.lit(0, 1));
  cmpsub_state_ff_si.connect(m.lit(0, 1));
  wr0tox_state_ff_si.connect(m.lit(0, 1));
  wrmtox_state_ff_si.connect(m.lit(0, 1));
  wrstox_state_ff_si.connect(m.lit(0, 1));
  saveptrs_state_ff_si.connect(m.lit(0, 1));
  submn_state_ff_si.connect(m.lit(0, 1));
  mamulred_op_ff_din.connect(m.lit(1, 1));
  mamulred_op_ff_si.connect(m.lit(0, 1));
  m_gt_n_ff_din.connect(m.lit(1, 1));
  m_gt_n_ff_si.connect(m.lit(0, 1));
  m_lt_n_ff_din.connect(m.lit(1, 1));
  m_lt_n_ff_si.connect(m.lit(0, 1));
  dly_start_mulred_ff_si.connect(m.lit(0, 1));
  dly_start_red_ff_din.connect(m.cat(mared_start_p1, mared_start_p1_q));
  m.at(source, 326, () => mared_start_q.connect(dly_start_red_ff_q.bits(0)));
  m.at(source, 326, () => mared_start_p1_q.connect(dly_start_red_ff_q.bits(1)));
  dly_start_red_ff_si.connect(m.lit(0, 2));
  spu_mared_red_done_ff_din.connect(m.cat(spu_mared_red_done_pre, spu_mared_red_done_dly1));
  m.at(source, 345, () => spu_mared_red_done_dly2.connect(spu_mared_red_done_ff_q.bits(0)));
  m.at(source, 345, () => spu_mared_red_done_dly1.connect(spu_mared_red_done_ff_q.bits(1)));
  spu_mared_red_done_ff_si.connect(m.lit(0, 2));
  dly_saveptrs_ff_si.connect(m.lit(0, 1));
  twodly_saveptrs_ff_si.connect(m.lit(0, 1));
  nxt_wr0tox_state_ff_din.connect(m.cat(nxt_wr0tox_state, nxt_wr0tox_state_dly1, nxt_wr0tox_state_dly2));
  m.at(source, 492, () => nxt_wr0tox_state_dly3.connect(nxt_wr0tox_state_ff_q.bits(0)));
  m.at(source, 492, () => nxt_wr0tox_state_dly2.connect(nxt_wr0tox_state_ff_q.bits(1)));
  m.at(source, 492, () => nxt_wr0tox_state_dly1.connect(nxt_wr0tox_state_ff_q.bits(2)));
  nxt_wr0tox_state_ff_si.connect(m.lit(0, 3));
  nxt_wrstox_state_ff_din.connect(m.cat(nxt_wrstox_state, nxt_wrstox_state_dly1, nxt_wrstox_state_dly2));
  m.at(source, 498, () => nxt_wrstox_state_dly3.connect(nxt_wrstox_state_ff_q.bits(0)));
  m.at(source, 498, () => nxt_wrstox_state_dly2.connect(nxt_wrstox_state_ff_q.bits(1)));
  m.at(source, 498, () => nxt_wrstox_state_dly1.connect(nxt_wrstox_state_ff_q.bits(2)));
  nxt_wrstox_state_ff_si.connect(m.lit(0, 3));
  nxt_wrmtox_state_ff_din.connect(m.cat(nxt_wrmtox_state, nxt_wrmtox_state_dly1));
  m.at(source, 505, () => nxt_wrmtox_state_dly2.connect(nxt_wrmtox_state_ff_q.bits(0)));
  m.at(source, 505, () => nxt_wrmtox_state_dly1.connect(nxt_wrmtox_state_ff_q.bits(1)));
  nxt_wrmtox_state_ff_si.connect(m.lit(0, 2));
  spu_mared_start_wen_ff_din.connect(m.cat(spu_mared_start_wen, spu_mared_start_wen_dly));
  m.at(source, 515, () => spu_mared_start_wen_dly2.connect(spu_mared_start_wen_ff_q.bits(0)));
  m.at(source, 515, () => spu_mared_start_wen_dly.connect(spu_mared_start_wen_ff_q.bits(1)));
  spu_mared_start_wen_ff_si.connect(m.lit(0, 2));
  spu_mared_rst_jptr_ff_din.connect(m.cat(spu_mared_rst_jptr, spu_mared_rst_jptr_dly));
  m.at(source, 521, () => spu_mared_rst_jptr_dly2.connect(spu_mared_rst_jptr_ff_q.bits(0)));
  m.at(source, 521, () => spu_mared_rst_jptr_dly.connect(spu_mared_rst_jptr_ff_q.bits(1)));
  spu_mared_rst_jptr_ff_si.connect(m.lit(0, 2));
  spu_mared_memwen_ff_si.connect(m.lit(0, 1));
  cin_sel_mux_in0.connect(m.lit(0, 1));
  cin_sel_mux_in1.connect(m.lit(1, 1));
  cin_sel_mux_sel0.connect(m.lit(0, 1));
  cin_sel_mux_sel1.connect(sel_cout_frm_prev_stage.not());
  cin_cout_ff_si.connect(m.lit(0, 1));
  force_cin_to_zero_ff_si.connect(m.lit(0, 1));
  dly_cur_wrstox_state_ff_si.connect(m.lit(0, 1));
  const spu_mared_data_sel_0_0_part = mamulred_op_q.or(spu_mactl_redop);
  spu_mared_data_sel_0_0.connect(spu_mared_data_sel_0_0_part.not());
  const spu_mared_data_sel_1_1_part = m_gt_n_q.not();
  spu_mared_data_sel_1_1.connect(spu_mared_data_sel_0_0_part.and(m_gt_n_set_part).and(spu_mared_data_sel_1_1_part));
  spu_mared_data_sel_2_2.connect(spu_mared_data_sel_0_0_part.and(m_lt_n_q).and(spu_mared_data_sel_1_1_part));
  spu_mared_data_sel_3_3.connect(spu_mared_data_sel_0_0_part.and(m_gt_n_q));
  m.at(source, 564, () => spu_mared_data_sel.connect(m.cat(
    spu_mared_data_sel_3_3, spu_mared_data_sel_2_2, spu_mared_data_sel_1_1,
    spu_mared_data_sel_0_0
  )));
}));
