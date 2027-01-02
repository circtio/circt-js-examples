// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: bw_r_rf16x32.v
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
// T1-common/srams/bw_r_rf16x32.v:76 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-common/srams/bw_r_rf16x32.v";
export default defineModule("bw_r_rf16x32", m => m.at(source, 76, () => {
  const dout = m.output("dout", 4);
  const so = m.output("so", 1);
  const rclk = m.input("rclk", 1);
  const se = m.input("se", 1);
  const si = m.input("si", 1);
  const reset_l = m.input("reset_l", 1);
  const sehold = m.input("sehold", 1);
  const rst_tri_en = m.input("rst_tri_en", 1);
  const rd_adr1 = m.input("rd_adr1", 7);
  const rd_adr2 = m.input("rd_adr2", 7);
  const rd_adr1_sel = m.input("rd_adr1_sel", 1);
  const rd_en = m.input("rd_en", 1);
  const wr_adr = m.input("wr_adr", 5);
  const wr_en = m.input("wr_en", 1);
  const bit_wen = m.input("bit_wen", 16);
  const din = m.input("din", 1);

  const clk = m.wire("clk", 1);
  const rd_index = m.wire("rd_index", 7);
  const idcv_ary_0000 = m.wire("idcv_ary_0000", 32);
  const idcv_ary_0001 = m.wire("idcv_ary_0001", 32);
  const idcv_ary_0010 = m.wire("idcv_ary_0010", 32);
  const idcv_ary_0011 = m.wire("idcv_ary_0011", 32);
  const idcv_ary_0100 = m.wire("idcv_ary_0100", 32);
  const idcv_ary_0101 = m.wire("idcv_ary_0101", 32);
  const idcv_ary_0110 = m.wire("idcv_ary_0110", 32);
  const idcv_ary_0111 = m.wire("idcv_ary_0111", 32);
  const idcv_ary_1000 = m.wire("idcv_ary_1000", 32);
  const idcv_ary_1001 = m.wire("idcv_ary_1001", 32);
  const idcv_ary_1010 = m.wire("idcv_ary_1010", 32);
  const idcv_ary_1011 = m.wire("idcv_ary_1011", 32);
  const idcv_ary_1100 = m.wire("idcv_ary_1100", 32);
  const idcv_ary_1101 = m.wire("idcv_ary_1101", 32);
  const idcv_ary_1110 = m.wire("idcv_ary_1110", 32);
  const idcv_ary_1111 = m.wire("idcv_ary_1111", 32);
  const vbit = m.wire("vbit", 4);
  const wr_index_d1 = m.wire("wr_index_d1", 5);
  const rd_index_d1 = m.wire("rd_index_d1", 7);
  const rdreq_d1 = m.wire("rdreq_d1", 1);
  const wrreq_d1 = m.wire("wrreq_d1", 1);
  const bit_wen_d1 = m.wire("bit_wen_d1", 16);
  const din_d1 = m.wire("din_d1", 1);
  const rst_all = m.wire("rst_all", 1);
  const wr_data = m.wire("wr_data", 4);
  const clk_n = m.wire("clk_n", 1);

  m.at(source, 111, () => clk.connect(rclk));
  const rst_all_part = reset_l.not();
  m.at(source, 159, () => rst_all.connect(rst_tri_en.or(rst_all_part)));
  m.at(source, 162, () => rd_index.connect(m.mux(rd_adr1_sel, rd_adr1, rd_adr2)));
  const vbit_part = rd_index_d1.bits(6, 2);
  const vbit_part_1 = m.cat(m.lit(0, 3), idcv_ary_1100.shr(vbit_part).bits(0));
  const vbit_part_2 = m.cat(vbit_part_1.bits(3, 2), idcv_ary_1101.shr(vbit_part).bits(0), vbit_part_1.bits(0));
  const vbit_part_3 = m.cat(vbit_part_2.bits(3), idcv_ary_1110.shr(vbit_part).bits(0), vbit_part_2.bits(1, 0));
  const vbit_part_4 = m.cat(idcv_ary_1111.shr(vbit_part).bits(0), vbit_part_3.bits(2, 0));
  const vbit_part_5 = m.cat(m.lit(0, 3), idcv_ary_1000.shr(vbit_part).bits(0));
  const vbit_part_6 = m.cat(vbit_part_5.bits(3, 2), idcv_ary_1001.shr(vbit_part).bits(0), vbit_part_5.bits(0));
  const vbit_part_7 = m.cat(vbit_part_6.bits(3), idcv_ary_1010.shr(vbit_part).bits(0), vbit_part_6.bits(1, 0));
  const vbit_part_8 = m.cat(idcv_ary_1011.shr(vbit_part).bits(0), vbit_part_7.bits(2, 0));
  const vbit_part_9 = rd_index_d1.bits(1, 0);
  const vbit_part_10 = vbit_part_9.eq(m.lit(2, 2));
  const vbit_part_11 = m.cat(m.lit(0, 3), idcv_ary_0100.shr(vbit_part).bits(0));
  const vbit_part_12 = m.cat(vbit_part_11.bits(3, 2), idcv_ary_0101.shr(vbit_part).bits(0), vbit_part_11.bits(0));
  const vbit_part_13 = m.cat(vbit_part_12.bits(3), idcv_ary_0110.shr(vbit_part).bits(0), vbit_part_12.bits(1, 0));
  const vbit_part_14 = m.cat(idcv_ary_0111.shr(vbit_part).bits(0), vbit_part_13.bits(2, 0));
  const vbit_part_15 = vbit_part_9.eq(m.lit(1, 2));
  const vbit_part_16 = m.mux(vbit_part_15, vbit_part_14, m.mux(vbit_part_10, vbit_part_8, vbit_part_4));
  const vbit_part_17 = m.cat(m.lit(0, 3), idcv_ary_0000.shr(vbit_part).bits(0));
  const vbit_part_18 = m.cat(vbit_part_17.bits(3, 2), idcv_ary_0001.shr(vbit_part).bits(0), vbit_part_17.bits(0));
  const vbit_part_19 = m.cat(vbit_part_18.bits(3), idcv_ary_0010.shr(vbit_part).bits(0), vbit_part_18.bits(1, 0));
  const vbit_part_20 = m.cat(idcv_ary_0011.shr(vbit_part).bits(0), vbit_part_19.bits(2, 0));
  const vbit_part_21 = vbit_part_9.eq(m.lit(0, 2));
  m.at(source, 183, () => vbit.connect(m.mux(rdreq_d1, m.mux(vbit_part_21, vbit_part_20, vbit_part_16), m.lit(0, 4))));
  const wr_data_part = wrreq_d1.and(rst_all.not());
  const wr_data_part_1 = m.cat(...Array(4).fill(wr_data_part));
  const wr_data_part_2 = m.mux(vbit_part_10, bit_wen_d1.bits(11, 8).and(wr_data_part_1), bit_wen_d1.bits(15, 12).and(wr_data_part_1));
  const wr_data_part_3 = m.mux(vbit_part_15, bit_wen_d1.bits(7, 4).and(wr_data_part_1), wr_data_part_2);
  const wr_data_part_4 = m.mux(vbit_part_21, bit_wen_d1.bits(3, 0).and(wr_data_part_1), wr_data_part_3);
  const wr_data_part_5 = vbit_part.eq(wr_index_d1);
  m.at(source, 268, () => wr_data.connect(m.mux(wr_data_part_5, wr_data_part_4, m.lit(0, 4))));
  const dout_part = wr_data.not().and(vbit).or(wr_data.and(m.cat(...Array(4).fill(din_d1))).and(vbit));
  m.at(source, 283, () => dout.connect(m.mux(rst_all_part.or(rdreq_d1.not()), m.lit(0, 4), dout_part)));
  clk_n.connect(clk.not());
  so.connect(m.lit(0, 1));

  const clk_clock = clk.asClock();
  const rdreq_d1_reg = m.reg("rdreq_d1_reg", 1, { clock: clk_clock });
  m.dontTouch(rdreq_d1_reg);
  rdreq_d1.connect(rdreq_d1_reg);
  const rdreq_d1_part = sehold.not();
  m.at(source, 165, () => rdreq_d1_reg.connect(m.mux(rdreq_d1_part, rd_en, rdreq_d1)));
  const wrreq_d1_reg = m.reg("wrreq_d1_reg", 1, { clock: clk_clock });
  m.dontTouch(wrreq_d1_reg);
  wrreq_d1.connect(wrreq_d1_reg);
  m.at(source, 165, () => wrreq_d1_reg.connect(m.mux(rdreq_d1_part, wr_en, wrreq_d1)));
  const rd_index_d1_reg = m.reg("rd_index_d1_reg", 7, { clock: clk_clock });
  m.dontTouch(rd_index_d1_reg);
  rd_index_d1.connect(rd_index_d1_reg);
  m.at(source, 165, () => rd_index_d1_reg.connect(m.mux(rdreq_d1_part, rd_index, rd_index_d1)));
  const wr_index_d1_reg = m.reg("wr_index_d1_reg", 5, { clock: clk_clock });
  m.dontTouch(wr_index_d1_reg);
  wr_index_d1.connect(wr_index_d1_reg);
  m.at(source, 165, () => wr_index_d1_reg.connect(m.mux(rdreq_d1_part, wr_adr, wr_index_d1)));
  const bit_wen_d1_reg = m.reg("bit_wen_d1_reg", 16, { clock: clk_clock });
  m.dontTouch(bit_wen_d1_reg);
  bit_wen_d1.connect(bit_wen_d1_reg);
  m.at(source, 165, () => bit_wen_d1_reg.connect(m.mux(rdreq_d1_part, bit_wen, bit_wen_d1)));
  const din_d1_reg = m.reg("din_d1_reg", 1, { clock: clk_clock });
  m.dontTouch(din_d1_reg);
  din_d1.connect(din_d1_reg);
  m.at(source, 165, () => din_d1_reg.connect(m.mux(rdreq_d1_part, din, din_d1)));

  const clk_n_clock = clk_n.asClock();
  const idcv_ary_0000_reg = m.reg("idcv_ary_0000_reg", 32, { clock: clk_n_clock, preset: 0 });
  m.dontTouch(idcv_ary_0000_reg);
  idcv_ary_0000.connect(idcv_ary_0000_reg);
  const idcv_ary_0000_part = din_d1.resize(32).shlWrap(wr_index_d1);
  const idcv_ary_0000_part_1 = m.lit(1, 32).shlWrap(wr_index_d1).not();
  const idcv_ary_0000_part_2 = bit_wen_d1.bits(0);
  const idcv_ary_0000_part_3 = m.mux(idcv_ary_0000_part_2, idcv_ary_0000.and(idcv_ary_0000_part_1).or(idcv_ary_0000_part), idcv_ary_0000);
  m.at(source, 317, () => idcv_ary_0000_reg.connect(m.mux(wr_data_part, idcv_ary_0000_part_3, idcv_ary_0000)));
  const idcv_ary_0001_reg = m.reg("idcv_ary_0001_reg", 32, { clock: clk_n_clock, preset: 0 });
  m.dontTouch(idcv_ary_0001_reg);
  idcv_ary_0001.connect(idcv_ary_0001_reg);
  const idcv_ary_0001_part = bit_wen_d1.bits(1);
  const idcv_ary_0001_part_1 = m.mux(idcv_ary_0001_part, idcv_ary_0001.and(idcv_ary_0000_part_1).or(idcv_ary_0000_part), idcv_ary_0001);
  m.at(source, 317, () => idcv_ary_0001_reg.connect(m.mux(wr_data_part, idcv_ary_0001_part_1, idcv_ary_0001)));
  const idcv_ary_0010_reg = m.reg("idcv_ary_0010_reg", 32, { clock: clk_n_clock, preset: 0 });
  m.dontTouch(idcv_ary_0010_reg);
  idcv_ary_0010.connect(idcv_ary_0010_reg);
  const idcv_ary_0010_part = bit_wen_d1.bits(2);
  const idcv_ary_0010_part_1 = m.mux(idcv_ary_0010_part, idcv_ary_0010.and(idcv_ary_0000_part_1).or(idcv_ary_0000_part), idcv_ary_0010);
  m.at(source, 317, () => idcv_ary_0010_reg.connect(m.mux(wr_data_part, idcv_ary_0010_part_1, idcv_ary_0010)));
  const idcv_ary_0011_reg = m.reg("idcv_ary_0011_reg", 32, { clock: clk_n_clock, preset: 0 });
  m.dontTouch(idcv_ary_0011_reg);
  idcv_ary_0011.connect(idcv_ary_0011_reg);
  const idcv_ary_0011_part = bit_wen_d1.bits(3);
  const idcv_ary_0011_part_1 = m.mux(idcv_ary_0011_part, idcv_ary_0011.and(idcv_ary_0000_part_1).or(idcv_ary_0000_part), idcv_ary_0011);
  m.at(source, 317, () => idcv_ary_0011_reg.connect(m.mux(wr_data_part, idcv_ary_0011_part_1, idcv_ary_0011)));
  const idcv_ary_0100_reg = m.reg("idcv_ary_0100_reg", 32, { clock: clk_n_clock, preset: 0 });
  m.dontTouch(idcv_ary_0100_reg);
  idcv_ary_0100.connect(idcv_ary_0100_reg);
  const idcv_ary_0100_part = bit_wen_d1.bits(4);
  const idcv_ary_0100_part_1 = m.mux(idcv_ary_0100_part, idcv_ary_0100.and(idcv_ary_0000_part_1).or(idcv_ary_0000_part), idcv_ary_0100);
  m.at(source, 317, () => idcv_ary_0100_reg.connect(m.mux(wr_data_part, idcv_ary_0100_part_1, idcv_ary_0100)));
  const idcv_ary_0101_reg = m.reg("idcv_ary_0101_reg", 32, { clock: clk_n_clock, preset: 0 });
  m.dontTouch(idcv_ary_0101_reg);
  idcv_ary_0101.connect(idcv_ary_0101_reg);
  const idcv_ary_0101_part = bit_wen_d1.bits(5);
  const idcv_ary_0101_part_1 = m.mux(idcv_ary_0101_part, idcv_ary_0101.and(idcv_ary_0000_part_1).or(idcv_ary_0000_part), idcv_ary_0101);
  m.at(source, 317, () => idcv_ary_0101_reg.connect(m.mux(wr_data_part, idcv_ary_0101_part_1, idcv_ary_0101)));
  const idcv_ary_0110_reg = m.reg("idcv_ary_0110_reg", 32, { clock: clk_n_clock, preset: 0 });
  m.dontTouch(idcv_ary_0110_reg);
  idcv_ary_0110.connect(idcv_ary_0110_reg);
  const idcv_ary_0110_part = bit_wen_d1.bits(6);
  const idcv_ary_0110_part_1 = m.mux(idcv_ary_0110_part, idcv_ary_0110.and(idcv_ary_0000_part_1).or(idcv_ary_0000_part), idcv_ary_0110);
  m.at(source, 317, () => idcv_ary_0110_reg.connect(m.mux(wr_data_part, idcv_ary_0110_part_1, idcv_ary_0110)));
  const idcv_ary_0111_reg = m.reg("idcv_ary_0111_reg", 32, { clock: clk_n_clock, preset: 0 });
  m.dontTouch(idcv_ary_0111_reg);
  idcv_ary_0111.connect(idcv_ary_0111_reg);
  const idcv_ary_0111_part = bit_wen_d1.bits(7);
  const idcv_ary_0111_part_1 = m.mux(idcv_ary_0111_part, idcv_ary_0111.and(idcv_ary_0000_part_1).or(idcv_ary_0000_part), idcv_ary_0111);
  m.at(source, 317, () => idcv_ary_0111_reg.connect(m.mux(wr_data_part, idcv_ary_0111_part_1, idcv_ary_0111)));
  const idcv_ary_1000_reg = m.reg("idcv_ary_1000_reg", 32, { clock: clk_n_clock, preset: 0 });
  m.dontTouch(idcv_ary_1000_reg);
  idcv_ary_1000.connect(idcv_ary_1000_reg);
  const idcv_ary_1000_part = bit_wen_d1.bits(8);
  const idcv_ary_1000_part_1 = m.mux(idcv_ary_1000_part, idcv_ary_1000.and(idcv_ary_0000_part_1).or(idcv_ary_0000_part), idcv_ary_1000);
  m.at(source, 317, () => idcv_ary_1000_reg.connect(m.mux(wr_data_part, idcv_ary_1000_part_1, idcv_ary_1000)));
  const idcv_ary_1001_reg = m.reg("idcv_ary_1001_reg", 32, { clock: clk_n_clock, preset: 0 });
  m.dontTouch(idcv_ary_1001_reg);
  idcv_ary_1001.connect(idcv_ary_1001_reg);
  const idcv_ary_1001_part = bit_wen_d1.bits(9);
  const idcv_ary_1001_part_1 = m.mux(idcv_ary_1001_part, idcv_ary_1001.and(idcv_ary_0000_part_1).or(idcv_ary_0000_part), idcv_ary_1001);
  m.at(source, 317, () => idcv_ary_1001_reg.connect(m.mux(wr_data_part, idcv_ary_1001_part_1, idcv_ary_1001)));
  const idcv_ary_1010_reg = m.reg("idcv_ary_1010_reg", 32, { clock: clk_n_clock, preset: 0 });
  m.dontTouch(idcv_ary_1010_reg);
  idcv_ary_1010.connect(idcv_ary_1010_reg);
  const idcv_ary_1010_part = bit_wen_d1.bits(10);
  const idcv_ary_1010_part_1 = m.mux(idcv_ary_1010_part, idcv_ary_1010.and(idcv_ary_0000_part_1).or(idcv_ary_0000_part), idcv_ary_1010);
  m.at(source, 317, () => idcv_ary_1010_reg.connect(m.mux(wr_data_part, idcv_ary_1010_part_1, idcv_ary_1010)));
  const idcv_ary_1011_reg = m.reg("idcv_ary_1011_reg", 32, { clock: clk_n_clock, preset: 0 });
  m.dontTouch(idcv_ary_1011_reg);
  idcv_ary_1011.connect(idcv_ary_1011_reg);
  const idcv_ary_1011_part = bit_wen_d1.bits(11);
  const idcv_ary_1011_part_1 = m.mux(idcv_ary_1011_part, idcv_ary_1011.and(idcv_ary_0000_part_1).or(idcv_ary_0000_part), idcv_ary_1011);
  m.at(source, 317, () => idcv_ary_1011_reg.connect(m.mux(wr_data_part, idcv_ary_1011_part_1, idcv_ary_1011)));
  const idcv_ary_1100_reg = m.reg("idcv_ary_1100_reg", 32, { clock: clk_n_clock, preset: 0 });
  m.dontTouch(idcv_ary_1100_reg);
  idcv_ary_1100.connect(idcv_ary_1100_reg);
  const idcv_ary_1100_part = bit_wen_d1.bits(12);
  const idcv_ary_1100_part_1 = m.mux(idcv_ary_1100_part, idcv_ary_1100.and(idcv_ary_0000_part_1).or(idcv_ary_0000_part), idcv_ary_1100);
  m.at(source, 317, () => idcv_ary_1100_reg.connect(m.mux(wr_data_part, idcv_ary_1100_part_1, idcv_ary_1100)));
  const idcv_ary_1101_reg = m.reg("idcv_ary_1101_reg", 32, { clock: clk_n_clock, preset: 0 });
  m.dontTouch(idcv_ary_1101_reg);
  idcv_ary_1101.connect(idcv_ary_1101_reg);
  const idcv_ary_1101_part = bit_wen_d1.bits(13);
  const idcv_ary_1101_part_1 = m.mux(idcv_ary_1101_part, idcv_ary_1101.and(idcv_ary_0000_part_1).or(idcv_ary_0000_part), idcv_ary_1101);
  m.at(source, 317, () => idcv_ary_1101_reg.connect(m.mux(wr_data_part, idcv_ary_1101_part_1, idcv_ary_1101)));
  const idcv_ary_1110_reg = m.reg("idcv_ary_1110_reg", 32, { clock: clk_n_clock, preset: 0 });
  m.dontTouch(idcv_ary_1110_reg);
  idcv_ary_1110.connect(idcv_ary_1110_reg);
  const idcv_ary_1110_part = bit_wen_d1.bits(14);
  const idcv_ary_1110_part_1 = m.mux(idcv_ary_1110_part, idcv_ary_1110.and(idcv_ary_0000_part_1).or(idcv_ary_0000_part), idcv_ary_1110);
  m.at(source, 317, () => idcv_ary_1110_reg.connect(m.mux(wr_data_part, idcv_ary_1110_part_1, idcv_ary_1110)));
  const idcv_ary_1111_reg = m.reg("idcv_ary_1111_reg", 32, { clock: clk_n_clock, preset: 0 });
  m.dontTouch(idcv_ary_1111_reg);
  idcv_ary_1111.connect(idcv_ary_1111_reg);
  const idcv_ary_1111_part = bit_wen_d1.bits(15);
  const idcv_ary_1111_part_1 = m.mux(idcv_ary_1111_part, idcv_ary_1111.and(idcv_ary_0000_part_1).or(idcv_ary_0000_part), idcv_ary_1111);
  m.at(source, 317, () => idcv_ary_1111_reg.connect(m.mux(wr_data_part, idcv_ary_1111_part_1, idcv_ary_1111)));
}));
