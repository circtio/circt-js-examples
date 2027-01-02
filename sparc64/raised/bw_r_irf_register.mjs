// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: bw_r_irf_register.v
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
// T1-common/srams/bw_r_irf_register.v:148 (fixed configuration)
import { defineModule } from '@circt/circt';
import bw_r_irf_72_4x1_muxModule from './bw_r_irf_72_4x1_mux.mjs';
import bw_r_irf_72_2x1_muxModule from './bw_r_irf_72_2x1_mux.mjs';

const source = "T1-common/srams/bw_r_irf_register.v";
export default defineModule("bw_r_irf_register", m => m.at(source, 148, () => {
  const clk = m.input("clk", 1);
  const wrens = m.input("wrens", 4);
  const save = m.input("save", 1);
  const save_addr = m.input("save_addr", 5);
  const restore = m.input("restore", 1);
  const restore_addr = m.input("restore_addr", 5);
  const wr_data0 = m.input("wr_data0", 72);
  const wr_data1 = m.input("wr_data1", 72);
  const wr_data2 = m.input("wr_data2", 72);
  const wr_data3 = m.input("wr_data3", 72);
  const rd_thread = m.input("rd_thread", 2);
  const rd_data = m.output("rd_data", 72);

  const reg_th0 = m.wire("reg_th0", 72);
  const reg_th1 = m.wire("reg_th1", 72);
  const reg_th2 = m.wire("reg_th2", 72);
  const reg_th3 = m.wire("reg_th3", 72);
  const rd_addr = m.wire("rd_addr", 5);
  const wr_addr = m.wire("wr_addr", 5);
  const save_d = m.wire("save_d", 1);
  const restore_data = m.wire("restore_data", 72);
  const save_data = m.wire("save_data", 72);
  const restores = m.wire("restores", 4);
  const wrdata0 = m.wire("wrdata0", 72);
  const wrdata1 = m.wire("wrdata1", 72);
  const wrdata2 = m.wire("wrdata2", 72);
  const wrdata3 = m.wire("wrdata3", 72);
  const wr_en = m.wire("wr_en", 4);
  const clk_n = m.wire("clk_n", 1);
  const mux4_2_sel = m.wire("mux4_2_sel", 2);
  const mux2_5_sel = m.wire("mux2_5_sel", 1);
  const mux2_6_sel = m.wire("mux2_6_sel", 1);
  const mux2_7_sel = m.wire("mux2_7_sel", 1);
  const mux2_8_sel = m.wire("mux2_8_sel", 1);
  const window = m.memory("window", 72, { depth: 32 });

  const mux4_1 = m.instance("mux4_1", bw_r_irf_72_4x1_muxModule);
  mux4_1.field("sel").connect(rd_thread);
  rd_data.connect(mux4_1.field("y"));
  mux4_1.field("x0").connect(reg_th0);
  mux4_1.field("x1").connect(reg_th1);
  mux4_1.field("x2").connect(reg_th2);
  mux4_1.field("x3").connect(reg_th3);

  const mux4_2 = m.instance("mux4_2", bw_r_irf_72_4x1_muxModule);
  mux4_2.field("sel").connect(mux4_2_sel);
  save_data.connect(mux4_2.field("y"));
  mux4_2.field("x0").connect(reg_th0);
  mux4_2.field("x1").connect(reg_th1);
  mux4_2.field("x2").connect(reg_th2);
  mux4_2.field("x3").connect(reg_th3);

  const mux2_5 = m.instance("mux2_5", bw_r_irf_72_2x1_muxModule);
  mux2_5.field("sel").connect(mux2_5_sel);
  wrdata0.connect(mux2_5.field("y"));
  mux2_5.field("x0").connect(wr_data0);
  mux2_5.field("x1").connect(restore_data);

  const mux2_6 = m.instance("mux2_6", bw_r_irf_72_2x1_muxModule);
  mux2_6.field("sel").connect(mux2_6_sel);
  wrdata1.connect(mux2_6.field("y"));
  mux2_6.field("x0").connect(wr_data1);
  mux2_6.field("x1").connect(restore_data);

  const mux2_7 = m.instance("mux2_7", bw_r_irf_72_2x1_muxModule);
  mux2_7.field("sel").connect(mux2_7_sel);
  wrdata2.connect(mux2_7.field("y"));
  mux2_7.field("x0").connect(wr_data2);
  mux2_7.field("x1").connect(restore_data);

  const mux2_8 = m.instance("mux2_8", bw_r_irf_72_2x1_muxModule);
  mux2_8.field("sel").connect(mux2_8_sel);
  wrdata3.connect(mux2_8.field("y"));
  mux2_8.field("x0").connect(wr_data3);
  mux2_8.field("x1").connect(restore_data);

  clk_n.connect(clk.not());
  m.at(source, 192, () => restore_data.connect(window.read(rd_addr)));
  m.at(source, 218, () => restores.connect(m.lit(1, 4).shlWrap(rd_addr.bits(4, 3)).and(m.cat(...Array(4).fill(restore)))));
  m.at(source, 253, () => wr_en.connect(wrens.or(restores.and(m.cat(...Array(4).fill(wr_addr.neq(rd_addr)))))));
  mux4_2_sel.connect(wr_addr.bits(4, 3));
  mux2_5_sel.connect(restores.bits(0));
  mux2_6_sel.connect(restores.bits(1));
  mux2_7_sel.connect(restores.bits(2));
  mux2_8_sel.connect(restores.bits(3));

  const clk_n_clock = clk_n.asClock();
  const rd_addr_reg = m.reg("rd_addr_reg", 5, { clock: clk_n_clock });
  m.dontTouch(rd_addr_reg);
  rd_addr.connect(rd_addr_reg);
  m.at(source, 188, () => rd_addr_reg.connect(restore_addr));

  const clk_clock = clk.asClock();
  const wr_addr_reg = m.reg("wr_addr_reg", 5, { clock: clk_clock });
  m.dontTouch(wr_addr_reg);
  wr_addr.connect(wr_addr_reg);
  m.at(source, 194, () => wr_addr_reg.connect(save_addr));

  const clk_clock_1 = clk.asClock();
  const save_d_reg = m.reg("save_d_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(save_d_reg);
  save_d.connect(save_d_reg);
  m.at(source, 197, () => save_d_reg.connect(save));

  const clk_clock_2 = clk.asClock();
  const reg_th0_reg = m.reg("reg_th0_reg", 72, { clock: clk_clock_2, preset: 0 });
  m.dontTouch(reg_th0_reg);
  reg_th0.connect(reg_th0_reg);
  const reg_th0_part = wr_en.bits(0);
  m.at(source, 256, () => reg_th0_reg.connect(m.mux(reg_th0_part, wrdata0, reg_th0)));
  const reg_th1_reg = m.reg("reg_th1_reg", 72, { clock: clk_clock_2, preset: 0 });
  m.dontTouch(reg_th1_reg);
  reg_th1.connect(reg_th1_reg);
  const reg_th1_part = wr_en.bits(1);
  m.at(source, 256, () => reg_th1_reg.connect(m.mux(reg_th1_part, wrdata1, reg_th1)));
  const reg_th2_reg = m.reg("reg_th2_reg", 72, { clock: clk_clock_2, preset: 0 });
  m.dontTouch(reg_th2_reg);
  reg_th2.connect(reg_th2_reg);
  const reg_th2_part = wr_en.bits(2);
  m.at(source, 256, () => reg_th2_reg.connect(m.mux(reg_th2_part, wrdata2, reg_th2)));
  const reg_th3_reg = m.reg("reg_th3_reg", 72, { clock: clk_clock_2, preset: 0 });
  m.dontTouch(reg_th3_reg);
  reg_th3.connect(reg_th3_reg);
  const reg_th3_part = wr_en.bits(3);
  m.at(source, 256, () => reg_th3_reg.connect(m.mux(reg_th3_part, wrdata3, reg_th3)));

  window.write(wr_addr, save_data, { clock: clk_n.asClock(), enable: save_d });
}));
