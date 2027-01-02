// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_exu_aluor32.v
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
// T1-CPU/exu/sparc_exu_aluor32.v:29 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-CPU/exu/sparc_exu_aluor32.v";
export default defineModule("sparc_exu_aluor32", m => m.at(source, 29, () => {
  const out = m.output("out", 1);
  const in_1 = m.input("in", 32);

  const nor1_1 = m.wire("nor1_1", 1);
  const nor1_2 = m.wire("nor1_2", 1);
  const nor1_3 = m.wire("nor1_3", 1);
  const nor1_4 = m.wire("nor1_4", 1);
  const nor1_5 = m.wire("nor1_5", 1);
  const nor1_6 = m.wire("nor1_6", 1);
  const nor1_7 = m.wire("nor1_7", 1);
  const nor1_8 = m.wire("nor1_8", 1);
  const nor1_9 = m.wire("nor1_9", 1);
  const nor1_10 = m.wire("nor1_10", 1);
  const nor1_11 = m.wire("nor1_11", 1);
  const nor1_12 = m.wire("nor1_12", 1);
  const nor1_13 = m.wire("nor1_13", 1);
  const nor1_14 = m.wire("nor1_14", 1);
  const nor1_15 = m.wire("nor1_15", 1);
  const nor1_16 = m.wire("nor1_16", 1);
  const nand2_1 = m.wire("nand2_1", 1);
  const nand2_2 = m.wire("nand2_2", 1);
  const nand2_3 = m.wire("nand2_3", 1);
  const nand2_4 = m.wire("nand2_4", 1);
  const inv3_1 = m.wire("inv3_1", 1);
  const inv3_2 = m.wire("inv3_2", 1);
  const inv3_3 = m.wire("inv3_3", 1);
  const inv3_4 = m.wire("inv3_4", 1);

  m.at(source, 66, () => nor1_1.connect(in_1.bits(1).or(in_1.bits(0)).not()));
  m.at(source, 67, () => nor1_2.connect(in_1.bits(3).or(in_1.bits(2)).not()));
  m.at(source, 68, () => nor1_3.connect(in_1.bits(5).or(in_1.bits(4)).not()));
  m.at(source, 69, () => nor1_4.connect(in_1.bits(7).or(in_1.bits(6)).not()));
  m.at(source, 70, () => nor1_5.connect(in_1.bits(9).or(in_1.bits(8)).not()));
  m.at(source, 71, () => nor1_6.connect(in_1.bits(11).or(in_1.bits(10)).not()));
  m.at(source, 72, () => nor1_7.connect(in_1.bits(13).or(in_1.bits(12)).not()));
  m.at(source, 73, () => nor1_8.connect(in_1.bits(15).or(in_1.bits(14)).not()));
  m.at(source, 74, () => nor1_9.connect(in_1.bits(17).or(in_1.bits(16)).not()));
  m.at(source, 75, () => nor1_10.connect(in_1.bits(19).or(in_1.bits(18)).not()));
  m.at(source, 76, () => nor1_11.connect(in_1.bits(21).or(in_1.bits(20)).not()));
  m.at(source, 77, () => nor1_12.connect(in_1.bits(23).or(in_1.bits(22)).not()));
  m.at(source, 78, () => nor1_13.connect(in_1.bits(25).or(in_1.bits(24)).not()));
  m.at(source, 79, () => nor1_14.connect(in_1.bits(27).or(in_1.bits(26)).not()));
  m.at(source, 80, () => nor1_15.connect(in_1.bits(29).or(in_1.bits(28)).not()));
  m.at(source, 81, () => nor1_16.connect(in_1.bits(31).or(in_1.bits(30)).not()));
  m.at(source, 83, () => nand2_1.connect(nor1_1.and(nor1_2).and(nor1_3).and(nor1_4).not()));
  m.at(source, 84, () => nand2_2.connect(nor1_5.and(nor1_6).and(nor1_7).and(nor1_8).not()));
  m.at(source, 85, () => nand2_3.connect(nor1_9.and(nor1_10).and(nor1_11).and(nor1_12).not()));
  m.at(source, 86, () => nand2_4.connect(nor1_13.and(nor1_14).and(nor1_15).and(nor1_16).not()));
  m.at(source, 88, () => inv3_1.connect(nand2_1.not()));
  m.at(source, 89, () => inv3_2.connect(nand2_2.not()));
  m.at(source, 90, () => inv3_3.connect(nand2_3.not()));
  m.at(source, 91, () => inv3_4.connect(nand2_4.not()));
  m.at(source, 93, () => out.connect(inv3_1.and(inv3_2).and(inv3_3).and(inv3_4).not()));
}));
