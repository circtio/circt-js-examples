// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: fpu_cnt_lead0_lvl3.v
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
// T1-FPU/fpu_cnt_lead0_lvl3.v:27 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-FPU/fpu_cnt_lead0_lvl3.v";
export default defineModule("fpu_cnt_lead0_lvl3", m => m.at(source, 27, () => {
  const din_15_8_eq_0 = m.input("din_15_8_eq_0", 1);
  const din_15_12_eq_0 = m.input("din_15_12_eq_0", 1);
  const lead0_8b_1_hi = m.input("lead0_8b_1_hi", 1);
  const lead0_8b_0_hi = m.input("lead0_8b_0_hi", 1);
  const din_7_0_eq_0 = m.input("din_7_0_eq_0", 1);
  const din_7_4_eq_0 = m.input("din_7_4_eq_0", 1);
  const lead0_8b_1_lo = m.input("lead0_8b_1_lo", 1);
  const lead0_8b_0_lo = m.input("lead0_8b_0_lo", 1);
  const din_15_0_eq_0 = m.output("din_15_0_eq_0", 1);
  const lead0_16b_2 = m.output("lead0_16b_2", 1);
  const lead0_16b_1 = m.output("lead0_16b_1", 1);
  const lead0_16b_0 = m.output("lead0_16b_0", 1);

  m.at(source, 65, () => din_15_0_eq_0.connect(din_7_0_eq_0.and(din_15_8_eq_0)));
  const lead0_16b_2_part = din_15_8_eq_0.not();
  m.at(source, 67, () => lead0_16b_2.connect(lead0_16b_2_part.and(din_15_12_eq_0).or(din_15_8_eq_0.and(din_7_4_eq_0))));
  m.at(source, 70, () => lead0_16b_1.connect(lead0_16b_2_part.and(lead0_8b_1_hi).or(din_15_8_eq_0.and(lead0_8b_1_lo))));
  m.at(source, 73, () => lead0_16b_0.connect(lead0_16b_2_part.and(lead0_8b_0_hi).or(din_15_8_eq_0.and(lead0_8b_0_lo))));
}));
