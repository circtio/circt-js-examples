// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_tlu_zcmp64.v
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
// T1-CPU/tlu/sparc_tlu_zcmp64.v:28 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-CPU/tlu/sparc_tlu_zcmp64.v";
export default defineModule("sparc_tlu_zcmp64", m => m.at(source, 28, () => {
  const zero = m.output("zero", 1);
  const in_1 = m.input("in", 64);

  m.at(source, 41, () => zero.connect(in_1.eq(m.lit(0, 64))));
}));
