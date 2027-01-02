// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: cmp_sram_redhdr.v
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
// T1-common/common/cmp_sram_redhdr.v:46 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-common/common/cmp_sram_redhdr.v";
export default defineModule("cmp_sram_redhdr", m => m.at(source, 46, () => {
  const fuse_ary_wren = m.output("fuse_ary_wren", 1);
  const fuse_ary_rid = m.output("fuse_ary_rid", 6);
  const fuse_ary_repair_value = m.output("fuse_ary_repair_value", 8);
  const fuse_ary_repair_en = m.output("fuse_ary_repair_en", 2);
  const spc_efc_xfuse_data = m.output("spc_efc_xfuse_data", 1);
  const scanout = m.output("scanout", 1);
  const rclk = m.input("rclk", 1);
  const se = m.input("se", 1);
  const scanin = m.input("scanin", 1);
  const arst_l = m.input("arst_l", 1);
  const testmode_l = m.input("testmode_l", 1);
  const efc_spc_fuse_clk1 = m.input("efc_spc_fuse_clk1", 1);
  const efc_spc_fuse_clk2 = m.input("efc_spc_fuse_clk2", 1);
  const efc_spc_xfuse_data = m.input("efc_spc_xfuse_data", 1);
  const efc_spc_xfuse_ashift = m.input("efc_spc_xfuse_ashift", 1);
  const efc_spc_xfuse_dshift = m.input("efc_spc_xfuse_dshift", 1);
  const ary_fuse_repair_value = m.input("ary_fuse_repair_value", 8);
  const ary_fuse_repair_en = m.input("ary_fuse_repair_en", 2);

  m.at(source, 88, () => fuse_ary_wren.connect(m.lit(0, 1)));
  m.at(source, 89, () => fuse_ary_rid.connect(m.lit(0, 6)));
  m.at(source, 90, () => fuse_ary_repair_value.connect(m.lit(0, 8)));
  m.at(source, 91, () => fuse_ary_repair_en.connect(m.lit(0, 2)));
  m.at(source, 92, () => spc_efc_xfuse_data.connect(m.lit(0, 1)));
  m.at(source, 93, () => scanout.connect(m.lit(0, 1)));
}));
