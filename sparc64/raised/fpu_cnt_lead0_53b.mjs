// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: fpu_cnt_lead0_53b.v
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
// T1-FPU/fpu_cnt_lead0_53b.v:27 (fixed configuration)
import { defineModule } from '@circt/circt';
import fpu_cnt_lead0_lvl1Module from './fpu_cnt_lead0_lvl1.mjs';
import fpu_cnt_lead0_lvl2Module from './fpu_cnt_lead0_lvl2.mjs';
import fpu_cnt_lead0_lvl3Module from './fpu_cnt_lead0_lvl3.mjs';
import fpu_cnt_lead0_lvl4Module from './fpu_cnt_lead0_lvl4.mjs';

const source = "T1-FPU/fpu_cnt_lead0_53b.v";
export default defineModule("fpu_cnt_lead0_53b", m => m.at(source, 27, () => {
  const din = m.input("din", 53);
  const lead0 = m.output("lead0", 6);

  const din_52_49_eq_0 = m.wire("din_52_49_eq_0", 1);
  const din_52_51_eq_0 = m.wire("din_52_51_eq_0", 1);
  const lead0_52_49_0 = m.wire("lead0_52_49_0", 1);
  const din_48_45_eq_0 = m.wire("din_48_45_eq_0", 1);
  const din_48_47_eq_0 = m.wire("din_48_47_eq_0", 1);
  const lead0_48_45_0 = m.wire("lead0_48_45_0", 1);
  const din_44_41_eq_0 = m.wire("din_44_41_eq_0", 1);
  const din_44_43_eq_0 = m.wire("din_44_43_eq_0", 1);
  const lead0_44_41_0 = m.wire("lead0_44_41_0", 1);
  const din_40_37_eq_0 = m.wire("din_40_37_eq_0", 1);
  const din_40_39_eq_0 = m.wire("din_40_39_eq_0", 1);
  const lead0_40_37_0 = m.wire("lead0_40_37_0", 1);
  const din_36_33_eq_0 = m.wire("din_36_33_eq_0", 1);
  const din_36_35_eq_0 = m.wire("din_36_35_eq_0", 1);
  const lead0_36_33_0 = m.wire("lead0_36_33_0", 1);
  const din_32_29_eq_0 = m.wire("din_32_29_eq_0", 1);
  const din_32_31_eq_0 = m.wire("din_32_31_eq_0", 1);
  const lead0_32_29_0 = m.wire("lead0_32_29_0", 1);
  const din_28_25_eq_0 = m.wire("din_28_25_eq_0", 1);
  const din_28_27_eq_0 = m.wire("din_28_27_eq_0", 1);
  const lead0_28_25_0 = m.wire("lead0_28_25_0", 1);
  const din_24_21_eq_0 = m.wire("din_24_21_eq_0", 1);
  const din_24_23_eq_0 = m.wire("din_24_23_eq_0", 1);
  const lead0_24_21_0 = m.wire("lead0_24_21_0", 1);
  const din_20_17_eq_0 = m.wire("din_20_17_eq_0", 1);
  const din_20_19_eq_0 = m.wire("din_20_19_eq_0", 1);
  const lead0_20_17_0 = m.wire("lead0_20_17_0", 1);
  const din_16_13_eq_0 = m.wire("din_16_13_eq_0", 1);
  const din_16_15_eq_0 = m.wire("din_16_15_eq_0", 1);
  const lead0_16_13_0 = m.wire("lead0_16_13_0", 1);
  const din_12_9_eq_0 = m.wire("din_12_9_eq_0", 1);
  const din_12_11_eq_0 = m.wire("din_12_11_eq_0", 1);
  const lead0_12_9_0 = m.wire("lead0_12_9_0", 1);
  const din_8_5_eq_0 = m.wire("din_8_5_eq_0", 1);
  const din_8_7_eq_0 = m.wire("din_8_7_eq_0", 1);
  const lead0_8_5_0 = m.wire("lead0_8_5_0", 1);
  const din_4_1_eq_0 = m.wire("din_4_1_eq_0", 1);
  const din_4_3_eq_0 = m.wire("din_4_3_eq_0", 1);
  const lead0_4_1_0 = m.wire("lead0_4_1_0", 1);
  const lead0_0_0 = m.wire("lead0_0_0", 1);
  const din_52_45_eq_0 = m.wire("din_52_45_eq_0", 1);
  const lead0_52_45_1 = m.wire("lead0_52_45_1", 1);
  const lead0_52_45_0 = m.wire("lead0_52_45_0", 1);
  const din_44_37_eq_0 = m.wire("din_44_37_eq_0", 1);
  const lead0_44_37_1 = m.wire("lead0_44_37_1", 1);
  const lead0_44_37_0 = m.wire("lead0_44_37_0", 1);
  const din_36_29_eq_0 = m.wire("din_36_29_eq_0", 1);
  const lead0_36_29_1 = m.wire("lead0_36_29_1", 1);
  const lead0_36_29_0 = m.wire("lead0_36_29_0", 1);
  const din_28_21_eq_0 = m.wire("din_28_21_eq_0", 1);
  const lead0_28_21_1 = m.wire("lead0_28_21_1", 1);
  const lead0_28_21_0 = m.wire("lead0_28_21_0", 1);
  const din_20_13_eq_0 = m.wire("din_20_13_eq_0", 1);
  const lead0_20_13_1 = m.wire("lead0_20_13_1", 1);
  const lead0_20_13_0 = m.wire("lead0_20_13_0", 1);
  const din_12_5_eq_0 = m.wire("din_12_5_eq_0", 1);
  const lead0_12_5_1 = m.wire("lead0_12_5_1", 1);
  const lead0_12_5_0 = m.wire("lead0_12_5_0", 1);
  const lead0_4_0_1 = m.wire("lead0_4_0_1", 1);
  const lead0_4_0_0 = m.wire("lead0_4_0_0", 1);
  const din_52_37_eq_0 = m.wire("din_52_37_eq_0", 1);
  const lead0_52_37_2 = m.wire("lead0_52_37_2", 1);
  const lead0_52_37_1 = m.wire("lead0_52_37_1", 1);
  const lead0_52_37_0 = m.wire("lead0_52_37_0", 1);
  const din_36_21_eq_0 = m.wire("din_36_21_eq_0", 1);
  const lead0_36_21_2 = m.wire("lead0_36_21_2", 1);
  const lead0_36_21_1 = m.wire("lead0_36_21_1", 1);
  const lead0_36_21_0 = m.wire("lead0_36_21_0", 1);
  const din_20_5_eq_0 = m.wire("din_20_5_eq_0", 1);
  const lead0_20_5_2 = m.wire("lead0_20_5_2", 1);
  const lead0_20_5_1 = m.wire("lead0_20_5_1", 1);
  const lead0_20_5_0 = m.wire("lead0_20_5_0", 1);
  const lead0_4_0_2 = m.wire("lead0_4_0_2", 1);
  const din_52_21_eq_0 = m.wire("din_52_21_eq_0", 1);
  const lead0_52_21_3 = m.wire("lead0_52_21_3", 1);
  const lead0_52_21_2 = m.wire("lead0_52_21_2", 1);
  const lead0_52_21_1 = m.wire("lead0_52_21_1", 1);
  const lead0_52_21_0 = m.wire("lead0_52_21_0", 1);
  const lead0_20_0_3 = m.wire("lead0_20_0_3", 1);
  const lead0_20_0_2 = m.wire("lead0_20_0_2", 1);
  const lead0_20_0_1 = m.wire("lead0_20_0_1", 1);
  const lead0_20_0_0 = m.wire("lead0_20_0_0", 1);
  const lead0_5 = m.wire("lead0_5", 1);
  const lead0_4 = m.wire("lead0_4", 1);
  const lead0_3 = m.wire("lead0_3", 1);
  const lead0_2 = m.wire("lead0_2", 1);
  const lead0_1 = m.wire("lead0_1", 1);
  const lead0_0 = m.wire("lead0_0", 1);
  const i_fpu_cnt_lead0_lvl1_52_49_din = m.wire("i_fpu_cnt_lead0_lvl1_52_49_din", 4);
  const i_fpu_cnt_lead0_lvl1_48_45_din = m.wire("i_fpu_cnt_lead0_lvl1_48_45_din", 4);
  const i_fpu_cnt_lead0_lvl1_44_41_din = m.wire("i_fpu_cnt_lead0_lvl1_44_41_din", 4);
  const i_fpu_cnt_lead0_lvl1_40_37_din = m.wire("i_fpu_cnt_lead0_lvl1_40_37_din", 4);
  const i_fpu_cnt_lead0_lvl1_36_33_din = m.wire("i_fpu_cnt_lead0_lvl1_36_33_din", 4);
  const i_fpu_cnt_lead0_lvl1_32_29_din = m.wire("i_fpu_cnt_lead0_lvl1_32_29_din", 4);
  const i_fpu_cnt_lead0_lvl1_28_25_din = m.wire("i_fpu_cnt_lead0_lvl1_28_25_din", 4);
  const i_fpu_cnt_lead0_lvl1_24_21_din = m.wire("i_fpu_cnt_lead0_lvl1_24_21_din", 4);
  const i_fpu_cnt_lead0_lvl1_20_17_din = m.wire("i_fpu_cnt_lead0_lvl1_20_17_din", 4);
  const i_fpu_cnt_lead0_lvl1_16_13_din = m.wire("i_fpu_cnt_lead0_lvl1_16_13_din", 4);
  const i_fpu_cnt_lead0_lvl1_12_9_din = m.wire("i_fpu_cnt_lead0_lvl1_12_9_din", 4);
  const i_fpu_cnt_lead0_lvl1_8_5_din = m.wire("i_fpu_cnt_lead0_lvl1_8_5_din", 4);
  const i_fpu_cnt_lead0_lvl1_4_1_din = m.wire("i_fpu_cnt_lead0_lvl1_4_1_din", 4);
  const i_fpu_cnt_lead0_lvl4_20_0_din_15_0_eq_0 = m.wire("i_fpu_cnt_lead0_lvl4_20_0_din_15_0_eq_0", 1);
  const i_fpu_cnt_lead0_lvl4_20_0_din_15_8_eq_0 = m.wire("i_fpu_cnt_lead0_lvl4_20_0_din_15_8_eq_0", 1);

  const i_fpu_cnt_lead0_lvl1_52_49 = m.instance("i_fpu_cnt_lead0_lvl1_52_49", fpu_cnt_lead0_lvl1Module);
  i_fpu_cnt_lead0_lvl1_52_49.field("din").connect(i_fpu_cnt_lead0_lvl1_52_49_din);
  din_52_49_eq_0.connect(i_fpu_cnt_lead0_lvl1_52_49.field("din_3_0_eq_0"));
  din_52_51_eq_0.connect(i_fpu_cnt_lead0_lvl1_52_49.field("din_3_2_eq_0"));
  lead0_52_49_0.connect(i_fpu_cnt_lead0_lvl1_52_49.field("lead0_4b_0"));

  const i_fpu_cnt_lead0_lvl1_48_45 = m.instance("i_fpu_cnt_lead0_lvl1_48_45", fpu_cnt_lead0_lvl1Module);
  i_fpu_cnt_lead0_lvl1_48_45.field("din").connect(i_fpu_cnt_lead0_lvl1_48_45_din);
  din_48_45_eq_0.connect(i_fpu_cnt_lead0_lvl1_48_45.field("din_3_0_eq_0"));
  din_48_47_eq_0.connect(i_fpu_cnt_lead0_lvl1_48_45.field("din_3_2_eq_0"));
  lead0_48_45_0.connect(i_fpu_cnt_lead0_lvl1_48_45.field("lead0_4b_0"));

  const i_fpu_cnt_lead0_lvl1_44_41 = m.instance("i_fpu_cnt_lead0_lvl1_44_41", fpu_cnt_lead0_lvl1Module);
  i_fpu_cnt_lead0_lvl1_44_41.field("din").connect(i_fpu_cnt_lead0_lvl1_44_41_din);
  din_44_41_eq_0.connect(i_fpu_cnt_lead0_lvl1_44_41.field("din_3_0_eq_0"));
  din_44_43_eq_0.connect(i_fpu_cnt_lead0_lvl1_44_41.field("din_3_2_eq_0"));
  lead0_44_41_0.connect(i_fpu_cnt_lead0_lvl1_44_41.field("lead0_4b_0"));

  const i_fpu_cnt_lead0_lvl1_40_37 = m.instance("i_fpu_cnt_lead0_lvl1_40_37", fpu_cnt_lead0_lvl1Module);
  i_fpu_cnt_lead0_lvl1_40_37.field("din").connect(i_fpu_cnt_lead0_lvl1_40_37_din);
  din_40_37_eq_0.connect(i_fpu_cnt_lead0_lvl1_40_37.field("din_3_0_eq_0"));
  din_40_39_eq_0.connect(i_fpu_cnt_lead0_lvl1_40_37.field("din_3_2_eq_0"));
  lead0_40_37_0.connect(i_fpu_cnt_lead0_lvl1_40_37.field("lead0_4b_0"));

  const i_fpu_cnt_lead0_lvl1_36_33 = m.instance("i_fpu_cnt_lead0_lvl1_36_33", fpu_cnt_lead0_lvl1Module);
  i_fpu_cnt_lead0_lvl1_36_33.field("din").connect(i_fpu_cnt_lead0_lvl1_36_33_din);
  din_36_33_eq_0.connect(i_fpu_cnt_lead0_lvl1_36_33.field("din_3_0_eq_0"));
  din_36_35_eq_0.connect(i_fpu_cnt_lead0_lvl1_36_33.field("din_3_2_eq_0"));
  lead0_36_33_0.connect(i_fpu_cnt_lead0_lvl1_36_33.field("lead0_4b_0"));

  const i_fpu_cnt_lead0_lvl1_32_29 = m.instance("i_fpu_cnt_lead0_lvl1_32_29", fpu_cnt_lead0_lvl1Module);
  i_fpu_cnt_lead0_lvl1_32_29.field("din").connect(i_fpu_cnt_lead0_lvl1_32_29_din);
  din_32_29_eq_0.connect(i_fpu_cnt_lead0_lvl1_32_29.field("din_3_0_eq_0"));
  din_32_31_eq_0.connect(i_fpu_cnt_lead0_lvl1_32_29.field("din_3_2_eq_0"));
  lead0_32_29_0.connect(i_fpu_cnt_lead0_lvl1_32_29.field("lead0_4b_0"));

  const i_fpu_cnt_lead0_lvl1_28_25 = m.instance("i_fpu_cnt_lead0_lvl1_28_25", fpu_cnt_lead0_lvl1Module);
  i_fpu_cnt_lead0_lvl1_28_25.field("din").connect(i_fpu_cnt_lead0_lvl1_28_25_din);
  din_28_25_eq_0.connect(i_fpu_cnt_lead0_lvl1_28_25.field("din_3_0_eq_0"));
  din_28_27_eq_0.connect(i_fpu_cnt_lead0_lvl1_28_25.field("din_3_2_eq_0"));
  lead0_28_25_0.connect(i_fpu_cnt_lead0_lvl1_28_25.field("lead0_4b_0"));

  const i_fpu_cnt_lead0_lvl1_24_21 = m.instance("i_fpu_cnt_lead0_lvl1_24_21", fpu_cnt_lead0_lvl1Module);
  i_fpu_cnt_lead0_lvl1_24_21.field("din").connect(i_fpu_cnt_lead0_lvl1_24_21_din);
  din_24_21_eq_0.connect(i_fpu_cnt_lead0_lvl1_24_21.field("din_3_0_eq_0"));
  din_24_23_eq_0.connect(i_fpu_cnt_lead0_lvl1_24_21.field("din_3_2_eq_0"));
  lead0_24_21_0.connect(i_fpu_cnt_lead0_lvl1_24_21.field("lead0_4b_0"));

  const i_fpu_cnt_lead0_lvl1_20_17 = m.instance("i_fpu_cnt_lead0_lvl1_20_17", fpu_cnt_lead0_lvl1Module);
  i_fpu_cnt_lead0_lvl1_20_17.field("din").connect(i_fpu_cnt_lead0_lvl1_20_17_din);
  din_20_17_eq_0.connect(i_fpu_cnt_lead0_lvl1_20_17.field("din_3_0_eq_0"));
  din_20_19_eq_0.connect(i_fpu_cnt_lead0_lvl1_20_17.field("din_3_2_eq_0"));
  lead0_20_17_0.connect(i_fpu_cnt_lead0_lvl1_20_17.field("lead0_4b_0"));

  const i_fpu_cnt_lead0_lvl1_16_13 = m.instance("i_fpu_cnt_lead0_lvl1_16_13", fpu_cnt_lead0_lvl1Module);
  i_fpu_cnt_lead0_lvl1_16_13.field("din").connect(i_fpu_cnt_lead0_lvl1_16_13_din);
  din_16_13_eq_0.connect(i_fpu_cnt_lead0_lvl1_16_13.field("din_3_0_eq_0"));
  din_16_15_eq_0.connect(i_fpu_cnt_lead0_lvl1_16_13.field("din_3_2_eq_0"));
  lead0_16_13_0.connect(i_fpu_cnt_lead0_lvl1_16_13.field("lead0_4b_0"));

  const i_fpu_cnt_lead0_lvl1_12_9 = m.instance("i_fpu_cnt_lead0_lvl1_12_9", fpu_cnt_lead0_lvl1Module);
  i_fpu_cnt_lead0_lvl1_12_9.field("din").connect(i_fpu_cnt_lead0_lvl1_12_9_din);
  din_12_9_eq_0.connect(i_fpu_cnt_lead0_lvl1_12_9.field("din_3_0_eq_0"));
  din_12_11_eq_0.connect(i_fpu_cnt_lead0_lvl1_12_9.field("din_3_2_eq_0"));
  lead0_12_9_0.connect(i_fpu_cnt_lead0_lvl1_12_9.field("lead0_4b_0"));

  const i_fpu_cnt_lead0_lvl1_8_5 = m.instance("i_fpu_cnt_lead0_lvl1_8_5", fpu_cnt_lead0_lvl1Module);
  i_fpu_cnt_lead0_lvl1_8_5.field("din").connect(i_fpu_cnt_lead0_lvl1_8_5_din);
  din_8_5_eq_0.connect(i_fpu_cnt_lead0_lvl1_8_5.field("din_3_0_eq_0"));
  din_8_7_eq_0.connect(i_fpu_cnt_lead0_lvl1_8_5.field("din_3_2_eq_0"));
  lead0_8_5_0.connect(i_fpu_cnt_lead0_lvl1_8_5.field("lead0_4b_0"));

  const i_fpu_cnt_lead0_lvl1_4_1 = m.instance("i_fpu_cnt_lead0_lvl1_4_1", fpu_cnt_lead0_lvl1Module);
  i_fpu_cnt_lead0_lvl1_4_1.field("din").connect(i_fpu_cnt_lead0_lvl1_4_1_din);
  din_4_1_eq_0.connect(i_fpu_cnt_lead0_lvl1_4_1.field("din_3_0_eq_0"));
  din_4_3_eq_0.connect(i_fpu_cnt_lead0_lvl1_4_1.field("din_3_2_eq_0"));
  lead0_4_1_0.connect(i_fpu_cnt_lead0_lvl1_4_1.field("lead0_4b_0"));

  const i_fpu_cnt_lead0_lvl2_52_45 = m.instance("i_fpu_cnt_lead0_lvl2_52_45", fpu_cnt_lead0_lvl2Module);
  i_fpu_cnt_lead0_lvl2_52_45.field("din_7_4_eq_0").connect(din_52_49_eq_0);
  i_fpu_cnt_lead0_lvl2_52_45.field("din_7_6_eq_0").connect(din_52_51_eq_0);
  i_fpu_cnt_lead0_lvl2_52_45.field("lead0_4b_0_hi").connect(lead0_52_49_0);
  i_fpu_cnt_lead0_lvl2_52_45.field("din_3_0_eq_0").connect(din_48_45_eq_0);
  i_fpu_cnt_lead0_lvl2_52_45.field("din_3_2_eq_0").connect(din_48_47_eq_0);
  i_fpu_cnt_lead0_lvl2_52_45.field("lead0_4b_0_lo").connect(lead0_48_45_0);
  din_52_45_eq_0.connect(i_fpu_cnt_lead0_lvl2_52_45.field("din_7_0_eq_0"));
  lead0_52_45_1.connect(i_fpu_cnt_lead0_lvl2_52_45.field("lead0_8b_1"));
  lead0_52_45_0.connect(i_fpu_cnt_lead0_lvl2_52_45.field("lead0_8b_0"));

  const i_fpu_cnt_lead0_lvl2_44_37 = m.instance("i_fpu_cnt_lead0_lvl2_44_37", fpu_cnt_lead0_lvl2Module);
  i_fpu_cnt_lead0_lvl2_44_37.field("din_7_4_eq_0").connect(din_44_41_eq_0);
  i_fpu_cnt_lead0_lvl2_44_37.field("din_7_6_eq_0").connect(din_44_43_eq_0);
  i_fpu_cnt_lead0_lvl2_44_37.field("lead0_4b_0_hi").connect(lead0_44_41_0);
  i_fpu_cnt_lead0_lvl2_44_37.field("din_3_0_eq_0").connect(din_40_37_eq_0);
  i_fpu_cnt_lead0_lvl2_44_37.field("din_3_2_eq_0").connect(din_40_39_eq_0);
  i_fpu_cnt_lead0_lvl2_44_37.field("lead0_4b_0_lo").connect(lead0_40_37_0);
  din_44_37_eq_0.connect(i_fpu_cnt_lead0_lvl2_44_37.field("din_7_0_eq_0"));
  lead0_44_37_1.connect(i_fpu_cnt_lead0_lvl2_44_37.field("lead0_8b_1"));
  lead0_44_37_0.connect(i_fpu_cnt_lead0_lvl2_44_37.field("lead0_8b_0"));

  const i_fpu_cnt_lead0_lvl2_36_29 = m.instance("i_fpu_cnt_lead0_lvl2_36_29", fpu_cnt_lead0_lvl2Module);
  i_fpu_cnt_lead0_lvl2_36_29.field("din_7_4_eq_0").connect(din_36_33_eq_0);
  i_fpu_cnt_lead0_lvl2_36_29.field("din_7_6_eq_0").connect(din_36_35_eq_0);
  i_fpu_cnt_lead0_lvl2_36_29.field("lead0_4b_0_hi").connect(lead0_36_33_0);
  i_fpu_cnt_lead0_lvl2_36_29.field("din_3_0_eq_0").connect(din_32_29_eq_0);
  i_fpu_cnt_lead0_lvl2_36_29.field("din_3_2_eq_0").connect(din_32_31_eq_0);
  i_fpu_cnt_lead0_lvl2_36_29.field("lead0_4b_0_lo").connect(lead0_32_29_0);
  din_36_29_eq_0.connect(i_fpu_cnt_lead0_lvl2_36_29.field("din_7_0_eq_0"));
  lead0_36_29_1.connect(i_fpu_cnt_lead0_lvl2_36_29.field("lead0_8b_1"));
  lead0_36_29_0.connect(i_fpu_cnt_lead0_lvl2_36_29.field("lead0_8b_0"));

  const i_fpu_cnt_lead0_lvl2_28_21 = m.instance("i_fpu_cnt_lead0_lvl2_28_21", fpu_cnt_lead0_lvl2Module);
  i_fpu_cnt_lead0_lvl2_28_21.field("din_7_4_eq_0").connect(din_28_25_eq_0);
  i_fpu_cnt_lead0_lvl2_28_21.field("din_7_6_eq_0").connect(din_28_27_eq_0);
  i_fpu_cnt_lead0_lvl2_28_21.field("lead0_4b_0_hi").connect(lead0_28_25_0);
  i_fpu_cnt_lead0_lvl2_28_21.field("din_3_0_eq_0").connect(din_24_21_eq_0);
  i_fpu_cnt_lead0_lvl2_28_21.field("din_3_2_eq_0").connect(din_24_23_eq_0);
  i_fpu_cnt_lead0_lvl2_28_21.field("lead0_4b_0_lo").connect(lead0_24_21_0);
  din_28_21_eq_0.connect(i_fpu_cnt_lead0_lvl2_28_21.field("din_7_0_eq_0"));
  lead0_28_21_1.connect(i_fpu_cnt_lead0_lvl2_28_21.field("lead0_8b_1"));
  lead0_28_21_0.connect(i_fpu_cnt_lead0_lvl2_28_21.field("lead0_8b_0"));

  const i_fpu_cnt_lead0_lvl2_20_13 = m.instance("i_fpu_cnt_lead0_lvl2_20_13", fpu_cnt_lead0_lvl2Module);
  i_fpu_cnt_lead0_lvl2_20_13.field("din_7_4_eq_0").connect(din_20_17_eq_0);
  i_fpu_cnt_lead0_lvl2_20_13.field("din_7_6_eq_0").connect(din_20_19_eq_0);
  i_fpu_cnt_lead0_lvl2_20_13.field("lead0_4b_0_hi").connect(lead0_20_17_0);
  i_fpu_cnt_lead0_lvl2_20_13.field("din_3_0_eq_0").connect(din_16_13_eq_0);
  i_fpu_cnt_lead0_lvl2_20_13.field("din_3_2_eq_0").connect(din_16_15_eq_0);
  i_fpu_cnt_lead0_lvl2_20_13.field("lead0_4b_0_lo").connect(lead0_16_13_0);
  din_20_13_eq_0.connect(i_fpu_cnt_lead0_lvl2_20_13.field("din_7_0_eq_0"));
  lead0_20_13_1.connect(i_fpu_cnt_lead0_lvl2_20_13.field("lead0_8b_1"));
  lead0_20_13_0.connect(i_fpu_cnt_lead0_lvl2_20_13.field("lead0_8b_0"));

  const i_fpu_cnt_lead0_lvl2_12_5 = m.instance("i_fpu_cnt_lead0_lvl2_12_5", fpu_cnt_lead0_lvl2Module);
  i_fpu_cnt_lead0_lvl2_12_5.field("din_7_4_eq_0").connect(din_12_9_eq_0);
  i_fpu_cnt_lead0_lvl2_12_5.field("din_7_6_eq_0").connect(din_12_11_eq_0);
  i_fpu_cnt_lead0_lvl2_12_5.field("lead0_4b_0_hi").connect(lead0_12_9_0);
  i_fpu_cnt_lead0_lvl2_12_5.field("din_3_0_eq_0").connect(din_8_5_eq_0);
  i_fpu_cnt_lead0_lvl2_12_5.field("din_3_2_eq_0").connect(din_8_7_eq_0);
  i_fpu_cnt_lead0_lvl2_12_5.field("lead0_4b_0_lo").connect(lead0_8_5_0);
  din_12_5_eq_0.connect(i_fpu_cnt_lead0_lvl2_12_5.field("din_7_0_eq_0"));
  lead0_12_5_1.connect(i_fpu_cnt_lead0_lvl2_12_5.field("lead0_8b_1"));
  lead0_12_5_0.connect(i_fpu_cnt_lead0_lvl2_12_5.field("lead0_8b_0"));

  const i_fpu_cnt_lead0_lvl3_52_37 = m.instance("i_fpu_cnt_lead0_lvl3_52_37", fpu_cnt_lead0_lvl3Module);
  i_fpu_cnt_lead0_lvl3_52_37.field("din_15_8_eq_0").connect(din_52_45_eq_0);
  i_fpu_cnt_lead0_lvl3_52_37.field("din_15_12_eq_0").connect(din_52_49_eq_0);
  i_fpu_cnt_lead0_lvl3_52_37.field("lead0_8b_1_hi").connect(lead0_52_45_1);
  i_fpu_cnt_lead0_lvl3_52_37.field("lead0_8b_0_hi").connect(lead0_52_45_0);
  i_fpu_cnt_lead0_lvl3_52_37.field("din_7_0_eq_0").connect(din_44_37_eq_0);
  i_fpu_cnt_lead0_lvl3_52_37.field("din_7_4_eq_0").connect(din_44_41_eq_0);
  i_fpu_cnt_lead0_lvl3_52_37.field("lead0_8b_1_lo").connect(lead0_44_37_1);
  i_fpu_cnt_lead0_lvl3_52_37.field("lead0_8b_0_lo").connect(lead0_44_37_0);
  din_52_37_eq_0.connect(i_fpu_cnt_lead0_lvl3_52_37.field("din_15_0_eq_0"));
  lead0_52_37_2.connect(i_fpu_cnt_lead0_lvl3_52_37.field("lead0_16b_2"));
  lead0_52_37_1.connect(i_fpu_cnt_lead0_lvl3_52_37.field("lead0_16b_1"));
  lead0_52_37_0.connect(i_fpu_cnt_lead0_lvl3_52_37.field("lead0_16b_0"));

  const i_fpu_cnt_lead0_lvl3_36_21 = m.instance("i_fpu_cnt_lead0_lvl3_36_21", fpu_cnt_lead0_lvl3Module);
  i_fpu_cnt_lead0_lvl3_36_21.field("din_15_8_eq_0").connect(din_36_29_eq_0);
  i_fpu_cnt_lead0_lvl3_36_21.field("din_15_12_eq_0").connect(din_36_33_eq_0);
  i_fpu_cnt_lead0_lvl3_36_21.field("lead0_8b_1_hi").connect(lead0_36_29_1);
  i_fpu_cnt_lead0_lvl3_36_21.field("lead0_8b_0_hi").connect(lead0_36_29_0);
  i_fpu_cnt_lead0_lvl3_36_21.field("din_7_0_eq_0").connect(din_28_21_eq_0);
  i_fpu_cnt_lead0_lvl3_36_21.field("din_7_4_eq_0").connect(din_28_25_eq_0);
  i_fpu_cnt_lead0_lvl3_36_21.field("lead0_8b_1_lo").connect(lead0_28_21_1);
  i_fpu_cnt_lead0_lvl3_36_21.field("lead0_8b_0_lo").connect(lead0_28_21_0);
  din_36_21_eq_0.connect(i_fpu_cnt_lead0_lvl3_36_21.field("din_15_0_eq_0"));
  lead0_36_21_2.connect(i_fpu_cnt_lead0_lvl3_36_21.field("lead0_16b_2"));
  lead0_36_21_1.connect(i_fpu_cnt_lead0_lvl3_36_21.field("lead0_16b_1"));
  lead0_36_21_0.connect(i_fpu_cnt_lead0_lvl3_36_21.field("lead0_16b_0"));

  const i_fpu_cnt_lead0_lvl3_20_5 = m.instance("i_fpu_cnt_lead0_lvl3_20_5", fpu_cnt_lead0_lvl3Module);
  i_fpu_cnt_lead0_lvl3_20_5.field("din_15_8_eq_0").connect(din_20_13_eq_0);
  i_fpu_cnt_lead0_lvl3_20_5.field("din_15_12_eq_0").connect(din_20_17_eq_0);
  i_fpu_cnt_lead0_lvl3_20_5.field("lead0_8b_1_hi").connect(lead0_20_13_1);
  i_fpu_cnt_lead0_lvl3_20_5.field("lead0_8b_0_hi").connect(lead0_20_13_0);
  i_fpu_cnt_lead0_lvl3_20_5.field("din_7_0_eq_0").connect(din_12_5_eq_0);
  i_fpu_cnt_lead0_lvl3_20_5.field("din_7_4_eq_0").connect(din_12_9_eq_0);
  i_fpu_cnt_lead0_lvl3_20_5.field("lead0_8b_1_lo").connect(lead0_12_5_1);
  i_fpu_cnt_lead0_lvl3_20_5.field("lead0_8b_0_lo").connect(lead0_12_5_0);
  din_20_5_eq_0.connect(i_fpu_cnt_lead0_lvl3_20_5.field("din_15_0_eq_0"));
  lead0_20_5_2.connect(i_fpu_cnt_lead0_lvl3_20_5.field("lead0_16b_2"));
  lead0_20_5_1.connect(i_fpu_cnt_lead0_lvl3_20_5.field("lead0_16b_1"));
  lead0_20_5_0.connect(i_fpu_cnt_lead0_lvl3_20_5.field("lead0_16b_0"));

  const i_fpu_cnt_lead0_lvl4_52_21 = m.instance("i_fpu_cnt_lead0_lvl4_52_21", fpu_cnt_lead0_lvl4Module);
  i_fpu_cnt_lead0_lvl4_52_21.field("din_31_16_eq_0").connect(din_52_37_eq_0);
  i_fpu_cnt_lead0_lvl4_52_21.field("din_31_24_eq_0").connect(din_52_45_eq_0);
  i_fpu_cnt_lead0_lvl4_52_21.field("lead0_16b_2_hi").connect(lead0_52_37_2);
  i_fpu_cnt_lead0_lvl4_52_21.field("lead0_16b_1_hi").connect(lead0_52_37_1);
  i_fpu_cnt_lead0_lvl4_52_21.field("lead0_16b_0_hi").connect(lead0_52_37_0);
  i_fpu_cnt_lead0_lvl4_52_21.field("din_15_0_eq_0").connect(din_36_21_eq_0);
  i_fpu_cnt_lead0_lvl4_52_21.field("din_15_8_eq_0").connect(din_36_29_eq_0);
  i_fpu_cnt_lead0_lvl4_52_21.field("lead0_16b_2_lo").connect(lead0_36_21_2);
  i_fpu_cnt_lead0_lvl4_52_21.field("lead0_16b_1_lo").connect(lead0_36_21_1);
  i_fpu_cnt_lead0_lvl4_52_21.field("lead0_16b_0_lo").connect(lead0_36_21_0);
  din_52_21_eq_0.connect(i_fpu_cnt_lead0_lvl4_52_21.field("din_31_0_eq_0"));
  lead0_52_21_3.connect(i_fpu_cnt_lead0_lvl4_52_21.field("lead0_32b_3"));
  lead0_52_21_2.connect(i_fpu_cnt_lead0_lvl4_52_21.field("lead0_32b_2"));
  lead0_52_21_1.connect(i_fpu_cnt_lead0_lvl4_52_21.field("lead0_32b_1"));
  lead0_52_21_0.connect(i_fpu_cnt_lead0_lvl4_52_21.field("lead0_32b_0"));

  const i_fpu_cnt_lead0_lvl4_20_0 = m.instance("i_fpu_cnt_lead0_lvl4_20_0", fpu_cnt_lead0_lvl4Module);
  i_fpu_cnt_lead0_lvl4_20_0.field("din_31_16_eq_0").connect(din_20_5_eq_0);
  i_fpu_cnt_lead0_lvl4_20_0.field("din_31_24_eq_0").connect(din_20_13_eq_0);
  i_fpu_cnt_lead0_lvl4_20_0.field("lead0_16b_2_hi").connect(lead0_20_5_2);
  i_fpu_cnt_lead0_lvl4_20_0.field("lead0_16b_1_hi").connect(lead0_20_5_1);
  i_fpu_cnt_lead0_lvl4_20_0.field("lead0_16b_0_hi").connect(lead0_20_5_0);
  i_fpu_cnt_lead0_lvl4_20_0.field("din_15_0_eq_0").connect(i_fpu_cnt_lead0_lvl4_20_0_din_15_0_eq_0);
  i_fpu_cnt_lead0_lvl4_20_0.field("din_15_8_eq_0").connect(i_fpu_cnt_lead0_lvl4_20_0_din_15_8_eq_0);
  i_fpu_cnt_lead0_lvl4_20_0.field("lead0_16b_2_lo").connect(lead0_4_0_2);
  i_fpu_cnt_lead0_lvl4_20_0.field("lead0_16b_1_lo").connect(lead0_4_0_1);
  i_fpu_cnt_lead0_lvl4_20_0.field("lead0_16b_0_lo").connect(lead0_4_0_0);
  lead0_20_0_3.connect(i_fpu_cnt_lead0_lvl4_20_0.field("lead0_32b_3"));
  lead0_20_0_2.connect(i_fpu_cnt_lead0_lvl4_20_0.field("lead0_32b_2"));
  lead0_20_0_1.connect(i_fpu_cnt_lead0_lvl4_20_0.field("lead0_32b_1"));
  lead0_20_0_0.connect(i_fpu_cnt_lead0_lvl4_20_0.field("lead0_32b_0"));

  m.at(source, 240, () => lead0_0_0.connect(din.bits(0).not()));
  const lead0_4_0_1_part = din_4_1_eq_0.not();
  m.at(source, 321, () => lead0_4_0_1.connect(lead0_4_0_1_part.and(din_4_3_eq_0)));
  m.at(source, 323, () => lead0_4_0_0.connect(lead0_4_0_1_part.and(lead0_4_1_0).or(din_4_1_eq_0.and(lead0_0_0))));
  m.at(source, 375, () => lead0_4_0_2.connect(din_4_1_eq_0));
  m.at(source, 416, () => lead0_5.connect(din_52_21_eq_0));
  const lead0_4_part = din_52_21_eq_0.not();
  m.at(source, 418, () => lead0_4.connect(lead0_4_part.and(din_52_37_eq_0).or(din_52_21_eq_0.and(din_20_5_eq_0))));
  m.at(source, 421, () => lead0_3.connect(lead0_4_part.and(lead0_52_21_3).or(din_52_21_eq_0.and(lead0_20_0_3))));
  m.at(source, 424, () => lead0_2.connect(lead0_4_part.and(lead0_52_21_2).or(din_52_21_eq_0.and(lead0_20_0_2))));
  m.at(source, 427, () => lead0_1.connect(lead0_4_part.and(lead0_52_21_1).or(din_52_21_eq_0.and(lead0_20_0_1))));
  m.at(source, 430, () => lead0_0.connect(lead0_4_part.and(lead0_52_21_0).or(din_52_21_eq_0.and(lead0_20_0_0))));
  m.at(source, 433, () => lead0.connect(m.cat(lead0_5, lead0_4, lead0_3, lead0_2, lead0_1, lead0_0)));
  i_fpu_cnt_lead0_lvl1_52_49_din.connect(din.bits(52, 49));
  i_fpu_cnt_lead0_lvl1_48_45_din.connect(din.bits(48, 45));
  i_fpu_cnt_lead0_lvl1_44_41_din.connect(din.bits(44, 41));
  i_fpu_cnt_lead0_lvl1_40_37_din.connect(din.bits(40, 37));
  i_fpu_cnt_lead0_lvl1_36_33_din.connect(din.bits(36, 33));
  i_fpu_cnt_lead0_lvl1_32_29_din.connect(din.bits(32, 29));
  i_fpu_cnt_lead0_lvl1_28_25_din.connect(din.bits(28, 25));
  i_fpu_cnt_lead0_lvl1_24_21_din.connect(din.bits(24, 21));
  i_fpu_cnt_lead0_lvl1_20_17_din.connect(din.bits(20, 17));
  i_fpu_cnt_lead0_lvl1_16_13_din.connect(din.bits(16, 13));
  i_fpu_cnt_lead0_lvl1_12_9_din.connect(din.bits(12, 9));
  i_fpu_cnt_lead0_lvl1_8_5_din.connect(din.bits(8, 5));
  i_fpu_cnt_lead0_lvl1_4_1_din.connect(din.bits(4, 1));
  i_fpu_cnt_lead0_lvl4_20_0_din_15_0_eq_0.connect(m.lit(0, 1));
  i_fpu_cnt_lead0_lvl4_20_0_din_15_8_eq_0.connect(m.lit(0, 1));
}));
