// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: fpu_out.v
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
// T1-FPU/fpu_out.v:28 (fixed configuration)
import { defineModule } from '@circt/circt';
import fpu_out_ctlModule from './fpu_out_ctl.mjs';
import fpu_out_dpModule from './fpu_out_dp.mjs';

const source = "T1-FPU/fpu_out.v";
export default defineModule("fpu_out", m => m.at(source, 28, () => {
  const d8stg_fdiv_in = m.input("d8stg_fdiv_in", 1);
  const m6stg_fmul_in = m.input("m6stg_fmul_in", 1);
  const a6stg_fadd_in = m.input("a6stg_fadd_in", 1);
  const div_id_out_in = m.input("div_id_out_in", 10);
  const m6stg_id_in = m.input("m6stg_id_in", 10);
  const add_id_out_in = m.input("add_id_out_in", 10);
  const div_exc_out = m.input("div_exc_out", 5);
  const d8stg_fdivd = m.input("d8stg_fdivd", 1);
  const d8stg_fdivs = m.input("d8stg_fdivs", 1);
  const div_sign_out = m.input("div_sign_out", 1);
  const div_exp_out = m.input("div_exp_out", 11);
  const div_frac_out = m.input("div_frac_out", 52);
  const mul_exc_out = m.input("mul_exc_out", 5);
  const m6stg_fmul_dbl_dst = m.input("m6stg_fmul_dbl_dst", 1);
  const m6stg_fmuls = m.input("m6stg_fmuls", 1);
  const mul_sign_out = m.input("mul_sign_out", 1);
  const mul_exp_out = m.input("mul_exp_out", 11);
  const mul_frac_out = m.input("mul_frac_out", 52);
  const add_exc_out = m.input("add_exc_out", 5);
  const a6stg_fcmpop = m.input("a6stg_fcmpop", 1);
  const add_cc_out = m.input("add_cc_out", 2);
  const add_fcc_out = m.input("add_fcc_out", 2);
  const a6stg_dbl_dst = m.input("a6stg_dbl_dst", 1);
  const a6stg_sng_dst = m.input("a6stg_sng_dst", 1);
  const a6stg_long_dst = m.input("a6stg_long_dst", 1);
  const a6stg_int_dst = m.input("a6stg_int_dst", 1);
  const add_sign_out = m.input("add_sign_out", 1);
  const add_exp_out = m.input("add_exp_out", 11);
  const add_frac_out = m.input("add_frac_out", 64);
  const arst_l = m.input("arst_l", 1);
  const grst_l = m.input("grst_l", 1);
  const rclk = m.input("rclk", 1);
  const fp_cpx_req_cq = m.output("fp_cpx_req_cq", 8);
  const add_dest_rdy = m.output("add_dest_rdy", 1);
  const mul_dest_rdy = m.output("mul_dest_rdy", 1);
  const div_dest_rdy = m.output("div_dest_rdy", 1);
  const fp_cpx_data_ca = m.output("fp_cpx_data_ca", 145);
  const se = m.input("se", 1);
  const si = m.input("si", 1);
  const so = m.output("so", 1);

  const req_thread = m.wire("req_thread", 2);
  const dest_rdy = m.wire("dest_rdy", 3);
  const scan_out_fpu_out_ctl = m.wire("scan_out_fpu_out_ctl", 1);
  const fpu_out_ctl_fp_cpx_req_cq = m.wire("fpu_out_ctl_fp_cpx_req_cq", 8);
  const fpu_out_ctl_req_thread = m.wire("fpu_out_ctl_req_thread", 2);
  const fpu_out_ctl_dest_rdy = m.wire("fpu_out_ctl_dest_rdy", 3);
  const fpu_out_dp_fp_cpx_data_ca = m.wire("fpu_out_dp_fp_cpx_data_ca", 145);

  const fpu_out_ctl = m.instance("fpu_out_ctl", fpu_out_ctlModule);
  fpu_out_ctl.field("d8stg_fdiv_in").connect(d8stg_fdiv_in);
  fpu_out_ctl.field("m6stg_fmul_in").connect(m6stg_fmul_in);
  fpu_out_ctl.field("a6stg_fadd_in").connect(a6stg_fadd_in);
  fpu_out_ctl.field("div_id_out_in").connect(div_id_out_in);
  fpu_out_ctl.field("m6stg_id_in").connect(m6stg_id_in);
  fpu_out_ctl.field("add_id_out_in").connect(add_id_out_in);
  fpu_out_ctl.field("arst_l").connect(arst_l);
  fpu_out_ctl.field("grst_l").connect(grst_l);
  fpu_out_ctl.field("rclk").connect(rclk);
  fpu_out_ctl_fp_cpx_req_cq.connect(fpu_out_ctl.field("fp_cpx_req_cq"));
  fpu_out_ctl_req_thread.connect(fpu_out_ctl.field("req_thread"));
  fpu_out_ctl_dest_rdy.connect(fpu_out_ctl.field("dest_rdy"));
  add_dest_rdy.connect(fpu_out_ctl.field("add_dest_rdy"));
  mul_dest_rdy.connect(fpu_out_ctl.field("mul_dest_rdy"));
  div_dest_rdy.connect(fpu_out_ctl.field("div_dest_rdy"));
  fpu_out_ctl.field("se").connect(se);
  fpu_out_ctl.field("si").connect(si);
  scan_out_fpu_out_ctl.connect(fpu_out_ctl.field("so"));

  const fpu_out_dp = m.instance("fpu_out_dp", fpu_out_dpModule);
  fpu_out_dp.field("dest_rdy").connect(dest_rdy);
  fpu_out_dp.field("req_thread").connect(req_thread);
  fpu_out_dp.field("div_exc_out").connect(div_exc_out);
  fpu_out_dp.field("d8stg_fdivd").connect(d8stg_fdivd);
  fpu_out_dp.field("d8stg_fdivs").connect(d8stg_fdivs);
  fpu_out_dp.field("div_sign_out").connect(div_sign_out);
  fpu_out_dp.field("div_exp_out").connect(div_exp_out);
  fpu_out_dp.field("div_frac_out").connect(div_frac_out);
  fpu_out_dp.field("mul_exc_out").connect(mul_exc_out);
  fpu_out_dp.field("m6stg_fmul_dbl_dst").connect(m6stg_fmul_dbl_dst);
  fpu_out_dp.field("m6stg_fmuls").connect(m6stg_fmuls);
  fpu_out_dp.field("mul_sign_out").connect(mul_sign_out);
  fpu_out_dp.field("mul_exp_out").connect(mul_exp_out);
  fpu_out_dp.field("mul_frac_out").connect(mul_frac_out);
  fpu_out_dp.field("add_exc_out").connect(add_exc_out);
  fpu_out_dp.field("a6stg_fcmpop").connect(a6stg_fcmpop);
  fpu_out_dp.field("add_cc_out").connect(add_cc_out);
  fpu_out_dp.field("add_fcc_out").connect(add_fcc_out);
  fpu_out_dp.field("a6stg_dbl_dst").connect(a6stg_dbl_dst);
  fpu_out_dp.field("a6stg_sng_dst").connect(a6stg_sng_dst);
  fpu_out_dp.field("a6stg_long_dst").connect(a6stg_long_dst);
  fpu_out_dp.field("a6stg_int_dst").connect(a6stg_int_dst);
  fpu_out_dp.field("add_sign_out").connect(add_sign_out);
  fpu_out_dp.field("add_exp_out").connect(add_exp_out);
  fpu_out_dp.field("add_frac_out").connect(add_frac_out);
  fpu_out_dp.field("rclk").connect(rclk);
  fpu_out_dp_fp_cpx_data_ca.connect(fpu_out_dp.field("fp_cpx_data_ca"));
  fpu_out_dp.field("se").connect(se);
  fpu_out_dp.field("si").connect(scan_out_fpu_out_ctl);
  so.connect(fpu_out_dp.field("so"));

  m.at(source, 158, () => fp_cpx_req_cq.connect(fpu_out_ctl_fp_cpx_req_cq));
  m.at(source, 159, () => req_thread.connect(fpu_out_ctl_req_thread));
  m.at(source, 160, () => dest_rdy.connect(fpu_out_ctl_dest_rdy));
  m.at(source, 199, () => fp_cpx_data_ca.connect(fpu_out_dp_fp_cpx_data_ca));
}));
