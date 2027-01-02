// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_mul_top.v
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
// T1-CPU/mul/sparc_mul_top.v:21 (fixed configuration)
import { defineModule } from '@circt/circt';
import dffrl_asyncModule from './dffrl_async.mjs';
import sparc_mul_cntlModule from './sparc_mul_cntl.mjs';
import sparc_mul_dpModule from './sparc_mul_dp.mjs';

const source = "T1-CPU/mul/sparc_mul_top.v";
export default defineModule("sparc_mul_top", m => m.at(source, 21, () => {
  const mul_exu_ack = m.output("mul_exu_ack", 1);
  const mul_spu_ack = m.output("mul_spu_ack", 1);
  const mul_spu_shf_ack = m.output("mul_spu_shf_ack", 1);
  const mul_data_out = m.output("mul_data_out", 64);
  const so = m.output("so", 1);
  const rclk = m.input("rclk", 1);
  const grst_l = m.input("grst_l", 1);
  const arst_l = m.input("arst_l", 1);
  const exu_mul_input_vld = m.input("exu_mul_input_vld", 1);
  const exu_mul_rs1_data = m.input("exu_mul_rs1_data", 64);
  const exu_mul_rs2_data = m.input("exu_mul_rs2_data", 64);
  const spu_mul_req_vld = m.input("spu_mul_req_vld", 1);
  const spu_mul_acc = m.input("spu_mul_acc", 1);
  const spu_mul_areg_shf = m.input("spu_mul_areg_shf", 1);
  const spu_mul_areg_rst = m.input("spu_mul_areg_rst", 1);
  const spu_mul_op1_data = m.input("spu_mul_op1_data", 64);
  const spu_mul_op2_data = m.input("spu_mul_op2_data", 64);
  const spu_mul_mulres_lshft = m.input("spu_mul_mulres_lshft", 1);
  const si = m.input("si", 1);
  const se = m.input("se", 1);

  const acc_imm = m.wire("acc_imm", 1);
  const acc_actc2 = m.wire("acc_actc2", 1);
  const acc_actc3 = m.wire("acc_actc3", 1);
  const acc_actc5 = m.wire("acc_actc5", 1);
  const acc_reg_enb = m.wire("acc_reg_enb", 1);
  const acc_reg_rst = m.wire("acc_reg_rst", 1);
  const acc_reg_shf = m.wire("acc_reg_shf", 1);
  const byp_sel = m.wire("byp_sel", 1);
  const byp_imm = m.wire("byp_imm", 1);
  const spick = m.wire("spick", 1);
  const x2 = m.wire("x2", 1);
  const c0_act = m.wire("c0_act", 1);
  const rst_l = m.wire("rst_l", 1);
  const clk = m.wire("clk", 1);
  const rstff_si = m.wire("rstff_si", 1);
  const dpath_si = m.wire("dpath_si", 1);

  const rstff = m.instance("rstff", dffrl_asyncModule, { SIZE: 1 });
  rstff.field("din").connect(grst_l);
  rstff.field("clk").connect(clk);
  rstff.field("rst_l").connect(arst_l);
  rst_l.connect(rstff.field("q"));
  rstff.field("se").connect(se);
  rstff.field("si").connect(rstff_si);

  const control = m.instance("control", sparc_mul_cntlModule);
  control.field("ecl_mul_req_vld").connect(exu_mul_input_vld);
  control.field("spu_mul_req_vld").connect(spu_mul_req_vld);
  control.field("spu_mul_acc").connect(spu_mul_acc);
  control.field("spu_mul_areg_shf").connect(spu_mul_areg_shf);
  control.field("spu_mul_areg_rst").connect(spu_mul_areg_rst);
  control.field("spu_mul_mulres_lshft").connect(spu_mul_mulres_lshft);
  c0_act.connect(control.field("c0_act"));
  spick.connect(control.field("spick"));
  byp_sel.connect(control.field("byp_sel"));
  byp_imm.connect(control.field("byp_imm"));
  acc_imm.connect(control.field("acc_imm"));
  acc_actc2.connect(control.field("acc_actc2"));
  acc_actc3.connect(control.field("acc_actc3"));
  acc_actc5.connect(control.field("acc_actc5"));
  acc_reg_enb.connect(control.field("acc_reg_enb"));
  acc_reg_rst.connect(control.field("acc_reg_rst"));
  acc_reg_shf.connect(control.field("acc_reg_shf"));
  x2.connect(control.field("x2"));
  mul_exu_ack.connect(control.field("mul_ecl_ack"));
  mul_spu_ack.connect(control.field("mul_spu_ack"));
  mul_spu_shf_ack.connect(control.field("mul_spu_shf_ack"));
  control.field("rst_l").connect(rst_l);
  control.field("rclk").connect(clk);

  const dpath = m.instance("dpath", sparc_mul_dpModule);
  dpath.field("ecl_mul_rs1_data").connect(exu_mul_rs1_data);
  dpath.field("ecl_mul_rs2_data").connect(exu_mul_rs2_data);
  dpath.field("spu_mul_op1_data").connect(spu_mul_op1_data);
  dpath.field("spu_mul_op2_data").connect(spu_mul_op2_data);
  dpath.field("valid").connect(c0_act);
  dpath.field("spick").connect(spick);
  dpath.field("byp_sel").connect(byp_sel);
  dpath.field("byp_imm").connect(byp_imm);
  dpath.field("acc_imm").connect(acc_imm);
  dpath.field("acc_actc2").connect(acc_actc2);
  dpath.field("acc_actc3").connect(acc_actc3);
  dpath.field("acc_actc5").connect(acc_actc5);
  dpath.field("acc_reg_enb").connect(acc_reg_enb);
  dpath.field("acc_reg_rst").connect(acc_reg_rst);
  dpath.field("acc_reg_shf").connect(acc_reg_shf);
  dpath.field("x2").connect(x2);
  mul_data_out.connect(dpath.field("mul_data_out"));
  dpath.field("rst_l").connect(rst_l);
  dpath.field("si").connect(dpath_si);
  dpath.field("se").connect(se);
  dpath.field("rclk").connect(clk);

  m.at(source, 62, () => clk.connect(rclk));
  rstff_si.connect(m.lit(0, 1));
  dpath_si.connect(m.lit(0, 1));
  so.connect(m.lit(0, 1));
}));
