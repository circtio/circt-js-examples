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
// T1-common/srams/bw_r_idct.v:141 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-common/srams/bw_r_idct.v";
export default defineModule("bw_r_idct_array", m => m.at(source, 141, () => {
  const we = m.input("we", 1);
  const clk = m.input("clk", 1);
  const rd_data = m.output("rd_data", 33);
  const wr_data = m.input("wr_data", 33);
  const addr = m.input("addr", 7);
  const dec_wrway_y = m.input("dec_wrway_y", 4);
  const way = m.input("way", 2);

  const clk_n = m.wire("clk_n", 1);
  const array = m.memory("array", 33, { depth: 512 });

  clk_n.connect(clk.not());

  const clk_n_clock = clk_n.asClock();
  const rd_data_reg = m.reg("rd_data_reg", 33, { clock: clk_n_clock });
  m.dontTouch(rd_data_reg);
  rd_data.connect(rd_data_reg);
  m.at(source, 162, () => rd_data_reg.connect(m.mux(we, rd_data, array.read(addr))));

  array.write(addr, wr_data, { clock: clk_n.asClock(), enable: we });
}));
