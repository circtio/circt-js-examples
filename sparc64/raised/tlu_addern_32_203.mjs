// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: tlu_addern_32.v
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
// T1-CPU/tlu/tlu_addern_32.v:35 (fixed configuration)
// Specialized for nondecimal_default at T1-CPU/tlu/tlu_addern_32.v:40.
import { defineModule } from '@circt/circt';

const source = "T1-CPU/tlu/tlu_addern_32.v";
export default defineModule("tlu_addern_32_203", m => m.at(source, 35, () => {
  const din = m.input("din", 33);
  const incr = m.input("incr", 3);
  const sum = m.output("sum", 33);

  m.at(source, 50, () => sum.connect(din.add(m.cat(m.cat(...Array(30).fill(m.lit(0, 1))), incr)).resize(33)));
}));
