// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: spu_maaeqb.v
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
// T1-CPU/spu/spu_maaeqb.v:30 (fixed configuration)
import { defineModule } from '@circt/circt';
import dff_sModule from './dff_s.mjs';
import dffr_s_7Module from './dffr_s_7.mjs';
import dffr_s_238Module from './dffr_s_238.mjs';

const source = "T1-CPU/spu/spu_maaeqb.v";
export default defineModule("spu_maaeqb", m => m.at(source, 30, () => {
  const spu_maaeqb_memren = m.output("spu_maaeqb_memren", 1);
  const spu_maaeqb_memwen = m.output("spu_maaeqb_memwen", 1);
  const spu_maaeqb_rst_iptr = m.output("spu_maaeqb_rst_iptr", 1);
  const spu_maaeqb_rst_jptr = m.output("spu_maaeqb_rst_jptr", 1);
  const spu_maaeqb_incr_iptr = m.output("spu_maaeqb_incr_iptr", 1);
  const spu_maaeqb_incr_jptr = m.output("spu_maaeqb_incr_jptr", 1);
  const spu_maaeqb_a_rd_oprnd_sel = m.output("spu_maaeqb_a_rd_oprnd_sel", 1);
  const spu_maaeqb_ax_rd_oprnd_sel = m.output("spu_maaeqb_ax_rd_oprnd_sel", 1);
  const spu_maaeqb_m_rd_oprnd_sel = m.output("spu_maaeqb_m_rd_oprnd_sel", 1);
  const spu_maaeqb_me_rd_oprnd_sel = m.output("spu_maaeqb_me_rd_oprnd_sel", 1);
  const spu_maaeqb_n_rd_oprnd_sel = m.output("spu_maaeqb_n_rd_oprnd_sel", 1);
  const spu_maaeqb_m_wr_oprnd_sel = m.output("spu_maaeqb_m_wr_oprnd_sel", 1);
  const spu_maaeqb_me_wr_oprnd_sel = m.output("spu_maaeqb_me_wr_oprnd_sel", 1);
  const spu_maaeqb_iminus1_ptr_sel = m.output("spu_maaeqb_iminus1_ptr_sel", 1);
  const spu_maaeqb_j_ptr_sel = m.output("spu_maaeqb_j_ptr_sel", 1);
  const spu_maaeqb_iminusj_ptr_sel = m.output("spu_maaeqb_iminusj_ptr_sel", 1);
  const spu_maaeqb_iminuslenminus1_sel = m.output("spu_maaeqb_iminuslenminus1_sel", 1);
  const spu_maaeqb_irshft_sel = m.output("spu_maaeqb_irshft_sel", 1);
  const spu_maaeqb_jjptr_wen = m.output("spu_maaeqb_jjptr_wen", 1);
  const spu_maaeqb_oprnd2_wen = m.output("spu_maaeqb_oprnd2_wen", 1);
  const spu_maaeqb_oprnd2_bypass = m.output("spu_maaeqb_oprnd2_bypass", 1);
  const spu_maaeqb_a_leftshft = m.output("spu_maaeqb_a_leftshft", 1);
  const spu_maaeqb_oprnd1_mxsel = m.output("spu_maaeqb_oprnd1_mxsel", 2);
  const spu_maaeqb_oprnd1_wen = m.output("spu_maaeqb_oprnd1_wen", 1);
  const spu_maaeqb_mul_req_vld = m.output("spu_maaeqb_mul_req_vld", 1);
  const spu_maaeqb_mul_areg_shf = m.output("spu_maaeqb_mul_areg_shf", 1);
  const spu_maaeqb_mul_acc = m.output("spu_maaeqb_mul_acc", 1);
  const spu_maaeqb_mul_areg_rst = m.output("spu_maaeqb_mul_areg_rst", 1);
  const spu_maaeqb_mul_done = m.output("spu_maaeqb_mul_done", 1);
  const spu_maaeqb_jjptr_sel = m.output("spu_maaeqb_jjptr_sel", 1);
  const spu_mactl_mulop = m.input("spu_mactl_mulop", 1);
  const spu_maaddr_iequtwolenplus2 = m.input("spu_maaddr_iequtwolenplus2", 1);
  const spu_maaddr_iequtwolenplus1 = m.input("spu_maaddr_iequtwolenplus1", 1);
  const spu_maaddr_jequiminus1 = m.input("spu_maaddr_jequiminus1", 1);
  const spu_maaddr_jequlen = m.input("spu_maaddr_jequlen", 1);
  const spu_maaddr_halfpnt_set = m.input("spu_maaddr_halfpnt_set", 1);
  const spu_mactl_iss_pulse_dly = m.input("spu_mactl_iss_pulse_dly", 1);
  const mul_spu_ack = m.input("mul_spu_ack", 1);
  const mul_spu_shf_ack = m.input("mul_spu_shf_ack", 1);
  const spu_maexp_start_mulred_aequb = m.input("spu_maexp_start_mulred_aequb", 1);
  const spu_mactl_expop = m.input("spu_mactl_expop", 1);
  const spu_maaddr_jequiminus1rshft = m.input("spu_maaddr_jequiminus1rshft", 1);
  const spu_maaddr_iequtwolen = m.input("spu_maaddr_iequtwolen", 1);
  const spu_maaddr_ieven = m.input("spu_maaddr_ieven", 1);
  const spu_maaddr_ieq0 = m.input("spu_maaddr_ieq0", 1);
  const spu_maaddr_aequb = m.input("spu_maaddr_aequb", 1);
  const spu_mactl_kill_op = m.input("spu_mactl_kill_op", 1);
  const spu_mactl_stxa_force_abort = m.input("spu_mactl_stxa_force_abort", 1);
  const se = m.input("se", 1);
  const reset = m.input("reset", 1);
  const rclk = m.input("rclk", 1);

  const tr2mwrite_frm_accumshft_pre = m.wire("tr2mwrite_frm_accumshft_pre", 1);
  const tr2mwrite_frm_accumshft = m.wire("tr2mwrite_frm_accumshft", 1);
  const spu_maaeqb_rd_aj = m.wire("spu_maaeqb_rd_aj", 1);
  const spu_maaeqb_rd_mj = m.wire("spu_maaeqb_rd_mj", 1);
  const spu_maaeqb_rd_niminusj = m.wire("spu_maaeqb_rd_niminusj", 1);
  const spu_maaeqb_rd_ai = m.wire("spu_maaeqb_rd_ai", 1);
  const spu_maaeqb_wr_mi = m.wire("spu_maaeqb_wr_mi", 1);
  const spu_maaeqb_wr_miminuslenminus1 = m.wire("spu_maaeqb_wr_miminuslenminus1", 1);
  const spu_maaeqb_rd_n0 = m.wire("spu_maaeqb_rd_n0", 1);
  const spu_maaeqb_rd_aiminusj = m.wire("spu_maaeqb_rd_aiminusj", 1);
  const tr2accumshft_frm_mwrite = m.wire("tr2accumshft_frm_mwrite", 1);
  const tr2accumshft_frm_iloopn = m.wire("tr2accumshft_frm_iloopn", 1);
  const nxt_mwrite_state = m.wire("nxt_mwrite_state", 1);
  const local_stxa_abort = m.wire("local_stxa_abort", 1);
  const state_reset = m.wire("state_reset", 1);
  const nxt_idle_state = m.wire("nxt_idle_state", 1);
  const cur_idle_state = m.wire("cur_idle_state", 1);
  const nxt_jloopa_state = m.wire("nxt_jloopa_state", 1);
  const cur_jloopa_state = m.wire("cur_jloopa_state", 1);
  const nxt_ijloopa_state = m.wire("nxt_ijloopa_state", 1);
  const cur_ijloopa_state = m.wire("cur_ijloopa_state", 1);
  const nxt_jloopn_state = m.wire("nxt_jloopn_state", 1);
  const cur_jloopn_state = m.wire("cur_jloopn_state", 1);
  const nxt_jloopm_state = m.wire("nxt_jloopm_state", 1);
  const cur_jloopm_state = m.wire("cur_jloopm_state", 1);
  const nxt_iloopa1_state = m.wire("nxt_iloopa1_state", 1);
  const cur_iloopa1_state = m.wire("cur_iloopa1_state", 1);
  const nxt_iloopa_state = m.wire("nxt_iloopa_state", 1);
  const cur_iloopa_state = m.wire("cur_iloopa_state", 1);
  const nxt_nprime_state = m.wire("nxt_nprime_state", 1);
  const cur_nprime_state = m.wire("cur_nprime_state", 1);
  const cur_mwrite_state = m.wire("cur_mwrite_state", 1);
  const nxt_iloopn_state = m.wire("nxt_iloopn_state", 1);
  const cur_iloopn_state = m.wire("cur_iloopn_state", 1);
  const nxt_accumshft_state = m.wire("nxt_accumshft_state", 1);
  const cur_accumshft_state = m.wire("cur_accumshft_state", 1);
  const spu_maaddr_aequb_q = m.wire("spu_maaddr_aequb_q", 1);
  const tr2mwrite_frm_jloopn = m.wire("tr2mwrite_frm_jloopn", 1);
  const mul_result_c0 = m.wire("mul_result_c0", 1);
  const mul_result_c1 = m.wire("mul_result_c1", 1);
  const mul_result_c2 = m.wire("mul_result_c2", 1);
  const mul_result_c3 = m.wire("mul_result_c3", 1);
  const mul_result_c4 = m.wire("mul_result_c4", 1);
  const mul_result_c5 = m.wire("mul_result_c5", 1);
  const tr2idle_frm_accumshft = m.wire("tr2idle_frm_accumshft", 1);
  const spu_maaeqb_mul_done_pre = m.wire("spu_maaeqb_mul_done_pre", 1);
  const spu_maaeqb_mul_done_q = m.wire("spu_maaeqb_mul_done_q", 1);
  const mulop_start = m.wire("mulop_start", 1);
  const tr2jloopa_frm_ijloopa = m.wire("tr2jloopa_frm_ijloopa", 1);
  const tr2jloopa_frm_accumshft = m.wire("tr2jloopa_frm_accumshft", 1);
  const tr2jloopa_frm_accumshft_dly = m.wire("tr2jloopa_frm_accumshft_dly", 1);
  const tr2iloopa1_frm_ijloopa = m.wire("tr2iloopa1_frm_ijloopa", 1);
  const tr2iloopa1_frm_accumshft = m.wire("tr2iloopa1_frm_accumshft", 1);
  const tr2iloopa1_frm_accumshft_dly = m.wire("tr2iloopa1_frm_accumshft_dly", 1);
  const tr2iloopa1_frm_idle = m.wire("tr2iloopa1_frm_idle", 1);
  const tr2iloopa1_frm_idle_dly = m.wire("tr2iloopa1_frm_idle_dly", 1);
  const cur_iloopa1_state_dly = m.wire("cur_iloopa1_state_dly", 1);
  const tr2jloopm_frm_ijloopa = m.wire("tr2jloopm_frm_ijloopa", 1);
  const tr2jloopm_frm_ijloopa_dly = m.wire("tr2jloopm_frm_ijloopa_dly", 1);
  const tr2jloopm_frm_iloopa = m.wire("tr2jloopm_frm_iloopa", 1);
  const tr2jloopm_frm_iloopa_dly = m.wire("tr2jloopm_frm_iloopa_dly", 1);
  const tr2jloopm_frm_jloopn = m.wire("tr2jloopm_frm_jloopn", 1);
  const tr2nprime_frm_jloopn = m.wire("tr2nprime_frm_jloopn", 1);
  const tr2nprime_frm_iloopa = m.wire("tr2nprime_frm_iloopa", 1);
  const tr2nprime_frm_jloopn_dly = m.wire("tr2nprime_frm_jloopn_dly", 1);
  const spu_maaeqb_wr_mi_oprnd2_wenbyp = m.wire("spu_maaeqb_wr_mi_oprnd2_wenbyp", 1);
  const spu_maaeqb_wr_miminuslenminus1_oprnd2_wenbyp = m.wire("spu_maaeqb_wr_miminuslenminus1_oprnd2_wenbyp", 1);
  const cur_accumshft_pulse = m.wire("cur_accumshft_pulse", 1);
  const cur_accumshft_q = m.wire("cur_accumshft_q", 1);
  const spu_maaeqb_m_wr_oprnd2_wen = m.wire("spu_maaeqb_m_wr_oprnd2_wen", 1);
  const spu_maaeqb_me_wr_oprnd2_wen = m.wire("spu_maaeqb_me_wr_oprnd2_wen", 1);
  const spu_maaeqb_mul_req_vld_pre = m.wire("spu_maaeqb_mul_req_vld_pre", 1);
  const oprnd2_sel = m.wire("oprnd2_sel", 1);
  const oprnd2_sel_q = m.wire("oprnd2_sel_q", 1);
  const spu_maaeqb_memrd4op1 = m.wire("spu_maaeqb_memrd4op1", 1);
  const spu_maaeqb_memrd4op1_q = m.wire("spu_maaeqb_memrd4op1_q", 1);
  const idle_state_ff_si = m.wire("idle_state_ff_si", 1);
  const jloopa_state_ff_si = m.wire("jloopa_state_ff_si", 1);
  const ijloopa_state_ff_si = m.wire("ijloopa_state_ff_si", 1);
  const jloopn_state_ff_si = m.wire("jloopn_state_ff_si", 1);
  const jloopm_state_ff_si = m.wire("jloopm_state_ff_si", 1);
  const iloopa1_state_ff_si = m.wire("iloopa1_state_ff_si", 1);
  const iloopa_state_ff_si = m.wire("iloopa_state_ff_si", 1);
  const nprime_state_ff_si = m.wire("nprime_state_ff_si", 1);
  const mwrite_state_ff_si = m.wire("mwrite_state_ff_si", 1);
  const iloopn_state_ff_si = m.wire("iloopn_state_ff_si", 1);
  const accumshft_state_ff_si = m.wire("accumshft_state_ff_si", 1);
  const spu_maaddr_aequb_ff_si = m.wire("spu_maaddr_aequb_ff_si", 1);
  const mul_res_ff_din = m.wire("mul_res_ff_din", 5);
  const mul_res_ff_q = m.wire("mul_res_ff_q", 5);
  const mul_res_ff_si = m.wire("mul_res_ff_si", 5);
  const muldone_dly_ff_si = m.wire("muldone_dly_ff_si", 1);
  const tr2jloopa_frm_accumshft_dly_ff_si = m.wire("tr2jloopa_frm_accumshft_dly_ff_si", 1);
  const tr2iloopa1_frm_accumshft_dly_ff_si = m.wire("tr2iloopa1_frm_accumshft_dly_ff_si", 1);
  const tr2iloopa1_frm_idle_ff_si = m.wire("tr2iloopa1_frm_idle_ff_si", 1);
  const cur_iloopa1_state_dly_ff_si = m.wire("cur_iloopa1_state_dly_ff_si", 1);
  const tr2jloopm_frm_ijloopa_dly_ff_si = m.wire("tr2jloopm_frm_ijloopa_dly_ff_si", 1);
  const tr2jloopm_frm_iloopa_dly_ff_si = m.wire("tr2jloopm_frm_iloopa_dly_ff_si", 1);
  const tr2nprime_frm_jloopn_dly_ff_si = m.wire("tr2nprime_frm_jloopn_dly_ff_si", 1);
  const tr2mwrite_frm_accumshft_ff_si = m.wire("tr2mwrite_frm_accumshft_ff_si", 1);
  const memwen_dly_ff_si = m.wire("memwen_dly_ff_si", 1);
  const cur_accumshft_pulse_ff_si = m.wire("cur_accumshft_pulse_ff_si", 1);
  const spu_maaeqb_mul_req_vld_ff_si = m.wire("spu_maaeqb_mul_req_vld_ff_si", 1);
  const oprnd2_wen_ff_si = m.wire("oprnd2_wen_ff_si", 1);
  const spu_maaeqb_memrd4op1_ff_si = m.wire("spu_maaeqb_memrd4op1_ff_si", 1);
  const spu_maaeqb_oprnd1_mxsel_0_0 = m.wire("spu_maaeqb_oprnd1_mxsel_0_0", 1);
  const spu_maaeqb_oprnd1_mxsel_1_1 = m.wire("spu_maaeqb_oprnd1_mxsel_1_1", 1);

  const idle_state_ff = m.instance("idle_state_ff", dff_sModule, { SIZE: 1 });
  idle_state_ff.field("din").connect(nxt_idle_state);
  idle_state_ff.field("clk").connect(rclk);
  cur_idle_state.connect(idle_state_ff.field("q"));
  idle_state_ff.field("se").connect(se);
  idle_state_ff.field("si").connect(idle_state_ff_si);

  const jloopa_state_ff = m.instance("jloopa_state_ff", dffr_s_7Module, { SIZE: 1 });
  jloopa_state_ff.field("din").connect(nxt_jloopa_state);
  jloopa_state_ff.field("clk").connect(rclk);
  jloopa_state_ff.field("rst").connect(state_reset);
  cur_jloopa_state.connect(jloopa_state_ff.field("q"));
  jloopa_state_ff.field("se").connect(se);
  jloopa_state_ff.field("si").connect(jloopa_state_ff_si);

  const ijloopa_state_ff = m.instance("ijloopa_state_ff", dffr_s_7Module, { SIZE: 1 });
  ijloopa_state_ff.field("din").connect(nxt_ijloopa_state);
  ijloopa_state_ff.field("clk").connect(rclk);
  ijloopa_state_ff.field("rst").connect(state_reset);
  cur_ijloopa_state.connect(ijloopa_state_ff.field("q"));
  ijloopa_state_ff.field("se").connect(se);
  ijloopa_state_ff.field("si").connect(ijloopa_state_ff_si);

  const jloopn_state_ff = m.instance("jloopn_state_ff", dffr_s_7Module, { SIZE: 1 });
  jloopn_state_ff.field("din").connect(nxt_jloopn_state);
  jloopn_state_ff.field("clk").connect(rclk);
  jloopn_state_ff.field("rst").connect(state_reset);
  cur_jloopn_state.connect(jloopn_state_ff.field("q"));
  jloopn_state_ff.field("se").connect(se);
  jloopn_state_ff.field("si").connect(jloopn_state_ff_si);

  const jloopm_state_ff = m.instance("jloopm_state_ff", dffr_s_7Module, { SIZE: 1 });
  jloopm_state_ff.field("din").connect(nxt_jloopm_state);
  jloopm_state_ff.field("clk").connect(rclk);
  jloopm_state_ff.field("rst").connect(state_reset);
  cur_jloopm_state.connect(jloopm_state_ff.field("q"));
  jloopm_state_ff.field("se").connect(se);
  jloopm_state_ff.field("si").connect(jloopm_state_ff_si);

  const iloopa1_state_ff = m.instance("iloopa1_state_ff", dffr_s_7Module, { SIZE: 1 });
  iloopa1_state_ff.field("din").connect(nxt_iloopa1_state);
  iloopa1_state_ff.field("clk").connect(rclk);
  iloopa1_state_ff.field("rst").connect(state_reset);
  cur_iloopa1_state.connect(iloopa1_state_ff.field("q"));
  iloopa1_state_ff.field("se").connect(se);
  iloopa1_state_ff.field("si").connect(iloopa1_state_ff_si);

  const iloopa_state_ff = m.instance("iloopa_state_ff", dffr_s_7Module, { SIZE: 1 });
  iloopa_state_ff.field("din").connect(nxt_iloopa_state);
  iloopa_state_ff.field("clk").connect(rclk);
  iloopa_state_ff.field("rst").connect(state_reset);
  cur_iloopa_state.connect(iloopa_state_ff.field("q"));
  iloopa_state_ff.field("se").connect(se);
  iloopa_state_ff.field("si").connect(iloopa_state_ff_si);

  const nprime_state_ff = m.instance("nprime_state_ff", dffr_s_7Module, { SIZE: 1 });
  nprime_state_ff.field("din").connect(nxt_nprime_state);
  nprime_state_ff.field("clk").connect(rclk);
  nprime_state_ff.field("rst").connect(state_reset);
  cur_nprime_state.connect(nprime_state_ff.field("q"));
  nprime_state_ff.field("se").connect(se);
  nprime_state_ff.field("si").connect(nprime_state_ff_si);

  const mwrite_state_ff = m.instance("mwrite_state_ff", dffr_s_7Module, { SIZE: 1 });
  mwrite_state_ff.field("din").connect(nxt_mwrite_state);
  mwrite_state_ff.field("clk").connect(rclk);
  mwrite_state_ff.field("rst").connect(state_reset);
  cur_mwrite_state.connect(mwrite_state_ff.field("q"));
  mwrite_state_ff.field("se").connect(se);
  mwrite_state_ff.field("si").connect(mwrite_state_ff_si);

  const iloopn_state_ff = m.instance("iloopn_state_ff", dffr_s_7Module, { SIZE: 1 });
  iloopn_state_ff.field("din").connect(nxt_iloopn_state);
  iloopn_state_ff.field("clk").connect(rclk);
  iloopn_state_ff.field("rst").connect(state_reset);
  cur_iloopn_state.connect(iloopn_state_ff.field("q"));
  iloopn_state_ff.field("se").connect(se);
  iloopn_state_ff.field("si").connect(iloopn_state_ff_si);

  const accumshft_state_ff = m.instance("accumshft_state_ff", dffr_s_7Module, { SIZE: 1 });
  accumshft_state_ff.field("din").connect(nxt_accumshft_state);
  accumshft_state_ff.field("clk").connect(rclk);
  accumshft_state_ff.field("rst").connect(state_reset);
  cur_accumshft_state.connect(accumshft_state_ff.field("q"));
  accumshft_state_ff.field("se").connect(se);
  accumshft_state_ff.field("si").connect(accumshft_state_ff_si);

  const spu_maaddr_aequb_ff = m.instance("spu_maaddr_aequb_ff", dff_sModule, { SIZE: 1 });
  spu_maaddr_aequb_ff.field("din").connect(spu_maaddr_aequb);
  spu_maaddr_aequb_ff.field("clk").connect(rclk);
  spu_maaddr_aequb_q.connect(spu_maaddr_aequb_ff.field("q"));
  spu_maaddr_aequb_ff.field("se").connect(se);
  spu_maaddr_aequb_ff.field("si").connect(spu_maaddr_aequb_ff_si);

  const mul_res_ff = m.instance("mul_res_ff", dffr_s_238Module, { SIZE: 5 });
  mul_res_ff.field("din").connect(mul_res_ff_din);
  mul_res_ff.field("clk").connect(rclk);
  mul_res_ff.field("rst").connect(state_reset);
  mul_res_ff_q.connect(mul_res_ff.field("q"));
  mul_res_ff.field("se").connect(se);
  mul_res_ff.field("si").connect(mul_res_ff_si);

  const muldone_dly_ff = m.instance("muldone_dly_ff", dff_sModule, { SIZE: 1 });
  muldone_dly_ff.field("din").connect(spu_maaeqb_mul_done_pre);
  muldone_dly_ff.field("clk").connect(rclk);
  spu_maaeqb_mul_done_q.connect(muldone_dly_ff.field("q"));
  muldone_dly_ff.field("se").connect(se);
  muldone_dly_ff.field("si").connect(muldone_dly_ff_si);

  const tr2jloopa_frm_accumshft_dly_ff = m.instance("tr2jloopa_frm_accumshft_dly_ff", dffr_s_7Module, { SIZE: 1 });
  tr2jloopa_frm_accumshft_dly_ff.field("din").connect(tr2jloopa_frm_accumshft);
  tr2jloopa_frm_accumshft_dly_ff.field("clk").connect(rclk);
  tr2jloopa_frm_accumshft_dly_ff.field("rst").connect(state_reset);
  tr2jloopa_frm_accumshft_dly.connect(tr2jloopa_frm_accumshft_dly_ff.field("q"));
  tr2jloopa_frm_accumshft_dly_ff.field("se").connect(se);
  tr2jloopa_frm_accumshft_dly_ff.field("si").connect(tr2jloopa_frm_accumshft_dly_ff_si);

  const tr2iloopa1_frm_accumshft_dly_ff = m.instance("tr2iloopa1_frm_accumshft_dly_ff", dffr_s_7Module, { SIZE: 1 });
  tr2iloopa1_frm_accumshft_dly_ff.field("din").connect(tr2iloopa1_frm_accumshft);
  tr2iloopa1_frm_accumshft_dly_ff.field("clk").connect(rclk);
  tr2iloopa1_frm_accumshft_dly_ff.field("rst").connect(state_reset);
  tr2iloopa1_frm_accumshft_dly.connect(tr2iloopa1_frm_accumshft_dly_ff.field("q"));
  tr2iloopa1_frm_accumshft_dly_ff.field("se").connect(se);
  tr2iloopa1_frm_accumshft_dly_ff.field("si").connect(tr2iloopa1_frm_accumshft_dly_ff_si);

  const tr2iloopa1_frm_idle_ff = m.instance("tr2iloopa1_frm_idle_ff", dffr_s_7Module, { SIZE: 1 });
  tr2iloopa1_frm_idle_ff.field("din").connect(tr2iloopa1_frm_idle);
  tr2iloopa1_frm_idle_ff.field("clk").connect(rclk);
  tr2iloopa1_frm_idle_ff.field("rst").connect(state_reset);
  tr2iloopa1_frm_idle_dly.connect(tr2iloopa1_frm_idle_ff.field("q"));
  tr2iloopa1_frm_idle_ff.field("se").connect(se);
  tr2iloopa1_frm_idle_ff.field("si").connect(tr2iloopa1_frm_idle_ff_si);

  const cur_iloopa1_state_dly_ff = m.instance("cur_iloopa1_state_dly_ff", dffr_s_7Module, { SIZE: 1 });
  cur_iloopa1_state_dly_ff.field("din").connect(cur_iloopa1_state);
  cur_iloopa1_state_dly_ff.field("clk").connect(rclk);
  cur_iloopa1_state_dly_ff.field("rst").connect(state_reset);
  cur_iloopa1_state_dly.connect(cur_iloopa1_state_dly_ff.field("q"));
  cur_iloopa1_state_dly_ff.field("se").connect(se);
  cur_iloopa1_state_dly_ff.field("si").connect(cur_iloopa1_state_dly_ff_si);

  const tr2jloopm_frm_ijloopa_dly_ff = m.instance("tr2jloopm_frm_ijloopa_dly_ff", dffr_s_7Module, { SIZE: 1 });
  tr2jloopm_frm_ijloopa_dly_ff.field("din").connect(tr2jloopm_frm_ijloopa);
  tr2jloopm_frm_ijloopa_dly_ff.field("clk").connect(rclk);
  tr2jloopm_frm_ijloopa_dly_ff.field("rst").connect(state_reset);
  tr2jloopm_frm_ijloopa_dly.connect(tr2jloopm_frm_ijloopa_dly_ff.field("q"));
  tr2jloopm_frm_ijloopa_dly_ff.field("se").connect(se);
  tr2jloopm_frm_ijloopa_dly_ff.field("si").connect(tr2jloopm_frm_ijloopa_dly_ff_si);

  const tr2jloopm_frm_iloopa_dly_ff = m.instance("tr2jloopm_frm_iloopa_dly_ff", dffr_s_7Module, { SIZE: 1 });
  tr2jloopm_frm_iloopa_dly_ff.field("din").connect(tr2jloopm_frm_iloopa);
  tr2jloopm_frm_iloopa_dly_ff.field("clk").connect(rclk);
  tr2jloopm_frm_iloopa_dly_ff.field("rst").connect(state_reset);
  tr2jloopm_frm_iloopa_dly.connect(tr2jloopm_frm_iloopa_dly_ff.field("q"));
  tr2jloopm_frm_iloopa_dly_ff.field("se").connect(se);
  tr2jloopm_frm_iloopa_dly_ff.field("si").connect(tr2jloopm_frm_iloopa_dly_ff_si);

  const tr2nprime_frm_jloopn_dly_ff = m.instance("tr2nprime_frm_jloopn_dly_ff", dffr_s_7Module, { SIZE: 1 });
  tr2nprime_frm_jloopn_dly_ff.field("din").connect(tr2nprime_frm_jloopn);
  tr2nprime_frm_jloopn_dly_ff.field("clk").connect(rclk);
  tr2nprime_frm_jloopn_dly_ff.field("rst").connect(state_reset);
  tr2nprime_frm_jloopn_dly.connect(tr2nprime_frm_jloopn_dly_ff.field("q"));
  tr2nprime_frm_jloopn_dly_ff.field("se").connect(se);
  tr2nprime_frm_jloopn_dly_ff.field("si").connect(tr2nprime_frm_jloopn_dly_ff_si);

  const tr2mwrite_frm_accumshft_ff = m.instance("tr2mwrite_frm_accumshft_ff", dffr_s_7Module, { SIZE: 1 });
  tr2mwrite_frm_accumshft_ff.field("din").connect(tr2mwrite_frm_accumshft_pre);
  tr2mwrite_frm_accumshft_ff.field("clk").connect(rclk);
  tr2mwrite_frm_accumshft_ff.field("rst").connect(state_reset);
  tr2mwrite_frm_accumshft.connect(tr2mwrite_frm_accumshft_ff.field("q"));
  tr2mwrite_frm_accumshft_ff.field("se").connect(se);
  tr2mwrite_frm_accumshft_ff.field("si").connect(tr2mwrite_frm_accumshft_ff_si);

  const memwen_dly_ff = m.instance("memwen_dly_ff", dff_sModule, { SIZE: 1 });
  memwen_dly_ff.field("din").connect(spu_maaeqb_incr_iptr);
  memwen_dly_ff.field("clk").connect(rclk);
  spu_maaeqb_memwen.connect(memwen_dly_ff.field("q"));
  memwen_dly_ff.field("se").connect(se);
  memwen_dly_ff.field("si").connect(memwen_dly_ff_si);

  const cur_accumshft_pulse_ff = m.instance("cur_accumshft_pulse_ff", dff_sModule, { SIZE: 1 });
  cur_accumshft_pulse_ff.field("din").connect(cur_accumshft_state);
  cur_accumshft_pulse_ff.field("clk").connect(rclk);
  cur_accumshft_q.connect(cur_accumshft_pulse_ff.field("q"));
  cur_accumshft_pulse_ff.field("se").connect(se);
  cur_accumshft_pulse_ff.field("si").connect(cur_accumshft_pulse_ff_si);

  const spu_maaeqb_mul_req_vld_ff = m.instance("spu_maaeqb_mul_req_vld_ff", dffr_s_7Module, { SIZE: 1 });
  spu_maaeqb_mul_req_vld_ff.field("din").connect(spu_maaeqb_mul_req_vld_pre);
  spu_maaeqb_mul_req_vld_ff.field("clk").connect(rclk);
  spu_maaeqb_mul_req_vld_ff.field("rst").connect(state_reset);
  spu_maaeqb_mul_req_vld.connect(spu_maaeqb_mul_req_vld_ff.field("q"));
  spu_maaeqb_mul_req_vld_ff.field("se").connect(se);
  spu_maaeqb_mul_req_vld_ff.field("si").connect(spu_maaeqb_mul_req_vld_ff_si);

  const oprnd2_wen_ff = m.instance("oprnd2_wen_ff", dff_sModule, { SIZE: 1 });
  oprnd2_wen_ff.field("din").connect(oprnd2_sel);
  oprnd2_wen_ff.field("clk").connect(rclk);
  oprnd2_sel_q.connect(oprnd2_wen_ff.field("q"));
  oprnd2_wen_ff.field("se").connect(se);
  oprnd2_wen_ff.field("si").connect(oprnd2_wen_ff_si);

  const spu_maaeqb_memrd4op1_ff = m.instance("spu_maaeqb_memrd4op1_ff", dff_sModule, { SIZE: 1 });
  spu_maaeqb_memrd4op1_ff.field("din").connect(spu_maaeqb_memrd4op1);
  spu_maaeqb_memrd4op1_ff.field("clk").connect(rclk);
  spu_maaeqb_memrd4op1_q.connect(spu_maaeqb_memrd4op1_ff.field("q"));
  spu_maaeqb_memrd4op1_ff.field("se").connect(se);
  spu_maaeqb_memrd4op1_ff.field("si").connect(spu_maaeqb_memrd4op1_ff_si);

  m.at(source, 194, () => local_stxa_abort.connect(nxt_mwrite_state.and(spu_mactl_stxa_force_abort)));
  m.at(source, 196, () => state_reset.connect(reset.or(spu_mactl_kill_op).or(local_stxa_abort)));
  const tr2mwrite_frm_jloopn_part = cur_jloopn_state.and(mul_spu_ack);
  m.at(source, 276, () => tr2mwrite_frm_jloopn.connect(tr2mwrite_frm_jloopn_part.and(spu_maaddr_halfpnt_set).and(spu_maaddr_jequlen)));
  m.at(source, 283, () => mul_result_c0.connect(cur_nprime_state.and(mul_spu_ack).or(tr2mwrite_frm_jloopn)));
  m.at(source, 296, () => tr2idle_frm_accumshft.connect(cur_accumshft_state.and(spu_maaddr_iequtwolenplus2).and(mul_spu_shf_ack)));
  m.at(source, 300, () => spu_maaeqb_mul_done_pre.connect(tr2idle_frm_accumshft));
  m.at(source, 308, () => spu_maaeqb_mul_done.connect(spu_maaeqb_mul_done_q.or(local_stxa_abort)));
  m.at(source, 311, () => spu_maaeqb_rst_iptr.connect(tr2idle_frm_accumshft));
  const mulop_start_part = spu_mactl_iss_pulse_dly.and(spu_mactl_mulop).and(spu_maaddr_aequb_q);
  m.at(source, 317, () => mulop_start.connect(mulop_start_part.or(spu_maexp_start_mulred_aequb)));
  m.at(source, 320, () => spu_maaeqb_mul_areg_rst.connect(mulop_start));
  m.at(source, 323, () => nxt_idle_state.connect(state_reset.or(tr2idle_frm_accumshft).or(cur_idle_state.and(mulop_start.not()))));
  const tr2jloopa_frm_ijloopa_part = spu_maaddr_jequiminus1rshft.not();
  const tr2jloopa_frm_ijloopa_part_1 = cur_ijloopa_state.and(mul_spu_ack);
  m.at(source, 332, () => tr2jloopa_frm_ijloopa.connect(tr2jloopa_frm_ijloopa_part_1.and(tr2jloopa_frm_ijloopa_part)));
  const tr2jloopa_frm_accumshft_part = spu_maaddr_iequtwolenplus1.not();
  const tr2jloopa_frm_accumshft_part_1 = spu_maaddr_iequtwolenplus2.not();
  const tr2jloopa_frm_accumshft_part_2 = cur_accumshft_state.and(tr2jloopa_frm_accumshft_part_1).and(tr2jloopa_frm_accumshft_part);
  m.at(source, 334, () => tr2jloopa_frm_accumshft.connect(tr2jloopa_frm_accumshft_part_2.and(spu_maaddr_iequtwolen.not()).and(mul_spu_shf_ack)));
  m.at(source, 345, () => nxt_jloopa_state.connect(tr2jloopa_frm_ijloopa.or(tr2jloopa_frm_accumshft_dly)));
  m.at(source, 350, () => spu_maaeqb_rd_aj.connect(cur_ijloopa_state.and(tr2jloopa_frm_ijloopa_part).or(tr2jloopa_frm_accumshft_dly)));
  const nxt_ijloopa_state_part = mul_spu_ack.not();
  m.at(source, 357, () => nxt_ijloopa_state.connect(cur_jloopa_state.or(cur_ijloopa_state.and(nxt_ijloopa_state_part))));
  m.at(source, 361, () => spu_maaeqb_a_leftshft.connect(cur_ijloopa_state));
  m.at(source, 364, () => spu_maaeqb_rd_aiminusj.connect(cur_jloopa_state));
  m.at(source, 370, () => tr2iloopa1_frm_ijloopa.connect(tr2jloopa_frm_ijloopa_part_1.and(spu_maaddr_ieven).and(spu_maaddr_jequiminus1rshft)));
  m.at(source, 373, () => tr2iloopa1_frm_accumshft.connect(spu_maaddr_ieven.and(cur_accumshft_state).and(mul_spu_shf_ack).and(spu_maaddr_iequtwolenplus1.or(spu_maaddr_iequtwolen))));
  m.at(source, 385, () => tr2iloopa1_frm_idle.connect(cur_idle_state.and(mulop_start)));
  m.at(source, 395, () => nxt_iloopa1_state.connect(tr2iloopa1_frm_accumshft_dly.or(tr2iloopa1_frm_ijloopa).or(tr2iloopa1_frm_idle_dly)));
  m.at(source, 407, () => nxt_iloopa_state.connect(cur_iloopa1_state_dly.or(cur_iloopa_state.and(nxt_ijloopa_state_part))));
  const spu_maaeqb_rd_ai_part = cur_ijloopa_state.and(spu_maaddr_ieven).and(spu_maaddr_jequiminus1rshft);
  const spu_maaeqb_rd_ai_part_1 = spu_maaeqb_rd_ai_part.or(tr2iloopa1_frm_idle_dly).or(tr2iloopa1_frm_accumshft_dly);
  m.at(source, 415, () => spu_maaeqb_rd_ai.connect(spu_maaeqb_rd_ai_part_1.or(cur_iloopa1_state_dly)));
  m.at(source, 425, () => tr2jloopm_frm_ijloopa.connect(tr2jloopa_frm_ijloopa_part_1.and(spu_maaddr_ieven.not()).and(spu_maaddr_jequiminus1rshft)));
  const tr2jloopm_frm_iloopa_part = cur_iloopa_state.and(mul_spu_ack);
  m.at(source, 437, () => tr2jloopm_frm_iloopa.connect(tr2jloopm_frm_iloopa_part.and(spu_maaddr_ieq0.not())));
  const tr2jloopm_frm_jloopn_part = spu_maaddr_halfpnt_set.not();
  const tr2jloopm_frm_jloopn_part_1 = spu_maaddr_jequiminus1.not().and(tr2jloopm_frm_jloopn_part).or(spu_maaddr_jequlen.not().and(spu_maaddr_halfpnt_set));
  m.at(source, 445, () => tr2jloopm_frm_jloopn.connect(tr2mwrite_frm_jloopn_part.and(tr2jloopm_frm_jloopn_part_1)));
  m.at(source, 449, () => nxt_jloopm_state.connect(tr2jloopm_frm_jloopn.or(tr2jloopm_frm_ijloopa_dly).or(tr2jloopm_frm_iloopa_dly)));
  m.at(source, 456, () => spu_maaeqb_rd_mj.connect(tr2jloopm_frm_ijloopa_dly.or(tr2jloopm_frm_iloopa_dly).or(cur_jloopn_state.and(tr2jloopm_frm_jloopn_part_1))));
  m.at(source, 466, () => nxt_jloopn_state.connect(cur_jloopm_state.or(cur_jloopn_state.and(nxt_ijloopa_state_part))));
  m.at(source, 470, () => spu_maaeqb_jjptr_wen.connect(cur_jloopa_state.or(cur_jloopm_state)));
  m.at(source, 471, () => spu_maaeqb_incr_jptr.connect(tr2jloopa_frm_ijloopa.or(tr2jloopm_frm_jloopn)));
  m.at(source, 473, () => spu_maaeqb_jjptr_sel.connect(cur_ijloopa_state.or(cur_jloopn_state)));
  m.at(source, 477, () => spu_maaeqb_rd_niminusj.connect(cur_jloopm_state));
  m.at(source, 483, () => tr2nprime_frm_jloopn.connect(tr2mwrite_frm_jloopn_part.and(spu_maaddr_jequiminus1).and(tr2jloopm_frm_jloopn_part)));
  m.at(source, 486, () => tr2nprime_frm_iloopa.connect(tr2jloopm_frm_iloopa_part.and(spu_maaddr_ieq0)));
  m.at(source, 488, () => nxt_nprime_state.connect(tr2nprime_frm_jloopn.or(tr2nprime_frm_iloopa).or(cur_nprime_state.and(nxt_ijloopa_state_part))));
  m.at(source, 507, () => tr2mwrite_frm_accumshft_pre.connect(cur_accumshft_state.and(mul_spu_shf_ack).and(spu_maaddr_iequtwolenplus1)));
  m.at(source, 519, () => nxt_mwrite_state.connect(tr2mwrite_frm_accumshft.or(mul_result_c5)));
  m.at(source, 526, () => spu_maaeqb_wr_mi_oprnd2_wenbyp.connect(nxt_mwrite_state.and(tr2jloopm_frm_jloopn_part)));
  m.at(source, 527, () => spu_maaeqb_wr_miminuslenminus1_oprnd2_wenbyp.connect(nxt_mwrite_state.and(spu_maaddr_halfpnt_set)));
  m.at(source, 533, () => nxt_iloopn_state.connect(cur_mwrite_state.and(tr2jloopm_frm_jloopn_part).or(cur_iloopn_state.and(nxt_ijloopa_state_part))));
  m.at(source, 539, () => spu_maaeqb_rd_n0.connect(cur_mwrite_state));
  m.at(source, 544, () => tr2accumshft_frm_mwrite.connect(cur_mwrite_state.and(spu_maaddr_halfpnt_set)));
  m.at(source, 545, () => tr2accumshft_frm_iloopn.connect(cur_iloopn_state.and(mul_spu_ack)));
  m.at(source, 547, () => nxt_accumshft_state.connect(tr2accumshft_frm_mwrite.or(tr2accumshft_frm_iloopn).or(cur_accumshft_state.and(mul_spu_shf_ack.not()))));
  m.at(source, 552, () => spu_maaeqb_incr_iptr.connect(tr2accumshft_frm_mwrite.or(tr2accumshft_frm_iloopn)));
  m.at(source, 559, () => spu_maaeqb_wr_mi.connect(spu_maaeqb_memwen.and(tr2jloopm_frm_jloopn_part)));
  m.at(source, 560, () => spu_maaeqb_wr_miminuslenminus1.connect(spu_maaeqb_memwen.and(spu_maaddr_halfpnt_set)));
  m.at(source, 571, () => cur_accumshft_pulse.connect(cur_accumshft_q.not().and(cur_accumshft_state)));
  const spu_maaeqb_rst_jptr_part = cur_accumshft_pulse.and(spu_maaddr_halfpnt_set).and(tr2jloopa_frm_accumshft_part_1);
  const spu_maaeqb_rst_jptr_part_1 = mulop_start.or(tr2nprime_frm_jloopn_dly).or(tr2jloopm_frm_ijloopa);
  m.at(source, 576, () => spu_maaeqb_rst_jptr.connect(spu_maaeqb_rst_jptr_part_1.or(tr2iloopa1_frm_ijloopa).or(spu_maaeqb_rst_jptr_part.and(tr2jloopa_frm_accumshft_part))));
  const spu_maaeqb_memren_part = spu_maaeqb_rd_aj.or(spu_maaeqb_rd_aiminusj).or(spu_maaeqb_rd_mj);
  const spu_maaeqb_memren_part_1 = spu_maaeqb_memren_part.or(spu_maaeqb_rd_niminusj).or(spu_maaeqb_rd_ai);
  m.at(source, 592, () => spu_maaeqb_memren.connect(spu_maaeqb_memren_part_1.or(spu_maaeqb_rd_n0)));
  const spu_maaeqb_a_rd_oprnd_sel_part = spu_mactl_expop.not();
  const spu_maaeqb_a_rd_oprnd_sel_part_1 = spu_maaeqb_rd_aj.or(spu_maaeqb_rd_ai).or(spu_maaeqb_rd_aiminusj);
  m.at(source, 602, () => spu_maaeqb_a_rd_oprnd_sel.connect(spu_maaeqb_a_rd_oprnd_sel_part_1.and(spu_maaeqb_a_rd_oprnd_sel_part)));
  m.at(source, 604, () => spu_maaeqb_ax_rd_oprnd_sel.connect(spu_maaeqb_a_rd_oprnd_sel_part_1.and(spu_mactl_expop)));
  m.at(source, 607, () => spu_maaeqb_m_rd_oprnd_sel.connect(spu_maaeqb_rd_mj.and(spu_maaeqb_a_rd_oprnd_sel_part)));
  m.at(source, 608, () => spu_maaeqb_me_rd_oprnd_sel.connect(spu_maaeqb_rd_mj.and(spu_mactl_expop)));
  m.at(source, 612, () => spu_maaeqb_n_rd_oprnd_sel.connect(spu_maaeqb_rd_niminusj.and(spu_maaeqb_rd_mj.not()).or(spu_maaeqb_rd_n0)));
  const spu_maaeqb_m_wr_oprnd_sel_part = spu_maaeqb_wr_mi.or(spu_maaeqb_wr_miminuslenminus1);
  m.at(source, 618, () => spu_maaeqb_m_wr_oprnd_sel.connect(spu_maaeqb_m_wr_oprnd_sel_part.and(spu_maaeqb_a_rd_oprnd_sel_part)));
  m.at(source, 620, () => spu_maaeqb_me_wr_oprnd_sel.connect(spu_maaeqb_m_wr_oprnd_sel_part.and(spu_mactl_expop)));
  const spu_maaeqb_m_wr_oprnd2_wen_part = spu_maaeqb_wr_mi_oprnd2_wenbyp.or(spu_maaeqb_wr_miminuslenminus1_oprnd2_wenbyp);
  m.at(source, 625, () => spu_maaeqb_m_wr_oprnd2_wen.connect(spu_maaeqb_m_wr_oprnd2_wen_part.and(spu_maaeqb_a_rd_oprnd_sel_part)));
  m.at(source, 628, () => spu_maaeqb_me_wr_oprnd2_wen.connect(spu_maaeqb_m_wr_oprnd2_wen_part.and(spu_mactl_expop)));
  m.at(source, 635, () => spu_maaeqb_iminus1_ptr_sel.connect(spu_maaeqb_wr_mi));
  m.at(source, 637, () => spu_maaeqb_j_ptr_sel.connect(spu_maaeqb_rd_aj.or(spu_maaeqb_rd_mj)));
  m.at(source, 638, () => spu_maaeqb_iminusj_ptr_sel.connect(spu_maaeqb_rd_aiminusj.or(spu_maaeqb_rd_niminusj).and(spu_maaeqb_rd_aj.or(spu_maaeqb_rd_mj).not())));
  m.at(source, 642, () => spu_maaeqb_iminuslenminus1_sel.connect(spu_maaeqb_wr_miminuslenminus1));
  m.at(source, 645, () => spu_maaeqb_irshft_sel.connect(spu_maaeqb_rd_ai));
  const spu_maaeqb_mul_req_vld_pre_part = nxt_ijloopa_state.or(nxt_jloopn_state).or(nxt_nprime_state).or(nxt_iloopn_state);
  m.at(source, 650, () => spu_maaeqb_mul_req_vld_pre.connect(spu_maaeqb_mul_req_vld_pre_part.or(nxt_iloopa_state)));
  m.at(source, 667, () => spu_maaeqb_mul_areg_shf.connect(cur_accumshft_state));
  m.at(source, 676, () => oprnd2_sel.connect(nxt_jloopa_state.or(nxt_iloopa1_state).or(nxt_jloopm_state)));
  m.at(source, 685, () => spu_maaeqb_oprnd2_wen.connect(oprnd2_sel_q.or(spu_maaeqb_m_wr_oprnd2_wen).or(spu_maaeqb_me_wr_oprnd2_wen)));
  m.at(source, 690, () => spu_maaeqb_oprnd2_bypass.connect(spu_maaeqb_m_wr_oprnd2_wen.or(spu_maaeqb_me_wr_oprnd2_wen)));
  const spu_maaeqb_mul_acc_part = cur_nprime_state.not();
  m.at(source, 696, () => spu_maaeqb_mul_acc.connect(spu_maaeqb_mul_req_vld.and(spu_maaeqb_mul_acc_part)));
  const spu_maaeqb_memrd4op1_part = spu_maaeqb_rd_aiminusj.or(cur_iloopa1_state_dly).or(spu_maaeqb_rd_niminusj);
  m.at(source, 702, () => spu_maaeqb_memrd4op1.connect(spu_maaeqb_memrd4op1_part.or(spu_maaeqb_rd_n0)));
  m.at(source, 720, () => spu_maaeqb_oprnd1_wen.connect(spu_maaeqb_memrd4op1_q));
  idle_state_ff_si.connect(m.lit(0, 1));
  jloopa_state_ff_si.connect(m.lit(0, 1));
  ijloopa_state_ff_si.connect(m.lit(0, 1));
  jloopn_state_ff_si.connect(m.lit(0, 1));
  jloopm_state_ff_si.connect(m.lit(0, 1));
  iloopa1_state_ff_si.connect(m.lit(0, 1));
  iloopa_state_ff_si.connect(m.lit(0, 1));
  nprime_state_ff_si.connect(m.lit(0, 1));
  mwrite_state_ff_si.connect(m.lit(0, 1));
  iloopn_state_ff_si.connect(m.lit(0, 1));
  accumshft_state_ff_si.connect(m.lit(0, 1));
  spu_maaddr_aequb_ff_si.connect(m.lit(0, 1));
  mul_res_ff_din.connect(m.cat(mul_result_c0, mul_result_c1, mul_result_c2, mul_result_c3, mul_result_c4));
  m.at(source, 289, () => mul_result_c5.connect(mul_res_ff_q.bits(0)));
  m.at(source, 289, () => mul_result_c4.connect(mul_res_ff_q.bits(1)));
  m.at(source, 289, () => mul_result_c3.connect(mul_res_ff_q.bits(2)));
  m.at(source, 289, () => mul_result_c2.connect(mul_res_ff_q.bits(3)));
  m.at(source, 289, () => mul_result_c1.connect(mul_res_ff_q.bits(4)));
  mul_res_ff_si.connect(m.lit(0, 5));
  muldone_dly_ff_si.connect(m.lit(0, 1));
  tr2jloopa_frm_accumshft_dly_ff_si.connect(m.lit(0, 1));
  tr2iloopa1_frm_accumshft_dly_ff_si.connect(m.lit(0, 1));
  tr2iloopa1_frm_idle_ff_si.connect(m.lit(0, 1));
  cur_iloopa1_state_dly_ff_si.connect(m.lit(0, 1));
  tr2jloopm_frm_ijloopa_dly_ff_si.connect(m.lit(0, 1));
  tr2jloopm_frm_iloopa_dly_ff_si.connect(m.lit(0, 1));
  tr2nprime_frm_jloopn_dly_ff_si.connect(m.lit(0, 1));
  tr2mwrite_frm_accumshft_ff_si.connect(m.lit(0, 1));
  memwen_dly_ff_si.connect(m.lit(0, 1));
  cur_accumshft_pulse_ff_si.connect(m.lit(0, 1));
  spu_maaeqb_mul_req_vld_ff_si.connect(m.lit(0, 1));
  oprnd2_wen_ff_si.connect(m.lit(0, 1));
  spu_maaeqb_memrd4op1_ff_si.connect(m.lit(0, 1));
  spu_maaeqb_oprnd1_mxsel_0_0.connect(spu_maaeqb_mul_acc_part.and(spu_maaeqb_memrd4op1_q.not()));
  spu_maaeqb_oprnd1_mxsel_1_1.connect(spu_maaeqb_mul_acc_part.and(spu_maaeqb_memrd4op1_q));
  m.at(source, 716, () => spu_maaeqb_oprnd1_mxsel.connect(m.cat(spu_maaeqb_oprnd1_mxsel_1_1, spu_maaeqb_oprnd1_mxsel_0_0)));
}));
