// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: lsu_tlbdp.v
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
// T1-CPU/lsu/lsu_tlbdp.v:24 (fixed configuration)
import { defineModule } from '@circt/circt';
import dff_sModule from './dff_s.mjs';

const source = "T1-CPU/lsu/lsu_tlbdp.v";
export default defineModule("lsu_tlbdp", m => m.at(source, 24, () => {
  const so = m.output("so", 1);
  const lsu_tlb_rd_data = m.output("lsu_tlb_rd_data", 64);
  const tlb_pgnum_buf = m.output("tlb_pgnum_buf", 30);
  const tlb_pgnum_buf2 = m.output("tlb_pgnum_buf2", 3);
  const tlb_rd_tte_data_ie_buf = m.output("tlb_rd_tte_data_ie_buf", 1);
  const stb_cam_vld = m.output("stb_cam_vld", 1);
  const tte_data_parity_error = m.output("tte_data_parity_error", 1);
  const tte_tag_parity_error = m.output("tte_tag_parity_error", 1);
  const cache_way_hit_buf1 = m.output("cache_way_hit_buf1", 4);
  const cache_way_hit_buf2 = m.output("cache_way_hit_buf2", 4);
  const lsu_tlu_tte_pg_sz_g = m.output("lsu_tlu_tte_pg_sz_g", 3);
  const rclk = m.input("rclk", 1);
  const si = m.input("si", 1);
  const se = m.input("se", 1);
  const tlb_rd_tte_tag = m.input("tlb_rd_tte_tag", 59);
  const tlb_rd_tte_data = m.input("tlb_rd_tte_data", 43);
  const lsu_tlb_data_rd_vld_g = m.input("lsu_tlb_data_rd_vld_g", 1);
  const tlb_pgnum = m.input("tlb_pgnum", 30);
  const asi_internal_m = m.input("asi_internal_m", 1);
  const lsu_alt_space_m = m.input("lsu_alt_space_m", 1);
  const tlb_cam_hit = m.input("tlb_cam_hit", 1);
  const ifu_lsu_ld_inst_e = m.input("ifu_lsu_ld_inst_e", 1);
  const lsu_dtlb_bypass_e = m.input("lsu_dtlb_bypass_e", 1);
  const tlb_rd_tte_data_parity = m.input("tlb_rd_tte_data_parity", 1);
  const tlb_rd_tte_tag_parity = m.input("tlb_rd_tte_tag_parity", 1);
  const cache_way_hit = m.input("cache_way_hit", 4);

  const tlb_rd_tte_data_27_22_sel_buf = m.wire("tlb_rd_tte_data_27_22_sel_buf", 1);
  const tlb_rd_tte_data_21_16_sel_buf = m.wire("tlb_rd_tte_data_21_16_sel_buf", 1);
  const tlb_rd_tte_data_15_13_sel_buf = m.wire("tlb_rd_tte_data_15_13_sel_buf", 1);
  const lsu_tte_pg_sz_b2 = m.wire("lsu_tte_pg_sz_b2", 1);
  const lsu_tte_pg_sz_b1 = m.wire("lsu_tte_pg_sz_b1", 1);
  const lsu_tte_pg_sz_b0 = m.wire("lsu_tte_pg_sz_b0", 1);
  const pg_sz_b0 = m.wire("pg_sz_b0", 1);
  const pg_sz_b1 = m.wire("pg_sz_b1", 1);
  const pg_sz_b2 = m.wire("pg_sz_b2", 1);
  const tlb_tte_data_mx_sel2 = m.wire("tlb_tte_data_mx_sel2", 1);
  const tlb_tte_data_mx_sel1 = m.wire("tlb_tte_data_mx_sel1", 1);
  const tlb_tte_data_mx_sel0 = m.wire("tlb_tte_data_mx_sel0", 1);
  const clk = m.wire("clk", 1);
  const dtlb_bypass_m = m.wire("dtlb_bypass_m", 1);
  const ld_inst_vld_m = m.wire("ld_inst_vld_m", 1);
  const tlb_rd_tte_tag_buf = m.wire("tlb_rd_tte_tag_buf", 59);
  const tlb_rd_tte_data_buf = m.wire("tlb_rd_tte_data_buf", 43);
  const lsu_tte_pg_sz_b1_buf = m.wire("lsu_tte_pg_sz_b1_buf", 1);
  const lsu_tte_pg_sz_b0_buf = m.wire("lsu_tte_pg_sz_b0_buf", 1);
  const lsu_tte_pg_sz_b2_buf = m.wire("lsu_tte_pg_sz_b2_buf", 1);
  const tlb_pgnum_l = m.wire("tlb_pgnum_l", 30);
  const formatted_tte_tag = m.wire("formatted_tte_tag", 64);
  const formatted_tte_data = m.wire("formatted_tte_data", 64);
  const lsu_rd_tte_data_parity = m.wire("lsu_rd_tte_data_parity", 1);
  const lsu_rd_tte_tag_parity = m.wire("lsu_rd_tte_tag_parity", 1);
  const dtlb_bypass_stgm_si = m.wire("dtlb_bypass_stgm_si", 1);
  const ld_inst_vld_stgm_si = m.wire("ld_inst_vld_stgm_si", 1);

  const dtlb_bypass_stgm = m.instance("dtlb_bypass_stgm", dff_sModule, { SIZE: 1 });
  dtlb_bypass_stgm.field("din").connect(lsu_dtlb_bypass_e);
  dtlb_bypass_stgm.field("clk").connect(clk);
  dtlb_bypass_m.connect(dtlb_bypass_stgm.field("q"));
  dtlb_bypass_stgm.field("se").connect(se);
  dtlb_bypass_stgm.field("si").connect(dtlb_bypass_stgm_si);

  const ld_inst_vld_stgm = m.instance("ld_inst_vld_stgm", dff_sModule, { SIZE: 1 });
  ld_inst_vld_stgm.field("din").connect(ifu_lsu_ld_inst_e);
  ld_inst_vld_stgm.field("clk").connect(clk);
  ld_inst_vld_m.connect(ld_inst_vld_stgm.field("q"));
  ld_inst_vld_stgm.field("se").connect(se);
  ld_inst_vld_stgm.field("si").connect(ld_inst_vld_stgm_si);

  m.at(source, 91, () => tlb_tte_data_mx_sel2.connect(tlb_rd_tte_data_27_22_sel_buf));
  m.at(source, 92, () => tlb_tte_data_mx_sel1.connect(tlb_rd_tte_data_21_16_sel_buf));
  m.at(source, 93, () => tlb_tte_data_mx_sel0.connect(tlb_rd_tte_data_15_13_sel_buf));
  m.at(source, 99, () => pg_sz_b0.connect(tlb_tte_data_mx_sel0));
  m.at(source, 101, () => pg_sz_b1.connect(tlb_tte_data_mx_sel2.not().and(tlb_tte_data_mx_sel1).and(tlb_tte_data_mx_sel0)));
  m.at(source, 103, () => pg_sz_b2.connect(tlb_tte_data_mx_sel2.and(tlb_tte_data_mx_sel1).and(tlb_tte_data_mx_sel0)));
  m.at(source, 106, () => lsu_tte_pg_sz_b2.connect(pg_sz_b2));
  m.at(source, 107, () => lsu_tte_pg_sz_b1.connect(pg_sz_b1));
  m.at(source, 108, () => lsu_tte_pg_sz_b0.connect(pg_sz_b0));
  m.at(source, 110, () => lsu_tlu_tte_pg_sz_g.connect(m.cat(pg_sz_b2, pg_sz_b1, pg_sz_b0)));
  m.at(source, 119, () => clk.connect(rclk));
  m.at(source, 134, () => stb_cam_vld.connect(ld_inst_vld_m.and(tlb_cam_hit.or(dtlb_bypass_m)).and(asi_internal_m.and(lsu_alt_space_m).not())));
  m.at(source, 149, () => tlb_rd_tte_tag_buf.connect(tlb_rd_tte_tag));
  m.at(source, 150, () => lsu_tte_pg_sz_b1_buf.connect(lsu_tte_pg_sz_b1));
  m.at(source, 151, () => lsu_tte_pg_sz_b0_buf.connect(lsu_tte_pg_sz_b0));
  m.at(source, 152, () => lsu_tte_pg_sz_b2_buf.connect(lsu_tte_pg_sz_b2));
  m.at(source, 155, () => tlb_pgnum_l.connect(tlb_pgnum.not()));
  m.at(source, 156, () => tlb_pgnum_buf.connect(tlb_pgnum_l.not()));
  m.at(source, 157, () => tlb_pgnum_buf2.connect(tlb_pgnum_l.bits(29, 27).not()));
  m.at(source, 159, () => tlb_rd_tte_data_buf.connect(tlb_rd_tte_data));
  m.at(source, 161, () => tlb_rd_tte_data_ie_buf.connect(tlb_rd_tte_data_buf.bits(9)));
  m.at(source, 162, () => tlb_rd_tte_data_27_22_sel_buf.connect(tlb_rd_tte_data_buf.bits(23)));
  m.at(source, 163, () => tlb_rd_tte_data_21_16_sel_buf.connect(tlb_rd_tte_data_buf.bits(16)));
  m.at(source, 164, () => tlb_rd_tte_data_15_13_sel_buf.connect(tlb_rd_tte_data_buf.bits(12)));
  m.at(source, 173, () => formatted_tte_tag.connect(m.cat(
    tlb_rd_tte_tag_buf.bits(58, 56), tlb_rd_tte_tag_buf.bits(55),
    tlb_rd_tte_tag_buf.bits(54), tlb_rd_tte_tag_buf.bits(27), tlb_rd_tte_tag_buf.bits(17),
    tlb_rd_tte_tag_buf.bits(13), m.cat(...Array(8).fill(tlb_rd_tte_tag_buf.bits(53))),
    tlb_rd_tte_tag_buf.bits(53, 34), tlb_rd_tte_tag_buf.bits(33, 28),
    tlb_rd_tte_tag_buf.bits(23, 18), tlb_rd_tte_tag_buf.bits(16, 14),
    tlb_rd_tte_tag_buf.bits(12, 0)
  )));
  m.at(source, 211, () => formatted_tte_data.connect(m.cat(
    tlb_rd_tte_tag_buf.bits(26), lsu_tte_pg_sz_b1_buf, lsu_tte_pg_sz_b0_buf,
    tlb_rd_tte_data_buf.bits(10), tlb_rd_tte_data_buf.bits(9), m.lit(0, 9), m.lit(0, 1),
    lsu_tte_pg_sz_b2_buf, tlb_rd_tte_tag_buf.bits(24), tlb_rd_tte_data_buf.bits(42),
    tlb_rd_tte_data_buf.bits(23), tlb_rd_tte_data_buf.bits(16),
    tlb_rd_tte_data_buf.bits(12), m.lit(0, 2), m.lit(0, 1),
    tlb_rd_tte_data_buf.bits(41, 30), tlb_rd_tte_data_buf.bits(29, 24),
    tlb_rd_tte_data_buf.bits(22, 17), tlb_rd_tte_data_buf.bits(15, 13), m.lit(0, 6),
    tlb_rd_tte_data_buf.bits(8), tlb_rd_tte_data_buf.bits(7), tlb_rd_tte_data_buf.bits(6),
    tlb_rd_tte_data_buf.bits(5), tlb_rd_tte_data_buf.bits(4), tlb_rd_tte_data_buf.bits(3),
    m.lit(0, 1)
  )));
  m.at(source, 249, () => lsu_tlb_rd_data.connect(m.mux(lsu_tlb_data_rd_vld_g, formatted_tte_data, formatted_tte_tag)));
  m.at(source, 258, () => lsu_rd_tte_data_parity.connect(tlb_rd_tte_data_buf.bits(41, 0).xorR()));
  const lsu_rd_tte_tag_parity_part = m.cat(
    tlb_rd_tte_tag_buf.bits(58, 55), tlb_rd_tte_tag_buf.bits(53, 27),
    tlb_rd_tte_tag_buf.bits(25), tlb_rd_tte_tag_buf.bits(23, 0)
  );
  m.at(source, 259, () => lsu_rd_tte_tag_parity.connect(lsu_rd_tte_tag_parity_part.xorR()));
  m.at(source, 262, () => tte_data_parity_error.connect(tlb_rd_tte_data_parity.xor(lsu_rd_tte_data_parity)));
  m.at(source, 264, () => tte_tag_parity_error.connect(tlb_rd_tte_tag_parity.xor(lsu_rd_tte_tag_parity)));
  m.at(source, 267, () => cache_way_hit_buf1.connect(cache_way_hit));
  m.at(source, 268, () => cache_way_hit_buf2.connect(cache_way_hit));
  dtlb_bypass_stgm_si.connect(m.lit(0, 1));
  ld_inst_vld_stgm_si.connect(m.lit(0, 1));
  so.connect(m.lit(0, 1));
}));
