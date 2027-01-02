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
// T1-common/m1/m1.V:370 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-common/m1/m1.V";
export default defineModule("zzecc_exu_chkecc2", m => m.at(source, 370, () => {
  const q = m.output("q", 7);
  const ce = m.output("ce", 1);
  const ue = m.output("ue", 1);
  const ne = m.output("ne", 1);
  const d = m.input("d", 64);
  const p_1 = m.input("p", 8);
  const vld = m.input("vld", 1);

  const parity = m.wire("parity", 1);
  const q_0_0 = m.wire("q_0_0", 1);
  const q_1_1 = m.wire("q_1_1", 1);
  const q_2_2 = m.wire("q_2_2", 1);
  const q_3_3 = m.wire("q_3_3", 1);
  const q_4_4 = m.wire("q_4_4", 1);
  const q_5_5 = m.wire("q_5_5", 1);
  const q_6_6 = m.wire("q_6_6", 1);

  m.at(source, 381, () => ce.connect(vld.and(parity)));
  const ue_part = q_6_6.or(q_5_5).or(q_4_4).or(q_3_3).or(q_2_2).or(q_1_1).or(q_0_0);
  m.at(source, 383, () => ue.connect(vld.and(parity.not()).and(ue_part)));
  const ne_part = parity.or(q_6_6).or(q_5_5).or(q_4_4).or(q_3_3).or(q_2_2).or(q_1_1);
  m.at(source, 385, () => ne.connect(vld.not().or(ne_part.or(q_0_0).not())));
  const parity_part = p_1.bits(6);
  const parity_part_1 = p_1.bits(5);
  const parity_part_2 = p_1.bits(4);
  const parity_part_3 = p_1.bits(3);
  const parity_part_4 = p_1.bits(2);
  const parity_part_5 = p_1.bits(1);
  const parity_part_6 = p_1.bits(0);
  const parity_part_7 = d.bits(63);
  const parity_part_8 = d.bits(62);
  const parity_part_9 = d.bits(61);
  const parity_part_10 = d.bits(60);
  const parity_part_11 = d.bits(59);
  const parity_part_12 = d.bits(58);
  const parity_part_13 = d.bits(57);
  const parity_part_14 = d.bits(56);
  const parity_part_15 = d.bits(55);
  const parity_part_16 = d.bits(54);
  const parity_part_17 = d.bits(53);
  const parity_part_18 = d.bits(52);
  const parity_part_19 = d.bits(51);
  const parity_part_20 = d.bits(50);
  const parity_part_21 = d.bits(49);
  const parity_part_22 = d.bits(48);
  const parity_part_23 = d.bits(47);
  const parity_part_24 = d.bits(46);
  const parity_part_25 = d.bits(45);
  const parity_part_26 = d.bits(44);
  const parity_part_27 = d.bits(43);
  const parity_part_28 = d.bits(42);
  const parity_part_29 = d.bits(41);
  const parity_part_30 = d.bits(40);
  const parity_part_31 = d.bits(39);
  const parity_part_32 = d.bits(38);
  const parity_part_33 = d.bits(37);
  const parity_part_34 = d.bits(36);
  const parity_part_35 = d.bits(35);
  const parity_part_36 = d.bits(34);
  const parity_part_37 = d.bits(33);
  const parity_part_38 = d.bits(32);
  const parity_part_39 = d.bits(31);
  const parity_part_40 = d.bits(30);
  const parity_part_41 = d.bits(29);
  const parity_part_42 = d.bits(28);
  const parity_part_43 = d.bits(27);
  const parity_part_44 = d.bits(26);
  const parity_part_45 = d.bits(25);
  const parity_part_46 = d.bits(24);
  const parity_part_47 = d.bits(23);
  const parity_part_48 = d.bits(22);
  const parity_part_49 = d.bits(21);
  const parity_part_50 = d.bits(20);
  const parity_part_51 = d.bits(19);
  const parity_part_52 = d.bits(18);
  const parity_part_53 = d.bits(17);
  const parity_part_54 = d.bits(16);
  const parity_part_55 = d.bits(15);
  const parity_part_56 = d.bits(14);
  const parity_part_57 = d.bits(13);
  const parity_part_58 = d.bits(12);
  const parity_part_59 = d.bits(11);
  const parity_part_60 = d.bits(10);
  const parity_part_61 = d.bits(9);
  const parity_part_62 = d.bits(8);
  const parity_part_63 = d.bits(7);
  const parity_part_64 = d.bits(6);
  const parity_part_65 = d.bits(5);
  const parity_part_66 = d.bits(4);
  const parity_part_67 = d.bits(3);
  const parity_part_68 = d.bits(2);
  const parity_part_69 = d.bits(1);
  const parity_part_70 = d.bits(0);
  const parity_part_71 = parity_part_70.xor(parity_part_69);
  const parity_part_72 = parity_part_71.xor(parity_part_68).xor(parity_part_67).xor(parity_part_66);
  const parity_part_73 = parity_part_72.xor(parity_part_65).xor(parity_part_64).xor(parity_part_63);
  const parity_part_74 = parity_part_73.xor(parity_part_62).xor(parity_part_61).xor(parity_part_60);
  const parity_part_75 = parity_part_74.xor(parity_part_59).xor(parity_part_58).xor(parity_part_57);
  const parity_part_76 = parity_part_75.xor(parity_part_56).xor(parity_part_55).xor(parity_part_54);
  const parity_part_77 = parity_part_76.xor(parity_part_53).xor(parity_part_52).xor(parity_part_51);
  const parity_part_78 = parity_part_77.xor(parity_part_50).xor(parity_part_49).xor(parity_part_48);
  const parity_part_79 = parity_part_78.xor(parity_part_47).xor(parity_part_46).xor(parity_part_45);
  const parity_part_80 = parity_part_79.xor(parity_part_44).xor(parity_part_43).xor(parity_part_42);
  const parity_part_81 = parity_part_80.xor(parity_part_41).xor(parity_part_40).xor(parity_part_39);
  const parity_part_82 = parity_part_81.xor(parity_part_38).xor(parity_part_37).xor(parity_part_36);
  const parity_part_83 = parity_part_82.xor(parity_part_35).xor(parity_part_34).xor(parity_part_33);
  const parity_part_84 = parity_part_83.xor(parity_part_32).xor(parity_part_31).xor(parity_part_30);
  const parity_part_85 = parity_part_84.xor(parity_part_29).xor(parity_part_28).xor(parity_part_27);
  const parity_part_86 = parity_part_85.xor(parity_part_26).xor(parity_part_25).xor(parity_part_24);
  const parity_part_87 = parity_part_86.xor(parity_part_23).xor(parity_part_22).xor(parity_part_21);
  const parity_part_88 = parity_part_87.xor(parity_part_20).xor(parity_part_19).xor(parity_part_18);
  const parity_part_89 = parity_part_88.xor(parity_part_17).xor(parity_part_16).xor(parity_part_15);
  const parity_part_90 = parity_part_89.xor(parity_part_14).xor(parity_part_13).xor(parity_part_12);
  const parity_part_91 = parity_part_90.xor(parity_part_11).xor(parity_part_10).xor(parity_part_9);
  const parity_part_92 = parity_part_91.xor(parity_part_8).xor(parity_part_7).xor(parity_part_6);
  const parity_part_93 = parity_part_92.xor(parity_part_5).xor(parity_part_4).xor(parity_part_3);
  const parity_part_94 = parity_part_93.xor(parity_part_2).xor(parity_part_1).xor(parity_part);
  m.at(source, 429, () => parity.connect(parity_part_94.xor(p_1.bits(7))));
  const q_0_0_part = parity_part_71.xor(parity_part_67).xor(parity_part_66).xor(parity_part_64);
  const q_0_0_part_1 = q_0_0_part.xor(parity_part_62).xor(parity_part_60).xor(parity_part_59);
  const q_0_0_part_2 = q_0_0_part_1.xor(parity_part_57).xor(parity_part_55).xor(parity_part_53);
  const q_0_0_part_3 = q_0_0_part_2.xor(parity_part_51).xor(parity_part_49).xor(parity_part_47);
  const q_0_0_part_4 = q_0_0_part_3.xor(parity_part_45).xor(parity_part_44).xor(parity_part_42);
  const q_0_0_part_5 = q_0_0_part_4.xor(parity_part_40).xor(parity_part_38).xor(parity_part_36);
  const q_0_0_part_6 = q_0_0_part_5.xor(parity_part_34).xor(parity_part_32).xor(parity_part_30);
  const q_0_0_part_7 = q_0_0_part_6.xor(parity_part_28).xor(parity_part_26).xor(parity_part_24);
  const q_0_0_part_8 = q_0_0_part_7.xor(parity_part_22).xor(parity_part_20).xor(parity_part_18);
  const q_0_0_part_9 = q_0_0_part_8.xor(parity_part_16).xor(parity_part_14).xor(parity_part_13);
  const q_0_0_part_10 = q_0_0_part_9.xor(parity_part_11).xor(parity_part_9).xor(parity_part_7);
  q_0_0.connect(q_0_0_part_10.xor(parity_part_6));
  const q_1_1_part = parity_part_70.xor(parity_part_68).xor(parity_part_67).xor(parity_part_65);
  const q_1_1_part_1 = q_1_1_part.xor(parity_part_64).xor(parity_part_61).xor(parity_part_60);
  const q_1_1_part_2 = q_1_1_part_1.xor(parity_part_58).xor(parity_part_57).xor(parity_part_54);
  const q_1_1_part_3 = q_1_1_part_2.xor(parity_part_53).xor(parity_part_50).xor(parity_part_49);
  const q_1_1_part_4 = q_1_1_part_3.xor(parity_part_46).xor(parity_part_45).xor(parity_part_43);
  const q_1_1_part_5 = q_1_1_part_4.xor(parity_part_42).xor(parity_part_39).xor(parity_part_38);
  const q_1_1_part_6 = q_1_1_part_5.xor(parity_part_35).xor(parity_part_34).xor(parity_part_31);
  const q_1_1_part_7 = q_1_1_part_6.xor(parity_part_30).xor(parity_part_27).xor(parity_part_26);
  const q_1_1_part_8 = q_1_1_part_7.xor(parity_part_23).xor(parity_part_22).xor(parity_part_19);
  const q_1_1_part_9 = q_1_1_part_8.xor(parity_part_18).xor(parity_part_15).xor(parity_part_14);
  const q_1_1_part_10 = q_1_1_part_9.xor(parity_part_12).xor(parity_part_11).xor(parity_part_8);
  q_1_1.connect(q_1_1_part_10.xor(parity_part_7).xor(parity_part_5));
  const q_2_2_part = parity_part_69.xor(parity_part_68).xor(parity_part_67).xor(parity_part_63);
  const q_2_2_part_1 = q_2_2_part.xor(parity_part_62).xor(parity_part_61).xor(parity_part_60);
  const q_2_2_part_2 = q_2_2_part_1.xor(parity_part_56).xor(parity_part_55).xor(parity_part_54);
  const q_2_2_part_3 = q_2_2_part_2.xor(parity_part_53).xor(parity_part_48).xor(parity_part_47);
  const q_2_2_part_4 = q_2_2_part_3.xor(parity_part_46).xor(parity_part_45).xor(parity_part_41);
  const q_2_2_part_5 = q_2_2_part_4.xor(parity_part_40).xor(parity_part_39).xor(parity_part_38);
  const q_2_2_part_6 = q_2_2_part_5.xor(parity_part_33).xor(parity_part_32).xor(parity_part_31);
  const q_2_2_part_7 = q_2_2_part_6.xor(parity_part_30).xor(parity_part_25).xor(parity_part_24);
  const q_2_2_part_8 = q_2_2_part_7.xor(parity_part_23).xor(parity_part_22).xor(parity_part_17);
  const q_2_2_part_9 = q_2_2_part_8.xor(parity_part_16).xor(parity_part_15).xor(parity_part_14);
  const q_2_2_part_10 = q_2_2_part_9.xor(parity_part_10).xor(parity_part_9).xor(parity_part_8);
  q_2_2.connect(q_2_2_part_10.xor(parity_part_7).xor(parity_part_4));
  const q_3_3_part = parity_part_66.xor(parity_part_65).xor(parity_part_64).xor(parity_part_63);
  const q_3_3_part_1 = q_3_3_part.xor(parity_part_62).xor(parity_part_61).xor(parity_part_60);
  const q_3_3_part_2 = q_3_3_part_1.xor(parity_part_52).xor(parity_part_51).xor(parity_part_50);
  const q_3_3_part_3 = q_3_3_part_2.xor(parity_part_49).xor(parity_part_48).xor(parity_part_47);
  const q_3_3_part_4 = q_3_3_part_3.xor(parity_part_46).xor(parity_part_45).xor(parity_part_37);
  const q_3_3_part_5 = q_3_3_part_4.xor(parity_part_36).xor(parity_part_35).xor(parity_part_34);
  const q_3_3_part_6 = q_3_3_part_5.xor(parity_part_33).xor(parity_part_32).xor(parity_part_31);
  const q_3_3_part_7 = q_3_3_part_6.xor(parity_part_30).xor(parity_part_21).xor(parity_part_20);
  const q_3_3_part_8 = q_3_3_part_7.xor(parity_part_19).xor(parity_part_18).xor(parity_part_17);
  const q_3_3_part_9 = q_3_3_part_8.xor(parity_part_16).xor(parity_part_15).xor(parity_part_14);
  q_3_3.connect(q_3_3_part_9.xor(parity_part_3));
  const q_4_4_part = parity_part_59.xor(parity_part_58).xor(parity_part_57).xor(parity_part_56);
  const q_4_4_part_1 = q_4_4_part.xor(parity_part_55).xor(parity_part_54).xor(parity_part_53);
  const q_4_4_part_2 = q_4_4_part_1.xor(parity_part_52).xor(parity_part_51).xor(parity_part_50);
  const q_4_4_part_3 = q_4_4_part_2.xor(parity_part_49).xor(parity_part_48).xor(parity_part_47);
  const q_4_4_part_4 = q_4_4_part_3.xor(parity_part_46).xor(parity_part_45).xor(parity_part_29);
  const q_4_4_part_5 = q_4_4_part_4.xor(parity_part_28).xor(parity_part_27).xor(parity_part_26);
  const q_4_4_part_6 = q_4_4_part_5.xor(parity_part_25).xor(parity_part_24).xor(parity_part_23);
  const q_4_4_part_7 = q_4_4_part_6.xor(parity_part_22).xor(parity_part_21).xor(parity_part_20);
  const q_4_4_part_8 = q_4_4_part_7.xor(parity_part_19).xor(parity_part_18).xor(parity_part_17);
  const q_4_4_part_9 = q_4_4_part_8.xor(parity_part_16).xor(parity_part_15).xor(parity_part_14);
  q_4_4.connect(q_4_4_part_9.xor(parity_part_2));
  const q_5_5_part = parity_part_44.xor(parity_part_43).xor(parity_part_42).xor(parity_part_41);
  const q_5_5_part_1 = q_5_5_part.xor(parity_part_40).xor(parity_part_39).xor(parity_part_38);
  const q_5_5_part_2 = q_5_5_part_1.xor(parity_part_37).xor(parity_part_36).xor(parity_part_35);
  const q_5_5_part_3 = q_5_5_part_2.xor(parity_part_34).xor(parity_part_33).xor(parity_part_32);
  const q_5_5_part_4 = q_5_5_part_3.xor(parity_part_31).xor(parity_part_30).xor(parity_part_29);
  const q_5_5_part_5 = q_5_5_part_4.xor(parity_part_28).xor(parity_part_27).xor(parity_part_26);
  const q_5_5_part_6 = q_5_5_part_5.xor(parity_part_25).xor(parity_part_24).xor(parity_part_23);
  const q_5_5_part_7 = q_5_5_part_6.xor(parity_part_22).xor(parity_part_21).xor(parity_part_20);
  const q_5_5_part_8 = q_5_5_part_7.xor(parity_part_19).xor(parity_part_18).xor(parity_part_17);
  const q_5_5_part_9 = q_5_5_part_8.xor(parity_part_16).xor(parity_part_15).xor(parity_part_14);
  q_5_5.connect(q_5_5_part_9.xor(parity_part_1));
  const q_6_6_part = parity_part_13.xor(parity_part_12).xor(parity_part_11).xor(parity_part_10);
  const q_6_6_part_1 = q_6_6_part.xor(parity_part_9).xor(parity_part_8).xor(parity_part_7);
  q_6_6.connect(q_6_6_part_1.xor(parity_part));
  m.at(source, 427, () => q.connect(m.cat(q_6_6, q_5_5, q_4_4, q_3_3, q_2_2, q_1_1, q_0_0)));
}));
