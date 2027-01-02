// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: mul64.v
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
// T1-CPU/mul/mul64.v:57 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-CPU/mul/mul64.v";
export default defineModule("mul64", m => m.at(source, 57, () => {
  const rs1_l = m.input("rs1_l", 64);
  const rs2 = m.input("rs2", 64);
  const valid = m.input("valid", 1);
  const areg = m.input("areg", 97);
  const accreg = m.input("accreg", 7);
  const x2 = m.input("x2", 1);
  const out = m.output("out", 136);
  const rclk = m.input("rclk", 1);
  const si = m.input("si", 1);
  const so = m.output("so", 1);
  const se = m.input("se", 1);
  const mul_rst_l = m.input("mul_rst_l", 1);
  const mul_step = m.input("mul_step", 1);

  const myout = m.wire("myout", 136);
  const myout_a1 = m.wire("myout_a1", 136);
  const rs1_ff = m.wire("rs1_ff", 64);
  const rs2_ff = m.wire("rs2_ff", 65);
  const par1 = m.wire("par1", 64);
  const par3 = m.wire("par3", 65);
  const state = m.wire("state", 6);

  m.at(source, 103, () => out.connect(myout));
  m.at(source, 104, () => so.connect(m.lit(0, 1)));

  const rclk_clock = rclk.asClock();
  const state_reg = m.reg("state_reg", 6, { clock: rclk_clock });
  m.dontTouch(state_reg);
  state.connect(state_reg);
  m.at(source, 84, () => state_reg.connect(m.cat(valid, state.bits(5, 1))));

  const rclk_clock_1 = rclk.asClock();
  const rs1_ff_reg = m.reg("rs1_ff_reg", 64, { clock: rclk_clock_1 });
  m.dontTouch(rs1_ff_reg);
  rs1_ff.connect(rs1_ff_reg);
  const rs1_ff_part = m.mux(valid, rs1_l.not(), m.cat(m.lit(0, 32), rs1_ff.bits(63, 32)));
  m.at(source, 88, () => rs1_ff_reg.connect(m.mux(mul_step, rs1_ff_part, rs1_ff)));
  const rs2_ff_reg = m.reg("rs2_ff_reg", 65, { clock: rclk_clock_1 });
  m.dontTouch(rs2_ff_reg);
  rs2_ff.connect(rs2_ff_reg);
  const rs2_ff_part = m.mux(valid, m.mux(x2, m.cat(rs2, m.lit(0, 1)), m.cat(m.lit(0, 1), rs2)), rs2_ff);
  m.at(source, 88, () => rs2_ff_reg.connect(m.mux(mul_step, rs2_ff_part, rs2_ff)));
  const par1_reg = m.reg("par1_reg", 64, { clock: rclk_clock_1 });
  m.dontTouch(par1_reg);
  par1.connect(par1_reg);
  const par1_part = rs1_ff.bits(31, 0);
  const par1_part_1 = par1_part.resize(64).mul(rs2_ff.bits(31, 0).resize(64)).resize(64);
  m.at(source, 88, () => par1_reg.connect(m.mux(mul_step, par1_part_1, par1)));
  const par3_reg = m.reg("par3_reg", 65, { clock: rclk_clock_1 });
  m.dontTouch(par3_reg);
  par3.connect(par3_reg);
  const par3_part = par1_part.resize(65).mul(rs2_ff.bits(64, 32).resize(65)).resize(65);
  m.at(source, 88, () => par3_reg.connect(m.mux(mul_step, par3_part, par3)));
  const myout_a1_reg = m.reg("myout_a1_reg", 136, { clock: rclk_clock_1 });
  m.dontTouch(myout_a1_reg);
  myout_a1.connect(myout_a1_reg);
  const myout_a1_part = m.cat(m.lit(0, 32), myout_a1.bits(135, 32)).and(m.cat(...Array(136).fill(state.bits(3))));
  const myout_a1_part_1 = myout_a1_part.add(par1.resize(136)).resize(136).add(m.cat(par3, m.lit(0, 32)).resize(136)).resize(136);
  m.at(source, 88, () => myout_a1_reg.connect(m.mux(mul_step, myout_a1_part_1.add(areg.resize(136)).resize(136), myout_a1)));
  const myout_reg = m.reg("myout_reg", 136, { clock: rclk_clock_1 });
  m.dontTouch(myout_reg);
  myout.connect(myout_reg);
  const myout_part = m.cat(
    myout_a1.bits(103, 97).add(accreg).resize(7), myout_a1.bits(96, 0), myout.bits(63, 32)
  );
  m.at(source, 88, () => myout_reg.connect(m.mux(mul_step, myout_part, myout)));
}));
