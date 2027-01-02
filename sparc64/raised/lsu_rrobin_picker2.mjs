// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: lsu_rrobin_picker2.v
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
// T1-CPU/lsu/lsu_rrobin_picker2.v:36 (fixed configuration)
import { defineModule } from '@circt/circt';
import dffrl_asyncModule from './dffrl_async.mjs';
import dff_s_5Module from './dff_s_5.mjs';
import dff_sModule from './dff_s.mjs';

const source = "T1-CPU/lsu/lsu_rrobin_picker2.v";
export default defineModule("lsu_rrobin_picker2", m => m.at(source, 36, () => {
  const so = m.output("so", 1);
  const pick_one_hot = m.output("pick_one_hot", 4);
  const rclk = m.input("rclk", 1);
  const grst_l = m.input("grst_l", 1);
  const arst_l = m.input("arst_l", 1);
  const si = m.input("si", 1);
  const se = m.input("se", 1);
  const events = m.input("events", 4);
  const events_picked = m.input("events_picked", 4);
  const thread_force = m.input("thread_force", 4);

  const clk = m.wire("clk", 1);
  const reset = m.wire("reset", 1);
  const dbb_reset_l = m.wire("dbb_reset_l", 1);
  const thread_force_pe_mask = m.wire("thread_force_pe_mask", 4);
  const pick_thread_force_1hot = m.wire("pick_thread_force_1hot", 4);
  const thread_force_events_sel = m.wire("thread_force_events_sel", 1);
  const pick_rrobin_1hot = m.wire("pick_rrobin_1hot", 4);
  const pick_rev_rrobin_1hot = m.wire("pick_rev_rrobin_1hot", 4);
  const pick_rrobin_1hot_mx = m.wire("pick_rrobin_1hot_mx", 4);
  const events_pick_dir_d1 = m.wire("events_pick_dir_d1", 1);
  const events_pick_dir = m.wire("events_pick_dir", 1);
  const pick_rrobin_status_or_one_hot = m.wire("pick_rrobin_status_or_one_hot", 4);
  const pick_rrobin_din = m.wire("pick_rrobin_din", 4);
  const pick_rrobin = m.wire("pick_rrobin", 4);
  const pick_rrobin_reset = m.wire("pick_rrobin_reset", 1);
  const pick_rrobin_dir_upd = m.wire("pick_rrobin_dir_upd", 1);
  const pick_rrobin_events = m.wire("pick_rrobin_events", 4);
  const rstff_si = m.wire("rstff_si", 1);
  const ff_pick_rrobin_q = m.wire("ff_pick_rrobin_q", 4);
  const ff_pick_rrobin_se = m.wire("ff_pick_rrobin_se", 1);
  const ff_pick_rrobin_si = m.wire("ff_pick_rrobin_si", 4);
  const ff_events_pick_dir_se = m.wire("ff_events_pick_dir_se", 1);
  const ff_events_pick_dir_si = m.wire("ff_events_pick_dir_si", 1);
  const pick_thread_force_1hot_0_0 = m.wire("pick_thread_force_1hot_0_0", 1);
  const pick_thread_force_1hot_1_1 = m.wire("pick_thread_force_1hot_1_1", 1);
  const pick_thread_force_1hot_2_2 = m.wire("pick_thread_force_1hot_2_2", 1);
  const pick_thread_force_1hot_3_3 = m.wire("pick_thread_force_1hot_3_3", 1);
  const pick_rrobin_1hot_0_0 = m.wire("pick_rrobin_1hot_0_0", 1);
  const pick_rrobin_1hot_1_1 = m.wire("pick_rrobin_1hot_1_1", 1);
  const pick_rrobin_1hot_2_2 = m.wire("pick_rrobin_1hot_2_2", 1);
  const pick_rrobin_1hot_3_3 = m.wire("pick_rrobin_1hot_3_3", 1);
  const pick_rev_rrobin_1hot_0_0 = m.wire("pick_rev_rrobin_1hot_0_0", 1);
  const pick_rev_rrobin_1hot_1_1 = m.wire("pick_rev_rrobin_1hot_1_1", 1);
  const pick_rev_rrobin_1hot_2_2 = m.wire("pick_rev_rrobin_1hot_2_2", 1);
  const pick_rev_rrobin_1hot_3_3 = m.wire("pick_rev_rrobin_1hot_3_3", 1);

  const rstff = m.instance("rstff", dffrl_asyncModule, { SIZE: 1 });
  rstff.field("din").connect(grst_l);
  rstff.field("clk").connect(clk);
  rstff.field("rst_l").connect(arst_l);
  dbb_reset_l.connect(rstff.field("q"));
  rstff.field("se").connect(se);
  rstff.field("si").connect(rstff_si);

  const ff_pick_rrobin = m.instance("ff_pick_rrobin", dff_s_5Module, { SIZE: 4 });
  ff_pick_rrobin.field("din").connect(pick_rrobin_din);
  ff_pick_rrobin.field("clk").connect(clk);
  ff_pick_rrobin_q.connect(ff_pick_rrobin.field("q"));
  ff_pick_rrobin.field("se").connect(ff_pick_rrobin_se);
  ff_pick_rrobin.field("si").connect(ff_pick_rrobin_si);

  const ff_events_pick_dir = m.instance("ff_events_pick_dir", dff_sModule, { SIZE: 1 });
  ff_events_pick_dir.field("din").connect(events_pick_dir);
  ff_events_pick_dir.field("clk").connect(clk);
  events_pick_dir_d1.connect(ff_events_pick_dir.field("q"));
  ff_events_pick_dir.field("se").connect(ff_events_pick_dir_se);
  ff_events_pick_dir.field("si").connect(ff_events_pick_dir_si);

  m.at(source, 81, () => reset.connect(dbb_reset_l.not()));
  m.at(source, 82, () => clk.connect(rclk));
  m.at(source, 90, () => thread_force_events_sel.connect(events.and(thread_force).orR()));
  m.at(source, 92, () => thread_force_pe_mask.connect(events.and(thread_force)));
  m.at(source, 99, () => pick_rrobin_events.connect(events.and(pick_rrobin.not())));
  m.at(source, 112, () => pick_rrobin_1hot_mx.connect(pick_rev_rrobin_1hot.or(pick_rrobin_1hot)));
  m.at(source, 113, () => pick_one_hot.connect(m.mux(thread_force_events_sel, pick_thread_force_1hot, pick_rrobin_1hot_mx)));
  m.at(source, 125, () => pick_rrobin_status_or_one_hot.connect(pick_rrobin.or(events_picked)));
  const pick_rrobin_reset_part = events.and(pick_rrobin_status_or_one_hot.not()).orR().not();
  m.at(source, 126, () => pick_rrobin_reset.connect(reset.or(pick_rrobin_reset_part)));
  m.at(source, 128, () => pick_rrobin_dir_upd.connect(events.orR().and(pick_rrobin_reset_part)));
  m.at(source, 131, () => pick_rrobin_din.connect(pick_rrobin_status_or_one_hot.and(m.cat(...Array(4).fill(pick_rrobin_reset)).not())));
  const events_pick_dir_part = events_pick_dir_d1.not();
  const events_pick_dir_part_1 = pick_rrobin_dir_upd.not().and(events_pick_dir_d1).or(pick_rrobin_dir_upd.and(events_pick_dir_part));
  m.at(source, 156, () => events_pick_dir.connect(reset.not().and(events_pick_dir_part_1)));
  rstff_si.connect(m.lit(0, 1));
  m.at(source, 135, () => pick_rrobin.connect(ff_pick_rrobin_q));
  ff_pick_rrobin_se.connect(m.lit(0, 1));
  ff_pick_rrobin_si.connect(m.lit(0, 4));
  ff_events_pick_dir_se.connect(m.lit(0, 1));
  ff_events_pick_dir_si.connect(m.lit(0, 1));
  pick_thread_force_1hot_0_0.connect(thread_force_pe_mask.bits(0));
  pick_thread_force_1hot_1_1.connect(thread_force_pe_mask.bits(1).and(thread_force_pe_mask.bits(0).not()));
  pick_thread_force_1hot_2_2.connect(thread_force_pe_mask.bits(2).and(thread_force_pe_mask.bits(1, 0).orR().not()));
  pick_thread_force_1hot_3_3.connect(thread_force_pe_mask.bits(3).and(thread_force_pe_mask.bits(2, 0).orR().not()));
  m.at(source, 96, () => pick_thread_force_1hot.connect(m.cat(
    pick_thread_force_1hot_3_3, pick_thread_force_1hot_2_2, pick_thread_force_1hot_1_1,
    pick_thread_force_1hot_0_0
  )));
  const pick_rrobin_1hot_0_0_part = pick_rrobin_events.bits(0);
  pick_rrobin_1hot_0_0.connect(events_pick_dir_part.and(pick_rrobin_1hot_0_0_part));
  const pick_rrobin_1hot_1_1_part = pick_rrobin_events.bits(1);
  pick_rrobin_1hot_1_1.connect(events_pick_dir_part.and(pick_rrobin_1hot_1_1_part).and(pick_rrobin_1hot_0_0_part.not()));
  const pick_rrobin_1hot_2_2_part = pick_rrobin_events.bits(2);
  pick_rrobin_1hot_2_2.connect(events_pick_dir_part.and(pick_rrobin_1hot_2_2_part).and(pick_rrobin_events.bits(1, 0).orR().not()));
  const pick_rrobin_1hot_3_3_part = pick_rrobin_events.bits(3);
  pick_rrobin_1hot_3_3.connect(events_pick_dir_part.and(pick_rrobin_1hot_3_3_part).and(pick_rrobin_events.bits(2, 0).orR().not()));
  m.at(source, 104, () => pick_rrobin_1hot.connect(m.cat(
    pick_rrobin_1hot_3_3, pick_rrobin_1hot_2_2, pick_rrobin_1hot_1_1, pick_rrobin_1hot_0_0
  )));
  pick_rev_rrobin_1hot_0_0.connect(events_pick_dir_d1.and(pick_rrobin_1hot_0_0_part).and(pick_rrobin_events.bits(3, 1).orR().not()));
  pick_rev_rrobin_1hot_1_1.connect(events_pick_dir_d1.and(pick_rrobin_1hot_1_1_part).and(pick_rrobin_events.bits(3, 2).orR().not()));
  pick_rev_rrobin_1hot_2_2.connect(events_pick_dir_d1.and(pick_rrobin_1hot_2_2_part).and(pick_rrobin_1hot_3_3_part.orR().not()));
  pick_rev_rrobin_1hot_3_3.connect(events_pick_dir_d1.and(pick_rrobin_1hot_3_3_part));
  m.at(source, 110, () => pick_rev_rrobin_1hot.connect(m.cat(
    pick_rev_rrobin_1hot_3_3, pick_rev_rrobin_1hot_2_2, pick_rev_rrobin_1hot_1_1,
    pick_rev_rrobin_1hot_0_0
  )));
  so.connect(m.lit(0, 1));
}));
