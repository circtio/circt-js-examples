// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_exu_ecl_eccctl.v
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
// T1-CPU/exu/sparc_exu_ecl_eccctl.v:29 (fixed configuration)
import { defineModule } from '@circt/circt';
import dff_sModule from './dff_s.mjs';
import mux3ds_186Module from './mux3ds_186.mjs';
import dff_s_3Module from './dff_s_3.mjs';
import dff_s_4Module from './dff_s_4.mjs';
import mux3ds_30Module from './mux3ds_30.mjs';

const source = "T1-CPU/exu/sparc_exu_ecl_eccctl.v";
export default defineModule("sparc_exu_ecl_eccctl", m => m.at(source, 29, () => {
  const ue_trap_m = m.output("ue_trap_m", 1);
  const ecl_ecc_sel_rs1_m_l = m.output("ecl_ecc_sel_rs1_m_l", 1);
  const ecl_ecc_sel_rs2_m_l = m.output("ecl_ecc_sel_rs2_m_l", 1);
  const ecl_ecc_sel_rs3_m_l = m.output("ecl_ecc_sel_rs3_m_l", 1);
  const ecl_ecc_log_rs1_m = m.output("ecl_ecc_log_rs1_m", 1);
  const ecl_ecc_log_rs2_m = m.output("ecl_ecc_log_rs2_m", 1);
  const ecl_ecc_log_rs3_m = m.output("ecl_ecc_log_rs3_m", 1);
  const ecl_byp_sel_ecc_m = m.output("ecl_byp_sel_ecc_m", 1);
  const ecl_ecc_rs1_use_rf_e = m.output("ecl_ecc_rs1_use_rf_e", 1);
  const ecl_ecc_rs2_use_rf_e = m.output("ecl_ecc_rs2_use_rf_e", 1);
  const ecl_ecc_rs3_use_rf_e = m.output("ecl_ecc_rs3_use_rf_e", 1);
  const eccctl_wb_rd_m = m.output("eccctl_wb_rd_m", 5);
  const exu_ifu_ecc_ce_m = m.output("exu_ifu_ecc_ce_m", 1);
  const exu_ifu_ecc_ue_m = m.output("exu_ifu_ecc_ue_m", 1);
  const exu_ifu_err_reg_m = m.output("exu_ifu_err_reg_m", 8);
  const ecl_byp_ecc_mask_m_l = m.output("ecl_byp_ecc_mask_m_l", 8);
  const exu_ifu_inj_ack = m.output("exu_ifu_inj_ack", 1);
  const exu_ifu_err_synd_7_m = m.output("exu_ifu_err_synd_7_m", 1);
  const clk = m.input("clk", 1);
  const se = m.input("se", 1);
  const rst_tri_en = m.input("rst_tri_en", 1);
  const ecc_ecl_rs1_ce = m.input("ecc_ecl_rs1_ce", 1);
  const ecc_ecl_rs1_ue = m.input("ecc_ecl_rs1_ue", 1);
  const ecc_ecl_rs2_ce = m.input("ecc_ecl_rs2_ce", 1);
  const ecc_ecl_rs2_ue = m.input("ecc_ecl_rs2_ue", 1);
  const ecc_ecl_rs3_ce = m.input("ecc_ecl_rs3_ce", 1);
  const ecc_ecl_rs3_ue = m.input("ecc_ecl_rs3_ue", 1);
  const ecl_byp_rcc_mux2_sel_rf = m.input("ecl_byp_rcc_mux2_sel_rf", 1);
  const ecl_byp_rs2_mux2_sel_rf = m.input("ecl_byp_rs2_mux2_sel_rf", 1);
  const ecl_byp_rs3_mux2_sel_rf = m.input("ecl_byp_rs3_mux2_sel_rf", 1);
  const rs1_vld_e = m.input("rs1_vld_e", 1);
  const rs2_vld_e = m.input("rs2_vld_e", 1);
  const rs3_vld_e = m.input("rs3_vld_e", 1);
  const ifu_exu_rs1_m = m.input("ifu_exu_rs1_m", 5);
  const ifu_exu_rs2_m = m.input("ifu_exu_rs2_m", 5);
  const ifu_exu_rs3_m = m.input("ifu_exu_rs3_m", 5);
  const rml_ecl_cwp_d = m.input("rml_ecl_cwp_d", 3);
  const ifu_exu_ecc_mask = m.input("ifu_exu_ecc_mask", 8);
  const ifu_exu_inj_irferr = m.input("ifu_exu_inj_irferr", 1);
  const ifu_exu_disable_ce_e = m.input("ifu_exu_disable_ce_e", 1);
  const wb_eccctl_spec_wen_next = m.input("wb_eccctl_spec_wen_next", 1);
  const ifu_exu_nceen_e = m.input("ifu_exu_nceen_e", 1);
  const ifu_exu_inst_vld_e = m.input("ifu_exu_inst_vld_e", 1);
  const rml_ecl_gl_e = m.input("rml_ecl_gl_e", 2);
  const cancel_rs3_ecc_e = m.input("cancel_rs3_ecc_e", 1);

  const sel_rs1_e = m.wire("sel_rs1_e", 1);
  const sel_rs2_e = m.wire("sel_rs2_e", 1);
  const sel_rs3_e = m.wire("sel_rs3_e", 1);
  const sel_rs1_m = m.wire("sel_rs1_m", 1);
  const sel_rs2_m = m.wire("sel_rs2_m", 1);
  const sel_rs3_m = m.wire("sel_rs3_m", 1);
  const safe_sel_rs1_m = m.wire("safe_sel_rs1_m", 1);
  const safe_sel_rs2_m = m.wire("safe_sel_rs2_m", 1);
  const safe_sel_rs3_m = m.wire("safe_sel_rs3_m", 1);
  const cwp_e = m.wire("cwp_e", 3);
  const cwp_m = m.wire("cwp_m", 3);
  const gl_m = m.wire("gl_m", 2);
  const inj_irferr_m = m.wire("inj_irferr_m", 1);
  const inj_irferr_w = m.wire("inj_irferr_w", 1);
  const detect_ce_e = m.wire("detect_ce_e", 1);
  const detect_ue_e = m.wire("detect_ue_e", 1);
  const flag_ecc_ce_e = m.wire("flag_ecc_ce_e", 1);
  const flag_ecc_ue_e = m.wire("flag_ecc_ue_e", 1);
  const log_rs_m = m.wire("log_rs_m", 5);
  const rs1_ce_m = m.wire("rs1_ce_m", 1);
  const rs1_ue_m = m.wire("rs1_ue_m", 1);
  const rs2_ce_m = m.wire("rs2_ce_m", 1);
  const rs2_ue_m = m.wire("rs2_ue_m", 1);
  const rs3_ue_m = m.wire("rs3_ue_m", 1);
  const rs1_sel_rf_e = m.wire("rs1_sel_rf_e", 1);
  const rs2_sel_rf_e = m.wire("rs2_sel_rf_e", 1);
  const rs3_sel_rf_e = m.wire("rs3_sel_rf_e", 1);
  const vld_rs3_ce_e = m.wire("vld_rs3_ce_e", 1);
  const vld_rs3_ue_e = m.wire("vld_rs3_ue_e", 1);
  const nceen_m = m.wire("nceen_m", 1);
  const rs1_rf_dff_si = m.wire("rs1_rf_dff_si", 1);
  const rs2_rf_dff_si = m.wire("rs2_rf_dff_si", 1);
  const rs3_rf_dff_si = m.wire("rs3_rf_dff_si", 1);
  const byp_sel_ecc_e2m_si = m.wire("byp_sel_ecc_e2m_si", 1);
  const ecc_ue_e2m_si = m.wire("ecc_ue_e2m_si", 1);
  const nceen_e2m_si = m.wire("nceen_e2m_si", 1);
  const ecc_sel_rs1_dff_si = m.wire("ecc_sel_rs1_dff_si", 1);
  const ecc_sel_rs2_dff_si = m.wire("ecc_sel_rs2_dff_si", 1);
  const ecc_sel_rs3_dff_si = m.wire("ecc_sel_rs3_dff_si", 1);
  const ecc_rd_mux_dout = m.wire("ecc_rd_mux_dout", 5);
  const ecc_rdlog_mux_dout = m.wire("ecc_rdlog_mux_dout", 5);
  const cwp_d2e_q = m.wire("cwp_d2e_q", 3);
  const cwp_d2e_si = m.wire("cwp_d2e_si", 3);
  const cwp_e2m_q = m.wire("cwp_e2m_q", 3);
  const cwp_e2m_si = m.wire("cwp_e2m_si", 3);
  const gl_e2m_q = m.wire("gl_e2m_q", 2);
  const gl_e2m_si = m.wire("gl_e2m_si", 2);
  const ecc_synd7_mux_in2 = m.wire("ecc_synd7_mux_in2", 1);
  const inj_irferr_m2w_si = m.wire("inj_irferr_m2w_si", 1);
  const rs1_ue_e2m_si = m.wire("rs1_ue_e2m_si", 1);
  const rs1_ce_e2m_si = m.wire("rs1_ce_e2m_si", 1);
  const rs2_ue_e2m_si = m.wire("rs2_ue_e2m_si", 1);
  const rs2_ce_e2m_si = m.wire("rs2_ce_e2m_si", 1);
  const rs3_ue_e2m_si = m.wire("rs3_ue_e2m_si", 1);
  const exu_ifu_err_reg_m_7_5 = m.wire("exu_ifu_err_reg_m_7_5", 3);

  const rs1_rf_dff = m.instance("rs1_rf_dff", dff_sModule, { SIZE: 1 });
  rs1_rf_dff.field("din").connect(ecl_byp_rcc_mux2_sel_rf);
  rs1_rf_dff.field("clk").connect(clk);
  rs1_sel_rf_e.connect(rs1_rf_dff.field("q"));
  rs1_rf_dff.field("se").connect(se);
  rs1_rf_dff.field("si").connect(rs1_rf_dff_si);

  const rs2_rf_dff = m.instance("rs2_rf_dff", dff_sModule, { SIZE: 1 });
  rs2_rf_dff.field("din").connect(ecl_byp_rs2_mux2_sel_rf);
  rs2_rf_dff.field("clk").connect(clk);
  rs2_sel_rf_e.connect(rs2_rf_dff.field("q"));
  rs2_rf_dff.field("se").connect(se);
  rs2_rf_dff.field("si").connect(rs2_rf_dff_si);

  const rs3_rf_dff = m.instance("rs3_rf_dff", dff_sModule, { SIZE: 1 });
  rs3_rf_dff.field("din").connect(ecl_byp_rs3_mux2_sel_rf);
  rs3_rf_dff.field("clk").connect(clk);
  rs3_sel_rf_e.connect(rs3_rf_dff.field("q"));
  rs3_rf_dff.field("se").connect(se);
  rs3_rf_dff.field("si").connect(rs3_rf_dff_si);

  const byp_sel_ecc_e2m = m.instance("byp_sel_ecc_e2m", dff_sModule, { SIZE: 1 });
  byp_sel_ecc_e2m.field("din").connect(flag_ecc_ce_e);
  byp_sel_ecc_e2m.field("clk").connect(clk);
  ecl_byp_sel_ecc_m.connect(byp_sel_ecc_e2m.field("q"));
  byp_sel_ecc_e2m.field("se").connect(se);
  byp_sel_ecc_e2m.field("si").connect(byp_sel_ecc_e2m_si);

  const ecc_ue_e2m = m.instance("ecc_ue_e2m", dff_sModule, { SIZE: 1 });
  ecc_ue_e2m.field("din").connect(flag_ecc_ue_e);
  ecc_ue_e2m.field("clk").connect(clk);
  exu_ifu_ecc_ue_m.connect(ecc_ue_e2m.field("q"));
  ecc_ue_e2m.field("se").connect(se);
  ecc_ue_e2m.field("si").connect(ecc_ue_e2m_si);

  const nceen_e2m = m.instance("nceen_e2m", dff_sModule, { SIZE: 1 });
  nceen_e2m.field("din").connect(ifu_exu_nceen_e);
  nceen_e2m.field("clk").connect(clk);
  nceen_m.connect(nceen_e2m.field("q"));
  nceen_e2m.field("se").connect(se);
  nceen_e2m.field("si").connect(nceen_e2m_si);

  const ecc_sel_rs1_dff = m.instance("ecc_sel_rs1_dff", dff_sModule, { SIZE: 1 });
  ecc_sel_rs1_dff.field("din").connect(sel_rs1_e);
  ecc_sel_rs1_dff.field("clk").connect(clk);
  sel_rs1_m.connect(ecc_sel_rs1_dff.field("q"));
  ecc_sel_rs1_dff.field("se").connect(se);
  ecc_sel_rs1_dff.field("si").connect(ecc_sel_rs1_dff_si);

  const ecc_sel_rs2_dff = m.instance("ecc_sel_rs2_dff", dff_sModule, { SIZE: 1 });
  ecc_sel_rs2_dff.field("din").connect(sel_rs2_e);
  ecc_sel_rs2_dff.field("clk").connect(clk);
  sel_rs2_m.connect(ecc_sel_rs2_dff.field("q"));
  ecc_sel_rs2_dff.field("se").connect(se);
  ecc_sel_rs2_dff.field("si").connect(ecc_sel_rs2_dff_si);

  const ecc_sel_rs3_dff = m.instance("ecc_sel_rs3_dff", dff_sModule, { SIZE: 1 });
  ecc_sel_rs3_dff.field("din").connect(sel_rs3_e);
  ecc_sel_rs3_dff.field("clk").connect(clk);
  sel_rs3_m.connect(ecc_sel_rs3_dff.field("q"));
  ecc_sel_rs3_dff.field("se").connect(se);
  ecc_sel_rs3_dff.field("si").connect(ecc_sel_rs3_dff_si);

  const ecc_rd_mux = m.instance("ecc_rd_mux", mux3ds_186Module, { SIZE: 5 });
  ecc_rd_mux_dout.connect(ecc_rd_mux.field("dout"));
  ecc_rd_mux.field("in0").connect(ifu_exu_rs1_m);
  ecc_rd_mux.field("in1").connect(ifu_exu_rs2_m);
  ecc_rd_mux.field("in2").connect(ifu_exu_rs3_m);
  ecc_rd_mux.field("sel0").connect(safe_sel_rs1_m);
  ecc_rd_mux.field("sel1").connect(safe_sel_rs2_m);
  ecc_rd_mux.field("sel2").connect(safe_sel_rs3_m);

  const ecc_rdlog_mux = m.instance("ecc_rdlog_mux", mux3ds_186Module, { SIZE: 5 });
  ecc_rdlog_mux_dout.connect(ecc_rdlog_mux.field("dout"));
  ecc_rdlog_mux.field("in0").connect(ifu_exu_rs1_m);
  ecc_rdlog_mux.field("in1").connect(ifu_exu_rs2_m);
  ecc_rdlog_mux.field("in2").connect(ifu_exu_rs3_m);
  ecc_rdlog_mux.field("sel0").connect(ecl_ecc_log_rs1_m);
  ecc_rdlog_mux.field("sel1").connect(ecl_ecc_log_rs2_m);
  ecc_rdlog_mux.field("sel2").connect(ecl_ecc_log_rs3_m);

  const cwp_d2e = m.instance("cwp_d2e", dff_s_3Module, { SIZE: 3 });
  cwp_d2e.field("din").connect(rml_ecl_cwp_d);
  cwp_d2e.field("clk").connect(clk);
  cwp_d2e_q.connect(cwp_d2e.field("q"));
  cwp_d2e.field("se").connect(se);
  cwp_d2e.field("si").connect(cwp_d2e_si);

  const cwp_e2m = m.instance("cwp_e2m", dff_s_3Module, { SIZE: 3 });
  cwp_e2m.field("din").connect(cwp_e);
  cwp_e2m.field("clk").connect(clk);
  cwp_e2m_q.connect(cwp_e2m.field("q"));
  cwp_e2m.field("se").connect(se);
  cwp_e2m.field("si").connect(cwp_e2m_si);

  const gl_e2m = m.instance("gl_e2m", dff_s_4Module, { SIZE: 2 });
  gl_e2m.field("din").connect(rml_ecl_gl_e);
  gl_e2m.field("clk").connect(clk);
  gl_e2m_q.connect(gl_e2m.field("q"));
  gl_e2m.field("se").connect(se);
  gl_e2m.field("si").connect(gl_e2m_si);

  const ecc_synd7_mux = m.instance("ecc_synd7_mux", mux3ds_30Module, { SIZE: 1 });
  exu_ifu_err_synd_7_m.connect(ecc_synd7_mux.field("dout"));
  ecc_synd7_mux.field("in0").connect(rs1_ce_m);
  ecc_synd7_mux.field("in1").connect(rs2_ce_m);
  ecc_synd7_mux.field("in2").connect(ecc_synd7_mux_in2);
  ecc_synd7_mux.field("sel0").connect(ecl_ecc_log_rs1_m);
  ecc_synd7_mux.field("sel1").connect(ecl_ecc_log_rs2_m);
  ecc_synd7_mux.field("sel2").connect(ecl_ecc_log_rs3_m);

  const inj_irferr_m2w = m.instance("inj_irferr_m2w", dff_sModule, { SIZE: 1 });
  inj_irferr_m2w.field("din").connect(inj_irferr_m);
  inj_irferr_m2w.field("clk").connect(clk);
  inj_irferr_w.connect(inj_irferr_m2w.field("q"));
  inj_irferr_m2w.field("se").connect(se);
  inj_irferr_m2w.field("si").connect(inj_irferr_m2w_si);

  const rs1_ue_e2m = m.instance("rs1_ue_e2m", dff_sModule, { SIZE: 1 });
  rs1_ue_e2m.field("din").connect(ecc_ecl_rs1_ue);
  rs1_ue_e2m.field("clk").connect(clk);
  rs1_ue_m.connect(rs1_ue_e2m.field("q"));
  rs1_ue_e2m.field("se").connect(se);
  rs1_ue_e2m.field("si").connect(rs1_ue_e2m_si);

  const rs1_ce_e2m = m.instance("rs1_ce_e2m", dff_sModule, { SIZE: 1 });
  rs1_ce_e2m.field("din").connect(ecc_ecl_rs1_ce);
  rs1_ce_e2m.field("clk").connect(clk);
  rs1_ce_m.connect(rs1_ce_e2m.field("q"));
  rs1_ce_e2m.field("se").connect(se);
  rs1_ce_e2m.field("si").connect(rs1_ce_e2m_si);

  const rs2_ue_e2m = m.instance("rs2_ue_e2m", dff_sModule, { SIZE: 1 });
  rs2_ue_e2m.field("din").connect(ecc_ecl_rs2_ue);
  rs2_ue_e2m.field("clk").connect(clk);
  rs2_ue_m.connect(rs2_ue_e2m.field("q"));
  rs2_ue_e2m.field("se").connect(se);
  rs2_ue_e2m.field("si").connect(rs2_ue_e2m_si);

  const rs2_ce_e2m = m.instance("rs2_ce_e2m", dff_sModule, { SIZE: 1 });
  rs2_ce_e2m.field("din").connect(ecc_ecl_rs2_ce);
  rs2_ce_e2m.field("clk").connect(clk);
  rs2_ce_m.connect(rs2_ce_e2m.field("q"));
  rs2_ce_e2m.field("se").connect(se);
  rs2_ce_e2m.field("si").connect(rs2_ce_e2m_si);

  const rs3_ue_e2m = m.instance("rs3_ue_e2m", dff_sModule, { SIZE: 1 });
  rs3_ue_e2m.field("din").connect(vld_rs3_ue_e);
  rs3_ue_e2m.field("clk").connect(clk);
  rs3_ue_m.connect(rs3_ue_e2m.field("q"));
  rs3_ue_e2m.field("se").connect(se);
  rs3_ue_e2m.field("si").connect(rs3_ue_e2m_si);

  m.at(source, 125, () => ecl_ecc_rs1_use_rf_e.connect(rs1_sel_rf_e.and(rs1_vld_e).and(ifu_exu_inst_vld_e)));
  m.at(source, 126, () => ecl_ecc_rs2_use_rf_e.connect(rs2_sel_rf_e.and(rs2_vld_e).and(ifu_exu_inst_vld_e)));
  m.at(source, 127, () => ecl_ecc_rs3_use_rf_e.connect(rs3_sel_rf_e.and(rs3_vld_e).and(ifu_exu_inst_vld_e)));
  const vld_rs3_ce_e_part = cancel_rs3_ecc_e.not();
  m.at(source, 136, () => vld_rs3_ce_e.connect(ecc_ecl_rs3_ce.and(vld_rs3_ce_e_part)));
  m.at(source, 137, () => vld_rs3_ue_e.connect(ecc_ecl_rs3_ue.and(vld_rs3_ce_e_part)));
  const detect_ce_e_part = ecc_ecl_rs1_ce.or(ecc_ecl_rs2_ce);
  m.at(source, 138, () => detect_ce_e.connect(detect_ce_e_part.or(vld_rs3_ce_e)));
  m.at(source, 139, () => detect_ue_e.connect(ecc_ecl_rs1_ue.or(ecc_ecl_rs2_ue).or(vld_rs3_ue_e)));
  m.at(source, 141, () => flag_ecc_ue_e.connect(detect_ue_e.or(detect_ce_e.and(ifu_exu_disable_ce_e))));
  m.at(source, 143, () => flag_ecc_ce_e.connect(detect_ce_e.and(ifu_exu_disable_ce_e.not())));
  m.at(source, 151, () => ue_trap_m.connect(exu_ifu_ecc_ue_m.and(nceen_m)));
  m.at(source, 153, () => exu_ifu_ecc_ce_m.connect(ecl_byp_sel_ecc_m.and(exu_ifu_ecc_ue_m.not())));
  m.at(source, 159, () => sel_rs1_e.connect(ecc_ecl_rs1_ce));
  m.at(source, 160, () => sel_rs2_e.connect(ecc_ecl_rs1_ce.not().and(ecc_ecl_rs2_ce)));
  m.at(source, 161, () => sel_rs3_e.connect(detect_ce_e_part.not()));
  m.at(source, 170, () => safe_sel_rs1_m.connect(sel_rs1_m.or(rst_tri_en)));
  const safe_sel_rs2_m_part = rst_tri_en.not();
  m.at(source, 171, () => safe_sel_rs2_m.connect(sel_rs2_m.and(safe_sel_rs2_m_part)));
  m.at(source, 172, () => safe_sel_rs3_m.connect(sel_rs3_m.and(safe_sel_rs2_m_part)));
  m.at(source, 173, () => ecl_ecc_sel_rs1_m_l.connect(safe_sel_rs1_m.not()));
  m.at(source, 174, () => ecl_ecc_sel_rs2_m_l.connect(safe_sel_rs2_m.not()));
  m.at(source, 175, () => ecl_ecc_sel_rs3_m_l.connect(safe_sel_rs3_m.not()));
  const ecl_ecc_log_rs1_m_part = rs3_ue_m.not();
  m.at(source, 187, () => ecl_ecc_log_rs1_m.connect(rs1_ue_m.or(rs1_ce_m.and(rs2_ue_m.not()).and(ecl_ecc_log_rs1_m_part))));
  const ecl_ecc_log_rs2_m_part = rs1_ue_m.not();
  const ecl_ecc_log_rs2_m_part_1 = rs2_ce_m.and(ecl_ecc_log_rs2_m_part).and(rs1_ce_m.not()).and(ecl_ecc_log_rs1_m_part);
  m.at(source, 188, () => ecl_ecc_log_rs2_m.connect(rs2_ue_m.and(ecl_ecc_log_rs2_m_part).or(ecl_ecc_log_rs2_m_part_1)));
  m.at(source, 189, () => ecl_ecc_log_rs3_m.connect(ecl_ecc_log_rs1_m.or(ecl_ecc_log_rs2_m).not()));
  m.at(source, 219, () => inj_irferr_m.connect(wb_eccctl_spec_wen_next.and(ifu_exu_inj_irferr)));
  m.at(source, 220, () => ecl_byp_ecc_mask_m_l.connect(ifu_exu_ecc_mask.and(m.cat(...Array(8).fill(inj_irferr_m))).not()));
  m.at(source, 223, () => exu_ifu_inj_ack.connect(inj_irferr_w));
  rs1_rf_dff_si.connect(m.lit(0, 1));
  rs2_rf_dff_si.connect(m.lit(0, 1));
  rs3_rf_dff_si.connect(m.lit(0, 1));
  byp_sel_ecc_e2m_si.connect(m.lit(0, 1));
  ecc_ue_e2m_si.connect(m.lit(0, 1));
  nceen_e2m_si.connect(m.lit(0, 1));
  ecc_sel_rs1_dff_si.connect(m.lit(0, 1));
  ecc_sel_rs2_dff_si.connect(m.lit(0, 1));
  ecc_sel_rs3_dff_si.connect(m.lit(0, 1));
  m.at(source, 178, () => eccctl_wb_rd_m.connect(ecc_rd_mux_dout));
  m.at(source, 191, () => log_rs_m.connect(ecc_rdlog_mux_dout));
  m.at(source, 199, () => cwp_e.connect(cwp_d2e_q));
  cwp_d2e_si.connect(m.lit(0, 3));
  m.at(source, 201, () => cwp_m.connect(cwp_e2m_q));
  cwp_e2m_si.connect(m.lit(0, 3));
  m.at(source, 203, () => gl_m.connect(gl_e2m_q));
  gl_e2m_si.connect(m.lit(0, 2));
  ecc_synd7_mux_in2.connect(ecl_ecc_log_rs1_m_part);
  inj_irferr_m2w_si.connect(m.lit(0, 1));
  rs1_ue_e2m_si.connect(m.lit(0, 1));
  rs1_ce_e2m_si.connect(m.lit(0, 1));
  rs2_ue_e2m_si.connect(m.lit(0, 1));
  rs2_ce_e2m_si.connect(m.lit(0, 1));
  rs3_ue_e2m_si.connect(m.lit(0, 1));
  exu_ifu_err_reg_m_7_5.connect(m.mux(log_rs_m.bits(4).not().and(log_rs_m.bits(3).not()), m.cat(m.lit(0, 1), gl_m), cwp_m));
  m.at(source, 156, () => exu_ifu_err_reg_m.connect(m.cat(exu_ifu_err_reg_m_7_5, log_rs_m)));
}));
