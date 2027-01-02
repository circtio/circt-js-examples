// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: fpu_add_frac_dp.v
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
// T1-FPU/fpu_add_frac_dp.v:27 (fixed configuration)
import { defineModule } from '@circt/circt';
import clken_bufModule from './clken_buf.mjs';
import dffe_s_178Module from './dffe_s_178.mjs';
import dffe_s_231Module from './dffe_s_231.mjs';
import dffe_s_129Module from './dffe_s_129.mjs';
import fpu_in2_gt_in1_fracModule from './fpu_in2_gt_in1_frac.mjs';
import dff_s_61Module from './dff_s_61.mjs';
import dffe_s_232Module from './dffe_s_232.mjs';
import fpu_denorm_fracModule from './fpu_denorm_frac.mjs';
import fpu_cnt_lead0_64bModule from './fpu_cnt_lead0_64b.mjs';
import dffe_s_196Module from './dffe_s_196.mjs';

const source = "T1-FPU/fpu_add_frac_dp.v";
export default defineModule("fpu_add_frac_dp", m => m.at(source, 27, () => {
  const inq_in1 = m.input("inq_in1", 63);
  const inq_in2 = m.input("inq_in2", 64);
  const a1stg_step = m.input("a1stg_step", 1);
  const a1stg_sngop = m.input("a1stg_sngop", 1);
  const a1stg_expadd3_11 = m.input("a1stg_expadd3_11", 1);
  const a1stg_norm_dbl_in1 = m.input("a1stg_norm_dbl_in1", 1);
  const a1stg_denorm_dbl_in1 = m.input("a1stg_denorm_dbl_in1", 1);
  const a1stg_norm_sng_in1 = m.input("a1stg_norm_sng_in1", 1);
  const a1stg_denorm_sng_in1 = m.input("a1stg_denorm_sng_in1", 1);
  const a1stg_norm_dbl_in2 = m.input("a1stg_norm_dbl_in2", 1);
  const a1stg_denorm_dbl_in2 = m.input("a1stg_denorm_dbl_in2", 1);
  const a1stg_norm_sng_in2 = m.input("a1stg_norm_sng_in2", 1);
  const a1stg_denorm_sng_in2 = m.input("a1stg_denorm_sng_in2", 1);
  const a1stg_intlngop = m.input("a1stg_intlngop", 1);
  const a2stg_frac1_in_frac1 = m.input("a2stg_frac1_in_frac1", 1);
  const a2stg_frac1_in_frac2 = m.input("a2stg_frac1_in_frac2", 1);
  const a1stg_2nan_in_inv = m.input("a1stg_2nan_in_inv", 1);
  const a1stg_faddsubop_inv = m.input("a1stg_faddsubop_inv", 1);
  const a2stg_frac1_in_qnan = m.input("a2stg_frac1_in_qnan", 1);
  const a2stg_frac1_in_nv = m.input("a2stg_frac1_in_nv", 1);
  const a2stg_frac1_in_nv_dbl = m.input("a2stg_frac1_in_nv_dbl", 1);
  const a6stg_step = m.input("a6stg_step", 1);
  const a2stg_frac2_in_frac1 = m.input("a2stg_frac2_in_frac1", 1);
  const a2stg_frac2_in_qnan = m.input("a2stg_frac2_in_qnan", 1);
  const a2stg_shr_cnt_in = m.input("a2stg_shr_cnt_in", 6);
  const a2stg_shr_cnt_5_inv_in = m.input("a2stg_shr_cnt_5_inv_in", 1);
  const a2stg_shr_frac2_shr_int = m.input("a2stg_shr_frac2_shr_int", 1);
  const a2stg_shr_frac2_shr_dbl = m.input("a2stg_shr_frac2_shr_dbl", 1);
  const a2stg_shr_frac2_shr_sng = m.input("a2stg_shr_frac2_shr_sng", 1);
  const a2stg_shr_frac2_max = m.input("a2stg_shr_frac2_max", 1);
  const a2stg_expadd_11 = m.input("a2stg_expadd_11", 1);
  const a2stg_sub_step = m.input("a2stg_sub_step", 1);
  const a2stg_fracadd_frac2_inv_in = m.input("a2stg_fracadd_frac2_inv_in", 1);
  const a2stg_fracadd_frac2_inv_shr1_in = m.input("a2stg_fracadd_frac2_inv_shr1_in", 1);
  const a2stg_fracadd_frac2 = m.input("a2stg_fracadd_frac2", 1);
  const a2stg_fracadd_cin_in = m.input("a2stg_fracadd_cin_in", 1);
  const a2stg_exp = m.input("a2stg_exp", 6);
  const a2stg_expdec_neq_0 = m.input("a2stg_expdec_neq_0", 1);
  const a3stg_faddsubopa = m.input("a3stg_faddsubopa", 2);
  const a3stg_sub_in = m.input("a3stg_sub_in", 1);
  const a3stg_exp10_0_eq0 = m.input("a3stg_exp10_0_eq0", 1);
  const a3stg_exp10_1_eq0 = m.input("a3stg_exp10_1_eq0", 1);
  const a3stg_exp_0 = m.input("a3stg_exp_0", 1);
  const a4stg_rnd_frac_add_inv = m.input("a4stg_rnd_frac_add_inv", 1);
  const a3stg_fdtos_inv = m.input("a3stg_fdtos_inv", 1);
  const a4stg_fixtos_fxtod_inv = m.input("a4stg_fixtos_fxtod_inv", 1);
  const a4stg_rnd_sng = m.input("a4stg_rnd_sng", 1);
  const a4stg_rnd_dbl = m.input("a4stg_rnd_dbl", 1);
  const a4stg_shl_cnt_in = m.input("a4stg_shl_cnt_in", 10);
  const add_frac_out_rndadd = m.input("add_frac_out_rndadd", 1);
  const add_frac_out_rnd_frac = m.input("add_frac_out_rnd_frac", 1);
  const a4stg_in_of = m.input("a4stg_in_of", 1);
  const add_frac_out_shl = m.input("add_frac_out_shl", 1);
  const a4stg_to_0 = m.input("a4stg_to_0", 1);
  const fadd_clken_l = m.input("fadd_clken_l", 1);
  const rclk = m.input("rclk", 1);
  const a1stg_in2_neq_in1_frac = m.output("a1stg_in2_neq_in1_frac", 1);
  const a1stg_in2_gt_in1_frac = m.output("a1stg_in2_gt_in1_frac", 1);
  const a1stg_in2_eq_in1_exp = m.output("a1stg_in2_eq_in1_exp", 1);
  const a2stg_frac2_63 = m.output("a2stg_frac2_63", 1);
  const a2stg_frac2hi_neq_0 = m.output("a2stg_frac2hi_neq_0", 1);
  const a2stg_frac2lo_neq_0 = m.output("a2stg_frac2lo_neq_0", 1);
  const a3stg_fsdtoix_nx = m.output("a3stg_fsdtoix_nx", 1);
  const a3stg_fsdtoi_nx = m.output("a3stg_fsdtoi_nx", 1);
  const a3stg_denorm = m.output("a3stg_denorm", 1);
  const a3stg_denorm_inv = m.output("a3stg_denorm_inv", 1);
  const a3stg_lead0 = m.output("a3stg_lead0", 6);
  const a4stg_round = m.output("a4stg_round", 1);
  const a4stg_shl_cnt = m.output("a4stg_shl_cnt", 6);
  const a4stg_denorm_inv = m.output("a4stg_denorm_inv", 1);
  const a3stg_inc_exp_inv = m.output("a3stg_inc_exp_inv", 1);
  const a3stg_same_exp_inv = m.output("a3stg_same_exp_inv", 1);
  const a3stg_dec_exp_inv = m.output("a3stg_dec_exp_inv", 1);
  const a4stg_rnd_frac_40 = m.output("a4stg_rnd_frac_40", 1);
  const a4stg_rnd_frac_39 = m.output("a4stg_rnd_frac_39", 1);
  const a4stg_rnd_frac_11 = m.output("a4stg_rnd_frac_11", 1);
  const a4stg_rnd_frac_10 = m.output("a4stg_rnd_frac_10", 1);
  const a4stg_rndadd_cout = m.output("a4stg_rndadd_cout", 1);
  const a4stg_frac_9_0_nx = m.output("a4stg_frac_9_0_nx", 1);
  const a4stg_frac_dbl_nx = m.output("a4stg_frac_dbl_nx", 1);
  const a4stg_frac_38_0_nx = m.output("a4stg_frac_38_0_nx", 1);
  const a4stg_frac_sng_nx = m.output("a4stg_frac_sng_nx", 1);
  const a4stg_frac_neq_0 = m.output("a4stg_frac_neq_0", 1);
  const a4stg_shl_data_neq_0 = m.output("a4stg_shl_data_neq_0", 1);
  const add_of_out_cout = m.output("add_of_out_cout", 1);
  const add_frac_out = m.output("add_frac_out", 64);
  const se = m.input("se", 1);
  const si = m.input("si", 1);
  const so = m.output("so", 1);

  const a1stg_in1 = m.wire("a1stg_in1", 63);
  const a1stg_in1a = m.wire("a1stg_in1a", 55);
  const a1stg_in2 = m.wire("a1stg_in2", 64);
  const a1stg_in2a = m.wire("a1stg_in2a", 55);
  const a1stg_in2_gt_in1 = m.wire("a1stg_in2_gt_in1", 1);
  const a1stg_norm_frac1 = m.wire("a1stg_norm_frac1", 64);
  const a1stg_norm_frac2 = m.wire("a1stg_norm_frac2", 64);
  const a2stg_frac1_in = m.wire("a2stg_frac1_in", 64);
  const a2stg_frac1 = m.wire("a2stg_frac1", 64);
  const a2stg_frac2_in = m.wire("a2stg_frac2_in", 64);
  const a2stg_frac2 = m.wire("a2stg_frac2", 64);
  const a2stg_frac2a = m.wire("a2stg_frac2a", 64);
  const a2stg_shr = m.wire("a2stg_shr", 64);
  const a2stg_fsdtoix_nx = m.wire("a2stg_fsdtoix_nx", 1);
  const a2stg_fsdtoi_nx = m.wire("a2stg_fsdtoi_nx", 1);
  const a2stg_shr_60_0_neq_0 = m.wire("a2stg_shr_60_0_neq_0", 1);
  const a2stg_shr_frac2_inv = m.wire("a2stg_shr_frac2_inv", 64);
  const a3stg_frac2_in = m.wire("a3stg_frac2_in", 64);
  const a3stg_frac2 = m.wire("a3stg_frac2", 64);
  const a3stg_frac1 = m.wire("a3stg_frac1", 64);
  const a2stg_fracadd_in2 = m.wire("a2stg_fracadd_in2", 64);
  const a2stg_fracadd = m.wire("a2stg_fracadd", 64);
  const a3stg_ld0_frac = m.wire("a3stg_ld0_frac", 64);
  const a2stg_expdec_tmp = m.wire("a2stg_expdec_tmp", 54);
  const a2stg_expdec = m.wire("a2stg_expdec", 54);
  const a3stg_expdec = m.wire("a3stg_expdec", 54);
  const a3stg_ld0_dnrm_10 = m.wire("a3stg_ld0_dnrm_10", 1);
  const a3stg_denorma = m.wire("a3stg_denorma", 1);
  const a3stg_denorm_inva = m.wire("a3stg_denorm_inva", 1);
  const a3stg_fracadd = m.wire("a3stg_fracadd", 64);
  const a4stg_round_in = m.wire("a4stg_round_in", 1);
  const a2stg_shr_cnt = m.wire("a2stg_shr_cnt", 6);
  const a2stg_shr_cnta = m.wire("a2stg_shr_cnta", 3);
  const a2stg_shr_cnta_5 = m.wire("a2stg_shr_cnta_5", 3);
  const a2stg_shr_cnt_5_inv = m.wire("a2stg_shr_cnt_5_inv", 4);
  const a2stg_shr_cnt_5 = m.wire("a2stg_shr_cnt_5", 4);
  const a2stg_shr_cnt_4 = m.wire("a2stg_shr_cnt_4", 5);
  const a2stg_shr_cnt_3 = m.wire("a2stg_shr_cnt_3", 5);
  const a2stg_shr_cnt_2 = m.wire("a2stg_shr_cnt_2", 2);
  const a2stg_shr_cnt_1 = m.wire("a2stg_shr_cnt_1", 2);
  const a2stg_shr_cnt_0 = m.wire("a2stg_shr_cnt_0", 2);
  const a3stg_sub = m.wire("a3stg_sub", 1);
  const a3stg_suba = m.wire("a3stg_suba", 1);
  const a4stg_shl_cnt_dec54_0 = m.wire("a4stg_shl_cnt_dec54_0", 3);
  const a4stg_shl_cnt_dec54_1 = m.wire("a4stg_shl_cnt_dec54_1", 3);
  const a4stg_shl_cnt_dec54_2 = m.wire("a4stg_shl_cnt_dec54_2", 3);
  const a4stg_shl_cnt_dec54_3 = m.wire("a4stg_shl_cnt_dec54_3", 3);
  const a2stg_fracadd_frac2_inv = m.wire("a2stg_fracadd_frac2_inv", 1);
  const a2stg_fracadd_frac2_inv_shr1 = m.wire("a2stg_fracadd_frac2_inv_shr1", 1);
  const a2stg_fracadd_cin = m.wire("a2stg_fracadd_cin", 1);
  const astg_xtra_regs = m.wire("astg_xtra_regs", 64);
  const a3stg_inc_exp_inva = m.wire("a3stg_inc_exp_inva", 1);
  const a3stg_fsame_exp_inv = m.wire("a3stg_fsame_exp_inv", 1);
  const a3stg_fdec_exp_inv = m.wire("a3stg_fdec_exp_inv", 1);
  const a4stg_rnd_frac_pre1_in = m.wire("a4stg_rnd_frac_pre1_in", 64);
  const a4stg_rnd_frac_pre1 = m.wire("a4stg_rnd_frac_pre1", 64);
  const a4stg_rnd_frac_pre2_in = m.wire("a4stg_rnd_frac_pre2_in", 64);
  const a4stg_rnd_frac_pre2 = m.wire("a4stg_rnd_frac_pre2", 64);
  const a4stg_rnd_frac_pre3_in = m.wire("a4stg_rnd_frac_pre3_in", 64);
  const a4stg_rnd_frac_pre3 = m.wire("a4stg_rnd_frac_pre3", 64);
  const a4stg_rnd_frac = m.wire("a4stg_rnd_frac", 64);
  const a4stg_shl_data_in = m.wire("a4stg_shl_data_in", 64);
  const a4stg_shl_data = m.wire("a4stg_shl_data", 64);
  const a4stg_rndadd_tmp = m.wire("a4stg_rndadd_tmp", 53);
  const a4stg_rndadd = m.wire("a4stg_rndadd", 52);
  const a4stg_shl = m.wire("a4stg_shl", 64);
  const a5stg_frac_out_rndadd = m.wire("a5stg_frac_out_rndadd", 1);
  const a5stg_frac_out_rnd_frac = m.wire("a5stg_frac_out_rnd_frac", 1);
  const a5stg_in_of = m.wire("a5stg_in_of", 1);
  const a5stg_frac_out_shl = m.wire("a5stg_frac_out_shl", 1);
  const a5stg_to_0 = m.wire("a5stg_to_0", 1);
  const a5stg_rndadd = m.wire("a5stg_rndadd", 52);
  const a5stg_rnd_frac = m.wire("a5stg_rnd_frac", 64);
  const a5stg_shl = m.wire("a5stg_shl", 64);
  const a2stg_shr_tmp2 = m.wire("a2stg_shr_tmp2", 64);
  const a2stg_shr_tmp4 = m.wire("a2stg_shr_tmp4", 64);
  const a2stg_shr_tmp6 = m.wire("a2stg_shr_tmp6", 64);
  const a2stg_shr_tmp8 = m.wire("a2stg_shr_tmp8", 64);
  const a2stg_shr_tmp10 = m.wire("a2stg_shr_tmp10", 64);
  const a2stg_shr_tmp13 = m.wire("a2stg_shr_tmp13", 64);
  const a2stg_shr_tmp18 = m.wire("a2stg_shr_tmp18", 64);
  const a2stg_nx_neq0_84_tmp_1 = m.wire("a2stg_nx_neq0_84_tmp_1", 44);
  const a2stg_nx_neq0_84_tmp_2 = m.wire("a2stg_nx_neq0_84_tmp_2", 28);
  const a2stg_nx_neq0_84_tmp_3 = m.wire("a2stg_nx_neq0_84_tmp_3", 20);
  const a2stg_nx_neq0_84_tmp_4 = m.wire("a2stg_nx_neq0_84_tmp_4", 16);
  const a2stg_nx_neq0_84_tmp_5 = m.wire("a2stg_nx_neq0_84_tmp_5", 12);
  const a2stg_nx_neq0_84_tmp_6 = m.wire("a2stg_nx_neq0_84_tmp_6", 2);
  const a2stg_nx_neq0_84_tmp_6_51 = m.wire("a2stg_nx_neq0_84_tmp_6_51", 1);
  const a4stg_shl_tmp4 = m.wire("a4stg_shl_tmp4", 64);
  const se_l = m.wire("se_l", 1);
  const clk = m.wire("clk", 1);
  const i_a1stg_in1_q = m.wire("i_a1stg_in1_q", 63);
  const i_a1stg_in1_si = m.wire("i_a1stg_in1_si", 63);
  const i_a1stg_in1a_din = m.wire("i_a1stg_in1a_din", 55);
  const i_a1stg_in1a_q = m.wire("i_a1stg_in1a_q", 55);
  const i_a1stg_in1a_si = m.wire("i_a1stg_in1a_si", 55);
  const i_a1stg_in2_q = m.wire("i_a1stg_in2_q", 64);
  const i_a1stg_in2_si = m.wire("i_a1stg_in2_si", 64);
  const i_a1stg_in2a_din = m.wire("i_a1stg_in2a_din", 55);
  const i_a1stg_in2a_q = m.wire("i_a1stg_in2a_q", 55);
  const i_a1stg_in2a_si = m.wire("i_a1stg_in2a_si", 55);
  const i_a2stg_frac1_q = m.wire("i_a2stg_frac1_q", 64);
  const i_a2stg_frac1_si = m.wire("i_a2stg_frac1_si", 64);
  const i_a2stg_frac2_q = m.wire("i_a2stg_frac2_q", 64);
  const i_a2stg_frac2_si = m.wire("i_a2stg_frac2_si", 64);
  const i_a2stg_frac2a_q = m.wire("i_a2stg_frac2a_q", 64);
  const i_a2stg_frac2a_si = m.wire("i_a2stg_frac2a_si", 64);
  const i_a3stg_frac2_q = m.wire("i_a3stg_frac2_q", 64);
  const i_a3stg_frac2_si = m.wire("i_a3stg_frac2_si", 64);
  const i_a3stg_frac1_din = m.wire("i_a3stg_frac1_din", 64);
  const i_a3stg_frac1_q = m.wire("i_a3stg_frac1_q", 64);
  const i_a3stg_frac1_si = m.wire("i_a3stg_frac1_si", 64);
  const i_a3stg_ld0_frac_q = m.wire("i_a3stg_ld0_frac_q", 64);
  const i_a3stg_ld0_frac_si = m.wire("i_a3stg_ld0_frac_si", 64);
  const i_a3stg_expdec_q = m.wire("i_a3stg_expdec_q", 54);
  const i_a3stg_expdec_si = m.wire("i_a3stg_expdec_si", 54);
  const i_a3stg_denorm_din1 = m.wire("i_a3stg_denorm_din1", 54);
  const i_a3stg_lead0_lead0 = m.wire("i_a3stg_lead0_lead0", 6);
  const i_astg_xtra_regs_din = m.wire("i_astg_xtra_regs_din", 64);
  const i_astg_xtra_regs_q = m.wire("i_astg_xtra_regs_q", 64);
  const i_astg_xtra_regs_si = m.wire("i_astg_xtra_regs_si", 64);
  const i_a4stg_rnd_frac_pre1_q = m.wire("i_a4stg_rnd_frac_pre1_q", 64);
  const i_a4stg_rnd_frac_pre1_si = m.wire("i_a4stg_rnd_frac_pre1_si", 64);
  const i_a4stg_rnd_frac_pre3_q = m.wire("i_a4stg_rnd_frac_pre3_q", 64);
  const i_a4stg_rnd_frac_pre3_si = m.wire("i_a4stg_rnd_frac_pre3_si", 64);
  const i_a4stg_rnd_frac_pre2_q = m.wire("i_a4stg_rnd_frac_pre2_q", 64);
  const i_a4stg_rnd_frac_pre2_si = m.wire("i_a4stg_rnd_frac_pre2_si", 64);
  const i_a4stg_shl_data_q = m.wire("i_a4stg_shl_data_q", 64);
  const i_a4stg_shl_data_si = m.wire("i_a4stg_shl_data_si", 64);
  const i_a5stg_rndadd_din = m.wire("i_a5stg_rndadd_din", 58);
  const i_a5stg_rndadd_q = m.wire("i_a5stg_rndadd_q", 58);
  const i_a5stg_rndadd_si = m.wire("i_a5stg_rndadd_si", 58);
  const i_a5stg_rnd_frac_q = m.wire("i_a5stg_rnd_frac_q", 64);
  const i_a5stg_rnd_frac_si = m.wire("i_a5stg_rnd_frac_si", 64);
  const i_a5stg_shl_q = m.wire("i_a5stg_shl_q", 64);
  const i_a5stg_shl_si = m.wire("i_a5stg_shl_si", 64);
  const a2stg_nx_neq0_84_tmp_6_0_0 = m.wire("a2stg_nx_neq0_84_tmp_6_0_0", 1);
  const a2stg_nx_neq0_84_tmp_6_1_1 = m.wire("a2stg_nx_neq0_84_tmp_6_1_1", 1);
  const astg_xtra_regs_3_3 = m.wire("astg_xtra_regs_3_3", 1);

  const ckbuf_add_frac_dp = m.instance("ckbuf_add_frac_dp", clken_bufModule);
  clk.connect(ckbuf_add_frac_dp.field("clk"));
  ckbuf_add_frac_dp.field("rclk").connect(rclk);
  ckbuf_add_frac_dp.field("enb_l").connect(fadd_clken_l);
  ckbuf_add_frac_dp.field("tmb_l").connect(se_l);

  const i_a1stg_in1 = m.instance("i_a1stg_in1", dffe_s_178Module, { SIZE: 63 });
  i_a1stg_in1.field("din").connect(inq_in1);
  i_a1stg_in1.field("en").connect(a1stg_step);
  i_a1stg_in1.field("clk").connect(clk);
  i_a1stg_in1_q.connect(i_a1stg_in1.field("q"));
  i_a1stg_in1.field("se").connect(se);
  i_a1stg_in1.field("si").connect(i_a1stg_in1_si);

  const i_a1stg_in1a = m.instance("i_a1stg_in1a", dffe_s_231Module, { SIZE: 55 });
  i_a1stg_in1a.field("din").connect(i_a1stg_in1a_din);
  i_a1stg_in1a.field("en").connect(a1stg_step);
  i_a1stg_in1a.field("clk").connect(clk);
  i_a1stg_in1a_q.connect(i_a1stg_in1a.field("q"));
  i_a1stg_in1a.field("se").connect(se);
  i_a1stg_in1a.field("si").connect(i_a1stg_in1a_si);

  const i_a1stg_in2 = m.instance("i_a1stg_in2", dffe_s_129Module, { SIZE: 64 });
  i_a1stg_in2.field("din").connect(inq_in2);
  i_a1stg_in2.field("en").connect(a1stg_step);
  i_a1stg_in2.field("clk").connect(clk);
  i_a1stg_in2_q.connect(i_a1stg_in2.field("q"));
  i_a1stg_in2.field("se").connect(se);
  i_a1stg_in2.field("si").connect(i_a1stg_in2_si);

  const i_a1stg_in2a = m.instance("i_a1stg_in2a", dffe_s_231Module, { SIZE: 55 });
  i_a1stg_in2a.field("din").connect(i_a1stg_in2a_din);
  i_a1stg_in2a.field("en").connect(a1stg_step);
  i_a1stg_in2a.field("clk").connect(clk);
  i_a1stg_in2a_q.connect(i_a1stg_in2a.field("q"));
  i_a1stg_in2a.field("se").connect(se);
  i_a1stg_in2a.field("si").connect(i_a1stg_in2a_si);

  const i_a1stg_in2_gt_in1_frac = m.instance("i_a1stg_in2_gt_in1_frac", fpu_in2_gt_in1_fracModule);
  i_a1stg_in2_gt_in1_frac.field("din1").connect(a1stg_in1a);
  i_a1stg_in2_gt_in1_frac.field("din2").connect(a1stg_in2a);
  i_a1stg_in2_gt_in1_frac.field("sngop").connect(a1stg_sngop);
  i_a1stg_in2_gt_in1_frac.field("expadd11").connect(a1stg_expadd3_11);
  i_a1stg_in2_gt_in1_frac.field("expeq").connect(a1stg_in2_eq_in1_exp);
  a1stg_in2_neq_in1_frac.connect(i_a1stg_in2_gt_in1_frac.field("din2_neq_din1"));
  a1stg_in2_gt_in1_frac.connect(i_a1stg_in2_gt_in1_frac.field("din2_gt_din1"));
  a1stg_in2_gt_in1.connect(i_a1stg_in2_gt_in1_frac.field("din2_gt1_din1"));

  const i_a2stg_frac1 = m.instance("i_a2stg_frac1", dffe_s_129Module, { SIZE: 64 });
  i_a2stg_frac1.field("din").connect(a2stg_frac1_in);
  i_a2stg_frac1.field("en").connect(a6stg_step);
  i_a2stg_frac1.field("clk").connect(clk);
  i_a2stg_frac1_q.connect(i_a2stg_frac1.field("q"));
  i_a2stg_frac1.field("se").connect(se);
  i_a2stg_frac1.field("si").connect(i_a2stg_frac1_si);

  const i_a2stg_frac2 = m.instance("i_a2stg_frac2", dffe_s_129Module, { SIZE: 64 });
  i_a2stg_frac2.field("din").connect(a2stg_frac2_in);
  i_a2stg_frac2.field("en").connect(a6stg_step);
  i_a2stg_frac2.field("clk").connect(clk);
  i_a2stg_frac2_q.connect(i_a2stg_frac2.field("q"));
  i_a2stg_frac2.field("se").connect(se);
  i_a2stg_frac2.field("si").connect(i_a2stg_frac2_si);

  const i_a2stg_frac2a = m.instance("i_a2stg_frac2a", dffe_s_129Module, { SIZE: 64 });
  i_a2stg_frac2a.field("din").connect(a2stg_frac2_in);
  i_a2stg_frac2a.field("en").connect(a6stg_step);
  i_a2stg_frac2a.field("clk").connect(clk);
  i_a2stg_frac2a_q.connect(i_a2stg_frac2a.field("q"));
  i_a2stg_frac2a.field("se").connect(se);
  i_a2stg_frac2a.field("si").connect(i_a2stg_frac2a_si);

  const i_a3stg_frac2 = m.instance("i_a3stg_frac2", dff_s_61Module, { SIZE: 64 });
  i_a3stg_frac2.field("din").connect(a3stg_frac2_in);
  i_a3stg_frac2.field("clk").connect(clk);
  i_a3stg_frac2_q.connect(i_a3stg_frac2.field("q"));
  i_a3stg_frac2.field("se").connect(se);
  i_a3stg_frac2.field("si").connect(i_a3stg_frac2_si);

  const i_a3stg_frac1 = m.instance("i_a3stg_frac1", dffe_s_129Module, { SIZE: 64 });
  i_a3stg_frac1.field("din").connect(i_a3stg_frac1_din);
  i_a3stg_frac1.field("en").connect(a6stg_step);
  i_a3stg_frac1.field("clk").connect(clk);
  i_a3stg_frac1_q.connect(i_a3stg_frac1.field("q"));
  i_a3stg_frac1.field("se").connect(se);
  i_a3stg_frac1.field("si").connect(i_a3stg_frac1_si);

  const i_a3stg_ld0_frac = m.instance("i_a3stg_ld0_frac", dffe_s_129Module, { SIZE: 64 });
  i_a3stg_ld0_frac.field("din").connect(a2stg_fracadd);
  i_a3stg_ld0_frac.field("en").connect(a6stg_step);
  i_a3stg_ld0_frac.field("clk").connect(clk);
  i_a3stg_ld0_frac_q.connect(i_a3stg_ld0_frac.field("q"));
  i_a3stg_ld0_frac.field("se").connect(se);
  i_a3stg_ld0_frac.field("si").connect(i_a3stg_ld0_frac_si);

  const i_a3stg_expdec = m.instance("i_a3stg_expdec", dffe_s_232Module, { SIZE: 54 });
  i_a3stg_expdec.field("din").connect(a2stg_expdec);
  i_a3stg_expdec.field("en").connect(a6stg_step);
  i_a3stg_expdec.field("clk").connect(clk);
  i_a3stg_expdec_q.connect(i_a3stg_expdec.field("q"));
  i_a3stg_expdec.field("se").connect(se);
  i_a3stg_expdec.field("si").connect(i_a3stg_expdec_si);

  const i_a3stg_denorm = m.instance("i_a3stg_denorm", fpu_denorm_fracModule);
  i_a3stg_denorm.field("din1").connect(i_a3stg_denorm_din1);
  i_a3stg_denorm.field("din2").connect(a3stg_expdec);
  a3stg_denorm.connect(i_a3stg_denorm.field("din2_din1_denorm"));
  a3stg_denorm_inv.connect(i_a3stg_denorm.field("din2_din1_denorm_inv"));
  a3stg_denorma.connect(i_a3stg_denorm.field("din2_din1_denorma"));
  a3stg_denorm_inva.connect(i_a3stg_denorm.field("din2_din1_denorm_inva"));

  const i_a3stg_lead0 = m.instance("i_a3stg_lead0", fpu_cnt_lead0_64bModule);
  i_a3stg_lead0.field("din").connect(a3stg_ld0_frac);
  i_a3stg_lead0_lead0.connect(i_a3stg_lead0.field("lead0"));

  const i_astg_xtra_regs = m.instance("i_astg_xtra_regs", dffe_s_129Module, { SIZE: 64 });
  i_astg_xtra_regs.field("din").connect(i_astg_xtra_regs_din);
  i_astg_xtra_regs.field("en").connect(a6stg_step);
  i_astg_xtra_regs.field("clk").connect(clk);
  i_astg_xtra_regs_q.connect(i_astg_xtra_regs.field("q"));
  i_astg_xtra_regs.field("se").connect(se);
  i_astg_xtra_regs.field("si").connect(i_astg_xtra_regs_si);

  const i_a4stg_rnd_frac_pre1 = m.instance("i_a4stg_rnd_frac_pre1", dff_s_61Module, { SIZE: 64 });
  i_a4stg_rnd_frac_pre1.field("din").connect(a4stg_rnd_frac_pre1_in);
  i_a4stg_rnd_frac_pre1.field("clk").connect(clk);
  i_a4stg_rnd_frac_pre1_q.connect(i_a4stg_rnd_frac_pre1.field("q"));
  i_a4stg_rnd_frac_pre1.field("se").connect(se);
  i_a4stg_rnd_frac_pre1.field("si").connect(i_a4stg_rnd_frac_pre1_si);

  const i_a4stg_rnd_frac_pre3 = m.instance("i_a4stg_rnd_frac_pre3", dff_s_61Module, { SIZE: 64 });
  i_a4stg_rnd_frac_pre3.field("din").connect(a4stg_rnd_frac_pre3_in);
  i_a4stg_rnd_frac_pre3.field("clk").connect(clk);
  i_a4stg_rnd_frac_pre3_q.connect(i_a4stg_rnd_frac_pre3.field("q"));
  i_a4stg_rnd_frac_pre3.field("se").connect(se);
  i_a4stg_rnd_frac_pre3.field("si").connect(i_a4stg_rnd_frac_pre3_si);

  const i_a4stg_rnd_frac_pre2 = m.instance("i_a4stg_rnd_frac_pre2", dff_s_61Module, { SIZE: 64 });
  i_a4stg_rnd_frac_pre2.field("din").connect(a4stg_rnd_frac_pre2_in);
  i_a4stg_rnd_frac_pre2.field("clk").connect(clk);
  i_a4stg_rnd_frac_pre2_q.connect(i_a4stg_rnd_frac_pre2.field("q"));
  i_a4stg_rnd_frac_pre2.field("se").connect(se);
  i_a4stg_rnd_frac_pre2.field("si").connect(i_a4stg_rnd_frac_pre2_si);

  const i_a4stg_shl_data = m.instance("i_a4stg_shl_data", dffe_s_129Module, { SIZE: 64 });
  i_a4stg_shl_data.field("din").connect(a4stg_shl_data_in);
  i_a4stg_shl_data.field("en").connect(a6stg_step);
  i_a4stg_shl_data.field("clk").connect(clk);
  i_a4stg_shl_data_q.connect(i_a4stg_shl_data.field("q"));
  i_a4stg_shl_data.field("se").connect(se);
  i_a4stg_shl_data.field("si").connect(i_a4stg_shl_data_si);

  const i_a5stg_rndadd = m.instance("i_a5stg_rndadd", dffe_s_196Module, { SIZE: 58 });
  i_a5stg_rndadd.field("din").connect(i_a5stg_rndadd_din);
  i_a5stg_rndadd.field("en").connect(a6stg_step);
  i_a5stg_rndadd.field("clk").connect(clk);
  i_a5stg_rndadd_q.connect(i_a5stg_rndadd.field("q"));
  i_a5stg_rndadd.field("se").connect(se);
  i_a5stg_rndadd.field("si").connect(i_a5stg_rndadd_si);

  const i_a5stg_rnd_frac = m.instance("i_a5stg_rnd_frac", dffe_s_129Module, { SIZE: 64 });
  i_a5stg_rnd_frac.field("din").connect(a4stg_rnd_frac);
  i_a5stg_rnd_frac.field("en").connect(a6stg_step);
  i_a5stg_rnd_frac.field("clk").connect(clk);
  i_a5stg_rnd_frac_q.connect(i_a5stg_rnd_frac.field("q"));
  i_a5stg_rnd_frac.field("se").connect(se);
  i_a5stg_rnd_frac.field("si").connect(i_a5stg_rnd_frac_si);

  const i_a5stg_shl = m.instance("i_a5stg_shl", dffe_s_129Module, { SIZE: 64 });
  i_a5stg_shl.field("din").connect(a4stg_shl);
  i_a5stg_shl.field("en").connect(a6stg_step);
  i_a5stg_shl.field("clk").connect(clk);
  i_a5stg_shl_q.connect(i_a5stg_shl.field("q"));
  i_a5stg_shl.field("se").connect(se);
  i_a5stg_shl.field("si").connect(i_a5stg_shl_si);

  m.at(source, 353, () => se_l.connect(se.not()));
  const a1stg_in2_eq_in1_exp_part = a1stg_in1.bits(54, 52).xor(a1stg_in2.bits(54, 52)).not().or(m.cat(...Array(3).fill(a1stg_sngop)));
  const a1stg_in2_eq_in1_exp_part_1 = m.cat(a1stg_in1.bits(62, 55).xor(a1stg_in2.bits(62, 55)).not(), a1stg_in2_eq_in1_exp_part);
  m.at(source, 440, () => a1stg_in2_eq_in1_exp.connect(a1stg_in2_eq_in1_exp_part_1.andR()));
  const a1stg_norm_frac1_part = a1stg_in1.bits(54, 32);
  const a1stg_norm_frac1_part_1 = m.cat(...Array(64).fill(a1stg_denorm_sng_in1)).and(m.cat(a1stg_norm_frac1_part, m.lit(0, 41)));
  const a1stg_norm_frac1_part_2 = m.cat(...Array(64).fill(a1stg_norm_sng_in1)).and(m.cat(m.lit(1, 1), a1stg_norm_frac1_part, m.lit(0, 40)));
  const a1stg_norm_frac1_part_3 = a1stg_in1.bits(51, 0);
  const a1stg_norm_frac1_part_4 = m.cat(...Array(64).fill(a1stg_denorm_dbl_in1)).and(m.cat(a1stg_norm_frac1_part_3, m.lit(0, 12)));
  const a1stg_norm_frac1_part_5 = m.cat(...Array(64).fill(a1stg_norm_dbl_in1)).and(m.cat(m.lit(1, 1), a1stg_norm_frac1_part_3, m.lit(0, 11)));
  const a1stg_norm_frac1_part_6 = a1stg_norm_frac1_part_5.or(a1stg_norm_frac1_part_4).or(a1stg_norm_frac1_part_2);
  m.at(source, 444, () => a1stg_norm_frac1.connect(a1stg_norm_frac1_part_6.or(a1stg_norm_frac1_part_1)));
  const a1stg_norm_frac2_part = a1stg_in2.bits(54, 32);
  const a1stg_norm_frac2_part_1 = m.cat(...Array(64).fill(a1stg_denorm_sng_in2)).and(m.cat(a1stg_norm_frac2_part, m.lit(0, 41)));
  const a1stg_norm_frac2_part_2 = m.cat(...Array(64).fill(a1stg_norm_sng_in2)).and(m.cat(m.lit(1, 1), a1stg_norm_frac2_part, m.lit(0, 40)));
  const a1stg_norm_frac2_part_3 = a1stg_in2.bits(51, 0);
  const a1stg_norm_frac2_part_4 = m.cat(...Array(64).fill(a1stg_denorm_dbl_in2)).and(m.cat(a1stg_norm_frac2_part_3, m.lit(0, 12)));
  const a1stg_norm_frac2_part_5 = m.cat(...Array(64).fill(a1stg_norm_dbl_in2)).and(m.cat(m.lit(1, 1), a1stg_norm_frac2_part_3, m.lit(0, 11)));
  const a1stg_norm_frac2_part_6 = a1stg_norm_frac2_part_5.or(a1stg_norm_frac2_part_4).or(a1stg_norm_frac2_part_2);
  m.at(source, 453, () => a1stg_norm_frac2.connect(a1stg_norm_frac2_part_6.or(a1stg_norm_frac2_part_1).or(m.cat(...Array(64).fill(a1stg_intlngop)).and(a1stg_in2))));
  const a2stg_frac1_in_part = m.cat(...Array(29).fill(a2stg_frac1_in_nv_dbl));
  const a2stg_frac1_in_part_1 = m.cat(...Array(22).fill(a2stg_frac1_in_nv));
  const a2stg_frac1_in_part_2 = a1stg_norm_frac2.bits(62);
  const a2stg_frac1_in_part_3 = a1stg_norm_frac2.bits(63);
  const a2stg_frac1_in_part_4 = m.cat(
    a2stg_frac1_in_part_3, a2stg_frac1_in_part_2.or(a2stg_frac1_in_qnan),
    a1stg_norm_frac2.bits(61, 40).or(a2stg_frac1_in_part_1),
    a1stg_norm_frac2.bits(39, 11).or(a2stg_frac1_in_part), a1stg_norm_frac2.bits(10, 0)
  );
  const a2stg_frac1_in_part_5 = a2stg_frac1_in_frac2.and(a1stg_in2_gt_in1.or(a2stg_frac1_in_frac1));
  const a2stg_frac1_in_part_6 = m.cat(...Array(64).fill(a2stg_frac1_in_part_5)).and(a2stg_frac1_in_part_4);
  const a2stg_frac1_in_part_7 = m.cat(
    a1stg_norm_frac1.bits(63), a1stg_norm_frac1.bits(62).or(a2stg_frac1_in_qnan),
    a1stg_norm_frac1.bits(61, 40).or(a2stg_frac1_in_part_1),
    a1stg_norm_frac1.bits(39, 11).or(a2stg_frac1_in_part), a1stg_norm_frac1.bits(10, 0)
  );
  const a2stg_frac1_in_part_8 = a1stg_in2_gt_in1.and(a1stg_2nan_in_inv).or(a2stg_frac1_in_frac1);
  const a2stg_frac1_in_part_9 = m.cat(...Array(64).fill(a1stg_faddsubop_inv.or(a2stg_frac1_in_part_8.not())));
  m.at(source, 464, () => a2stg_frac1_in.connect(a2stg_frac1_in_part_9.and(a2stg_frac1_in_part_7).or(a2stg_frac1_in_part_6)));
  const a2stg_frac2_in_part = m.cat(...Array(64).fill(a2stg_frac2_in_frac1.and(a1stg_in2_gt_in1)));
  const a2stg_frac2_in_part_1 = m.cat(
    a2stg_frac1_in_part_3, a2stg_frac1_in_part_2.or(a2stg_frac2_in_qnan),
    a1stg_norm_frac2.bits(61, 0)
  );
  const a2stg_frac2_in_part_2 = m.cat(...Array(64).fill(a2stg_frac2_in_frac1.and(a1stg_in2_gt_in1.not())));
  const a2stg_frac2_in_part_3 = m.cat(...Array(64).fill(a1stg_faddsubop_inv)).and(a2stg_frac2_in_part_1);
  const a2stg_frac2_in_part_4 = a2stg_frac2_in_part_3.or(a2stg_frac2_in_part_2.and(a2stg_frac2_in_part_1));
  m.at(source, 496, () => a2stg_frac2_in.connect(a2stg_frac2_in_part_4.or(a2stg_frac2_in_part.and(a1stg_norm_frac1))));
  m.at(source, 542, () => a2stg_frac2_63.connect(a2stg_frac2.bits(63)));
  m.at(source, 544, () => a2stg_frac2hi_neq_0.connect(a2stg_frac2.bits(62, 32).orR()));
  m.at(source, 546, () => a2stg_frac2lo_neq_0.connect(a2stg_frac2.bits(31, 11).orR()));
  const a2stg_shr_tmp2_part = m.cat(
    m.cat(...Array(24).fill(a2stg_shr_cnt_5_inv.bits(0))),
    m.cat(...Array(16).fill(a2stg_shr_cnt_5_inv.bits(1))),
    m.cat(...Array(13).fill(a2stg_shr_cnt_5_inv.bits(2))),
    m.cat(...Array(11).fill(a2stg_shr_cnt_5_inv.bits(3)))
  );
  const a2stg_shr_tmp2_part_1 = m.cat(
    m.cat(...Array(24).fill(a2stg_shr_cnt_5.bits(0))),
    m.cat(...Array(16).fill(a2stg_shr_cnt_5.bits(1))),
    m.cat(...Array(13).fill(a2stg_shr_cnt_5.bits(2))),
    m.cat(...Array(11).fill(a2stg_shr_cnt_5.bits(3)))
  );
  const a2stg_shr_tmp2_part_2 = a2stg_shr_tmp2_part_1.and(m.cat(m.lit(0, 32), a2stg_frac2a.bits(63, 32)));
  m.at(source, 550, () => a2stg_shr_tmp2.connect(a2stg_shr_tmp2_part_2.or(a2stg_shr_tmp2_part.and(a2stg_frac2a))));
  const a2stg_shr_tmp4_part = a2stg_shr_cnt_4.bits(4).not();
  const a2stg_shr_tmp4_part_1 = m.cat(
    m.cat(...Array(43).fill(a2stg_shr_tmp4_part)),
    m.cat(...Array(21).fill(a2stg_shr_tmp4_part))
  );
  const a2stg_shr_tmp4_part_2 = m.cat(
    m.cat(...Array(24).fill(a2stg_shr_cnt_4.bits(0))),
    m.cat(...Array(16).fill(a2stg_shr_cnt_4.bits(1))),
    m.cat(...Array(13).fill(a2stg_shr_cnt_4.bits(2))),
    m.cat(...Array(11).fill(a2stg_shr_cnt_4.bits(3)))
  );
  const a2stg_shr_tmp4_part_3 = a2stg_shr_tmp4_part_2.and(m.cat(m.lit(0, 16), a2stg_shr_tmp2.bits(63, 16)));
  m.at(source, 553, () => a2stg_shr_tmp4.connect(a2stg_shr_tmp4_part_3.or(a2stg_shr_tmp4_part_1.and(a2stg_shr_tmp2))));
  const a2stg_shr_tmp6_part = m.cat(...Array(64).fill(a2stg_shr_cnt_3.bits(4).not())).and(a2stg_shr_tmp4);
  const a2stg_shr_tmp6_part_1 = m.cat(
    m.cat(...Array(24).fill(a2stg_shr_cnt_3.bits(0))),
    m.cat(...Array(16).fill(a2stg_shr_cnt_3.bits(1))),
    m.cat(...Array(13).fill(a2stg_shr_cnt_3.bits(2))),
    m.cat(...Array(11).fill(a2stg_shr_cnt_3.bits(3)))
  );
  const a2stg_shr_tmp6_part_2 = a2stg_shr_tmp6_part_1.and(m.cat(m.lit(0, 8), a2stg_shr_tmp4.bits(63, 8)));
  m.at(source, 556, () => a2stg_shr_tmp6.connect(a2stg_shr_tmp6_part_2.or(a2stg_shr_tmp6_part).not()));
  const a2stg_shr_tmp8_part = m.cat(...Array(64).fill(a2stg_shr_cnt_2.bits(1).not())).or(m.cat(m.lit(15, 4), a2stg_shr_tmp6.bits(63, 4)));
  const a2stg_shr_tmp8_part_1 = a2stg_shr_cnt_2.bits(0);
  const a2stg_shr_tmp8_part_2 = m.cat(
    m.cat(...Array(43).fill(a2stg_shr_tmp8_part_1)),
    m.cat(...Array(21).fill(a2stg_shr_tmp8_part_1))
  );
  const a2stg_shr_tmp8_part_3 = a2stg_shr_tmp8_part_2.or(a2stg_shr_tmp6).and(a2stg_shr_tmp8_part);
  m.at(source, 559, () => a2stg_shr_tmp8.connect(a2stg_shr_tmp8_part_3.not()));
  const a2stg_shr_tmp10_part = m.cat(...Array(64).fill(a2stg_shr_cnt_1.bits(1).not())).and(a2stg_shr_tmp8);
  const a2stg_shr_tmp10_part_1 = a2stg_shr_cnt_1.bits(0);
  const a2stg_shr_tmp10_part_2 = m.cat(
    m.cat(...Array(43).fill(a2stg_shr_tmp10_part_1)),
    m.cat(...Array(21).fill(a2stg_shr_tmp10_part_1))
  );
  const a2stg_shr_tmp10_part_3 = a2stg_shr_tmp10_part_2.and(m.cat(m.lit(0, 2), a2stg_shr_tmp8.bits(63, 2)));
  m.at(source, 562, () => a2stg_shr_tmp10.connect(a2stg_shr_tmp10_part_3.or(a2stg_shr_tmp10_part).not()));
  const a2stg_shr_part = m.cat(...Array(64).fill(a2stg_shr_cnt_0.bits(1).not())).or(m.cat(m.lit(1, 1), a2stg_shr_tmp10.bits(63, 1)));
  const a2stg_shr_part_1 = a2stg_shr_cnt_0.bits(0);
  const a2stg_shr_part_2 = m.cat(
    m.cat(...Array(43).fill(a2stg_shr_part_1)), m.cat(...Array(21).fill(a2stg_shr_part_1))
  );
  m.at(source, 565, () => a2stg_shr.connect(a2stg_shr_part_2.or(a2stg_shr_tmp10).and(a2stg_shr_part).not()));
  m.at(source, 568, () => a2stg_shr_tmp18.connect(a2stg_shr_tmp2.not()));
  m.at(source, 569, () => a2stg_shr_tmp13.connect(a2stg_shr_tmp4));
  const a2stg_fsdtoi_nx_part = a2stg_shr_tmp13.bits(31, 0).orR().or(a2stg_shr_tmp6.bits(31, 24).andR().not());
  const a2stg_fsdtoi_nx_part_1 = a2stg_fsdtoi_nx_part.or(a2stg_shr_tmp8.bits(31, 28).orR()).or(a2stg_shr_tmp10.bits(31, 30).andR().not());
  m.at(source, 572, () => a2stg_fsdtoi_nx.connect(a2stg_fsdtoi_nx_part_1.or(a2stg_shr.bits(31))));
  const a2stg_nx_neq0_84_tmp_1_part = a2stg_shr_cnt.bits(5);
  const a2stg_nx_neq0_84_tmp_1_part_1 = m.cat(a2stg_frac2a.bits(11, 0), m.lit(0, 32)).and(m.cat(...Array(44).fill(a2stg_nx_neq0_84_tmp_1_part.not())));
  const a2stg_nx_neq0_84_tmp_1_part_2 = a2stg_frac2a.bits(43, 0).and(m.cat(...Array(44).fill(a2stg_nx_neq0_84_tmp_1_part)));
  m.at(source, 579, () => a2stg_nx_neq0_84_tmp_1.connect(a2stg_nx_neq0_84_tmp_1_part_2.or(a2stg_nx_neq0_84_tmp_1_part_1).not()));
  const a2stg_nx_neq0_84_tmp_2_part = a2stg_shr_cnt.bits(4);
  const a2stg_nx_neq0_84_tmp_2_part_1 = a2stg_nx_neq0_84_tmp_1.bits(43, 16).or(m.cat(...Array(28).fill(a2stg_nx_neq0_84_tmp_2_part)));
  const a2stg_nx_neq0_84_tmp_2_part_2 = m.cat(a2stg_shr_tmp18.bits(27, 12), a2stg_nx_neq0_84_tmp_1.bits(43, 32));
  const a2stg_nx_neq0_84_tmp_2_part_3 = a2stg_nx_neq0_84_tmp_2_part_2.or(m.cat(...Array(28).fill(a2stg_nx_neq0_84_tmp_2_part.not())));
  const a2stg_nx_neq0_84_tmp_2_part_4 = a2stg_nx_neq0_84_tmp_2_part_3.and(a2stg_nx_neq0_84_tmp_2_part_1);
  m.at(source, 582, () => a2stg_nx_neq0_84_tmp_2.connect(a2stg_nx_neq0_84_tmp_2_part_4.not()));
  const a2stg_nx_neq0_84_tmp_3_part = a2stg_shr_cnt.bits(3);
  const a2stg_nx_neq0_84_tmp_3_part_1 = a2stg_nx_neq0_84_tmp_2.bits(27, 8).and(m.cat(...Array(20).fill(a2stg_nx_neq0_84_tmp_3_part.not())));
  const a2stg_nx_neq0_84_tmp_3_part_2 = m.cat(a2stg_shr_tmp13.bits(19, 12), a2stg_nx_neq0_84_tmp_2.bits(27, 16));
  const a2stg_nx_neq0_84_tmp_3_part_3 = a2stg_nx_neq0_84_tmp_3_part_2.and(m.cat(...Array(20).fill(a2stg_nx_neq0_84_tmp_3_part)));
  m.at(source, 585, () => a2stg_nx_neq0_84_tmp_3.connect(a2stg_nx_neq0_84_tmp_3_part_3.or(a2stg_nx_neq0_84_tmp_3_part_1).not()));
  const a2stg_nx_neq0_84_tmp_4_part = a2stg_shr_cnt.bits(2);
  const a2stg_nx_neq0_84_tmp_4_part_1 = a2stg_nx_neq0_84_tmp_3.bits(19, 4).or(m.cat(...Array(16).fill(a2stg_nx_neq0_84_tmp_4_part)));
  const a2stg_nx_neq0_84_tmp_4_part_2 = m.cat(a2stg_shr_tmp6.bits(15, 12), a2stg_nx_neq0_84_tmp_3.bits(19, 8));
  const a2stg_nx_neq0_84_tmp_4_part_3 = a2stg_nx_neq0_84_tmp_4_part_2.or(m.cat(...Array(16).fill(a2stg_nx_neq0_84_tmp_4_part.not())));
  const a2stg_nx_neq0_84_tmp_4_part_4 = a2stg_nx_neq0_84_tmp_4_part_3.and(a2stg_nx_neq0_84_tmp_4_part_1);
  m.at(source, 588, () => a2stg_nx_neq0_84_tmp_4.connect(a2stg_nx_neq0_84_tmp_4_part_4.not()));
  const a2stg_nx_neq0_84_tmp_5_part = a2stg_shr_cnt.bits(1);
  const a2stg_nx_neq0_84_tmp_5_part_1 = a2stg_nx_neq0_84_tmp_4.bits(13, 2).and(m.cat(...Array(12).fill(a2stg_nx_neq0_84_tmp_5_part.not())));
  const a2stg_nx_neq0_84_tmp_5_part_2 = a2stg_nx_neq0_84_tmp_4.bits(15, 4).and(m.cat(...Array(12).fill(a2stg_nx_neq0_84_tmp_5_part)));
  m.at(source, 591, () => a2stg_nx_neq0_84_tmp_5.connect(a2stg_nx_neq0_84_tmp_5_part_2.or(a2stg_nx_neq0_84_tmp_5_part_1).not()));
  const a2stg_nx_neq0_84_tmp_6_51_part = a2stg_shr_cnt.bits(0);
  const a2stg_nx_neq0_84_tmp_6_51_part_1 = a2stg_nx_neq0_84_tmp_5.bits(1).or(a2stg_nx_neq0_84_tmp_6_51_part);
  const a2stg_nx_neq0_84_tmp_6_51_part_2 = a2stg_nx_neq0_84_tmp_6_51_part.not();
  const a2stg_nx_neq0_84_tmp_6_51_part_3 = a2stg_nx_neq0_84_tmp_5.bits(2).or(a2stg_nx_neq0_84_tmp_6_51_part_2);
  const a2stg_nx_neq0_84_tmp_6_51_part_4 = a2stg_nx_neq0_84_tmp_6_51_part_3.and(a2stg_nx_neq0_84_tmp_6_51_part_1);
  m.at(source, 596, () => a2stg_nx_neq0_84_tmp_6_51.connect(a2stg_nx_neq0_84_tmp_6_51_part_4.not()));
  const a2stg_fsdtoix_nx_part = a2stg_nx_neq0_84_tmp_1.bits(31, 0).andR().not().or(a2stg_nx_neq0_84_tmp_2.bits(15, 0).orR());
  const a2stg_fsdtoix_nx_part_1 = a2stg_fsdtoix_nx_part.or(a2stg_nx_neq0_84_tmp_3.bits(7, 0).andR().not());
  const a2stg_fsdtoix_nx_part_2 = a2stg_fsdtoix_nx_part_1.or(a2stg_nx_neq0_84_tmp_4.bits(3, 0).orR());
  const a2stg_fsdtoix_nx_part_3 = a2stg_fsdtoix_nx_part_2.or(a2stg_nx_neq0_84_tmp_5.bits(1, 0).andR().not());
  m.at(source, 599, () => a2stg_fsdtoix_nx.connect(a2stg_fsdtoix_nx_part_3.or(a2stg_nx_neq0_84_tmp_6_51)));
  const a2stg_shr_60_0_neq_0_part = a2stg_nx_neq0_84_tmp_1.bits(40, 0).andR().not().or(a2stg_nx_neq0_84_tmp_2.bits(24, 9).orR());
  const a2stg_shr_60_0_neq_0_part_1 = a2stg_shr_60_0_neq_0_part.or(a2stg_nx_neq0_84_tmp_3.bits(16, 9).andR().not());
  const a2stg_shr_60_0_neq_0_part_2 = a2stg_shr_60_0_neq_0_part_1.or(a2stg_nx_neq0_84_tmp_4.bits(12, 9).orR());
  const a2stg_shr_60_0_neq_0_part_3 = a2stg_shr_60_0_neq_0_part_2.or(a2stg_nx_neq0_84_tmp_5.bits(10, 9).andR().not());
  m.at(source, 606, () => a2stg_shr_60_0_neq_0.connect(a2stg_shr_60_0_neq_0_part_3.or(a2stg_nx_neq0_84_tmp_6.orR())));
  const a2stg_shr_frac2_inv_part = m.cat(...Array(64).fill(a6stg_step.not()));
  const a2stg_shr_frac2_inv_part_1 = m.cat(...Array(64).fill(a2stg_shr_frac2_max.and(a2stg_expadd_11.not())));
  const a2stg_shr_frac2_inv_part_2 = m.cat(...Array(64).fill(a2stg_shr_frac2_shr_sng.and(a2stg_expadd_11)));
  const a2stg_shr_frac2_inv_part_3 = a2stg_shr_frac2_inv_part_2.and(m.cat(a2stg_shr.bits(63, 32), m.lit(0, 32)));
  const a2stg_shr_frac2_inv_part_4 = m.cat(...Array(64).fill(a2stg_shr_frac2_shr_dbl.and(a2stg_expadd_11)));
  const a2stg_shr_frac2_inv_part_5 = m.cat(m.lit(0, 1), a2stg_shr.bits(63, 9), a2stg_shr_60_0_neq_0, m.lit(0, 7));
  const a2stg_shr_frac2_inv_part_6 = m.cat(...Array(64).fill(a2stg_shr_frac2_shr_int)).and(a2stg_shr_frac2_inv_part_5);
  const a2stg_shr_frac2_inv_part_7 = a2stg_shr_frac2_inv_part_6.or(a2stg_shr_frac2_inv_part_4.and(a2stg_shr));
  const a2stg_shr_frac2_inv_part_8 = a2stg_shr_frac2_inv_part_7.or(a2stg_shr_frac2_inv_part_3).or(a2stg_shr_frac2_inv_part_1.and(m.lit(0x7fffffffffffffffn, 64)));
  const a2stg_shr_frac2_inv_part_9 = a2stg_shr_frac2_inv_part_8.or(a2stg_shr_frac2_inv_part.and(a3stg_frac2));
  m.at(source, 614, () => a2stg_shr_frac2_inv.connect(a2stg_shr_frac2_inv_part_9.not()));
  const a3stg_frac2_in_part = a2stg_shr_frac2_inv.xor(m.cat(...Array(64).fill(a2stg_sub_step)));
  m.at(source, 626, () => a3stg_frac2_in.connect(a3stg_frac2_in_part.not()));
  const a2stg_fracadd_in2_part = m.cat(...Array(64).fill(a2stg_fracadd_frac2_inv_shr1)).and(m.cat(m.lit(0, 1), a2stg_frac2.bits(63, 1)).not());
  const a2stg_fracadd_in2_part_1 = m.cat(...Array(64).fill(a2stg_fracadd_frac2_inv)).and(a2stg_frac2.not());
  m.at(source, 670, () => a2stg_fracadd_in2.connect(a2stg_fracadd_in2_part_1.or(a2stg_fracadd_in2_part).or(m.cat(...Array(64).fill(a2stg_fracadd_frac2)).and(a2stg_frac2))));
  m.at(source, 677, () => a2stg_fracadd.connect(a2stg_frac1.add(a2stg_fracadd_in2).resize(64).add(m.cat(m.lit(0, 63), a2stg_fracadd_cin)).resize(64)));
  m.at(source, 703, () => a2stg_expdec_tmp.connect(m.lit(0x20000000000000n, 54).shr(a2stg_exp)));
  m.at(source, 705, () => a2stg_expdec.connect(a2stg_expdec_tmp.and(m.cat(...Array(54).fill(a2stg_expdec_neq_0)))));
  const a3stg_ld0_dnrm_10_part = a3stg_faddsubopa.bits(0);
  const a3stg_ld0_dnrm_10_part_1 = a3stg_ld0_dnrm_10_part.not().and(a3stg_ld0_frac.bits(10, 0).orR());
  m.at(source, 728, () => a3stg_ld0_dnrm_10.connect(a3stg_ld0_dnrm_10_part.and(a3stg_ld0_frac.bits(10)).or(a3stg_ld0_dnrm_10_part_1)));
  m.at(source, 765, () => a3stg_fracadd.connect(a3stg_frac1.add(a3stg_frac2).resize(64).add(m.cat(m.lit(0, 63), a3stg_suba)).resize(64)));
  const a4stg_round_in_part = a3stg_fracadd.bits(63);
  const a4stg_round_in_part_1 = a3stg_fracadd.bits(62);
  const a4stg_round_in_part_2 = a3stg_fracadd.bits(61);
  m.at(source, 814, () => a4stg_round_in.connect(a4stg_round_in_part_2.or(a4stg_round_in_part_1).or(a4stg_round_in_part)));
  const a3stg_inc_exp_inv_part = a4stg_round_in_part.not();
  m.at(source, 818, () => a3stg_inc_exp_inv.connect(a3stg_inc_exp_inv_part));
  const a3stg_same_exp_inv_part = a3stg_inc_exp_inv_part.and(a4stg_round_in_part_1);
  const a3stg_same_exp_inv_part_1 = a3stg_same_exp_inv_part.or(a3stg_inc_exp_inv_part.and(a3stg_exp10_0_eq0));
  m.at(source, 820, () => a3stg_same_exp_inv.connect(a3stg_same_exp_inv_part_1.not()));
  const a3stg_dec_exp_inv_part = a3stg_exp10_0_eq0.not();
  const a3stg_dec_exp_inv_part_1 = a3stg_inc_exp_inv_part.and(a4stg_round_in_part_1.not()).and(a4stg_round_in_part_2);
  m.at(source, 823, () => a3stg_dec_exp_inv.connect(a3stg_dec_exp_inv_part_1.and(a3stg_dec_exp_inv_part).not()));
  m.at(source, 828, () => a3stg_inc_exp_inva.connect(a3stg_inc_exp_inv_part));
  const a3stg_fsame_exp_inv_part = a3stg_dec_exp_inv_part_1.and(a3stg_exp10_1_eq0).and(a3stg_exp_0);
  const a3stg_fsame_exp_inv_part_1 = a3stg_fsame_exp_inv_part.or(a3stg_same_exp_inv_part.and(a3stg_dec_exp_inv_part));
  m.at(source, 830, () => a3stg_fsame_exp_inv.connect(a3stg_fsame_exp_inv_part_1.not()));
  m.at(source, 839, () => a3stg_fdec_exp_inv.connect(a3stg_dec_exp_inv_part_1.and(a3stg_exp10_1_eq0.not()).not()));
  const a4stg_rnd_frac_pre1_in_part = a3stg_faddsubopa.bits(1).and(a6stg_step);
  const a4stg_rnd_frac_pre1_in_part_1 = m.cat(...Array(64).fill(a4stg_rnd_frac_pre1_in_part.and(a3stg_fdec_exp_inv.not())));
  m.at(source, 844, () => a4stg_rnd_frac_pre1_in.connect(a4stg_rnd_frac_pre1_in_part_1.and(m.cat(a3stg_fracadd.bits(61, 0), m.lit(0, 2)))));
  const a4stg_rnd_frac_pre3_in_part = m.cat(a3stg_fracadd.bits(62, 0), m.lit(0, 1));
  const a4stg_rnd_frac_pre3_in_part_1 = m.cat(...Array(64).fill(a4stg_rnd_frac_pre1_in_part.and(a3stg_fsame_exp_inv.not())));
  m.at(source, 859, () => a4stg_rnd_frac_pre3_in.connect(a4stg_rnd_frac_pre3_in_part_1.and(a4stg_rnd_frac_pre3_in_part)));
  const a4stg_rnd_frac_pre2_in_part = m.cat(...Array(64).fill(a4stg_fixtos_fxtod_inv.not().and(a6stg_step)));
  const a4stg_rnd_frac_pre2_in_part_1 = m.cat(...Array(64).fill(a3stg_fdtos_inv.not().and(a6stg_step))).and(a4stg_rnd_frac_pre3_in_part);
  const a4stg_rnd_frac_pre2_in_part_2 = m.cat(...Array(64).fill(a4stg_rnd_frac_add_inv.not().and(a6stg_step)));
  const a4stg_rnd_frac_pre2_in_part_3 = m.cat(...Array(64).fill(a4stg_rnd_frac_pre1_in_part.and(a3stg_inc_exp_inva.not())));
  const a4stg_rnd_frac_pre2_in_part_4 = a4stg_rnd_frac_pre2_in_part_3.and(a3stg_fracadd).or(a4stg_rnd_frac_pre2_in_part_2.and(a3stg_fracadd));
  const a4stg_rnd_frac_pre2_in_part_5 = a4stg_rnd_frac_pre2_in_part_4.or(a4stg_rnd_frac_pre2_in_part_1).or(a4stg_rnd_frac_pre2_in_part.and(a4stg_shl));
  m.at(source, 874, () => a4stg_rnd_frac_pre2_in.connect(a4stg_rnd_frac_pre2_in_part_5.or(a2stg_shr_frac2_inv_part.and(a4stg_rnd_frac))));
  const a4stg_shl_data_in_part = m.cat(...Array(64).fill(a3stg_denorma)).and(m.cat(m.lit(0, 1), a3stg_ld0_frac.bits(63, 1)));
  m.at(source, 906, () => a4stg_shl_data_in.connect(m.cat(...Array(64).fill(a3stg_denorm_inva)).and(a3stg_ld0_frac).or(a4stg_shl_data_in_part)));
  m.at(source, 932, () => a4stg_rnd_frac.connect(a4stg_rnd_frac_pre1.or(a4stg_rnd_frac_pre2).or(a4stg_rnd_frac_pre3)));
  m.at(source, 936, () => a4stg_rnd_frac_40.connect(a4stg_rnd_frac.bits(40)));
  m.at(source, 938, () => a4stg_rnd_frac_39.connect(a4stg_rnd_frac.bits(39)));
  m.at(source, 940, () => a4stg_rnd_frac_11.connect(a4stg_rnd_frac.bits(11)));
  m.at(source, 942, () => a4stg_rnd_frac_10.connect(a4stg_rnd_frac.bits(10)));
  m.at(source, 944, () => a4stg_frac_9_0_nx.connect(a4stg_rnd_frac.bits(9, 0).orR()));
  m.at(source, 946, () => a4stg_frac_dbl_nx.connect(a4stg_frac_9_0_nx.or(a4stg_rnd_frac.bits(10))));
  m.at(source, 948, () => a4stg_frac_38_0_nx.connect(a4stg_frac_dbl_nx.or(a4stg_rnd_frac.bits(38, 11).orR())));
  m.at(source, 950, () => a4stg_frac_sng_nx.connect(a4stg_frac_38_0_nx.or(a4stg_rnd_frac.bits(39))));
  m.at(source, 952, () => a4stg_frac_neq_0.connect(a4stg_frac_sng_nx.or(a4stg_rnd_frac.bits(63, 40).orR())));
  m.at(source, 954, () => a4stg_rndadd_tmp.connect(m.cat(m.lit(0, 1), a4stg_rnd_frac.bits(62, 11)).add(m.cat(m.lit(0, 23), a4stg_rnd_sng, m.lit(0, 28), a4stg_rnd_dbl)).resize(53)));
  m.at(source, 957, () => a4stg_rndadd_cout.connect(a4stg_rndadd_tmp.bits(52)));
  m.at(source, 959, () => a4stg_rndadd.connect(a4stg_rndadd_tmp.bits(51, 0)));
  m.at(source, 970, () => a4stg_shl_data_neq_0.connect(a4stg_shl_data.orR()));
  const a4stg_shl_tmp4_part = m.cat(
    m.cat(...Array(32).fill(a4stg_shl_cnt_dec54_3.bits(0))),
    m.cat(...Array(21).fill(a4stg_shl_cnt_dec54_3.bits(1))),
    m.cat(...Array(11).fill(a4stg_shl_cnt_dec54_3.bits(2)))
  );
  const a4stg_shl_tmp4_part_1 = a4stg_shl_tmp4_part.and(m.cat(a4stg_shl_data.bits(15, 0), m.lit(0, 32), m.lit(0, 16)));
  const a4stg_shl_tmp4_part_2 = m.cat(
    m.cat(...Array(32).fill(a4stg_shl_cnt_dec54_2.bits(0))),
    m.cat(...Array(21).fill(a4stg_shl_cnt_dec54_2.bits(1))),
    m.cat(...Array(11).fill(a4stg_shl_cnt_dec54_2.bits(2)))
  );
  const a4stg_shl_tmp4_part_3 = a4stg_shl_tmp4_part_2.and(m.cat(a4stg_shl_data.bits(31, 0), m.lit(0, 32)));
  const a4stg_shl_tmp4_part_4 = m.cat(
    m.cat(...Array(32).fill(a4stg_shl_cnt_dec54_1.bits(0))),
    m.cat(...Array(21).fill(a4stg_shl_cnt_dec54_1.bits(1))),
    m.cat(...Array(11).fill(a4stg_shl_cnt_dec54_1.bits(2)))
  );
  const a4stg_shl_tmp4_part_5 = a4stg_shl_tmp4_part_4.and(m.cat(a4stg_shl_data.bits(47, 0), m.lit(0, 16)));
  const a4stg_shl_tmp4_part_6 = m.cat(
    m.cat(...Array(32).fill(a4stg_shl_cnt_dec54_0.bits(0))),
    m.cat(...Array(21).fill(a4stg_shl_cnt_dec54_0.bits(1))),
    m.cat(...Array(11).fill(a4stg_shl_cnt_dec54_0.bits(2)))
  );
  const a4stg_shl_tmp4_part_7 = a4stg_shl_tmp4_part_6.and(a4stg_shl_data).or(a4stg_shl_tmp4_part_5);
  m.at(source, 972, () => a4stg_shl_tmp4.connect(a4stg_shl_tmp4_part_7.or(a4stg_shl_tmp4_part_3).or(a4stg_shl_tmp4_part_1)));
  m.at(source, 977, () => a4stg_shl.connect(a4stg_shl_tmp4.shlWrap(a4stg_shl_cnt.bits(3, 0))));
  const add_frac_out_part = m.cat(...Array(64).fill(a5stg_in_of)).and(m.cat(...Array(64).fill(a5stg_to_0)));
  const add_frac_out_part_1 = m.cat(...Array(64).fill(a5stg_frac_out_rnd_frac)).and(a5stg_rnd_frac);
  const add_frac_out_part_2 = m.cat(...Array(64).fill(a5stg_frac_out_rndadd)).and(m.cat(m.lit(0, 1), a5stg_rndadd, m.lit(0, 11)));
  const add_frac_out_part_3 = add_frac_out_part_2.or(add_frac_out_part_1).or(add_frac_out_part);
  m.at(source, 1029, () => add_frac_out.connect(add_frac_out_part_3.or(m.cat(...Array(64).fill(a5stg_frac_out_shl)).and(a5stg_shl))));
  m.at(source, 376, () => a1stg_in1.connect(i_a1stg_in1_q));
  i_a1stg_in1_si.connect(m.lit(0, 63));
  i_a1stg_in1a_din.connect(inq_in1.bits(54, 0));
  m.at(source, 388, () => a1stg_in1a.connect(i_a1stg_in1a_q));
  i_a1stg_in1a_si.connect(m.lit(0, 55));
  m.at(source, 400, () => a1stg_in2.connect(i_a1stg_in2_q));
  i_a1stg_in2_si.connect(m.lit(0, 64));
  i_a1stg_in2a_din.connect(inq_in2.bits(54, 0));
  m.at(source, 412, () => a1stg_in2a.connect(i_a1stg_in2a_q));
  i_a1stg_in2a_si.connect(m.lit(0, 55));
  m.at(source, 489, () => a2stg_frac1.connect(i_a2stg_frac1_q));
  i_a2stg_frac1_si.connect(m.lit(0, 64));
  m.at(source, 512, () => a2stg_frac2.connect(i_a2stg_frac2_q));
  i_a2stg_frac2_si.connect(m.lit(0, 64));
  m.at(source, 524, () => a2stg_frac2a.connect(i_a2stg_frac2a_q));
  i_a2stg_frac2a_si.connect(m.lit(0, 64));
  m.at(source, 633, () => a3stg_frac2.connect(i_a3stg_frac2_q));
  i_a3stg_frac2_si.connect(m.lit(0, 64));
  i_a3stg_frac1_din.connect(m.cat(m.lit(0, 1), a2stg_frac1.bits(63, 1)));
  m.at(source, 654, () => a3stg_frac1.connect(i_a3stg_frac1_q));
  i_a3stg_frac1_si.connect(m.lit(0, 64));
  m.at(source, 686, () => a3stg_ld0_frac.connect(i_a3stg_ld0_frac_q));
  i_a3stg_ld0_frac_si.connect(m.lit(0, 64));
  m.at(source, 712, () => a3stg_expdec.connect(i_a3stg_expdec_q));
  i_a3stg_expdec_si.connect(m.lit(0, 54));
  i_a3stg_denorm_din1.connect(m.cat(a3stg_ld0_frac.bits(63, 11), a3stg_ld0_dnrm_10));
  m.at(source, 753, () => a3stg_lead0.connect(i_a3stg_lead0_lead0));
  const i_astg_xtra_regs_din_part = a2stg_shr_cnt_in.bits(5);
  i_astg_xtra_regs_din.connect(m.cat(
    m.cat(...Array(4).fill(a2stg_shr_cnt_5_inv_in)),
    m.cat(...Array(4).fill(i_astg_xtra_regs_din_part)), a2stg_shr_cnt_in.bits(5, 3),
    m.cat(...Array(5).fill(a2stg_shr_cnt_in.bits(4))),
    m.cat(...Array(5).fill(a2stg_shr_cnt_in.bits(3))), a2stg_shr_cnt_in, a4stg_round_in,
    m.cat(...Array(2).fill(a2stg_shr_cnt_in.bits(2))),
    m.cat(...Array(2).fill(a2stg_shr_cnt_in.bits(1))),
    m.cat(...Array(2).fill(a2stg_shr_cnt_in.bits(0))),
    m.cat(...Array(3).fill(a4stg_shl_cnt_in.bits(6))),
    m.cat(...Array(3).fill(a4stg_shl_cnt_in.bits(7))),
    m.cat(...Array(3).fill(a4stg_shl_cnt_in.bits(8))),
    m.cat(...Array(3).fill(a4stg_shl_cnt_in.bits(9))), a4stg_shl_cnt_in.bits(5, 0),
    m.cat(...Array(3).fill(i_astg_xtra_regs_din_part)), a2stg_fracadd_frac2_inv_in,
    a2stg_fracadd_frac2_inv_shr1_in, a3stg_denorm_inva, a2stg_fsdtoix_nx, a2stg_fsdtoi_nx,
    m.lit(0, 1), a2stg_fracadd_cin_in, m.cat(...Array(2).fill(a3stg_sub_in))
  ));
  m.at(source, 790, () => a3stg_suba.connect(i_astg_xtra_regs_q.bits(0)));
  m.at(source, 790, () => a3stg_sub.connect(i_astg_xtra_regs_q.bits(1)));
  m.at(source, 790, () => a2stg_fracadd_cin.connect(i_astg_xtra_regs_q.bits(2)));
  m.at(source, 790, () => a3stg_fsdtoi_nx.connect(i_astg_xtra_regs_q.bits(4)));
  m.at(source, 790, () => a3stg_fsdtoix_nx.connect(i_astg_xtra_regs_q.bits(5)));
  m.at(source, 790, () => a4stg_denorm_inv.connect(i_astg_xtra_regs_q.bits(6)));
  m.at(source, 790, () => a2stg_fracadd_frac2_inv_shr1.connect(i_astg_xtra_regs_q.bits(7)));
  m.at(source, 790, () => a2stg_fracadd_frac2_inv.connect(i_astg_xtra_regs_q.bits(8)));
  m.at(source, 790, () => a2stg_shr_cnta_5.connect(i_astg_xtra_regs_q.bits(11, 9)));
  m.at(source, 790, () => a4stg_shl_cnt.connect(i_astg_xtra_regs_q.bits(17, 12)));
  m.at(source, 790, () => a4stg_shl_cnt_dec54_3.connect(i_astg_xtra_regs_q.bits(20, 18)));
  m.at(source, 790, () => a4stg_shl_cnt_dec54_2.connect(i_astg_xtra_regs_q.bits(23, 21)));
  m.at(source, 790, () => a4stg_shl_cnt_dec54_1.connect(i_astg_xtra_regs_q.bits(26, 24)));
  m.at(source, 790, () => a4stg_shl_cnt_dec54_0.connect(i_astg_xtra_regs_q.bits(29, 27)));
  m.at(source, 790, () => a2stg_shr_cnt_0.connect(i_astg_xtra_regs_q.bits(31, 30)));
  m.at(source, 790, () => a2stg_shr_cnt_1.connect(i_astg_xtra_regs_q.bits(33, 32)));
  m.at(source, 790, () => a2stg_shr_cnt_2.connect(i_astg_xtra_regs_q.bits(35, 34)));
  m.at(source, 790, () => a4stg_round.connect(i_astg_xtra_regs_q.bits(36)));
  m.at(source, 790, () => a2stg_shr_cnt.connect(i_astg_xtra_regs_q.bits(42, 37)));
  m.at(source, 790, () => a2stg_shr_cnt_3.connect(i_astg_xtra_regs_q.bits(47, 43)));
  m.at(source, 790, () => a2stg_shr_cnt_4.connect(i_astg_xtra_regs_q.bits(52, 48)));
  m.at(source, 790, () => a2stg_shr_cnta.connect(i_astg_xtra_regs_q.bits(55, 53)));
  m.at(source, 790, () => a2stg_shr_cnt_5.connect(i_astg_xtra_regs_q.bits(59, 56)));
  m.at(source, 790, () => a2stg_shr_cnt_5_inv.connect(i_astg_xtra_regs_q.bits(63, 60)));
  i_astg_xtra_regs_si.connect(m.lit(0, 64));
  m.at(source, 852, () => a4stg_rnd_frac_pre1.connect(i_a4stg_rnd_frac_pre1_q));
  i_a4stg_rnd_frac_pre1_si.connect(m.lit(0, 64));
  m.at(source, 867, () => a4stg_rnd_frac_pre3.connect(i_a4stg_rnd_frac_pre3_q));
  i_a4stg_rnd_frac_pre3_si.connect(m.lit(0, 64));
  m.at(source, 890, () => a4stg_rnd_frac_pre2.connect(i_a4stg_rnd_frac_pre2_q));
  i_a4stg_rnd_frac_pre2_si.connect(m.lit(0, 64));
  m.at(source, 916, () => a4stg_shl_data.connect(i_a4stg_shl_data_q));
  i_a4stg_shl_data_si.connect(m.lit(0, 64));
  i_a5stg_rndadd_din.connect(m.cat(
    a4stg_rndadd_cout, add_frac_out_rndadd, add_frac_out_rnd_frac, a4stg_in_of,
    add_frac_out_shl, a4stg_to_0, a4stg_rndadd
  ));
  m.at(source, 995, () => a5stg_rndadd.connect(i_a5stg_rndadd_q.bits(51, 0)));
  m.at(source, 995, () => a5stg_to_0.connect(i_a5stg_rndadd_q.bits(52)));
  m.at(source, 995, () => a5stg_frac_out_shl.connect(i_a5stg_rndadd_q.bits(53)));
  m.at(source, 995, () => a5stg_in_of.connect(i_a5stg_rndadd_q.bits(54)));
  m.at(source, 995, () => a5stg_frac_out_rnd_frac.connect(i_a5stg_rndadd_q.bits(55)));
  m.at(source, 995, () => a5stg_frac_out_rndadd.connect(i_a5stg_rndadd_q.bits(56)));
  m.at(source, 995, () => add_of_out_cout.connect(i_a5stg_rndadd_q.bits(57)));
  i_a5stg_rndadd_si.connect(m.lit(0, 58));
  m.at(source, 1010, () => a5stg_rnd_frac.connect(i_a5stg_rnd_frac_q));
  i_a5stg_rnd_frac_si.connect(m.lit(0, 64));
  m.at(source, 1022, () => a5stg_shl.connect(i_a5stg_shl_q));
  i_a5stg_shl_si.connect(m.lit(0, 64));
  const a2stg_nx_neq0_84_tmp_6_0_0_part = a2stg_nx_neq0_84_tmp_6_51_part.or(a2stg_nx_neq0_84_tmp_5.bits(10));
  a2stg_nx_neq0_84_tmp_6_0_0.connect(a2stg_nx_neq0_84_tmp_6_0_0_part.not());
  const a2stg_nx_neq0_84_tmp_6_1_1_part = a2stg_nx_neq0_84_tmp_6_51_part_2.or(a2stg_nx_neq0_84_tmp_5.bits(11));
  a2stg_nx_neq0_84_tmp_6_1_1.connect(a2stg_nx_neq0_84_tmp_6_1_1_part.not());
  m.at(source, 595, () => a2stg_nx_neq0_84_tmp_6.connect(m.cat(a2stg_nx_neq0_84_tmp_6_1_1, a2stg_nx_neq0_84_tmp_6_0_0)));
  astg_xtra_regs_3_3.connect(i_astg_xtra_regs_q.bits(3));
  m.at(source, 790, () => astg_xtra_regs.connect(m.cat(m.lit(0, 60), astg_xtra_regs_3_3, m.lit(0, 3))));
  so.connect(m.lit(0, 1));
}));
