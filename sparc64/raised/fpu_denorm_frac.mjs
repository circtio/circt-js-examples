// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: fpu_denorm_frac.v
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
// T1-FPU/fpu_denorm_frac.v:27 (fixed configuration)
import { defineModule } from '@circt/circt';
import fpu_denorm_3bModule from './fpu_denorm_3b.mjs';
import fpu_denorm_3to1Module from './fpu_denorm_3to1.mjs';

const source = "T1-FPU/fpu_denorm_frac.v";
export default defineModule("fpu_denorm_frac", m => m.at(source, 27, () => {
  const din1 = m.input("din1", 54);
  const din2 = m.input("din2", 54);
  const din2_din1_denorm = m.output("din2_din1_denorm", 1);
  const din2_din1_denorm_inv = m.output("din2_din1_denorm_inv", 1);
  const din2_din1_denorma = m.output("din2_din1_denorma", 1);
  const din2_din1_denorm_inva = m.output("din2_din1_denorm_inva", 1);

  const din2_din1_nz_53_51 = m.wire("din2_din1_nz_53_51", 1);
  const din2_din1_denorm_53_51 = m.wire("din2_din1_denorm_53_51", 1);
  const din2_din1_nz_50_48 = m.wire("din2_din1_nz_50_48", 1);
  const din2_din1_denorm_50_48 = m.wire("din2_din1_denorm_50_48", 1);
  const din2_din1_nz_47_45 = m.wire("din2_din1_nz_47_45", 1);
  const din2_din1_denorm_47_45 = m.wire("din2_din1_denorm_47_45", 1);
  const din2_din1_nz_44_42 = m.wire("din2_din1_nz_44_42", 1);
  const din2_din1_denorm_44_42 = m.wire("din2_din1_denorm_44_42", 1);
  const din2_din1_nz_41_39 = m.wire("din2_din1_nz_41_39", 1);
  const din2_din1_denorm_41_39 = m.wire("din2_din1_denorm_41_39", 1);
  const din2_din1_nz_38_36 = m.wire("din2_din1_nz_38_36", 1);
  const din2_din1_denorm_38_36 = m.wire("din2_din1_denorm_38_36", 1);
  const din2_din1_nz_35_33 = m.wire("din2_din1_nz_35_33", 1);
  const din2_din1_denorm_35_33 = m.wire("din2_din1_denorm_35_33", 1);
  const din2_din1_nz_32_30 = m.wire("din2_din1_nz_32_30", 1);
  const din2_din1_denorm_32_30 = m.wire("din2_din1_denorm_32_30", 1);
  const din2_din1_nz_29_27 = m.wire("din2_din1_nz_29_27", 1);
  const din2_din1_denorm_29_27 = m.wire("din2_din1_denorm_29_27", 1);
  const din2_din1_nz_26_24 = m.wire("din2_din1_nz_26_24", 1);
  const din2_din1_denorm_26_24 = m.wire("din2_din1_denorm_26_24", 1);
  const din2_din1_nz_23_21 = m.wire("din2_din1_nz_23_21", 1);
  const din2_din1_denorm_23_21 = m.wire("din2_din1_denorm_23_21", 1);
  const din2_din1_nz_20_18 = m.wire("din2_din1_nz_20_18", 1);
  const din2_din1_denorm_20_18 = m.wire("din2_din1_denorm_20_18", 1);
  const din2_din1_nz_17_15 = m.wire("din2_din1_nz_17_15", 1);
  const din2_din1_denorm_17_15 = m.wire("din2_din1_denorm_17_15", 1);
  const din2_din1_nz_14_12 = m.wire("din2_din1_nz_14_12", 1);
  const din2_din1_denorm_14_12 = m.wire("din2_din1_denorm_14_12", 1);
  const din2_din1_nz_11_9 = m.wire("din2_din1_nz_11_9", 1);
  const din2_din1_denorm_11_9 = m.wire("din2_din1_denorm_11_9", 1);
  const din2_din1_nz_8_6 = m.wire("din2_din1_nz_8_6", 1);
  const din2_din1_denorm_8_6 = m.wire("din2_din1_denorm_8_6", 1);
  const din2_din1_nz_5_3 = m.wire("din2_din1_nz_5_3", 1);
  const din2_din1_denorm_5_3 = m.wire("din2_din1_denorm_5_3", 1);
  const din2_din1_nz_2_0 = m.wire("din2_din1_nz_2_0", 1);
  const din2_din1_denorm_2_0 = m.wire("din2_din1_denorm_2_0", 1);
  const din2_din1_nz_53_45 = m.wire("din2_din1_nz_53_45", 1);
  const din2_din1_denorm_53_45 = m.wire("din2_din1_denorm_53_45", 1);
  const din2_din1_nz_44_36 = m.wire("din2_din1_nz_44_36", 1);
  const din2_din1_denorm_44_36 = m.wire("din2_din1_denorm_44_36", 1);
  const din2_din1_nz_35_27 = m.wire("din2_din1_nz_35_27", 1);
  const din2_din1_denorm_35_27 = m.wire("din2_din1_denorm_35_27", 1);
  const din2_din1_nz_26_18 = m.wire("din2_din1_nz_26_18", 1);
  const din2_din1_denorm_26_18 = m.wire("din2_din1_denorm_26_18", 1);
  const din2_din1_nz_17_9 = m.wire("din2_din1_nz_17_9", 1);
  const din2_din1_denorm_17_9 = m.wire("din2_din1_denorm_17_9", 1);
  const din2_din1_nz_8_0 = m.wire("din2_din1_nz_8_0", 1);
  const din2_din1_denorm_8_0 = m.wire("din2_din1_denorm_8_0", 1);
  const din2_din1_nz_53_27 = m.wire("din2_din1_nz_53_27", 1);
  const din2_din1_denorm_53_27 = m.wire("din2_din1_denorm_53_27", 1);
  const din2_din1_nz_26_0 = m.wire("din2_din1_nz_26_0", 1);
  const din2_din1_denorm_26_0 = m.wire("din2_din1_denorm_26_0", 1);
  const i_fpu_denorm_53_51_din1 = m.wire("i_fpu_denorm_53_51_din1", 3);
  const i_fpu_denorm_53_51_din2 = m.wire("i_fpu_denorm_53_51_din2", 3);
  const i_fpu_denorm_50_48_din1 = m.wire("i_fpu_denorm_50_48_din1", 3);
  const i_fpu_denorm_50_48_din2 = m.wire("i_fpu_denorm_50_48_din2", 3);
  const i_fpu_denorm_47_45_din1 = m.wire("i_fpu_denorm_47_45_din1", 3);
  const i_fpu_denorm_47_45_din2 = m.wire("i_fpu_denorm_47_45_din2", 3);
  const i_fpu_denorm_44_42_din1 = m.wire("i_fpu_denorm_44_42_din1", 3);
  const i_fpu_denorm_44_42_din2 = m.wire("i_fpu_denorm_44_42_din2", 3);
  const i_fpu_denorm_41_39_din1 = m.wire("i_fpu_denorm_41_39_din1", 3);
  const i_fpu_denorm_41_39_din2 = m.wire("i_fpu_denorm_41_39_din2", 3);
  const i_fpu_denorm_38_36_din1 = m.wire("i_fpu_denorm_38_36_din1", 3);
  const i_fpu_denorm_38_36_din2 = m.wire("i_fpu_denorm_38_36_din2", 3);
  const i_fpu_denorm_35_33_din1 = m.wire("i_fpu_denorm_35_33_din1", 3);
  const i_fpu_denorm_35_33_din2 = m.wire("i_fpu_denorm_35_33_din2", 3);
  const i_fpu_denorm_32_30_din1 = m.wire("i_fpu_denorm_32_30_din1", 3);
  const i_fpu_denorm_32_30_din2 = m.wire("i_fpu_denorm_32_30_din2", 3);
  const i_fpu_denorm_29_27_din1 = m.wire("i_fpu_denorm_29_27_din1", 3);
  const i_fpu_denorm_29_27_din2 = m.wire("i_fpu_denorm_29_27_din2", 3);
  const i_fpu_denorm_26_24_din1 = m.wire("i_fpu_denorm_26_24_din1", 3);
  const i_fpu_denorm_26_24_din2 = m.wire("i_fpu_denorm_26_24_din2", 3);
  const i_fpu_denorm_23_21_din1 = m.wire("i_fpu_denorm_23_21_din1", 3);
  const i_fpu_denorm_23_21_din2 = m.wire("i_fpu_denorm_23_21_din2", 3);
  const i_fpu_denorm_20_18_din1 = m.wire("i_fpu_denorm_20_18_din1", 3);
  const i_fpu_denorm_20_18_din2 = m.wire("i_fpu_denorm_20_18_din2", 3);
  const i_fpu_denorm_17_15_din1 = m.wire("i_fpu_denorm_17_15_din1", 3);
  const i_fpu_denorm_17_15_din2 = m.wire("i_fpu_denorm_17_15_din2", 3);
  const i_fpu_denorm_14_12_din1 = m.wire("i_fpu_denorm_14_12_din1", 3);
  const i_fpu_denorm_14_12_din2 = m.wire("i_fpu_denorm_14_12_din2", 3);
  const i_fpu_denorm_11_9_din1 = m.wire("i_fpu_denorm_11_9_din1", 3);
  const i_fpu_denorm_11_9_din2 = m.wire("i_fpu_denorm_11_9_din2", 3);
  const i_fpu_denorm_8_6_din1 = m.wire("i_fpu_denorm_8_6_din1", 3);
  const i_fpu_denorm_8_6_din2 = m.wire("i_fpu_denorm_8_6_din2", 3);
  const i_fpu_denorm_5_3_din1 = m.wire("i_fpu_denorm_5_3_din1", 3);
  const i_fpu_denorm_5_3_din2 = m.wire("i_fpu_denorm_5_3_din2", 3);
  const i_fpu_denorm_2_0_din1 = m.wire("i_fpu_denorm_2_0_din1", 3);
  const i_fpu_denorm_2_0_din2 = m.wire("i_fpu_denorm_2_0_din2", 3);

  const i_fpu_denorm_53_51 = m.instance("i_fpu_denorm_53_51", fpu_denorm_3bModule);
  i_fpu_denorm_53_51.field("din1").connect(i_fpu_denorm_53_51_din1);
  i_fpu_denorm_53_51.field("din2").connect(i_fpu_denorm_53_51_din2);
  din2_din1_nz_53_51.connect(i_fpu_denorm_53_51.field("din2_din1_nz"));
  din2_din1_denorm_53_51.connect(i_fpu_denorm_53_51.field("din2_din1_denorm"));

  const i_fpu_denorm_50_48 = m.instance("i_fpu_denorm_50_48", fpu_denorm_3bModule);
  i_fpu_denorm_50_48.field("din1").connect(i_fpu_denorm_50_48_din1);
  i_fpu_denorm_50_48.field("din2").connect(i_fpu_denorm_50_48_din2);
  din2_din1_nz_50_48.connect(i_fpu_denorm_50_48.field("din2_din1_nz"));
  din2_din1_denorm_50_48.connect(i_fpu_denorm_50_48.field("din2_din1_denorm"));

  const i_fpu_denorm_47_45 = m.instance("i_fpu_denorm_47_45", fpu_denorm_3bModule);
  i_fpu_denorm_47_45.field("din1").connect(i_fpu_denorm_47_45_din1);
  i_fpu_denorm_47_45.field("din2").connect(i_fpu_denorm_47_45_din2);
  din2_din1_nz_47_45.connect(i_fpu_denorm_47_45.field("din2_din1_nz"));
  din2_din1_denorm_47_45.connect(i_fpu_denorm_47_45.field("din2_din1_denorm"));

  const i_fpu_denorm_44_42 = m.instance("i_fpu_denorm_44_42", fpu_denorm_3bModule);
  i_fpu_denorm_44_42.field("din1").connect(i_fpu_denorm_44_42_din1);
  i_fpu_denorm_44_42.field("din2").connect(i_fpu_denorm_44_42_din2);
  din2_din1_nz_44_42.connect(i_fpu_denorm_44_42.field("din2_din1_nz"));
  din2_din1_denorm_44_42.connect(i_fpu_denorm_44_42.field("din2_din1_denorm"));

  const i_fpu_denorm_41_39 = m.instance("i_fpu_denorm_41_39", fpu_denorm_3bModule);
  i_fpu_denorm_41_39.field("din1").connect(i_fpu_denorm_41_39_din1);
  i_fpu_denorm_41_39.field("din2").connect(i_fpu_denorm_41_39_din2);
  din2_din1_nz_41_39.connect(i_fpu_denorm_41_39.field("din2_din1_nz"));
  din2_din1_denorm_41_39.connect(i_fpu_denorm_41_39.field("din2_din1_denorm"));

  const i_fpu_denorm_38_36 = m.instance("i_fpu_denorm_38_36", fpu_denorm_3bModule);
  i_fpu_denorm_38_36.field("din1").connect(i_fpu_denorm_38_36_din1);
  i_fpu_denorm_38_36.field("din2").connect(i_fpu_denorm_38_36_din2);
  din2_din1_nz_38_36.connect(i_fpu_denorm_38_36.field("din2_din1_nz"));
  din2_din1_denorm_38_36.connect(i_fpu_denorm_38_36.field("din2_din1_denorm"));

  const i_fpu_denorm_35_33 = m.instance("i_fpu_denorm_35_33", fpu_denorm_3bModule);
  i_fpu_denorm_35_33.field("din1").connect(i_fpu_denorm_35_33_din1);
  i_fpu_denorm_35_33.field("din2").connect(i_fpu_denorm_35_33_din2);
  din2_din1_nz_35_33.connect(i_fpu_denorm_35_33.field("din2_din1_nz"));
  din2_din1_denorm_35_33.connect(i_fpu_denorm_35_33.field("din2_din1_denorm"));

  const i_fpu_denorm_32_30 = m.instance("i_fpu_denorm_32_30", fpu_denorm_3bModule);
  i_fpu_denorm_32_30.field("din1").connect(i_fpu_denorm_32_30_din1);
  i_fpu_denorm_32_30.field("din2").connect(i_fpu_denorm_32_30_din2);
  din2_din1_nz_32_30.connect(i_fpu_denorm_32_30.field("din2_din1_nz"));
  din2_din1_denorm_32_30.connect(i_fpu_denorm_32_30.field("din2_din1_denorm"));

  const i_fpu_denorm_29_27 = m.instance("i_fpu_denorm_29_27", fpu_denorm_3bModule);
  i_fpu_denorm_29_27.field("din1").connect(i_fpu_denorm_29_27_din1);
  i_fpu_denorm_29_27.field("din2").connect(i_fpu_denorm_29_27_din2);
  din2_din1_nz_29_27.connect(i_fpu_denorm_29_27.field("din2_din1_nz"));
  din2_din1_denorm_29_27.connect(i_fpu_denorm_29_27.field("din2_din1_denorm"));

  const i_fpu_denorm_26_24 = m.instance("i_fpu_denorm_26_24", fpu_denorm_3bModule);
  i_fpu_denorm_26_24.field("din1").connect(i_fpu_denorm_26_24_din1);
  i_fpu_denorm_26_24.field("din2").connect(i_fpu_denorm_26_24_din2);
  din2_din1_nz_26_24.connect(i_fpu_denorm_26_24.field("din2_din1_nz"));
  din2_din1_denorm_26_24.connect(i_fpu_denorm_26_24.field("din2_din1_denorm"));

  const i_fpu_denorm_23_21 = m.instance("i_fpu_denorm_23_21", fpu_denorm_3bModule);
  i_fpu_denorm_23_21.field("din1").connect(i_fpu_denorm_23_21_din1);
  i_fpu_denorm_23_21.field("din2").connect(i_fpu_denorm_23_21_din2);
  din2_din1_nz_23_21.connect(i_fpu_denorm_23_21.field("din2_din1_nz"));
  din2_din1_denorm_23_21.connect(i_fpu_denorm_23_21.field("din2_din1_denorm"));

  const i_fpu_denorm_20_18 = m.instance("i_fpu_denorm_20_18", fpu_denorm_3bModule);
  i_fpu_denorm_20_18.field("din1").connect(i_fpu_denorm_20_18_din1);
  i_fpu_denorm_20_18.field("din2").connect(i_fpu_denorm_20_18_din2);
  din2_din1_nz_20_18.connect(i_fpu_denorm_20_18.field("din2_din1_nz"));
  din2_din1_denorm_20_18.connect(i_fpu_denorm_20_18.field("din2_din1_denorm"));

  const i_fpu_denorm_17_15 = m.instance("i_fpu_denorm_17_15", fpu_denorm_3bModule);
  i_fpu_denorm_17_15.field("din1").connect(i_fpu_denorm_17_15_din1);
  i_fpu_denorm_17_15.field("din2").connect(i_fpu_denorm_17_15_din2);
  din2_din1_nz_17_15.connect(i_fpu_denorm_17_15.field("din2_din1_nz"));
  din2_din1_denorm_17_15.connect(i_fpu_denorm_17_15.field("din2_din1_denorm"));

  const i_fpu_denorm_14_12 = m.instance("i_fpu_denorm_14_12", fpu_denorm_3bModule);
  i_fpu_denorm_14_12.field("din1").connect(i_fpu_denorm_14_12_din1);
  i_fpu_denorm_14_12.field("din2").connect(i_fpu_denorm_14_12_din2);
  din2_din1_nz_14_12.connect(i_fpu_denorm_14_12.field("din2_din1_nz"));
  din2_din1_denorm_14_12.connect(i_fpu_denorm_14_12.field("din2_din1_denorm"));

  const i_fpu_denorm_11_9 = m.instance("i_fpu_denorm_11_9", fpu_denorm_3bModule);
  i_fpu_denorm_11_9.field("din1").connect(i_fpu_denorm_11_9_din1);
  i_fpu_denorm_11_9.field("din2").connect(i_fpu_denorm_11_9_din2);
  din2_din1_nz_11_9.connect(i_fpu_denorm_11_9.field("din2_din1_nz"));
  din2_din1_denorm_11_9.connect(i_fpu_denorm_11_9.field("din2_din1_denorm"));

  const i_fpu_denorm_8_6 = m.instance("i_fpu_denorm_8_6", fpu_denorm_3bModule);
  i_fpu_denorm_8_6.field("din1").connect(i_fpu_denorm_8_6_din1);
  i_fpu_denorm_8_6.field("din2").connect(i_fpu_denorm_8_6_din2);
  din2_din1_nz_8_6.connect(i_fpu_denorm_8_6.field("din2_din1_nz"));
  din2_din1_denorm_8_6.connect(i_fpu_denorm_8_6.field("din2_din1_denorm"));

  const i_fpu_denorm_5_3 = m.instance("i_fpu_denorm_5_3", fpu_denorm_3bModule);
  i_fpu_denorm_5_3.field("din1").connect(i_fpu_denorm_5_3_din1);
  i_fpu_denorm_5_3.field("din2").connect(i_fpu_denorm_5_3_din2);
  din2_din1_nz_5_3.connect(i_fpu_denorm_5_3.field("din2_din1_nz"));
  din2_din1_denorm_5_3.connect(i_fpu_denorm_5_3.field("din2_din1_denorm"));

  const i_fpu_denorm_2_0 = m.instance("i_fpu_denorm_2_0", fpu_denorm_3bModule);
  i_fpu_denorm_2_0.field("din1").connect(i_fpu_denorm_2_0_din1);
  i_fpu_denorm_2_0.field("din2").connect(i_fpu_denorm_2_0_din2);
  din2_din1_nz_2_0.connect(i_fpu_denorm_2_0.field("din2_din1_nz"));
  din2_din1_denorm_2_0.connect(i_fpu_denorm_2_0.field("din2_din1_denorm"));

  const i_fpu_denorm_53_45 = m.instance("i_fpu_denorm_53_45", fpu_denorm_3to1Module);
  i_fpu_denorm_53_45.field("din2_din1_nz_hi").connect(din2_din1_nz_53_51);
  i_fpu_denorm_53_45.field("din2_din1_denorm_hi").connect(din2_din1_denorm_53_51);
  i_fpu_denorm_53_45.field("din2_din1_nz_mid").connect(din2_din1_nz_50_48);
  i_fpu_denorm_53_45.field("din2_din1_denorm_mid").connect(din2_din1_denorm_50_48);
  i_fpu_denorm_53_45.field("din2_din1_nz_lo").connect(din2_din1_nz_47_45);
  i_fpu_denorm_53_45.field("din2_din1_denorm_lo").connect(din2_din1_denorm_47_45);
  din2_din1_nz_53_45.connect(i_fpu_denorm_53_45.field("din2_din1_nz"));
  din2_din1_denorm_53_45.connect(i_fpu_denorm_53_45.field("din2_din1_denorm"));

  const i_fpu_denorm_44_36 = m.instance("i_fpu_denorm_44_36", fpu_denorm_3to1Module);
  i_fpu_denorm_44_36.field("din2_din1_nz_hi").connect(din2_din1_nz_44_42);
  i_fpu_denorm_44_36.field("din2_din1_denorm_hi").connect(din2_din1_denorm_44_42);
  i_fpu_denorm_44_36.field("din2_din1_nz_mid").connect(din2_din1_nz_41_39);
  i_fpu_denorm_44_36.field("din2_din1_denorm_mid").connect(din2_din1_denorm_41_39);
  i_fpu_denorm_44_36.field("din2_din1_nz_lo").connect(din2_din1_nz_38_36);
  i_fpu_denorm_44_36.field("din2_din1_denorm_lo").connect(din2_din1_denorm_38_36);
  din2_din1_nz_44_36.connect(i_fpu_denorm_44_36.field("din2_din1_nz"));
  din2_din1_denorm_44_36.connect(i_fpu_denorm_44_36.field("din2_din1_denorm"));

  const i_fpu_denorm_35_27 = m.instance("i_fpu_denorm_35_27", fpu_denorm_3to1Module);
  i_fpu_denorm_35_27.field("din2_din1_nz_hi").connect(din2_din1_nz_35_33);
  i_fpu_denorm_35_27.field("din2_din1_denorm_hi").connect(din2_din1_denorm_35_33);
  i_fpu_denorm_35_27.field("din2_din1_nz_mid").connect(din2_din1_nz_32_30);
  i_fpu_denorm_35_27.field("din2_din1_denorm_mid").connect(din2_din1_denorm_32_30);
  i_fpu_denorm_35_27.field("din2_din1_nz_lo").connect(din2_din1_nz_29_27);
  i_fpu_denorm_35_27.field("din2_din1_denorm_lo").connect(din2_din1_denorm_29_27);
  din2_din1_nz_35_27.connect(i_fpu_denorm_35_27.field("din2_din1_nz"));
  din2_din1_denorm_35_27.connect(i_fpu_denorm_35_27.field("din2_din1_denorm"));

  const i_fpu_denorm_26_18 = m.instance("i_fpu_denorm_26_18", fpu_denorm_3to1Module);
  i_fpu_denorm_26_18.field("din2_din1_nz_hi").connect(din2_din1_nz_26_24);
  i_fpu_denorm_26_18.field("din2_din1_denorm_hi").connect(din2_din1_denorm_26_24);
  i_fpu_denorm_26_18.field("din2_din1_nz_mid").connect(din2_din1_nz_23_21);
  i_fpu_denorm_26_18.field("din2_din1_denorm_mid").connect(din2_din1_denorm_23_21);
  i_fpu_denorm_26_18.field("din2_din1_nz_lo").connect(din2_din1_nz_20_18);
  i_fpu_denorm_26_18.field("din2_din1_denorm_lo").connect(din2_din1_denorm_20_18);
  din2_din1_nz_26_18.connect(i_fpu_denorm_26_18.field("din2_din1_nz"));
  din2_din1_denorm_26_18.connect(i_fpu_denorm_26_18.field("din2_din1_denorm"));

  const i_fpu_denorm_17_9 = m.instance("i_fpu_denorm_17_9", fpu_denorm_3to1Module);
  i_fpu_denorm_17_9.field("din2_din1_nz_hi").connect(din2_din1_nz_17_15);
  i_fpu_denorm_17_9.field("din2_din1_denorm_hi").connect(din2_din1_denorm_17_15);
  i_fpu_denorm_17_9.field("din2_din1_nz_mid").connect(din2_din1_nz_14_12);
  i_fpu_denorm_17_9.field("din2_din1_denorm_mid").connect(din2_din1_denorm_14_12);
  i_fpu_denorm_17_9.field("din2_din1_nz_lo").connect(din2_din1_nz_11_9);
  i_fpu_denorm_17_9.field("din2_din1_denorm_lo").connect(din2_din1_denorm_11_9);
  din2_din1_nz_17_9.connect(i_fpu_denorm_17_9.field("din2_din1_nz"));
  din2_din1_denorm_17_9.connect(i_fpu_denorm_17_9.field("din2_din1_denorm"));

  const i_fpu_denorm_8_0 = m.instance("i_fpu_denorm_8_0", fpu_denorm_3to1Module);
  i_fpu_denorm_8_0.field("din2_din1_nz_hi").connect(din2_din1_nz_8_6);
  i_fpu_denorm_8_0.field("din2_din1_denorm_hi").connect(din2_din1_denorm_8_6);
  i_fpu_denorm_8_0.field("din2_din1_nz_mid").connect(din2_din1_nz_5_3);
  i_fpu_denorm_8_0.field("din2_din1_denorm_mid").connect(din2_din1_denorm_5_3);
  i_fpu_denorm_8_0.field("din2_din1_nz_lo").connect(din2_din1_nz_2_0);
  i_fpu_denorm_8_0.field("din2_din1_denorm_lo").connect(din2_din1_denorm_2_0);
  din2_din1_nz_8_0.connect(i_fpu_denorm_8_0.field("din2_din1_nz"));
  din2_din1_denorm_8_0.connect(i_fpu_denorm_8_0.field("din2_din1_denorm"));

  const i_fpu_denorm_53_27 = m.instance("i_fpu_denorm_53_27", fpu_denorm_3to1Module);
  i_fpu_denorm_53_27.field("din2_din1_nz_hi").connect(din2_din1_nz_53_45);
  i_fpu_denorm_53_27.field("din2_din1_denorm_hi").connect(din2_din1_denorm_53_45);
  i_fpu_denorm_53_27.field("din2_din1_nz_mid").connect(din2_din1_nz_44_36);
  i_fpu_denorm_53_27.field("din2_din1_denorm_mid").connect(din2_din1_denorm_44_36);
  i_fpu_denorm_53_27.field("din2_din1_nz_lo").connect(din2_din1_nz_35_27);
  i_fpu_denorm_53_27.field("din2_din1_denorm_lo").connect(din2_din1_denorm_35_27);
  din2_din1_nz_53_27.connect(i_fpu_denorm_53_27.field("din2_din1_nz"));
  din2_din1_denorm_53_27.connect(i_fpu_denorm_53_27.field("din2_din1_denorm"));

  const i_fpu_denorm_26_0 = m.instance("i_fpu_denorm_26_0", fpu_denorm_3to1Module);
  i_fpu_denorm_26_0.field("din2_din1_nz_hi").connect(din2_din1_nz_26_18);
  i_fpu_denorm_26_0.field("din2_din1_denorm_hi").connect(din2_din1_denorm_26_18);
  i_fpu_denorm_26_0.field("din2_din1_nz_mid").connect(din2_din1_nz_17_9);
  i_fpu_denorm_26_0.field("din2_din1_denorm_mid").connect(din2_din1_denorm_17_9);
  i_fpu_denorm_26_0.field("din2_din1_nz_lo").connect(din2_din1_nz_8_0);
  i_fpu_denorm_26_0.field("din2_din1_denorm_lo").connect(din2_din1_denorm_8_0);
  din2_din1_nz_26_0.connect(i_fpu_denorm_26_0.field("din2_din1_nz"));
  din2_din1_denorm_26_0.connect(i_fpu_denorm_26_0.field("din2_din1_denorm"));

  const din2_din1_denorm_part = din2_din1_nz_53_27.not();
  const din2_din1_denorm_part_1 = din2_din1_nz_53_27.and(din2_din1_denorm_53_27).or(din2_din1_denorm_part.and(din2_din1_nz_26_0.not()));
  m.at(source, 348, () => din2_din1_denorm.connect(din2_din1_denorm_part_1.or(din2_din1_denorm_part.and(din2_din1_denorm_26_0))));
  m.at(source, 352, () => din2_din1_denorm_inv.connect(din2_din1_denorm.not()));
  m.at(source, 354, () => din2_din1_denorma.connect(din2_din1_denorm));
  m.at(source, 356, () => din2_din1_denorm_inva.connect(din2_din1_denorm_inv));
  i_fpu_denorm_53_51_din1.connect(din1.bits(53, 51));
  i_fpu_denorm_53_51_din2.connect(din2.bits(53, 51));
  i_fpu_denorm_50_48_din1.connect(din1.bits(50, 48));
  i_fpu_denorm_50_48_din2.connect(din2.bits(50, 48));
  i_fpu_denorm_47_45_din1.connect(din1.bits(47, 45));
  i_fpu_denorm_47_45_din2.connect(din2.bits(47, 45));
  i_fpu_denorm_44_42_din1.connect(din1.bits(44, 42));
  i_fpu_denorm_44_42_din2.connect(din2.bits(44, 42));
  i_fpu_denorm_41_39_din1.connect(din1.bits(41, 39));
  i_fpu_denorm_41_39_din2.connect(din2.bits(41, 39));
  i_fpu_denorm_38_36_din1.connect(din1.bits(38, 36));
  i_fpu_denorm_38_36_din2.connect(din2.bits(38, 36));
  i_fpu_denorm_35_33_din1.connect(din1.bits(35, 33));
  i_fpu_denorm_35_33_din2.connect(din2.bits(35, 33));
  i_fpu_denorm_32_30_din1.connect(din1.bits(32, 30));
  i_fpu_denorm_32_30_din2.connect(din2.bits(32, 30));
  i_fpu_denorm_29_27_din1.connect(din1.bits(29, 27));
  i_fpu_denorm_29_27_din2.connect(din2.bits(29, 27));
  i_fpu_denorm_26_24_din1.connect(din1.bits(26, 24));
  i_fpu_denorm_26_24_din2.connect(din2.bits(26, 24));
  i_fpu_denorm_23_21_din1.connect(din1.bits(23, 21));
  i_fpu_denorm_23_21_din2.connect(din2.bits(23, 21));
  i_fpu_denorm_20_18_din1.connect(din1.bits(20, 18));
  i_fpu_denorm_20_18_din2.connect(din2.bits(20, 18));
  i_fpu_denorm_17_15_din1.connect(din1.bits(17, 15));
  i_fpu_denorm_17_15_din2.connect(din2.bits(17, 15));
  i_fpu_denorm_14_12_din1.connect(din1.bits(14, 12));
  i_fpu_denorm_14_12_din2.connect(din2.bits(14, 12));
  i_fpu_denorm_11_9_din1.connect(din1.bits(11, 9));
  i_fpu_denorm_11_9_din2.connect(din2.bits(11, 9));
  i_fpu_denorm_8_6_din1.connect(din1.bits(8, 6));
  i_fpu_denorm_8_6_din2.connect(din2.bits(8, 6));
  i_fpu_denorm_5_3_din1.connect(din1.bits(5, 3));
  i_fpu_denorm_5_3_din2.connect(din2.bits(5, 3));
  i_fpu_denorm_2_0_din1.connect(din1.bits(2, 0));
  i_fpu_denorm_2_0_din2.connect(din2.bits(2, 0));
}));
