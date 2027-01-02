// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_ifu_ctr5.v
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
// T1-CPU/ifu/sparc_ifu_ctr5.v:28 (fixed configuration)
import { defineModule } from '@circt/circt';
import dff_s_17Module from './dff_s_17.mjs';

const source = "T1-CPU/ifu/sparc_ifu_ctr5.v";
export default defineModule("sparc_ifu_ctr5", m => m.at(source, 28, () => {
  const limit = m.output("limit", 1);
  const so = m.output("so", 1);
  const clk = m.input("clk", 1);
  const se = m.input("se", 1);
  const si = m.input("si", 1);
  const rst_ctr_l = m.input("rst_ctr_l", 1);

  const count = m.wire("count", 5);
  const count_nxt = m.wire("count_nxt", 5);
  const sum = m.wire("sum", 5);
  const cnt_reg_si = m.wire("cnt_reg_si", 5);
  const sum_0_0 = m.wire("sum_0_0", 1);
  const sum_1_1 = m.wire("sum_1_1", 1);
  const sum_2_2 = m.wire("sum_2_2", 1);
  const sum_3_3 = m.wire("sum_3_3", 1);
  const sum_4_4 = m.wire("sum_4_4", 1);

  const cnt_reg = m.instance("cnt_reg", dff_s_17Module, { SIZE: 5 });
  cnt_reg.field("din").connect(count_nxt);
  cnt_reg.field("clk").connect(clk);
  count.connect(cnt_reg.field("q"));
  cnt_reg.field("se").connect(se);
  cnt_reg.field("si").connect(cnt_reg_si);

  m.at(source, 52, () => count_nxt.connect(sum.and(m.cat(...Array(5).fill(rst_ctr_l)))));
  const limit_part = count.bits(3);
  const limit_part_1 = count.bits(4);
  m.at(source, 60, () => limit.connect(limit_part_1.and(limit_part)));
  cnt_reg_si.connect(m.lit(0, 5));
  const sum_0_0_part = count.bits(0);
  sum_0_0.connect(sum_0_0_part.not());
  const sum_1_1_part = count.bits(1);
  sum_1_1.connect(sum_1_1_part.xor(sum_0_0_part));
  const sum_2_2_part = count.bits(2);
  sum_2_2.connect(sum_2_2_part.xor(sum_1_1_part.and(sum_0_0_part)));
  sum_3_3.connect(limit_part.xor(sum_2_2_part.and(sum_1_1_part).and(sum_0_0_part)));
  const sum_4_4_part = limit_part.and(sum_2_2_part).and(sum_1_1_part).and(sum_0_0_part);
  sum_4_4.connect(limit_part_1.xor(sum_4_4_part));
  m.at(source, 51, () => sum.connect(m.cat(sum_4_4, sum_3_3, sum_2_2, sum_1_1, sum_0_0)));
  so.connect(m.lit(0, 1));
}));
