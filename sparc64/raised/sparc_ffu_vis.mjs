// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_ffu_vis.v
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
// T1-CPU/ffu/sparc_ffu_vis.v:28 (fixed configuration)
import { defineModule } from '@circt/circt';
import sparc_ffu_part_add32Module from './sparc_ffu_part_add32.mjs';
import dp_buffer_146Module from './dp_buffer_146.mjs';
import dp_buffer_223Module from './dp_buffer_223.mjs';
import mux4ds_224Module from './mux4ds_224.mjs';
import dp_mux2es_59Module from './dp_mux2es_59.mjs';
import mux3ds_127Module from './mux3ds_127.mjs';
import mux4ds_92Module from './mux4ds_92.mjs';

const source = "T1-CPU/ffu/sparc_ffu_vis.v";
export default defineModule("sparc_ffu_vis", m => m.at(source, 28, () => {
  const vis_dp_rd_data = m.output("vis_dp_rd_data", 64);
  const dp_vis_rs1_data = m.input("dp_vis_rs1_data", 64);
  const dp_vis_rs2_data = m.input("dp_vis_rs2_data", 64);
  const ctl_vis_sel_add = m.input("ctl_vis_sel_add", 1);
  const ctl_vis_sel_log = m.input("ctl_vis_sel_log", 1);
  const ctl_vis_sel_align = m.input("ctl_vis_sel_align", 1);
  const ctl_vis_add32 = m.input("ctl_vis_add32", 1);
  const ctl_vis_subtract = m.input("ctl_vis_subtract", 1);
  const ctl_vis_cin = m.input("ctl_vis_cin", 1);
  const ctl_vis_align0 = m.input("ctl_vis_align0", 1);
  const ctl_vis_align2 = m.input("ctl_vis_align2", 1);
  const ctl_vis_align4 = m.input("ctl_vis_align4", 1);
  const ctl_vis_align6 = m.input("ctl_vis_align6", 1);
  const ctl_vis_align_odd = m.input("ctl_vis_align_odd", 1);
  const ctl_vis_log_sel_pass = m.input("ctl_vis_log_sel_pass", 1);
  const ctl_vis_log_sel_nand = m.input("ctl_vis_log_sel_nand", 1);
  const ctl_vis_log_sel_nor = m.input("ctl_vis_log_sel_nor", 1);
  const ctl_vis_log_sel_xor = m.input("ctl_vis_log_sel_xor", 1);
  const ctl_vis_log_invert_rs1 = m.input("ctl_vis_log_invert_rs1", 1);
  const ctl_vis_log_invert_rs2 = m.input("ctl_vis_log_invert_rs2", 1);
  const ctl_vis_log_constant = m.input("ctl_vis_log_constant", 1);
  const ctl_vis_log_pass_const = m.input("ctl_vis_log_pass_const", 1);
  const ctl_vis_log_pass_rs1 = m.input("ctl_vis_log_pass_rs1", 1);
  const ctl_vis_log_pass_rs2 = m.input("ctl_vis_log_pass_rs2", 1);

  const align_data1 = m.wire("align_data1", 72);
  const align_rs1 = m.wire("align_rs1", 64);
  const align_rs2 = m.wire("align_rs2", 56);
  const add_out = m.wire("add_out", 64);
  const log_out = m.wire("log_out", 64);
  const align_out = m.wire("align_out", 64);
  const add_in_rs1 = m.wire("add_in_rs1", 64);
  const add_in_rs2 = m.wire("add_in_rs2", 64);
  const logic_nor = m.wire("logic_nor", 64);
  const logic_pass = m.wire("logic_pass", 64);
  const logic_xor = m.wire("logic_xor", 64);
  const logic_nand = m.wire("logic_nand", 64);
  const logic_rs1 = m.wire("logic_rs1", 64);
  const logic_rs2 = m.wire("logic_rs2", 64);
  const part_adder_hi_z = m.wire("part_adder_hi_z", 32);
  const part_adder_hi_a = m.wire("part_adder_hi_a", 32);
  const part_adder_hi_b = m.wire("part_adder_hi_b", 32);
  const part_adder_lo_z = m.wire("part_adder_lo_z", 32);
  const part_adder_lo_a = m.wire("part_adder_lo_a", 32);
  const part_adder_lo_b = m.wire("part_adder_lo_b", 32);
  const align_rs1_buf_dout = m.wire("align_rs1_buf_dout", 64);
  const align_rs2_buf_dout = m.wire("align_rs2_buf_dout", 56);
  const align_rs2_buf_in = m.wire("align_rs2_buf_in", 56);
  const falign_mux1_dout = m.wire("falign_mux1_dout", 72);
  const falign_mux1_in0 = m.wire("falign_mux1_in0", 72);
  const falign_mux1_in1 = m.wire("falign_mux1_in1", 72);
  const falign_mux1_in2 = m.wire("falign_mux1_in2", 72);
  const falign_mux1_in3 = m.wire("falign_mux1_in3", 72);
  const falign_mux2_dout = m.wire("falign_mux2_dout", 64);
  const falign_mux2_in0 = m.wire("falign_mux2_in0", 64);
  const falign_mux2_in1 = m.wire("falign_mux2_in1", 64);
  const pass_mux_dout = m.wire("pass_mux_dout", 64);
  const pass_mux_in0 = m.wire("pass_mux_in0", 64);
  const logic_mux_dout = m.wire("logic_mux_dout", 64);
  const output_mux_dout = m.wire("output_mux_dout", 64);

  const part_adder_hi = m.instance("part_adder_hi", sparc_ffu_part_add32Module);
  part_adder_hi_z.connect(part_adder_hi.field("z"));
  part_adder_hi.field("a").connect(part_adder_hi_a);
  part_adder_hi.field("b").connect(part_adder_hi_b);
  part_adder_hi.field("cin").connect(ctl_vis_cin);
  part_adder_hi.field("add32").connect(ctl_vis_add32);

  const part_adder_lo = m.instance("part_adder_lo", sparc_ffu_part_add32Module);
  part_adder_lo_z.connect(part_adder_lo.field("z"));
  part_adder_lo.field("a").connect(part_adder_lo_a);
  part_adder_lo.field("b").connect(part_adder_lo_b);
  part_adder_lo.field("cin").connect(ctl_vis_cin);
  part_adder_lo.field("add32").connect(ctl_vis_add32);

  const align_rs1_buf = m.instance("align_rs1_buf", dp_buffer_146Module, { SIZE: 64 });
  align_rs1_buf_dout.connect(align_rs1_buf.field("dout"));
  align_rs1_buf.field("in").connect(dp_vis_rs1_data);

  const align_rs2_buf = m.instance("align_rs2_buf", dp_buffer_223Module, { SIZE: 56 });
  align_rs2_buf_dout.connect(align_rs2_buf.field("dout"));
  align_rs2_buf.field("in").connect(align_rs2_buf_in);

  const falign_mux1 = m.instance("falign_mux1", mux4ds_224Module, { SIZE: 72 });
  falign_mux1_dout.connect(falign_mux1.field("dout"));
  falign_mux1.field("in0").connect(falign_mux1_in0);
  falign_mux1.field("in1").connect(falign_mux1_in1);
  falign_mux1.field("in2").connect(falign_mux1_in2);
  falign_mux1.field("in3").connect(falign_mux1_in3);
  falign_mux1.field("sel0").connect(ctl_vis_align0);
  falign_mux1.field("sel1").connect(ctl_vis_align2);
  falign_mux1.field("sel2").connect(ctl_vis_align4);
  falign_mux1.field("sel3").connect(ctl_vis_align6);

  const falign_mux2 = m.instance("falign_mux2", dp_mux2es_59Module, { SIZE: 64 });
  falign_mux2_dout.connect(falign_mux2.field("dout"));
  falign_mux2.field("in0").connect(falign_mux2_in0);
  falign_mux2.field("in1").connect(falign_mux2_in1);
  falign_mux2.field("sel").connect(ctl_vis_align_odd);

  const pass_mux = m.instance("pass_mux", mux3ds_127Module, { SIZE: 64 });
  pass_mux_dout.connect(pass_mux.field("dout"));
  pass_mux.field("in0").connect(pass_mux_in0);
  pass_mux.field("in1").connect(logic_rs1);
  pass_mux.field("in2").connect(logic_rs2);
  pass_mux.field("sel0").connect(ctl_vis_log_pass_const);
  pass_mux.field("sel1").connect(ctl_vis_log_pass_rs1);
  pass_mux.field("sel2").connect(ctl_vis_log_pass_rs2);

  const logic_mux = m.instance("logic_mux", mux4ds_92Module, { SIZE: 64 });
  logic_mux_dout.connect(logic_mux.field("dout"));
  logic_mux.field("in0").connect(logic_nor);
  logic_mux.field("in1").connect(logic_nand);
  logic_mux.field("in2").connect(logic_xor);
  logic_mux.field("in3").connect(logic_pass);
  logic_mux.field("sel0").connect(ctl_vis_log_sel_nor);
  logic_mux.field("sel1").connect(ctl_vis_log_sel_nand);
  logic_mux.field("sel2").connect(ctl_vis_log_sel_xor);
  logic_mux.field("sel3").connect(ctl_vis_log_sel_pass);

  const output_mux = m.instance("output_mux", mux3ds_127Module, { SIZE: 64 });
  output_mux_dout.connect(output_mux.field("dout"));
  output_mux.field("in0").connect(add_out);
  output_mux.field("in1").connect(log_out);
  output_mux.field("in2").connect(align_out);
  output_mux.field("sel0").connect(ctl_vis_sel_add);
  output_mux.field("sel1").connect(ctl_vis_sel_log);
  output_mux.field("sel2").connect(ctl_vis_sel_align);

  m.at(source, 91, () => add_in_rs1.connect(dp_vis_rs1_data));
  m.at(source, 92, () => add_in_rs2.connect(dp_vis_rs2_data.xor(m.cat(...Array(64).fill(ctl_vis_subtract)))));
  m.at(source, 136, () => logic_rs1.connect(dp_vis_rs1_data.xor(m.cat(...Array(64).fill(ctl_vis_log_invert_rs1)))));
  m.at(source, 137, () => logic_rs2.connect(dp_vis_rs2_data.xor(m.cat(...Array(64).fill(ctl_vis_log_invert_rs2)))));
  m.at(source, 140, () => logic_nor.connect(logic_rs1.or(logic_rs2).not()));
  m.at(source, 141, () => logic_nand.connect(logic_rs1.and(logic_rs2).not()));
  m.at(source, 142, () => logic_xor.connect(logic_rs1.xor(logic_rs2)));
  part_adder_hi_a.connect(add_in_rs1.bits(63, 32));
  part_adder_hi_b.connect(add_in_rs2.bits(63, 32));
  part_adder_lo_a.connect(add_in_rs1.bits(31, 0));
  part_adder_lo_b.connect(add_in_rs2.bits(31, 0));
  m.at(source, 111, () => align_rs1.connect(align_rs1_buf_dout));
  m.at(source, 112, () => align_rs2.connect(align_rs2_buf_dout));
  align_rs2_buf_in.connect(dp_vis_rs2_data.bits(63, 8));
  m.at(source, 113, () => align_data1.connect(falign_mux1_dout));
  falign_mux1_in0.connect(m.cat(align_rs1, align_rs2.bits(55, 48)));
  falign_mux1_in1.connect(m.cat(align_rs1.bits(47, 0), align_rs2.bits(55, 32)));
  falign_mux1_in2.connect(m.cat(align_rs1.bits(31, 0), align_rs2.bits(55, 16)));
  falign_mux1_in3.connect(m.cat(align_rs1.bits(15, 0), align_rs2));
  m.at(source, 122, () => align_out.connect(falign_mux2_dout));
  falign_mux2_in0.connect(align_data1.bits(71, 8));
  falign_mux2_in1.connect(align_data1.bits(63, 0));
  m.at(source, 145, () => logic_pass.connect(pass_mux_dout));
  pass_mux_in0.connect(m.cat(...Array(64).fill(ctl_vis_log_constant)));
  m.at(source, 154, () => log_out.connect(logic_mux_dout));
  m.at(source, 169, () => vis_dp_rd_data.connect(output_mux_dout));
  m.at(source, 98, () => add_out.connect(m.cat(part_adder_hi_z, part_adder_lo_z)));
}));
