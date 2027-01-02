// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: spu_maexp.v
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
// T1-CPU/spu/spu_maexp.v:22 (fixed configuration)
import { defineModule } from '@circt/circt';
import dffre_sModule from './dffre_s.mjs';
import dff_sModule from './dff_s.mjs';
import dffr_s_7Module from './dffr_s_7.mjs';

const source = "T1-CPU/spu/spu_maexp.v";
export default defineModule("spu_maexp", m => m.at(source, 22, () => {
  const spu_maexp_e_rd_oprnd_sel = m.output("spu_maexp_e_rd_oprnd_sel", 1);
  const spu_maexp_shift_e = m.output("spu_maexp_shift_e", 1);
  const spu_maexp_e_data_wen = m.output("spu_maexp_e_data_wen", 1);
  const spu_maexp_incr_es_ptr = m.output("spu_maexp_incr_es_ptr", 1);
  const spu_maexp_es_max_init = m.output("spu_maexp_es_max_init", 1);
  const spu_maexp_es_e_ptr_rst = m.output("spu_maexp_es_e_ptr_rst", 1);
  const spu_maexp_done_set = m.output("spu_maexp_done_set", 1);
  const spu_maexp_memren = m.output("spu_maexp_memren", 1);
  const spu_maexp_start_mulred_aequb = m.output("spu_maexp_start_mulred_aequb", 1);
  const spu_maexp_start_mulred_anoteqb = m.output("spu_maexp_start_mulred_anoteqb", 1);
  const spu_mactl_stxa_force_abort = m.input("spu_mactl_stxa_force_abort", 1);
  const spu_maaddr_esmax = m.input("spu_maaddr_esmax", 1);
  const spu_maaddr_esmod64 = m.input("spu_maaddr_esmod64", 1);
  const spu_madp_e_eq_one = m.input("spu_madp_e_eq_one", 1);
  const spu_mared_red_done = m.input("spu_mared_red_done", 1);
  const spu_mactl_iss_pulse_dly = m.input("spu_mactl_iss_pulse_dly", 1);
  const spu_mactl_expop = m.input("spu_mactl_expop", 1);
  const spu_mactl_kill_op = m.input("spu_mactl_kill_op", 1);
  const se = m.input("se", 1);
  const reset = m.input("reset", 1);
  const rclk = m.input("rclk", 1);

  const spu_maexp_exp_done = m.wire("spu_maexp_exp_done", 1);
  const tr2idle_frm_esmax = m.wire("tr2idle_frm_esmax", 1);
  const tr2rde_frm_idle = m.wire("tr2rde_frm_idle", 1);
  const tr2rde_frm_esmax = m.wire("tr2rde_frm_esmax", 1);
  const tr2gotomulred1_frm_rde = m.wire("tr2gotomulred1_frm_rde", 1);
  const tr2gotomulred1_frm_esmax = m.wire("tr2gotomulred1_frm_esmax", 1);
  const tr2echk_frm_gotomulred1 = m.wire("tr2echk_frm_gotomulred1", 1);
  const tr2gotomulred2_frm_echk = m.wire("tr2gotomulred2_frm_echk", 1);
  const tr2esmax_frm_gotomulred2 = m.wire("tr2esmax_frm_gotomulred2", 1);
  const tr2esmax_frm_echk = m.wire("tr2esmax_frm_echk", 1);
  const cur_rde_state = m.wire("cur_rde_state", 1);
  const local_stxa_abort = m.wire("local_stxa_abort", 1);
  const spu_maexp_done_wen = m.wire("spu_maexp_done_wen", 1);
  const spu_maexp_done_rst = m.wire("spu_maexp_done_rst", 1);
  const state_reset = m.wire("state_reset", 1);
  const expop_start = m.wire("expop_start", 1);
  const nxt_idle_state = m.wire("nxt_idle_state", 1);
  const cur_idle_state = m.wire("cur_idle_state", 1);
  const nxt_rde_state = m.wire("nxt_rde_state", 1);
  const nxt_gotomulred1_state = m.wire("nxt_gotomulred1_state", 1);
  const cur_gotomulred1_state = m.wire("cur_gotomulred1_state", 1);
  const nxt_echk_state = m.wire("nxt_echk_state", 1);
  const cur_echk_state = m.wire("cur_echk_state", 1);
  const nxt_gotomulred2_state = m.wire("nxt_gotomulred2_state", 1);
  const cur_gotomulred2_state = m.wire("cur_gotomulred2_state", 1);
  const nxt_esmax_state = m.wire("nxt_esmax_state", 1);
  const cur_esmax_state = m.wire("cur_esmax_state", 1);
  const spu_maexp_done_ff_din = m.wire("spu_maexp_done_ff_din", 1);
  const spu_maexp_done_ff_si = m.wire("spu_maexp_done_ff_si", 1);
  const idle_state_ff_si = m.wire("idle_state_ff_si", 1);
  const rde_state_ff_si = m.wire("rde_state_ff_si", 1);
  const gotomulred1_state_ff_si = m.wire("gotomulred1_state_ff_si", 1);
  const echk_state_ff_si = m.wire("echk_state_ff_si", 1);
  const gotomulred2_state_ff_si = m.wire("gotomulred2_state_ff_si", 1);
  const esmax_state_ff_si = m.wire("esmax_state_ff_si", 1);

  const spu_maexp_done_ff = m.instance("spu_maexp_done_ff", dffre_sModule, { SIZE: 1 });
  spu_maexp_done_ff.field("din").connect(spu_maexp_done_ff_din);
  spu_maexp_done_ff.field("rst").connect(spu_maexp_done_rst);
  spu_maexp_done_ff.field("en").connect(spu_maexp_done_wen);
  spu_maexp_done_ff.field("clk").connect(rclk);
  spu_maexp_done_set.connect(spu_maexp_done_ff.field("q"));
  spu_maexp_done_ff.field("se").connect(se);
  spu_maexp_done_ff.field("si").connect(spu_maexp_done_ff_si);

  const idle_state_ff = m.instance("idle_state_ff", dff_sModule, { SIZE: 1 });
  idle_state_ff.field("din").connect(nxt_idle_state);
  idle_state_ff.field("clk").connect(rclk);
  cur_idle_state.connect(idle_state_ff.field("q"));
  idle_state_ff.field("se").connect(se);
  idle_state_ff.field("si").connect(idle_state_ff_si);

  const rde_state_ff = m.instance("rde_state_ff", dffr_s_7Module, { SIZE: 1 });
  rde_state_ff.field("din").connect(nxt_rde_state);
  rde_state_ff.field("clk").connect(rclk);
  rde_state_ff.field("rst").connect(state_reset);
  cur_rde_state.connect(rde_state_ff.field("q"));
  rde_state_ff.field("se").connect(se);
  rde_state_ff.field("si").connect(rde_state_ff_si);

  const gotomulred1_state_ff = m.instance("gotomulred1_state_ff", dffr_s_7Module, { SIZE: 1 });
  gotomulred1_state_ff.field("din").connect(nxt_gotomulred1_state);
  gotomulred1_state_ff.field("clk").connect(rclk);
  gotomulred1_state_ff.field("rst").connect(state_reset);
  cur_gotomulred1_state.connect(gotomulred1_state_ff.field("q"));
  gotomulred1_state_ff.field("se").connect(se);
  gotomulred1_state_ff.field("si").connect(gotomulred1_state_ff_si);

  const echk_state_ff = m.instance("echk_state_ff", dffr_s_7Module, { SIZE: 1 });
  echk_state_ff.field("din").connect(nxt_echk_state);
  echk_state_ff.field("clk").connect(rclk);
  echk_state_ff.field("rst").connect(state_reset);
  cur_echk_state.connect(echk_state_ff.field("q"));
  echk_state_ff.field("se").connect(se);
  echk_state_ff.field("si").connect(echk_state_ff_si);

  const gotomulred2_state_ff = m.instance("gotomulred2_state_ff", dffr_s_7Module, { SIZE: 1 });
  gotomulred2_state_ff.field("din").connect(nxt_gotomulred2_state);
  gotomulred2_state_ff.field("clk").connect(rclk);
  gotomulred2_state_ff.field("rst").connect(state_reset);
  cur_gotomulred2_state.connect(gotomulred2_state_ff.field("q"));
  gotomulred2_state_ff.field("se").connect(se);
  gotomulred2_state_ff.field("si").connect(gotomulred2_state_ff_si);

  const esmax_state_ff = m.instance("esmax_state_ff", dffr_s_7Module, { SIZE: 1 });
  esmax_state_ff.field("din").connect(nxt_esmax_state);
  esmax_state_ff.field("clk").connect(rclk);
  esmax_state_ff.field("rst").connect(state_reset);
  cur_esmax_state.connect(esmax_state_ff.field("q"));
  esmax_state_ff.field("se").connect(se);
  esmax_state_ff.field("si").connect(esmax_state_ff_si);

  m.at(source, 99, () => spu_maexp_done_wen.connect(spu_maexp_exp_done.or(spu_mactl_kill_op).or(local_stxa_abort).and(spu_mactl_expop)));
  m.at(source, 101, () => spu_maexp_done_rst.connect(reset.or(spu_mactl_iss_pulse_dly)));
  m.at(source, 118, () => local_stxa_abort.connect(spu_mared_red_done.and(spu_mactl_stxa_force_abort)));
  m.at(source, 120, () => state_reset.connect(reset.or(spu_maexp_exp_done).or(spu_mactl_kill_op).or(local_stxa_abort)));
  m.at(source, 126, () => expop_start.connect(spu_mactl_iss_pulse_dly.and(spu_mactl_expop)));
  m.at(source, 169, () => tr2idle_frm_esmax.connect(spu_maaddr_esmax.and(cur_esmax_state)));
  m.at(source, 171, () => spu_maexp_exp_done.connect(tr2idle_frm_esmax));
  m.at(source, 173, () => nxt_idle_state.connect(state_reset.or(tr2idle_frm_esmax).or(cur_idle_state.and(expop_start.not()))));
  m.at(source, 181, () => tr2rde_frm_idle.connect(cur_idle_state.and(expop_start)));
  const tr2rde_frm_esmax_part = cur_esmax_state.and(spu_maaddr_esmax.not());
  m.at(source, 194, () => tr2rde_frm_esmax.connect(tr2rde_frm_esmax_part.and(spu_maaddr_esmod64)));
  m.at(source, 196, () => nxt_rde_state.connect(tr2rde_frm_idle.or(tr2rde_frm_esmax)));
  m.at(source, 203, () => tr2gotomulred1_frm_rde.connect(cur_rde_state));
  m.at(source, 204, () => tr2gotomulred1_frm_esmax.connect(tr2rde_frm_esmax_part.and(spu_maaddr_esmod64.not())));
  const nxt_gotomulred1_state_part = spu_mared_red_done.not();
  m.at(source, 207, () => nxt_gotomulred1_state.connect(tr2gotomulred1_frm_rde.or(tr2gotomulred1_frm_esmax).or(cur_gotomulred1_state.and(nxt_gotomulred1_state_part))));
  m.at(source, 215, () => tr2echk_frm_gotomulred1.connect(cur_gotomulred1_state.and(spu_mared_red_done)));
  m.at(source, 217, () => nxt_echk_state.connect(tr2echk_frm_gotomulred1));
  m.at(source, 223, () => tr2gotomulred2_frm_echk.connect(cur_echk_state.and(spu_madp_e_eq_one)));
  m.at(source, 225, () => nxt_gotomulred2_state.connect(tr2gotomulred2_frm_echk.or(cur_gotomulred2_state.and(nxt_gotomulred1_state_part))));
  m.at(source, 233, () => tr2esmax_frm_gotomulred2.connect(cur_gotomulred2_state.and(spu_mared_red_done)));
  m.at(source, 234, () => tr2esmax_frm_echk.connect(cur_echk_state.and(spu_madp_e_eq_one.not())));
  m.at(source, 236, () => nxt_esmax_state.connect(tr2esmax_frm_gotomulred2.or(tr2esmax_frm_echk)));
  m.at(source, 266, () => spu_maexp_e_rd_oprnd_sel.connect(tr2rde_frm_idle.or(tr2rde_frm_esmax)));
  m.at(source, 267, () => spu_maexp_memren.connect(spu_maexp_e_rd_oprnd_sel));
  m.at(source, 269, () => spu_maexp_shift_e.connect(nxt_esmax_state));
  m.at(source, 271, () => spu_maexp_e_data_wen.connect(cur_rde_state.or(nxt_esmax_state)));
  m.at(source, 274, () => spu_maexp_incr_es_ptr.connect(tr2rde_frm_esmax.or(tr2gotomulred1_frm_esmax)));
  m.at(source, 276, () => spu_maexp_es_max_init.connect(tr2rde_frm_idle));
  m.at(source, 278, () => spu_maexp_es_e_ptr_rst.connect(state_reset));
  m.at(source, 286, () => spu_maexp_start_mulred_aequb.connect(tr2gotomulred1_frm_rde.or(tr2gotomulred1_frm_esmax)));
  m.at(source, 287, () => spu_maexp_start_mulred_anoteqb.connect(tr2gotomulred2_frm_echk));
  spu_maexp_done_ff_din.connect(m.lit(1, 1));
  spu_maexp_done_ff_si.connect(m.lit(0, 1));
  idle_state_ff_si.connect(m.lit(0, 1));
  rde_state_ff_si.connect(m.lit(0, 1));
  gotomulred1_state_ff_si.connect(m.lit(0, 1));
  echk_state_ff_si.connect(m.lit(0, 1));
  gotomulred2_state_ff_si.connect(m.lit(0, 1));
  esmax_state_ff_si.connect(m.lit(0, 1));
}));
