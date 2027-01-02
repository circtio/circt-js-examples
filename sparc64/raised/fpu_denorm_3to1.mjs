// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: fpu_denorm_3to1.v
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
// T1-FPU/fpu_denorm_3to1.v:27 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-FPU/fpu_denorm_3to1.v";
export default defineModule("fpu_denorm_3to1", m => m.at(source, 27, () => {
  const din2_din1_nz_hi = m.input("din2_din1_nz_hi", 1);
  const din2_din1_denorm_hi = m.input("din2_din1_denorm_hi", 1);
  const din2_din1_nz_mid = m.input("din2_din1_nz_mid", 1);
  const din2_din1_denorm_mid = m.input("din2_din1_denorm_mid", 1);
  const din2_din1_nz_lo = m.input("din2_din1_nz_lo", 1);
  const din2_din1_denorm_lo = m.input("din2_din1_denorm_lo", 1);
  const din2_din1_nz = m.output("din2_din1_nz", 1);
  const din2_din1_denorm = m.output("din2_din1_denorm", 1);

  m.at(source, 55, () => din2_din1_nz.connect(din2_din1_nz_hi.or(din2_din1_nz_mid).or(din2_din1_nz_lo)));
  const din2_din1_denorm_part = din2_din1_nz_hi.not();
  const din2_din1_denorm_part_1 = din2_din1_denorm_part.and(din2_din1_nz_mid.not()).and(din2_din1_denorm_lo);
  const din2_din1_denorm_part_2 = din2_din1_denorm_part.and(din2_din1_nz_mid).and(din2_din1_denorm_mid);
  const din2_din1_denorm_part_3 = din2_din1_nz_hi.and(din2_din1_denorm_hi).or(din2_din1_denorm_part_2);
  m.at(source, 58, () => din2_din1_denorm.connect(din2_din1_denorm_part_3.or(din2_din1_denorm_part_1)));
}));
