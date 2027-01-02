// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_exu_rndrob.v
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
// T1-CPU/exu/sparc_exu_rndrob.v:30 (fixed configuration)
import { defineModule } from '@circt/circt';
import dffr_s_8Module from './dffr_s_8.mjs';

const source = "T1-CPU/exu/sparc_exu_rndrob.v";
export default defineModule("sparc_exu_rndrob", m => m.at(source, 30, () => {
  const grant_vec = m.output("grant_vec", 4);
  const clk = m.input("clk", 1);
  const reset = m.input("reset", 1);
  const se = m.input("se", 1);
  const req_vec = m.input("req_vec", 4);
  const advance = m.input("advance", 1);

  const pv = m.wire("pv", 4);
  const next_pv = m.wire("next_pv", 4);
  const park_vec = m.wire("park_vec", 4);
  const park_reg_q = m.wire("park_reg_q", 4);
  const park_reg_si = m.wire("park_reg_si", 4);
  const grant_vec_0_0 = m.wire("grant_vec_0_0", 1);
  const grant_vec_1_1 = m.wire("grant_vec_1_1", 1);
  const grant_vec_2_2 = m.wire("grant_vec_2_2", 1);
  const grant_vec_3_3 = m.wire("grant_vec_3_3", 1);

  const park_reg = m.instance("park_reg", dffr_s_8Module, { SIZE: 4 });
  park_reg.field("din").connect(next_pv);
  park_reg.field("clk").connect(clk);
  park_reg.field("rst").connect(reset);
  park_reg_q.connect(park_reg.field("q"));
  park_reg.field("se").connect(se);
  park_reg.field("si").connect(park_reg_si);

  m.at(source, 49, () => next_pv.connect(m.mux(advance, grant_vec, park_vec)));
  m.at(source, 57, () => park_vec.connect(pv));
  m.at(source, 53, () => pv.connect(park_reg_q));
  park_reg_si.connect(m.lit(0, 4));
  const grant_vec_0_0_part = req_vec.bits(3);
  const grant_vec_0_0_part_1 = grant_vec_0_0_part.not();
  const grant_vec_0_0_part_2 = req_vec.bits(2);
  const grant_vec_0_0_part_3 = grant_vec_0_0_part_2.not();
  const grant_vec_0_0_part_4 = req_vec.bits(1);
  const grant_vec_0_0_part_5 = grant_vec_0_0_part_4.not();
  const grant_vec_0_0_part_6 = grant_vec_0_0_part_5.and(grant_vec_0_0_part_3).and(grant_vec_0_0_part_1);
  const grant_vec_0_0_part_7 = req_vec.bits(0);
  const grant_vec_0_0_part_8 = park_vec.bits(1);
  const grant_vec_0_0_part_9 = grant_vec_0_0_part_8.and(grant_vec_0_0_part_3);
  const grant_vec_0_0_part_10 = grant_vec_0_0_part_9.and(grant_vec_0_0_part_1).and(grant_vec_0_0_part_7);
  const grant_vec_0_0_part_11 = park_vec.bits(2);
  const grant_vec_0_0_part_12 = grant_vec_0_0_part_11.and(grant_vec_0_0_part_1);
  const grant_vec_0_0_part_13 = park_vec.bits(3);
  const grant_vec_0_0_part_14 = grant_vec_0_0_part_13.and(grant_vec_0_0_part_7).or(grant_vec_0_0_part_12.and(grant_vec_0_0_part_7));
  grant_vec_0_0.connect(grant_vec_0_0_part_14.or(grant_vec_0_0_part_10).or(grant_vec_0_0_part_6));
  const grant_vec_1_1_part = grant_vec_0_0_part_7.not();
  const grant_vec_1_1_part_1 = grant_vec_0_0_part_4.and(grant_vec_0_0_part_3).and(grant_vec_0_0_part_1);
  const grant_vec_1_1_part_2 = grant_vec_0_0_part_12.and(grant_vec_1_1_part).and(grant_vec_0_0_part_4);
  const grant_vec_1_1_part_3 = grant_vec_0_0_part_13.and(grant_vec_1_1_part);
  const grant_vec_1_1_part_4 = park_vec.bits(0);
  const grant_vec_1_1_part_5 = grant_vec_1_1_part_4.and(grant_vec_0_0_part_4).or(grant_vec_1_1_part_3.and(grant_vec_0_0_part_4));
  grant_vec_1_1.connect(grant_vec_1_1_part_5.or(grant_vec_1_1_part_2).or(grant_vec_1_1_part_1.and(grant_vec_1_1_part)));
  const grant_vec_2_2_part = grant_vec_0_0_part_2.and(grant_vec_0_0_part_1).and(grant_vec_1_1_part);
  const grant_vec_2_2_part_1 = grant_vec_1_1_part_3.and(grant_vec_0_0_part_5).and(grant_vec_0_0_part_2);
  const grant_vec_2_2_part_2 = grant_vec_1_1_part_4.and(grant_vec_0_0_part_5);
  const grant_vec_2_2_part_3 = grant_vec_0_0_part_8.and(grant_vec_0_0_part_2).or(grant_vec_2_2_part_2.and(grant_vec_0_0_part_2));
  grant_vec_2_2.connect(grant_vec_2_2_part_3.or(grant_vec_2_2_part_1).or(grant_vec_2_2_part.and(grant_vec_0_0_part_5)));
  const grant_vec_3_3_part = grant_vec_0_0_part.and(grant_vec_1_1_part).and(grant_vec_0_0_part_5);
  const grant_vec_3_3_part_1 = grant_vec_2_2_part_2.and(grant_vec_0_0_part_3).and(grant_vec_0_0_part);
  const grant_vec_3_3_part_2 = grant_vec_0_0_part_11.and(grant_vec_0_0_part).or(grant_vec_0_0_part_9.and(grant_vec_0_0_part));
  grant_vec_3_3.connect(grant_vec_3_3_part_2.or(grant_vec_3_3_part_1).or(grant_vec_3_3_part.and(grant_vec_0_0_part_3)));
  m.at(source, 76, () => grant_vec.connect(m.cat(grant_vec_3_3, grant_vec_2_2, grant_vec_1_1, grant_vec_0_0)));
}));
