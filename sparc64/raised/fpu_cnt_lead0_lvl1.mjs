// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: fpu_cnt_lead0_lvl1.v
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
// T1-FPU/fpu_cnt_lead0_lvl1.v:27 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-FPU/fpu_cnt_lead0_lvl1.v";
export default defineModule("fpu_cnt_lead0_lvl1", m => m.at(source, 27, () => {
  const din = m.input("din", 4);
  const din_3_0_eq_0 = m.output("din_3_0_eq_0", 1);
  const din_3_2_eq_0 = m.output("din_3_2_eq_0", 1);
  const lead0_4b_0 = m.output("lead0_4b_0", 1);

  m.at(source, 48, () => din_3_0_eq_0.connect(din.orR().not()));
  m.at(source, 50, () => din_3_2_eq_0.connect(din.bits(3, 2).orR().not()));
  m.at(source, 52, () => lead0_4b_0.connect(din_3_2_eq_0.not().and(din.bits(3).not()).or(din_3_2_eq_0.and(din.bits(1).not()))));
}));
