// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: fpu_cnt_lead0_64b.v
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
// T1-FPU/fpu_cnt_lead0_64b.v:27 (fixed configuration)
import { defineModule } from '@circt/circt';
import fpu_cnt_lead0_lvl1Module from './fpu_cnt_lead0_lvl1.mjs';
import fpu_cnt_lead0_lvl2Module from './fpu_cnt_lead0_lvl2.mjs';
import fpu_cnt_lead0_lvl3Module from './fpu_cnt_lead0_lvl3.mjs';
import fpu_cnt_lead0_lvl4Module from './fpu_cnt_lead0_lvl4.mjs';

const source = "T1-FPU/fpu_cnt_lead0_64b.v";
export default defineModule("fpu_cnt_lead0_64b", m => m.at(source, 27, () => {
  const din = m.input("din", 64);
  const lead0 = m.output("lead0", 6);

  const din_63_60_eq_0 = m.wire("din_63_60_eq_0", 1);
  const din_63_62_eq_0 = m.wire("din_63_62_eq_0", 1);
  const lead0_63_60_0 = m.wire("lead0_63_60_0", 1);
  const din_59_56_eq_0 = m.wire("din_59_56_eq_0", 1);
  const din_59_58_eq_0 = m.wire("din_59_58_eq_0", 1);
  const lead0_59_56_0 = m.wire("lead0_59_56_0", 1);
  const din_55_52_eq_0 = m.wire("din_55_52_eq_0", 1);
  const din_55_54_eq_0 = m.wire("din_55_54_eq_0", 1);
  const lead0_55_52_0 = m.wire("lead0_55_52_0", 1);
  const din_51_48_eq_0 = m.wire("din_51_48_eq_0", 1);
  const din_51_50_eq_0 = m.wire("din_51_50_eq_0", 1);
  const lead0_51_48_0 = m.wire("lead0_51_48_0", 1);
  const din_47_44_eq_0 = m.wire("din_47_44_eq_0", 1);
  const din_47_46_eq_0 = m.wire("din_47_46_eq_0", 1);
  const lead0_47_44_0 = m.wire("lead0_47_44_0", 1);
  const din_43_40_eq_0 = m.wire("din_43_40_eq_0", 1);
  const din_43_42_eq_0 = m.wire("din_43_42_eq_0", 1);
  const lead0_43_40_0 = m.wire("lead0_43_40_0", 1);
  const din_39_36_eq_0 = m.wire("din_39_36_eq_0", 1);
  const din_39_38_eq_0 = m.wire("din_39_38_eq_0", 1);
  const lead0_39_36_0 = m.wire("lead0_39_36_0", 1);
  const din_35_32_eq_0 = m.wire("din_35_32_eq_0", 1);
  const din_35_34_eq_0 = m.wire("din_35_34_eq_0", 1);
  const lead0_35_32_0 = m.wire("lead0_35_32_0", 1);
  const din_31_28_eq_0 = m.wire("din_31_28_eq_0", 1);
  const din_31_30_eq_0 = m.wire("din_31_30_eq_0", 1);
  const lead0_31_28_0 = m.wire("lead0_31_28_0", 1);
  const din_27_24_eq_0 = m.wire("din_27_24_eq_0", 1);
  const din_27_26_eq_0 = m.wire("din_27_26_eq_0", 1);
  const lead0_27_24_0 = m.wire("lead0_27_24_0", 1);
  const din_23_20_eq_0 = m.wire("din_23_20_eq_0", 1);
  const din_23_22_eq_0 = m.wire("din_23_22_eq_0", 1);
  const lead0_23_20_0 = m.wire("lead0_23_20_0", 1);
  const din_19_16_eq_0 = m.wire("din_19_16_eq_0", 1);
  const din_19_18_eq_0 = m.wire("din_19_18_eq_0", 1);
  const lead0_19_16_0 = m.wire("lead0_19_16_0", 1);
  const din_15_12_eq_0 = m.wire("din_15_12_eq_0", 1);
  const din_15_14_eq_0 = m.wire("din_15_14_eq_0", 1);
  const lead0_15_12_0 = m.wire("lead0_15_12_0", 1);
  const din_11_8_eq_0 = m.wire("din_11_8_eq_0", 1);
  const din_11_10_eq_0 = m.wire("din_11_10_eq_0", 1);
  const lead0_11_8_0 = m.wire("lead0_11_8_0", 1);
  const din_7_4_eq_0 = m.wire("din_7_4_eq_0", 1);
  const din_7_6_eq_0 = m.wire("din_7_6_eq_0", 1);
  const lead0_7_4_0 = m.wire("lead0_7_4_0", 1);
  const din_3_0_eq_0 = m.wire("din_3_0_eq_0", 1);
  const din_3_2_eq_0 = m.wire("din_3_2_eq_0", 1);
  const lead0_3_0_0 = m.wire("lead0_3_0_0", 1);
  const din_63_56_eq_0 = m.wire("din_63_56_eq_0", 1);
  const lead0_63_56_1 = m.wire("lead0_63_56_1", 1);
  const lead0_63_56_0 = m.wire("lead0_63_56_0", 1);
  const din_55_48_eq_0 = m.wire("din_55_48_eq_0", 1);
  const lead0_55_48_1 = m.wire("lead0_55_48_1", 1);
  const lead0_55_48_0 = m.wire("lead0_55_48_0", 1);
  const din_47_40_eq_0 = m.wire("din_47_40_eq_0", 1);
  const lead0_47_40_1 = m.wire("lead0_47_40_1", 1);
  const lead0_47_40_0 = m.wire("lead0_47_40_0", 1);
  const din_39_32_eq_0 = m.wire("din_39_32_eq_0", 1);
  const lead0_39_32_1 = m.wire("lead0_39_32_1", 1);
  const lead0_39_32_0 = m.wire("lead0_39_32_0", 1);
  const din_31_24_eq_0 = m.wire("din_31_24_eq_0", 1);
  const lead0_31_24_1 = m.wire("lead0_31_24_1", 1);
  const lead0_31_24_0 = m.wire("lead0_31_24_0", 1);
  const din_23_16_eq_0 = m.wire("din_23_16_eq_0", 1);
  const lead0_23_16_1 = m.wire("lead0_23_16_1", 1);
  const lead0_23_16_0 = m.wire("lead0_23_16_0", 1);
  const din_15_8_eq_0 = m.wire("din_15_8_eq_0", 1);
  const lead0_15_8_1 = m.wire("lead0_15_8_1", 1);
  const lead0_15_8_0 = m.wire("lead0_15_8_0", 1);
  const din_7_0_eq_0 = m.wire("din_7_0_eq_0", 1);
  const lead0_7_0_1 = m.wire("lead0_7_0_1", 1);
  const lead0_7_0_0 = m.wire("lead0_7_0_0", 1);
  const din_63_48_eq_0 = m.wire("din_63_48_eq_0", 1);
  const lead0_63_48_2 = m.wire("lead0_63_48_2", 1);
  const lead0_63_48_1 = m.wire("lead0_63_48_1", 1);
  const lead0_63_48_0 = m.wire("lead0_63_48_0", 1);
  const din_47_32_eq_0 = m.wire("din_47_32_eq_0", 1);
  const lead0_47_32_2 = m.wire("lead0_47_32_2", 1);
  const lead0_47_32_1 = m.wire("lead0_47_32_1", 1);
  const lead0_47_32_0 = m.wire("lead0_47_32_0", 1);
  const din_31_16_eq_0 = m.wire("din_31_16_eq_0", 1);
  const lead0_31_16_2 = m.wire("lead0_31_16_2", 1);
  const lead0_31_16_1 = m.wire("lead0_31_16_1", 1);
  const lead0_31_16_0 = m.wire("lead0_31_16_0", 1);
  const din_15_0_eq_0 = m.wire("din_15_0_eq_0", 1);
  const lead0_15_0_2 = m.wire("lead0_15_0_2", 1);
  const lead0_15_0_1 = m.wire("lead0_15_0_1", 1);
  const lead0_15_0_0 = m.wire("lead0_15_0_0", 1);
  const din_63_32_eq_0 = m.wire("din_63_32_eq_0", 1);
  const lead0_63_32_3 = m.wire("lead0_63_32_3", 1);
  const lead0_63_32_2 = m.wire("lead0_63_32_2", 1);
  const lead0_63_32_1 = m.wire("lead0_63_32_1", 1);
  const din_31_0_eq_0 = m.wire("din_31_0_eq_0", 1);
  const lead0_31_0_3 = m.wire("lead0_31_0_3", 1);
  const lead0_31_0_2 = m.wire("lead0_31_0_2", 1);
  const lead0_31_0_1 = m.wire("lead0_31_0_1", 1);
  const lead0_31_0_0 = m.wire("lead0_31_0_0", 1);
  const lead0_6 = m.wire("lead0_6", 1);
  const lead0_5 = m.wire("lead0_5", 1);
  const lead0_4 = m.wire("lead0_4", 1);
  const lead0_3 = m.wire("lead0_3", 1);
  const lead0_2 = m.wire("lead0_2", 1);
  const lead0_1 = m.wire("lead0_1", 1);
  const lead0_0 = m.wire("lead0_0", 1);
  const lead0_63_32_0 = m.wire("lead0_63_32_0", 1);
  const i_fpu_cnt_lead0_lvl1_63_60_din = m.wire("i_fpu_cnt_lead0_lvl1_63_60_din", 4);
  const i_fpu_cnt_lead0_lvl1_59_56_din = m.wire("i_fpu_cnt_lead0_lvl1_59_56_din", 4);
  const i_fpu_cnt_lead0_lvl1_55_52_din = m.wire("i_fpu_cnt_lead0_lvl1_55_52_din", 4);
  const i_fpu_cnt_lead0_lvl1_51_48_din = m.wire("i_fpu_cnt_lead0_lvl1_51_48_din", 4);
  const i_fpu_cnt_lead0_lvl1_47_44_din = m.wire("i_fpu_cnt_lead0_lvl1_47_44_din", 4);
  const i_fpu_cnt_lead0_lvl1_43_40_din = m.wire("i_fpu_cnt_lead0_lvl1_43_40_din", 4);
  const i_fpu_cnt_lead0_lvl1_39_36_din = m.wire("i_fpu_cnt_lead0_lvl1_39_36_din", 4);
  const i_fpu_cnt_lead0_lvl1_35_32_din = m.wire("i_fpu_cnt_lead0_lvl1_35_32_din", 4);
  const i_fpu_cnt_lead0_lvl1_31_28_din = m.wire("i_fpu_cnt_lead0_lvl1_31_28_din", 4);
  const i_fpu_cnt_lead0_lvl1_27_24_din = m.wire("i_fpu_cnt_lead0_lvl1_27_24_din", 4);
  const i_fpu_cnt_lead0_lvl1_23_20_din = m.wire("i_fpu_cnt_lead0_lvl1_23_20_din", 4);
  const i_fpu_cnt_lead0_lvl1_19_16_din = m.wire("i_fpu_cnt_lead0_lvl1_19_16_din", 4);
  const i_fpu_cnt_lead0_lvl1_15_12_din = m.wire("i_fpu_cnt_lead0_lvl1_15_12_din", 4);
  const i_fpu_cnt_lead0_lvl1_11_8_din = m.wire("i_fpu_cnt_lead0_lvl1_11_8_din", 4);
  const i_fpu_cnt_lead0_lvl1_7_4_din = m.wire("i_fpu_cnt_lead0_lvl1_7_4_din", 4);
  const i_fpu_cnt_lead0_lvl1_3_0_din = m.wire("i_fpu_cnt_lead0_lvl1_3_0_din", 4);

  const i_fpu_cnt_lead0_lvl1_63_60 = m.instance("i_fpu_cnt_lead0_lvl1_63_60", fpu_cnt_lead0_lvl1Module);
  i_fpu_cnt_lead0_lvl1_63_60.field("din").connect(i_fpu_cnt_lead0_lvl1_63_60_din);
  din_63_60_eq_0.connect(i_fpu_cnt_lead0_lvl1_63_60.field("din_3_0_eq_0"));
  din_63_62_eq_0.connect(i_fpu_cnt_lead0_lvl1_63_60.field("din_3_2_eq_0"));
  lead0_63_60_0.connect(i_fpu_cnt_lead0_lvl1_63_60.field("lead0_4b_0"));

  const i_fpu_cnt_lead0_lvl1_59_56 = m.instance("i_fpu_cnt_lead0_lvl1_59_56", fpu_cnt_lead0_lvl1Module);
  i_fpu_cnt_lead0_lvl1_59_56.field("din").connect(i_fpu_cnt_lead0_lvl1_59_56_din);
  din_59_56_eq_0.connect(i_fpu_cnt_lead0_lvl1_59_56.field("din_3_0_eq_0"));
  din_59_58_eq_0.connect(i_fpu_cnt_lead0_lvl1_59_56.field("din_3_2_eq_0"));
  lead0_59_56_0.connect(i_fpu_cnt_lead0_lvl1_59_56.field("lead0_4b_0"));

  const i_fpu_cnt_lead0_lvl1_55_52 = m.instance("i_fpu_cnt_lead0_lvl1_55_52", fpu_cnt_lead0_lvl1Module);
  i_fpu_cnt_lead0_lvl1_55_52.field("din").connect(i_fpu_cnt_lead0_lvl1_55_52_din);
  din_55_52_eq_0.connect(i_fpu_cnt_lead0_lvl1_55_52.field("din_3_0_eq_0"));
  din_55_54_eq_0.connect(i_fpu_cnt_lead0_lvl1_55_52.field("din_3_2_eq_0"));
  lead0_55_52_0.connect(i_fpu_cnt_lead0_lvl1_55_52.field("lead0_4b_0"));

  const i_fpu_cnt_lead0_lvl1_51_48 = m.instance("i_fpu_cnt_lead0_lvl1_51_48", fpu_cnt_lead0_lvl1Module);
  i_fpu_cnt_lead0_lvl1_51_48.field("din").connect(i_fpu_cnt_lead0_lvl1_51_48_din);
  din_51_48_eq_0.connect(i_fpu_cnt_lead0_lvl1_51_48.field("din_3_0_eq_0"));
  din_51_50_eq_0.connect(i_fpu_cnt_lead0_lvl1_51_48.field("din_3_2_eq_0"));
  lead0_51_48_0.connect(i_fpu_cnt_lead0_lvl1_51_48.field("lead0_4b_0"));

  const i_fpu_cnt_lead0_lvl1_47_44 = m.instance("i_fpu_cnt_lead0_lvl1_47_44", fpu_cnt_lead0_lvl1Module);
  i_fpu_cnt_lead0_lvl1_47_44.field("din").connect(i_fpu_cnt_lead0_lvl1_47_44_din);
  din_47_44_eq_0.connect(i_fpu_cnt_lead0_lvl1_47_44.field("din_3_0_eq_0"));
  din_47_46_eq_0.connect(i_fpu_cnt_lead0_lvl1_47_44.field("din_3_2_eq_0"));
  lead0_47_44_0.connect(i_fpu_cnt_lead0_lvl1_47_44.field("lead0_4b_0"));

  const i_fpu_cnt_lead0_lvl1_43_40 = m.instance("i_fpu_cnt_lead0_lvl1_43_40", fpu_cnt_lead0_lvl1Module);
  i_fpu_cnt_lead0_lvl1_43_40.field("din").connect(i_fpu_cnt_lead0_lvl1_43_40_din);
  din_43_40_eq_0.connect(i_fpu_cnt_lead0_lvl1_43_40.field("din_3_0_eq_0"));
  din_43_42_eq_0.connect(i_fpu_cnt_lead0_lvl1_43_40.field("din_3_2_eq_0"));
  lead0_43_40_0.connect(i_fpu_cnt_lead0_lvl1_43_40.field("lead0_4b_0"));

  const i_fpu_cnt_lead0_lvl1_39_36 = m.instance("i_fpu_cnt_lead0_lvl1_39_36", fpu_cnt_lead0_lvl1Module);
  i_fpu_cnt_lead0_lvl1_39_36.field("din").connect(i_fpu_cnt_lead0_lvl1_39_36_din);
  din_39_36_eq_0.connect(i_fpu_cnt_lead0_lvl1_39_36.field("din_3_0_eq_0"));
  din_39_38_eq_0.connect(i_fpu_cnt_lead0_lvl1_39_36.field("din_3_2_eq_0"));
  lead0_39_36_0.connect(i_fpu_cnt_lead0_lvl1_39_36.field("lead0_4b_0"));

  const i_fpu_cnt_lead0_lvl1_35_32 = m.instance("i_fpu_cnt_lead0_lvl1_35_32", fpu_cnt_lead0_lvl1Module);
  i_fpu_cnt_lead0_lvl1_35_32.field("din").connect(i_fpu_cnt_lead0_lvl1_35_32_din);
  din_35_32_eq_0.connect(i_fpu_cnt_lead0_lvl1_35_32.field("din_3_0_eq_0"));
  din_35_34_eq_0.connect(i_fpu_cnt_lead0_lvl1_35_32.field("din_3_2_eq_0"));
  lead0_35_32_0.connect(i_fpu_cnt_lead0_lvl1_35_32.field("lead0_4b_0"));

  const i_fpu_cnt_lead0_lvl1_31_28 = m.instance("i_fpu_cnt_lead0_lvl1_31_28", fpu_cnt_lead0_lvl1Module);
  i_fpu_cnt_lead0_lvl1_31_28.field("din").connect(i_fpu_cnt_lead0_lvl1_31_28_din);
  din_31_28_eq_0.connect(i_fpu_cnt_lead0_lvl1_31_28.field("din_3_0_eq_0"));
  din_31_30_eq_0.connect(i_fpu_cnt_lead0_lvl1_31_28.field("din_3_2_eq_0"));
  lead0_31_28_0.connect(i_fpu_cnt_lead0_lvl1_31_28.field("lead0_4b_0"));

  const i_fpu_cnt_lead0_lvl1_27_24 = m.instance("i_fpu_cnt_lead0_lvl1_27_24", fpu_cnt_lead0_lvl1Module);
  i_fpu_cnt_lead0_lvl1_27_24.field("din").connect(i_fpu_cnt_lead0_lvl1_27_24_din);
  din_27_24_eq_0.connect(i_fpu_cnt_lead0_lvl1_27_24.field("din_3_0_eq_0"));
  din_27_26_eq_0.connect(i_fpu_cnt_lead0_lvl1_27_24.field("din_3_2_eq_0"));
  lead0_27_24_0.connect(i_fpu_cnt_lead0_lvl1_27_24.field("lead0_4b_0"));

  const i_fpu_cnt_lead0_lvl1_23_20 = m.instance("i_fpu_cnt_lead0_lvl1_23_20", fpu_cnt_lead0_lvl1Module);
  i_fpu_cnt_lead0_lvl1_23_20.field("din").connect(i_fpu_cnt_lead0_lvl1_23_20_din);
  din_23_20_eq_0.connect(i_fpu_cnt_lead0_lvl1_23_20.field("din_3_0_eq_0"));
  din_23_22_eq_0.connect(i_fpu_cnt_lead0_lvl1_23_20.field("din_3_2_eq_0"));
  lead0_23_20_0.connect(i_fpu_cnt_lead0_lvl1_23_20.field("lead0_4b_0"));

  const i_fpu_cnt_lead0_lvl1_19_16 = m.instance("i_fpu_cnt_lead0_lvl1_19_16", fpu_cnt_lead0_lvl1Module);
  i_fpu_cnt_lead0_lvl1_19_16.field("din").connect(i_fpu_cnt_lead0_lvl1_19_16_din);
  din_19_16_eq_0.connect(i_fpu_cnt_lead0_lvl1_19_16.field("din_3_0_eq_0"));
  din_19_18_eq_0.connect(i_fpu_cnt_lead0_lvl1_19_16.field("din_3_2_eq_0"));
  lead0_19_16_0.connect(i_fpu_cnt_lead0_lvl1_19_16.field("lead0_4b_0"));

  const i_fpu_cnt_lead0_lvl1_15_12 = m.instance("i_fpu_cnt_lead0_lvl1_15_12", fpu_cnt_lead0_lvl1Module);
  i_fpu_cnt_lead0_lvl1_15_12.field("din").connect(i_fpu_cnt_lead0_lvl1_15_12_din);
  din_15_12_eq_0.connect(i_fpu_cnt_lead0_lvl1_15_12.field("din_3_0_eq_0"));
  din_15_14_eq_0.connect(i_fpu_cnt_lead0_lvl1_15_12.field("din_3_2_eq_0"));
  lead0_15_12_0.connect(i_fpu_cnt_lead0_lvl1_15_12.field("lead0_4b_0"));

  const i_fpu_cnt_lead0_lvl1_11_8 = m.instance("i_fpu_cnt_lead0_lvl1_11_8", fpu_cnt_lead0_lvl1Module);
  i_fpu_cnt_lead0_lvl1_11_8.field("din").connect(i_fpu_cnt_lead0_lvl1_11_8_din);
  din_11_8_eq_0.connect(i_fpu_cnt_lead0_lvl1_11_8.field("din_3_0_eq_0"));
  din_11_10_eq_0.connect(i_fpu_cnt_lead0_lvl1_11_8.field("din_3_2_eq_0"));
  lead0_11_8_0.connect(i_fpu_cnt_lead0_lvl1_11_8.field("lead0_4b_0"));

  const i_fpu_cnt_lead0_lvl1_7_4 = m.instance("i_fpu_cnt_lead0_lvl1_7_4", fpu_cnt_lead0_lvl1Module);
  i_fpu_cnt_lead0_lvl1_7_4.field("din").connect(i_fpu_cnt_lead0_lvl1_7_4_din);
  din_7_4_eq_0.connect(i_fpu_cnt_lead0_lvl1_7_4.field("din_3_0_eq_0"));
  din_7_6_eq_0.connect(i_fpu_cnt_lead0_lvl1_7_4.field("din_3_2_eq_0"));
  lead0_7_4_0.connect(i_fpu_cnt_lead0_lvl1_7_4.field("lead0_4b_0"));

  const i_fpu_cnt_lead0_lvl1_3_0 = m.instance("i_fpu_cnt_lead0_lvl1_3_0", fpu_cnt_lead0_lvl1Module);
  i_fpu_cnt_lead0_lvl1_3_0.field("din").connect(i_fpu_cnt_lead0_lvl1_3_0_din);
  din_3_0_eq_0.connect(i_fpu_cnt_lead0_lvl1_3_0.field("din_3_0_eq_0"));
  din_3_2_eq_0.connect(i_fpu_cnt_lead0_lvl1_3_0.field("din_3_2_eq_0"));
  lead0_3_0_0.connect(i_fpu_cnt_lead0_lvl1_3_0.field("lead0_4b_0"));

  const i_fpu_cnt_lead0_lvl2_63_56 = m.instance("i_fpu_cnt_lead0_lvl2_63_56", fpu_cnt_lead0_lvl2Module);
  i_fpu_cnt_lead0_lvl2_63_56.field("din_7_4_eq_0").connect(din_63_60_eq_0);
  i_fpu_cnt_lead0_lvl2_63_56.field("din_7_6_eq_0").connect(din_63_62_eq_0);
  i_fpu_cnt_lead0_lvl2_63_56.field("lead0_4b_0_hi").connect(lead0_63_60_0);
  i_fpu_cnt_lead0_lvl2_63_56.field("din_3_0_eq_0").connect(din_59_56_eq_0);
  i_fpu_cnt_lead0_lvl2_63_56.field("din_3_2_eq_0").connect(din_59_58_eq_0);
  i_fpu_cnt_lead0_lvl2_63_56.field("lead0_4b_0_lo").connect(lead0_59_56_0);
  din_63_56_eq_0.connect(i_fpu_cnt_lead0_lvl2_63_56.field("din_7_0_eq_0"));
  lead0_63_56_1.connect(i_fpu_cnt_lead0_lvl2_63_56.field("lead0_8b_1"));
  lead0_63_56_0.connect(i_fpu_cnt_lead0_lvl2_63_56.field("lead0_8b_0"));

  const i_fpu_cnt_lead0_lvl2_55_48 = m.instance("i_fpu_cnt_lead0_lvl2_55_48", fpu_cnt_lead0_lvl2Module);
  i_fpu_cnt_lead0_lvl2_55_48.field("din_7_4_eq_0").connect(din_55_52_eq_0);
  i_fpu_cnt_lead0_lvl2_55_48.field("din_7_6_eq_0").connect(din_55_54_eq_0);
  i_fpu_cnt_lead0_lvl2_55_48.field("lead0_4b_0_hi").connect(lead0_55_52_0);
  i_fpu_cnt_lead0_lvl2_55_48.field("din_3_0_eq_0").connect(din_51_48_eq_0);
  i_fpu_cnt_lead0_lvl2_55_48.field("din_3_2_eq_0").connect(din_51_50_eq_0);
  i_fpu_cnt_lead0_lvl2_55_48.field("lead0_4b_0_lo").connect(lead0_51_48_0);
  din_55_48_eq_0.connect(i_fpu_cnt_lead0_lvl2_55_48.field("din_7_0_eq_0"));
  lead0_55_48_1.connect(i_fpu_cnt_lead0_lvl2_55_48.field("lead0_8b_1"));
  lead0_55_48_0.connect(i_fpu_cnt_lead0_lvl2_55_48.field("lead0_8b_0"));

  const i_fpu_cnt_lead0_lvl2_47_40 = m.instance("i_fpu_cnt_lead0_lvl2_47_40", fpu_cnt_lead0_lvl2Module);
  i_fpu_cnt_lead0_lvl2_47_40.field("din_7_4_eq_0").connect(din_47_44_eq_0);
  i_fpu_cnt_lead0_lvl2_47_40.field("din_7_6_eq_0").connect(din_47_46_eq_0);
  i_fpu_cnt_lead0_lvl2_47_40.field("lead0_4b_0_hi").connect(lead0_47_44_0);
  i_fpu_cnt_lead0_lvl2_47_40.field("din_3_0_eq_0").connect(din_43_40_eq_0);
  i_fpu_cnt_lead0_lvl2_47_40.field("din_3_2_eq_0").connect(din_43_42_eq_0);
  i_fpu_cnt_lead0_lvl2_47_40.field("lead0_4b_0_lo").connect(lead0_43_40_0);
  din_47_40_eq_0.connect(i_fpu_cnt_lead0_lvl2_47_40.field("din_7_0_eq_0"));
  lead0_47_40_1.connect(i_fpu_cnt_lead0_lvl2_47_40.field("lead0_8b_1"));
  lead0_47_40_0.connect(i_fpu_cnt_lead0_lvl2_47_40.field("lead0_8b_0"));

  const i_fpu_cnt_lead0_lvl2_39_32 = m.instance("i_fpu_cnt_lead0_lvl2_39_32", fpu_cnt_lead0_lvl2Module);
  i_fpu_cnt_lead0_lvl2_39_32.field("din_7_4_eq_0").connect(din_39_36_eq_0);
  i_fpu_cnt_lead0_lvl2_39_32.field("din_7_6_eq_0").connect(din_39_38_eq_0);
  i_fpu_cnt_lead0_lvl2_39_32.field("lead0_4b_0_hi").connect(lead0_39_36_0);
  i_fpu_cnt_lead0_lvl2_39_32.field("din_3_0_eq_0").connect(din_35_32_eq_0);
  i_fpu_cnt_lead0_lvl2_39_32.field("din_3_2_eq_0").connect(din_35_34_eq_0);
  i_fpu_cnt_lead0_lvl2_39_32.field("lead0_4b_0_lo").connect(lead0_35_32_0);
  din_39_32_eq_0.connect(i_fpu_cnt_lead0_lvl2_39_32.field("din_7_0_eq_0"));
  lead0_39_32_1.connect(i_fpu_cnt_lead0_lvl2_39_32.field("lead0_8b_1"));
  lead0_39_32_0.connect(i_fpu_cnt_lead0_lvl2_39_32.field("lead0_8b_0"));

  const i_fpu_cnt_lead0_lvl2_31_24 = m.instance("i_fpu_cnt_lead0_lvl2_31_24", fpu_cnt_lead0_lvl2Module);
  i_fpu_cnt_lead0_lvl2_31_24.field("din_7_4_eq_0").connect(din_31_28_eq_0);
  i_fpu_cnt_lead0_lvl2_31_24.field("din_7_6_eq_0").connect(din_31_30_eq_0);
  i_fpu_cnt_lead0_lvl2_31_24.field("lead0_4b_0_hi").connect(lead0_31_28_0);
  i_fpu_cnt_lead0_lvl2_31_24.field("din_3_0_eq_0").connect(din_27_24_eq_0);
  i_fpu_cnt_lead0_lvl2_31_24.field("din_3_2_eq_0").connect(din_27_26_eq_0);
  i_fpu_cnt_lead0_lvl2_31_24.field("lead0_4b_0_lo").connect(lead0_27_24_0);
  din_31_24_eq_0.connect(i_fpu_cnt_lead0_lvl2_31_24.field("din_7_0_eq_0"));
  lead0_31_24_1.connect(i_fpu_cnt_lead0_lvl2_31_24.field("lead0_8b_1"));
  lead0_31_24_0.connect(i_fpu_cnt_lead0_lvl2_31_24.field("lead0_8b_0"));

  const i_fpu_cnt_lead0_lvl2_23_16 = m.instance("i_fpu_cnt_lead0_lvl2_23_16", fpu_cnt_lead0_lvl2Module);
  i_fpu_cnt_lead0_lvl2_23_16.field("din_7_4_eq_0").connect(din_23_20_eq_0);
  i_fpu_cnt_lead0_lvl2_23_16.field("din_7_6_eq_0").connect(din_23_22_eq_0);
  i_fpu_cnt_lead0_lvl2_23_16.field("lead0_4b_0_hi").connect(lead0_23_20_0);
  i_fpu_cnt_lead0_lvl2_23_16.field("din_3_0_eq_0").connect(din_19_16_eq_0);
  i_fpu_cnt_lead0_lvl2_23_16.field("din_3_2_eq_0").connect(din_19_18_eq_0);
  i_fpu_cnt_lead0_lvl2_23_16.field("lead0_4b_0_lo").connect(lead0_19_16_0);
  din_23_16_eq_0.connect(i_fpu_cnt_lead0_lvl2_23_16.field("din_7_0_eq_0"));
  lead0_23_16_1.connect(i_fpu_cnt_lead0_lvl2_23_16.field("lead0_8b_1"));
  lead0_23_16_0.connect(i_fpu_cnt_lead0_lvl2_23_16.field("lead0_8b_0"));

  const i_fpu_cnt_lead0_lvl2_15_8 = m.instance("i_fpu_cnt_lead0_lvl2_15_8", fpu_cnt_lead0_lvl2Module);
  i_fpu_cnt_lead0_lvl2_15_8.field("din_7_4_eq_0").connect(din_15_12_eq_0);
  i_fpu_cnt_lead0_lvl2_15_8.field("din_7_6_eq_0").connect(din_15_14_eq_0);
  i_fpu_cnt_lead0_lvl2_15_8.field("lead0_4b_0_hi").connect(lead0_15_12_0);
  i_fpu_cnt_lead0_lvl2_15_8.field("din_3_0_eq_0").connect(din_11_8_eq_0);
  i_fpu_cnt_lead0_lvl2_15_8.field("din_3_2_eq_0").connect(din_11_10_eq_0);
  i_fpu_cnt_lead0_lvl2_15_8.field("lead0_4b_0_lo").connect(lead0_11_8_0);
  din_15_8_eq_0.connect(i_fpu_cnt_lead0_lvl2_15_8.field("din_7_0_eq_0"));
  lead0_15_8_1.connect(i_fpu_cnt_lead0_lvl2_15_8.field("lead0_8b_1"));
  lead0_15_8_0.connect(i_fpu_cnt_lead0_lvl2_15_8.field("lead0_8b_0"));

  const i_fpu_cnt_lead0_lvl2_7_0 = m.instance("i_fpu_cnt_lead0_lvl2_7_0", fpu_cnt_lead0_lvl2Module);
  i_fpu_cnt_lead0_lvl2_7_0.field("din_7_4_eq_0").connect(din_7_4_eq_0);
  i_fpu_cnt_lead0_lvl2_7_0.field("din_7_6_eq_0").connect(din_7_6_eq_0);
  i_fpu_cnt_lead0_lvl2_7_0.field("lead0_4b_0_hi").connect(lead0_7_4_0);
  i_fpu_cnt_lead0_lvl2_7_0.field("din_3_0_eq_0").connect(din_3_0_eq_0);
  i_fpu_cnt_lead0_lvl2_7_0.field("din_3_2_eq_0").connect(din_3_2_eq_0);
  i_fpu_cnt_lead0_lvl2_7_0.field("lead0_4b_0_lo").connect(lead0_3_0_0);
  din_7_0_eq_0.connect(i_fpu_cnt_lead0_lvl2_7_0.field("din_7_0_eq_0"));
  lead0_7_0_1.connect(i_fpu_cnt_lead0_lvl2_7_0.field("lead0_8b_1"));
  lead0_7_0_0.connect(i_fpu_cnt_lead0_lvl2_7_0.field("lead0_8b_0"));

  const i_fpu_cnt_lead0_lvl3_63_48 = m.instance("i_fpu_cnt_lead0_lvl3_63_48", fpu_cnt_lead0_lvl3Module);
  i_fpu_cnt_lead0_lvl3_63_48.field("din_15_8_eq_0").connect(din_63_56_eq_0);
  i_fpu_cnt_lead0_lvl3_63_48.field("din_15_12_eq_0").connect(din_63_60_eq_0);
  i_fpu_cnt_lead0_lvl3_63_48.field("lead0_8b_1_hi").connect(lead0_63_56_1);
  i_fpu_cnt_lead0_lvl3_63_48.field("lead0_8b_0_hi").connect(lead0_63_56_0);
  i_fpu_cnt_lead0_lvl3_63_48.field("din_7_0_eq_0").connect(din_55_48_eq_0);
  i_fpu_cnt_lead0_lvl3_63_48.field("din_7_4_eq_0").connect(din_55_52_eq_0);
  i_fpu_cnt_lead0_lvl3_63_48.field("lead0_8b_1_lo").connect(lead0_55_48_1);
  i_fpu_cnt_lead0_lvl3_63_48.field("lead0_8b_0_lo").connect(lead0_55_48_0);
  din_63_48_eq_0.connect(i_fpu_cnt_lead0_lvl3_63_48.field("din_15_0_eq_0"));
  lead0_63_48_2.connect(i_fpu_cnt_lead0_lvl3_63_48.field("lead0_16b_2"));
  lead0_63_48_1.connect(i_fpu_cnt_lead0_lvl3_63_48.field("lead0_16b_1"));
  lead0_63_48_0.connect(i_fpu_cnt_lead0_lvl3_63_48.field("lead0_16b_0"));

  const i_fpu_cnt_lead0_lvl3_47_32 = m.instance("i_fpu_cnt_lead0_lvl3_47_32", fpu_cnt_lead0_lvl3Module);
  i_fpu_cnt_lead0_lvl3_47_32.field("din_15_8_eq_0").connect(din_47_40_eq_0);
  i_fpu_cnt_lead0_lvl3_47_32.field("din_15_12_eq_0").connect(din_47_44_eq_0);
  i_fpu_cnt_lead0_lvl3_47_32.field("lead0_8b_1_hi").connect(lead0_47_40_1);
  i_fpu_cnt_lead0_lvl3_47_32.field("lead0_8b_0_hi").connect(lead0_47_40_0);
  i_fpu_cnt_lead0_lvl3_47_32.field("din_7_0_eq_0").connect(din_39_32_eq_0);
  i_fpu_cnt_lead0_lvl3_47_32.field("din_7_4_eq_0").connect(din_39_36_eq_0);
  i_fpu_cnt_lead0_lvl3_47_32.field("lead0_8b_1_lo").connect(lead0_39_32_1);
  i_fpu_cnt_lead0_lvl3_47_32.field("lead0_8b_0_lo").connect(lead0_39_32_0);
  din_47_32_eq_0.connect(i_fpu_cnt_lead0_lvl3_47_32.field("din_15_0_eq_0"));
  lead0_47_32_2.connect(i_fpu_cnt_lead0_lvl3_47_32.field("lead0_16b_2"));
  lead0_47_32_1.connect(i_fpu_cnt_lead0_lvl3_47_32.field("lead0_16b_1"));
  lead0_47_32_0.connect(i_fpu_cnt_lead0_lvl3_47_32.field("lead0_16b_0"));

  const i_fpu_cnt_lead0_lvl3_31_16 = m.instance("i_fpu_cnt_lead0_lvl3_31_16", fpu_cnt_lead0_lvl3Module);
  i_fpu_cnt_lead0_lvl3_31_16.field("din_15_8_eq_0").connect(din_31_24_eq_0);
  i_fpu_cnt_lead0_lvl3_31_16.field("din_15_12_eq_0").connect(din_31_28_eq_0);
  i_fpu_cnt_lead0_lvl3_31_16.field("lead0_8b_1_hi").connect(lead0_31_24_1);
  i_fpu_cnt_lead0_lvl3_31_16.field("lead0_8b_0_hi").connect(lead0_31_24_0);
  i_fpu_cnt_lead0_lvl3_31_16.field("din_7_0_eq_0").connect(din_23_16_eq_0);
  i_fpu_cnt_lead0_lvl3_31_16.field("din_7_4_eq_0").connect(din_23_20_eq_0);
  i_fpu_cnt_lead0_lvl3_31_16.field("lead0_8b_1_lo").connect(lead0_23_16_1);
  i_fpu_cnt_lead0_lvl3_31_16.field("lead0_8b_0_lo").connect(lead0_23_16_0);
  din_31_16_eq_0.connect(i_fpu_cnt_lead0_lvl3_31_16.field("din_15_0_eq_0"));
  lead0_31_16_2.connect(i_fpu_cnt_lead0_lvl3_31_16.field("lead0_16b_2"));
  lead0_31_16_1.connect(i_fpu_cnt_lead0_lvl3_31_16.field("lead0_16b_1"));
  lead0_31_16_0.connect(i_fpu_cnt_lead0_lvl3_31_16.field("lead0_16b_0"));

  const i_fpu_cnt_lead0_lvl3_15_0 = m.instance("i_fpu_cnt_lead0_lvl3_15_0", fpu_cnt_lead0_lvl3Module);
  i_fpu_cnt_lead0_lvl3_15_0.field("din_15_8_eq_0").connect(din_15_8_eq_0);
  i_fpu_cnt_lead0_lvl3_15_0.field("din_15_12_eq_0").connect(din_15_12_eq_0);
  i_fpu_cnt_lead0_lvl3_15_0.field("lead0_8b_1_hi").connect(lead0_15_8_1);
  i_fpu_cnt_lead0_lvl3_15_0.field("lead0_8b_0_hi").connect(lead0_15_8_0);
  i_fpu_cnt_lead0_lvl3_15_0.field("din_7_0_eq_0").connect(din_7_0_eq_0);
  i_fpu_cnt_lead0_lvl3_15_0.field("din_7_4_eq_0").connect(din_7_4_eq_0);
  i_fpu_cnt_lead0_lvl3_15_0.field("lead0_8b_1_lo").connect(lead0_7_0_1);
  i_fpu_cnt_lead0_lvl3_15_0.field("lead0_8b_0_lo").connect(lead0_7_0_0);
  din_15_0_eq_0.connect(i_fpu_cnt_lead0_lvl3_15_0.field("din_15_0_eq_0"));
  lead0_15_0_2.connect(i_fpu_cnt_lead0_lvl3_15_0.field("lead0_16b_2"));
  lead0_15_0_1.connect(i_fpu_cnt_lead0_lvl3_15_0.field("lead0_16b_1"));
  lead0_15_0_0.connect(i_fpu_cnt_lead0_lvl3_15_0.field("lead0_16b_0"));

  const i_fpu_cnt_lead0_lvl4_63_32 = m.instance("i_fpu_cnt_lead0_lvl4_63_32", fpu_cnt_lead0_lvl4Module);
  i_fpu_cnt_lead0_lvl4_63_32.field("din_31_16_eq_0").connect(din_63_48_eq_0);
  i_fpu_cnt_lead0_lvl4_63_32.field("din_31_24_eq_0").connect(din_63_56_eq_0);
  i_fpu_cnt_lead0_lvl4_63_32.field("lead0_16b_2_hi").connect(lead0_63_48_2);
  i_fpu_cnt_lead0_lvl4_63_32.field("lead0_16b_1_hi").connect(lead0_63_48_1);
  i_fpu_cnt_lead0_lvl4_63_32.field("lead0_16b_0_hi").connect(lead0_63_48_0);
  i_fpu_cnt_lead0_lvl4_63_32.field("din_15_0_eq_0").connect(din_47_32_eq_0);
  i_fpu_cnt_lead0_lvl4_63_32.field("din_15_8_eq_0").connect(din_47_40_eq_0);
  i_fpu_cnt_lead0_lvl4_63_32.field("lead0_16b_2_lo").connect(lead0_47_32_2);
  i_fpu_cnt_lead0_lvl4_63_32.field("lead0_16b_1_lo").connect(lead0_47_32_1);
  i_fpu_cnt_lead0_lvl4_63_32.field("lead0_16b_0_lo").connect(lead0_47_32_0);
  din_63_32_eq_0.connect(i_fpu_cnt_lead0_lvl4_63_32.field("din_31_0_eq_0"));
  lead0_63_32_3.connect(i_fpu_cnt_lead0_lvl4_63_32.field("lead0_32b_3"));
  lead0_63_32_2.connect(i_fpu_cnt_lead0_lvl4_63_32.field("lead0_32b_2"));
  lead0_63_32_1.connect(i_fpu_cnt_lead0_lvl4_63_32.field("lead0_32b_1"));
  lead0_63_32_0.connect(i_fpu_cnt_lead0_lvl4_63_32.field("lead0_32b_0"));

  const i_fpu_cnt_lead0_lvl4_31_0 = m.instance("i_fpu_cnt_lead0_lvl4_31_0", fpu_cnt_lead0_lvl4Module);
  i_fpu_cnt_lead0_lvl4_31_0.field("din_31_16_eq_0").connect(din_31_16_eq_0);
  i_fpu_cnt_lead0_lvl4_31_0.field("din_31_24_eq_0").connect(din_31_24_eq_0);
  i_fpu_cnt_lead0_lvl4_31_0.field("lead0_16b_2_hi").connect(lead0_31_16_2);
  i_fpu_cnt_lead0_lvl4_31_0.field("lead0_16b_1_hi").connect(lead0_31_16_1);
  i_fpu_cnt_lead0_lvl4_31_0.field("lead0_16b_0_hi").connect(lead0_31_16_0);
  i_fpu_cnt_lead0_lvl4_31_0.field("din_15_0_eq_0").connect(din_15_0_eq_0);
  i_fpu_cnt_lead0_lvl4_31_0.field("din_15_8_eq_0").connect(din_15_8_eq_0);
  i_fpu_cnt_lead0_lvl4_31_0.field("lead0_16b_2_lo").connect(lead0_15_0_2);
  i_fpu_cnt_lead0_lvl4_31_0.field("lead0_16b_1_lo").connect(lead0_15_0_1);
  i_fpu_cnt_lead0_lvl4_31_0.field("lead0_16b_0_lo").connect(lead0_15_0_0);
  din_31_0_eq_0.connect(i_fpu_cnt_lead0_lvl4_31_0.field("din_31_0_eq_0"));
  lead0_31_0_3.connect(i_fpu_cnt_lead0_lvl4_31_0.field("lead0_32b_3"));
  lead0_31_0_2.connect(i_fpu_cnt_lead0_lvl4_31_0.field("lead0_32b_2"));
  lead0_31_0_1.connect(i_fpu_cnt_lead0_lvl4_31_0.field("lead0_32b_1"));
  lead0_31_0_0.connect(i_fpu_cnt_lead0_lvl4_31_0.field("lead0_32b_0"));

  m.at(source, 490, () => lead0_6.connect(din_63_32_eq_0.and(din_31_0_eq_0)));
  const lead0_5_part = lead0_6.not();
  m.at(source, 492, () => lead0_5.connect(lead0_5_part.and(din_63_32_eq_0)));
  const lead0_4_part = din_63_32_eq_0.not();
  m.at(source, 494, () => lead0_4.connect(lead0_4_part.and(din_63_48_eq_0).or(din_63_32_eq_0.and(din_31_16_eq_0).and(lead0_5_part))));
  m.at(source, 497, () => lead0_3.connect(lead0_4_part.and(lead0_63_32_3).or(din_63_32_eq_0.and(lead0_31_0_3).and(lead0_5_part))));
  m.at(source, 500, () => lead0_2.connect(lead0_4_part.and(lead0_63_32_2).or(din_63_32_eq_0.and(lead0_31_0_2).and(lead0_5_part))));
  m.at(source, 503, () => lead0_1.connect(lead0_4_part.and(lead0_63_32_1).or(din_63_32_eq_0.and(lead0_31_0_1).and(lead0_5_part))));
  m.at(source, 506, () => lead0_0.connect(lead0_4_part.and(lead0_63_32_0).or(din_63_32_eq_0.and(lead0_31_0_0).and(lead0_5_part))));
  m.at(source, 509, () => lead0.connect(m.cat(lead0_5, lead0_4, lead0_3, lead0_2, lead0_1, lead0_0)));
  i_fpu_cnt_lead0_lvl1_63_60_din.connect(din.bits(63, 60));
  i_fpu_cnt_lead0_lvl1_59_56_din.connect(din.bits(59, 56));
  i_fpu_cnt_lead0_lvl1_55_52_din.connect(din.bits(55, 52));
  i_fpu_cnt_lead0_lvl1_51_48_din.connect(din.bits(51, 48));
  i_fpu_cnt_lead0_lvl1_47_44_din.connect(din.bits(47, 44));
  i_fpu_cnt_lead0_lvl1_43_40_din.connect(din.bits(43, 40));
  i_fpu_cnt_lead0_lvl1_39_36_din.connect(din.bits(39, 36));
  i_fpu_cnt_lead0_lvl1_35_32_din.connect(din.bits(35, 32));
  i_fpu_cnt_lead0_lvl1_31_28_din.connect(din.bits(31, 28));
  i_fpu_cnt_lead0_lvl1_27_24_din.connect(din.bits(27, 24));
  i_fpu_cnt_lead0_lvl1_23_20_din.connect(din.bits(23, 20));
  i_fpu_cnt_lead0_lvl1_19_16_din.connect(din.bits(19, 16));
  i_fpu_cnt_lead0_lvl1_15_12_din.connect(din.bits(15, 12));
  i_fpu_cnt_lead0_lvl1_11_8_din.connect(din.bits(11, 8));
  i_fpu_cnt_lead0_lvl1_7_4_din.connect(din.bits(7, 4));
  i_fpu_cnt_lead0_lvl1_3_0_din.connect(din.bits(3, 0));
}));
