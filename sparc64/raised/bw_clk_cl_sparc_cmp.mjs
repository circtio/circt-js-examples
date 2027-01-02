// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: bw_clk_cl_sparc_cmp.v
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
// T1-CPU/rtl/bw_clk_cl_sparc_cmp.v:22 (fixed configuration)
import { defineModule } from '@circt/circt';
import cluster_headerModule from './cluster_header.mjs';

const source = "T1-CPU/rtl/bw_clk_cl_sparc_cmp.v";
export default defineModule("bw_clk_cl_sparc_cmp", m => m.at(source, 22, () => {
  const so = m.output("so", 1);
  const rclk = m.output("rclk", 1);
  const dbginit_l = m.output("dbginit_l", 1);
  const cluster_grst_l = m.output("cluster_grst_l", 1);
  const si = m.input("si", 1);
  const se = m.input("se", 1);
  const grst_l = m.input("grst_l", 1);
  const gdbginit_l = m.input("gdbginit_l", 1);
  const gclk = m.input("gclk", 1);
  const cluster_cken = m.input("cluster_cken", 1);
  const arst_l = m.input("arst_l", 1);
  const adbginit_l = m.input("adbginit_l", 1);

  const I0 = m.instance("I0", cluster_headerModule);
  dbginit_l.connect(I0.field("dbginit_l"));
  cluster_grst_l.connect(I0.field("cluster_grst_l"));
  rclk.connect(I0.field("rclk"));
  so.connect(I0.field("so"));
  I0.field("gclk").connect(gclk);
  I0.field("cluster_cken").connect(cluster_cken);
  I0.field("arst_l").connect(arst_l);
  I0.field("grst_l").connect(grst_l);
  I0.field("adbginit_l").connect(adbginit_l);
  I0.field("gdbginit_l").connect(gdbginit_l);
  I0.field("si").connect(si);
  I0.field("se").connect(se);
}));
