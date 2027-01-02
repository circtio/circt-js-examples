// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_exu_ecl_divcntl.v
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
// T1-CPU/exu/sparc_exu_ecl_divcntl.v:37 (fixed configuration)
import { defineModule } from '@circt/circt';
import dff_s_11Module from './dff_s_11.mjs';
import sparc_exu_ecl_cnt6Module from './sparc_exu_ecl_cnt6.mjs';
import mux2ds_116Module from './mux2ds_116.mjs';
import dp_mux2es_51Module from './dp_mux2es_51.mjs';
import dff_sModule from './dff_s.mjs';
import dffe_s_78Module from './dffe_s_78.mjs';
import dff_s_17Module from './dff_s_17.mjs';
import dff_s_3Module from './dff_s_3.mjs';

const source = "T1-CPU/exu/sparc_exu_ecl_divcntl.v";
export default defineModule("sparc_exu_ecl_divcntl", m => m.at(source, 37, () => {
  const ecl_div_xinmask = m.output("ecl_div_xinmask", 1);
  const ecl_div_keep_d = m.output("ecl_div_keep_d", 1);
  const ecl_div_ld_inputs = m.output("ecl_div_ld_inputs", 1);
  const ecl_div_sel_adder = m.output("ecl_div_sel_adder", 1);
  const ecl_div_last_cycle = m.output("ecl_div_last_cycle", 1);
  const ecl_div_almostlast_cycle = m.output("ecl_div_almostlast_cycle", 1);
  const ecl_div_sel_div = m.output("ecl_div_sel_div", 1);
  const divcntl_wb_req_g = m.output("divcntl_wb_req_g", 1);
  const divcntl_ccr_cc_w2 = m.output("divcntl_ccr_cc_w2", 8);
  const ecl_div_sel_64b = m.output("ecl_div_sel_64b", 1);
  const ecl_div_sel_u32 = m.output("ecl_div_sel_u32", 1);
  const ecl_div_sel_pos32 = m.output("ecl_div_sel_pos32", 1);
  const ecl_div_sel_neg32 = m.output("ecl_div_sel_neg32", 1);
  const ecl_div_upper32_zero = m.output("ecl_div_upper32_zero", 1);
  const ecl_div_upper33_one = m.output("ecl_div_upper33_one", 1);
  const ecl_div_upper33_zero = m.output("ecl_div_upper33_zero", 1);
  const ecl_div_dividend_sign = m.output("ecl_div_dividend_sign", 1);
  const ecl_div_newq = m.output("ecl_div_newq", 1);
  const ecl_div_subtract_l = m.output("ecl_div_subtract_l", 1);
  const ecl_div_keepx = m.output("ecl_div_keepx", 1);
  const ecl_div_cin = m.output("ecl_div_cin", 1);
  const clk = m.input("clk", 1);
  const se = m.input("se", 1);
  const reset = m.input("reset", 1);
  const mdqctl_divcntl_input_vld = m.input("mdqctl_divcntl_input_vld", 1);
  const wb_divcntl_ack_g = m.input("wb_divcntl_ack_g", 1);
  const mdqctl_divcntl_reset_div = m.input("mdqctl_divcntl_reset_div", 1);
  const div_ecl_gencc_in_msb_l = m.input("div_ecl_gencc_in_msb_l", 1);
  const div_ecl_gencc_in_31 = m.input("div_ecl_gencc_in_31", 1);
  const div_ecl_upper32_equal = m.input("div_ecl_upper32_equal", 1);
  const div_ecl_low32_nonzero = m.input("div_ecl_low32_nonzero", 1);
  const ecl_div_signed_div = m.input("ecl_div_signed_div", 1);
  const div_ecl_dividend_msb = m.input("div_ecl_dividend_msb", 1);
  const div_ecl_xin_msb_l = m.input("div_ecl_xin_msb_l", 1);
  const div_ecl_x_msb = m.input("div_ecl_x_msb", 1);
  const div_ecl_d_msb = m.input("div_ecl_d_msb", 1);
  const div_ecl_cout64 = m.input("div_ecl_cout64", 1);
  const div_ecl_divisorin_31 = m.input("div_ecl_divisorin_31", 1);
  const ecl_div_div64 = m.input("ecl_div_div64", 1);
  const mdqctl_divcntl_muldone = m.input("mdqctl_divcntl_muldone", 1);
  const ecl_div_muls = m.input("ecl_div_muls", 1);
  const div_ecl_adder_out_31 = m.input("div_ecl_adder_out_31", 1);
  const muls_rs1_31_m_l = m.input("muls_rs1_31_m_l", 1);
  const div_ecl_cout32 = m.input("div_ecl_cout32", 1);
  const rs2_data_31_m = m.input("rs2_data_31_m", 1);
  const div_ecl_detect_zero_high = m.input("div_ecl_detect_zero_high", 1);
  const div_ecl_detect_zero_low = m.input("div_ecl_detect_zero_low", 1);
  const div_ecl_d_62 = m.input("div_ecl_d_62", 1);

  const firstq = m.wire("firstq", 1);
  const q_next = m.wire("q_next", 1);
  const adderin1_64 = m.wire("adderin1_64", 1);
  const adderin2_64 = m.wire("adderin2_64", 1);
  const firstlast_sub = m.wire("firstlast_sub", 1);
  const sub_next = m.wire("sub_next", 1);
  const subtract = m.wire("subtract", 1);
  const bit64_halfadd = m.wire("bit64_halfadd", 1);
  const partial_qpredict = m.wire("partial_qpredict", 1);
  const q_next_nocout = m.wire("q_next_nocout", 2);
  const sub_next_nocout = m.wire("sub_next_nocout", 2);
  const partial_qpredict_l = m.wire("partial_qpredict_l", 1);
  const divisor_sign = m.wire("divisor_sign", 1);
  const detect_zero = m.wire("detect_zero", 1);
  const new_zero_rem_with_zero = m.wire("new_zero_rem_with_zero", 1);
  const new_zero_rem_no_zero = m.wire("new_zero_rem_no_zero", 1);
  const zero_rem_d = m.wire("zero_rem_d", 1);
  const zero_rem_q = m.wire("zero_rem_q", 1);
  const last_cin_with_zero = m.wire("last_cin_with_zero", 1);
  const last_cin_no_zero = m.wire("last_cin_no_zero", 1);
  const last_cin = m.wire("last_cin", 1);
  const last_cin_next = m.wire("last_cin_next", 1);
  const upper32_equal_d1 = m.wire("upper32_equal_d1", 1);
  const gencc_in_msb_l_d1 = m.wire("gencc_in_msb_l_d1", 1);
  const gencc_in_31_d1 = m.wire("gencc_in_31_d1", 1);
  const sel_div_d1 = m.wire("sel_div_d1", 1);
  const low32_nonzero_d1 = m.wire("low32_nonzero_d1", 1);
  const xcc = m.wire("xcc", 4);
  const icc = m.wire("icc", 4);
  const unsign_ovfl = m.wire("unsign_ovfl", 1);
  const pos_ovfl = m.wire("pos_ovfl", 1);
  const neg_ovfl = m.wire("neg_ovfl", 1);
  const muls_c = m.wire("muls_c", 1);
  const next_muls_c = m.wire("next_muls_c", 1);
  const muls_v = m.wire("muls_v", 1);
  const next_muls_v = m.wire("next_muls_v", 1);
  const muls_rs1_data_31_m = m.wire("muls_rs1_data_31_m", 1);
  const div_adder_out_31_w = m.wire("div_adder_out_31_w", 1);
  const rs2_data_31_w = m.wire("rs2_data_31_w", 1);
  const muls_rs1_data_31_w = m.wire("muls_rs1_data_31_w", 1);
  const ovfl_32 = m.wire("ovfl_32", 1);
  const div_v = m.wire("div_v", 1);
  const div_state = m.wire("div_state", 6);
  const next_state = m.wire("next_state", 6);
  const go_idle = m.wire("go_idle", 1);
  const stay_idle = m.wire("stay_idle", 1);
  const go_run = m.wire("go_run", 1);
  const stay_run = m.wire("stay_run", 1);
  const go_last_calc = m.wire("go_last_calc", 1);
  const go_chk_ovfl = m.wire("go_chk_ovfl", 1);
  const go_fix_ovfl = m.wire("go_fix_ovfl", 1);
  const go_done = m.wire("go_done", 1);
  const stay_done = m.wire("stay_done", 1);
  const reset_cnt = m.wire("reset_cnt", 1);
  const cntr = m.wire("cntr", 6);
  const cntris63 = m.wire("cntris63", 1);
  const inputs_neg_d = m.wire("inputs_neg_d", 1);
  const inputs_neg_q = m.wire("inputs_neg_q", 1);
  const large_neg_ovfl = m.wire("large_neg_ovfl", 1);
  const divstate_dff_q = m.wire("divstate_dff_q", 6);
  const divstate_dff_si = m.wire("divstate_dff_si", 6);
  const cnt6_cntr = m.wire("cnt6_cntr", 6);
  const qnext_mux_dout = m.wire("qnext_mux_dout", 2);
  const qnext_mux_in0 = m.wire("qnext_mux_in0", 2);
  const qnext_mux_in1 = m.wire("qnext_mux_in1", 2);
  const qnext_mux_sel0 = m.wire("qnext_mux_sel0", 1);
  const qnext_cout_mux_in0 = m.wire("qnext_cout_mux_in0", 1);
  const qnext_cout_mux_in1 = m.wire("qnext_cout_mux_in1", 1);
  const q_dff_si = m.wire("q_dff_si", 1);
  const subnext_mux_dout = m.wire("subnext_mux_dout", 2);
  const subnext_mux_in0 = m.wire("subnext_mux_in0", 2);
  const subnext_mux_in1 = m.wire("subnext_mux_in1", 2);
  const subnext_mux_sel0 = m.wire("subnext_mux_sel0", 1);
  const subtract_cout_mux_in0 = m.wire("subtract_cout_mux_in0", 1);
  const subtract_cout_mux_in1 = m.wire("subtract_cout_mux_in1", 1);
  const sub_dff_si = m.wire("sub_dff_si", 1);
  const zero_rem_dff_si = m.wire("zero_rem_dff_si", 1);
  const last_cin_dff_si = m.wire("last_cin_dff_si", 1);
  const inputs_neg_dff_si = m.wire("inputs_neg_dff_si", 1);
  const cc_sig_dff_din = m.wire("cc_sig_dff_din", 5);
  const cc_sig_dff_q = m.wire("cc_sig_dff_q", 5);
  const cc_sig_dff_si = m.wire("cc_sig_dff_si", 5);
  const muls_overlow_dff_din = m.wire("muls_overlow_dff_din", 3);
  const muls_overlow_dff_q = m.wire("muls_overlow_dff_q", 3);
  const muls_overlow_dff_si = m.wire("muls_overlow_dff_si", 3);
  const muls_c_dff_si = m.wire("muls_c_dff_si", 1);
  const muls_v_dff_si = m.wire("muls_v_dff_si", 1);
  const next_state_0_0 = m.wire("next_state_0_0", 1);
  const next_state_1_1 = m.wire("next_state_1_1", 1);
  const next_state_2_2 = m.wire("next_state_2_2", 1);
  const next_state_3_3 = m.wire("next_state_3_3", 1);
  const next_state_4_4 = m.wire("next_state_4_4", 1);
  const next_state_5_5 = m.wire("next_state_5_5", 1);
  const xcc_2_2 = m.wire("xcc_2_2", 1);
  const xcc_3_3 = m.wire("xcc_3_3", 1);
  const icc_0_0 = m.wire("icc_0_0", 1);
  const icc_1_1 = m.wire("icc_1_1", 1);
  const icc_2_2 = m.wire("icc_2_2", 1);
  const icc_3_3 = m.wire("icc_3_3", 1);

  const divstate_dff = m.instance("divstate_dff", dff_s_11Module, { SIZE: 6 });
  divstate_dff.field("din").connect(next_state);
  divstate_dff.field("clk").connect(clk);
  divstate_dff_q.connect(divstate_dff.field("q"));
  divstate_dff.field("se").connect(se);
  divstate_dff.field("si").connect(divstate_dff_si);

  const cnt6 = m.instance("cnt6", sparc_exu_ecl_cnt6Module);
  cnt6_cntr.connect(cnt6.field("cntr"));
  cnt6.field("reset").connect(reset_cnt);
  cnt6.field("clk").connect(clk);
  cnt6.field("se").connect(se);

  const qnext_mux = m.instance("qnext_mux", mux2ds_116Module, { SIZE: 2 });
  qnext_mux_dout.connect(qnext_mux.field("dout"));
  qnext_mux.field("in0").connect(qnext_mux_in0);
  qnext_mux.field("in1").connect(qnext_mux_in1);
  qnext_mux.field("sel0").connect(qnext_mux_sel0);
  qnext_mux.field("sel1").connect(ecl_div_ld_inputs);

  const qnext_cout_mux = m.instance("qnext_cout_mux", dp_mux2es_51Module, { SIZE: 1 });
  q_next.connect(qnext_cout_mux.field("dout"));
  qnext_cout_mux.field("in0").connect(qnext_cout_mux_in0);
  qnext_cout_mux.field("in1").connect(qnext_cout_mux_in1);
  qnext_cout_mux.field("sel").connect(div_ecl_cout64);

  const q_dff = m.instance("q_dff", dff_sModule, { SIZE: 1 });
  q_dff.field("din").connect(q_next);
  q_dff.field("clk").connect(clk);
  ecl_div_newq.connect(q_dff.field("q"));
  q_dff.field("se").connect(se);
  q_dff.field("si").connect(q_dff_si);

  const subnext_mux = m.instance("subnext_mux", mux2ds_116Module, { SIZE: 2 });
  subnext_mux_dout.connect(subnext_mux.field("dout"));
  subnext_mux.field("in0").connect(subnext_mux_in0);
  subnext_mux.field("in1").connect(subnext_mux_in1);
  subnext_mux.field("sel0").connect(subnext_mux_sel0);
  subnext_mux.field("sel1").connect(ecl_div_keepx);

  const subtract_cout_mux = m.instance("subtract_cout_mux", dp_mux2es_51Module, { SIZE: 1 });
  sub_next.connect(subtract_cout_mux.field("dout"));
  subtract_cout_mux.field("in0").connect(subtract_cout_mux_in0);
  subtract_cout_mux.field("in1").connect(subtract_cout_mux_in1);
  subtract_cout_mux.field("sel").connect(div_ecl_cout64);

  const sub_dff = m.instance("sub_dff", dff_sModule, { SIZE: 1 });
  sub_dff.field("din").connect(sub_next);
  sub_dff.field("clk").connect(clk);
  subtract.connect(sub_dff.field("q"));
  sub_dff.field("se").connect(se);
  sub_dff.field("si").connect(sub_dff_si);

  const zero_rem_dff = m.instance("zero_rem_dff", dff_sModule, { SIZE: 1 });
  zero_rem_dff.field("din").connect(zero_rem_d);
  zero_rem_dff.field("clk").connect(clk);
  zero_rem_q.connect(zero_rem_dff.field("q"));
  zero_rem_dff.field("se").connect(se);
  zero_rem_dff.field("si").connect(zero_rem_dff_si);

  const last_cin_dff = m.instance("last_cin_dff", dff_sModule, { SIZE: 1 });
  last_cin_dff.field("din").connect(last_cin_next);
  last_cin_dff.field("clk").connect(clk);
  last_cin.connect(last_cin_dff.field("q"));
  last_cin_dff.field("se").connect(se);
  last_cin_dff.field("si").connect(last_cin_dff_si);

  const inputs_neg_dff = m.instance("inputs_neg_dff", dffe_s_78Module, { SIZE: 1 });
  inputs_neg_dff.field("din").connect(inputs_neg_d);
  inputs_neg_dff.field("en").connect(ecl_div_ld_inputs);
  inputs_neg_dff.field("clk").connect(clk);
  inputs_neg_q.connect(inputs_neg_dff.field("q"));
  inputs_neg_dff.field("se").connect(se);
  inputs_neg_dff.field("si").connect(inputs_neg_dff_si);

  const cc_sig_dff = m.instance("cc_sig_dff", dff_s_17Module, { SIZE: 5 });
  cc_sig_dff.field("din").connect(cc_sig_dff_din);
  cc_sig_dff.field("clk").connect(clk);
  cc_sig_dff_q.connect(cc_sig_dff.field("q"));
  cc_sig_dff.field("se").connect(se);
  cc_sig_dff.field("si").connect(cc_sig_dff_si);

  const muls_overlow_dff = m.instance("muls_overlow_dff", dff_s_3Module, { SIZE: 3 });
  muls_overlow_dff.field("din").connect(muls_overlow_dff_din);
  muls_overlow_dff.field("clk").connect(clk);
  muls_overlow_dff_q.connect(muls_overlow_dff.field("q"));
  muls_overlow_dff.field("se").connect(se);
  muls_overlow_dff.field("si").connect(muls_overlow_dff_si);

  const muls_c_dff = m.instance("muls_c_dff", dff_sModule, { SIZE: 1 });
  muls_c_dff.field("din").connect(next_muls_c);
  muls_c_dff.field("clk").connect(clk);
  muls_c.connect(muls_c_dff.field("q"));
  muls_c_dff.field("se").connect(se);
  muls_c_dff.field("si").connect(muls_c_dff_si);

  const muls_v_dff = m.instance("muls_v_dff", dff_sModule, { SIZE: 1 });
  muls_v_dff.field("din").connect(next_muls_v);
  muls_v_dff.field("clk").connect(clk);
  muls_v.connect(muls_v_dff.field("q"));
  muls_v_dff.field("se").connect(se);
  muls_v_dff.field("si").connect(muls_v_dff_si);

  const divcntl_wb_req_g_part = div_state.bits(4);
  const divcntl_wb_req_g_part_1 = div_state.bits(3);
  const divcntl_wb_req_g_part_2 = div_state.bits(5);
  const divcntl_wb_req_g_part_3 = divcntl_wb_req_g_part_2.or(divcntl_wb_req_g_part_1).or(divcntl_wb_req_g_part);
  const divcntl_wb_req_g_part_4 = divcntl_wb_req_g_part_3.not().and(mdqctl_divcntl_muldone);
  m.at(source, 174, () => divcntl_wb_req_g.connect(divcntl_wb_req_g_part_2.or(divcntl_wb_req_g_part_4)));
  m.at(source, 176, () => ecl_div_sel_div.connect(divcntl_wb_req_g_part_4.not()));
  const ecl_div_almostlast_cycle_part = ecl_div_ld_inputs.not();
  m.at(source, 184, () => ecl_div_almostlast_cycle.connect(go_last_calc.and(ecl_div_almostlast_cycle_part)));
  const ecl_div_sel_adder_part = div_state.bits(1);
  m.at(source, 185, () => ecl_div_sel_adder.connect(ecl_div_sel_adder_part.or(div_state.bits(2)).and(ecl_div_almostlast_cycle_part)));
  m.at(source, 186, () => ecl_div_last_cycle.connect(div_state.bits(2)));
  m.at(source, 187, () => ecl_div_ld_inputs.connect(mdqctl_divcntl_input_vld));
  m.at(source, 188, () => ecl_div_keep_d.connect(ecl_div_sel_adder.or(ecl_div_ld_inputs).not()));
  m.at(source, 189, () => reset_cnt.connect(ecl_div_sel_adder_part.not()));
  const stay_idle_part = div_state.bits(0);
  m.at(source, 192, () => stay_idle.connect(stay_idle_part.and(mdqctl_divcntl_input_vld.not())));
  m.at(source, 193, () => go_idle.connect(divcntl_wb_req_g_part_2.and(wb_divcntl_ack_g)));
  const stay_run_part = ecl_div_muls.not();
  m.at(source, 196, () => stay_run.connect(ecl_div_sel_adder_part.and(cntris63.not()).and(stay_run_part)));
  m.at(source, 197, () => go_run.connect(stay_idle_part.and(mdqctl_divcntl_input_vld)));
  m.at(source, 201, () => go_last_calc.connect(ecl_div_sel_adder_part.and(cntris63)));
  m.at(source, 206, () => go_chk_ovfl.connect(div_state.bits(2)));
  m.at(source, 209, () => go_fix_ovfl.connect(divcntl_wb_req_g_part_1.or(ecl_div_sel_adder_part.and(ecl_div_muls))));
  m.at(source, 212, () => go_done.connect(divcntl_wb_req_g_part));
  m.at(source, 213, () => stay_done.connect(divcntl_wb_req_g_part_2.and(wb_divcntl_ack_g.not())));
  const cntris63_part = cntr.bits(5).and(cntr.bits(4)).and(cntr.bits(3)).and(cntr.bits(2));
  m.at(source, 225, () => cntris63.connect(cntris63_part.and(cntr.bits(1)).and(cntr.bits(0))));
  m.at(source, 232, () => ecl_div_dividend_sign.connect(ecl_div_signed_div.and(div_ecl_dividend_msb)));
  m.at(source, 233, () => ecl_div_xinmask.connect(div_ecl_divisorin_31.and(ecl_div_signed_div)));
  m.at(source, 235, () => divisor_sign.connect(div_ecl_x_msb.and(ecl_div_signed_div)));
  m.at(source, 244, () => adderin1_64.connect(div_ecl_d_msb));
  m.at(source, 245, () => adderin2_64.connect(ecl_div_signed_div.and(div_ecl_x_msb).xor(subtract)));
  m.at(source, 246, () => bit64_halfadd.connect(adderin1_64.xor(adderin2_64)));
  m.at(source, 247, () => partial_qpredict.connect(bit64_halfadd.xor(div_ecl_x_msb.and(ecl_div_signed_div).not())));
  m.at(source, 248, () => partial_qpredict_l.connect(partial_qpredict.not()));
  m.at(source, 251, () => firstq.connect(ecl_div_dividend_sign));
  const firstlast_sub_part = ecl_div_signed_div.not();
  const firstlast_sub_part_1 = firstlast_sub_part.or(div_ecl_dividend_msb.xor(div_ecl_xin_msb_l.not()).not());
  m.at(source, 274, () => firstlast_sub.connect(ecl_div_almostlast_cycle.not().and(stay_run_part).and(firstlast_sub_part_1)));
  m.at(source, 277, () => ecl_div_keepx.connect(ecl_div_ld_inputs.or(ecl_div_almostlast_cycle).not()));
  m.at(source, 293, () => ecl_div_subtract_l.connect(subtract.not()));
  m.at(source, 303, () => detect_zero.connect(div_ecl_detect_zero_low.and(div_ecl_detect_zero_high)));
  m.at(source, 305, () => ecl_div_cin.connect(m.mux(ecl_div_last_cycle, last_cin, subtract)));
  const new_zero_rem_with_zero_part = div_ecl_d_62.not();
  m.at(source, 312, () => new_zero_rem_with_zero.connect(ecl_div_almostlast_cycle_part.and(new_zero_rem_with_zero_part.or(ecl_div_almostlast_cycle))));
  m.at(source, 313, () => new_zero_rem_no_zero.connect(zero_rem_q.and(new_zero_rem_with_zero)));
  m.at(source, 314, () => zero_rem_d.connect(m.mux(detect_zero, new_zero_rem_with_zero, new_zero_rem_no_zero)));
  const last_cin_with_zero_part = divisor_sign.and(div_ecl_d_62);
  const last_cin_with_zero_part_1 = divisor_sign.not().and(div_ecl_d_62);
  const last_cin_with_zero_part_2 = divisor_sign.and(new_zero_rem_with_zero_part);
  const last_cin_with_zero_part_3 = last_cin_with_zero_part_2.or(last_cin_with_zero_part_1.and(new_zero_rem_with_zero.not()));
  const last_cin_with_zero_part_4 = last_cin_with_zero_part_3.or(last_cin_with_zero_part.and(new_zero_rem_with_zero));
  m.at(source, 324, () => last_cin_with_zero.connect(ecl_div_signed_div.and(last_cin_with_zero_part_4)));
  const last_cin_no_zero_part = last_cin_with_zero_part_2.or(last_cin_with_zero_part_1.and(new_zero_rem_no_zero.not()));
  const last_cin_no_zero_part_1 = last_cin_no_zero_part.or(last_cin_with_zero_part.and(new_zero_rem_no_zero));
  m.at(source, 327, () => last_cin_no_zero.connect(ecl_div_signed_div.and(last_cin_no_zero_part_1)));
  m.at(source, 330, () => last_cin_next.connect(m.mux(detect_zero, last_cin_with_zero, last_cin_no_zero)));
  m.at(source, 344, () => inputs_neg_d.connect(div_ecl_dividend_msb.and(div_ecl_divisorin_31)));
  const large_neg_ovfl_part = gencc_in_msb_l_d1.not();
  m.at(source, 345, () => large_neg_ovfl.connect(inputs_neg_q.and(large_neg_ovfl_part)));
  m.at(source, 354, () => ecl_div_sel_64b.connect(ecl_div_div64.or(ecl_div_muls)));
  const ecl_div_sel_u32_part = ecl_div_sel_64b.not();
  m.at(source, 355, () => ecl_div_sel_u32.connect(ecl_div_sel_u32_part.and(firstlast_sub_part)));
  const ecl_div_sel_pos32_part = ecl_div_sel_u32_part.and(ecl_div_signed_div);
  m.at(source, 356, () => ecl_div_sel_pos32.connect(ecl_div_sel_pos32_part.and(gencc_in_msb_l_d1.or(large_neg_ovfl))));
  m.at(source, 358, () => ecl_div_sel_neg32.connect(ecl_div_sel_pos32_part.and(large_neg_ovfl_part).and(large_neg_ovfl.not())));
  const ecl_div_upper32_zero_part = upper32_equal_d1.and(gencc_in_msb_l_d1);
  m.at(source, 363, () => ecl_div_upper32_zero.connect(ecl_div_upper32_zero_part));
  m.at(source, 364, () => ecl_div_upper33_zero.connect(ecl_div_upper32_zero_part.and(gencc_in_31_d1.not())));
  m.at(source, 366, () => ecl_div_upper33_one.connect(upper32_equal_d1.and(large_neg_ovfl_part).and(gencc_in_31_d1)));
  m.at(source, 370, () => unsign_ovfl.connect(ecl_div_sel_u32.and(ecl_div_upper32_zero.not()).and(sel_div_d1)));
  m.at(source, 371, () => pos_ovfl.connect(ecl_div_sel_pos32.and(ecl_div_upper33_zero.not()).and(sel_div_d1)));
  m.at(source, 372, () => neg_ovfl.connect(ecl_div_sel_neg32.and(ecl_div_upper33_one.not()).and(sel_div_d1)));
  m.at(source, 373, () => div_v.connect(pos_ovfl.or(unsign_ovfl).or(neg_ovfl)));
  m.at(source, 376, () => next_muls_c.connect(m.mux(ecl_div_sel_adder_part, div_ecl_cout32, muls_c)));
  m.at(source, 378, () => muls_rs1_data_31_m.connect(muls_rs1_31_m_l.not()));
  const ovfl_32_part = muls_rs1_data_31_w.not().and(rs2_data_31_w.not()).and(div_adder_out_31_w);
  const ovfl_32_part_1 = muls_rs1_data_31_w.and(rs2_data_31_w).and(div_adder_out_31_w.not());
  m.at(source, 382, () => ovfl_32.connect(ovfl_32_part_1.or(ovfl_32_part)));
  m.at(source, 384, () => next_muls_v.connect(m.mux(divcntl_wb_req_g_part, ovfl_32, muls_v)));
  m.at(source, 403, () => divcntl_ccr_cc_w2.connect(m.cat(xcc, icc)));
  m.at(source, 180, () => div_state.connect(divstate_dff_q));
  divstate_dff_si.connect(m.lit(0, 6));
  m.at(source, 220, () => cntr.connect(cnt6_cntr));
  m.at(source, 253, () => q_next_nocout.connect(qnext_mux_dout));
  qnext_mux_in0.connect(m.cat(partial_qpredict, partial_qpredict_l));
  qnext_mux_in1.connect(m.cat(...Array(2).fill(firstq)));
  qnext_mux_sel0.connect(ecl_div_almostlast_cycle_part);
  qnext_cout_mux_in0.connect(q_next_nocout.bits(1));
  qnext_cout_mux_in1.connect(q_next_nocout.bits(0));
  q_dff_si.connect(m.lit(0, 1));
  m.at(source, 280, () => sub_next_nocout.connect(subnext_mux_dout));
  subnext_mux_in0.connect(m.cat(...Array(2).fill(firstlast_sub)));
  subnext_mux_in1.connect(m.cat(partial_qpredict, partial_qpredict_l));
  subnext_mux_sel0.connect(ecl_div_keepx.not());
  subtract_cout_mux_in0.connect(sub_next_nocout.bits(1));
  subtract_cout_mux_in1.connect(sub_next_nocout.bits(0));
  sub_dff_si.connect(m.lit(0, 1));
  zero_rem_dff_si.connect(m.lit(0, 1));
  last_cin_dff_si.connect(m.lit(0, 1));
  inputs_neg_dff_si.connect(m.lit(0, 1));
  cc_sig_dff_din.connect(m.cat(
    div_ecl_upper32_equal, div_ecl_gencc_in_msb_l, div_ecl_gencc_in_31, ecl_div_sel_div,
    div_ecl_low32_nonzero
  ));
  m.at(source, 350, () => low32_nonzero_d1.connect(cc_sig_dff_q.bits(0)));
  m.at(source, 350, () => sel_div_d1.connect(cc_sig_dff_q.bits(1)));
  m.at(source, 350, () => gencc_in_31_d1.connect(cc_sig_dff_q.bits(2)));
  m.at(source, 350, () => gencc_in_msb_l_d1.connect(cc_sig_dff_q.bits(3)));
  m.at(source, 350, () => upper32_equal_d1.connect(cc_sig_dff_q.bits(4)));
  cc_sig_dff_si.connect(m.lit(0, 5));
  muls_overlow_dff_din.connect(m.cat(muls_rs1_data_31_m, rs2_data_31_m, div_ecl_adder_out_31));
  m.at(source, 380, () => div_adder_out_31_w.connect(muls_overlow_dff_q.bits(0)));
  m.at(source, 380, () => rs2_data_31_w.connect(muls_overlow_dff_q.bits(1)));
  m.at(source, 380, () => muls_rs1_data_31_w.connect(muls_overlow_dff_q.bits(2)));
  muls_overlow_dff_si.connect(m.lit(0, 3));
  muls_c_dff_si.connect(m.lit(0, 1));
  muls_v_dff_si.connect(m.lit(0, 1));
  next_state_0_0.connect(go_idle.or(stay_idle).or(mdqctl_divcntl_reset_div).or(reset));
  const next_state_1_1_part = reset.not();
  const next_state_1_1_part_1 = mdqctl_divcntl_reset_div.not();
  next_state_1_1.connect(go_run.or(stay_run).and(next_state_1_1_part_1).and(next_state_1_1_part));
  next_state_2_2.connect(go_last_calc.and(next_state_1_1_part_1).and(next_state_1_1_part));
  next_state_3_3.connect(go_chk_ovfl.and(next_state_1_1_part_1).and(next_state_1_1_part));
  next_state_4_4.connect(go_fix_ovfl.and(next_state_1_1_part_1).and(next_state_1_1_part));
  next_state_5_5.connect(go_done.or(stay_done).and(next_state_1_1_part_1).and(next_state_1_1_part));
  m.at(source, 214, () => next_state.connect(m.cat(
    next_state_5_5, next_state_4_4, next_state_3_3, next_state_2_2, next_state_1_1,
    next_state_0_0
  )));
  const xcc_2_2_part = low32_nonzero_d1.not();
  xcc_2_2.connect(ecl_div_upper32_zero_part.and(xcc_2_2_part));
  const xcc_3_3_part = pos_ovfl.not();
  xcc_3_3.connect(large_neg_ovfl_part.and(unsign_ovfl.not()).and(xcc_3_3_part));
  m.at(source, 400, () => xcc.connect(m.cat(xcc_3_3, xcc_2_2, m.lit(0, 1), m.lit(0, 1))));
  const icc_0_0_part = ecl_div_muls.and(sel_div_d1);
  icc_0_0.connect(icc_0_0_part.and(muls_c));
  icc_1_1.connect(m.mux(icc_0_0_part, muls_v, div_v));
  icc_2_2.connect(xcc_2_2_part.and(div_v.not()));
  icc_3_3.connect(gencc_in_31_d1.and(xcc_3_3_part).or(neg_ovfl).or(unsign_ovfl));
  m.at(source, 401, () => icc.connect(m.cat(icc_3_3, icc_2_2, icc_1_1, icc_0_0)));
}));
