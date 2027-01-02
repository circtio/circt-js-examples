// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: spu_mast.v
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
// T1-CPU/spu/spu_mast.v:27 (fixed configuration)
import { defineModule } from '@circt/circt';
import dff_sModule from './dff_s.mjs';
import dffre_sModule from './dffre_s.mjs';
import dffr_s_7Module from './dffr_s_7.mjs';
import dff_s_4Module from './dff_s_4.mjs';
import dffre_s_80Module from './dffre_s_80.mjs';

const source = "T1-CPU/spu/spu_mast.v";
export default defineModule("spu_mast", m => m.at(source, 27, () => {
  const spu_mast_maaddr_addrinc = m.output("spu_mast_maaddr_addrinc", 1);
  const spu_mast_memren = m.output("spu_mast_memren", 1);
  const spu_mast_stbuf_wen = m.output("spu_mast_stbuf_wen", 1);
  const spu_mast_mpa_addrinc = m.output("spu_mast_mpa_addrinc", 1);
  const spu_mast_streq = m.output("spu_mast_streq", 1);
  const spu_mast_done_set = m.output("spu_mast_done_set", 1);
  const spu_mactl_iss_pulse_dly = m.input("spu_mactl_iss_pulse_dly", 1);
  const mactl_stop = m.input("mactl_stop", 1);
  const streq_ack = m.input("streq_ack", 1);
  const len_neqz = m.input("len_neqz", 1);
  const spu_wen_allma_stacks_ok = m.input("spu_wen_allma_stacks_ok", 1);
  const spu_mactl_perr_set = m.input("spu_mactl_perr_set", 1);
  const spu_mactl_stxa_force_abort = m.input("spu_mactl_stxa_force_abort", 1);
  const se = m.input("se", 1);
  const reset = m.input("reset", 1);
  const rclk = m.input("rclk", 1);

  const spu_mast_st_done = m.wire("spu_mast_st_done", 1);
  const tr2rdmem_frm_wait4stdrain = m.wire("tr2rdmem_frm_wait4stdrain", 1);
  const ok_to_signal_cmplt = m.wire("ok_to_signal_cmplt", 1);
  const start_set = m.wire("start_set", 1);
  const spu_mast_allow_rdmem = m.wire("spu_mast_allow_rdmem", 1);
  const rd_cntr_add = m.wire("rd_cntr_add", 2);
  const rd_cntr_q = m.wire("rd_cntr_q", 2);
  const tr2laststreq_frm_wait4stdrain = m.wire("tr2laststreq_frm_wait4stdrain", 1);
  const local_kill_abort = m.wire("local_kill_abort", 1);
  const streq_ack_dly = m.wire("streq_ack_dly", 1);
  const spu_mast_done_wen = m.wire("spu_mast_done_wen", 1);
  const spu_mast_done_rst = m.wire("spu_mast_done_rst", 1);
  const spu_mast_done_set_q = m.wire("spu_mast_done_set_q", 1);
  const spu_mast_done_wen_dly = m.wire("spu_mast_done_wen_dly", 1);
  const spu_mast_done_set_stack = m.wire("spu_mast_done_set_stack", 1);
  const state_reset = m.wire("state_reset", 1);
  const nxt_idle_state = m.wire("nxt_idle_state", 1);
  const cur_idle_state = m.wire("cur_idle_state", 1);
  const nxt_rdmem_state = m.wire("nxt_rdmem_state", 1);
  const cur_rdmem_state = m.wire("cur_rdmem_state", 1);
  const nxt_wait4stdrain_state = m.wire("nxt_wait4stdrain_state", 1);
  const cur_wait4stdrain_state = m.wire("cur_wait4stdrain_state", 1);
  const nxt_laststreq_state = m.wire("nxt_laststreq_state", 1);
  const cur_laststreq_state = m.wire("cur_laststreq_state", 1);
  const start_stop = m.wire("start_stop", 1);
  const tr2rdmem_frm_idle = m.wire("tr2rdmem_frm_idle", 1);
  const dly_tr2rdmem_frm_idle = m.wire("dly_tr2rdmem_frm_idle", 1);
  const tr2laststreq_frm_wait4stdrain_dly = m.wire("tr2laststreq_frm_wait4stdrain_dly", 1);
  const cur_rdmem_state_dly = m.wire("cur_rdmem_state_dly", 1);
  const cur_rdmem_state_dly2 = m.wire("cur_rdmem_state_dly2", 1);
  const cur_rdmem_state_dly3 = m.wire("cur_rdmem_state_dly3", 1);
  const tr2rdmem_frm_wait4stdrain_dly = m.wire("tr2rdmem_frm_wait4stdrain_dly", 1);
  const tr2rdmem_frm_wait4stdrain_dly2 = m.wire("tr2rdmem_frm_wait4stdrain_dly2", 1);
  const rd_cntr_en = m.wire("rd_cntr_en", 1);
  const rd_cntr_rst = m.wire("rd_cntr_rst", 1);
  const streq_ack_ff_si = m.wire("streq_ack_ff_si", 1);
  const spu_mast_done_ff_din = m.wire("spu_mast_done_ff_din", 1);
  const spu_mast_done_ff_si = m.wire("spu_mast_done_ff_si", 1);
  const spu_mast_done_wen_ff_si = m.wire("spu_mast_done_wen_ff_si", 1);
  const spu_mast_done_stack_ff_din = m.wire("spu_mast_done_stack_ff_din", 1);
  const spu_mast_done_stack_ff_si = m.wire("spu_mast_done_stack_ff_si", 1);
  const idle_state_ff_si = m.wire("idle_state_ff_si", 1);
  const rdmem_state_ff_si = m.wire("rdmem_state_ff_si", 1);
  const wait4stdrain_state_ff_si = m.wire("wait4stdrain_state_ff_si", 1);
  const laststreq_state_ff_si = m.wire("laststreq_state_ff_si", 1);
  const dly_tr2rdmem_frm_idle_ff_si = m.wire("dly_tr2rdmem_frm_idle_ff_si", 1);
  const tr2laststreq_frm_wait4stdrain_ff_si = m.wire("tr2laststreq_frm_wait4stdrain_ff_si", 1);
  const cur_rdmem_state_ff_si = m.wire("cur_rdmem_state_ff_si", 1);
  const cur_rdmem_state_dly_ff_din = m.wire("cur_rdmem_state_dly_ff_din", 2);
  const cur_rdmem_state_dly_ff_q = m.wire("cur_rdmem_state_dly_ff_q", 2);
  const cur_rdmem_state_dly_ff_si = m.wire("cur_rdmem_state_dly_ff_si", 2);
  const tr2rdmem_frm_wait4stdrain_ff_si = m.wire("tr2rdmem_frm_wait4stdrain_ff_si", 1);
  const tr2rdmem_frm_wait4stdrain_dly_ff_si = m.wire("tr2rdmem_frm_wait4stdrain_dly_ff_si", 1);
  const rd_cntr_ff_q = m.wire("rd_cntr_ff_q", 2);
  const rd_cntr_ff_si = m.wire("rd_cntr_ff_si", 2);
  const start_stop_ff_din = m.wire("start_stop_ff_din", 1);
  const start_stop_ff_rst = m.wire("start_stop_ff_rst", 1);
  const start_stop_ff_si = m.wire("start_stop_ff_si", 1);

  const streq_ack_ff = m.instance("streq_ack_ff", dff_sModule, { SIZE: 1 });
  streq_ack_ff.field("din").connect(streq_ack);
  streq_ack_ff.field("clk").connect(rclk);
  streq_ack_dly.connect(streq_ack_ff.field("q"));
  streq_ack_ff.field("se").connect(se);
  streq_ack_ff.field("si").connect(streq_ack_ff_si);

  const spu_mast_done_ff = m.instance("spu_mast_done_ff", dffre_sModule, { SIZE: 1 });
  spu_mast_done_ff.field("din").connect(spu_mast_done_ff_din);
  spu_mast_done_ff.field("rst").connect(spu_mast_done_rst);
  spu_mast_done_ff.field("en").connect(spu_mast_done_wen);
  spu_mast_done_ff.field("clk").connect(rclk);
  spu_mast_done_set_q.connect(spu_mast_done_ff.field("q"));
  spu_mast_done_ff.field("se").connect(se);
  spu_mast_done_ff.field("si").connect(spu_mast_done_ff_si);

  const spu_mast_done_wen_ff = m.instance("spu_mast_done_wen_ff", dff_sModule, { SIZE: 1 });
  spu_mast_done_wen_ff.field("din").connect(spu_mast_done_wen);
  spu_mast_done_wen_ff.field("clk").connect(rclk);
  spu_mast_done_wen_dly.connect(spu_mast_done_wen_ff.field("q"));
  spu_mast_done_wen_ff.field("se").connect(se);
  spu_mast_done_wen_ff.field("si").connect(spu_mast_done_wen_ff_si);

  const spu_mast_done_stack_ff = m.instance("spu_mast_done_stack_ff", dffre_sModule, { SIZE: 1 });
  spu_mast_done_stack_ff.field("din").connect(spu_mast_done_stack_ff_din);
  spu_mast_done_stack_ff.field("rst").connect(spu_mast_done_rst);
  spu_mast_done_stack_ff.field("en").connect(spu_mast_done_wen_dly);
  spu_mast_done_stack_ff.field("clk").connect(rclk);
  spu_mast_done_set_stack.connect(spu_mast_done_stack_ff.field("q"));
  spu_mast_done_stack_ff.field("se").connect(se);
  spu_mast_done_stack_ff.field("si").connect(spu_mast_done_stack_ff_si);

  const idle_state_ff = m.instance("idle_state_ff", dff_sModule, { SIZE: 1 });
  idle_state_ff.field("din").connect(nxt_idle_state);
  idle_state_ff.field("clk").connect(rclk);
  cur_idle_state.connect(idle_state_ff.field("q"));
  idle_state_ff.field("se").connect(se);
  idle_state_ff.field("si").connect(idle_state_ff_si);

  const rdmem_state_ff = m.instance("rdmem_state_ff", dffr_s_7Module, { SIZE: 1 });
  rdmem_state_ff.field("din").connect(nxt_rdmem_state);
  rdmem_state_ff.field("clk").connect(rclk);
  rdmem_state_ff.field("rst").connect(state_reset);
  cur_rdmem_state.connect(rdmem_state_ff.field("q"));
  rdmem_state_ff.field("se").connect(se);
  rdmem_state_ff.field("si").connect(rdmem_state_ff_si);

  const wait4stdrain_state_ff = m.instance("wait4stdrain_state_ff", dffr_s_7Module, { SIZE: 1 });
  wait4stdrain_state_ff.field("din").connect(nxt_wait4stdrain_state);
  wait4stdrain_state_ff.field("clk").connect(rclk);
  wait4stdrain_state_ff.field("rst").connect(state_reset);
  cur_wait4stdrain_state.connect(wait4stdrain_state_ff.field("q"));
  wait4stdrain_state_ff.field("se").connect(se);
  wait4stdrain_state_ff.field("si").connect(wait4stdrain_state_ff_si);

  const laststreq_state_ff = m.instance("laststreq_state_ff", dffr_s_7Module, { SIZE: 1 });
  laststreq_state_ff.field("din").connect(nxt_laststreq_state);
  laststreq_state_ff.field("clk").connect(rclk);
  laststreq_state_ff.field("rst").connect(state_reset);
  cur_laststreq_state.connect(laststreq_state_ff.field("q"));
  laststreq_state_ff.field("se").connect(se);
  laststreq_state_ff.field("si").connect(laststreq_state_ff_si);

  const dly_tr2rdmem_frm_idle_ff = m.instance("dly_tr2rdmem_frm_idle_ff", dff_sModule, { SIZE: 1 });
  dly_tr2rdmem_frm_idle_ff.field("din").connect(tr2rdmem_frm_idle);
  dly_tr2rdmem_frm_idle_ff.field("clk").connect(rclk);
  dly_tr2rdmem_frm_idle.connect(dly_tr2rdmem_frm_idle_ff.field("q"));
  dly_tr2rdmem_frm_idle_ff.field("se").connect(se);
  dly_tr2rdmem_frm_idle_ff.field("si").connect(dly_tr2rdmem_frm_idle_ff_si);

  const tr2laststreq_frm_wait4stdrain_ff = m.instance("tr2laststreq_frm_wait4stdrain_ff", dff_sModule, { SIZE: 1 });
  tr2laststreq_frm_wait4stdrain_ff.field("din").connect(tr2laststreq_frm_wait4stdrain);
  tr2laststreq_frm_wait4stdrain_ff.field("clk").connect(rclk);
  tr2laststreq_frm_wait4stdrain_dly.connect(tr2laststreq_frm_wait4stdrain_ff.field("q"));
  tr2laststreq_frm_wait4stdrain_ff.field("se").connect(se);
  tr2laststreq_frm_wait4stdrain_ff.field("si").connect(tr2laststreq_frm_wait4stdrain_ff_si);

  const cur_rdmem_state_ff = m.instance("cur_rdmem_state_ff", dff_sModule, { SIZE: 1 });
  cur_rdmem_state_ff.field("din").connect(cur_rdmem_state);
  cur_rdmem_state_ff.field("clk").connect(rclk);
  cur_rdmem_state_dly.connect(cur_rdmem_state_ff.field("q"));
  cur_rdmem_state_ff.field("se").connect(se);
  cur_rdmem_state_ff.field("si").connect(cur_rdmem_state_ff_si);

  const cur_rdmem_state_dly_ff = m.instance("cur_rdmem_state_dly_ff", dff_s_4Module, { SIZE: 2 });
  cur_rdmem_state_dly_ff.field("din").connect(cur_rdmem_state_dly_ff_din);
  cur_rdmem_state_dly_ff.field("clk").connect(rclk);
  cur_rdmem_state_dly_ff_q.connect(cur_rdmem_state_dly_ff.field("q"));
  cur_rdmem_state_dly_ff.field("se").connect(se);
  cur_rdmem_state_dly_ff.field("si").connect(cur_rdmem_state_dly_ff_si);

  const tr2rdmem_frm_wait4stdrain_ff = m.instance("tr2rdmem_frm_wait4stdrain_ff", dff_sModule, { SIZE: 1 });
  tr2rdmem_frm_wait4stdrain_ff.field("din").connect(tr2rdmem_frm_wait4stdrain);
  tr2rdmem_frm_wait4stdrain_ff.field("clk").connect(rclk);
  tr2rdmem_frm_wait4stdrain_dly.connect(tr2rdmem_frm_wait4stdrain_ff.field("q"));
  tr2rdmem_frm_wait4stdrain_ff.field("se").connect(se);
  tr2rdmem_frm_wait4stdrain_ff.field("si").connect(tr2rdmem_frm_wait4stdrain_ff_si);

  const tr2rdmem_frm_wait4stdrain_dly_ff = m.instance("tr2rdmem_frm_wait4stdrain_dly_ff", dff_sModule, { SIZE: 1 });
  tr2rdmem_frm_wait4stdrain_dly_ff.field("din").connect(tr2rdmem_frm_wait4stdrain_dly);
  tr2rdmem_frm_wait4stdrain_dly_ff.field("clk").connect(rclk);
  tr2rdmem_frm_wait4stdrain_dly2.connect(tr2rdmem_frm_wait4stdrain_dly_ff.field("q"));
  tr2rdmem_frm_wait4stdrain_dly_ff.field("se").connect(se);
  tr2rdmem_frm_wait4stdrain_dly_ff.field("si").connect(tr2rdmem_frm_wait4stdrain_dly_ff_si);

  const rd_cntr_ff = m.instance("rd_cntr_ff", dffre_s_80Module, { SIZE: 2 });
  rd_cntr_ff.field("din").connect(rd_cntr_add);
  rd_cntr_ff.field("rst").connect(rd_cntr_rst);
  rd_cntr_ff.field("en").connect(rd_cntr_en);
  rd_cntr_ff.field("clk").connect(rclk);
  rd_cntr_ff_q.connect(rd_cntr_ff.field("q"));
  rd_cntr_ff.field("se").connect(se);
  rd_cntr_ff.field("si").connect(rd_cntr_ff_si);

  const start_stop_ff = m.instance("start_stop_ff", dffre_sModule, { SIZE: 1 });
  start_stop_ff.field("din").connect(start_stop_ff_din);
  start_stop_ff.field("rst").connect(start_stop_ff_rst);
  start_stop_ff.field("en").connect(start_stop);
  start_stop_ff.field("clk").connect(rclk);
  start_set.connect(start_stop_ff.field("q"));
  start_stop_ff.field("se").connect(se);
  start_stop_ff.field("si").connect(start_stop_ff_si);

  m.at(source, 103, () => spu_mast_done_wen.connect(spu_mast_st_done.or(local_kill_abort).and(mactl_stop)));
  m.at(source, 104, () => spu_mast_done_rst.connect(reset.or(spu_mactl_iss_pulse_dly)));
  m.at(source, 114, () => spu_mast_done_set.connect(spu_mast_done_set_q.and(ok_to_signal_cmplt)));
  m.at(source, 138, () => ok_to_signal_cmplt.connect(spu_wen_allma_stacks_ok.and(spu_mast_done_set_stack)));
  m.at(source, 147, () => state_reset.connect(reset.or(local_kill_abort)));
  m.at(source, 171, () => start_stop.connect(spu_mactl_iss_pulse_dly.and(mactl_stop)));
  const spu_mast_st_done_part = rd_cntr_q.bits(0);
  const spu_mast_st_done_part_1 = len_neqz.not();
  const spu_mast_st_done_part_2 = cur_wait4stdrain_state.and(spu_mast_st_done_part_1).and(spu_mast_st_done_part);
  m.at(source, 182, () => spu_mast_st_done.connect(spu_mast_st_done_part_2.or(cur_laststreq_state).and(streq_ack)));
  m.at(source, 188, () => nxt_idle_state.connect(state_reset.or(spu_mast_st_done).or(cur_idle_state.and(start_stop.not()))));
  m.at(source, 193, () => tr2rdmem_frm_idle.connect(cur_idle_state.and(start_stop)));
  m.at(source, 207, () => tr2rdmem_frm_wait4stdrain.connect(cur_wait4stdrain_state.and(streq_ack.or(spu_mast_allow_rdmem)).and(len_neqz)));
  m.at(source, 211, () => nxt_rdmem_state.connect(dly_tr2rdmem_frm_idle.or(tr2rdmem_frm_wait4stdrain)));
  const nxt_wait4stdrain_state_part = cur_wait4stdrain_state.and(streq_ack.or(spu_mast_allow_rdmem.and(len_neqz)).not());
  m.at(source, 218, () => nxt_wait4stdrain_state.connect(cur_rdmem_state.or(nxt_wait4stdrain_state_part)));
  const tr2laststreq_frm_wait4stdrain_part = cur_wait4stdrain_state.and(streq_ack).and(spu_mast_st_done_part_1);
  m.at(source, 226, () => tr2laststreq_frm_wait4stdrain.connect(tr2laststreq_frm_wait4stdrain_part.and(spu_mast_st_done_part.not())));
  m.at(source, 230, () => nxt_laststreq_state.connect(tr2laststreq_frm_wait4stdrain.or(cur_laststreq_state.and(streq_ack.not()))));
  m.at(source, 244, () => spu_mast_maaddr_addrinc.connect(cur_rdmem_state));
  m.at(source, 247, () => spu_mast_memren.connect(cur_rdmem_state.and(local_kill_abort.not())));
  m.at(source, 261, () => spu_mast_stbuf_wen.connect(cur_rdmem_state_dly));
  const spu_mast_streq_part = rd_cntr_q.bits(1).not();
  const spu_mast_streq_part_1 = cur_rdmem_state_dly3.and(start_set).and(spu_mast_streq_part).or(streq_ack_dly.and(len_neqz));
  const spu_mast_streq_part_2 = spu_mast_streq_part_1.or(tr2laststreq_frm_wait4stdrain_dly);
  const spu_mast_streq_part_3 = spu_mast_streq_part_2.and(cur_idle_state.not()).and(spu_mactl_perr_set.not());
  m.at(source, 270, () => spu_mast_streq.connect(spu_mast_streq_part_3.and(spu_mactl_stxa_force_abort.not())));
  m.at(source, 280, () => local_kill_abort.connect(spu_mast_streq_part_2.and(spu_mactl_perr_set.or(spu_mactl_stxa_force_abort))));
  m.at(source, 298, () => spu_mast_mpa_addrinc.connect(tr2rdmem_frm_wait4stdrain_dly2));
  m.at(source, 306, () => rd_cntr_en.connect(cur_rdmem_state));
  m.at(source, 308, () => rd_cntr_rst.connect(state_reset.or(streq_ack_dly).or(start_stop)));
  m.at(source, 310, () => rd_cntr_add.connect(rd_cntr_q.add(m.lit(1, 2)).resize(2)));
  m.at(source, 332, () => spu_mast_allow_rdmem.connect(start_set.and(spu_mast_streq_part).and(cur_rdmem_state_dly3)));
  streq_ack_ff_si.connect(m.lit(0, 1));
  spu_mast_done_ff_din.connect(m.lit(1, 1));
  spu_mast_done_ff_si.connect(m.lit(0, 1));
  spu_mast_done_wen_ff_si.connect(m.lit(0, 1));
  spu_mast_done_stack_ff_din.connect(m.lit(1, 1));
  spu_mast_done_stack_ff_si.connect(m.lit(0, 1));
  idle_state_ff_si.connect(m.lit(0, 1));
  rdmem_state_ff_si.connect(m.lit(0, 1));
  wait4stdrain_state_ff_si.connect(m.lit(0, 1));
  laststreq_state_ff_si.connect(m.lit(0, 1));
  dly_tr2rdmem_frm_idle_ff_si.connect(m.lit(0, 1));
  tr2laststreq_frm_wait4stdrain_ff_si.connect(m.lit(0, 1));
  cur_rdmem_state_ff_si.connect(m.lit(0, 1));
  cur_rdmem_state_dly_ff_din.connect(m.cat(cur_rdmem_state_dly, cur_rdmem_state_dly2));
  m.at(source, 258, () => cur_rdmem_state_dly3.connect(cur_rdmem_state_dly_ff_q.bits(0)));
  m.at(source, 258, () => cur_rdmem_state_dly2.connect(cur_rdmem_state_dly_ff_q.bits(1)));
  cur_rdmem_state_dly_ff_si.connect(m.lit(0, 2));
  tr2rdmem_frm_wait4stdrain_ff_si.connect(m.lit(0, 1));
  tr2rdmem_frm_wait4stdrain_dly_ff_si.connect(m.lit(0, 1));
  m.at(source, 314, () => rd_cntr_q.connect(rd_cntr_ff_q));
  rd_cntr_ff_si.connect(m.lit(0, 2));
  start_stop_ff_din.connect(m.lit(1, 1));
  start_stop_ff_rst.connect(state_reset.or(streq_ack_dly));
  start_stop_ff_si.connect(m.lit(0, 1));
}));
