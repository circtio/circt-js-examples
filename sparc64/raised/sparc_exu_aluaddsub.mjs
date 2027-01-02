// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_exu_aluaddsub.v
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
// T1-CPU/exu/sparc_exu_aluaddsub.v:35 (fixed configuration)
import { defineModule } from '@circt/circt';
import dff_s_61Module from './dff_s_61.mjs';
import sparc_exu_aluadder64Module from './sparc_exu_aluadder64.mjs';
import sparc_exu_alusprModule from './sparc_exu_aluspr.mjs';

const source = "T1-CPU/exu/sparc_exu_aluaddsub.v";
export default defineModule("sparc_exu_aluaddsub", m => m.at(source, 35, () => {
  const adder_out = m.output("adder_out", 64);
  const spr_out = m.output("spr_out", 64);
  const alu_ecl_cout64_e_l = m.output("alu_ecl_cout64_e_l", 1);
  const alu_ecl_cout32_e = m.output("alu_ecl_cout32_e", 1);
  const alu_ecl_adderin2_63_e = m.output("alu_ecl_adderin2_63_e", 1);
  const alu_ecl_adderin2_31_e = m.output("alu_ecl_adderin2_31_e", 1);
  const clk = m.input("clk", 1);
  const se = m.input("se", 1);
  const byp_alu_rs1_data_e = m.input("byp_alu_rs1_data_e", 64);
  const byp_alu_rs2_data_e = m.input("byp_alu_rs2_data_e", 64);
  const ecl_alu_cin_e = m.input("ecl_alu_cin_e", 1);
  const ifu_exu_invert_d = m.input("ifu_exu_invert_d", 1);

  const rs2_data = m.wire("rs2_data", 64);
  const rs1_data = m.wire("rs1_data", 64);
  const subtract_d = m.wire("subtract_d", 64);
  const subtract_e = m.wire("subtract_e", 64);
  const cout64_e = m.wire("cout64_e", 1);
  const sub_dff_q = m.wire("sub_dff_q", 64);
  const sub_dff_si = m.wire("sub_dff_si", 64);
  const adder_adder_out = m.wire("adder_adder_out", 64);
  const spr_spr_out = m.wire("spr_spr_out", 64);

  const sub_dff = m.instance("sub_dff", dff_s_61Module, { SIZE: 64 });
  sub_dff.field("din").connect(subtract_d);
  sub_dff.field("clk").connect(clk);
  sub_dff_q.connect(sub_dff.field("q"));
  sub_dff.field("se").connect(se);
  sub_dff.field("si").connect(sub_dff_si);

  const adder = m.instance("adder", sparc_exu_aluadder64Module);
  adder.field("rs1_data").connect(rs1_data);
  adder.field("rs2_data").connect(rs2_data);
  adder.field("cin").connect(ecl_alu_cin_e);
  adder_adder_out.connect(adder.field("adder_out"));
  alu_ecl_cout32_e.connect(adder.field("cout32"));
  cout64_e.connect(adder.field("cout64"));

  const spr = m.instance("spr", sparc_exu_alusprModule);
  spr_spr_out.connect(spr.field("spr_out"));
  spr.field("rs1_data").connect(rs1_data);
  spr.field("rs2_data").connect(rs2_data);
  spr.field("cin").connect(ecl_alu_cin_e);

  m.at(source, 67, () => subtract_d.connect(m.cat(...Array(64).fill(ifu_exu_invert_d))));
  m.at(source, 71, () => rs1_data.connect(byp_alu_rs1_data_e));
  m.at(source, 73, () => rs2_data.connect(byp_alu_rs2_data_e.xor(subtract_e)));
  m.at(source, 75, () => alu_ecl_adderin2_63_e.connect(rs2_data.bits(63)));
  m.at(source, 76, () => alu_ecl_adderin2_31_e.connect(rs2_data.bits(31)));
  m.at(source, 80, () => alu_ecl_cout64_e_l.connect(cout64_e.not()));
  m.at(source, 68, () => subtract_e.connect(sub_dff_q));
  sub_dff_si.connect(m.lit(0, 64));
  m.at(source, 78, () => adder_out.connect(adder_adder_out));
  m.at(source, 85, () => spr_out.connect(spr_spr_out));
}));
