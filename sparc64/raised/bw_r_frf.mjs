// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: bw_r_frf.v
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
// T1-common/srams/bw_r_frf.v:33 (fixed configuration)
import { defineModule } from '@circt/circt';
import dff_s_39Module from './dff_s_39.mjs';
import dff_s_67Module from './dff_s_67.mjs';

const source = "T1-common/srams/bw_r_frf.v";
export default defineModule("bw_r_frf", m => m.at(source, 33, () => {
  const so = m.output("so", 1);
  const frf_dp_data = m.output("frf_dp_data", 78);
  const rclk = m.input("rclk", 1);
  const si = m.input("si", 1);
  const se = m.input("se", 1);
  const sehold = m.input("sehold", 1);
  const rst_tri_en = m.input("rst_tri_en", 1);
  const ctl_frf_wen = m.input("ctl_frf_wen", 2);
  const ctl_frf_ren = m.input("ctl_frf_ren", 1);
  const dp_frf_data = m.input("dp_frf_data", 78);
  const ctl_frf_addr = m.input("ctl_frf_addr", 7);

  const regfile_index = m.wire("regfile_index", 8);
  const regfile_index_low = m.wire("regfile_index_low", 8);
  const regfile_index_high = m.wire("regfile_index_high", 8);
  const rst_tri_en_negedge = m.wire("rst_tri_en_negedge", 1);
  const read_data = m.wire("read_data", 78);
  const ren_d1 = m.wire("ren_d1", 1);
  const addr_d1 = m.wire("addr_d1", 7);
  const wen_d1 = m.wire("wen_d1", 2);
  const write_data_d1 = m.wire("write_data_d1", 78);
  const sehold_write_data = m.wire("sehold_write_data", 78);
  const sehold_cntl_data = m.wire("sehold_cntl_data", 10);
  const cntl_scan_data = m.wire("cntl_scan_data", 10);
  const write_scan_data_hi = m.wire("write_scan_data_hi", 39);
  const write_scan_data_lo = m.wire("write_scan_data_lo", 39);
  const read_scan_data_hi = m.wire("read_scan_data_hi", 39);
  const read_scan_data_lo = m.wire("read_scan_data_lo", 39);
  const real_se = m.wire("real_se", 1);
  const regfile_low_write_en = m.wire("regfile_low_write_en", 1);
  const regfile_low_write_addr = m.wire("regfile_low_write_addr", 7);
  const regfile_low_write_data = m.wire("regfile_low_write_data", 39);
  const regfile_high_write_en = m.wire("regfile_high_write_en", 1);
  const regfile_high_write_addr = m.wire("regfile_high_write_addr", 7);
  const regfile_high_write_data = m.wire("regfile_high_write_data", 39);
  const rclk_n = m.wire("rclk_n", 1);
  const datain_dff1_din = m.wire("datain_dff1_din", 39);
  const datain_dff1_q = m.wire("datain_dff1_q", 39);
  const datain_dff1_si = m.wire("datain_dff1_si", 39);
  const datain_dff1_so = m.wire("datain_dff1_so", 39);
  const datain_dff2_din = m.wire("datain_dff2_din", 39);
  const datain_dff2_q = m.wire("datain_dff2_q", 39);
  const datain_dff2_so = m.wire("datain_dff2_so", 39);
  const controlin_dff_q = m.wire("controlin_dff_q", 10);
  const controlin_dff_si = m.wire("controlin_dff_si", 10);
  const controlin_dff_so = m.wire("controlin_dff_so", 10);
  const dataout_dff1_din = m.wire("dataout_dff1_din", 39);
  const dataout_dff1_q = m.wire("dataout_dff1_q", 39);
  const dataout_dff1_so = m.wire("dataout_dff1_so", 39);
  const dataout_dff2_din = m.wire("dataout_dff2_din", 39);
  const dataout_dff2_q = m.wire("dataout_dff2_q", 39);
  const dataout_dff2_si = m.wire("dataout_dff2_si", 39);
  const dataout_dff2_so = m.wire("dataout_dff2_so", 39);
  const regfile_high = m.memory("regfile_high", 39, { depth: 128 });
  const regfile_low = m.memory("regfile_low", 39, { depth: 128 });

  const datain_dff1 = m.instance("datain_dff1", dff_s_39Module, { SIZE: 39 });
  datain_dff1.field("din").connect(datain_dff1_din);
  datain_dff1.field("clk").connect(rclk);
  datain_dff1_q.connect(datain_dff1.field("q"));
  datain_dff1.field("se").connect(real_se);
  datain_dff1.field("si").connect(datain_dff1_si);
  datain_dff1_so.connect(datain_dff1.field("so"));

  const datain_dff2 = m.instance("datain_dff2", dff_s_39Module, { SIZE: 39 });
  datain_dff2.field("din").connect(datain_dff2_din);
  datain_dff2.field("clk").connect(rclk);
  datain_dff2_q.connect(datain_dff2.field("q"));
  datain_dff2.field("se").connect(real_se);
  datain_dff2.field("si").connect(write_scan_data_hi);
  datain_dff2_so.connect(datain_dff2.field("so"));

  const controlin_dff = m.instance("controlin_dff", dff_s_67Module, { SIZE: 10 });
  controlin_dff.field("din").connect(sehold_cntl_data);
  controlin_dff.field("clk").connect(rclk);
  controlin_dff_q.connect(controlin_dff.field("q"));
  controlin_dff.field("se").connect(real_se);
  controlin_dff.field("si").connect(controlin_dff_si);
  controlin_dff_so.connect(controlin_dff.field("so"));

  const dataout_dff1 = m.instance("dataout_dff1", dff_s_39Module, { SIZE: 39 });
  dataout_dff1.field("din").connect(dataout_dff1_din);
  dataout_dff1.field("clk").connect(rclk);
  dataout_dff1_q.connect(dataout_dff1.field("q"));
  dataout_dff1.field("se").connect(real_se);
  dataout_dff1.field("si").connect(read_scan_data_lo);
  dataout_dff1_so.connect(dataout_dff1.field("so"));

  const dataout_dff2 = m.instance("dataout_dff2", dff_s_39Module, { SIZE: 39 });
  dataout_dff2.field("din").connect(dataout_dff2_din);
  dataout_dff2.field("clk").connect(rclk);
  dataout_dff2_q.connect(dataout_dff2.field("q"));
  dataout_dff2.field("se").connect(real_se);
  dataout_dff2.field("si").connect(dataout_dff2_si);
  dataout_dff2_so.connect(dataout_dff2.field("so"));

  m.at(source, 82, () => real_se.connect(se.and(sehold.not())));
  m.at(source, 85, () => regfile_index.connect(m.cat(ctl_frf_addr, m.lit(0, 1))));
  m.at(source, 87, () => regfile_index_low.connect(m.cat(addr_d1, m.lit(0, 1))));
  m.at(source, 88, () => regfile_index_high.connect(m.cat(addr_d1, m.lit(1, 1))));
  m.at(source, 90, () => sehold_write_data.connect(m.mux(sehold, write_data_d1, dp_frf_data)));
  m.at(source, 91, () => sehold_cntl_data.connect(m.mux(sehold, m.cat(addr_d1, wen_d1, ren_d1), m.cat(ctl_frf_addr, ctl_frf_wen, ctl_frf_ren))));
  const read_data_part = m.cat(
    regfile_high.read(regfile_index_high.bits(7, 1)),
    regfile_low.read(regfile_index_low.bits(7, 1))
  );
  const read_data_part_1 = wen_d1.bits(0);
  const read_data_part_2 = wen_d1.bits(1);
  const read_data_part_3 = m.mux(read_data_part_2.or(read_data_part_1), m.lit(0, 78), read_data_part);
  const read_data_part_4 = ren_d1.not();
  m.at(source, 105, () => read_data.connect(m.mux(read_data_part_4, m.lit(0, 78), read_data_part_3)));
  m.at(source, 120, () => so.connect(read_scan_data_hi.bits(38)));
  const regfile_low_write_en_part = rst_tri_en_negedge.not();
  regfile_low_write_en.connect(read_data_part_1.and(read_data_part_4).and(regfile_low_write_en_part));
  regfile_low_write_addr.connect(regfile_index_low.bits(7, 1));
  regfile_low_write_data.connect(datain_dff2_q);
  regfile_high_write_en.connect(read_data_part_2.and(read_data_part_4).and(regfile_low_write_en_part));
  regfile_high_write_addr.connect(regfile_index_high.bits(7, 1));
  regfile_high_write_data.connect(datain_dff1_q);
  rclk_n.connect(rclk.not());
  datain_dff1_din.connect(sehold_write_data.bits(77, 39));
  datain_dff1_si.connect(m.cat(cntl_scan_data.bits(0), write_scan_data_lo.bits(38, 1)));
  m.at(source, 96, () => write_scan_data_hi.connect(datain_dff1_so));
  datain_dff2_din.connect(sehold_write_data.bits(38, 0));
  m.at(source, 98, () => write_scan_data_lo.connect(datain_dff2_so));
  m.at(source, 100, () => ren_d1.connect(controlin_dff_q.bits(0)));
  m.at(source, 100, () => wen_d1.connect(controlin_dff_q.bits(2, 1)));
  m.at(source, 100, () => addr_d1.connect(controlin_dff_q.bits(9, 3)));
  controlin_dff_si.connect(m.cat(si, cntl_scan_data.bits(9, 1)));
  m.at(source, 101, () => cntl_scan_data.connect(controlin_dff_so));
  dataout_dff1_din.connect(read_data.bits(77, 39));
  m.at(source, 116, () => read_scan_data_hi.connect(dataout_dff1_so));
  dataout_dff2_din.connect(read_data.bits(38, 0));
  dataout_dff2_si.connect(m.cat(read_scan_data_hi.bits(37, 0), write_scan_data_lo.bits(0)));
  m.at(source, 119, () => read_scan_data_lo.connect(dataout_dff2_so));
  m.at(source, 97, () => write_data_d1.connect(m.cat(datain_dff1_q, datain_dff2_q)));
  m.at(source, 117, () => frf_dp_data.connect(m.cat(dataout_dff1_q, dataout_dff2_q)));

  const rclk_n_clock = rclk_n.asClock();
  const rst_tri_en_negedge_reg = m.reg("rst_tri_en_negedge_reg", 1, { clock: rclk_n_clock });
  m.dontTouch(rst_tri_en_negedge_reg);
  rst_tri_en_negedge.connect(rst_tri_en_negedge_reg);
  m.at(source, 141, () => rst_tri_en_negedge_reg.connect(rst_tri_en));

  regfile_low.write(regfile_low_write_addr, regfile_low_write_data, { clock: rclk.asClock(), enable: regfile_low_write_en });
  regfile_high.write(regfile_high_write_addr, regfile_high_write_data, { clock: rclk.asClock(), enable: regfile_high_write_en });
}));
