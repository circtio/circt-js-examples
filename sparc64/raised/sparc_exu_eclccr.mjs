// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_exu_eclccr.v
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
// T1-CPU/exu/sparc_exu_eclccr.v:28 (fixed configuration)
import { defineModule } from '@circt/circt';
import dff_sModule from './dff_s.mjs';
import dff_s_32Module from './dff_s_32.mjs';
import mux2dsModule from './mux2ds.mjs';
import dff_s_3Module from './dff_s_3.mjs';
import mux3ds_119Module from './mux3ds_119.mjs';
import mux4ds_15Module from './mux4ds_15.mjs';

const source = "T1-CPU/exu/sparc_exu_eclccr.v";
export default defineModule("sparc_exu_eclccr", m => m.at(source, 28, () => {
  const exu_ifu_cc_d = m.output("exu_ifu_cc_d", 8);
  const exu_tlu_ccr0_w = m.output("exu_tlu_ccr0_w", 8);
  const exu_tlu_ccr1_w = m.output("exu_tlu_ccr1_w", 8);
  const exu_tlu_ccr2_w = m.output("exu_tlu_ccr2_w", 8);
  const exu_tlu_ccr3_w = m.output("exu_tlu_ccr3_w", 8);
  const clk = m.input("clk", 1);
  const se = m.input("se", 1);
  const alu_xcc_e = m.input("alu_xcc_e", 4);
  const alu_icc_e = m.input("alu_icc_e", 4);
  const tid_d = m.input("tid_d", 2);
  const thrdec_d = m.input("thrdec_d", 4);
  const thr_match_dm = m.input("thr_match_dm", 1);
  const thr_match_de = m.input("thr_match_de", 1);
  const tid_w = m.input("tid_w", 2);
  const thr_w = m.input("thr_w", 4);
  const ifu_exu_kill_e = m.input("ifu_exu_kill_e", 1);
  const ifu_exu_setcc_d = m.input("ifu_exu_setcc_d", 1);
  const byp_ecl_wrccr_data_w = m.input("byp_ecl_wrccr_data_w", 8);
  const wb_ccr_wrccr_w = m.input("wb_ccr_wrccr_w", 1);
  const wb_ccr_setcc_g = m.input("wb_ccr_setcc_g", 1);
  const divcntl_ccr_cc_w2 = m.input("divcntl_ccr_cc_w2", 8);
  const wb_ccr_thr_g = m.input("wb_ccr_thr_g", 2);
  const tlu_exu_cwpccr_update_m = m.input("tlu_exu_cwpccr_update_m", 1);
  const tlu_exu_ccr_m = m.input("tlu_exu_ccr_m", 8);
  const ifu_exu_inst_vld_w = m.input("ifu_exu_inst_vld_w", 1);
  const ifu_tlu_flush_w = m.input("ifu_tlu_flush_w", 1);
  const early_flush_w = m.input("early_flush_w", 1);

  const partial_cc_d = m.wire("partial_cc_d", 8);
  const alu_cc_e = m.wire("alu_cc_e", 8);
  const alu_cc_m = m.wire("alu_cc_m", 8);
  const alu_cc_w = m.wire("alu_cc_w", 8);
  const exu_ifu_cc_w = m.wire("exu_ifu_cc_w", 8);
  const setcc_e = m.wire("setcc_e", 1);
  const setcc_m = m.wire("setcc_m", 1);
  const setcc_w = m.wire("setcc_w", 1);
  const valid_setcc_e = m.wire("valid_setcc_e", 1);
  const valid_setcc_m = m.wire("valid_setcc_m", 1);
  const valid_setcc_w = m.wire("valid_setcc_w", 1);
  const setcc_w2 = m.wire("setcc_w2", 1);
  const ccrin_thr0 = m.wire("ccrin_thr0", 8);
  const ccrin_thr1 = m.wire("ccrin_thr1", 8);
  const ccrin_thr2 = m.wire("ccrin_thr2", 8);
  const ccrin_thr3 = m.wire("ccrin_thr3", 8);
  const ccr_d = m.wire("ccr_d", 8);
  const ccr_thr0 = m.wire("ccr_thr0", 8);
  const ccr_thr1 = m.wire("ccr_thr1", 8);
  const ccr_thr2 = m.wire("ccr_thr2", 8);
  const ccr_thr3 = m.wire("ccr_thr3", 8);
  const use_alu_cc = m.wire("use_alu_cc", 1);
  const use_ccr = m.wire("use_ccr", 1);
  const use_cc_e = m.wire("use_cc_e", 1);
  const use_cc_m = m.wire("use_cc_m", 1);
  const use_cc_w = m.wire("use_cc_w", 1);
  const tid_dxorw = m.wire("tid_dxorw", 2);
  const thrmatch_w = m.wire("thrmatch_w", 1);
  const thr_w2 = m.wire("thr_w2", 2);
  const thr0_w2 = m.wire("thr0_w2", 1);
  const thr1_w2 = m.wire("thr1_w2", 1);
  const thr2_w2 = m.wire("thr2_w2", 1);
  const thr3_w2 = m.wire("thr3_w2", 1);
  const wen_thr0_w = m.wire("wen_thr0_w", 1);
  const wen_thr0_w2 = m.wire("wen_thr0_w2", 1);
  const wen_thr1_w = m.wire("wen_thr1_w", 1);
  const wen_thr1_w2 = m.wire("wen_thr1_w2", 1);
  const wen_thr2_w = m.wire("wen_thr2_w", 1);
  const wen_thr2_w2 = m.wire("wen_thr2_w2", 1);
  const wen_thr3_w = m.wire("wen_thr3_w", 1);
  const wen_thr3_w2 = m.wire("wen_thr3_w2", 1);
  const wen_thr0_l = m.wire("wen_thr0_l", 1);
  const wen_thr1_l = m.wire("wen_thr1_l", 1);
  const wen_thr2_l = m.wire("wen_thr2_l", 1);
  const wen_thr3_l = m.wire("wen_thr3_l", 1);
  const bypass_cc_w = m.wire("bypass_cc_w", 1);
  const ccr_m = m.wire("ccr_m", 8);
  const dff_setcc_d2e_si = m.wire("dff_setcc_d2e_si", 1);
  const dff_cc_e2m_q = m.wire("dff_cc_e2m_q", 8);
  const dff_cc_e2m_si = m.wire("dff_cc_e2m_si", 8);
  const dff_setcc_e2m_si = m.wire("dff_setcc_e2m_si", 1);
  const mux_ccr_m_dout = m.wire("mux_ccr_m_dout", 8);
  const mux_ccr_m_sel0 = m.wire("mux_ccr_m_sel0", 1);
  const dff_cc_m2w_q = m.wire("dff_cc_m2w_q", 8);
  const dff_cc_m2w_si = m.wire("dff_cc_m2w_si", 8);
  const dff_setcc_m2w_si = m.wire("dff_setcc_m2w_si", 1);
  const mux_ccrin_cc_dout = m.wire("mux_ccrin_cc_dout", 8);
  const setcc_g2w2_din = m.wire("setcc_g2w2_din", 3);
  const setcc_g2w2_q = m.wire("setcc_g2w2_q", 3);
  const setcc_g2w2_si = m.wire("setcc_g2w2_si", 3);
  const mux_ccrin0_dout = m.wire("mux_ccrin0_dout", 8);
  const mux_ccrin1_dout = m.wire("mux_ccrin1_dout", 8);
  const mux_ccrin2_dout = m.wire("mux_ccrin2_dout", 8);
  const mux_ccrin3_dout = m.wire("mux_ccrin3_dout", 8);
  const dff_ccr_thr0_q = m.wire("dff_ccr_thr0_q", 8);
  const dff_ccr_thr0_si = m.wire("dff_ccr_thr0_si", 8);
  const dff_ccr_thr1_q = m.wire("dff_ccr_thr1_q", 8);
  const dff_ccr_thr1_si = m.wire("dff_ccr_thr1_si", 8);
  const dff_ccr_thr2_q = m.wire("dff_ccr_thr2_q", 8);
  const dff_ccr_thr2_si = m.wire("dff_ccr_thr2_si", 8);
  const dff_ccr_thr3_q = m.wire("dff_ccr_thr3_q", 8);
  const dff_ccr_thr3_si = m.wire("dff_ccr_thr3_si", 8);
  const mux_ccr_out_dout = m.wire("mux_ccr_out_dout", 8);
  const mux_ccr_out_sel0 = m.wire("mux_ccr_out_sel0", 1);
  const mux_ccr_out_sel1 = m.wire("mux_ccr_out_sel1", 1);
  const mux_ccr_out_sel2 = m.wire("mux_ccr_out_sel2", 1);
  const mux_ccr_out_sel3 = m.wire("mux_ccr_out_sel3", 1);
  const mux_ccr_bypass1_dout = m.wire("mux_ccr_bypass1_dout", 8);

  const dff_setcc_d2e = m.instance("dff_setcc_d2e", dff_sModule, { SIZE: 1 });
  dff_setcc_d2e.field("din").connect(ifu_exu_setcc_d);
  dff_setcc_d2e.field("clk").connect(clk);
  setcc_e.connect(dff_setcc_d2e.field("q"));
  dff_setcc_d2e.field("se").connect(se);
  dff_setcc_d2e.field("si").connect(dff_setcc_d2e_si);

  const dff_cc_e2m = m.instance("dff_cc_e2m", dff_s_32Module, { SIZE: 8 });
  dff_cc_e2m.field("din").connect(alu_cc_e);
  dff_cc_e2m.field("clk").connect(clk);
  dff_cc_e2m_q.connect(dff_cc_e2m.field("q"));
  dff_cc_e2m.field("se").connect(se);
  dff_cc_e2m.field("si").connect(dff_cc_e2m_si);

  const dff_setcc_e2m = m.instance("dff_setcc_e2m", dff_sModule, { SIZE: 1 });
  dff_setcc_e2m.field("din").connect(valid_setcc_e);
  dff_setcc_e2m.field("clk").connect(clk);
  setcc_m.connect(dff_setcc_e2m.field("q"));
  dff_setcc_e2m.field("se").connect(se);
  dff_setcc_e2m.field("si").connect(dff_setcc_e2m_si);

  const mux_ccr_m = m.instance("mux_ccr_m", mux2dsModule, { SIZE: 8 });
  mux_ccr_m_dout.connect(mux_ccr_m.field("dout"));
  mux_ccr_m.field("in0").connect(alu_cc_m);
  mux_ccr_m.field("in1").connect(tlu_exu_ccr_m);
  mux_ccr_m.field("sel0").connect(mux_ccr_m_sel0);
  mux_ccr_m.field("sel1").connect(tlu_exu_cwpccr_update_m);

  const dff_cc_m2w = m.instance("dff_cc_m2w", dff_s_32Module, { SIZE: 8 });
  dff_cc_m2w.field("din").connect(ccr_m);
  dff_cc_m2w.field("clk").connect(clk);
  dff_cc_m2w_q.connect(dff_cc_m2w.field("q"));
  dff_cc_m2w.field("se").connect(se);
  dff_cc_m2w.field("si").connect(dff_cc_m2w_si);

  const dff_setcc_m2w = m.instance("dff_setcc_m2w", dff_sModule, { SIZE: 1 });
  dff_setcc_m2w.field("din").connect(valid_setcc_m);
  dff_setcc_m2w.field("clk").connect(clk);
  setcc_w.connect(dff_setcc_m2w.field("q"));
  dff_setcc_m2w.field("se").connect(se);
  dff_setcc_m2w.field("si").connect(dff_setcc_m2w_si);

  const mux_ccrin_cc = m.instance("mux_ccrin_cc", mux2dsModule, { SIZE: 8 });
  mux_ccrin_cc_dout.connect(mux_ccrin_cc.field("dout"));
  mux_ccrin_cc.field("in0").connect(byp_ecl_wrccr_data_w);
  mux_ccrin_cc.field("in1").connect(alu_cc_w);
  mux_ccrin_cc.field("sel0").connect(wb_ccr_wrccr_w);
  mux_ccrin_cc.field("sel1").connect(use_alu_cc);

  const setcc_g2w2 = m.instance("setcc_g2w2", dff_s_3Module, { SIZE: 3 });
  setcc_g2w2.field("din").connect(setcc_g2w2_din);
  setcc_g2w2.field("clk").connect(clk);
  setcc_g2w2_q.connect(setcc_g2w2.field("q"));
  setcc_g2w2.field("se").connect(se);
  setcc_g2w2.field("si").connect(setcc_g2w2_si);

  const mux_ccrin0 = m.instance("mux_ccrin0", mux3ds_119Module, { SIZE: 8 });
  mux_ccrin0_dout.connect(mux_ccrin0.field("dout"));
  mux_ccrin0.field("in0").connect(exu_ifu_cc_w);
  mux_ccrin0.field("in1").connect(divcntl_ccr_cc_w2);
  mux_ccrin0.field("in2").connect(ccr_thr0);
  mux_ccrin0.field("sel0").connect(wen_thr0_w);
  mux_ccrin0.field("sel1").connect(wen_thr0_w2);
  mux_ccrin0.field("sel2").connect(wen_thr0_l);

  const mux_ccrin1 = m.instance("mux_ccrin1", mux3ds_119Module, { SIZE: 8 });
  mux_ccrin1_dout.connect(mux_ccrin1.field("dout"));
  mux_ccrin1.field("in0").connect(exu_ifu_cc_w);
  mux_ccrin1.field("in1").connect(divcntl_ccr_cc_w2);
  mux_ccrin1.field("in2").connect(ccr_thr1);
  mux_ccrin1.field("sel0").connect(wen_thr1_w);
  mux_ccrin1.field("sel1").connect(wen_thr1_w2);
  mux_ccrin1.field("sel2").connect(wen_thr1_l);

  const mux_ccrin2 = m.instance("mux_ccrin2", mux3ds_119Module, { SIZE: 8 });
  mux_ccrin2_dout.connect(mux_ccrin2.field("dout"));
  mux_ccrin2.field("in0").connect(exu_ifu_cc_w);
  mux_ccrin2.field("in1").connect(divcntl_ccr_cc_w2);
  mux_ccrin2.field("in2").connect(ccr_thr2);
  mux_ccrin2.field("sel0").connect(wen_thr2_w);
  mux_ccrin2.field("sel1").connect(wen_thr2_w2);
  mux_ccrin2.field("sel2").connect(wen_thr2_l);

  const mux_ccrin3 = m.instance("mux_ccrin3", mux3ds_119Module, { SIZE: 8 });
  mux_ccrin3_dout.connect(mux_ccrin3.field("dout"));
  mux_ccrin3.field("in0").connect(exu_ifu_cc_w);
  mux_ccrin3.field("in1").connect(divcntl_ccr_cc_w2);
  mux_ccrin3.field("in2").connect(ccr_thr3);
  mux_ccrin3.field("sel0").connect(wen_thr3_w);
  mux_ccrin3.field("sel1").connect(wen_thr3_w2);
  mux_ccrin3.field("sel2").connect(wen_thr3_l);

  const dff_ccr_thr0 = m.instance("dff_ccr_thr0", dff_s_32Module, { SIZE: 8 });
  dff_ccr_thr0.field("din").connect(ccrin_thr0);
  dff_ccr_thr0.field("clk").connect(clk);
  dff_ccr_thr0_q.connect(dff_ccr_thr0.field("q"));
  dff_ccr_thr0.field("se").connect(se);
  dff_ccr_thr0.field("si").connect(dff_ccr_thr0_si);

  const dff_ccr_thr1 = m.instance("dff_ccr_thr1", dff_s_32Module, { SIZE: 8 });
  dff_ccr_thr1.field("din").connect(ccrin_thr1);
  dff_ccr_thr1.field("clk").connect(clk);
  dff_ccr_thr1_q.connect(dff_ccr_thr1.field("q"));
  dff_ccr_thr1.field("se").connect(se);
  dff_ccr_thr1.field("si").connect(dff_ccr_thr1_si);

  const dff_ccr_thr2 = m.instance("dff_ccr_thr2", dff_s_32Module, { SIZE: 8 });
  dff_ccr_thr2.field("din").connect(ccrin_thr2);
  dff_ccr_thr2.field("clk").connect(clk);
  dff_ccr_thr2_q.connect(dff_ccr_thr2.field("q"));
  dff_ccr_thr2.field("se").connect(se);
  dff_ccr_thr2.field("si").connect(dff_ccr_thr2_si);

  const dff_ccr_thr3 = m.instance("dff_ccr_thr3", dff_s_32Module, { SIZE: 8 });
  dff_ccr_thr3.field("din").connect(ccrin_thr3);
  dff_ccr_thr3.field("clk").connect(clk);
  dff_ccr_thr3_q.connect(dff_ccr_thr3.field("q"));
  dff_ccr_thr3.field("se").connect(se);
  dff_ccr_thr3.field("si").connect(dff_ccr_thr3_si);

  const mux_ccr_out = m.instance("mux_ccr_out", mux4ds_15Module, { SIZE: 8 });
  mux_ccr_out_dout.connect(mux_ccr_out.field("dout"));
  mux_ccr_out.field("in0").connect(ccr_thr0);
  mux_ccr_out.field("in1").connect(ccr_thr1);
  mux_ccr_out.field("in2").connect(ccr_thr2);
  mux_ccr_out.field("in3").connect(ccr_thr3);
  mux_ccr_out.field("sel0").connect(mux_ccr_out_sel0);
  mux_ccr_out.field("sel1").connect(mux_ccr_out_sel1);
  mux_ccr_out.field("sel2").connect(mux_ccr_out_sel2);
  mux_ccr_out.field("sel3").connect(mux_ccr_out_sel3);

  const mux_ccr_bypass1 = m.instance("mux_ccr_bypass1", mux3ds_119Module, { SIZE: 8 });
  mux_ccr_bypass1_dout.connect(mux_ccr_bypass1.field("dout"));
  mux_ccr_bypass1.field("in0").connect(ccr_d);
  mux_ccr_bypass1.field("in1").connect(alu_cc_m);
  mux_ccr_bypass1.field("in2").connect(alu_cc_w);
  mux_ccr_bypass1.field("sel0").connect(use_ccr);
  mux_ccr_bypass1.field("sel1").connect(use_cc_m);
  mux_ccr_bypass1.field("sel2").connect(use_cc_w);

  m.at(source, 124, () => alu_cc_e.connect(m.cat(alu_xcc_e, alu_icc_e)));
  m.at(source, 125, () => valid_setcc_e.connect(setcc_e.and(ifu_exu_kill_e.not())));
  m.at(source, 133, () => valid_setcc_m.connect(setcc_m.or(tlu_exu_cwpccr_update_m)));
  m.at(source, 146, () => bypass_cc_w.connect(ifu_exu_inst_vld_w.and(setcc_w)));
  const valid_setcc_w_part = ifu_tlu_flush_w.not().and(early_flush_w.not()).and(ifu_exu_inst_vld_w);
  m.at(source, 147, () => valid_setcc_w.connect(valid_setcc_w_part.and(setcc_w.or(wb_ccr_wrccr_w))));
  m.at(source, 150, () => use_alu_cc.connect(wb_ccr_wrccr_w.not()));
  const thr0_w2_part = thr_w2.bits(0);
  const thr0_w2_part_1 = thr0_w2_part.not();
  const thr0_w2_part_2 = thr_w2.bits(1);
  const thr0_w2_part_3 = thr0_w2_part_2.not();
  m.at(source, 183, () => thr0_w2.connect(thr0_w2_part_3.and(thr0_w2_part_1)));
  m.at(source, 184, () => thr1_w2.connect(thr0_w2_part_3.and(thr0_w2_part)));
  m.at(source, 185, () => thr2_w2.connect(thr0_w2_part_2.and(thr0_w2_part_1)));
  m.at(source, 186, () => thr3_w2.connect(thr0_w2_part_2.and(thr0_w2_part)));
  m.at(source, 188, () => wen_thr0_w.connect(thr_w.bits(0).and(valid_setcc_w).and(wen_thr0_w2.not())));
  m.at(source, 189, () => wen_thr0_w2.connect(thr0_w2.and(setcc_w2)));
  m.at(source, 190, () => wen_thr0_l.connect(wen_thr0_w.or(wen_thr0_w2).not()));
  m.at(source, 191, () => wen_thr1_w.connect(thr_w.bits(1).and(valid_setcc_w).and(wen_thr1_w2.not())));
  m.at(source, 192, () => wen_thr1_w2.connect(thr1_w2.and(setcc_w2)));
  m.at(source, 193, () => wen_thr1_l.connect(wen_thr1_w.or(wen_thr1_w2).not()));
  m.at(source, 194, () => wen_thr2_w.connect(thr_w.bits(2).and(valid_setcc_w).and(wen_thr2_w2.not())));
  m.at(source, 195, () => wen_thr2_w2.connect(thr2_w2.and(setcc_w2)));
  m.at(source, 196, () => wen_thr2_l.connect(wen_thr2_w.or(wen_thr2_w2).not()));
  m.at(source, 197, () => wen_thr3_w.connect(thr_w.bits(3).and(valid_setcc_w).and(wen_thr3_w2.not())));
  m.at(source, 198, () => wen_thr3_w2.connect(thr3_w2.and(setcc_w2)));
  m.at(source, 199, () => wen_thr3_l.connect(wen_thr3_w.or(wen_thr3_w2).not()));
  m.at(source, 239, () => exu_ifu_cc_d.connect(m.mux(use_cc_e, alu_cc_e, partial_cc_d)));
  m.at(source, 248, () => use_cc_e.connect(valid_setcc_e.and(thr_match_de)));
  m.at(source, 249, () => use_cc_m.connect(setcc_m.and(thr_match_dm)));
  m.at(source, 250, () => use_cc_w.connect(bypass_cc_w.and(thrmatch_w).and(use_cc_m.not())));
  m.at(source, 251, () => use_ccr.connect(use_cc_m.or(use_cc_w).not()));
  m.at(source, 253, () => tid_dxorw.connect(tid_w.xor(tid_d)));
  m.at(source, 255, () => thrmatch_w.connect(tid_dxorw.bits(1).or(tid_dxorw.bits(0)).not()));
  m.at(source, 258, () => exu_tlu_ccr0_w.connect(ccr_thr0));
  m.at(source, 259, () => exu_tlu_ccr1_w.connect(ccr_thr1));
  m.at(source, 260, () => exu_tlu_ccr2_w.connect(ccr_thr2));
  m.at(source, 261, () => exu_tlu_ccr3_w.connect(ccr_thr3));
  dff_setcc_d2e_si.connect(m.lit(0, 1));
  m.at(source, 127, () => alu_cc_m.connect(dff_cc_e2m_q));
  dff_cc_e2m_si.connect(m.lit(0, 8));
  dff_setcc_e2m_si.connect(m.lit(0, 1));
  m.at(source, 134, () => ccr_m.connect(mux_ccr_m_dout));
  mux_ccr_m_sel0.connect(tlu_exu_cwpccr_update_m.not());
  m.at(source, 140, () => alu_cc_w.connect(dff_cc_m2w_q));
  dff_cc_m2w_si.connect(m.lit(0, 8));
  dff_setcc_m2w_si.connect(m.lit(0, 1));
  m.at(source, 151, () => exu_ifu_cc_w.connect(mux_ccrin_cc_dout));
  setcc_g2w2_din.connect(m.cat(wb_ccr_setcc_g, wb_ccr_thr_g));
  m.at(source, 157, () => thr_w2.connect(setcc_g2w2_q.bits(1, 0)));
  m.at(source, 157, () => setcc_w2.connect(setcc_g2w2_q.bits(2)));
  setcc_g2w2_si.connect(m.lit(0, 3));
  m.at(source, 202, () => ccrin_thr0.connect(mux_ccrin0_dout));
  m.at(source, 206, () => ccrin_thr1.connect(mux_ccrin1_dout));
  m.at(source, 210, () => ccrin_thr2.connect(mux_ccrin2_dout));
  m.at(source, 214, () => ccrin_thr3.connect(mux_ccrin3_dout));
  m.at(source, 220, () => ccr_thr0.connect(dff_ccr_thr0_q));
  dff_ccr_thr0_si.connect(m.lit(0, 8));
  m.at(source, 222, () => ccr_thr1.connect(dff_ccr_thr1_q));
  dff_ccr_thr1_si.connect(m.lit(0, 8));
  m.at(source, 224, () => ccr_thr2.connect(dff_ccr_thr2_q));
  dff_ccr_thr2_si.connect(m.lit(0, 8));
  m.at(source, 226, () => ccr_thr3.connect(dff_ccr_thr3_q));
  dff_ccr_thr3_si.connect(m.lit(0, 8));
  m.at(source, 231, () => ccr_d.connect(mux_ccr_out_dout));
  mux_ccr_out_sel0.connect(thrdec_d.bits(0));
  mux_ccr_out_sel1.connect(thrdec_d.bits(1));
  mux_ccr_out_sel2.connect(thrdec_d.bits(2));
  mux_ccr_out_sel3.connect(thrdec_d.bits(3));
  m.at(source, 240, () => partial_cc_d.connect(mux_ccr_bypass1_dout));
}));
