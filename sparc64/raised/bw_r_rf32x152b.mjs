// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: bw_r_rf32x152b.v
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
// T1-common/srams/bw_r_rf32x152b.v:43 (fixed configuration)
// Specialized for unpacked_array at T1-common/srams/bw_r_rf32x152b.v:66.
import { defineModule } from '@circt/circt';

const source = "T1-common/srams/bw_r_rf32x152b.v";
export default defineModule("bw_r_rf32x152b", m => m.at(source, 43, () => {
  const dout = m.output("dout", 152);
  const so = m.output("so", 1);
  const rd_en = m.input("rd_en", 1);
  const rd_adr = m.input("rd_adr", 5);
  const wr_en = m.input("wr_en", 1);
  const wr_adr = m.input("wr_adr", 5);
  const din = m.input("din", 152);
  const si = m.input("si", 1);
  const se = m.input("se", 1);
  const sehold = m.input("sehold", 1);
  const rclk = m.input("rclk", 1);
  const rst_tri_en = m.input("rst_tri_en", 1);
  const reset_l = m.input("reset_l", 1);

  const clk = m.wire("clk", 1);
  const wr_vld = m.wire("wr_vld", 1);
  const dfq_mem = m.memory("dfq_mem", 152, { depth: 32 });

  m.at(source, 68, () => clk.connect(rclk));
  m.at(source, 69, () => wr_vld.connect(wr_en.and(rst_tri_en.not()).and(reset_l)));
  so.connect(m.lit(0, 1));

  const clk_clock = clk.asClock();
  const dout_reg = m.reg("dout_reg", 152, { clock: clk_clock });
  m.dontTouch(dout_reg);
  dout.connect(dout_reg);
  m.at(source, 76, () => dout_reg.connect(m.mux(rd_en, m.mux(wr_vld.and(wr_adr.eq(rd_adr)), din, dfq_mem.read(rd_adr)), dout)));

  dfq_mem.write(wr_adr, din, { clock: clk.asClock(), enable: wr_vld });
}));
