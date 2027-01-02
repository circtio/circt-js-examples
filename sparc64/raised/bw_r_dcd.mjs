// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: bw_r_dcd.v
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
// T1-common/srams/bw_r_dcd.v:53 (fixed configuration)
import { defineModule } from '@circt/circt';
import lsu_dc_parity_genModule from './lsu_dc_parity_gen.mjs';

const source = "T1-common/srams/bw_r_dcd.v";
export default defineModule("bw_r_dcd", m => m.at(source, 53, () => {
  const so = m.output("so", 1);
  const dcache_rdata_wb = m.output("dcache_rdata_wb", 64);
  const dcache_rparity_wb = m.output("dcache_rparity_wb", 8);
  const dcache_rparity_err_wb = m.output("dcache_rparity_err_wb", 1);
  const dcache_rdata_msb_w0_m = m.output("dcache_rdata_msb_w0_m", 8);
  const dcache_rdata_msb_w1_m = m.output("dcache_rdata_msb_w1_m", 8);
  const dcache_rdata_msb_w2_m = m.output("dcache_rdata_msb_w2_m", 8);
  const dcache_rdata_msb_w3_m = m.output("dcache_rdata_msb_w3_m", 8);
  const dcd_fuse_repair_value = m.output("dcd_fuse_repair_value", 8);
  const dcd_fuse_repair_en = m.output("dcd_fuse_repair_en", 2);
  const dcache_rd_addr_e = m.input("dcache_rd_addr_e", 8);
  const dcache_alt_addr_e = m.input("dcache_alt_addr_e", 8);
  const dcache_rvld_e = m.input("dcache_rvld_e", 1);
  const dcache_wvld_e = m.input("dcache_wvld_e", 1);
  const dcache_wdata_e = m.input("dcache_wdata_e", 144);
  const dcache_wr_rway_e = m.input("dcache_wr_rway_e", 4);
  const dcache_byte_wr_en_e = m.input("dcache_byte_wr_en_e", 16);
  const dcache_alt_rsel_way_e = m.input("dcache_alt_rsel_way_e", 4);
  const dcache_rsel_way_wb = m.input("dcache_rsel_way_wb", 4);
  const dcache_alt_mx_sel_e = m.input("dcache_alt_mx_sel_e", 1);
  const si = m.input("si", 1);
  const se = m.input("se", 1);
  const sehold = m.input("sehold", 1);
  const rst_tri_en = m.input("rst_tri_en", 1);
  const arst_l = m.input("arst_l", 1);
  const rclk = m.input("rclk", 1);
  const dcache_alt_data_w0_m = m.input("dcache_alt_data_w0_m", 64);
  const dcache_arry_data_sel_m = m.input("dcache_arry_data_sel_m", 1);
  const efc_spc_fuse_clk1 = m.input("efc_spc_fuse_clk1", 1);
  const fuse_dcd_wren = m.input("fuse_dcd_wren", 1);
  const fuse_dcd_rid = m.input("fuse_dcd_rid", 3);
  const fuse_dcd_repair_value = m.input("fuse_dcd_repair_value", 8);
  const fuse_dcd_repair_en = m.input("fuse_dcd_repair_en", 2);

  const temp_w0a_reg = m.wire("temp_w0a_reg", 144);
  const temp_w1a_reg = m.wire("temp_w1a_reg", 144);
  const temp_w2a_reg = m.wire("temp_w2a_reg", 144);
  const temp_w3a_reg = m.wire("temp_w3a_reg", 144);
  const temp_w0a = m.wire("temp_w0a", 144);
  const temp_w1a = m.wire("temp_w1a", 144);
  const temp_w2a = m.wire("temp_w2a", 144);
  const temp_w3a = m.wire("temp_w3a", 144);
  const dcache_rwaddr_m = m.wire("dcache_rwaddr_m", 8);
  const dcache_raddr_m = m.wire("dcache_raddr_m", 8);
  const dcache_rvld_m = m.wire("dcache_rvld_m", 1);
  const wvld_m = m.wire("wvld_m", 1);
  const dcache_wdata_m = m.wire("dcache_wdata_m", 144);
  const dcache_wr_rway_m = m.wire("dcache_wr_rway_m", 4);
  const dcache_rdata_w0_wb = m.wire("dcache_rdata_w0_wb", 64);
  const dcache_rdata_w1_wb = m.wire("dcache_rdata_w1_wb", 64);
  const dcache_rdata_w2_wb = m.wire("dcache_rdata_w2_wb", 64);
  const dcache_rdata_w3_wb = m.wire("dcache_rdata_w3_wb", 64);
  const byte_wr_enable = m.wire("byte_wr_enable", 16);
  const dcache_alt_mx_sel_m = m.wire("dcache_alt_mx_sel_m", 1);
  const dcache_alt_mx_sel_wb = m.wire("dcache_alt_mx_sel_wb", 1);
  const dcache_alt_rsel_way_m = m.wire("dcache_alt_rsel_way_m", 4);
  const dcache_alt_rsel_way_wb = m.wire("dcache_alt_rsel_way_wb", 4);
  const dcache_wvld_m = m.wire("dcache_wvld_m", 1);
  const dcache_rdata_w0_m = m.wire("dcache_rdata_w0_m", 64);
  const dcache_rdata_w1_m = m.wire("dcache_rdata_w1_m", 64);
  const dcache_rdata_w2_m = m.wire("dcache_rdata_w2_m", 64);
  const dcache_rdata_w3_m = m.wire("dcache_rdata_w3_m", 64);
  const dcache_rparity_w0_m = m.wire("dcache_rparity_w0_m", 8);
  const dcache_rparity_w1_m = m.wire("dcache_rparity_w1_m", 8);
  const dcache_rparity_w2_m = m.wire("dcache_rparity_w2_m", 8);
  const dcache_rparity_w3_m = m.wire("dcache_rparity_w3_m", 8);
  const rd_parity_err_w0_m = m.wire("rd_parity_err_w0_m", 8);
  const rd_parity_err_w1_m = m.wire("rd_parity_err_w1_m", 8);
  const rd_parity_err_w2_m = m.wire("rd_parity_err_w2_m", 8);
  const rd_parity_err_w3_m = m.wire("rd_parity_err_w3_m", 8);
  const way_mask = m.wire("way_mask", 144);
  const way_mask_inv = m.wire("way_mask_inv", 144);
  const dcache_rwaddr_e = m.wire("dcache_rwaddr_e", 8);
  const dcache_raddr_e = m.wire("dcache_raddr_e", 8);
  const gen_dcache_parity_w0_m = m.wire("gen_dcache_parity_w0_m", 8);
  const gen_dcache_parity_w1_m = m.wire("gen_dcache_parity_w1_m", 8);
  const gen_dcache_parity_w2_m = m.wire("gen_dcache_parity_w2_m", 8);
  const gen_dcache_parity_w3_m = m.wire("gen_dcache_parity_w3_m", 8);
  const clk = m.wire("clk", 1);
  const dcache_msb_w0_m = m.wire("dcache_msb_w0_m", 8);
  const dcache_alt_data_w0_msb_m = m.wire("dcache_alt_data_w0_msb_m", 8);
  const rdata_w0_m = m.wire("rdata_w0_m", 64);
  const rdata_w1_m = m.wire("rdata_w1_m", 64);
  const rdata_w2_m = m.wire("rdata_w2_m", 64);
  const rdata_w3_m = m.wire("rdata_w3_m", 64);
  const dcache_rparity_w0_wb = m.wire("dcache_rparity_w0_wb", 8);
  const dcache_rparity_w1_wb = m.wire("dcache_rparity_w1_wb", 8);
  const dcache_rparity_w2_wb = m.wire("dcache_rparity_w2_wb", 8);
  const dcache_rparity_w3_wb = m.wire("dcache_rparity_w3_wb", 8);
  const rd_parity_err_w0_wb = m.wire("rd_parity_err_w0_wb", 8);
  const rd_parity_err_w1_wb = m.wire("rd_parity_err_w1_wb", 8);
  const rd_parity_err_w2_wb = m.wire("rd_parity_err_w2_wb", 8);
  const rd_parity_err_w3_wb = m.wire("rd_parity_err_w3_wb", 8);
  const rd_parity_err_w0 = m.wire("rd_parity_err_w0", 1);
  const rd_parity_err_w1 = m.wire("rd_parity_err_w1", 1);
  const rd_parity_err_w2 = m.wire("rd_parity_err_w2", 1);
  const rd_parity_err_w3 = m.wire("rd_parity_err_w3", 1);
  const dcache_rd_sel_way_wb = m.wire("dcache_rd_sel_way_wb", 4);
  const clk_n = m.wire("clk_n", 1);
  const w0_write_en = m.wire("w0_write_en", 1);
  const w0_write_addr = m.wire("w0_write_addr", 7);
  const w0_write_data = m.wire("w0_write_data", 144);
  const w1_write_en = m.wire("w1_write_en", 1);
  const w1_write_addr = m.wire("w1_write_addr", 7);
  const w1_write_data = m.wire("w1_write_data", 144);
  const w2_write_en = m.wire("w2_write_en", 1);
  const w2_write_addr = m.wire("w2_write_addr", 7);
  const w2_write_data = m.wire("w2_write_data", 144);
  const w3_write_en = m.wire("w3_write_en", 1);
  const w3_write_addr = m.wire("w3_write_addr", 7);
  const w3_write_data = m.wire("w3_write_data", 144);
  const parity_gen_w0_parity_out = m.wire("parity_gen_w0_parity_out", 8);
  const parity_gen_w1_parity_out = m.wire("parity_gen_w1_parity_out", 8);
  const parity_gen_w2_parity_out = m.wire("parity_gen_w2_parity_out", 8);
  const parity_gen_w3_parity_out = m.wire("parity_gen_w3_parity_out", 8);
  const w0 = m.memory("w0", 144, { depth: 128 });
  const w1 = m.memory("w1", 144, { depth: 128 });
  const w2 = m.memory("w2", 144, { depth: 128 });
  const w3 = m.memory("w3", 144, { depth: 128 });

  const parity_gen_w0 = m.instance("parity_gen_w0", lsu_dc_parity_genModule);
  parity_gen_w0_parity_out.connect(parity_gen_w0.field("parity_out"));
  parity_gen_w0.field("data_in").connect(dcache_rdata_w0_m);

  const parity_gen_w1 = m.instance("parity_gen_w1", lsu_dc_parity_genModule);
  parity_gen_w1_parity_out.connect(parity_gen_w1.field("parity_out"));
  parity_gen_w1.field("data_in").connect(dcache_rdata_w1_m);

  const parity_gen_w2 = m.instance("parity_gen_w2", lsu_dc_parity_genModule);
  parity_gen_w2_parity_out.connect(parity_gen_w2.field("parity_out"));
  parity_gen_w2.field("data_in").connect(dcache_rdata_w2_m);

  const parity_gen_w3 = m.instance("parity_gen_w3", lsu_dc_parity_genModule);
  parity_gen_w3_parity_out.connect(parity_gen_w3.field("parity_out"));
  parity_gen_w3.field("data_in").connect(dcache_rdata_w3_m);

  m.at(source, 199, () => clk.connect(rclk));
  m.at(source, 206, () => dcache_rwaddr_e.connect(m.mux(dcache_alt_mx_sel_e, dcache_alt_addr_e, dcache_rd_addr_e)));
  m.at(source, 209, () => dcache_raddr_e.connect(m.mux(dcache_alt_mx_sel_e, dcache_alt_addr_e, dcache_rd_addr_e)));
  m.at(source, 244, () => dcache_wvld_m.connect(wvld_m.and(rst_tri_en.not())));
  m.at(source, 331, () => temp_w0a.connect(m.mux(dcache_rvld_m, temp_w0a_reg, m.lit(0, 144))));
  m.at(source, 332, () => temp_w1a.connect(m.mux(dcache_rvld_m, temp_w1a_reg, m.lit(0, 144))));
  m.at(source, 333, () => temp_w2a.connect(m.mux(dcache_rvld_m, temp_w2a_reg, m.lit(0, 144))));
  m.at(source, 334, () => temp_w3a.connect(m.mux(dcache_rvld_m, temp_w3a_reg, m.lit(0, 144))));
  const dcache_rdata_w0_m_part = dcache_rwaddr_m.bits(0).not();
  m.at(source, 342, () => dcache_rdata_w0_m.connect(m.mux(dcache_rdata_w0_m_part, temp_w0a.bits(143, 80), temp_w0a.bits(79, 16))));
  m.at(source, 343, () => dcache_rdata_w1_m.connect(m.mux(dcache_rdata_w0_m_part, temp_w1a.bits(143, 80), temp_w1a.bits(79, 16))));
  m.at(source, 344, () => dcache_rdata_w2_m.connect(m.mux(dcache_rdata_w0_m_part, temp_w2a.bits(143, 80), temp_w2a.bits(79, 16))));
  m.at(source, 345, () => dcache_rdata_w3_m.connect(m.mux(dcache_rdata_w0_m_part, temp_w3a.bits(143, 80), temp_w3a.bits(79, 16))));
  m.at(source, 351, () => dcache_msb_w0_m.connect(m.cat(
    dcache_rdata_w0_m.bits(63), dcache_rdata_w0_m.bits(55), dcache_rdata_w0_m.bits(47),
    dcache_rdata_w0_m.bits(39), dcache_rdata_w0_m.bits(31), dcache_rdata_w0_m.bits(23),
    dcache_rdata_w0_m.bits(15), dcache_rdata_w0_m.bits(7)
  )));
  m.at(source, 361, () => dcache_alt_data_w0_msb_m.connect(m.cat(
    dcache_alt_data_w0_m.bits(63), dcache_alt_data_w0_m.bits(55),
    dcache_alt_data_w0_m.bits(47), dcache_alt_data_w0_m.bits(39),
    dcache_alt_data_w0_m.bits(31), dcache_alt_data_w0_m.bits(23),
    dcache_alt_data_w0_m.bits(15), dcache_alt_data_w0_m.bits(7)
  )));
  m.at(source, 372, () => dcache_rdata_msb_w0_m.connect(m.mux(dcache_arry_data_sel_m, dcache_msb_w0_m, dcache_alt_data_w0_msb_m)));
  m.at(source, 376, () => dcache_rdata_msb_w1_m.connect(m.cat(
    dcache_rdata_w1_m.bits(63), dcache_rdata_w1_m.bits(55), dcache_rdata_w1_m.bits(47),
    dcache_rdata_w1_m.bits(39), dcache_rdata_w1_m.bits(31), dcache_rdata_w1_m.bits(23),
    dcache_rdata_w1_m.bits(15), dcache_rdata_w1_m.bits(7)
  )));
  m.at(source, 386, () => dcache_rdata_msb_w2_m.connect(m.cat(
    dcache_rdata_w2_m.bits(63), dcache_rdata_w2_m.bits(55), dcache_rdata_w2_m.bits(47),
    dcache_rdata_w2_m.bits(39), dcache_rdata_w2_m.bits(31), dcache_rdata_w2_m.bits(23),
    dcache_rdata_w2_m.bits(15), dcache_rdata_w2_m.bits(7)
  )));
  m.at(source, 396, () => dcache_rdata_msb_w3_m.connect(m.cat(
    dcache_rdata_w3_m.bits(63), dcache_rdata_w3_m.bits(55), dcache_rdata_w3_m.bits(47),
    dcache_rdata_w3_m.bits(39), dcache_rdata_w3_m.bits(31), dcache_rdata_w3_m.bits(23),
    dcache_rdata_w3_m.bits(15), dcache_rdata_w3_m.bits(7)
  )));
  m.at(source, 413, () => rdata_w0_m.connect(m.mux(dcache_arry_data_sel_m, dcache_rdata_w0_m, dcache_alt_data_w0_m)));
  m.at(source, 417, () => rdata_w1_m.connect(dcache_rdata_w1_m));
  m.at(source, 418, () => rdata_w2_m.connect(dcache_rdata_w2_m));
  m.at(source, 419, () => rdata_w3_m.connect(dcache_rdata_w3_m));
  m.at(source, 422, () => dcache_rparity_w0_m.connect(m.mux(dcache_rdata_w0_m_part, temp_w0a.bits(15, 8), temp_w0a.bits(7, 0))));
  m.at(source, 423, () => dcache_rparity_w1_m.connect(m.mux(dcache_rdata_w0_m_part, temp_w1a.bits(15, 8), temp_w1a.bits(7, 0))));
  m.at(source, 424, () => dcache_rparity_w2_m.connect(m.mux(dcache_rdata_w0_m_part, temp_w2a.bits(15, 8), temp_w2a.bits(7, 0))));
  m.at(source, 425, () => dcache_rparity_w3_m.connect(m.mux(dcache_rdata_w0_m_part, temp_w3a.bits(15, 8), temp_w3a.bits(7, 0))));
  m.at(source, 469, () => rd_parity_err_w0_m.connect(m.mux(dcache_rvld_m, dcache_rparity_w0_m.xor(gen_dcache_parity_w0_m), m.lit(255, 8))));
  m.at(source, 478, () => rd_parity_err_w1_m.connect(m.mux(dcache_rvld_m, dcache_rparity_w1_m.xor(gen_dcache_parity_w1_m), m.lit(255, 8))));
  m.at(source, 485, () => rd_parity_err_w2_m.connect(m.mux(dcache_rvld_m, dcache_rparity_w2_m.xor(gen_dcache_parity_w2_m), m.lit(255, 8))));
  m.at(source, 492, () => rd_parity_err_w3_m.connect(m.mux(dcache_rvld_m, dcache_rparity_w3_m.xor(gen_dcache_parity_w3_m), m.lit(255, 8))));
  m.at(source, 500, () => dcache_rd_sel_way_wb.connect(m.mux(dcache_alt_mx_sel_wb, dcache_alt_rsel_way_wb, dcache_rsel_way_wb)));
  const dcache_rdata_wb_part = dcache_rd_sel_way_wb.bits(3);
  const dcache_rdata_wb_part_1 = dcache_rd_sel_way_wb.bits(2);
  const dcache_rdata_wb_part_2 = dcache_rd_sel_way_wb.bits(1);
  const dcache_rdata_wb_part_3 = dcache_rd_sel_way_wb.bits(0);
  const dcache_rdata_wb_part_4 = m.mux(dcache_rdata_wb_part_3, dcache_rdata_w0_wb, m.lit(0, 64)).or(m.mux(dcache_rdata_wb_part_2, dcache_rdata_w1_wb, m.lit(0, 64)));
  const dcache_rdata_wb_part_5 = dcache_rdata_wb_part_4.or(m.mux(dcache_rdata_wb_part_1, dcache_rdata_w2_wb, m.lit(0, 64)));
  m.at(source, 503, () => dcache_rdata_wb.connect(dcache_rdata_wb_part_5.or(m.mux(dcache_rdata_wb_part, dcache_rdata_w3_wb, m.lit(0, 64)))));
  m.at(source, 510, () => rd_parity_err_w0.connect(rd_parity_err_w0_wb.orR()));
  m.at(source, 511, () => rd_parity_err_w1.connect(rd_parity_err_w1_wb.orR()));
  m.at(source, 512, () => rd_parity_err_w2.connect(rd_parity_err_w2_wb.orR()));
  m.at(source, 513, () => rd_parity_err_w3.connect(rd_parity_err_w3_wb.orR()));
  const dcache_rparity_err_wb_part = rd_parity_err_w3.and(dcache_rdata_wb_part).or(rd_parity_err_w2.and(dcache_rdata_wb_part_1));
  const dcache_rparity_err_wb_part_1 = dcache_rparity_err_wb_part.or(rd_parity_err_w1.and(dcache_rdata_wb_part_2));
  m.at(source, 515, () => dcache_rparity_err_wb.connect(dcache_rparity_err_wb_part_1.or(rd_parity_err_w0.and(dcache_rdata_wb_part_3))));
  const dcache_rparity_wb_part = m.mux(dcache_rdata_wb_part_1, dcache_rparity_w2_wb, m.lit(0, 8));
  const dcache_rparity_wb_part_1 = m.mux(dcache_rdata_wb_part_2, dcache_rparity_w1_wb, m.lit(0, 8));
  const dcache_rparity_wb_part_2 = m.mux(dcache_rdata_wb_part_3, dcache_rparity_w0_wb, m.lit(0, 8));
  const dcache_rparity_wb_part_3 = dcache_rparity_wb_part_2.or(dcache_rparity_wb_part_1).or(dcache_rparity_wb_part);
  m.at(source, 545, () => dcache_rparity_wb.connect(dcache_rparity_wb_part_3.or(m.mux(dcache_rdata_wb_part, dcache_rparity_w3_wb, m.lit(0, 8)))));
  m.at(source, 560, () => way_mask.connect(m.cat(
    m.cat(...Array(8).fill(byte_wr_enable.bits(15))),
    m.cat(...Array(8).fill(byte_wr_enable.bits(14))),
    m.cat(...Array(8).fill(byte_wr_enable.bits(13))),
    m.cat(...Array(8).fill(byte_wr_enable.bits(12))),
    m.cat(...Array(8).fill(byte_wr_enable.bits(11))),
    m.cat(...Array(8).fill(byte_wr_enable.bits(10))),
    m.cat(...Array(8).fill(byte_wr_enable.bits(9))),
    m.cat(...Array(8).fill(byte_wr_enable.bits(8))),
    m.cat(...Array(8).fill(byte_wr_enable.bits(7))),
    m.cat(...Array(8).fill(byte_wr_enable.bits(6))),
    m.cat(...Array(8).fill(byte_wr_enable.bits(5))),
    m.cat(...Array(8).fill(byte_wr_enable.bits(4))),
    m.cat(...Array(8).fill(byte_wr_enable.bits(3))),
    m.cat(...Array(8).fill(byte_wr_enable.bits(2))),
    m.cat(...Array(8).fill(byte_wr_enable.bits(1))),
    m.cat(...Array(8).fill(byte_wr_enable.bits(0))), byte_wr_enable
  )));
  m.at(source, 568, () => way_mask_inv.connect(way_mask.not()));
  clk_n.connect(clk.not());
  w0_write_en.connect(dcache_wvld_m.and(dcache_wr_rway_m.bits(0)));
  w0_write_addr.connect(dcache_rwaddr_m.bits(7, 1));
  const w0_write_data_part = dcache_wdata_m.and(way_mask);
  w0_write_data.connect(temp_w0a_reg.and(way_mask_inv).or(w0_write_data_part));
  w1_write_en.connect(dcache_wvld_m.and(dcache_wr_rway_m.bits(1)));
  w1_write_addr.connect(dcache_rwaddr_m.bits(7, 1));
  w1_write_data.connect(temp_w1a_reg.and(way_mask_inv).or(w0_write_data_part));
  w2_write_en.connect(dcache_wvld_m.and(dcache_wr_rway_m.bits(2)));
  w2_write_addr.connect(dcache_rwaddr_m.bits(7, 1));
  w2_write_data.connect(temp_w2a_reg.and(way_mask_inv).or(w0_write_data_part));
  w3_write_en.connect(dcache_wvld_m.and(dcache_wr_rway_m.bits(3)));
  w3_write_addr.connect(dcache_rwaddr_m.bits(7, 1));
  w3_write_data.connect(temp_w3a_reg.and(way_mask_inv).or(w0_write_data_part));
  m.at(source, 466, () => gen_dcache_parity_w0_m.connect(parity_gen_w0_parity_out));
  m.at(source, 475, () => gen_dcache_parity_w1_m.connect(parity_gen_w1_parity_out));
  m.at(source, 483, () => gen_dcache_parity_w2_m.connect(parity_gen_w2_parity_out));
  m.at(source, 490, () => gen_dcache_parity_w3_m.connect(parity_gen_w3_parity_out));
  dcd_fuse_repair_en.connect(m.lit(0, 2));
  dcd_fuse_repair_value.connect(m.lit(0, 8));
  so.connect(m.lit(0, 1));

  const clk_clock = clk.asClock();
  const dcache_alt_mx_sel_m_reg = m.reg("dcache_alt_mx_sel_m_reg", 1, { clock: clk_clock });
  m.dontTouch(dcache_alt_mx_sel_m_reg);
  dcache_alt_mx_sel_m.connect(dcache_alt_mx_sel_m_reg);
  m.at(source, 212, () => dcache_alt_mx_sel_m_reg.connect(m.mux(sehold, dcache_alt_mx_sel_m, dcache_alt_mx_sel_e)));
  const dcache_alt_rsel_way_m_reg = m.reg("dcache_alt_rsel_way_m_reg", 4, { clock: clk_clock });
  m.dontTouch(dcache_alt_rsel_way_m_reg);
  dcache_alt_rsel_way_m.connect(dcache_alt_rsel_way_m_reg);
  m.at(source, 212, () => dcache_alt_rsel_way_m_reg.connect(m.mux(sehold, dcache_alt_rsel_way_m, dcache_alt_rsel_way_e)));
  const dcache_rwaddr_m_reg = m.reg("dcache_rwaddr_m_reg", 8, { clock: clk_clock });
  m.dontTouch(dcache_rwaddr_m_reg);
  dcache_rwaddr_m.connect(dcache_rwaddr_m_reg);
  m.at(source, 212, () => dcache_rwaddr_m_reg.connect(m.mux(sehold, dcache_rwaddr_m, dcache_rwaddr_e)));
  const dcache_raddr_m_reg = m.reg("dcache_raddr_m_reg", 8, { clock: clk_clock });
  m.dontTouch(dcache_raddr_m_reg);
  dcache_raddr_m.connect(dcache_raddr_m_reg);
  m.at(source, 212, () => dcache_raddr_m_reg.connect(m.mux(sehold, dcache_raddr_m, dcache_raddr_e)));
  const dcache_rvld_m_reg = m.reg("dcache_rvld_m_reg", 1, { clock: clk_clock });
  m.dontTouch(dcache_rvld_m_reg);
  dcache_rvld_m.connect(dcache_rvld_m_reg);
  m.at(source, 212, () => dcache_rvld_m_reg.connect(m.mux(sehold, dcache_rvld_m, dcache_rvld_e)));
  const wvld_m_reg = m.reg("wvld_m_reg", 1, { clock: clk_clock });
  m.dontTouch(wvld_m_reg);
  wvld_m.connect(wvld_m_reg);
  m.at(source, 212, () => wvld_m_reg.connect(m.mux(sehold, wvld_m, dcache_wvld_e)));
  const dcache_wdata_m_reg = m.reg("dcache_wdata_m_reg", 144, { clock: clk_clock });
  m.dontTouch(dcache_wdata_m_reg);
  dcache_wdata_m.connect(dcache_wdata_m_reg);
  m.at(source, 212, () => dcache_wdata_m_reg.connect(m.mux(sehold, dcache_wdata_m, dcache_wdata_e)));
  const dcache_wr_rway_m_reg = m.reg("dcache_wr_rway_m_reg", 4, { clock: clk_clock });
  m.dontTouch(dcache_wr_rway_m_reg);
  dcache_wr_rway_m.connect(dcache_wr_rway_m_reg);
  m.at(source, 212, () => dcache_wr_rway_m_reg.connect(m.mux(sehold, dcache_wr_rway_m, dcache_wr_rway_e)));
  const byte_wr_enable_reg = m.reg("byte_wr_enable_reg", 16, { clock: clk_clock });
  m.dontTouch(byte_wr_enable_reg);
  byte_wr_enable.connect(byte_wr_enable_reg);
  m.at(source, 212, () => byte_wr_enable_reg.connect(m.mux(sehold, byte_wr_enable, dcache_byte_wr_en_e)));

  const clk_clock_1 = clk.asClock();
  const dcache_alt_mx_sel_wb_reg = m.reg("dcache_alt_mx_sel_wb_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(dcache_alt_mx_sel_wb_reg);
  dcache_alt_mx_sel_wb.connect(dcache_alt_mx_sel_wb_reg);
  m.at(source, 234, () => dcache_alt_mx_sel_wb_reg.connect(m.mux(sehold, dcache_alt_mx_sel_wb, dcache_alt_mx_sel_m)));
  const dcache_alt_rsel_way_wb_reg = m.reg("dcache_alt_rsel_way_wb_reg", 4, { clock: clk_clock_1 });
  m.dontTouch(dcache_alt_rsel_way_wb_reg);
  dcache_alt_rsel_way_wb.connect(dcache_alt_rsel_way_wb_reg);
  m.at(source, 234, () => dcache_alt_rsel_way_wb_reg.connect(m.mux(sehold, dcache_alt_rsel_way_wb, dcache_alt_rsel_way_m)));

  const clk_clock_2 = clk.asClock();
  const temp_w0a_reg_reg = m.reg("temp_w0a_reg_reg", 144, { clock: clk_clock_2 });
  m.dontTouch(temp_w0a_reg_reg);
  temp_w0a_reg.connect(temp_w0a_reg_reg);
  const temp_w0a_reg_part = dcache_raddr_e.bits(7, 1);
  m.at(source, 307, () => temp_w0a_reg_reg.connect(w0.read(temp_w0a_reg_part)));
  const temp_w1a_reg_reg = m.reg("temp_w1a_reg_reg", 144, { clock: clk_clock_2 });
  m.dontTouch(temp_w1a_reg_reg);
  temp_w1a_reg.connect(temp_w1a_reg_reg);
  m.at(source, 307, () => temp_w1a_reg_reg.connect(w1.read(temp_w0a_reg_part)));
  const temp_w2a_reg_reg = m.reg("temp_w2a_reg_reg", 144, { clock: clk_clock_2 });
  m.dontTouch(temp_w2a_reg_reg);
  temp_w2a_reg.connect(temp_w2a_reg_reg);
  m.at(source, 307, () => temp_w2a_reg_reg.connect(w2.read(temp_w0a_reg_part)));
  const temp_w3a_reg_reg = m.reg("temp_w3a_reg_reg", 144, { clock: clk_clock_2 });
  m.dontTouch(temp_w3a_reg_reg);
  temp_w3a_reg.connect(temp_w3a_reg_reg);
  m.at(source, 307, () => temp_w3a_reg_reg.connect(w3.read(temp_w0a_reg_part)));

  const clk_clock_3 = clk.asClock();
  const dcache_rdata_w0_wb_reg = m.reg("dcache_rdata_w0_wb_reg", 64, { clock: clk_clock_3 });
  m.dontTouch(dcache_rdata_w0_wb_reg);
  dcache_rdata_w0_wb.connect(dcache_rdata_w0_wb_reg);
  m.at(source, 439, () => dcache_rdata_w0_wb_reg.connect(rdata_w0_m));
  const dcache_rdata_w1_wb_reg = m.reg("dcache_rdata_w1_wb_reg", 64, { clock: clk_clock_3 });
  m.dontTouch(dcache_rdata_w1_wb_reg);
  dcache_rdata_w1_wb.connect(dcache_rdata_w1_wb_reg);
  m.at(source, 439, () => dcache_rdata_w1_wb_reg.connect(rdata_w1_m));
  const dcache_rdata_w2_wb_reg = m.reg("dcache_rdata_w2_wb_reg", 64, { clock: clk_clock_3 });
  m.dontTouch(dcache_rdata_w2_wb_reg);
  dcache_rdata_w2_wb.connect(dcache_rdata_w2_wb_reg);
  m.at(source, 439, () => dcache_rdata_w2_wb_reg.connect(rdata_w2_m));
  const dcache_rdata_w3_wb_reg = m.reg("dcache_rdata_w3_wb_reg", 64, { clock: clk_clock_3 });
  m.dontTouch(dcache_rdata_w3_wb_reg);
  dcache_rdata_w3_wb.connect(dcache_rdata_w3_wb_reg);
  m.at(source, 439, () => dcache_rdata_w3_wb_reg.connect(rdata_w3_m));
  const dcache_rparity_w0_wb_reg = m.reg("dcache_rparity_w0_wb_reg", 8, { clock: clk_clock_3 });
  m.dontTouch(dcache_rparity_w0_wb_reg);
  dcache_rparity_w0_wb.connect(dcache_rparity_w0_wb_reg);
  m.at(source, 439, () => dcache_rparity_w0_wb_reg.connect(dcache_rparity_w0_m));
  const dcache_rparity_w1_wb_reg = m.reg("dcache_rparity_w1_wb_reg", 8, { clock: clk_clock_3 });
  m.dontTouch(dcache_rparity_w1_wb_reg);
  dcache_rparity_w1_wb.connect(dcache_rparity_w1_wb_reg);
  m.at(source, 439, () => dcache_rparity_w1_wb_reg.connect(dcache_rparity_w1_m));
  const dcache_rparity_w2_wb_reg = m.reg("dcache_rparity_w2_wb_reg", 8, { clock: clk_clock_3 });
  m.dontTouch(dcache_rparity_w2_wb_reg);
  dcache_rparity_w2_wb.connect(dcache_rparity_w2_wb_reg);
  m.at(source, 439, () => dcache_rparity_w2_wb_reg.connect(dcache_rparity_w2_m));
  const dcache_rparity_w3_wb_reg = m.reg("dcache_rparity_w3_wb_reg", 8, { clock: clk_clock_3 });
  m.dontTouch(dcache_rparity_w3_wb_reg);
  dcache_rparity_w3_wb.connect(dcache_rparity_w3_wb_reg);
  m.at(source, 439, () => dcache_rparity_w3_wb_reg.connect(dcache_rparity_w3_m));
  const rd_parity_err_w0_wb_reg = m.reg("rd_parity_err_w0_wb_reg", 8, { clock: clk_clock_3 });
  m.dontTouch(rd_parity_err_w0_wb_reg);
  rd_parity_err_w0_wb.connect(rd_parity_err_w0_wb_reg);
  m.at(source, 439, () => rd_parity_err_w0_wb_reg.connect(rd_parity_err_w0_m));
  const rd_parity_err_w1_wb_reg = m.reg("rd_parity_err_w1_wb_reg", 8, { clock: clk_clock_3 });
  m.dontTouch(rd_parity_err_w1_wb_reg);
  rd_parity_err_w1_wb.connect(rd_parity_err_w1_wb_reg);
  m.at(source, 439, () => rd_parity_err_w1_wb_reg.connect(rd_parity_err_w1_m));
  const rd_parity_err_w2_wb_reg = m.reg("rd_parity_err_w2_wb_reg", 8, { clock: clk_clock_3 });
  m.dontTouch(rd_parity_err_w2_wb_reg);
  rd_parity_err_w2_wb.connect(rd_parity_err_w2_wb_reg);
  m.at(source, 439, () => rd_parity_err_w2_wb_reg.connect(rd_parity_err_w2_m));
  const rd_parity_err_w3_wb_reg = m.reg("rd_parity_err_w3_wb_reg", 8, { clock: clk_clock_3 });
  m.dontTouch(rd_parity_err_w3_wb_reg);
  rd_parity_err_w3_wb.connect(rd_parity_err_w3_wb_reg);
  m.at(source, 439, () => rd_parity_err_w3_wb_reg.connect(rd_parity_err_w3_m));

  w0.write(w0_write_addr, w0_write_data, { clock: clk_n.asClock(), enable: w0_write_en });
  w1.write(w1_write_addr, w1_write_data, { clock: clk_n.asClock(), enable: w1_write_en });
  w2.write(w2_write_addr, w2_write_data, { clock: clk_n.asClock(), enable: w2_write_en });
  w3.write(w3_write_addr, w3_write_data, { clock: clk_n.asClock(), enable: w3_write_en });
}));
