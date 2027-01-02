// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_ifu_sscan.v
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
// T1-CPU/ifu/sparc_ifu_sscan.v:21 (fixed configuration)
import { defineModule } from '@circt/circt';
import dff_sModule from './dff_s.mjs';
import dffe_s_75Module from './dffe_s_75.mjs';
import dff_s_76Module from './dff_s_76.mjs';
import sink_77Module from './sink_77.mjs';

const source = "T1-CPU/ifu/sparc_ifu_sscan.v";
export default defineModule("sparc_ifu_sscan", m => m.at(source, 21, () => {
  const ctu_sscan_snap = m.input("ctu_sscan_snap", 1);
  const ctu_sscan_se = m.input("ctu_sscan_se", 1);
  const ctu_tck = m.input("ctu_tck", 1);
  const lsu_sscan_test_data = m.input("lsu_sscan_test_data", 16);
  const tlu_sscan_test_data = m.input("tlu_sscan_test_data", 63);
  const swl_sscan_thrstate = m.input("swl_sscan_thrstate", 11);
  const ifq_sscan_test_data = m.input("ifq_sscan_test_data", 4);
  const sparc_sscan_so = m.output("sparc_sscan_so", 1);
  const rclk = m.input("rclk", 1);
  const si = m.input("si", 1);
  const so = m.output("so", 1);
  const se = m.input("se", 1);

  const snap_f = m.wire("snap_f", 1);
  const snap_data = m.wire("snap_data", 94);
  const snap_data_f = m.wire("snap_data_f", 94);
  const snap_data_ff = m.wire("snap_data_ff", 94);
  const snap_inst0_si = m.wire("snap_inst0_si", 1);
  const snap_inst1_si = m.wire("snap_inst1_si", 94);
  const snap_inst2_si = m.wire("snap_inst2_si", 94);

  const snap_inst0 = m.instance("snap_inst0", dff_sModule, { SIZE: 1 });
  snap_inst0.field("din").connect(ctu_sscan_snap);
  snap_inst0.field("clk").connect(rclk);
  snap_f.connect(snap_inst0.field("q"));
  snap_inst0.field("se").connect(se);
  snap_inst0.field("si").connect(snap_inst0_si);

  const snap_inst1 = m.instance("snap_inst1", dffe_s_75Module, { SIZE: 94 });
  snap_inst1.field("din").connect(snap_data);
  snap_inst1.field("en").connect(snap_f);
  snap_inst1.field("clk").connect(rclk);
  snap_data_f.connect(snap_inst1.field("q"));
  snap_inst1.field("se").connect(se);
  snap_inst1.field("si").connect(snap_inst1_si);

  const snap_inst2 = m.instance("snap_inst2", dff_s_76Module, { SIZE: 94 });
  snap_inst2.field("din").connect(snap_data_f);
  snap_inst2.field("clk").connect(ctu_tck);
  snap_data_ff.connect(snap_inst2.field("q"));
  snap_inst2.field("se").connect(ctu_sscan_se);
  snap_inst2.field("si").connect(snap_inst2_si);

  const s0 = m.instance("s0", sink_77Module, { SIZE: 94 });
  s0.field("in").connect(snap_data_ff);

  m.at(source, 51, () => snap_data.connect(m.cat(ifq_sscan_test_data, tlu_sscan_test_data, lsu_sscan_test_data, swl_sscan_thrstate)));
  m.at(source, 63, () => sparc_sscan_so.connect(m.lit(0, 1)));
  snap_inst0_si.connect(m.lit(0, 1));
  snap_inst1_si.connect(m.lit(0, 94));
  snap_inst2_si.connect(m.lit(0, 94));
  so.connect(m.lit(0, 1));
}));
