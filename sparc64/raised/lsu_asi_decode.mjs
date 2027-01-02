// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: lsu_asi_decode.v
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
// T1-CPU/lsu/lsu_asi_decode.v:35 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-CPU/lsu/lsu_asi_decode.v";
export default defineModule("lsu_asi_decode", m => m.at(source, 35, () => {
  const asi_internal_d = m.output("asi_internal_d", 1);
  const nucleus_asi_d = m.output("nucleus_asi_d", 1);
  const primary_asi_d = m.output("primary_asi_d", 1);
  const secondary_asi_d = m.output("secondary_asi_d", 1);
  const lendian_asi_d = m.output("lendian_asi_d", 1);
  const nofault_asi_d = m.output("nofault_asi_d", 1);
  const quad_asi_d = m.output("quad_asi_d", 1);
  const binit_quad_asi_d = m.output("binit_quad_asi_d", 1);
  const dcache_byp_asi_d = m.output("dcache_byp_asi_d", 1);
  const tlb_lng_ltncy_asi_d = m.output("tlb_lng_ltncy_asi_d", 1);
  const tlb_byp_asi_d = m.output("tlb_byp_asi_d", 1);
  const as_if_user_asi_d = m.output("as_if_user_asi_d", 1);
  const atomic_asi_d = m.output("atomic_asi_d", 1);
  const blk_asi_d = m.output("blk_asi_d", 1);
  const dc_diagnstc_asi_d = m.output("dc_diagnstc_asi_d", 1);
  const dtagv_diagnstc_asi_d = m.output("dtagv_diagnstc_asi_d", 1);
  const wr_only_asi_d = m.output("wr_only_asi_d", 1);
  const rd_only_asi_d = m.output("rd_only_asi_d", 1);
  const unimp_asi_d = m.output("unimp_asi_d", 1);
  const ifu_nontlb_asi_d = m.output("ifu_nontlb_asi_d", 1);
  const recognized_asi_d = m.output("recognized_asi_d", 1);
  const ifill_tlb_asi_d = m.output("ifill_tlb_asi_d", 1);
  const dfill_tlb_asi_d = m.output("dfill_tlb_asi_d", 1);
  const rd_only_ltlb_asi_d = m.output("rd_only_ltlb_asi_d", 1);
  const wr_only_ltlb_asi_d = m.output("wr_only_ltlb_asi_d", 1);
  const phy_use_ec_asi_d = m.output("phy_use_ec_asi_d", 1);
  const phy_byp_ec_asi_d = m.output("phy_byp_ec_asi_d", 1);
  const mmu_rd_only_asi_d = m.output("mmu_rd_only_asi_d", 1);
  const intrpt_disp_asi_d = m.output("intrpt_disp_asi_d", 1);
  const dmmu_asi58_d = m.output("dmmu_asi58_d", 1);
  const immu_asi50_d = m.output("immu_asi50_d", 1);
  const asi_d = m.input("asi_d", 8);

  const quad_ldd_real = m.wire("quad_ldd_real", 1);
  const quad_ldd_real_little = m.wire("quad_ldd_real_little", 1);
  const asi_if_user_prim_all_d = m.wire("asi_if_user_prim_all_d", 1);
  const asi_if_user_sec_all_d = m.wire("asi_if_user_sec_all_d", 1);
  const asi_if_user_prim_d = m.wire("asi_if_user_prim_d", 1);
  const asi_if_user_sec_d = m.wire("asi_if_user_sec_d", 1);
  const nucleus_asi_exact_d = m.wire("nucleus_asi_exact_d", 1);
  const prim_asi_exact_d = m.wire("prim_asi_exact_d", 1);
  const phy_use_ec_asi = m.wire("phy_use_ec_asi", 1);
  const phy_byp_ec_asi = m.wire("phy_byp_ec_asi", 1);
  const sec_asi_exact_d = m.wire("sec_asi_exact_d", 1);
  const idemap = m.wire("idemap", 1);
  const ddemap = m.wire("ddemap", 1);
  const ddata_in = m.wire("ddata_in", 1);
  const ddaccess = m.wire("ddaccess", 1);
  const dtag_read = m.wire("dtag_read", 1);
  const idata_in = m.wire("idata_in", 1);
  const idaccess = m.wire("idaccess", 1);
  const invld_all = m.wire("invld_all", 1);
  const itag_read = m.wire("itag_read", 1);
  const blk_asif_usr_plittle = m.wire("blk_asif_usr_plittle", 1);
  const blk_asif_usr_slittle = m.wire("blk_asif_usr_slittle", 1);
  const blk_plittle = m.wire("blk_plittle", 1);
  const blk_slittle = m.wire("blk_slittle", 1);
  const blk_asif_usr_p = m.wire("blk_asif_usr_p", 1);
  const blk_asif_usr_s = m.wire("blk_asif_usr_s", 1);
  const blk_cmt_p = m.wire("blk_cmt_p", 1);
  const blk_cmt_s = m.wire("blk_cmt_s", 1);
  const blk_p = m.wire("blk_p", 1);
  const blk_s = m.wire("blk_s", 1);
  const binit_nucleus_d = m.wire("binit_nucleus_d", 1);
  const binit_nucleus_little_d = m.wire("binit_nucleus_little_d", 1);
  const real_mem_little = m.wire("real_mem_little", 1);
  const real_io_little = m.wire("real_io_little", 1);
  const unimp_CD_prm = m.wire("unimp_CD_prm", 1);
  const unimp_CD_sec = m.wire("unimp_CD_sec", 1);
  const dtsb_8k_ptr = m.wire("dtsb_8k_ptr", 1);
  const dtsb_64k_ptr = m.wire("dtsb_64k_ptr", 1);
  const dtsb_dir_ptr = m.wire("dtsb_dir_ptr", 1);
  const itsb_8k_ptr = m.wire("itsb_8k_ptr", 1);
  const itsb_64k_ptr = m.wire("itsb_64k_ptr", 1);
  const unimp_C = m.wire("unimp_C", 1);
  const unimp_D = m.wire("unimp_D", 1);

  m.at(source, 110, () => dtsb_8k_ptr.connect(asi_d.eq(m.lit(89, 8))));
  m.at(source, 111, () => dtsb_64k_ptr.connect(asi_d.eq(m.lit(90, 8))));
  m.at(source, 112, () => dtsb_dir_ptr.connect(asi_d.eq(m.lit(91, 8))));
  m.at(source, 113, () => itsb_8k_ptr.connect(asi_d.eq(m.lit(81, 8))));
  m.at(source, 114, () => itsb_64k_ptr.connect(asi_d.eq(m.lit(82, 8))));
  m.at(source, 116, () => mmu_rd_only_asi_d.connect(dtsb_8k_ptr.or(dtsb_64k_ptr).or(dtsb_dir_ptr).or(itsb_8k_ptr).or(itsb_64k_ptr)));
  m.at(source, 119, () => intrpt_disp_asi_d.connect(asi_d.eq(m.lit(115, 8))));
  m.at(source, 121, () => dmmu_asi58_d.connect(asi_d.eq(m.lit(88, 8))));
  m.at(source, 122, () => immu_asi50_d.connect(asi_d.eq(m.lit(80, 8))));
  const asi_internal_d_part = asi_d.eq(m.lit(116, 8));
  const asi_internal_d_part_1 = asi_d.eq(m.lit(64, 8)).or(asi_d.eq(m.lit(69, 8))).or(asi_d.eq(m.lit(80, 8)));
  const asi_internal_d_part_2 = asi_internal_d_part_1.or(itsb_8k_ptr).or(itsb_64k_ptr).or(dmmu_asi58_d);
  const asi_internal_d_part_3 = asi_internal_d_part_2.or(asi_d.eq(m.lit(33, 8))).or(asi_d.eq(m.lit(32, 8)));
  const asi_internal_d_part_4 = asi_internal_d_part_3.or(asi_d.eq(m.lit(37, 8))).or(asi_d.eq(m.lit(79, 8)));
  const asi_internal_d_part_5 = asi_internal_d_part_4.or(dtsb_8k_ptr).or(dtsb_64k_ptr).or(dtsb_dir_ptr);
  const asi_internal_d_part_6 = asi_internal_d_part_5.or(asi_d.eq(m.lit(114, 8))).or(intrpt_disp_asi_d);
  const asi_internal_d_part_7 = asi_internal_d_part_6.or(asi_internal_d_part).or(asi_d.eq(m.lit(68, 8)));
  const asi_internal_d_part_8 = asi_internal_d_part_7.or(asi_d.eq(m.lit(49, 8))).or(asi_d.eq(m.lit(50, 8)));
  const asi_internal_d_part_9 = asi_internal_d_part_8.or(asi_d.eq(m.lit(57, 8))).or(asi_d.eq(m.lit(58, 8)));
  const asi_internal_d_part_10 = asi_internal_d_part_9.or(asi_d.eq(m.lit(51, 8))).or(asi_d.eq(m.lit(59, 8)));
  const asi_internal_d_part_11 = asi_internal_d_part_10.or(asi_d.eq(m.lit(53, 8))).or(asi_d.eq(m.lit(54, 8)));
  const asi_internal_d_part_12 = asi_internal_d_part_11.or(asi_d.eq(m.lit(61, 8))).or(asi_d.eq(m.lit(62, 8)));
  const asi_internal_d_part_13 = asi_internal_d_part_12.or(asi_d.eq(m.lit(55, 8))).or(asi_d.eq(m.lit(63, 8)));
  const asi_internal_d_part_14 = asi_internal_d_part_13.or(dc_diagnstc_asi_d).or(dtagv_diagnstc_asi_d);
  m.at(source, 125, () => asi_internal_d.connect(asi_internal_d_part_14.or(tlb_lng_ltncy_asi_d).or(ifu_nontlb_asi_d)));
  const ifu_nontlb_asi_d_part = asi_d.eq(m.lit(66, 8)).or(asi_d.eq(m.lit(67, 8))).or(asi_d.eq(m.lit(75, 8)));
  const ifu_nontlb_asi_d_part_1 = ifu_nontlb_asi_d_part.or(asi_d.eq(m.lit(76, 8))).or(asi_d.eq(m.lit(77, 8)));
  m.at(source, 161, () => ifu_nontlb_asi_d.connect(ifu_nontlb_asi_d_part_1.or(asi_d.eq(m.lit(102, 8))).or(asi_d.eq(m.lit(103, 8)))));
  m.at(source, 170, () => dc_diagnstc_asi_d.connect(asi_d.eq(m.lit(70, 8))));
  m.at(source, 171, () => dtagv_diagnstc_asi_d.connect(asi_d.eq(m.lit(71, 8))));
  m.at(source, 173, () => idemap.connect(asi_d.eq(m.lit(87, 8))));
  m.at(source, 174, () => ddemap.connect(asi_d.eq(m.lit(95, 8))));
  m.at(source, 175, () => ddata_in.connect(asi_d.eq(m.lit(92, 8))));
  m.at(source, 176, () => ddaccess.connect(asi_d.eq(m.lit(93, 8))));
  m.at(source, 177, () => dtag_read.connect(asi_d.eq(m.lit(94, 8))));
  m.at(source, 178, () => idata_in.connect(asi_d.eq(m.lit(84, 8))));
  m.at(source, 179, () => idaccess.connect(asi_d.eq(m.lit(85, 8))));
  m.at(source, 180, () => invld_all.connect(asi_d.eq(m.lit(96, 8))));
  m.at(source, 181, () => itag_read.connect(asi_d.eq(m.lit(86, 8))));
  const tlb_lng_ltncy_asi_d_part = idemap.or(ddemap).or(ddata_in).or(ddaccess).or(dtag_read).or(idata_in);
  m.at(source, 183, () => tlb_lng_ltncy_asi_d.connect(tlb_lng_ltncy_asi_d_part.or(idaccess).or(invld_all).or(itag_read)));
  m.at(source, 188, () => wr_only_ltlb_asi_d.connect(ddata_in.or(idata_in).or(idemap).or(ddemap).or(invld_all)));
  m.at(source, 193, () => rd_only_ltlb_asi_d.connect(dtag_read.or(itag_read)));
  m.at(source, 196, () => ifill_tlb_asi_d.connect(idata_in.or(idaccess)));
  m.at(source, 199, () => dfill_tlb_asi_d.connect(ddata_in.or(ddaccess)));
  const nucleus_asi_exact_d_part = asi_d.eq(m.lit(12, 8));
  m.at(source, 202, () => nucleus_asi_exact_d.connect(asi_d.eq(m.lit(4, 8)).or(nucleus_asi_exact_d_part)));
  const nucleus_asi_d_part = asi_d.eq(m.lit(44, 8));
  const nucleus_asi_d_part_1 = asi_d.eq(m.lit(36, 8));
  m.at(source, 207, () => nucleus_asi_d.connect(nucleus_asi_exact_d.or(nucleus_asi_d_part_1).or(nucleus_asi_d_part)));
  const asi_if_user_prim_d_part = asi_d.eq(m.lit(24, 8));
  m.at(source, 212, () => asi_if_user_prim_d.connect(asi_d.eq(m.lit(16, 8)).or(asi_if_user_prim_d_part)));
  const asi_if_user_prim_all_d_part = asi_d.eq(m.lit(42, 8));
  const asi_if_user_prim_all_d_part_1 = asi_d.eq(m.lit(34, 8));
  m.at(source, 217, () => asi_if_user_prim_all_d.connect(asi_if_user_prim_d.or(asi_if_user_prim_all_d_part_1).or(asi_if_user_prim_all_d_part)));
  const prim_asi_exact_d_part = asi_d.eq(m.lit(136, 8));
  m.at(source, 222, () => prim_asi_exact_d.connect(asi_d.eq(m.lit(128, 8)).or(prim_asi_exact_d_part)));
  const primary_asi_d_part = asi_d.eq(m.lit(234, 8));
  const primary_asi_d_part_1 = asi_d.eq(m.lit(226, 8));
  const primary_asi_d_part_2 = asi_d.eq(m.lit(138, 8));
  const primary_asi_d_part_3 = asi_d.eq(m.lit(130, 8));
  const primary_asi_d_part_4 = asi_if_user_prim_all_d.or(prim_asi_exact_d).or(primary_asi_d_part_3);
  const primary_asi_d_part_5 = primary_asi_d_part_4.or(primary_asi_d_part_2).or(primary_asi_d_part_1);
  const primary_asi_d_part_6 = primary_asi_d_part_5.or(primary_asi_d_part).or(blk_asif_usr_p).or(blk_asif_usr_plittle);
  m.at(source, 227, () => primary_asi_d.connect(primary_asi_d_part_6.or(blk_plittle).or(blk_p).or(blk_cmt_p).or(unimp_CD_prm)));
  const asi_if_user_sec_d_part = asi_d.eq(m.lit(25, 8));
  m.at(source, 239, () => asi_if_user_sec_d.connect(asi_d.eq(m.lit(17, 8)).or(asi_if_user_sec_d_part)));
  const asi_if_user_sec_all_d_part = asi_d.eq(m.lit(43, 8));
  const asi_if_user_sec_all_d_part_1 = asi_d.eq(m.lit(35, 8));
  m.at(source, 244, () => asi_if_user_sec_all_d.connect(asi_if_user_sec_d.or(asi_if_user_sec_all_d_part_1).or(asi_if_user_sec_all_d_part)));
  const as_if_user_asi_d_part = asi_if_user_prim_all_d.or(asi_if_user_sec_all_d).or(blk_asif_usr_p);
  const as_if_user_asi_d_part_1 = as_if_user_asi_d_part.or(blk_asif_usr_plittle).or(blk_asif_usr_s);
  m.at(source, 249, () => as_if_user_asi_d.connect(as_if_user_asi_d_part_1.or(blk_asif_usr_slittle)));
  const sec_asi_exact_d_part = asi_d.eq(m.lit(137, 8));
  m.at(source, 252, () => sec_asi_exact_d.connect(asi_d.eq(m.lit(129, 8)).or(sec_asi_exact_d_part)));
  const secondary_asi_d_part = asi_d.eq(m.lit(235, 8));
  const secondary_asi_d_part_1 = asi_d.eq(m.lit(227, 8));
  const secondary_asi_d_part_2 = asi_d.eq(m.lit(139, 8));
  const secondary_asi_d_part_3 = asi_d.eq(m.lit(131, 8));
  const secondary_asi_d_part_4 = asi_if_user_sec_all_d.or(sec_asi_exact_d).or(secondary_asi_d_part_3);
  const secondary_asi_d_part_5 = secondary_asi_d_part_4.or(secondary_asi_d_part_2).or(secondary_asi_d_part_1);
  const secondary_asi_d_part_6 = secondary_asi_d_part_5.or(secondary_asi_d_part).or(blk_asif_usr_s);
  const secondary_asi_d_part_7 = secondary_asi_d_part_6.or(blk_asif_usr_slittle).or(blk_slittle).or(blk_s);
  m.at(source, 257, () => secondary_asi_d.connect(secondary_asi_d_part_7.or(blk_cmt_s).or(unimp_CD_sec)));
  const lendian_asi_d_part = nucleus_asi_exact_d_part.or(nucleus_asi_d_part).or(asi_if_user_prim_d_part);
  const lendian_asi_d_part_1 = lendian_asi_d_part.or(primary_asi_d_part_2).or(secondary_asi_d_part_2);
  const lendian_asi_d_part_2 = lendian_asi_d_part_1.or(asi_if_user_prim_all_d_part).or(primary_asi_d_part);
  const lendian_asi_d_part_3 = lendian_asi_d_part_2.or(asi_if_user_sec_d_part).or(sec_asi_exact_d_part);
  const lendian_asi_d_part_4 = lendian_asi_d_part_3.or(prim_asi_exact_d_part).or(asi_if_user_sec_all_d_part);
  const lendian_asi_d_part_5 = lendian_asi_d_part_4.or(secondary_asi_d_part).or(real_mem_little);
  const lendian_asi_d_part_6 = lendian_asi_d_part_5.or(real_io_little).or(blk_asif_usr_plittle);
  const lendian_asi_d_part_7 = lendian_asi_d_part_6.or(blk_asif_usr_slittle).or(blk_plittle).or(blk_slittle);
  m.at(source, 270, () => lendian_asi_d.connect(lendian_asi_d_part_7.or(quad_ldd_real_little).or(binit_nucleus_little_d)));
  const nofault_asi_d_part = primary_asi_d_part_3.or(primary_asi_d_part_2).or(secondary_asi_d_part_3);
  m.at(source, 293, () => nofault_asi_d.connect(nofault_asi_d_part.or(secondary_asi_d_part_2)));
  m.at(source, 299, () => binit_nucleus_d.connect(asi_d.eq(m.lit(39, 8))));
  m.at(source, 301, () => binit_nucleus_little_d.connect(asi_d.eq(m.lit(47, 8))));
  const binit_quad_asi_d_part = binit_nucleus_d.or(binit_nucleus_little_d).or(asi_if_user_prim_all_d_part_1);
  const binit_quad_asi_d_part_1 = binit_quad_asi_d_part.or(asi_if_user_prim_all_d_part).or(asi_if_user_sec_all_d_part_1);
  const binit_quad_asi_d_part_2 = binit_quad_asi_d_part_1.or(asi_if_user_sec_all_d_part).or(primary_asi_d_part_1);
  const binit_quad_asi_d_part_3 = binit_quad_asi_d_part_2.or(primary_asi_d_part).or(secondary_asi_d_part_1);
  m.at(source, 305, () => binit_quad_asi_d.connect(binit_quad_asi_d_part_3.or(secondary_asi_d_part)));
  m.at(source, 317, () => quad_ldd_real.connect(asi_d.eq(m.lit(38, 8))));
  m.at(source, 319, () => quad_ldd_real_little.connect(asi_d.eq(m.lit(46, 8))));
  const quad_asi_d_part = binit_quad_asi_d.or(quad_ldd_real).or(quad_ldd_real_little).or(nucleus_asi_d_part_1);
  m.at(source, 322, () => quad_asi_d.connect(quad_asi_d_part.or(nucleus_asi_d_part)));
  m.at(source, 330, () => real_io_little.connect(asi_d.eq(m.lit(29, 8))));
  m.at(source, 331, () => real_mem_little.connect(asi_d.eq(m.lit(28, 8))));
  m.at(source, 333, () => phy_byp_ec_asi.connect(asi_d.eq(m.lit(21, 8)).or(real_io_little)));
  m.at(source, 340, () => phy_use_ec_asi.connect(asi_d.eq(m.lit(20, 8)).or(real_mem_little)));
  m.at(source, 345, () => phy_use_ec_asi_d.connect(phy_use_ec_asi));
  m.at(source, 346, () => phy_byp_ec_asi_d.connect(phy_byp_ec_asi));
  m.at(source, 349, () => tlb_byp_asi_d.connect(phy_byp_ec_asi.or(phy_use_ec_asi).or(quad_ldd_real).or(quad_ldd_real_little)));
  const atomic_asi_d_part = nucleus_asi_exact_d.or(prim_asi_exact_d).or(sec_asi_exact_d).or(asi_if_user_prim_d);
  m.at(source, 354, () => atomic_asi_d.connect(atomic_asi_d_part.or(asi_if_user_sec_d).or(phy_use_ec_asi)));
  m.at(source, 357, () => dcache_byp_asi_d.connect(tlb_byp_asi_d));
  m.at(source, 361, () => rd_only_asi_d.connect(nofault_asi_d_part.or(secondary_asi_d_part_2).or(asi_internal_d_part)));
  m.at(source, 368, () => wr_only_asi_d.connect(asi_d.eq(m.lit(115, 8))));
  m.at(source, 372, () => blk_asif_usr_p.connect(asi_d.eq(m.lit(22, 8))));
  m.at(source, 373, () => blk_asif_usr_plittle.connect(asi_d.eq(m.lit(30, 8))));
  m.at(source, 374, () => blk_asif_usr_s.connect(asi_d.eq(m.lit(23, 8))));
  m.at(source, 375, () => blk_asif_usr_slittle.connect(asi_d.eq(m.lit(31, 8))));
  m.at(source, 376, () => blk_plittle.connect(asi_d.eq(m.lit(248, 8))));
  m.at(source, 377, () => blk_slittle.connect(asi_d.eq(m.lit(249, 8))));
  m.at(source, 378, () => blk_cmt_p.connect(asi_d.eq(m.lit(224, 8))));
  m.at(source, 379, () => blk_cmt_s.connect(asi_d.eq(m.lit(225, 8))));
  m.at(source, 380, () => blk_p.connect(asi_d.eq(m.lit(240, 8))));
  m.at(source, 381, () => blk_s.connect(asi_d.eq(m.lit(241, 8))));
  const blk_asi_d_part = blk_asif_usr_p.or(blk_asif_usr_s).or(blk_plittle).or(blk_slittle);
  const blk_asi_d_part_1 = blk_asi_d_part.or(blk_p).or(blk_s).or(blk_asif_usr_plittle).or(blk_asif_usr_slittle);
  m.at(source, 385, () => blk_asi_d.connect(blk_asi_d_part_1.or(blk_plittle).or(blk_slittle)));
  const unimp_C_part = asi_d.bits(3, 0);
  const unimp_C_part_1 = unimp_C_part.eq(m.lit(15, 4));
  const unimp_C_part_2 = unimp_C_part.eq(m.lit(14, 4));
  const unimp_C_part_3 = unimp_C_part.eq(m.lit(7, 4));
  const unimp_C_part_4 = unimp_C_part.eq(m.lit(6, 4));
  const unimp_C_part_5 = unimp_C_part_4.or(unimp_C_part_3).or(unimp_C_part_2).or(unimp_C_part_1);
  const unimp_C_part_6 = asi_d.bits(7, 4);
  m.at(source, 400, () => unimp_C.connect(unimp_C_part_6.eq(m.lit(12, 4)).and(unimp_C_part_5.not())));
  const unimp_D_part = unimp_C_part.eq(m.lit(4, 4)).or(unimp_C_part.eq(m.lit(5, 4))).or(unimp_C_part_4);
  const unimp_D_part_1 = unimp_D_part.or(unimp_C_part_3).or(unimp_C_part.eq(m.lit(12, 4)));
  const unimp_D_part_2 = unimp_D_part_1.or(unimp_C_part.eq(m.lit(13, 4))).or(unimp_C_part_2);
  m.at(source, 408, () => unimp_D.connect(unimp_C_part_6.eq(m.lit(13, 4)).and(unimp_D_part_2.or(unimp_C_part_1).not())));
  const unimp_CD_prm_part = asi_d.eq(m.lit(192, 8)).or(asi_d.eq(m.lit(194, 8))).or(asi_d.eq(m.lit(196, 8)));
  const unimp_CD_prm_part_1 = unimp_CD_prm_part.or(asi_d.eq(m.lit(200, 8))).or(asi_d.eq(m.lit(202, 8)));
  const unimp_CD_prm_part_2 = unimp_CD_prm_part_1.or(asi_d.eq(m.lit(204, 8))).or(asi_d.eq(m.lit(208, 8)));
  const unimp_CD_prm_part_3 = unimp_CD_prm_part_2.or(asi_d.eq(m.lit(210, 8))).or(asi_d.eq(m.lit(216, 8)));
  m.at(source, 419, () => unimp_CD_prm.connect(unimp_CD_prm_part_3.or(asi_d.eq(m.lit(218, 8)))));
  const unimp_CD_sec_part = asi_d.eq(m.lit(193, 8)).or(asi_d.eq(m.lit(195, 8))).or(asi_d.eq(m.lit(197, 8)));
  const unimp_CD_sec_part_1 = unimp_CD_sec_part.or(asi_d.eq(m.lit(201, 8))).or(asi_d.eq(m.lit(203, 8)));
  const unimp_CD_sec_part_2 = unimp_CD_sec_part_1.or(asi_d.eq(m.lit(205, 8))).or(asi_d.eq(m.lit(209, 8)));
  const unimp_CD_sec_part_3 = unimp_CD_sec_part_2.or(asi_d.eq(m.lit(211, 8))).or(asi_d.eq(m.lit(217, 8)));
  m.at(source, 431, () => unimp_CD_sec.connect(unimp_CD_sec_part_3.or(asi_d.eq(m.lit(219, 8)))));
  m.at(source, 445, () => unimp_asi_d.connect(unimp_C.or(unimp_D).or(blk_cmt_p).or(blk_cmt_s)));
  const recognized_asi_d_part = asi_internal_d.or(nucleus_asi_d).or(primary_asi_d).or(secondary_asi_d);
  const recognized_asi_d_part_1 = recognized_asi_d_part.or(lendian_asi_d).or(nofault_asi_d).or(quad_asi_d);
  m.at(source, 459, () => recognized_asi_d.connect(recognized_asi_d_part_1.or(tlb_byp_asi_d).or(unimp_asi_d).or(blk_asi_d)));
}));
