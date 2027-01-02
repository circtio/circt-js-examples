// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_exu_aluzcmp64.v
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
// T1-CPU/exu/sparc_exu_aluzcmp64.v:31 (fixed configuration)
import { defineModule } from '@circt/circt';
import sparc_exu_aluor32Module from './sparc_exu_aluor32.mjs';

const source = "T1-CPU/exu/sparc_exu_aluzcmp64.v";
export default defineModule("sparc_exu_aluzcmp64", m => m.at(source, 31, () => {
  const in_1 = m.input("in", 64);
  const zero64 = m.output("zero64", 1);
  const zero32 = m.output("zero32", 1);

  const low_nonzero = m.wire("low_nonzero", 1);
  const high_nonzero = m.wire("high_nonzero", 1);
  const lowcmp_in = m.wire("lowcmp_in", 32);
  const highcmp_in = m.wire("highcmp_in", 32);

  const lowcmp = m.instance("lowcmp", sparc_exu_aluor32Module);
  low_nonzero.connect(lowcmp.field("out"));
  lowcmp.field("in").connect(lowcmp_in);

  const highcmp = m.instance("highcmp", sparc_exu_aluor32Module);
  high_nonzero.connect(highcmp.field("out"));
  highcmp.field("in").connect(highcmp_in);

  m.at(source, 50, () => zero32.connect(low_nonzero.not()));
  m.at(source, 51, () => zero64.connect(low_nonzero.or(high_nonzero).not()));
  lowcmp_in.connect(in_1.bits(31, 0));
  highcmp_in.connect(in_1.bits(63, 32));
}));
