// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: bw_r_tlb.v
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
// T1-common/srams/bw_r_tlb_fpga.v:883 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-common/srams/bw_r_tlb_fpga.v";
export default defineModule("bw_r_tlb_data_ram_fpga", m => m.at(source, 883, () => {
  const rd_data = m.input("rd_data", 1);
  const rw_index_vld = m.input("rw_index_vld", 1);
  const wr_vld_tmp = m.input("wr_vld_tmp", 1);
  const clk = m.input("clk", 1);
  const cam_vld = m.input("cam_vld", 1);
  const rw_index = m.input("rw_index", 6);
  const tlb_index = m.input("tlb_index", 6);
  const tlb_index_vld = m.input("tlb_index_vld", 1);
  const rw_disable = m.input("rw_disable", 1);
  const rst_tri_en = m.input("rst_tri_en", 1);
  const wr_tte_data = m.input("wr_tte_data", 43);
  const rd_tte_data = m.output("rd_tte_data", 43);
  const cam_index = m.input("cam_index", 6);
  const cam_hit_any = m.input("cam_hit_any", 1);
  const wr_vld = m.input("wr_vld", 1);

  const wr_addr = m.wire("wr_addr", 6);
  const wr_en = m.wire("wr_en", 1);
  const rd_addr = m.wire("rd_addr", 6);
  const rd_en = m.wire("rd_en", 1);
  const rd_tte_data_temp = m.wire("rd_tte_data_temp", 43);
  const rdwe = m.wire("rdwe", 1);
  const wr_tte_data_d = m.wire("wr_tte_data_d", 43);
  const tte_data_ram = m.memory("tte_data_ram", 43, { depth: 64 });

  const wr_addr_part = rw_index_vld.and(wr_vld_tmp);
  m.at(source, 907, () => wr_addr.connect(m.mux(wr_addr_part, rw_index, tlb_index)));
  const wr_en_part = rw_disable.not();
  const wr_en_part_1 = tlb_index_vld.and(rw_index_vld.not()).and(wr_vld_tmp).and(wr_en_part);
  m.at(source, 908, () => wr_en.connect(wr_addr_part.and(wr_en_part).or(wr_en_part_1)));
  m.at(source, 916, () => rd_addr.connect(m.mux(rd_data, rw_index, cam_index)));
  const rd_en_part = cam_vld.and(wr_en_part);
  m.at(source, 917, () => rd_en.connect(rd_data.and(wr_en_part).or(rd_en_part)));
  m.at(source, 943, () => rd_tte_data.connect(m.mux(rdwe, wr_tte_data_d, rd_tte_data_temp)));

  const clk_clock = clk.asClock();
  const rd_tte_data_temp_reg = m.reg("rd_tte_data_temp_reg", 43, { clock: clk_clock });
  m.dontTouch(rd_tte_data_temp_reg);
  rd_tte_data_temp.connect(rd_tte_data_temp_reg);
  const rd_tte_data_temp_part = rd_en_part.and(cam_hit_any.not());
  m.at(source, 921, () => rd_tte_data_temp_reg.connect(m.mux(rd_tte_data_temp_part, m.lit(0, 43), m.mux(rd_en, tte_data_ram.read(rd_addr), rd_tte_data_temp))));

  const clk_clock_1 = clk.asClock();
  const wr_tte_data_d_reg = m.reg("wr_tte_data_d_reg", 43, { clock: clk_clock_1 });
  m.dontTouch(wr_tte_data_d_reg);
  wr_tte_data_d.connect(wr_tte_data_d_reg);
  m.at(source, 935, () => wr_tte_data_d_reg.connect(wr_tte_data));

  const clk_clock_2 = clk.asClock();
  const rdwe_reg = m.reg("rdwe_reg", 1, { clock: clk_clock_2 });
  m.dontTouch(rdwe_reg);
  rdwe.connect(rdwe_reg);
  m.at(source, 938, () => rdwe_reg.connect(m.mux(wr_en, m.lit(1, 1), m.mux(rd_en, m.lit(0, 1), rdwe))));

  tte_data_ram.write(wr_addr, wr_tte_data, { clock: clk.asClock(), enable: wr_en });
}));
