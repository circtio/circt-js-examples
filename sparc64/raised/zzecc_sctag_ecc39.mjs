// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: m1.behV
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
// T1-common/m1/m1.V:612 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-common/m1/m1.V";
export default defineModule("zzecc_sctag_ecc39", m => m.at(source, 612, () => {
  const dout = m.output("dout", 32);
  const cflag = m.output("cflag", 6);
  const pflag = m.output("pflag", 1);
  const parity = m.input("parity", 7);
  const din = m.input("din", 32);

  const c0 = m.wire("c0", 1);
  const c1 = m.wire("c1", 1);
  const c2 = m.wire("c2", 1);
  const c3 = m.wire("c3", 1);
  const c4 = m.wire("c4", 1);
  const c5 = m.wire("c5", 1);
  const err_bit_pos = m.wire("err_bit_pos", 32);
  const err_bit_pos_0_0 = m.wire("err_bit_pos_0_0", 1);
  const err_bit_pos_1_1 = m.wire("err_bit_pos_1_1", 1);
  const err_bit_pos_2_2 = m.wire("err_bit_pos_2_2", 1);
  const err_bit_pos_3_3 = m.wire("err_bit_pos_3_3", 1);
  const err_bit_pos_4_4 = m.wire("err_bit_pos_4_4", 1);
  const err_bit_pos_5_5 = m.wire("err_bit_pos_5_5", 1);
  const err_bit_pos_6_6 = m.wire("err_bit_pos_6_6", 1);
  const err_bit_pos_7_7 = m.wire("err_bit_pos_7_7", 1);
  const err_bit_pos_8_8 = m.wire("err_bit_pos_8_8", 1);
  const err_bit_pos_9_9 = m.wire("err_bit_pos_9_9", 1);
  const err_bit_pos_10_10 = m.wire("err_bit_pos_10_10", 1);
  const err_bit_pos_11_11 = m.wire("err_bit_pos_11_11", 1);
  const err_bit_pos_12_12 = m.wire("err_bit_pos_12_12", 1);
  const err_bit_pos_13_13 = m.wire("err_bit_pos_13_13", 1);
  const err_bit_pos_14_14 = m.wire("err_bit_pos_14_14", 1);
  const err_bit_pos_15_15 = m.wire("err_bit_pos_15_15", 1);
  const err_bit_pos_16_16 = m.wire("err_bit_pos_16_16", 1);
  const err_bit_pos_17_17 = m.wire("err_bit_pos_17_17", 1);
  const err_bit_pos_18_18 = m.wire("err_bit_pos_18_18", 1);
  const err_bit_pos_19_19 = m.wire("err_bit_pos_19_19", 1);
  const err_bit_pos_20_20 = m.wire("err_bit_pos_20_20", 1);
  const err_bit_pos_21_21 = m.wire("err_bit_pos_21_21", 1);
  const err_bit_pos_22_22 = m.wire("err_bit_pos_22_22", 1);
  const err_bit_pos_23_23 = m.wire("err_bit_pos_23_23", 1);
  const err_bit_pos_24_24 = m.wire("err_bit_pos_24_24", 1);
  const err_bit_pos_25_25 = m.wire("err_bit_pos_25_25", 1);
  const err_bit_pos_26_26 = m.wire("err_bit_pos_26_26", 1);
  const err_bit_pos_27_27 = m.wire("err_bit_pos_27_27", 1);
  const err_bit_pos_28_28 = m.wire("err_bit_pos_28_28", 1);
  const err_bit_pos_29_29 = m.wire("err_bit_pos_29_29", 1);
  const err_bit_pos_30_30 = m.wire("err_bit_pos_30_30", 1);
  const err_bit_pos_31_31 = m.wire("err_bit_pos_31_31", 1);

  const c0_part = din.bits(30);
  const c0_part_1 = din.bits(28);
  const c0_part_2 = din.bits(26);
  const c0_part_3 = din.bits(25);
  const c0_part_4 = din.bits(23);
  const c0_part_5 = din.bits(21);
  const c0_part_6 = din.bits(19);
  const c0_part_7 = din.bits(17);
  const c0_part_8 = din.bits(15);
  const c0_part_9 = din.bits(13);
  const c0_part_10 = din.bits(11);
  const c0_part_11 = din.bits(10);
  const c0_part_12 = din.bits(8);
  const c0_part_13 = din.bits(6);
  const c0_part_14 = din.bits(4);
  const c0_part_15 = din.bits(3);
  const c0_part_16 = din.bits(1);
  const c0_part_17 = din.bits(0);
  const c0_part_18 = parity.bits(0).xor(c0_part_17.xor(c0_part_16)).xor(c0_part_15.xor(c0_part_14));
  const c0_part_19 = c0_part_18.xor(c0_part_13.xor(c0_part_12)).xor(c0_part_11.xor(c0_part_10));
  const c0_part_20 = c0_part_19.xor(c0_part_9.xor(c0_part_8)).xor(c0_part_7.xor(c0_part_6));
  const c0_part_21 = c0_part_20.xor(c0_part_5.xor(c0_part_4)).xor(c0_part_3.xor(c0_part_2));
  m.at(source, 628, () => c0.connect(c0_part_21.xor(c0_part_1.xor(c0_part))));
  const c1_part = din.bits(31);
  const c1_part_1 = din.bits(27);
  const c1_part_2 = din.bits(24);
  const c1_part_3 = din.bits(20);
  const c1_part_4 = din.bits(16);
  const c1_part_5 = din.bits(12);
  const c1_part_6 = din.bits(9);
  const c1_part_7 = din.bits(5);
  const c1_part_8 = din.bits(2);
  const c1_part_9 = parity.bits(1);
  const c1_part_10 = c1_part_9.xor(c0_part_17.xor(c1_part_8)).xor(c0_part_15.xor(c1_part_7));
  const c1_part_11 = c1_part_10.xor(c0_part_13.xor(c1_part_6)).xor(c0_part_11.xor(c1_part_5));
  const c1_part_12 = c1_part_11.xor(c0_part_9.xor(c1_part_4)).xor(c0_part_7.xor(c1_part_3));
  const c1_part_13 = c1_part_12.xor(c0_part_5.xor(c1_part_2)).xor(c0_part_3.xor(c1_part_1));
  m.at(source, 632, () => c1.connect(c1_part_13.xor(c0_part_1.xor(c1_part))));
  const c2_part = c0_part.xor(c1_part);
  const c2_part_1 = din.bits(29);
  const c2_part_2 = c0_part_4.xor(c1_part_2);
  const c2_part_3 = din.bits(22);
  const c2_part_4 = c0_part_8.xor(c1_part_4);
  const c2_part_5 = din.bits(14);
  const c2_part_6 = c0_part_12.xor(c1_part_6);
  const c2_part_7 = din.bits(7);
  const c2_part_8 = parity.bits(2);
  const c2_part_9 = c2_part_8.xor(c0_part_16.xor(c1_part_8)).xor(c0_part_15.xor(c2_part_7));
  const c2_part_10 = c2_part_9.xor(c2_part_6).xor(c0_part_11.xor(c2_part_5)).xor(c2_part_4);
  const c2_part_11 = c2_part_10.xor(c0_part_7.xor(c2_part_3)).xor(c2_part_2).xor(c0_part_3.xor(c2_part_1));
  m.at(source, 636, () => c2.connect(c2_part_11.xor(c2_part)));
  const c3_part = c0_part_5.xor(c2_part_3);
  const c3_part_1 = c0_part_6.xor(c1_part_3);
  const c3_part_2 = din.bits(18);
  const c3_part_3 = parity.bits(3);
  const c3_part_4 = c3_part_3.xor(c0_part_14.xor(c1_part_7)).xor(c0_part_13.xor(c2_part_7));
  const c3_part_5 = c3_part_4.xor(c2_part_6).xor(c0_part_11.xor(c3_part_2)).xor(c3_part_1);
  m.at(source, 640, () => c3.connect(c3_part_5.xor(c3_part).xor(c2_part_2).xor(c0_part_3)));
  const c4_part = parity.bits(4);
  const c4_part_1 = c4_part.xor(c0_part_10.xor(c1_part_5)).xor(c0_part_9.xor(c2_part_5));
  const c4_part_2 = c4_part_1.xor(c2_part_4).xor(c0_part_7.xor(c3_part_2)).xor(c3_part_1);
  m.at(source, 644, () => c4.connect(c4_part_2.xor(c3_part).xor(c2_part_2).xor(c0_part_3)));
  const c5_part = parity.bits(5);
  const c5_part_1 = c5_part.xor(c0_part_2.xor(c1_part_1)).xor(c0_part_1.xor(c2_part_1));
  m.at(source, 648, () => c5.connect(c5_part_1.xor(c2_part)));
  const pflag_part = c2_part_7.xor(c1_part_6).xor(c1_part_5.xor(c2_part_5)).xor(c1_part_4.xor(c3_part_2).xor(c1_part_3.xor(c2_part_3)));
  const pflag_part_1 = c1_part_9.xor(c2_part_8).xor(c3_part_3.xor(c4_part)).xor(c5_part.xor(parity.bits(6)).xor(c1_part_8.xor(c1_part_7)));
  const pflag_part_2 = pflag_part_1.xor(pflag_part).xor(c1_part_2.xor(c1_part_1).xor(c2_part_1.xor(c1_part)));
  m.at(source, 652, () => pflag.connect(c0.xor(pflag_part_2)));
  m.at(source, 659, () => cflag.connect(m.cat(c5, c4, c3, c2, c1, c0)));
  m.at(source, 697, () => dout.connect(din.xor(err_bit_pos)));
  const err_bit_pos_0_0_part = c5.not();
  const err_bit_pos_0_0_part_1 = c4.not();
  const err_bit_pos_0_0_part_2 = c3.not();
  const err_bit_pos_0_0_part_3 = c2.not();
  const err_bit_pos_0_0_part_4 = c0.and(c1);
  const err_bit_pos_0_0_part_5 = err_bit_pos_0_0_part_4.and(err_bit_pos_0_0_part_3);
  const err_bit_pos_0_0_part_6 = err_bit_pos_0_0_part_5.and(err_bit_pos_0_0_part_2);
  const err_bit_pos_0_0_part_7 = err_bit_pos_0_0_part_6.and(err_bit_pos_0_0_part_1);
  err_bit_pos_0_0.connect(err_bit_pos_0_0_part_7.and(err_bit_pos_0_0_part));
  const err_bit_pos_1_1_part = c1.not();
  const err_bit_pos_1_1_part_1 = c0.and(err_bit_pos_1_1_part);
  const err_bit_pos_1_1_part_2 = err_bit_pos_1_1_part_1.and(c2);
  const err_bit_pos_1_1_part_3 = err_bit_pos_1_1_part_2.and(err_bit_pos_0_0_part_2);
  const err_bit_pos_1_1_part_4 = err_bit_pos_1_1_part_3.and(err_bit_pos_0_0_part_1);
  err_bit_pos_1_1.connect(err_bit_pos_1_1_part_4.and(err_bit_pos_0_0_part));
  const err_bit_pos_2_2_part = c0.not();
  const err_bit_pos_2_2_part_1 = err_bit_pos_2_2_part.and(c1);
  const err_bit_pos_2_2_part_2 = err_bit_pos_2_2_part_1.and(c2);
  const err_bit_pos_2_2_part_3 = err_bit_pos_2_2_part_2.and(err_bit_pos_0_0_part_2);
  const err_bit_pos_2_2_part_4 = err_bit_pos_2_2_part_3.and(err_bit_pos_0_0_part_1);
  err_bit_pos_2_2.connect(err_bit_pos_2_2_part_4.and(err_bit_pos_0_0_part));
  const err_bit_pos_3_3_part = err_bit_pos_0_0_part_4.and(c2);
  const err_bit_pos_3_3_part_1 = err_bit_pos_3_3_part.and(err_bit_pos_0_0_part_2);
  err_bit_pos_3_3.connect(err_bit_pos_3_3_part_1.and(err_bit_pos_0_0_part_1).and(err_bit_pos_0_0_part));
  const err_bit_pos_4_4_part = err_bit_pos_1_1_part_1.and(err_bit_pos_0_0_part_3);
  const err_bit_pos_4_4_part_1 = err_bit_pos_4_4_part.and(c3);
  err_bit_pos_4_4.connect(err_bit_pos_4_4_part_1.and(err_bit_pos_0_0_part_1).and(err_bit_pos_0_0_part));
  const err_bit_pos_5_5_part = err_bit_pos_2_2_part_1.and(err_bit_pos_0_0_part_3);
  const err_bit_pos_5_5_part_1 = err_bit_pos_5_5_part.and(c3);
  err_bit_pos_5_5.connect(err_bit_pos_5_5_part_1.and(err_bit_pos_0_0_part_1).and(err_bit_pos_0_0_part));
  const err_bit_pos_6_6_part = err_bit_pos_0_0_part_5.and(c3);
  err_bit_pos_6_6.connect(err_bit_pos_6_6_part.and(err_bit_pos_0_0_part_1).and(err_bit_pos_0_0_part));
  const err_bit_pos_7_7_part = err_bit_pos_2_2_part.and(err_bit_pos_1_1_part);
  const err_bit_pos_7_7_part_1 = err_bit_pos_7_7_part.and(c2);
  const err_bit_pos_7_7_part_2 = err_bit_pos_7_7_part_1.and(c3);
  err_bit_pos_7_7.connect(err_bit_pos_7_7_part_2.and(err_bit_pos_0_0_part_1).and(err_bit_pos_0_0_part));
  const err_bit_pos_8_8_part = err_bit_pos_1_1_part_2.and(c3);
  err_bit_pos_8_8.connect(err_bit_pos_8_8_part.and(err_bit_pos_0_0_part_1).and(err_bit_pos_0_0_part));
  const err_bit_pos_9_9_part = err_bit_pos_2_2_part_2.and(c3);
  err_bit_pos_9_9.connect(err_bit_pos_9_9_part.and(err_bit_pos_0_0_part_1).and(err_bit_pos_0_0_part));
  const err_bit_pos_10_10_part = err_bit_pos_3_3_part.and(c3);
  err_bit_pos_10_10.connect(err_bit_pos_10_10_part.and(err_bit_pos_0_0_part_1).and(err_bit_pos_0_0_part));
  const err_bit_pos_11_11_part = err_bit_pos_4_4_part.and(err_bit_pos_0_0_part_2);
  err_bit_pos_11_11.connect(err_bit_pos_11_11_part.and(c4).and(err_bit_pos_0_0_part));
  const err_bit_pos_12_12_part = err_bit_pos_5_5_part.and(err_bit_pos_0_0_part_2);
  err_bit_pos_12_12.connect(err_bit_pos_12_12_part.and(c4).and(err_bit_pos_0_0_part));
  err_bit_pos_13_13.connect(err_bit_pos_0_0_part_6.and(c4).and(err_bit_pos_0_0_part));
  const err_bit_pos_14_14_part = err_bit_pos_7_7_part_1.and(err_bit_pos_0_0_part_2);
  err_bit_pos_14_14.connect(err_bit_pos_14_14_part.and(c4).and(err_bit_pos_0_0_part));
  err_bit_pos_15_15.connect(err_bit_pos_1_1_part_3.and(c4).and(err_bit_pos_0_0_part));
  err_bit_pos_16_16.connect(err_bit_pos_2_2_part_3.and(c4).and(err_bit_pos_0_0_part));
  err_bit_pos_17_17.connect(err_bit_pos_3_3_part_1.and(c4).and(err_bit_pos_0_0_part));
  const err_bit_pos_18_18_part = err_bit_pos_7_7_part.and(err_bit_pos_0_0_part_3).and(c3).and(c4);
  err_bit_pos_18_18.connect(err_bit_pos_18_18_part.and(err_bit_pos_0_0_part));
  err_bit_pos_19_19.connect(err_bit_pos_4_4_part_1.and(c4).and(err_bit_pos_0_0_part));
  err_bit_pos_20_20.connect(err_bit_pos_5_5_part_1.and(c4).and(err_bit_pos_0_0_part));
  err_bit_pos_21_21.connect(err_bit_pos_6_6_part.and(c4).and(err_bit_pos_0_0_part));
  err_bit_pos_22_22.connect(err_bit_pos_7_7_part_2.and(c4).and(err_bit_pos_0_0_part));
  err_bit_pos_23_23.connect(err_bit_pos_8_8_part.and(c4).and(err_bit_pos_0_0_part));
  err_bit_pos_24_24.connect(err_bit_pos_9_9_part.and(c4).and(err_bit_pos_0_0_part));
  err_bit_pos_25_25.connect(err_bit_pos_10_10_part.and(c4).and(err_bit_pos_0_0_part));
  err_bit_pos_26_26.connect(err_bit_pos_11_11_part.and(err_bit_pos_0_0_part_1).and(c5));
  err_bit_pos_27_27.connect(err_bit_pos_12_12_part.and(err_bit_pos_0_0_part_1).and(c5));
  err_bit_pos_28_28.connect(err_bit_pos_0_0_part_7.and(c5));
  err_bit_pos_29_29.connect(err_bit_pos_14_14_part.and(err_bit_pos_0_0_part_1).and(c5));
  err_bit_pos_30_30.connect(err_bit_pos_1_1_part_4.and(c5));
  err_bit_pos_31_31.connect(err_bit_pos_2_2_part_4.and(c5));
  m.at(source, 693, () => err_bit_pos.connect(m.cat(
    err_bit_pos_31_31, err_bit_pos_30_30, err_bit_pos_29_29, err_bit_pos_28_28,
    err_bit_pos_27_27, err_bit_pos_26_26, err_bit_pos_25_25, err_bit_pos_24_24,
    err_bit_pos_23_23, err_bit_pos_22_22, err_bit_pos_21_21, err_bit_pos_20_20,
    err_bit_pos_19_19, err_bit_pos_18_18, err_bit_pos_17_17, err_bit_pos_16_16,
    err_bit_pos_15_15, err_bit_pos_14_14, err_bit_pos_13_13, err_bit_pos_12_12,
    err_bit_pos_11_11, err_bit_pos_10_10, err_bit_pos_9_9, err_bit_pos_8_8,
    err_bit_pos_7_7, err_bit_pos_6_6, err_bit_pos_5_5, err_bit_pos_4_4, err_bit_pos_3_3,
    err_bit_pos_2_2, err_bit_pos_1_1, err_bit_pos_0_0
  )));
}));
