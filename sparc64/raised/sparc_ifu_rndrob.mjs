// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_ifu_rndrob.v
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
// T1-CPU/ifu/sparc_ifu_rndrob.v:31 (fixed configuration)
import { defineModule } from '@circt/circt';
import dff_s_5Module from './dff_s_5.mjs';

const source = "T1-CPU/ifu/sparc_ifu_rndrob.v";
export default defineModule("sparc_ifu_rndrob", m => m.at(source, 31, () => {
  const grant_vec = m.output("grant_vec", 4);
  const so = m.output("so", 1);
  const clk = m.input("clk", 1);
  const reset = m.input("reset", 1);
  const se = m.input("se", 1);
  const si = m.input("si", 1);
  const req_vec = m.input("req_vec", 4);
  const advance = m.input("advance", 1);
  const rst_tri_enable = m.input("rst_tri_enable", 1);

  const next_pv = m.wire("next_pv", 4);
  const pv = m.wire("pv", 4);
  const gv = m.wire("gv", 4);
  const park_vec = m.wire("park_vec", 4);
  const park_reg_si = m.wire("park_reg_si", 4);
  const next_pv_0_0 = m.wire("next_pv_0_0", 1);
  const next_pv_3_1 = m.wire("next_pv_3_1", 3);
  const gv_0_0 = m.wire("gv_0_0", 1);
  const gv_1_1 = m.wire("gv_1_1", 1);
  const gv_2_2 = m.wire("gv_2_2", 1);
  const gv_3_3 = m.wire("gv_3_3", 1);
  const grant_vec_0_0 = m.wire("grant_vec_0_0", 1);
  const grant_vec_3_1 = m.wire("grant_vec_3_1", 3);

  const park_reg = m.instance("park_reg", dff_s_5Module, { SIZE: 4 });
  park_reg.field("din").connect(next_pv);
  park_reg.field("clk").connect(clk);
  park_vec.connect(park_reg.field("q"));
  park_reg.field("se").connect(se);
  park_reg.field("si").connect(park_reg_si);

  m.at(source, 55, () => pv.connect(m.mux(advance, grant_vec, park_vec)));
  park_reg_si.connect(m.lit(0, 4));
  next_pv_0_0.connect(pv.bits(0).or(reset));
  next_pv_3_1.connect(pv.bits(3, 1).and(m.cat(...Array(3).fill(reset.not()))));
  m.at(source, 59, () => next_pv.connect(m.cat(next_pv_3_1, next_pv_0_0)));
  const gv_0_0_part = req_vec.bits(3);
  const gv_0_0_part_1 = gv_0_0_part.not();
  const gv_0_0_part_2 = req_vec.bits(2);
  const gv_0_0_part_3 = gv_0_0_part_2.not();
  const gv_0_0_part_4 = req_vec.bits(1);
  const gv_0_0_part_5 = gv_0_0_part_4.not();
  const gv_0_0_part_6 = req_vec.bits(0);
  const gv_0_0_part_7 = park_vec.bits(1);
  const gv_0_0_part_8 = gv_0_0_part_7.and(gv_0_0_part_3);
  const gv_0_0_part_9 = park_vec.bits(2);
  const gv_0_0_part_10 = gv_0_0_part_9.and(gv_0_0_part_1);
  const gv_0_0_part_11 = park_vec.bits(3);
  const gv_0_0_part_12 = gv_0_0_part_11.and(gv_0_0_part_6).or(gv_0_0_part_10.and(gv_0_0_part_6));
  const gv_0_0_part_13 = gv_0_0_part_12.or(gv_0_0_part_8.and(gv_0_0_part_1).and(gv_0_0_part_6));
  gv_0_0.connect(gv_0_0_part_13.or(gv_0_0_part_5.and(gv_0_0_part_3).and(gv_0_0_part_1)));
  const gv_1_1_part = gv_0_0_part_6.not();
  const gv_1_1_part_1 = gv_0_0_part_4.and(gv_0_0_part_3).and(gv_0_0_part_1).and(gv_1_1_part);
  const gv_1_1_part_2 = gv_0_0_part_11.and(gv_1_1_part);
  const gv_1_1_part_3 = park_vec.bits(0);
  const gv_1_1_part_4 = gv_1_1_part_3.and(gv_0_0_part_4).or(gv_1_1_part_2.and(gv_0_0_part_4));
  const gv_1_1_part_5 = gv_1_1_part_4.or(gv_0_0_part_10.and(gv_1_1_part).and(gv_0_0_part_4));
  gv_1_1.connect(gv_1_1_part_5.or(gv_1_1_part_1));
  const gv_2_2_part = gv_0_0_part_2.and(gv_0_0_part_1).and(gv_1_1_part).and(gv_0_0_part_5);
  const gv_2_2_part_1 = gv_1_1_part_3.and(gv_0_0_part_5);
  const gv_2_2_part_2 = gv_0_0_part_7.and(gv_0_0_part_2).or(gv_2_2_part_1.and(gv_0_0_part_2));
  const gv_2_2_part_3 = gv_2_2_part_2.or(gv_1_1_part_2.and(gv_0_0_part_5).and(gv_0_0_part_2));
  gv_2_2.connect(gv_2_2_part_3.or(gv_2_2_part));
  const gv_3_3_part = gv_0_0_part.and(gv_1_1_part).and(gv_0_0_part_5).and(gv_0_0_part_3);
  const gv_3_3_part_1 = gv_0_0_part_9.and(gv_0_0_part).or(gv_0_0_part_8.and(gv_0_0_part));
  const gv_3_3_part_2 = gv_3_3_part_1.or(gv_2_2_part_1.and(gv_0_0_part_3).and(gv_0_0_part));
  gv_3_3.connect(gv_3_3_part_2.or(gv_3_3_part));
  m.at(source, 83, () => gv.connect(m.cat(gv_3_3, gv_2_2, gv_1_1, gv_0_0)));
  grant_vec_0_0.connect(gv_0_0.or(rst_tri_enable));
  grant_vec_3_1.connect(m.cat(gv_3_3, gv_2_2, gv_1_1).and(m.cat(...Array(3).fill(rst_tri_enable.not()))));
  m.at(source, 89, () => grant_vec.connect(m.cat(grant_vec_3_1, grant_vec_0_0)));
  so.connect(m.lit(0, 1));
}));
