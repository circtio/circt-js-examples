// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_exu_alulogic.v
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
// T1-CPU/exu/sparc_exu_alulogic.v:33 (fixed configuration)
import { defineModule } from '@circt/circt';
import mux4ds_92Module from './mux4ds_92.mjs';
import dp_buffer_146Module from './dp_buffer_146.mjs';
import dp_buffer_242Module from './dp_buffer_242.mjs';

const source = "T1-CPU/exu/sparc_exu_alulogic.v";
export default defineModule("sparc_exu_alulogic", m => m.at(source, 33, () => {
  const logic_out = m.output("logic_out", 64);
  const rs1_data = m.input("rs1_data", 64);
  const rs2_data = m.input("rs2_data", 64);
  const isand = m.input("isand", 1);
  const isor = m.input("isor", 1);
  const isxor = m.input("isxor", 1);
  const pass_rs2_data = m.input("pass_rs2_data", 1);
  const inv_logic = m.input("inv_logic", 1);
  const ifu_exu_sethi_inst_e = m.input("ifu_exu_sethi_inst_e", 1);

  const rs1_data_bf1 = m.wire("rs1_data_bf1", 64);
  const rs2_data_bf1 = m.wire("rs2_data_bf1", 64);
  const mov_data = m.wire("mov_data", 64);
  const result_and = m.wire("result_and", 64);
  const result_or = m.wire("result_or", 64);
  const result_xor = m.wire("result_xor", 64);
  const rs2_xor_invert = m.wire("rs2_xor_invert", 64);
  const logic_mux_dout = m.wire("logic_mux_dout", 64);
  const rs1_data_buf_dout = m.wire("rs1_data_buf_dout", 64);
  const rs2_data_buf_dout = m.wire("rs2_data_buf_dout", 64);
  const rs2_data_buf2_dout = m.wire("rs2_data_buf2_dout", 32);
  const rs2_data_buf2_in = m.wire("rs2_data_buf2_in", 32);
  const mov_data_63_32 = m.wire("mov_data_63_32", 32);

  const logic_mux = m.instance("logic_mux", mux4ds_92Module, { SIZE: 64 });
  logic_mux_dout.connect(logic_mux.field("dout"));
  logic_mux.field("in0").connect(result_and);
  logic_mux.field("in1").connect(result_or);
  logic_mux.field("in2").connect(result_xor);
  logic_mux.field("in3").connect(mov_data);
  logic_mux.field("sel0").connect(isand);
  logic_mux.field("sel1").connect(isor);
  logic_mux.field("sel2").connect(isxor);
  logic_mux.field("sel3").connect(pass_rs2_data);

  const rs1_data_buf = m.instance("rs1_data_buf", dp_buffer_146Module, { SIZE: 64 });
  rs1_data_buf_dout.connect(rs1_data_buf.field("dout"));
  rs1_data_buf.field("in").connect(rs1_data);

  const rs2_data_buf = m.instance("rs2_data_buf", dp_buffer_146Module, { SIZE: 64 });
  rs2_data_buf_dout.connect(rs2_data_buf.field("dout"));
  rs2_data_buf.field("in").connect(rs2_data);

  const rs2_data_buf2 = m.instance("rs2_data_buf2", dp_buffer_242Module, { SIZE: 32 });
  rs2_data_buf2_dout.connect(rs2_data_buf2.field("dout"));
  rs2_data_buf2.field("in").connect(rs2_data_buf2_in);

  m.at(source, 81, () => rs2_xor_invert.connect(rs2_data_bf1.xor(m.cat(...Array(64).fill(inv_logic)))));
  m.at(source, 84, () => result_and.connect(rs1_data_bf1.and(rs2_xor_invert)));
  m.at(source, 85, () => result_or.connect(rs1_data_bf1.or(rs2_xor_invert)));
  m.at(source, 86, () => result_xor.connect(rs1_data_bf1.xor(rs2_xor_invert)));
  m.at(source, 62, () => logic_out.connect(logic_mux_dout));
  m.at(source, 73, () => rs1_data_bf1.connect(rs1_data_buf_dout));
  m.at(source, 74, () => rs2_data_bf1.connect(rs2_data_buf_dout));
  rs2_data_buf2_in.connect(rs2_data_bf1.bits(31, 0));
  mov_data_63_32.connect(rs2_data_bf1.bits(63, 32).and(m.cat(...Array(32).fill(ifu_exu_sethi_inst_e.not()))));
  m.at(source, 78, () => mov_data.connect(m.cat(mov_data_63_32, rs2_data_buf2_dout)));
}));
