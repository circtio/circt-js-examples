// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: bw_r_rf16x160.v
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
// T1-common/srams/bw_r_rf16x160.v:31 (fixed configuration)
import { defineModule } from '@circt/circt';
import bw_r_rf16x2Module from './bw_r_rf16x2.mjs';

const source = "T1-common/srams/bw_r_rf16x160.v";
export default defineModule("bw_r_rf16x160", m => m.at(source, 31, () => {
  const dout = m.output("dout", 160);
  const so_w = m.output("so_w", 1);
  const so_r = m.output("so_r", 1);
  const din = m.input("din", 160);
  const rd_adr = m.input("rd_adr", 4);
  const wr_adr = m.input("wr_adr", 4);
  const read_en = m.input("read_en", 1);
  const wr_en = m.input("wr_en", 1);
  const rst_tri_en = m.input("rst_tri_en", 1);
  const word_wen = m.input("word_wen", 4);
  const byte_wen = m.input("byte_wen", 20);
  const rd_clk = m.input("rd_clk", 1);
  const wr_clk = m.input("wr_clk", 1);
  const se = m.input("se", 1);
  const si_r = m.input("si_r", 1);
  const si_w = m.input("si_w", 1);
  const reset_l = m.input("reset_l", 1);
  const sehold = m.input("sehold", 1);

  const wrdata_d1 = m.wire("wrdata_d1", 160);
  const rdptr_d1 = m.wire("rdptr_d1", 4);
  const wrptr_d1 = m.wire("wrptr_d1", 4);
  const ren_d1 = m.wire("ren_d1", 1);
  const wr_en_d1 = m.wire("wr_en_d1", 1);
  const word_wen_d1 = m.wire("word_wen_d1", 4);
  const word_wen_d2 = m.wire("word_wen_d2", 4);
  const byte_wen_d1 = m.wire("byte_wen_d1", 20);
  const rst_tri_en_d1 = m.wire("rst_tri_en_d1", 1);
  const arr0_wen = m.wire("arr0_wen", 1);
  const arr0_wr_data = m.wire("arr0_wr_data", 8);
  const arr0_rd_data = m.wire("arr0_rd_data", 8);
  const arr1_wen = m.wire("arr1_wen", 1);
  const arr1_wr_data = m.wire("arr1_wr_data", 8);
  const arr1_rd_data = m.wire("arr1_rd_data", 8);
  const arr2_wen = m.wire("arr2_wen", 1);
  const arr2_wr_data = m.wire("arr2_wr_data", 8);
  const arr2_rd_data = m.wire("arr2_rd_data", 8);
  const arr3_wen = m.wire("arr3_wen", 1);
  const arr3_wr_data = m.wire("arr3_wr_data", 8);
  const arr3_rd_data = m.wire("arr3_rd_data", 8);
  const arr4_wen = m.wire("arr4_wen", 1);
  const arr4_wr_data = m.wire("arr4_wr_data", 8);
  const arr4_rd_data = m.wire("arr4_rd_data", 8);
  const arr5_wen = m.wire("arr5_wen", 1);
  const arr5_wr_data = m.wire("arr5_wr_data", 8);
  const arr5_rd_data = m.wire("arr5_rd_data", 8);
  const arr6_wen = m.wire("arr6_wen", 1);
  const arr6_wr_data = m.wire("arr6_wr_data", 8);
  const arr6_rd_data = m.wire("arr6_rd_data", 8);
  const arr7_wen = m.wire("arr7_wen", 1);
  const arr7_wr_data = m.wire("arr7_wr_data", 8);
  const arr7_rd_data = m.wire("arr7_rd_data", 8);
  const arr8_wen = m.wire("arr8_wen", 1);
  const arr8_wr_data = m.wire("arr8_wr_data", 8);
  const arr8_rd_data = m.wire("arr8_rd_data", 8);
  const arr9_wen = m.wire("arr9_wen", 1);
  const arr9_wr_data = m.wire("arr9_wr_data", 8);
  const arr9_rd_data = m.wire("arr9_rd_data", 8);
  const arr10_wen = m.wire("arr10_wen", 1);
  const arr10_wr_data = m.wire("arr10_wr_data", 8);
  const arr10_rd_data = m.wire("arr10_rd_data", 8);
  const arr11_wen = m.wire("arr11_wen", 1);
  const arr11_wr_data = m.wire("arr11_wr_data", 8);
  const arr11_rd_data = m.wire("arr11_rd_data", 8);
  const arr12_wen = m.wire("arr12_wen", 1);
  const arr12_wr_data = m.wire("arr12_wr_data", 8);
  const arr12_rd_data = m.wire("arr12_rd_data", 8);
  const arr13_wen = m.wire("arr13_wen", 1);
  const arr13_wr_data = m.wire("arr13_wr_data", 8);
  const arr13_rd_data = m.wire("arr13_rd_data", 8);
  const arr14_wen = m.wire("arr14_wen", 1);
  const arr14_wr_data = m.wire("arr14_wr_data", 8);
  const arr14_rd_data = m.wire("arr14_rd_data", 8);
  const arr15_wen = m.wire("arr15_wen", 1);
  const arr15_wr_data = m.wire("arr15_wr_data", 8);
  const arr15_rd_data = m.wire("arr15_rd_data", 8);
  const arr16_wen = m.wire("arr16_wen", 1);
  const arr16_wr_data = m.wire("arr16_wr_data", 8);
  const arr16_rd_data = m.wire("arr16_rd_data", 8);
  const arr17_wen = m.wire("arr17_wen", 1);
  const arr17_wr_data = m.wire("arr17_wr_data", 8);
  const arr17_rd_data = m.wire("arr17_rd_data", 8);
  const arr18_wen = m.wire("arr18_wen", 1);
  const arr18_wr_data = m.wire("arr18_wr_data", 8);
  const arr18_rd_data = m.wire("arr18_rd_data", 8);
  const arr19_wen = m.wire("arr19_wen", 1);
  const arr19_wr_data = m.wire("arr19_wr_data", 8);
  const arr19_rd_data = m.wire("arr19_rd_data", 8);

  const arr0 = m.instance("arr0", bw_r_rf16x2Module);
  arr0.field("word_wen").connect(word_wen_d2);
  arr0.field("wen").connect(arr0_wen);
  arr0.field("ren").connect(ren_d1);
  arr0.field("wr_addr").connect(wrptr_d1);
  arr0.field("rd_addr").connect(rdptr_d1);
  arr0.field("wr_data").connect(arr0_wr_data);
  arr0_rd_data.connect(arr0.field("rd_data"));
  arr0.field("clk").connect(wr_clk);
  arr0.field("rd_clk").connect(rd_clk);
  arr0.field("reset_l").connect(reset_l);

  const arr1 = m.instance("arr1", bw_r_rf16x2Module);
  arr1.field("word_wen").connect(word_wen_d2);
  arr1.field("wen").connect(arr1_wen);
  arr1.field("ren").connect(ren_d1);
  arr1.field("wr_addr").connect(wrptr_d1);
  arr1.field("rd_addr").connect(rdptr_d1);
  arr1.field("wr_data").connect(arr1_wr_data);
  arr1_rd_data.connect(arr1.field("rd_data"));
  arr1.field("clk").connect(wr_clk);
  arr1.field("rd_clk").connect(rd_clk);
  arr1.field("reset_l").connect(reset_l);

  const arr2 = m.instance("arr2", bw_r_rf16x2Module);
  arr2.field("word_wen").connect(word_wen_d2);
  arr2.field("wen").connect(arr2_wen);
  arr2.field("ren").connect(ren_d1);
  arr2.field("wr_addr").connect(wrptr_d1);
  arr2.field("rd_addr").connect(rdptr_d1);
  arr2.field("wr_data").connect(arr2_wr_data);
  arr2_rd_data.connect(arr2.field("rd_data"));
  arr2.field("clk").connect(wr_clk);
  arr2.field("rd_clk").connect(rd_clk);
  arr2.field("reset_l").connect(reset_l);

  const arr3 = m.instance("arr3", bw_r_rf16x2Module);
  arr3.field("word_wen").connect(word_wen_d2);
  arr3.field("wen").connect(arr3_wen);
  arr3.field("ren").connect(ren_d1);
  arr3.field("wr_addr").connect(wrptr_d1);
  arr3.field("rd_addr").connect(rdptr_d1);
  arr3.field("wr_data").connect(arr3_wr_data);
  arr3_rd_data.connect(arr3.field("rd_data"));
  arr3.field("clk").connect(wr_clk);
  arr3.field("rd_clk").connect(rd_clk);
  arr3.field("reset_l").connect(reset_l);

  const arr4 = m.instance("arr4", bw_r_rf16x2Module);
  arr4.field("word_wen").connect(word_wen_d2);
  arr4.field("wen").connect(arr4_wen);
  arr4.field("ren").connect(ren_d1);
  arr4.field("wr_addr").connect(wrptr_d1);
  arr4.field("rd_addr").connect(rdptr_d1);
  arr4.field("wr_data").connect(arr4_wr_data);
  arr4_rd_data.connect(arr4.field("rd_data"));
  arr4.field("clk").connect(wr_clk);
  arr4.field("rd_clk").connect(rd_clk);
  arr4.field("reset_l").connect(reset_l);

  const arr5 = m.instance("arr5", bw_r_rf16x2Module);
  arr5.field("word_wen").connect(word_wen_d2);
  arr5.field("wen").connect(arr5_wen);
  arr5.field("ren").connect(ren_d1);
  arr5.field("wr_addr").connect(wrptr_d1);
  arr5.field("rd_addr").connect(rdptr_d1);
  arr5.field("wr_data").connect(arr5_wr_data);
  arr5_rd_data.connect(arr5.field("rd_data"));
  arr5.field("clk").connect(wr_clk);
  arr5.field("rd_clk").connect(rd_clk);
  arr5.field("reset_l").connect(reset_l);

  const arr6 = m.instance("arr6", bw_r_rf16x2Module);
  arr6.field("word_wen").connect(word_wen_d2);
  arr6.field("wen").connect(arr6_wen);
  arr6.field("ren").connect(ren_d1);
  arr6.field("wr_addr").connect(wrptr_d1);
  arr6.field("rd_addr").connect(rdptr_d1);
  arr6.field("wr_data").connect(arr6_wr_data);
  arr6_rd_data.connect(arr6.field("rd_data"));
  arr6.field("clk").connect(wr_clk);
  arr6.field("rd_clk").connect(rd_clk);
  arr6.field("reset_l").connect(reset_l);

  const arr7 = m.instance("arr7", bw_r_rf16x2Module);
  arr7.field("word_wen").connect(word_wen_d2);
  arr7.field("wen").connect(arr7_wen);
  arr7.field("ren").connect(ren_d1);
  arr7.field("wr_addr").connect(wrptr_d1);
  arr7.field("rd_addr").connect(rdptr_d1);
  arr7.field("wr_data").connect(arr7_wr_data);
  arr7_rd_data.connect(arr7.field("rd_data"));
  arr7.field("clk").connect(wr_clk);
  arr7.field("rd_clk").connect(rd_clk);
  arr7.field("reset_l").connect(reset_l);

  const arr8 = m.instance("arr8", bw_r_rf16x2Module);
  arr8.field("word_wen").connect(word_wen_d2);
  arr8.field("wen").connect(arr8_wen);
  arr8.field("ren").connect(ren_d1);
  arr8.field("wr_addr").connect(wrptr_d1);
  arr8.field("rd_addr").connect(rdptr_d1);
  arr8.field("wr_data").connect(arr8_wr_data);
  arr8_rd_data.connect(arr8.field("rd_data"));
  arr8.field("clk").connect(wr_clk);
  arr8.field("rd_clk").connect(rd_clk);
  arr8.field("reset_l").connect(reset_l);

  const arr9 = m.instance("arr9", bw_r_rf16x2Module);
  arr9.field("word_wen").connect(word_wen_d2);
  arr9.field("wen").connect(arr9_wen);
  arr9.field("ren").connect(ren_d1);
  arr9.field("wr_addr").connect(wrptr_d1);
  arr9.field("rd_addr").connect(rdptr_d1);
  arr9.field("wr_data").connect(arr9_wr_data);
  arr9_rd_data.connect(arr9.field("rd_data"));
  arr9.field("clk").connect(wr_clk);
  arr9.field("rd_clk").connect(rd_clk);
  arr9.field("reset_l").connect(reset_l);

  const arr10 = m.instance("arr10", bw_r_rf16x2Module);
  arr10.field("word_wen").connect(word_wen_d2);
  arr10.field("wen").connect(arr10_wen);
  arr10.field("ren").connect(ren_d1);
  arr10.field("wr_addr").connect(wrptr_d1);
  arr10.field("rd_addr").connect(rdptr_d1);
  arr10.field("wr_data").connect(arr10_wr_data);
  arr10_rd_data.connect(arr10.field("rd_data"));
  arr10.field("clk").connect(wr_clk);
  arr10.field("rd_clk").connect(rd_clk);
  arr10.field("reset_l").connect(reset_l);

  const arr11 = m.instance("arr11", bw_r_rf16x2Module);
  arr11.field("word_wen").connect(word_wen_d2);
  arr11.field("wen").connect(arr11_wen);
  arr11.field("ren").connect(ren_d1);
  arr11.field("wr_addr").connect(wrptr_d1);
  arr11.field("rd_addr").connect(rdptr_d1);
  arr11.field("wr_data").connect(arr11_wr_data);
  arr11_rd_data.connect(arr11.field("rd_data"));
  arr11.field("clk").connect(wr_clk);
  arr11.field("rd_clk").connect(rd_clk);
  arr11.field("reset_l").connect(reset_l);

  const arr12 = m.instance("arr12", bw_r_rf16x2Module);
  arr12.field("word_wen").connect(word_wen_d2);
  arr12.field("wen").connect(arr12_wen);
  arr12.field("ren").connect(ren_d1);
  arr12.field("wr_addr").connect(wrptr_d1);
  arr12.field("rd_addr").connect(rdptr_d1);
  arr12.field("wr_data").connect(arr12_wr_data);
  arr12_rd_data.connect(arr12.field("rd_data"));
  arr12.field("clk").connect(wr_clk);
  arr12.field("rd_clk").connect(rd_clk);
  arr12.field("reset_l").connect(reset_l);

  const arr13 = m.instance("arr13", bw_r_rf16x2Module);
  arr13.field("word_wen").connect(word_wen_d2);
  arr13.field("wen").connect(arr13_wen);
  arr13.field("ren").connect(ren_d1);
  arr13.field("wr_addr").connect(wrptr_d1);
  arr13.field("rd_addr").connect(rdptr_d1);
  arr13.field("wr_data").connect(arr13_wr_data);
  arr13_rd_data.connect(arr13.field("rd_data"));
  arr13.field("clk").connect(wr_clk);
  arr13.field("rd_clk").connect(rd_clk);
  arr13.field("reset_l").connect(reset_l);

  const arr14 = m.instance("arr14", bw_r_rf16x2Module);
  arr14.field("word_wen").connect(word_wen_d2);
  arr14.field("wen").connect(arr14_wen);
  arr14.field("ren").connect(ren_d1);
  arr14.field("wr_addr").connect(wrptr_d1);
  arr14.field("rd_addr").connect(rdptr_d1);
  arr14.field("wr_data").connect(arr14_wr_data);
  arr14_rd_data.connect(arr14.field("rd_data"));
  arr14.field("clk").connect(wr_clk);
  arr14.field("rd_clk").connect(rd_clk);
  arr14.field("reset_l").connect(reset_l);

  const arr15 = m.instance("arr15", bw_r_rf16x2Module);
  arr15.field("word_wen").connect(word_wen_d2);
  arr15.field("wen").connect(arr15_wen);
  arr15.field("ren").connect(ren_d1);
  arr15.field("wr_addr").connect(wrptr_d1);
  arr15.field("rd_addr").connect(rdptr_d1);
  arr15.field("wr_data").connect(arr15_wr_data);
  arr15_rd_data.connect(arr15.field("rd_data"));
  arr15.field("clk").connect(wr_clk);
  arr15.field("rd_clk").connect(rd_clk);
  arr15.field("reset_l").connect(reset_l);

  const arr16 = m.instance("arr16", bw_r_rf16x2Module);
  arr16.field("word_wen").connect(word_wen_d2);
  arr16.field("wen").connect(arr16_wen);
  arr16.field("ren").connect(ren_d1);
  arr16.field("wr_addr").connect(wrptr_d1);
  arr16.field("rd_addr").connect(rdptr_d1);
  arr16.field("wr_data").connect(arr16_wr_data);
  arr16_rd_data.connect(arr16.field("rd_data"));
  arr16.field("clk").connect(wr_clk);
  arr16.field("rd_clk").connect(rd_clk);
  arr16.field("reset_l").connect(reset_l);

  const arr17 = m.instance("arr17", bw_r_rf16x2Module);
  arr17.field("word_wen").connect(word_wen_d2);
  arr17.field("wen").connect(arr17_wen);
  arr17.field("ren").connect(ren_d1);
  arr17.field("wr_addr").connect(wrptr_d1);
  arr17.field("rd_addr").connect(rdptr_d1);
  arr17.field("wr_data").connect(arr17_wr_data);
  arr17_rd_data.connect(arr17.field("rd_data"));
  arr17.field("clk").connect(wr_clk);
  arr17.field("rd_clk").connect(rd_clk);
  arr17.field("reset_l").connect(reset_l);

  const arr18 = m.instance("arr18", bw_r_rf16x2Module);
  arr18.field("word_wen").connect(word_wen_d2);
  arr18.field("wen").connect(arr18_wen);
  arr18.field("ren").connect(ren_d1);
  arr18.field("wr_addr").connect(wrptr_d1);
  arr18.field("rd_addr").connect(rdptr_d1);
  arr18.field("wr_data").connect(arr18_wr_data);
  arr18_rd_data.connect(arr18.field("rd_data"));
  arr18.field("clk").connect(wr_clk);
  arr18.field("rd_clk").connect(rd_clk);
  arr18.field("reset_l").connect(reset_l);

  const arr19 = m.instance("arr19", bw_r_rf16x2Module);
  arr19.field("word_wen").connect(word_wen_d2);
  arr19.field("wen").connect(arr19_wen);
  arr19.field("ren").connect(ren_d1);
  arr19.field("wr_addr").connect(wrptr_d1);
  arr19.field("rd_addr").connect(rdptr_d1);
  arr19.field("wr_data").connect(arr19_wr_data);
  arr19_rd_data.connect(arr19.field("rd_data"));
  arr19.field("clk").connect(wr_clk);
  arr19.field("rd_clk").connect(rd_clk);
  arr19.field("reset_l").connect(reset_l);

  arr0_wen.connect(byte_wen_d1.bits(0));
  arr0_wr_data.connect(wrdata_d1.bits(7, 0));
  arr1_wen.connect(byte_wen_d1.bits(1));
  arr1_wr_data.connect(wrdata_d1.bits(15, 8));
  arr2_wen.connect(byte_wen_d1.bits(2));
  arr2_wr_data.connect(wrdata_d1.bits(23, 16));
  arr3_wen.connect(byte_wen_d1.bits(3));
  arr3_wr_data.connect(wrdata_d1.bits(31, 24));
  arr4_wen.connect(byte_wen_d1.bits(4));
  arr4_wr_data.connect(wrdata_d1.bits(39, 32));
  arr5_wen.connect(byte_wen_d1.bits(5));
  arr5_wr_data.connect(wrdata_d1.bits(47, 40));
  arr6_wen.connect(byte_wen_d1.bits(6));
  arr6_wr_data.connect(wrdata_d1.bits(55, 48));
  arr7_wen.connect(byte_wen_d1.bits(7));
  arr7_wr_data.connect(wrdata_d1.bits(63, 56));
  arr8_wen.connect(byte_wen_d1.bits(8));
  arr8_wr_data.connect(wrdata_d1.bits(71, 64));
  arr9_wen.connect(byte_wen_d1.bits(9));
  arr9_wr_data.connect(wrdata_d1.bits(79, 72));
  arr10_wen.connect(byte_wen_d1.bits(10));
  arr10_wr_data.connect(wrdata_d1.bits(87, 80));
  arr11_wen.connect(byte_wen_d1.bits(11));
  arr11_wr_data.connect(wrdata_d1.bits(95, 88));
  arr12_wen.connect(byte_wen_d1.bits(12));
  arr12_wr_data.connect(wrdata_d1.bits(103, 96));
  arr13_wen.connect(byte_wen_d1.bits(13));
  arr13_wr_data.connect(wrdata_d1.bits(111, 104));
  arr14_wen.connect(byte_wen_d1.bits(14));
  arr14_wr_data.connect(wrdata_d1.bits(119, 112));
  arr15_wen.connect(byte_wen_d1.bits(15));
  arr15_wr_data.connect(wrdata_d1.bits(127, 120));
  arr16_wen.connect(byte_wen_d1.bits(16));
  arr16_wr_data.connect(wrdata_d1.bits(135, 128));
  arr17_wen.connect(byte_wen_d1.bits(17));
  arr17_wr_data.connect(wrdata_d1.bits(143, 136));
  arr18_wen.connect(byte_wen_d1.bits(18));
  arr18_wr_data.connect(wrdata_d1.bits(151, 144));
  arr19_wen.connect(byte_wen_d1.bits(19));
  arr19_wr_data.connect(wrdata_d1.bits(159, 152));
  m.at(source, 526, () => dout.connect(m.cat(
    arr19_rd_data, arr18_rd_data, arr17_rd_data, arr16_rd_data, arr15_rd_data,
    arr14_rd_data, arr13_rd_data, arr12_rd_data, arr11_rd_data, arr10_rd_data,
    arr9_rd_data, arr8_rd_data, arr7_rd_data, arr6_rd_data, arr5_rd_data, arr4_rd_data,
    arr3_rd_data, arr2_rd_data, arr1_rd_data, arr0_rd_data
  )));
  so_r.connect(m.lit(0, 1));
  so_w.connect(m.lit(0, 1));

  const wr_clk_clock = wr_clk.asClock();
  const wrdata_d1_reg = m.reg("wrdata_d1_reg", 160, { clock: wr_clk_clock });
  m.dontTouch(wrdata_d1_reg);
  wrdata_d1.connect(wrdata_d1_reg);
  m.at(source, 93, () => wrdata_d1_reg.connect(m.mux(sehold, wrdata_d1, din)));
  const wr_en_d1_reg = m.reg("wr_en_d1_reg", 1, { clock: wr_clk_clock });
  m.dontTouch(wr_en_d1_reg);
  wr_en_d1.connect(wr_en_d1_reg);
  m.at(source, 93, () => wr_en_d1_reg.connect(m.mux(sehold, wr_en_d1, wr_en)));
  const word_wen_d1_reg = m.reg("word_wen_d1_reg", 4, { clock: wr_clk_clock });
  m.dontTouch(word_wen_d1_reg);
  word_wen_d1.connect(word_wen_d1_reg);
  m.at(source, 93, () => word_wen_d1_reg.connect(m.mux(sehold, word_wen_d1, word_wen)));
  const word_wen_d2_reg = m.reg("word_wen_d2_reg", 4, { clock: wr_clk_clock });
  m.dontTouch(word_wen_d2_reg);
  word_wen_d2.connect(word_wen_d2_reg);
  const word_wen_d2_part = word_wen.and(m.cat(...Array(4).fill(wr_en.and(rst_tri_en.not()))));
  m.at(source, 93, () => word_wen_d2_reg.connect(m.mux(sehold, word_wen_d2, word_wen_d2_part)));
  const byte_wen_d1_reg = m.reg("byte_wen_d1_reg", 20, { clock: wr_clk_clock });
  m.dontTouch(byte_wen_d1_reg);
  byte_wen_d1.connect(byte_wen_d1_reg);
  m.at(source, 93, () => byte_wen_d1_reg.connect(m.mux(sehold, byte_wen_d1, byte_wen)));
  const wrptr_d1_reg = m.reg("wrptr_d1_reg", 4, { clock: wr_clk_clock });
  m.dontTouch(wrptr_d1_reg);
  wrptr_d1.connect(wrptr_d1_reg);
  m.at(source, 93, () => wrptr_d1_reg.connect(m.mux(sehold, wrptr_d1, wr_adr)));
  const rst_tri_en_d1_reg = m.reg("rst_tri_en_d1_reg", 1, { clock: wr_clk_clock });
  m.dontTouch(rst_tri_en_d1_reg);
  rst_tri_en_d1.connect(rst_tri_en_d1_reg);
  m.at(source, 93, () => rst_tri_en_d1_reg.connect(rst_tri_en));

  const rd_clk_clock = rd_clk.asClock();
  const ren_d1_reg = m.reg("ren_d1_reg", 1, { clock: rd_clk_clock });
  m.dontTouch(ren_d1_reg);
  ren_d1.connect(ren_d1_reg);
  m.at(source, 276, () => ren_d1_reg.connect(m.mux(sehold, ren_d1, read_en)));
  const rdptr_d1_reg = m.reg("rdptr_d1_reg", 4, { clock: rd_clk_clock });
  m.dontTouch(rdptr_d1_reg);
  rdptr_d1.connect(rdptr_d1_reg);
  m.at(source, 276, () => rdptr_d1_reg.connect(m.mux(sehold, rdptr_d1, rd_adr)));
}));
