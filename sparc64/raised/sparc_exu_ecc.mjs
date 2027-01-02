// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_exu_ecc.v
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
// T1-CPU/exu/sparc_exu_ecc.v:27 (fixed configuration)
import { defineModule } from '@circt/circt';
import dff_s_32Module from './dff_s_32.mjs';
import zzecc_exu_chkecc2Module from './zzecc_exu_chkecc2.mjs';
import dff_s_54Module from './dff_s_54.mjs';
import dff_s_61Module from './dff_s_61.mjs';
import mux3ds_56Module from './mux3ds_56.mjs';
import mux3ds_127Module from './mux3ds_127.mjs';
import sparc_exu_ecc_decModule from './sparc_exu_ecc_dec.mjs';

const source = "T1-CPU/exu/sparc_exu_ecc.v";
export default defineModule("sparc_exu_ecc", m => m.at(source, 27, () => {
  const so = m.output("so", 1);
  const ecc_ecl_rs1_ce = m.output("ecc_ecl_rs1_ce", 1);
  const ecc_ecl_rs1_ue = m.output("ecc_ecl_rs1_ue", 1);
  const ecc_ecl_rs2_ce = m.output("ecc_ecl_rs2_ce", 1);
  const ecc_ecl_rs2_ue = m.output("ecc_ecl_rs2_ue", 1);
  const ecc_ecl_rs3_ce = m.output("ecc_ecl_rs3_ce", 1);
  const ecc_ecl_rs3_ue = m.output("ecc_ecl_rs3_ue", 1);
  const ecc_byp_ecc_result_m = m.output("ecc_byp_ecc_result_m", 64);
  const exu_ifu_err_synd_m = m.output("exu_ifu_err_synd_m", 7);
  const rclk = m.input("rclk", 1);
  const se = m.input("se", 1);
  const si = m.input("si", 1);
  const byp_ecc_rcc_data_e = m.input("byp_ecc_rcc_data_e", 64);
  const ecl_ecc_rs1_use_rf_e = m.input("ecl_ecc_rs1_use_rf_e", 1);
  const byp_ecc_rs1_synd_d = m.input("byp_ecc_rs1_synd_d", 8);
  const byp_alu_rs2_data_e = m.input("byp_alu_rs2_data_e", 64);
  const ecl_ecc_rs2_use_rf_e = m.input("ecl_ecc_rs2_use_rf_e", 1);
  const byp_ecc_rs2_synd_d = m.input("byp_ecc_rs2_synd_d", 8);
  const byp_ecc_rs3_data_e = m.input("byp_ecc_rs3_data_e", 64);
  const ecl_ecc_rs3_use_rf_e = m.input("ecl_ecc_rs3_use_rf_e", 1);
  const byp_ecc_rs3_synd_d = m.input("byp_ecc_rs3_synd_d", 8);
  const ecl_ecc_sel_rs1_m_l = m.input("ecl_ecc_sel_rs1_m_l", 1);
  const ecl_ecc_sel_rs2_m_l = m.input("ecl_ecc_sel_rs2_m_l", 1);
  const ecl_ecc_sel_rs3_m_l = m.input("ecl_ecc_sel_rs3_m_l", 1);
  const ecl_ecc_log_rs1_m = m.input("ecl_ecc_log_rs1_m", 1);
  const ecl_ecc_log_rs2_m = m.input("ecl_ecc_log_rs2_m", 1);
  const ecl_ecc_log_rs3_m = m.input("ecl_ecc_log_rs3_m", 1);

  const clk = m.wire("clk", 1);
  const sel_rs1_m = m.wire("sel_rs1_m", 1);
  const sel_rs2_m = m.wire("sel_rs2_m", 1);
  const sel_rs3_m = m.wire("sel_rs3_m", 1);
  const rs1_ecc_e = m.wire("rs1_ecc_e", 8);
  const rs1_err_e = m.wire("rs1_err_e", 7);
  const rs1_err_m = m.wire("rs1_err_m", 7);
  const rs2_ecc_e = m.wire("rs2_ecc_e", 8);
  const rs2_err_e = m.wire("rs2_err_e", 7);
  const rs2_err_m = m.wire("rs2_err_m", 7);
  const rs3_ecc_e = m.wire("rs3_ecc_e", 8);
  const rs3_err_e = m.wire("rs3_err_e", 7);
  const rs3_err_m = m.wire("rs3_err_m", 7);
  const err_m = m.wire("err_m", 7);
  const ecc_datain_m = m.wire("ecc_datain_m", 64);
  const byp_ecc_rcc_data_m = m.wire("byp_ecc_rcc_data_m", 64);
  const byp_alu_rs2_data_m = m.wire("byp_alu_rs2_data_m", 64);
  const exu_lsu_rs3_data_m = m.wire("exu_lsu_rs3_data_m", 64);
  const error_data_m = m.wire("error_data_m", 64);
  const rs1_ecc_d2e_q = m.wire("rs1_ecc_d2e_q", 8);
  const rs1_ecc_d2e_si = m.wire("rs1_ecc_d2e_si", 8);
  const rs2_ecc_d2e_q = m.wire("rs2_ecc_d2e_q", 8);
  const rs2_ecc_d2e_si = m.wire("rs2_ecc_d2e_si", 8);
  const rs3_ecc_d2e_q = m.wire("rs3_ecc_d2e_q", 8);
  const rs3_ecc_d2e_si = m.wire("rs3_ecc_d2e_si", 8);
  const chk_rs1_q = m.wire("chk_rs1_q", 7);
  const chk_rs2_q = m.wire("chk_rs2_q", 7);
  const chk_rs3_q = m.wire("chk_rs3_q", 7);
  const rs1_err_e2m_q = m.wire("rs1_err_e2m_q", 7);
  const rs1_err_e2m_si = m.wire("rs1_err_e2m_si", 7);
  const rs2_err_e2m_q = m.wire("rs2_err_e2m_q", 7);
  const rs2_err_e2m_si = m.wire("rs2_err_e2m_si", 7);
  const rs3o_err_e2m_q = m.wire("rs3o_err_e2m_q", 7);
  const rs3o_err_e2m_si = m.wire("rs3o_err_e2m_si", 7);
  const rs1_data_e2m_q = m.wire("rs1_data_e2m_q", 64);
  const rs1_data_e2m_si = m.wire("rs1_data_e2m_si", 64);
  const rs2_data_e2m_q = m.wire("rs2_data_e2m_q", 64);
  const rs2_data_e2m_si = m.wire("rs2_data_e2m_si", 64);
  const rs3_data_e2m_q = m.wire("rs3_data_e2m_q", 64);
  const rs3_data_e2m_si = m.wire("rs3_data_e2m_si", 64);
  const syn_mux_dout = m.wire("syn_mux_dout", 7);
  const data_m_mux_dout = m.wire("data_m_mux_dout", 64);
  const syn_log_mux_dout = m.wire("syn_log_mux_dout", 7);
  const decode_e = m.wire("decode_e", 64);

  const rs1_ecc_d2e = m.instance("rs1_ecc_d2e", dff_s_32Module, { SIZE: 8 });
  rs1_ecc_d2e.field("din").connect(byp_ecc_rs1_synd_d);
  rs1_ecc_d2e.field("clk").connect(clk);
  rs1_ecc_d2e_q.connect(rs1_ecc_d2e.field("q"));
  rs1_ecc_d2e.field("se").connect(se);
  rs1_ecc_d2e.field("si").connect(rs1_ecc_d2e_si);

  const rs2_ecc_d2e = m.instance("rs2_ecc_d2e", dff_s_32Module, { SIZE: 8 });
  rs2_ecc_d2e.field("din").connect(byp_ecc_rs2_synd_d);
  rs2_ecc_d2e.field("clk").connect(clk);
  rs2_ecc_d2e_q.connect(rs2_ecc_d2e.field("q"));
  rs2_ecc_d2e.field("se").connect(se);
  rs2_ecc_d2e.field("si").connect(rs2_ecc_d2e_si);

  const rs3_ecc_d2e = m.instance("rs3_ecc_d2e", dff_s_32Module, { SIZE: 8 });
  rs3_ecc_d2e.field("din").connect(byp_ecc_rs3_synd_d);
  rs3_ecc_d2e.field("clk").connect(clk);
  rs3_ecc_d2e_q.connect(rs3_ecc_d2e.field("q"));
  rs3_ecc_d2e.field("se").connect(se);
  rs3_ecc_d2e.field("si").connect(rs3_ecc_d2e_si);

  const chk_rs1 = m.instance("chk_rs1", zzecc_exu_chkecc2Module);
  chk_rs1_q.connect(chk_rs1.field("q"));
  ecc_ecl_rs1_ce.connect(chk_rs1.field("ce"));
  ecc_ecl_rs1_ue.connect(chk_rs1.field("ue"));
  chk_rs1.field("d").connect(byp_ecc_rcc_data_e);
  chk_rs1.field("p").connect(rs1_ecc_e);
  chk_rs1.field("vld").connect(ecl_ecc_rs1_use_rf_e);

  const chk_rs2 = m.instance("chk_rs2", zzecc_exu_chkecc2Module);
  chk_rs2_q.connect(chk_rs2.field("q"));
  ecc_ecl_rs2_ce.connect(chk_rs2.field("ce"));
  ecc_ecl_rs2_ue.connect(chk_rs2.field("ue"));
  chk_rs2.field("d").connect(byp_alu_rs2_data_e);
  chk_rs2.field("p").connect(rs2_ecc_e);
  chk_rs2.field("vld").connect(ecl_ecc_rs2_use_rf_e);

  const chk_rs3 = m.instance("chk_rs3", zzecc_exu_chkecc2Module);
  chk_rs3_q.connect(chk_rs3.field("q"));
  ecc_ecl_rs3_ce.connect(chk_rs3.field("ce"));
  ecc_ecl_rs3_ue.connect(chk_rs3.field("ue"));
  chk_rs3.field("d").connect(byp_ecc_rs3_data_e);
  chk_rs3.field("p").connect(rs3_ecc_e);
  chk_rs3.field("vld").connect(ecl_ecc_rs3_use_rf_e);

  const rs1_err_e2m = m.instance("rs1_err_e2m", dff_s_54Module, { SIZE: 7 });
  rs1_err_e2m.field("din").connect(rs1_err_e);
  rs1_err_e2m.field("clk").connect(clk);
  rs1_err_e2m_q.connect(rs1_err_e2m.field("q"));
  rs1_err_e2m.field("se").connect(se);
  rs1_err_e2m.field("si").connect(rs1_err_e2m_si);

  const rs2_err_e2m = m.instance("rs2_err_e2m", dff_s_54Module, { SIZE: 7 });
  rs2_err_e2m.field("din").connect(rs2_err_e);
  rs2_err_e2m.field("clk").connect(clk);
  rs2_err_e2m_q.connect(rs2_err_e2m.field("q"));
  rs2_err_e2m.field("se").connect(se);
  rs2_err_e2m.field("si").connect(rs2_err_e2m_si);

  const rs3o_err_e2m = m.instance("rs3o_err_e2m", dff_s_54Module, { SIZE: 7 });
  rs3o_err_e2m.field("din").connect(rs3_err_e);
  rs3o_err_e2m.field("clk").connect(clk);
  rs3o_err_e2m_q.connect(rs3o_err_e2m.field("q"));
  rs3o_err_e2m.field("se").connect(se);
  rs3o_err_e2m.field("si").connect(rs3o_err_e2m_si);

  const rs1_data_e2m = m.instance("rs1_data_e2m", dff_s_61Module, { SIZE: 64 });
  rs1_data_e2m.field("din").connect(byp_ecc_rcc_data_e);
  rs1_data_e2m.field("clk").connect(clk);
  rs1_data_e2m_q.connect(rs1_data_e2m.field("q"));
  rs1_data_e2m.field("se").connect(se);
  rs1_data_e2m.field("si").connect(rs1_data_e2m_si);

  const rs2_data_e2m = m.instance("rs2_data_e2m", dff_s_61Module, { SIZE: 64 });
  rs2_data_e2m.field("din").connect(byp_alu_rs2_data_e);
  rs2_data_e2m.field("clk").connect(clk);
  rs2_data_e2m_q.connect(rs2_data_e2m.field("q"));
  rs2_data_e2m.field("se").connect(se);
  rs2_data_e2m.field("si").connect(rs2_data_e2m_si);

  const rs3_data_e2m = m.instance("rs3_data_e2m", dff_s_61Module, { SIZE: 64 });
  rs3_data_e2m.field("din").connect(byp_ecc_rs3_data_e);
  rs3_data_e2m.field("clk").connect(clk);
  rs3_data_e2m_q.connect(rs3_data_e2m.field("q"));
  rs3_data_e2m.field("se").connect(se);
  rs3_data_e2m.field("si").connect(rs3_data_e2m_si);

  const syn_mux = m.instance("syn_mux", mux3ds_56Module, { SIZE: 7 });
  syn_mux_dout.connect(syn_mux.field("dout"));
  syn_mux.field("in0").connect(rs1_err_m);
  syn_mux.field("in1").connect(rs2_err_m);
  syn_mux.field("in2").connect(rs3_err_m);
  syn_mux.field("sel0").connect(sel_rs1_m);
  syn_mux.field("sel1").connect(sel_rs2_m);
  syn_mux.field("sel2").connect(sel_rs3_m);

  const data_m_mux = m.instance("data_m_mux", mux3ds_127Module, { SIZE: 64 });
  data_m_mux_dout.connect(data_m_mux.field("dout"));
  data_m_mux.field("in0").connect(byp_ecc_rcc_data_m);
  data_m_mux.field("in1").connect(byp_alu_rs2_data_m);
  data_m_mux.field("in2").connect(exu_lsu_rs3_data_m);
  data_m_mux.field("sel0").connect(sel_rs1_m);
  data_m_mux.field("sel1").connect(sel_rs2_m);
  data_m_mux.field("sel2").connect(sel_rs3_m);

  const syn_log_mux = m.instance("syn_log_mux", mux3ds_56Module, { SIZE: 7 });
  syn_log_mux_dout.connect(syn_log_mux.field("dout"));
  syn_log_mux.field("in0").connect(rs1_err_m);
  syn_log_mux.field("in1").connect(rs2_err_m);
  syn_log_mux.field("in2").connect(rs3_err_m);
  syn_log_mux.field("sel0").connect(ecl_ecc_log_rs1_m);
  syn_log_mux.field("sel1").connect(ecl_ecc_log_rs2_m);
  syn_log_mux.field("sel2").connect(ecl_ecc_log_rs3_m);

  const decode = m.instance("decode", sparc_exu_ecc_decModule);
  decode_e.connect(decode.field("e"));
  decode.field("q").connect(err_m);

  m.at(source, 90, () => clk.connect(rclk));
  m.at(source, 134, () => sel_rs1_m.connect(ecl_ecc_sel_rs1_m_l.not()));
  m.at(source, 135, () => sel_rs2_m.connect(ecl_ecc_sel_rs2_m_l.not()));
  m.at(source, 136, () => sel_rs3_m.connect(ecl_ecc_sel_rs3_m_l.not()));
  m.at(source, 162, () => ecc_byp_ecc_result_m.connect(ecc_datain_m.xor(error_data_m)));
  m.at(source, 92, () => rs1_ecc_e.connect(rs1_ecc_d2e_q));
  rs1_ecc_d2e_si.connect(m.lit(0, 8));
  m.at(source, 94, () => rs2_ecc_e.connect(rs2_ecc_d2e_q));
  rs2_ecc_d2e_si.connect(m.lit(0, 8));
  m.at(source, 96, () => rs3_ecc_e.connect(rs3_ecc_d2e_q));
  rs3_ecc_d2e_si.connect(m.lit(0, 8));
  m.at(source, 103, () => rs1_err_e.connect(chk_rs1_q));
  m.at(source, 108, () => rs2_err_e.connect(chk_rs2_q));
  m.at(source, 113, () => rs3_err_e.connect(chk_rs3_q));
  m.at(source, 117, () => rs1_err_m.connect(rs1_err_e2m_q));
  rs1_err_e2m_si.connect(m.lit(0, 7));
  m.at(source, 119, () => rs2_err_m.connect(rs2_err_e2m_q));
  rs2_err_e2m_si.connect(m.lit(0, 7));
  m.at(source, 121, () => rs3_err_m.connect(rs3o_err_e2m_q));
  rs3o_err_e2m_si.connect(m.lit(0, 7));
  m.at(source, 125, () => byp_ecc_rcc_data_m.connect(rs1_data_e2m_q));
  rs1_data_e2m_si.connect(m.lit(0, 64));
  m.at(source, 127, () => byp_alu_rs2_data_m.connect(rs2_data_e2m_q));
  rs2_data_e2m_si.connect(m.lit(0, 64));
  m.at(source, 130, () => exu_lsu_rs3_data_m.connect(rs3_data_e2m_q));
  rs3_data_e2m_si.connect(m.lit(0, 64));
  m.at(source, 137, () => err_m.connect(syn_mux_dout));
  m.at(source, 144, () => ecc_datain_m.connect(data_m_mux_dout));
  m.at(source, 152, () => exu_ifu_err_synd_m.connect(syn_log_mux_dout));
  m.at(source, 160, () => error_data_m.connect(decode_e));
  so.connect(m.lit(0, 1));
}));
