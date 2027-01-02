// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: fpu_in2_gt_in1_3to1.v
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
// T1-FPU/fpu_in2_gt_in1_3to1.v:27 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-FPU/fpu_in2_gt_in1_3to1.v";
export default defineModule("fpu_in2_gt_in1_3to1", m => m.at(source, 27, () => {
  const din2_neq_din1_hi = m.input("din2_neq_din1_hi", 1);
  const din2_gt_din1_hi = m.input("din2_gt_din1_hi", 1);
  const din2_neq_din1_mid = m.input("din2_neq_din1_mid", 1);
  const din2_gt_din1_mid = m.input("din2_gt_din1_mid", 1);
  const din2_neq_din1_lo = m.input("din2_neq_din1_lo", 1);
  const din2_gt_din1_lo = m.input("din2_gt_din1_lo", 1);
  const din2_neq_din1 = m.output("din2_neq_din1", 1);
  const din2_gt_din1 = m.output("din2_gt_din1", 1);

  m.at(source, 55, () => din2_neq_din1.connect(din2_neq_din1_hi.or(din2_neq_din1_mid).or(din2_neq_din1_lo)));
  const din2_gt_din1_part = din2_neq_din1_hi.not();
  const din2_gt_din1_part_1 = din2_gt_din1_part.and(din2_neq_din1_mid.not()).and(din2_gt_din1_lo);
  const din2_gt_din1_part_2 = din2_neq_din1_hi.and(din2_gt_din1_hi).or(din2_gt_din1_part.and(din2_neq_din1_mid).and(din2_gt_din1_mid));
  m.at(source, 57, () => din2_gt_din1.connect(din2_gt_din1_part_2.or(din2_gt_din1_part_1)));
}));
