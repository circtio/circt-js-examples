// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_tlu_intctl.v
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
// T1-CPU/tlu/sparc_tlu_intctl.v:45 (fixed configuration)
import { defineModule } from '@circt/circt';
import dffrl_asyncModule from './dffrl_async.mjs';
import sink_45Module from './sink_45.mjs';
import dffr_s_7Module from './dffr_s_7.mjs';
import dff_s_5Module from './dff_s_5.mjs';
import dffe_s_46Module from './dffe_s_46.mjs';
import sparc_ifu_rndrobModule from './sparc_ifu_rndrob.mjs';
import dffr_s_8Module from './dffr_s_8.mjs';

const source = "T1-CPU/tlu/sparc_tlu_intctl.v";
export default defineModule("sparc_tlu_intctl", m => m.at(source, 45, () => {
  const so = m.output("so", 1);
  const int_rst_l = m.output("int_rst_l", 1);
  const tlu_ifu_hwint_i3 = m.output("tlu_ifu_hwint_i3", 4);
  const tlu_ifu_rstthr_i2 = m.output("tlu_ifu_rstthr_i2", 4);
  const tlu_ifu_rstint_i2 = m.output("tlu_ifu_rstint_i2", 1);
  const tlu_ifu_nukeint_i2 = m.output("tlu_ifu_nukeint_i2", 1);
  const tlu_ifu_resumint_i2 = m.output("tlu_ifu_resumint_i2", 1);
  const tlu_ifu_pstate_ie = m.output("tlu_ifu_pstate_ie", 4);
  const int_tlu_longop_done = m.output("int_tlu_longop_done", 4);
  const inc_ind_ld_int_i1 = m.output("inc_ind_ld_int_i1", 4);
  const inc_indr_req_valid = m.output("inc_indr_req_valid", 1);
  const inc_ind_rstthr_i1 = m.output("inc_ind_rstthr_i1", 4);
  const inc_ind_indr_grant = m.output("inc_ind_indr_grant", 4);
  const inc_ind_thr_m = m.output("inc_ind_thr_m", 4);
  const tlu_lsu_int_ld_ill_va_w2 = m.output("tlu_lsu_int_ld_ill_va_w2", 1);
  const inc_indr_req_thrid = m.output("inc_indr_req_thrid", 2);
  const tlu_asi_data_nf_vld_w2 = m.output("tlu_asi_data_nf_vld_w2", 1);
  const tlu_asi_rdata_mxsel_g = m.output("tlu_asi_rdata_mxsel_g", 4);
  const rclk = m.input("rclk", 1);
  const se = m.input("se", 1);
  const sehold = m.input("sehold", 1);
  const si = m.input("si", 1);
  const rst_tri_en = m.input("rst_tri_en", 1);
  const arst_l = m.input("arst_l", 1);
  const grst_l = m.input("grst_l", 1);
  const const_cpuid = m.input("const_cpuid", 4);
  const lsu_tlu_cpx_vld = m.input("lsu_tlu_cpx_vld", 1);
  const lsu_tlu_cpx_req = m.input("lsu_tlu_cpx_req", 4);
  const lsu_tlu_pcxpkt_ack = m.input("lsu_tlu_pcxpkt_ack", 1);
  const tlu_ld_data_vld_g = m.input("tlu_ld_data_vld_g", 1);
  const ind_inc_thrid_i1 = m.input("ind_inc_thrid_i1", 5);
  const ind_inc_type_i1 = m.input("ind_inc_type_i1", 2);
  const tlu_int_asi_vld = m.input("tlu_int_asi_vld", 1);
  const tlu_int_asi_load = m.input("tlu_int_asi_load", 1);
  const tlu_int_asi_store = m.input("tlu_int_asi_store", 1);
  const tlu_int_asi_thrid = m.input("tlu_int_asi_thrid", 2);
  const tlu_int_asi_state = m.input("tlu_int_asi_state", 8);
  const tlu_int_tid_m = m.input("tlu_int_tid_m", 2);
  const tlu_int_pstate_ie = m.input("tlu_int_pstate_ie", 4);
  const int_pending_i2_l = m.input("int_pending_i2_l", 4);
  const tlu_asi_queue_rd_vld_g = m.input("tlu_asi_queue_rd_vld_g", 1);
  const tlu_va_ill_g = m.input("tlu_va_ill_g", 1);

  const inc_ind_asi_inrr = m.wire("inc_ind_asi_inrr", 1);
  const int_tlu_asi_data_vld_g = m.wire("int_tlu_asi_data_vld_g", 1);
  const int_tlu_asi_data_vld_w2 = m.wire("int_tlu_asi_data_vld_w2", 1);
  const int_ld_ill_va_g = m.wire("int_ld_ill_va_g", 1);
  const int_ld_ill_va_w2 = m.wire("int_ld_ill_va_w2", 1);
  const hw_int_i1 = m.wire("hw_int_i1", 1);
  const rst_int_i1 = m.wire("rst_int_i1", 1);
  const nuke_int_i1 = m.wire("nuke_int_i1", 1);
  const resum_int_i1 = m.wire("resum_int_i1", 1);
  const int_thr_i1 = m.wire("int_thr_i1", 4);
  const rstthr_i1 = m.wire("rstthr_i1", 4);
  const asi_thr = m.wire("asi_thr", 4);
  const int_pending_i2 = m.wire("int_pending_i2", 4);
  const asi_write = m.wire("asi_write", 1);
  const asi_read = m.wire("asi_read", 1);
  const asi_invr = m.wire("asi_invr", 1);
  const asi_indr = m.wire("asi_indr", 1);
  const indr_vld = m.wire("indr_vld", 4);
  const indr_rst = m.wire("indr_rst", 4);
  const indr_vld_next = m.wire("indr_vld_next", 4);
  const indr_grant = m.wire("indr_grant", 4);
  const indr_req_vec = m.wire("indr_req_vec", 4);
  const indr_req_valid_disable = m.wire("indr_req_valid_disable", 1);
  const intd_done = m.wire("intd_done", 4);
  const local_rst = m.wire("local_rst", 1);
  const local_rst_l = m.wire("local_rst_l", 1);
  const clk = m.wire("clk", 1);
  const dffrl_local_rst_l_si = m.wire("dffrl_local_rst_l_si", 1);
  const s1_in = m.wire("s1_in", 1);
  const rstint_ff_si = m.wire("rstint_ff_si", 1);
  const nukint_ff_si = m.wire("nukint_ff_si", 1);
  const resint_ff_si = m.wire("resint_ff_si", 1);
  const int_signal_reg_q = m.wire("int_signal_reg_q", 4);
  const int_signal_reg_si = m.wire("int_signal_reg_si", 4);
  const rst_signal_reg_q = m.wire("rst_signal_reg_q", 4);
  const rst_signal_reg_si = m.wire("rst_signal_reg_si", 4);
  const dffr_int_tlu_asi_data_vld_w2_se = m.wire("dffr_int_tlu_asi_data_vld_w2_se", 1);
  const dffr_int_tlu_asi_data_vld_w2_si = m.wire("dffr_int_tlu_asi_data_vld_w2_si", 1);
  const dffr_tlu_lsu_int_ld_ill_va_w2_se = m.wire("dffr_tlu_lsu_int_ld_ill_va_w2_se", 1);
  const dffr_tlu_lsu_int_ld_ill_va_w2_si = m.wire("dffr_tlu_lsu_int_ld_ill_va_w2_si", 1);
  const indr_vld_reg_q = m.wire("indr_vld_reg_q", 4);
  const indr_vld_reg_si = m.wire("indr_vld_reg_si", 4);
  const dffr_indr_req_valid_disable_din = m.wire("dffr_indr_req_valid_disable_din", 1);
  const dffr_indr_req_valid_disable_rst = m.wire("dffr_indr_req_valid_disable_rst", 1);
  const dffr_indr_req_valid_disable_si = m.wire("dffr_indr_req_valid_disable_si", 1);
  const dffe_indr_req_vec_en = m.wire("dffe_indr_req_vec_en", 1);
  const dffe_indr_req_vec_q = m.wire("dffe_indr_req_vec_q", 4);
  const dffe_indr_req_vec_si = m.wire("dffe_indr_req_vec_si", 4);
  const indr_sched_grant_vec = m.wire("indr_sched_grant_vec", 4);
  const intd_reg_q = m.wire("intd_reg_q", 4);
  const intd_reg_si = m.wire("intd_reg_si", 4);
  const int_thr_i1_0_0 = m.wire("int_thr_i1_0_0", 1);
  const int_thr_i1_1_1 = m.wire("int_thr_i1_1_1", 1);
  const int_thr_i1_2_2 = m.wire("int_thr_i1_2_2", 1);
  const int_thr_i1_3_3 = m.wire("int_thr_i1_3_3", 1);
  const inc_ind_thr_m_0_0 = m.wire("inc_ind_thr_m_0_0", 1);
  const inc_ind_thr_m_1_1 = m.wire("inc_ind_thr_m_1_1", 1);
  const inc_ind_thr_m_2_2 = m.wire("inc_ind_thr_m_2_2", 1);
  const inc_ind_thr_m_3_3 = m.wire("inc_ind_thr_m_3_3", 1);
  const asi_thr_0_0 = m.wire("asi_thr_0_0", 1);
  const asi_thr_1_1 = m.wire("asi_thr_1_1", 1);
  const asi_thr_2_2 = m.wire("asi_thr_2_2", 1);
  const asi_thr_3_3 = m.wire("asi_thr_3_3", 1);
  const tlu_asi_rdata_mxsel_g_0_0 = m.wire("tlu_asi_rdata_mxsel_g_0_0", 1);
  const tlu_asi_rdata_mxsel_g_1_1 = m.wire("tlu_asi_rdata_mxsel_g_1_1", 1);
  const tlu_asi_rdata_mxsel_g_2_2 = m.wire("tlu_asi_rdata_mxsel_g_2_2", 1);
  const tlu_asi_rdata_mxsel_g_3_3 = m.wire("tlu_asi_rdata_mxsel_g_3_3", 1);
  const indr_vld_next_0_0 = m.wire("indr_vld_next_0_0", 1);
  const indr_vld_next_1_1 = m.wire("indr_vld_next_1_1", 1);
  const indr_vld_next_2_2 = m.wire("indr_vld_next_2_2", 1);
  const indr_vld_next_3_3 = m.wire("indr_vld_next_3_3", 1);
  const inc_ind_indr_grant_0_0 = m.wire("inc_ind_indr_grant_0_0", 1);
  const inc_ind_indr_grant_1_1 = m.wire("inc_ind_indr_grant_1_1", 1);
  const inc_ind_indr_grant_2_2 = m.wire("inc_ind_indr_grant_2_2", 1);
  const inc_ind_indr_grant_3_3 = m.wire("inc_ind_indr_grant_3_3", 1);
  const inc_indr_req_thrid_0_0 = m.wire("inc_indr_req_thrid_0_0", 1);
  const inc_indr_req_thrid_1_1 = m.wire("inc_indr_req_thrid_1_1", 1);

  const dffrl_local_rst_l = m.instance("dffrl_local_rst_l", dffrl_asyncModule, { SIZE: 1 });
  dffrl_local_rst_l.field("din").connect(grst_l);
  dffrl_local_rst_l.field("clk").connect(clk);
  dffrl_local_rst_l.field("rst_l").connect(arst_l);
  local_rst_l.connect(dffrl_local_rst_l.field("q"));
  dffrl_local_rst_l.field("se").connect(se);
  dffrl_local_rst_l.field("si").connect(dffrl_local_rst_l_si);

  const s1 = m.instance("s1", sink_45Module, { SIZE: 1 });
  s1.field("in").connect(s1_in);

  const rstint_ff = m.instance("rstint_ff", dffr_s_7Module, { SIZE: 1 });
  rstint_ff.field("din").connect(rst_int_i1);
  rstint_ff.field("clk").connect(clk);
  rstint_ff.field("rst").connect(local_rst);
  tlu_ifu_rstint_i2.connect(rstint_ff.field("q"));
  rstint_ff.field("se").connect(se);
  rstint_ff.field("si").connect(rstint_ff_si);

  const nukint_ff = m.instance("nukint_ff", dffr_s_7Module, { SIZE: 1 });
  nukint_ff.field("din").connect(nuke_int_i1);
  nukint_ff.field("clk").connect(clk);
  nukint_ff.field("rst").connect(local_rst);
  tlu_ifu_nukeint_i2.connect(nukint_ff.field("q"));
  nukint_ff.field("se").connect(se);
  nukint_ff.field("si").connect(nukint_ff_si);

  const resint_ff = m.instance("resint_ff", dffr_s_7Module, { SIZE: 1 });
  resint_ff.field("din").connect(resum_int_i1);
  resint_ff.field("clk").connect(clk);
  resint_ff.field("rst").connect(local_rst);
  tlu_ifu_resumint_i2.connect(resint_ff.field("q"));
  resint_ff.field("se").connect(se);
  resint_ff.field("si").connect(resint_ff_si);

  const int_signal_reg = m.instance("int_signal_reg", dff_s_5Module, { SIZE: 4 });
  int_signal_reg.field("din").connect(int_pending_i2);
  int_signal_reg.field("clk").connect(clk);
  int_signal_reg_q.connect(int_signal_reg.field("q"));
  int_signal_reg.field("se").connect(se);
  int_signal_reg.field("si").connect(int_signal_reg_si);

  const rst_signal_reg = m.instance("rst_signal_reg", dff_s_5Module, { SIZE: 4 });
  rst_signal_reg.field("din").connect(rstthr_i1);
  rst_signal_reg.field("clk").connect(clk);
  rst_signal_reg_q.connect(rst_signal_reg.field("q"));
  rst_signal_reg.field("se").connect(se);
  rst_signal_reg.field("si").connect(rst_signal_reg_si);

  const dffr_int_tlu_asi_data_vld_w2 = m.instance("dffr_int_tlu_asi_data_vld_w2", dffr_s_7Module, { SIZE: 1 });
  dffr_int_tlu_asi_data_vld_w2.field("din").connect(int_tlu_asi_data_vld_g);
  dffr_int_tlu_asi_data_vld_w2.field("clk").connect(clk);
  dffr_int_tlu_asi_data_vld_w2.field("rst").connect(local_rst);
  int_tlu_asi_data_vld_w2.connect(dffr_int_tlu_asi_data_vld_w2.field("q"));
  dffr_int_tlu_asi_data_vld_w2.field("se").connect(dffr_int_tlu_asi_data_vld_w2_se);
  dffr_int_tlu_asi_data_vld_w2.field("si").connect(dffr_int_tlu_asi_data_vld_w2_si);

  const dffr_tlu_lsu_int_ld_ill_va_w2 = m.instance("dffr_tlu_lsu_int_ld_ill_va_w2", dffr_s_7Module, { SIZE: 1 });
  dffr_tlu_lsu_int_ld_ill_va_w2.field("din").connect(int_ld_ill_va_g);
  dffr_tlu_lsu_int_ld_ill_va_w2.field("clk").connect(clk);
  dffr_tlu_lsu_int_ld_ill_va_w2.field("rst").connect(local_rst);
  int_ld_ill_va_w2.connect(dffr_tlu_lsu_int_ld_ill_va_w2.field("q"));
  dffr_tlu_lsu_int_ld_ill_va_w2.field("se").connect(dffr_tlu_lsu_int_ld_ill_va_w2_se);
  dffr_tlu_lsu_int_ld_ill_va_w2.field("si").connect(dffr_tlu_lsu_int_ld_ill_va_w2_si);

  const indr_vld_reg = m.instance("indr_vld_reg", dff_s_5Module, { SIZE: 4 });
  indr_vld_reg.field("din").connect(indr_vld_next);
  indr_vld_reg.field("clk").connect(clk);
  indr_vld_reg_q.connect(indr_vld_reg.field("q"));
  indr_vld_reg.field("se").connect(se);
  indr_vld_reg.field("si").connect(indr_vld_reg_si);

  const dffr_indr_req_valid_disable = m.instance("dffr_indr_req_valid_disable", dffr_s_7Module, { SIZE: 1 });
  dffr_indr_req_valid_disable.field("din").connect(dffr_indr_req_valid_disable_din);
  dffr_indr_req_valid_disable.field("clk").connect(clk);
  dffr_indr_req_valid_disable.field("rst").connect(dffr_indr_req_valid_disable_rst);
  indr_req_valid_disable.connect(dffr_indr_req_valid_disable.field("q"));
  dffr_indr_req_valid_disable.field("se").connect(se);
  dffr_indr_req_valid_disable.field("si").connect(dffr_indr_req_valid_disable_si);

  const dffe_indr_req_vec = m.instance("dffe_indr_req_vec", dffe_s_46Module, { SIZE: 4 });
  dffe_indr_req_vec.field("din").connect(indr_vld_next);
  dffe_indr_req_vec.field("en").connect(dffe_indr_req_vec_en);
  dffe_indr_req_vec.field("clk").connect(clk);
  dffe_indr_req_vec_q.connect(dffe_indr_req_vec.field("q"));
  dffe_indr_req_vec.field("se").connect(se);
  dffe_indr_req_vec.field("si").connect(dffe_indr_req_vec_si);

  const indr_sched = m.instance("indr_sched", sparc_ifu_rndrobModule);
  indr_sched_grant_vec.connect(indr_sched.field("grant_vec"));
  indr_sched.field("clk").connect(clk);
  indr_sched.field("reset").connect(local_rst);
  indr_sched.field("se").connect(se);
  indr_sched.field("si").connect(si);
  indr_sched.field("req_vec").connect(indr_req_vec);
  indr_sched.field("advance").connect(lsu_tlu_pcxpkt_ack);
  indr_sched.field("rst_tri_enable").connect(rst_tri_en);

  const intd_reg = m.instance("intd_reg", dffr_s_8Module, { SIZE: 4 });
  intd_reg.field("din").connect(intd_done);
  intd_reg.field("clk").connect(clk);
  intd_reg.field("rst").connect(local_rst);
  intd_reg_q.connect(intd_reg.field("q"));
  intd_reg.field("se").connect(se);
  intd_reg.field("si").connect(intd_reg_si);

  m.at(source, 213, () => local_rst.connect(local_rst_l.not()));
  m.at(source, 214, () => int_rst_l.connect(local_rst_l));
  m.at(source, 217, () => clk.connect(rclk));
  m.at(source, 224, () => tlu_ifu_pstate_ie.connect(tlu_int_pstate_ie));
  const hw_int_i1_part = ind_inc_type_i1.bits(0);
  const hw_int_i1_part_1 = hw_int_i1_part.not();
  const hw_int_i1_part_2 = ind_inc_type_i1.bits(1);
  const hw_int_i1_part_3 = hw_int_i1_part_2.not();
  const hw_int_i1_part_4 = lsu_tlu_cpx_vld.and(lsu_tlu_cpx_req.eq(m.lit(7, 4))).and(ind_inc_thrid_i1.bits(4, 2).eq(const_cpuid.bits(2, 0)));
  m.at(source, 230, () => hw_int_i1.connect(m.mux(hw_int_i1_part_4, hw_int_i1_part_3.and(hw_int_i1_part_1), m.lit(0, 1))));
  m.at(source, 239, () => rst_int_i1.connect(m.mux(hw_int_i1_part_4, hw_int_i1_part_3.and(hw_int_i1_part), m.lit(0, 1))));
  m.at(source, 248, () => nuke_int_i1.connect(m.mux(hw_int_i1_part_4, hw_int_i1_part_2.and(hw_int_i1_part_1), m.lit(0, 1))));
  m.at(source, 257, () => resum_int_i1.connect(m.mux(hw_int_i1_part_4, hw_int_i1_part_2.and(hw_int_i1_part), m.lit(0, 1))));
  m.at(source, 297, () => inc_ind_ld_int_i1.connect(m.cat(...Array(4).fill(hw_int_i1)).and(int_thr_i1)));
  m.at(source, 298, () => inc_ind_rstthr_i1.connect(m.cat(...Array(4).fill(rst_int_i1)).and(int_thr_i1)));
  const rstthr_i1_part = m.cat(...Array(4).fill(rst_int_i1.or(nuke_int_i1).or(resum_int_i1)));
  m.at(source, 299, () => rstthr_i1.connect(rstthr_i1_part.and(int_thr_i1)));
  m.at(source, 323, () => int_pending_i2.connect(int_pending_i2_l.not()));
  m.at(source, 366, () => asi_write.connect(tlu_int_asi_vld.and(tlu_int_asi_store)));
  m.at(source, 367, () => asi_read.connect(tlu_int_asi_vld.and(tlu_int_asi_load)));
  const inc_ind_asi_inrr_part = tlu_int_asi_state.bits(0);
  const inc_ind_asi_inrr_part_1 = inc_ind_asi_inrr_part.not();
  const inc_ind_asi_inrr_part_2 = tlu_int_asi_state.bits(1);
  const inc_ind_asi_inrr_part_3 = tlu_int_asi_state.bits(2);
  const inc_ind_asi_inrr_part_4 = tlu_int_asi_state.bits(7).not().and(tlu_int_asi_state.bits(6)).and(tlu_int_asi_state.bits(5));
  const inc_ind_asi_inrr_part_5 = inc_ind_asi_inrr_part_4.and(tlu_int_asi_state.bits(4)).and(tlu_int_asi_state.bits(3).not());
  const inc_ind_asi_inrr_part_6 = inc_ind_asi_inrr_part_5.and(inc_ind_asi_inrr_part_3.not()).and(inc_ind_asi_inrr_part_2);
  m.at(source, 371, () => inc_ind_asi_inrr.connect(inc_ind_asi_inrr_part_6.and(inc_ind_asi_inrr_part_1)));
  const asi_invr_part = inc_ind_asi_inrr_part_5.and(inc_ind_asi_inrr_part_3).and(inc_ind_asi_inrr_part_2.not());
  m.at(source, 383, () => asi_invr.connect(asi_invr_part.and(inc_ind_asi_inrr_part_1)));
  m.at(source, 394, () => asi_indr.connect(inc_ind_asi_inrr_part_6.and(inc_ind_asi_inrr_part)));
  m.at(source, 427, () => int_tlu_asi_data_vld_g.connect(asi_invr.or(inc_ind_asi_inrr).and(asi_read).or(tlu_ld_data_vld_g)));
  m.at(source, 445, () => tlu_asi_data_nf_vld_w2.connect(int_tlu_asi_data_vld_w2));
  m.at(source, 455, () => int_ld_ill_va_g.connect(tlu_va_ill_g));
  m.at(source, 468, () => tlu_lsu_int_ld_ill_va_w2.connect(int_ld_ill_va_w2));
  const indr_rst_part = m.cat(...Array(4).fill(lsu_tlu_pcxpkt_ack));
  m.at(source, 567, () => indr_rst.connect(m.cat(...Array(4).fill(local_rst)).or(indr_grant.and(indr_rst_part))));
  m.at(source, 569, () => intd_done.connect(indr_grant.and(indr_vld).and(indr_rst_part)));
  m.at(source, 584, () => inc_indr_req_valid.connect(indr_req_valid_disable));
  dffrl_local_rst_l_si.connect(m.lit(0, 1));
  s1_in.connect(const_cpuid.bits(3));
  rstint_ff_si.connect(m.lit(0, 1));
  nukint_ff_si.connect(m.lit(0, 1));
  resint_ff_si.connect(m.lit(0, 1));
  m.at(source, 337, () => tlu_ifu_hwint_i3.connect(int_signal_reg_q));
  int_signal_reg_si.connect(m.lit(0, 4));
  m.at(source, 342, () => tlu_ifu_rstthr_i2.connect(rst_signal_reg_q));
  rst_signal_reg_si.connect(m.lit(0, 4));
  dffr_int_tlu_asi_data_vld_w2_se.connect(m.lit(0, 1));
  dffr_int_tlu_asi_data_vld_w2_si.connect(m.lit(0, 1));
  dffr_tlu_lsu_int_ld_ill_va_w2_se.connect(m.lit(0, 1));
  dffr_tlu_lsu_int_ld_ill_va_w2_si.connect(m.lit(0, 1));
  m.at(source, 520, () => indr_vld.connect(indr_vld_reg_q));
  indr_vld_reg_si.connect(m.lit(0, 4));
  dffr_indr_req_valid_disable_din.connect(indr_vld.orR());
  dffr_indr_req_valid_disable_rst.connect(local_rst.or(lsu_tlu_pcxpkt_ack));
  dffr_indr_req_valid_disable_si.connect(m.lit(0, 1));
  dffe_indr_req_vec_en.connect(indr_req_valid_disable.not());
  m.at(source, 536, () => indr_req_vec.connect(dffe_indr_req_vec_q));
  dffe_indr_req_vec_si.connect(m.lit(0, 4));
  m.at(source, 553, () => indr_grant.connect(indr_sched_grant_vec));
  m.at(source, 574, () => int_tlu_longop_done.connect(intd_reg_q));
  intd_reg_si.connect(m.lit(0, 4));
  const int_thr_i1_0_0_part = ind_inc_thrid_i1.bits(0);
  const int_thr_i1_0_0_part_1 = int_thr_i1_0_0_part.not();
  const int_thr_i1_0_0_part_2 = ind_inc_thrid_i1.bits(1);
  const int_thr_i1_0_0_part_3 = int_thr_i1_0_0_part_2.not();
  int_thr_i1_0_0.connect(int_thr_i1_0_0_part_3.and(int_thr_i1_0_0_part_1));
  int_thr_i1_1_1.connect(int_thr_i1_0_0_part_3.and(int_thr_i1_0_0_part));
  int_thr_i1_2_2.connect(int_thr_i1_0_0_part_2.and(int_thr_i1_0_0_part_1));
  int_thr_i1_3_3.connect(int_thr_i1_0_0_part_2.and(int_thr_i1_0_0_part));
  m.at(source, 295, () => int_thr_i1.connect(m.cat(int_thr_i1_3_3, int_thr_i1_2_2, int_thr_i1_1_1, int_thr_i1_0_0)));
  const inc_ind_thr_m_0_0_part = tlu_int_tid_m.bits(0);
  const inc_ind_thr_m_0_0_part_1 = inc_ind_thr_m_0_0_part.not();
  const inc_ind_thr_m_0_0_part_2 = tlu_int_tid_m.bits(1);
  const inc_ind_thr_m_0_0_part_3 = inc_ind_thr_m_0_0_part_2.not();
  inc_ind_thr_m_0_0.connect(inc_ind_thr_m_0_0_part_3.and(inc_ind_thr_m_0_0_part_1));
  inc_ind_thr_m_1_1.connect(inc_ind_thr_m_0_0_part_3.and(inc_ind_thr_m_0_0_part));
  inc_ind_thr_m_2_2.connect(inc_ind_thr_m_0_0_part_2.and(inc_ind_thr_m_0_0_part_1));
  inc_ind_thr_m_3_3.connect(inc_ind_thr_m_0_0_part_2.and(inc_ind_thr_m_0_0_part));
  m.at(source, 314, () => inc_ind_thr_m.connect(m.cat(inc_ind_thr_m_3_3, inc_ind_thr_m_2_2, inc_ind_thr_m_1_1, inc_ind_thr_m_0_0)));
  const asi_thr_0_0_part = tlu_int_asi_thrid.bits(0);
  const asi_thr_0_0_part_1 = asi_thr_0_0_part.not();
  const asi_thr_0_0_part_2 = tlu_int_asi_thrid.bits(1);
  const asi_thr_0_0_part_3 = asi_thr_0_0_part_2.not();
  asi_thr_0_0.connect(asi_thr_0_0_part_3.and(asi_thr_0_0_part_1));
  asi_thr_1_1.connect(asi_thr_0_0_part_3.and(asi_thr_0_0_part));
  asi_thr_2_2.connect(asi_thr_0_0_part_2.and(asi_thr_0_0_part_1));
  asi_thr_3_3.connect(asi_thr_0_0_part_2.and(asi_thr_0_0_part));
  m.at(source, 359, () => asi_thr.connect(m.cat(asi_thr_3_3, asi_thr_2_2, asi_thr_1_1, asi_thr_0_0)));
  tlu_asi_rdata_mxsel_g_0_0.connect(asi_invr.and(rst_tri_en.or(sehold).not()));
  const tlu_asi_rdata_mxsel_g_1_1_part = rst_tri_en.or(asi_invr).or(sehold);
  tlu_asi_rdata_mxsel_g_1_1.connect(inc_ind_asi_inrr.and(tlu_asi_rdata_mxsel_g_1_1_part.not()));
  const tlu_asi_rdata_mxsel_g_2_2_part = m.cat(tlu_asi_rdata_mxsel_g_1_1, tlu_asi_rdata_mxsel_g_0_0).orR();
  tlu_asi_rdata_mxsel_g_2_2.connect(tlu_asi_rdata_mxsel_g_2_2_part.or(tlu_asi_rdata_mxsel_g_3_3).not());
  tlu_asi_rdata_mxsel_g_3_3.connect(tlu_asi_queue_rd_vld_g.and(tlu_asi_rdata_mxsel_g_1_1_part.or(inc_ind_asi_inrr).not()));
  m.at(source, 423, () => tlu_asi_rdata_mxsel_g.connect(m.cat(
    tlu_asi_rdata_mxsel_g_3_3, tlu_asi_rdata_mxsel_g_2_2, tlu_asi_rdata_mxsel_g_1_1,
    tlu_asi_rdata_mxsel_g_0_0
  )));
  const indr_vld_next_0_0_part = asi_indr.and(asi_write);
  indr_vld_next_0_0.connect(indr_vld_next_0_0_part.and(asi_thr_0_0).or(indr_vld.bits(0).and(indr_rst.bits(0).not())));
  indr_vld_next_1_1.connect(indr_vld_next_0_0_part.and(asi_thr_1_1).or(indr_vld.bits(1).and(indr_rst.bits(1).not())));
  indr_vld_next_2_2.connect(indr_vld_next_0_0_part.and(asi_thr_2_2).or(indr_vld.bits(2).and(indr_rst.bits(2).not())));
  indr_vld_next_3_3.connect(indr_vld_next_0_0_part.and(asi_thr_3_3).or(indr_vld.bits(3).and(indr_rst.bits(3).not())));
  m.at(source, 515, () => indr_vld_next.connect(m.cat(indr_vld_next_3_3, indr_vld_next_2_2, indr_vld_next_1_1, indr_vld_next_0_0)));
  const inc_ind_indr_grant_0_0_part = m.cat(inc_ind_indr_grant_3_3, inc_ind_indr_grant_2_2, inc_ind_indr_grant_1_1);
  inc_ind_indr_grant_0_0.connect(inc_ind_indr_grant_0_0_part.orR().not());
  const inc_ind_indr_grant_1_1_part = indr_grant.bits(1);
  inc_ind_indr_grant_1_1.connect(inc_ind_indr_grant_1_1_part);
  const inc_ind_indr_grant_2_2_part = indr_grant.bits(2);
  inc_ind_indr_grant_2_2.connect(inc_ind_indr_grant_2_2_part.and(inc_ind_indr_grant_1_1_part.not()));
  const inc_ind_indr_grant_3_3_part = m.cat(inc_ind_indr_grant_2_2, inc_ind_indr_grant_1_1).orR().not();
  const inc_ind_indr_grant_3_3_part_1 = indr_grant.bits(3);
  inc_ind_indr_grant_3_3.connect(inc_ind_indr_grant_3_3_part_1.and(inc_ind_indr_grant_3_3_part));
  m.at(source, 564, () => inc_ind_indr_grant.connect(m.cat(
    inc_ind_indr_grant_3_3, inc_ind_indr_grant_2_2, inc_ind_indr_grant_1_1,
    inc_ind_indr_grant_0_0
  )));
  inc_indr_req_thrid_0_0.connect(inc_ind_indr_grant_3_3_part_1.or(inc_ind_indr_grant_1_1_part));
  inc_indr_req_thrid_1_1.connect(inc_ind_indr_grant_3_3_part_1.or(inc_ind_indr_grant_2_2_part));
  m.at(source, 586, () => inc_indr_req_thrid.connect(m.cat(inc_indr_req_thrid_1_1, inc_indr_req_thrid_0_0)));
  so.connect(m.lit(0, 1));
}));
