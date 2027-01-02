// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: fpu_in_dp.v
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
// T1-FPU/fpu_in_dp.v:27 (fixed configuration)
import { defineModule } from '@circt/circt';
import clken_bufModule from './clken_buf.mjs';
import dff_s_17Module from './dff_s_17.mjs';
import dff_s_32Module from './dff_s_32.mjs';
import dff_s_4Module from './dff_s_4.mjs';
import dff_s_61Module from './dff_s_61.mjs';
import dffe_s_225Module from './dffe_s_225.mjs';
import dff_s_226Module from './dff_s_226.mjs';

const source = "T1-FPU/fpu_in_dp.v";
export default defineModule("fpu_in_dp", m => m.at(source, 27, () => {
  const fp_data_rdy = m.input("fp_data_rdy", 1);
  const fpio_data_px2_116_112 = m.input("fpio_data_px2_116_112", 5);
  const fpio_data_px2_79_72 = m.input("fpio_data_px2_79_72", 8);
  const fpio_data_px2_67_0 = m.input("fpio_data_px2_67_0", 68);
  const inq_fwrd = m.input("inq_fwrd", 1);
  const inq_fwrd_inv = m.input("inq_fwrd_inv", 1);
  const inq_bp = m.input("inq_bp", 1);
  const inq_bp_inv = m.input("inq_bp_inv", 1);
  const inq_dout = m.input("inq_dout", 155);
  const rclk = m.input("rclk", 1);
  const fp_op_in_7in = m.output("fp_op_in_7in", 1);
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
  const se = m.input("se", 1);
  const si = m.input("si", 1);
  const so = m.output("so", 1);

  const fp_op_in_7 = m.wire("fp_op_in_7", 1);
  const fp_op_in_7_inv = m.wire("fp_op_in_7_inv", 1);
  const fp_srca_in = m.wire("fp_srca_in", 64);
  const fp_srca_53_0_neq_0 = m.wire("fp_srca_53_0_neq_0", 1);
  const fp_srca_50_0_neq_0 = m.wire("fp_srca_50_0_neq_0", 1);
  const fp_srca_53_32_neq_0 = m.wire("fp_srca_53_32_neq_0", 1);
  const fp_srca_exp_eq_0 = m.wire("fp_srca_exp_eq_0", 1);
  const fp_srca_exp_neq_ffs = m.wire("fp_srca_exp_neq_ffs", 1);
  const fp_srcb_in = m.wire("fp_srcb_in", 69);
  const inq_din_d1 = m.wire("inq_din_d1", 155);
  const inq_data = m.wire("inq_data", 155);
  const clk = m.wire("clk", 1);
  const se_l = m.wire("se_l", 1);
  const ckbuf_in_dp_enb_l = m.wire("ckbuf_in_dp_enb_l", 1);
  const i_fp_id_in_q = m.wire("i_fp_id_in_q", 5);
  const i_fp_id_in_si = m.wire("i_fp_id_in_si", 5);
  const i_fp_op_in_q = m.wire("i_fp_op_in_q", 8);
  const i_fp_op_in_si = m.wire("i_fp_op_in_si", 8);
  const i_fp_fcc_in_din = m.wire("i_fp_fcc_in_din", 2);
  const i_fp_fcc_in_q = m.wire("i_fp_fcc_in_q", 2);
  const i_fp_fcc_in_si = m.wire("i_fp_fcc_in_si", 2);
  const i_fp_rnd_mode_in_din = m.wire("i_fp_rnd_mode_in_din", 2);
  const i_fp_rnd_mode_in_q = m.wire("i_fp_rnd_mode_in_q", 2);
  const i_fp_rnd_mode_in_si = m.wire("i_fp_rnd_mode_in_si", 2);
  const i_fp_srca_in_din = m.wire("i_fp_srca_in_din", 64);
  const i_fp_srca_in_q = m.wire("i_fp_srca_in_q", 64);
  const i_fp_srca_in_si = m.wire("i_fp_srca_in_si", 64);
  const i_fp_srcb_in_din = m.wire("i_fp_srcb_in_din", 69);
  const i_fp_srcb_in_q = m.wire("i_fp_srcb_in_q", 69);
  const i_fp_srcb_in_si = m.wire("i_fp_srcb_in_si", 69);
  const i_inq_din_d1_din = m.wire("i_inq_din_d1_din", 155);
  const i_inq_din_d1_q = m.wire("i_inq_din_d1_q", 155);
  const i_inq_din_d1_si = m.wire("i_inq_din_d1_si", 155);

  const ckbuf_in_dp = m.instance("ckbuf_in_dp", clken_bufModule);
  clk.connect(ckbuf_in_dp.field("clk"));
  ckbuf_in_dp.field("rclk").connect(rclk);
  ckbuf_in_dp.field("enb_l").connect(ckbuf_in_dp_enb_l);
  ckbuf_in_dp.field("tmb_l").connect(se_l);

  const i_fp_id_in = m.instance("i_fp_id_in", dff_s_17Module, { SIZE: 5 });
  i_fp_id_in.field("din").connect(fpio_data_px2_116_112);
  i_fp_id_in.field("clk").connect(clk);
  i_fp_id_in_q.connect(i_fp_id_in.field("q"));
  i_fp_id_in.field("se").connect(se);
  i_fp_id_in.field("si").connect(i_fp_id_in_si);

  const i_fp_op_in = m.instance("i_fp_op_in", dff_s_32Module, { SIZE: 8 });
  i_fp_op_in.field("din").connect(fpio_data_px2_79_72);
  i_fp_op_in.field("clk").connect(clk);
  i_fp_op_in_q.connect(i_fp_op_in.field("q"));
  i_fp_op_in.field("se").connect(se);
  i_fp_op_in.field("si").connect(i_fp_op_in_si);

  const i_fp_fcc_in = m.instance("i_fp_fcc_in", dff_s_4Module, { SIZE: 2 });
  i_fp_fcc_in.field("din").connect(i_fp_fcc_in_din);
  i_fp_fcc_in.field("clk").connect(clk);
  i_fp_fcc_in_q.connect(i_fp_fcc_in.field("q"));
  i_fp_fcc_in.field("se").connect(se);
  i_fp_fcc_in.field("si").connect(i_fp_fcc_in_si);

  const i_fp_rnd_mode_in = m.instance("i_fp_rnd_mode_in", dff_s_4Module, { SIZE: 2 });
  i_fp_rnd_mode_in.field("din").connect(i_fp_rnd_mode_in_din);
  i_fp_rnd_mode_in.field("clk").connect(clk);
  i_fp_rnd_mode_in_q.connect(i_fp_rnd_mode_in.field("q"));
  i_fp_rnd_mode_in.field("se").connect(se);
  i_fp_rnd_mode_in.field("si").connect(i_fp_rnd_mode_in_si);

  const i_fp_srca_in = m.instance("i_fp_srca_in", dff_s_61Module, { SIZE: 64 });
  i_fp_srca_in.field("din").connect(i_fp_srca_in_din);
  i_fp_srca_in.field("clk").connect(clk);
  i_fp_srca_in_q.connect(i_fp_srca_in.field("q"));
  i_fp_srca_in.field("se").connect(se);
  i_fp_srca_in.field("si").connect(i_fp_srca_in_si);

  const i_fp_srcb_in = m.instance("i_fp_srcb_in", dffe_s_225Module, { SIZE: 69 });
  i_fp_srcb_in.field("din").connect(i_fp_srcb_in_din);
  i_fp_srcb_in.field("en").connect(fp_data_rdy);
  i_fp_srcb_in.field("clk").connect(clk);
  i_fp_srcb_in_q.connect(i_fp_srcb_in.field("q"));
  i_fp_srcb_in.field("se").connect(se);
  i_fp_srcb_in.field("si").connect(i_fp_srcb_in_si);

  const i_inq_din_d1 = m.instance("i_inq_din_d1", dff_s_226Module, { SIZE: 155 });
  i_inq_din_d1.field("din").connect(i_inq_din_d1_din);
  i_inq_din_d1.field("clk").connect(clk);
  i_inq_din_d1_q.connect(i_inq_din_d1.field("q"));
  i_inq_din_d1.field("se").connect(se);
  i_inq_din_d1.field("si").connect(i_inq_din_d1_si);

  m.at(source, 153, () => se_l.connect(se.not()));
  m.at(source, 190, () => fp_op_in_7in.connect(fp_op_in.bits(7)));
  m.at(source, 191, () => fp_op_in_7.connect(fp_op_in.bits(7)));
  m.at(source, 192, () => fp_op_in_7_inv.connect(fp_op_in.bits(7).not()));
  m.at(source, 227, () => fp_srca_53_0_neq_0.connect(fp_srca_in.bits(53, 0).orR()));
  m.at(source, 229, () => fp_srca_50_0_neq_0.connect(fp_srca_in.bits(50, 0).orR()));
  m.at(source, 231, () => fp_srca_53_32_neq_0.connect(fp_srca_in.bits(53, 32).orR()));
  const fp_srca_exp_eq_0_part = fp_srca_in.bits(54, 52);
  const fp_srca_exp_eq_0_part_1 = fp_srca_in.bits(62, 55);
  const fp_srca_exp_eq_0_part_2 = fp_srca_exp_eq_0_part_1.orR().or(fp_op_in.bits(1).and(fp_srca_exp_eq_0_part.orR()));
  m.at(source, 233, () => fp_srca_exp_eq_0.connect(fp_srca_exp_eq_0_part_2.not()));
  const fp_srca_exp_neq_ffs_part = fp_srca_exp_eq_0_part_1.andR().and(fp_op_in.bits(0).or(fp_srca_exp_eq_0_part.andR()));
  m.at(source, 236, () => fp_srca_exp_neq_ffs.connect(fp_srca_exp_neq_ffs_part.not()));
  const fp_src1_in_part = m.cat(...Array(69).fill(fp_op_in_7));
  const fp_src1_in_part_1 = m.cat(
    fp_srca_exp_neq_ffs, fp_srca_exp_eq_0, fp_srca_53_0_neq_0, fp_srca_50_0_neq_0,
    fp_srca_53_32_neq_0, fp_srca_in
  );
  const fp_src1_in_part_2 = m.cat(...Array(69).fill(fp_op_in_7_inv));
  m.at(source, 260, () => fp_src1_in.connect(fp_src1_in_part_2.and(fp_src1_in_part_1).or(fp_src1_in_part.and(m.lit(0x180000000000000000n, 69)))));
  m.at(source, 267, () => fp_src2_in.connect(fp_src1_in_part_2.and(fp_srcb_in).or(fp_src1_in_part.and(fp_src1_in_part_1))));
  const inq_data_part = m.cat(...Array(155).fill(inq_bp)).and(inq_din_d1).or(m.cat(...Array(155).fill(inq_bp_inv)).and(inq_dout));
  const inq_data_part_1 = m.cat(fp_id_in, fp_rnd_mode_in, fp_fcc_in, fp_op_in, fp_src1_in, fp_src2_in);
  m.at(source, 294, () => inq_data.connect(m.cat(...Array(155).fill(inq_fwrd)).and(inq_data_part_1).or(m.cat(...Array(155).fill(inq_fwrd_inv)).and(inq_data_part))));
  m.at(source, 304, () => inq_id.connect(inq_data.bits(154, 150)));
  m.at(source, 305, () => inq_rnd_mode.connect(inq_data.bits(149, 148)));
  m.at(source, 306, () => inq_fcc.connect(inq_data.bits(147, 146)));
  m.at(source, 307, () => inq_op.connect(inq_data.bits(145, 138)));
  m.at(source, 308, () => inq_in1_exp_neq_ffs.connect(inq_data.bits(137)));
  m.at(source, 309, () => inq_in1_exp_eq_0.connect(inq_data.bits(136)));
  m.at(source, 310, () => inq_in1_53_0_neq_0.connect(inq_data.bits(135)));
  m.at(source, 311, () => inq_in1_50_0_neq_0.connect(inq_data.bits(134)));
  m.at(source, 312, () => inq_in1_53_32_neq_0.connect(inq_data.bits(133)));
  m.at(source, 313, () => inq_in1.connect(inq_data.bits(132, 69)));
  m.at(source, 314, () => inq_in2_exp_neq_ffs.connect(inq_data.bits(68)));
  m.at(source, 315, () => inq_in2_exp_eq_0.connect(inq_data.bits(67)));
  m.at(source, 316, () => inq_in2_53_0_neq_0.connect(inq_data.bits(66)));
  m.at(source, 317, () => inq_in2_50_0_neq_0.connect(inq_data.bits(65)));
  m.at(source, 318, () => inq_in2_53_32_neq_0.connect(inq_data.bits(64)));
  m.at(source, 319, () => inq_in2.connect(inq_data.bits(63, 0)));
  ckbuf_in_dp_enb_l.connect(m.lit(0, 1));
  m.at(source, 172, () => fp_id_in.connect(i_fp_id_in_q));
  i_fp_id_in_si.connect(m.lit(0, 5));
  m.at(source, 183, () => fp_op_in.connect(i_fp_op_in_q));
  i_fp_op_in_si.connect(m.lit(0, 8));
  i_fp_fcc_in_din.connect(fpio_data_px2_67_0.bits(67, 66));
  m.at(source, 198, () => fp_fcc_in.connect(i_fp_fcc_in_q));
  i_fp_fcc_in_si.connect(m.lit(0, 2));
  i_fp_rnd_mode_in_din.connect(fpio_data_px2_67_0.bits(65, 64));
  m.at(source, 209, () => fp_rnd_mode_in.connect(i_fp_rnd_mode_in_q));
  i_fp_rnd_mode_in_si.connect(m.lit(0, 2));
  i_fp_srca_in_din.connect(fpio_data_px2_67_0.bits(63, 0));
  m.at(source, 220, () => fp_srca_in.connect(i_fp_srca_in_q));
  i_fp_srca_in_si.connect(m.lit(0, 64));
  i_fp_srcb_in_din.connect(fp_src1_in_part_1);
  m.at(source, 253, () => fp_srcb_in.connect(i_fp_srcb_in_q));
  i_fp_srcb_in_si.connect(m.lit(0, 69));
  i_inq_din_d1_din.connect(inq_data_part_1);
  m.at(source, 286, () => inq_din_d1.connect(i_inq_din_d1_q));
  i_inq_din_d1_si.connect(m.lit(0, 155));
  so.connect(m.lit(0, 1));
}));
