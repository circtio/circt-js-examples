// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: bw_r_scm.v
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
// T1-common/srams/bw_r_scm.v:53 (fixed configuration)
// Specialized for unpacked_array at T1-common/srams/bw_r_scm.v:101.
import { defineModule } from '@circt/circt';

const source = "T1-common/srams/bw_r_scm.v";
export default defineModule("bw_r_scm", m => m.at(source, 53, () => {
  const stb_rdata_ramc = m.output("stb_rdata_ramc", 45);
  const stb_ld_full_raw = m.output("stb_ld_full_raw", 8);
  const stb_ld_partial_raw = m.output("stb_ld_partial_raw", 8);
  const stb_cam_hit_ptr = m.output("stb_cam_hit_ptr", 3);
  const stb_cam_hit = m.output("stb_cam_hit", 1);
  const stb_cam_mhit = m.output("stb_cam_mhit", 1);
  const stb_cam_data = m.input("stb_cam_data", 30);
  const stb_alt_wr_data = m.input("stb_alt_wr_data", 30);
  const stb_camwr_data = m.input("stb_camwr_data", 15);
  const stb_alt_wsel = m.input("stb_alt_wsel", 1);
  const stb_cam_vld = m.input("stb_cam_vld", 1);
  const stb_cam_cm_tid = m.input("stb_cam_cm_tid", 2);
  const stb_cam_sqsh_msk = m.input("stb_cam_sqsh_msk", 8);
  const stb_cam_rw_ptr = m.input("stb_cam_rw_ptr", 3);
  const stb_cam_wptr_vld = m.input("stb_cam_wptr_vld", 1);
  const stb_cam_rptr_vld = m.input("stb_cam_rptr_vld", 1);
  const stb_cam_rw_tid = m.input("stb_cam_rw_tid", 2);
  const stb_quad_ld_cam = m.input("stb_quad_ld_cam", 1);
  const rclk = m.input("rclk", 1);
  const rst_tri_en = m.input("rst_tri_en", 1);

  const ramc_entry = m.wire("ramc_entry", 45);
  const cam_tag = m.wire("cam_tag", 37);
  const ptag_hit = m.wire("ptag_hit", 32);
  const cam_bmask = m.wire("cam_bmask", 8);
  const byte_match = m.wire("byte_match", 32);
  const byte_overlap = m.wire("byte_overlap", 32);
  const alt_wr_data = m.wire("alt_wr_data", 30);
  const pipe_wr_data = m.wire("pipe_wr_data", 30);
  const camwr_data = m.wire("camwr_data", 15);
  const wptr_vld = m.wire("wptr_vld", 1);
  const rptr_vld_tmp = m.wire("rptr_vld_tmp", 1);
  const cam_tid = m.wire("cam_tid", 2);
  const alt_wsel = m.wire("alt_wsel", 1);
  const rptr_vld = m.wire("rptr_vld", 1);
  const ldq = m.wire("ldq", 1);
  const sqsh_msk = m.wire("sqsh_msk", 8);
  const ptag_hit_mx = m.wire("ptag_hit_mx", 8);
  const byte_overlap_mx = m.wire("byte_overlap_mx", 8);
  const byte_match_mx = m.wire("byte_match_mx", 8);
  const cam_hit = m.wire("cam_hit", 8);
  const wdata_ramc = m.wire("wdata_ramc", 45);
  const cam_data = m.wire("cam_data", 45);
  const wr_data = m.wire("wr_data", 30);
  const stb_addr = m.wire("stb_addr", 5);
  const scan_ena = m.wire("scan_ena", 1);
  const stb_camwr_data_d = m.wire("stb_camwr_data_d", 15);
  const ldq_d = m.wire("ldq_d", 1);
  const stb_cam_vld_d = m.wire("stb_cam_vld_d", 1);
  const scan_ena_d = m.wire("scan_ena_d", 1);
  const rclk_n = m.wire("rclk_n", 1);
  const stb_ramc_write_en = m.wire("stb_ramc_write_en", 1);
  const stb_ramc_d_write_en = m.wire("stb_ramc_d_write_en", 1);
  const stb_ramc_d_write_addr = m.wire("stb_ramc_d_write_addr", 32);
  const stb_ramc_d_write_data = m.wire("stb_ramc_d_write_data", 45);
  const stb_ramc_d_write_en_2 = m.wire("stb_ramc_d_write_en_2", 1);
  const stb_ramc_d_write_addr_2 = m.wire("stb_ramc_d_write_addr_2", 32);
  const stb_ramc_d_write_data_2 = m.wire("stb_ramc_d_write_data_2", 45);
  const stb_ramc_d_write_en_3 = m.wire("stb_ramc_d_write_en_3", 1);
  const stb_ramc_d_write_addr_3 = m.wire("stb_ramc_d_write_addr_3", 32);
  const stb_ramc_d_write_data_3 = m.wire("stb_ramc_d_write_data_3", 45);
  const stb_ramc_d_write_en_4 = m.wire("stb_ramc_d_write_en_4", 1);
  const stb_ramc_d_write_addr_4 = m.wire("stb_ramc_d_write_addr_4", 32);
  const stb_ramc_d_write_data_4 = m.wire("stb_ramc_d_write_data_4", 45);
  const stb_ramc_d_write_en_5 = m.wire("stb_ramc_d_write_en_5", 1);
  const stb_ramc_d_write_addr_5 = m.wire("stb_ramc_d_write_addr_5", 32);
  const stb_ramc_d_write_data_5 = m.wire("stb_ramc_d_write_data_5", 45);
  const stb_ramc_d_write_en_6 = m.wire("stb_ramc_d_write_en_6", 1);
  const stb_ramc_d_write_addr_6 = m.wire("stb_ramc_d_write_addr_6", 32);
  const stb_ramc_d_write_data_6 = m.wire("stb_ramc_d_write_data_6", 45);
  const stb_ramc_d_write_en_7 = m.wire("stb_ramc_d_write_en_7", 1);
  const stb_ramc_d_write_addr_7 = m.wire("stb_ramc_d_write_addr_7", 32);
  const stb_ramc_d_write_data_7 = m.wire("stb_ramc_d_write_data_7", 45);
  const stb_ramc_d_write_en_8 = m.wire("stb_ramc_d_write_en_8", 1);
  const stb_ramc_d_write_addr_8 = m.wire("stb_ramc_d_write_addr_8", 32);
  const stb_ramc_d_write_data_8 = m.wire("stb_ramc_d_write_data_8", 45);
  const stb_ramc_d_write_en_9 = m.wire("stb_ramc_d_write_en_9", 1);
  const stb_ramc_d_write_addr_9 = m.wire("stb_ramc_d_write_addr_9", 32);
  const stb_ramc_d_write_data_9 = m.wire("stb_ramc_d_write_data_9", 45);
  const stb_ramc_d_write_en_10 = m.wire("stb_ramc_d_write_en_10", 1);
  const stb_ramc_d_write_addr_10 = m.wire("stb_ramc_d_write_addr_10", 32);
  const stb_ramc_d_write_data_10 = m.wire("stb_ramc_d_write_data_10", 45);
  const stb_ramc_d_write_en_11 = m.wire("stb_ramc_d_write_en_11", 1);
  const stb_ramc_d_write_addr_11 = m.wire("stb_ramc_d_write_addr_11", 32);
  const stb_ramc_d_write_data_11 = m.wire("stb_ramc_d_write_data_11", 45);
  const stb_ramc_d_write_en_12 = m.wire("stb_ramc_d_write_en_12", 1);
  const stb_ramc_d_write_addr_12 = m.wire("stb_ramc_d_write_addr_12", 32);
  const stb_ramc_d_write_data_12 = m.wire("stb_ramc_d_write_data_12", 45);
  const stb_ramc_d_write_en_13 = m.wire("stb_ramc_d_write_en_13", 1);
  const stb_ramc_d_write_addr_13 = m.wire("stb_ramc_d_write_addr_13", 32);
  const stb_ramc_d_write_data_13 = m.wire("stb_ramc_d_write_data_13", 45);
  const stb_ramc_d_write_en_14 = m.wire("stb_ramc_d_write_en_14", 1);
  const stb_ramc_d_write_addr_14 = m.wire("stb_ramc_d_write_addr_14", 32);
  const stb_ramc_d_write_data_14 = m.wire("stb_ramc_d_write_data_14", 45);
  const stb_ramc_d_write_en_15 = m.wire("stb_ramc_d_write_en_15", 1);
  const stb_ramc_d_write_addr_15 = m.wire("stb_ramc_d_write_addr_15", 32);
  const stb_ramc_d_write_data_15 = m.wire("stb_ramc_d_write_data_15", 45);
  const stb_ramc_d_write_en_16 = m.wire("stb_ramc_d_write_en_16", 1);
  const stb_ramc_d_write_addr_16 = m.wire("stb_ramc_d_write_addr_16", 32);
  const stb_ramc_d_write_data_16 = m.wire("stb_ramc_d_write_data_16", 45);
  const stb_ramc_d_write_en_17 = m.wire("stb_ramc_d_write_en_17", 1);
  const stb_ramc_d_write_addr_17 = m.wire("stb_ramc_d_write_addr_17", 32);
  const stb_ramc_d_write_data_17 = m.wire("stb_ramc_d_write_data_17", 45);
  const stb_ramc_d_write_en_18 = m.wire("stb_ramc_d_write_en_18", 1);
  const stb_ramc_d_write_addr_18 = m.wire("stb_ramc_d_write_addr_18", 32);
  const stb_ramc_d_write_data_18 = m.wire("stb_ramc_d_write_data_18", 45);
  const stb_ramc_d_write_en_19 = m.wire("stb_ramc_d_write_en_19", 1);
  const stb_ramc_d_write_addr_19 = m.wire("stb_ramc_d_write_addr_19", 32);
  const stb_ramc_d_write_data_19 = m.wire("stb_ramc_d_write_data_19", 45);
  const stb_ramc_d_write_en_20 = m.wire("stb_ramc_d_write_en_20", 1);
  const stb_ramc_d_write_addr_20 = m.wire("stb_ramc_d_write_addr_20", 32);
  const stb_ramc_d_write_data_20 = m.wire("stb_ramc_d_write_data_20", 45);
  const stb_ramc_d_write_en_21 = m.wire("stb_ramc_d_write_en_21", 1);
  const stb_ramc_d_write_addr_21 = m.wire("stb_ramc_d_write_addr_21", 32);
  const stb_ramc_d_write_data_21 = m.wire("stb_ramc_d_write_data_21", 45);
  const stb_ramc_d_write_en_22 = m.wire("stb_ramc_d_write_en_22", 1);
  const stb_ramc_d_write_addr_22 = m.wire("stb_ramc_d_write_addr_22", 32);
  const stb_ramc_d_write_data_22 = m.wire("stb_ramc_d_write_data_22", 45);
  const stb_ramc_d_write_en_23 = m.wire("stb_ramc_d_write_en_23", 1);
  const stb_ramc_d_write_addr_23 = m.wire("stb_ramc_d_write_addr_23", 32);
  const stb_ramc_d_write_data_23 = m.wire("stb_ramc_d_write_data_23", 45);
  const stb_ramc_d_write_en_24 = m.wire("stb_ramc_d_write_en_24", 1);
  const stb_ramc_d_write_addr_24 = m.wire("stb_ramc_d_write_addr_24", 32);
  const stb_ramc_d_write_data_24 = m.wire("stb_ramc_d_write_data_24", 45);
  const stb_ramc_d_write_en_25 = m.wire("stb_ramc_d_write_en_25", 1);
  const stb_ramc_d_write_addr_25 = m.wire("stb_ramc_d_write_addr_25", 32);
  const stb_ramc_d_write_data_25 = m.wire("stb_ramc_d_write_data_25", 45);
  const stb_ramc_d_write_en_26 = m.wire("stb_ramc_d_write_en_26", 1);
  const stb_ramc_d_write_addr_26 = m.wire("stb_ramc_d_write_addr_26", 32);
  const stb_ramc_d_write_data_26 = m.wire("stb_ramc_d_write_data_26", 45);
  const stb_ramc_d_write_en_27 = m.wire("stb_ramc_d_write_en_27", 1);
  const stb_ramc_d_write_addr_27 = m.wire("stb_ramc_d_write_addr_27", 32);
  const stb_ramc_d_write_data_27 = m.wire("stb_ramc_d_write_data_27", 45);
  const stb_ramc_d_write_en_28 = m.wire("stb_ramc_d_write_en_28", 1);
  const stb_ramc_d_write_addr_28 = m.wire("stb_ramc_d_write_addr_28", 32);
  const stb_ramc_d_write_data_28 = m.wire("stb_ramc_d_write_data_28", 45);
  const stb_ramc_d_write_en_29 = m.wire("stb_ramc_d_write_en_29", 1);
  const stb_ramc_d_write_addr_29 = m.wire("stb_ramc_d_write_addr_29", 32);
  const stb_ramc_d_write_data_29 = m.wire("stb_ramc_d_write_data_29", 45);
  const stb_ramc_d_write_en_30 = m.wire("stb_ramc_d_write_en_30", 1);
  const stb_ramc_d_write_addr_30 = m.wire("stb_ramc_d_write_addr_30", 32);
  const stb_ramc_d_write_data_30 = m.wire("stb_ramc_d_write_data_30", 45);
  const stb_ramc_d_write_en_31 = m.wire("stb_ramc_d_write_en_31", 1);
  const stb_ramc_d_write_addr_31 = m.wire("stb_ramc_d_write_addr_31", 32);
  const stb_ramc_d_write_data_31 = m.wire("stb_ramc_d_write_data_31", 45);
  const stb_ramc_d_write_en_32 = m.wire("stb_ramc_d_write_en_32", 1);
  const stb_ramc_d_write_addr_32 = m.wire("stb_ramc_d_write_addr_32", 32);
  const stb_ramc_d_write_data_32 = m.wire("stb_ramc_d_write_data_32", 45);
  const stb_cam_hit_ptr_0_0 = m.wire("stb_cam_hit_ptr_0_0", 1);
  const stb_cam_hit_ptr_1_1 = m.wire("stb_cam_hit_ptr_1_1", 1);
  const stb_cam_hit_ptr_2_2 = m.wire("stb_cam_hit_ptr_2_2", 1);
  const stb_ramc = m.memory("stb_ramc", 45, { depth: 32 });
  const stb_ramc_d = m.memory("stb_ramc_d", 45, { depth: 32 });

  m.at(source, 140, () => scan_ena.connect(m.lit(0, 1)));
  m.at(source, 146, () => sqsh_msk.connect(stb_cam_sqsh_msk));
  m.at(source, 171, () => pipe_wr_data.connect(stb_cam_data));
  m.at(source, 188, () => ldq.connect(stb_quad_ld_cam));
  m.at(source, 189, () => rptr_vld.connect(rptr_vld_tmp.or(rst_tri_en)));
  m.at(source, 196, () => wr_data.connect(m.mux(alt_wsel, alt_wr_data, pipe_wr_data)));
  m.at(source, 199, () => wdata_ramc.connect(m.cat(wr_data, camwr_data)));
  rclk_n.connect(rclk.not());
  const stb_ramc_write_en_part = rst_tri_en.not();
  stb_ramc_write_en.connect(wptr_vld.and(stb_ramc_write_en_part));
  stb_ramc_d_write_en.connect(m.lit(1, 1));
  stb_ramc_d_write_addr.connect(m.lit(0, 32));
  stb_ramc_d_write_data.connect(stb_ramc.read(m.lit(0, 32)));
  stb_ramc_d_write_en_2.connect(m.lit(1, 1));
  stb_ramc_d_write_addr_2.connect(m.lit(1, 32));
  stb_ramc_d_write_data_2.connect(stb_ramc.read(m.lit(1, 32)));
  stb_ramc_d_write_en_3.connect(m.lit(1, 1));
  stb_ramc_d_write_addr_3.connect(m.lit(2, 32));
  stb_ramc_d_write_data_3.connect(stb_ramc.read(m.lit(2, 32)));
  stb_ramc_d_write_en_4.connect(m.lit(1, 1));
  stb_ramc_d_write_addr_4.connect(m.lit(3, 32));
  stb_ramc_d_write_data_4.connect(stb_ramc.read(m.lit(3, 32)));
  stb_ramc_d_write_en_5.connect(m.lit(1, 1));
  stb_ramc_d_write_addr_5.connect(m.lit(4, 32));
  stb_ramc_d_write_data_5.connect(stb_ramc.read(m.lit(4, 32)));
  stb_ramc_d_write_en_6.connect(m.lit(1, 1));
  stb_ramc_d_write_addr_6.connect(m.lit(5, 32));
  stb_ramc_d_write_data_6.connect(stb_ramc.read(m.lit(5, 32)));
  stb_ramc_d_write_en_7.connect(m.lit(1, 1));
  stb_ramc_d_write_addr_7.connect(m.lit(6, 32));
  stb_ramc_d_write_data_7.connect(stb_ramc.read(m.lit(6, 32)));
  stb_ramc_d_write_en_8.connect(m.lit(1, 1));
  stb_ramc_d_write_addr_8.connect(m.lit(7, 32));
  stb_ramc_d_write_data_8.connect(stb_ramc.read(m.lit(7, 32)));
  stb_ramc_d_write_en_9.connect(m.lit(1, 1));
  stb_ramc_d_write_addr_9.connect(m.lit(8, 32));
  stb_ramc_d_write_data_9.connect(stb_ramc.read(m.lit(8, 32)));
  stb_ramc_d_write_en_10.connect(m.lit(1, 1));
  stb_ramc_d_write_addr_10.connect(m.lit(9, 32));
  stb_ramc_d_write_data_10.connect(stb_ramc.read(m.lit(9, 32)));
  stb_ramc_d_write_en_11.connect(m.lit(1, 1));
  stb_ramc_d_write_addr_11.connect(m.lit(10, 32));
  stb_ramc_d_write_data_11.connect(stb_ramc.read(m.lit(10, 32)));
  stb_ramc_d_write_en_12.connect(m.lit(1, 1));
  stb_ramc_d_write_addr_12.connect(m.lit(11, 32));
  stb_ramc_d_write_data_12.connect(stb_ramc.read(m.lit(11, 32)));
  stb_ramc_d_write_en_13.connect(m.lit(1, 1));
  stb_ramc_d_write_addr_13.connect(m.lit(12, 32));
  stb_ramc_d_write_data_13.connect(stb_ramc.read(m.lit(12, 32)));
  stb_ramc_d_write_en_14.connect(m.lit(1, 1));
  stb_ramc_d_write_addr_14.connect(m.lit(13, 32));
  stb_ramc_d_write_data_14.connect(stb_ramc.read(m.lit(13, 32)));
  stb_ramc_d_write_en_15.connect(m.lit(1, 1));
  stb_ramc_d_write_addr_15.connect(m.lit(14, 32));
  stb_ramc_d_write_data_15.connect(stb_ramc.read(m.lit(14, 32)));
  stb_ramc_d_write_en_16.connect(m.lit(1, 1));
  stb_ramc_d_write_addr_16.connect(m.lit(15, 32));
  stb_ramc_d_write_data_16.connect(stb_ramc.read(m.lit(15, 32)));
  stb_ramc_d_write_en_17.connect(m.lit(1, 1));
  stb_ramc_d_write_addr_17.connect(m.lit(16, 32));
  stb_ramc_d_write_data_17.connect(stb_ramc.read(m.lit(16, 32)));
  stb_ramc_d_write_en_18.connect(m.lit(1, 1));
  stb_ramc_d_write_addr_18.connect(m.lit(17, 32));
  stb_ramc_d_write_data_18.connect(stb_ramc.read(m.lit(17, 32)));
  stb_ramc_d_write_en_19.connect(m.lit(1, 1));
  stb_ramc_d_write_addr_19.connect(m.lit(18, 32));
  stb_ramc_d_write_data_19.connect(stb_ramc.read(m.lit(18, 32)));
  stb_ramc_d_write_en_20.connect(m.lit(1, 1));
  stb_ramc_d_write_addr_20.connect(m.lit(19, 32));
  stb_ramc_d_write_data_20.connect(stb_ramc.read(m.lit(19, 32)));
  stb_ramc_d_write_en_21.connect(m.lit(1, 1));
  stb_ramc_d_write_addr_21.connect(m.lit(20, 32));
  stb_ramc_d_write_data_21.connect(stb_ramc.read(m.lit(20, 32)));
  stb_ramc_d_write_en_22.connect(m.lit(1, 1));
  stb_ramc_d_write_addr_22.connect(m.lit(21, 32));
  stb_ramc_d_write_data_22.connect(stb_ramc.read(m.lit(21, 32)));
  stb_ramc_d_write_en_23.connect(m.lit(1, 1));
  stb_ramc_d_write_addr_23.connect(m.lit(22, 32));
  stb_ramc_d_write_data_23.connect(stb_ramc.read(m.lit(22, 32)));
  stb_ramc_d_write_en_24.connect(m.lit(1, 1));
  stb_ramc_d_write_addr_24.connect(m.lit(23, 32));
  stb_ramc_d_write_data_24.connect(stb_ramc.read(m.lit(23, 32)));
  stb_ramc_d_write_en_25.connect(m.lit(1, 1));
  stb_ramc_d_write_addr_25.connect(m.lit(24, 32));
  stb_ramc_d_write_data_25.connect(stb_ramc.read(m.lit(24, 32)));
  stb_ramc_d_write_en_26.connect(m.lit(1, 1));
  stb_ramc_d_write_addr_26.connect(m.lit(25, 32));
  stb_ramc_d_write_data_26.connect(stb_ramc.read(m.lit(25, 32)));
  stb_ramc_d_write_en_27.connect(m.lit(1, 1));
  stb_ramc_d_write_addr_27.connect(m.lit(26, 32));
  stb_ramc_d_write_data_27.connect(stb_ramc.read(m.lit(26, 32)));
  stb_ramc_d_write_en_28.connect(m.lit(1, 1));
  stb_ramc_d_write_addr_28.connect(m.lit(27, 32));
  stb_ramc_d_write_data_28.connect(stb_ramc.read(m.lit(27, 32)));
  stb_ramc_d_write_en_29.connect(m.lit(1, 1));
  stb_ramc_d_write_addr_29.connect(m.lit(28, 32));
  stb_ramc_d_write_data_29.connect(stb_ramc.read(m.lit(28, 32)));
  stb_ramc_d_write_en_30.connect(m.lit(1, 1));
  stb_ramc_d_write_addr_30.connect(m.lit(29, 32));
  stb_ramc_d_write_data_30.connect(stb_ramc.read(m.lit(29, 32)));
  stb_ramc_d_write_en_31.connect(m.lit(1, 1));
  stb_ramc_d_write_addr_31.connect(m.lit(30, 32));
  stb_ramc_d_write_data_31.connect(stb_ramc.read(m.lit(30, 32)));
  stb_ramc_d_write_en_32.connect(m.lit(1, 1));
  stb_ramc_d_write_addr_32.connect(m.lit(31, 32));
  stb_ramc_d_write_data_32.connect(stb_ramc.read(m.lit(31, 32)));
  m.at(source, 293, () => cam_data.connect(m.cat(stb_cam_data, stb_camwr_data_d)));
  const ramc_entry_part = stb_ramc_d.read(m.lit(31, 32));
  m.at(source, 295, () => ramc_entry.connect(ramc_entry_part));
  m.at(source, 295, () => cam_tag.connect(ramc_entry_part.bits(44, 8)));
  const cam_bmask_part = ramc_entry_part.bits(7, 0);
  m.at(source, 295, () => cam_bmask.connect(cam_bmask_part));
  const ptag_hit_part = scan_ena_d.not();
  const ptag_hit_part_1 = ldq_d.not();
  const ptag_hit_part_2 = cam_data.bits(8);
  const ptag_hit_part_3 = stb_ramc_d.read(m.lit(0, 32));
  const ptag_hit_part_4 = ptag_hit_part_3.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_5 = cam_data.bits(44, 9);
  const ptag_hit_part_6 = ptag_hit_part_3.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_4.or(ldq_d));
  const ptag_hit_part_7 = m.cat(m.lit(0, 31), ptag_hit_part_6.and(stb_cam_vld_d).and(ptag_hit_part));
  const ptag_hit_part_8 = stb_ramc_d.read(m.lit(1, 32));
  const ptag_hit_part_9 = ptag_hit_part_8.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_10 = ptag_hit_part_8.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_9.or(ldq_d));
  const ptag_hit_part_11 = m.cat(
    ptag_hit_part_7.bits(31, 2), ptag_hit_part_10.and(stb_cam_vld_d).and(ptag_hit_part),
    ptag_hit_part_7.bits(0)
  );
  const ptag_hit_part_12 = stb_ramc_d.read(m.lit(2, 32));
  const ptag_hit_part_13 = ptag_hit_part_12.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_14 = ptag_hit_part_12.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_13.or(ldq_d));
  const ptag_hit_part_15 = m.cat(
    ptag_hit_part_11.bits(31, 3), ptag_hit_part_14.and(stb_cam_vld_d).and(ptag_hit_part),
    ptag_hit_part_11.bits(1, 0)
  );
  const ptag_hit_part_16 = stb_ramc_d.read(m.lit(3, 32));
  const ptag_hit_part_17 = ptag_hit_part_16.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_18 = ptag_hit_part_16.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_17.or(ldq_d));
  const ptag_hit_part_19 = m.cat(
    ptag_hit_part_15.bits(31, 4), ptag_hit_part_18.and(stb_cam_vld_d).and(ptag_hit_part),
    ptag_hit_part_15.bits(2, 0)
  );
  const ptag_hit_part_20 = stb_ramc_d.read(m.lit(4, 32));
  const ptag_hit_part_21 = ptag_hit_part_20.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_22 = ptag_hit_part_20.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_21.or(ldq_d));
  const ptag_hit_part_23 = m.cat(
    ptag_hit_part_19.bits(31, 5), ptag_hit_part_22.and(stb_cam_vld_d).and(ptag_hit_part),
    ptag_hit_part_19.bits(3, 0)
  );
  const ptag_hit_part_24 = stb_ramc_d.read(m.lit(5, 32));
  const ptag_hit_part_25 = ptag_hit_part_24.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_26 = ptag_hit_part_24.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_25.or(ldq_d));
  const ptag_hit_part_27 = m.cat(
    ptag_hit_part_23.bits(31, 6), ptag_hit_part_26.and(stb_cam_vld_d).and(ptag_hit_part),
    ptag_hit_part_23.bits(4, 0)
  );
  const ptag_hit_part_28 = stb_ramc_d.read(m.lit(6, 32));
  const ptag_hit_part_29 = ptag_hit_part_28.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_30 = ptag_hit_part_28.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_29.or(ldq_d));
  const ptag_hit_part_31 = m.cat(
    ptag_hit_part_27.bits(31, 7), ptag_hit_part_30.and(stb_cam_vld_d).and(ptag_hit_part),
    ptag_hit_part_27.bits(5, 0)
  );
  const ptag_hit_part_32 = stb_ramc_d.read(m.lit(7, 32));
  const ptag_hit_part_33 = ptag_hit_part_32.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_34 = ptag_hit_part_32.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_33.or(ldq_d));
  const ptag_hit_part_35 = m.cat(
    ptag_hit_part_31.bits(31, 8), ptag_hit_part_34.and(stb_cam_vld_d).and(ptag_hit_part),
    ptag_hit_part_31.bits(6, 0)
  );
  const ptag_hit_part_36 = stb_ramc_d.read(m.lit(8, 32));
  const ptag_hit_part_37 = ptag_hit_part_36.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_38 = ptag_hit_part_36.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_37.or(ldq_d));
  const ptag_hit_part_39 = m.cat(
    ptag_hit_part_35.bits(31, 9), ptag_hit_part_38.and(stb_cam_vld_d).and(ptag_hit_part),
    ptag_hit_part_35.bits(7, 0)
  );
  const ptag_hit_part_40 = stb_ramc_d.read(m.lit(9, 32));
  const ptag_hit_part_41 = ptag_hit_part_40.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_42 = ptag_hit_part_40.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_41.or(ldq_d));
  const ptag_hit_part_43 = m.cat(
    ptag_hit_part_39.bits(31, 10), ptag_hit_part_42.and(stb_cam_vld_d).and(ptag_hit_part),
    ptag_hit_part_39.bits(8, 0)
  );
  const ptag_hit_part_44 = stb_ramc_d.read(m.lit(10, 32));
  const ptag_hit_part_45 = ptag_hit_part_44.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_46 = ptag_hit_part_44.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_45.or(ldq_d));
  const ptag_hit_part_47 = m.cat(
    ptag_hit_part_43.bits(31, 11), ptag_hit_part_46.and(stb_cam_vld_d).and(ptag_hit_part),
    ptag_hit_part_43.bits(9, 0)
  );
  const ptag_hit_part_48 = stb_ramc_d.read(m.lit(11, 32));
  const ptag_hit_part_49 = ptag_hit_part_48.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_50 = ptag_hit_part_48.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_49.or(ldq_d));
  const ptag_hit_part_51 = m.cat(
    ptag_hit_part_47.bits(31, 12), ptag_hit_part_50.and(stb_cam_vld_d).and(ptag_hit_part),
    ptag_hit_part_47.bits(10, 0)
  );
  const ptag_hit_part_52 = stb_ramc_d.read(m.lit(12, 32));
  const ptag_hit_part_53 = ptag_hit_part_52.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_54 = ptag_hit_part_52.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_53.or(ldq_d));
  const ptag_hit_part_55 = m.cat(
    ptag_hit_part_51.bits(31, 13), ptag_hit_part_54.and(stb_cam_vld_d).and(ptag_hit_part),
    ptag_hit_part_51.bits(11, 0)
  );
  const ptag_hit_part_56 = stb_ramc_d.read(m.lit(13, 32));
  const ptag_hit_part_57 = ptag_hit_part_56.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_58 = ptag_hit_part_56.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_57.or(ldq_d));
  const ptag_hit_part_59 = m.cat(
    ptag_hit_part_55.bits(31, 14), ptag_hit_part_58.and(stb_cam_vld_d).and(ptag_hit_part),
    ptag_hit_part_55.bits(12, 0)
  );
  const ptag_hit_part_60 = stb_ramc_d.read(m.lit(14, 32));
  const ptag_hit_part_61 = ptag_hit_part_60.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_62 = ptag_hit_part_60.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_61.or(ldq_d));
  const ptag_hit_part_63 = m.cat(
    ptag_hit_part_59.bits(31, 15), ptag_hit_part_62.and(stb_cam_vld_d).and(ptag_hit_part),
    ptag_hit_part_59.bits(13, 0)
  );
  const ptag_hit_part_64 = stb_ramc_d.read(m.lit(15, 32));
  const ptag_hit_part_65 = ptag_hit_part_64.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_66 = ptag_hit_part_64.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_65.or(ldq_d));
  const ptag_hit_part_67 = m.cat(
    ptag_hit_part_63.bits(31, 16), ptag_hit_part_66.and(stb_cam_vld_d).and(ptag_hit_part),
    ptag_hit_part_63.bits(14, 0)
  );
  const ptag_hit_part_68 = stb_ramc_d.read(m.lit(16, 32));
  const ptag_hit_part_69 = ptag_hit_part_68.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_70 = ptag_hit_part_68.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_69.or(ldq_d));
  const ptag_hit_part_71 = m.cat(
    ptag_hit_part_67.bits(31, 17), ptag_hit_part_70.and(stb_cam_vld_d).and(ptag_hit_part),
    ptag_hit_part_67.bits(15, 0)
  );
  const ptag_hit_part_72 = stb_ramc_d.read(m.lit(17, 32));
  const ptag_hit_part_73 = ptag_hit_part_72.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_74 = ptag_hit_part_72.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_73.or(ldq_d));
  const ptag_hit_part_75 = m.cat(
    ptag_hit_part_71.bits(31, 18), ptag_hit_part_74.and(stb_cam_vld_d).and(ptag_hit_part),
    ptag_hit_part_71.bits(16, 0)
  );
  const ptag_hit_part_76 = stb_ramc_d.read(m.lit(18, 32));
  const ptag_hit_part_77 = ptag_hit_part_76.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_78 = ptag_hit_part_76.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_77.or(ldq_d));
  const ptag_hit_part_79 = m.cat(
    ptag_hit_part_75.bits(31, 19), ptag_hit_part_78.and(stb_cam_vld_d).and(ptag_hit_part),
    ptag_hit_part_75.bits(17, 0)
  );
  const ptag_hit_part_80 = stb_ramc_d.read(m.lit(19, 32));
  const ptag_hit_part_81 = ptag_hit_part_80.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_82 = ptag_hit_part_80.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_81.or(ldq_d));
  const ptag_hit_part_83 = m.cat(
    ptag_hit_part_79.bits(31, 20), ptag_hit_part_82.and(stb_cam_vld_d).and(ptag_hit_part),
    ptag_hit_part_79.bits(18, 0)
  );
  const ptag_hit_part_84 = stb_ramc_d.read(m.lit(20, 32));
  const ptag_hit_part_85 = ptag_hit_part_84.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_86 = ptag_hit_part_84.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_85.or(ldq_d));
  const ptag_hit_part_87 = m.cat(
    ptag_hit_part_83.bits(31, 21), ptag_hit_part_86.and(stb_cam_vld_d).and(ptag_hit_part),
    ptag_hit_part_83.bits(19, 0)
  );
  const ptag_hit_part_88 = stb_ramc_d.read(m.lit(21, 32));
  const ptag_hit_part_89 = ptag_hit_part_88.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_90 = ptag_hit_part_88.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_89.or(ldq_d));
  const ptag_hit_part_91 = m.cat(
    ptag_hit_part_87.bits(31, 22), ptag_hit_part_90.and(stb_cam_vld_d).and(ptag_hit_part),
    ptag_hit_part_87.bits(20, 0)
  );
  const ptag_hit_part_92 = stb_ramc_d.read(m.lit(22, 32));
  const ptag_hit_part_93 = ptag_hit_part_92.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_94 = ptag_hit_part_92.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_93.or(ldq_d));
  const ptag_hit_part_95 = m.cat(
    ptag_hit_part_91.bits(31, 23), ptag_hit_part_94.and(stb_cam_vld_d).and(ptag_hit_part),
    ptag_hit_part_91.bits(21, 0)
  );
  const ptag_hit_part_96 = stb_ramc_d.read(m.lit(23, 32));
  const ptag_hit_part_97 = ptag_hit_part_96.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_98 = ptag_hit_part_96.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_97.or(ldq_d));
  const ptag_hit_part_99 = m.cat(
    ptag_hit_part_95.bits(31, 24), ptag_hit_part_98.and(stb_cam_vld_d).and(ptag_hit_part),
    ptag_hit_part_95.bits(22, 0)
  );
  const ptag_hit_part_100 = stb_ramc_d.read(m.lit(24, 32));
  const ptag_hit_part_101 = ptag_hit_part_100.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_102 = ptag_hit_part_100.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_101.or(ldq_d));
  const ptag_hit_part_103 = m.cat(
    ptag_hit_part_99.bits(31, 25), ptag_hit_part_102.and(stb_cam_vld_d).and(ptag_hit_part),
    ptag_hit_part_99.bits(23, 0)
  );
  const ptag_hit_part_104 = stb_ramc_d.read(m.lit(25, 32));
  const ptag_hit_part_105 = ptag_hit_part_104.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_106 = ptag_hit_part_104.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_105.or(ldq_d));
  const ptag_hit_part_107 = m.cat(
    ptag_hit_part_103.bits(31, 26),
    ptag_hit_part_106.and(stb_cam_vld_d).and(ptag_hit_part), ptag_hit_part_103.bits(24, 0)
  );
  const ptag_hit_part_108 = stb_ramc_d.read(m.lit(26, 32));
  const ptag_hit_part_109 = ptag_hit_part_108.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_110 = ptag_hit_part_108.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_109.or(ldq_d));
  const ptag_hit_part_111 = m.cat(
    ptag_hit_part_107.bits(31, 27),
    ptag_hit_part_110.and(stb_cam_vld_d).and(ptag_hit_part), ptag_hit_part_107.bits(25, 0)
  );
  const ptag_hit_part_112 = stb_ramc_d.read(m.lit(27, 32));
  const ptag_hit_part_113 = ptag_hit_part_112.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_114 = ptag_hit_part_112.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_113.or(ldq_d));
  const ptag_hit_part_115 = m.cat(
    ptag_hit_part_111.bits(31, 28),
    ptag_hit_part_114.and(stb_cam_vld_d).and(ptag_hit_part), ptag_hit_part_111.bits(26, 0)
  );
  const ptag_hit_part_116 = stb_ramc_d.read(m.lit(28, 32));
  const ptag_hit_part_117 = ptag_hit_part_116.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_118 = ptag_hit_part_116.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_117.or(ldq_d));
  const ptag_hit_part_119 = m.cat(
    ptag_hit_part_115.bits(31, 29),
    ptag_hit_part_118.and(stb_cam_vld_d).and(ptag_hit_part), ptag_hit_part_115.bits(27, 0)
  );
  const ptag_hit_part_120 = stb_ramc_d.read(m.lit(29, 32));
  const ptag_hit_part_121 = ptag_hit_part_120.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_122 = ptag_hit_part_120.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_121.or(ldq_d));
  const ptag_hit_part_123 = m.cat(
    ptag_hit_part_119.bits(31, 30),
    ptag_hit_part_122.and(stb_cam_vld_d).and(ptag_hit_part), ptag_hit_part_119.bits(28, 0)
  );
  const ptag_hit_part_124 = stb_ramc_d.read(m.lit(30, 32));
  const ptag_hit_part_125 = ptag_hit_part_124.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_126 = ptag_hit_part_124.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_125.or(ldq_d));
  const ptag_hit_part_127 = m.cat(
    ptag_hit_part_123.bits(31), ptag_hit_part_126.and(stb_cam_vld_d).and(ptag_hit_part),
    ptag_hit_part_123.bits(29, 0)
  );
  const ptag_hit_part_128 = ramc_entry_part.bits(8).eq(ptag_hit_part_2).and(ptag_hit_part_1);
  const ptag_hit_part_129 = ramc_entry_part.bits(44, 9).eq(ptag_hit_part_5).and(ptag_hit_part_128.or(ldq_d));
  m.at(source, 295, () => ptag_hit.connect(m.cat(
    ptag_hit_part_129.and(stb_cam_vld_d).and(ptag_hit_part), ptag_hit_part_127.bits(30, 0)
  )));
  const byte_match_part = cam_data.bits(7, 0);
  const byte_match_part_1 = ptag_hit_part_3.bits(7, 0);
  const byte_match_part_2 = byte_match_part_1.and(byte_match_part).orR().and(stb_cam_vld_d).and(ptag_hit_part);
  const byte_match_part_3 = m.cat(m.lit(0, 31), byte_match_part_2);
  const byte_match_part_4 = ptag_hit_part_8.bits(7, 0);
  const byte_match_part_5 = byte_match_part_4.and(byte_match_part).orR().and(stb_cam_vld_d).and(ptag_hit_part);
  const byte_match_part_6 = m.cat(byte_match_part_3.bits(31, 2), byte_match_part_5, byte_match_part_3.bits(0));
  const byte_match_part_7 = ptag_hit_part_12.bits(7, 0);
  const byte_match_part_8 = byte_match_part_7.and(byte_match_part).orR().and(stb_cam_vld_d).and(ptag_hit_part);
  const byte_match_part_9 = m.cat(byte_match_part_6.bits(31, 3), byte_match_part_8, byte_match_part_6.bits(1, 0));
  const byte_match_part_10 = ptag_hit_part_16.bits(7, 0);
  const byte_match_part_11 = byte_match_part_10.and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_match_part_12 = m.cat(
    byte_match_part_9.bits(31, 4), byte_match_part_11.and(ptag_hit_part),
    byte_match_part_9.bits(2, 0)
  );
  const byte_match_part_13 = ptag_hit_part_20.bits(7, 0);
  const byte_match_part_14 = byte_match_part_13.and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_match_part_15 = m.cat(
    byte_match_part_12.bits(31, 5), byte_match_part_14.and(ptag_hit_part),
    byte_match_part_12.bits(3, 0)
  );
  const byte_match_part_16 = ptag_hit_part_24.bits(7, 0);
  const byte_match_part_17 = byte_match_part_16.and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_match_part_18 = m.cat(
    byte_match_part_15.bits(31, 6), byte_match_part_17.and(ptag_hit_part),
    byte_match_part_15.bits(4, 0)
  );
  const byte_match_part_19 = ptag_hit_part_28.bits(7, 0);
  const byte_match_part_20 = byte_match_part_19.and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_match_part_21 = m.cat(
    byte_match_part_18.bits(31, 7), byte_match_part_20.and(ptag_hit_part),
    byte_match_part_18.bits(5, 0)
  );
  const byte_match_part_22 = ptag_hit_part_32.bits(7, 0);
  const byte_match_part_23 = byte_match_part_22.and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_match_part_24 = m.cat(
    byte_match_part_21.bits(31, 8), byte_match_part_23.and(ptag_hit_part),
    byte_match_part_21.bits(6, 0)
  );
  const byte_match_part_25 = ptag_hit_part_36.bits(7, 0);
  const byte_match_part_26 = byte_match_part_25.and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_match_part_27 = m.cat(
    byte_match_part_24.bits(31, 9), byte_match_part_26.and(ptag_hit_part),
    byte_match_part_24.bits(7, 0)
  );
  const byte_match_part_28 = ptag_hit_part_40.bits(7, 0);
  const byte_match_part_29 = byte_match_part_28.and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_match_part_30 = m.cat(
    byte_match_part_27.bits(31, 10), byte_match_part_29.and(ptag_hit_part),
    byte_match_part_27.bits(8, 0)
  );
  const byte_match_part_31 = ptag_hit_part_44.bits(7, 0);
  const byte_match_part_32 = byte_match_part_31.and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_match_part_33 = m.cat(
    byte_match_part_30.bits(31, 11), byte_match_part_32.and(ptag_hit_part),
    byte_match_part_30.bits(9, 0)
  );
  const byte_match_part_34 = ptag_hit_part_48.bits(7, 0);
  const byte_match_part_35 = byte_match_part_34.and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_match_part_36 = m.cat(
    byte_match_part_33.bits(31, 12), byte_match_part_35.and(ptag_hit_part),
    byte_match_part_33.bits(10, 0)
  );
  const byte_match_part_37 = ptag_hit_part_52.bits(7, 0);
  const byte_match_part_38 = byte_match_part_37.and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_match_part_39 = m.cat(
    byte_match_part_36.bits(31, 13), byte_match_part_38.and(ptag_hit_part),
    byte_match_part_36.bits(11, 0)
  );
  const byte_match_part_40 = ptag_hit_part_56.bits(7, 0);
  const byte_match_part_41 = byte_match_part_40.and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_match_part_42 = m.cat(
    byte_match_part_39.bits(31, 14), byte_match_part_41.and(ptag_hit_part),
    byte_match_part_39.bits(12, 0)
  );
  const byte_match_part_43 = ptag_hit_part_60.bits(7, 0);
  const byte_match_part_44 = byte_match_part_43.and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_match_part_45 = m.cat(
    byte_match_part_42.bits(31, 15), byte_match_part_44.and(ptag_hit_part),
    byte_match_part_42.bits(13, 0)
  );
  const byte_match_part_46 = ptag_hit_part_64.bits(7, 0);
  const byte_match_part_47 = byte_match_part_46.and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_match_part_48 = m.cat(
    byte_match_part_45.bits(31, 16), byte_match_part_47.and(ptag_hit_part),
    byte_match_part_45.bits(14, 0)
  );
  const byte_match_part_49 = ptag_hit_part_68.bits(7, 0);
  const byte_match_part_50 = byte_match_part_49.and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_match_part_51 = m.cat(
    byte_match_part_48.bits(31, 17), byte_match_part_50.and(ptag_hit_part),
    byte_match_part_48.bits(15, 0)
  );
  const byte_match_part_52 = ptag_hit_part_72.bits(7, 0);
  const byte_match_part_53 = byte_match_part_52.and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_match_part_54 = m.cat(
    byte_match_part_51.bits(31, 18), byte_match_part_53.and(ptag_hit_part),
    byte_match_part_51.bits(16, 0)
  );
  const byte_match_part_55 = ptag_hit_part_76.bits(7, 0);
  const byte_match_part_56 = byte_match_part_55.and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_match_part_57 = m.cat(
    byte_match_part_54.bits(31, 19), byte_match_part_56.and(ptag_hit_part),
    byte_match_part_54.bits(17, 0)
  );
  const byte_match_part_58 = ptag_hit_part_80.bits(7, 0);
  const byte_match_part_59 = byte_match_part_58.and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_match_part_60 = m.cat(
    byte_match_part_57.bits(31, 20), byte_match_part_59.and(ptag_hit_part),
    byte_match_part_57.bits(18, 0)
  );
  const byte_match_part_61 = ptag_hit_part_84.bits(7, 0);
  const byte_match_part_62 = byte_match_part_61.and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_match_part_63 = m.cat(
    byte_match_part_60.bits(31, 21), byte_match_part_62.and(ptag_hit_part),
    byte_match_part_60.bits(19, 0)
  );
  const byte_match_part_64 = ptag_hit_part_88.bits(7, 0);
  const byte_match_part_65 = byte_match_part_64.and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_match_part_66 = m.cat(
    byte_match_part_63.bits(31, 22), byte_match_part_65.and(ptag_hit_part),
    byte_match_part_63.bits(20, 0)
  );
  const byte_match_part_67 = ptag_hit_part_92.bits(7, 0);
  const byte_match_part_68 = byte_match_part_67.and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_match_part_69 = m.cat(
    byte_match_part_66.bits(31, 23), byte_match_part_68.and(ptag_hit_part),
    byte_match_part_66.bits(21, 0)
  );
  const byte_match_part_70 = ptag_hit_part_96.bits(7, 0);
  const byte_match_part_71 = byte_match_part_70.and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_match_part_72 = m.cat(
    byte_match_part_69.bits(31, 24), byte_match_part_71.and(ptag_hit_part),
    byte_match_part_69.bits(22, 0)
  );
  const byte_match_part_73 = ptag_hit_part_100.bits(7, 0);
  const byte_match_part_74 = byte_match_part_73.and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_match_part_75 = m.cat(
    byte_match_part_72.bits(31, 25), byte_match_part_74.and(ptag_hit_part),
    byte_match_part_72.bits(23, 0)
  );
  const byte_match_part_76 = ptag_hit_part_104.bits(7, 0);
  const byte_match_part_77 = byte_match_part_76.and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_match_part_78 = m.cat(
    byte_match_part_75.bits(31, 26), byte_match_part_77.and(ptag_hit_part),
    byte_match_part_75.bits(24, 0)
  );
  const byte_match_part_79 = ptag_hit_part_108.bits(7, 0);
  const byte_match_part_80 = byte_match_part_79.and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_match_part_81 = m.cat(
    byte_match_part_78.bits(31, 27), byte_match_part_80.and(ptag_hit_part),
    byte_match_part_78.bits(25, 0)
  );
  const byte_match_part_82 = ptag_hit_part_112.bits(7, 0);
  const byte_match_part_83 = byte_match_part_82.and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_match_part_84 = m.cat(
    byte_match_part_81.bits(31, 28), byte_match_part_83.and(ptag_hit_part),
    byte_match_part_81.bits(26, 0)
  );
  const byte_match_part_85 = ptag_hit_part_116.bits(7, 0);
  const byte_match_part_86 = byte_match_part_85.and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_match_part_87 = m.cat(
    byte_match_part_84.bits(31, 29), byte_match_part_86.and(ptag_hit_part),
    byte_match_part_84.bits(27, 0)
  );
  const byte_match_part_88 = ptag_hit_part_120.bits(7, 0);
  const byte_match_part_89 = byte_match_part_88.and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_match_part_90 = m.cat(
    byte_match_part_87.bits(31, 30), byte_match_part_89.and(ptag_hit_part),
    byte_match_part_87.bits(28, 0)
  );
  const byte_match_part_91 = ptag_hit_part_124.bits(7, 0);
  const byte_match_part_92 = byte_match_part_91.and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_match_part_93 = m.cat(
    byte_match_part_90.bits(31), byte_match_part_92.and(ptag_hit_part),
    byte_match_part_90.bits(29, 0)
  );
  const byte_match_part_94 = cam_bmask_part.and(byte_match_part).orR().and(stb_cam_vld_d).and(ptag_hit_part);
  m.at(source, 295, () => byte_match.connect(m.cat(byte_match_part_94, byte_match_part_93.bits(30, 0))));
  const byte_overlap_part = byte_match_part_1.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_overlap_part_1 = m.cat(m.lit(0, 31), byte_overlap_part.and(ptag_hit_part));
  const byte_overlap_part_2 = byte_match_part_4.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_overlap_part_3 = m.cat(
    byte_overlap_part_1.bits(31, 2), byte_overlap_part_2.and(ptag_hit_part),
    byte_overlap_part_1.bits(0)
  );
  const byte_overlap_part_4 = byte_match_part_7.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_overlap_part_5 = m.cat(
    byte_overlap_part_3.bits(31, 3), byte_overlap_part_4.and(ptag_hit_part),
    byte_overlap_part_3.bits(1, 0)
  );
  const byte_overlap_part_6 = byte_match_part_10.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_overlap_part_7 = m.cat(
    byte_overlap_part_5.bits(31, 4), byte_overlap_part_6.and(ptag_hit_part),
    byte_overlap_part_5.bits(2, 0)
  );
  const byte_overlap_part_8 = byte_match_part_13.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_overlap_part_9 = m.cat(
    byte_overlap_part_7.bits(31, 5), byte_overlap_part_8.and(ptag_hit_part),
    byte_overlap_part_7.bits(3, 0)
  );
  const byte_overlap_part_10 = byte_match_part_16.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_overlap_part_11 = m.cat(
    byte_overlap_part_9.bits(31, 6), byte_overlap_part_10.and(ptag_hit_part),
    byte_overlap_part_9.bits(4, 0)
  );
  const byte_overlap_part_12 = byte_match_part_19.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_overlap_part_13 = m.cat(
    byte_overlap_part_11.bits(31, 7), byte_overlap_part_12.and(ptag_hit_part),
    byte_overlap_part_11.bits(5, 0)
  );
  const byte_overlap_part_14 = byte_match_part_22.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_overlap_part_15 = m.cat(
    byte_overlap_part_13.bits(31, 8), byte_overlap_part_14.and(ptag_hit_part),
    byte_overlap_part_13.bits(6, 0)
  );
  const byte_overlap_part_16 = byte_match_part_25.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_overlap_part_17 = m.cat(
    byte_overlap_part_15.bits(31, 9), byte_overlap_part_16.and(ptag_hit_part),
    byte_overlap_part_15.bits(7, 0)
  );
  const byte_overlap_part_18 = byte_match_part_28.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_overlap_part_19 = m.cat(
    byte_overlap_part_17.bits(31, 10), byte_overlap_part_18.and(ptag_hit_part),
    byte_overlap_part_17.bits(8, 0)
  );
  const byte_overlap_part_20 = byte_match_part_31.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_overlap_part_21 = m.cat(
    byte_overlap_part_19.bits(31, 11), byte_overlap_part_20.and(ptag_hit_part),
    byte_overlap_part_19.bits(9, 0)
  );
  const byte_overlap_part_22 = byte_match_part_34.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_overlap_part_23 = m.cat(
    byte_overlap_part_21.bits(31, 12), byte_overlap_part_22.and(ptag_hit_part),
    byte_overlap_part_21.bits(10, 0)
  );
  const byte_overlap_part_24 = byte_match_part_37.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_overlap_part_25 = m.cat(
    byte_overlap_part_23.bits(31, 13), byte_overlap_part_24.and(ptag_hit_part),
    byte_overlap_part_23.bits(11, 0)
  );
  const byte_overlap_part_26 = byte_match_part_40.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_overlap_part_27 = m.cat(
    byte_overlap_part_25.bits(31, 14), byte_overlap_part_26.and(ptag_hit_part),
    byte_overlap_part_25.bits(12, 0)
  );
  const byte_overlap_part_28 = byte_match_part_43.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_overlap_part_29 = m.cat(
    byte_overlap_part_27.bits(31, 15), byte_overlap_part_28.and(ptag_hit_part),
    byte_overlap_part_27.bits(13, 0)
  );
  const byte_overlap_part_30 = byte_match_part_46.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_overlap_part_31 = m.cat(
    byte_overlap_part_29.bits(31, 16), byte_overlap_part_30.and(ptag_hit_part),
    byte_overlap_part_29.bits(14, 0)
  );
  const byte_overlap_part_32 = byte_match_part_49.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_overlap_part_33 = m.cat(
    byte_overlap_part_31.bits(31, 17), byte_overlap_part_32.and(ptag_hit_part),
    byte_overlap_part_31.bits(15, 0)
  );
  const byte_overlap_part_34 = byte_match_part_52.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_overlap_part_35 = m.cat(
    byte_overlap_part_33.bits(31, 18), byte_overlap_part_34.and(ptag_hit_part),
    byte_overlap_part_33.bits(16, 0)
  );
  const byte_overlap_part_36 = byte_match_part_55.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_overlap_part_37 = m.cat(
    byte_overlap_part_35.bits(31, 19), byte_overlap_part_36.and(ptag_hit_part),
    byte_overlap_part_35.bits(17, 0)
  );
  const byte_overlap_part_38 = byte_match_part_58.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_overlap_part_39 = m.cat(
    byte_overlap_part_37.bits(31, 20), byte_overlap_part_38.and(ptag_hit_part),
    byte_overlap_part_37.bits(18, 0)
  );
  const byte_overlap_part_40 = byte_match_part_61.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_overlap_part_41 = m.cat(
    byte_overlap_part_39.bits(31, 21), byte_overlap_part_40.and(ptag_hit_part),
    byte_overlap_part_39.bits(19, 0)
  );
  const byte_overlap_part_42 = byte_match_part_64.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_overlap_part_43 = m.cat(
    byte_overlap_part_41.bits(31, 22), byte_overlap_part_42.and(ptag_hit_part),
    byte_overlap_part_41.bits(20, 0)
  );
  const byte_overlap_part_44 = byte_match_part_67.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_overlap_part_45 = m.cat(
    byte_overlap_part_43.bits(31, 23), byte_overlap_part_44.and(ptag_hit_part),
    byte_overlap_part_43.bits(21, 0)
  );
  const byte_overlap_part_46 = byte_match_part_70.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_overlap_part_47 = m.cat(
    byte_overlap_part_45.bits(31, 24), byte_overlap_part_46.and(ptag_hit_part),
    byte_overlap_part_45.bits(22, 0)
  );
  const byte_overlap_part_48 = byte_match_part_73.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_overlap_part_49 = m.cat(
    byte_overlap_part_47.bits(31, 25), byte_overlap_part_48.and(ptag_hit_part),
    byte_overlap_part_47.bits(23, 0)
  );
  const byte_overlap_part_50 = byte_match_part_76.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_overlap_part_51 = m.cat(
    byte_overlap_part_49.bits(31, 26), byte_overlap_part_50.and(ptag_hit_part),
    byte_overlap_part_49.bits(24, 0)
  );
  const byte_overlap_part_52 = byte_match_part_79.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_overlap_part_53 = m.cat(
    byte_overlap_part_51.bits(31, 27), byte_overlap_part_52.and(ptag_hit_part),
    byte_overlap_part_51.bits(25, 0)
  );
  const byte_overlap_part_54 = byte_match_part_82.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_overlap_part_55 = m.cat(
    byte_overlap_part_53.bits(31, 28), byte_overlap_part_54.and(ptag_hit_part),
    byte_overlap_part_53.bits(26, 0)
  );
  const byte_overlap_part_56 = byte_match_part_85.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_overlap_part_57 = m.cat(
    byte_overlap_part_55.bits(31, 29), byte_overlap_part_56.and(ptag_hit_part),
    byte_overlap_part_55.bits(27, 0)
  );
  const byte_overlap_part_58 = byte_match_part_88.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_overlap_part_59 = m.cat(
    byte_overlap_part_57.bits(31, 30), byte_overlap_part_58.and(ptag_hit_part),
    byte_overlap_part_57.bits(28, 0)
  );
  const byte_overlap_part_60 = byte_match_part_91.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  const byte_overlap_part_61 = m.cat(
    byte_overlap_part_59.bits(31), byte_overlap_part_60.and(ptag_hit_part),
    byte_overlap_part_59.bits(29, 0)
  );
  const byte_overlap_part_62 = cam_bmask_part.not().and(byte_match_part).orR().and(stb_cam_vld_d);
  m.at(source, 295, () => byte_overlap.connect(m.cat(byte_overlap_part_62.and(ptag_hit_part), byte_overlap_part_61.bits(30, 0))));
  const byte_overlap_mx_part = cam_tid.eq(m.lit(3, 2));
  const byte_overlap_mx_part_1 = m.mux(byte_overlap_mx_part, byte_overlap.bits(31, 24), m.lit(0, 8));
  const byte_overlap_mx_part_2 = cam_tid.eq(m.lit(2, 2));
  const byte_overlap_mx_part_3 = m.mux(byte_overlap_mx_part_2, byte_overlap.bits(23, 16), byte_overlap_mx_part_1);
  const byte_overlap_mx_part_4 = cam_tid.eq(m.lit(1, 2));
  const byte_overlap_mx_part_5 = m.mux(byte_overlap_mx_part_4, byte_overlap.bits(15, 8), byte_overlap_mx_part_3);
  const byte_overlap_mx_part_6 = cam_tid.eq(m.lit(0, 2));
  m.at(source, 313, () => byte_overlap_mx.connect(m.mux(byte_overlap_mx_part_6, byte_overlap.bits(7, 0), byte_overlap_mx_part_5)));
  const byte_match_mx_part = m.mux(byte_overlap_mx_part, byte_match.bits(31, 24), m.lit(0, 8));
  const byte_match_mx_part_1 = m.mux(byte_overlap_mx_part_2, byte_match.bits(23, 16), byte_match_mx_part);
  const byte_match_mx_part_2 = m.mux(byte_overlap_mx_part_4, byte_match.bits(15, 8), byte_match_mx_part_1);
  m.at(source, 319, () => byte_match_mx.connect(m.mux(byte_overlap_mx_part_6, byte_match.bits(7, 0), byte_match_mx_part_2)));
  const ptag_hit_mx_part = m.mux(byte_overlap_mx_part_2, ptag_hit.bits(23, 16), m.mux(byte_overlap_mx_part, ptag_hit.bits(31, 24), m.lit(0, 8)));
  const ptag_hit_mx_part_1 = m.mux(byte_overlap_mx_part_4, ptag_hit.bits(15, 8), ptag_hit_mx_part);
  m.at(source, 325, () => ptag_hit_mx.connect(m.mux(byte_overlap_mx_part_6, ptag_hit.bits(7, 0), ptag_hit_mx_part_1)));
  const stb_ld_full_raw_part = sqsh_msk.not();
  const stb_ld_full_raw_part_1 = ptag_hit_mx.and(byte_match_mx);
  m.at(source, 331, () => stb_ld_full_raw.connect(stb_ld_full_raw_part_1.and(byte_overlap_mx.not()).and(stb_ld_full_raw_part)));
  m.at(source, 333, () => stb_ld_partial_raw.connect(stb_ld_full_raw_part_1.and(byte_overlap_mx).and(stb_ld_full_raw_part)));
  m.at(source, 336, () => cam_hit.connect(stb_ld_full_raw_part_1.and(stb_ld_full_raw_part)));
  m.at(source, 338, () => stb_cam_hit.connect(cam_hit.orR()));
  const stb_cam_mhit_part = cam_hit.bits(7);
  const stb_cam_mhit_part_1 = cam_hit.bits(6);
  const stb_cam_mhit_part_2 = cam_hit.bits(5);
  const stb_cam_mhit_part_3 = cam_hit.bits(4);
  const stb_cam_mhit_part_4 = stb_cam_mhit_part_3.or(stb_cam_mhit_part_2);
  const stb_cam_mhit_part_5 = stb_cam_mhit_part_4.and(stb_cam_mhit_part_1.or(stb_cam_mhit_part));
  const stb_cam_mhit_part_6 = cam_hit.bits(3);
  const stb_cam_mhit_part_7 = cam_hit.bits(2);
  const stb_cam_mhit_part_8 = stb_cam_mhit_part_7.or(stb_cam_mhit_part_6);
  const stb_cam_mhit_part_9 = cam_hit.bits(1);
  const stb_cam_mhit_part_10 = cam_hit.bits(0);
  const stb_cam_mhit_part_11 = stb_cam_mhit_part_10.or(stb_cam_mhit_part_9).and(stb_cam_mhit_part_8);
  const stb_cam_mhit_part_12 = stb_cam_mhit_part_10.and(stb_cam_mhit_part_9).or(stb_cam_mhit_part_7.and(stb_cam_mhit_part_6));
  const stb_cam_mhit_part_13 = stb_cam_mhit_part_12.or(stb_cam_mhit_part_3.and(stb_cam_mhit_part_2));
  const stb_cam_mhit_part_14 = stb_cam_mhit_part_13.or(stb_cam_mhit_part_1.and(stb_cam_mhit_part));
  const stb_cam_mhit_part_15 = stb_cam_mhit_part_14.or(stb_cam_mhit_part_11).or(stb_cam_mhit_part_5);
  m.at(source, 350, () => stb_cam_mhit.connect(stb_cam_mhit_part_15.or(cam_hit.bits(3, 0).orR().and(cam_hit.bits(7, 4).orR()))));
  const stb_cam_hit_ptr_0_0_part = stb_cam_mhit_part_9.or(stb_cam_mhit_part_6).or(stb_cam_mhit_part_2);
  stb_cam_hit_ptr_0_0.connect(stb_cam_hit_ptr_0_0_part.or(stb_cam_mhit_part));
  stb_cam_hit_ptr_1_1.connect(stb_cam_mhit_part_8.or(stb_cam_mhit_part_1).or(stb_cam_mhit_part));
  stb_cam_hit_ptr_2_2.connect(stb_cam_mhit_part_4.or(stb_cam_mhit_part_1).or(stb_cam_mhit_part));
  m.at(source, 347, () => stb_cam_hit_ptr.connect(m.cat(stb_cam_hit_ptr_2_2, stb_cam_hit_ptr_1_1, stb_cam_hit_ptr_0_0)));

  const rclk_clock = rclk.asClock();
  const alt_wr_data_reg = m.reg("alt_wr_data_reg", 30, { clock: rclk_clock });
  m.dontTouch(alt_wr_data_reg);
  alt_wr_data.connect(alt_wr_data_reg);
  m.at(source, 173, () => alt_wr_data_reg.connect(stb_alt_wr_data));
  const camwr_data_reg = m.reg("camwr_data_reg", 15, { clock: rclk_clock });
  m.dontTouch(camwr_data_reg);
  camwr_data.connect(camwr_data_reg);
  m.at(source, 173, () => camwr_data_reg.connect(stb_camwr_data));
  const wptr_vld_reg = m.reg("wptr_vld_reg", 1, { clock: rclk_clock });
  m.dontTouch(wptr_vld_reg);
  wptr_vld.connect(wptr_vld_reg);
  m.at(source, 173, () => wptr_vld_reg.connect(stb_cam_wptr_vld));
  const rptr_vld_tmp_reg = m.reg("rptr_vld_tmp_reg", 1, { clock: rclk_clock });
  m.dontTouch(rptr_vld_tmp_reg);
  rptr_vld_tmp.connect(rptr_vld_tmp_reg);
  m.at(source, 173, () => rptr_vld_tmp_reg.connect(stb_cam_rptr_vld));
  const cam_tid_reg = m.reg("cam_tid_reg", 2, { clock: rclk_clock });
  m.dontTouch(cam_tid_reg);
  cam_tid.connect(cam_tid_reg);
  m.at(source, 173, () => cam_tid_reg.connect(stb_cam_cm_tid));
  const alt_wsel_reg = m.reg("alt_wsel_reg", 1, { clock: rclk_clock });
  m.dontTouch(alt_wsel_reg);
  alt_wsel.connect(alt_wsel_reg);
  m.at(source, 173, () => alt_wsel_reg.connect(stb_alt_wsel));
  const stb_addr_reg = m.reg("stb_addr_reg", 5, { clock: rclk_clock });
  m.dontTouch(stb_addr_reg);
  stb_addr.connect(stb_addr_reg);
  m.at(source, 173, () => stb_addr_reg.connect(m.cat(stb_cam_rw_tid, stb_cam_rw_ptr)));

  const rclk_n_clock = rclk_n.asClock();
  const stb_rdata_ramc_reg = m.reg("stb_rdata_ramc_reg", 45, { clock: rclk_n_clock });
  m.dontTouch(stb_rdata_ramc_reg);
  stb_rdata_ramc.connect(stb_rdata_ramc_reg);
  const stb_rdata_ramc_part = stb_ramc.read(stb_addr);
  const stb_rdata_ramc_part_1 = m.mux(wptr_vld, m.mux(stb_ramc_write_en_part, wdata_ramc, stb_rdata_ramc_part), stb_rdata_ramc);
  const stb_rdata_ramc_part_2 = rptr_vld.and(wptr_vld).and(stb_ramc_write_en_part);
  const stb_rdata_ramc_part_3 = rptr_vld.and(scan_ena.not());
  m.at(source, 202, () => stb_rdata_ramc_reg.connect(m.mux(stb_rdata_ramc_part_3, m.mux(stb_rdata_ramc_part_2, wdata_ramc, stb_rdata_ramc_part), stb_rdata_ramc_part_1)));

  const rclk_clock_1 = rclk.asClock();
  const stb_camwr_data_d_reg = m.reg("stb_camwr_data_d_reg", 15, { clock: rclk_clock_1 });
  m.dontTouch(stb_camwr_data_d_reg);
  stb_camwr_data_d.connect(stb_camwr_data_d_reg);
  m.at(source, 283, () => stb_camwr_data_d_reg.connect(stb_camwr_data));
  const ldq_d_reg = m.reg("ldq_d_reg", 1, { clock: rclk_clock_1 });
  m.dontTouch(ldq_d_reg);
  ldq_d.connect(ldq_d_reg);
  m.at(source, 283, () => ldq_d_reg.connect(ldq));
  const stb_cam_vld_d_reg = m.reg("stb_cam_vld_d_reg", 1, { clock: rclk_clock_1 });
  m.dontTouch(stb_cam_vld_d_reg);
  stb_cam_vld_d.connect(stb_cam_vld_d_reg);
  m.at(source, 283, () => stb_cam_vld_d_reg.connect(stb_cam_vld));
  const scan_ena_d_reg = m.reg("scan_ena_d_reg", 1, { clock: rclk_clock_1 });
  m.dontTouch(scan_ena_d_reg);
  scan_ena_d.connect(scan_ena_d_reg);
  m.at(source, 283, () => scan_ena_d_reg.connect(scan_ena));

  stb_ramc.write(stb_addr, wdata_ramc, { clock: rclk_n.asClock(), enable: stb_ramc_write_en });
  stb_ramc_d.write(stb_ramc_d_write_addr, stb_ramc_d_write_data, { clock: rclk.asClock(), enable: stb_ramc_d_write_en });
  stb_ramc_d.write(stb_ramc_d_write_addr_2, stb_ramc_d_write_data_2, { clock: rclk.asClock(), enable: stb_ramc_d_write_en_2 });
  stb_ramc_d.write(stb_ramc_d_write_addr_3, stb_ramc_d_write_data_3, { clock: rclk.asClock(), enable: stb_ramc_d_write_en_3 });
  stb_ramc_d.write(stb_ramc_d_write_addr_4, stb_ramc_d_write_data_4, { clock: rclk.asClock(), enable: stb_ramc_d_write_en_4 });
  stb_ramc_d.write(stb_ramc_d_write_addr_5, stb_ramc_d_write_data_5, { clock: rclk.asClock(), enable: stb_ramc_d_write_en_5 });
  stb_ramc_d.write(stb_ramc_d_write_addr_6, stb_ramc_d_write_data_6, { clock: rclk.asClock(), enable: stb_ramc_d_write_en_6 });
  stb_ramc_d.write(stb_ramc_d_write_addr_7, stb_ramc_d_write_data_7, { clock: rclk.asClock(), enable: stb_ramc_d_write_en_7 });
  stb_ramc_d.write(stb_ramc_d_write_addr_8, stb_ramc_d_write_data_8, { clock: rclk.asClock(), enable: stb_ramc_d_write_en_8 });
  stb_ramc_d.write(stb_ramc_d_write_addr_9, stb_ramc_d_write_data_9, { clock: rclk.asClock(), enable: stb_ramc_d_write_en_9 });
  stb_ramc_d.write(stb_ramc_d_write_addr_10, stb_ramc_d_write_data_10, { clock: rclk.asClock(), enable: stb_ramc_d_write_en_10 });
  stb_ramc_d.write(stb_ramc_d_write_addr_11, stb_ramc_d_write_data_11, { clock: rclk.asClock(), enable: stb_ramc_d_write_en_11 });
  stb_ramc_d.write(stb_ramc_d_write_addr_12, stb_ramc_d_write_data_12, { clock: rclk.asClock(), enable: stb_ramc_d_write_en_12 });
  stb_ramc_d.write(stb_ramc_d_write_addr_13, stb_ramc_d_write_data_13, { clock: rclk.asClock(), enable: stb_ramc_d_write_en_13 });
  stb_ramc_d.write(stb_ramc_d_write_addr_14, stb_ramc_d_write_data_14, { clock: rclk.asClock(), enable: stb_ramc_d_write_en_14 });
  stb_ramc_d.write(stb_ramc_d_write_addr_15, stb_ramc_d_write_data_15, { clock: rclk.asClock(), enable: stb_ramc_d_write_en_15 });
  stb_ramc_d.write(stb_ramc_d_write_addr_16, stb_ramc_d_write_data_16, { clock: rclk.asClock(), enable: stb_ramc_d_write_en_16 });
  stb_ramc_d.write(stb_ramc_d_write_addr_17, stb_ramc_d_write_data_17, { clock: rclk.asClock(), enable: stb_ramc_d_write_en_17 });
  stb_ramc_d.write(stb_ramc_d_write_addr_18, stb_ramc_d_write_data_18, { clock: rclk.asClock(), enable: stb_ramc_d_write_en_18 });
  stb_ramc_d.write(stb_ramc_d_write_addr_19, stb_ramc_d_write_data_19, { clock: rclk.asClock(), enable: stb_ramc_d_write_en_19 });
  stb_ramc_d.write(stb_ramc_d_write_addr_20, stb_ramc_d_write_data_20, { clock: rclk.asClock(), enable: stb_ramc_d_write_en_20 });
  stb_ramc_d.write(stb_ramc_d_write_addr_21, stb_ramc_d_write_data_21, { clock: rclk.asClock(), enable: stb_ramc_d_write_en_21 });
  stb_ramc_d.write(stb_ramc_d_write_addr_22, stb_ramc_d_write_data_22, { clock: rclk.asClock(), enable: stb_ramc_d_write_en_22 });
  stb_ramc_d.write(stb_ramc_d_write_addr_23, stb_ramc_d_write_data_23, { clock: rclk.asClock(), enable: stb_ramc_d_write_en_23 });
  stb_ramc_d.write(stb_ramc_d_write_addr_24, stb_ramc_d_write_data_24, { clock: rclk.asClock(), enable: stb_ramc_d_write_en_24 });
  stb_ramc_d.write(stb_ramc_d_write_addr_25, stb_ramc_d_write_data_25, { clock: rclk.asClock(), enable: stb_ramc_d_write_en_25 });
  stb_ramc_d.write(stb_ramc_d_write_addr_26, stb_ramc_d_write_data_26, { clock: rclk.asClock(), enable: stb_ramc_d_write_en_26 });
  stb_ramc_d.write(stb_ramc_d_write_addr_27, stb_ramc_d_write_data_27, { clock: rclk.asClock(), enable: stb_ramc_d_write_en_27 });
  stb_ramc_d.write(stb_ramc_d_write_addr_28, stb_ramc_d_write_data_28, { clock: rclk.asClock(), enable: stb_ramc_d_write_en_28 });
  stb_ramc_d.write(stb_ramc_d_write_addr_29, stb_ramc_d_write_data_29, { clock: rclk.asClock(), enable: stb_ramc_d_write_en_29 });
  stb_ramc_d.write(stb_ramc_d_write_addr_30, stb_ramc_d_write_data_30, { clock: rclk.asClock(), enable: stb_ramc_d_write_en_30 });
  stb_ramc_d.write(stb_ramc_d_write_addr_31, stb_ramc_d_write_data_31, { clock: rclk.asClock(), enable: stb_ramc_d_write_en_31 });
  stb_ramc_d.write(stb_ramc_d_write_addr_32, stb_ramc_d_write_data_32, { clock: rclk.asClock(), enable: stb_ramc_d_write_en_32 });
}));
