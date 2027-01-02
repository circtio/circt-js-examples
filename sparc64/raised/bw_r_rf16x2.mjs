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
// T1-common/srams/bw_r_rf16x160.v:688 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-common/srams/bw_r_rf16x160.v";
export default defineModule("bw_r_rf16x2", m => m.at(source, 688, () => {
  const word_wen = m.input("word_wen", 4);
  const wen = m.input("wen", 1);
  const ren = m.input("ren", 1);
  const wr_addr = m.input("wr_addr", 4);
  const rd_addr = m.input("rd_addr", 4);
  const wr_data = m.input("wr_data", 8);
  const rd_data = m.output("rd_data", 8);
  const clk = m.input("clk", 1);
  const rd_clk = m.input("rd_clk", 1);
  const reset_l = m.input("reset_l", 1);

  const rd_data_temp = m.wire("rd_data_temp", 8);
  const inq_ary0_write_en = m.wire("inq_ary0_write_en", 1);
  const inq_ary0_write_data = m.wire("inq_ary0_write_data", 2);
  const inq_ary1_write_en = m.wire("inq_ary1_write_en", 1);
  const inq_ary1_write_data = m.wire("inq_ary1_write_data", 2);
  const inq_ary2_write_en = m.wire("inq_ary2_write_en", 1);
  const inq_ary2_write_data = m.wire("inq_ary2_write_data", 2);
  const inq_ary3_write_en = m.wire("inq_ary3_write_en", 1);
  const inq_ary3_write_data = m.wire("inq_ary3_write_data", 2);
  const rd_clk_n = m.wire("rd_clk_n", 1);
  const inq_ary0 = m.memory("inq_ary0", 2, { depth: 16 });
  const inq_ary1 = m.memory("inq_ary1", 2, { depth: 16 });
  const inq_ary2 = m.memory("inq_ary2", 2, { depth: 16 });
  const inq_ary3 = m.memory("inq_ary3", 2, { depth: 16 });

  const inq_ary0_write_en_part = reset_l.and(wen);
  inq_ary0_write_en.connect(inq_ary0_write_en_part.and(word_wen.bits(0)));
  inq_ary0_write_data.connect(m.cat(wr_data.bits(4), wr_data.bits(0)));
  inq_ary1_write_en.connect(inq_ary0_write_en_part.and(word_wen.bits(1)));
  inq_ary1_write_data.connect(m.cat(wr_data.bits(5), wr_data.bits(1)));
  inq_ary2_write_en.connect(inq_ary0_write_en_part.and(word_wen.bits(2)));
  inq_ary2_write_data.connect(m.cat(wr_data.bits(6), wr_data.bits(2)));
  inq_ary3_write_en.connect(inq_ary0_write_en_part.and(word_wen.bits(3)));
  inq_ary3_write_data.connect(m.cat(wr_data.bits(7), wr_data.bits(3)));
  rd_clk_n.connect(rd_clk.not());
  m.at(source, 727, () => rd_data.connect(m.cat(
    rd_data_temp.bits(7), rd_data_temp.bits(5), rd_data_temp.bits(3), rd_data_temp.bits(1),
    rd_data_temp.bits(6), rd_data_temp.bits(4), rd_data_temp.bits(2), rd_data_temp.bits(0)
  )));

  const rd_clk_n_clock = rd_clk_n.asClock();
  const rd_data_temp_reg = m.reg("rd_data_temp_reg", 8, { clock: rd_clk_n_clock });
  m.dontTouch(rd_data_temp_reg);
  rd_data_temp.connect(rd_data_temp_reg);
  const rd_data_temp_part = m.cat(
    inq_ary3.read(rd_addr), inq_ary2.read(rd_addr), inq_ary1.read(rd_addr),
    inq_ary0.read(rd_addr)
  );
  const rd_data_temp_part_1 = ren.eq(m.lit(1, 1));
  m.at(source, 719, () => rd_data_temp_reg.connect(m.mux(reset_l.not(), m.lit(0, 8), m.mux(rd_data_temp_part_1, rd_data_temp_part, rd_data_temp))));

  inq_ary0.write(wr_addr, inq_ary0_write_data, { clock: clk.asClock(), enable: inq_ary0_write_en });
  inq_ary1.write(wr_addr, inq_ary1_write_data, { clock: clk.asClock(), enable: inq_ary1_write_en });
  inq_ary2.write(wr_addr, inq_ary2_write_data, { clock: clk.asClock(), enable: inq_ary2_write_en });
  inq_ary3.write(wr_addr, inq_ary3_write_data, { clock: clk.asClock(), enable: inq_ary3_write_en });
}));
