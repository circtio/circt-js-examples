// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_ifu_swpla.v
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
// T1-CPU/ifu/sparc_ifu_swpla.v:31 (fixed configuration)
import { defineModule } from '@circt/circt';
import sink_240Module from './sink_240.mjs';

const source = "T1-CPU/ifu/sparc_ifu_swpla.v";
export default defineModule("sparc_ifu_swpla", m => m.at(source, 31, () => {
  const out = m.output("out", 1);
  const in_1 = m.input("in", 32);

  const s0 = m.instance("s0", sink_240Module, { SIZE: 32 });
  s0.field("in").connect(in_1);

  const out_part = in_1.bits(22, 21).eq(m.lit(1, 2));
  const out_part_1 = out_part.not();
  const out_part_2 = in_1.bits(22, 19);
  const out_part_3 = in_1.bits(23);
  const out_part_4 = out_part_3.not().and(out_part_2.eq(m.lit(14, 4)));
  const out_part_5 = in_1.bits(24);
  const out_part_6 = out_part_5.or(out_part_3).or(in_1.bits(21).not());
  const out_part_7 = m.mux(out_part_6, m.lit(1, 1), m.mux(out_part_4, m.lit(0, 1), out_part_1));
  const out_part_8 = out_part_2.eq(m.lit(12, 4)).or(out_part_2.eq(m.lit(15, 4)));
  const out_part_9 = out_part_8.not();
  const out_part_10 = in_1.bits(22);
  const out_part_11 = out_part_10.eq(m.lit(0, 1));
  const out_part_12 = out_part_2.eq(m.lit(4, 4));
  const out_part_13 = m.mux(out_part_12, m.lit(1, 1), m.mux(out_part_11, m.lit(0, 1), out_part_9));
  const out_part_14 = out_part_10.eq(m.lit(1, 1)).and(in_1.bits(20, 19).eq(m.lit(0, 2)));
  const out_part_15 = out_part_14.not();
  const out_part_16 = out_part_5.eq(m.lit(0, 1));
  const out_part_17 = m.mux(out_part_16, m.mux(out_part_11, m.lit(0, 1), out_part_15), out_part_13);
  const out_part_18 = in_1.bits(24, 23).eq(m.lit(3, 2));
  const out_part_19 = in_1.bits(31, 30);
  const out_part_20 = out_part_19.eq(m.lit(2, 2));
  const out_part_21 = m.mux(out_part_20, m.mux(out_part_18, m.lit(1, 1), out_part_17), out_part_7);
  const out_part_22 = in_1.bits(24, 22).eq(m.lit(4, 3));
  const out_part_23 = out_part_22.not();
  const out_part_24 = out_part_19.eq(m.lit(0, 2));
  const out_part_25 = out_part_19.eq(m.lit(1, 2));
  m.at(source, 45, () => out.connect(m.mux(out_part_25, m.lit(1, 1), m.mux(out_part_24, out_part_23, out_part_21))));
}));
