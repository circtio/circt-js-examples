// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_exu_div.v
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
// T1-CPU/exu/sparc_exu_div.v:25 (fixed configuration)
import { defineModule } from '@circt/circt';
import dp_buffer_150Module from './dp_buffer_150.mjs';
import dp_mux2esModule from './dp_mux2es.mjs';
import dp_mux2es_59Module from './dp_mux2es_59.mjs';
import sparc_exu_div_32eqlModule from './sparc_exu_div_32eql.mjs';
import sparc_exu_aluor32Module from './sparc_exu_aluor32.mjs';
import mux4ds_92Module from './mux4ds_92.mjs';
import mux3ds_151Module from './mux3ds_151.mjs';
import dff_s_152Module from './dff_s_152.mjs';
import mux3ds_127Module from './mux3ds_127.mjs';
import dff_s_61Module from './dff_s_61.mjs';
import sparc_exu_aluadder64Module from './sparc_exu_aluadder64.mjs';
import sparc_exu_alusprModule from './sparc_exu_aluspr.mjs';
import sparc_exu_div_yregModule from './sparc_exu_div_yreg.mjs';

const source = "T1-CPU/exu/sparc_exu_div.v";
export default defineModule("sparc_exu_div", m => m.at(source, 25, () => {
  const so = m.output("so", 1);
  const div_ecl_xin_msb_l = m.output("div_ecl_xin_msb_l", 1);
  const div_ecl_x_msb = m.output("div_ecl_x_msb", 1);
  const div_ecl_d_msb = m.output("div_ecl_d_msb", 1);
  const div_ecl_cout64 = m.output("div_ecl_cout64", 1);
  const div_ecl_cout32 = m.output("div_ecl_cout32", 1);
  const div_ecl_gencc_in_msb_l = m.output("div_ecl_gencc_in_msb_l", 1);
  const div_ecl_gencc_in_31 = m.output("div_ecl_gencc_in_31", 1);
  const div_ecl_upper32_equal = m.output("div_ecl_upper32_equal", 1);
  const div_ecl_low32_nonzero = m.output("div_ecl_low32_nonzero", 1);
  const div_ecl_dividend_msb = m.output("div_ecl_dividend_msb", 1);
  const div_byp_muldivout_g = m.output("div_byp_muldivout_g", 64);
  const div_byp_yreg_e = m.output("div_byp_yreg_e", 32);
  const div_ecl_yreg_0_l = m.output("div_ecl_yreg_0_l", 4);
  const exu_mul_rs1_data = m.output("exu_mul_rs1_data", 64);
  const exu_mul_rs2_data = m.output("exu_mul_rs2_data", 64);
  const div_ecl_adder_out_31 = m.output("div_ecl_adder_out_31", 1);
  const div_ecl_detect_zero_low = m.output("div_ecl_detect_zero_low", 1);
  const div_ecl_detect_zero_high = m.output("div_ecl_detect_zero_high", 1);
  const div_ecl_d_62 = m.output("div_ecl_d_62", 1);
  const ecl_div_yreg_wen_w = m.input("ecl_div_yreg_wen_w", 4);
  const ecl_div_yreg_wen_l = m.input("ecl_div_yreg_wen_l", 4);
  const ecl_div_yreg_wen_g = m.input("ecl_div_yreg_wen_g", 4);
  const ecl_div_yreg_shift_g = m.input("ecl_div_yreg_shift_g", 4);
  const ecl_div_yreg_data_31_g = m.input("ecl_div_yreg_data_31_g", 1);
  const ecl_div_thr_e = m.input("ecl_div_thr_e", 4);
  const byp_div_yreg_data_w = m.input("byp_div_yreg_data_w", 32);
  const rclk = m.input("rclk", 1);
  const se = m.input("se", 1);
  const si = m.input("si", 1);
  const ecl_div_keep_d = m.input("ecl_div_keep_d", 1);
  const ecl_div_ld_inputs = m.input("ecl_div_ld_inputs", 1);
  const ecl_div_sel_adder = m.input("ecl_div_sel_adder", 1);
  const ecl_div_last_cycle = m.input("ecl_div_last_cycle", 1);
  const ecl_div_almostlast_cycle = m.input("ecl_div_almostlast_cycle", 1);
  const ecl_div_div64 = m.input("ecl_div_div64", 1);
  const ecl_div_sel_u32 = m.input("ecl_div_sel_u32", 1);
  const ecl_div_sel_pos32 = m.input("ecl_div_sel_pos32", 1);
  const ecl_div_sel_neg32 = m.input("ecl_div_sel_neg32", 1);
  const ecl_div_sel_64b = m.input("ecl_div_sel_64b", 1);
  const ecl_div_upper32_zero = m.input("ecl_div_upper32_zero", 1);
  const ecl_div_upper33_one = m.input("ecl_div_upper33_one", 1);
  const ecl_div_upper33_zero = m.input("ecl_div_upper33_zero", 1);
  const mul_exu_data_g = m.input("mul_exu_data_g", 64);
  const ecl_div_sel_div = m.input("ecl_div_sel_div", 1);
  const ecl_div_mul_wen = m.input("ecl_div_mul_wen", 1);
  const ecl_div_dividend_sign = m.input("ecl_div_dividend_sign", 1);
  const ecl_div_subtract_l = m.input("ecl_div_subtract_l", 1);
  const ecl_div_cin = m.input("ecl_div_cin", 1);
  const ecl_div_newq = m.input("ecl_div_newq", 1);
  const ecl_div_xinmask = m.input("ecl_div_xinmask", 1);
  const ecl_div_keepx = m.input("ecl_div_keepx", 1);
  const ecl_div_mul_get_new_data = m.input("ecl_div_mul_get_new_data", 1);
  const ecl_div_mul_keep_data = m.input("ecl_div_mul_keep_data", 1);
  const ecl_div_mul_get_32bit_data = m.input("ecl_div_mul_get_32bit_data", 1);
  const ecl_div_mul_sext_rs2_e = m.input("ecl_div_mul_sext_rs2_e", 1);
  const ecl_div_mul_sext_rs1_e = m.input("ecl_div_mul_sext_rs1_e", 1);
  const byp_div_rs1_data_e = m.input("byp_div_rs1_data_e", 64);
  const byp_div_rs2_data_e = m.input("byp_div_rs2_data_e", 64);
  const ecl_div_muls_rs1_31_e_l = m.input("ecl_div_muls_rs1_31_e_l", 1);
  const ecl_div_muls = m.input("ecl_div_muls", 1);
  const ecl_div_zero_rs2_e = m.input("ecl_div_zero_rs2_e", 1);

  const yreg_mdq_y_e = m.wire("yreg_mdq_y_e", 32);
  const clk = m.wire("clk", 1);
  const din = m.wire("din", 128);
  const d = m.wire("d", 128);
  const adder_out = m.wire("adder_out", 64);
  const dnext = m.wire("dnext", 128);
  const adder_dnext = m.wire("adder_dnext", 128);
  const x = m.wire("x", 64);
  const xin = m.wire("xin", 64);
  const xnext = m.wire("xnext", 64);
  const adderin1 = m.wire("adderin1", 64);
  const adderin2 = m.wire("adderin2", 64);
  const curr_q = m.wire("curr_q", 64);
  const out64 = m.wire("out64", 64);
  const pos32 = m.wire("pos32", 64);
  const neg32 = m.wire("neg32", 64);
  const u32 = m.wire("u32", 64);
  const gencc_in = m.wire("gencc_in", 64);
  const mul_result = m.wire("mul_result", 64);
  const mul_result_next = m.wire("mul_result_next", 64);
  const input_data_e = m.wire("input_data_e", 128);
  const dividend = m.wire("dividend", 64);
  const divisor = m.wire("divisor", 64);
  const next_mul_data = m.wire("next_mul_data", 128);
  const mul_data_out = m.wire("mul_data_out", 128);
  const mul32_input_data_e = m.wire("mul32_input_data_e", 128);
  const subtract = m.wire("subtract", 1);
  const spr_out = m.wire("spr_out", 64);
  const z_in = m.wire("z_in", 64);
  const buf_input_data_dout = m.wire("buf_input_data_dout", 128);
  const buf_input_data_in = m.wire("buf_input_data_in", 128);
  const dividendmux_dout = m.wire("dividendmux_dout", 32);
  const dividendmux_in1 = m.wire("dividendmux_in1", 32);
  const output_mux_dout = m.wire("output_mux_dout", 64);
  const output_mux_in1 = m.wire("output_mux_in1", 64);
  const gencc_mux_dout = m.wire("gencc_mux_dout", 64);
  const u32eql_in = m.wire("u32eql_in", 32);
  const low32or_in = m.wire("low32or_in", 32);
  const result_mux_dout = m.wire("result_mux_dout", 64);
  const din_mux_dout = m.wire("din_mux_dout", 32);
  const din_mux_in0 = m.wire("din_mux_in0", 32);
  const din_mux_in1 = m.wire("din_mux_in1", 32);
  const d_mux_dout = m.wire("d_mux_dout", 128);
  const d_mux_in0 = m.wire("d_mux_in0", 128);
  const d_dff_q = m.wire("d_dff_q", 128);
  const d_dff_si = m.wire("d_dff_si", 128);
  const xin_mux_dout = m.wire("xin_mux_dout", 32);
  const xin_mux_in0 = m.wire("xin_mux_in0", 32);
  const xin_mux_in1 = m.wire("xin_mux_in1", 32);
  const x_mux_dout = m.wire("x_mux_dout", 64);
  const x_mux_in2 = m.wire("x_mux_in2", 64);
  const x_dff_q = m.wire("x_dff_q", 64);
  const x_dff_si = m.wire("x_dff_si", 64);
  const in1_mux_dout = m.wire("in1_mux_dout", 64);
  const in1_mux_in0 = m.wire("in1_mux_in0", 64);
  const in1_mux_in1 = m.wire("in1_mux_in1", 64);
  const add64_adder_out = m.wire("add64_adder_out", 64);
  const spr_spr_out = m.wire("spr_spr_out", 64);
  const zero_detect_mux_dout = m.wire("zero_detect_mux_dout", 64);
  const yreg_yreg_mdq_y_e = m.wire("yreg_yreg_mdq_y_e", 32);
  const yreg_div_ecl_yreg_0_l = m.wire("yreg_div_ecl_yreg_0_l", 4);
  const yreg_mul_div_yreg_data_g = m.wire("yreg_mul_div_yreg_data_g", 32);
  const mul_data_mux_dout = m.wire("mul_data_mux_dout", 128);
  const mul_data_dff_q = m.wire("mul_data_dff_q", 128);
  const mul_data_dff_si = m.wire("mul_data_dff_si", 128);
  const mul_result_mux_dout = m.wire("mul_result_mux_dout", 64);
  const mul_result_dff_q = m.wire("mul_result_dff_q", 64);
  const mul_result_dff_si = m.wire("mul_result_dff_si", 64);
  const dividend_31_0 = m.wire("dividend_31_0", 32);
  const din_62_0 = m.wire("din_62_0", 63);
  const din_127_95 = m.wire("din_127_95", 33);
  const xin_31_0 = m.wire("xin_31_0", 32);
  const mul32_input_data_e_63_0 = m.wire("mul32_input_data_e_63_0", 64);
  const mul32_input_data_e_127_64 = m.wire("mul32_input_data_e_127_64", 64);

  const buf_input_data = m.instance("buf_input_data", dp_buffer_150Module, { SIZE: 128 });
  buf_input_data_dout.connect(buf_input_data.field("dout"));
  buf_input_data.field("in").connect(buf_input_data_in);

  const dividendmux = m.instance("dividendmux", dp_mux2esModule, { SIZE: 32 });
  dividendmux_dout.connect(dividendmux.field("dout"));
  dividendmux.field("in0").connect(yreg_mdq_y_e);
  dividendmux.field("in1").connect(dividendmux_in1);
  dividendmux.field("sel").connect(ecl_div_div64);

  const output_mux = m.instance("output_mux", dp_mux2es_59Module, { SIZE: 64 });
  output_mux_dout.connect(output_mux.field("dout"));
  output_mux.field("in0").connect(mul_result);
  output_mux.field("in1").connect(output_mux_in1);
  output_mux.field("sel").connect(ecl_div_sel_div);

  const gencc_mux = m.instance("gencc_mux", dp_mux2es_59Module, { SIZE: 64 });
  gencc_mux_dout.connect(gencc_mux.field("dout"));
  gencc_mux.field("in0").connect(mul_result);
  gencc_mux.field("in1").connect(curr_q);
  gencc_mux.field("sel").connect(ecl_div_sel_div);

  const u32eql = m.instance("u32eql", sparc_exu_div_32eqlModule);
  div_ecl_upper32_equal.connect(u32eql.field("equal"));
  u32eql.field("in").connect(u32eql_in);

  const low32or = m.instance("low32or", sparc_exu_aluor32Module);
  div_ecl_low32_nonzero.connect(low32or.field("out"));
  low32or.field("in").connect(low32or_in);

  const result_mux = m.instance("result_mux", mux4ds_92Module, { SIZE: 64 });
  result_mux_dout.connect(result_mux.field("dout"));
  result_mux.field("in0").connect(curr_q);
  result_mux.field("in1").connect(u32);
  result_mux.field("in2").connect(pos32);
  result_mux.field("in3").connect(neg32);
  result_mux.field("sel0").connect(ecl_div_sel_64b);
  result_mux.field("sel1").connect(ecl_div_sel_u32);
  result_mux.field("sel2").connect(ecl_div_sel_pos32);
  result_mux.field("sel3").connect(ecl_div_sel_neg32);

  const din_mux = m.instance("din_mux", dp_mux2esModule, { SIZE: 32 });
  din_mux_dout.connect(din_mux.field("dout"));
  din_mux.field("in0").connect(din_mux_in0);
  din_mux.field("in1").connect(din_mux_in1);
  din_mux.field("sel").connect(ecl_div_muls);

  const d_mux = m.instance("d_mux", mux3ds_151Module, { SIZE: 128 });
  d_mux_dout.connect(d_mux.field("dout"));
  d_mux.field("in0").connect(d_mux_in0);
  d_mux.field("in1").connect(adder_dnext);
  d_mux.field("in2").connect(din);
  d_mux.field("sel0").connect(ecl_div_keep_d);
  d_mux.field("sel1").connect(ecl_div_sel_adder);
  d_mux.field("sel2").connect(ecl_div_ld_inputs);

  const d_dff = m.instance("d_dff", dff_s_152Module, { SIZE: 128 });
  d_dff.field("din").connect(dnext);
  d_dff.field("clk").connect(clk);
  d_dff_q.connect(d_dff.field("q"));
  d_dff.field("se").connect(se);
  d_dff.field("si").connect(d_dff_si);

  const xin_mux = m.instance("xin_mux", dp_mux2esModule, { SIZE: 32 });
  xin_mux_dout.connect(xin_mux.field("dout"));
  xin_mux.field("in0").connect(xin_mux_in0);
  xin_mux.field("in1").connect(xin_mux_in1);
  xin_mux.field("sel").connect(ecl_div_div64);

  const x_mux = m.instance("x_mux", mux3ds_127Module, { SIZE: 64 });
  x_mux_dout.connect(x_mux.field("dout"));
  x_mux.field("in0").connect(x);
  x_mux.field("in1").connect(xin);
  x_mux.field("in2").connect(x_mux_in2);
  x_mux.field("sel0").connect(ecl_div_keepx);
  x_mux.field("sel1").connect(ecl_div_ld_inputs);
  x_mux.field("sel2").connect(ecl_div_almostlast_cycle);

  const x_dff = m.instance("x_dff", dff_s_61Module, { SIZE: 64 });
  x_dff.field("din").connect(xnext);
  x_dff.field("clk").connect(clk);
  x_dff_q.connect(x_dff.field("q"));
  x_dff.field("se").connect(se);
  x_dff.field("si").connect(x_dff_si);

  const in1_mux = m.instance("in1_mux", dp_mux2es_59Module, { SIZE: 64 });
  in1_mux_dout.connect(in1_mux.field("dout"));
  in1_mux.field("in0").connect(in1_mux_in0);
  in1_mux.field("in1").connect(in1_mux_in1);
  in1_mux.field("sel").connect(ecl_div_last_cycle);

  const add64 = m.instance("add64", sparc_exu_aluadder64Module);
  add64.field("rs1_data").connect(adderin1);
  add64.field("rs2_data").connect(adderin2);
  add64.field("cin").connect(ecl_div_cin);
  add64_adder_out.connect(add64.field("adder_out"));
  div_ecl_cout32.connect(add64.field("cout32"));
  div_ecl_cout64.connect(add64.field("cout64"));

  const spr = m.instance("spr", sparc_exu_alusprModule);
  spr_spr_out.connect(spr.field("spr_out"));
  spr.field("rs1_data").connect(adderin1);
  spr.field("rs2_data").connect(adderin2);
  spr.field("cin").connect(ecl_div_cin);

  const zero_detect_mux = m.instance("zero_detect_mux", dp_mux2es_59Module, { SIZE: 64 });
  zero_detect_mux_dout.connect(zero_detect_mux.field("dout"));
  zero_detect_mux.field("in0").connect(spr_out);
  zero_detect_mux.field("in1").connect(xin);
  zero_detect_mux.field("sel").connect(ecl_div_ld_inputs);

  const yreg = m.instance("yreg", sparc_exu_div_yregModule);
  yreg_yreg_mdq_y_e.connect(yreg.field("yreg_mdq_y_e"));
  yreg_div_ecl_yreg_0_l.connect(yreg.field("div_ecl_yreg_0_l"));
  yreg.field("clk").connect(clk);
  yreg.field("se").connect(se);
  yreg.field("byp_div_yreg_data_w").connect(byp_div_yreg_data_w);
  yreg.field("mul_div_yreg_data_g").connect(yreg_mul_div_yreg_data_g);
  yreg.field("ecl_div_thr_e").connect(ecl_div_thr_e);
  yreg.field("ecl_div_yreg_wen_w").connect(ecl_div_yreg_wen_w);
  yreg.field("ecl_div_yreg_wen_g").connect(ecl_div_yreg_wen_g);
  yreg.field("ecl_div_yreg_wen_l").connect(ecl_div_yreg_wen_l);
  yreg.field("ecl_div_yreg_data_31_g").connect(ecl_div_yreg_data_31_g);
  yreg.field("ecl_div_yreg_shift_g").connect(ecl_div_yreg_shift_g);

  const mul_data_mux = m.instance("mul_data_mux", mux3ds_151Module, { SIZE: 128 });
  mul_data_mux_dout.connect(mul_data_mux.field("dout"));
  mul_data_mux.field("in0").connect(input_data_e);
  mul_data_mux.field("in1").connect(mul32_input_data_e);
  mul_data_mux.field("in2").connect(mul_data_out);
  mul_data_mux.field("sel0").connect(ecl_div_mul_get_new_data);
  mul_data_mux.field("sel1").connect(ecl_div_mul_get_32bit_data);
  mul_data_mux.field("sel2").connect(ecl_div_mul_keep_data);

  const mul_data_dff = m.instance("mul_data_dff", dff_s_152Module, { SIZE: 128 });
  mul_data_dff.field("din").connect(next_mul_data);
  mul_data_dff.field("clk").connect(clk);
  mul_data_dff_q.connect(mul_data_dff.field("q"));
  mul_data_dff.field("se").connect(se);
  mul_data_dff.field("si").connect(mul_data_dff_si);

  const mul_result_mux = m.instance("mul_result_mux", dp_mux2es_59Module, { SIZE: 64 });
  mul_result_mux_dout.connect(mul_result_mux.field("dout"));
  mul_result_mux.field("in0").connect(mul_result);
  mul_result_mux.field("in1").connect(mul_exu_data_g);
  mul_result_mux.field("sel").connect(ecl_div_mul_wen);

  const mul_result_dff = m.instance("mul_result_dff", dff_s_61Module, { SIZE: 64 });
  mul_result_dff.field("din").connect(mul_result_next);
  mul_result_dff.field("clk").connect(clk);
  mul_result_dff_q.connect(mul_result_dff.field("q"));
  mul_result_dff.field("se").connect(se);
  mul_result_dff.field("si").connect(mul_result_dff_si);

  m.at(source, 151, () => clk.connect(rclk));
  m.at(source, 163, () => divisor.connect(input_data_e.bits(127, 64)));
  m.at(source, 184, () => div_ecl_gencc_in_msb_l.connect(gencc_in.bits(63).not()));
  m.at(source, 185, () => div_ecl_gencc_in_31.connect(gencc_in.bits(31)));
  m.at(source, 189, () => curr_q.connect(d.bits(127, 64)));
  const u32_part = curr_q.bits(31, 0).or(m.cat(...Array(32).fill(ecl_div_upper32_zero.not())));
  m.at(source, 190, () => u32.connect(m.cat(m.lit(0, 32), u32_part)));
  const pos32_part = curr_q.bits(30, 0);
  const pos32_part_1 = pos32_part.or(m.cat(...Array(31).fill(ecl_div_upper33_zero.not())));
  m.at(source, 191, () => pos32.connect(m.cat(m.lit(0, 33), pos32_part_1)));
  m.at(source, 192, () => neg32.connect(m.cat(
    m.cat(...Array(33).fill(m.lit(1, 1))),
    pos32_part.and(m.cat(...Array(31).fill(ecl_div_upper33_one)))
  )));
  m.at(source, 204, () => div_ecl_dividend_msb.connect(dividendmux_dout.bits(31)));
  m.at(source, 220, () => div_ecl_d_62.connect(d.bits(62)));
  m.at(source, 248, () => div_ecl_xin_msb_l.connect(xin_mux_dout.bits(31).not()));
  m.at(source, 249, () => div_ecl_x_msb.connect(x.bits(63)));
  m.at(source, 250, () => div_ecl_d_msb.connect(d.bits(127)));
  m.at(source, 254, () => subtract.connect(ecl_div_subtract_l.not()));
  m.at(source, 255, () => adderin2.connect(x.xor(m.cat(...Array(64).fill(subtract)))));
  const adder_dnext_part = d.bits(62, 0);
  m.at(source, 269, () => adder_dnext.connect(m.cat(adder_out, adder_dnext_part, ecl_div_newq)));
  m.at(source, 270, () => div_ecl_adder_out_31.connect(adder_out.bits(31)));
  m.at(source, 280, () => div_ecl_detect_zero_low.connect(z_in.bits(31, 0).orR().not()));
  m.at(source, 281, () => div_ecl_detect_zero_high.connect(z_in.bits(63, 32).orR().not()));
  m.at(source, 285, () => div_byp_yreg_e.connect(yreg_mdq_y_e));
  m.at(source, 317, () => exu_mul_rs1_data.connect(mul_data_out.bits(63, 0)));
  m.at(source, 318, () => exu_mul_rs2_data.connect(mul_data_out.bits(127, 64)));
  m.at(source, 155, () => input_data_e.connect(buf_input_data_dout));
  buf_input_data_in.connect(m.cat(byp_div_rs2_data_e, byp_div_rs1_data_e));
  dividendmux_in1.connect(input_data_e.bits(63, 32));
  m.at(source, 169, () => div_byp_muldivout_g.connect(output_mux_dout));
  output_mux_in1.connect(d.bits(63, 0));
  m.at(source, 175, () => gencc_in.connect(gencc_mux_dout));
  u32eql_in.connect(gencc_in.bits(63, 32));
  low32or_in.connect(gencc_in.bits(31, 0));
  m.at(source, 194, () => out64.connect(result_mux_dout));
  din_mux_in0.connect(m.cat(m.cat(...Array(31).fill(ecl_div_dividend_sign)), dividendmux_dout.bits(31)));
  din_mux_in1.connect(m.cat(ecl_div_muls_rs1_31_e_l.not(), input_data_e.bits(31, 1)));
  m.at(source, 215, () => dnext.connect(d_mux_dout));
  d_mux_in0.connect(m.cat(d.bits(127, 64), out64));
  m.at(source, 223, () => d.connect(d_dff_q));
  d_dff_si.connect(m.lit(0, 128));
  xin_mux_in0.connect(m.cat(...Array(32).fill(ecl_div_xinmask)));
  xin_mux_in1.connect(divisor.bits(63, 32));
  m.at(source, 236, () => xnext.connect(x_mux_dout));
  x_mux_in2.connect(m.lit(0, 64));
  m.at(source, 242, () => x.connect(x_dff_q));
  x_dff_si.connect(m.lit(0, 64));
  m.at(source, 251, () => adderin1.connect(in1_mux_dout));
  in1_mux_in0.connect(d.bits(126, 63));
  in1_mux_in1.connect(m.cat(adder_dnext_part, ecl_div_newq));
  m.at(source, 261, () => adder_out.connect(add64_adder_out));
  m.at(source, 274, () => spr_out.connect(spr_spr_out));
  m.at(source, 275, () => z_in.connect(zero_detect_mux_dout));
  m.at(source, 289, () => yreg_mdq_y_e.connect(yreg_yreg_mdq_y_e));
  m.at(source, 290, () => div_ecl_yreg_0_l.connect(yreg_div_ecl_yreg_0_l));
  yreg_mul_div_yreg_data_g.connect(mul_exu_data_g.bits(63, 32));
  m.at(source, 308, () => next_mul_data.connect(mul_data_mux_dout));
  m.at(source, 315, () => mul_data_out.connect(mul_data_dff_q));
  mul_data_dff_si.connect(m.lit(0, 128));
  m.at(source, 323, () => mul_result_next.connect(mul_result_mux_dout));
  m.at(source, 326, () => mul_result.connect(mul_result_dff_q));
  mul_result_dff_si.connect(m.lit(0, 64));
  dividend_31_0.connect(input_data_e.bits(31, 0));
  m.at(source, 158, () => dividend.connect(m.cat(dividendmux_dout, dividend_31_0)));
  const din_62_0_part = dividendmux_dout.bits(30, 0);
  din_62_0.connect(m.cat(din_62_0_part, dividend_31_0));
  din_127_95.connect(m.cat(...Array(33).fill(ecl_div_dividend_sign)));
  m.at(source, 206, () => din.connect(m.cat(din_127_95, din_mux_dout, din_62_0)));
  xin_31_0.connect(divisor.bits(31, 0).and(m.cat(...Array(32).fill(ecl_div_zero_rs2_e.not()))));
  m.at(source, 229, () => xin.connect(m.cat(xin_mux_dout, xin_31_0)));
  mul32_input_data_e_63_0.connect(m.cat(m.cat(...Array(32).fill(ecl_div_mul_sext_rs1_e)), input_data_e.bits(31, 0)));
  mul32_input_data_e_127_64.connect(m.cat(m.cat(...Array(32).fill(ecl_div_mul_sext_rs2_e)), input_data_e.bits(95, 64)));
  m.at(source, 307, () => mul32_input_data_e.connect(m.cat(mul32_input_data_e_127_64, mul32_input_data_e_63_0)));
  so.connect(m.lit(0, 1));
}));
