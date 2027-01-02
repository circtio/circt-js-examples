// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: test_stub_scan.v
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
// T1-common/common/test_stub_scan.v:29 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-common/common/test_stub_scan.v";
export default defineModule("test_stub_scan", m => m.at(source, 29, () => {
  const mux_drive_disable = m.output("mux_drive_disable", 1);
  const mem_write_disable = m.output("mem_write_disable", 1);
  const sehold = m.output("sehold", 1);
  const se = m.output("se", 1);
  const testmode_l = m.output("testmode_l", 1);
  const mem_bypass = m.output("mem_bypass", 1);
  const so_0 = m.output("so_0", 1);
  const so_1 = m.output("so_1", 1);
  const so_2 = m.output("so_2", 1);
  const ctu_tst_pre_grst_l = m.input("ctu_tst_pre_grst_l", 1);
  const arst_l = m.input("arst_l", 1);
  const global_shift_enable = m.input("global_shift_enable", 1);
  const ctu_tst_scan_disable = m.input("ctu_tst_scan_disable", 1);
  const ctu_tst_scanmode = m.input("ctu_tst_scanmode", 1);
  const ctu_tst_macrotest = m.input("ctu_tst_macrotest", 1);
  const ctu_tst_short_chain = m.input("ctu_tst_short_chain", 1);
  const long_chain_so_0 = m.input("long_chain_so_0", 1);
  const short_chain_so_0 = m.input("short_chain_so_0", 1);
  const long_chain_so_1 = m.input("long_chain_so_1", 1);
  const short_chain_so_1 = m.input("short_chain_so_1", 1);
  const long_chain_so_2 = m.input("long_chain_so_2", 1);
  const short_chain_so_2 = m.input("short_chain_so_2", 1);

  const pin_based_scan = m.wire("pin_based_scan", 1);
  const short_chain_en = m.wire("short_chain_en", 1);
  const short_chain_select = m.wire("short_chain_select", 1);

  const mux_drive_disable_part = ctu_tst_pre_grst_l.not();
  m.at(source, 133, () => mux_drive_disable.connect(mux_drive_disable_part.or(short_chain_select).or(se)));
  m.at(source, 134, () => mem_write_disable.connect(mux_drive_disable_part.or(se)));
  m.at(source, 135, () => sehold.connect(ctu_tst_macrotest.and(se.not())));
  m.at(source, 136, () => se.connect(global_shift_enable));
  m.at(source, 137, () => testmode_l.connect(ctu_tst_scanmode.not()));
  const mem_bypass_part = testmode_l.not();
  m.at(source, 138, () => mem_bypass.connect(ctu_tst_macrotest.not().and(mem_bypass_part)));
  m.at(source, 139, () => pin_based_scan.connect(ctu_tst_scan_disable));
  m.at(source, 140, () => short_chain_en.connect(pin_based_scan.and(se).not()));
  m.at(source, 141, () => short_chain_select.connect(ctu_tst_short_chain.and(mem_bypass_part).and(short_chain_en)));
  m.at(source, 142, () => so_0.connect(m.mux(short_chain_select, short_chain_so_0, long_chain_so_0)));
  m.at(source, 143, () => so_1.connect(m.mux(short_chain_select, short_chain_so_1, long_chain_so_1)));
  m.at(source, 144, () => so_2.connect(m.mux(short_chain_select, short_chain_so_2, long_chain_so_2)));
}));
