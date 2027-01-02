// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_exu_alu.v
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
// T1-CPU/exu/sparc_exu_alu.v:26 (fixed configuration)
import { defineModule } from '@circt/circt';
import sparc_exu_aluzcmp64Module from './sparc_exu_aluzcmp64.mjs';
import dp_mux2es_59Module from './dp_mux2es_59.mjs';
import sparc_exu_aluaddsubModule from './sparc_exu_aluaddsub.mjs';
import dff_sModule from './dff_s.mjs';
import sparc_exu_alulogicModule from './sparc_exu_alulogic.mjs';
import mux4ds_92Module from './mux4ds_92.mjs';
import sparc_exu_alu_16eqlModule from './sparc_exu_alu_16eql.mjs';

const source = "T1-CPU/exu/sparc_exu_alu.v";
export default defineModule("sparc_exu_alu", m => m.at(source, 26, () => {
  const so = m.output("so", 1);
  const alu_byp_rd_data_e = m.output("alu_byp_rd_data_e", 64);
  const exu_ifu_brpc_e = m.output("exu_ifu_brpc_e", 48);
  const exu_lsu_ldst_va_e = m.output("exu_lsu_ldst_va_e", 48);
  const exu_lsu_early_va_e = m.output("exu_lsu_early_va_e", 8);
  const exu_mmu_early_va_e = m.output("exu_mmu_early_va_e", 8);
  const alu_ecl_add_n64_e = m.output("alu_ecl_add_n64_e", 1);
  const alu_ecl_add_n32_e = m.output("alu_ecl_add_n32_e", 1);
  const alu_ecl_log_n64_e = m.output("alu_ecl_log_n64_e", 1);
  const alu_ecl_log_n32_e = m.output("alu_ecl_log_n32_e", 1);
  const alu_ecl_zhigh_e = m.output("alu_ecl_zhigh_e", 1);
  const alu_ecl_zlow_e = m.output("alu_ecl_zlow_e", 1);
  const exu_ifu_regz_e = m.output("exu_ifu_regz_e", 1);
  const exu_ifu_regn_e = m.output("exu_ifu_regn_e", 1);
  const alu_ecl_adderin2_63_e = m.output("alu_ecl_adderin2_63_e", 1);
  const alu_ecl_adderin2_31_e = m.output("alu_ecl_adderin2_31_e", 1);
  const alu_ecl_adder_out_63_e = m.output("alu_ecl_adder_out_63_e", 1);
  const alu_ecl_cout32_e = m.output("alu_ecl_cout32_e", 1);
  const alu_ecl_cout64_e_l = m.output("alu_ecl_cout64_e_l", 1);
  const alu_ecl_mem_addr_invalid_e_l = m.output("alu_ecl_mem_addr_invalid_e_l", 1);
  const rclk = m.input("rclk", 1);
  const se = m.input("se", 1);
  const si = m.input("si", 1);
  const byp_alu_rs1_data_e = m.input("byp_alu_rs1_data_e", 64);
  const byp_alu_rs2_data_e_l = m.input("byp_alu_rs2_data_e_l", 64);
  const byp_alu_rs3_data_e = m.input("byp_alu_rs3_data_e", 64);
  const byp_alu_rcc_data_e = m.input("byp_alu_rcc_data_e", 64);
  const ecl_alu_cin_e = m.input("ecl_alu_cin_e", 1);
  const ifu_exu_invert_d = m.input("ifu_exu_invert_d", 1);
  const ecl_alu_log_sel_and_e = m.input("ecl_alu_log_sel_and_e", 1);
  const ecl_alu_log_sel_or_e = m.input("ecl_alu_log_sel_or_e", 1);
  const ecl_alu_log_sel_xor_e = m.input("ecl_alu_log_sel_xor_e", 1);
  const ecl_alu_log_sel_move_e = m.input("ecl_alu_log_sel_move_e", 1);
  const ecl_alu_out_sel_sum_e_l = m.input("ecl_alu_out_sel_sum_e_l", 1);
  const ecl_alu_out_sel_rs3_e_l = m.input("ecl_alu_out_sel_rs3_e_l", 1);
  const ecl_alu_out_sel_shift_e_l = m.input("ecl_alu_out_sel_shift_e_l", 1);
  const ecl_alu_out_sel_logic_e_l = m.input("ecl_alu_out_sel_logic_e_l", 1);
  const shft_alu_shift_out_e = m.input("shft_alu_shift_out_e", 64);
  const ecl_alu_sethi_inst_e = m.input("ecl_alu_sethi_inst_e", 1);
  const ifu_lsu_casa_e = m.input("ifu_lsu_casa_e", 1);

  const clk = m.wire("clk", 1);
  const logic_out = m.wire("logic_out", 64);
  const adder_out = m.wire("adder_out", 64);
  const spr_out = m.wire("spr_out", 64);
  const zcomp_in = m.wire("zcomp_in", 64);
  const va_e = m.wire("va_e", 64);
  const byp_alu_rs2_data_e = m.wire("byp_alu_rs2_data_e", 64);
  const invert_e = m.wire("invert_e", 1);
  const ecl_alu_out_sel_sum_e = m.wire("ecl_alu_out_sel_sum_e", 1);
  const ecl_alu_out_sel_rs3_e = m.wire("ecl_alu_out_sel_rs3_e", 1);
  const ecl_alu_out_sel_shift_e = m.wire("ecl_alu_out_sel_shift_e", 1);
  const ecl_alu_out_sel_logic_e = m.wire("ecl_alu_out_sel_logic_e", 1);
  const lsu_va_mux_dout = m.wire("lsu_va_mux_dout", 64);
  const addsub_adder_out = m.wire("addsub_adder_out", 64);
  const addsub_spr_out = m.wire("addsub_spr_out", 64);
  const invert_d2e_si = m.wire("invert_d2e_si", 1);
  const logic_logic_out = m.wire("logic_logic_out", 64);
  const zcompmux_dout = m.wire("zcompmux_dout", 64);
  const output_mux_dout = m.wire("output_mux_dout", 64);
  const chk_mem_addr_in = m.wire("chk_mem_addr_in", 17);

  const regzcmp = m.instance("regzcmp", sparc_exu_aluzcmp64Module);
  regzcmp.field("in").connect(byp_alu_rcc_data_e);
  exu_ifu_regz_e.connect(regzcmp.field("zero64"));

  const lsu_va_mux = m.instance("lsu_va_mux", dp_mux2es_59Module, { SIZE: 64 });
  lsu_va_mux_dout.connect(lsu_va_mux.field("dout"));
  lsu_va_mux.field("in0").connect(adder_out);
  lsu_va_mux.field("in1").connect(byp_alu_rs1_data_e);
  lsu_va_mux.field("sel").connect(ifu_lsu_casa_e);

  const addsub = m.instance("addsub", sparc_exu_aluaddsubModule);
  addsub_adder_out.connect(addsub.field("adder_out"));
  addsub_spr_out.connect(addsub.field("spr_out"));
  alu_ecl_cout64_e_l.connect(addsub.field("alu_ecl_cout64_e_l"));
  alu_ecl_cout32_e.connect(addsub.field("alu_ecl_cout32_e"));
  alu_ecl_adderin2_63_e.connect(addsub.field("alu_ecl_adderin2_63_e"));
  alu_ecl_adderin2_31_e.connect(addsub.field("alu_ecl_adderin2_31_e"));
  addsub.field("clk").connect(clk);
  addsub.field("se").connect(se);
  addsub.field("byp_alu_rs1_data_e").connect(byp_alu_rs1_data_e);
  addsub.field("byp_alu_rs2_data_e").connect(byp_alu_rs2_data_e);
  addsub.field("ecl_alu_cin_e").connect(ecl_alu_cin_e);
  addsub.field("ifu_exu_invert_d").connect(ifu_exu_invert_d);

  const invert_d2e = m.instance("invert_d2e", dff_sModule, { SIZE: 1 });
  invert_d2e.field("din").connect(ifu_exu_invert_d);
  invert_d2e.field("clk").connect(clk);
  invert_e.connect(invert_d2e.field("q"));
  invert_d2e.field("se").connect(se);
  invert_d2e.field("si").connect(invert_d2e_si);

  const logic = m.instance("logic", sparc_exu_alulogicModule);
  logic_logic_out.connect(logic.field("logic_out"));
  logic.field("rs1_data").connect(byp_alu_rs1_data_e);
  logic.field("rs2_data").connect(byp_alu_rs2_data_e);
  logic.field("isand").connect(ecl_alu_log_sel_and_e);
  logic.field("isor").connect(ecl_alu_log_sel_or_e);
  logic.field("isxor").connect(ecl_alu_log_sel_xor_e);
  logic.field("pass_rs2_data").connect(ecl_alu_log_sel_move_e);
  logic.field("inv_logic").connect(invert_e);
  logic.field("ifu_exu_sethi_inst_e").connect(ecl_alu_sethi_inst_e);

  const zcompmux = m.instance("zcompmux", dp_mux2es_59Module, { SIZE: 64 });
  zcompmux_dout.connect(zcompmux.field("dout"));
  zcompmux.field("in0").connect(logic_out);
  zcompmux.field("in1").connect(spr_out);
  zcompmux.field("sel").connect(ecl_alu_out_sel_sum_e);

  const output_mux = m.instance("output_mux", mux4ds_92Module, { SIZE: 64 });
  output_mux_dout.connect(output_mux.field("dout"));
  output_mux.field("in0").connect(adder_out);
  output_mux.field("in1").connect(byp_alu_rs3_data_e);
  output_mux.field("in2").connect(shft_alu_shift_out_e);
  output_mux.field("in3").connect(logic_out);
  output_mux.field("sel0").connect(ecl_alu_out_sel_sum_e);
  output_mux.field("sel1").connect(ecl_alu_out_sel_rs3_e);
  output_mux.field("sel2").connect(ecl_alu_out_sel_shift_e);
  output_mux.field("sel3").connect(ecl_alu_out_sel_logic_e);

  const chk_mem_addr = m.instance("chk_mem_addr", sparc_exu_alu_16eqlModule);
  alu_ecl_mem_addr_invalid_e_l.connect(chk_mem_addr.field("equal"));
  chk_mem_addr.field("in").connect(chk_mem_addr_in);

  m.at(source, 100, () => clk.connect(rclk));
  m.at(source, 101, () => byp_alu_rs2_data_e.connect(byp_alu_rs2_data_e_l.not()));
  m.at(source, 102, () => ecl_alu_out_sel_sum_e.connect(ecl_alu_out_sel_sum_e_l.not()));
  m.at(source, 103, () => ecl_alu_out_sel_rs3_e.connect(ecl_alu_out_sel_rs3_e_l.not()));
  m.at(source, 104, () => ecl_alu_out_sel_shift_e.connect(ecl_alu_out_sel_shift_e_l.not()));
  m.at(source, 105, () => ecl_alu_out_sel_logic_e.connect(ecl_alu_out_sel_logic_e_l.not()));
  m.at(source, 109, () => exu_ifu_regn_e.connect(byp_alu_rcc_data_e.bits(63)));
  m.at(source, 116, () => exu_lsu_ldst_va_e.connect(va_e.bits(47, 0)));
  m.at(source, 118, () => exu_lsu_early_va_e.connect(adder_out.bits(10, 3)));
  m.at(source, 120, () => exu_mmu_early_va_e.connect(adder_out.bits(7, 0)));
  m.at(source, 124, () => exu_ifu_brpc_e.connect(adder_out.bits(47, 0)));
  m.at(source, 125, () => alu_ecl_adder_out_63_e.connect(adder_out.bits(63)));
  m.at(source, 162, () => alu_ecl_zlow_e.connect(zcomp_in.bits(31, 0).orR().not()));
  m.at(source, 163, () => alu_ecl_zhigh_e.connect(zcomp_in.bits(63, 32).orR().not()));
  m.at(source, 166, () => alu_ecl_add_n64_e.connect(adder_out.bits(63)));
  m.at(source, 167, () => alu_ecl_add_n32_e.connect(adder_out.bits(31)));
  m.at(source, 168, () => alu_ecl_log_n64_e.connect(logic_out.bits(63)));
  m.at(source, 169, () => alu_ecl_log_n32_e.connect(logic_out.bits(31)));
  m.at(source, 112, () => va_e.connect(lsu_va_mux_dout));
  m.at(source, 126, () => adder_out.connect(addsub_adder_out));
  m.at(source, 129, () => spr_out.connect(addsub_spr_out));
  invert_d2e_si.connect(m.lit(0, 1));
  m.at(source, 150, () => logic_out.connect(logic_logic_out));
  m.at(source, 154, () => zcomp_in.connect(zcompmux_dout));
  m.at(source, 173, () => alu_byp_rd_data_e.connect(output_mux_dout));
  chk_mem_addr_in.connect(va_e.bits(63, 47));
  so.connect(m.lit(0, 1));
}));
