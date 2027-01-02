// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: lsu_pcx_qmon.v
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
// T1-CPU/lsu/lsu_pcx_qmon.v:35 (fixed configuration)
import { defineModule } from '@circt/circt';
import dffrl_asyncModule from './dffrl_async.mjs';
import dffre_sModule from './dffre_s.mjs';

const source = "T1-CPU/lsu/lsu_pcx_qmon.v";
export default defineModule("lsu_pcx_qmon", m => m.at(source, 35, () => {
  const so = m.output("so", 1);
  const qwrite = m.output("qwrite", 1);
  const sel_qentry0 = m.output("sel_qentry0", 1);
  const rclk = m.input("rclk", 1);
  const grst_l = m.input("grst_l", 1);
  const arst_l = m.input("arst_l", 1);
  const si = m.input("si", 1);
  const se = m.input("se", 1);
  const send_by_pcx = m.input("send_by_pcx", 1);
  const send_to_pcx = m.input("send_to_pcx", 1);

  const clk = m.wire("clk", 1);
  const reset = m.wire("reset", 1);
  const dbb_reset_l = m.wire("dbb_reset_l", 1);
  const entry0_rst = m.wire("entry0_rst", 1);
  const entry1_rst = m.wire("entry1_rst", 1);
  const entry0_en = m.wire("entry0_en", 1);
  const entry1_en = m.wire("entry1_en", 1);
  const entry0_din = m.wire("entry0_din", 1);
  const entry1_din = m.wire("entry1_din", 1);
  const entry0_full = m.wire("entry0_full", 1);
  const entry1_full = m.wire("entry1_full", 1);
  const rstff_si = m.wire("rstff_si", 1);
  const qstate_entry0_se = m.wire("qstate_entry0_se", 1);
  const qstate_entry0_si = m.wire("qstate_entry0_si", 1);
  const qstate_entry1_se = m.wire("qstate_entry1_se", 1);
  const qstate_entry1_si = m.wire("qstate_entry1_si", 1);

  const rstff = m.instance("rstff", dffrl_asyncModule, { SIZE: 1 });
  rstff.field("din").connect(grst_l);
  rstff.field("clk").connect(clk);
  rstff.field("rst_l").connect(arst_l);
  dbb_reset_l.connect(rstff.field("q"));
  rstff.field("se").connect(se);
  rstff.field("si").connect(rstff_si);

  const qstate_entry0 = m.instance("qstate_entry0", dffre_sModule, { SIZE: 1 });
  qstate_entry0.field("din").connect(entry0_din);
  qstate_entry0.field("rst").connect(entry0_rst);
  qstate_entry0.field("en").connect(entry0_en);
  qstate_entry0.field("clk").connect(clk);
  entry0_full.connect(qstate_entry0.field("q"));
  qstate_entry0.field("se").connect(qstate_entry0_se);
  qstate_entry0.field("si").connect(qstate_entry0_si);

  const qstate_entry1 = m.instance("qstate_entry1", dffre_sModule, { SIZE: 1 });
  qstate_entry1.field("din").connect(entry1_din);
  qstate_entry1.field("rst").connect(entry1_rst);
  qstate_entry1.field("en").connect(entry1_en);
  qstate_entry1.field("clk").connect(clk);
  entry1_full.connect(qstate_entry1.field("q"));
  qstate_entry1.field("se").connect(qstate_entry1_se);
  qstate_entry1.field("si").connect(qstate_entry1_si);

  m.at(source, 67, () => reset.connect(dbb_reset_l.not()));
  m.at(source, 68, () => clk.connect(rclk));
  m.at(source, 107, () => entry0_rst.connect(reset.or(send_by_pcx.and(entry0_en.not()))));
  m.at(source, 109, () => entry0_en.connect(entry1_full.and(send_by_pcx).or(entry0_full.and(send_by_pcx.not()).not().and(send_to_pcx))));
  m.at(source, 111, () => entry0_din.connect(entry0_en));
  m.at(source, 120, () => entry1_rst.connect(reset.or(send_by_pcx.and(entry1_en.not()))));
  m.at(source, 122, () => entry1_en.connect(entry0_full.and(send_to_pcx).and(send_by_pcx.and(entry1_full.not()).not())));
  m.at(source, 124, () => entry1_din.connect(entry1_en));
  m.at(source, 133, () => qwrite.connect(entry1_full.not()));
  m.at(source, 135, () => sel_qentry0.connect(entry0_full.not().and(send_to_pcx.not())));
  rstff_si.connect(m.lit(0, 1));
  qstate_entry0_se.connect(m.lit(0, 1));
  qstate_entry0_si.connect(m.lit(0, 1));
  qstate_entry1_se.connect(m.lit(0, 1));
  qstate_entry1_si.connect(m.lit(0, 1));
  so.connect(m.lit(0, 1));
}));
