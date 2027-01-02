// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_exu_alu_16eql.v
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
// T1-CPU/exu/sparc_exu_alu_16eql.v:27 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-CPU/exu/sparc_exu_alu_16eql.v";
export default defineModule("sparc_exu_alu_16eql", m => m.at(source, 27, () => {
  const equal = m.output("equal", 1);
  const in_1 = m.input("in", 17);

  const inxor = m.wire("inxor", 16);
  const nor1 = m.wire("nor1", 8);
  const nand2 = m.wire("nand2", 2);
  const inxor_0_0 = m.wire("inxor_0_0", 1);
  const inxor_1_1 = m.wire("inxor_1_1", 1);
  const inxor_2_2 = m.wire("inxor_2_2", 1);
  const inxor_3_3 = m.wire("inxor_3_3", 1);
  const inxor_4_4 = m.wire("inxor_4_4", 1);
  const inxor_5_5 = m.wire("inxor_5_5", 1);
  const inxor_6_6 = m.wire("inxor_6_6", 1);
  const inxor_7_7 = m.wire("inxor_7_7", 1);
  const inxor_8_8 = m.wire("inxor_8_8", 1);
  const inxor_9_9 = m.wire("inxor_9_9", 1);
  const inxor_10_10 = m.wire("inxor_10_10", 1);
  const inxor_11_11 = m.wire("inxor_11_11", 1);
  const inxor_12_12 = m.wire("inxor_12_12", 1);
  const inxor_13_13 = m.wire("inxor_13_13", 1);
  const inxor_14_14 = m.wire("inxor_14_14", 1);
  const inxor_15_15 = m.wire("inxor_15_15", 1);
  const nor1_0_0 = m.wire("nor1_0_0", 1);
  const nor1_1_1 = m.wire("nor1_1_1", 1);
  const nor1_2_2 = m.wire("nor1_2_2", 1);
  const nor1_3_3 = m.wire("nor1_3_3", 1);
  const nor1_4_4 = m.wire("nor1_4_4", 1);
  const nor1_5_5 = m.wire("nor1_5_5", 1);
  const nor1_6_6 = m.wire("nor1_6_6", 1);
  const nor1_7_7 = m.wire("nor1_7_7", 1);
  const nand2_0_0 = m.wire("nand2_0_0", 1);
  const nand2_1_1 = m.wire("nand2_1_1", 1);

  m.at(source, 70, () => equal.connect(nand2_1_1.or(nand2_0_0).not()));
  const inxor_0_0_part = in_1.bits(14);
  const inxor_0_0_part_1 = in_1.bits(15);
  inxor_0_0.connect(inxor_0_0_part_1.xor(inxor_0_0_part));
  const inxor_1_1_part = in_1.bits(13);
  inxor_1_1.connect(inxor_0_0_part.xor(inxor_1_1_part));
  const inxor_2_2_part = in_1.bits(12);
  inxor_2_2.connect(inxor_1_1_part.xor(inxor_2_2_part));
  const inxor_3_3_part = in_1.bits(11);
  inxor_3_3.connect(inxor_2_2_part.xor(inxor_3_3_part));
  const inxor_4_4_part = in_1.bits(10);
  inxor_4_4.connect(inxor_3_3_part.xor(inxor_4_4_part));
  const inxor_5_5_part = in_1.bits(9);
  inxor_5_5.connect(inxor_4_4_part.xor(inxor_5_5_part));
  const inxor_6_6_part = in_1.bits(8);
  inxor_6_6.connect(inxor_5_5_part.xor(inxor_6_6_part));
  const inxor_7_7_part = in_1.bits(7);
  inxor_7_7.connect(inxor_6_6_part.xor(inxor_7_7_part));
  const inxor_8_8_part = in_1.bits(6);
  inxor_8_8.connect(inxor_7_7_part.xor(inxor_8_8_part));
  const inxor_9_9_part = in_1.bits(5);
  inxor_9_9.connect(inxor_8_8_part.xor(inxor_9_9_part));
  const inxor_10_10_part = in_1.bits(4);
  inxor_10_10.connect(inxor_9_9_part.xor(inxor_10_10_part));
  const inxor_11_11_part = in_1.bits(3);
  inxor_11_11.connect(inxor_10_10_part.xor(inxor_11_11_part));
  const inxor_12_12_part = in_1.bits(2);
  inxor_12_12.connect(inxor_11_11_part.xor(inxor_12_12_part));
  const inxor_13_13_part = in_1.bits(1);
  inxor_13_13.connect(inxor_12_12_part.xor(inxor_13_13_part));
  inxor_14_14.connect(inxor_13_13_part.xor(in_1.bits(0)));
  inxor_15_15.connect(in_1.bits(16).xor(inxor_0_0_part_1));
  m.at(source, 56, () => inxor.connect(m.cat(
    inxor_15_15, inxor_14_14, inxor_13_13, inxor_12_12, inxor_11_11, inxor_10_10,
    inxor_9_9, inxor_8_8, inxor_7_7, inxor_6_6, inxor_5_5, inxor_4_4, inxor_3_3, inxor_2_2,
    inxor_1_1, inxor_0_0
  )));
  nor1_0_0.connect(inxor_15_15.or(inxor_14_14).not());
  nor1_1_1.connect(inxor_1_1.or(inxor_0_0).not());
  nor1_2_2.connect(inxor_3_3.or(inxor_2_2).not());
  nor1_3_3.connect(inxor_5_5.or(inxor_4_4).not());
  nor1_4_4.connect(inxor_7_7.or(inxor_6_6).not());
  nor1_5_5.connect(inxor_9_9.or(inxor_8_8).not());
  nor1_6_6.connect(inxor_11_11.or(inxor_10_10).not());
  nor1_7_7.connect(inxor_13_13.or(inxor_12_12).not());
  m.at(source, 65, () => nor1.connect(m.cat(nor1_7_7, nor1_6_6, nor1_5_5, nor1_4_4, nor1_3_3, nor1_2_2, nor1_1_1, nor1_0_0)));
  nand2_0_0.connect(nor1_1_1.and(nor1_2_2).and(nor1_3_3).and(nor1_4_4).not());
  nand2_1_1.connect(nor1_5_5.and(nor1_6_6).and(nor1_7_7).and(nor1_0_0).not());
  m.at(source, 68, () => nand2.connect(m.cat(nand2_1_1, nand2_0_0)));
}));
