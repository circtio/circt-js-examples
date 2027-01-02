// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: bw_r_idct.v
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
// T1-common/srams/bw_r_idct.v:52 (fixed configuration)
import { defineModule } from '@circt/circt';
import bw_r_idct_arrayModule from './bw_r_idct_array.mjs';

const source = "T1-common/srams/bw_r_idct.v";
export default defineModule("bw_r_idct", m => m.at(source, 52, () => {
  const rdtag_w0_y = m.output("rdtag_w0_y", 33);
  const rdtag_w1_y = m.output("rdtag_w1_y", 33);
  const rdtag_w2_y = m.output("rdtag_w2_y", 33);
  const rdtag_w3_y = m.output("rdtag_w3_y", 33);
  const so = m.output("so", 1);
  const rclk = m.input("rclk", 1);
  const se = m.input("se", 1);
  const si = m.input("si", 1);
  const reset_l = m.input("reset_l", 1);
  const sehold = m.input("sehold", 1);
  const rst_tri_en = m.input("rst_tri_en", 1);
  const index0_x = m.input("index0_x", 7);
  const index1_x = m.input("index1_x", 7);
  const index_sel_x = m.input("index_sel_x", 1);
  const dec_wrway_x = m.input("dec_wrway_x", 4);
  const rdreq_x = m.input("rdreq_x", 1);
  const wrreq_x = m.input("wrreq_x", 1);
  const wrtag_w0_y = m.input("wrtag_w0_y", 33);
  const wrtag_w1_y = m.input("wrtag_w1_y", 33);
  const wrtag_w2_y = m.input("wrtag_w2_y", 33);
  const wrtag_w3_y = m.input("wrtag_w3_y", 33);
  const adj = m.input("adj", 4);

  const clk = m.wire("clk", 1);
  const index_y = m.wire("index_y", 7);
  const rdreq_y = m.wire("rdreq_y", 1);
  const wrreq_y = m.wire("wrreq_y", 1);
  const dec_wrway_y = m.wire("dec_wrway_y", 4);
  const index_x = m.wire("index_x", 7);
  const we = m.wire("we", 4);
  const ictag_ary_00_we = m.wire("ictag_ary_00_we", 1);
  const ictag_ary_00_way = m.wire("ictag_ary_00_way", 2);
  const ictag_ary_01_we = m.wire("ictag_ary_01_we", 1);
  const ictag_ary_01_way = m.wire("ictag_ary_01_way", 2);
  const ictag_ary_10_we = m.wire("ictag_ary_10_we", 1);
  const ictag_ary_10_way = m.wire("ictag_ary_10_way", 2);
  const ictag_ary_11_we = m.wire("ictag_ary_11_we", 1);
  const ictag_ary_11_way = m.wire("ictag_ary_11_way", 2);

  const ictag_ary_00 = m.instance("ictag_ary_00", bw_r_idct_arrayModule);
  ictag_ary_00.field("we").connect(ictag_ary_00_we);
  ictag_ary_00.field("clk").connect(clk);
  rdtag_w0_y.connect(ictag_ary_00.field("rd_data"));
  ictag_ary_00.field("wr_data").connect(wrtag_w0_y);
  ictag_ary_00.field("addr").connect(index_y);
  ictag_ary_00.field("dec_wrway_y").connect(dec_wrway_y);
  ictag_ary_00.field("way").connect(ictag_ary_00_way);

  const ictag_ary_01 = m.instance("ictag_ary_01", bw_r_idct_arrayModule);
  ictag_ary_01.field("we").connect(ictag_ary_01_we);
  ictag_ary_01.field("clk").connect(clk);
  rdtag_w1_y.connect(ictag_ary_01.field("rd_data"));
  ictag_ary_01.field("wr_data").connect(wrtag_w1_y);
  ictag_ary_01.field("addr").connect(index_y);
  ictag_ary_01.field("dec_wrway_y").connect(dec_wrway_y);
  ictag_ary_01.field("way").connect(ictag_ary_01_way);

  const ictag_ary_10 = m.instance("ictag_ary_10", bw_r_idct_arrayModule);
  ictag_ary_10.field("we").connect(ictag_ary_10_we);
  ictag_ary_10.field("clk").connect(clk);
  rdtag_w2_y.connect(ictag_ary_10.field("rd_data"));
  ictag_ary_10.field("wr_data").connect(wrtag_w2_y);
  ictag_ary_10.field("addr").connect(index_y);
  ictag_ary_10.field("dec_wrway_y").connect(dec_wrway_y);
  ictag_ary_10.field("way").connect(ictag_ary_10_way);

  const ictag_ary_11 = m.instance("ictag_ary_11", bw_r_idct_arrayModule);
  ictag_ary_11.field("we").connect(ictag_ary_11_we);
  ictag_ary_11.field("clk").connect(clk);
  rdtag_w3_y.connect(ictag_ary_11.field("rd_data"));
  ictag_ary_11.field("wr_data").connect(wrtag_w3_y);
  ictag_ary_11.field("addr").connect(index_y);
  ictag_ary_11.field("dec_wrway_y").connect(dec_wrway_y);
  ictag_ary_11.field("way").connect(ictag_ary_11_way);

  m.at(source, 90, () => clk.connect(rclk));
  m.at(source, 91, () => index_x.connect(m.mux(index_sel_x, index1_x, index0_x)));
  const we_part = m.cat(...Array(4).fill(wrreq_y.and(reset_l).and(rst_tri_en.not())));
  m.at(source, 92, () => we.connect(we_part.and(dec_wrway_y)));
  ictag_ary_00_we.connect(we.bits(0));
  ictag_ary_00_way.connect(m.lit(0, 2));
  ictag_ary_01_we.connect(we.bits(1));
  ictag_ary_01_way.connect(m.lit(1, 2));
  ictag_ary_10_we.connect(we.bits(2));
  ictag_ary_10_way.connect(m.lit(2, 2));
  ictag_ary_11_we.connect(we.bits(3));
  ictag_ary_11_way.connect(m.lit(3, 2));
  so.connect(m.lit(0, 1));

  const clk_clock = clk.asClock();
  const rdreq_y_reg = m.reg("rdreq_y_reg", 1, { clock: clk_clock });
  m.dontTouch(rdreq_y_reg);
  rdreq_y.connect(rdreq_y_reg);
  const rdreq_y_part = sehold.not();
  m.at(source, 94, () => rdreq_y_reg.connect(m.mux(rdreq_y_part, rdreq_x, rdreq_y)));
  const wrreq_y_reg = m.reg("wrreq_y_reg", 1, { clock: clk_clock });
  m.dontTouch(wrreq_y_reg);
  wrreq_y.connect(wrreq_y_reg);
  m.at(source, 94, () => wrreq_y_reg.connect(m.mux(rdreq_y_part, wrreq_x, wrreq_y)));
  const index_y_reg = m.reg("index_y_reg", 7, { clock: clk_clock });
  m.dontTouch(index_y_reg);
  index_y.connect(index_y_reg);
  m.at(source, 94, () => index_y_reg.connect(m.mux(rdreq_y_part, index_x, index_y)));
  const dec_wrway_y_reg = m.reg("dec_wrway_y_reg", 4, { clock: clk_clock });
  m.dontTouch(dec_wrway_y_reg);
  dec_wrway_y.connect(dec_wrway_y_reg);
  m.at(source, 94, () => dec_wrway_y_reg.connect(m.mux(rdreq_y_part, dec_wrway_x, dec_wrway_y)));
}));
