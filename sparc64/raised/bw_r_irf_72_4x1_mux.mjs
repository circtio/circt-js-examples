// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: bw_r_irf_register.v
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
// T1-common/srams/bw_r_irf_register.v:266 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-common/srams/bw_r_irf_register.v";
export default defineModule("bw_r_irf_72_4x1_mux", m => m.at(source, 266, () => {
  const sel = m.input("sel", 2);
  const y = m.output("y", 72);
  const x0 = m.input("x0", 72);
  const x1 = m.input("x1", 72);
  const x2 = m.input("x2", 72);
  const x3 = m.input("x3", 72);

  const y_part = sel.eq(m.lit(2, 2));
  const y_part_1 = sel.eq(m.lit(1, 2));
  const y_part_2 = sel.eq(m.lit(0, 2));
  m.at(source, 275, () => y.connect(m.mux(y_part_2, x0, m.mux(y_part_1, x1, m.mux(y_part, x2, x3)))));
}));
