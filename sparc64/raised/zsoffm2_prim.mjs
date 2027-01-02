// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: u1.behV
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
// T1-common/u1/u1.V:4080 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-common/u1/u1.V";
export default defineModule("zsoffm2_prim", m => m.at(source, 4080, () => {
  const q = m.output("q", 1);
  const so = m.output("so", 1);
  const ck = m.input("ck", 1);
  const d0 = m.input("d0", 1);
  const d1 = m.input("d1", 1);
  const s = m.input("s", 1);
  const se = m.input("se", 1);
  const sd = m.input("sd", 1);

  const q_r = m.wire("q_r", 1);

  m.at(source, 4086, () => q.connect(q_r));
  m.at(source, 4087, () => so.connect(q_r));

  const ck_clock = ck.asClock();
  const q_r_reg = m.reg("q_r_reg", 1, { clock: ck_clock });
  m.dontTouch(q_r_reg);
  q_r.connect(q_r_reg);
  m.at(source, 4084, () => q_r_reg.connect(m.mux(se, sd, m.mux(s, d1, d0))));
}));
