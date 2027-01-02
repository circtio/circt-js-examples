// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_exu_shft.v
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
// T1-CPU/exu/sparc_exu_shft.v:29 (fixed configuration)
import { defineModule } from '@circt/circt';
import dp_mux2es_59Module from './dp_mux2es_59.mjs';
import dp_mux2esModule from './dp_mux2es.mjs';
import mux4ds_92Module from './mux4ds_92.mjs';
import dp_buffer_146Module from './dp_buffer_146.mjs';

const source = "T1-CPU/exu/sparc_exu_shft.v";
export default defineModule("sparc_exu_shft", m => m.at(source, 29, () => {
  const shft_alu_shift_out_e = m.output("shft_alu_shift_out_e", 64);
  const ecl_shft_lshift_e_l = m.input("ecl_shft_lshift_e_l", 1);
  const ecl_shft_op32_e = m.input("ecl_shft_op32_e", 1);
  const ecl_shft_shift4_e = m.input("ecl_shft_shift4_e", 4);
  const ecl_shft_shift1_e = m.input("ecl_shft_shift1_e", 4);
  const byp_alu_rs1_data_e = m.input("byp_alu_rs1_data_e", 64);
  const byp_alu_rs2_data_e = m.input("byp_alu_rs2_data_e", 2);
  const ecl_shft_enshift_e_l = m.input("ecl_shft_enshift_e_l", 1);
  const ecl_shft_extendbit_e = m.input("ecl_shft_extendbit_e", 1);
  const ecl_shft_extend32bit_e_l = m.input("ecl_shft_extend32bit_e_l", 1);

  const shifter_input = m.wire("shifter_input", 64);
  const shifter_input_b1 = m.wire("shifter_input_b1", 64);
  const rshifterinput = m.wire("rshifterinput", 64);
  const rshifterinput_b1 = m.wire("rshifterinput_b1", 64);
  const lshift16 = m.wire("lshift16", 64);
  const rshift16 = m.wire("rshift16", 64);
  const lshift4 = m.wire("lshift4", 64);
  const rshift4 = m.wire("rshift4", 64);
  const lshift1 = m.wire("lshift1", 64);
  const rshift1 = m.wire("rshift1", 64);
  const lshift16_b1 = m.wire("lshift16_b1", 64);
  const rshift16_b1 = m.wire("rshift16_b1", 64);
  const lshift4_b1 = m.wire("lshift4_b1", 64);
  const rshift4_b1 = m.wire("rshift4_b1", 64);
  const shft_extendbit_e = m.wire("shft_extendbit_e", 48);
  const shift16_e = m.wire("shift16_e", 4);
  const shiftby_msb = m.wire("shiftby_msb", 1);
  const extend32bit_e = m.wire("extend32bit_e", 1);
  const mux_shiftout_dout = m.wire("mux_shiftout_dout", 64);
  const mux_rshift_extend_dout = m.wire("mux_rshift_extend_dout", 32);
  const mux_rshift_extend_in0 = m.wire("mux_rshift_extend_in0", 32);
  const mux_rshift_extend_in1 = m.wire("mux_rshift_extend_in1", 32);
  const mux_right16_dout = m.wire("mux_right16_dout", 64);
  const mux_right16_in0 = m.wire("mux_right16_in0", 64);
  const mux_right16_in1 = m.wire("mux_right16_in1", 64);
  const mux_right16_in2 = m.wire("mux_right16_in2", 64);
  const mux_right16_sel0 = m.wire("mux_right16_sel0", 1);
  const mux_right16_sel1 = m.wire("mux_right16_sel1", 1);
  const mux_right16_sel2 = m.wire("mux_right16_sel2", 1);
  const mux_right16_sel3 = m.wire("mux_right16_sel3", 1);
  const mux_right4_dout = m.wire("mux_right4_dout", 64);
  const mux_right4_in0 = m.wire("mux_right4_in0", 64);
  const mux_right4_in1 = m.wire("mux_right4_in1", 64);
  const mux_right4_in2 = m.wire("mux_right4_in2", 64);
  const mux_right4_sel0 = m.wire("mux_right4_sel0", 1);
  const mux_right4_sel1 = m.wire("mux_right4_sel1", 1);
  const mux_right4_sel2 = m.wire("mux_right4_sel2", 1);
  const mux_right4_sel3 = m.wire("mux_right4_sel3", 1);
  const mux_right1_dout = m.wire("mux_right1_dout", 64);
  const mux_right1_in0 = m.wire("mux_right1_in0", 64);
  const mux_right1_in1 = m.wire("mux_right1_in1", 64);
  const mux_right1_in2 = m.wire("mux_right1_in2", 64);
  const mux_right1_sel0 = m.wire("mux_right1_sel0", 1);
  const mux_right1_sel1 = m.wire("mux_right1_sel1", 1);
  const mux_right1_sel2 = m.wire("mux_right1_sel2", 1);
  const mux_right1_sel3 = m.wire("mux_right1_sel3", 1);
  const buf_rshiftin_dout = m.wire("buf_rshiftin_dout", 64);
  const buf_rshift16_dout = m.wire("buf_rshift16_dout", 64);
  const buf_rshift4_dout = m.wire("buf_rshift4_dout", 64);
  const mux_left16_dout = m.wire("mux_left16_dout", 64);
  const mux_left16_in0 = m.wire("mux_left16_in0", 64);
  const mux_left16_in1 = m.wire("mux_left16_in1", 64);
  const mux_left16_in2 = m.wire("mux_left16_in2", 64);
  const mux_left16_sel0 = m.wire("mux_left16_sel0", 1);
  const mux_left16_sel1 = m.wire("mux_left16_sel1", 1);
  const mux_left16_sel2 = m.wire("mux_left16_sel2", 1);
  const mux_left16_sel3 = m.wire("mux_left16_sel3", 1);
  const mux_left4_dout = m.wire("mux_left4_dout", 64);
  const mux_left4_in0 = m.wire("mux_left4_in0", 64);
  const mux_left4_in1 = m.wire("mux_left4_in1", 64);
  const mux_left4_in2 = m.wire("mux_left4_in2", 64);
  const mux_left4_sel0 = m.wire("mux_left4_sel0", 1);
  const mux_left4_sel1 = m.wire("mux_left4_sel1", 1);
  const mux_left4_sel2 = m.wire("mux_left4_sel2", 1);
  const mux_left4_sel3 = m.wire("mux_left4_sel3", 1);
  const mux_left1_dout = m.wire("mux_left1_dout", 64);
  const mux_left1_in0 = m.wire("mux_left1_in0", 64);
  const mux_left1_in1 = m.wire("mux_left1_in1", 64);
  const mux_left1_in2 = m.wire("mux_left1_in2", 64);
  const mux_left1_sel0 = m.wire("mux_left1_sel0", 1);
  const mux_left1_sel1 = m.wire("mux_left1_sel1", 1);
  const mux_left1_sel2 = m.wire("mux_left1_sel2", 1);
  const mux_left1_sel3 = m.wire("mux_left1_sel3", 1);
  const buf_lshiftin_dout = m.wire("buf_lshiftin_dout", 64);
  const buf_lshift16_dout = m.wire("buf_lshift16_dout", 64);
  const buf_lshift4_dout = m.wire("buf_lshift4_dout", 64);
  const shift16_e_0_0 = m.wire("shift16_e_0_0", 1);
  const shift16_e_1_1 = m.wire("shift16_e_1_1", 1);
  const shift16_e_2_2 = m.wire("shift16_e_2_2", 1);
  const shift16_e_3_3 = m.wire("shift16_e_3_3", 1);
  const rshifterinput_31_0 = m.wire("rshifterinput_31_0", 32);

  const mux_shiftout = m.instance("mux_shiftout", dp_mux2es_59Module, { SIZE: 64 });
  mux_shiftout_dout.connect(mux_shiftout.field("dout"));
  mux_shiftout.field("in0").connect(lshift1);
  mux_shiftout.field("in1").connect(rshift1);
  mux_shiftout.field("sel").connect(ecl_shft_lshift_e_l);

  const mux_rshift_extend = m.instance("mux_rshift_extend", dp_mux2esModule, { SIZE: 32 });
  mux_rshift_extend_dout.connect(mux_rshift_extend.field("dout"));
  mux_rshift_extend.field("in0").connect(mux_rshift_extend_in0);
  mux_rshift_extend.field("in1").connect(mux_rshift_extend_in1);
  mux_rshift_extend.field("sel").connect(ecl_shft_op32_e);

  const mux_right16 = m.instance("mux_right16", mux4ds_92Module, { SIZE: 64 });
  mux_right16_dout.connect(mux_right16.field("dout"));
  mux_right16.field("in0").connect(mux_right16_in0);
  mux_right16.field("in1").connect(mux_right16_in1);
  mux_right16.field("in2").connect(mux_right16_in2);
  mux_right16.field("in3").connect(rshifterinput_b1);
  mux_right16.field("sel0").connect(mux_right16_sel0);
  mux_right16.field("sel1").connect(mux_right16_sel1);
  mux_right16.field("sel2").connect(mux_right16_sel2);
  mux_right16.field("sel3").connect(mux_right16_sel3);

  const mux_right4 = m.instance("mux_right4", mux4ds_92Module, { SIZE: 64 });
  mux_right4_dout.connect(mux_right4.field("dout"));
  mux_right4.field("in0").connect(mux_right4_in0);
  mux_right4.field("in1").connect(mux_right4_in1);
  mux_right4.field("in2").connect(mux_right4_in2);
  mux_right4.field("in3").connect(rshift16_b1);
  mux_right4.field("sel0").connect(mux_right4_sel0);
  mux_right4.field("sel1").connect(mux_right4_sel1);
  mux_right4.field("sel2").connect(mux_right4_sel2);
  mux_right4.field("sel3").connect(mux_right4_sel3);

  const mux_right1 = m.instance("mux_right1", mux4ds_92Module, { SIZE: 64 });
  mux_right1_dout.connect(mux_right1.field("dout"));
  mux_right1.field("in0").connect(mux_right1_in0);
  mux_right1.field("in1").connect(mux_right1_in1);
  mux_right1.field("in2").connect(mux_right1_in2);
  mux_right1.field("in3").connect(rshift4_b1);
  mux_right1.field("sel0").connect(mux_right1_sel0);
  mux_right1.field("sel1").connect(mux_right1_sel1);
  mux_right1.field("sel2").connect(mux_right1_sel2);
  mux_right1.field("sel3").connect(mux_right1_sel3);

  const buf_rshiftin = m.instance("buf_rshiftin", dp_buffer_146Module, { SIZE: 64 });
  buf_rshiftin_dout.connect(buf_rshiftin.field("dout"));
  buf_rshiftin.field("in").connect(rshifterinput);

  const buf_rshift16 = m.instance("buf_rshift16", dp_buffer_146Module, { SIZE: 64 });
  buf_rshift16_dout.connect(buf_rshift16.field("dout"));
  buf_rshift16.field("in").connect(rshift16);

  const buf_rshift4 = m.instance("buf_rshift4", dp_buffer_146Module, { SIZE: 64 });
  buf_rshift4_dout.connect(buf_rshift4.field("dout"));
  buf_rshift4.field("in").connect(rshift4);

  const mux_left16 = m.instance("mux_left16", mux4ds_92Module, { SIZE: 64 });
  mux_left16_dout.connect(mux_left16.field("dout"));
  mux_left16.field("in0").connect(mux_left16_in0);
  mux_left16.field("in1").connect(mux_left16_in1);
  mux_left16.field("in2").connect(mux_left16_in2);
  mux_left16.field("in3").connect(shifter_input_b1);
  mux_left16.field("sel0").connect(mux_left16_sel0);
  mux_left16.field("sel1").connect(mux_left16_sel1);
  mux_left16.field("sel2").connect(mux_left16_sel2);
  mux_left16.field("sel3").connect(mux_left16_sel3);

  const mux_left4 = m.instance("mux_left4", mux4ds_92Module, { SIZE: 64 });
  mux_left4_dout.connect(mux_left4.field("dout"));
  mux_left4.field("in0").connect(mux_left4_in0);
  mux_left4.field("in1").connect(mux_left4_in1);
  mux_left4.field("in2").connect(mux_left4_in2);
  mux_left4.field("in3").connect(lshift16_b1);
  mux_left4.field("sel0").connect(mux_left4_sel0);
  mux_left4.field("sel1").connect(mux_left4_sel1);
  mux_left4.field("sel2").connect(mux_left4_sel2);
  mux_left4.field("sel3").connect(mux_left4_sel3);

  const mux_left1 = m.instance("mux_left1", mux4ds_92Module, { SIZE: 64 });
  mux_left1_dout.connect(mux_left1.field("dout"));
  mux_left1.field("in0").connect(mux_left1_in0);
  mux_left1.field("in1").connect(mux_left1_in1);
  mux_left1.field("in2").connect(mux_left1_in2);
  mux_left1.field("in3").connect(lshift4_b1);
  mux_left1.field("sel0").connect(mux_left1_sel0);
  mux_left1.field("sel1").connect(mux_left1_sel1);
  mux_left1.field("sel2").connect(mux_left1_sel2);
  mux_left1.field("sel3").connect(mux_left1_sel3);

  const buf_lshiftin = m.instance("buf_lshiftin", dp_buffer_146Module, { SIZE: 64 });
  buf_lshiftin_dout.connect(buf_lshiftin.field("dout"));
  buf_lshiftin.field("in").connect(shifter_input);

  const buf_lshift16 = m.instance("buf_lshift16", dp_buffer_146Module, { SIZE: 64 });
  buf_lshift16_dout.connect(buf_lshift16.field("dout"));
  buf_lshift16.field("in").connect(lshift16);

  const buf_lshift4 = m.instance("buf_lshift4", dp_buffer_146Module, { SIZE: 64 });
  buf_lshift4_dout.connect(buf_lshift4.field("dout"));
  buf_lshift4.field("in").connect(lshift4);

  m.at(source, 70, () => shiftby_msb.connect(byp_alu_rs2_data_e.bits(1).and(ecl_shft_op32_e.not())));
  m.at(source, 76, () => shifter_input.connect(byp_alu_rs1_data_e.and(m.cat(...Array(64).fill(ecl_shft_enshift_e_l.not())))));
  m.at(source, 84, () => extend32bit_e.connect(ecl_shft_extend32bit_e_l.not()));
  m.at(source, 91, () => shft_extendbit_e.connect(m.cat(...Array(48).fill(ecl_shft_extendbit_e))));
  m.at(source, 79, () => shft_alu_shift_out_e.connect(mux_shiftout_dout));
  mux_rshift_extend_in0.connect(byp_alu_rs1_data_e.bits(63, 32));
  mux_rshift_extend_in1.connect(m.cat(...Array(32).fill(extend32bit_e)));
  m.at(source, 94, () => rshift16.connect(mux_right16_dout));
  mux_right16_in0.connect(m.cat(shft_extendbit_e, rshifterinput_b1.bits(63, 48)));
  mux_right16_in1.connect(m.cat(shft_extendbit_e.bits(47, 16), rshifterinput_b1.bits(63, 32)));
  mux_right16_in2.connect(m.cat(shft_extendbit_e.bits(47, 32), rshifterinput_b1.bits(63, 16)));
  mux_right16_sel0.connect(shift16_e_3_3);
  mux_right16_sel1.connect(shift16_e_2_2);
  mux_right16_sel2.connect(shift16_e_1_1);
  mux_right16_sel3.connect(shift16_e_0_0);
  m.at(source, 103, () => rshift4.connect(mux_right4_dout));
  mux_right4_in0.connect(m.cat(shft_extendbit_e.bits(47, 36), rshift16_b1.bits(63, 12)));
  mux_right4_in1.connect(m.cat(shft_extendbit_e.bits(47, 40), rshift16_b1.bits(63, 8)));
  mux_right4_in2.connect(m.cat(shft_extendbit_e.bits(47, 44), rshift16_b1.bits(63, 4)));
  mux_right4_sel0.connect(ecl_shft_shift4_e.bits(3));
  mux_right4_sel1.connect(ecl_shft_shift4_e.bits(2));
  mux_right4_sel2.connect(ecl_shft_shift4_e.bits(1));
  mux_right4_sel3.connect(ecl_shft_shift4_e.bits(0));
  m.at(source, 112, () => rshift1.connect(mux_right1_dout));
  mux_right1_in0.connect(m.cat(shft_extendbit_e.bits(47, 45), rshift4_b1.bits(63, 3)));
  mux_right1_in1.connect(m.cat(shft_extendbit_e.bits(47, 46), rshift4_b1.bits(63, 2)));
  mux_right1_in2.connect(m.cat(shft_extendbit_e.bits(47), rshift4_b1.bits(63, 1)));
  mux_right1_sel0.connect(ecl_shft_shift1_e.bits(3));
  mux_right1_sel1.connect(ecl_shft_shift1_e.bits(2));
  mux_right1_sel2.connect(ecl_shft_shift1_e.bits(1));
  mux_right1_sel3.connect(ecl_shft_shift1_e.bits(0));
  m.at(source, 123, () => rshifterinput_b1.connect(buf_rshiftin_dout));
  m.at(source, 124, () => rshift16_b1.connect(buf_rshift16_dout));
  m.at(source, 125, () => rshift4_b1.connect(buf_rshift4_dout));
  m.at(source, 128, () => lshift16.connect(mux_left16_dout));
  mux_left16_in0.connect(m.cat(shifter_input_b1.bits(15, 0), m.cat(...Array(48).fill(m.lit(0, 1)))));
  mux_left16_in1.connect(m.cat(shifter_input_b1.bits(31, 0), m.cat(...Array(32).fill(m.lit(0, 1)))));
  mux_left16_in2.connect(m.cat(shifter_input_b1.bits(47, 0), m.cat(...Array(16).fill(m.lit(0, 1)))));
  mux_left16_sel0.connect(shift16_e_3_3);
  mux_left16_sel1.connect(shift16_e_2_2);
  mux_left16_sel2.connect(shift16_e_1_1);
  mux_left16_sel3.connect(shift16_e_0_0);
  m.at(source, 137, () => lshift4.connect(mux_left4_dout));
  mux_left4_in0.connect(m.cat(lshift16_b1.bits(51, 0), m.cat(...Array(12).fill(m.lit(0, 1)))));
  mux_left4_in1.connect(m.cat(lshift16_b1.bits(55, 0), m.cat(...Array(8).fill(m.lit(0, 1)))));
  mux_left4_in2.connect(m.cat(lshift16_b1.bits(59, 0), m.cat(...Array(4).fill(m.lit(0, 1)))));
  mux_left4_sel0.connect(ecl_shft_shift4_e.bits(3));
  mux_left4_sel1.connect(ecl_shft_shift4_e.bits(2));
  mux_left4_sel2.connect(ecl_shft_shift4_e.bits(1));
  mux_left4_sel3.connect(ecl_shft_shift4_e.bits(0));
  m.at(source, 146, () => lshift1.connect(mux_left1_dout));
  mux_left1_in0.connect(m.cat(lshift4_b1.bits(60, 0), m.cat(...Array(3).fill(m.lit(0, 1)))));
  mux_left1_in1.connect(m.cat(lshift4_b1.bits(61, 0), m.cat(...Array(2).fill(m.lit(0, 1)))));
  mux_left1_in2.connect(m.cat(lshift4_b1.bits(62, 0), m.cat(...Array(1).fill(m.lit(0, 1)))));
  mux_left1_sel0.connect(ecl_shft_shift1_e.bits(3));
  mux_left1_sel1.connect(ecl_shft_shift1_e.bits(2));
  mux_left1_sel2.connect(ecl_shft_shift1_e.bits(1));
  mux_left1_sel3.connect(ecl_shft_shift1_e.bits(0));
  m.at(source, 157, () => shifter_input_b1.connect(buf_lshiftin_dout));
  m.at(source, 158, () => lshift16_b1.connect(buf_lshift16_dout));
  m.at(source, 159, () => lshift4_b1.connect(buf_lshift4_dout));
  const shift16_e_0_0_part = byp_alu_rs2_data_e.bits(0);
  const shift16_e_0_0_part_1 = shift16_e_0_0_part.not();
  const shift16_e_0_0_part_2 = shiftby_msb.not();
  shift16_e_0_0.connect(shift16_e_0_0_part_2.and(shift16_e_0_0_part_1));
  shift16_e_1_1.connect(shift16_e_0_0_part_2.and(shift16_e_0_0_part));
  shift16_e_2_2.connect(shiftby_msb.and(shift16_e_0_0_part_1));
  shift16_e_3_3.connect(shiftby_msb.and(shift16_e_0_0_part));
  m.at(source, 74, () => shift16_e.connect(m.cat(shift16_e_3_3, shift16_e_2_2, shift16_e_1_1, shift16_e_0_0)));
  rshifterinput_31_0.connect(shifter_input.bits(31, 0));
  m.at(source, 85, () => rshifterinput.connect(m.cat(mux_rshift_extend_dout, rshifterinput_31_0)));
}));
