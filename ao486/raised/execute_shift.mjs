// /*
//  * Copyright (c) 2014, Aleksander Osman
//  * All rights reserved.
//  *
//  * Redistribution and use in source and binary forms, with or without
//  * modification, are permitted provided that the following conditions are met:
//  *
//  * * Redistributions of source code must retain the above copyright notice, this
//  *   list of conditions and the following disclaimer.
//  *
//  * * Redistributions in binary form must reproduce the above copyright notice,
//  *   this list of conditions and the following disclaimer in the documentation
//  *   and/or other materials provided with the distribution.
//  *
//  * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
//  * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
//  * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
//  * DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
//  * FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
//  * DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
//  * SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
//  * CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
//  * OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
//  * OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
//  */

// Modified 2027-01-02 by circtio. Translated from ao486 RTL to JavaScript for two-state simulation.
// ao486/pipeline/execute_shift.v:29 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "ao486/pipeline/execute_shift.v";
export default defineModule("execute_shift", m => m.at(source, 29, () => {
  const exe_is_8bit = m.input("exe_is_8bit", 1);
  const exe_operand_16bit = m.input("exe_operand_16bit", 1);
  const exe_operand_32bit = m.input("exe_operand_32bit", 1);
  const exe_prefix_2byte = m.input("exe_prefix_2byte", 1);
  const exe_cmd = m.input("exe_cmd", 7);
  const exe_cmdex = m.input("exe_cmdex", 4);
  const exe_decoder = m.input("exe_decoder", 40);
  const exe_modregrm_imm = m.input("exe_modregrm_imm", 8);
  const cflag = m.input("cflag", 1);
  const ecx = m.input("ecx", 32);
  const dst = m.input("dst", 32);
  const src = m.input("src", 32);
  const e_shift_no_write = m.output("e_shift_no_write", 1);
  const e_shift_oszapc_update = m.output("e_shift_oszapc_update", 1);
  const e_shift_cf_of_update = m.output("e_shift_cf_of_update", 1);
  const e_shift_oflag = m.output("e_shift_oflag", 1);
  const e_shift_cflag = m.output("e_shift_cflag", 1);
  const e_shift_result = m.output("e_shift_result", 32);

  const e_shift_dst_wire = m.wire("e_shift_dst_wire", 32);
  const e_shift_count = m.wire("e_shift_count", 5);
  const e_shift_cmd = m.wire("e_shift_cmd", 3);
  const e_shift_ROL = m.wire("e_shift_ROL", 1);
  const e_shift_ROR = m.wire("e_shift_ROR", 1);
  const e_shift_RCL = m.wire("e_shift_RCL", 1);
  const e_shift_RCR = m.wire("e_shift_RCR", 1);
  const e_shift_SHL = m.wire("e_shift_SHL", 1);
  const e_shift_SHR = m.wire("e_shift_SHR", 1);
  const e_shift_SAR = m.wire("e_shift_SAR", 1);
  const e_shift_SHLD = m.wire("e_shift_SHLD", 1);
  const e_shift_SHRD = m.wire("e_shift_SHRD", 1);
  const e_shift_SHxD = m.wire("e_shift_SHxD", 1);
  const e_shift_left_input = m.wire("e_shift_left_input", 64);
  const e_shift_right_input = m.wire("e_shift_right_input", 64);
  const e_shift_left_cflag = m.wire("e_shift_left_cflag", 1);
  const e_shift_left_result = m.wire("e_shift_left_result", 33);
  const e_shift_right_result = m.wire("e_shift_right_result", 33);
  const e_shift_cf_of_rotate_carry_8bit = m.wire("e_shift_cf_of_rotate_carry_8bit", 1);
  const e_shift_cf_of_rotate_carry_16bit = m.wire("e_shift_cf_of_rotate_carry_16bit", 1);
  const e_shift_cmd_not_carry = m.wire("e_shift_cmd_not_carry", 1);
  const e_shift_cmd_carry = m.wire("e_shift_cmd_carry", 1);
  const e_shift_cmd_shift = m.wire("e_shift_cmd_shift", 1);
  const e_shift_cmd_rot = m.wire("e_shift_cmd_rot", 1);
  const _unused_ok = m.wire("_unused_ok", 1);

  const e_shift_dst_wire_part = dst.bits(15, 0);
  const e_shift_dst_wire_part_1 = m.mux(exe_operand_16bit, m.cat(e_shift_dst_wire_part, e_shift_dst_wire_part), dst);
  const e_shift_dst_wire_part_2 = dst.bits(7, 0);
  const e_shift_dst_wire_part_3 = m.cat(
    e_shift_dst_wire_part_2, e_shift_dst_wire_part_2, e_shift_dst_wire_part_2,
    e_shift_dst_wire_part_2
  );
  m.at(source, 108, () => e_shift_dst_wire.connect(m.mux(exe_is_8bit, e_shift_dst_wire_part_3, e_shift_dst_wire_part_1)));
  const e_shift_count_part = m.mux(e_shift_SHxD.and(exe_cmdex.eq(m.lit(1, 4))), exe_modregrm_imm.bits(4, 0), src.bits(4, 0));
  m.at(source, 113, () => e_shift_count.connect(m.mux(e_shift_SHxD.and(exe_cmdex.eq(m.lit(0, 4))), ecx.bits(4, 0), e_shift_count_part)));
  m.at(source, 118, () => e_shift_cmd.connect(exe_decoder.bits(13, 11)));
  const e_shift_ROL_part = exe_prefix_2byte.not();
  m.at(source, 119, () => e_shift_ROL.connect(e_shift_ROL_part.and(e_shift_cmd.eq(m.lit(0, 3)))));
  m.at(source, 120, () => e_shift_ROR.connect(e_shift_ROL_part.and(e_shift_cmd.eq(m.lit(1, 3)))));
  m.at(source, 121, () => e_shift_RCL.connect(e_shift_ROL_part.and(e_shift_cmd.eq(m.lit(2, 3)))));
  m.at(source, 122, () => e_shift_RCR.connect(e_shift_ROL_part.and(e_shift_cmd.eq(m.lit(3, 3)))));
  m.at(source, 123, () => e_shift_SHL.connect(e_shift_ROL_part.and(e_shift_cmd.eq(m.lit(4, 3)).or(e_shift_cmd.eq(m.lit(6, 3))))));
  m.at(source, 124, () => e_shift_SHR.connect(e_shift_ROL_part.and(e_shift_cmd.eq(m.lit(5, 3)))));
  m.at(source, 125, () => e_shift_SAR.connect(e_shift_ROL_part.and(e_shift_cmd.eq(m.lit(7, 3)))));
  const e_shift_SHLD_part = exe_cmd.bits(0);
  m.at(source, 127, () => e_shift_SHLD.connect(exe_prefix_2byte.and(e_shift_SHLD_part.not())));
  m.at(source, 128, () => e_shift_SHRD.connect(exe_prefix_2byte.and(e_shift_SHLD_part)));
  m.at(source, 129, () => e_shift_SHxD.connect(exe_prefix_2byte));
  const e_shift_left_input_part = m.cat(e_shift_dst_wire, src.bits(15, 0), e_shift_dst_wire_part);
  const e_shift_left_input_part_1 = e_shift_SHLD.and(exe_operand_16bit);
  const e_shift_left_input_part_2 = m.mux(e_shift_left_input_part_1, e_shift_left_input_part, m.cat(e_shift_dst_wire, src));
  const e_shift_left_input_part_3 = m.mux(e_shift_RCL.and(exe_operand_32bit), m.cat(e_shift_dst_wire, cflag, dst.bits(31, 1)), e_shift_left_input_part_2);
  const e_shift_left_input_part_4 = m.cat(e_shift_dst_wire, cflag, e_shift_dst_wire_part, cflag, dst.bits(15, 2));
  const e_shift_left_input_part_5 = m.mux(e_shift_RCL.and(exe_operand_16bit), e_shift_left_input_part_4, e_shift_left_input_part_3);
  const e_shift_left_input_part_6 = m.cat(
    e_shift_dst_wire_part_2, cflag, e_shift_dst_wire_part_2, cflag, dst.bits(7, 2),
    e_shift_dst_wire_part_2, cflag, e_shift_dst_wire_part_2, cflag,
    e_shift_dst_wire_part_2, cflag, e_shift_dst_wire_part_2, cflag, dst.bits(7, 4)
  );
  const e_shift_left_input_part_7 = e_shift_RCL.and(exe_is_8bit);
  const e_shift_left_input_part_8 = m.mux(e_shift_left_input_part_7, e_shift_left_input_part_6, e_shift_left_input_part_5);
  const e_shift_left_input_part_9 = m.cat(e_shift_dst_wire, e_shift_dst_wire);
  const e_shift_left_input_part_10 = m.mux(e_shift_ROL, e_shift_left_input_part_9, e_shift_left_input_part_8);
  m.at(source, 131, () => e_shift_left_input.connect(m.mux(e_shift_SHL, m.cat(e_shift_dst_wire, m.lit(0, 32)), e_shift_left_input_part_10)));
  const e_shift_right_input_part = e_shift_SHRD.and(exe_operand_16bit);
  const e_shift_right_input_part_1 = m.mux(e_shift_right_input_part, e_shift_left_input_part, m.cat(src, dst));
  const e_shift_right_input_part_2 = m.mux(e_shift_RCR.and(exe_operand_32bit), m.cat(dst.bits(30, 0), cflag, dst), e_shift_right_input_part_1);
  const e_shift_right_input_part_3 = m.cat(
    dst.bits(12, 0), cflag, e_shift_dst_wire_part, cflag, e_shift_dst_wire_part, cflag,
    e_shift_dst_wire_part
  );
  const e_shift_right_input_part_4 = m.mux(e_shift_RCR.and(exe_operand_16bit), e_shift_right_input_part_3, e_shift_right_input_part_2);
  const e_shift_right_input_part_5 = dst.bits(0);
  const e_shift_right_input_part_6 = m.cat(
    e_shift_right_input_part_5, cflag, e_shift_dst_wire_part_2, cflag,
    e_shift_dst_wire_part_2, cflag, e_shift_dst_wire_part_2, cflag,
    e_shift_dst_wire_part_2, cflag, e_shift_dst_wire_part_2, cflag,
    e_shift_dst_wire_part_2, cflag, e_shift_dst_wire_part_2
  );
  const e_shift_right_input_part_7 = m.mux(e_shift_RCR.and(exe_is_8bit), e_shift_right_input_part_6, e_shift_right_input_part_4);
  const e_shift_right_input_part_8 = m.mux(e_shift_ROR, e_shift_left_input_part_9, e_shift_right_input_part_7);
  const e_shift_right_input_part_9 = m.mux(e_shift_SHR.and(exe_operand_32bit), m.cat(m.lit(0, 32), dst), e_shift_right_input_part_8);
  const e_shift_right_input_part_10 = m.mux(e_shift_SHR.and(exe_operand_16bit), m.cat(m.lit(0, 48), e_shift_dst_wire_part), e_shift_right_input_part_9);
  const e_shift_right_input_part_11 = m.mux(e_shift_SHR.and(exe_is_8bit), m.cat(m.lit(0, 56), e_shift_dst_wire_part_2), e_shift_right_input_part_10);
  const e_shift_right_input_part_12 = m.mux(e_shift_SAR.and(exe_operand_32bit), m.cat(m.cat(...Array(32).fill(dst.bits(31))), dst), e_shift_right_input_part_11);
  const e_shift_right_input_part_13 = dst.bits(15);
  const e_shift_right_input_part_14 = m.cat(m.cat(...Array(48).fill(e_shift_right_input_part_13)), e_shift_dst_wire_part);
  const e_shift_right_input_part_15 = m.mux(e_shift_SAR.and(exe_operand_16bit), e_shift_right_input_part_14, e_shift_right_input_part_12);
  const e_shift_right_input_part_16 = dst.bits(7);
  const e_shift_right_input_part_17 = m.cat(m.cat(...Array(56).fill(e_shift_right_input_part_16)), e_shift_dst_wire_part_2);
  m.at(source, 140, () => e_shift_right_input.connect(m.mux(e_shift_SAR.and(exe_is_8bit), e_shift_right_input_part_17, e_shift_right_input_part_15)));
  const e_shift_left_result_part = e_shift_count.eq(m.lit(30, 5));
  const e_shift_left_result_part_1 = m.mux(e_shift_left_result_part, e_shift_left_input.bits(34, 2), e_shift_left_input.bits(33, 1));
  const e_shift_left_result_part_2 = e_shift_count.eq(m.lit(29, 5));
  const e_shift_left_result_part_3 = m.mux(e_shift_left_result_part_2, e_shift_left_input.bits(35, 3), e_shift_left_result_part_1);
  const e_shift_left_result_part_4 = e_shift_count.eq(m.lit(28, 5));
  const e_shift_left_result_part_5 = m.mux(e_shift_left_result_part_4, e_shift_left_input.bits(36, 4), e_shift_left_result_part_3);
  const e_shift_left_result_part_6 = e_shift_count.eq(m.lit(27, 5));
  const e_shift_left_result_part_7 = m.mux(e_shift_left_result_part_6, e_shift_left_input.bits(37, 5), e_shift_left_result_part_5);
  const e_shift_left_result_part_8 = e_shift_count.eq(m.lit(26, 5));
  const e_shift_left_result_part_9 = m.mux(e_shift_left_result_part_8, e_shift_left_input.bits(38, 6), e_shift_left_result_part_7);
  const e_shift_left_result_part_10 = e_shift_count.eq(m.lit(25, 5));
  const e_shift_left_result_part_11 = m.mux(e_shift_left_result_part_10, e_shift_left_input.bits(39, 7), e_shift_left_result_part_9);
  const e_shift_left_result_part_12 = e_shift_count.eq(m.lit(24, 5));
  const e_shift_left_result_part_13 = m.mux(e_shift_left_result_part_12, e_shift_left_input.bits(40, 8), e_shift_left_result_part_11);
  const e_shift_left_result_part_14 = e_shift_count.eq(m.lit(23, 5));
  const e_shift_left_result_part_15 = m.mux(e_shift_left_result_part_14, e_shift_left_input.bits(41, 9), e_shift_left_result_part_13);
  const e_shift_left_result_part_16 = e_shift_count.eq(m.lit(22, 5));
  const e_shift_left_result_part_17 = m.mux(e_shift_left_result_part_16, e_shift_left_input.bits(42, 10), e_shift_left_result_part_15);
  const e_shift_left_result_part_18 = e_shift_count.eq(m.lit(21, 5));
  const e_shift_left_result_part_19 = m.mux(e_shift_left_result_part_18, e_shift_left_input.bits(43, 11), e_shift_left_result_part_17);
  const e_shift_left_result_part_20 = e_shift_count.eq(m.lit(20, 5));
  const e_shift_left_result_part_21 = m.mux(e_shift_left_result_part_20, e_shift_left_input.bits(44, 12), e_shift_left_result_part_19);
  const e_shift_left_result_part_22 = e_shift_count.eq(m.lit(19, 5));
  const e_shift_left_result_part_23 = m.mux(e_shift_left_result_part_22, e_shift_left_input.bits(45, 13), e_shift_left_result_part_21);
  const e_shift_left_result_part_24 = e_shift_count.eq(m.lit(18, 5));
  const e_shift_left_result_part_25 = m.mux(e_shift_left_result_part_24, e_shift_left_input.bits(46, 14), e_shift_left_result_part_23);
  const e_shift_left_result_part_26 = e_shift_count.eq(m.lit(17, 5));
  const e_shift_left_result_part_27 = m.mux(e_shift_left_result_part_26, e_shift_left_input.bits(47, 15), e_shift_left_result_part_25);
  const e_shift_left_result_part_28 = e_shift_count.eq(m.lit(16, 5));
  const e_shift_left_result_part_29 = m.mux(e_shift_left_result_part_28, e_shift_left_input.bits(48, 16), e_shift_left_result_part_27);
  const e_shift_left_result_part_30 = e_shift_count.eq(m.lit(15, 5));
  const e_shift_left_result_part_31 = m.mux(e_shift_left_result_part_30, e_shift_left_input.bits(49, 17), e_shift_left_result_part_29);
  const e_shift_left_result_part_32 = e_shift_count.eq(m.lit(14, 5));
  const e_shift_left_result_part_33 = m.mux(e_shift_left_result_part_32, e_shift_left_input.bits(50, 18), e_shift_left_result_part_31);
  const e_shift_left_result_part_34 = e_shift_count.eq(m.lit(13, 5));
  const e_shift_left_result_part_35 = m.mux(e_shift_left_result_part_34, e_shift_left_input.bits(51, 19), e_shift_left_result_part_33);
  const e_shift_left_result_part_36 = e_shift_count.eq(m.lit(12, 5));
  const e_shift_left_result_part_37 = m.mux(e_shift_left_result_part_36, e_shift_left_input.bits(52, 20), e_shift_left_result_part_35);
  const e_shift_left_result_part_38 = e_shift_count.eq(m.lit(11, 5));
  const e_shift_left_result_part_39 = m.mux(e_shift_left_result_part_38, e_shift_left_input.bits(53, 21), e_shift_left_result_part_37);
  const e_shift_left_result_part_40 = e_shift_count.eq(m.lit(10, 5));
  const e_shift_left_result_part_41 = m.mux(e_shift_left_result_part_40, e_shift_left_input.bits(54, 22), e_shift_left_result_part_39);
  const e_shift_left_result_part_42 = e_shift_count.eq(m.lit(9, 5));
  const e_shift_left_result_part_43 = m.mux(e_shift_left_result_part_42, e_shift_left_input.bits(55, 23), e_shift_left_result_part_41);
  const e_shift_left_result_part_44 = e_shift_count.eq(m.lit(8, 5));
  const e_shift_left_result_part_45 = m.mux(e_shift_left_result_part_44, e_shift_left_input.bits(56, 24), e_shift_left_result_part_43);
  const e_shift_left_result_part_46 = e_shift_count.eq(m.lit(7, 5));
  const e_shift_left_result_part_47 = m.mux(e_shift_left_result_part_46, e_shift_left_input.bits(57, 25), e_shift_left_result_part_45);
  const e_shift_left_result_part_48 = e_shift_count.eq(m.lit(6, 5));
  const e_shift_left_result_part_49 = m.mux(e_shift_left_result_part_48, e_shift_left_input.bits(58, 26), e_shift_left_result_part_47);
  const e_shift_left_result_part_50 = e_shift_count.eq(m.lit(5, 5));
  const e_shift_left_result_part_51 = m.mux(e_shift_left_result_part_50, e_shift_left_input.bits(59, 27), e_shift_left_result_part_49);
  const e_shift_left_result_part_52 = e_shift_count.eq(m.lit(4, 5));
  const e_shift_left_result_part_53 = m.mux(e_shift_left_result_part_52, e_shift_left_input.bits(60, 28), e_shift_left_result_part_51);
  const e_shift_left_result_part_54 = e_shift_count.eq(m.lit(3, 5));
  const e_shift_left_result_part_55 = m.mux(e_shift_left_result_part_54, e_shift_left_input.bits(61, 29), e_shift_left_result_part_53);
  const e_shift_left_result_part_56 = e_shift_count.eq(m.lit(2, 5));
  const e_shift_left_result_part_57 = m.mux(e_shift_left_result_part_56, e_shift_left_input.bits(62, 30), e_shift_left_result_part_55);
  const e_shift_left_result_part_58 = e_shift_count.eq(m.lit(1, 5));
  const e_shift_left_result_part_59 = m.mux(e_shift_left_result_part_58, e_shift_left_input.bits(63, 31), e_shift_left_result_part_57);
  const e_shift_left_result_part_60 = e_shift_count.eq(m.lit(0, 5));
  m.at(source, 156, () => e_shift_left_result.connect(m.mux(e_shift_left_result_part_60, m.cat(cflag, e_shift_left_input.bits(63, 32)), e_shift_left_result_part_59)));
  const e_shift_left_cflag_part = e_shift_count.eq(m.lit(31, 5));
  const e_shift_left_cflag_part_1 = m.mux(e_shift_left_input_part_1.and(e_shift_left_cflag_part), src.bits(1), e_shift_left_result.bits(32));
  const e_shift_left_cflag_part_2 = m.mux(e_shift_left_input_part_1.and(e_shift_left_result_part), src.bits(2), e_shift_left_cflag_part_1);
  const e_shift_left_cflag_part_3 = m.mux(e_shift_left_input_part_1.and(e_shift_left_result_part_2), src.bits(3), e_shift_left_cflag_part_2);
  const e_shift_left_cflag_part_4 = m.mux(e_shift_left_input_part_1.and(e_shift_left_result_part_4), src.bits(4), e_shift_left_cflag_part_3);
  const e_shift_left_cflag_part_5 = m.mux(e_shift_left_input_part_1.and(e_shift_left_result_part_6), src.bits(5), e_shift_left_cflag_part_4);
  const e_shift_left_cflag_part_6 = m.mux(e_shift_left_input_part_1.and(e_shift_left_result_part_8), src.bits(6), e_shift_left_cflag_part_5);
  const e_shift_left_cflag_part_7 = m.mux(e_shift_left_input_part_1.and(e_shift_left_result_part_10), src.bits(7), e_shift_left_cflag_part_6);
  const e_shift_left_cflag_part_8 = m.mux(e_shift_left_input_part_1.and(e_shift_left_result_part_12), src.bits(8), e_shift_left_cflag_part_7);
  const e_shift_left_cflag_part_9 = m.mux(e_shift_left_input_part_1.and(e_shift_left_result_part_14), src.bits(9), e_shift_left_cflag_part_8);
  const e_shift_left_cflag_part_10 = m.mux(e_shift_left_input_part_1.and(e_shift_left_result_part_16), src.bits(10), e_shift_left_cflag_part_9);
  const e_shift_left_cflag_part_11 = m.mux(e_shift_left_input_part_1.and(e_shift_left_result_part_18), src.bits(11), e_shift_left_cflag_part_10);
  const e_shift_left_cflag_part_12 = m.mux(e_shift_left_input_part_1.and(e_shift_left_result_part_20), src.bits(12), e_shift_left_cflag_part_11);
  const e_shift_left_cflag_part_13 = m.mux(e_shift_left_input_part_1.and(e_shift_left_result_part_22), src.bits(13), e_shift_left_cflag_part_12);
  const e_shift_left_cflag_part_14 = m.mux(e_shift_left_input_part_1.and(e_shift_left_result_part_24), src.bits(14), e_shift_left_cflag_part_13);
  const e_shift_left_cflag_part_15 = m.mux(e_shift_left_input_part_1.and(e_shift_left_result_part_26), src.bits(15), e_shift_left_cflag_part_14);
  const e_shift_left_cflag_part_16 = exe_is_8bit.not();
  const e_shift_left_cflag_part_17 = e_shift_RCL.and(e_shift_left_cflag_part_16).and(exe_operand_16bit);
  const e_shift_left_cflag_part_18 = m.mux(e_shift_left_cflag_part_17.and(e_shift_left_cflag_part), dst.bits(2), e_shift_left_cflag_part_15);
  const e_shift_left_cflag_part_19 = m.mux(e_shift_left_cflag_part_17.and(e_shift_left_result_part), dst.bits(3), e_shift_left_cflag_part_18);
  const e_shift_left_cflag_part_20 = dst.bits(4);
  const e_shift_left_cflag_part_21 = m.mux(e_shift_left_cflag_part_17.and(e_shift_left_result_part_2), e_shift_left_cflag_part_20, e_shift_left_cflag_part_19);
  const e_shift_left_cflag_part_22 = dst.bits(5);
  const e_shift_left_cflag_part_23 = m.mux(e_shift_left_cflag_part_17.and(e_shift_left_result_part_4), e_shift_left_cflag_part_22, e_shift_left_cflag_part_21);
  const e_shift_left_cflag_part_24 = dst.bits(6);
  const e_shift_left_cflag_part_25 = m.mux(e_shift_left_cflag_part_17.and(e_shift_left_result_part_6), e_shift_left_cflag_part_24, e_shift_left_cflag_part_23);
  const e_shift_left_cflag_part_26 = m.mux(e_shift_left_cflag_part_17.and(e_shift_left_result_part_8), e_shift_right_input_part_16, e_shift_left_cflag_part_25);
  const e_shift_left_cflag_part_27 = m.mux(e_shift_left_cflag_part_17.and(e_shift_left_result_part_10), dst.bits(8), e_shift_left_cflag_part_26);
  const e_shift_left_cflag_part_28 = m.mux(e_shift_left_cflag_part_17.and(e_shift_left_result_part_12), dst.bits(9), e_shift_left_cflag_part_27);
  const e_shift_left_cflag_part_29 = m.mux(e_shift_left_cflag_part_17.and(e_shift_left_result_part_14), dst.bits(10), e_shift_left_cflag_part_28);
  const e_shift_left_cflag_part_30 = m.mux(e_shift_left_cflag_part_17.and(e_shift_left_result_part_16), dst.bits(11), e_shift_left_cflag_part_29);
  const e_shift_left_cflag_part_31 = m.mux(e_shift_left_cflag_part_17.and(e_shift_left_result_part_18), dst.bits(12), e_shift_left_cflag_part_30);
  const e_shift_left_cflag_part_32 = m.mux(e_shift_left_cflag_part_17.and(e_shift_left_result_part_20), dst.bits(13), e_shift_left_cflag_part_31);
  const e_shift_left_cflag_part_33 = m.mux(e_shift_left_cflag_part_17.and(e_shift_left_result_part_22), dst.bits(14), e_shift_left_cflag_part_32);
  const e_shift_left_cflag_part_34 = m.mux(e_shift_left_cflag_part_17.and(e_shift_left_result_part_24), e_shift_right_input_part_13, e_shift_left_cflag_part_33);
  const e_shift_left_cflag_part_35 = m.mux(e_shift_left_cflag_part_17.and(e_shift_left_result_part_26), cflag, e_shift_left_cflag_part_34);
  const e_shift_left_cflag_part_36 = m.mux(e_shift_left_input_part_7.and(e_shift_left_cflag_part), e_shift_left_cflag_part_20, e_shift_left_cflag_part_35);
  const e_shift_left_cflag_part_37 = m.mux(e_shift_left_input_part_7.and(e_shift_left_result_part), e_shift_left_cflag_part_22, e_shift_left_cflag_part_36);
  const e_shift_left_cflag_part_38 = m.mux(e_shift_left_input_part_7.and(e_shift_left_result_part_2), e_shift_left_cflag_part_24, e_shift_left_cflag_part_37);
  const e_shift_left_cflag_part_39 = m.mux(e_shift_left_input_part_7.and(e_shift_left_result_part_4), e_shift_right_input_part_16, e_shift_left_cflag_part_38);
  const e_shift_left_cflag_part_40 = m.mux(e_shift_left_input_part_7.and(e_shift_left_result_part_6), cflag, e_shift_left_cflag_part_39);
  const e_shift_left_cflag_part_41 = m.mux(e_shift_left_input_part_7.and(e_shift_left_result_part_8), e_shift_right_input_part_5, e_shift_left_cflag_part_40);
  const e_shift_left_cflag_part_42 = m.mux(e_shift_left_input_part_7.and(e_shift_left_result_part_10), dst.bits(1), e_shift_left_cflag_part_41);
  const e_shift_left_cflag_part_43 = e_shift_count.geq(m.lit(17, 5));
  const e_shift_left_cflag_part_44 = e_shift_SHL.and(e_shift_left_cflag_part_16).and(exe_operand_16bit);
  const e_shift_left_cflag_part_45 = m.mux(e_shift_left_cflag_part_44.and(e_shift_left_cflag_part_43), m.lit(0, 1), e_shift_left_cflag_part_42);
  const e_shift_left_cflag_part_46 = e_shift_SHL.and(exe_is_8bit).and(e_shift_count.geq(m.lit(9, 5)));
  m.at(source, 228, () => e_shift_left_cflag.connect(m.mux(e_shift_left_cflag_part_46, m.lit(0, 1), e_shift_left_cflag_part_45)));
  const e_shift_right_result_part = m.mux(e_shift_left_result_part, e_shift_right_input.bits(61, 29), e_shift_right_input.bits(62, 30));
  const e_shift_right_result_part_1 = m.mux(e_shift_left_result_part_2, e_shift_right_input.bits(60, 28), e_shift_right_result_part);
  const e_shift_right_result_part_2 = m.mux(e_shift_left_result_part_4, e_shift_right_input.bits(59, 27), e_shift_right_result_part_1);
  const e_shift_right_result_part_3 = m.mux(e_shift_left_result_part_6, e_shift_right_input.bits(58, 26), e_shift_right_result_part_2);
  const e_shift_right_result_part_4 = m.mux(e_shift_left_result_part_8, e_shift_right_input.bits(57, 25), e_shift_right_result_part_3);
  const e_shift_right_result_part_5 = m.mux(e_shift_left_result_part_10, e_shift_right_input.bits(56, 24), e_shift_right_result_part_4);
  const e_shift_right_result_part_6 = m.mux(e_shift_left_result_part_12, e_shift_right_input.bits(55, 23), e_shift_right_result_part_5);
  const e_shift_right_result_part_7 = m.mux(e_shift_left_result_part_14, e_shift_right_input.bits(54, 22), e_shift_right_result_part_6);
  const e_shift_right_result_part_8 = m.mux(e_shift_left_result_part_16, e_shift_right_input.bits(53, 21), e_shift_right_result_part_7);
  const e_shift_right_result_part_9 = m.mux(e_shift_left_result_part_18, e_shift_right_input.bits(52, 20), e_shift_right_result_part_8);
  const e_shift_right_result_part_10 = m.mux(e_shift_left_result_part_20, e_shift_right_input.bits(51, 19), e_shift_right_result_part_9);
  const e_shift_right_result_part_11 = m.mux(e_shift_left_result_part_22, e_shift_right_input.bits(50, 18), e_shift_right_result_part_10);
  const e_shift_right_result_part_12 = m.mux(e_shift_left_result_part_24, e_shift_right_input.bits(49, 17), e_shift_right_result_part_11);
  const e_shift_right_result_part_13 = m.mux(e_shift_left_result_part_26, e_shift_right_input.bits(48, 16), e_shift_right_result_part_12);
  const e_shift_right_result_part_14 = m.mux(e_shift_left_result_part_28, e_shift_right_input.bits(47, 15), e_shift_right_result_part_13);
  const e_shift_right_result_part_15 = m.mux(e_shift_left_result_part_30, e_shift_right_input.bits(46, 14), e_shift_right_result_part_14);
  const e_shift_right_result_part_16 = m.mux(e_shift_left_result_part_32, e_shift_right_input.bits(45, 13), e_shift_right_result_part_15);
  const e_shift_right_result_part_17 = m.mux(e_shift_left_result_part_34, e_shift_right_input.bits(44, 12), e_shift_right_result_part_16);
  const e_shift_right_result_part_18 = m.mux(e_shift_left_result_part_36, e_shift_right_input.bits(43, 11), e_shift_right_result_part_17);
  const e_shift_right_result_part_19 = m.mux(e_shift_left_result_part_38, e_shift_right_input.bits(42, 10), e_shift_right_result_part_18);
  const e_shift_right_result_part_20 = m.mux(e_shift_left_result_part_40, e_shift_right_input.bits(41, 9), e_shift_right_result_part_19);
  const e_shift_right_result_part_21 = m.mux(e_shift_left_result_part_42, e_shift_right_input.bits(40, 8), e_shift_right_result_part_20);
  const e_shift_right_result_part_22 = m.mux(e_shift_left_result_part_44, e_shift_right_input.bits(39, 7), e_shift_right_result_part_21);
  const e_shift_right_result_part_23 = m.mux(e_shift_left_result_part_46, e_shift_right_input.bits(38, 6), e_shift_right_result_part_22);
  const e_shift_right_result_part_24 = m.mux(e_shift_left_result_part_48, e_shift_right_input.bits(37, 5), e_shift_right_result_part_23);
  const e_shift_right_result_part_25 = m.mux(e_shift_left_result_part_50, e_shift_right_input.bits(36, 4), e_shift_right_result_part_24);
  const e_shift_right_result_part_26 = m.mux(e_shift_left_result_part_52, e_shift_right_input.bits(35, 3), e_shift_right_result_part_25);
  const e_shift_right_result_part_27 = m.mux(e_shift_left_result_part_54, e_shift_right_input.bits(34, 2), e_shift_right_result_part_26);
  const e_shift_right_result_part_28 = m.mux(e_shift_left_result_part_56, e_shift_right_input.bits(33, 1), e_shift_right_result_part_27);
  const e_shift_right_result_part_29 = m.mux(e_shift_left_result_part_58, e_shift_right_input.bits(32, 0), e_shift_right_result_part_28);
  m.at(source, 271, () => e_shift_right_result.connect(m.mux(e_shift_left_result_part_60, m.cat(e_shift_right_input.bits(31, 0), cflag), e_shift_right_result_part_29)));
  const e_shift_cflag_part = m.mux(e_shift_right_input_part.and(e_shift_left_cflag_part_43), m.lit(0, 1), e_shift_right_result.bits(0));
  const e_shift_cflag_part_1 = e_shift_SHL.or(e_shift_ROL).or(e_shift_RCL).or(e_shift_SHLD);
  m.at(source, 344, () => e_shift_cflag.connect(m.mux(e_shift_cflag_part_1, e_shift_left_cflag, e_shift_cflag_part)));
  const e_shift_oflag_part = e_shift_result.bits(31);
  const e_shift_oflag_part_1 = m.mux(e_shift_RCL.or(e_shift_SHL).or(e_shift_SHLD), e_shift_oflag_part.xor(e_shift_cflag), m.lit(0, 1));
  const e_shift_oflag_part_2 = m.mux(e_shift_ROR.or(e_shift_RCR).or(e_shift_SHR).or(e_shift_SHRD), e_shift_oflag_part.xor(e_shift_result.bits(30)), e_shift_oflag_part_1);
  m.at(source, 349, () => e_shift_oflag.connect(m.mux(e_shift_ROL, e_shift_oflag_part.xor(e_shift_result.bits(0)), e_shift_oflag_part_2)));
  const e_shift_result_part = m.cat(
    e_shift_right_result.bits(16), m.cat(...Array(15).fill(e_shift_right_result.bits(15))),
    e_shift_right_result.bits(16, 1)
  );
  const e_shift_result_part_1 = m.mux(exe_operand_16bit, e_shift_result_part, e_shift_right_result.bits(32, 1));
  const e_shift_result_part_2 = m.cat(
    e_shift_right_result.bits(8), m.cat(...Array(23).fill(e_shift_right_result.bits(7))),
    e_shift_right_result.bits(8, 1)
  );
  const e_shift_result_part_3 = m.mux(exe_is_8bit, e_shift_result_part_2, e_shift_result_part_1);
  const e_shift_result_part_4 = m.mux(e_shift_cflag_part_1.and(exe_operand_32bit), e_shift_left_result.bits(31, 0), e_shift_result_part_3);
  const e_shift_result_part_5 = m.cat(
    m.cat(...Array(16).fill(e_shift_left_result.bits(15))),
    e_shift_left_result.bits(15, 0)
  );
  const e_shift_result_part_6 = m.mux(e_shift_cflag_part_1.and(exe_operand_16bit), e_shift_result_part_5, e_shift_result_part_4);
  const e_shift_result_part_7 = m.cat(
    m.cat(...Array(24).fill(e_shift_left_result.bits(7))), e_shift_left_result.bits(7, 0)
  );
  m.at(source, 354, () => e_shift_result.connect(m.mux(e_shift_cflag_part_1.and(exe_is_8bit), e_shift_result_part_7, e_shift_result_part_6)));
  const e_shift_cf_of_rotate_carry_8bit_part = e_shift_count.neq(m.lit(0, 5));
  const e_shift_cf_of_rotate_carry_8bit_part_1 = e_shift_cf_of_rotate_carry_8bit_part.and(e_shift_count.neq(m.lit(9, 5)));
  const e_shift_cf_of_rotate_carry_8bit_part_2 = e_shift_cf_of_rotate_carry_8bit_part_1.and(e_shift_count.neq(m.lit(18, 5)));
  m.at(source, 362, () => e_shift_cf_of_rotate_carry_8bit.connect(e_shift_cf_of_rotate_carry_8bit_part_2.and(e_shift_count.neq(m.lit(27, 5)))));
  m.at(source, 363, () => e_shift_cf_of_rotate_carry_16bit.connect(e_shift_cf_of_rotate_carry_8bit_part.and(e_shift_count.neq(m.lit(17, 5)))));
  const e_shift_cmd_not_carry_part = e_shift_ROL.or(e_shift_ROR).or(e_shift_SHL).or(e_shift_SHR).or(e_shift_SAR);
  m.at(source, 365, () => e_shift_cmd_not_carry.connect(e_shift_cmd_not_carry_part.or(e_shift_SHLD).or(e_shift_SHRD)));
  m.at(source, 366, () => e_shift_cmd_carry.connect(e_shift_RCL.or(e_shift_RCR)));
  m.at(source, 367, () => e_shift_cmd_shift.connect(e_shift_SHL.or(e_shift_SHR).or(e_shift_SAR).or(e_shift_SHLD).or(e_shift_SHRD)));
  m.at(source, 368, () => e_shift_cmd_rot.connect(e_shift_ROL.or(e_shift_ROR)));
  const e_shift_cf_of_update_part = e_shift_left_cflag_part_16.and(exe_operand_32bit);
  const e_shift_cf_of_update_part_1 = e_shift_cf_of_update_part.and(e_shift_cf_of_rotate_carry_8bit_part);
  const e_shift_cf_of_update_part_2 = e_shift_left_cflag_part_16.and(exe_operand_16bit);
  const e_shift_cf_of_update_part_3 = e_shift_cf_of_update_part_2.and(e_shift_cf_of_rotate_carry_16bit);
  const e_shift_cf_of_update_part_4 = exe_is_8bit.and(e_shift_cf_of_rotate_carry_8bit).and(e_shift_cmd_carry);
  const e_shift_cf_of_update_part_5 = e_shift_cf_of_rotate_carry_8bit_part.and(e_shift_cmd_not_carry).or(e_shift_cf_of_update_part_4);
  const e_shift_cf_of_update_part_6 = e_shift_cf_of_update_part_5.or(e_shift_cf_of_update_part_3.and(e_shift_cmd_carry));
  m.at(source, 370, () => e_shift_cf_of_update.connect(e_shift_cf_of_update_part_6.or(e_shift_cf_of_update_part_1.and(e_shift_cmd_carry))));
  m.at(source, 376, () => e_shift_oszapc_update.connect(e_shift_cf_of_update.and(e_shift_cmd_shift)));
  const e_shift_no_write_part = e_shift_cf_of_update_part_2.and(e_shift_cmd_carry).and(e_shift_cf_of_rotate_carry_16bit.not());
  const e_shift_no_write_part_1 = exe_is_8bit.and(e_shift_cmd_carry).and(e_shift_cf_of_rotate_carry_8bit.not());
  const e_shift_no_write_part_2 = e_shift_cf_of_update_part_2.and(e_shift_cmd_rot).and(e_shift_count.bits(3, 0).eq(m.lit(0, 4)));
  const e_shift_no_write_part_3 = exe_is_8bit.and(e_shift_cmd_rot).and(e_shift_count.bits(2, 0).eq(m.lit(0, 3)));
  const e_shift_no_write_part_4 = e_shift_cmd_shift.and(e_shift_left_result_part_60).or(e_shift_no_write_part_3);
  const e_shift_no_write_part_5 = e_shift_no_write_part_4.or(e_shift_no_write_part_2).or(e_shift_no_write_part_1);
  m.at(source, 378, () => e_shift_no_write.connect(e_shift_no_write_part_5.or(e_shift_no_write_part).or(e_shift_cf_of_update_part.and(e_shift_left_result_part_60))));
  const _unused_ok_part = m.cat(
    m.lit(0, 1), exe_cmd.bits(6, 1), exe_decoder.bits(39, 14), exe_decoder.bits(10, 0),
    exe_modregrm_imm.bits(7, 5), ecx.bits(31, 5), e_shift_left_input.bits(0),
    e_shift_right_input.bits(63), m.lit(0, 1)
  );
  m.at(source, 393, () => _unused_ok.connect(_unused_ok_part.andR()));
}));
