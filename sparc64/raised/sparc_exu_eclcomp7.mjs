// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_exu_eclcomp7.v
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
// T1-CPU/exu/sparc_exu_eclcomp7.v:28 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-CPU/exu/sparc_exu_eclcomp7.v";
export default defineModule("sparc_exu_eclcomp7", m => m.at(source, 28, () => {
  const out = m.output("out", 1);
  const in1 = m.input("in1", 7);
  const in2 = m.input("in2", 7);

  const in1xorin2 = m.wire("in1xorin2", 7);
  const nor1out = m.wire("nor1out", 1);
  const nor2out = m.wire("nor2out", 1);
  const nor3out = m.wire("nor3out", 1);
  const nandout = m.wire("nandout", 1);

  m.at(source, 44, () => in1xorin2.connect(in1.xor(in2)));
  m.at(source, 45, () => nor1out.connect(in1xorin2.bits(0).or(in1xorin2.bits(1)).not()));
  m.at(source, 46, () => nor2out.connect(in1xorin2.bits(2).or(in1xorin2.bits(3)).not()));
  m.at(source, 47, () => nor3out.connect(in1xorin2.bits(4).or(in1xorin2.bits(5)).not()));
  m.at(source, 48, () => nandout.connect(nor1out.and(nor2out).and(nor3out).not()));
  m.at(source, 49, () => out.connect(in1xorin2.bits(6).or(nandout).not()));
}));
