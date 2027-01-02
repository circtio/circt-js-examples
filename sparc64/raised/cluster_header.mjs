// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: cluster_header.v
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
// T1-common/common/cluster_header.v:25 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-common/common/cluster_header.v";
export default defineModule("cluster_header", m => m.at(source, 25, () => {
  const dbginit_l = m.output("dbginit_l", 1);
  const cluster_grst_l = m.output("cluster_grst_l", 1);
  const rclk = m.output("rclk", 1);
  const so = m.output("so", 1);
  const gclk = m.input("gclk", 1);
  const cluster_cken = m.input("cluster_cken", 1);
  const arst_l = m.input("arst_l", 1);
  const grst_l = m.input("grst_l", 1);
  const adbginit_l = m.input("adbginit_l", 1);
  const gdbginit_l = m.input("gdbginit_l", 1);
  const si = m.input("si", 1);
  const se = m.input("se", 1);

  const rclk_n = m.wire("rclk_n", 1);

  m.at(source, 56, () => rclk.connect(gclk));
  rclk_n.connect(rclk.not());
  so.connect(m.lit(0, 1));

  const rclk_n_clock = rclk_n.asClock();
  const dbginit_l_reg = m.reg("dbginit_l_reg", 1, { clock: rclk_n_clock });
  m.dontTouch(dbginit_l_reg);
  dbginit_l.connect(dbginit_l_reg);
  m.at(source, 58, () => dbginit_l_reg.connect(gdbginit_l));
  const cluster_grst_l_reg = m.reg("cluster_grst_l_reg", 1, { clock: rclk_n_clock });
  m.dontTouch(cluster_grst_l_reg);
  cluster_grst_l.connect(cluster_grst_l_reg);
  m.at(source, 58, () => cluster_grst_l_reg.connect(grst_l));
}));
