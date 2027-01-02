// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_exu_rml_inc3.v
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
// T1-CPU/exu/sparc_exu_rml_inc3.v:21 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-CPU/exu/sparc_exu_rml_inc3.v";
export default defineModule("sparc_exu_rml_inc3", m => m.at(source, 21, () => {
  const dout = m.output("dout", 3);
  const din = m.input("din", 3);
  const inc = m.input("inc", 1);

  const dout_0_0 = m.wire("dout_0_0", 1);
  const dout_1_1 = m.wire("dout_1_1", 1);
  const dout_2_2 = m.wire("dout_2_2", 1);

  const dout_0_0_part = din.bits(0);
  const dout_0_0_part_1 = dout_0_0_part.not();
  dout_0_0.connect(dout_0_0_part_1);
  const dout_1_1_part = inc.not();
  const dout_1_1_part_1 = din.bits(1);
  const dout_1_1_part_2 = dout_1_1_part_1.not();
  const dout_1_1_part_3 = dout_1_1_part_2.and(dout_0_0_part_1).and(dout_1_1_part).or(dout_1_1_part_1.and(dout_0_0_part_1).and(inc));
  dout_1_1.connect(dout_1_1_part_3.or(dout_1_1_part_2.and(dout_0_0_part).and(inc)).or(dout_1_1_part_1.and(dout_0_0_part).and(dout_1_1_part)));
  const dout_2_2_part = din.bits(2);
  const dout_2_2_part_1 = dout_2_2_part.not();
  const dout_2_2_part_2 = dout_2_2_part_1.and(dout_1_1_part_1).and(dout_0_0_part).and(inc);
  const dout_2_2_part_3 = dout_2_2_part_1.and(dout_1_1_part_2).and(dout_0_0_part_1).and(dout_1_1_part);
  const dout_2_2_part_4 = dout_2_2_part_3.or(dout_2_2_part_2).or(dout_2_2_part.and(dout_1_1_part_1).and(dout_0_0_part_1));
  dout_2_2.connect(dout_2_2_part_4.or(dout_2_2_part.and(dout_1_1_part_2).and(inc)).or(dout_2_2_part.and(dout_0_0_part).and(dout_1_1_part)));
  m.at(source, 40, () => dout.connect(m.cat(dout_2_2, dout_1_1, dout_0_0)));
}));
