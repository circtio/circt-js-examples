// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: spu_mald.v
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
// T1-CPU/spu/spu_mald.v:29 (fixed configuration)
import { defineModule } from '@circt/circt';
import dffre_sModule from './dffre_s.mjs';
import dff_sModule from './dff_s.mjs';
import dffr_s_7Module from './dffr_s_7.mjs';

const source = "T1-CPU/spu/spu_mald.v";
export default defineModule("spu_mald", m => m.at(source, 29, () => {
  const spu_mald_rstln = m.output("spu_mald_rstln", 1);
  const spu_mald_maaddr_addrinc = m.output("spu_mald_maaddr_addrinc", 1);
  const spu_mald_memwen = m.output("spu_mald_memwen", 1);
  const spu_mald_mpa_addrinc = m.output("spu_mald_mpa_addrinc", 1);
  const spu_mald_ldreq = m.output("spu_mald_ldreq", 1);
  const spu_mald_done = m.output("spu_mald_done", 1);
  const spu_mald_force_mpa_add16 = m.output("spu_mald_force_mpa_add16", 1);
  const spu_mald_done_set = m.output("spu_mald_done_set", 1);
  const ld_inprog = m.input("ld_inprog", 1);
  const ldreq_ack = m.input("ldreq_ack", 1);
  const ln_received = m.input("ln_received", 1);
  const len_neqz = m.input("len_neqz", 1);
  const mactl_ldop = m.input("mactl_ldop", 1);
  const spu_maaddr_mpa1maddr0 = m.input("spu_maaddr_mpa1maddr0", 1);
  const spu_mactl_iss_pulse_dly = m.input("spu_mactl_iss_pulse_dly", 1);
  const spu_wen_ma_unc_err_pulse = m.input("spu_wen_ma_unc_err_pulse", 1);
  const spu_mactl_stxa_force_abort = m.input("spu_mactl_stxa_force_abort", 1);
  const se = m.input("se", 1);
  const reset = m.input("reset", 1);
  const rclk = m.input("rclk", 1);

  const tr2wait4ln_frm_ldreq = m.wire("tr2wait4ln_frm_ldreq", 1);
  const local_stxa_abort = m.wire("local_stxa_abort", 1);
  const spu_mald_done_wen = m.wire("spu_mald_done_wen", 1);
  const spu_mald_done_rst = m.wire("spu_mald_done_rst", 1);
  const state_reset = m.wire("state_reset", 1);
  const nxt_idle_state = m.wire("nxt_idle_state", 1);
  const cur_idle_state = m.wire("cur_idle_state", 1);
  const nxt_ldreq_state = m.wire("nxt_ldreq_state", 1);
  const cur_ldreq_state = m.wire("cur_ldreq_state", 1);
  const nxt_wait4ln_state = m.wire("nxt_wait4ln_state", 1);
  const cur_wait4ln_state = m.wire("cur_wait4ln_state", 1);
  const nxt_mamemwr_state = m.wire("nxt_mamemwr_state", 1);
  const cur_mamemwr_state = m.wire("cur_mamemwr_state", 1);
  const nxt_chk4mpa1maddr0_state = m.wire("nxt_chk4mpa1maddr0_state", 1);
  const cur_chk4mpa1maddr0_state = m.wire("cur_chk4mpa1maddr0_state", 1);
  const start_ldop = m.wire("start_ldop", 1);
  const tr2mamemwr_frm_wait4ln = m.wire("tr2mamemwr_frm_wait4ln", 1);
  const tr2mamemwr_frm_chk4mpa1maddr0 = m.wire("tr2mamemwr_frm_chk4mpa1maddr0", 1);
  const mald_memwen = m.wire("mald_memwen", 1);
  const mald_memwen_dly = m.wire("mald_memwen_dly", 1);
  const spu_mald_done_ff_din = m.wire("spu_mald_done_ff_din", 1);
  const spu_mald_done_ff_si = m.wire("spu_mald_done_ff_si", 1);
  const idle_state_ff_si = m.wire("idle_state_ff_si", 1);
  const ldreq_state_ff_si = m.wire("ldreq_state_ff_si", 1);
  const wait4ln_state_ff_si = m.wire("wait4ln_state_ff_si", 1);
  const mamemwr_state_ff_si = m.wire("mamemwr_state_ff_si", 1);
  const chk4mpa1maddr0_state_ff_si = m.wire("chk4mpa1maddr0_state_ff_si", 1);
  const wen_dly_ff_si = m.wire("wen_dly_ff_si", 1);

  const spu_mald_done_ff = m.instance("spu_mald_done_ff", dffre_sModule, { SIZE: 1 });
  spu_mald_done_ff.field("din").connect(spu_mald_done_ff_din);
  spu_mald_done_ff.field("rst").connect(spu_mald_done_rst);
  spu_mald_done_ff.field("en").connect(spu_mald_done_wen);
  spu_mald_done_ff.field("clk").connect(rclk);
  spu_mald_done_set.connect(spu_mald_done_ff.field("q"));
  spu_mald_done_ff.field("se").connect(se);
  spu_mald_done_ff.field("si").connect(spu_mald_done_ff_si);

  const idle_state_ff = m.instance("idle_state_ff", dff_sModule, { SIZE: 1 });
  idle_state_ff.field("din").connect(nxt_idle_state);
  idle_state_ff.field("clk").connect(rclk);
  cur_idle_state.connect(idle_state_ff.field("q"));
  idle_state_ff.field("se").connect(se);
  idle_state_ff.field("si").connect(idle_state_ff_si);

  const ldreq_state_ff = m.instance("ldreq_state_ff", dffr_s_7Module, { SIZE: 1 });
  ldreq_state_ff.field("din").connect(nxt_ldreq_state);
  ldreq_state_ff.field("clk").connect(rclk);
  ldreq_state_ff.field("rst").connect(state_reset);
  cur_ldreq_state.connect(ldreq_state_ff.field("q"));
  ldreq_state_ff.field("se").connect(se);
  ldreq_state_ff.field("si").connect(ldreq_state_ff_si);

  const wait4ln_state_ff = m.instance("wait4ln_state_ff", dffr_s_7Module, { SIZE: 1 });
  wait4ln_state_ff.field("din").connect(nxt_wait4ln_state);
  wait4ln_state_ff.field("clk").connect(rclk);
  wait4ln_state_ff.field("rst").connect(state_reset);
  cur_wait4ln_state.connect(wait4ln_state_ff.field("q"));
  wait4ln_state_ff.field("se").connect(se);
  wait4ln_state_ff.field("si").connect(wait4ln_state_ff_si);

  const mamemwr_state_ff = m.instance("mamemwr_state_ff", dffr_s_7Module, { SIZE: 1 });
  mamemwr_state_ff.field("din").connect(nxt_mamemwr_state);
  mamemwr_state_ff.field("clk").connect(rclk);
  mamemwr_state_ff.field("rst").connect(state_reset);
  cur_mamemwr_state.connect(mamemwr_state_ff.field("q"));
  mamemwr_state_ff.field("se").connect(se);
  mamemwr_state_ff.field("si").connect(mamemwr_state_ff_si);

  const chk4mpa1maddr0_state_ff = m.instance("chk4mpa1maddr0_state_ff", dffr_s_7Module, { SIZE: 1 });
  chk4mpa1maddr0_state_ff.field("din").connect(nxt_chk4mpa1maddr0_state);
  chk4mpa1maddr0_state_ff.field("clk").connect(rclk);
  chk4mpa1maddr0_state_ff.field("rst").connect(state_reset);
  cur_chk4mpa1maddr0_state.connect(chk4mpa1maddr0_state_ff.field("q"));
  chk4mpa1maddr0_state_ff.field("se").connect(se);
  chk4mpa1maddr0_state_ff.field("si").connect(chk4mpa1maddr0_state_ff_si);

  const wen_dly_ff = m.instance("wen_dly_ff", dffr_s_7Module, { SIZE: 1 });
  wen_dly_ff.field("din").connect(mald_memwen);
  wen_dly_ff.field("clk").connect(rclk);
  wen_dly_ff.field("rst").connect(state_reset);
  mald_memwen_dly.connect(wen_dly_ff.field("q"));
  wen_dly_ff.field("se").connect(se);
  wen_dly_ff.field("si").connect(wen_dly_ff_si);

  m.at(source, 108, () => spu_mald_done_wen.connect(spu_mald_done.or(spu_wen_ma_unc_err_pulse).or(local_stxa_abort).and(mactl_ldop)));
  m.at(source, 110, () => spu_mald_done_rst.connect(reset.or(spu_mactl_iss_pulse_dly)));
  m.at(source, 124, () => state_reset.connect(reset.or(spu_mald_done).or(spu_wen_ma_unc_err_pulse).or(local_stxa_abort)));
  m.at(source, 156, () => start_ldop.connect(spu_mactl_iss_pulse_dly.and(mactl_ldop)));
  m.at(source, 161, () => spu_mald_done.connect(cur_chk4mpa1maddr0_state.and(len_neqz.not())));
  m.at(source, 163, () => nxt_idle_state.connect(state_reset.or(spu_mald_done).or(cur_idle_state.and(start_ldop.not()))));
  const nxt_ldreq_state_part = cur_chk4mpa1maddr0_state.and(spu_maaddr_mpa1maddr0.not()).and(len_neqz);
  m.at(source, 172, () => nxt_ldreq_state.connect(nxt_ldreq_state_part.or(cur_idle_state.and(start_ldop)).or(cur_ldreq_state.and(ldreq_ack.not()))));
  const spu_mald_rstln_part = cur_mamemwr_state.and(ld_inprog).and(len_neqz).or(local_stxa_abort);
  m.at(source, 177, () => spu_mald_rstln.connect(spu_mald_rstln_part.or(spu_wen_ma_unc_err_pulse)));
  m.at(source, 184, () => tr2wait4ln_frm_ldreq.connect(cur_ldreq_state.and(ldreq_ack)));
  m.at(source, 186, () => nxt_wait4ln_state.connect(tr2wait4ln_frm_ldreq.or(cur_wait4ln_state.and(ln_received.not()))));
  m.at(source, 193, () => tr2mamemwr_frm_wait4ln.connect(cur_wait4ln_state.and(ln_received)));
  m.at(source, 194, () => tr2mamemwr_frm_chk4mpa1maddr0.connect(cur_chk4mpa1maddr0_state.and(spu_maaddr_mpa1maddr0).and(len_neqz)));
  m.at(source, 196, () => mald_memwen.connect(tr2mamemwr_frm_wait4ln.or(tr2mamemwr_frm_chk4mpa1maddr0).and(len_neqz)));
  m.at(source, 207, () => nxt_mamemwr_state.connect(mald_memwen_dly));
  m.at(source, 209, () => local_stxa_abort.connect(mald_memwen_dly.and(spu_mactl_stxa_force_abort)));
  m.at(source, 214, () => nxt_chk4mpa1maddr0_state.connect(cur_mamemwr_state));
  m.at(source, 221, () => spu_mald_memwen.connect(nxt_mamemwr_state));
  m.at(source, 223, () => spu_mald_maaddr_addrinc.connect(cur_mamemwr_state));
  m.at(source, 225, () => spu_mald_mpa_addrinc.connect(cur_mamemwr_state));
  m.at(source, 227, () => spu_mald_force_mpa_add16.connect(m.lit(0, 1)));
  m.at(source, 229, () => spu_mald_ldreq.connect(cur_ldreq_state));
  spu_mald_done_ff_din.connect(m.lit(1, 1));
  spu_mald_done_ff_si.connect(m.lit(0, 1));
  idle_state_ff_si.connect(m.lit(0, 1));
  ldreq_state_ff_si.connect(m.lit(0, 1));
  wait4ln_state_ff_si.connect(m.lit(0, 1));
  mamemwr_state_ff_si.connect(m.lit(0, 1));
  chk4mpa1maddr0_state_ff_si.connect(m.lit(0, 1));
  wen_dly_ff_si.connect(m.lit(0, 1));
}));
