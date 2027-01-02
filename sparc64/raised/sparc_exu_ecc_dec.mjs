// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_exu_ecc_dec.v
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
// T1-CPU/exu/sparc_exu_ecc_dec.v:28 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-CPU/exu/sparc_exu_ecc_dec.v";
export default defineModule("sparc_exu_ecc_dec", m => m.at(source, 28, () => {
  const e = m.output("e", 64);
  const q = m.input("q", 7);

  const e_0_0 = m.wire("e_0_0", 1);
  const e_1_1 = m.wire("e_1_1", 1);
  const e_2_2 = m.wire("e_2_2", 1);
  const e_3_3 = m.wire("e_3_3", 1);
  const e_4_4 = m.wire("e_4_4", 1);
  const e_5_5 = m.wire("e_5_5", 1);
  const e_6_6 = m.wire("e_6_6", 1);
  const e_7_7 = m.wire("e_7_7", 1);
  const e_8_8 = m.wire("e_8_8", 1);
  const e_9_9 = m.wire("e_9_9", 1);
  const e_10_10 = m.wire("e_10_10", 1);
  const e_11_11 = m.wire("e_11_11", 1);
  const e_12_12 = m.wire("e_12_12", 1);
  const e_13_13 = m.wire("e_13_13", 1);
  const e_14_14 = m.wire("e_14_14", 1);
  const e_15_15 = m.wire("e_15_15", 1);
  const e_16_16 = m.wire("e_16_16", 1);
  const e_17_17 = m.wire("e_17_17", 1);
  const e_18_18 = m.wire("e_18_18", 1);
  const e_19_19 = m.wire("e_19_19", 1);
  const e_20_20 = m.wire("e_20_20", 1);
  const e_21_21 = m.wire("e_21_21", 1);
  const e_22_22 = m.wire("e_22_22", 1);
  const e_23_23 = m.wire("e_23_23", 1);
  const e_24_24 = m.wire("e_24_24", 1);
  const e_25_25 = m.wire("e_25_25", 1);
  const e_26_26 = m.wire("e_26_26", 1);
  const e_27_27 = m.wire("e_27_27", 1);
  const e_28_28 = m.wire("e_28_28", 1);
  const e_29_29 = m.wire("e_29_29", 1);
  const e_30_30 = m.wire("e_30_30", 1);
  const e_31_31 = m.wire("e_31_31", 1);
  const e_32_32 = m.wire("e_32_32", 1);
  const e_33_33 = m.wire("e_33_33", 1);
  const e_34_34 = m.wire("e_34_34", 1);
  const e_35_35 = m.wire("e_35_35", 1);
  const e_36_36 = m.wire("e_36_36", 1);
  const e_37_37 = m.wire("e_37_37", 1);
  const e_38_38 = m.wire("e_38_38", 1);
  const e_39_39 = m.wire("e_39_39", 1);
  const e_40_40 = m.wire("e_40_40", 1);
  const e_41_41 = m.wire("e_41_41", 1);
  const e_42_42 = m.wire("e_42_42", 1);
  const e_43_43 = m.wire("e_43_43", 1);
  const e_44_44 = m.wire("e_44_44", 1);
  const e_45_45 = m.wire("e_45_45", 1);
  const e_46_46 = m.wire("e_46_46", 1);
  const e_47_47 = m.wire("e_47_47", 1);
  const e_48_48 = m.wire("e_48_48", 1);
  const e_49_49 = m.wire("e_49_49", 1);
  const e_50_50 = m.wire("e_50_50", 1);
  const e_51_51 = m.wire("e_51_51", 1);
  const e_52_52 = m.wire("e_52_52", 1);
  const e_53_53 = m.wire("e_53_53", 1);
  const e_54_54 = m.wire("e_54_54", 1);
  const e_55_55 = m.wire("e_55_55", 1);
  const e_56_56 = m.wire("e_56_56", 1);
  const e_57_57 = m.wire("e_57_57", 1);
  const e_58_58 = m.wire("e_58_58", 1);
  const e_59_59 = m.wire("e_59_59", 1);
  const e_60_60 = m.wire("e_60_60", 1);
  const e_61_61 = m.wire("e_61_61", 1);
  const e_62_62 = m.wire("e_62_62", 1);
  const e_63_63 = m.wire("e_63_63", 1);

  const e_0_0_part = q.bits(0);
  const e_0_0_part_1 = q.bits(1);
  const e_0_0_part_2 = q.bits(2);
  const e_0_0_part_3 = e_0_0_part_2.not();
  const e_0_0_part_4 = q.bits(3);
  const e_0_0_part_5 = e_0_0_part_4.not();
  const e_0_0_part_6 = q.bits(4);
  const e_0_0_part_7 = e_0_0_part_6.not();
  const e_0_0_part_8 = q.bits(5);
  const e_0_0_part_9 = e_0_0_part_8.not();
  const e_0_0_part_10 = q.bits(6);
  const e_0_0_part_11 = e_0_0_part_10.not();
  const e_0_0_part_12 = e_0_0_part_11.and(e_0_0_part_9);
  const e_0_0_part_13 = e_0_0_part_12.and(e_0_0_part_7);
  const e_0_0_part_14 = e_0_0_part_13.and(e_0_0_part_5);
  e_0_0.connect(e_0_0_part_14.and(e_0_0_part_3).and(e_0_0_part_1).and(e_0_0_part));
  const e_1_1_part = e_0_0_part_1.not();
  const e_1_1_part_1 = e_0_0_part_14.and(e_0_0_part_2);
  e_1_1.connect(e_1_1_part_1.and(e_1_1_part).and(e_0_0_part));
  const e_2_2_part = e_0_0_part.not();
  const e_2_2_part_1 = e_1_1_part_1.and(e_0_0_part_1);
  e_2_2.connect(e_2_2_part_1.and(e_2_2_part));
  e_3_3.connect(e_2_2_part_1.and(e_0_0_part));
  const e_4_4_part = e_0_0_part_13.and(e_0_0_part_4);
  const e_4_4_part_1 = e_4_4_part.and(e_0_0_part_3);
  e_4_4.connect(e_4_4_part_1.and(e_1_1_part).and(e_0_0_part));
  const e_5_5_part = e_4_4_part_1.and(e_0_0_part_1);
  e_5_5.connect(e_5_5_part.and(e_2_2_part));
  e_6_6.connect(e_5_5_part.and(e_0_0_part));
  const e_7_7_part = e_4_4_part.and(e_0_0_part_2);
  const e_7_7_part_1 = e_7_7_part.and(e_1_1_part);
  e_7_7.connect(e_7_7_part_1.and(e_2_2_part));
  e_8_8.connect(e_7_7_part_1.and(e_0_0_part));
  const e_9_9_part = e_7_7_part.and(e_0_0_part_1);
  e_9_9.connect(e_9_9_part.and(e_2_2_part));
  e_10_10.connect(e_9_9_part.and(e_0_0_part));
  const e_11_11_part = e_0_0_part_12.and(e_0_0_part_6);
  const e_11_11_part_1 = e_11_11_part.and(e_0_0_part_5);
  const e_11_11_part_2 = e_11_11_part_1.and(e_0_0_part_3);
  e_11_11.connect(e_11_11_part_2.and(e_1_1_part).and(e_0_0_part));
  const e_12_12_part = e_11_11_part_2.and(e_0_0_part_1);
  e_12_12.connect(e_12_12_part.and(e_2_2_part));
  e_13_13.connect(e_12_12_part.and(e_0_0_part));
  const e_14_14_part = e_11_11_part_1.and(e_0_0_part_2);
  const e_14_14_part_1 = e_14_14_part.and(e_1_1_part);
  e_14_14.connect(e_14_14_part_1.and(e_2_2_part));
  e_15_15.connect(e_14_14_part_1.and(e_0_0_part));
  const e_16_16_part = e_14_14_part.and(e_0_0_part_1);
  e_16_16.connect(e_16_16_part.and(e_2_2_part));
  e_17_17.connect(e_16_16_part.and(e_0_0_part));
  const e_18_18_part = e_11_11_part.and(e_0_0_part_4);
  const e_18_18_part_1 = e_18_18_part.and(e_0_0_part_3);
  const e_18_18_part_2 = e_18_18_part_1.and(e_1_1_part);
  e_18_18.connect(e_18_18_part_2.and(e_2_2_part));
  e_19_19.connect(e_18_18_part_2.and(e_0_0_part));
  const e_20_20_part = e_18_18_part_1.and(e_0_0_part_1);
  e_20_20.connect(e_20_20_part.and(e_2_2_part));
  e_21_21.connect(e_20_20_part.and(e_0_0_part));
  const e_22_22_part = e_18_18_part.and(e_0_0_part_2);
  const e_22_22_part_1 = e_22_22_part.and(e_1_1_part);
  e_22_22.connect(e_22_22_part_1.and(e_2_2_part));
  e_23_23.connect(e_22_22_part_1.and(e_0_0_part));
  const e_24_24_part = e_22_22_part.and(e_0_0_part_1);
  e_24_24.connect(e_24_24_part.and(e_2_2_part));
  e_25_25.connect(e_24_24_part.and(e_0_0_part));
  const e_26_26_part = e_0_0_part_11.and(e_0_0_part_8);
  const e_26_26_part_1 = e_26_26_part.and(e_0_0_part_7);
  const e_26_26_part_2 = e_26_26_part_1.and(e_0_0_part_5);
  const e_26_26_part_3 = e_26_26_part_2.and(e_0_0_part_3);
  e_26_26.connect(e_26_26_part_3.and(e_1_1_part).and(e_0_0_part));
  const e_27_27_part = e_26_26_part_3.and(e_0_0_part_1);
  e_27_27.connect(e_27_27_part.and(e_2_2_part));
  e_28_28.connect(e_27_27_part.and(e_0_0_part));
  const e_29_29_part = e_26_26_part_2.and(e_0_0_part_2);
  const e_29_29_part_1 = e_29_29_part.and(e_1_1_part);
  e_29_29.connect(e_29_29_part_1.and(e_2_2_part));
  e_30_30.connect(e_29_29_part_1.and(e_0_0_part));
  const e_31_31_part = e_29_29_part.and(e_0_0_part_1);
  e_31_31.connect(e_31_31_part.and(e_2_2_part));
  e_32_32.connect(e_31_31_part.and(e_0_0_part));
  const e_33_33_part = e_26_26_part_1.and(e_0_0_part_4);
  const e_33_33_part_1 = e_33_33_part.and(e_0_0_part_3);
  const e_33_33_part_2 = e_33_33_part_1.and(e_1_1_part);
  e_33_33.connect(e_33_33_part_2.and(e_2_2_part));
  e_34_34.connect(e_33_33_part_2.and(e_0_0_part));
  const e_35_35_part = e_33_33_part_1.and(e_0_0_part_1);
  e_35_35.connect(e_35_35_part.and(e_2_2_part));
  e_36_36.connect(e_35_35_part.and(e_0_0_part));
  const e_37_37_part = e_33_33_part.and(e_0_0_part_2);
  const e_37_37_part_1 = e_37_37_part.and(e_1_1_part);
  e_37_37.connect(e_37_37_part_1.and(e_2_2_part));
  e_38_38.connect(e_37_37_part_1.and(e_0_0_part));
  const e_39_39_part = e_37_37_part.and(e_0_0_part_1);
  e_39_39.connect(e_39_39_part.and(e_2_2_part));
  e_40_40.connect(e_39_39_part.and(e_0_0_part));
  const e_41_41_part = e_26_26_part.and(e_0_0_part_6);
  const e_41_41_part_1 = e_41_41_part.and(e_0_0_part_5);
  const e_41_41_part_2 = e_41_41_part_1.and(e_0_0_part_3);
  const e_41_41_part_3 = e_41_41_part_2.and(e_1_1_part);
  e_41_41.connect(e_41_41_part_3.and(e_2_2_part));
  e_42_42.connect(e_41_41_part_3.and(e_0_0_part));
  const e_43_43_part = e_41_41_part_2.and(e_0_0_part_1);
  e_43_43.connect(e_43_43_part.and(e_2_2_part));
  e_44_44.connect(e_43_43_part.and(e_0_0_part));
  const e_45_45_part = e_41_41_part_1.and(e_0_0_part_2);
  const e_45_45_part_1 = e_45_45_part.and(e_1_1_part);
  e_45_45.connect(e_45_45_part_1.and(e_2_2_part));
  e_46_46.connect(e_45_45_part_1.and(e_0_0_part));
  const e_47_47_part = e_45_45_part.and(e_0_0_part_1);
  e_47_47.connect(e_47_47_part.and(e_2_2_part));
  e_48_48.connect(e_47_47_part.and(e_0_0_part));
  const e_49_49_part = e_41_41_part.and(e_0_0_part_4);
  const e_49_49_part_1 = e_49_49_part.and(e_0_0_part_3);
  const e_49_49_part_2 = e_49_49_part_1.and(e_1_1_part);
  e_49_49.connect(e_49_49_part_2.and(e_2_2_part));
  e_50_50.connect(e_49_49_part_2.and(e_0_0_part));
  const e_51_51_part = e_49_49_part_1.and(e_0_0_part_1);
  e_51_51.connect(e_51_51_part.and(e_2_2_part));
  e_52_52.connect(e_51_51_part.and(e_0_0_part));
  const e_53_53_part = e_49_49_part.and(e_0_0_part_2);
  const e_53_53_part_1 = e_53_53_part.and(e_1_1_part);
  e_53_53.connect(e_53_53_part_1.and(e_2_2_part));
  e_54_54.connect(e_53_53_part_1.and(e_0_0_part));
  const e_55_55_part = e_53_53_part.and(e_0_0_part_1);
  e_55_55.connect(e_55_55_part.and(e_2_2_part));
  e_56_56.connect(e_55_55_part.and(e_0_0_part));
  const e_57_57_part = e_0_0_part_10.and(e_0_0_part_9).and(e_0_0_part_7).and(e_0_0_part_5);
  const e_57_57_part_1 = e_57_57_part.and(e_0_0_part_3);
  e_57_57.connect(e_57_57_part_1.and(e_1_1_part).and(e_0_0_part));
  const e_58_58_part = e_57_57_part_1.and(e_0_0_part_1);
  e_58_58.connect(e_58_58_part.and(e_2_2_part));
  e_59_59.connect(e_58_58_part.and(e_0_0_part));
  const e_60_60_part = e_57_57_part.and(e_0_0_part_2);
  const e_60_60_part_1 = e_60_60_part.and(e_1_1_part);
  e_60_60.connect(e_60_60_part_1.and(e_2_2_part));
  e_61_61.connect(e_60_60_part_1.and(e_0_0_part));
  const e_62_62_part = e_60_60_part.and(e_0_0_part_1);
  e_62_62.connect(e_62_62_part.and(e_2_2_part));
  e_63_63.connect(e_62_62_part.and(e_0_0_part));
  m.at(source, 100, () => e.connect(m.cat(
    e_63_63, e_62_62, e_61_61, e_60_60, e_59_59, e_58_58, e_57_57, e_56_56, e_55_55,
    e_54_54, e_53_53, e_52_52, e_51_51, e_50_50, e_49_49, e_48_48, e_47_47, e_46_46,
    e_45_45, e_44_44, e_43_43, e_42_42, e_41_41, e_40_40, e_39_39, e_38_38, e_37_37,
    e_36_36, e_35_35, e_34_34, e_33_33, e_32_32, e_31_31, e_30_30, e_29_29, e_28_28,
    e_27_27, e_26_26, e_25_25, e_24_24, e_23_23, e_22_22, e_21_21, e_20_20, e_19_19,
    e_18_18, e_17_17, e_16_16, e_15_15, e_14_14, e_13_13, e_12_12, e_11_11, e_10_10, e_9_9,
    e_8_8, e_7_7, e_6_6, e_5_5, e_4_4, e_3_3, e_2_2, e_1_1, e_0_0
  )));
}));
