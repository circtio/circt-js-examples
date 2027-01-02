// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: fpu_in2_gt_in1_frac.v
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
// T1-FPU/fpu_in2_gt_in1_frac.v:27 (fixed configuration)
import { defineModule } from '@circt/circt';
import fpu_in2_gt_in1_3bModule from './fpu_in2_gt_in1_3b.mjs';
import fpu_in2_gt_in1_2bModule from './fpu_in2_gt_in1_2b.mjs';
import fpu_in2_gt_in1_3to1Module from './fpu_in2_gt_in1_3to1.mjs';

const source = "T1-FPU/fpu_in2_gt_in1_frac.v";
export default defineModule("fpu_in2_gt_in1_frac", m => m.at(source, 27, () => {
  const din1 = m.input("din1", 55);
  const din2 = m.input("din2", 55);
  const sngop = m.input("sngop", 1);
  const expadd11 = m.input("expadd11", 1);
  const expeq = m.input("expeq", 1);
  const din2_neq_din1 = m.output("din2_neq_din1", 1);
  const din2_gt_din1 = m.output("din2_gt_din1", 1);
  const din2_gt1_din1 = m.output("din2_gt1_din1", 1);

  const din2_neq_din1_54_52 = m.wire("din2_neq_din1_54_52", 1);
  const din2_gt_din1_54_52 = m.wire("din2_gt_din1_54_52", 1);
  const din2_neq_din1_51_50 = m.wire("din2_neq_din1_51_50", 1);
  const din2_gt_din1_51_50 = m.wire("din2_gt_din1_51_50", 1);
  const din2_neq_din1_49_48 = m.wire("din2_neq_din1_49_48", 1);
  const din2_gt_din1_49_48 = m.wire("din2_gt_din1_49_48", 1);
  const din2_neq_din1_47_45 = m.wire("din2_neq_din1_47_45", 1);
  const din2_gt_din1_47_45 = m.wire("din2_gt_din1_47_45", 1);
  const din2_neq_din1_44_42 = m.wire("din2_neq_din1_44_42", 1);
  const din2_gt_din1_44_42 = m.wire("din2_gt_din1_44_42", 1);
  const din2_neq_din1_41_39 = m.wire("din2_neq_din1_41_39", 1);
  const din2_gt_din1_41_39 = m.wire("din2_gt_din1_41_39", 1);
  const din2_neq_din1_38_36 = m.wire("din2_neq_din1_38_36", 1);
  const din2_gt_din1_38_36 = m.wire("din2_gt_din1_38_36", 1);
  const din2_neq_din1_35_33 = m.wire("din2_neq_din1_35_33", 1);
  const din2_gt_din1_35_33 = m.wire("din2_gt_din1_35_33", 1);
  const din2_neq_din1_32_30 = m.wire("din2_neq_din1_32_30", 1);
  const din2_gt_din1_32_30 = m.wire("din2_gt_din1_32_30", 1);
  const din2_neq_din1_29_27 = m.wire("din2_neq_din1_29_27", 1);
  const din2_gt_din1_29_27 = m.wire("din2_gt_din1_29_27", 1);
  const din2_neq_din1_26_24 = m.wire("din2_neq_din1_26_24", 1);
  const din2_gt_din1_26_24 = m.wire("din2_gt_din1_26_24", 1);
  const din2_neq_din1_23_21 = m.wire("din2_neq_din1_23_21", 1);
  const din2_gt_din1_23_21 = m.wire("din2_gt_din1_23_21", 1);
  const din2_neq_din1_20_18 = m.wire("din2_neq_din1_20_18", 1);
  const din2_gt_din1_20_18 = m.wire("din2_gt_din1_20_18", 1);
  const din2_neq_din1_17_15 = m.wire("din2_neq_din1_17_15", 1);
  const din2_gt_din1_17_15 = m.wire("din2_gt_din1_17_15", 1);
  const din2_neq_din1_14_12 = m.wire("din2_neq_din1_14_12", 1);
  const din2_gt_din1_14_12 = m.wire("din2_gt_din1_14_12", 1);
  const din2_neq_din1_11_9 = m.wire("din2_neq_din1_11_9", 1);
  const din2_gt_din1_11_9 = m.wire("din2_gt_din1_11_9", 1);
  const din2_neq_din1_8_6 = m.wire("din2_neq_din1_8_6", 1);
  const din2_gt_din1_8_6 = m.wire("din2_gt_din1_8_6", 1);
  const din2_neq_din1_5_3 = m.wire("din2_neq_din1_5_3", 1);
  const din2_gt_din1_5_3 = m.wire("din2_gt_din1_5_3", 1);
  const din2_neq_din1_2_0 = m.wire("din2_neq_din1_2_0", 1);
  const din2_gt_din1_2_0 = m.wire("din2_gt_din1_2_0", 1);
  const din2_neq_din1_51_45 = m.wire("din2_neq_din1_51_45", 1);
  const din2_gt_din1_51_45 = m.wire("din2_gt_din1_51_45", 1);
  const din2_neq_din1_44_36 = m.wire("din2_neq_din1_44_36", 1);
  const din2_gt_din1_44_36 = m.wire("din2_gt_din1_44_36", 1);
  const din2_neq_din1_35_27 = m.wire("din2_neq_din1_35_27", 1);
  const din2_gt_din1_35_27 = m.wire("din2_gt_din1_35_27", 1);
  const din2_neq_din1_26_18 = m.wire("din2_neq_din1_26_18", 1);
  const din2_gt_din1_26_18 = m.wire("din2_gt_din1_26_18", 1);
  const din2_neq_din1_17_9 = m.wire("din2_neq_din1_17_9", 1);
  const din2_gt_din1_17_9 = m.wire("din2_gt_din1_17_9", 1);
  const din2_neq_din1_8_0 = m.wire("din2_neq_din1_8_0", 1);
  const din2_gt_din1_8_0 = m.wire("din2_gt_din1_8_0", 1);
  const din2_neq_din1_51_27 = m.wire("din2_neq_din1_51_27", 1);
  const din2_gt_din1_51_27 = m.wire("din2_gt_din1_51_27", 1);
  const din2_neq_din1_26_0 = m.wire("din2_neq_din1_26_0", 1);
  const din2_gt_din1_26_0 = m.wire("din2_gt_din1_26_0", 1);
  const fpu_in2_gt_in1_54_52_din1 = m.wire("fpu_in2_gt_in1_54_52_din1", 3);
  const fpu_in2_gt_in1_54_52_din2 = m.wire("fpu_in2_gt_in1_54_52_din2", 3);
  const fpu_in2_gt_in1_51_50_din1 = m.wire("fpu_in2_gt_in1_51_50_din1", 2);
  const fpu_in2_gt_in1_51_50_din2 = m.wire("fpu_in2_gt_in1_51_50_din2", 2);
  const fpu_in2_gt_in1_49_48_din1 = m.wire("fpu_in2_gt_in1_49_48_din1", 2);
  const fpu_in2_gt_in1_49_48_din2 = m.wire("fpu_in2_gt_in1_49_48_din2", 2);
  const fpu_in2_gt_in1_47_45_din1 = m.wire("fpu_in2_gt_in1_47_45_din1", 3);
  const fpu_in2_gt_in1_47_45_din2 = m.wire("fpu_in2_gt_in1_47_45_din2", 3);
  const fpu_in2_gt_in1_44_42_din1 = m.wire("fpu_in2_gt_in1_44_42_din1", 3);
  const fpu_in2_gt_in1_44_42_din2 = m.wire("fpu_in2_gt_in1_44_42_din2", 3);
  const fpu_in2_gt_in1_41_39_din1 = m.wire("fpu_in2_gt_in1_41_39_din1", 3);
  const fpu_in2_gt_in1_41_39_din2 = m.wire("fpu_in2_gt_in1_41_39_din2", 3);
  const fpu_in2_gt_in1_38_36_din1 = m.wire("fpu_in2_gt_in1_38_36_din1", 3);
  const fpu_in2_gt_in1_38_36_din2 = m.wire("fpu_in2_gt_in1_38_36_din2", 3);
  const fpu_in2_gt_in1_35_33_din1 = m.wire("fpu_in2_gt_in1_35_33_din1", 3);
  const fpu_in2_gt_in1_35_33_din2 = m.wire("fpu_in2_gt_in1_35_33_din2", 3);
  const fpu_in2_gt_in1_32_30_din1 = m.wire("fpu_in2_gt_in1_32_30_din1", 3);
  const fpu_in2_gt_in1_32_30_din2 = m.wire("fpu_in2_gt_in1_32_30_din2", 3);
  const fpu_in2_gt_in1_29_27_din1 = m.wire("fpu_in2_gt_in1_29_27_din1", 3);
  const fpu_in2_gt_in1_29_27_din2 = m.wire("fpu_in2_gt_in1_29_27_din2", 3);
  const fpu_in2_gt_in1_26_24_din1 = m.wire("fpu_in2_gt_in1_26_24_din1", 3);
  const fpu_in2_gt_in1_26_24_din2 = m.wire("fpu_in2_gt_in1_26_24_din2", 3);
  const fpu_in2_gt_in1_23_21_din1 = m.wire("fpu_in2_gt_in1_23_21_din1", 3);
  const fpu_in2_gt_in1_23_21_din2 = m.wire("fpu_in2_gt_in1_23_21_din2", 3);
  const fpu_in2_gt_in1_20_18_din1 = m.wire("fpu_in2_gt_in1_20_18_din1", 3);
  const fpu_in2_gt_in1_20_18_din2 = m.wire("fpu_in2_gt_in1_20_18_din2", 3);
  const fpu_in2_gt_in1_17_15_din1 = m.wire("fpu_in2_gt_in1_17_15_din1", 3);
  const fpu_in2_gt_in1_17_15_din2 = m.wire("fpu_in2_gt_in1_17_15_din2", 3);
  const fpu_in2_gt_in1_14_12_din1 = m.wire("fpu_in2_gt_in1_14_12_din1", 3);
  const fpu_in2_gt_in1_14_12_din2 = m.wire("fpu_in2_gt_in1_14_12_din2", 3);
  const fpu_in2_gt_in1_11_9_din1 = m.wire("fpu_in2_gt_in1_11_9_din1", 3);
  const fpu_in2_gt_in1_11_9_din2 = m.wire("fpu_in2_gt_in1_11_9_din2", 3);
  const fpu_in2_gt_in1_8_6_din1 = m.wire("fpu_in2_gt_in1_8_6_din1", 3);
  const fpu_in2_gt_in1_8_6_din2 = m.wire("fpu_in2_gt_in1_8_6_din2", 3);
  const fpu_in2_gt_in1_5_3_din1 = m.wire("fpu_in2_gt_in1_5_3_din1", 3);
  const fpu_in2_gt_in1_5_3_din2 = m.wire("fpu_in2_gt_in1_5_3_din2", 3);
  const fpu_in2_gt_in1_2_0_din1 = m.wire("fpu_in2_gt_in1_2_0_din1", 3);
  const fpu_in2_gt_in1_2_0_din2 = m.wire("fpu_in2_gt_in1_2_0_din2", 3);

  const fpu_in2_gt_in1_54_52 = m.instance("fpu_in2_gt_in1_54_52", fpu_in2_gt_in1_3bModule);
  fpu_in2_gt_in1_54_52.field("din1").connect(fpu_in2_gt_in1_54_52_din1);
  fpu_in2_gt_in1_54_52.field("din2").connect(fpu_in2_gt_in1_54_52_din2);
  din2_neq_din1_54_52.connect(fpu_in2_gt_in1_54_52.field("din2_neq_din1"));
  din2_gt_din1_54_52.connect(fpu_in2_gt_in1_54_52.field("din2_gt_din1"));

  const fpu_in2_gt_in1_51_50 = m.instance("fpu_in2_gt_in1_51_50", fpu_in2_gt_in1_2bModule);
  fpu_in2_gt_in1_51_50.field("din1").connect(fpu_in2_gt_in1_51_50_din1);
  fpu_in2_gt_in1_51_50.field("din2").connect(fpu_in2_gt_in1_51_50_din2);
  din2_neq_din1_51_50.connect(fpu_in2_gt_in1_51_50.field("din2_neq_din1"));
  din2_gt_din1_51_50.connect(fpu_in2_gt_in1_51_50.field("din2_gt_din1"));

  const fpu_in2_gt_in1_49_48 = m.instance("fpu_in2_gt_in1_49_48", fpu_in2_gt_in1_2bModule);
  fpu_in2_gt_in1_49_48.field("din1").connect(fpu_in2_gt_in1_49_48_din1);
  fpu_in2_gt_in1_49_48.field("din2").connect(fpu_in2_gt_in1_49_48_din2);
  din2_neq_din1_49_48.connect(fpu_in2_gt_in1_49_48.field("din2_neq_din1"));
  din2_gt_din1_49_48.connect(fpu_in2_gt_in1_49_48.field("din2_gt_din1"));

  const fpu_in2_gt_in1_47_45 = m.instance("fpu_in2_gt_in1_47_45", fpu_in2_gt_in1_3bModule);
  fpu_in2_gt_in1_47_45.field("din1").connect(fpu_in2_gt_in1_47_45_din1);
  fpu_in2_gt_in1_47_45.field("din2").connect(fpu_in2_gt_in1_47_45_din2);
  din2_neq_din1_47_45.connect(fpu_in2_gt_in1_47_45.field("din2_neq_din1"));
  din2_gt_din1_47_45.connect(fpu_in2_gt_in1_47_45.field("din2_gt_din1"));

  const fpu_in2_gt_in1_44_42 = m.instance("fpu_in2_gt_in1_44_42", fpu_in2_gt_in1_3bModule);
  fpu_in2_gt_in1_44_42.field("din1").connect(fpu_in2_gt_in1_44_42_din1);
  fpu_in2_gt_in1_44_42.field("din2").connect(fpu_in2_gt_in1_44_42_din2);
  din2_neq_din1_44_42.connect(fpu_in2_gt_in1_44_42.field("din2_neq_din1"));
  din2_gt_din1_44_42.connect(fpu_in2_gt_in1_44_42.field("din2_gt_din1"));

  const fpu_in2_gt_in1_41_39 = m.instance("fpu_in2_gt_in1_41_39", fpu_in2_gt_in1_3bModule);
  fpu_in2_gt_in1_41_39.field("din1").connect(fpu_in2_gt_in1_41_39_din1);
  fpu_in2_gt_in1_41_39.field("din2").connect(fpu_in2_gt_in1_41_39_din2);
  din2_neq_din1_41_39.connect(fpu_in2_gt_in1_41_39.field("din2_neq_din1"));
  din2_gt_din1_41_39.connect(fpu_in2_gt_in1_41_39.field("din2_gt_din1"));

  const fpu_in2_gt_in1_38_36 = m.instance("fpu_in2_gt_in1_38_36", fpu_in2_gt_in1_3bModule);
  fpu_in2_gt_in1_38_36.field("din1").connect(fpu_in2_gt_in1_38_36_din1);
  fpu_in2_gt_in1_38_36.field("din2").connect(fpu_in2_gt_in1_38_36_din2);
  din2_neq_din1_38_36.connect(fpu_in2_gt_in1_38_36.field("din2_neq_din1"));
  din2_gt_din1_38_36.connect(fpu_in2_gt_in1_38_36.field("din2_gt_din1"));

  const fpu_in2_gt_in1_35_33 = m.instance("fpu_in2_gt_in1_35_33", fpu_in2_gt_in1_3bModule);
  fpu_in2_gt_in1_35_33.field("din1").connect(fpu_in2_gt_in1_35_33_din1);
  fpu_in2_gt_in1_35_33.field("din2").connect(fpu_in2_gt_in1_35_33_din2);
  din2_neq_din1_35_33.connect(fpu_in2_gt_in1_35_33.field("din2_neq_din1"));
  din2_gt_din1_35_33.connect(fpu_in2_gt_in1_35_33.field("din2_gt_din1"));

  const fpu_in2_gt_in1_32_30 = m.instance("fpu_in2_gt_in1_32_30", fpu_in2_gt_in1_3bModule);
  fpu_in2_gt_in1_32_30.field("din1").connect(fpu_in2_gt_in1_32_30_din1);
  fpu_in2_gt_in1_32_30.field("din2").connect(fpu_in2_gt_in1_32_30_din2);
  din2_neq_din1_32_30.connect(fpu_in2_gt_in1_32_30.field("din2_neq_din1"));
  din2_gt_din1_32_30.connect(fpu_in2_gt_in1_32_30.field("din2_gt_din1"));

  const fpu_in2_gt_in1_29_27 = m.instance("fpu_in2_gt_in1_29_27", fpu_in2_gt_in1_3bModule);
  fpu_in2_gt_in1_29_27.field("din1").connect(fpu_in2_gt_in1_29_27_din1);
  fpu_in2_gt_in1_29_27.field("din2").connect(fpu_in2_gt_in1_29_27_din2);
  din2_neq_din1_29_27.connect(fpu_in2_gt_in1_29_27.field("din2_neq_din1"));
  din2_gt_din1_29_27.connect(fpu_in2_gt_in1_29_27.field("din2_gt_din1"));

  const fpu_in2_gt_in1_26_24 = m.instance("fpu_in2_gt_in1_26_24", fpu_in2_gt_in1_3bModule);
  fpu_in2_gt_in1_26_24.field("din1").connect(fpu_in2_gt_in1_26_24_din1);
  fpu_in2_gt_in1_26_24.field("din2").connect(fpu_in2_gt_in1_26_24_din2);
  din2_neq_din1_26_24.connect(fpu_in2_gt_in1_26_24.field("din2_neq_din1"));
  din2_gt_din1_26_24.connect(fpu_in2_gt_in1_26_24.field("din2_gt_din1"));

  const fpu_in2_gt_in1_23_21 = m.instance("fpu_in2_gt_in1_23_21", fpu_in2_gt_in1_3bModule);
  fpu_in2_gt_in1_23_21.field("din1").connect(fpu_in2_gt_in1_23_21_din1);
  fpu_in2_gt_in1_23_21.field("din2").connect(fpu_in2_gt_in1_23_21_din2);
  din2_neq_din1_23_21.connect(fpu_in2_gt_in1_23_21.field("din2_neq_din1"));
  din2_gt_din1_23_21.connect(fpu_in2_gt_in1_23_21.field("din2_gt_din1"));

  const fpu_in2_gt_in1_20_18 = m.instance("fpu_in2_gt_in1_20_18", fpu_in2_gt_in1_3bModule);
  fpu_in2_gt_in1_20_18.field("din1").connect(fpu_in2_gt_in1_20_18_din1);
  fpu_in2_gt_in1_20_18.field("din2").connect(fpu_in2_gt_in1_20_18_din2);
  din2_neq_din1_20_18.connect(fpu_in2_gt_in1_20_18.field("din2_neq_din1"));
  din2_gt_din1_20_18.connect(fpu_in2_gt_in1_20_18.field("din2_gt_din1"));

  const fpu_in2_gt_in1_17_15 = m.instance("fpu_in2_gt_in1_17_15", fpu_in2_gt_in1_3bModule);
  fpu_in2_gt_in1_17_15.field("din1").connect(fpu_in2_gt_in1_17_15_din1);
  fpu_in2_gt_in1_17_15.field("din2").connect(fpu_in2_gt_in1_17_15_din2);
  din2_neq_din1_17_15.connect(fpu_in2_gt_in1_17_15.field("din2_neq_din1"));
  din2_gt_din1_17_15.connect(fpu_in2_gt_in1_17_15.field("din2_gt_din1"));

  const fpu_in2_gt_in1_14_12 = m.instance("fpu_in2_gt_in1_14_12", fpu_in2_gt_in1_3bModule);
  fpu_in2_gt_in1_14_12.field("din1").connect(fpu_in2_gt_in1_14_12_din1);
  fpu_in2_gt_in1_14_12.field("din2").connect(fpu_in2_gt_in1_14_12_din2);
  din2_neq_din1_14_12.connect(fpu_in2_gt_in1_14_12.field("din2_neq_din1"));
  din2_gt_din1_14_12.connect(fpu_in2_gt_in1_14_12.field("din2_gt_din1"));

  const fpu_in2_gt_in1_11_9 = m.instance("fpu_in2_gt_in1_11_9", fpu_in2_gt_in1_3bModule);
  fpu_in2_gt_in1_11_9.field("din1").connect(fpu_in2_gt_in1_11_9_din1);
  fpu_in2_gt_in1_11_9.field("din2").connect(fpu_in2_gt_in1_11_9_din2);
  din2_neq_din1_11_9.connect(fpu_in2_gt_in1_11_9.field("din2_neq_din1"));
  din2_gt_din1_11_9.connect(fpu_in2_gt_in1_11_9.field("din2_gt_din1"));

  const fpu_in2_gt_in1_8_6 = m.instance("fpu_in2_gt_in1_8_6", fpu_in2_gt_in1_3bModule);
  fpu_in2_gt_in1_8_6.field("din1").connect(fpu_in2_gt_in1_8_6_din1);
  fpu_in2_gt_in1_8_6.field("din2").connect(fpu_in2_gt_in1_8_6_din2);
  din2_neq_din1_8_6.connect(fpu_in2_gt_in1_8_6.field("din2_neq_din1"));
  din2_gt_din1_8_6.connect(fpu_in2_gt_in1_8_6.field("din2_gt_din1"));

  const fpu_in2_gt_in1_5_3 = m.instance("fpu_in2_gt_in1_5_3", fpu_in2_gt_in1_3bModule);
  fpu_in2_gt_in1_5_3.field("din1").connect(fpu_in2_gt_in1_5_3_din1);
  fpu_in2_gt_in1_5_3.field("din2").connect(fpu_in2_gt_in1_5_3_din2);
  din2_neq_din1_5_3.connect(fpu_in2_gt_in1_5_3.field("din2_neq_din1"));
  din2_gt_din1_5_3.connect(fpu_in2_gt_in1_5_3.field("din2_gt_din1"));

  const fpu_in2_gt_in1_2_0 = m.instance("fpu_in2_gt_in1_2_0", fpu_in2_gt_in1_3bModule);
  fpu_in2_gt_in1_2_0.field("din1").connect(fpu_in2_gt_in1_2_0_din1);
  fpu_in2_gt_in1_2_0.field("din2").connect(fpu_in2_gt_in1_2_0_din2);
  din2_neq_din1_2_0.connect(fpu_in2_gt_in1_2_0.field("din2_neq_din1"));
  din2_gt_din1_2_0.connect(fpu_in2_gt_in1_2_0.field("din2_gt_din1"));

  const fpu_in2_gt_in1_51_45 = m.instance("fpu_in2_gt_in1_51_45", fpu_in2_gt_in1_3to1Module);
  fpu_in2_gt_in1_51_45.field("din2_neq_din1_hi").connect(din2_neq_din1_51_50);
  fpu_in2_gt_in1_51_45.field("din2_gt_din1_hi").connect(din2_gt_din1_51_50);
  fpu_in2_gt_in1_51_45.field("din2_neq_din1_mid").connect(din2_neq_din1_49_48);
  fpu_in2_gt_in1_51_45.field("din2_gt_din1_mid").connect(din2_gt_din1_49_48);
  fpu_in2_gt_in1_51_45.field("din2_neq_din1_lo").connect(din2_neq_din1_47_45);
  fpu_in2_gt_in1_51_45.field("din2_gt_din1_lo").connect(din2_gt_din1_47_45);
  din2_neq_din1_51_45.connect(fpu_in2_gt_in1_51_45.field("din2_neq_din1"));
  din2_gt_din1_51_45.connect(fpu_in2_gt_in1_51_45.field("din2_gt_din1"));

  const fpu_in2_gt_in1_44_36 = m.instance("fpu_in2_gt_in1_44_36", fpu_in2_gt_in1_3to1Module);
  fpu_in2_gt_in1_44_36.field("din2_neq_din1_hi").connect(din2_neq_din1_44_42);
  fpu_in2_gt_in1_44_36.field("din2_gt_din1_hi").connect(din2_gt_din1_44_42);
  fpu_in2_gt_in1_44_36.field("din2_neq_din1_mid").connect(din2_neq_din1_41_39);
  fpu_in2_gt_in1_44_36.field("din2_gt_din1_mid").connect(din2_gt_din1_41_39);
  fpu_in2_gt_in1_44_36.field("din2_neq_din1_lo").connect(din2_neq_din1_38_36);
  fpu_in2_gt_in1_44_36.field("din2_gt_din1_lo").connect(din2_gt_din1_38_36);
  din2_neq_din1_44_36.connect(fpu_in2_gt_in1_44_36.field("din2_neq_din1"));
  din2_gt_din1_44_36.connect(fpu_in2_gt_in1_44_36.field("din2_gt_din1"));

  const fpu_in2_gt_in1_35_27 = m.instance("fpu_in2_gt_in1_35_27", fpu_in2_gt_in1_3to1Module);
  fpu_in2_gt_in1_35_27.field("din2_neq_din1_hi").connect(din2_neq_din1_35_33);
  fpu_in2_gt_in1_35_27.field("din2_gt_din1_hi").connect(din2_gt_din1_35_33);
  fpu_in2_gt_in1_35_27.field("din2_neq_din1_mid").connect(din2_neq_din1_32_30);
  fpu_in2_gt_in1_35_27.field("din2_gt_din1_mid").connect(din2_gt_din1_32_30);
  fpu_in2_gt_in1_35_27.field("din2_neq_din1_lo").connect(din2_neq_din1_29_27);
  fpu_in2_gt_in1_35_27.field("din2_gt_din1_lo").connect(din2_gt_din1_29_27);
  din2_neq_din1_35_27.connect(fpu_in2_gt_in1_35_27.field("din2_neq_din1"));
  din2_gt_din1_35_27.connect(fpu_in2_gt_in1_35_27.field("din2_gt_din1"));

  const fpu_in2_gt_in1_26_18 = m.instance("fpu_in2_gt_in1_26_18", fpu_in2_gt_in1_3to1Module);
  fpu_in2_gt_in1_26_18.field("din2_neq_din1_hi").connect(din2_neq_din1_26_24);
  fpu_in2_gt_in1_26_18.field("din2_gt_din1_hi").connect(din2_gt_din1_26_24);
  fpu_in2_gt_in1_26_18.field("din2_neq_din1_mid").connect(din2_neq_din1_23_21);
  fpu_in2_gt_in1_26_18.field("din2_gt_din1_mid").connect(din2_gt_din1_23_21);
  fpu_in2_gt_in1_26_18.field("din2_neq_din1_lo").connect(din2_neq_din1_20_18);
  fpu_in2_gt_in1_26_18.field("din2_gt_din1_lo").connect(din2_gt_din1_20_18);
  din2_neq_din1_26_18.connect(fpu_in2_gt_in1_26_18.field("din2_neq_din1"));
  din2_gt_din1_26_18.connect(fpu_in2_gt_in1_26_18.field("din2_gt_din1"));

  const fpu_in2_gt_in1_17_9 = m.instance("fpu_in2_gt_in1_17_9", fpu_in2_gt_in1_3to1Module);
  fpu_in2_gt_in1_17_9.field("din2_neq_din1_hi").connect(din2_neq_din1_17_15);
  fpu_in2_gt_in1_17_9.field("din2_gt_din1_hi").connect(din2_gt_din1_17_15);
  fpu_in2_gt_in1_17_9.field("din2_neq_din1_mid").connect(din2_neq_din1_14_12);
  fpu_in2_gt_in1_17_9.field("din2_gt_din1_mid").connect(din2_gt_din1_14_12);
  fpu_in2_gt_in1_17_9.field("din2_neq_din1_lo").connect(din2_neq_din1_11_9);
  fpu_in2_gt_in1_17_9.field("din2_gt_din1_lo").connect(din2_gt_din1_11_9);
  din2_neq_din1_17_9.connect(fpu_in2_gt_in1_17_9.field("din2_neq_din1"));
  din2_gt_din1_17_9.connect(fpu_in2_gt_in1_17_9.field("din2_gt_din1"));

  const fpu_in2_gt_in1_8_0 = m.instance("fpu_in2_gt_in1_8_0", fpu_in2_gt_in1_3to1Module);
  fpu_in2_gt_in1_8_0.field("din2_neq_din1_hi").connect(din2_neq_din1_8_6);
  fpu_in2_gt_in1_8_0.field("din2_gt_din1_hi").connect(din2_gt_din1_8_6);
  fpu_in2_gt_in1_8_0.field("din2_neq_din1_mid").connect(din2_neq_din1_5_3);
  fpu_in2_gt_in1_8_0.field("din2_gt_din1_mid").connect(din2_gt_din1_5_3);
  fpu_in2_gt_in1_8_0.field("din2_neq_din1_lo").connect(din2_neq_din1_2_0);
  fpu_in2_gt_in1_8_0.field("din2_gt_din1_lo").connect(din2_gt_din1_2_0);
  din2_neq_din1_8_0.connect(fpu_in2_gt_in1_8_0.field("din2_neq_din1"));
  din2_gt_din1_8_0.connect(fpu_in2_gt_in1_8_0.field("din2_gt_din1"));

  const fpu_in2_gt_in1_51_27 = m.instance("fpu_in2_gt_in1_51_27", fpu_in2_gt_in1_3to1Module);
  fpu_in2_gt_in1_51_27.field("din2_neq_din1_hi").connect(din2_neq_din1_51_45);
  fpu_in2_gt_in1_51_27.field("din2_gt_din1_hi").connect(din2_gt_din1_51_45);
  fpu_in2_gt_in1_51_27.field("din2_neq_din1_mid").connect(din2_neq_din1_44_36);
  fpu_in2_gt_in1_51_27.field("din2_gt_din1_mid").connect(din2_gt_din1_44_36);
  fpu_in2_gt_in1_51_27.field("din2_neq_din1_lo").connect(din2_neq_din1_35_27);
  fpu_in2_gt_in1_51_27.field("din2_gt_din1_lo").connect(din2_gt_din1_35_27);
  din2_neq_din1_51_27.connect(fpu_in2_gt_in1_51_27.field("din2_neq_din1"));
  din2_gt_din1_51_27.connect(fpu_in2_gt_in1_51_27.field("din2_gt_din1"));

  const fpu_in2_gt_in1_26_0 = m.instance("fpu_in2_gt_in1_26_0", fpu_in2_gt_in1_3to1Module);
  fpu_in2_gt_in1_26_0.field("din2_neq_din1_hi").connect(din2_neq_din1_26_18);
  fpu_in2_gt_in1_26_0.field("din2_gt_din1_hi").connect(din2_gt_din1_26_18);
  fpu_in2_gt_in1_26_0.field("din2_neq_din1_mid").connect(din2_neq_din1_17_9);
  fpu_in2_gt_in1_26_0.field("din2_gt_din1_mid").connect(din2_gt_din1_17_9);
  fpu_in2_gt_in1_26_0.field("din2_neq_din1_lo").connect(din2_neq_din1_8_0);
  fpu_in2_gt_in1_26_0.field("din2_gt_din1_lo").connect(din2_gt_din1_8_0);
  din2_neq_din1_26_0.connect(fpu_in2_gt_in1_26_0.field("din2_neq_din1"));
  din2_gt_din1_26_0.connect(fpu_in2_gt_in1_26_0.field("din2_gt_din1"));

  const din2_neq_din1_part = din2_neq_din1_54_52.and(sngop);
  m.at(source, 361, () => din2_neq_din1.connect(din2_neq_din1_51_27.or(din2_neq_din1_26_0).or(din2_neq_din1_part)));
  const din2_gt_din1_part = din2_neq_din1_part.not();
  const din2_gt_din1_part_1 = din2_gt_din1_part.and(din2_neq_din1_51_27.not()).and(din2_gt_din1_26_0);
  const din2_gt_din1_part_2 = din2_gt_din1_part.and(din2_neq_din1_51_27).and(din2_gt_din1_51_27);
  const din2_gt_din1_part_3 = din2_neq_din1_54_52.and(din2_gt_din1_54_52).and(sngop).or(din2_gt_din1_part_2);
  m.at(source, 365, () => din2_gt_din1.connect(din2_gt_din1_part_3.or(din2_gt_din1_part_1)));
  m.at(source, 373, () => din2_gt1_din1.connect(expadd11.or(din2_gt_din1.and(expeq))));
  fpu_in2_gt_in1_54_52_din1.connect(din1.bits(54, 52));
  fpu_in2_gt_in1_54_52_din2.connect(din2.bits(54, 52));
  fpu_in2_gt_in1_51_50_din1.connect(din1.bits(51, 50));
  fpu_in2_gt_in1_51_50_din2.connect(din2.bits(51, 50));
  fpu_in2_gt_in1_49_48_din1.connect(din1.bits(49, 48));
  fpu_in2_gt_in1_49_48_din2.connect(din2.bits(49, 48));
  fpu_in2_gt_in1_47_45_din1.connect(din1.bits(47, 45));
  fpu_in2_gt_in1_47_45_din2.connect(din2.bits(47, 45));
  fpu_in2_gt_in1_44_42_din1.connect(din1.bits(44, 42));
  fpu_in2_gt_in1_44_42_din2.connect(din2.bits(44, 42));
  fpu_in2_gt_in1_41_39_din1.connect(din1.bits(41, 39));
  fpu_in2_gt_in1_41_39_din2.connect(din2.bits(41, 39));
  fpu_in2_gt_in1_38_36_din1.connect(din1.bits(38, 36));
  fpu_in2_gt_in1_38_36_din2.connect(din2.bits(38, 36));
  fpu_in2_gt_in1_35_33_din1.connect(din1.bits(35, 33));
  fpu_in2_gt_in1_35_33_din2.connect(din2.bits(35, 33));
  fpu_in2_gt_in1_32_30_din1.connect(din1.bits(32, 30));
  fpu_in2_gt_in1_32_30_din2.connect(din2.bits(32, 30));
  fpu_in2_gt_in1_29_27_din1.connect(din1.bits(29, 27));
  fpu_in2_gt_in1_29_27_din2.connect(din2.bits(29, 27));
  fpu_in2_gt_in1_26_24_din1.connect(din1.bits(26, 24));
  fpu_in2_gt_in1_26_24_din2.connect(din2.bits(26, 24));
  fpu_in2_gt_in1_23_21_din1.connect(din1.bits(23, 21));
  fpu_in2_gt_in1_23_21_din2.connect(din2.bits(23, 21));
  fpu_in2_gt_in1_20_18_din1.connect(din1.bits(20, 18));
  fpu_in2_gt_in1_20_18_din2.connect(din2.bits(20, 18));
  fpu_in2_gt_in1_17_15_din1.connect(din1.bits(17, 15));
  fpu_in2_gt_in1_17_15_din2.connect(din2.bits(17, 15));
  fpu_in2_gt_in1_14_12_din1.connect(din1.bits(14, 12));
  fpu_in2_gt_in1_14_12_din2.connect(din2.bits(14, 12));
  fpu_in2_gt_in1_11_9_din1.connect(din1.bits(11, 9));
  fpu_in2_gt_in1_11_9_din2.connect(din2.bits(11, 9));
  fpu_in2_gt_in1_8_6_din1.connect(din1.bits(8, 6));
  fpu_in2_gt_in1_8_6_din2.connect(din2.bits(8, 6));
  fpu_in2_gt_in1_5_3_din1.connect(din1.bits(5, 3));
  fpu_in2_gt_in1_5_3_din2.connect(din2.bits(5, 3));
  fpu_in2_gt_in1_2_0_din1.connect(din1.bits(2, 0));
  fpu_in2_gt_in1_2_0_din2.connect(din2.bits(2, 0));
}));
