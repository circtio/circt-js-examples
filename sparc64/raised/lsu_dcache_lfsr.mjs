// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: lsu_dcache_lfsr.v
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
// T1-CPU/lsu/lsu_dcache_lfsr.v:27 (fixed configuration)
import { defineModule } from '@circt/circt';
import dff_s_17Module from './dff_s_17.mjs';

const source = "T1-CPU/lsu/lsu_dcache_lfsr.v";
export default defineModule("lsu_dcache_lfsr", m => m.at(source, 27, () => {
  const out = m.output("out", 2);
  const advance = m.input("advance", 1);
  const clk = m.input("clk", 1);
  const se = m.input("se", 1);
  const si = m.input("si", 1);
  const so = m.input("so", 1);
  const reset = m.input("reset", 1);

  const q_next = m.wire("q_next", 5);
  const q = m.wire("q", 5);
  const lfsr_reg_si = m.wire("lfsr_reg_si", 5);

  const lfsr_reg = m.instance("lfsr_reg", dff_s_17Module, { SIZE: 5 });
  lfsr_reg.field("din").connect(q_next);
  lfsr_reg.field("clk").connect(clk);
  q.connect(lfsr_reg.field("q"));
  lfsr_reg.field("se").connect(se);
  lfsr_reg.field("si").connect(lfsr_reg_si);

  const q_next_part = q.bits(1);
  const q_next_part_1 = q.bits(0);
  const q_next_part_2 = m.cat(m.lit(0, 3), q_next_part_1, m.lit(0, 1));
  const q_next_part_3 = m.cat(q_next_part_2.bits(4, 3), q_next_part, q_next_part_2.bits(1, 0));
  const q_next_part_4 = q.bits(2);
  const q_next_part_5 = m.cat(q_next_part_3.bits(4), q_next_part_4, q_next_part_3.bits(2, 0));
  const q_next_part_6 = m.cat(m.cat(q.bits(3), q_next_part_5.bits(3, 0)).bits(4, 1), q_next_part.xor(q.bits(4)));
  m.at(source, 56, () => q_next.connect(m.mux(reset, m.lit(31, 5), m.mux(advance, q_next_part_6, q))));
  m.at(source, 73, () => out.connect(m.cat(q_next_part_1, q_next_part_4)));
  lfsr_reg_si.connect(m.lit(0, 5));
}));
