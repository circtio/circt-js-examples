// /*
//  * Reset Controller
//  *
//  * (C) Copyleft 2007 Simply RISC LLP
//  * AUTHOR: Fabrizio Fazzino <fabrizio.fazzino@srisc.com>
//  *
//  * LICENSE:
//  * This is a Free Hardware Design; you can redistribute it and/or
//  * modify it under the terms of the GNU General Public License
//  * version 2 as published by the Free Software Foundation.
//  * The above named program is distributed in the hope that it will
//  * be useful, but WITHOUT ANY WARRANTY; without even the implied
//  * warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
//  * See the GNU General Public License for more details.
//  *
//  * DESCRIPTION:
//  * This block implements the Reset Controller used by the S1 Core
//  * to wake up the SPARC Core of the OpenSPARC T1; its behavior was
//  * reverse-engineered from the OpenSPARC waveforms.
//  */

// Modified 2027-01-02 by circtio. Translated from W1 RTL to JavaScript for two-state simulation.
// os2wb/rst_ctrl.v:22 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "os2wb/rst_ctrl.v";
export default defineModule("rst_ctrl", m => m.at(source, 22, () => {
  const sys_clock_i = m.input("sys_clock_i", 1);
  const sys_reset_i = m.input("sys_reset_i", 1);
  const cluster_cken_o = m.output("cluster_cken_o", 1);
  const gclk_o = m.output("gclk_o", 1);
  const cmp_grst_o = m.output("cmp_grst_o", 1);
  const cmp_arst_o = m.output("cmp_arst_o", 1);
  const ctu_tst_pre_grst_o = m.output("ctu_tst_pre_grst_o", 1);
  const adbginit_o = m.output("adbginit_o", 1);
  const gdbginit_o = m.output("gdbginit_o", 1);
  const sys_reset_final_o = m.output("sys_reset_final_o", 1);

  const cycle_counter = m.wire("cycle_counter", 13);
  const rst_sync = m.wire("rst_sync", 1);
  const sys_reset = m.wire("sys_reset", 1);

  m.at(source, 83, () => cmp_arst_o.connect(sys_reset.not()));
  m.at(source, 84, () => adbginit_o.connect(sys_reset.not()));
  const cluster_cken_o_part = cycle_counter.resize(32);
  const cluster_cken_o_part_1 = m.mux(cluster_cken_o_part.lt(m.lit(20, 32)), m.lit(0, 32), m.lit(1, 32));
  m.at(source, 85, () => cluster_cken_o.connect(cluster_cken_o_part_1.resize(1)));
  const ctu_tst_pre_grst_o_part = m.mux(cluster_cken_o_part.lt(m.lit(60, 32)), m.lit(0, 32), m.lit(1, 32));
  m.at(source, 86, () => ctu_tst_pre_grst_o.connect(ctu_tst_pre_grst_o_part.resize(1)));
  const gdbginit_o_part = m.mux(cluster_cken_o_part.lt(m.lit(120, 32)), m.lit(0, 32), m.lit(1, 32));
  m.at(source, 87, () => gdbginit_o.connect(gdbginit_o_part.resize(1)));
  m.at(source, 88, () => cmp_grst_o.connect(gdbginit_o_part.resize(1)));
  const sys_reset_final_o_part = m.mux(cluster_cken_o_part.lt(m.lit(126, 32)), m.lit(1, 32), m.lit(0, 32));
  m.at(source, 89, () => sys_reset_final_o.connect(sys_reset_final_o_part.resize(1)));
  m.at(source, 90, () => gclk_o.connect(sys_clock_i));

  const sys_clock_i_clock = sys_clock_i.asClock();
  const rst_sync_reg = m.reg("rst_sync_reg", 1, { clock: sys_clock_i_clock });
  m.dontTouch(rst_sync_reg);
  rst_sync.connect(rst_sync_reg);
  m.at(source, 72, () => rst_sync_reg.connect(sys_reset_i));
  const sys_reset_reg = m.reg("sys_reset_reg", 1, { clock: sys_clock_i_clock });
  m.dontTouch(sys_reset_reg);
  sys_reset.connect(sys_reset_reg);
  m.at(source, 72, () => sys_reset_reg.connect(rst_sync));
  const cycle_counter_reg = m.reg("cycle_counter_reg", 13, { clock: sys_clock_i_clock });
  m.dontTouch(cycle_counter_reg);
  cycle_counter.connect(cycle_counter_reg);
  const cycle_counter_part = cycle_counter.bits(12).eq(m.lit(0, 1));
  const cycle_counter_part_1 = m.mux(cycle_counter_part, cluster_cken_o_part.add(m.lit(1, 32)).resize(32).resize(13), cycle_counter);
  const cycle_counter_part_2 = sys_reset.eq(m.lit(1, 1));
  m.at(source, 72, () => cycle_counter_reg.connect(m.mux(cycle_counter_part_2, m.lit(0, 13), cycle_counter_part_1)));
}));
