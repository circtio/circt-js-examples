// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_ifu_incr46.v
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
// T1-CPU/ifu/sparc_ifu_incr46.v:27 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-CPU/ifu/sparc_ifu_incr46.v";
export default defineModule("sparc_ifu_incr46", m => m.at(source, 27, () => {
  const a = m.input("a", 46);
  const a_inc = m.output("a_inc", 46);
  const ofl = m.output("ofl", 1);

  m.at(source, 35, () => a_inc.connect(a.add(m.lit(1, 46)).resize(46)));
  m.at(source, 35, () => ofl.connect(a.bits(45).not().and(a.add(m.lit(1, 46)).resize(46).bits(45))));
}));
