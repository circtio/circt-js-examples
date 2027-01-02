// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_exu_ecl_cnt6.v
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
// T1-CPU/exu/sparc_exu_ecl_cnt6.v:26 (fixed configuration)
import { defineModule } from '@circt/circt';
import dff_s_11Module from './dff_s_11.mjs';

const source = "T1-CPU/exu/sparc_exu_ecl_cnt6.v";
export default defineModule("sparc_exu_ecl_cnt6", m => m.at(source, 26, () => {
  const cntr = m.output("cntr", 6);
  const reset = m.input("reset", 1);
  const clk = m.input("clk", 1);
  const se = m.input("se", 1);

  const next_cntr = m.wire("next_cntr", 6);
  const tog1 = m.wire("tog1", 1);
  const tog2 = m.wire("tog2", 1);
  const tog3 = m.wire("tog3", 1);
  const tog4 = m.wire("tog4", 1);
  const tog5 = m.wire("tog5", 1);
  const cntr_dff_q = m.wire("cntr_dff_q", 6);
  const cntr_dff_si = m.wire("cntr_dff_si", 6);
  const next_cntr_0_0 = m.wire("next_cntr_0_0", 1);
  const next_cntr_1_1 = m.wire("next_cntr_1_1", 1);
  const next_cntr_2_2 = m.wire("next_cntr_2_2", 1);
  const next_cntr_3_3 = m.wire("next_cntr_3_3", 1);
  const next_cntr_4_4 = m.wire("next_cntr_4_4", 1);
  const next_cntr_5_5 = m.wire("next_cntr_5_5", 1);

  const cntr_dff = m.instance("cntr_dff", dff_s_11Module, { SIZE: 6 });
  cntr_dff.field("din").connect(next_cntr);
  cntr_dff.field("clk").connect(clk);
  cntr_dff_q.connect(cntr_dff.field("q"));
  cntr_dff.field("se").connect(se);
  cntr_dff.field("si").connect(cntr_dff_si);

  const tog1_part = cntr.bits(0);
  m.at(source, 45, () => tog1.connect(tog1_part));
  const tog2_part = cntr.bits(1);
  m.at(source, 46, () => tog2.connect(tog1_part.and(tog2_part)));
  const tog3_part = cntr.bits(2);
  m.at(source, 47, () => tog3.connect(tog1_part.and(tog2_part).and(tog3_part)));
  const tog4_part = cntr.bits(3);
  m.at(source, 48, () => tog4.connect(tog1_part.and(tog2_part).and(tog3_part).and(tog4_part)));
  const tog5_part = cntr.bits(4);
  m.at(source, 49, () => tog5.connect(tog1_part.and(tog2_part).and(tog3_part).and(tog4_part).and(tog5_part)));
  m.at(source, 59, () => cntr.connect(cntr_dff_q));
  cntr_dff_si.connect(m.lit(0, 6));
  const next_cntr_0_0_part = reset.not();
  next_cntr_0_0.connect(next_cntr_0_0_part.and(tog1_part.not()));
  next_cntr_1_1.connect(next_cntr_0_0_part.and(tog2_part.not().and(tog1).or(tog2_part.and(tog1.not()))));
  next_cntr_2_2.connect(next_cntr_0_0_part.and(tog3_part.not().and(tog2).or(tog3_part.and(tog2.not()))));
  next_cntr_3_3.connect(next_cntr_0_0_part.and(tog4_part.not().and(tog3).or(tog4_part.and(tog3.not()))));
  next_cntr_4_4.connect(next_cntr_0_0_part.and(tog5_part.not().and(tog4).or(tog5_part.and(tog4.not()))));
  const next_cntr_5_5_part = cntr.bits(5);
  const next_cntr_5_5_part_1 = next_cntr_5_5_part.not().and(tog5).or(next_cntr_5_5_part.and(tog5.not()));
  next_cntr_5_5.connect(next_cntr_0_0_part.and(next_cntr_5_5_part_1));
  m.at(source, 55, () => next_cntr.connect(m.cat(
    next_cntr_5_5, next_cntr_4_4, next_cntr_3_3, next_cntr_2_2, next_cntr_1_1,
    next_cntr_0_0
  )));
}));
