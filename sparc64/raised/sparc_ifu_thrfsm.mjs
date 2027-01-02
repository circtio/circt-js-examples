// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_ifu_thrfsm.v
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
// T1-CPU/ifu/sparc_ifu_thrfsm.v:30 (fixed configuration)
import { defineModule } from '@circt/circt';
import dffr_s_238Module from './dffr_s_238.mjs';

const source = "T1-CPU/ifu/sparc_ifu_thrfsm.v";
export default defineModule("sparc_ifu_thrfsm", m => m.at(source, 30, () => {
  const so = m.output("so", 1);
  const thr_state = m.output("thr_state", 5);
  const completion = m.input("completion", 1);
  const schedule = m.input("schedule", 1);
  const spec_ld = m.input("spec_ld", 1);
  const ldhit = m.input("ldhit", 1);
  const stall = m.input("stall", 1);
  const int_activate = m.input("int_activate", 1);
  const start_thread = m.input("start_thread", 1);
  const thaw_thread = m.input("thaw_thread", 1);
  const nuke_thread = m.input("nuke_thread", 1);
  const rst_thread = m.input("rst_thread", 1);
  const switch_out = m.input("switch_out", 1);
  const halt_thread = m.input("halt_thread", 1);
  const sw_cond = m.input("sw_cond", 1);
  const clk = m.input("clk", 1);
  const se = m.input("se", 1);
  const si = m.input("si", 1);
  const reset = m.input("reset", 1);

  const next_state = m.wire("next_state", 5);
  const tcr_si = m.wire("tcr_si", 5);

  const tcr = m.instance("tcr", dffr_s_238Module, { SIZE: 5 });
  tcr.field("din").connect(next_state);
  tcr.field("clk").connect(clk);
  tcr.field("rst").connect(reset);
  thr_state.connect(tcr.field("q"));
  tcr.field("se").connect(se);
  tcr.field("si").connect(tcr_si);

  const next_state_part = m.mux(rst_thread, m.lit(1, 5), m.mux(nuke_thread, m.lit(0, 5), thr_state));
  const next_state_part_1 = ldhit.not();
  const next_state_part_2 = next_state_part_1.and(switch_out);
  const next_state_part_3 = switch_out.not();
  const next_state_part_4 = ldhit.and(next_state_part_3);
  const next_state_part_5 = m.mux(next_state_part_4, m.lit(5, 5), m.mux(next_state_part_2, m.lit(19, 5), thr_state));
  const next_state_part_6 = ldhit.and(switch_out);
  const next_state_part_7 = stall.or(sw_cond);
  const next_state_part_8 = m.mux(next_state_part_7, m.lit(1, 5), m.mux(next_state_part_6, m.lit(25, 5), next_state_part_5));
  const next_state_part_9 = thr_state.eq(m.lit(7, 5));
  const next_state_part_10 = schedule.and(ldhit);
  const next_state_part_11 = m.mux(next_state_part_10, m.lit(5, 5), m.mux(ldhit, m.lit(25, 5), thr_state));
  const next_state_part_12 = schedule.and(next_state_part_1);
  const next_state_part_13 = m.mux(stall, m.lit(1, 5), m.mux(next_state_part_12, m.lit(7, 5), next_state_part_11));
  const next_state_part_14 = thr_state.eq(m.lit(19, 5));
  const next_state_part_15 = m.mux(next_state_part_14, next_state_part_13, m.mux(next_state_part_9, next_state_part_8, next_state_part));
  const next_state_part_16 = halt_thread.not();
  const next_state_part_17 = completion.and(next_state_part_16);
  const next_state_part_18 = m.mux(spec_ld, m.lit(19, 5), m.mux(next_state_part_17, m.lit(25, 5), thr_state));
  const next_state_part_19 = m.mux(halt_thread, m.lit(2, 5), m.mux(stall, m.lit(1, 5), next_state_part_18));
  const next_state_part_20 = thr_state.eq(m.lit(1, 5));
  const next_state_part_21 = m.mux(next_state_part_20, m.mux(nuke_thread, m.lit(0, 5), next_state_part_19), next_state_part_15);
  const next_state_part_22 = m.mux(next_state_part_7, m.lit(1, 5), m.mux(switch_out, m.lit(25, 5), thr_state));
  const next_state_part_23 = thr_state.eq(m.lit(5, 5));
  const next_state_part_24 = m.mux(next_state_part_23, next_state_part_22, next_state_part_21);
  const next_state_part_25 = m.mux(stall, m.lit(1, 5), m.mux(schedule, m.lit(5, 5), thr_state));
  const next_state_part_26 = thr_state.eq(m.lit(25, 5));
  const next_state_part_27 = m.mux(next_state_part_26, next_state_part_25, next_state_part_24);
  const next_state_part_28 = int_activate.or(start_thread);
  const next_state_part_29 = rst_thread.or(thaw_thread);
  const next_state_part_30 = m.mux(next_state_part_29, m.lit(1, 5), m.mux(next_state_part_28, m.lit(25, 5), thr_state));
  const next_state_part_31 = thr_state.eq(m.lit(2, 5));
  const next_state_part_32 = m.mux(next_state_part_31, m.mux(nuke_thread, m.lit(0, 5), next_state_part_30), next_state_part_27);
  const next_state_part_33 = m.mux(next_state_part_29, m.lit(1, 5), m.mux(start_thread, m.lit(25, 5), thr_state));
  const next_state_part_34 = thr_state.eq(m.lit(0, 5));
  m.at(source, 71, () => next_state.connect(m.mux(next_state_part_34, next_state_part_33, next_state_part_32)));
  tcr_si.connect(m.lit(0, 5));
  so.connect(m.lit(0, 1));
}));
