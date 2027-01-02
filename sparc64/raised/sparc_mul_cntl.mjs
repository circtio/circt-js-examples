// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_mul_cntl.v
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
// T1-CPU/mul/sparc_mul_cntl.v:21 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-CPU/mul/sparc_mul_cntl.v";
export default defineModule("sparc_mul_cntl", m => m.at(source, 21, () => {
  const ecl_mul_req_vld = m.input("ecl_mul_req_vld", 1);
  const spu_mul_req_vld = m.input("spu_mul_req_vld", 1);
  const spu_mul_acc = m.input("spu_mul_acc", 1);
  const spu_mul_areg_shf = m.input("spu_mul_areg_shf", 1);
  const spu_mul_areg_rst = m.input("spu_mul_areg_rst", 1);
  const spu_mul_mulres_lshft = m.input("spu_mul_mulres_lshft", 1);
  const c0_act = m.output("c0_act", 1);
  const spick = m.output("spick", 1);
  const byp_sel = m.output("byp_sel", 1);
  const byp_imm = m.output("byp_imm", 1);
  const acc_imm = m.output("acc_imm", 1);
  const acc_actc2 = m.output("acc_actc2", 1);
  const acc_actc3 = m.output("acc_actc3", 1);
  const acc_actc5 = m.output("acc_actc5", 1);
  const acc_reg_enb = m.output("acc_reg_enb", 1);
  const acc_reg_rst = m.output("acc_reg_rst", 1);
  const acc_reg_shf = m.output("acc_reg_shf", 1);
  const x2 = m.output("x2", 1);
  const mul_ecl_ack = m.output("mul_ecl_ack", 1);
  const mul_spu_ack = m.output("mul_spu_ack", 1);
  const mul_spu_shf_ack = m.output("mul_spu_shf_ack", 1);
  const rst_l = m.input("rst_l", 1);
  const rclk = m.input("rclk", 1);

  const mul_ecl_ack_d = m.wire("mul_ecl_ack_d", 1);
  const mul_spu_ack_d = m.wire("mul_spu_ack_d", 1);
  const c1_act = m.wire("c1_act", 1);
  const c2_act = m.wire("c2_act", 1);
  const c3_act = m.wire("c3_act", 1);
  const favor_e = m.wire("favor_e", 1);
  const acc_actc1 = m.wire("acc_actc1", 1);
  const acc_actc4 = m.wire("acc_actc4", 1);
  const exu_req_vld = m.wire("exu_req_vld", 1);
  const spu_req_vld = m.wire("spu_req_vld", 1);
  const epick = m.wire("epick", 1);
  const nobyps = m.wire("nobyps", 1);
  const noshft = m.wire("noshft", 1);
  const acc_reg_shf_in = m.wire("acc_reg_shf_in", 1);
  const spu_mul_byp = m.wire("spu_mul_byp", 1);
  const clk = m.wire("clk", 1);

  m.at(source, 84, () => spu_mul_byp.connect(spu_mul_acc.not()));
  m.at(source, 92, () => clk.connect(rclk));
  m.at(source, 94, () => c0_act.connect(epick.or(spick)));
  m.at(source, 96, () => nobyps.connect(c1_act.or(acc_actc2).or(acc_actc3).or(acc_actc4)));
  m.at(source, 98, () => x2.connect(spick.and(spu_mul_mulres_lshft)));
  const exu_req_vld_part = c1_act.not();
  m.at(source, 100, () => exu_req_vld.connect(ecl_mul_req_vld.and(exu_req_vld_part)));
  m.at(source, 101, () => spu_req_vld.connect(spu_mul_req_vld.and(exu_req_vld_part).and(nobyps.and(spu_mul_byp).not())));
  m.at(source, 103, () => epick.connect(exu_req_vld.and(favor_e.or(spu_req_vld.not()))));
  m.at(source, 104, () => spick.connect(spu_req_vld.and(favor_e.not().or(exu_req_vld.not()))));
  m.at(source, 107, () => mul_spu_ack.connect(rst_l.and(spick)));
  m.at(source, 108, () => mul_ecl_ack.connect(rst_l.and(epick)));
  m.at(source, 125, () => byp_sel.connect(spick.and(spu_mul_byp)));
  m.at(source, 132, () => noshft.connect(acc_actc1.or(acc_actc2).or(c3_act).or(acc_actc4)));
  m.at(source, 135, () => acc_reg_shf_in.connect(spu_mul_areg_shf.and(noshft.not()).and(acc_reg_shf.not())));
  m.at(source, 152, () => mul_spu_shf_ack.connect(acc_reg_shf));
  m.at(source, 154, () => byp_imm.connect(acc_actc5));
  m.at(source, 156, () => acc_imm.connect(acc_actc2.and(acc_actc4).or(acc_actc2.or(acc_actc3).and(acc_actc5))));
  m.at(source, 158, () => acc_reg_enb.connect(acc_actc5.or(acc_reg_shf)));

  const clk_clock = clk.asClock();
  const mul_ecl_ack_d_reg = m.reg("mul_ecl_ack_d_reg", 1, { clock: clk_clock });
  m.dontTouch(mul_ecl_ack_d_reg);
  mul_ecl_ack_d.connect(mul_ecl_ack_d_reg);
  m.at(source, 110, () => mul_ecl_ack_d_reg.connect(rst_l.and(epick)));
  const mul_spu_ack_d_reg = m.reg("mul_spu_ack_d_reg", 1, { clock: clk_clock });
  m.dontTouch(mul_spu_ack_d_reg);
  mul_spu_ack_d.connect(mul_spu_ack_d_reg);
  m.at(source, 110, () => mul_spu_ack_d_reg.connect(rst_l.and(spick)));
  const c1_act_reg = m.reg("c1_act_reg", 1, { clock: clk_clock });
  m.dontTouch(c1_act_reg);
  c1_act.connect(c1_act_reg);
  m.at(source, 110, () => c1_act_reg.connect(rst_l.and(c0_act)));
  const c2_act_reg = m.reg("c2_act_reg", 1, { clock: clk_clock });
  m.dontTouch(c2_act_reg);
  c2_act.connect(c2_act_reg);
  m.at(source, 110, () => c2_act_reg.connect(rst_l.and(c1_act)));
  const c3_act_reg = m.reg("c3_act_reg", 1, { clock: clk_clock });
  m.dontTouch(c3_act_reg);
  c3_act.connect(c3_act_reg);
  m.at(source, 110, () => c3_act_reg.connect(rst_l.and(c2_act)));
  const favor_e_reg = m.reg("favor_e_reg", 1, { clock: clk_clock });
  m.dontTouch(favor_e_reg);
  favor_e.connect(favor_e_reg);
  m.at(source, 110, () => favor_e_reg.connect(rst_l.and(mul_spu_ack_d.and(mul_ecl_ack_d.not()))));

  const clk_clock_1 = clk.asClock();
  const acc_reg_shf_reg = m.reg("acc_reg_shf_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(acc_reg_shf_reg);
  acc_reg_shf.connect(acc_reg_shf_reg);
  m.at(source, 139, () => acc_reg_shf_reg.connect(rst_l.and(acc_reg_shf_in)));
  const acc_reg_rst_reg = m.reg("acc_reg_rst_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(acc_reg_rst_reg);
  acc_reg_rst.connect(acc_reg_rst_reg);
  m.at(source, 139, () => acc_reg_rst_reg.connect(spu_mul_areg_rst));
  const acc_actc1_reg = m.reg("acc_actc1_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(acc_actc1_reg);
  acc_actc1.connect(acc_actc1_reg);
  m.at(source, 139, () => acc_actc1_reg.connect(rst_l.and(spick.and(spu_mul_acc))));
  const acc_actc2_reg = m.reg("acc_actc2_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(acc_actc2_reg);
  acc_actc2.connect(acc_actc2_reg);
  m.at(source, 139, () => acc_actc2_reg.connect(rst_l.and(acc_actc1)));
  const acc_actc3_reg = m.reg("acc_actc3_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(acc_actc3_reg);
  acc_actc3.connect(acc_actc3_reg);
  m.at(source, 139, () => acc_actc3_reg.connect(rst_l.and(acc_actc2)));
  const acc_actc4_reg = m.reg("acc_actc4_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(acc_actc4_reg);
  acc_actc4.connect(acc_actc4_reg);
  m.at(source, 139, () => acc_actc4_reg.connect(rst_l.and(acc_actc3)));
  const acc_actc5_reg = m.reg("acc_actc5_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(acc_actc5_reg);
  acc_actc5.connect(acc_actc5_reg);
  m.at(source, 139, () => acc_actc5_reg.connect(rst_l.and(acc_actc4)));
}));
