// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_tlu_penc64.v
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
// T1-CPU/tlu/sparc_tlu_penc64.v:30 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-CPU/tlu/sparc_tlu_penc64.v";
export default defineModule("sparc_tlu_penc64", m => m.at(source, 30, () => {
  const out = m.output("out", 6);
  const in_1 = m.input("in", 64);

  const out_part = in_1.bits(1);
  const out_part_1 = in_1.bits(2);
  const out_part_2 = m.mux(out_part_1, m.lit(2, 6), m.mux(out_part, m.lit(1, 6), m.lit(0, 6)));
  const out_part_3 = in_1.bits(3);
  const out_part_4 = in_1.bits(4);
  const out_part_5 = m.mux(out_part_4, m.lit(4, 6), m.mux(out_part_3, m.lit(3, 6), out_part_2));
  const out_part_6 = in_1.bits(5);
  const out_part_7 = in_1.bits(6);
  const out_part_8 = m.mux(out_part_7, m.lit(6, 6), m.mux(out_part_6, m.lit(5, 6), out_part_5));
  const out_part_9 = in_1.bits(7);
  const out_part_10 = in_1.bits(8);
  const out_part_11 = m.mux(out_part_10, m.lit(8, 6), m.mux(out_part_9, m.lit(7, 6), out_part_8));
  const out_part_12 = in_1.bits(9);
  const out_part_13 = in_1.bits(10);
  const out_part_14 = m.mux(out_part_13, m.lit(10, 6), m.mux(out_part_12, m.lit(9, 6), out_part_11));
  const out_part_15 = in_1.bits(11);
  const out_part_16 = in_1.bits(12);
  const out_part_17 = m.mux(out_part_16, m.lit(12, 6), m.mux(out_part_15, m.lit(11, 6), out_part_14));
  const out_part_18 = in_1.bits(13);
  const out_part_19 = in_1.bits(14);
  const out_part_20 = m.mux(out_part_19, m.lit(14, 6), m.mux(out_part_18, m.lit(13, 6), out_part_17));
  const out_part_21 = in_1.bits(15);
  const out_part_22 = in_1.bits(16);
  const out_part_23 = m.mux(out_part_22, m.lit(16, 6), m.mux(out_part_21, m.lit(15, 6), out_part_20));
  const out_part_24 = in_1.bits(17);
  const out_part_25 = in_1.bits(18);
  const out_part_26 = m.mux(out_part_25, m.lit(18, 6), m.mux(out_part_24, m.lit(17, 6), out_part_23));
  const out_part_27 = in_1.bits(19);
  const out_part_28 = in_1.bits(20);
  const out_part_29 = m.mux(out_part_28, m.lit(20, 6), m.mux(out_part_27, m.lit(19, 6), out_part_26));
  const out_part_30 = in_1.bits(21);
  const out_part_31 = in_1.bits(22);
  const out_part_32 = m.mux(out_part_31, m.lit(22, 6), m.mux(out_part_30, m.lit(21, 6), out_part_29));
  const out_part_33 = in_1.bits(23);
  const out_part_34 = in_1.bits(24);
  const out_part_35 = m.mux(out_part_34, m.lit(24, 6), m.mux(out_part_33, m.lit(23, 6), out_part_32));
  const out_part_36 = in_1.bits(25);
  const out_part_37 = in_1.bits(26);
  const out_part_38 = m.mux(out_part_37, m.lit(26, 6), m.mux(out_part_36, m.lit(25, 6), out_part_35));
  const out_part_39 = in_1.bits(27);
  const out_part_40 = in_1.bits(28);
  const out_part_41 = m.mux(out_part_40, m.lit(28, 6), m.mux(out_part_39, m.lit(27, 6), out_part_38));
  const out_part_42 = in_1.bits(29);
  const out_part_43 = in_1.bits(30);
  const out_part_44 = m.mux(out_part_43, m.lit(30, 6), m.mux(out_part_42, m.lit(29, 6), out_part_41));
  const out_part_45 = in_1.bits(31);
  const out_part_46 = in_1.bits(32);
  const out_part_47 = m.mux(out_part_46, m.lit(32, 6), m.mux(out_part_45, m.lit(31, 6), out_part_44));
  const out_part_48 = in_1.bits(33);
  const out_part_49 = in_1.bits(34);
  const out_part_50 = m.mux(out_part_49, m.lit(34, 6), m.mux(out_part_48, m.lit(33, 6), out_part_47));
  const out_part_51 = in_1.bits(35);
  const out_part_52 = in_1.bits(36);
  const out_part_53 = m.mux(out_part_52, m.lit(36, 6), m.mux(out_part_51, m.lit(35, 6), out_part_50));
  const out_part_54 = in_1.bits(37);
  const out_part_55 = in_1.bits(38);
  const out_part_56 = m.mux(out_part_55, m.lit(38, 6), m.mux(out_part_54, m.lit(37, 6), out_part_53));
  const out_part_57 = in_1.bits(39);
  const out_part_58 = in_1.bits(40);
  const out_part_59 = m.mux(out_part_58, m.lit(40, 6), m.mux(out_part_57, m.lit(39, 6), out_part_56));
  const out_part_60 = in_1.bits(41);
  const out_part_61 = in_1.bits(42);
  const out_part_62 = m.mux(out_part_61, m.lit(42, 6), m.mux(out_part_60, m.lit(41, 6), out_part_59));
  const out_part_63 = in_1.bits(43);
  const out_part_64 = in_1.bits(44);
  const out_part_65 = m.mux(out_part_64, m.lit(44, 6), m.mux(out_part_63, m.lit(43, 6), out_part_62));
  const out_part_66 = in_1.bits(45);
  const out_part_67 = in_1.bits(46);
  const out_part_68 = m.mux(out_part_67, m.lit(46, 6), m.mux(out_part_66, m.lit(45, 6), out_part_65));
  const out_part_69 = in_1.bits(47);
  const out_part_70 = in_1.bits(48);
  const out_part_71 = m.mux(out_part_70, m.lit(48, 6), m.mux(out_part_69, m.lit(47, 6), out_part_68));
  const out_part_72 = in_1.bits(49);
  const out_part_73 = in_1.bits(50);
  const out_part_74 = m.mux(out_part_73, m.lit(50, 6), m.mux(out_part_72, m.lit(49, 6), out_part_71));
  const out_part_75 = in_1.bits(51);
  const out_part_76 = in_1.bits(52);
  const out_part_77 = m.mux(out_part_76, m.lit(52, 6), m.mux(out_part_75, m.lit(51, 6), out_part_74));
  const out_part_78 = in_1.bits(53);
  const out_part_79 = in_1.bits(54);
  const out_part_80 = m.mux(out_part_79, m.lit(54, 6), m.mux(out_part_78, m.lit(53, 6), out_part_77));
  const out_part_81 = in_1.bits(55);
  const out_part_82 = in_1.bits(56);
  const out_part_83 = m.mux(out_part_82, m.lit(56, 6), m.mux(out_part_81, m.lit(55, 6), out_part_80));
  const out_part_84 = in_1.bits(57);
  const out_part_85 = in_1.bits(58);
  const out_part_86 = m.mux(out_part_85, m.lit(58, 6), m.mux(out_part_84, m.lit(57, 6), out_part_83));
  const out_part_87 = in_1.bits(59);
  const out_part_88 = in_1.bits(60);
  const out_part_89 = m.mux(out_part_88, m.lit(60, 6), m.mux(out_part_87, m.lit(59, 6), out_part_86));
  const out_part_90 = in_1.bits(61);
  const out_part_91 = in_1.bits(62);
  const out_part_92 = m.mux(out_part_91, m.lit(62, 6), m.mux(out_part_90, m.lit(61, 6), out_part_89));
  const out_part_93 = in_1.bits(63);
  m.at(source, 45, () => out.connect(m.mux(out_part_93, m.lit(63, 6), out_part_92)));
}));
