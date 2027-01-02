// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: lsu_dc_parity_gen.v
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
// T1-CPU/lsu/lsu_dc_parity_gen.v:26 (fixed configuration)
// Specialized for derived_dimension at T1-CPU/lsu/lsu_dc_parity_gen.v:32.
import { defineModule } from '@circt/circt';

const source = "T1-CPU/lsu/lsu_dc_parity_gen.v";
export default defineModule("lsu_dc_parity_gen_143", m => m.at(source, 26, () => {
  const parity_out = m.output("parity_out", 16);
  const data_in = m.input("data_in", 128);

  const parity = m.wire("parity", 16);

  const parity_part = m.cat(m.lit(0, 15), m.lit(0, 1).xor(data_in.bits(0)));
  const parity_part_1 = m.cat(parity_part.bits(15, 1), parity_part.bits(0).xor(data_in.bits(1)));
  const parity_part_2 = m.cat(parity_part_1.bits(15, 1), parity_part_1.bits(0).xor(data_in.bits(2)));
  const parity_part_3 = m.cat(parity_part_2.bits(15, 1), parity_part_2.bits(0).xor(data_in.bits(3)));
  const parity_part_4 = m.cat(parity_part_3.bits(15, 1), parity_part_3.bits(0).xor(data_in.bits(4)));
  const parity_part_5 = m.cat(parity_part_4.bits(15, 1), parity_part_4.bits(0).xor(data_in.bits(5)));
  const parity_part_6 = m.cat(parity_part_5.bits(15, 1), parity_part_5.bits(0).xor(data_in.bits(6)));
  const parity_part_7 = m.cat(parity_part_6.bits(15, 1), parity_part_6.bits(0).xor(data_in.bits(7)));
  const parity_part_8 = m.cat(parity_part_7.bits(15, 2), m.lit(0, 1), parity_part_7.bits(0));
  const parity_part_9 = m.cat(
    parity_part_8.bits(15, 2), parity_part_8.bits(1).xor(data_in.bits(8)),
    parity_part_8.bits(0)
  );
  const parity_part_10 = m.cat(
    parity_part_9.bits(15, 2), parity_part_9.bits(1).xor(data_in.bits(9)),
    parity_part_9.bits(0)
  );
  const parity_part_11 = m.cat(
    parity_part_10.bits(15, 2), parity_part_10.bits(1).xor(data_in.bits(10)),
    parity_part_10.bits(0)
  );
  const parity_part_12 = m.cat(
    parity_part_11.bits(15, 2), parity_part_11.bits(1).xor(data_in.bits(11)),
    parity_part_11.bits(0)
  );
  const parity_part_13 = m.cat(
    parity_part_12.bits(15, 2), parity_part_12.bits(1).xor(data_in.bits(12)),
    parity_part_12.bits(0)
  );
  const parity_part_14 = m.cat(
    parity_part_13.bits(15, 2), parity_part_13.bits(1).xor(data_in.bits(13)),
    parity_part_13.bits(0)
  );
  const parity_part_15 = m.cat(
    parity_part_14.bits(15, 2), parity_part_14.bits(1).xor(data_in.bits(14)),
    parity_part_14.bits(0)
  );
  const parity_part_16 = m.cat(
    parity_part_15.bits(15, 2), parity_part_15.bits(1).xor(data_in.bits(15)),
    parity_part_15.bits(0)
  );
  const parity_part_17 = m.cat(parity_part_16.bits(15, 3), m.lit(0, 1), parity_part_16.bits(1, 0));
  const parity_part_18 = m.cat(
    parity_part_17.bits(15, 3), parity_part_17.bits(2).xor(data_in.bits(16)),
    parity_part_17.bits(1, 0)
  );
  const parity_part_19 = m.cat(
    parity_part_18.bits(15, 3), parity_part_18.bits(2).xor(data_in.bits(17)),
    parity_part_18.bits(1, 0)
  );
  const parity_part_20 = m.cat(
    parity_part_19.bits(15, 3), parity_part_19.bits(2).xor(data_in.bits(18)),
    parity_part_19.bits(1, 0)
  );
  const parity_part_21 = m.cat(
    parity_part_20.bits(15, 3), parity_part_20.bits(2).xor(data_in.bits(19)),
    parity_part_20.bits(1, 0)
  );
  const parity_part_22 = m.cat(
    parity_part_21.bits(15, 3), parity_part_21.bits(2).xor(data_in.bits(20)),
    parity_part_21.bits(1, 0)
  );
  const parity_part_23 = m.cat(
    parity_part_22.bits(15, 3), parity_part_22.bits(2).xor(data_in.bits(21)),
    parity_part_22.bits(1, 0)
  );
  const parity_part_24 = m.cat(
    parity_part_23.bits(15, 3), parity_part_23.bits(2).xor(data_in.bits(22)),
    parity_part_23.bits(1, 0)
  );
  const parity_part_25 = m.cat(
    parity_part_24.bits(15, 3), parity_part_24.bits(2).xor(data_in.bits(23)),
    parity_part_24.bits(1, 0)
  );
  const parity_part_26 = m.cat(parity_part_25.bits(15, 4), m.lit(0, 1), parity_part_25.bits(2, 0));
  const parity_part_27 = m.cat(
    parity_part_26.bits(15, 4), parity_part_26.bits(3).xor(data_in.bits(24)),
    parity_part_26.bits(2, 0)
  );
  const parity_part_28 = m.cat(
    parity_part_27.bits(15, 4), parity_part_27.bits(3).xor(data_in.bits(25)),
    parity_part_27.bits(2, 0)
  );
  const parity_part_29 = m.cat(
    parity_part_28.bits(15, 4), parity_part_28.bits(3).xor(data_in.bits(26)),
    parity_part_28.bits(2, 0)
  );
  const parity_part_30 = m.cat(
    parity_part_29.bits(15, 4), parity_part_29.bits(3).xor(data_in.bits(27)),
    parity_part_29.bits(2, 0)
  );
  const parity_part_31 = m.cat(
    parity_part_30.bits(15, 4), parity_part_30.bits(3).xor(data_in.bits(28)),
    parity_part_30.bits(2, 0)
  );
  const parity_part_32 = m.cat(
    parity_part_31.bits(15, 4), parity_part_31.bits(3).xor(data_in.bits(29)),
    parity_part_31.bits(2, 0)
  );
  const parity_part_33 = m.cat(
    parity_part_32.bits(15, 4), parity_part_32.bits(3).xor(data_in.bits(30)),
    parity_part_32.bits(2, 0)
  );
  const parity_part_34 = m.cat(
    parity_part_33.bits(15, 4), parity_part_33.bits(3).xor(data_in.bits(31)),
    parity_part_33.bits(2, 0)
  );
  const parity_part_35 = m.cat(parity_part_34.bits(15, 5), m.lit(0, 1), parity_part_34.bits(3, 0));
  const parity_part_36 = m.cat(
    parity_part_35.bits(15, 5), parity_part_35.bits(4).xor(data_in.bits(32)),
    parity_part_35.bits(3, 0)
  );
  const parity_part_37 = m.cat(
    parity_part_36.bits(15, 5), parity_part_36.bits(4).xor(data_in.bits(33)),
    parity_part_36.bits(3, 0)
  );
  const parity_part_38 = m.cat(
    parity_part_37.bits(15, 5), parity_part_37.bits(4).xor(data_in.bits(34)),
    parity_part_37.bits(3, 0)
  );
  const parity_part_39 = m.cat(
    parity_part_38.bits(15, 5), parity_part_38.bits(4).xor(data_in.bits(35)),
    parity_part_38.bits(3, 0)
  );
  const parity_part_40 = m.cat(
    parity_part_39.bits(15, 5), parity_part_39.bits(4).xor(data_in.bits(36)),
    parity_part_39.bits(3, 0)
  );
  const parity_part_41 = m.cat(
    parity_part_40.bits(15, 5), parity_part_40.bits(4).xor(data_in.bits(37)),
    parity_part_40.bits(3, 0)
  );
  const parity_part_42 = m.cat(
    parity_part_41.bits(15, 5), parity_part_41.bits(4).xor(data_in.bits(38)),
    parity_part_41.bits(3, 0)
  );
  const parity_part_43 = m.cat(
    parity_part_42.bits(15, 5), parity_part_42.bits(4).xor(data_in.bits(39)),
    parity_part_42.bits(3, 0)
  );
  const parity_part_44 = m.cat(parity_part_43.bits(15, 6), m.lit(0, 1), parity_part_43.bits(4, 0));
  const parity_part_45 = m.cat(
    parity_part_44.bits(15, 6), parity_part_44.bits(5).xor(data_in.bits(40)),
    parity_part_44.bits(4, 0)
  );
  const parity_part_46 = m.cat(
    parity_part_45.bits(15, 6), parity_part_45.bits(5).xor(data_in.bits(41)),
    parity_part_45.bits(4, 0)
  );
  const parity_part_47 = m.cat(
    parity_part_46.bits(15, 6), parity_part_46.bits(5).xor(data_in.bits(42)),
    parity_part_46.bits(4, 0)
  );
  const parity_part_48 = m.cat(
    parity_part_47.bits(15, 6), parity_part_47.bits(5).xor(data_in.bits(43)),
    parity_part_47.bits(4, 0)
  );
  const parity_part_49 = m.cat(
    parity_part_48.bits(15, 6), parity_part_48.bits(5).xor(data_in.bits(44)),
    parity_part_48.bits(4, 0)
  );
  const parity_part_50 = m.cat(
    parity_part_49.bits(15, 6), parity_part_49.bits(5).xor(data_in.bits(45)),
    parity_part_49.bits(4, 0)
  );
  const parity_part_51 = m.cat(
    parity_part_50.bits(15, 6), parity_part_50.bits(5).xor(data_in.bits(46)),
    parity_part_50.bits(4, 0)
  );
  const parity_part_52 = m.cat(
    parity_part_51.bits(15, 6), parity_part_51.bits(5).xor(data_in.bits(47)),
    parity_part_51.bits(4, 0)
  );
  const parity_part_53 = m.cat(parity_part_52.bits(15, 7), m.lit(0, 1), parity_part_52.bits(5, 0));
  const parity_part_54 = m.cat(
    parity_part_53.bits(15, 7), parity_part_53.bits(6).xor(data_in.bits(48)),
    parity_part_53.bits(5, 0)
  );
  const parity_part_55 = m.cat(
    parity_part_54.bits(15, 7), parity_part_54.bits(6).xor(data_in.bits(49)),
    parity_part_54.bits(5, 0)
  );
  const parity_part_56 = m.cat(
    parity_part_55.bits(15, 7), parity_part_55.bits(6).xor(data_in.bits(50)),
    parity_part_55.bits(5, 0)
  );
  const parity_part_57 = m.cat(
    parity_part_56.bits(15, 7), parity_part_56.bits(6).xor(data_in.bits(51)),
    parity_part_56.bits(5, 0)
  );
  const parity_part_58 = m.cat(
    parity_part_57.bits(15, 7), parity_part_57.bits(6).xor(data_in.bits(52)),
    parity_part_57.bits(5, 0)
  );
  const parity_part_59 = m.cat(
    parity_part_58.bits(15, 7), parity_part_58.bits(6).xor(data_in.bits(53)),
    parity_part_58.bits(5, 0)
  );
  const parity_part_60 = m.cat(
    parity_part_59.bits(15, 7), parity_part_59.bits(6).xor(data_in.bits(54)),
    parity_part_59.bits(5, 0)
  );
  const parity_part_61 = m.cat(
    parity_part_60.bits(15, 7), parity_part_60.bits(6).xor(data_in.bits(55)),
    parity_part_60.bits(5, 0)
  );
  const parity_part_62 = m.cat(parity_part_61.bits(15, 8), m.lit(0, 1), parity_part_61.bits(6, 0));
  const parity_part_63 = m.cat(
    parity_part_62.bits(15, 8), parity_part_62.bits(7).xor(data_in.bits(56)),
    parity_part_62.bits(6, 0)
  );
  const parity_part_64 = m.cat(
    parity_part_63.bits(15, 8), parity_part_63.bits(7).xor(data_in.bits(57)),
    parity_part_63.bits(6, 0)
  );
  const parity_part_65 = m.cat(
    parity_part_64.bits(15, 8), parity_part_64.bits(7).xor(data_in.bits(58)),
    parity_part_64.bits(6, 0)
  );
  const parity_part_66 = m.cat(
    parity_part_65.bits(15, 8), parity_part_65.bits(7).xor(data_in.bits(59)),
    parity_part_65.bits(6, 0)
  );
  const parity_part_67 = m.cat(
    parity_part_66.bits(15, 8), parity_part_66.bits(7).xor(data_in.bits(60)),
    parity_part_66.bits(6, 0)
  );
  const parity_part_68 = m.cat(
    parity_part_67.bits(15, 8), parity_part_67.bits(7).xor(data_in.bits(61)),
    parity_part_67.bits(6, 0)
  );
  const parity_part_69 = m.cat(
    parity_part_68.bits(15, 8), parity_part_68.bits(7).xor(data_in.bits(62)),
    parity_part_68.bits(6, 0)
  );
  const parity_part_70 = m.cat(
    parity_part_69.bits(15, 8), parity_part_69.bits(7).xor(data_in.bits(63)),
    parity_part_69.bits(6, 0)
  );
  const parity_part_71 = m.cat(parity_part_70.bits(15, 9), m.lit(0, 1), parity_part_70.bits(7, 0));
  const parity_part_72 = m.cat(
    parity_part_71.bits(15, 9), parity_part_71.bits(8).xor(data_in.bits(64)),
    parity_part_71.bits(7, 0)
  );
  const parity_part_73 = m.cat(
    parity_part_72.bits(15, 9), parity_part_72.bits(8).xor(data_in.bits(65)),
    parity_part_72.bits(7, 0)
  );
  const parity_part_74 = m.cat(
    parity_part_73.bits(15, 9), parity_part_73.bits(8).xor(data_in.bits(66)),
    parity_part_73.bits(7, 0)
  );
  const parity_part_75 = m.cat(
    parity_part_74.bits(15, 9), parity_part_74.bits(8).xor(data_in.bits(67)),
    parity_part_74.bits(7, 0)
  );
  const parity_part_76 = m.cat(
    parity_part_75.bits(15, 9), parity_part_75.bits(8).xor(data_in.bits(68)),
    parity_part_75.bits(7, 0)
  );
  const parity_part_77 = m.cat(
    parity_part_76.bits(15, 9), parity_part_76.bits(8).xor(data_in.bits(69)),
    parity_part_76.bits(7, 0)
  );
  const parity_part_78 = m.cat(
    parity_part_77.bits(15, 9), parity_part_77.bits(8).xor(data_in.bits(70)),
    parity_part_77.bits(7, 0)
  );
  const parity_part_79 = m.cat(
    parity_part_78.bits(15, 9), parity_part_78.bits(8).xor(data_in.bits(71)),
    parity_part_78.bits(7, 0)
  );
  const parity_part_80 = m.cat(parity_part_79.bits(15, 10), m.lit(0, 1), parity_part_79.bits(8, 0));
  const parity_part_81 = m.cat(
    parity_part_80.bits(15, 10), parity_part_80.bits(9).xor(data_in.bits(72)),
    parity_part_80.bits(8, 0)
  );
  const parity_part_82 = m.cat(
    parity_part_81.bits(15, 10), parity_part_81.bits(9).xor(data_in.bits(73)),
    parity_part_81.bits(8, 0)
  );
  const parity_part_83 = m.cat(
    parity_part_82.bits(15, 10), parity_part_82.bits(9).xor(data_in.bits(74)),
    parity_part_82.bits(8, 0)
  );
  const parity_part_84 = m.cat(
    parity_part_83.bits(15, 10), parity_part_83.bits(9).xor(data_in.bits(75)),
    parity_part_83.bits(8, 0)
  );
  const parity_part_85 = m.cat(
    parity_part_84.bits(15, 10), parity_part_84.bits(9).xor(data_in.bits(76)),
    parity_part_84.bits(8, 0)
  );
  const parity_part_86 = m.cat(
    parity_part_85.bits(15, 10), parity_part_85.bits(9).xor(data_in.bits(77)),
    parity_part_85.bits(8, 0)
  );
  const parity_part_87 = m.cat(
    parity_part_86.bits(15, 10), parity_part_86.bits(9).xor(data_in.bits(78)),
    parity_part_86.bits(8, 0)
  );
  const parity_part_88 = m.cat(
    parity_part_87.bits(15, 10), parity_part_87.bits(9).xor(data_in.bits(79)),
    parity_part_87.bits(8, 0)
  );
  const parity_part_89 = m.cat(parity_part_88.bits(15, 11), m.lit(0, 1), parity_part_88.bits(9, 0));
  const parity_part_90 = m.cat(
    parity_part_89.bits(15, 11), parity_part_89.bits(10).xor(data_in.bits(80)),
    parity_part_89.bits(9, 0)
  );
  const parity_part_91 = m.cat(
    parity_part_90.bits(15, 11), parity_part_90.bits(10).xor(data_in.bits(81)),
    parity_part_90.bits(9, 0)
  );
  const parity_part_92 = m.cat(
    parity_part_91.bits(15, 11), parity_part_91.bits(10).xor(data_in.bits(82)),
    parity_part_91.bits(9, 0)
  );
  const parity_part_93 = m.cat(
    parity_part_92.bits(15, 11), parity_part_92.bits(10).xor(data_in.bits(83)),
    parity_part_92.bits(9, 0)
  );
  const parity_part_94 = m.cat(
    parity_part_93.bits(15, 11), parity_part_93.bits(10).xor(data_in.bits(84)),
    parity_part_93.bits(9, 0)
  );
  const parity_part_95 = m.cat(
    parity_part_94.bits(15, 11), parity_part_94.bits(10).xor(data_in.bits(85)),
    parity_part_94.bits(9, 0)
  );
  const parity_part_96 = m.cat(
    parity_part_95.bits(15, 11), parity_part_95.bits(10).xor(data_in.bits(86)),
    parity_part_95.bits(9, 0)
  );
  const parity_part_97 = m.cat(
    parity_part_96.bits(15, 11), parity_part_96.bits(10).xor(data_in.bits(87)),
    parity_part_96.bits(9, 0)
  );
  const parity_part_98 = m.cat(parity_part_97.bits(15, 12), m.lit(0, 1), parity_part_97.bits(10, 0));
  const parity_part_99 = m.cat(
    parity_part_98.bits(15, 12), parity_part_98.bits(11).xor(data_in.bits(88)),
    parity_part_98.bits(10, 0)
  );
  const parity_part_100 = m.cat(
    parity_part_99.bits(15, 12), parity_part_99.bits(11).xor(data_in.bits(89)),
    parity_part_99.bits(10, 0)
  );
  const parity_part_101 = m.cat(
    parity_part_100.bits(15, 12), parity_part_100.bits(11).xor(data_in.bits(90)),
    parity_part_100.bits(10, 0)
  );
  const parity_part_102 = m.cat(
    parity_part_101.bits(15, 12), parity_part_101.bits(11).xor(data_in.bits(91)),
    parity_part_101.bits(10, 0)
  );
  const parity_part_103 = m.cat(
    parity_part_102.bits(15, 12), parity_part_102.bits(11).xor(data_in.bits(92)),
    parity_part_102.bits(10, 0)
  );
  const parity_part_104 = m.cat(
    parity_part_103.bits(15, 12), parity_part_103.bits(11).xor(data_in.bits(93)),
    parity_part_103.bits(10, 0)
  );
  const parity_part_105 = m.cat(
    parity_part_104.bits(15, 12), parity_part_104.bits(11).xor(data_in.bits(94)),
    parity_part_104.bits(10, 0)
  );
  const parity_part_106 = m.cat(
    parity_part_105.bits(15, 12), parity_part_105.bits(11).xor(data_in.bits(95)),
    parity_part_105.bits(10, 0)
  );
  const parity_part_107 = m.cat(parity_part_106.bits(15, 13), m.lit(0, 1), parity_part_106.bits(11, 0));
  const parity_part_108 = m.cat(
    parity_part_107.bits(15, 13), parity_part_107.bits(12).xor(data_in.bits(96)),
    parity_part_107.bits(11, 0)
  );
  const parity_part_109 = m.cat(
    parity_part_108.bits(15, 13), parity_part_108.bits(12).xor(data_in.bits(97)),
    parity_part_108.bits(11, 0)
  );
  const parity_part_110 = m.cat(
    parity_part_109.bits(15, 13), parity_part_109.bits(12).xor(data_in.bits(98)),
    parity_part_109.bits(11, 0)
  );
  const parity_part_111 = m.cat(
    parity_part_110.bits(15, 13), parity_part_110.bits(12).xor(data_in.bits(99)),
    parity_part_110.bits(11, 0)
  );
  const parity_part_112 = m.cat(
    parity_part_111.bits(15, 13), parity_part_111.bits(12).xor(data_in.bits(100)),
    parity_part_111.bits(11, 0)
  );
  const parity_part_113 = m.cat(
    parity_part_112.bits(15, 13), parity_part_112.bits(12).xor(data_in.bits(101)),
    parity_part_112.bits(11, 0)
  );
  const parity_part_114 = m.cat(
    parity_part_113.bits(15, 13), parity_part_113.bits(12).xor(data_in.bits(102)),
    parity_part_113.bits(11, 0)
  );
  const parity_part_115 = m.cat(
    parity_part_114.bits(15, 13), parity_part_114.bits(12).xor(data_in.bits(103)),
    parity_part_114.bits(11, 0)
  );
  const parity_part_116 = m.cat(parity_part_115.bits(15, 14), m.lit(0, 1), parity_part_115.bits(12, 0));
  const parity_part_117 = m.cat(
    parity_part_116.bits(15, 14), parity_part_116.bits(13).xor(data_in.bits(104)),
    parity_part_116.bits(12, 0)
  );
  const parity_part_118 = m.cat(
    parity_part_117.bits(15, 14), parity_part_117.bits(13).xor(data_in.bits(105)),
    parity_part_117.bits(12, 0)
  );
  const parity_part_119 = m.cat(
    parity_part_118.bits(15, 14), parity_part_118.bits(13).xor(data_in.bits(106)),
    parity_part_118.bits(12, 0)
  );
  const parity_part_120 = m.cat(
    parity_part_119.bits(15, 14), parity_part_119.bits(13).xor(data_in.bits(107)),
    parity_part_119.bits(12, 0)
  );
  const parity_part_121 = m.cat(
    parity_part_120.bits(15, 14), parity_part_120.bits(13).xor(data_in.bits(108)),
    parity_part_120.bits(12, 0)
  );
  const parity_part_122 = m.cat(
    parity_part_121.bits(15, 14), parity_part_121.bits(13).xor(data_in.bits(109)),
    parity_part_121.bits(12, 0)
  );
  const parity_part_123 = m.cat(
    parity_part_122.bits(15, 14), parity_part_122.bits(13).xor(data_in.bits(110)),
    parity_part_122.bits(12, 0)
  );
  const parity_part_124 = m.cat(
    parity_part_123.bits(15, 14), parity_part_123.bits(13).xor(data_in.bits(111)),
    parity_part_123.bits(12, 0)
  );
  const parity_part_125 = m.cat(parity_part_124.bits(15), m.lit(0, 1), parity_part_124.bits(13, 0));
  const parity_part_126 = m.cat(
    parity_part_125.bits(15), parity_part_125.bits(14).xor(data_in.bits(112)),
    parity_part_125.bits(13, 0)
  );
  const parity_part_127 = m.cat(
    parity_part_126.bits(15), parity_part_126.bits(14).xor(data_in.bits(113)),
    parity_part_126.bits(13, 0)
  );
  const parity_part_128 = m.cat(
    parity_part_127.bits(15), parity_part_127.bits(14).xor(data_in.bits(114)),
    parity_part_127.bits(13, 0)
  );
  const parity_part_129 = m.cat(
    parity_part_128.bits(15), parity_part_128.bits(14).xor(data_in.bits(115)),
    parity_part_128.bits(13, 0)
  );
  const parity_part_130 = m.cat(
    parity_part_129.bits(15), parity_part_129.bits(14).xor(data_in.bits(116)),
    parity_part_129.bits(13, 0)
  );
  const parity_part_131 = m.cat(
    parity_part_130.bits(15), parity_part_130.bits(14).xor(data_in.bits(117)),
    parity_part_130.bits(13, 0)
  );
  const parity_part_132 = m.cat(
    parity_part_131.bits(15), parity_part_131.bits(14).xor(data_in.bits(118)),
    parity_part_131.bits(13, 0)
  );
  const parity_part_133 = m.cat(
    parity_part_132.bits(15), parity_part_132.bits(14).xor(data_in.bits(119)),
    parity_part_132.bits(13, 0)
  );
  const parity_part_134 = m.cat(m.lit(0, 1), parity_part_133.bits(14, 0));
  const parity_part_135 = m.cat(parity_part_134.bits(15).xor(data_in.bits(120)), parity_part_134.bits(14, 0));
  const parity_part_136 = m.cat(parity_part_135.bits(15).xor(data_in.bits(121)), parity_part_135.bits(14, 0));
  const parity_part_137 = m.cat(parity_part_136.bits(15).xor(data_in.bits(122)), parity_part_136.bits(14, 0));
  const parity_part_138 = m.cat(parity_part_137.bits(15).xor(data_in.bits(123)), parity_part_137.bits(14, 0));
  const parity_part_139 = m.cat(parity_part_138.bits(15).xor(data_in.bits(124)), parity_part_138.bits(14, 0));
  const parity_part_140 = m.cat(parity_part_139.bits(15).xor(data_in.bits(125)), parity_part_139.bits(14, 0));
  const parity_part_141 = m.cat(parity_part_140.bits(15).xor(data_in.bits(126)), parity_part_140.bits(14, 0));
  m.at(source, 40, () => parity.connect(m.cat(parity_part_141.bits(15).xor(data_in.bits(127)), parity_part_141.bits(14, 0))));
  m.at(source, 48, () => parity_out.connect(parity));
}));
