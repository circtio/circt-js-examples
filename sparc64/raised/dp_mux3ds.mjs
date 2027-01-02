// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: swrvr_dlib.v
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
// T1-common/common/swrvr_dlib.v:212 (reusable configuration)
import { defineModule } from '@circt/circt';

const source = "T1-common/common/swrvr_dlib.v";
export default defineModule("dp_mux3ds", { SIZE: 13 }, (m, p) => m.at(source, 212, () => {
  const dout = m.output("dout", p.SIZE);
  const in0 = m.input("in0", p.SIZE);
  const in1 = m.input("in1", p.SIZE);
  const in2 = m.input("in2", p.SIZE);
  const sel0_l = m.input("sel0_l", 1);
  const sel1_l = m.input("sel1_l", 1);
  const sel2_l = m.input("sel2_l", 1);

  const sel = m.wire("sel", 3);

  const sel_part = m.cat(sel2_l, sel1_l, sel0_l);
  m.at(source, 235, () => sel.connect(sel_part));
  const dout_part = sel_part.eq(m.lit(3, 3));
  const dout_part_1 = sel_part.eq(m.lit(5, 3));
  const dout_part_2 = m.mux(dout_part_1, in1, m.mux(dout_part, in2, m.lit(0, p.SIZE)));
  const dout_part_3 = sel_part.eq(m.lit(6, 3));
  m.at(source, 237, () => dout.connect(m.mux(dout_part_3, in0, dout_part_2)));
}));
