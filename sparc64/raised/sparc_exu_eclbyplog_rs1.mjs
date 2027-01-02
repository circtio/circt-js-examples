// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_exu_eclbyplog_rs1.v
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
// T1-CPU/exu/sparc_exu_eclbyplog_rs1.v:33 (fixed configuration)
import { defineModule } from '@circt/circt';
import sparc_exu_eclcomp7Module from './sparc_exu_eclcomp7.mjs';

const source = "T1-CPU/exu/sparc_exu_eclbyplog_rs1.v";
export default defineModule("sparc_exu_eclbyplog_rs1", m => m.at(source, 33, () => {
  const rs_sel_mux1_m = m.output("rs_sel_mux1_m", 1);
  const rs_sel_mux1_w = m.output("rs_sel_mux1_w", 1);
  const rs_sel_mux1_w2 = m.output("rs_sel_mux1_w2", 1);
  const rs_sel_mux1_other = m.output("rs_sel_mux1_other", 1);
  const rs_sel_mux2_usemux1 = m.output("rs_sel_mux2_usemux1", 1);
  const rs_sel_mux2_rf = m.output("rs_sel_mux2_rf", 1);
  const rs_sel_mux2_e = m.output("rs_sel_mux2_e", 1);
  const rs_sel_mux2_ld = m.output("rs_sel_mux2_ld", 1);
  const rs_sel_longmux_g2 = m.output("rs_sel_longmux_g2", 1);
  const rs_sel_longmux_w2 = m.output("rs_sel_longmux_w2", 1);
  const rs_sel_longmux_ldxa = m.output("rs_sel_longmux_ldxa", 1);
  const ecl_byp_rcc_mux1_sel_m = m.output("ecl_byp_rcc_mux1_sel_m", 1);
  const ecl_byp_rcc_mux1_sel_w = m.output("ecl_byp_rcc_mux1_sel_w", 1);
  const ecl_byp_rcc_mux1_sel_w2 = m.output("ecl_byp_rcc_mux1_sel_w2", 1);
  const ecl_byp_rcc_mux1_sel_other = m.output("ecl_byp_rcc_mux1_sel_other", 1);
  const ecl_byp_rcc_mux2_sel_usemux1 = m.output("ecl_byp_rcc_mux2_sel_usemux1", 1);
  const ecl_byp_rcc_mux2_sel_rf = m.output("ecl_byp_rcc_mux2_sel_rf", 1);
  const ecl_byp_rcc_mux2_sel_e = m.output("ecl_byp_rcc_mux2_sel_e", 1);
  const ecl_byp_rcc_mux2_sel_ld = m.output("ecl_byp_rcc_mux2_sel_ld", 1);
  const sehold = m.input("sehold", 1);
  const use_other = m.input("use_other", 1);
  const rs = m.input("rs", 5);
  const rd_e = m.input("rd_e", 5);
  const rd_m = m.input("rd_m", 5);
  const ecl_irf_rd_w = m.input("ecl_irf_rd_w", 5);
  const ld_rd_g = m.input("ld_rd_g", 5);
  const wb_byplog_rd_w2 = m.input("wb_byplog_rd_w2", 5);
  const wb_byplog_rd_g2 = m.input("wb_byplog_rd_g2", 5);
  const tid_d = m.input("tid_d", 2);
  const thr_match_de = m.input("thr_match_de", 1);
  const thr_match_dm = m.input("thr_match_dm", 1);
  const ecl_irf_tid_w = m.input("ecl_irf_tid_w", 2);
  const ld_thr_match_dg = m.input("ld_thr_match_dg", 1);
  const wb_byplog_tid_w2 = m.input("wb_byplog_tid_w2", 2);
  const ld_thr_match_dg2 = m.input("ld_thr_match_dg2", 1);
  const ifu_exu_kill_e = m.input("ifu_exu_kill_e", 1);
  const wb_e = m.input("wb_e", 1);
  const bypass_m = m.input("bypass_m", 1);
  const lsu_exu_dfill_vld_g = m.input("lsu_exu_dfill_vld_g", 1);
  const bypass_w = m.input("bypass_w", 1);
  const wb_byplog_wen_w2 = m.input("wb_byplog_wen_w2", 1);
  const wb_byplog_wen_g2 = m.input("wb_byplog_wen_g2", 1);
  const ecl_byp_ldxa_g = m.input("ecl_byp_ldxa_g", 1);

  const use_e = m.wire("use_e", 1);
  const use_m = m.wire("use_m", 1);
  const use_w = m.wire("use_w", 1);
  const use_w2 = m.wire("use_w2", 1);
  const use_rf = m.wire("use_rf", 1);
  const use_ld = m.wire("use_ld", 1);
  const use_ldxa = m.wire("use_ldxa", 1);
  const match_e = m.wire("match_e", 1);
  const match_m = m.wire("match_m", 1);
  const match_w = m.wire("match_w", 1);
  const match_w2 = m.wire("match_w2", 1);
  const match_ld = m.wire("match_ld", 1);
  const match_g2 = m.wire("match_g2", 1);
  const bypass = m.wire("bypass", 1);
  const rs_is_nonzero = m.wire("rs_is_nonzero", 1);
  const rcc_bypass = m.wire("rcc_bypass", 1);
  const w_comp7_in1 = m.wire("w_comp7_in1", 7);
  const w_comp7_in2 = m.wire("w_comp7_in2", 7);
  const w2_comp7_in1 = m.wire("w2_comp7_in1", 7);
  const w2_comp7_in2 = m.wire("w2_comp7_in2", 7);

  const w_comp7 = m.instance("w_comp7", sparc_exu_eclcomp7Module);
  match_w.connect(w_comp7.field("out"));
  w_comp7.field("in1").connect(w_comp7_in1);
  w_comp7.field("in2").connect(w_comp7_in2);

  const w2_comp7 = m.instance("w2_comp7", sparc_exu_eclcomp7Module);
  match_w2.connect(w2_comp7.field("out"));
  w2_comp7.field("in1").connect(w2_comp7_in1);
  w2_comp7.field("in2").connect(w2_comp7_in2);

  m.at(source, 105, () => rs_is_nonzero.connect(rs.bits(0).or(rs.bits(1)).or(rs.bits(2)).or(rs.bits(3)).or(rs.bits(4))));
  const bypass_part = sehold.not();
  const bypass_part_1 = use_other.not();
  m.at(source, 106, () => bypass.connect(rs_is_nonzero.and(bypass_part_1).and(bypass_part)));
  m.at(source, 111, () => use_e.connect(match_e.and(wb_e).and(ifu_exu_kill_e.not())));
  const use_m_part = use_e.not();
  m.at(source, 112, () => use_m.connect(match_m.and(bypass_m).and(use_m_part)));
  const use_w_part = use_m.not();
  m.at(source, 113, () => use_w.connect(match_w.and(bypass_w).and(use_w_part).and(use_m_part)));
  m.at(source, 114, () => use_ld.connect(match_ld.and(lsu_exu_dfill_vld_g).and(ecl_byp_ldxa_g.not())));
  m.at(source, 115, () => use_ldxa.connect(match_ld.and(ecl_byp_ldxa_g)));
  const use_w2_part = match_g2.and(wb_byplog_wen_g2);
  m.at(source, 116, () => use_w2.connect(match_w2.and(wb_byplog_wen_w2).or(use_w2_part).and(use_m_part).and(use_w_part)));
  const use_rf_part = use_ldxa.not();
  const use_rf_part_1 = use_w.not();
  const use_rf_part_2 = use_w2.not();
  const use_rf_part_3 = use_rf_part_2.and(use_rf_part_1).and(use_w_part).and(use_m_part);
  m.at(source, 117, () => use_rf.connect(use_rf_part_3.and(use_ld.not()).and(use_rf_part)));
  m.at(source, 121, () => rs_sel_mux2_e.connect(use_e.and(bypass)));
  m.at(source, 122, () => rs_sel_mux2_rf.connect(use_rf.or(bypass.not()).and(bypass_part_1)));
  const rs_sel_mux2_ld_part = use_ld.and(use_m_part).and(use_rf_part_1).and(use_w_part).and(use_rf_part_2);
  m.at(source, 123, () => rs_sel_mux2_ld.connect(rs_sel_mux2_ld_part.and(bypass)));
  m.at(source, 124, () => rs_sel_mux2_usemux1.connect(use_other.and(bypass_part).or(rs_sel_mux1_other.not().and(use_m_part))));
  const rs_sel_mux1_other_part = use_m.or(use_w).or(use_w2).or(use_ldxa);
  m.at(source, 125, () => rs_sel_mux1_other.connect(rs_sel_mux1_other_part.and(bypass).not()));
  m.at(source, 126, () => rs_sel_mux1_w2.connect(use_ldxa.or(use_w2).and(bypass)));
  m.at(source, 127, () => rs_sel_mux1_w.connect(use_w.and(use_rf_part_2).and(use_rf_part).and(bypass)));
  m.at(source, 128, () => rs_sel_mux1_m.connect(use_m.and(use_rf_part_2).and(use_rf_part).and(bypass)));
  m.at(source, 130, () => rs_sel_longmux_ldxa.connect(use_ldxa));
  m.at(source, 131, () => rs_sel_longmux_g2.connect(use_w2_part.and(use_rf_part)));
  m.at(source, 132, () => rs_sel_longmux_w2.connect(use_rf_part.and(use_w2_part.not())));
  m.at(source, 135, () => rcc_bypass.connect(rs_is_nonzero));
  m.at(source, 136, () => ecl_byp_rcc_mux2_sel_e.connect(use_e.and(rcc_bypass)));
  m.at(source, 137, () => ecl_byp_rcc_mux2_sel_rf.connect(use_rf.or(rcc_bypass.not())));
  m.at(source, 138, () => ecl_byp_rcc_mux2_sel_ld.connect(rs_sel_mux2_ld_part.and(rcc_bypass)));
  m.at(source, 139, () => ecl_byp_rcc_mux2_sel_usemux1.connect(rs_sel_mux1_other_part.and(rcc_bypass).and(use_m_part)));
  m.at(source, 140, () => ecl_byp_rcc_mux1_sel_other.connect(rs_sel_mux1_other_part.not()));
  m.at(source, 141, () => ecl_byp_rcc_mux1_sel_w2.connect(use_w2.or(use_ldxa)));
  m.at(source, 142, () => ecl_byp_rcc_mux1_sel_w.connect(use_w.and(use_rf_part_2).and(use_rf_part)));
  m.at(source, 143, () => ecl_byp_rcc_mux1_sel_m.connect(use_m.and(use_rf_part_2).and(use_rf_part)));
  m.at(source, 146, () => match_e.connect(thr_match_de.and(rs.eq(rd_e))));
  m.at(source, 149, () => match_m.connect(thr_match_dm.and(rs.eq(rd_m))));
  m.at(source, 156, () => match_ld.connect(ld_thr_match_dg.and(rs.eq(ld_rd_g))));
  m.at(source, 157, () => match_g2.connect(ld_thr_match_dg2.and(rs.eq(wb_byplog_rd_g2))));
  w_comp7_in1.connect(m.cat(tid_d, rs));
  w_comp7_in2.connect(m.cat(ecl_irf_tid_w, ecl_irf_rd_w));
  w2_comp7_in1.connect(m.cat(tid_d, rs));
  w2_comp7_in2.connect(m.cat(wb_byplog_tid_w2, wb_byplog_rd_w2));
}));
