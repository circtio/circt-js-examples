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
// T1-common/u1/u1.V:3397 (fixed configuration)
import { defineModule } from '@circt/circt';
import zsoffm2_primModule from './zsoffm2_prim.mjs';

const source = "T1-common/u1/u1.V";
export default defineModule("bw_u1_soffm2_4x", m => m.at(source, 3397, () => {
  const q = m.output("q", 1);
  const so = m.output("so", 1);
  const ck = m.input("ck", 1);
  const d0 = m.input("d0", 1);
  const d1 = m.input("d1", 1);
  const s = m.input("s", 1);
  const se = m.input("se", 1);
  const sd = m.input("sd", 1);

  const i0 = m.instance("i0", zsoffm2_primModule);
  q.connect(i0.field("q"));
  so.connect(i0.field("so"));
  i0.field("ck").connect(ck);
  i0.field("d0").connect(d0);
  i0.field("d1").connect(d1);
  i0.field("s").connect(s);
  i0.field("se").connect(se);
  i0.field("sd").connect(sd);
}));
