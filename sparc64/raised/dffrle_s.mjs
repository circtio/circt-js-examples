// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: swrvr_clib.v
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
// T1-common/common/swrvr_clib.v:329 (reusable configuration)
import { defineModule } from '@circt/circt';

const source = "T1-common/common/swrvr_clib.v";
export default defineModule("dffrle_s", { SIZE: 41 }, (m, p) => m.at(source, 329, () => {
  const din = m.input("din", p.SIZE);
  const rst_l = m.input("rst_l", 1);
  const en = m.input("en", 1);
  const clk = m.input("clk", 1);
  const q = m.output("q", p.SIZE);
  const se = m.input("se", 1);
  const si = m.input("si", p.SIZE);
  const so = m.output("so", p.SIZE);

  so.connect(m.lit(0, p.SIZE));

  const clk_clock = clk.asClock();
  const q_reg = m.reg("q_reg", p.SIZE, { clock: clk_clock });
  m.dontTouch(q_reg);
  q.connect(q_reg);
  m.at(source, 358, () => q_reg.connect(m.mux(rst_l, m.mux(en, din, q), m.lit(0, p.SIZE))));
}));
