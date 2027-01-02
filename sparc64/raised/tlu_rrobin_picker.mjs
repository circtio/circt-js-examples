// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: tlu_rrobin_picker.v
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
// T1-CPU/tlu/tlu_rrobin_picker.v:33 (fixed configuration)
import { defineModule } from '@circt/circt';
import dffr_s_8Module from './dffr_s_8.mjs';

const source = "T1-CPU/tlu/tlu_rrobin_picker.v";
export default defineModule("tlu_rrobin_picker", m => m.at(source, 33, () => {
  const pick_one_hot = m.output("pick_one_hot", 4);
  const events = m.input("events", 4);
  const tlu_rst_l = m.input("tlu_rst_l", 1);
  const clk = m.input("clk", 1);

  const tlu_rst = m.wire("tlu_rst", 1);
  const pick_status_reset = m.wire("pick_status_reset", 1);
  const pick_status_in = m.wire("pick_status_in", 4);
  const pick_status = m.wire("pick_status", 4);
  const events_unpicked = m.wire("events_unpicked", 1);
  const pe_mask = m.wire("pe_mask", 4);
  const dffre_pick_status_q = m.wire("dffre_pick_status_q", 4);
  const dffre_pick_status_se = m.wire("dffre_pick_status_se", 1);
  const dffre_pick_status_si = m.wire("dffre_pick_status_si", 4);
  const pick_one_hot_0_0 = m.wire("pick_one_hot_0_0", 1);
  const pick_one_hot_1_1 = m.wire("pick_one_hot_1_1", 1);
  const pick_one_hot_2_2 = m.wire("pick_one_hot_2_2", 1);
  const pick_one_hot_3_3 = m.wire("pick_one_hot_3_3", 1);

  const dffre_pick_status = m.instance("dffre_pick_status", dffr_s_8Module, { SIZE: 4 });
  dffre_pick_status.field("din").connect(pick_status_in);
  dffre_pick_status.field("clk").connect(clk);
  dffre_pick_status.field("rst").connect(pick_status_reset);
  dffre_pick_status_q.connect(dffre_pick_status.field("q"));
  dffre_pick_status.field("se").connect(dffre_pick_status_se);
  dffre_pick_status.field("si").connect(dffre_pick_status_si);

  m.at(source, 62, () => tlu_rst.connect(tlu_rst_l.not()));
  const events_unpicked_part = events.and(pick_status.not());
  m.at(source, 64, () => events_unpicked.connect(events_unpicked_part.orR()));
  m.at(source, 68, () => pe_mask.connect(m.mux(events_unpicked, events_unpicked_part, events)));
  m.at(source, 95, () => pick_status_reset.connect(pick_status.or(pick_one_hot).andR().or(tlu_rst)));
  m.at(source, 96, () => pick_status_in.connect(pick_status.or(pick_one_hot)));
  m.at(source, 99, () => pick_status.connect(dffre_pick_status_q));
  dffre_pick_status_se.connect(m.lit(0, 1));
  dffre_pick_status_si.connect(m.lit(0, 4));
  pick_one_hot_0_0.connect(pe_mask.bits(0));
  pick_one_hot_1_1.connect(pe_mask.bits(1).and(pe_mask.bits(0).not()));
  pick_one_hot_2_2.connect(pe_mask.bits(2).and(pe_mask.bits(1, 0).orR().not()));
  pick_one_hot_3_3.connect(pe_mask.bits(3).and(pe_mask.bits(2, 0).orR().not()));
  m.at(source, 80, () => pick_one_hot.connect(m.cat(pick_one_hot_3_3, pick_one_hot_2_2, pick_one_hot_1_1, pick_one_hot_0_0)));
}));
