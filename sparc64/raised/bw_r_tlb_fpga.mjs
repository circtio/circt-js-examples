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
// T1-common/srams/bw_r_tlb_fpga.v:61 (fixed configuration)
import { defineModule } from '@circt/circt';
import bw_r_tlb_tag_ram_fpgaModule from './bw_r_tlb_tag_ram_fpga.mjs';
import bw_r_tlb_data_ram_fpgaModule from './bw_r_tlb_data_ram_fpga.mjs';

const source = "T1-common/srams/bw_r_tlb_fpga.v";
export default defineModule("bw_r_tlb_fpga", m => m.at(source, 61, () => {
  const tlb_rd_tte_tag = m.output("tlb_rd_tte_tag", 59);
  const tlb_rd_tte_data = m.output("tlb_rd_tte_data", 43);
  const tlb_pgnum = m.output("tlb_pgnum", 30);
  const tlb_pgnum_crit = m.output("tlb_pgnum_crit", 30);
  const tlb_cam_hit = m.output("tlb_cam_hit", 1);
  const cache_way_hit = m.output("cache_way_hit", 4);
  const cache_hit = m.output("cache_hit", 1);
  const so = m.output("so", 1);
  const tlb_cam_vld = m.input("tlb_cam_vld", 1);
  const tlb_cam_key = m.input("tlb_cam_key", 41);
  const tlb_cam_pid = m.input("tlb_cam_pid", 3);
  const tlb_demap_key = m.input("tlb_demap_key", 41);
  const tlb_addr_mask_l = m.input("tlb_addr_mask_l", 1);
  const tlb_ctxt = m.input("tlb_ctxt", 13);
  const tlb_wr_vld = m.input("tlb_wr_vld", 1);
  const tlb_wr_tte_tag = m.input("tlb_wr_tte_tag", 59);
  const tlb_wr_tte_data = m.input("tlb_wr_tte_data", 43);
  const tlb_rd_tag_vld = m.input("tlb_rd_tag_vld", 1);
  const tlb_rd_data_vld = m.input("tlb_rd_data_vld", 1);
  const tlb_rw_index = m.input("tlb_rw_index", 6);
  const tlb_rw_index_vld = m.input("tlb_rw_index_vld", 1);
  const tlb_demap = m.input("tlb_demap", 1);
  const tlb_demap_auto = m.input("tlb_demap_auto", 1);
  const tlb_demap_all = m.input("tlb_demap_all", 1);
  const cache_ptag_w0 = m.input("cache_ptag_w0", 30);
  const cache_ptag_w1 = m.input("cache_ptag_w1", 30);
  const cache_ptag_w2 = m.input("cache_ptag_w2", 30);
  const cache_ptag_w3 = m.input("cache_ptag_w3", 30);
  const cache_set_vld = m.input("cache_set_vld", 4);
  const tlb_bypass_va = m.input("tlb_bypass_va", 3);
  const tlb_bypass = m.input("tlb_bypass", 1);
  const se = m.input("se", 1);
  const si = m.input("si", 1);
  const hold = m.input("hold", 1);
  const adj = m.input("adj", 8);
  const arst_l = m.input("arst_l", 1);
  const rst_soft_l = m.input("rst_soft_l", 1);
  const rclk = m.input("rclk", 1);
  const rst_tri_en = m.input("rst_tri_en", 1);

  const tlb_cam_data = m.wire("tlb_cam_data", 54);
  const wr_tte_tag = m.wire("wr_tte_tag", 59);
  const wr_tte_data = m.wire("wr_tte_data", 43);
  const phy_pgnum_m = m.wire("phy_pgnum_m", 27);
  const pgnum_m = m.wire("pgnum_m", 30);
  const used = m.wire("used", 64);
  const tlb_not_writeable = m.wire("tlb_not_writeable", 1);
  const tlb_cam_key_masked = m.wire("tlb_cam_key_masked", 16);
  const tlb_cam_comp_key = m.wire("tlb_cam_comp_key", 27);
  const cam_vld = m.wire("cam_vld", 1);
  const demap_other = m.wire("demap_other", 1);
  const mismatch = m.wire("mismatch", 64);
  const tlb_not_writeable_d1 = m.wire("tlb_not_writeable_d1", 1);
  const tlb_writeable = m.wire("tlb_writeable", 1);
  const tlb_entry_locked = m.wire("tlb_entry_locked", 64);
  const cam_hit = m.wire("cam_hit", 64);
  const demap_hit = m.wire("demap_hit", 64);
  const ademap_hit = m.wire("ademap_hit", 64);
  const rd_tte_tag = m.wire("rd_tte_tag", 59);
  const rd_tte_data = m.wire("rd_tte_data", 43);
  const cam_vld_tmp = m.wire("cam_vld_tmp", 1);
  const cam_pid = m.wire("cam_pid", 3);
  const cam_data = m.wire("cam_data", 54);
  const demap_auto = m.wire("demap_auto", 1);
  const demap_other_tmp = m.wire("demap_other_tmp", 1);
  const demap_all = m.wire("demap_all", 1);
  const tlb_entry_vld = m.wire("tlb_entry_vld", 64);
  const tlb_entry_used = m.wire("tlb_entry_used", 64);
  const tlb_entry_replace = m.wire("tlb_entry_replace", 64);
  const tlb_entry_replace_d2 = m.wire("tlb_entry_replace_d2", 64);
  const pgnum_g = m.wire("pgnum_g", 30);
  const cache_set_vld_g = m.wire("cache_set_vld_g", 4);
  const cache_ptag_w0_g = m.wire("cache_ptag_w0_g", 30);
  const cache_ptag_w1_g = m.wire("cache_ptag_w1_g", 30);
  const cache_ptag_w2_g = m.wire("cache_ptag_w2_g", 30);
  const cache_ptag_w3_g = m.wire("cache_ptag_w3_g", 30);
  const rw_wdline = m.wire("rw_wdline", 64);
  const rd_tag = m.wire("rd_tag", 1);
  const rd_data = m.wire("rd_data", 1);
  const wr_vld_tmp = m.wire("wr_vld_tmp", 1);
  const rw_index = m.wire("rw_index", 6);
  const rw_index_vld = m.wire("rw_index_vld", 1);
  const vrtl_pgnum_m = m.wire("vrtl_pgnum_m", 30);
  const bypass = m.wire("bypass", 1);
  const bypass_d = m.wire("bypass_d", 1);
  const wr_vld = m.wire("wr_vld", 1);
  const clk = m.wire("clk", 1);
  const async_reset = m.wire("async_reset", 1);
  const sync_reset = m.wire("sync_reset", 1);
  const rw_disable = m.wire("rw_disable", 1);
  const cam_hit_encoded = m.wire("cam_hit_encoded", 6);
  const cam_hit_any = m.wire("cam_hit_any", 1);
  const cam_hit_any_or_bypass = m.wire("cam_hit_any_or_bypass", 1);
  const rst_tri_en_hi = m.wire("rst_tri_en_hi", 1);
  const rst_tri_en_lo = m.wire("rst_tri_en_lo", 1);
  const rst_tri_en_lat = m.wire("rst_tri_en_lat", 1);
  const va_tag_plus = m.wire("va_tag_plus", 31);
  const tlb_entry_replace_d1 = m.wire("tlb_entry_replace_d1", 64);
  const tlb_replace_flag = m.wire("tlb_replace_flag", 1);
  const tlb_index_a1 = m.wire("tlb_index_a1", 6);
  const tlb_index = m.wire("tlb_index", 6);
  const tlb_index_vld_a1 = m.wire("tlb_index_vld_a1", 1);
  const tlb_index_vld = m.wire("tlb_index_vld", 1);
  const clk_n = m.wire("clk_n", 1);
  const tlb_cam_data_53_13 = m.wire("tlb_cam_data_53_13", 41);
  const pgnum_m_2_0 = m.wire("pgnum_m_2_0", 3);
  const pgnum_m_5_3 = m.wire("pgnum_m_5_3", 3);
  const pgnum_m_11_6 = m.wire("pgnum_m_11_6", 6);
  const pgnum_m_17_12 = m.wire("pgnum_m_17_12", 6);
  const pgnum_m_29_18 = m.wire("pgnum_m_29_18", 12);
  const cache_way_hit_0_0 = m.wire("cache_way_hit_0_0", 1);
  const cache_way_hit_1_1 = m.wire("cache_way_hit_1_1", 1);
  const cache_way_hit_2_2 = m.wire("cache_way_hit_2_2", 1);
  const cache_way_hit_3_3 = m.wire("cache_way_hit_3_3", 1);

  const bw_r_tlb_tag_ram_fpga = m.instance("bw_r_tlb_tag_ram_fpga", bw_r_tlb_tag_ram_fpgaModule);
  bw_r_tlb_tag_ram_fpga.field("rd_tag").connect(rd_tag);
  bw_r_tlb_tag_ram_fpga.field("rw_index_vld").connect(rw_index_vld);
  bw_r_tlb_tag_ram_fpga.field("wr_vld_tmp").connect(wr_vld_tmp);
  bw_r_tlb_tag_ram_fpga.field("clk").connect(clk);
  bw_r_tlb_tag_ram_fpga.field("rw_index").connect(rw_index);
  bw_r_tlb_tag_ram_fpga.field("tlb_index").connect(tlb_index);
  bw_r_tlb_tag_ram_fpga.field("tlb_index_vld").connect(tlb_index_vld);
  bw_r_tlb_tag_ram_fpga.field("rw_disable").connect(rw_disable);
  bw_r_tlb_tag_ram_fpga.field("rst_tri_en").connect(rst_tri_en);
  bw_r_tlb_tag_ram_fpga.field("wr_tte_tag").connect(wr_tte_tag);
  bw_r_tlb_tag_ram_fpga.field("tlb_entry_vld").connect(tlb_entry_vld);
  tlb_entry_used.connect(bw_r_tlb_tag_ram_fpga.field("tlb_entry_used"));
  tlb_entry_locked.connect(bw_r_tlb_tag_ram_fpga.field("tlb_entry_locked"));
  rd_tte_tag.connect(bw_r_tlb_tag_ram_fpga.field("rd_tte_tag"));
  mismatch.connect(bw_r_tlb_tag_ram_fpga.field("mismatch"));
  bw_r_tlb_tag_ram_fpga.field("tlb_writeable").connect(tlb_writeable);
  bw_r_tlb_tag_ram_fpga.field("wr_vld").connect(wr_vld);
  bw_r_tlb_tag_ram_fpga.field("cam_vld").connect(cam_vld);
  bw_r_tlb_tag_ram_fpga.field("cam_data").connect(cam_data);
  cam_hit.connect(bw_r_tlb_tag_ram_fpga.field("cam_hit"));
  bw_r_tlb_tag_ram_fpga.field("cam_pid").connect(cam_pid);
  bw_r_tlb_tag_ram_fpga.field("demap_all").connect(demap_all);
  bw_r_tlb_tag_ram_fpga.field("demap_other").connect(demap_other);
  demap_hit.connect(bw_r_tlb_tag_ram_fpga.field("demap_hit"));

  const bw_r_tlb_data_ram_fpga = m.instance("bw_r_tlb_data_ram_fpga", bw_r_tlb_data_ram_fpgaModule);
  bw_r_tlb_data_ram_fpga.field("rd_data").connect(rd_data);
  bw_r_tlb_data_ram_fpga.field("rw_index_vld").connect(rw_index_vld);
  bw_r_tlb_data_ram_fpga.field("wr_vld_tmp").connect(wr_vld_tmp);
  bw_r_tlb_data_ram_fpga.field("clk").connect(clk);
  bw_r_tlb_data_ram_fpga.field("cam_vld").connect(cam_vld);
  bw_r_tlb_data_ram_fpga.field("rw_index").connect(rw_index);
  bw_r_tlb_data_ram_fpga.field("tlb_index").connect(tlb_index);
  bw_r_tlb_data_ram_fpga.field("tlb_index_vld").connect(tlb_index_vld);
  bw_r_tlb_data_ram_fpga.field("rw_disable").connect(rw_disable);
  bw_r_tlb_data_ram_fpga.field("rst_tri_en").connect(rst_tri_en);
  bw_r_tlb_data_ram_fpga.field("wr_tte_data").connect(wr_tte_data);
  rd_tte_data.connect(bw_r_tlb_data_ram_fpga.field("rd_tte_data"));
  bw_r_tlb_data_ram_fpga.field("cam_index").connect(cam_hit_encoded);
  bw_r_tlb_data_ram_fpga.field("cam_hit_any").connect(cam_hit_any);
  bw_r_tlb_data_ram_fpga.field("wr_vld").connect(wr_vld);

  m.at(source, 275, () => clk.connect(rclk));
  m.at(source, 278, () => async_reset.connect(arst_l.not()));
  const sync_reset_part = rst_tri_en.not();
  m.at(source, 279, () => sync_reset.connect(rst_soft_l.not().and(sync_reset_part)));
  m.at(source, 284, () => rw_disable.connect(arst_l.not().or(rst_tri_en)));
  const cam_hit_any_part = cam_hit.bits(0);
  const cam_hit_any_part_1 = cam_hit.bits(1);
  const cam_hit_any_part_2 = cam_hit.bits(2);
  const cam_hit_any_part_3 = m.mux(cam_hit_any_part_2, m.lit(1, 1), m.mux(cam_hit_any_part_1, m.lit(1, 1), cam_hit_any_part));
  const cam_hit_any_part_4 = cam_hit.bits(3);
  const cam_hit_any_part_5 = cam_hit.bits(4);
  const cam_hit_any_part_6 = m.mux(cam_hit_any_part_5, m.lit(1, 1), m.mux(cam_hit_any_part_4, m.lit(1, 1), cam_hit_any_part_3));
  const cam_hit_any_part_7 = cam_hit.bits(5);
  const cam_hit_any_part_8 = cam_hit.bits(6);
  const cam_hit_any_part_9 = m.mux(cam_hit_any_part_8, m.lit(1, 1), m.mux(cam_hit_any_part_7, m.lit(1, 1), cam_hit_any_part_6));
  const cam_hit_any_part_10 = cam_hit.bits(7);
  const cam_hit_any_part_11 = cam_hit.bits(8);
  const cam_hit_any_part_12 = m.mux(cam_hit_any_part_11, m.lit(1, 1), m.mux(cam_hit_any_part_10, m.lit(1, 1), cam_hit_any_part_9));
  const cam_hit_any_part_13 = cam_hit.bits(9);
  const cam_hit_any_part_14 = cam_hit.bits(10);
  const cam_hit_any_part_15 = m.mux(cam_hit_any_part_14, m.lit(1, 1), m.mux(cam_hit_any_part_13, m.lit(1, 1), cam_hit_any_part_12));
  const cam_hit_any_part_16 = cam_hit.bits(11);
  const cam_hit_any_part_17 = cam_hit.bits(12);
  const cam_hit_any_part_18 = m.mux(cam_hit_any_part_17, m.lit(1, 1), m.mux(cam_hit_any_part_16, m.lit(1, 1), cam_hit_any_part_15));
  const cam_hit_any_part_19 = cam_hit.bits(13);
  const cam_hit_any_part_20 = cam_hit.bits(14);
  const cam_hit_any_part_21 = m.mux(cam_hit_any_part_20, m.lit(1, 1), m.mux(cam_hit_any_part_19, m.lit(1, 1), cam_hit_any_part_18));
  const cam_hit_any_part_22 = cam_hit.bits(15);
  const cam_hit_any_part_23 = cam_hit.bits(16);
  const cam_hit_any_part_24 = m.mux(cam_hit_any_part_23, m.lit(1, 1), m.mux(cam_hit_any_part_22, m.lit(1, 1), cam_hit_any_part_21));
  const cam_hit_any_part_25 = cam_hit.bits(17);
  const cam_hit_any_part_26 = cam_hit.bits(18);
  const cam_hit_any_part_27 = m.mux(cam_hit_any_part_26, m.lit(1, 1), m.mux(cam_hit_any_part_25, m.lit(1, 1), cam_hit_any_part_24));
  const cam_hit_any_part_28 = cam_hit.bits(19);
  const cam_hit_any_part_29 = cam_hit.bits(20);
  const cam_hit_any_part_30 = m.mux(cam_hit_any_part_29, m.lit(1, 1), m.mux(cam_hit_any_part_28, m.lit(1, 1), cam_hit_any_part_27));
  const cam_hit_any_part_31 = cam_hit.bits(21);
  const cam_hit_any_part_32 = cam_hit.bits(22);
  const cam_hit_any_part_33 = m.mux(cam_hit_any_part_32, m.lit(1, 1), m.mux(cam_hit_any_part_31, m.lit(1, 1), cam_hit_any_part_30));
  const cam_hit_any_part_34 = cam_hit.bits(23);
  const cam_hit_any_part_35 = cam_hit.bits(24);
  const cam_hit_any_part_36 = m.mux(cam_hit_any_part_35, m.lit(1, 1), m.mux(cam_hit_any_part_34, m.lit(1, 1), cam_hit_any_part_33));
  const cam_hit_any_part_37 = cam_hit.bits(25);
  const cam_hit_any_part_38 = cam_hit.bits(26);
  const cam_hit_any_part_39 = m.mux(cam_hit_any_part_38, m.lit(1, 1), m.mux(cam_hit_any_part_37, m.lit(1, 1), cam_hit_any_part_36));
  const cam_hit_any_part_40 = cam_hit.bits(27);
  const cam_hit_any_part_41 = cam_hit.bits(28);
  const cam_hit_any_part_42 = m.mux(cam_hit_any_part_41, m.lit(1, 1), m.mux(cam_hit_any_part_40, m.lit(1, 1), cam_hit_any_part_39));
  const cam_hit_any_part_43 = cam_hit.bits(29);
  const cam_hit_any_part_44 = cam_hit.bits(30);
  const cam_hit_any_part_45 = m.mux(cam_hit_any_part_44, m.lit(1, 1), m.mux(cam_hit_any_part_43, m.lit(1, 1), cam_hit_any_part_42));
  const cam_hit_any_part_46 = cam_hit.bits(31);
  const cam_hit_any_part_47 = cam_hit.bits(32);
  const cam_hit_any_part_48 = m.mux(cam_hit_any_part_47, m.lit(1, 1), m.mux(cam_hit_any_part_46, m.lit(1, 1), cam_hit_any_part_45));
  const cam_hit_any_part_49 = cam_hit.bits(33);
  const cam_hit_any_part_50 = cam_hit.bits(34);
  const cam_hit_any_part_51 = m.mux(cam_hit_any_part_50, m.lit(1, 1), m.mux(cam_hit_any_part_49, m.lit(1, 1), cam_hit_any_part_48));
  const cam_hit_any_part_52 = cam_hit.bits(35);
  const cam_hit_any_part_53 = cam_hit.bits(36);
  const cam_hit_any_part_54 = m.mux(cam_hit_any_part_53, m.lit(1, 1), m.mux(cam_hit_any_part_52, m.lit(1, 1), cam_hit_any_part_51));
  const cam_hit_any_part_55 = cam_hit.bits(37);
  const cam_hit_any_part_56 = cam_hit.bits(38);
  const cam_hit_any_part_57 = m.mux(cam_hit_any_part_56, m.lit(1, 1), m.mux(cam_hit_any_part_55, m.lit(1, 1), cam_hit_any_part_54));
  const cam_hit_any_part_58 = cam_hit.bits(39);
  const cam_hit_any_part_59 = cam_hit.bits(40);
  const cam_hit_any_part_60 = m.mux(cam_hit_any_part_59, m.lit(1, 1), m.mux(cam_hit_any_part_58, m.lit(1, 1), cam_hit_any_part_57));
  const cam_hit_any_part_61 = cam_hit.bits(41);
  const cam_hit_any_part_62 = cam_hit.bits(42);
  const cam_hit_any_part_63 = m.mux(cam_hit_any_part_62, m.lit(1, 1), m.mux(cam_hit_any_part_61, m.lit(1, 1), cam_hit_any_part_60));
  const cam_hit_any_part_64 = cam_hit.bits(43);
  const cam_hit_any_part_65 = cam_hit.bits(44);
  const cam_hit_any_part_66 = m.mux(cam_hit_any_part_65, m.lit(1, 1), m.mux(cam_hit_any_part_64, m.lit(1, 1), cam_hit_any_part_63));
  const cam_hit_any_part_67 = cam_hit.bits(45);
  const cam_hit_any_part_68 = cam_hit.bits(46);
  const cam_hit_any_part_69 = m.mux(cam_hit_any_part_68, m.lit(1, 1), m.mux(cam_hit_any_part_67, m.lit(1, 1), cam_hit_any_part_66));
  const cam_hit_any_part_70 = cam_hit.bits(47);
  const cam_hit_any_part_71 = cam_hit.bits(48);
  const cam_hit_any_part_72 = m.mux(cam_hit_any_part_71, m.lit(1, 1), m.mux(cam_hit_any_part_70, m.lit(1, 1), cam_hit_any_part_69));
  const cam_hit_any_part_73 = cam_hit.bits(49);
  const cam_hit_any_part_74 = cam_hit.bits(50);
  const cam_hit_any_part_75 = m.mux(cam_hit_any_part_74, m.lit(1, 1), m.mux(cam_hit_any_part_73, m.lit(1, 1), cam_hit_any_part_72));
  const cam_hit_any_part_76 = cam_hit.bits(51);
  const cam_hit_any_part_77 = cam_hit.bits(52);
  const cam_hit_any_part_78 = m.mux(cam_hit_any_part_77, m.lit(1, 1), m.mux(cam_hit_any_part_76, m.lit(1, 1), cam_hit_any_part_75));
  const cam_hit_any_part_79 = cam_hit.bits(53);
  const cam_hit_any_part_80 = cam_hit.bits(54);
  const cam_hit_any_part_81 = m.mux(cam_hit_any_part_80, m.lit(1, 1), m.mux(cam_hit_any_part_79, m.lit(1, 1), cam_hit_any_part_78));
  const cam_hit_any_part_82 = cam_hit.bits(55);
  const cam_hit_any_part_83 = cam_hit.bits(56);
  const cam_hit_any_part_84 = m.mux(cam_hit_any_part_83, m.lit(1, 1), m.mux(cam_hit_any_part_82, m.lit(1, 1), cam_hit_any_part_81));
  const cam_hit_any_part_85 = cam_hit.bits(57);
  const cam_hit_any_part_86 = cam_hit.bits(58);
  const cam_hit_any_part_87 = m.mux(cam_hit_any_part_86, m.lit(1, 1), m.mux(cam_hit_any_part_85, m.lit(1, 1), cam_hit_any_part_84));
  const cam_hit_any_part_88 = cam_hit.bits(59);
  const cam_hit_any_part_89 = cam_hit.bits(60);
  const cam_hit_any_part_90 = m.mux(cam_hit_any_part_89, m.lit(1, 1), m.mux(cam_hit_any_part_88, m.lit(1, 1), cam_hit_any_part_87));
  const cam_hit_any_part_91 = cam_hit.bits(61);
  const cam_hit_any_part_92 = cam_hit.bits(62);
  const cam_hit_any_part_93 = m.mux(cam_hit_any_part_92, m.lit(1, 1), m.mux(cam_hit_any_part_91, m.lit(1, 1), cam_hit_any_part_90));
  const cam_hit_any_part_94 = cam_hit.bits(63);
  m.at(source, 292, () => cam_hit_any.connect(m.mux(cam_hit_any_part_94, m.lit(1, 1), cam_hit_any_part_93)));
  const cam_hit_encoded_part = m.mux(cam_hit_any_part_2, m.lit(2, 6), m.mux(cam_hit_any_part_1, m.lit(1, 6), m.lit(0, 6)));
  const cam_hit_encoded_part_1 = m.mux(cam_hit_any_part_5, m.lit(4, 6), m.mux(cam_hit_any_part_4, m.lit(3, 6), cam_hit_encoded_part));
  const cam_hit_encoded_part_2 = m.mux(cam_hit_any_part_8, m.lit(6, 6), m.mux(cam_hit_any_part_7, m.lit(5, 6), cam_hit_encoded_part_1));
  const cam_hit_encoded_part_3 = m.mux(cam_hit_any_part_11, m.lit(8, 6), m.mux(cam_hit_any_part_10, m.lit(7, 6), cam_hit_encoded_part_2));
  const cam_hit_encoded_part_4 = m.mux(cam_hit_any_part_14, m.lit(10, 6), m.mux(cam_hit_any_part_13, m.lit(9, 6), cam_hit_encoded_part_3));
  const cam_hit_encoded_part_5 = m.mux(cam_hit_any_part_16, m.lit(11, 6), cam_hit_encoded_part_4);
  const cam_hit_encoded_part_6 = m.mux(cam_hit_any_part_17, m.lit(12, 6), cam_hit_encoded_part_5);
  const cam_hit_encoded_part_7 = m.mux(cam_hit_any_part_19, m.lit(13, 6), cam_hit_encoded_part_6);
  const cam_hit_encoded_part_8 = m.mux(cam_hit_any_part_20, m.lit(14, 6), cam_hit_encoded_part_7);
  const cam_hit_encoded_part_9 = m.mux(cam_hit_any_part_22, m.lit(15, 6), cam_hit_encoded_part_8);
  const cam_hit_encoded_part_10 = m.mux(cam_hit_any_part_23, m.lit(16, 6), cam_hit_encoded_part_9);
  const cam_hit_encoded_part_11 = m.mux(cam_hit_any_part_25, m.lit(17, 6), cam_hit_encoded_part_10);
  const cam_hit_encoded_part_12 = m.mux(cam_hit_any_part_26, m.lit(18, 6), cam_hit_encoded_part_11);
  const cam_hit_encoded_part_13 = m.mux(cam_hit_any_part_28, m.lit(19, 6), cam_hit_encoded_part_12);
  const cam_hit_encoded_part_14 = m.mux(cam_hit_any_part_29, m.lit(20, 6), cam_hit_encoded_part_13);
  const cam_hit_encoded_part_15 = m.mux(cam_hit_any_part_31, m.lit(21, 6), cam_hit_encoded_part_14);
  const cam_hit_encoded_part_16 = m.mux(cam_hit_any_part_32, m.lit(22, 6), cam_hit_encoded_part_15);
  const cam_hit_encoded_part_17 = m.mux(cam_hit_any_part_34, m.lit(23, 6), cam_hit_encoded_part_16);
  const cam_hit_encoded_part_18 = m.mux(cam_hit_any_part_35, m.lit(24, 6), cam_hit_encoded_part_17);
  const cam_hit_encoded_part_19 = m.mux(cam_hit_any_part_37, m.lit(25, 6), cam_hit_encoded_part_18);
  const cam_hit_encoded_part_20 = m.mux(cam_hit_any_part_38, m.lit(26, 6), cam_hit_encoded_part_19);
  const cam_hit_encoded_part_21 = m.mux(cam_hit_any_part_40, m.lit(27, 6), cam_hit_encoded_part_20);
  const cam_hit_encoded_part_22 = m.mux(cam_hit_any_part_41, m.lit(28, 6), cam_hit_encoded_part_21);
  const cam_hit_encoded_part_23 = m.mux(cam_hit_any_part_43, m.lit(29, 6), cam_hit_encoded_part_22);
  const cam_hit_encoded_part_24 = m.mux(cam_hit_any_part_44, m.lit(30, 6), cam_hit_encoded_part_23);
  const cam_hit_encoded_part_25 = m.mux(cam_hit_any_part_46, m.lit(31, 6), cam_hit_encoded_part_24);
  const cam_hit_encoded_part_26 = m.mux(cam_hit_any_part_47, m.lit(32, 6), cam_hit_encoded_part_25);
  const cam_hit_encoded_part_27 = m.mux(cam_hit_any_part_49, m.lit(33, 6), cam_hit_encoded_part_26);
  const cam_hit_encoded_part_28 = m.mux(cam_hit_any_part_50, m.lit(34, 6), cam_hit_encoded_part_27);
  const cam_hit_encoded_part_29 = m.mux(cam_hit_any_part_52, m.lit(35, 6), cam_hit_encoded_part_28);
  const cam_hit_encoded_part_30 = m.mux(cam_hit_any_part_53, m.lit(36, 6), cam_hit_encoded_part_29);
  const cam_hit_encoded_part_31 = m.mux(cam_hit_any_part_55, m.lit(37, 6), cam_hit_encoded_part_30);
  const cam_hit_encoded_part_32 = m.mux(cam_hit_any_part_56, m.lit(38, 6), cam_hit_encoded_part_31);
  const cam_hit_encoded_part_33 = m.mux(cam_hit_any_part_58, m.lit(39, 6), cam_hit_encoded_part_32);
  const cam_hit_encoded_part_34 = m.mux(cam_hit_any_part_59, m.lit(40, 6), cam_hit_encoded_part_33);
  const cam_hit_encoded_part_35 = m.mux(cam_hit_any_part_61, m.lit(41, 6), cam_hit_encoded_part_34);
  const cam_hit_encoded_part_36 = m.mux(cam_hit_any_part_62, m.lit(42, 6), cam_hit_encoded_part_35);
  const cam_hit_encoded_part_37 = m.mux(cam_hit_any_part_64, m.lit(43, 6), cam_hit_encoded_part_36);
  const cam_hit_encoded_part_38 = m.mux(cam_hit_any_part_65, m.lit(44, 6), cam_hit_encoded_part_37);
  const cam_hit_encoded_part_39 = m.mux(cam_hit_any_part_67, m.lit(45, 6), cam_hit_encoded_part_38);
  const cam_hit_encoded_part_40 = m.mux(cam_hit_any_part_68, m.lit(46, 6), cam_hit_encoded_part_39);
  const cam_hit_encoded_part_41 = m.mux(cam_hit_any_part_70, m.lit(47, 6), cam_hit_encoded_part_40);
  const cam_hit_encoded_part_42 = m.mux(cam_hit_any_part_71, m.lit(48, 6), cam_hit_encoded_part_41);
  const cam_hit_encoded_part_43 = m.mux(cam_hit_any_part_73, m.lit(49, 6), cam_hit_encoded_part_42);
  const cam_hit_encoded_part_44 = m.mux(cam_hit_any_part_74, m.lit(50, 6), cam_hit_encoded_part_43);
  const cam_hit_encoded_part_45 = m.mux(cam_hit_any_part_76, m.lit(51, 6), cam_hit_encoded_part_44);
  const cam_hit_encoded_part_46 = m.mux(cam_hit_any_part_77, m.lit(52, 6), cam_hit_encoded_part_45);
  const cam_hit_encoded_part_47 = m.mux(cam_hit_any_part_79, m.lit(53, 6), cam_hit_encoded_part_46);
  const cam_hit_encoded_part_48 = m.mux(cam_hit_any_part_80, m.lit(54, 6), cam_hit_encoded_part_47);
  const cam_hit_encoded_part_49 = m.mux(cam_hit_any_part_82, m.lit(55, 6), cam_hit_encoded_part_48);
  const cam_hit_encoded_part_50 = m.mux(cam_hit_any_part_83, m.lit(56, 6), cam_hit_encoded_part_49);
  const cam_hit_encoded_part_51 = m.mux(cam_hit_any_part_85, m.lit(57, 6), cam_hit_encoded_part_50);
  const cam_hit_encoded_part_52 = m.mux(cam_hit_any_part_86, m.lit(58, 6), cam_hit_encoded_part_51);
  const cam_hit_encoded_part_53 = m.mux(cam_hit_any_part_88, m.lit(59, 6), cam_hit_encoded_part_52);
  const cam_hit_encoded_part_54 = m.mux(cam_hit_any_part_89, m.lit(60, 6), cam_hit_encoded_part_53);
  const cam_hit_encoded_part_55 = m.mux(cam_hit_any_part_91, m.lit(61, 6), cam_hit_encoded_part_54);
  const cam_hit_encoded_part_56 = m.mux(cam_hit_any_part_92, m.lit(62, 6), cam_hit_encoded_part_55);
  m.at(source, 292, () => cam_hit_encoded.connect(m.mux(cam_hit_any_part_94, m.lit(63, 6), cam_hit_encoded_part_56)));
  m.at(source, 314, () => tlb_cam_key_masked.connect(m.cat(...Array(16).fill(tlb_addr_mask_l)).and(tlb_cam_key.bits(40, 25))));
  const tlb_cam_comp_key_part = m.cat(
    tlb_cam_key_masked.bits(7, 0), tlb_cam_key.bits(24, 21), tlb_cam_key.bits(19, 14),
    tlb_cam_key.bits(12, 7), tlb_cam_key.bits(5, 3)
  );
  const tlb_cam_comp_key_part_1 = m.cat(
    tlb_demap_key.bits(32, 21), tlb_demap_key.bits(19, 14), tlb_demap_key.bits(12, 7),
    tlb_demap_key.bits(5, 3)
  );
  m.at(source, 323, () => tlb_cam_comp_key.connect(m.mux(tlb_demap, tlb_cam_comp_key_part_1, tlb_cam_comp_key_part)));
  m.at(source, 333, () => wr_tte_tag.connect(tlb_wr_tte_tag));
  m.at(source, 334, () => wr_tte_data.connect(tlb_wr_tte_data));
  clk_n.connect(clk.not());
  m.at(source, 378, () => rst_tri_en_lat.connect(m.mux(clk, rst_tri_en_hi, rst_tri_en_lo)));
  m.at(source, 380, () => cam_vld.connect(cam_vld_tmp.and(rst_tri_en_lat.not())));
  m.at(source, 381, () => demap_other.connect(demap_other_tmp.and(sync_reset_part)));
  m.at(source, 382, () => wr_vld.connect(wr_vld_tmp.and(sync_reset_part)));
  m.at(source, 389, () => tlb_rd_tte_tag.connect(rd_tte_tag));
  m.at(source, 391, () => tlb_rd_tte_data.connect(rd_tte_data));
  m.at(source, 412, () => tlb_cam_hit.connect(cam_hit.orR()));
  const rw_wdline_part = wr_vld_tmp.and(rw_index_vld).or(rd_tag).or(rd_data);
  const rw_wdline_part_1 = rw_index.resize(32);
  const rw_wdline_part_2 = rw_wdline_part_1.eq(m.lit(0, 32)).and(rw_wdline_part);
  const rw_wdline_part_3 = m.mux(rw_wdline_part_2, m.lit(1, 64), m.lit(0, 64));
  const rw_wdline_part_4 = rw_wdline_part_3.bits(0);
  const rw_wdline_part_5 = rw_wdline_part_3.bits(63, 2);
  const rw_wdline_part_6 = rw_wdline_part_1.eq(m.lit(1, 32)).and(rw_wdline_part);
  const rw_wdline_part_7 = m.mux(rw_wdline_part_6, m.cat(rw_wdline_part_5, m.lit(1, 1), rw_wdline_part_4), m.cat(rw_wdline_part_5, m.lit(0, 1), rw_wdline_part_4));
  const rw_wdline_part_8 = rw_wdline_part_7.bits(1, 0);
  const rw_wdline_part_9 = rw_wdline_part_7.bits(63, 3);
  const rw_wdline_part_10 = rw_wdline_part_1.eq(m.lit(2, 32)).and(rw_wdline_part);
  const rw_wdline_part_11 = m.mux(rw_wdline_part_10, m.cat(rw_wdline_part_9, m.lit(1, 1), rw_wdline_part_8), m.cat(rw_wdline_part_9, m.lit(0, 1), rw_wdline_part_8));
  const rw_wdline_part_12 = rw_wdline_part_11.bits(2, 0);
  const rw_wdline_part_13 = rw_wdline_part_11.bits(63, 4);
  const rw_wdline_part_14 = rw_wdline_part_1.eq(m.lit(3, 32)).and(rw_wdline_part);
  const rw_wdline_part_15 = m.mux(rw_wdline_part_14, m.cat(rw_wdline_part_13, m.lit(1, 1), rw_wdline_part_12), m.cat(rw_wdline_part_13, m.lit(0, 1), rw_wdline_part_12));
  const rw_wdline_part_16 = rw_wdline_part_15.bits(3, 0);
  const rw_wdline_part_17 = rw_wdline_part_15.bits(63, 5);
  const rw_wdline_part_18 = rw_wdline_part_1.eq(m.lit(4, 32)).and(rw_wdline_part);
  const rw_wdline_part_19 = m.mux(rw_wdline_part_18, m.cat(rw_wdline_part_17, m.lit(1, 1), rw_wdline_part_16), m.cat(rw_wdline_part_17, m.lit(0, 1), rw_wdline_part_16));
  const rw_wdline_part_20 = rw_wdline_part_19.bits(4, 0);
  const rw_wdline_part_21 = rw_wdline_part_19.bits(63, 6);
  const rw_wdline_part_22 = rw_wdline_part_1.eq(m.lit(5, 32)).and(rw_wdline_part);
  const rw_wdline_part_23 = m.mux(rw_wdline_part_22, m.cat(rw_wdline_part_21, m.lit(1, 1), rw_wdline_part_20), m.cat(rw_wdline_part_21, m.lit(0, 1), rw_wdline_part_20));
  const rw_wdline_part_24 = rw_wdline_part_23.bits(5, 0);
  const rw_wdline_part_25 = rw_wdline_part_23.bits(63, 7);
  const rw_wdline_part_26 = rw_wdline_part_1.eq(m.lit(6, 32)).and(rw_wdline_part);
  const rw_wdline_part_27 = m.mux(rw_wdline_part_26, m.cat(rw_wdline_part_25, m.lit(1, 1), rw_wdline_part_24), m.cat(rw_wdline_part_25, m.lit(0, 1), rw_wdline_part_24));
  const rw_wdline_part_28 = rw_wdline_part_27.bits(6, 0);
  const rw_wdline_part_29 = rw_wdline_part_27.bits(63, 8);
  const rw_wdline_part_30 = rw_wdline_part_1.eq(m.lit(7, 32)).and(rw_wdline_part);
  const rw_wdline_part_31 = m.mux(rw_wdline_part_30, m.cat(rw_wdline_part_29, m.lit(1, 1), rw_wdline_part_28), m.cat(rw_wdline_part_29, m.lit(0, 1), rw_wdline_part_28));
  const rw_wdline_part_32 = rw_wdline_part_31.bits(7, 0);
  const rw_wdline_part_33 = rw_wdline_part_31.bits(63, 9);
  const rw_wdline_part_34 = rw_wdline_part_1.eq(m.lit(8, 32)).and(rw_wdline_part);
  const rw_wdline_part_35 = m.mux(rw_wdline_part_34, m.cat(rw_wdline_part_33, m.lit(1, 1), rw_wdline_part_32), m.cat(rw_wdline_part_33, m.lit(0, 1), rw_wdline_part_32));
  const rw_wdline_part_36 = rw_wdline_part_35.bits(8, 0);
  const rw_wdline_part_37 = rw_wdline_part_35.bits(63, 10);
  const rw_wdline_part_38 = rw_wdline_part_1.eq(m.lit(9, 32)).and(rw_wdline_part);
  const rw_wdline_part_39 = m.mux(rw_wdline_part_38, m.cat(rw_wdline_part_37, m.lit(1, 1), rw_wdline_part_36), m.cat(rw_wdline_part_37, m.lit(0, 1), rw_wdline_part_36));
  const rw_wdline_part_40 = rw_wdline_part_39.bits(9, 0);
  const rw_wdline_part_41 = rw_wdline_part_39.bits(63, 11);
  const rw_wdline_part_42 = rw_wdline_part_1.eq(m.lit(10, 32)).and(rw_wdline_part);
  const rw_wdline_part_43 = m.mux(rw_wdline_part_42, m.cat(rw_wdline_part_41, m.lit(1, 1), rw_wdline_part_40), m.cat(rw_wdline_part_41, m.lit(0, 1), rw_wdline_part_40));
  const rw_wdline_part_44 = rw_wdline_part_43.bits(10, 0);
  const rw_wdline_part_45 = rw_wdline_part_43.bits(63, 12);
  const rw_wdline_part_46 = rw_wdline_part_1.eq(m.lit(11, 32)).and(rw_wdline_part);
  const rw_wdline_part_47 = m.mux(rw_wdline_part_46, m.cat(rw_wdline_part_45, m.lit(1, 1), rw_wdline_part_44), m.cat(rw_wdline_part_45, m.lit(0, 1), rw_wdline_part_44));
  const rw_wdline_part_48 = rw_wdline_part_47.bits(11, 0);
  const rw_wdline_part_49 = rw_wdline_part_47.bits(63, 13);
  const rw_wdline_part_50 = rw_wdline_part_1.eq(m.lit(12, 32)).and(rw_wdline_part);
  const rw_wdline_part_51 = m.mux(rw_wdline_part_50, m.cat(rw_wdline_part_49, m.lit(1, 1), rw_wdline_part_48), m.cat(rw_wdline_part_49, m.lit(0, 1), rw_wdline_part_48));
  const rw_wdline_part_52 = rw_wdline_part_51.bits(12, 0);
  const rw_wdline_part_53 = rw_wdline_part_51.bits(63, 14);
  const rw_wdline_part_54 = rw_wdline_part_1.eq(m.lit(13, 32)).and(rw_wdline_part);
  const rw_wdline_part_55 = m.mux(rw_wdline_part_54, m.cat(rw_wdline_part_53, m.lit(1, 1), rw_wdline_part_52), m.cat(rw_wdline_part_53, m.lit(0, 1), rw_wdline_part_52));
  const rw_wdline_part_56 = rw_wdline_part_55.bits(13, 0);
  const rw_wdline_part_57 = rw_wdline_part_55.bits(63, 15);
  const rw_wdline_part_58 = rw_wdline_part_1.eq(m.lit(14, 32)).and(rw_wdline_part);
  const rw_wdline_part_59 = m.mux(rw_wdline_part_58, m.cat(rw_wdline_part_57, m.lit(1, 1), rw_wdline_part_56), m.cat(rw_wdline_part_57, m.lit(0, 1), rw_wdline_part_56));
  const rw_wdline_part_60 = rw_wdline_part_59.bits(14, 0);
  const rw_wdline_part_61 = rw_wdline_part_59.bits(63, 16);
  const rw_wdline_part_62 = rw_wdline_part_1.eq(m.lit(15, 32)).and(rw_wdline_part);
  const rw_wdline_part_63 = m.mux(rw_wdline_part_62, m.cat(rw_wdline_part_61, m.lit(1, 1), rw_wdline_part_60), m.cat(rw_wdline_part_61, m.lit(0, 1), rw_wdline_part_60));
  const rw_wdline_part_64 = rw_wdline_part_63.bits(15, 0);
  const rw_wdline_part_65 = rw_wdline_part_63.bits(63, 17);
  const rw_wdline_part_66 = rw_wdline_part_1.eq(m.lit(16, 32)).and(rw_wdline_part);
  const rw_wdline_part_67 = m.mux(rw_wdline_part_66, m.cat(rw_wdline_part_65, m.lit(1, 1), rw_wdline_part_64), m.cat(rw_wdline_part_65, m.lit(0, 1), rw_wdline_part_64));
  const rw_wdline_part_68 = rw_wdline_part_67.bits(16, 0);
  const rw_wdline_part_69 = rw_wdline_part_67.bits(63, 18);
  const rw_wdline_part_70 = rw_wdline_part_1.eq(m.lit(17, 32)).and(rw_wdline_part);
  const rw_wdline_part_71 = m.mux(rw_wdline_part_70, m.cat(rw_wdline_part_69, m.lit(1, 1), rw_wdline_part_68), m.cat(rw_wdline_part_69, m.lit(0, 1), rw_wdline_part_68));
  const rw_wdline_part_72 = rw_wdline_part_71.bits(17, 0);
  const rw_wdline_part_73 = rw_wdline_part_71.bits(63, 19);
  const rw_wdline_part_74 = rw_wdline_part_1.eq(m.lit(18, 32)).and(rw_wdline_part);
  const rw_wdline_part_75 = m.mux(rw_wdline_part_74, m.cat(rw_wdline_part_73, m.lit(1, 1), rw_wdline_part_72), m.cat(rw_wdline_part_73, m.lit(0, 1), rw_wdline_part_72));
  const rw_wdline_part_76 = rw_wdline_part_75.bits(18, 0);
  const rw_wdline_part_77 = rw_wdline_part_75.bits(63, 20);
  const rw_wdline_part_78 = rw_wdline_part_1.eq(m.lit(19, 32)).and(rw_wdline_part);
  const rw_wdline_part_79 = m.mux(rw_wdline_part_78, m.cat(rw_wdline_part_77, m.lit(1, 1), rw_wdline_part_76), m.cat(rw_wdline_part_77, m.lit(0, 1), rw_wdline_part_76));
  const rw_wdline_part_80 = rw_wdline_part_79.bits(19, 0);
  const rw_wdline_part_81 = rw_wdline_part_79.bits(63, 21);
  const rw_wdline_part_82 = rw_wdline_part_1.eq(m.lit(20, 32)).and(rw_wdline_part);
  const rw_wdline_part_83 = m.mux(rw_wdline_part_82, m.cat(rw_wdline_part_81, m.lit(1, 1), rw_wdline_part_80), m.cat(rw_wdline_part_81, m.lit(0, 1), rw_wdline_part_80));
  const rw_wdline_part_84 = rw_wdline_part_83.bits(20, 0);
  const rw_wdline_part_85 = rw_wdline_part_83.bits(63, 22);
  const rw_wdline_part_86 = rw_wdline_part_1.eq(m.lit(21, 32)).and(rw_wdline_part);
  const rw_wdline_part_87 = m.mux(rw_wdline_part_86, m.cat(rw_wdline_part_85, m.lit(1, 1), rw_wdline_part_84), m.cat(rw_wdline_part_85, m.lit(0, 1), rw_wdline_part_84));
  const rw_wdline_part_88 = rw_wdline_part_87.bits(21, 0);
  const rw_wdline_part_89 = rw_wdline_part_87.bits(63, 23);
  const rw_wdline_part_90 = rw_wdline_part_1.eq(m.lit(22, 32)).and(rw_wdline_part);
  const rw_wdline_part_91 = m.mux(rw_wdline_part_90, m.cat(rw_wdline_part_89, m.lit(1, 1), rw_wdline_part_88), m.cat(rw_wdline_part_89, m.lit(0, 1), rw_wdline_part_88));
  const rw_wdline_part_92 = rw_wdline_part_91.bits(22, 0);
  const rw_wdline_part_93 = rw_wdline_part_91.bits(63, 24);
  const rw_wdline_part_94 = rw_wdline_part_1.eq(m.lit(23, 32)).and(rw_wdline_part);
  const rw_wdline_part_95 = m.mux(rw_wdline_part_94, m.cat(rw_wdline_part_93, m.lit(1, 1), rw_wdline_part_92), m.cat(rw_wdline_part_93, m.lit(0, 1), rw_wdline_part_92));
  const rw_wdline_part_96 = rw_wdline_part_95.bits(23, 0);
  const rw_wdline_part_97 = rw_wdline_part_95.bits(63, 25);
  const rw_wdline_part_98 = rw_wdline_part_1.eq(m.lit(24, 32)).and(rw_wdline_part);
  const rw_wdline_part_99 = m.mux(rw_wdline_part_98, m.cat(rw_wdline_part_97, m.lit(1, 1), rw_wdline_part_96), m.cat(rw_wdline_part_97, m.lit(0, 1), rw_wdline_part_96));
  const rw_wdline_part_100 = rw_wdline_part_99.bits(24, 0);
  const rw_wdline_part_101 = rw_wdline_part_99.bits(63, 26);
  const rw_wdline_part_102 = rw_wdline_part_1.eq(m.lit(25, 32)).and(rw_wdline_part);
  const rw_wdline_part_103 = m.mux(rw_wdline_part_102, m.cat(rw_wdline_part_101, m.lit(1, 1), rw_wdline_part_100), m.cat(rw_wdline_part_101, m.lit(0, 1), rw_wdline_part_100));
  const rw_wdline_part_104 = rw_wdline_part_103.bits(25, 0);
  const rw_wdline_part_105 = rw_wdline_part_103.bits(63, 27);
  const rw_wdline_part_106 = rw_wdline_part_1.eq(m.lit(26, 32)).and(rw_wdline_part);
  const rw_wdline_part_107 = m.mux(rw_wdline_part_106, m.cat(rw_wdline_part_105, m.lit(1, 1), rw_wdline_part_104), m.cat(rw_wdline_part_105, m.lit(0, 1), rw_wdline_part_104));
  const rw_wdline_part_108 = rw_wdline_part_107.bits(26, 0);
  const rw_wdline_part_109 = rw_wdline_part_107.bits(63, 28);
  const rw_wdline_part_110 = rw_wdline_part_1.eq(m.lit(27, 32)).and(rw_wdline_part);
  const rw_wdline_part_111 = m.mux(rw_wdline_part_110, m.cat(rw_wdline_part_109, m.lit(1, 1), rw_wdline_part_108), m.cat(rw_wdline_part_109, m.lit(0, 1), rw_wdline_part_108));
  const rw_wdline_part_112 = rw_wdline_part_111.bits(27, 0);
  const rw_wdline_part_113 = rw_wdline_part_111.bits(63, 29);
  const rw_wdline_part_114 = rw_wdline_part_1.eq(m.lit(28, 32)).and(rw_wdline_part);
  const rw_wdline_part_115 = m.mux(rw_wdline_part_114, m.cat(rw_wdline_part_113, m.lit(1, 1), rw_wdline_part_112), m.cat(rw_wdline_part_113, m.lit(0, 1), rw_wdline_part_112));
  const rw_wdline_part_116 = rw_wdline_part_115.bits(28, 0);
  const rw_wdline_part_117 = rw_wdline_part_115.bits(63, 30);
  const rw_wdline_part_118 = rw_wdline_part_1.eq(m.lit(29, 32)).and(rw_wdline_part);
  const rw_wdline_part_119 = m.mux(rw_wdline_part_118, m.cat(rw_wdline_part_117, m.lit(1, 1), rw_wdline_part_116), m.cat(rw_wdline_part_117, m.lit(0, 1), rw_wdline_part_116));
  const rw_wdline_part_120 = rw_wdline_part_119.bits(29, 0);
  const rw_wdline_part_121 = rw_wdline_part_119.bits(63, 31);
  const rw_wdline_part_122 = rw_wdline_part_1.eq(m.lit(30, 32)).and(rw_wdline_part);
  const rw_wdline_part_123 = m.mux(rw_wdline_part_122, m.cat(rw_wdline_part_121, m.lit(1, 1), rw_wdline_part_120), m.cat(rw_wdline_part_121, m.lit(0, 1), rw_wdline_part_120));
  const rw_wdline_part_124 = rw_wdline_part_123.bits(30, 0);
  const rw_wdline_part_125 = rw_wdline_part_123.bits(63, 32);
  const rw_wdline_part_126 = rw_wdline_part_1.eq(m.lit(31, 32)).and(rw_wdline_part);
  const rw_wdline_part_127 = m.mux(rw_wdline_part_126, m.cat(rw_wdline_part_125, m.lit(1, 1), rw_wdline_part_124), m.cat(rw_wdline_part_125, m.lit(0, 1), rw_wdline_part_124));
  const rw_wdline_part_128 = rw_wdline_part_127.bits(31, 0);
  const rw_wdline_part_129 = rw_wdline_part_127.bits(63, 33);
  const rw_wdline_part_130 = rw_wdline_part_1.eq(m.lit(32, 32)).and(rw_wdline_part);
  const rw_wdline_part_131 = m.mux(rw_wdline_part_130, m.cat(rw_wdline_part_129, m.lit(1, 1), rw_wdline_part_128), m.cat(rw_wdline_part_129, m.lit(0, 1), rw_wdline_part_128));
  const rw_wdline_part_132 = rw_wdline_part_131.bits(32, 0);
  const rw_wdline_part_133 = rw_wdline_part_131.bits(63, 34);
  const rw_wdline_part_134 = rw_wdline_part_1.eq(m.lit(33, 32)).and(rw_wdline_part);
  const rw_wdline_part_135 = m.mux(rw_wdline_part_134, m.cat(rw_wdline_part_133, m.lit(1, 1), rw_wdline_part_132), m.cat(rw_wdline_part_133, m.lit(0, 1), rw_wdline_part_132));
  const rw_wdline_part_136 = rw_wdline_part_135.bits(33, 0);
  const rw_wdline_part_137 = rw_wdline_part_135.bits(63, 35);
  const rw_wdline_part_138 = rw_wdline_part_1.eq(m.lit(34, 32)).and(rw_wdline_part);
  const rw_wdline_part_139 = m.mux(rw_wdline_part_138, m.cat(rw_wdline_part_137, m.lit(1, 1), rw_wdline_part_136), m.cat(rw_wdline_part_137, m.lit(0, 1), rw_wdline_part_136));
  const rw_wdline_part_140 = rw_wdline_part_139.bits(34, 0);
  const rw_wdline_part_141 = rw_wdline_part_139.bits(63, 36);
  const rw_wdline_part_142 = rw_wdline_part_1.eq(m.lit(35, 32)).and(rw_wdline_part);
  const rw_wdline_part_143 = m.mux(rw_wdline_part_142, m.cat(rw_wdline_part_141, m.lit(1, 1), rw_wdline_part_140), m.cat(rw_wdline_part_141, m.lit(0, 1), rw_wdline_part_140));
  const rw_wdline_part_144 = rw_wdline_part_143.bits(35, 0);
  const rw_wdline_part_145 = rw_wdline_part_143.bits(63, 37);
  const rw_wdline_part_146 = rw_wdline_part_1.eq(m.lit(36, 32)).and(rw_wdline_part);
  const rw_wdline_part_147 = m.mux(rw_wdline_part_146, m.cat(rw_wdline_part_145, m.lit(1, 1), rw_wdline_part_144), m.cat(rw_wdline_part_145, m.lit(0, 1), rw_wdline_part_144));
  const rw_wdline_part_148 = rw_wdline_part_147.bits(36, 0);
  const rw_wdline_part_149 = rw_wdline_part_147.bits(63, 38);
  const rw_wdline_part_150 = rw_wdline_part_1.eq(m.lit(37, 32)).and(rw_wdline_part);
  const rw_wdline_part_151 = m.mux(rw_wdline_part_150, m.cat(rw_wdline_part_149, m.lit(1, 1), rw_wdline_part_148), m.cat(rw_wdline_part_149, m.lit(0, 1), rw_wdline_part_148));
  const rw_wdline_part_152 = rw_wdline_part_151.bits(37, 0);
  const rw_wdline_part_153 = rw_wdline_part_151.bits(63, 39);
  const rw_wdline_part_154 = rw_wdline_part_1.eq(m.lit(38, 32)).and(rw_wdline_part);
  const rw_wdline_part_155 = m.mux(rw_wdline_part_154, m.cat(rw_wdline_part_153, m.lit(1, 1), rw_wdline_part_152), m.cat(rw_wdline_part_153, m.lit(0, 1), rw_wdline_part_152));
  const rw_wdline_part_156 = rw_wdline_part_155.bits(38, 0);
  const rw_wdline_part_157 = rw_wdline_part_155.bits(63, 40);
  const rw_wdline_part_158 = rw_wdline_part_1.eq(m.lit(39, 32)).and(rw_wdline_part);
  const rw_wdline_part_159 = m.mux(rw_wdline_part_158, m.cat(rw_wdline_part_157, m.lit(1, 1), rw_wdline_part_156), m.cat(rw_wdline_part_157, m.lit(0, 1), rw_wdline_part_156));
  const rw_wdline_part_160 = rw_wdline_part_159.bits(39, 0);
  const rw_wdline_part_161 = rw_wdline_part_159.bits(63, 41);
  const rw_wdline_part_162 = rw_wdline_part_1.eq(m.lit(40, 32)).and(rw_wdline_part);
  const rw_wdline_part_163 = m.mux(rw_wdline_part_162, m.cat(rw_wdline_part_161, m.lit(1, 1), rw_wdline_part_160), m.cat(rw_wdline_part_161, m.lit(0, 1), rw_wdline_part_160));
  const rw_wdline_part_164 = rw_wdline_part_163.bits(40, 0);
  const rw_wdline_part_165 = rw_wdline_part_163.bits(63, 42);
  const rw_wdline_part_166 = rw_wdline_part_1.eq(m.lit(41, 32)).and(rw_wdline_part);
  const rw_wdline_part_167 = m.mux(rw_wdline_part_166, m.cat(rw_wdline_part_165, m.lit(1, 1), rw_wdline_part_164), m.cat(rw_wdline_part_165, m.lit(0, 1), rw_wdline_part_164));
  const rw_wdline_part_168 = rw_wdline_part_167.bits(41, 0);
  const rw_wdline_part_169 = rw_wdline_part_167.bits(63, 43);
  const rw_wdline_part_170 = rw_wdline_part_1.eq(m.lit(42, 32)).and(rw_wdline_part);
  const rw_wdline_part_171 = m.mux(rw_wdline_part_170, m.cat(rw_wdline_part_169, m.lit(1, 1), rw_wdline_part_168), m.cat(rw_wdline_part_169, m.lit(0, 1), rw_wdline_part_168));
  const rw_wdline_part_172 = rw_wdline_part_171.bits(42, 0);
  const rw_wdline_part_173 = rw_wdline_part_171.bits(63, 44);
  const rw_wdline_part_174 = rw_wdline_part_1.eq(m.lit(43, 32)).and(rw_wdline_part);
  const rw_wdline_part_175 = m.mux(rw_wdline_part_174, m.cat(rw_wdline_part_173, m.lit(1, 1), rw_wdline_part_172), m.cat(rw_wdline_part_173, m.lit(0, 1), rw_wdline_part_172));
  const rw_wdline_part_176 = rw_wdline_part_175.bits(43, 0);
  const rw_wdline_part_177 = rw_wdline_part_175.bits(63, 45);
  const rw_wdline_part_178 = rw_wdline_part_1.eq(m.lit(44, 32)).and(rw_wdline_part);
  const rw_wdline_part_179 = m.mux(rw_wdline_part_178, m.cat(rw_wdline_part_177, m.lit(1, 1), rw_wdline_part_176), m.cat(rw_wdline_part_177, m.lit(0, 1), rw_wdline_part_176));
  const rw_wdline_part_180 = rw_wdline_part_179.bits(44, 0);
  const rw_wdline_part_181 = rw_wdline_part_179.bits(63, 46);
  const rw_wdline_part_182 = rw_wdline_part_1.eq(m.lit(45, 32)).and(rw_wdline_part);
  const rw_wdline_part_183 = m.mux(rw_wdline_part_182, m.cat(rw_wdline_part_181, m.lit(1, 1), rw_wdline_part_180), m.cat(rw_wdline_part_181, m.lit(0, 1), rw_wdline_part_180));
  const rw_wdline_part_184 = rw_wdline_part_183.bits(45, 0);
  const rw_wdline_part_185 = rw_wdline_part_183.bits(63, 47);
  const rw_wdline_part_186 = rw_wdline_part_1.eq(m.lit(46, 32)).and(rw_wdline_part);
  const rw_wdline_part_187 = m.mux(rw_wdline_part_186, m.cat(rw_wdline_part_185, m.lit(1, 1), rw_wdline_part_184), m.cat(rw_wdline_part_185, m.lit(0, 1), rw_wdline_part_184));
  const rw_wdline_part_188 = rw_wdline_part_187.bits(46, 0);
  const rw_wdline_part_189 = rw_wdline_part_187.bits(63, 48);
  const rw_wdline_part_190 = rw_wdline_part_1.eq(m.lit(47, 32)).and(rw_wdline_part);
  const rw_wdline_part_191 = m.mux(rw_wdline_part_190, m.cat(rw_wdline_part_189, m.lit(1, 1), rw_wdline_part_188), m.cat(rw_wdline_part_189, m.lit(0, 1), rw_wdline_part_188));
  const rw_wdline_part_192 = rw_wdline_part_191.bits(47, 0);
  const rw_wdline_part_193 = rw_wdline_part_191.bits(63, 49);
  const rw_wdline_part_194 = rw_wdline_part_1.eq(m.lit(48, 32)).and(rw_wdline_part);
  const rw_wdline_part_195 = m.mux(rw_wdline_part_194, m.cat(rw_wdline_part_193, m.lit(1, 1), rw_wdline_part_192), m.cat(rw_wdline_part_193, m.lit(0, 1), rw_wdline_part_192));
  const rw_wdline_part_196 = rw_wdline_part_195.bits(48, 0);
  const rw_wdline_part_197 = rw_wdline_part_195.bits(63, 50);
  const rw_wdline_part_198 = rw_wdline_part_1.eq(m.lit(49, 32)).and(rw_wdline_part);
  const rw_wdline_part_199 = m.mux(rw_wdline_part_198, m.cat(rw_wdline_part_197, m.lit(1, 1), rw_wdline_part_196), m.cat(rw_wdline_part_197, m.lit(0, 1), rw_wdline_part_196));
  const rw_wdline_part_200 = rw_wdline_part_199.bits(49, 0);
  const rw_wdline_part_201 = rw_wdline_part_199.bits(63, 51);
  const rw_wdline_part_202 = rw_wdline_part_1.eq(m.lit(50, 32)).and(rw_wdline_part);
  const rw_wdline_part_203 = m.mux(rw_wdline_part_202, m.cat(rw_wdline_part_201, m.lit(1, 1), rw_wdline_part_200), m.cat(rw_wdline_part_201, m.lit(0, 1), rw_wdline_part_200));
  const rw_wdline_part_204 = rw_wdline_part_203.bits(50, 0);
  const rw_wdline_part_205 = rw_wdline_part_203.bits(63, 52);
  const rw_wdline_part_206 = rw_wdline_part_1.eq(m.lit(51, 32)).and(rw_wdline_part);
  const rw_wdline_part_207 = m.mux(rw_wdline_part_206, m.cat(rw_wdline_part_205, m.lit(1, 1), rw_wdline_part_204), m.cat(rw_wdline_part_205, m.lit(0, 1), rw_wdline_part_204));
  const rw_wdline_part_208 = rw_wdline_part_207.bits(51, 0);
  const rw_wdline_part_209 = rw_wdline_part_207.bits(63, 53);
  const rw_wdline_part_210 = rw_wdline_part_1.eq(m.lit(52, 32)).and(rw_wdline_part);
  const rw_wdline_part_211 = m.mux(rw_wdline_part_210, m.cat(rw_wdline_part_209, m.lit(1, 1), rw_wdline_part_208), m.cat(rw_wdline_part_209, m.lit(0, 1), rw_wdline_part_208));
  const rw_wdline_part_212 = rw_wdline_part_211.bits(52, 0);
  const rw_wdline_part_213 = rw_wdline_part_211.bits(63, 54);
  const rw_wdline_part_214 = rw_wdline_part_1.eq(m.lit(53, 32)).and(rw_wdline_part);
  const rw_wdline_part_215 = m.mux(rw_wdline_part_214, m.cat(rw_wdline_part_213, m.lit(1, 1), rw_wdline_part_212), m.cat(rw_wdline_part_213, m.lit(0, 1), rw_wdline_part_212));
  const rw_wdline_part_216 = rw_wdline_part_215.bits(53, 0);
  const rw_wdline_part_217 = rw_wdline_part_215.bits(63, 55);
  const rw_wdline_part_218 = rw_wdline_part_1.eq(m.lit(54, 32)).and(rw_wdline_part);
  const rw_wdline_part_219 = m.mux(rw_wdline_part_218, m.cat(rw_wdline_part_217, m.lit(1, 1), rw_wdline_part_216), m.cat(rw_wdline_part_217, m.lit(0, 1), rw_wdline_part_216));
  const rw_wdline_part_220 = rw_wdline_part_219.bits(54, 0);
  const rw_wdline_part_221 = rw_wdline_part_219.bits(63, 56);
  const rw_wdline_part_222 = rw_wdline_part_1.eq(m.lit(55, 32)).and(rw_wdline_part);
  const rw_wdline_part_223 = m.mux(rw_wdline_part_222, m.cat(rw_wdline_part_221, m.lit(1, 1), rw_wdline_part_220), m.cat(rw_wdline_part_221, m.lit(0, 1), rw_wdline_part_220));
  const rw_wdline_part_224 = rw_wdline_part_223.bits(55, 0);
  const rw_wdline_part_225 = rw_wdline_part_223.bits(63, 57);
  const rw_wdline_part_226 = rw_wdline_part_1.eq(m.lit(56, 32)).and(rw_wdline_part);
  const rw_wdline_part_227 = m.mux(rw_wdline_part_226, m.cat(rw_wdline_part_225, m.lit(1, 1), rw_wdline_part_224), m.cat(rw_wdline_part_225, m.lit(0, 1), rw_wdline_part_224));
  const rw_wdline_part_228 = rw_wdline_part_227.bits(56, 0);
  const rw_wdline_part_229 = rw_wdline_part_227.bits(63, 58);
  const rw_wdline_part_230 = rw_wdline_part_1.eq(m.lit(57, 32)).and(rw_wdline_part);
  const rw_wdline_part_231 = m.mux(rw_wdline_part_230, m.cat(rw_wdline_part_229, m.lit(1, 1), rw_wdline_part_228), m.cat(rw_wdline_part_229, m.lit(0, 1), rw_wdline_part_228));
  const rw_wdline_part_232 = rw_wdline_part_231.bits(57, 0);
  const rw_wdline_part_233 = rw_wdline_part_231.bits(63, 59);
  const rw_wdline_part_234 = rw_wdline_part_1.eq(m.lit(58, 32)).and(rw_wdline_part);
  const rw_wdline_part_235 = m.mux(rw_wdline_part_234, m.cat(rw_wdline_part_233, m.lit(1, 1), rw_wdline_part_232), m.cat(rw_wdline_part_233, m.lit(0, 1), rw_wdline_part_232));
  const rw_wdline_part_236 = rw_wdline_part_235.bits(58, 0);
  const rw_wdline_part_237 = rw_wdline_part_235.bits(63, 60);
  const rw_wdline_part_238 = rw_wdline_part_1.eq(m.lit(59, 32)).and(rw_wdline_part);
  const rw_wdline_part_239 = m.mux(rw_wdline_part_238, m.cat(rw_wdline_part_237, m.lit(1, 1), rw_wdline_part_236), m.cat(rw_wdline_part_237, m.lit(0, 1), rw_wdline_part_236));
  const rw_wdline_part_240 = rw_wdline_part_239.bits(59, 0);
  const rw_wdline_part_241 = rw_wdline_part_239.bits(63, 61);
  const rw_wdline_part_242 = rw_wdline_part_1.eq(m.lit(60, 32)).and(rw_wdline_part);
  const rw_wdline_part_243 = m.mux(rw_wdline_part_242, m.cat(rw_wdline_part_241, m.lit(1, 1), rw_wdline_part_240), m.cat(rw_wdline_part_241, m.lit(0, 1), rw_wdline_part_240));
  const rw_wdline_part_244 = rw_wdline_part_243.bits(60, 0);
  const rw_wdline_part_245 = rw_wdline_part_243.bits(63, 62);
  const rw_wdline_part_246 = rw_wdline_part_1.eq(m.lit(61, 32)).and(rw_wdline_part);
  const rw_wdline_part_247 = m.mux(rw_wdline_part_246, m.cat(rw_wdline_part_245, m.lit(1, 1), rw_wdline_part_244), m.cat(rw_wdline_part_245, m.lit(0, 1), rw_wdline_part_244));
  const rw_wdline_part_248 = rw_wdline_part_247.bits(61, 0);
  const rw_wdline_part_249 = rw_wdline_part_247.bits(63);
  const rw_wdline_part_250 = rw_wdline_part_1.eq(m.lit(62, 32)).and(rw_wdline_part);
  const rw_wdline_part_251 = m.mux(rw_wdline_part_250, m.cat(rw_wdline_part_249, m.lit(1, 1), rw_wdline_part_248), m.cat(rw_wdline_part_249, m.lit(0, 1), rw_wdline_part_248));
  const rw_wdline_part_252 = rw_wdline_part_251.bits(62, 0);
  const rw_wdline_part_253 = rw_wdline_part_1.eq(m.lit(63, 32)).and(rw_wdline_part);
  m.at(source, 424, () => rw_wdline.connect(m.mux(rw_wdline_part_253, m.cat(m.lit(1, 1), rw_wdline_part_252), m.cat(m.lit(0, 1), rw_wdline_part_252))));
  m.at(source, 476, () => bypass.connect(va_tag_plus.bits(0)));
  m.at(source, 480, () => phy_pgnum_m.connect(m.cat(
    rd_tte_data.bits(41, 30), rd_tte_data.bits(29, 24), rd_tte_data.bits(22, 17),
    rd_tte_data.bits(15, 13)
  )));
  m.at(source, 500, () => pgnum_g.connect(pgnum_m));
  m.at(source, 515, () => tlb_pgnum.connect(pgnum_g));
  m.at(source, 517, () => tlb_pgnum_crit.connect(pgnum_m));
  m.at(source, 529, () => cache_hit.connect(cache_way_hit.orR()));
  m.at(source, 558, () => tlb_not_writeable.connect(used.andR()));
  m.at(source, 588, () => used.connect(tlb_entry_used.and(tlb_entry_vld)));
  const tlb_replace_flag_part = used.bits(0);
  const tlb_replace_flag_part_1 = tlb_replace_flag_part.not();
  const tlb_replace_flag_part_2 = used.bits(1).not();
  const tlb_replace_flag_part_3 = tlb_replace_flag_part.and(tlb_replace_flag_part_2);
  const tlb_replace_flag_part_4 = m.mux(tlb_replace_flag_part_3, m.lit(1, 1), tlb_replace_flag_part_1);
  const tlb_replace_flag_part_5 = used.bits(2).not();
  const tlb_replace_flag_part_6 = tlb_replace_flag_part_4.not().and(tlb_replace_flag_part_5);
  const tlb_replace_flag_part_7 = m.mux(tlb_replace_flag_part_6, m.lit(1, 1), tlb_replace_flag_part_4);
  const tlb_replace_flag_part_8 = used.bits(3).not();
  const tlb_replace_flag_part_9 = tlb_replace_flag_part_7.not().and(tlb_replace_flag_part_8);
  const tlb_replace_flag_part_10 = m.mux(tlb_replace_flag_part_9, m.lit(1, 1), tlb_replace_flag_part_7);
  const tlb_replace_flag_part_11 = used.bits(4).not();
  const tlb_replace_flag_part_12 = tlb_replace_flag_part_10.not().and(tlb_replace_flag_part_11);
  const tlb_replace_flag_part_13 = m.mux(tlb_replace_flag_part_12, m.lit(1, 1), tlb_replace_flag_part_10);
  const tlb_replace_flag_part_14 = used.bits(5).not();
  const tlb_replace_flag_part_15 = tlb_replace_flag_part_13.not().and(tlb_replace_flag_part_14);
  const tlb_replace_flag_part_16 = m.mux(tlb_replace_flag_part_15, m.lit(1, 1), tlb_replace_flag_part_13);
  const tlb_replace_flag_part_17 = used.bits(6).not();
  const tlb_replace_flag_part_18 = tlb_replace_flag_part_16.not().and(tlb_replace_flag_part_17);
  const tlb_replace_flag_part_19 = m.mux(tlb_replace_flag_part_18, m.lit(1, 1), tlb_replace_flag_part_16);
  const tlb_replace_flag_part_20 = used.bits(7).not();
  const tlb_replace_flag_part_21 = tlb_replace_flag_part_19.not().and(tlb_replace_flag_part_20);
  const tlb_replace_flag_part_22 = m.mux(tlb_replace_flag_part_21, m.lit(1, 1), tlb_replace_flag_part_19);
  const tlb_replace_flag_part_23 = used.bits(8).not();
  const tlb_replace_flag_part_24 = tlb_replace_flag_part_22.not().and(tlb_replace_flag_part_23);
  const tlb_replace_flag_part_25 = m.mux(tlb_replace_flag_part_24, m.lit(1, 1), tlb_replace_flag_part_22);
  const tlb_replace_flag_part_26 = used.bits(9).not();
  const tlb_replace_flag_part_27 = tlb_replace_flag_part_25.not().and(tlb_replace_flag_part_26);
  const tlb_replace_flag_part_28 = m.mux(tlb_replace_flag_part_27, m.lit(1, 1), tlb_replace_flag_part_25);
  const tlb_replace_flag_part_29 = used.bits(10).not();
  const tlb_replace_flag_part_30 = tlb_replace_flag_part_28.not().and(tlb_replace_flag_part_29);
  const tlb_replace_flag_part_31 = m.mux(tlb_replace_flag_part_30, m.lit(1, 1), tlb_replace_flag_part_28);
  const tlb_replace_flag_part_32 = used.bits(11).not();
  const tlb_replace_flag_part_33 = tlb_replace_flag_part_31.not().and(tlb_replace_flag_part_32);
  const tlb_replace_flag_part_34 = m.mux(tlb_replace_flag_part_33, m.lit(1, 1), tlb_replace_flag_part_31);
  const tlb_replace_flag_part_35 = used.bits(12).not();
  const tlb_replace_flag_part_36 = tlb_replace_flag_part_34.not().and(tlb_replace_flag_part_35);
  const tlb_replace_flag_part_37 = m.mux(tlb_replace_flag_part_36, m.lit(1, 1), tlb_replace_flag_part_34);
  const tlb_replace_flag_part_38 = used.bits(13).not();
  const tlb_replace_flag_part_39 = tlb_replace_flag_part_37.not().and(tlb_replace_flag_part_38);
  const tlb_replace_flag_part_40 = m.mux(tlb_replace_flag_part_39, m.lit(1, 1), tlb_replace_flag_part_37);
  const tlb_replace_flag_part_41 = used.bits(14).not();
  const tlb_replace_flag_part_42 = tlb_replace_flag_part_40.not().and(tlb_replace_flag_part_41);
  const tlb_replace_flag_part_43 = m.mux(tlb_replace_flag_part_42, m.lit(1, 1), tlb_replace_flag_part_40);
  const tlb_replace_flag_part_44 = used.bits(15).not();
  const tlb_replace_flag_part_45 = tlb_replace_flag_part_43.not().and(tlb_replace_flag_part_44);
  const tlb_replace_flag_part_46 = m.mux(tlb_replace_flag_part_45, m.lit(1, 1), tlb_replace_flag_part_43);
  const tlb_replace_flag_part_47 = used.bits(16).not();
  const tlb_replace_flag_part_48 = tlb_replace_flag_part_46.not().and(tlb_replace_flag_part_47);
  const tlb_replace_flag_part_49 = m.mux(tlb_replace_flag_part_48, m.lit(1, 1), tlb_replace_flag_part_46);
  const tlb_replace_flag_part_50 = used.bits(17).not();
  const tlb_replace_flag_part_51 = tlb_replace_flag_part_49.not().and(tlb_replace_flag_part_50);
  const tlb_replace_flag_part_52 = m.mux(tlb_replace_flag_part_51, m.lit(1, 1), tlb_replace_flag_part_49);
  const tlb_replace_flag_part_53 = used.bits(18).not();
  const tlb_replace_flag_part_54 = tlb_replace_flag_part_52.not().and(tlb_replace_flag_part_53);
  const tlb_replace_flag_part_55 = m.mux(tlb_replace_flag_part_54, m.lit(1, 1), tlb_replace_flag_part_52);
  const tlb_replace_flag_part_56 = used.bits(19).not();
  const tlb_replace_flag_part_57 = tlb_replace_flag_part_55.not().and(tlb_replace_flag_part_56);
  const tlb_replace_flag_part_58 = m.mux(tlb_replace_flag_part_57, m.lit(1, 1), tlb_replace_flag_part_55);
  const tlb_replace_flag_part_59 = used.bits(20).not();
  const tlb_replace_flag_part_60 = tlb_replace_flag_part_58.not().and(tlb_replace_flag_part_59);
  const tlb_replace_flag_part_61 = m.mux(tlb_replace_flag_part_60, m.lit(1, 1), tlb_replace_flag_part_58);
  const tlb_replace_flag_part_62 = used.bits(21).not();
  const tlb_replace_flag_part_63 = tlb_replace_flag_part_61.not().and(tlb_replace_flag_part_62);
  const tlb_replace_flag_part_64 = m.mux(tlb_replace_flag_part_63, m.lit(1, 1), tlb_replace_flag_part_61);
  const tlb_replace_flag_part_65 = used.bits(22).not();
  const tlb_replace_flag_part_66 = tlb_replace_flag_part_64.not().and(tlb_replace_flag_part_65);
  const tlb_replace_flag_part_67 = m.mux(tlb_replace_flag_part_66, m.lit(1, 1), tlb_replace_flag_part_64);
  const tlb_replace_flag_part_68 = used.bits(23).not();
  const tlb_replace_flag_part_69 = tlb_replace_flag_part_67.not().and(tlb_replace_flag_part_68);
  const tlb_replace_flag_part_70 = m.mux(tlb_replace_flag_part_69, m.lit(1, 1), tlb_replace_flag_part_67);
  const tlb_replace_flag_part_71 = used.bits(24).not();
  const tlb_replace_flag_part_72 = tlb_replace_flag_part_70.not().and(tlb_replace_flag_part_71);
  const tlb_replace_flag_part_73 = m.mux(tlb_replace_flag_part_72, m.lit(1, 1), tlb_replace_flag_part_70);
  const tlb_replace_flag_part_74 = used.bits(25).not();
  const tlb_replace_flag_part_75 = tlb_replace_flag_part_73.not().and(tlb_replace_flag_part_74);
  const tlb_replace_flag_part_76 = m.mux(tlb_replace_flag_part_75, m.lit(1, 1), tlb_replace_flag_part_73);
  const tlb_replace_flag_part_77 = used.bits(26).not();
  const tlb_replace_flag_part_78 = tlb_replace_flag_part_76.not().and(tlb_replace_flag_part_77);
  const tlb_replace_flag_part_79 = m.mux(tlb_replace_flag_part_78, m.lit(1, 1), tlb_replace_flag_part_76);
  const tlb_replace_flag_part_80 = used.bits(27).not();
  const tlb_replace_flag_part_81 = tlb_replace_flag_part_79.not().and(tlb_replace_flag_part_80);
  const tlb_replace_flag_part_82 = m.mux(tlb_replace_flag_part_81, m.lit(1, 1), tlb_replace_flag_part_79);
  const tlb_replace_flag_part_83 = used.bits(28).not();
  const tlb_replace_flag_part_84 = tlb_replace_flag_part_82.not().and(tlb_replace_flag_part_83);
  const tlb_replace_flag_part_85 = m.mux(tlb_replace_flag_part_84, m.lit(1, 1), tlb_replace_flag_part_82);
  const tlb_replace_flag_part_86 = used.bits(29).not();
  const tlb_replace_flag_part_87 = tlb_replace_flag_part_85.not().and(tlb_replace_flag_part_86);
  const tlb_replace_flag_part_88 = m.mux(tlb_replace_flag_part_87, m.lit(1, 1), tlb_replace_flag_part_85);
  const tlb_replace_flag_part_89 = used.bits(30).not();
  const tlb_replace_flag_part_90 = tlb_replace_flag_part_88.not().and(tlb_replace_flag_part_89);
  const tlb_replace_flag_part_91 = m.mux(tlb_replace_flag_part_90, m.lit(1, 1), tlb_replace_flag_part_88);
  const tlb_replace_flag_part_92 = used.bits(31).not();
  const tlb_replace_flag_part_93 = tlb_replace_flag_part_91.not().and(tlb_replace_flag_part_92);
  const tlb_replace_flag_part_94 = m.mux(tlb_replace_flag_part_93, m.lit(1, 1), tlb_replace_flag_part_91);
  const tlb_replace_flag_part_95 = used.bits(32).not();
  const tlb_replace_flag_part_96 = tlb_replace_flag_part_94.not().and(tlb_replace_flag_part_95);
  const tlb_replace_flag_part_97 = m.mux(tlb_replace_flag_part_96, m.lit(1, 1), tlb_replace_flag_part_94);
  const tlb_replace_flag_part_98 = used.bits(33).not();
  const tlb_replace_flag_part_99 = tlb_replace_flag_part_97.not().and(tlb_replace_flag_part_98);
  const tlb_replace_flag_part_100 = m.mux(tlb_replace_flag_part_99, m.lit(1, 1), tlb_replace_flag_part_97);
  const tlb_replace_flag_part_101 = used.bits(34).not();
  const tlb_replace_flag_part_102 = tlb_replace_flag_part_100.not().and(tlb_replace_flag_part_101);
  const tlb_replace_flag_part_103 = m.mux(tlb_replace_flag_part_102, m.lit(1, 1), tlb_replace_flag_part_100);
  const tlb_replace_flag_part_104 = used.bits(35).not();
  const tlb_replace_flag_part_105 = tlb_replace_flag_part_103.not().and(tlb_replace_flag_part_104);
  const tlb_replace_flag_part_106 = m.mux(tlb_replace_flag_part_105, m.lit(1, 1), tlb_replace_flag_part_103);
  const tlb_replace_flag_part_107 = used.bits(36).not();
  const tlb_replace_flag_part_108 = tlb_replace_flag_part_106.not().and(tlb_replace_flag_part_107);
  const tlb_replace_flag_part_109 = m.mux(tlb_replace_flag_part_108, m.lit(1, 1), tlb_replace_flag_part_106);
  const tlb_replace_flag_part_110 = used.bits(37).not();
  const tlb_replace_flag_part_111 = tlb_replace_flag_part_109.not().and(tlb_replace_flag_part_110);
  const tlb_replace_flag_part_112 = m.mux(tlb_replace_flag_part_111, m.lit(1, 1), tlb_replace_flag_part_109);
  const tlb_replace_flag_part_113 = used.bits(38).not();
  const tlb_replace_flag_part_114 = tlb_replace_flag_part_112.not().and(tlb_replace_flag_part_113);
  const tlb_replace_flag_part_115 = m.mux(tlb_replace_flag_part_114, m.lit(1, 1), tlb_replace_flag_part_112);
  const tlb_replace_flag_part_116 = used.bits(39).not();
  const tlb_replace_flag_part_117 = tlb_replace_flag_part_115.not().and(tlb_replace_flag_part_116);
  const tlb_replace_flag_part_118 = m.mux(tlb_replace_flag_part_117, m.lit(1, 1), tlb_replace_flag_part_115);
  const tlb_replace_flag_part_119 = used.bits(40).not();
  const tlb_replace_flag_part_120 = tlb_replace_flag_part_118.not().and(tlb_replace_flag_part_119);
  const tlb_replace_flag_part_121 = m.mux(tlb_replace_flag_part_120, m.lit(1, 1), tlb_replace_flag_part_118);
  const tlb_replace_flag_part_122 = used.bits(41).not();
  const tlb_replace_flag_part_123 = tlb_replace_flag_part_121.not().and(tlb_replace_flag_part_122);
  const tlb_replace_flag_part_124 = m.mux(tlb_replace_flag_part_123, m.lit(1, 1), tlb_replace_flag_part_121);
  const tlb_replace_flag_part_125 = used.bits(42).not();
  const tlb_replace_flag_part_126 = tlb_replace_flag_part_124.not().and(tlb_replace_flag_part_125);
  const tlb_replace_flag_part_127 = m.mux(tlb_replace_flag_part_126, m.lit(1, 1), tlb_replace_flag_part_124);
  const tlb_replace_flag_part_128 = used.bits(43).not();
  const tlb_replace_flag_part_129 = tlb_replace_flag_part_127.not().and(tlb_replace_flag_part_128);
  const tlb_replace_flag_part_130 = m.mux(tlb_replace_flag_part_129, m.lit(1, 1), tlb_replace_flag_part_127);
  const tlb_replace_flag_part_131 = used.bits(44).not();
  const tlb_replace_flag_part_132 = tlb_replace_flag_part_130.not().and(tlb_replace_flag_part_131);
  const tlb_replace_flag_part_133 = m.mux(tlb_replace_flag_part_132, m.lit(1, 1), tlb_replace_flag_part_130);
  const tlb_replace_flag_part_134 = used.bits(45).not();
  const tlb_replace_flag_part_135 = tlb_replace_flag_part_133.not().and(tlb_replace_flag_part_134);
  const tlb_replace_flag_part_136 = m.mux(tlb_replace_flag_part_135, m.lit(1, 1), tlb_replace_flag_part_133);
  const tlb_replace_flag_part_137 = used.bits(46).not();
  const tlb_replace_flag_part_138 = tlb_replace_flag_part_136.not().and(tlb_replace_flag_part_137);
  const tlb_replace_flag_part_139 = m.mux(tlb_replace_flag_part_138, m.lit(1, 1), tlb_replace_flag_part_136);
  const tlb_replace_flag_part_140 = used.bits(47).not();
  const tlb_replace_flag_part_141 = tlb_replace_flag_part_139.not().and(tlb_replace_flag_part_140);
  const tlb_replace_flag_part_142 = m.mux(tlb_replace_flag_part_141, m.lit(1, 1), tlb_replace_flag_part_139);
  const tlb_replace_flag_part_143 = used.bits(48).not();
  const tlb_replace_flag_part_144 = tlb_replace_flag_part_142.not().and(tlb_replace_flag_part_143);
  const tlb_replace_flag_part_145 = m.mux(tlb_replace_flag_part_144, m.lit(1, 1), tlb_replace_flag_part_142);
  const tlb_replace_flag_part_146 = used.bits(49).not();
  const tlb_replace_flag_part_147 = tlb_replace_flag_part_145.not().and(tlb_replace_flag_part_146);
  const tlb_replace_flag_part_148 = m.mux(tlb_replace_flag_part_147, m.lit(1, 1), tlb_replace_flag_part_145);
  const tlb_replace_flag_part_149 = used.bits(50).not();
  const tlb_replace_flag_part_150 = tlb_replace_flag_part_148.not().and(tlb_replace_flag_part_149);
  const tlb_replace_flag_part_151 = m.mux(tlb_replace_flag_part_150, m.lit(1, 1), tlb_replace_flag_part_148);
  const tlb_replace_flag_part_152 = used.bits(51).not();
  const tlb_replace_flag_part_153 = tlb_replace_flag_part_151.not().and(tlb_replace_flag_part_152);
  const tlb_replace_flag_part_154 = m.mux(tlb_replace_flag_part_153, m.lit(1, 1), tlb_replace_flag_part_151);
  const tlb_replace_flag_part_155 = used.bits(52).not();
  const tlb_replace_flag_part_156 = tlb_replace_flag_part_154.not().and(tlb_replace_flag_part_155);
  const tlb_replace_flag_part_157 = m.mux(tlb_replace_flag_part_156, m.lit(1, 1), tlb_replace_flag_part_154);
  const tlb_replace_flag_part_158 = used.bits(53).not();
  const tlb_replace_flag_part_159 = tlb_replace_flag_part_157.not().and(tlb_replace_flag_part_158);
  const tlb_replace_flag_part_160 = m.mux(tlb_replace_flag_part_159, m.lit(1, 1), tlb_replace_flag_part_157);
  const tlb_replace_flag_part_161 = used.bits(54).not();
  const tlb_replace_flag_part_162 = tlb_replace_flag_part_160.not().and(tlb_replace_flag_part_161);
  const tlb_replace_flag_part_163 = m.mux(tlb_replace_flag_part_162, m.lit(1, 1), tlb_replace_flag_part_160);
  const tlb_replace_flag_part_164 = used.bits(55).not();
  const tlb_replace_flag_part_165 = tlb_replace_flag_part_163.not().and(tlb_replace_flag_part_164);
  const tlb_replace_flag_part_166 = m.mux(tlb_replace_flag_part_165, m.lit(1, 1), tlb_replace_flag_part_163);
  const tlb_replace_flag_part_167 = used.bits(56).not();
  const tlb_replace_flag_part_168 = tlb_replace_flag_part_166.not().and(tlb_replace_flag_part_167);
  const tlb_replace_flag_part_169 = m.mux(tlb_replace_flag_part_168, m.lit(1, 1), tlb_replace_flag_part_166);
  const tlb_replace_flag_part_170 = used.bits(57).not();
  const tlb_replace_flag_part_171 = tlb_replace_flag_part_169.not().and(tlb_replace_flag_part_170);
  const tlb_replace_flag_part_172 = m.mux(tlb_replace_flag_part_171, m.lit(1, 1), tlb_replace_flag_part_169);
  const tlb_replace_flag_part_173 = used.bits(58).not();
  const tlb_replace_flag_part_174 = tlb_replace_flag_part_172.not().and(tlb_replace_flag_part_173);
  const tlb_replace_flag_part_175 = m.mux(tlb_replace_flag_part_174, m.lit(1, 1), tlb_replace_flag_part_172);
  const tlb_replace_flag_part_176 = used.bits(59).not();
  const tlb_replace_flag_part_177 = tlb_replace_flag_part_175.not().and(tlb_replace_flag_part_176);
  const tlb_replace_flag_part_178 = m.mux(tlb_replace_flag_part_177, m.lit(1, 1), tlb_replace_flag_part_175);
  const tlb_replace_flag_part_179 = used.bits(60).not();
  const tlb_replace_flag_part_180 = tlb_replace_flag_part_178.not().and(tlb_replace_flag_part_179);
  const tlb_replace_flag_part_181 = m.mux(tlb_replace_flag_part_180, m.lit(1, 1), tlb_replace_flag_part_178);
  const tlb_replace_flag_part_182 = used.bits(61).not();
  const tlb_replace_flag_part_183 = tlb_replace_flag_part_181.not().and(tlb_replace_flag_part_182);
  const tlb_replace_flag_part_184 = m.mux(tlb_replace_flag_part_183, m.lit(1, 1), tlb_replace_flag_part_181);
  const tlb_replace_flag_part_185 = used.bits(62).not();
  const tlb_replace_flag_part_186 = tlb_replace_flag_part_184.not().and(tlb_replace_flag_part_185);
  const tlb_replace_flag_part_187 = m.mux(tlb_replace_flag_part_186, m.lit(1, 1), tlb_replace_flag_part_184);
  const tlb_replace_flag_part_188 = used.bits(63).not();
  const tlb_replace_flag_part_189 = tlb_replace_flag_part_187.not().and(tlb_replace_flag_part_188);
  m.at(source, 597, () => tlb_replace_flag.connect(m.mux(tlb_replace_flag_part_189, m.lit(1, 1), tlb_replace_flag_part_187)));
  const tlb_entry_replace_d1_part = m.mux(tlb_replace_flag_part_1, m.cat(m.lit(0, 63), tlb_replace_flag_part_1), m.lit(0, 64));
  const tlb_entry_replace_d1_part_1 = m.cat(
    tlb_entry_replace_d1_part.bits(63, 2), tlb_replace_flag_part_2,
    tlb_entry_replace_d1_part.bits(0)
  );
  const tlb_entry_replace_d1_part_2 = m.mux(tlb_replace_flag_part_3, tlb_entry_replace_d1_part_1, tlb_entry_replace_d1_part);
  const tlb_entry_replace_d1_part_3 = m.cat(
    tlb_entry_replace_d1_part_2.bits(63, 3), tlb_replace_flag_part_5,
    tlb_entry_replace_d1_part_2.bits(1, 0)
  );
  const tlb_entry_replace_d1_part_4 = m.mux(tlb_replace_flag_part_6, tlb_entry_replace_d1_part_3, tlb_entry_replace_d1_part_2);
  const tlb_entry_replace_d1_part_5 = m.cat(
    tlb_entry_replace_d1_part_4.bits(63, 4), tlb_replace_flag_part_8,
    tlb_entry_replace_d1_part_4.bits(2, 0)
  );
  const tlb_entry_replace_d1_part_6 = m.mux(tlb_replace_flag_part_9, tlb_entry_replace_d1_part_5, tlb_entry_replace_d1_part_4);
  const tlb_entry_replace_d1_part_7 = m.cat(
    tlb_entry_replace_d1_part_6.bits(63, 5), tlb_replace_flag_part_11,
    tlb_entry_replace_d1_part_6.bits(3, 0)
  );
  const tlb_entry_replace_d1_part_8 = m.mux(tlb_replace_flag_part_12, tlb_entry_replace_d1_part_7, tlb_entry_replace_d1_part_6);
  const tlb_entry_replace_d1_part_9 = m.cat(
    tlb_entry_replace_d1_part_8.bits(63, 6), tlb_replace_flag_part_14,
    tlb_entry_replace_d1_part_8.bits(4, 0)
  );
  const tlb_entry_replace_d1_part_10 = m.mux(tlb_replace_flag_part_15, tlb_entry_replace_d1_part_9, tlb_entry_replace_d1_part_8);
  const tlb_entry_replace_d1_part_11 = m.cat(
    tlb_entry_replace_d1_part_10.bits(63, 7), tlb_replace_flag_part_17,
    tlb_entry_replace_d1_part_10.bits(5, 0)
  );
  const tlb_entry_replace_d1_part_12 = m.mux(tlb_replace_flag_part_18, tlb_entry_replace_d1_part_11, tlb_entry_replace_d1_part_10);
  const tlb_entry_replace_d1_part_13 = m.cat(
    tlb_entry_replace_d1_part_12.bits(63, 8), tlb_replace_flag_part_20,
    tlb_entry_replace_d1_part_12.bits(6, 0)
  );
  const tlb_entry_replace_d1_part_14 = m.mux(tlb_replace_flag_part_21, tlb_entry_replace_d1_part_13, tlb_entry_replace_d1_part_12);
  const tlb_entry_replace_d1_part_15 = m.cat(
    tlb_entry_replace_d1_part_14.bits(63, 9), tlb_replace_flag_part_23,
    tlb_entry_replace_d1_part_14.bits(7, 0)
  );
  const tlb_entry_replace_d1_part_16 = m.mux(tlb_replace_flag_part_24, tlb_entry_replace_d1_part_15, tlb_entry_replace_d1_part_14);
  const tlb_entry_replace_d1_part_17 = m.cat(
    tlb_entry_replace_d1_part_16.bits(63, 10), tlb_replace_flag_part_26,
    tlb_entry_replace_d1_part_16.bits(8, 0)
  );
  const tlb_entry_replace_d1_part_18 = m.mux(tlb_replace_flag_part_27, tlb_entry_replace_d1_part_17, tlb_entry_replace_d1_part_16);
  const tlb_entry_replace_d1_part_19 = m.cat(
    tlb_entry_replace_d1_part_18.bits(63, 11), tlb_replace_flag_part_29,
    tlb_entry_replace_d1_part_18.bits(9, 0)
  );
  const tlb_entry_replace_d1_part_20 = m.mux(tlb_replace_flag_part_30, tlb_entry_replace_d1_part_19, tlb_entry_replace_d1_part_18);
  const tlb_entry_replace_d1_part_21 = m.cat(
    tlb_entry_replace_d1_part_20.bits(63, 12), tlb_replace_flag_part_32,
    tlb_entry_replace_d1_part_20.bits(10, 0)
  );
  const tlb_entry_replace_d1_part_22 = m.mux(tlb_replace_flag_part_33, tlb_entry_replace_d1_part_21, tlb_entry_replace_d1_part_20);
  const tlb_entry_replace_d1_part_23 = m.cat(
    tlb_entry_replace_d1_part_22.bits(63, 13), tlb_replace_flag_part_35,
    tlb_entry_replace_d1_part_22.bits(11, 0)
  );
  const tlb_entry_replace_d1_part_24 = m.mux(tlb_replace_flag_part_36, tlb_entry_replace_d1_part_23, tlb_entry_replace_d1_part_22);
  const tlb_entry_replace_d1_part_25 = m.cat(
    tlb_entry_replace_d1_part_24.bits(63, 14), tlb_replace_flag_part_38,
    tlb_entry_replace_d1_part_24.bits(12, 0)
  );
  const tlb_entry_replace_d1_part_26 = m.mux(tlb_replace_flag_part_39, tlb_entry_replace_d1_part_25, tlb_entry_replace_d1_part_24);
  const tlb_entry_replace_d1_part_27 = m.cat(
    tlb_entry_replace_d1_part_26.bits(63, 15), tlb_replace_flag_part_41,
    tlb_entry_replace_d1_part_26.bits(13, 0)
  );
  const tlb_entry_replace_d1_part_28 = m.mux(tlb_replace_flag_part_42, tlb_entry_replace_d1_part_27, tlb_entry_replace_d1_part_26);
  const tlb_entry_replace_d1_part_29 = m.cat(
    tlb_entry_replace_d1_part_28.bits(63, 16), tlb_replace_flag_part_44,
    tlb_entry_replace_d1_part_28.bits(14, 0)
  );
  const tlb_entry_replace_d1_part_30 = m.mux(tlb_replace_flag_part_45, tlb_entry_replace_d1_part_29, tlb_entry_replace_d1_part_28);
  const tlb_entry_replace_d1_part_31 = m.cat(
    tlb_entry_replace_d1_part_30.bits(63, 17), tlb_replace_flag_part_47,
    tlb_entry_replace_d1_part_30.bits(15, 0)
  );
  const tlb_entry_replace_d1_part_32 = m.mux(tlb_replace_flag_part_48, tlb_entry_replace_d1_part_31, tlb_entry_replace_d1_part_30);
  const tlb_entry_replace_d1_part_33 = m.cat(
    tlb_entry_replace_d1_part_32.bits(63, 18), tlb_replace_flag_part_50,
    tlb_entry_replace_d1_part_32.bits(16, 0)
  );
  const tlb_entry_replace_d1_part_34 = m.mux(tlb_replace_flag_part_51, tlb_entry_replace_d1_part_33, tlb_entry_replace_d1_part_32);
  const tlb_entry_replace_d1_part_35 = m.cat(
    tlb_entry_replace_d1_part_34.bits(63, 19), tlb_replace_flag_part_53,
    tlb_entry_replace_d1_part_34.bits(17, 0)
  );
  const tlb_entry_replace_d1_part_36 = m.mux(tlb_replace_flag_part_54, tlb_entry_replace_d1_part_35, tlb_entry_replace_d1_part_34);
  const tlb_entry_replace_d1_part_37 = m.cat(
    tlb_entry_replace_d1_part_36.bits(63, 20), tlb_replace_flag_part_56,
    tlb_entry_replace_d1_part_36.bits(18, 0)
  );
  const tlb_entry_replace_d1_part_38 = m.mux(tlb_replace_flag_part_57, tlb_entry_replace_d1_part_37, tlb_entry_replace_d1_part_36);
  const tlb_entry_replace_d1_part_39 = m.cat(
    tlb_entry_replace_d1_part_38.bits(63, 21), tlb_replace_flag_part_59,
    tlb_entry_replace_d1_part_38.bits(19, 0)
  );
  const tlb_entry_replace_d1_part_40 = m.mux(tlb_replace_flag_part_60, tlb_entry_replace_d1_part_39, tlb_entry_replace_d1_part_38);
  const tlb_entry_replace_d1_part_41 = m.cat(
    tlb_entry_replace_d1_part_40.bits(63, 22), tlb_replace_flag_part_62,
    tlb_entry_replace_d1_part_40.bits(20, 0)
  );
  const tlb_entry_replace_d1_part_42 = m.mux(tlb_replace_flag_part_63, tlb_entry_replace_d1_part_41, tlb_entry_replace_d1_part_40);
  const tlb_entry_replace_d1_part_43 = m.cat(
    tlb_entry_replace_d1_part_42.bits(63, 23), tlb_replace_flag_part_65,
    tlb_entry_replace_d1_part_42.bits(21, 0)
  );
  const tlb_entry_replace_d1_part_44 = m.mux(tlb_replace_flag_part_66, tlb_entry_replace_d1_part_43, tlb_entry_replace_d1_part_42);
  const tlb_entry_replace_d1_part_45 = m.cat(
    tlb_entry_replace_d1_part_44.bits(63, 24), tlb_replace_flag_part_68,
    tlb_entry_replace_d1_part_44.bits(22, 0)
  );
  const tlb_entry_replace_d1_part_46 = m.mux(tlb_replace_flag_part_69, tlb_entry_replace_d1_part_45, tlb_entry_replace_d1_part_44);
  const tlb_entry_replace_d1_part_47 = m.cat(
    tlb_entry_replace_d1_part_46.bits(63, 25), tlb_replace_flag_part_71,
    tlb_entry_replace_d1_part_46.bits(23, 0)
  );
  const tlb_entry_replace_d1_part_48 = m.mux(tlb_replace_flag_part_72, tlb_entry_replace_d1_part_47, tlb_entry_replace_d1_part_46);
  const tlb_entry_replace_d1_part_49 = m.cat(
    tlb_entry_replace_d1_part_48.bits(63, 26), tlb_replace_flag_part_74,
    tlb_entry_replace_d1_part_48.bits(24, 0)
  );
  const tlb_entry_replace_d1_part_50 = m.mux(tlb_replace_flag_part_75, tlb_entry_replace_d1_part_49, tlb_entry_replace_d1_part_48);
  const tlb_entry_replace_d1_part_51 = m.cat(
    tlb_entry_replace_d1_part_50.bits(63, 27), tlb_replace_flag_part_77,
    tlb_entry_replace_d1_part_50.bits(25, 0)
  );
  const tlb_entry_replace_d1_part_52 = m.mux(tlb_replace_flag_part_78, tlb_entry_replace_d1_part_51, tlb_entry_replace_d1_part_50);
  const tlb_entry_replace_d1_part_53 = m.cat(
    tlb_entry_replace_d1_part_52.bits(63, 28), tlb_replace_flag_part_80,
    tlb_entry_replace_d1_part_52.bits(26, 0)
  );
  const tlb_entry_replace_d1_part_54 = m.mux(tlb_replace_flag_part_81, tlb_entry_replace_d1_part_53, tlb_entry_replace_d1_part_52);
  const tlb_entry_replace_d1_part_55 = m.cat(
    tlb_entry_replace_d1_part_54.bits(63, 29), tlb_replace_flag_part_83,
    tlb_entry_replace_d1_part_54.bits(27, 0)
  );
  const tlb_entry_replace_d1_part_56 = m.mux(tlb_replace_flag_part_84, tlb_entry_replace_d1_part_55, tlb_entry_replace_d1_part_54);
  const tlb_entry_replace_d1_part_57 = m.cat(
    tlb_entry_replace_d1_part_56.bits(63, 30), tlb_replace_flag_part_86,
    tlb_entry_replace_d1_part_56.bits(28, 0)
  );
  const tlb_entry_replace_d1_part_58 = m.mux(tlb_replace_flag_part_87, tlb_entry_replace_d1_part_57, tlb_entry_replace_d1_part_56);
  const tlb_entry_replace_d1_part_59 = m.cat(
    tlb_entry_replace_d1_part_58.bits(63, 31), tlb_replace_flag_part_89,
    tlb_entry_replace_d1_part_58.bits(29, 0)
  );
  const tlb_entry_replace_d1_part_60 = m.mux(tlb_replace_flag_part_90, tlb_entry_replace_d1_part_59, tlb_entry_replace_d1_part_58);
  const tlb_entry_replace_d1_part_61 = m.cat(
    tlb_entry_replace_d1_part_60.bits(63, 32), tlb_replace_flag_part_92,
    tlb_entry_replace_d1_part_60.bits(30, 0)
  );
  const tlb_entry_replace_d1_part_62 = m.mux(tlb_replace_flag_part_93, tlb_entry_replace_d1_part_61, tlb_entry_replace_d1_part_60);
  const tlb_entry_replace_d1_part_63 = m.cat(
    tlb_entry_replace_d1_part_62.bits(63, 33), tlb_replace_flag_part_95,
    tlb_entry_replace_d1_part_62.bits(31, 0)
  );
  const tlb_entry_replace_d1_part_64 = m.mux(tlb_replace_flag_part_96, tlb_entry_replace_d1_part_63, tlb_entry_replace_d1_part_62);
  const tlb_entry_replace_d1_part_65 = m.cat(
    tlb_entry_replace_d1_part_64.bits(63, 34), tlb_replace_flag_part_98,
    tlb_entry_replace_d1_part_64.bits(32, 0)
  );
  const tlb_entry_replace_d1_part_66 = m.mux(tlb_replace_flag_part_99, tlb_entry_replace_d1_part_65, tlb_entry_replace_d1_part_64);
  const tlb_entry_replace_d1_part_67 = m.cat(
    tlb_entry_replace_d1_part_66.bits(63, 35), tlb_replace_flag_part_101,
    tlb_entry_replace_d1_part_66.bits(33, 0)
  );
  const tlb_entry_replace_d1_part_68 = m.mux(tlb_replace_flag_part_102, tlb_entry_replace_d1_part_67, tlb_entry_replace_d1_part_66);
  const tlb_entry_replace_d1_part_69 = m.cat(
    tlb_entry_replace_d1_part_68.bits(63, 36), tlb_replace_flag_part_104,
    tlb_entry_replace_d1_part_68.bits(34, 0)
  );
  const tlb_entry_replace_d1_part_70 = m.mux(tlb_replace_flag_part_105, tlb_entry_replace_d1_part_69, tlb_entry_replace_d1_part_68);
  const tlb_entry_replace_d1_part_71 = m.cat(
    tlb_entry_replace_d1_part_70.bits(63, 37), tlb_replace_flag_part_107,
    tlb_entry_replace_d1_part_70.bits(35, 0)
  );
  const tlb_entry_replace_d1_part_72 = m.mux(tlb_replace_flag_part_108, tlb_entry_replace_d1_part_71, tlb_entry_replace_d1_part_70);
  const tlb_entry_replace_d1_part_73 = m.cat(
    tlb_entry_replace_d1_part_72.bits(63, 38), tlb_replace_flag_part_110,
    tlb_entry_replace_d1_part_72.bits(36, 0)
  );
  const tlb_entry_replace_d1_part_74 = m.mux(tlb_replace_flag_part_111, tlb_entry_replace_d1_part_73, tlb_entry_replace_d1_part_72);
  const tlb_entry_replace_d1_part_75 = m.cat(
    tlb_entry_replace_d1_part_74.bits(63, 39), tlb_replace_flag_part_113,
    tlb_entry_replace_d1_part_74.bits(37, 0)
  );
  const tlb_entry_replace_d1_part_76 = m.mux(tlb_replace_flag_part_114, tlb_entry_replace_d1_part_75, tlb_entry_replace_d1_part_74);
  const tlb_entry_replace_d1_part_77 = m.cat(
    tlb_entry_replace_d1_part_76.bits(63, 40), tlb_replace_flag_part_116,
    tlb_entry_replace_d1_part_76.bits(38, 0)
  );
  const tlb_entry_replace_d1_part_78 = m.mux(tlb_replace_flag_part_117, tlb_entry_replace_d1_part_77, tlb_entry_replace_d1_part_76);
  const tlb_entry_replace_d1_part_79 = m.cat(
    tlb_entry_replace_d1_part_78.bits(63, 41), tlb_replace_flag_part_119,
    tlb_entry_replace_d1_part_78.bits(39, 0)
  );
  const tlb_entry_replace_d1_part_80 = m.mux(tlb_replace_flag_part_120, tlb_entry_replace_d1_part_79, tlb_entry_replace_d1_part_78);
  const tlb_entry_replace_d1_part_81 = m.cat(
    tlb_entry_replace_d1_part_80.bits(63, 42), tlb_replace_flag_part_122,
    tlb_entry_replace_d1_part_80.bits(40, 0)
  );
  const tlb_entry_replace_d1_part_82 = m.mux(tlb_replace_flag_part_123, tlb_entry_replace_d1_part_81, tlb_entry_replace_d1_part_80);
  const tlb_entry_replace_d1_part_83 = m.cat(
    tlb_entry_replace_d1_part_82.bits(63, 43), tlb_replace_flag_part_125,
    tlb_entry_replace_d1_part_82.bits(41, 0)
  );
  const tlb_entry_replace_d1_part_84 = m.mux(tlb_replace_flag_part_126, tlb_entry_replace_d1_part_83, tlb_entry_replace_d1_part_82);
  const tlb_entry_replace_d1_part_85 = m.cat(
    tlb_entry_replace_d1_part_84.bits(63, 44), tlb_replace_flag_part_128,
    tlb_entry_replace_d1_part_84.bits(42, 0)
  );
  const tlb_entry_replace_d1_part_86 = m.mux(tlb_replace_flag_part_129, tlb_entry_replace_d1_part_85, tlb_entry_replace_d1_part_84);
  const tlb_entry_replace_d1_part_87 = m.cat(
    tlb_entry_replace_d1_part_86.bits(63, 45), tlb_replace_flag_part_131,
    tlb_entry_replace_d1_part_86.bits(43, 0)
  );
  const tlb_entry_replace_d1_part_88 = m.mux(tlb_replace_flag_part_132, tlb_entry_replace_d1_part_87, tlb_entry_replace_d1_part_86);
  const tlb_entry_replace_d1_part_89 = m.cat(
    tlb_entry_replace_d1_part_88.bits(63, 46), tlb_replace_flag_part_134,
    tlb_entry_replace_d1_part_88.bits(44, 0)
  );
  const tlb_entry_replace_d1_part_90 = m.mux(tlb_replace_flag_part_135, tlb_entry_replace_d1_part_89, tlb_entry_replace_d1_part_88);
  const tlb_entry_replace_d1_part_91 = m.cat(
    tlb_entry_replace_d1_part_90.bits(63, 47), tlb_replace_flag_part_137,
    tlb_entry_replace_d1_part_90.bits(45, 0)
  );
  const tlb_entry_replace_d1_part_92 = m.mux(tlb_replace_flag_part_138, tlb_entry_replace_d1_part_91, tlb_entry_replace_d1_part_90);
  const tlb_entry_replace_d1_part_93 = m.cat(
    tlb_entry_replace_d1_part_92.bits(63, 48), tlb_replace_flag_part_140,
    tlb_entry_replace_d1_part_92.bits(46, 0)
  );
  const tlb_entry_replace_d1_part_94 = m.mux(tlb_replace_flag_part_141, tlb_entry_replace_d1_part_93, tlb_entry_replace_d1_part_92);
  const tlb_entry_replace_d1_part_95 = m.cat(
    tlb_entry_replace_d1_part_94.bits(63, 49), tlb_replace_flag_part_143,
    tlb_entry_replace_d1_part_94.bits(47, 0)
  );
  const tlb_entry_replace_d1_part_96 = m.mux(tlb_replace_flag_part_144, tlb_entry_replace_d1_part_95, tlb_entry_replace_d1_part_94);
  const tlb_entry_replace_d1_part_97 = m.cat(
    tlb_entry_replace_d1_part_96.bits(63, 50), tlb_replace_flag_part_146,
    tlb_entry_replace_d1_part_96.bits(48, 0)
  );
  const tlb_entry_replace_d1_part_98 = m.mux(tlb_replace_flag_part_147, tlb_entry_replace_d1_part_97, tlb_entry_replace_d1_part_96);
  const tlb_entry_replace_d1_part_99 = m.cat(
    tlb_entry_replace_d1_part_98.bits(63, 51), tlb_replace_flag_part_149,
    tlb_entry_replace_d1_part_98.bits(49, 0)
  );
  const tlb_entry_replace_d1_part_100 = m.mux(tlb_replace_flag_part_150, tlb_entry_replace_d1_part_99, tlb_entry_replace_d1_part_98);
  const tlb_entry_replace_d1_part_101 = m.cat(
    tlb_entry_replace_d1_part_100.bits(63, 52), tlb_replace_flag_part_152,
    tlb_entry_replace_d1_part_100.bits(50, 0)
  );
  const tlb_entry_replace_d1_part_102 = m.mux(tlb_replace_flag_part_153, tlb_entry_replace_d1_part_101, tlb_entry_replace_d1_part_100);
  const tlb_entry_replace_d1_part_103 = m.cat(
    tlb_entry_replace_d1_part_102.bits(63, 53), tlb_replace_flag_part_155,
    tlb_entry_replace_d1_part_102.bits(51, 0)
  );
  const tlb_entry_replace_d1_part_104 = m.mux(tlb_replace_flag_part_156, tlb_entry_replace_d1_part_103, tlb_entry_replace_d1_part_102);
  const tlb_entry_replace_d1_part_105 = m.cat(
    tlb_entry_replace_d1_part_104.bits(63, 54), tlb_replace_flag_part_158,
    tlb_entry_replace_d1_part_104.bits(52, 0)
  );
  const tlb_entry_replace_d1_part_106 = m.mux(tlb_replace_flag_part_159, tlb_entry_replace_d1_part_105, tlb_entry_replace_d1_part_104);
  const tlb_entry_replace_d1_part_107 = m.cat(
    tlb_entry_replace_d1_part_106.bits(63, 55), tlb_replace_flag_part_161,
    tlb_entry_replace_d1_part_106.bits(53, 0)
  );
  const tlb_entry_replace_d1_part_108 = m.mux(tlb_replace_flag_part_162, tlb_entry_replace_d1_part_107, tlb_entry_replace_d1_part_106);
  const tlb_entry_replace_d1_part_109 = m.cat(
    tlb_entry_replace_d1_part_108.bits(63, 56), tlb_replace_flag_part_164,
    tlb_entry_replace_d1_part_108.bits(54, 0)
  );
  const tlb_entry_replace_d1_part_110 = m.mux(tlb_replace_flag_part_165, tlb_entry_replace_d1_part_109, tlb_entry_replace_d1_part_108);
  const tlb_entry_replace_d1_part_111 = m.cat(
    tlb_entry_replace_d1_part_110.bits(63, 57), tlb_replace_flag_part_167,
    tlb_entry_replace_d1_part_110.bits(55, 0)
  );
  const tlb_entry_replace_d1_part_112 = m.mux(tlb_replace_flag_part_168, tlb_entry_replace_d1_part_111, tlb_entry_replace_d1_part_110);
  const tlb_entry_replace_d1_part_113 = m.cat(
    tlb_entry_replace_d1_part_112.bits(63, 58), tlb_replace_flag_part_170,
    tlb_entry_replace_d1_part_112.bits(56, 0)
  );
  const tlb_entry_replace_d1_part_114 = m.mux(tlb_replace_flag_part_171, tlb_entry_replace_d1_part_113, tlb_entry_replace_d1_part_112);
  const tlb_entry_replace_d1_part_115 = m.cat(
    tlb_entry_replace_d1_part_114.bits(63, 59), tlb_replace_flag_part_173,
    tlb_entry_replace_d1_part_114.bits(57, 0)
  );
  const tlb_entry_replace_d1_part_116 = m.mux(tlb_replace_flag_part_174, tlb_entry_replace_d1_part_115, tlb_entry_replace_d1_part_114);
  const tlb_entry_replace_d1_part_117 = m.cat(
    tlb_entry_replace_d1_part_116.bits(63, 60), tlb_replace_flag_part_176,
    tlb_entry_replace_d1_part_116.bits(58, 0)
  );
  const tlb_entry_replace_d1_part_118 = m.mux(tlb_replace_flag_part_177, tlb_entry_replace_d1_part_117, tlb_entry_replace_d1_part_116);
  const tlb_entry_replace_d1_part_119 = m.cat(
    tlb_entry_replace_d1_part_118.bits(63, 61), tlb_replace_flag_part_179,
    tlb_entry_replace_d1_part_118.bits(59, 0)
  );
  const tlb_entry_replace_d1_part_120 = m.mux(tlb_replace_flag_part_180, tlb_entry_replace_d1_part_119, tlb_entry_replace_d1_part_118);
  const tlb_entry_replace_d1_part_121 = m.cat(
    tlb_entry_replace_d1_part_120.bits(63, 62), tlb_replace_flag_part_182,
    tlb_entry_replace_d1_part_120.bits(60, 0)
  );
  const tlb_entry_replace_d1_part_122 = m.mux(tlb_replace_flag_part_183, tlb_entry_replace_d1_part_121, tlb_entry_replace_d1_part_120);
  const tlb_entry_replace_d1_part_123 = m.cat(
    tlb_entry_replace_d1_part_122.bits(63), tlb_replace_flag_part_185,
    tlb_entry_replace_d1_part_122.bits(61, 0)
  );
  const tlb_entry_replace_d1_part_124 = m.mux(tlb_replace_flag_part_186, tlb_entry_replace_d1_part_123, tlb_entry_replace_d1_part_122);
  const tlb_entry_replace_d1_part_125 = m.cat(tlb_replace_flag_part_188, tlb_entry_replace_d1_part_124.bits(62, 0));
  const tlb_entry_replace_d1_part_126 = m.mux(tlb_replace_flag_part_189, tlb_entry_replace_d1_part_125, tlb_entry_replace_d1_part_124);
  const tlb_entry_replace_d1_part_127 = m.mux(tlb_replace_flag_part_189, m.lit(1, 1), tlb_replace_flag_part_187).not();
  m.at(source, 597, () => tlb_entry_replace_d1.connect(m.mux(tlb_entry_replace_d1_part_127, m.cat(m.lit(1, 1), tlb_entry_replace_d1_part_126.bits(62, 0)), tlb_entry_replace_d1_part_126)));
  m.at(source, 627, () => tlb_index_vld_a1.connect(tlb_entry_replace.orR()));
  const tlb_index_a1_part = tlb_entry_replace.bits(1);
  const tlb_index_a1_part_1 = tlb_entry_replace.bits(2);
  const tlb_index_a1_part_2 = m.mux(tlb_index_a1_part_1, m.lit(2, 6), m.mux(tlb_index_a1_part, m.lit(1, 6), m.lit(0, 6)));
  const tlb_index_a1_part_3 = tlb_entry_replace.bits(3);
  const tlb_index_a1_part_4 = tlb_entry_replace.bits(4);
  const tlb_index_a1_part_5 = m.mux(tlb_index_a1_part_4, m.lit(4, 6), m.mux(tlb_index_a1_part_3, m.lit(3, 6), tlb_index_a1_part_2));
  const tlb_index_a1_part_6 = tlb_entry_replace.bits(5);
  const tlb_index_a1_part_7 = tlb_entry_replace.bits(6);
  const tlb_index_a1_part_8 = m.mux(tlb_index_a1_part_7, m.lit(6, 6), m.mux(tlb_index_a1_part_6, m.lit(5, 6), tlb_index_a1_part_5));
  const tlb_index_a1_part_9 = tlb_entry_replace.bits(7);
  const tlb_index_a1_part_10 = tlb_entry_replace.bits(8);
  const tlb_index_a1_part_11 = m.mux(tlb_index_a1_part_10, m.lit(8, 6), m.mux(tlb_index_a1_part_9, m.lit(7, 6), tlb_index_a1_part_8));
  const tlb_index_a1_part_12 = tlb_entry_replace.bits(9);
  const tlb_index_a1_part_13 = tlb_entry_replace.bits(10);
  const tlb_index_a1_part_14 = m.mux(tlb_index_a1_part_13, m.lit(10, 6), m.mux(tlb_index_a1_part_12, m.lit(9, 6), tlb_index_a1_part_11));
  const tlb_index_a1_part_15 = tlb_entry_replace.bits(11);
  const tlb_index_a1_part_16 = tlb_entry_replace.bits(12);
  const tlb_index_a1_part_17 = m.mux(tlb_index_a1_part_16, m.lit(12, 6), m.mux(tlb_index_a1_part_15, m.lit(11, 6), tlb_index_a1_part_14));
  const tlb_index_a1_part_18 = tlb_entry_replace.bits(13);
  const tlb_index_a1_part_19 = tlb_entry_replace.bits(14);
  const tlb_index_a1_part_20 = m.mux(tlb_index_a1_part_19, m.lit(14, 6), m.mux(tlb_index_a1_part_18, m.lit(13, 6), tlb_index_a1_part_17));
  const tlb_index_a1_part_21 = tlb_entry_replace.bits(15);
  const tlb_index_a1_part_22 = tlb_entry_replace.bits(16);
  const tlb_index_a1_part_23 = m.mux(tlb_index_a1_part_22, m.lit(16, 6), m.mux(tlb_index_a1_part_21, m.lit(15, 6), tlb_index_a1_part_20));
  const tlb_index_a1_part_24 = tlb_entry_replace.bits(17);
  const tlb_index_a1_part_25 = tlb_entry_replace.bits(18);
  const tlb_index_a1_part_26 = m.mux(tlb_index_a1_part_25, m.lit(18, 6), m.mux(tlb_index_a1_part_24, m.lit(17, 6), tlb_index_a1_part_23));
  const tlb_index_a1_part_27 = tlb_entry_replace.bits(19);
  const tlb_index_a1_part_28 = tlb_entry_replace.bits(20);
  const tlb_index_a1_part_29 = m.mux(tlb_index_a1_part_28, m.lit(20, 6), m.mux(tlb_index_a1_part_27, m.lit(19, 6), tlb_index_a1_part_26));
  const tlb_index_a1_part_30 = tlb_entry_replace.bits(21);
  const tlb_index_a1_part_31 = tlb_entry_replace.bits(22);
  const tlb_index_a1_part_32 = m.mux(tlb_index_a1_part_31, m.lit(22, 6), m.mux(tlb_index_a1_part_30, m.lit(21, 6), tlb_index_a1_part_29));
  const tlb_index_a1_part_33 = tlb_entry_replace.bits(23);
  const tlb_index_a1_part_34 = tlb_entry_replace.bits(24);
  const tlb_index_a1_part_35 = m.mux(tlb_index_a1_part_34, m.lit(24, 6), m.mux(tlb_index_a1_part_33, m.lit(23, 6), tlb_index_a1_part_32));
  const tlb_index_a1_part_36 = tlb_entry_replace.bits(25);
  const tlb_index_a1_part_37 = tlb_entry_replace.bits(26);
  const tlb_index_a1_part_38 = m.mux(tlb_index_a1_part_37, m.lit(26, 6), m.mux(tlb_index_a1_part_36, m.lit(25, 6), tlb_index_a1_part_35));
  const tlb_index_a1_part_39 = tlb_entry_replace.bits(27);
  const tlb_index_a1_part_40 = tlb_entry_replace.bits(28);
  const tlb_index_a1_part_41 = m.mux(tlb_index_a1_part_40, m.lit(28, 6), m.mux(tlb_index_a1_part_39, m.lit(27, 6), tlb_index_a1_part_38));
  const tlb_index_a1_part_42 = tlb_entry_replace.bits(29);
  const tlb_index_a1_part_43 = tlb_entry_replace.bits(30);
  const tlb_index_a1_part_44 = m.mux(tlb_index_a1_part_43, m.lit(30, 6), m.mux(tlb_index_a1_part_42, m.lit(29, 6), tlb_index_a1_part_41));
  const tlb_index_a1_part_45 = tlb_entry_replace.bits(31);
  const tlb_index_a1_part_46 = tlb_entry_replace.bits(32);
  const tlb_index_a1_part_47 = m.mux(tlb_index_a1_part_46, m.lit(32, 6), m.mux(tlb_index_a1_part_45, m.lit(31, 6), tlb_index_a1_part_44));
  const tlb_index_a1_part_48 = tlb_entry_replace.bits(33);
  const tlb_index_a1_part_49 = tlb_entry_replace.bits(34);
  const tlb_index_a1_part_50 = m.mux(tlb_index_a1_part_49, m.lit(34, 6), m.mux(tlb_index_a1_part_48, m.lit(33, 6), tlb_index_a1_part_47));
  const tlb_index_a1_part_51 = tlb_entry_replace.bits(35);
  const tlb_index_a1_part_52 = tlb_entry_replace.bits(36);
  const tlb_index_a1_part_53 = m.mux(tlb_index_a1_part_52, m.lit(36, 6), m.mux(tlb_index_a1_part_51, m.lit(35, 6), tlb_index_a1_part_50));
  const tlb_index_a1_part_54 = tlb_entry_replace.bits(37);
  const tlb_index_a1_part_55 = tlb_entry_replace.bits(38);
  const tlb_index_a1_part_56 = m.mux(tlb_index_a1_part_55, m.lit(38, 6), m.mux(tlb_index_a1_part_54, m.lit(37, 6), tlb_index_a1_part_53));
  const tlb_index_a1_part_57 = tlb_entry_replace.bits(39);
  const tlb_index_a1_part_58 = tlb_entry_replace.bits(40);
  const tlb_index_a1_part_59 = m.mux(tlb_index_a1_part_58, m.lit(40, 6), m.mux(tlb_index_a1_part_57, m.lit(39, 6), tlb_index_a1_part_56));
  const tlb_index_a1_part_60 = tlb_entry_replace.bits(41);
  const tlb_index_a1_part_61 = tlb_entry_replace.bits(42);
  const tlb_index_a1_part_62 = m.mux(tlb_index_a1_part_61, m.lit(42, 6), m.mux(tlb_index_a1_part_60, m.lit(41, 6), tlb_index_a1_part_59));
  const tlb_index_a1_part_63 = tlb_entry_replace.bits(43);
  const tlb_index_a1_part_64 = tlb_entry_replace.bits(44);
  const tlb_index_a1_part_65 = m.mux(tlb_index_a1_part_64, m.lit(44, 6), m.mux(tlb_index_a1_part_63, m.lit(43, 6), tlb_index_a1_part_62));
  const tlb_index_a1_part_66 = tlb_entry_replace.bits(45);
  const tlb_index_a1_part_67 = tlb_entry_replace.bits(46);
  const tlb_index_a1_part_68 = m.mux(tlb_index_a1_part_67, m.lit(46, 6), m.mux(tlb_index_a1_part_66, m.lit(45, 6), tlb_index_a1_part_65));
  const tlb_index_a1_part_69 = tlb_entry_replace.bits(47);
  const tlb_index_a1_part_70 = tlb_entry_replace.bits(48);
  const tlb_index_a1_part_71 = m.mux(tlb_index_a1_part_70, m.lit(48, 6), m.mux(tlb_index_a1_part_69, m.lit(47, 6), tlb_index_a1_part_68));
  const tlb_index_a1_part_72 = tlb_entry_replace.bits(49);
  const tlb_index_a1_part_73 = tlb_entry_replace.bits(50);
  const tlb_index_a1_part_74 = m.mux(tlb_index_a1_part_73, m.lit(50, 6), m.mux(tlb_index_a1_part_72, m.lit(49, 6), tlb_index_a1_part_71));
  const tlb_index_a1_part_75 = tlb_entry_replace.bits(51);
  const tlb_index_a1_part_76 = tlb_entry_replace.bits(52);
  const tlb_index_a1_part_77 = m.mux(tlb_index_a1_part_76, m.lit(52, 6), m.mux(tlb_index_a1_part_75, m.lit(51, 6), tlb_index_a1_part_74));
  const tlb_index_a1_part_78 = tlb_entry_replace.bits(53);
  const tlb_index_a1_part_79 = tlb_entry_replace.bits(54);
  const tlb_index_a1_part_80 = m.mux(tlb_index_a1_part_79, m.lit(54, 6), m.mux(tlb_index_a1_part_78, m.lit(53, 6), tlb_index_a1_part_77));
  const tlb_index_a1_part_81 = tlb_entry_replace.bits(55);
  const tlb_index_a1_part_82 = tlb_entry_replace.bits(56);
  const tlb_index_a1_part_83 = m.mux(tlb_index_a1_part_82, m.lit(56, 6), m.mux(tlb_index_a1_part_81, m.lit(55, 6), tlb_index_a1_part_80));
  const tlb_index_a1_part_84 = tlb_entry_replace.bits(57);
  const tlb_index_a1_part_85 = tlb_entry_replace.bits(58);
  const tlb_index_a1_part_86 = m.mux(tlb_index_a1_part_85, m.lit(58, 6), m.mux(tlb_index_a1_part_84, m.lit(57, 6), tlb_index_a1_part_83));
  const tlb_index_a1_part_87 = tlb_entry_replace.bits(59);
  const tlb_index_a1_part_88 = tlb_entry_replace.bits(60);
  const tlb_index_a1_part_89 = m.mux(tlb_index_a1_part_88, m.lit(60, 6), m.mux(tlb_index_a1_part_87, m.lit(59, 6), tlb_index_a1_part_86));
  const tlb_index_a1_part_90 = tlb_entry_replace.bits(61);
  const tlb_index_a1_part_91 = tlb_entry_replace.bits(62);
  const tlb_index_a1_part_92 = m.mux(tlb_index_a1_part_91, m.lit(62, 6), m.mux(tlb_index_a1_part_90, m.lit(61, 6), tlb_index_a1_part_89));
  const tlb_index_a1_part_93 = tlb_entry_replace.bits(63);
  m.at(source, 630, () => tlb_index_a1.connect(m.mux(tlb_index_a1_part_93, m.lit(63, 6), tlb_index_a1_part_92)));
  tlb_cam_data_53_13.connect(m.mux(tlb_demap, tlb_demap_key, m.cat(tlb_cam_key_masked, tlb_cam_key.bits(24, 0))));
  m.at(source, 330, () => tlb_cam_data.connect(m.cat(tlb_cam_data_53_13, tlb_ctxt)));
  pgnum_m_2_0.connect(vrtl_pgnum_m.bits(2, 0));
  const pgnum_m_5_3_part = bypass_d.not();
  pgnum_m_5_3.connect(m.mux(rd_tte_data.bits(12).not().and(pgnum_m_5_3_part), phy_pgnum_m.bits(2, 0), vrtl_pgnum_m.bits(5, 3)));
  pgnum_m_11_6.connect(m.mux(rd_tte_data.bits(16).not().and(pgnum_m_5_3_part), phy_pgnum_m.bits(8, 3), vrtl_pgnum_m.bits(11, 6)));
  pgnum_m_17_12.connect(m.mux(rd_tte_data.bits(23).not().and(pgnum_m_5_3_part), phy_pgnum_m.bits(14, 9), vrtl_pgnum_m.bits(17, 12)));
  pgnum_m_29_18.connect(m.mux(pgnum_m_5_3_part, phy_pgnum_m.bits(26, 15), vrtl_pgnum_m.bits(29, 18)));
  m.at(source, 494, () => pgnum_m.connect(m.cat(pgnum_m_29_18, pgnum_m_17_12, pgnum_m_11_6, pgnum_m_5_3, pgnum_m_2_0)));
  cache_way_hit_0_0.connect(cache_ptag_w0_g.eq(pgnum_g).and(cache_set_vld_g.bits(0)).and(cam_hit_any_or_bypass));
  cache_way_hit_1_1.connect(cache_ptag_w1_g.eq(pgnum_g).and(cache_set_vld_g.bits(1)).and(cam_hit_any_or_bypass));
  cache_way_hit_2_2.connect(cache_ptag_w2_g.eq(pgnum_g).and(cache_set_vld_g.bits(2)).and(cam_hit_any_or_bypass));
  cache_way_hit_3_3.connect(cache_ptag_w3_g.eq(pgnum_g).and(cache_set_vld_g.bits(3)).and(cam_hit_any_or_bypass));
  m.at(source, 526, () => cache_way_hit.connect(m.cat(cache_way_hit_3_3, cache_way_hit_2_2, cache_way_hit_1_1, cache_way_hit_0_0)));
  so.connect(m.lit(0, 1));

  const clk_clock = clk.asClock();
  const cam_hit_any_or_bypass_reg = m.reg("cam_hit_any_or_bypass_reg", 1, { clock: clk_clock });
  m.dontTouch(cam_hit_any_or_bypass_reg);
  cam_hit_any_or_bypass.connect(cam_hit_any_or_bypass_reg);
  m.at(source, 305, () => cam_hit_any_or_bypass_reg.connect(cam_hit_any.or(bypass)));

  const clk_clock_1 = clk.asClock();
  const cam_pid_reg = m.reg("cam_pid_reg", 3, { clock: clk_clock_1 });
  m.dontTouch(cam_pid_reg);
  cam_pid.connect(cam_pid_reg);
  m.at(source, 341, () => cam_pid_reg.connect(m.mux(hold, cam_pid, tlb_cam_pid)));
  const cam_vld_tmp_reg = m.reg("cam_vld_tmp_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(cam_vld_tmp_reg);
  cam_vld_tmp.connect(cam_vld_tmp_reg);
  m.at(source, 341, () => cam_vld_tmp_reg.connect(m.mux(hold, cam_vld_tmp, tlb_cam_vld)));
  const cam_data_reg = m.reg("cam_data_reg", 54, { clock: clk_clock_1 });
  m.dontTouch(cam_data_reg);
  cam_data.connect(cam_data_reg);
  m.at(source, 341, () => cam_data_reg.connect(m.mux(hold, cam_data, tlb_cam_data)));
  const demap_other_tmp_reg = m.reg("demap_other_tmp_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(demap_other_tmp_reg);
  demap_other_tmp.connect(demap_other_tmp_reg);
  m.at(source, 341, () => demap_other_tmp_reg.connect(m.mux(hold, demap_other_tmp, tlb_demap)));
  const demap_auto_reg = m.reg("demap_auto_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(demap_auto_reg);
  demap_auto.connect(demap_auto_reg);
  m.at(source, 341, () => demap_auto_reg.connect(m.mux(hold, demap_auto, tlb_demap_auto)));
  const demap_all_reg = m.reg("demap_all_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(demap_all_reg);
  demap_all.connect(demap_all_reg);
  m.at(source, 341, () => demap_all_reg.connect(m.mux(hold, demap_all, tlb_demap_all)));
  const wr_vld_tmp_reg = m.reg("wr_vld_tmp_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(wr_vld_tmp_reg);
  wr_vld_tmp.connect(wr_vld_tmp_reg);
  m.at(source, 341, () => wr_vld_tmp_reg.connect(m.mux(hold, wr_vld_tmp, tlb_wr_vld)));
  const rd_tag_reg = m.reg("rd_tag_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(rd_tag_reg);
  rd_tag.connect(rd_tag_reg);
  m.at(source, 341, () => rd_tag_reg.connect(m.mux(hold, rd_tag, tlb_rd_tag_vld)));
  const rd_data_reg = m.reg("rd_data_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(rd_data_reg);
  rd_data.connect(rd_data_reg);
  m.at(source, 341, () => rd_data_reg.connect(m.mux(hold, rd_data, tlb_rd_data_vld)));
  const rw_index_vld_reg = m.reg("rw_index_vld_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(rw_index_vld_reg);
  rw_index_vld.connect(rw_index_vld_reg);
  m.at(source, 341, () => rw_index_vld_reg.connect(m.mux(hold, rw_index_vld, tlb_rw_index_vld)));
  const rw_index_reg = m.reg("rw_index_reg", 6, { clock: clk_clock_1 });
  m.dontTouch(rw_index_reg);
  rw_index.connect(rw_index_reg);
  m.at(source, 341, () => rw_index_reg.connect(m.mux(hold, rw_index, tlb_rw_index)));

  const clk_clock_2 = clk.asClock();
  const rst_tri_en_hi_reg = m.reg("rst_tri_en_hi_reg", 1, { clock: clk_clock_2 });
  m.dontTouch(rst_tri_en_hi_reg);
  rst_tri_en_hi.connect(rst_tri_en_hi_reg);
  m.at(source, 376, () => rst_tri_en_hi_reg.connect(rst_tri_en));

  const clk_n_clock = clk_n.asClock();
  const rst_tri_en_lo_reg = m.reg("rst_tri_en_lo_reg", 1, { clock: clk_n_clock });
  m.dontTouch(rst_tri_en_lo_reg);
  rst_tri_en_lo.connect(rst_tri_en_lo_reg);
  m.at(source, 377, () => rst_tri_en_lo_reg.connect(rst_tri_en));

  const clk_n_clock_1 = clk_n.asClock();
  const ademap_hit_reg = m.reg("ademap_hit_reg", 64, { clock: clk_n_clock_1 });
  m.dontTouch(ademap_hit_reg);
  ademap_hit.connect(ademap_hit_reg);
  const ademap_hit_part = mismatch.bits(0).not().and(demap_other).and(tlb_entry_vld.bits(0));
  const ademap_hit_part_1 = demap_auto.and(demap_other);
  const ademap_hit_part_2 = m.mux(ademap_hit_part_1, m.cat(ademap_hit.bits(63, 1), ademap_hit_part), ademap_hit);
  const ademap_hit_part_3 = mismatch.bits(1).not().and(demap_other).and(tlb_entry_vld.bits(1));
  const ademap_hit_part_4 = m.cat(ademap_hit_part_2.bits(63, 2), ademap_hit_part_3, ademap_hit_part_2.bits(0));
  const ademap_hit_part_5 = m.mux(ademap_hit_part_1, ademap_hit_part_4, ademap_hit_part_2);
  const ademap_hit_part_6 = mismatch.bits(2).not().and(demap_other).and(tlb_entry_vld.bits(2));
  const ademap_hit_part_7 = m.cat(ademap_hit_part_5.bits(63, 3), ademap_hit_part_6, ademap_hit_part_5.bits(1, 0));
  const ademap_hit_part_8 = m.mux(ademap_hit_part_1, ademap_hit_part_7, ademap_hit_part_5);
  const ademap_hit_part_9 = mismatch.bits(3).not().and(demap_other).and(tlb_entry_vld.bits(3));
  const ademap_hit_part_10 = m.cat(ademap_hit_part_8.bits(63, 4), ademap_hit_part_9, ademap_hit_part_8.bits(2, 0));
  const ademap_hit_part_11 = m.mux(ademap_hit_part_1, ademap_hit_part_10, ademap_hit_part_8);
  const ademap_hit_part_12 = mismatch.bits(4).not().and(demap_other).and(tlb_entry_vld.bits(4));
  const ademap_hit_part_13 = m.cat(ademap_hit_part_11.bits(63, 5), ademap_hit_part_12, ademap_hit_part_11.bits(3, 0));
  const ademap_hit_part_14 = m.mux(ademap_hit_part_1, ademap_hit_part_13, ademap_hit_part_11);
  const ademap_hit_part_15 = mismatch.bits(5).not().and(demap_other).and(tlb_entry_vld.bits(5));
  const ademap_hit_part_16 = m.cat(ademap_hit_part_14.bits(63, 6), ademap_hit_part_15, ademap_hit_part_14.bits(4, 0));
  const ademap_hit_part_17 = m.mux(ademap_hit_part_1, ademap_hit_part_16, ademap_hit_part_14);
  const ademap_hit_part_18 = mismatch.bits(6).not().and(demap_other).and(tlb_entry_vld.bits(6));
  const ademap_hit_part_19 = m.cat(ademap_hit_part_17.bits(63, 7), ademap_hit_part_18, ademap_hit_part_17.bits(5, 0));
  const ademap_hit_part_20 = m.mux(ademap_hit_part_1, ademap_hit_part_19, ademap_hit_part_17);
  const ademap_hit_part_21 = mismatch.bits(7).not().and(demap_other).and(tlb_entry_vld.bits(7));
  const ademap_hit_part_22 = m.cat(ademap_hit_part_20.bits(63, 8), ademap_hit_part_21, ademap_hit_part_20.bits(6, 0));
  const ademap_hit_part_23 = m.mux(ademap_hit_part_1, ademap_hit_part_22, ademap_hit_part_20);
  const ademap_hit_part_24 = mismatch.bits(8).not().and(demap_other).and(tlb_entry_vld.bits(8));
  const ademap_hit_part_25 = m.cat(ademap_hit_part_23.bits(63, 9), ademap_hit_part_24, ademap_hit_part_23.bits(7, 0));
  const ademap_hit_part_26 = m.mux(ademap_hit_part_1, ademap_hit_part_25, ademap_hit_part_23);
  const ademap_hit_part_27 = mismatch.bits(9).not().and(demap_other).and(tlb_entry_vld.bits(9));
  const ademap_hit_part_28 = m.cat(ademap_hit_part_26.bits(63, 10), ademap_hit_part_27, ademap_hit_part_26.bits(8, 0));
  const ademap_hit_part_29 = m.mux(ademap_hit_part_1, ademap_hit_part_28, ademap_hit_part_26);
  const ademap_hit_part_30 = mismatch.bits(10).not().and(demap_other).and(tlb_entry_vld.bits(10));
  const ademap_hit_part_31 = m.cat(ademap_hit_part_29.bits(63, 11), ademap_hit_part_30, ademap_hit_part_29.bits(9, 0));
  const ademap_hit_part_32 = m.mux(ademap_hit_part_1, ademap_hit_part_31, ademap_hit_part_29);
  const ademap_hit_part_33 = mismatch.bits(11).not().and(demap_other).and(tlb_entry_vld.bits(11));
  const ademap_hit_part_34 = m.cat(ademap_hit_part_32.bits(63, 12), ademap_hit_part_33, ademap_hit_part_32.bits(10, 0));
  const ademap_hit_part_35 = m.mux(ademap_hit_part_1, ademap_hit_part_34, ademap_hit_part_32);
  const ademap_hit_part_36 = mismatch.bits(12).not().and(demap_other).and(tlb_entry_vld.bits(12));
  const ademap_hit_part_37 = m.cat(ademap_hit_part_35.bits(63, 13), ademap_hit_part_36, ademap_hit_part_35.bits(11, 0));
  const ademap_hit_part_38 = m.mux(ademap_hit_part_1, ademap_hit_part_37, ademap_hit_part_35);
  const ademap_hit_part_39 = mismatch.bits(13).not().and(demap_other).and(tlb_entry_vld.bits(13));
  const ademap_hit_part_40 = m.cat(ademap_hit_part_38.bits(63, 14), ademap_hit_part_39, ademap_hit_part_38.bits(12, 0));
  const ademap_hit_part_41 = m.mux(ademap_hit_part_1, ademap_hit_part_40, ademap_hit_part_38);
  const ademap_hit_part_42 = mismatch.bits(14).not().and(demap_other).and(tlb_entry_vld.bits(14));
  const ademap_hit_part_43 = m.cat(ademap_hit_part_41.bits(63, 15), ademap_hit_part_42, ademap_hit_part_41.bits(13, 0));
  const ademap_hit_part_44 = m.mux(ademap_hit_part_1, ademap_hit_part_43, ademap_hit_part_41);
  const ademap_hit_part_45 = mismatch.bits(15).not().and(demap_other).and(tlb_entry_vld.bits(15));
  const ademap_hit_part_46 = m.cat(ademap_hit_part_44.bits(63, 16), ademap_hit_part_45, ademap_hit_part_44.bits(14, 0));
  const ademap_hit_part_47 = m.mux(ademap_hit_part_1, ademap_hit_part_46, ademap_hit_part_44);
  const ademap_hit_part_48 = mismatch.bits(16).not().and(demap_other).and(tlb_entry_vld.bits(16));
  const ademap_hit_part_49 = m.cat(ademap_hit_part_47.bits(63, 17), ademap_hit_part_48, ademap_hit_part_47.bits(15, 0));
  const ademap_hit_part_50 = m.mux(ademap_hit_part_1, ademap_hit_part_49, ademap_hit_part_47);
  const ademap_hit_part_51 = mismatch.bits(17).not().and(demap_other).and(tlb_entry_vld.bits(17));
  const ademap_hit_part_52 = m.cat(ademap_hit_part_50.bits(63, 18), ademap_hit_part_51, ademap_hit_part_50.bits(16, 0));
  const ademap_hit_part_53 = m.mux(ademap_hit_part_1, ademap_hit_part_52, ademap_hit_part_50);
  const ademap_hit_part_54 = mismatch.bits(18).not().and(demap_other).and(tlb_entry_vld.bits(18));
  const ademap_hit_part_55 = m.cat(ademap_hit_part_53.bits(63, 19), ademap_hit_part_54, ademap_hit_part_53.bits(17, 0));
  const ademap_hit_part_56 = m.mux(ademap_hit_part_1, ademap_hit_part_55, ademap_hit_part_53);
  const ademap_hit_part_57 = mismatch.bits(19).not().and(demap_other).and(tlb_entry_vld.bits(19));
  const ademap_hit_part_58 = m.cat(ademap_hit_part_56.bits(63, 20), ademap_hit_part_57, ademap_hit_part_56.bits(18, 0));
  const ademap_hit_part_59 = m.mux(ademap_hit_part_1, ademap_hit_part_58, ademap_hit_part_56);
  const ademap_hit_part_60 = mismatch.bits(20).not().and(demap_other).and(tlb_entry_vld.bits(20));
  const ademap_hit_part_61 = m.cat(ademap_hit_part_59.bits(63, 21), ademap_hit_part_60, ademap_hit_part_59.bits(19, 0));
  const ademap_hit_part_62 = m.mux(ademap_hit_part_1, ademap_hit_part_61, ademap_hit_part_59);
  const ademap_hit_part_63 = mismatch.bits(21).not().and(demap_other).and(tlb_entry_vld.bits(21));
  const ademap_hit_part_64 = m.cat(ademap_hit_part_62.bits(63, 22), ademap_hit_part_63, ademap_hit_part_62.bits(20, 0));
  const ademap_hit_part_65 = m.mux(ademap_hit_part_1, ademap_hit_part_64, ademap_hit_part_62);
  const ademap_hit_part_66 = mismatch.bits(22).not().and(demap_other).and(tlb_entry_vld.bits(22));
  const ademap_hit_part_67 = m.cat(ademap_hit_part_65.bits(63, 23), ademap_hit_part_66, ademap_hit_part_65.bits(21, 0));
  const ademap_hit_part_68 = m.mux(ademap_hit_part_1, ademap_hit_part_67, ademap_hit_part_65);
  const ademap_hit_part_69 = mismatch.bits(23).not().and(demap_other).and(tlb_entry_vld.bits(23));
  const ademap_hit_part_70 = m.cat(ademap_hit_part_68.bits(63, 24), ademap_hit_part_69, ademap_hit_part_68.bits(22, 0));
  const ademap_hit_part_71 = m.mux(ademap_hit_part_1, ademap_hit_part_70, ademap_hit_part_68);
  const ademap_hit_part_72 = mismatch.bits(24).not().and(demap_other).and(tlb_entry_vld.bits(24));
  const ademap_hit_part_73 = m.cat(ademap_hit_part_71.bits(63, 25), ademap_hit_part_72, ademap_hit_part_71.bits(23, 0));
  const ademap_hit_part_74 = m.mux(ademap_hit_part_1, ademap_hit_part_73, ademap_hit_part_71);
  const ademap_hit_part_75 = mismatch.bits(25).not().and(demap_other).and(tlb_entry_vld.bits(25));
  const ademap_hit_part_76 = m.cat(ademap_hit_part_74.bits(63, 26), ademap_hit_part_75, ademap_hit_part_74.bits(24, 0));
  const ademap_hit_part_77 = m.mux(ademap_hit_part_1, ademap_hit_part_76, ademap_hit_part_74);
  const ademap_hit_part_78 = mismatch.bits(26).not().and(demap_other).and(tlb_entry_vld.bits(26));
  const ademap_hit_part_79 = m.cat(ademap_hit_part_77.bits(63, 27), ademap_hit_part_78, ademap_hit_part_77.bits(25, 0));
  const ademap_hit_part_80 = m.mux(ademap_hit_part_1, ademap_hit_part_79, ademap_hit_part_77);
  const ademap_hit_part_81 = mismatch.bits(27).not().and(demap_other).and(tlb_entry_vld.bits(27));
  const ademap_hit_part_82 = m.cat(ademap_hit_part_80.bits(63, 28), ademap_hit_part_81, ademap_hit_part_80.bits(26, 0));
  const ademap_hit_part_83 = m.mux(ademap_hit_part_1, ademap_hit_part_82, ademap_hit_part_80);
  const ademap_hit_part_84 = mismatch.bits(28).not().and(demap_other).and(tlb_entry_vld.bits(28));
  const ademap_hit_part_85 = m.cat(ademap_hit_part_83.bits(63, 29), ademap_hit_part_84, ademap_hit_part_83.bits(27, 0));
  const ademap_hit_part_86 = m.mux(ademap_hit_part_1, ademap_hit_part_85, ademap_hit_part_83);
  const ademap_hit_part_87 = mismatch.bits(29).not().and(demap_other).and(tlb_entry_vld.bits(29));
  const ademap_hit_part_88 = m.cat(ademap_hit_part_86.bits(63, 30), ademap_hit_part_87, ademap_hit_part_86.bits(28, 0));
  const ademap_hit_part_89 = m.mux(ademap_hit_part_1, ademap_hit_part_88, ademap_hit_part_86);
  const ademap_hit_part_90 = mismatch.bits(30).not().and(demap_other).and(tlb_entry_vld.bits(30));
  const ademap_hit_part_91 = m.cat(ademap_hit_part_89.bits(63, 31), ademap_hit_part_90, ademap_hit_part_89.bits(29, 0));
  const ademap_hit_part_92 = m.mux(ademap_hit_part_1, ademap_hit_part_91, ademap_hit_part_89);
  const ademap_hit_part_93 = mismatch.bits(31).not().and(demap_other).and(tlb_entry_vld.bits(31));
  const ademap_hit_part_94 = m.cat(ademap_hit_part_92.bits(63, 32), ademap_hit_part_93, ademap_hit_part_92.bits(30, 0));
  const ademap_hit_part_95 = m.mux(ademap_hit_part_1, ademap_hit_part_94, ademap_hit_part_92);
  const ademap_hit_part_96 = mismatch.bits(32).not().and(demap_other).and(tlb_entry_vld.bits(32));
  const ademap_hit_part_97 = m.cat(ademap_hit_part_95.bits(63, 33), ademap_hit_part_96, ademap_hit_part_95.bits(31, 0));
  const ademap_hit_part_98 = m.mux(ademap_hit_part_1, ademap_hit_part_97, ademap_hit_part_95);
  const ademap_hit_part_99 = mismatch.bits(33).not().and(demap_other).and(tlb_entry_vld.bits(33));
  const ademap_hit_part_100 = m.cat(ademap_hit_part_98.bits(63, 34), ademap_hit_part_99, ademap_hit_part_98.bits(32, 0));
  const ademap_hit_part_101 = m.mux(ademap_hit_part_1, ademap_hit_part_100, ademap_hit_part_98);
  const ademap_hit_part_102 = mismatch.bits(34).not().and(demap_other).and(tlb_entry_vld.bits(34));
  const ademap_hit_part_103 = m.cat(
    ademap_hit_part_101.bits(63, 35), ademap_hit_part_102, ademap_hit_part_101.bits(33, 0)
  );
  const ademap_hit_part_104 = m.mux(ademap_hit_part_1, ademap_hit_part_103, ademap_hit_part_101);
  const ademap_hit_part_105 = mismatch.bits(35).not().and(demap_other).and(tlb_entry_vld.bits(35));
  const ademap_hit_part_106 = m.cat(
    ademap_hit_part_104.bits(63, 36), ademap_hit_part_105, ademap_hit_part_104.bits(34, 0)
  );
  const ademap_hit_part_107 = m.mux(ademap_hit_part_1, ademap_hit_part_106, ademap_hit_part_104);
  const ademap_hit_part_108 = mismatch.bits(36).not().and(demap_other).and(tlb_entry_vld.bits(36));
  const ademap_hit_part_109 = m.cat(
    ademap_hit_part_107.bits(63, 37), ademap_hit_part_108, ademap_hit_part_107.bits(35, 0)
  );
  const ademap_hit_part_110 = m.mux(ademap_hit_part_1, ademap_hit_part_109, ademap_hit_part_107);
  const ademap_hit_part_111 = mismatch.bits(37).not().and(demap_other).and(tlb_entry_vld.bits(37));
  const ademap_hit_part_112 = m.cat(
    ademap_hit_part_110.bits(63, 38), ademap_hit_part_111, ademap_hit_part_110.bits(36, 0)
  );
  const ademap_hit_part_113 = m.mux(ademap_hit_part_1, ademap_hit_part_112, ademap_hit_part_110);
  const ademap_hit_part_114 = mismatch.bits(38).not().and(demap_other).and(tlb_entry_vld.bits(38));
  const ademap_hit_part_115 = m.cat(
    ademap_hit_part_113.bits(63, 39), ademap_hit_part_114, ademap_hit_part_113.bits(37, 0)
  );
  const ademap_hit_part_116 = m.mux(ademap_hit_part_1, ademap_hit_part_115, ademap_hit_part_113);
  const ademap_hit_part_117 = mismatch.bits(39).not().and(demap_other).and(tlb_entry_vld.bits(39));
  const ademap_hit_part_118 = m.cat(
    ademap_hit_part_116.bits(63, 40), ademap_hit_part_117, ademap_hit_part_116.bits(38, 0)
  );
  const ademap_hit_part_119 = m.mux(ademap_hit_part_1, ademap_hit_part_118, ademap_hit_part_116);
  const ademap_hit_part_120 = mismatch.bits(40).not().and(demap_other).and(tlb_entry_vld.bits(40));
  const ademap_hit_part_121 = m.cat(
    ademap_hit_part_119.bits(63, 41), ademap_hit_part_120, ademap_hit_part_119.bits(39, 0)
  );
  const ademap_hit_part_122 = m.mux(ademap_hit_part_1, ademap_hit_part_121, ademap_hit_part_119);
  const ademap_hit_part_123 = mismatch.bits(41).not().and(demap_other).and(tlb_entry_vld.bits(41));
  const ademap_hit_part_124 = m.cat(
    ademap_hit_part_122.bits(63, 42), ademap_hit_part_123, ademap_hit_part_122.bits(40, 0)
  );
  const ademap_hit_part_125 = m.mux(ademap_hit_part_1, ademap_hit_part_124, ademap_hit_part_122);
  const ademap_hit_part_126 = mismatch.bits(42).not().and(demap_other).and(tlb_entry_vld.bits(42));
  const ademap_hit_part_127 = m.cat(
    ademap_hit_part_125.bits(63, 43), ademap_hit_part_126, ademap_hit_part_125.bits(41, 0)
  );
  const ademap_hit_part_128 = m.mux(ademap_hit_part_1, ademap_hit_part_127, ademap_hit_part_125);
  const ademap_hit_part_129 = mismatch.bits(43).not().and(demap_other).and(tlb_entry_vld.bits(43));
  const ademap_hit_part_130 = m.cat(
    ademap_hit_part_128.bits(63, 44), ademap_hit_part_129, ademap_hit_part_128.bits(42, 0)
  );
  const ademap_hit_part_131 = m.mux(ademap_hit_part_1, ademap_hit_part_130, ademap_hit_part_128);
  const ademap_hit_part_132 = mismatch.bits(44).not().and(demap_other).and(tlb_entry_vld.bits(44));
  const ademap_hit_part_133 = m.cat(
    ademap_hit_part_131.bits(63, 45), ademap_hit_part_132, ademap_hit_part_131.bits(43, 0)
  );
  const ademap_hit_part_134 = m.mux(ademap_hit_part_1, ademap_hit_part_133, ademap_hit_part_131);
  const ademap_hit_part_135 = mismatch.bits(45).not().and(demap_other).and(tlb_entry_vld.bits(45));
  const ademap_hit_part_136 = m.cat(
    ademap_hit_part_134.bits(63, 46), ademap_hit_part_135, ademap_hit_part_134.bits(44, 0)
  );
  const ademap_hit_part_137 = m.mux(ademap_hit_part_1, ademap_hit_part_136, ademap_hit_part_134);
  const ademap_hit_part_138 = mismatch.bits(46).not().and(demap_other).and(tlb_entry_vld.bits(46));
  const ademap_hit_part_139 = m.cat(
    ademap_hit_part_137.bits(63, 47), ademap_hit_part_138, ademap_hit_part_137.bits(45, 0)
  );
  const ademap_hit_part_140 = m.mux(ademap_hit_part_1, ademap_hit_part_139, ademap_hit_part_137);
  const ademap_hit_part_141 = mismatch.bits(47).not().and(demap_other).and(tlb_entry_vld.bits(47));
  const ademap_hit_part_142 = m.cat(
    ademap_hit_part_140.bits(63, 48), ademap_hit_part_141, ademap_hit_part_140.bits(46, 0)
  );
  const ademap_hit_part_143 = m.mux(ademap_hit_part_1, ademap_hit_part_142, ademap_hit_part_140);
  const ademap_hit_part_144 = mismatch.bits(48).not().and(demap_other).and(tlb_entry_vld.bits(48));
  const ademap_hit_part_145 = m.cat(
    ademap_hit_part_143.bits(63, 49), ademap_hit_part_144, ademap_hit_part_143.bits(47, 0)
  );
  const ademap_hit_part_146 = m.mux(ademap_hit_part_1, ademap_hit_part_145, ademap_hit_part_143);
  const ademap_hit_part_147 = mismatch.bits(49).not().and(demap_other).and(tlb_entry_vld.bits(49));
  const ademap_hit_part_148 = m.cat(
    ademap_hit_part_146.bits(63, 50), ademap_hit_part_147, ademap_hit_part_146.bits(48, 0)
  );
  const ademap_hit_part_149 = m.mux(ademap_hit_part_1, ademap_hit_part_148, ademap_hit_part_146);
  const ademap_hit_part_150 = mismatch.bits(50).not().and(demap_other).and(tlb_entry_vld.bits(50));
  const ademap_hit_part_151 = m.cat(
    ademap_hit_part_149.bits(63, 51), ademap_hit_part_150, ademap_hit_part_149.bits(49, 0)
  );
  const ademap_hit_part_152 = m.mux(ademap_hit_part_1, ademap_hit_part_151, ademap_hit_part_149);
  const ademap_hit_part_153 = mismatch.bits(51).not().and(demap_other).and(tlb_entry_vld.bits(51));
  const ademap_hit_part_154 = m.cat(
    ademap_hit_part_152.bits(63, 52), ademap_hit_part_153, ademap_hit_part_152.bits(50, 0)
  );
  const ademap_hit_part_155 = m.mux(ademap_hit_part_1, ademap_hit_part_154, ademap_hit_part_152);
  const ademap_hit_part_156 = mismatch.bits(52).not().and(demap_other).and(tlb_entry_vld.bits(52));
  const ademap_hit_part_157 = m.cat(
    ademap_hit_part_155.bits(63, 53), ademap_hit_part_156, ademap_hit_part_155.bits(51, 0)
  );
  const ademap_hit_part_158 = m.mux(ademap_hit_part_1, ademap_hit_part_157, ademap_hit_part_155);
  const ademap_hit_part_159 = mismatch.bits(53).not().and(demap_other).and(tlb_entry_vld.bits(53));
  const ademap_hit_part_160 = m.cat(
    ademap_hit_part_158.bits(63, 54), ademap_hit_part_159, ademap_hit_part_158.bits(52, 0)
  );
  const ademap_hit_part_161 = m.mux(ademap_hit_part_1, ademap_hit_part_160, ademap_hit_part_158);
  const ademap_hit_part_162 = mismatch.bits(54).not().and(demap_other).and(tlb_entry_vld.bits(54));
  const ademap_hit_part_163 = m.cat(
    ademap_hit_part_161.bits(63, 55), ademap_hit_part_162, ademap_hit_part_161.bits(53, 0)
  );
  const ademap_hit_part_164 = m.mux(ademap_hit_part_1, ademap_hit_part_163, ademap_hit_part_161);
  const ademap_hit_part_165 = mismatch.bits(55).not().and(demap_other).and(tlb_entry_vld.bits(55));
  const ademap_hit_part_166 = m.cat(
    ademap_hit_part_164.bits(63, 56), ademap_hit_part_165, ademap_hit_part_164.bits(54, 0)
  );
  const ademap_hit_part_167 = m.mux(ademap_hit_part_1, ademap_hit_part_166, ademap_hit_part_164);
  const ademap_hit_part_168 = mismatch.bits(56).not().and(demap_other).and(tlb_entry_vld.bits(56));
  const ademap_hit_part_169 = m.cat(
    ademap_hit_part_167.bits(63, 57), ademap_hit_part_168, ademap_hit_part_167.bits(55, 0)
  );
  const ademap_hit_part_170 = m.mux(ademap_hit_part_1, ademap_hit_part_169, ademap_hit_part_167);
  const ademap_hit_part_171 = mismatch.bits(57).not().and(demap_other).and(tlb_entry_vld.bits(57));
  const ademap_hit_part_172 = m.cat(
    ademap_hit_part_170.bits(63, 58), ademap_hit_part_171, ademap_hit_part_170.bits(56, 0)
  );
  const ademap_hit_part_173 = m.mux(ademap_hit_part_1, ademap_hit_part_172, ademap_hit_part_170);
  const ademap_hit_part_174 = mismatch.bits(58).not().and(demap_other).and(tlb_entry_vld.bits(58));
  const ademap_hit_part_175 = m.cat(
    ademap_hit_part_173.bits(63, 59), ademap_hit_part_174, ademap_hit_part_173.bits(57, 0)
  );
  const ademap_hit_part_176 = m.mux(ademap_hit_part_1, ademap_hit_part_175, ademap_hit_part_173);
  const ademap_hit_part_177 = mismatch.bits(59).not().and(demap_other).and(tlb_entry_vld.bits(59));
  const ademap_hit_part_178 = m.cat(
    ademap_hit_part_176.bits(63, 60), ademap_hit_part_177, ademap_hit_part_176.bits(58, 0)
  );
  const ademap_hit_part_179 = m.mux(ademap_hit_part_1, ademap_hit_part_178, ademap_hit_part_176);
  const ademap_hit_part_180 = mismatch.bits(60).not().and(demap_other).and(tlb_entry_vld.bits(60));
  const ademap_hit_part_181 = m.cat(
    ademap_hit_part_179.bits(63, 61), ademap_hit_part_180, ademap_hit_part_179.bits(59, 0)
  );
  const ademap_hit_part_182 = m.mux(ademap_hit_part_1, ademap_hit_part_181, ademap_hit_part_179);
  const ademap_hit_part_183 = mismatch.bits(61).not().and(demap_other).and(tlb_entry_vld.bits(61));
  const ademap_hit_part_184 = m.cat(
    ademap_hit_part_182.bits(63, 62), ademap_hit_part_183, ademap_hit_part_182.bits(60, 0)
  );
  const ademap_hit_part_185 = m.mux(ademap_hit_part_1, ademap_hit_part_184, ademap_hit_part_182);
  const ademap_hit_part_186 = mismatch.bits(62).not().and(demap_other).and(tlb_entry_vld.bits(62));
  const ademap_hit_part_187 = m.cat(ademap_hit_part_185.bits(63), ademap_hit_part_186, ademap_hit_part_185.bits(61, 0));
  const ademap_hit_part_188 = m.mux(ademap_hit_part_1, ademap_hit_part_187, ademap_hit_part_185);
  const ademap_hit_part_189 = mismatch.bits(63).not().and(demap_other).and(tlb_entry_vld.bits(63));
  m.at(source, 400, () => ademap_hit_reg.connect(m.mux(ademap_hit_part_1, m.cat(ademap_hit_part_189, ademap_hit_part_188.bits(62, 0)), ademap_hit_part_188)));

  const clk_n_clock_2 = clk_n.asClock();
  const tlb_entry_vld_reg = m.reg("tlb_entry_vld_reg", 64, { clock: clk_n_clock_2 });
  m.dontTouch(tlb_entry_vld_reg);
  tlb_entry_vld.connect(tlb_entry_vld_reg);
  const tlb_entry_vld_part = tlb_entry_vld.bits(63, 1);
  const tlb_entry_vld_part_1 = ademap_hit.bits(0).and(wr_vld);
  const tlb_entry_vld_part_2 = m.mux(tlb_entry_vld_part_1, m.cat(tlb_entry_vld_part, m.lit(0, 1)), tlb_entry_vld);
  const tlb_entry_vld_part_3 = wr_tte_tag.bits(26);
  const tlb_entry_vld_part_4 = rw_disable.not();
  const tlb_entry_vld_part_5 = rw_index_vld.not();
  const tlb_entry_vld_part_6 = rw_index_vld.and(rw_wdline.bits(0)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(0)));
  const tlb_entry_vld_part_7 = tlb_entry_vld_part_6.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_8 = m.mux(tlb_entry_vld_part_7, m.cat(tlb_entry_vld_part, tlb_entry_vld_part_3), tlb_entry_vld_part_2);
  const tlb_entry_vld_part_9 = demap_auto.not();
  const tlb_entry_vld_part_10 = demap_hit.bits(0).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_11 = m.mux(tlb_entry_vld_part_10, m.cat(tlb_entry_vld_part_8.bits(63, 1), m.lit(0, 1)), tlb_entry_vld_part_8);
  const tlb_entry_vld_part_12 = m.mux(async_reset, m.cat(tlb_entry_vld_part_11.bits(63, 1), m.lit(0, 1)), tlb_entry_vld_part_11);
  const tlb_entry_vld_part_13 = tlb_entry_vld_part_12.bits(0);
  const tlb_entry_vld_part_14 = tlb_entry_vld_part_12.bits(63, 2);
  const tlb_entry_vld_part_15 = m.cat(tlb_entry_vld_part_14, m.lit(0, 1), tlb_entry_vld_part_13);
  const tlb_entry_vld_part_16 = ademap_hit.bits(1).and(wr_vld);
  const tlb_entry_vld_part_17 = m.mux(tlb_entry_vld_part_16, tlb_entry_vld_part_15, tlb_entry_vld_part_12);
  const tlb_entry_vld_part_18 = m.cat(tlb_entry_vld_part_14, tlb_entry_vld_part_3, tlb_entry_vld_part_13);
  const tlb_entry_vld_part_19 = rw_index_vld.and(rw_wdline.bits(1)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(1)));
  const tlb_entry_vld_part_20 = tlb_entry_vld_part_19.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_21 = m.mux(tlb_entry_vld_part_20, tlb_entry_vld_part_18, tlb_entry_vld_part_17);
  const tlb_entry_vld_part_22 = m.cat(tlb_entry_vld_part_21.bits(63, 2), m.lit(0, 1), tlb_entry_vld_part_21.bits(0));
  const tlb_entry_vld_part_23 = demap_hit.bits(1).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_24 = m.mux(tlb_entry_vld_part_23, tlb_entry_vld_part_22, tlb_entry_vld_part_21);
  const tlb_entry_vld_part_25 = m.cat(tlb_entry_vld_part_24.bits(63, 2), m.lit(0, 1), tlb_entry_vld_part_24.bits(0));
  const tlb_entry_vld_part_26 = m.mux(async_reset, tlb_entry_vld_part_25, tlb_entry_vld_part_24);
  const tlb_entry_vld_part_27 = tlb_entry_vld_part_26.bits(1, 0);
  const tlb_entry_vld_part_28 = tlb_entry_vld_part_26.bits(63, 3);
  const tlb_entry_vld_part_29 = m.cat(tlb_entry_vld_part_28, m.lit(0, 1), tlb_entry_vld_part_27);
  const tlb_entry_vld_part_30 = ademap_hit.bits(2).and(wr_vld);
  const tlb_entry_vld_part_31 = m.mux(tlb_entry_vld_part_30, tlb_entry_vld_part_29, tlb_entry_vld_part_26);
  const tlb_entry_vld_part_32 = m.cat(tlb_entry_vld_part_28, tlb_entry_vld_part_3, tlb_entry_vld_part_27);
  const tlb_entry_vld_part_33 = rw_index_vld.and(rw_wdline.bits(2)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(2)));
  const tlb_entry_vld_part_34 = tlb_entry_vld_part_33.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_35 = m.mux(tlb_entry_vld_part_34, tlb_entry_vld_part_32, tlb_entry_vld_part_31);
  const tlb_entry_vld_part_36 = m.cat(tlb_entry_vld_part_35.bits(63, 3), m.lit(0, 1), tlb_entry_vld_part_35.bits(1, 0));
  const tlb_entry_vld_part_37 = demap_hit.bits(2).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_38 = m.mux(tlb_entry_vld_part_37, tlb_entry_vld_part_36, tlb_entry_vld_part_35);
  const tlb_entry_vld_part_39 = m.cat(tlb_entry_vld_part_38.bits(63, 3), m.lit(0, 1), tlb_entry_vld_part_38.bits(1, 0));
  const tlb_entry_vld_part_40 = m.mux(async_reset, tlb_entry_vld_part_39, tlb_entry_vld_part_38);
  const tlb_entry_vld_part_41 = tlb_entry_vld_part_40.bits(2, 0);
  const tlb_entry_vld_part_42 = tlb_entry_vld_part_40.bits(63, 4);
  const tlb_entry_vld_part_43 = m.cat(tlb_entry_vld_part_42, m.lit(0, 1), tlb_entry_vld_part_41);
  const tlb_entry_vld_part_44 = ademap_hit.bits(3).and(wr_vld);
  const tlb_entry_vld_part_45 = m.mux(tlb_entry_vld_part_44, tlb_entry_vld_part_43, tlb_entry_vld_part_40);
  const tlb_entry_vld_part_46 = m.cat(tlb_entry_vld_part_42, tlb_entry_vld_part_3, tlb_entry_vld_part_41);
  const tlb_entry_vld_part_47 = rw_index_vld.and(rw_wdline.bits(3)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(3)));
  const tlb_entry_vld_part_48 = tlb_entry_vld_part_47.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_49 = m.mux(tlb_entry_vld_part_48, tlb_entry_vld_part_46, tlb_entry_vld_part_45);
  const tlb_entry_vld_part_50 = m.cat(tlb_entry_vld_part_49.bits(63, 4), m.lit(0, 1), tlb_entry_vld_part_49.bits(2, 0));
  const tlb_entry_vld_part_51 = demap_hit.bits(3).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_52 = m.mux(tlb_entry_vld_part_51, tlb_entry_vld_part_50, tlb_entry_vld_part_49);
  const tlb_entry_vld_part_53 = m.cat(tlb_entry_vld_part_52.bits(63, 4), m.lit(0, 1), tlb_entry_vld_part_52.bits(2, 0));
  const tlb_entry_vld_part_54 = m.mux(async_reset, tlb_entry_vld_part_53, tlb_entry_vld_part_52);
  const tlb_entry_vld_part_55 = tlb_entry_vld_part_54.bits(3, 0);
  const tlb_entry_vld_part_56 = tlb_entry_vld_part_54.bits(63, 5);
  const tlb_entry_vld_part_57 = m.cat(tlb_entry_vld_part_56, m.lit(0, 1), tlb_entry_vld_part_55);
  const tlb_entry_vld_part_58 = ademap_hit.bits(4).and(wr_vld);
  const tlb_entry_vld_part_59 = m.mux(tlb_entry_vld_part_58, tlb_entry_vld_part_57, tlb_entry_vld_part_54);
  const tlb_entry_vld_part_60 = m.cat(tlb_entry_vld_part_56, tlb_entry_vld_part_3, tlb_entry_vld_part_55);
  const tlb_entry_vld_part_61 = rw_index_vld.and(rw_wdline.bits(4)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(4)));
  const tlb_entry_vld_part_62 = tlb_entry_vld_part_61.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_63 = m.mux(tlb_entry_vld_part_62, tlb_entry_vld_part_60, tlb_entry_vld_part_59);
  const tlb_entry_vld_part_64 = m.cat(tlb_entry_vld_part_63.bits(63, 5), m.lit(0, 1), tlb_entry_vld_part_63.bits(3, 0));
  const tlb_entry_vld_part_65 = demap_hit.bits(4).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_66 = m.mux(tlb_entry_vld_part_65, tlb_entry_vld_part_64, tlb_entry_vld_part_63);
  const tlb_entry_vld_part_67 = m.cat(tlb_entry_vld_part_66.bits(63, 5), m.lit(0, 1), tlb_entry_vld_part_66.bits(3, 0));
  const tlb_entry_vld_part_68 = m.mux(async_reset, tlb_entry_vld_part_67, tlb_entry_vld_part_66);
  const tlb_entry_vld_part_69 = tlb_entry_vld_part_68.bits(4, 0);
  const tlb_entry_vld_part_70 = tlb_entry_vld_part_68.bits(63, 6);
  const tlb_entry_vld_part_71 = m.cat(tlb_entry_vld_part_70, m.lit(0, 1), tlb_entry_vld_part_69);
  const tlb_entry_vld_part_72 = ademap_hit.bits(5).and(wr_vld);
  const tlb_entry_vld_part_73 = m.mux(tlb_entry_vld_part_72, tlb_entry_vld_part_71, tlb_entry_vld_part_68);
  const tlb_entry_vld_part_74 = m.cat(tlb_entry_vld_part_70, tlb_entry_vld_part_3, tlb_entry_vld_part_69);
  const tlb_entry_vld_part_75 = rw_index_vld.and(rw_wdline.bits(5)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(5)));
  const tlb_entry_vld_part_76 = tlb_entry_vld_part_75.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_77 = m.mux(tlb_entry_vld_part_76, tlb_entry_vld_part_74, tlb_entry_vld_part_73);
  const tlb_entry_vld_part_78 = m.cat(tlb_entry_vld_part_77.bits(63, 6), m.lit(0, 1), tlb_entry_vld_part_77.bits(4, 0));
  const tlb_entry_vld_part_79 = demap_hit.bits(5).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_80 = m.mux(tlb_entry_vld_part_79, tlb_entry_vld_part_78, tlb_entry_vld_part_77);
  const tlb_entry_vld_part_81 = m.cat(tlb_entry_vld_part_80.bits(63, 6), m.lit(0, 1), tlb_entry_vld_part_80.bits(4, 0));
  const tlb_entry_vld_part_82 = m.mux(async_reset, tlb_entry_vld_part_81, tlb_entry_vld_part_80);
  const tlb_entry_vld_part_83 = tlb_entry_vld_part_82.bits(5, 0);
  const tlb_entry_vld_part_84 = tlb_entry_vld_part_82.bits(63, 7);
  const tlb_entry_vld_part_85 = m.cat(tlb_entry_vld_part_84, m.lit(0, 1), tlb_entry_vld_part_83);
  const tlb_entry_vld_part_86 = ademap_hit.bits(6).and(wr_vld);
  const tlb_entry_vld_part_87 = m.mux(tlb_entry_vld_part_86, tlb_entry_vld_part_85, tlb_entry_vld_part_82);
  const tlb_entry_vld_part_88 = m.cat(tlb_entry_vld_part_84, tlb_entry_vld_part_3, tlb_entry_vld_part_83);
  const tlb_entry_vld_part_89 = rw_index_vld.and(rw_wdline.bits(6)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(6)));
  const tlb_entry_vld_part_90 = tlb_entry_vld_part_89.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_91 = m.mux(tlb_entry_vld_part_90, tlb_entry_vld_part_88, tlb_entry_vld_part_87);
  const tlb_entry_vld_part_92 = m.cat(tlb_entry_vld_part_91.bits(63, 7), m.lit(0, 1), tlb_entry_vld_part_91.bits(5, 0));
  const tlb_entry_vld_part_93 = demap_hit.bits(6).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_94 = m.mux(tlb_entry_vld_part_93, tlb_entry_vld_part_92, tlb_entry_vld_part_91);
  const tlb_entry_vld_part_95 = m.cat(tlb_entry_vld_part_94.bits(63, 7), m.lit(0, 1), tlb_entry_vld_part_94.bits(5, 0));
  const tlb_entry_vld_part_96 = m.mux(async_reset, tlb_entry_vld_part_95, tlb_entry_vld_part_94);
  const tlb_entry_vld_part_97 = tlb_entry_vld_part_96.bits(6, 0);
  const tlb_entry_vld_part_98 = tlb_entry_vld_part_96.bits(63, 8);
  const tlb_entry_vld_part_99 = m.cat(tlb_entry_vld_part_98, m.lit(0, 1), tlb_entry_vld_part_97);
  const tlb_entry_vld_part_100 = ademap_hit.bits(7).and(wr_vld);
  const tlb_entry_vld_part_101 = m.mux(tlb_entry_vld_part_100, tlb_entry_vld_part_99, tlb_entry_vld_part_96);
  const tlb_entry_vld_part_102 = m.cat(tlb_entry_vld_part_98, tlb_entry_vld_part_3, tlb_entry_vld_part_97);
  const tlb_entry_vld_part_103 = rw_index_vld.and(rw_wdline.bits(7)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(7)));
  const tlb_entry_vld_part_104 = tlb_entry_vld_part_103.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_105 = m.mux(tlb_entry_vld_part_104, tlb_entry_vld_part_102, tlb_entry_vld_part_101);
  const tlb_entry_vld_part_106 = m.cat(tlb_entry_vld_part_105.bits(63, 8), m.lit(0, 1), tlb_entry_vld_part_105.bits(6, 0));
  const tlb_entry_vld_part_107 = demap_hit.bits(7).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_108 = m.mux(tlb_entry_vld_part_107, tlb_entry_vld_part_106, tlb_entry_vld_part_105);
  const tlb_entry_vld_part_109 = m.cat(tlb_entry_vld_part_108.bits(63, 8), m.lit(0, 1), tlb_entry_vld_part_108.bits(6, 0));
  const tlb_entry_vld_part_110 = m.mux(async_reset, tlb_entry_vld_part_109, tlb_entry_vld_part_108);
  const tlb_entry_vld_part_111 = tlb_entry_vld_part_110.bits(7, 0);
  const tlb_entry_vld_part_112 = tlb_entry_vld_part_110.bits(63, 9);
  const tlb_entry_vld_part_113 = m.cat(tlb_entry_vld_part_112, m.lit(0, 1), tlb_entry_vld_part_111);
  const tlb_entry_vld_part_114 = ademap_hit.bits(8).and(wr_vld);
  const tlb_entry_vld_part_115 = m.mux(tlb_entry_vld_part_114, tlb_entry_vld_part_113, tlb_entry_vld_part_110);
  const tlb_entry_vld_part_116 = m.cat(tlb_entry_vld_part_112, tlb_entry_vld_part_3, tlb_entry_vld_part_111);
  const tlb_entry_vld_part_117 = rw_index_vld.and(rw_wdline.bits(8)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(8)));
  const tlb_entry_vld_part_118 = tlb_entry_vld_part_117.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_119 = m.mux(tlb_entry_vld_part_118, tlb_entry_vld_part_116, tlb_entry_vld_part_115);
  const tlb_entry_vld_part_120 = m.cat(tlb_entry_vld_part_119.bits(63, 9), m.lit(0, 1), tlb_entry_vld_part_119.bits(7, 0));
  const tlb_entry_vld_part_121 = demap_hit.bits(8).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_122 = m.mux(tlb_entry_vld_part_121, tlb_entry_vld_part_120, tlb_entry_vld_part_119);
  const tlb_entry_vld_part_123 = m.cat(tlb_entry_vld_part_122.bits(63, 9), m.lit(0, 1), tlb_entry_vld_part_122.bits(7, 0));
  const tlb_entry_vld_part_124 = m.mux(async_reset, tlb_entry_vld_part_123, tlb_entry_vld_part_122);
  const tlb_entry_vld_part_125 = tlb_entry_vld_part_124.bits(8, 0);
  const tlb_entry_vld_part_126 = tlb_entry_vld_part_124.bits(63, 10);
  const tlb_entry_vld_part_127 = m.cat(tlb_entry_vld_part_126, m.lit(0, 1), tlb_entry_vld_part_125);
  const tlb_entry_vld_part_128 = ademap_hit.bits(9).and(wr_vld);
  const tlb_entry_vld_part_129 = m.mux(tlb_entry_vld_part_128, tlb_entry_vld_part_127, tlb_entry_vld_part_124);
  const tlb_entry_vld_part_130 = m.cat(tlb_entry_vld_part_126, tlb_entry_vld_part_3, tlb_entry_vld_part_125);
  const tlb_entry_vld_part_131 = rw_index_vld.and(rw_wdline.bits(9)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(9)));
  const tlb_entry_vld_part_132 = tlb_entry_vld_part_131.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_133 = m.mux(tlb_entry_vld_part_132, tlb_entry_vld_part_130, tlb_entry_vld_part_129);
  const tlb_entry_vld_part_134 = m.cat(tlb_entry_vld_part_133.bits(63, 10), m.lit(0, 1), tlb_entry_vld_part_133.bits(8, 0));
  const tlb_entry_vld_part_135 = demap_hit.bits(9).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_136 = m.mux(tlb_entry_vld_part_135, tlb_entry_vld_part_134, tlb_entry_vld_part_133);
  const tlb_entry_vld_part_137 = m.cat(tlb_entry_vld_part_136.bits(63, 10), m.lit(0, 1), tlb_entry_vld_part_136.bits(8, 0));
  const tlb_entry_vld_part_138 = m.mux(async_reset, tlb_entry_vld_part_137, tlb_entry_vld_part_136);
  const tlb_entry_vld_part_139 = tlb_entry_vld_part_138.bits(9, 0);
  const tlb_entry_vld_part_140 = tlb_entry_vld_part_138.bits(63, 11);
  const tlb_entry_vld_part_141 = m.cat(tlb_entry_vld_part_140, m.lit(0, 1), tlb_entry_vld_part_139);
  const tlb_entry_vld_part_142 = ademap_hit.bits(10).and(wr_vld);
  const tlb_entry_vld_part_143 = m.mux(tlb_entry_vld_part_142, tlb_entry_vld_part_141, tlb_entry_vld_part_138);
  const tlb_entry_vld_part_144 = m.cat(tlb_entry_vld_part_140, tlb_entry_vld_part_3, tlb_entry_vld_part_139);
  const tlb_entry_vld_part_145 = rw_index_vld.and(rw_wdline.bits(10)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(10)));
  const tlb_entry_vld_part_146 = tlb_entry_vld_part_145.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_147 = m.mux(tlb_entry_vld_part_146, tlb_entry_vld_part_144, tlb_entry_vld_part_143);
  const tlb_entry_vld_part_148 = m.cat(tlb_entry_vld_part_147.bits(63, 11), m.lit(0, 1), tlb_entry_vld_part_147.bits(9, 0));
  const tlb_entry_vld_part_149 = demap_hit.bits(10).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_150 = m.mux(tlb_entry_vld_part_149, tlb_entry_vld_part_148, tlb_entry_vld_part_147);
  const tlb_entry_vld_part_151 = m.cat(tlb_entry_vld_part_150.bits(63, 11), m.lit(0, 1), tlb_entry_vld_part_150.bits(9, 0));
  const tlb_entry_vld_part_152 = m.mux(async_reset, tlb_entry_vld_part_151, tlb_entry_vld_part_150);
  const tlb_entry_vld_part_153 = tlb_entry_vld_part_152.bits(10, 0);
  const tlb_entry_vld_part_154 = tlb_entry_vld_part_152.bits(63, 12);
  const tlb_entry_vld_part_155 = m.cat(tlb_entry_vld_part_154, m.lit(0, 1), tlb_entry_vld_part_153);
  const tlb_entry_vld_part_156 = ademap_hit.bits(11).and(wr_vld);
  const tlb_entry_vld_part_157 = m.mux(tlb_entry_vld_part_156, tlb_entry_vld_part_155, tlb_entry_vld_part_152);
  const tlb_entry_vld_part_158 = m.cat(tlb_entry_vld_part_154, tlb_entry_vld_part_3, tlb_entry_vld_part_153);
  const tlb_entry_vld_part_159 = rw_index_vld.and(rw_wdline.bits(11)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(11)));
  const tlb_entry_vld_part_160 = tlb_entry_vld_part_159.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_161 = m.mux(tlb_entry_vld_part_160, tlb_entry_vld_part_158, tlb_entry_vld_part_157);
  const tlb_entry_vld_part_162 = m.cat(tlb_entry_vld_part_161.bits(63, 12), m.lit(0, 1), tlb_entry_vld_part_161.bits(10, 0));
  const tlb_entry_vld_part_163 = demap_hit.bits(11).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_164 = m.mux(tlb_entry_vld_part_163, tlb_entry_vld_part_162, tlb_entry_vld_part_161);
  const tlb_entry_vld_part_165 = m.cat(tlb_entry_vld_part_164.bits(63, 12), m.lit(0, 1), tlb_entry_vld_part_164.bits(10, 0));
  const tlb_entry_vld_part_166 = m.mux(async_reset, tlb_entry_vld_part_165, tlb_entry_vld_part_164);
  const tlb_entry_vld_part_167 = tlb_entry_vld_part_166.bits(11, 0);
  const tlb_entry_vld_part_168 = tlb_entry_vld_part_166.bits(63, 13);
  const tlb_entry_vld_part_169 = m.cat(tlb_entry_vld_part_168, m.lit(0, 1), tlb_entry_vld_part_167);
  const tlb_entry_vld_part_170 = ademap_hit.bits(12).and(wr_vld);
  const tlb_entry_vld_part_171 = m.mux(tlb_entry_vld_part_170, tlb_entry_vld_part_169, tlb_entry_vld_part_166);
  const tlb_entry_vld_part_172 = m.cat(tlb_entry_vld_part_168, tlb_entry_vld_part_3, tlb_entry_vld_part_167);
  const tlb_entry_vld_part_173 = rw_index_vld.and(rw_wdline.bits(12)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(12)));
  const tlb_entry_vld_part_174 = tlb_entry_vld_part_173.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_175 = m.mux(tlb_entry_vld_part_174, tlb_entry_vld_part_172, tlb_entry_vld_part_171);
  const tlb_entry_vld_part_176 = m.cat(tlb_entry_vld_part_175.bits(63, 13), m.lit(0, 1), tlb_entry_vld_part_175.bits(11, 0));
  const tlb_entry_vld_part_177 = demap_hit.bits(12).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_178 = m.mux(tlb_entry_vld_part_177, tlb_entry_vld_part_176, tlb_entry_vld_part_175);
  const tlb_entry_vld_part_179 = m.cat(tlb_entry_vld_part_178.bits(63, 13), m.lit(0, 1), tlb_entry_vld_part_178.bits(11, 0));
  const tlb_entry_vld_part_180 = m.mux(async_reset, tlb_entry_vld_part_179, tlb_entry_vld_part_178);
  const tlb_entry_vld_part_181 = tlb_entry_vld_part_180.bits(12, 0);
  const tlb_entry_vld_part_182 = tlb_entry_vld_part_180.bits(63, 14);
  const tlb_entry_vld_part_183 = m.cat(tlb_entry_vld_part_182, m.lit(0, 1), tlb_entry_vld_part_181);
  const tlb_entry_vld_part_184 = ademap_hit.bits(13).and(wr_vld);
  const tlb_entry_vld_part_185 = m.mux(tlb_entry_vld_part_184, tlb_entry_vld_part_183, tlb_entry_vld_part_180);
  const tlb_entry_vld_part_186 = m.cat(tlb_entry_vld_part_182, tlb_entry_vld_part_3, tlb_entry_vld_part_181);
  const tlb_entry_vld_part_187 = rw_index_vld.and(rw_wdline.bits(13)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(13)));
  const tlb_entry_vld_part_188 = tlb_entry_vld_part_187.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_189 = m.mux(tlb_entry_vld_part_188, tlb_entry_vld_part_186, tlb_entry_vld_part_185);
  const tlb_entry_vld_part_190 = m.cat(tlb_entry_vld_part_189.bits(63, 14), m.lit(0, 1), tlb_entry_vld_part_189.bits(12, 0));
  const tlb_entry_vld_part_191 = demap_hit.bits(13).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_192 = m.mux(tlb_entry_vld_part_191, tlb_entry_vld_part_190, tlb_entry_vld_part_189);
  const tlb_entry_vld_part_193 = m.cat(tlb_entry_vld_part_192.bits(63, 14), m.lit(0, 1), tlb_entry_vld_part_192.bits(12, 0));
  const tlb_entry_vld_part_194 = m.mux(async_reset, tlb_entry_vld_part_193, tlb_entry_vld_part_192);
  const tlb_entry_vld_part_195 = tlb_entry_vld_part_194.bits(13, 0);
  const tlb_entry_vld_part_196 = tlb_entry_vld_part_194.bits(63, 15);
  const tlb_entry_vld_part_197 = m.cat(tlb_entry_vld_part_196, m.lit(0, 1), tlb_entry_vld_part_195);
  const tlb_entry_vld_part_198 = ademap_hit.bits(14).and(wr_vld);
  const tlb_entry_vld_part_199 = m.mux(tlb_entry_vld_part_198, tlb_entry_vld_part_197, tlb_entry_vld_part_194);
  const tlb_entry_vld_part_200 = m.cat(tlb_entry_vld_part_196, tlb_entry_vld_part_3, tlb_entry_vld_part_195);
  const tlb_entry_vld_part_201 = rw_index_vld.and(rw_wdline.bits(14)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(14)));
  const tlb_entry_vld_part_202 = tlb_entry_vld_part_201.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_203 = m.mux(tlb_entry_vld_part_202, tlb_entry_vld_part_200, tlb_entry_vld_part_199);
  const tlb_entry_vld_part_204 = m.cat(tlb_entry_vld_part_203.bits(63, 15), m.lit(0, 1), tlb_entry_vld_part_203.bits(13, 0));
  const tlb_entry_vld_part_205 = demap_hit.bits(14).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_206 = m.mux(tlb_entry_vld_part_205, tlb_entry_vld_part_204, tlb_entry_vld_part_203);
  const tlb_entry_vld_part_207 = m.cat(tlb_entry_vld_part_206.bits(63, 15), m.lit(0, 1), tlb_entry_vld_part_206.bits(13, 0));
  const tlb_entry_vld_part_208 = m.mux(async_reset, tlb_entry_vld_part_207, tlb_entry_vld_part_206);
  const tlb_entry_vld_part_209 = tlb_entry_vld_part_208.bits(14, 0);
  const tlb_entry_vld_part_210 = tlb_entry_vld_part_208.bits(63, 16);
  const tlb_entry_vld_part_211 = m.cat(tlb_entry_vld_part_210, m.lit(0, 1), tlb_entry_vld_part_209);
  const tlb_entry_vld_part_212 = ademap_hit.bits(15).and(wr_vld);
  const tlb_entry_vld_part_213 = m.mux(tlb_entry_vld_part_212, tlb_entry_vld_part_211, tlb_entry_vld_part_208);
  const tlb_entry_vld_part_214 = m.cat(tlb_entry_vld_part_210, tlb_entry_vld_part_3, tlb_entry_vld_part_209);
  const tlb_entry_vld_part_215 = rw_index_vld.and(rw_wdline.bits(15)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(15)));
  const tlb_entry_vld_part_216 = tlb_entry_vld_part_215.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_217 = m.mux(tlb_entry_vld_part_216, tlb_entry_vld_part_214, tlb_entry_vld_part_213);
  const tlb_entry_vld_part_218 = m.cat(tlb_entry_vld_part_217.bits(63, 16), m.lit(0, 1), tlb_entry_vld_part_217.bits(14, 0));
  const tlb_entry_vld_part_219 = demap_hit.bits(15).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_220 = m.mux(tlb_entry_vld_part_219, tlb_entry_vld_part_218, tlb_entry_vld_part_217);
  const tlb_entry_vld_part_221 = m.cat(tlb_entry_vld_part_220.bits(63, 16), m.lit(0, 1), tlb_entry_vld_part_220.bits(14, 0));
  const tlb_entry_vld_part_222 = m.mux(async_reset, tlb_entry_vld_part_221, tlb_entry_vld_part_220);
  const tlb_entry_vld_part_223 = tlb_entry_vld_part_222.bits(15, 0);
  const tlb_entry_vld_part_224 = tlb_entry_vld_part_222.bits(63, 17);
  const tlb_entry_vld_part_225 = m.cat(tlb_entry_vld_part_224, m.lit(0, 1), tlb_entry_vld_part_223);
  const tlb_entry_vld_part_226 = ademap_hit.bits(16).and(wr_vld);
  const tlb_entry_vld_part_227 = m.mux(tlb_entry_vld_part_226, tlb_entry_vld_part_225, tlb_entry_vld_part_222);
  const tlb_entry_vld_part_228 = m.cat(tlb_entry_vld_part_224, tlb_entry_vld_part_3, tlb_entry_vld_part_223);
  const tlb_entry_vld_part_229 = rw_index_vld.and(rw_wdline.bits(16)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(16)));
  const tlb_entry_vld_part_230 = tlb_entry_vld_part_229.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_231 = m.mux(tlb_entry_vld_part_230, tlb_entry_vld_part_228, tlb_entry_vld_part_227);
  const tlb_entry_vld_part_232 = m.cat(tlb_entry_vld_part_231.bits(63, 17), m.lit(0, 1), tlb_entry_vld_part_231.bits(15, 0));
  const tlb_entry_vld_part_233 = demap_hit.bits(16).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_234 = m.mux(tlb_entry_vld_part_233, tlb_entry_vld_part_232, tlb_entry_vld_part_231);
  const tlb_entry_vld_part_235 = m.cat(tlb_entry_vld_part_234.bits(63, 17), m.lit(0, 1), tlb_entry_vld_part_234.bits(15, 0));
  const tlb_entry_vld_part_236 = m.mux(async_reset, tlb_entry_vld_part_235, tlb_entry_vld_part_234);
  const tlb_entry_vld_part_237 = tlb_entry_vld_part_236.bits(16, 0);
  const tlb_entry_vld_part_238 = tlb_entry_vld_part_236.bits(63, 18);
  const tlb_entry_vld_part_239 = m.cat(tlb_entry_vld_part_238, m.lit(0, 1), tlb_entry_vld_part_237);
  const tlb_entry_vld_part_240 = ademap_hit.bits(17).and(wr_vld);
  const tlb_entry_vld_part_241 = m.mux(tlb_entry_vld_part_240, tlb_entry_vld_part_239, tlb_entry_vld_part_236);
  const tlb_entry_vld_part_242 = m.cat(tlb_entry_vld_part_238, tlb_entry_vld_part_3, tlb_entry_vld_part_237);
  const tlb_entry_vld_part_243 = rw_index_vld.and(rw_wdline.bits(17)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(17)));
  const tlb_entry_vld_part_244 = tlb_entry_vld_part_243.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_245 = m.mux(tlb_entry_vld_part_244, tlb_entry_vld_part_242, tlb_entry_vld_part_241);
  const tlb_entry_vld_part_246 = m.cat(tlb_entry_vld_part_245.bits(63, 18), m.lit(0, 1), tlb_entry_vld_part_245.bits(16, 0));
  const tlb_entry_vld_part_247 = demap_hit.bits(17).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_248 = m.mux(tlb_entry_vld_part_247, tlb_entry_vld_part_246, tlb_entry_vld_part_245);
  const tlb_entry_vld_part_249 = m.cat(tlb_entry_vld_part_248.bits(63, 18), m.lit(0, 1), tlb_entry_vld_part_248.bits(16, 0));
  const tlb_entry_vld_part_250 = m.mux(async_reset, tlb_entry_vld_part_249, tlb_entry_vld_part_248);
  const tlb_entry_vld_part_251 = tlb_entry_vld_part_250.bits(17, 0);
  const tlb_entry_vld_part_252 = tlb_entry_vld_part_250.bits(63, 19);
  const tlb_entry_vld_part_253 = m.cat(tlb_entry_vld_part_252, m.lit(0, 1), tlb_entry_vld_part_251);
  const tlb_entry_vld_part_254 = ademap_hit.bits(18).and(wr_vld);
  const tlb_entry_vld_part_255 = m.mux(tlb_entry_vld_part_254, tlb_entry_vld_part_253, tlb_entry_vld_part_250);
  const tlb_entry_vld_part_256 = m.cat(tlb_entry_vld_part_252, tlb_entry_vld_part_3, tlb_entry_vld_part_251);
  const tlb_entry_vld_part_257 = rw_index_vld.and(rw_wdline.bits(18)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(18)));
  const tlb_entry_vld_part_258 = tlb_entry_vld_part_257.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_259 = m.mux(tlb_entry_vld_part_258, tlb_entry_vld_part_256, tlb_entry_vld_part_255);
  const tlb_entry_vld_part_260 = m.cat(tlb_entry_vld_part_259.bits(63, 19), m.lit(0, 1), tlb_entry_vld_part_259.bits(17, 0));
  const tlb_entry_vld_part_261 = demap_hit.bits(18).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_262 = m.mux(tlb_entry_vld_part_261, tlb_entry_vld_part_260, tlb_entry_vld_part_259);
  const tlb_entry_vld_part_263 = m.cat(tlb_entry_vld_part_262.bits(63, 19), m.lit(0, 1), tlb_entry_vld_part_262.bits(17, 0));
  const tlb_entry_vld_part_264 = m.mux(async_reset, tlb_entry_vld_part_263, tlb_entry_vld_part_262);
  const tlb_entry_vld_part_265 = tlb_entry_vld_part_264.bits(18, 0);
  const tlb_entry_vld_part_266 = tlb_entry_vld_part_264.bits(63, 20);
  const tlb_entry_vld_part_267 = m.cat(tlb_entry_vld_part_266, m.lit(0, 1), tlb_entry_vld_part_265);
  const tlb_entry_vld_part_268 = ademap_hit.bits(19).and(wr_vld);
  const tlb_entry_vld_part_269 = m.mux(tlb_entry_vld_part_268, tlb_entry_vld_part_267, tlb_entry_vld_part_264);
  const tlb_entry_vld_part_270 = m.cat(tlb_entry_vld_part_266, tlb_entry_vld_part_3, tlb_entry_vld_part_265);
  const tlb_entry_vld_part_271 = rw_index_vld.and(rw_wdline.bits(19)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(19)));
  const tlb_entry_vld_part_272 = tlb_entry_vld_part_271.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_273 = m.mux(tlb_entry_vld_part_272, tlb_entry_vld_part_270, tlb_entry_vld_part_269);
  const tlb_entry_vld_part_274 = m.cat(tlb_entry_vld_part_273.bits(63, 20), m.lit(0, 1), tlb_entry_vld_part_273.bits(18, 0));
  const tlb_entry_vld_part_275 = demap_hit.bits(19).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_276 = m.mux(tlb_entry_vld_part_275, tlb_entry_vld_part_274, tlb_entry_vld_part_273);
  const tlb_entry_vld_part_277 = m.cat(tlb_entry_vld_part_276.bits(63, 20), m.lit(0, 1), tlb_entry_vld_part_276.bits(18, 0));
  const tlb_entry_vld_part_278 = m.mux(async_reset, tlb_entry_vld_part_277, tlb_entry_vld_part_276);
  const tlb_entry_vld_part_279 = tlb_entry_vld_part_278.bits(19, 0);
  const tlb_entry_vld_part_280 = tlb_entry_vld_part_278.bits(63, 21);
  const tlb_entry_vld_part_281 = m.cat(tlb_entry_vld_part_280, m.lit(0, 1), tlb_entry_vld_part_279);
  const tlb_entry_vld_part_282 = ademap_hit.bits(20).and(wr_vld);
  const tlb_entry_vld_part_283 = m.mux(tlb_entry_vld_part_282, tlb_entry_vld_part_281, tlb_entry_vld_part_278);
  const tlb_entry_vld_part_284 = m.cat(tlb_entry_vld_part_280, tlb_entry_vld_part_3, tlb_entry_vld_part_279);
  const tlb_entry_vld_part_285 = rw_index_vld.and(rw_wdline.bits(20)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(20)));
  const tlb_entry_vld_part_286 = tlb_entry_vld_part_285.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_287 = m.mux(tlb_entry_vld_part_286, tlb_entry_vld_part_284, tlb_entry_vld_part_283);
  const tlb_entry_vld_part_288 = m.cat(tlb_entry_vld_part_287.bits(63, 21), m.lit(0, 1), tlb_entry_vld_part_287.bits(19, 0));
  const tlb_entry_vld_part_289 = demap_hit.bits(20).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_290 = m.mux(tlb_entry_vld_part_289, tlb_entry_vld_part_288, tlb_entry_vld_part_287);
  const tlb_entry_vld_part_291 = m.cat(tlb_entry_vld_part_290.bits(63, 21), m.lit(0, 1), tlb_entry_vld_part_290.bits(19, 0));
  const tlb_entry_vld_part_292 = m.mux(async_reset, tlb_entry_vld_part_291, tlb_entry_vld_part_290);
  const tlb_entry_vld_part_293 = tlb_entry_vld_part_292.bits(20, 0);
  const tlb_entry_vld_part_294 = tlb_entry_vld_part_292.bits(63, 22);
  const tlb_entry_vld_part_295 = m.cat(tlb_entry_vld_part_294, m.lit(0, 1), tlb_entry_vld_part_293);
  const tlb_entry_vld_part_296 = ademap_hit.bits(21).and(wr_vld);
  const tlb_entry_vld_part_297 = m.mux(tlb_entry_vld_part_296, tlb_entry_vld_part_295, tlb_entry_vld_part_292);
  const tlb_entry_vld_part_298 = m.cat(tlb_entry_vld_part_294, tlb_entry_vld_part_3, tlb_entry_vld_part_293);
  const tlb_entry_vld_part_299 = rw_index_vld.and(rw_wdline.bits(21)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(21)));
  const tlb_entry_vld_part_300 = tlb_entry_vld_part_299.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_301 = m.mux(tlb_entry_vld_part_300, tlb_entry_vld_part_298, tlb_entry_vld_part_297);
  const tlb_entry_vld_part_302 = m.cat(tlb_entry_vld_part_301.bits(63, 22), m.lit(0, 1), tlb_entry_vld_part_301.bits(20, 0));
  const tlb_entry_vld_part_303 = demap_hit.bits(21).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_304 = m.mux(tlb_entry_vld_part_303, tlb_entry_vld_part_302, tlb_entry_vld_part_301);
  const tlb_entry_vld_part_305 = m.cat(tlb_entry_vld_part_304.bits(63, 22), m.lit(0, 1), tlb_entry_vld_part_304.bits(20, 0));
  const tlb_entry_vld_part_306 = m.mux(async_reset, tlb_entry_vld_part_305, tlb_entry_vld_part_304);
  const tlb_entry_vld_part_307 = tlb_entry_vld_part_306.bits(21, 0);
  const tlb_entry_vld_part_308 = tlb_entry_vld_part_306.bits(63, 23);
  const tlb_entry_vld_part_309 = m.cat(tlb_entry_vld_part_308, m.lit(0, 1), tlb_entry_vld_part_307);
  const tlb_entry_vld_part_310 = ademap_hit.bits(22).and(wr_vld);
  const tlb_entry_vld_part_311 = m.mux(tlb_entry_vld_part_310, tlb_entry_vld_part_309, tlb_entry_vld_part_306);
  const tlb_entry_vld_part_312 = m.cat(tlb_entry_vld_part_308, tlb_entry_vld_part_3, tlb_entry_vld_part_307);
  const tlb_entry_vld_part_313 = rw_index_vld.and(rw_wdline.bits(22)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(22)));
  const tlb_entry_vld_part_314 = tlb_entry_vld_part_313.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_315 = m.mux(tlb_entry_vld_part_314, tlb_entry_vld_part_312, tlb_entry_vld_part_311);
  const tlb_entry_vld_part_316 = m.cat(tlb_entry_vld_part_315.bits(63, 23), m.lit(0, 1), tlb_entry_vld_part_315.bits(21, 0));
  const tlb_entry_vld_part_317 = demap_hit.bits(22).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_318 = m.mux(tlb_entry_vld_part_317, tlb_entry_vld_part_316, tlb_entry_vld_part_315);
  const tlb_entry_vld_part_319 = m.cat(tlb_entry_vld_part_318.bits(63, 23), m.lit(0, 1), tlb_entry_vld_part_318.bits(21, 0));
  const tlb_entry_vld_part_320 = m.mux(async_reset, tlb_entry_vld_part_319, tlb_entry_vld_part_318);
  const tlb_entry_vld_part_321 = tlb_entry_vld_part_320.bits(22, 0);
  const tlb_entry_vld_part_322 = tlb_entry_vld_part_320.bits(63, 24);
  const tlb_entry_vld_part_323 = m.cat(tlb_entry_vld_part_322, m.lit(0, 1), tlb_entry_vld_part_321);
  const tlb_entry_vld_part_324 = ademap_hit.bits(23).and(wr_vld);
  const tlb_entry_vld_part_325 = m.mux(tlb_entry_vld_part_324, tlb_entry_vld_part_323, tlb_entry_vld_part_320);
  const tlb_entry_vld_part_326 = m.cat(tlb_entry_vld_part_322, tlb_entry_vld_part_3, tlb_entry_vld_part_321);
  const tlb_entry_vld_part_327 = rw_index_vld.and(rw_wdline.bits(23)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(23)));
  const tlb_entry_vld_part_328 = tlb_entry_vld_part_327.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_329 = m.mux(tlb_entry_vld_part_328, tlb_entry_vld_part_326, tlb_entry_vld_part_325);
  const tlb_entry_vld_part_330 = m.cat(tlb_entry_vld_part_329.bits(63, 24), m.lit(0, 1), tlb_entry_vld_part_329.bits(22, 0));
  const tlb_entry_vld_part_331 = demap_hit.bits(23).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_332 = m.mux(tlb_entry_vld_part_331, tlb_entry_vld_part_330, tlb_entry_vld_part_329);
  const tlb_entry_vld_part_333 = m.cat(tlb_entry_vld_part_332.bits(63, 24), m.lit(0, 1), tlb_entry_vld_part_332.bits(22, 0));
  const tlb_entry_vld_part_334 = m.mux(async_reset, tlb_entry_vld_part_333, tlb_entry_vld_part_332);
  const tlb_entry_vld_part_335 = tlb_entry_vld_part_334.bits(23, 0);
  const tlb_entry_vld_part_336 = tlb_entry_vld_part_334.bits(63, 25);
  const tlb_entry_vld_part_337 = m.cat(tlb_entry_vld_part_336, m.lit(0, 1), tlb_entry_vld_part_335);
  const tlb_entry_vld_part_338 = ademap_hit.bits(24).and(wr_vld);
  const tlb_entry_vld_part_339 = m.mux(tlb_entry_vld_part_338, tlb_entry_vld_part_337, tlb_entry_vld_part_334);
  const tlb_entry_vld_part_340 = m.cat(tlb_entry_vld_part_336, tlb_entry_vld_part_3, tlb_entry_vld_part_335);
  const tlb_entry_vld_part_341 = rw_index_vld.and(rw_wdline.bits(24)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(24)));
  const tlb_entry_vld_part_342 = tlb_entry_vld_part_341.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_343 = m.mux(tlb_entry_vld_part_342, tlb_entry_vld_part_340, tlb_entry_vld_part_339);
  const tlb_entry_vld_part_344 = m.cat(tlb_entry_vld_part_343.bits(63, 25), m.lit(0, 1), tlb_entry_vld_part_343.bits(23, 0));
  const tlb_entry_vld_part_345 = demap_hit.bits(24).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_346 = m.mux(tlb_entry_vld_part_345, tlb_entry_vld_part_344, tlb_entry_vld_part_343);
  const tlb_entry_vld_part_347 = m.cat(tlb_entry_vld_part_346.bits(63, 25), m.lit(0, 1), tlb_entry_vld_part_346.bits(23, 0));
  const tlb_entry_vld_part_348 = m.mux(async_reset, tlb_entry_vld_part_347, tlb_entry_vld_part_346);
  const tlb_entry_vld_part_349 = tlb_entry_vld_part_348.bits(24, 0);
  const tlb_entry_vld_part_350 = tlb_entry_vld_part_348.bits(63, 26);
  const tlb_entry_vld_part_351 = m.cat(tlb_entry_vld_part_350, m.lit(0, 1), tlb_entry_vld_part_349);
  const tlb_entry_vld_part_352 = ademap_hit.bits(25).and(wr_vld);
  const tlb_entry_vld_part_353 = m.mux(tlb_entry_vld_part_352, tlb_entry_vld_part_351, tlb_entry_vld_part_348);
  const tlb_entry_vld_part_354 = m.cat(tlb_entry_vld_part_350, tlb_entry_vld_part_3, tlb_entry_vld_part_349);
  const tlb_entry_vld_part_355 = rw_index_vld.and(rw_wdline.bits(25)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(25)));
  const tlb_entry_vld_part_356 = tlb_entry_vld_part_355.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_357 = m.mux(tlb_entry_vld_part_356, tlb_entry_vld_part_354, tlb_entry_vld_part_353);
  const tlb_entry_vld_part_358 = m.cat(tlb_entry_vld_part_357.bits(63, 26), m.lit(0, 1), tlb_entry_vld_part_357.bits(24, 0));
  const tlb_entry_vld_part_359 = demap_hit.bits(25).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_360 = m.mux(tlb_entry_vld_part_359, tlb_entry_vld_part_358, tlb_entry_vld_part_357);
  const tlb_entry_vld_part_361 = m.cat(tlb_entry_vld_part_360.bits(63, 26), m.lit(0, 1), tlb_entry_vld_part_360.bits(24, 0));
  const tlb_entry_vld_part_362 = m.mux(async_reset, tlb_entry_vld_part_361, tlb_entry_vld_part_360);
  const tlb_entry_vld_part_363 = tlb_entry_vld_part_362.bits(25, 0);
  const tlb_entry_vld_part_364 = tlb_entry_vld_part_362.bits(63, 27);
  const tlb_entry_vld_part_365 = m.cat(tlb_entry_vld_part_364, m.lit(0, 1), tlb_entry_vld_part_363);
  const tlb_entry_vld_part_366 = ademap_hit.bits(26).and(wr_vld);
  const tlb_entry_vld_part_367 = m.mux(tlb_entry_vld_part_366, tlb_entry_vld_part_365, tlb_entry_vld_part_362);
  const tlb_entry_vld_part_368 = m.cat(tlb_entry_vld_part_364, tlb_entry_vld_part_3, tlb_entry_vld_part_363);
  const tlb_entry_vld_part_369 = rw_index_vld.and(rw_wdline.bits(26)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(26)));
  const tlb_entry_vld_part_370 = tlb_entry_vld_part_369.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_371 = m.mux(tlb_entry_vld_part_370, tlb_entry_vld_part_368, tlb_entry_vld_part_367);
  const tlb_entry_vld_part_372 = m.cat(tlb_entry_vld_part_371.bits(63, 27), m.lit(0, 1), tlb_entry_vld_part_371.bits(25, 0));
  const tlb_entry_vld_part_373 = demap_hit.bits(26).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_374 = m.mux(tlb_entry_vld_part_373, tlb_entry_vld_part_372, tlb_entry_vld_part_371);
  const tlb_entry_vld_part_375 = m.cat(tlb_entry_vld_part_374.bits(63, 27), m.lit(0, 1), tlb_entry_vld_part_374.bits(25, 0));
  const tlb_entry_vld_part_376 = m.mux(async_reset, tlb_entry_vld_part_375, tlb_entry_vld_part_374);
  const tlb_entry_vld_part_377 = tlb_entry_vld_part_376.bits(26, 0);
  const tlb_entry_vld_part_378 = tlb_entry_vld_part_376.bits(63, 28);
  const tlb_entry_vld_part_379 = m.cat(tlb_entry_vld_part_378, m.lit(0, 1), tlb_entry_vld_part_377);
  const tlb_entry_vld_part_380 = ademap_hit.bits(27).and(wr_vld);
  const tlb_entry_vld_part_381 = m.mux(tlb_entry_vld_part_380, tlb_entry_vld_part_379, tlb_entry_vld_part_376);
  const tlb_entry_vld_part_382 = m.cat(tlb_entry_vld_part_378, tlb_entry_vld_part_3, tlb_entry_vld_part_377);
  const tlb_entry_vld_part_383 = rw_index_vld.and(rw_wdline.bits(27)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(27)));
  const tlb_entry_vld_part_384 = tlb_entry_vld_part_383.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_385 = m.mux(tlb_entry_vld_part_384, tlb_entry_vld_part_382, tlb_entry_vld_part_381);
  const tlb_entry_vld_part_386 = m.cat(tlb_entry_vld_part_385.bits(63, 28), m.lit(0, 1), tlb_entry_vld_part_385.bits(26, 0));
  const tlb_entry_vld_part_387 = demap_hit.bits(27).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_388 = m.mux(tlb_entry_vld_part_387, tlb_entry_vld_part_386, tlb_entry_vld_part_385);
  const tlb_entry_vld_part_389 = m.cat(tlb_entry_vld_part_388.bits(63, 28), m.lit(0, 1), tlb_entry_vld_part_388.bits(26, 0));
  const tlb_entry_vld_part_390 = m.mux(async_reset, tlb_entry_vld_part_389, tlb_entry_vld_part_388);
  const tlb_entry_vld_part_391 = tlb_entry_vld_part_390.bits(27, 0);
  const tlb_entry_vld_part_392 = tlb_entry_vld_part_390.bits(63, 29);
  const tlb_entry_vld_part_393 = m.cat(tlb_entry_vld_part_392, m.lit(0, 1), tlb_entry_vld_part_391);
  const tlb_entry_vld_part_394 = ademap_hit.bits(28).and(wr_vld);
  const tlb_entry_vld_part_395 = m.mux(tlb_entry_vld_part_394, tlb_entry_vld_part_393, tlb_entry_vld_part_390);
  const tlb_entry_vld_part_396 = m.cat(tlb_entry_vld_part_392, tlb_entry_vld_part_3, tlb_entry_vld_part_391);
  const tlb_entry_vld_part_397 = rw_index_vld.and(rw_wdline.bits(28)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(28)));
  const tlb_entry_vld_part_398 = tlb_entry_vld_part_397.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_399 = m.mux(tlb_entry_vld_part_398, tlb_entry_vld_part_396, tlb_entry_vld_part_395);
  const tlb_entry_vld_part_400 = m.cat(tlb_entry_vld_part_399.bits(63, 29), m.lit(0, 1), tlb_entry_vld_part_399.bits(27, 0));
  const tlb_entry_vld_part_401 = demap_hit.bits(28).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_402 = m.mux(tlb_entry_vld_part_401, tlb_entry_vld_part_400, tlb_entry_vld_part_399);
  const tlb_entry_vld_part_403 = m.cat(tlb_entry_vld_part_402.bits(63, 29), m.lit(0, 1), tlb_entry_vld_part_402.bits(27, 0));
  const tlb_entry_vld_part_404 = m.mux(async_reset, tlb_entry_vld_part_403, tlb_entry_vld_part_402);
  const tlb_entry_vld_part_405 = tlb_entry_vld_part_404.bits(28, 0);
  const tlb_entry_vld_part_406 = tlb_entry_vld_part_404.bits(63, 30);
  const tlb_entry_vld_part_407 = m.cat(tlb_entry_vld_part_406, m.lit(0, 1), tlb_entry_vld_part_405);
  const tlb_entry_vld_part_408 = ademap_hit.bits(29).and(wr_vld);
  const tlb_entry_vld_part_409 = m.mux(tlb_entry_vld_part_408, tlb_entry_vld_part_407, tlb_entry_vld_part_404);
  const tlb_entry_vld_part_410 = m.cat(tlb_entry_vld_part_406, tlb_entry_vld_part_3, tlb_entry_vld_part_405);
  const tlb_entry_vld_part_411 = rw_index_vld.and(rw_wdline.bits(29)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(29)));
  const tlb_entry_vld_part_412 = tlb_entry_vld_part_411.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_413 = m.mux(tlb_entry_vld_part_412, tlb_entry_vld_part_410, tlb_entry_vld_part_409);
  const tlb_entry_vld_part_414 = m.cat(tlb_entry_vld_part_413.bits(63, 30), m.lit(0, 1), tlb_entry_vld_part_413.bits(28, 0));
  const tlb_entry_vld_part_415 = demap_hit.bits(29).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_416 = m.mux(tlb_entry_vld_part_415, tlb_entry_vld_part_414, tlb_entry_vld_part_413);
  const tlb_entry_vld_part_417 = m.cat(tlb_entry_vld_part_416.bits(63, 30), m.lit(0, 1), tlb_entry_vld_part_416.bits(28, 0));
  const tlb_entry_vld_part_418 = m.mux(async_reset, tlb_entry_vld_part_417, tlb_entry_vld_part_416);
  const tlb_entry_vld_part_419 = tlb_entry_vld_part_418.bits(29, 0);
  const tlb_entry_vld_part_420 = tlb_entry_vld_part_418.bits(63, 31);
  const tlb_entry_vld_part_421 = m.cat(tlb_entry_vld_part_420, m.lit(0, 1), tlb_entry_vld_part_419);
  const tlb_entry_vld_part_422 = ademap_hit.bits(30).and(wr_vld);
  const tlb_entry_vld_part_423 = m.mux(tlb_entry_vld_part_422, tlb_entry_vld_part_421, tlb_entry_vld_part_418);
  const tlb_entry_vld_part_424 = m.cat(tlb_entry_vld_part_420, tlb_entry_vld_part_3, tlb_entry_vld_part_419);
  const tlb_entry_vld_part_425 = rw_index_vld.and(rw_wdline.bits(30)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(30)));
  const tlb_entry_vld_part_426 = tlb_entry_vld_part_425.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_427 = m.mux(tlb_entry_vld_part_426, tlb_entry_vld_part_424, tlb_entry_vld_part_423);
  const tlb_entry_vld_part_428 = m.cat(tlb_entry_vld_part_427.bits(63, 31), m.lit(0, 1), tlb_entry_vld_part_427.bits(29, 0));
  const tlb_entry_vld_part_429 = demap_hit.bits(30).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_430 = m.mux(tlb_entry_vld_part_429, tlb_entry_vld_part_428, tlb_entry_vld_part_427);
  const tlb_entry_vld_part_431 = m.cat(tlb_entry_vld_part_430.bits(63, 31), m.lit(0, 1), tlb_entry_vld_part_430.bits(29, 0));
  const tlb_entry_vld_part_432 = m.mux(async_reset, tlb_entry_vld_part_431, tlb_entry_vld_part_430);
  const tlb_entry_vld_part_433 = tlb_entry_vld_part_432.bits(30, 0);
  const tlb_entry_vld_part_434 = tlb_entry_vld_part_432.bits(63, 32);
  const tlb_entry_vld_part_435 = m.cat(tlb_entry_vld_part_434, m.lit(0, 1), tlb_entry_vld_part_433);
  const tlb_entry_vld_part_436 = ademap_hit.bits(31).and(wr_vld);
  const tlb_entry_vld_part_437 = m.mux(tlb_entry_vld_part_436, tlb_entry_vld_part_435, tlb_entry_vld_part_432);
  const tlb_entry_vld_part_438 = m.cat(tlb_entry_vld_part_434, tlb_entry_vld_part_3, tlb_entry_vld_part_433);
  const tlb_entry_vld_part_439 = rw_index_vld.and(rw_wdline.bits(31)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(31)));
  const tlb_entry_vld_part_440 = tlb_entry_vld_part_439.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_441 = m.mux(tlb_entry_vld_part_440, tlb_entry_vld_part_438, tlb_entry_vld_part_437);
  const tlb_entry_vld_part_442 = m.cat(tlb_entry_vld_part_441.bits(63, 32), m.lit(0, 1), tlb_entry_vld_part_441.bits(30, 0));
  const tlb_entry_vld_part_443 = demap_hit.bits(31).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_444 = m.mux(tlb_entry_vld_part_443, tlb_entry_vld_part_442, tlb_entry_vld_part_441);
  const tlb_entry_vld_part_445 = m.cat(tlb_entry_vld_part_444.bits(63, 32), m.lit(0, 1), tlb_entry_vld_part_444.bits(30, 0));
  const tlb_entry_vld_part_446 = m.mux(async_reset, tlb_entry_vld_part_445, tlb_entry_vld_part_444);
  const tlb_entry_vld_part_447 = tlb_entry_vld_part_446.bits(31, 0);
  const tlb_entry_vld_part_448 = tlb_entry_vld_part_446.bits(63, 33);
  const tlb_entry_vld_part_449 = m.cat(tlb_entry_vld_part_448, m.lit(0, 1), tlb_entry_vld_part_447);
  const tlb_entry_vld_part_450 = ademap_hit.bits(32).and(wr_vld);
  const tlb_entry_vld_part_451 = m.mux(tlb_entry_vld_part_450, tlb_entry_vld_part_449, tlb_entry_vld_part_446);
  const tlb_entry_vld_part_452 = m.cat(tlb_entry_vld_part_448, tlb_entry_vld_part_3, tlb_entry_vld_part_447);
  const tlb_entry_vld_part_453 = rw_index_vld.and(rw_wdline.bits(32)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(32)));
  const tlb_entry_vld_part_454 = tlb_entry_vld_part_453.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_455 = m.mux(tlb_entry_vld_part_454, tlb_entry_vld_part_452, tlb_entry_vld_part_451);
  const tlb_entry_vld_part_456 = m.cat(tlb_entry_vld_part_455.bits(63, 33), m.lit(0, 1), tlb_entry_vld_part_455.bits(31, 0));
  const tlb_entry_vld_part_457 = demap_hit.bits(32).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_458 = m.mux(tlb_entry_vld_part_457, tlb_entry_vld_part_456, tlb_entry_vld_part_455);
  const tlb_entry_vld_part_459 = m.cat(tlb_entry_vld_part_458.bits(63, 33), m.lit(0, 1), tlb_entry_vld_part_458.bits(31, 0));
  const tlb_entry_vld_part_460 = m.mux(async_reset, tlb_entry_vld_part_459, tlb_entry_vld_part_458);
  const tlb_entry_vld_part_461 = tlb_entry_vld_part_460.bits(32, 0);
  const tlb_entry_vld_part_462 = tlb_entry_vld_part_460.bits(63, 34);
  const tlb_entry_vld_part_463 = m.cat(tlb_entry_vld_part_462, m.lit(0, 1), tlb_entry_vld_part_461);
  const tlb_entry_vld_part_464 = ademap_hit.bits(33).and(wr_vld);
  const tlb_entry_vld_part_465 = m.mux(tlb_entry_vld_part_464, tlb_entry_vld_part_463, tlb_entry_vld_part_460);
  const tlb_entry_vld_part_466 = m.cat(tlb_entry_vld_part_462, tlb_entry_vld_part_3, tlb_entry_vld_part_461);
  const tlb_entry_vld_part_467 = rw_index_vld.and(rw_wdline.bits(33)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(33)));
  const tlb_entry_vld_part_468 = tlb_entry_vld_part_467.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_469 = m.mux(tlb_entry_vld_part_468, tlb_entry_vld_part_466, tlb_entry_vld_part_465);
  const tlb_entry_vld_part_470 = m.cat(tlb_entry_vld_part_469.bits(63, 34), m.lit(0, 1), tlb_entry_vld_part_469.bits(32, 0));
  const tlb_entry_vld_part_471 = demap_hit.bits(33).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_472 = m.mux(tlb_entry_vld_part_471, tlb_entry_vld_part_470, tlb_entry_vld_part_469);
  const tlb_entry_vld_part_473 = m.cat(tlb_entry_vld_part_472.bits(63, 34), m.lit(0, 1), tlb_entry_vld_part_472.bits(32, 0));
  const tlb_entry_vld_part_474 = m.mux(async_reset, tlb_entry_vld_part_473, tlb_entry_vld_part_472);
  const tlb_entry_vld_part_475 = tlb_entry_vld_part_474.bits(33, 0);
  const tlb_entry_vld_part_476 = tlb_entry_vld_part_474.bits(63, 35);
  const tlb_entry_vld_part_477 = m.cat(tlb_entry_vld_part_476, m.lit(0, 1), tlb_entry_vld_part_475);
  const tlb_entry_vld_part_478 = ademap_hit.bits(34).and(wr_vld);
  const tlb_entry_vld_part_479 = m.mux(tlb_entry_vld_part_478, tlb_entry_vld_part_477, tlb_entry_vld_part_474);
  const tlb_entry_vld_part_480 = m.cat(tlb_entry_vld_part_476, tlb_entry_vld_part_3, tlb_entry_vld_part_475);
  const tlb_entry_vld_part_481 = rw_index_vld.and(rw_wdline.bits(34)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(34)));
  const tlb_entry_vld_part_482 = tlb_entry_vld_part_481.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_483 = m.mux(tlb_entry_vld_part_482, tlb_entry_vld_part_480, tlb_entry_vld_part_479);
  const tlb_entry_vld_part_484 = m.cat(tlb_entry_vld_part_483.bits(63, 35), m.lit(0, 1), tlb_entry_vld_part_483.bits(33, 0));
  const tlb_entry_vld_part_485 = demap_hit.bits(34).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_486 = m.mux(tlb_entry_vld_part_485, tlb_entry_vld_part_484, tlb_entry_vld_part_483);
  const tlb_entry_vld_part_487 = m.cat(tlb_entry_vld_part_486.bits(63, 35), m.lit(0, 1), tlb_entry_vld_part_486.bits(33, 0));
  const tlb_entry_vld_part_488 = m.mux(async_reset, tlb_entry_vld_part_487, tlb_entry_vld_part_486);
  const tlb_entry_vld_part_489 = tlb_entry_vld_part_488.bits(34, 0);
  const tlb_entry_vld_part_490 = tlb_entry_vld_part_488.bits(63, 36);
  const tlb_entry_vld_part_491 = m.cat(tlb_entry_vld_part_490, m.lit(0, 1), tlb_entry_vld_part_489);
  const tlb_entry_vld_part_492 = ademap_hit.bits(35).and(wr_vld);
  const tlb_entry_vld_part_493 = m.mux(tlb_entry_vld_part_492, tlb_entry_vld_part_491, tlb_entry_vld_part_488);
  const tlb_entry_vld_part_494 = m.cat(tlb_entry_vld_part_490, tlb_entry_vld_part_3, tlb_entry_vld_part_489);
  const tlb_entry_vld_part_495 = rw_index_vld.and(rw_wdline.bits(35)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(35)));
  const tlb_entry_vld_part_496 = tlb_entry_vld_part_495.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_497 = m.mux(tlb_entry_vld_part_496, tlb_entry_vld_part_494, tlb_entry_vld_part_493);
  const tlb_entry_vld_part_498 = m.cat(tlb_entry_vld_part_497.bits(63, 36), m.lit(0, 1), tlb_entry_vld_part_497.bits(34, 0));
  const tlb_entry_vld_part_499 = demap_hit.bits(35).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_500 = m.mux(tlb_entry_vld_part_499, tlb_entry_vld_part_498, tlb_entry_vld_part_497);
  const tlb_entry_vld_part_501 = m.cat(tlb_entry_vld_part_500.bits(63, 36), m.lit(0, 1), tlb_entry_vld_part_500.bits(34, 0));
  const tlb_entry_vld_part_502 = m.mux(async_reset, tlb_entry_vld_part_501, tlb_entry_vld_part_500);
  const tlb_entry_vld_part_503 = tlb_entry_vld_part_502.bits(35, 0);
  const tlb_entry_vld_part_504 = tlb_entry_vld_part_502.bits(63, 37);
  const tlb_entry_vld_part_505 = m.cat(tlb_entry_vld_part_504, m.lit(0, 1), tlb_entry_vld_part_503);
  const tlb_entry_vld_part_506 = ademap_hit.bits(36).and(wr_vld);
  const tlb_entry_vld_part_507 = m.mux(tlb_entry_vld_part_506, tlb_entry_vld_part_505, tlb_entry_vld_part_502);
  const tlb_entry_vld_part_508 = m.cat(tlb_entry_vld_part_504, tlb_entry_vld_part_3, tlb_entry_vld_part_503);
  const tlb_entry_vld_part_509 = rw_index_vld.and(rw_wdline.bits(36)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(36)));
  const tlb_entry_vld_part_510 = tlb_entry_vld_part_509.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_511 = m.mux(tlb_entry_vld_part_510, tlb_entry_vld_part_508, tlb_entry_vld_part_507);
  const tlb_entry_vld_part_512 = m.cat(tlb_entry_vld_part_511.bits(63, 37), m.lit(0, 1), tlb_entry_vld_part_511.bits(35, 0));
  const tlb_entry_vld_part_513 = demap_hit.bits(36).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_514 = m.mux(tlb_entry_vld_part_513, tlb_entry_vld_part_512, tlb_entry_vld_part_511);
  const tlb_entry_vld_part_515 = m.cat(tlb_entry_vld_part_514.bits(63, 37), m.lit(0, 1), tlb_entry_vld_part_514.bits(35, 0));
  const tlb_entry_vld_part_516 = m.mux(async_reset, tlb_entry_vld_part_515, tlb_entry_vld_part_514);
  const tlb_entry_vld_part_517 = tlb_entry_vld_part_516.bits(36, 0);
  const tlb_entry_vld_part_518 = tlb_entry_vld_part_516.bits(63, 38);
  const tlb_entry_vld_part_519 = m.cat(tlb_entry_vld_part_518, m.lit(0, 1), tlb_entry_vld_part_517);
  const tlb_entry_vld_part_520 = ademap_hit.bits(37).and(wr_vld);
  const tlb_entry_vld_part_521 = m.mux(tlb_entry_vld_part_520, tlb_entry_vld_part_519, tlb_entry_vld_part_516);
  const tlb_entry_vld_part_522 = m.cat(tlb_entry_vld_part_518, tlb_entry_vld_part_3, tlb_entry_vld_part_517);
  const tlb_entry_vld_part_523 = rw_index_vld.and(rw_wdline.bits(37)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(37)));
  const tlb_entry_vld_part_524 = tlb_entry_vld_part_523.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_525 = m.mux(tlb_entry_vld_part_524, tlb_entry_vld_part_522, tlb_entry_vld_part_521);
  const tlb_entry_vld_part_526 = m.cat(tlb_entry_vld_part_525.bits(63, 38), m.lit(0, 1), tlb_entry_vld_part_525.bits(36, 0));
  const tlb_entry_vld_part_527 = demap_hit.bits(37).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_528 = m.mux(tlb_entry_vld_part_527, tlb_entry_vld_part_526, tlb_entry_vld_part_525);
  const tlb_entry_vld_part_529 = m.cat(tlb_entry_vld_part_528.bits(63, 38), m.lit(0, 1), tlb_entry_vld_part_528.bits(36, 0));
  const tlb_entry_vld_part_530 = m.mux(async_reset, tlb_entry_vld_part_529, tlb_entry_vld_part_528);
  const tlb_entry_vld_part_531 = tlb_entry_vld_part_530.bits(37, 0);
  const tlb_entry_vld_part_532 = tlb_entry_vld_part_530.bits(63, 39);
  const tlb_entry_vld_part_533 = m.cat(tlb_entry_vld_part_532, m.lit(0, 1), tlb_entry_vld_part_531);
  const tlb_entry_vld_part_534 = ademap_hit.bits(38).and(wr_vld);
  const tlb_entry_vld_part_535 = m.mux(tlb_entry_vld_part_534, tlb_entry_vld_part_533, tlb_entry_vld_part_530);
  const tlb_entry_vld_part_536 = m.cat(tlb_entry_vld_part_532, tlb_entry_vld_part_3, tlb_entry_vld_part_531);
  const tlb_entry_vld_part_537 = rw_index_vld.and(rw_wdline.bits(38)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(38)));
  const tlb_entry_vld_part_538 = tlb_entry_vld_part_537.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_539 = m.mux(tlb_entry_vld_part_538, tlb_entry_vld_part_536, tlb_entry_vld_part_535);
  const tlb_entry_vld_part_540 = m.cat(tlb_entry_vld_part_539.bits(63, 39), m.lit(0, 1), tlb_entry_vld_part_539.bits(37, 0));
  const tlb_entry_vld_part_541 = demap_hit.bits(38).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_542 = m.mux(tlb_entry_vld_part_541, tlb_entry_vld_part_540, tlb_entry_vld_part_539);
  const tlb_entry_vld_part_543 = m.cat(tlb_entry_vld_part_542.bits(63, 39), m.lit(0, 1), tlb_entry_vld_part_542.bits(37, 0));
  const tlb_entry_vld_part_544 = m.mux(async_reset, tlb_entry_vld_part_543, tlb_entry_vld_part_542);
  const tlb_entry_vld_part_545 = tlb_entry_vld_part_544.bits(38, 0);
  const tlb_entry_vld_part_546 = tlb_entry_vld_part_544.bits(63, 40);
  const tlb_entry_vld_part_547 = m.cat(tlb_entry_vld_part_546, m.lit(0, 1), tlb_entry_vld_part_545);
  const tlb_entry_vld_part_548 = ademap_hit.bits(39).and(wr_vld);
  const tlb_entry_vld_part_549 = m.mux(tlb_entry_vld_part_548, tlb_entry_vld_part_547, tlb_entry_vld_part_544);
  const tlb_entry_vld_part_550 = m.cat(tlb_entry_vld_part_546, tlb_entry_vld_part_3, tlb_entry_vld_part_545);
  const tlb_entry_vld_part_551 = rw_index_vld.and(rw_wdline.bits(39)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(39)));
  const tlb_entry_vld_part_552 = tlb_entry_vld_part_551.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_553 = m.mux(tlb_entry_vld_part_552, tlb_entry_vld_part_550, tlb_entry_vld_part_549);
  const tlb_entry_vld_part_554 = m.cat(tlb_entry_vld_part_553.bits(63, 40), m.lit(0, 1), tlb_entry_vld_part_553.bits(38, 0));
  const tlb_entry_vld_part_555 = demap_hit.bits(39).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_556 = m.mux(tlb_entry_vld_part_555, tlb_entry_vld_part_554, tlb_entry_vld_part_553);
  const tlb_entry_vld_part_557 = m.cat(tlb_entry_vld_part_556.bits(63, 40), m.lit(0, 1), tlb_entry_vld_part_556.bits(38, 0));
  const tlb_entry_vld_part_558 = m.mux(async_reset, tlb_entry_vld_part_557, tlb_entry_vld_part_556);
  const tlb_entry_vld_part_559 = tlb_entry_vld_part_558.bits(39, 0);
  const tlb_entry_vld_part_560 = tlb_entry_vld_part_558.bits(63, 41);
  const tlb_entry_vld_part_561 = m.cat(tlb_entry_vld_part_560, m.lit(0, 1), tlb_entry_vld_part_559);
  const tlb_entry_vld_part_562 = ademap_hit.bits(40).and(wr_vld);
  const tlb_entry_vld_part_563 = m.mux(tlb_entry_vld_part_562, tlb_entry_vld_part_561, tlb_entry_vld_part_558);
  const tlb_entry_vld_part_564 = m.cat(tlb_entry_vld_part_560, tlb_entry_vld_part_3, tlb_entry_vld_part_559);
  const tlb_entry_vld_part_565 = rw_index_vld.and(rw_wdline.bits(40)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(40)));
  const tlb_entry_vld_part_566 = tlb_entry_vld_part_565.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_567 = m.mux(tlb_entry_vld_part_566, tlb_entry_vld_part_564, tlb_entry_vld_part_563);
  const tlb_entry_vld_part_568 = m.cat(tlb_entry_vld_part_567.bits(63, 41), m.lit(0, 1), tlb_entry_vld_part_567.bits(39, 0));
  const tlb_entry_vld_part_569 = demap_hit.bits(40).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_570 = m.mux(tlb_entry_vld_part_569, tlb_entry_vld_part_568, tlb_entry_vld_part_567);
  const tlb_entry_vld_part_571 = m.cat(tlb_entry_vld_part_570.bits(63, 41), m.lit(0, 1), tlb_entry_vld_part_570.bits(39, 0));
  const tlb_entry_vld_part_572 = m.mux(async_reset, tlb_entry_vld_part_571, tlb_entry_vld_part_570);
  const tlb_entry_vld_part_573 = tlb_entry_vld_part_572.bits(40, 0);
  const tlb_entry_vld_part_574 = tlb_entry_vld_part_572.bits(63, 42);
  const tlb_entry_vld_part_575 = m.cat(tlb_entry_vld_part_574, m.lit(0, 1), tlb_entry_vld_part_573);
  const tlb_entry_vld_part_576 = ademap_hit.bits(41).and(wr_vld);
  const tlb_entry_vld_part_577 = m.mux(tlb_entry_vld_part_576, tlb_entry_vld_part_575, tlb_entry_vld_part_572);
  const tlb_entry_vld_part_578 = m.cat(tlb_entry_vld_part_574, tlb_entry_vld_part_3, tlb_entry_vld_part_573);
  const tlb_entry_vld_part_579 = rw_index_vld.and(rw_wdline.bits(41)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(41)));
  const tlb_entry_vld_part_580 = tlb_entry_vld_part_579.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_581 = m.mux(tlb_entry_vld_part_580, tlb_entry_vld_part_578, tlb_entry_vld_part_577);
  const tlb_entry_vld_part_582 = m.cat(tlb_entry_vld_part_581.bits(63, 42), m.lit(0, 1), tlb_entry_vld_part_581.bits(40, 0));
  const tlb_entry_vld_part_583 = demap_hit.bits(41).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_584 = m.mux(tlb_entry_vld_part_583, tlb_entry_vld_part_582, tlb_entry_vld_part_581);
  const tlb_entry_vld_part_585 = m.cat(tlb_entry_vld_part_584.bits(63, 42), m.lit(0, 1), tlb_entry_vld_part_584.bits(40, 0));
  const tlb_entry_vld_part_586 = m.mux(async_reset, tlb_entry_vld_part_585, tlb_entry_vld_part_584);
  const tlb_entry_vld_part_587 = tlb_entry_vld_part_586.bits(41, 0);
  const tlb_entry_vld_part_588 = tlb_entry_vld_part_586.bits(63, 43);
  const tlb_entry_vld_part_589 = m.cat(tlb_entry_vld_part_588, m.lit(0, 1), tlb_entry_vld_part_587);
  const tlb_entry_vld_part_590 = ademap_hit.bits(42).and(wr_vld);
  const tlb_entry_vld_part_591 = m.mux(tlb_entry_vld_part_590, tlb_entry_vld_part_589, tlb_entry_vld_part_586);
  const tlb_entry_vld_part_592 = m.cat(tlb_entry_vld_part_588, tlb_entry_vld_part_3, tlb_entry_vld_part_587);
  const tlb_entry_vld_part_593 = rw_index_vld.and(rw_wdline.bits(42)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(42)));
  const tlb_entry_vld_part_594 = tlb_entry_vld_part_593.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_595 = m.mux(tlb_entry_vld_part_594, tlb_entry_vld_part_592, tlb_entry_vld_part_591);
  const tlb_entry_vld_part_596 = m.cat(tlb_entry_vld_part_595.bits(63, 43), m.lit(0, 1), tlb_entry_vld_part_595.bits(41, 0));
  const tlb_entry_vld_part_597 = demap_hit.bits(42).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_598 = m.mux(tlb_entry_vld_part_597, tlb_entry_vld_part_596, tlb_entry_vld_part_595);
  const tlb_entry_vld_part_599 = m.cat(tlb_entry_vld_part_598.bits(63, 43), m.lit(0, 1), tlb_entry_vld_part_598.bits(41, 0));
  const tlb_entry_vld_part_600 = m.mux(async_reset, tlb_entry_vld_part_599, tlb_entry_vld_part_598);
  const tlb_entry_vld_part_601 = tlb_entry_vld_part_600.bits(42, 0);
  const tlb_entry_vld_part_602 = tlb_entry_vld_part_600.bits(63, 44);
  const tlb_entry_vld_part_603 = m.cat(tlb_entry_vld_part_602, m.lit(0, 1), tlb_entry_vld_part_601);
  const tlb_entry_vld_part_604 = ademap_hit.bits(43).and(wr_vld);
  const tlb_entry_vld_part_605 = m.mux(tlb_entry_vld_part_604, tlb_entry_vld_part_603, tlb_entry_vld_part_600);
  const tlb_entry_vld_part_606 = m.cat(tlb_entry_vld_part_602, tlb_entry_vld_part_3, tlb_entry_vld_part_601);
  const tlb_entry_vld_part_607 = rw_index_vld.and(rw_wdline.bits(43)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(43)));
  const tlb_entry_vld_part_608 = tlb_entry_vld_part_607.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_609 = m.mux(tlb_entry_vld_part_608, tlb_entry_vld_part_606, tlb_entry_vld_part_605);
  const tlb_entry_vld_part_610 = m.cat(tlb_entry_vld_part_609.bits(63, 44), m.lit(0, 1), tlb_entry_vld_part_609.bits(42, 0));
  const tlb_entry_vld_part_611 = demap_hit.bits(43).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_612 = m.mux(tlb_entry_vld_part_611, tlb_entry_vld_part_610, tlb_entry_vld_part_609);
  const tlb_entry_vld_part_613 = m.cat(tlb_entry_vld_part_612.bits(63, 44), m.lit(0, 1), tlb_entry_vld_part_612.bits(42, 0));
  const tlb_entry_vld_part_614 = m.mux(async_reset, tlb_entry_vld_part_613, tlb_entry_vld_part_612);
  const tlb_entry_vld_part_615 = tlb_entry_vld_part_614.bits(43, 0);
  const tlb_entry_vld_part_616 = tlb_entry_vld_part_614.bits(63, 45);
  const tlb_entry_vld_part_617 = m.cat(tlb_entry_vld_part_616, m.lit(0, 1), tlb_entry_vld_part_615);
  const tlb_entry_vld_part_618 = ademap_hit.bits(44).and(wr_vld);
  const tlb_entry_vld_part_619 = m.mux(tlb_entry_vld_part_618, tlb_entry_vld_part_617, tlb_entry_vld_part_614);
  const tlb_entry_vld_part_620 = m.cat(tlb_entry_vld_part_616, tlb_entry_vld_part_3, tlb_entry_vld_part_615);
  const tlb_entry_vld_part_621 = rw_index_vld.and(rw_wdline.bits(44)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(44)));
  const tlb_entry_vld_part_622 = tlb_entry_vld_part_621.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_623 = m.mux(tlb_entry_vld_part_622, tlb_entry_vld_part_620, tlb_entry_vld_part_619);
  const tlb_entry_vld_part_624 = m.cat(tlb_entry_vld_part_623.bits(63, 45), m.lit(0, 1), tlb_entry_vld_part_623.bits(43, 0));
  const tlb_entry_vld_part_625 = demap_hit.bits(44).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_626 = m.mux(tlb_entry_vld_part_625, tlb_entry_vld_part_624, tlb_entry_vld_part_623);
  const tlb_entry_vld_part_627 = m.cat(tlb_entry_vld_part_626.bits(63, 45), m.lit(0, 1), tlb_entry_vld_part_626.bits(43, 0));
  const tlb_entry_vld_part_628 = m.mux(async_reset, tlb_entry_vld_part_627, tlb_entry_vld_part_626);
  const tlb_entry_vld_part_629 = tlb_entry_vld_part_628.bits(44, 0);
  const tlb_entry_vld_part_630 = tlb_entry_vld_part_628.bits(63, 46);
  const tlb_entry_vld_part_631 = m.cat(tlb_entry_vld_part_630, m.lit(0, 1), tlb_entry_vld_part_629);
  const tlb_entry_vld_part_632 = ademap_hit.bits(45).and(wr_vld);
  const tlb_entry_vld_part_633 = m.mux(tlb_entry_vld_part_632, tlb_entry_vld_part_631, tlb_entry_vld_part_628);
  const tlb_entry_vld_part_634 = m.cat(tlb_entry_vld_part_630, tlb_entry_vld_part_3, tlb_entry_vld_part_629);
  const tlb_entry_vld_part_635 = rw_index_vld.and(rw_wdline.bits(45)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(45)));
  const tlb_entry_vld_part_636 = tlb_entry_vld_part_635.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_637 = m.mux(tlb_entry_vld_part_636, tlb_entry_vld_part_634, tlb_entry_vld_part_633);
  const tlb_entry_vld_part_638 = m.cat(tlb_entry_vld_part_637.bits(63, 46), m.lit(0, 1), tlb_entry_vld_part_637.bits(44, 0));
  const tlb_entry_vld_part_639 = demap_hit.bits(45).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_640 = m.mux(tlb_entry_vld_part_639, tlb_entry_vld_part_638, tlb_entry_vld_part_637);
  const tlb_entry_vld_part_641 = m.cat(tlb_entry_vld_part_640.bits(63, 46), m.lit(0, 1), tlb_entry_vld_part_640.bits(44, 0));
  const tlb_entry_vld_part_642 = m.mux(async_reset, tlb_entry_vld_part_641, tlb_entry_vld_part_640);
  const tlb_entry_vld_part_643 = tlb_entry_vld_part_642.bits(45, 0);
  const tlb_entry_vld_part_644 = tlb_entry_vld_part_642.bits(63, 47);
  const tlb_entry_vld_part_645 = m.cat(tlb_entry_vld_part_644, m.lit(0, 1), tlb_entry_vld_part_643);
  const tlb_entry_vld_part_646 = ademap_hit.bits(46).and(wr_vld);
  const tlb_entry_vld_part_647 = m.mux(tlb_entry_vld_part_646, tlb_entry_vld_part_645, tlb_entry_vld_part_642);
  const tlb_entry_vld_part_648 = m.cat(tlb_entry_vld_part_644, tlb_entry_vld_part_3, tlb_entry_vld_part_643);
  const tlb_entry_vld_part_649 = rw_index_vld.and(rw_wdline.bits(46)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(46)));
  const tlb_entry_vld_part_650 = tlb_entry_vld_part_649.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_651 = m.mux(tlb_entry_vld_part_650, tlb_entry_vld_part_648, tlb_entry_vld_part_647);
  const tlb_entry_vld_part_652 = m.cat(tlb_entry_vld_part_651.bits(63, 47), m.lit(0, 1), tlb_entry_vld_part_651.bits(45, 0));
  const tlb_entry_vld_part_653 = demap_hit.bits(46).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_654 = m.mux(tlb_entry_vld_part_653, tlb_entry_vld_part_652, tlb_entry_vld_part_651);
  const tlb_entry_vld_part_655 = m.cat(tlb_entry_vld_part_654.bits(63, 47), m.lit(0, 1), tlb_entry_vld_part_654.bits(45, 0));
  const tlb_entry_vld_part_656 = m.mux(async_reset, tlb_entry_vld_part_655, tlb_entry_vld_part_654);
  const tlb_entry_vld_part_657 = tlb_entry_vld_part_656.bits(46, 0);
  const tlb_entry_vld_part_658 = tlb_entry_vld_part_656.bits(63, 48);
  const tlb_entry_vld_part_659 = m.cat(tlb_entry_vld_part_658, m.lit(0, 1), tlb_entry_vld_part_657);
  const tlb_entry_vld_part_660 = ademap_hit.bits(47).and(wr_vld);
  const tlb_entry_vld_part_661 = m.mux(tlb_entry_vld_part_660, tlb_entry_vld_part_659, tlb_entry_vld_part_656);
  const tlb_entry_vld_part_662 = m.cat(tlb_entry_vld_part_658, tlb_entry_vld_part_3, tlb_entry_vld_part_657);
  const tlb_entry_vld_part_663 = rw_index_vld.and(rw_wdline.bits(47)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(47)));
  const tlb_entry_vld_part_664 = tlb_entry_vld_part_663.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_665 = m.mux(tlb_entry_vld_part_664, tlb_entry_vld_part_662, tlb_entry_vld_part_661);
  const tlb_entry_vld_part_666 = m.cat(tlb_entry_vld_part_665.bits(63, 48), m.lit(0, 1), tlb_entry_vld_part_665.bits(46, 0));
  const tlb_entry_vld_part_667 = demap_hit.bits(47).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_668 = m.mux(tlb_entry_vld_part_667, tlb_entry_vld_part_666, tlb_entry_vld_part_665);
  const tlb_entry_vld_part_669 = m.cat(tlb_entry_vld_part_668.bits(63, 48), m.lit(0, 1), tlb_entry_vld_part_668.bits(46, 0));
  const tlb_entry_vld_part_670 = m.mux(async_reset, tlb_entry_vld_part_669, tlb_entry_vld_part_668);
  const tlb_entry_vld_part_671 = tlb_entry_vld_part_670.bits(47, 0);
  const tlb_entry_vld_part_672 = tlb_entry_vld_part_670.bits(63, 49);
  const tlb_entry_vld_part_673 = m.cat(tlb_entry_vld_part_672, m.lit(0, 1), tlb_entry_vld_part_671);
  const tlb_entry_vld_part_674 = ademap_hit.bits(48).and(wr_vld);
  const tlb_entry_vld_part_675 = m.mux(tlb_entry_vld_part_674, tlb_entry_vld_part_673, tlb_entry_vld_part_670);
  const tlb_entry_vld_part_676 = m.cat(tlb_entry_vld_part_672, tlb_entry_vld_part_3, tlb_entry_vld_part_671);
  const tlb_entry_vld_part_677 = rw_index_vld.and(rw_wdline.bits(48)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(48)));
  const tlb_entry_vld_part_678 = tlb_entry_vld_part_677.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_679 = m.mux(tlb_entry_vld_part_678, tlb_entry_vld_part_676, tlb_entry_vld_part_675);
  const tlb_entry_vld_part_680 = m.cat(tlb_entry_vld_part_679.bits(63, 49), m.lit(0, 1), tlb_entry_vld_part_679.bits(47, 0));
  const tlb_entry_vld_part_681 = demap_hit.bits(48).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_682 = m.mux(tlb_entry_vld_part_681, tlb_entry_vld_part_680, tlb_entry_vld_part_679);
  const tlb_entry_vld_part_683 = m.cat(tlb_entry_vld_part_682.bits(63, 49), m.lit(0, 1), tlb_entry_vld_part_682.bits(47, 0));
  const tlb_entry_vld_part_684 = m.mux(async_reset, tlb_entry_vld_part_683, tlb_entry_vld_part_682);
  const tlb_entry_vld_part_685 = tlb_entry_vld_part_684.bits(48, 0);
  const tlb_entry_vld_part_686 = tlb_entry_vld_part_684.bits(63, 50);
  const tlb_entry_vld_part_687 = m.cat(tlb_entry_vld_part_686, m.lit(0, 1), tlb_entry_vld_part_685);
  const tlb_entry_vld_part_688 = ademap_hit.bits(49).and(wr_vld);
  const tlb_entry_vld_part_689 = m.mux(tlb_entry_vld_part_688, tlb_entry_vld_part_687, tlb_entry_vld_part_684);
  const tlb_entry_vld_part_690 = m.cat(tlb_entry_vld_part_686, tlb_entry_vld_part_3, tlb_entry_vld_part_685);
  const tlb_entry_vld_part_691 = rw_index_vld.and(rw_wdline.bits(49)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(49)));
  const tlb_entry_vld_part_692 = tlb_entry_vld_part_691.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_693 = m.mux(tlb_entry_vld_part_692, tlb_entry_vld_part_690, tlb_entry_vld_part_689);
  const tlb_entry_vld_part_694 = m.cat(tlb_entry_vld_part_693.bits(63, 50), m.lit(0, 1), tlb_entry_vld_part_693.bits(48, 0));
  const tlb_entry_vld_part_695 = demap_hit.bits(49).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_696 = m.mux(tlb_entry_vld_part_695, tlb_entry_vld_part_694, tlb_entry_vld_part_693);
  const tlb_entry_vld_part_697 = m.cat(tlb_entry_vld_part_696.bits(63, 50), m.lit(0, 1), tlb_entry_vld_part_696.bits(48, 0));
  const tlb_entry_vld_part_698 = m.mux(async_reset, tlb_entry_vld_part_697, tlb_entry_vld_part_696);
  const tlb_entry_vld_part_699 = tlb_entry_vld_part_698.bits(49, 0);
  const tlb_entry_vld_part_700 = tlb_entry_vld_part_698.bits(63, 51);
  const tlb_entry_vld_part_701 = m.cat(tlb_entry_vld_part_700, m.lit(0, 1), tlb_entry_vld_part_699);
  const tlb_entry_vld_part_702 = ademap_hit.bits(50).and(wr_vld);
  const tlb_entry_vld_part_703 = m.mux(tlb_entry_vld_part_702, tlb_entry_vld_part_701, tlb_entry_vld_part_698);
  const tlb_entry_vld_part_704 = m.cat(tlb_entry_vld_part_700, tlb_entry_vld_part_3, tlb_entry_vld_part_699);
  const tlb_entry_vld_part_705 = rw_index_vld.and(rw_wdline.bits(50)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(50)));
  const tlb_entry_vld_part_706 = tlb_entry_vld_part_705.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_707 = m.mux(tlb_entry_vld_part_706, tlb_entry_vld_part_704, tlb_entry_vld_part_703);
  const tlb_entry_vld_part_708 = m.cat(tlb_entry_vld_part_707.bits(63, 51), m.lit(0, 1), tlb_entry_vld_part_707.bits(49, 0));
  const tlb_entry_vld_part_709 = demap_hit.bits(50).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_710 = m.mux(tlb_entry_vld_part_709, tlb_entry_vld_part_708, tlb_entry_vld_part_707);
  const tlb_entry_vld_part_711 = m.cat(tlb_entry_vld_part_710.bits(63, 51), m.lit(0, 1), tlb_entry_vld_part_710.bits(49, 0));
  const tlb_entry_vld_part_712 = m.mux(async_reset, tlb_entry_vld_part_711, tlb_entry_vld_part_710);
  const tlb_entry_vld_part_713 = tlb_entry_vld_part_712.bits(50, 0);
  const tlb_entry_vld_part_714 = tlb_entry_vld_part_712.bits(63, 52);
  const tlb_entry_vld_part_715 = m.cat(tlb_entry_vld_part_714, m.lit(0, 1), tlb_entry_vld_part_713);
  const tlb_entry_vld_part_716 = ademap_hit.bits(51).and(wr_vld);
  const tlb_entry_vld_part_717 = m.mux(tlb_entry_vld_part_716, tlb_entry_vld_part_715, tlb_entry_vld_part_712);
  const tlb_entry_vld_part_718 = m.cat(tlb_entry_vld_part_714, tlb_entry_vld_part_3, tlb_entry_vld_part_713);
  const tlb_entry_vld_part_719 = rw_index_vld.and(rw_wdline.bits(51)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(51)));
  const tlb_entry_vld_part_720 = tlb_entry_vld_part_719.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_721 = m.mux(tlb_entry_vld_part_720, tlb_entry_vld_part_718, tlb_entry_vld_part_717);
  const tlb_entry_vld_part_722 = m.cat(tlb_entry_vld_part_721.bits(63, 52), m.lit(0, 1), tlb_entry_vld_part_721.bits(50, 0));
  const tlb_entry_vld_part_723 = demap_hit.bits(51).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_724 = m.mux(tlb_entry_vld_part_723, tlb_entry_vld_part_722, tlb_entry_vld_part_721);
  const tlb_entry_vld_part_725 = m.cat(tlb_entry_vld_part_724.bits(63, 52), m.lit(0, 1), tlb_entry_vld_part_724.bits(50, 0));
  const tlb_entry_vld_part_726 = m.mux(async_reset, tlb_entry_vld_part_725, tlb_entry_vld_part_724);
  const tlb_entry_vld_part_727 = tlb_entry_vld_part_726.bits(51, 0);
  const tlb_entry_vld_part_728 = tlb_entry_vld_part_726.bits(63, 53);
  const tlb_entry_vld_part_729 = m.cat(tlb_entry_vld_part_728, m.lit(0, 1), tlb_entry_vld_part_727);
  const tlb_entry_vld_part_730 = ademap_hit.bits(52).and(wr_vld);
  const tlb_entry_vld_part_731 = m.mux(tlb_entry_vld_part_730, tlb_entry_vld_part_729, tlb_entry_vld_part_726);
  const tlb_entry_vld_part_732 = m.cat(tlb_entry_vld_part_728, tlb_entry_vld_part_3, tlb_entry_vld_part_727);
  const tlb_entry_vld_part_733 = rw_index_vld.and(rw_wdline.bits(52)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(52)));
  const tlb_entry_vld_part_734 = tlb_entry_vld_part_733.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_735 = m.mux(tlb_entry_vld_part_734, tlb_entry_vld_part_732, tlb_entry_vld_part_731);
  const tlb_entry_vld_part_736 = m.cat(tlb_entry_vld_part_735.bits(63, 53), m.lit(0, 1), tlb_entry_vld_part_735.bits(51, 0));
  const tlb_entry_vld_part_737 = demap_hit.bits(52).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_738 = m.mux(tlb_entry_vld_part_737, tlb_entry_vld_part_736, tlb_entry_vld_part_735);
  const tlb_entry_vld_part_739 = m.cat(tlb_entry_vld_part_738.bits(63, 53), m.lit(0, 1), tlb_entry_vld_part_738.bits(51, 0));
  const tlb_entry_vld_part_740 = m.mux(async_reset, tlb_entry_vld_part_739, tlb_entry_vld_part_738);
  const tlb_entry_vld_part_741 = tlb_entry_vld_part_740.bits(52, 0);
  const tlb_entry_vld_part_742 = tlb_entry_vld_part_740.bits(63, 54);
  const tlb_entry_vld_part_743 = m.cat(tlb_entry_vld_part_742, m.lit(0, 1), tlb_entry_vld_part_741);
  const tlb_entry_vld_part_744 = ademap_hit.bits(53).and(wr_vld);
  const tlb_entry_vld_part_745 = m.mux(tlb_entry_vld_part_744, tlb_entry_vld_part_743, tlb_entry_vld_part_740);
  const tlb_entry_vld_part_746 = m.cat(tlb_entry_vld_part_742, tlb_entry_vld_part_3, tlb_entry_vld_part_741);
  const tlb_entry_vld_part_747 = rw_index_vld.and(rw_wdline.bits(53)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(53)));
  const tlb_entry_vld_part_748 = tlb_entry_vld_part_747.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_749 = m.mux(tlb_entry_vld_part_748, tlb_entry_vld_part_746, tlb_entry_vld_part_745);
  const tlb_entry_vld_part_750 = m.cat(tlb_entry_vld_part_749.bits(63, 54), m.lit(0, 1), tlb_entry_vld_part_749.bits(52, 0));
  const tlb_entry_vld_part_751 = demap_hit.bits(53).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_752 = m.mux(tlb_entry_vld_part_751, tlb_entry_vld_part_750, tlb_entry_vld_part_749);
  const tlb_entry_vld_part_753 = m.cat(tlb_entry_vld_part_752.bits(63, 54), m.lit(0, 1), tlb_entry_vld_part_752.bits(52, 0));
  const tlb_entry_vld_part_754 = m.mux(async_reset, tlb_entry_vld_part_753, tlb_entry_vld_part_752);
  const tlb_entry_vld_part_755 = tlb_entry_vld_part_754.bits(53, 0);
  const tlb_entry_vld_part_756 = tlb_entry_vld_part_754.bits(63, 55);
  const tlb_entry_vld_part_757 = m.cat(tlb_entry_vld_part_756, m.lit(0, 1), tlb_entry_vld_part_755);
  const tlb_entry_vld_part_758 = ademap_hit.bits(54).and(wr_vld);
  const tlb_entry_vld_part_759 = m.mux(tlb_entry_vld_part_758, tlb_entry_vld_part_757, tlb_entry_vld_part_754);
  const tlb_entry_vld_part_760 = m.cat(tlb_entry_vld_part_756, tlb_entry_vld_part_3, tlb_entry_vld_part_755);
  const tlb_entry_vld_part_761 = rw_index_vld.and(rw_wdline.bits(54)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(54)));
  const tlb_entry_vld_part_762 = tlb_entry_vld_part_761.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_763 = m.mux(tlb_entry_vld_part_762, tlb_entry_vld_part_760, tlb_entry_vld_part_759);
  const tlb_entry_vld_part_764 = m.cat(tlb_entry_vld_part_763.bits(63, 55), m.lit(0, 1), tlb_entry_vld_part_763.bits(53, 0));
  const tlb_entry_vld_part_765 = demap_hit.bits(54).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_766 = m.mux(tlb_entry_vld_part_765, tlb_entry_vld_part_764, tlb_entry_vld_part_763);
  const tlb_entry_vld_part_767 = m.cat(tlb_entry_vld_part_766.bits(63, 55), m.lit(0, 1), tlb_entry_vld_part_766.bits(53, 0));
  const tlb_entry_vld_part_768 = m.mux(async_reset, tlb_entry_vld_part_767, tlb_entry_vld_part_766);
  const tlb_entry_vld_part_769 = tlb_entry_vld_part_768.bits(54, 0);
  const tlb_entry_vld_part_770 = tlb_entry_vld_part_768.bits(63, 56);
  const tlb_entry_vld_part_771 = m.cat(tlb_entry_vld_part_770, m.lit(0, 1), tlb_entry_vld_part_769);
  const tlb_entry_vld_part_772 = ademap_hit.bits(55).and(wr_vld);
  const tlb_entry_vld_part_773 = m.mux(tlb_entry_vld_part_772, tlb_entry_vld_part_771, tlb_entry_vld_part_768);
  const tlb_entry_vld_part_774 = m.cat(tlb_entry_vld_part_770, tlb_entry_vld_part_3, tlb_entry_vld_part_769);
  const tlb_entry_vld_part_775 = rw_index_vld.and(rw_wdline.bits(55)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(55)));
  const tlb_entry_vld_part_776 = tlb_entry_vld_part_775.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_777 = m.mux(tlb_entry_vld_part_776, tlb_entry_vld_part_774, tlb_entry_vld_part_773);
  const tlb_entry_vld_part_778 = m.cat(tlb_entry_vld_part_777.bits(63, 56), m.lit(0, 1), tlb_entry_vld_part_777.bits(54, 0));
  const tlb_entry_vld_part_779 = demap_hit.bits(55).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_780 = m.mux(tlb_entry_vld_part_779, tlb_entry_vld_part_778, tlb_entry_vld_part_777);
  const tlb_entry_vld_part_781 = m.cat(tlb_entry_vld_part_780.bits(63, 56), m.lit(0, 1), tlb_entry_vld_part_780.bits(54, 0));
  const tlb_entry_vld_part_782 = m.mux(async_reset, tlb_entry_vld_part_781, tlb_entry_vld_part_780);
  const tlb_entry_vld_part_783 = tlb_entry_vld_part_782.bits(55, 0);
  const tlb_entry_vld_part_784 = tlb_entry_vld_part_782.bits(63, 57);
  const tlb_entry_vld_part_785 = m.cat(tlb_entry_vld_part_784, m.lit(0, 1), tlb_entry_vld_part_783);
  const tlb_entry_vld_part_786 = ademap_hit.bits(56).and(wr_vld);
  const tlb_entry_vld_part_787 = m.mux(tlb_entry_vld_part_786, tlb_entry_vld_part_785, tlb_entry_vld_part_782);
  const tlb_entry_vld_part_788 = m.cat(tlb_entry_vld_part_784, tlb_entry_vld_part_3, tlb_entry_vld_part_783);
  const tlb_entry_vld_part_789 = rw_index_vld.and(rw_wdline.bits(56)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(56)));
  const tlb_entry_vld_part_790 = tlb_entry_vld_part_789.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_791 = m.mux(tlb_entry_vld_part_790, tlb_entry_vld_part_788, tlb_entry_vld_part_787);
  const tlb_entry_vld_part_792 = m.cat(tlb_entry_vld_part_791.bits(63, 57), m.lit(0, 1), tlb_entry_vld_part_791.bits(55, 0));
  const tlb_entry_vld_part_793 = demap_hit.bits(56).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_794 = m.mux(tlb_entry_vld_part_793, tlb_entry_vld_part_792, tlb_entry_vld_part_791);
  const tlb_entry_vld_part_795 = m.cat(tlb_entry_vld_part_794.bits(63, 57), m.lit(0, 1), tlb_entry_vld_part_794.bits(55, 0));
  const tlb_entry_vld_part_796 = m.mux(async_reset, tlb_entry_vld_part_795, tlb_entry_vld_part_794);
  const tlb_entry_vld_part_797 = tlb_entry_vld_part_796.bits(56, 0);
  const tlb_entry_vld_part_798 = tlb_entry_vld_part_796.bits(63, 58);
  const tlb_entry_vld_part_799 = m.cat(tlb_entry_vld_part_798, m.lit(0, 1), tlb_entry_vld_part_797);
  const tlb_entry_vld_part_800 = ademap_hit.bits(57).and(wr_vld);
  const tlb_entry_vld_part_801 = m.mux(tlb_entry_vld_part_800, tlb_entry_vld_part_799, tlb_entry_vld_part_796);
  const tlb_entry_vld_part_802 = m.cat(tlb_entry_vld_part_798, tlb_entry_vld_part_3, tlb_entry_vld_part_797);
  const tlb_entry_vld_part_803 = rw_index_vld.and(rw_wdline.bits(57)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(57)));
  const tlb_entry_vld_part_804 = tlb_entry_vld_part_803.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_805 = m.mux(tlb_entry_vld_part_804, tlb_entry_vld_part_802, tlb_entry_vld_part_801);
  const tlb_entry_vld_part_806 = m.cat(tlb_entry_vld_part_805.bits(63, 58), m.lit(0, 1), tlb_entry_vld_part_805.bits(56, 0));
  const tlb_entry_vld_part_807 = demap_hit.bits(57).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_808 = m.mux(tlb_entry_vld_part_807, tlb_entry_vld_part_806, tlb_entry_vld_part_805);
  const tlb_entry_vld_part_809 = m.cat(tlb_entry_vld_part_808.bits(63, 58), m.lit(0, 1), tlb_entry_vld_part_808.bits(56, 0));
  const tlb_entry_vld_part_810 = m.mux(async_reset, tlb_entry_vld_part_809, tlb_entry_vld_part_808);
  const tlb_entry_vld_part_811 = tlb_entry_vld_part_810.bits(57, 0);
  const tlb_entry_vld_part_812 = tlb_entry_vld_part_810.bits(63, 59);
  const tlb_entry_vld_part_813 = m.cat(tlb_entry_vld_part_812, m.lit(0, 1), tlb_entry_vld_part_811);
  const tlb_entry_vld_part_814 = ademap_hit.bits(58).and(wr_vld);
  const tlb_entry_vld_part_815 = m.mux(tlb_entry_vld_part_814, tlb_entry_vld_part_813, tlb_entry_vld_part_810);
  const tlb_entry_vld_part_816 = m.cat(tlb_entry_vld_part_812, tlb_entry_vld_part_3, tlb_entry_vld_part_811);
  const tlb_entry_vld_part_817 = rw_index_vld.and(rw_wdline.bits(58)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(58)));
  const tlb_entry_vld_part_818 = tlb_entry_vld_part_817.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_819 = m.mux(tlb_entry_vld_part_818, tlb_entry_vld_part_816, tlb_entry_vld_part_815);
  const tlb_entry_vld_part_820 = m.cat(tlb_entry_vld_part_819.bits(63, 59), m.lit(0, 1), tlb_entry_vld_part_819.bits(57, 0));
  const tlb_entry_vld_part_821 = demap_hit.bits(58).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_822 = m.mux(tlb_entry_vld_part_821, tlb_entry_vld_part_820, tlb_entry_vld_part_819);
  const tlb_entry_vld_part_823 = m.cat(tlb_entry_vld_part_822.bits(63, 59), m.lit(0, 1), tlb_entry_vld_part_822.bits(57, 0));
  const tlb_entry_vld_part_824 = m.mux(async_reset, tlb_entry_vld_part_823, tlb_entry_vld_part_822);
  const tlb_entry_vld_part_825 = tlb_entry_vld_part_824.bits(58, 0);
  const tlb_entry_vld_part_826 = tlb_entry_vld_part_824.bits(63, 60);
  const tlb_entry_vld_part_827 = m.cat(tlb_entry_vld_part_826, m.lit(0, 1), tlb_entry_vld_part_825);
  const tlb_entry_vld_part_828 = ademap_hit.bits(59).and(wr_vld);
  const tlb_entry_vld_part_829 = m.mux(tlb_entry_vld_part_828, tlb_entry_vld_part_827, tlb_entry_vld_part_824);
  const tlb_entry_vld_part_830 = m.cat(tlb_entry_vld_part_826, tlb_entry_vld_part_3, tlb_entry_vld_part_825);
  const tlb_entry_vld_part_831 = rw_index_vld.and(rw_wdline.bits(59)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(59)));
  const tlb_entry_vld_part_832 = tlb_entry_vld_part_831.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_833 = m.mux(tlb_entry_vld_part_832, tlb_entry_vld_part_830, tlb_entry_vld_part_829);
  const tlb_entry_vld_part_834 = m.cat(tlb_entry_vld_part_833.bits(63, 60), m.lit(0, 1), tlb_entry_vld_part_833.bits(58, 0));
  const tlb_entry_vld_part_835 = demap_hit.bits(59).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_836 = m.mux(tlb_entry_vld_part_835, tlb_entry_vld_part_834, tlb_entry_vld_part_833);
  const tlb_entry_vld_part_837 = m.cat(tlb_entry_vld_part_836.bits(63, 60), m.lit(0, 1), tlb_entry_vld_part_836.bits(58, 0));
  const tlb_entry_vld_part_838 = m.mux(async_reset, tlb_entry_vld_part_837, tlb_entry_vld_part_836);
  const tlb_entry_vld_part_839 = tlb_entry_vld_part_838.bits(59, 0);
  const tlb_entry_vld_part_840 = tlb_entry_vld_part_838.bits(63, 61);
  const tlb_entry_vld_part_841 = m.cat(tlb_entry_vld_part_840, m.lit(0, 1), tlb_entry_vld_part_839);
  const tlb_entry_vld_part_842 = ademap_hit.bits(60).and(wr_vld);
  const tlb_entry_vld_part_843 = m.mux(tlb_entry_vld_part_842, tlb_entry_vld_part_841, tlb_entry_vld_part_838);
  const tlb_entry_vld_part_844 = m.cat(tlb_entry_vld_part_840, tlb_entry_vld_part_3, tlb_entry_vld_part_839);
  const tlb_entry_vld_part_845 = rw_index_vld.and(rw_wdline.bits(60)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(60)));
  const tlb_entry_vld_part_846 = tlb_entry_vld_part_845.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_847 = m.mux(tlb_entry_vld_part_846, tlb_entry_vld_part_844, tlb_entry_vld_part_843);
  const tlb_entry_vld_part_848 = m.cat(tlb_entry_vld_part_847.bits(63, 61), m.lit(0, 1), tlb_entry_vld_part_847.bits(59, 0));
  const tlb_entry_vld_part_849 = demap_hit.bits(60).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_850 = m.mux(tlb_entry_vld_part_849, tlb_entry_vld_part_848, tlb_entry_vld_part_847);
  const tlb_entry_vld_part_851 = m.cat(tlb_entry_vld_part_850.bits(63, 61), m.lit(0, 1), tlb_entry_vld_part_850.bits(59, 0));
  const tlb_entry_vld_part_852 = m.mux(async_reset, tlb_entry_vld_part_851, tlb_entry_vld_part_850);
  const tlb_entry_vld_part_853 = tlb_entry_vld_part_852.bits(60, 0);
  const tlb_entry_vld_part_854 = tlb_entry_vld_part_852.bits(63, 62);
  const tlb_entry_vld_part_855 = m.cat(tlb_entry_vld_part_854, m.lit(0, 1), tlb_entry_vld_part_853);
  const tlb_entry_vld_part_856 = ademap_hit.bits(61).and(wr_vld);
  const tlb_entry_vld_part_857 = m.mux(tlb_entry_vld_part_856, tlb_entry_vld_part_855, tlb_entry_vld_part_852);
  const tlb_entry_vld_part_858 = m.cat(tlb_entry_vld_part_854, tlb_entry_vld_part_3, tlb_entry_vld_part_853);
  const tlb_entry_vld_part_859 = rw_index_vld.and(rw_wdline.bits(61)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(61)));
  const tlb_entry_vld_part_860 = tlb_entry_vld_part_859.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_861 = m.mux(tlb_entry_vld_part_860, tlb_entry_vld_part_858, tlb_entry_vld_part_857);
  const tlb_entry_vld_part_862 = m.cat(tlb_entry_vld_part_861.bits(63, 62), m.lit(0, 1), tlb_entry_vld_part_861.bits(60, 0));
  const tlb_entry_vld_part_863 = demap_hit.bits(61).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_864 = m.mux(tlb_entry_vld_part_863, tlb_entry_vld_part_862, tlb_entry_vld_part_861);
  const tlb_entry_vld_part_865 = m.cat(tlb_entry_vld_part_864.bits(63, 62), m.lit(0, 1), tlb_entry_vld_part_864.bits(60, 0));
  const tlb_entry_vld_part_866 = m.mux(async_reset, tlb_entry_vld_part_865, tlb_entry_vld_part_864);
  const tlb_entry_vld_part_867 = tlb_entry_vld_part_866.bits(61, 0);
  const tlb_entry_vld_part_868 = tlb_entry_vld_part_866.bits(63);
  const tlb_entry_vld_part_869 = m.cat(tlb_entry_vld_part_868, m.lit(0, 1), tlb_entry_vld_part_867);
  const tlb_entry_vld_part_870 = ademap_hit.bits(62).and(wr_vld);
  const tlb_entry_vld_part_871 = m.mux(tlb_entry_vld_part_870, tlb_entry_vld_part_869, tlb_entry_vld_part_866);
  const tlb_entry_vld_part_872 = m.cat(tlb_entry_vld_part_868, tlb_entry_vld_part_3, tlb_entry_vld_part_867);
  const tlb_entry_vld_part_873 = rw_index_vld.and(rw_wdline.bits(62)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(62)));
  const tlb_entry_vld_part_874 = tlb_entry_vld_part_873.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_875 = m.mux(tlb_entry_vld_part_874, tlb_entry_vld_part_872, tlb_entry_vld_part_871);
  const tlb_entry_vld_part_876 = m.cat(tlb_entry_vld_part_875.bits(63), m.lit(0, 1), tlb_entry_vld_part_875.bits(61, 0));
  const tlb_entry_vld_part_877 = demap_hit.bits(62).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_878 = m.mux(tlb_entry_vld_part_877, tlb_entry_vld_part_876, tlb_entry_vld_part_875);
  const tlb_entry_vld_part_879 = m.cat(tlb_entry_vld_part_878.bits(63), m.lit(0, 1), tlb_entry_vld_part_878.bits(61, 0));
  const tlb_entry_vld_part_880 = m.mux(async_reset, tlb_entry_vld_part_879, tlb_entry_vld_part_878);
  const tlb_entry_vld_part_881 = tlb_entry_vld_part_880.bits(62, 0);
  const tlb_entry_vld_part_882 = ademap_hit.bits(63).and(wr_vld);
  const tlb_entry_vld_part_883 = m.mux(tlb_entry_vld_part_882, m.cat(m.lit(0, 1), tlb_entry_vld_part_881), tlb_entry_vld_part_880);
  const tlb_entry_vld_part_884 = rw_index_vld.and(rw_wdline.bits(63)).or(tlb_entry_vld_part_5.and(tlb_entry_replace_d2.bits(63)));
  const tlb_entry_vld_part_885 = tlb_entry_vld_part_884.and(wr_vld).and(tlb_entry_vld_part_4);
  const tlb_entry_vld_part_886 = m.mux(tlb_entry_vld_part_885, m.cat(tlb_entry_vld_part_3, tlb_entry_vld_part_881), tlb_entry_vld_part_883);
  const tlb_entry_vld_part_887 = demap_hit.bits(63).and(tlb_entry_vld_part_9).or(sync_reset);
  const tlb_entry_vld_part_888 = m.mux(tlb_entry_vld_part_887, m.cat(m.lit(0, 1), tlb_entry_vld_part_886.bits(62, 0)), tlb_entry_vld_part_886);
  m.at(source, 435, () => tlb_entry_vld_reg.connect(m.mux(async_reset, m.cat(m.lit(0, 1), tlb_entry_vld_part_888.bits(62, 0)), tlb_entry_vld_part_888)));

  const clk_clock_3 = clk.asClock();
  const va_tag_plus_reg = m.reg("va_tag_plus_reg", 31, { clock: clk_clock_3 });
  m.dontTouch(va_tag_plus_reg);
  va_tag_plus.connect(va_tag_plus_reg);
  m.at(source, 461, () => va_tag_plus_reg.connect(m.mux(hold, va_tag_plus, m.cat(tlb_cam_comp_key, tlb_bypass_va, tlb_bypass))));

  const clk_clock_4 = clk.asClock();
  const vrtl_pgnum_m_reg = m.reg("vrtl_pgnum_m_reg", 30, { clock: clk_clock_4 });
  m.dontTouch(vrtl_pgnum_m_reg);
  vrtl_pgnum_m.connect(vrtl_pgnum_m_reg);
  m.at(source, 471, () => vrtl_pgnum_m_reg.connect(va_tag_plus.bits(30, 1)));
  const bypass_d_reg = m.reg("bypass_d_reg", 1, { clock: clk_clock_4 });
  m.dontTouch(bypass_d_reg);
  bypass_d.connect(bypass_d_reg);
  m.at(source, 471, () => bypass_d_reg.connect(va_tag_plus.bits(0)));

  const clk_clock_5 = clk.asClock();
  const cache_set_vld_g_reg = m.reg("cache_set_vld_g_reg", 4, { clock: clk_clock_5 });
  m.dontTouch(cache_set_vld_g_reg);
  cache_set_vld_g.connect(cache_set_vld_g_reg);
  m.at(source, 502, () => cache_set_vld_g_reg.connect(cache_set_vld));
  const cache_ptag_w0_g_reg = m.reg("cache_ptag_w0_g_reg", 30, { clock: clk_clock_5 });
  m.dontTouch(cache_ptag_w0_g_reg);
  cache_ptag_w0_g.connect(cache_ptag_w0_g_reg);
  m.at(source, 502, () => cache_ptag_w0_g_reg.connect(cache_ptag_w0));
  const cache_ptag_w1_g_reg = m.reg("cache_ptag_w1_g_reg", 30, { clock: clk_clock_5 });
  m.dontTouch(cache_ptag_w1_g_reg);
  cache_ptag_w1_g.connect(cache_ptag_w1_g_reg);
  m.at(source, 502, () => cache_ptag_w1_g_reg.connect(cache_ptag_w1));
  const cache_ptag_w2_g_reg = m.reg("cache_ptag_w2_g_reg", 30, { clock: clk_clock_5 });
  m.dontTouch(cache_ptag_w2_g_reg);
  cache_ptag_w2_g.connect(cache_ptag_w2_g_reg);
  m.at(source, 502, () => cache_ptag_w2_g_reg.connect(cache_ptag_w2));
  const cache_ptag_w3_g_reg = m.reg("cache_ptag_w3_g_reg", 30, { clock: clk_clock_5 });
  m.dontTouch(cache_ptag_w3_g_reg);
  cache_ptag_w3_g.connect(cache_ptag_w3_g_reg);
  m.at(source, 502, () => cache_ptag_w3_g_reg.connect(cache_ptag_w3));

  const clk_clock_6 = clk.asClock();
  const tlb_entry_replace_reg = m.reg("tlb_entry_replace_reg", 64, { clock: clk_clock_6 });
  m.dontTouch(tlb_entry_replace_reg);
  tlb_entry_replace.connect(tlb_entry_replace_reg);
  m.at(source, 614, () => tlb_entry_replace_reg.connect(tlb_entry_replace_d1));

  const clk_clock_7 = clk.asClock();
  const tlb_entry_replace_d2_reg = m.reg("tlb_entry_replace_d2_reg", 64, { clock: clk_clock_7 });
  m.dontTouch(tlb_entry_replace_d2_reg);
  tlb_entry_replace_d2.connect(tlb_entry_replace_d2_reg);
  m.at(source, 620, () => tlb_entry_replace_d2_reg.connect(tlb_entry_replace));

  const clk_clock_8 = clk.asClock();
  const tlb_index_reg = m.reg("tlb_index_reg", 6, { clock: clk_clock_8 });
  m.dontTouch(tlb_index_reg);
  tlb_index.connect(tlb_index_reg);
  m.at(source, 635, () => tlb_index_reg.connect(tlb_index_a1));
  const tlb_index_vld_reg = m.reg("tlb_index_vld_reg", 1, { clock: clk_clock_8 });
  m.dontTouch(tlb_index_vld_reg);
  tlb_index_vld.connect(tlb_index_vld_reg);
  m.at(source, 635, () => tlb_index_vld_reg.connect(tlb_index_vld_a1));

  const clk_clock_9 = clk.asClock();
  const tlb_not_writeable_d1_reg = m.reg("tlb_not_writeable_d1_reg", 1, { clock: clk_clock_9 });
  m.dontTouch(tlb_not_writeable_d1_reg);
  tlb_not_writeable_d1.connect(tlb_not_writeable_d1_reg);
  m.at(source, 648, () => tlb_not_writeable_d1_reg.connect(tlb_not_writeable));

  const clk_clock_10 = clk.asClock();
  const tlb_writeable_reg = m.reg("tlb_writeable_reg", 1, { clock: clk_clock_10 });
  m.dontTouch(tlb_writeable_reg);
  tlb_writeable.connect(tlb_writeable_reg);
  m.at(source, 653, () => tlb_writeable_reg.connect(tlb_not_writeable_d1.not()));
}));
