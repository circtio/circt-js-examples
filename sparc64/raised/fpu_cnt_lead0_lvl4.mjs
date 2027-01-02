// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: fpu_cnt_lead0_lvl4.v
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
// T1-FPU/fpu_cnt_lead0_lvl4.v:27 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-FPU/fpu_cnt_lead0_lvl4.v";
export default defineModule("fpu_cnt_lead0_lvl4", m => m.at(source, 27, () => {
  const din_31_16_eq_0 = m.input("din_31_16_eq_0", 1);
  const din_31_24_eq_0 = m.input("din_31_24_eq_0", 1);
  const lead0_16b_2_hi = m.input("lead0_16b_2_hi", 1);
  const lead0_16b_1_hi = m.input("lead0_16b_1_hi", 1);
  const lead0_16b_0_hi = m.input("lead0_16b_0_hi", 1);
  const din_15_0_eq_0 = m.input("din_15_0_eq_0", 1);
  const din_15_8_eq_0 = m.input("din_15_8_eq_0", 1);
  const lead0_16b_2_lo = m.input("lead0_16b_2_lo", 1);
  const lead0_16b_1_lo = m.input("lead0_16b_1_lo", 1);
  const lead0_16b_0_lo = m.input("lead0_16b_0_lo", 1);
  const din_31_0_eq_0 = m.output("din_31_0_eq_0", 1);
  const lead0_32b_3 = m.output("lead0_32b_3", 1);
  const lead0_32b_2 = m.output("lead0_32b_2", 1);
  const lead0_32b_1 = m.output("lead0_32b_1", 1);
  const lead0_32b_0 = m.output("lead0_32b_0", 1);

  m.at(source, 72, () => din_31_0_eq_0.connect(din_15_0_eq_0.and(din_31_16_eq_0)));
  const lead0_32b_3_part = din_31_16_eq_0.not();
  m.at(source, 74, () => lead0_32b_3.connect(lead0_32b_3_part.and(din_31_24_eq_0).or(din_31_16_eq_0.and(din_15_8_eq_0))));
  m.at(source, 77, () => lead0_32b_2.connect(lead0_32b_3_part.and(lead0_16b_2_hi).or(din_31_16_eq_0.and(lead0_16b_2_lo))));
  m.at(source, 80, () => lead0_32b_1.connect(lead0_32b_3_part.and(lead0_16b_1_hi).or(din_31_16_eq_0.and(lead0_16b_1_lo))));
  m.at(source, 83, () => lead0_32b_0.connect(lead0_32b_3_part.and(lead0_16b_0_hi).or(din_31_16_eq_0.and(lead0_16b_0_lo))));
}));
