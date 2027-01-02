// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_exu_div_32eql.v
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
// T1-CPU/exu/sparc_exu_div_32eql.v:21 (fixed configuration)
import { defineModule } from '@circt/circt';
import sparc_exu_aluor32Module from './sparc_exu_aluor32.mjs';

const source = "T1-CPU/exu/sparc_exu_div_32eql.v";
export default defineModule("sparc_exu_div_32eql", m => m.at(source, 21, () => {
  const equal = m.output("equal", 1);
  const in_1 = m.input("in", 32);

  const inxor = m.wire("inxor", 32);
  const notequal = m.wire("notequal", 1);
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
  const inxor_16_16 = m.wire("inxor_16_16", 1);
  const inxor_17_17 = m.wire("inxor_17_17", 1);
  const inxor_18_18 = m.wire("inxor_18_18", 1);
  const inxor_19_19 = m.wire("inxor_19_19", 1);
  const inxor_20_20 = m.wire("inxor_20_20", 1);
  const inxor_21_21 = m.wire("inxor_21_21", 1);
  const inxor_22_22 = m.wire("inxor_22_22", 1);
  const inxor_23_23 = m.wire("inxor_23_23", 1);
  const inxor_24_24 = m.wire("inxor_24_24", 1);
  const inxor_25_25 = m.wire("inxor_25_25", 1);
  const inxor_26_26 = m.wire("inxor_26_26", 1);
  const inxor_27_27 = m.wire("inxor_27_27", 1);
  const inxor_28_28 = m.wire("inxor_28_28", 1);
  const inxor_29_29 = m.wire("inxor_29_29", 1);
  const inxor_30_30 = m.wire("inxor_30_30", 1);
  const inxor_31_31 = m.wire("inxor_31_31", 1);

  const or32 = m.instance("or32", sparc_exu_aluor32Module);
  notequal.connect(or32.field("out"));
  or32.field("in").connect(inxor);

  m.at(source, 67, () => equal.connect(notequal.not()));
  const inxor_1_1_part = in_1.bits(30);
  inxor_1_1.connect(in_1.bits(31).xor(inxor_1_1_part));
  const inxor_2_2_part = in_1.bits(29);
  inxor_2_2.connect(inxor_1_1_part.xor(inxor_2_2_part));
  const inxor_3_3_part = in_1.bits(28);
  inxor_3_3.connect(inxor_2_2_part.xor(inxor_3_3_part));
  const inxor_4_4_part = in_1.bits(27);
  inxor_4_4.connect(inxor_3_3_part.xor(inxor_4_4_part));
  const inxor_5_5_part = in_1.bits(26);
  inxor_5_5.connect(inxor_4_4_part.xor(inxor_5_5_part));
  const inxor_6_6_part = in_1.bits(25);
  inxor_6_6.connect(inxor_5_5_part.xor(inxor_6_6_part));
  const inxor_7_7_part = in_1.bits(24);
  inxor_7_7.connect(inxor_6_6_part.xor(inxor_7_7_part));
  const inxor_8_8_part = in_1.bits(23);
  inxor_8_8.connect(inxor_7_7_part.xor(inxor_8_8_part));
  const inxor_9_9_part = in_1.bits(22);
  inxor_9_9.connect(inxor_8_8_part.xor(inxor_9_9_part));
  const inxor_10_10_part = in_1.bits(21);
  inxor_10_10.connect(inxor_9_9_part.xor(inxor_10_10_part));
  const inxor_11_11_part = in_1.bits(20);
  inxor_11_11.connect(inxor_10_10_part.xor(inxor_11_11_part));
  const inxor_12_12_part = in_1.bits(19);
  inxor_12_12.connect(inxor_11_11_part.xor(inxor_12_12_part));
  const inxor_13_13_part = in_1.bits(18);
  inxor_13_13.connect(inxor_12_12_part.xor(inxor_13_13_part));
  const inxor_14_14_part = in_1.bits(17);
  inxor_14_14.connect(inxor_13_13_part.xor(inxor_14_14_part));
  const inxor_15_15_part = in_1.bits(16);
  inxor_15_15.connect(inxor_14_14_part.xor(inxor_15_15_part));
  const inxor_16_16_part = in_1.bits(15);
  inxor_16_16.connect(inxor_15_15_part.xor(inxor_16_16_part));
  const inxor_17_17_part = in_1.bits(14);
  inxor_17_17.connect(inxor_16_16_part.xor(inxor_17_17_part));
  const inxor_18_18_part = in_1.bits(13);
  inxor_18_18.connect(inxor_17_17_part.xor(inxor_18_18_part));
  const inxor_19_19_part = in_1.bits(12);
  inxor_19_19.connect(inxor_18_18_part.xor(inxor_19_19_part));
  const inxor_20_20_part = in_1.bits(11);
  inxor_20_20.connect(inxor_19_19_part.xor(inxor_20_20_part));
  const inxor_21_21_part = in_1.bits(10);
  inxor_21_21.connect(inxor_20_20_part.xor(inxor_21_21_part));
  const inxor_22_22_part = in_1.bits(9);
  inxor_22_22.connect(inxor_21_21_part.xor(inxor_22_22_part));
  const inxor_23_23_part = in_1.bits(8);
  inxor_23_23.connect(inxor_22_22_part.xor(inxor_23_23_part));
  const inxor_24_24_part = in_1.bits(7);
  inxor_24_24.connect(inxor_23_23_part.xor(inxor_24_24_part));
  const inxor_25_25_part = in_1.bits(6);
  inxor_25_25.connect(inxor_24_24_part.xor(inxor_25_25_part));
  const inxor_26_26_part = in_1.bits(5);
  inxor_26_26.connect(inxor_25_25_part.xor(inxor_26_26_part));
  const inxor_27_27_part = in_1.bits(4);
  inxor_27_27.connect(inxor_26_26_part.xor(inxor_27_27_part));
  const inxor_28_28_part = in_1.bits(3);
  inxor_28_28.connect(inxor_27_27_part.xor(inxor_28_28_part));
  const inxor_29_29_part = in_1.bits(2);
  inxor_29_29.connect(inxor_28_28_part.xor(inxor_29_29_part));
  const inxor_30_30_part = in_1.bits(1);
  inxor_30_30.connect(inxor_29_29_part.xor(inxor_30_30_part));
  inxor_31_31.connect(inxor_30_30_part.xor(in_1.bits(0)));
  m.at(source, 65, () => inxor.connect(m.cat(
    inxor_31_31, inxor_30_30, inxor_29_29, inxor_28_28, inxor_27_27, inxor_26_26,
    inxor_25_25, inxor_24_24, inxor_23_23, inxor_22_22, inxor_21_21, inxor_20_20,
    inxor_19_19, inxor_18_18, inxor_17_17, inxor_16_16, inxor_15_15, inxor_14_14,
    inxor_13_13, inxor_12_12, inxor_11_11, inxor_10_10, inxor_9_9, inxor_8_8, inxor_7_7,
    inxor_6_6, inxor_5_5, inxor_4_4, inxor_3_3, inxor_2_2, inxor_1_1, m.lit(0, 1)
  )));
}));
