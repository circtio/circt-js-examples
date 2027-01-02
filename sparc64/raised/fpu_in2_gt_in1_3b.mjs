// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: fpu_in2_gt_in1_3b.v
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
// T1-FPU/fpu_in2_gt_in1_3b.v:27 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-FPU/fpu_in2_gt_in1_3b.v";
export default defineModule("fpu_in2_gt_in1_3b", m => m.at(source, 27, () => {
  const din1 = m.input("din1", 3);
  const din2 = m.input("din2", 3);
  const din2_neq_din1 = m.output("din2_neq_din1", 1);
  const din2_gt_din1 = m.output("din2_gt_din1", 1);

  const din2_eq_din1 = m.wire("din2_eq_din1", 3);

  m.at(source, 48, () => din2_eq_din1.connect(din1.xor(din2).not()));
  m.at(source, 50, () => din2_neq_din1.connect(din2_eq_din1.andR().not()));
  const din2_gt_din1_part = din2_eq_din1.bits(2, 1).andR().and(din1.bits(0).not()).and(din2.bits(0));
  const din2_gt_din1_part_1 = din1.bits(2).not().and(din2.bits(2)).or(din2_eq_din1.bits(2).and(din1.bits(1).not()).and(din2.bits(1)));
  m.at(source, 52, () => din2_gt_din1.connect(din2_gt_din1_part_1.or(din2_gt_din1_part)));
}));
