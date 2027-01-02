// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: u1.behV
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
// T1-common/u1/u1.V:3001 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-common/u1/u1.V";
export default defineModule("bw_u1_muxi21_6x", m => m.at(source, 3001, () => {
  const z = m.output("z", 1);
  const d0 = m.input("d0", 1);
  const d1 = m.input("d1", 1);
  const s = m.input("s", 1);

  m.at(source, 3005, () => z.connect(m.mux(s, d1.not(), d0.not())));
}));
