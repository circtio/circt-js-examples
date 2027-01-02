// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: fpu_in.v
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
// T1-FPU/fpu_in.v:27 (fixed configuration)
import { defineModule } from '@circt/circt';
import fpu_in_ctlModule from './fpu_in_ctl.mjs';
import fpu_in_dpModule from './fpu_in_dp.mjs';

const source = "T1-FPU/fpu_in.v";
export default defineModule("fpu_in", m => m.at(source, 27, () => {
  const pcx_fpio_data_rdy_px2 = m.input("pcx_fpio_data_rdy_px2", 1);
  const pcx_fpio_data_px2 = m.input("pcx_fpio_data_px2", 124);
  const a1stg_step = m.input("a1stg_step", 1);
  const m1stg_step = m.input("m1stg_step", 1);
  const d1stg_step = m.input("d1stg_step", 1);
  const add_pipe_active = m.input("add_pipe_active", 1);
  const mul_pipe_active = m.input("mul_pipe_active", 1);
  const div_pipe_active = m.input("div_pipe_active", 1);
  const inq_dout = m.input("inq_dout", 155);
  const sehold = m.input("sehold", 1);
  const arst_l = m.input("arst_l", 1);
  const grst_l = m.input("grst_l", 1);
  const rclk = m.input("rclk", 1);
  const fadd_clken_l = m.output("fadd_clken_l", 1);
  const fmul_clken_l = m.output("fmul_clken_l", 1);
  const fdiv_clken_l = m.output("fdiv_clken_l", 1);
  const inq_add = m.output("inq_add", 1);
  const inq_mul = m.output("inq_mul", 1);
  const inq_div = m.output("inq_div", 1);
  const inq_id = m.output("inq_id", 5);
  const inq_rnd_mode = m.output("inq_rnd_mode", 2);
  const inq_fcc = m.output("inq_fcc", 2);
  const inq_op = m.output("inq_op", 8);
  const inq_in1_exp_neq_ffs = m.output("inq_in1_exp_neq_ffs", 1);
  const inq_in1_exp_eq_0 = m.output("inq_in1_exp_eq_0", 1);
  const inq_in1_53_0_neq_0 = m.output("inq_in1_53_0_neq_0", 1);
  const inq_in1_50_0_neq_0 = m.output("inq_in1_50_0_neq_0", 1);
  const inq_in1_53_32_neq_0 = m.output("inq_in1_53_32_neq_0", 1);
  const inq_in1 = m.output("inq_in1", 64);
  const inq_in2_exp_neq_ffs = m.output("inq_in2_exp_neq_ffs", 1);
  const inq_in2_exp_eq_0 = m.output("inq_in2_exp_eq_0", 1);
  const inq_in2_53_0_neq_0 = m.output("inq_in2_53_0_neq_0", 1);
  const inq_in2_50_0_neq_0 = m.output("inq_in2_50_0_neq_0", 1);
  const inq_in2_53_32_neq_0 = m.output("inq_in2_53_32_neq_0", 1);
  const inq_in2 = m.output("inq_in2", 64);
  const fp_id_in = m.output("fp_id_in", 5);
  const fp_rnd_mode_in = m.output("fp_rnd_mode_in", 2);
  const fp_fcc_in = m.output("fp_fcc_in", 2);
  const fp_op_in = m.output("fp_op_in", 8);
  const fp_src1_in = m.output("fp_src1_in", 69);
  const fp_src2_in = m.output("fp_src2_in", 69);
  const inq_rdaddr = m.output("inq_rdaddr", 4);
  const inq_wraddr = m.output("inq_wraddr", 4);
  const inq_read_en = m.output("inq_read_en", 1);
  const inq_we = m.output("inq_we", 1);
  const se = m.input("se", 1);
  const si = m.input("si", 1);
  const so = m.output("so", 1);

  const inq_bp = m.wire("inq_bp", 1);
  const inq_bp_inv = m.wire("inq_bp_inv", 1);
  const inq_fwrd = m.wire("inq_fwrd", 1);
  const inq_fwrd_inv = m.wire("inq_fwrd_inv", 1);
  const fp_op_in_7in = m.wire("fp_op_in_7in", 1);
  const fp_data_rdy = m.wire("fp_data_rdy", 1);
  const scan_out_fpu_in_ctl = m.wire("scan_out_fpu_in_ctl", 1);
  const fpu_in_ctl_pcx_fpio_data_px2 = m.wire("fpu_in_ctl_pcx_fpio_data_px2", 6);
  const fpu_in_ctl_fp_op_in = m.wire("fpu_in_ctl_fp_op_in", 2);
  const fpu_in_ctl_inq_wraddr = m.wire("fpu_in_ctl_inq_wraddr", 4);
  const fpu_in_ctl_inq_rdaddr = m.wire("fpu_in_ctl_inq_rdaddr", 4);
  const fpu_in_dp_fpio_data_px2_116_112 = m.wire("fpu_in_dp_fpio_data_px2_116_112", 5);
  const fpu_in_dp_fpio_data_px2_79_72 = m.wire("fpu_in_dp_fpio_data_px2_79_72", 8);
  const fpu_in_dp_fpio_data_px2_67_0 = m.wire("fpu_in_dp_fpio_data_px2_67_0", 68);
  const fpu_in_dp_inq_id = m.wire("fpu_in_dp_inq_id", 5);
  const fpu_in_dp_inq_rnd_mode = m.wire("fpu_in_dp_inq_rnd_mode", 2);
  const fpu_in_dp_inq_fcc = m.wire("fpu_in_dp_inq_fcc", 2);
  const fpu_in_dp_inq_op = m.wire("fpu_in_dp_inq_op", 8);
  const fpu_in_dp_inq_in1 = m.wire("fpu_in_dp_inq_in1", 64);
  const fpu_in_dp_inq_in2 = m.wire("fpu_in_dp_inq_in2", 64);
  const fpu_in_dp_fp_id_in = m.wire("fpu_in_dp_fp_id_in", 5);
  const fpu_in_dp_fp_rnd_mode_in = m.wire("fpu_in_dp_fp_rnd_mode_in", 2);
  const fpu_in_dp_fp_fcc_in = m.wire("fpu_in_dp_fp_fcc_in", 2);
  const fpu_in_dp_fp_op_in = m.wire("fpu_in_dp_fp_op_in", 8);
  const fpu_in_dp_fp_src1_in = m.wire("fpu_in_dp_fp_src1_in", 69);
  const fpu_in_dp_fp_src2_in = m.wire("fpu_in_dp_fp_src2_in", 69);

  const fpu_in_ctl = m.instance("fpu_in_ctl", fpu_in_ctlModule);
  fpu_in_ctl.field("pcx_fpio_data_rdy_px2").connect(pcx_fpio_data_rdy_px2);
  fpu_in_ctl.field("pcx_fpio_data_px2").connect(fpu_in_ctl_pcx_fpio_data_px2);
  fpu_in_ctl.field("fp_op_in").connect(fpu_in_ctl_fp_op_in);
  fpu_in_ctl.field("fp_op_in_7in").connect(fp_op_in_7in);
  fpu_in_ctl.field("a1stg_step").connect(a1stg_step);
  fpu_in_ctl.field("m1stg_step").connect(m1stg_step);
  fpu_in_ctl.field("d1stg_step").connect(d1stg_step);
  fpu_in_ctl.field("add_pipe_active").connect(add_pipe_active);
  fpu_in_ctl.field("mul_pipe_active").connect(mul_pipe_active);
  fpu_in_ctl.field("div_pipe_active").connect(div_pipe_active);
  fpu_in_ctl.field("sehold").connect(sehold);
  fpu_in_ctl.field("arst_l").connect(arst_l);
  fpu_in_ctl.field("grst_l").connect(grst_l);
  fpu_in_ctl.field("rclk").connect(rclk);
  fp_data_rdy.connect(fpu_in_ctl.field("fp_data_rdy"));
  fadd_clken_l.connect(fpu_in_ctl.field("fadd_clken_l"));
  fmul_clken_l.connect(fpu_in_ctl.field("fmul_clken_l"));
  fdiv_clken_l.connect(fpu_in_ctl.field("fdiv_clken_l"));
  inq_we.connect(fpu_in_ctl.field("inq_we"));
  fpu_in_ctl_inq_wraddr.connect(fpu_in_ctl.field("inq_wraddr"));
  inq_read_en.connect(fpu_in_ctl.field("inq_read_en"));
  fpu_in_ctl_inq_rdaddr.connect(fpu_in_ctl.field("inq_rdaddr"));
  inq_bp.connect(fpu_in_ctl.field("inq_bp"));
  inq_bp_inv.connect(fpu_in_ctl.field("inq_bp_inv"));
  inq_fwrd.connect(fpu_in_ctl.field("inq_fwrd"));
  inq_fwrd_inv.connect(fpu_in_ctl.field("inq_fwrd_inv"));
  inq_add.connect(fpu_in_ctl.field("inq_add"));
  inq_mul.connect(fpu_in_ctl.field("inq_mul"));
  inq_div.connect(fpu_in_ctl.field("inq_div"));
  fpu_in_ctl.field("se").connect(se);
  fpu_in_ctl.field("si").connect(si);
  scan_out_fpu_in_ctl.connect(fpu_in_ctl.field("so"));

  const fpu_in_dp = m.instance("fpu_in_dp", fpu_in_dpModule);
  fpu_in_dp.field("fp_data_rdy").connect(fp_data_rdy);
  fpu_in_dp.field("fpio_data_px2_116_112").connect(fpu_in_dp_fpio_data_px2_116_112);
  fpu_in_dp.field("fpio_data_px2_79_72").connect(fpu_in_dp_fpio_data_px2_79_72);
  fpu_in_dp.field("fpio_data_px2_67_0").connect(fpu_in_dp_fpio_data_px2_67_0);
  fpu_in_dp.field("inq_fwrd").connect(inq_fwrd);
  fpu_in_dp.field("inq_fwrd_inv").connect(inq_fwrd_inv);
  fpu_in_dp.field("inq_bp").connect(inq_bp);
  fpu_in_dp.field("inq_bp_inv").connect(inq_bp_inv);
  fpu_in_dp.field("inq_dout").connect(inq_dout);
  fpu_in_dp.field("rclk").connect(rclk);
  fp_op_in_7in.connect(fpu_in_dp.field("fp_op_in_7in"));
  fpu_in_dp_inq_id.connect(fpu_in_dp.field("inq_id"));
  fpu_in_dp_inq_rnd_mode.connect(fpu_in_dp.field("inq_rnd_mode"));
  fpu_in_dp_inq_fcc.connect(fpu_in_dp.field("inq_fcc"));
  fpu_in_dp_inq_op.connect(fpu_in_dp.field("inq_op"));
  inq_in1_exp_neq_ffs.connect(fpu_in_dp.field("inq_in1_exp_neq_ffs"));
  inq_in1_exp_eq_0.connect(fpu_in_dp.field("inq_in1_exp_eq_0"));
  inq_in1_53_0_neq_0.connect(fpu_in_dp.field("inq_in1_53_0_neq_0"));
  inq_in1_50_0_neq_0.connect(fpu_in_dp.field("inq_in1_50_0_neq_0"));
  inq_in1_53_32_neq_0.connect(fpu_in_dp.field("inq_in1_53_32_neq_0"));
  fpu_in_dp_inq_in1.connect(fpu_in_dp.field("inq_in1"));
  inq_in2_exp_neq_ffs.connect(fpu_in_dp.field("inq_in2_exp_neq_ffs"));
  inq_in2_exp_eq_0.connect(fpu_in_dp.field("inq_in2_exp_eq_0"));
  inq_in2_53_0_neq_0.connect(fpu_in_dp.field("inq_in2_53_0_neq_0"));
  inq_in2_50_0_neq_0.connect(fpu_in_dp.field("inq_in2_50_0_neq_0"));
  inq_in2_53_32_neq_0.connect(fpu_in_dp.field("inq_in2_53_32_neq_0"));
  fpu_in_dp_inq_in2.connect(fpu_in_dp.field("inq_in2"));
  fpu_in_dp_fp_id_in.connect(fpu_in_dp.field("fp_id_in"));
  fpu_in_dp_fp_rnd_mode_in.connect(fpu_in_dp.field("fp_rnd_mode_in"));
  fpu_in_dp_fp_fcc_in.connect(fpu_in_dp.field("fp_fcc_in"));
  fpu_in_dp_fp_op_in.connect(fpu_in_dp.field("fp_op_in"));
  fpu_in_dp_fp_src1_in.connect(fpu_in_dp.field("fp_src1_in"));
  fpu_in_dp_fp_src2_in.connect(fpu_in_dp.field("fp_src2_in"));
  fpu_in_dp.field("se").connect(se);
  fpu_in_dp.field("si").connect(scan_out_fpu_in_ctl);
  so.connect(fpu_in_dp.field("so"));

  fpu_in_ctl_pcx_fpio_data_px2.connect(pcx_fpio_data_px2.bits(123, 118));
  fpu_in_ctl_fp_op_in.connect(fp_op_in.bits(3, 2));
  m.at(source, 248, () => inq_wraddr.connect(fpu_in_ctl_inq_wraddr));
  m.at(source, 250, () => inq_rdaddr.connect(fpu_in_ctl_inq_rdaddr));
  fpu_in_dp_fpio_data_px2_116_112.connect(pcx_fpio_data_px2.bits(116, 112));
  fpu_in_dp_fpio_data_px2_79_72.connect(pcx_fpio_data_px2.bits(79, 72));
  fpu_in_dp_fpio_data_px2_67_0.connect(pcx_fpio_data_px2.bits(67, 0));
  m.at(source, 278, () => inq_id.connect(fpu_in_dp_inq_id));
  m.at(source, 279, () => inq_rnd_mode.connect(fpu_in_dp_inq_rnd_mode));
  m.at(source, 280, () => inq_fcc.connect(fpu_in_dp_inq_fcc));
  m.at(source, 281, () => inq_op.connect(fpu_in_dp_inq_op));
  m.at(source, 287, () => inq_in1.connect(fpu_in_dp_inq_in1));
  m.at(source, 293, () => inq_in2.connect(fpu_in_dp_inq_in2));
  m.at(source, 295, () => fp_id_in.connect(fpu_in_dp_fp_id_in));
  m.at(source, 296, () => fp_rnd_mode_in.connect(fpu_in_dp_fp_rnd_mode_in));
  m.at(source, 297, () => fp_fcc_in.connect(fpu_in_dp_fp_fcc_in));
  m.at(source, 298, () => fp_op_in.connect(fpu_in_dp_fp_op_in));
  m.at(source, 299, () => fp_src1_in.connect(fpu_in_dp_fp_src1_in));
  m.at(source, 300, () => fp_src2_in.connect(fpu_in_dp_fp_src2_in));
}));
