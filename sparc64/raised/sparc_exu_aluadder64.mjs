// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_exu_aluadder64.v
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
// T1-CPU/exu/sparc_exu_aluadder64.v:30 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-CPU/exu/sparc_exu_aluadder64.v";
export default defineModule("sparc_exu_aluadder64", m => m.at(source, 30, () => {
  const rs1_data = m.input("rs1_data", 64);
  const rs2_data = m.input("rs2_data", 64);
  const cin = m.input("cin", 1);
  const adder_out = m.output("adder_out", 64);
  const cout32 = m.output("cout32", 1);
  const cout64 = m.output("cout64", 1);

  const adder_out_31_0 = m.wire("adder_out_31_0", 32);
  const adder_out_63_32 = m.wire("adder_out_63_32", 32);

  const cout32_part = rs1_data.bits(31, 0).resize(33).add(rs2_data.bits(31, 0).resize(33)).resize(33);
  const cout32_part_1 = cout32_part.add(cin.resize(33)).resize(33);
  m.at(source, 53, () => cout32.connect(cout32_part_1.bits(32)));
  const cout64_part = rs1_data.bits(63, 32).resize(33).add(rs2_data.bits(63, 32).resize(33)).resize(33);
  const cout64_part_1 = cout64_part.add(cout32.resize(33)).resize(33);
  m.at(source, 55, () => cout64.connect(cout64_part_1.bits(32)));
  adder_out_31_0.connect(cout32_part_1.bits(31, 0));
  adder_out_63_32.connect(cout64_part_1.bits(31, 0));
  m.at(source, 55, () => adder_out.connect(m.cat(adder_out_63_32, adder_out_31_0)));
}));
