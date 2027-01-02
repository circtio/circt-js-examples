// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_ffu_part_add32.v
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
// T1-CPU/ffu/sparc_ffu_part_add32.v:27 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-CPU/ffu/sparc_ffu_part_add32.v";
export default defineModule("sparc_ffu_part_add32", m => m.at(source, 27, () => {
  const z = m.output("z", 32);
  const a = m.input("a", 32);
  const b = m.input("b", 32);
  const cin = m.input("cin", 1);
  const add32 = m.input("add32", 1);

  const cout15 = m.wire("cout15", 1);
  const cin16 = m.wire("cin16", 1);
  const z_15_0 = m.wire("z_15_0", 16);
  const z_31_16 = m.wire("z_31_16", 16);

  m.at(source, 43, () => cin16.connect(m.mux(add32, cout15, cin)));
  const cout15_part = a.bits(15, 0).resize(17).add(b.bits(15, 0).resize(17)).resize(17);
  const cout15_part_1 = cout15_part.add(m.cat(m.lit(0, 15), cin).resize(17)).resize(17);
  m.at(source, 45, () => cout15.connect(cout15_part_1.bits(16)));
  z_15_0.connect(cout15_part_1.bits(15, 0));
  z_31_16.connect(a.bits(31, 16).add(b.bits(31, 16)).resize(16).add(m.cat(m.lit(0, 15), cin16)).resize(16));
  m.at(source, 46, () => z.connect(m.cat(z_31_16, z_15_0)));
}));
