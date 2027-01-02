// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: fpu_denorm_3b.v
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
// T1-FPU/fpu_denorm_3b.v:28 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-FPU/fpu_denorm_3b.v";
export default defineModule("fpu_denorm_3b", m => m.at(source, 28, () => {
  const din1 = m.input("din1", 3);
  const din2 = m.input("din2", 3);
  const din2_din1_nz = m.output("din2_din1_nz", 1);
  const din2_din1_denorm = m.output("din2_din1_denorm", 1);

  const din2_din1_zero = m.wire("din2_din1_zero", 3);

  m.at(source, 49, () => din2_din1_zero.connect(din1.or(din2).not()));
  m.at(source, 51, () => din2_din1_nz.connect(din2_din1_zero.andR().not()));
  m.at(source, 53, () => din2_din1_denorm.connect(din2.bits(2).or(din2_din1_zero.bits(2).and(din2.bits(1))).or(din2_din1_zero.bits(2, 1).andR().and(din2.bits(0)))));
}));
