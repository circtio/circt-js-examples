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
// T1-common/common/swrvr_clib.v:552 (reusable configuration)
import { defineModule } from '@circt/circt';

const source = "T1-common/common/swrvr_clib.v";
export default defineModule("mux2ds", { SIZE: 8 }, (m, p) => m.at(source, 552, () => {
  const dout = m.output("dout", p.SIZE);
  const in0 = m.input("in0", p.SIZE);
  const in1 = m.input("in1", p.SIZE);
  const sel0 = m.input("sel0", 1);
  const sel1 = m.input("sel1", 1);

  const sel = m.wire("sel", 2);

  const sel_part = m.cat(sel1, sel0);
  m.at(source, 573, () => sel.connect(sel_part));
  const dout_part = sel_part.eq(m.lit(2, 2));
  const dout_part_1 = sel_part.eq(m.lit(1, 2));
  m.at(source, 575, () => dout.connect(m.mux(dout_part_1, in0, m.mux(dout_part, in1, m.lit(0, p.SIZE)))));
}));
