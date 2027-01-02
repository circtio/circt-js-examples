// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_exu_ecl_mdqctl.v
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
// T1-CPU/exu/sparc_exu_ecl_mdqctl.v:42 (fixed configuration)
import { defineModule } from '@circt/circt';
import mux2ds_241Module from './mux2ds_241.mjs';
import dffr_s_69Module from './dffr_s_69.mjs';
import dff_sModule from './dff_s.mjs';
import dff_s_67Module from './dff_s_67.mjs';

const source = "T1-CPU/exu/sparc_exu_ecl_mdqctl.v";
export default defineModule("sparc_exu_ecl_mdqctl", m => m.at(source, 42, () => {
  const mdqctl_divcntl_input_vld = m.output("mdqctl_divcntl_input_vld", 1);
  const mdqctl_divcntl_reset_div = m.output("mdqctl_divcntl_reset_div", 1);
  const mdqctl_divcntl_muldone = m.output("mdqctl_divcntl_muldone", 1);
  const ecl_div_div64 = m.output("ecl_div_div64", 1);
  const ecl_div_signed_div = m.output("ecl_div_signed_div", 1);
  const ecl_div_muls = m.output("ecl_div_muls", 1);
  const mdqctl_wb_divthr_g = m.output("mdqctl_wb_divthr_g", 2);
  const mdqctl_wb_divrd_g = m.output("mdqctl_wb_divrd_g", 5);
  const mdqctl_wb_multhr_g = m.output("mdqctl_wb_multhr_g", 2);
  const mdqctl_wb_mulrd_g = m.output("mdqctl_wb_mulrd_g", 5);
  const mdqctl_wb_divsetcc_g = m.output("mdqctl_wb_divsetcc_g", 1);
  const mdqctl_wb_mulsetcc_g = m.output("mdqctl_wb_mulsetcc_g", 1);
  const mdqctl_wb_yreg_shift_g = m.output("mdqctl_wb_yreg_shift_g", 1);
  const exu_mul_input_vld = m.output("exu_mul_input_vld", 1);
  const mdqctl_wb_yreg_wen_g = m.output("mdqctl_wb_yreg_wen_g", 1);
  const ecl_div_mul_sext_rs1_e = m.output("ecl_div_mul_sext_rs1_e", 1);
  const ecl_div_mul_sext_rs2_e = m.output("ecl_div_mul_sext_rs2_e", 1);
  const ecl_div_mul_get_new_data = m.output("ecl_div_mul_get_new_data", 1);
  const ecl_div_mul_keep_data = m.output("ecl_div_mul_keep_data", 1);
  const ecl_div_mul_get_32bit_data = m.output("ecl_div_mul_get_32bit_data", 1);
  const ecl_div_mul_wen = m.output("ecl_div_mul_wen", 1);
  const div_zero_m = m.output("div_zero_m", 1);
  const clk = m.input("clk", 1);
  const se = m.input("se", 1);
  const reset = m.input("reset", 1);
  const ifu_exu_muldivop_d = m.input("ifu_exu_muldivop_d", 5);
  const tid_d = m.input("tid_d", 2);
  const ifu_exu_rd_d = m.input("ifu_exu_rd_d", 5);
  const tid_w1 = m.input("tid_w1", 2);
  const flush_w1 = m.input("flush_w1", 1);
  const ifu_exu_inst_vld_w = m.input("ifu_exu_inst_vld_w", 1);
  const wb_divcntl_ack_g = m.input("wb_divcntl_ack_g", 1);
  const divcntl_wb_req_g = m.input("divcntl_wb_req_g", 1);
  const byp_alu_rs1_data_31_e = m.input("byp_alu_rs1_data_31_e", 1);
  const byp_alu_rs2_data_31_e = m.input("byp_alu_rs2_data_31_e", 1);
  const mul_exu_ack = m.input("mul_exu_ack", 1);
  const ecl_div_sel_div = m.input("ecl_div_sel_div", 1);
  const ifu_exu_muls_d = m.input("ifu_exu_muls_d", 1);
  const div_ecl_detect_zero_high = m.input("div_ecl_detect_zero_high", 1);
  const div_ecl_detect_zero_low = m.input("div_ecl_detect_zero_low", 1);
  const ifu_tlu_flush_w = m.input("ifu_tlu_flush_w", 1);
  const early_flush_w = m.input("early_flush_w", 1);

  const div_data_next = m.wire("div_data_next", 12);
  const div_data = m.wire("div_data", 12);
  const new_div_vld = m.wire("new_div_vld", 1);
  const curr_div_vld = m.wire("curr_div_vld", 1);
  const div_input_data_d = m.wire("div_input_data_d", 12);
  const mul_input_data_d = m.wire("mul_input_data_d", 10);
  const mul_data = m.wire("mul_data", 10);
  const mul_data_next = m.wire("mul_data_next", 10);
  const new_mul_d = m.wire("new_mul_d", 1);
  const kill_thr_mul = m.wire("kill_thr_mul", 1);
  const mul_kill = m.wire("mul_kill", 1);
  const invalid_mul_w = m.wire("invalid_mul_w", 1);
  const div_kill = m.wire("div_kill", 1);
  const kill_thr_div = m.wire("kill_thr_div", 1);
  const mul_ready_next = m.wire("mul_ready_next", 1);
  const mul_ready = m.wire("mul_ready", 1);
  const mul_done_valid_c0 = m.wire("mul_done_valid_c0", 1);
  const mul_done_valid_c1 = m.wire("mul_done_valid_c1", 1);
  const mul_done_ack = m.wire("mul_done_ack", 1);
  const mul_done_c0 = m.wire("mul_done_c0", 1);
  const mul_done_c1 = m.wire("mul_done_c1", 1);
  const mul_done_c2 = m.wire("mul_done_c2", 1);
  const mul_done_c3 = m.wire("mul_done_c3", 1);
  const isdiv_e_valid = m.wire("isdiv_e_valid", 1);
  const isdiv_m_valid = m.wire("isdiv_m_valid", 1);
  const ismul_e_valid = m.wire("ismul_e_valid", 1);
  const ismul_m_valid = m.wire("ismul_m_valid", 1);
  const isdiv_e = m.wire("isdiv_e", 1);
  const isdiv_m = m.wire("isdiv_m", 1);
  const isdiv_w = m.wire("isdiv_w", 1);
  const ismul_e = m.wire("ismul_e", 1);
  const ismul_m = m.wire("ismul_m", 1);
  const ismul_w = m.wire("ismul_w", 1);
  const div_used = m.wire("div_used", 1);
  const invalid_div_w = m.wire("invalid_div_w", 1);
  const div_zero_e = m.wire("div_zero_e", 1);
  const go_mul_done = m.wire("go_mul_done", 1);
  const stay_mul_done = m.wire("stay_mul_done", 1);
  const mul_done = m.wire("mul_done", 1);
  const next_mul_done = m.wire("next_mul_done", 1);
  const div_zero_unqual_m = m.wire("div_zero_unqual_m", 1);
  const div_data_mux_dout = m.wire("div_data_mux_dout", 12);
  const div_data_mux_in0 = m.wire("div_data_mux_in0", 12);
  const div_data_mux_sel0 = m.wire("div_data_mux_sel0", 1);
  const div_data_dff_q = m.wire("div_data_dff_q", 12);
  const div_data_dff_si = m.wire("div_data_dff_si", 12);
  const div_zero_e2m_si = m.wire("div_zero_e2m_si", 1);
  const isdiv_d2e_si = m.wire("isdiv_d2e_si", 1);
  const isdiv_e2m_si = m.wire("isdiv_e2m_si", 1);
  const isdiv_m2w_si = m.wire("isdiv_m2w_si", 1);
  const ismul_d2e_din = m.wire("ismul_d2e_din", 1);
  const ismul_d2e_si = m.wire("ismul_d2e_si", 1);
  const ismul_e2m_si = m.wire("ismul_e2m_si", 1);
  const ismul_m2w_si = m.wire("ismul_m2w_si", 1);
  const mul_data_dff_q = m.wire("mul_data_dff_q", 10);
  const mul_data_dff_si = m.wire("mul_data_dff_si", 10);
  const mul_ready_dff_si = m.wire("mul_ready_dff_si", 1);
  const dff_done_ack2c0_si = m.wire("dff_done_ack2c0_si", 1);
  const dff_done_c02c1_si = m.wire("dff_done_c02c1_si", 1);
  const dff_done_c1c2_si = m.wire("dff_done_c1c2_si", 1);
  const dff_done_c22c3_si = m.wire("dff_done_c22c3_si", 1);
  const dff_done_c32c4_si = m.wire("dff_done_c32c4_si", 1);
  const mulstate_dff_si = m.wire("mulstate_dff_si", 1);

  const div_data_mux = m.instance("div_data_mux", mux2ds_241Module, { SIZE: 12 });
  div_data_mux_dout.connect(div_data_mux.field("dout"));
  div_data_mux.field("in0").connect(div_data_mux_in0);
  div_data_mux.field("in1").connect(div_input_data_d);
  div_data_mux.field("sel0").connect(div_data_mux_sel0);
  div_data_mux.field("sel1").connect(new_div_vld);

  const div_data_dff = m.instance("div_data_dff", dffr_s_69Module, { SIZE: 12 });
  div_data_dff.field("din").connect(div_data_next);
  div_data_dff.field("clk").connect(clk);
  div_data_dff.field("rst").connect(reset);
  div_data_dff_q.connect(div_data_dff.field("q"));
  div_data_dff.field("se").connect(se);
  div_data_dff.field("si").connect(div_data_dff_si);

  const div_zero_e2m = m.instance("div_zero_e2m", dff_sModule, { SIZE: 1 });
  div_zero_e2m.field("din").connect(div_zero_e);
  div_zero_e2m.field("clk").connect(clk);
  div_zero_unqual_m.connect(div_zero_e2m.field("q"));
  div_zero_e2m.field("se").connect(se);
  div_zero_e2m.field("si").connect(div_zero_e2m_si);

  const isdiv_d2e = m.instance("isdiv_d2e", dff_sModule, { SIZE: 1 });
  isdiv_d2e.field("din").connect(new_div_vld);
  isdiv_d2e.field("clk").connect(clk);
  isdiv_e.connect(isdiv_d2e.field("q"));
  isdiv_d2e.field("se").connect(se);
  isdiv_d2e.field("si").connect(isdiv_d2e_si);

  const isdiv_e2m = m.instance("isdiv_e2m", dff_sModule, { SIZE: 1 });
  isdiv_e2m.field("din").connect(isdiv_e_valid);
  isdiv_e2m.field("clk").connect(clk);
  isdiv_m.connect(isdiv_e2m.field("q"));
  isdiv_e2m.field("se").connect(se);
  isdiv_e2m.field("si").connect(isdiv_e2m_si);

  const isdiv_m2w = m.instance("isdiv_m2w", dff_sModule, { SIZE: 1 });
  isdiv_m2w.field("din").connect(isdiv_m_valid);
  isdiv_m2w.field("clk").connect(clk);
  isdiv_w.connect(isdiv_m2w.field("q"));
  isdiv_m2w.field("se").connect(se);
  isdiv_m2w.field("si").connect(isdiv_m2w_si);

  const ismul_d2e = m.instance("ismul_d2e", dff_sModule, { SIZE: 1 });
  ismul_d2e.field("din").connect(ismul_d2e_din);
  ismul_d2e.field("clk").connect(clk);
  ismul_e.connect(ismul_d2e.field("q"));
  ismul_d2e.field("se").connect(se);
  ismul_d2e.field("si").connect(ismul_d2e_si);

  const ismul_e2m = m.instance("ismul_e2m", dff_sModule, { SIZE: 1 });
  ismul_e2m.field("din").connect(ismul_e_valid);
  ismul_e2m.field("clk").connect(clk);
  ismul_m.connect(ismul_e2m.field("q"));
  ismul_e2m.field("se").connect(se);
  ismul_e2m.field("si").connect(ismul_e2m_si);

  const ismul_m2w = m.instance("ismul_m2w", dff_sModule, { SIZE: 1 });
  ismul_m2w.field("din").connect(ismul_m_valid);
  ismul_m2w.field("clk").connect(clk);
  ismul_w.connect(ismul_m2w.field("q"));
  ismul_m2w.field("se").connect(se);
  ismul_m2w.field("si").connect(ismul_m2w_si);

  const mul_data_dff = m.instance("mul_data_dff", dff_s_67Module, { SIZE: 10 });
  mul_data_dff.field("din").connect(mul_data_next);
  mul_data_dff.field("clk").connect(clk);
  mul_data_dff_q.connect(mul_data_dff.field("q"));
  mul_data_dff.field("se").connect(se);
  mul_data_dff.field("si").connect(mul_data_dff_si);

  const mul_ready_dff = m.instance("mul_ready_dff", dff_sModule, { SIZE: 1 });
  mul_ready_dff.field("din").connect(mul_ready_next);
  mul_ready_dff.field("clk").connect(clk);
  mul_ready.connect(mul_ready_dff.field("q"));
  mul_ready_dff.field("se").connect(se);
  mul_ready_dff.field("si").connect(mul_ready_dff_si);

  const dff_done_ack2c0 = m.instance("dff_done_ack2c0", dff_sModule, { SIZE: 1 });
  dff_done_ack2c0.field("din").connect(mul_done_ack);
  dff_done_ack2c0.field("clk").connect(clk);
  mul_done_c0.connect(dff_done_ack2c0.field("q"));
  dff_done_ack2c0.field("se").connect(se);
  dff_done_ack2c0.field("si").connect(dff_done_ack2c0_si);

  const dff_done_c02c1 = m.instance("dff_done_c02c1", dff_sModule, { SIZE: 1 });
  dff_done_c02c1.field("din").connect(mul_done_valid_c0);
  dff_done_c02c1.field("clk").connect(clk);
  mul_done_c1.connect(dff_done_c02c1.field("q"));
  dff_done_c02c1.field("se").connect(se);
  dff_done_c02c1.field("si").connect(dff_done_c02c1_si);

  const dff_done_c1c2 = m.instance("dff_done_c1c2", dff_sModule, { SIZE: 1 });
  dff_done_c1c2.field("din").connect(mul_done_valid_c1);
  dff_done_c1c2.field("clk").connect(clk);
  mul_done_c2.connect(dff_done_c1c2.field("q"));
  dff_done_c1c2.field("se").connect(se);
  dff_done_c1c2.field("si").connect(dff_done_c1c2_si);

  const dff_done_c22c3 = m.instance("dff_done_c22c3", dff_sModule, { SIZE: 1 });
  dff_done_c22c3.field("din").connect(mul_done_c2);
  dff_done_c22c3.field("clk").connect(clk);
  mul_done_c3.connect(dff_done_c22c3.field("q"));
  dff_done_c22c3.field("se").connect(se);
  dff_done_c22c3.field("si").connect(dff_done_c22c3_si);

  const dff_done_c32c4 = m.instance("dff_done_c32c4", dff_sModule, { SIZE: 1 });
  dff_done_c32c4.field("din").connect(mul_done_c3);
  dff_done_c32c4.field("clk").connect(clk);
  ecl_div_mul_wen.connect(dff_done_c32c4.field("q"));
  dff_done_c32c4.field("se").connect(se);
  dff_done_c32c4.field("si").connect(dff_done_c32c4_si);

  const mulstate_dff = m.instance("mulstate_dff", dff_sModule, { SIZE: 1 });
  mulstate_dff.field("din").connect(next_mul_done);
  mulstate_dff.field("clk").connect(clk);
  mul_done.connect(mulstate_dff.field("q"));
  mulstate_dff.field("se").connect(se);
  mulstate_dff.field("si").connect(mulstate_dff_si);

  m.at(source, 158, () => div_used.connect(divcntl_wb_req_g.and(wb_divcntl_ack_g).and(ecl_div_sel_div)));
  m.at(source, 160, () => new_div_vld.connect(ifu_exu_muls_d.or(ifu_exu_muldivop_d.bits(3))));
  const div_input_data_d_part = ifu_exu_muldivop_d.bits(0);
  const div_input_data_d_part_1 = ifu_exu_muldivop_d.bits(1);
  const div_input_data_d_part_2 = ifu_exu_muldivop_d.bits(2);
  m.at(source, 162, () => div_input_data_d.connect(m.cat(
    m.lit(1, 1), ifu_exu_muls_d, div_input_data_d_part_2, div_input_data_d_part_1,
    div_input_data_d_part, ifu_exu_rd_d, tid_d
  )));
  const div_zero_e_part = div_data.bits(10);
  const div_zero_e_part_1 = isdiv_e.and(div_ecl_detect_zero_high).and(div_ecl_detect_zero_low);
  m.at(source, 179, () => div_zero_e.connect(div_zero_e_part_1.and(div_zero_e_part.not())));
  const invalid_div_w_part = ifu_exu_inst_vld_w.not();
  m.at(source, 180, () => invalid_div_w.connect(isdiv_w.and(invalid_div_w_part.or(ifu_tlu_flush_w).or(early_flush_w))));
  const kill_thr_div_part = tid_w1.bits(0);
  const kill_thr_div_part_1 = tid_w1.bits(1);
  m.at(source, 181, () => kill_thr_div.connect(div_data.bits(1).xor(kill_thr_div_part_1).not().and(div_data.bits(0).xor(kill_thr_div_part).not())));
  m.at(source, 182, () => div_kill.connect(flush_w1.and(kill_thr_div).or(invalid_div_w).or(new_div_vld)));
  const curr_div_vld_part = div_kill.not();
  const curr_div_vld_part_1 = div_data.bits(11);
  const curr_div_vld_part_2 = curr_div_vld_part_1.and(div_zero_m.not()).and(curr_div_vld_part);
  m.at(source, 183, () => curr_div_vld.connect(curr_div_vld_part_2.and(div_used.not())));
  m.at(source, 186, () => div_zero_m.connect(div_zero_unqual_m.and(isdiv_m)));
  m.at(source, 196, () => isdiv_e_valid.connect(isdiv_e.and(curr_div_vld_part)));
  m.at(source, 197, () => isdiv_m_valid.connect(isdiv_m.and(curr_div_vld_part)));
  m.at(source, 200, () => mdqctl_divcntl_reset_div.connect(curr_div_vld_part_1.not().or(div_kill)));
  m.at(source, 201, () => mdqctl_divcntl_input_vld.connect(isdiv_e));
  m.at(source, 204, () => ecl_div_div64.connect(div_data.bits(9)));
  m.at(source, 205, () => ecl_div_signed_div.connect(div_data.bits(8)));
  m.at(source, 206, () => ecl_div_muls.connect(div_zero_e_part));
  m.at(source, 209, () => mdqctl_wb_divrd_g.connect(div_data.bits(6, 2)));
  m.at(source, 210, () => mdqctl_wb_divthr_g.connect(div_data.bits(1, 0)));
  m.at(source, 211, () => mdqctl_wb_divsetcc_g.connect(div_data.bits(7).or(div_zero_e_part)));
  m.at(source, 212, () => mdqctl_wb_yreg_shift_g.connect(div_used.and(div_zero_e_part)));
  const ismul_e_valid_part = mul_kill.not();
  m.at(source, 228, () => ismul_e_valid.connect(ismul_e.and(ismul_e_valid_part)));
  const ismul_m_valid_part = ismul_e.not();
  m.at(source, 229, () => ismul_m_valid.connect(ismul_m.and(ismul_e_valid_part).and(ismul_m_valid_part)));
  m.at(source, 233, () => new_mul_d.connect(ifu_exu_muldivop_d.bits(4)));
  m.at(source, 235, () => mul_input_data_d.connect(m.cat(
    div_input_data_d_part_2, div_input_data_d_part_1, div_input_data_d_part, ifu_exu_rd_d,
    tid_d
  )));
  m.at(source, 240, () => mul_data_next.connect(m.mux(new_mul_d, mul_input_data_d, mul_data)));
  m.at(source, 246, () => kill_thr_mul.connect(mul_data.bits(1).xor(kill_thr_div_part_1).not().and(mul_data.bits(0).xor(kill_thr_div_part).not())));
  m.at(source, 247, () => mul_kill.connect(flush_w1.and(kill_thr_mul).or(reset)));
  m.at(source, 248, () => invalid_mul_w.connect(ismul_w.and(invalid_div_w_part)));
  m.at(source, 251, () => ecl_div_mul_keep_data.connect(ismul_m_valid_part));
  const ecl_div_mul_get_new_data_part = mul_data.bits(9);
  m.at(source, 252, () => ecl_div_mul_get_new_data.connect(ismul_e.and(ecl_div_mul_get_new_data_part)));
  const ecl_div_mul_get_32bit_data_part = ecl_div_mul_get_new_data_part.not();
  m.at(source, 253, () => ecl_div_mul_get_32bit_data.connect(ismul_e.and(ecl_div_mul_get_32bit_data_part)));
  const ecl_div_mul_sext_rs1_e_part = mul_data.bits(8);
  m.at(source, 254, () => ecl_div_mul_sext_rs1_e.connect(byp_alu_rs1_data_31_e.and(ecl_div_mul_sext_rs1_e_part)));
  m.at(source, 255, () => ecl_div_mul_sext_rs2_e.connect(byp_alu_rs2_data_31_e.and(ecl_div_mul_sext_rs1_e_part)));
  m.at(source, 258, () => mdqctl_wb_yreg_wen_g.connect(ecl_div_mul_get_32bit_data_part.and(ecl_div_mul_wen)));
  m.at(source, 259, () => mdqctl_wb_multhr_g.connect(mul_data.bits(1, 0)));
  m.at(source, 260, () => mdqctl_wb_mulsetcc_g.connect(mul_data.bits(7)));
  m.at(source, 261, () => mdqctl_wb_mulrd_g.connect(mul_data.bits(6, 2)));
  const mul_ready_next_part = invalid_mul_w.not();
  const mul_ready_next_part_1 = mul_ready.and(mul_exu_ack.not()).and(ismul_e_valid_part).and(ismul_m_valid_part);
  m.at(source, 264, () => mul_ready_next.connect(ismul_e_valid.or(mul_ready_next_part_1.and(mul_ready_next_part))));
  m.at(source, 267, () => exu_mul_input_vld.connect(mul_ready));
  const mul_done_ack_part = mul_ready.and(ismul_e_valid_part).and(ismul_m_valid_part).and(mul_exu_ack);
  m.at(source, 270, () => mul_done_ack.connect(mul_done_ack_part.and(mul_ready_next_part)));
  m.at(source, 274, () => mul_done_valid_c0.connect(mul_done_c0.and(ismul_e_valid_part).and(mul_ready_next_part).and(ismul_m_valid_part)));
  m.at(source, 278, () => mul_done_valid_c1.connect(mul_done_c1.and(ismul_e_valid_part).and(ismul_m_valid_part)));
  m.at(source, 287, () => go_mul_done.connect(mul_done.not().and(ecl_div_mul_wen)));
  m.at(source, 288, () => stay_mul_done.connect(mul_done.and(wb_divcntl_ack_g.not().or(ecl_div_sel_div))));
  m.at(source, 289, () => next_mul_done.connect(reset.not().and(go_mul_done.or(stay_mul_done))));
  m.at(source, 291, () => mdqctl_divcntl_muldone.connect(mul_done));
  m.at(source, 169, () => div_data_next.connect(div_data_mux_dout));
  div_data_mux_in0.connect(m.cat(curr_div_vld, div_data.bits(10, 0)));
  div_data_mux_sel0.connect(new_div_vld.not());
  m.at(source, 175, () => div_data.connect(div_data_dff_q));
  div_data_dff_si.connect(m.lit(0, 12));
  div_zero_e2m_si.connect(m.lit(0, 1));
  isdiv_d2e_si.connect(m.lit(0, 1));
  isdiv_e2m_si.connect(m.lit(0, 1));
  isdiv_m2w_si.connect(m.lit(0, 1));
  ismul_d2e_din.connect(ifu_exu_muldivop_d.bits(4));
  ismul_d2e_si.connect(m.lit(0, 1));
  ismul_e2m_si.connect(m.lit(0, 1));
  ismul_m2w_si.connect(m.lit(0, 1));
  m.at(source, 242, () => mul_data.connect(mul_data_dff_q));
  mul_data_dff_si.connect(m.lit(0, 10));
  mul_ready_dff_si.connect(m.lit(0, 1));
  dff_done_ack2c0_si.connect(m.lit(0, 1));
  dff_done_c02c1_si.connect(m.lit(0, 1));
  dff_done_c1c2_si.connect(m.lit(0, 1));
  dff_done_c22c3_si.connect(m.lit(0, 1));
  dff_done_c32c4_si.connect(m.lit(0, 1));
  mulstate_dff_si.connect(m.lit(0, 1));
}));
