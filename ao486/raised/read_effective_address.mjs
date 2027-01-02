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
// ao486/pipeline/read_effective_address.v:29 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "ao486/pipeline/read_effective_address.v";
export default defineModule("read_effective_address", m => m.at(source, 29, () => {
  const clk = m.input("clk", 1);
  const rst_n = m.input("rst_n", 1);
  const rd_reset = m.input("rd_reset", 1);
  const rd_address_effective_do = m.input("rd_address_effective_do", 1);
  const rd_ready = m.input("rd_ready", 1);
  const eax = m.input("eax", 32);
  const ebx = m.input("ebx", 32);
  const ecx = m.input("ecx", 32);
  const edx = m.input("edx", 32);
  const esp = m.input("esp", 32);
  const ebp = m.input("ebp", 32);
  const esi = m.input("esi", 32);
  const edi = m.input("edi", 32);
  const ss_cache = m.input("ss_cache", 64);
  const glob_param_3 = m.input("glob_param_3", 32);
  const wr_esp_prev = m.input("wr_esp_prev", 32);
  const rd_address_16bit = m.input("rd_address_16bit", 1);
  const rd_address_32bit = m.input("rd_address_32bit", 1);
  const rd_operand_16bit = m.input("rd_operand_16bit", 1);
  const rd_operand_32bit = m.input("rd_operand_32bit", 1);
  const rd_decoder = m.input("rd_decoder", 88);
  const rd_modregrm_rm = m.input("rd_modregrm_rm", 3);
  const rd_modregrm_reg = m.input("rd_modregrm_reg", 3);
  const rd_modregrm_mod = m.input("rd_modregrm_mod", 2);
  const rd_sib = m.input("rd_sib", 8);
  const address_enter_init = m.input("address_enter_init", 1);
  const address_enter = m.input("address_enter", 1);
  const address_enter_last = m.input("address_enter_last", 1);
  const address_leave = m.input("address_leave", 1);
  const address_esi = m.input("address_esi", 1);
  const address_edi = m.input("address_edi", 1);
  const address_xlat_transform = m.input("address_xlat_transform", 1);
  const address_bits_transform = m.input("address_bits_transform", 1);
  const address_stack_pop = m.input("address_stack_pop", 1);
  const address_stack_pop_speedup = m.input("address_stack_pop_speedup", 1);
  const address_stack_pop_next = m.input("address_stack_pop_next", 1);
  const address_stack_pop_esp_prev = m.input("address_stack_pop_esp_prev", 1);
  const address_stack_pop_for_call = m.input("address_stack_pop_for_call", 1);
  const address_stack_save = m.input("address_stack_save", 1);
  const address_stack_add_4_to_saved = m.input("address_stack_add_4_to_saved", 1);
  const address_stack_for_ret_first = m.input("address_stack_for_ret_first", 1);
  const address_stack_for_ret_second = m.input("address_stack_for_ret_second", 1);
  const address_stack_for_iret_first = m.input("address_stack_for_iret_first", 1);
  const address_stack_for_iret_second = m.input("address_stack_for_iret_second", 1);
  const address_stack_for_iret_third = m.input("address_stack_for_iret_third", 1);
  const address_stack_for_iret_last = m.input("address_stack_for_iret_last", 1);
  const address_stack_for_iret_to_v86 = m.input("address_stack_for_iret_to_v86", 1);
  const address_stack_for_call_param_first = m.input("address_stack_for_call_param_first", 1);
  const address_ea_buffer = m.input("address_ea_buffer", 1);
  const address_ea_buffer_plus_2 = m.input("address_ea_buffer_plus_2", 1);
  const address_memoffset = m.input("address_memoffset", 1);
  const rd_address_effective_ready = m.output("rd_address_effective_ready", 1);
  const rd_address_effective = m.output("rd_address_effective", 32);

  const address_disp16 = m.wire("address_disp16", 16);
  const base16 = m.wire("base16", 16);
  const disp16 = m.wire("disp16", 16);
  const base16_plus_disp16 = m.wire("base16_plus_disp16", 16);
  const address_disp32_no_sib = m.wire("address_disp32_no_sib", 32);
  const address_disp32_sib = m.wire("address_disp32_sib", 32);
  const address_disp32 = m.wire("address_disp32", 32);
  const sib_base32 = m.wire("sib_base32", 32);
  const sib_index32 = m.wire("sib_index32", 32);
  const sib_index32_scaled = m.wire("sib_index32_scaled", 32);
  const sib_base32_plus_index32_scaled = m.wire("sib_base32_plus_index32_scaled", 32);
  const base32 = m.wire("base32", 32);
  const disp32 = m.wire("disp32", 32);
  const base32_plus_disp32 = m.wire("base32_plus_disp32", 32);
  const address_effective_modrm = m.wire("address_effective_modrm", 32);
  const esi_offset = m.wire("esi_offset", 32);
  const edi_offset = m.wire("edi_offset", 32);
  const pop_next = m.wire("pop_next", 32);
  const pop_offset_speedup_next = m.wire("pop_offset_speedup_next", 32);
  const pop_offset = m.wire("pop_offset", 32);
  const pop_offset_speedup = m.wire("pop_offset_speedup", 32);
  const stack_initial = m.wire("stack_initial", 32);
  const stack = m.wire("stack", 32);
  const stack_for_ret_first = m.wire("stack_for_ret_first", 32);
  const stack_for_ret_second_imm_offset = m.wire("stack_for_ret_second_imm_offset", 32);
  const stack_for_ret_second = m.wire("stack_for_ret_second", 32);
  const stack_for_iret_first = m.wire("stack_for_iret_first", 32);
  const stack_for_iret_second = m.wire("stack_for_iret_second", 32);
  const stack_for_iret_third = m.wire("stack_for_iret_third", 32);
  const stack_for_iret_to_v86 = m.wire("stack_for_iret_to_v86", 32);
  const stack_for_call_param_first = m.wire("stack_for_call_param_first", 32);
  const stack_next = m.wire("stack_next", 32);
  const stack_saved = m.wire("stack_saved", 32);
  const stack_offset = m.wire("stack_offset", 32);
  const call_gate_param = m.wire("call_gate_param", 5);
  const xlat_offset = m.wire("xlat_offset", 32);
  const ebp_for_leave_offset = m.wire("ebp_for_leave_offset", 32);
  const address_bits_transform_reg = m.wire("address_bits_transform_reg", 32);
  const address_bits_transform_sum = m.wire("address_bits_transform_sum", 32);
  const ebp_for_enter_next = m.wire("ebp_for_enter_next", 32);
  const ebp_for_enter_offset = m.wire("ebp_for_enter_offset", 32);
  const ebp_for_enter = m.wire("ebp_for_enter", 32);
  const esp_for_enter_next = m.wire("esp_for_enter_next", 32);
  const esp_for_enter_offset = m.wire("esp_for_enter_offset", 32);
  const ea_buffer_sum = m.wire("ea_buffer_sum", 32);
  const ea_buffer_next = m.wire("ea_buffer_next", 32);
  const ea_buffer = m.wire("ea_buffer", 32);
  const _unused_ok = m.wire("_unused_ok", 1);

  m.at(source, 124, () => address_disp16.connect(rd_decoder.bits(31, 16)));
  const base16_part = ebx.bits(15, 0);
  const base16_part_1 = ebp.bits(15, 0);
  const base16_part_2 = rd_modregrm_rm.eq(m.lit(6, 3));
  const base16_part_3 = edi.bits(15, 0);
  const base16_part_4 = rd_modregrm_rm.eq(m.lit(5, 3));
  const base16_part_5 = m.mux(base16_part_4, base16_part_3, m.mux(base16_part_2, base16_part_1, base16_part));
  const base16_part_6 = esi.bits(15, 0);
  const base16_part_7 = rd_modregrm_rm.eq(m.lit(4, 3));
  const base16_part_8 = rd_modregrm_rm.eq(m.lit(3, 3));
  const base16_part_9 = m.mux(base16_part_8, base16_part_1.add(base16_part_3).resize(16), m.mux(base16_part_7, base16_part_6, base16_part_5));
  const base16_part_10 = rd_modregrm_rm.eq(m.lit(2, 3));
  const base16_part_11 = m.mux(base16_part_10, base16_part_1.add(base16_part_6).resize(16), base16_part_9);
  const base16_part_12 = rd_modregrm_rm.eq(m.lit(1, 3));
  const base16_part_13 = m.mux(base16_part_12, base16_part.add(base16_part_3).resize(16), base16_part_11);
  const base16_part_14 = rd_modregrm_rm.eq(m.lit(0, 3));
  m.at(source, 127, () => base16.connect(m.mux(base16_part_14, base16_part.add(base16_part_6).resize(16), base16_part_13)));
  const disp16_part = m.cat(m.cat(...Array(8).fill(address_disp16.bits(7))), address_disp16.bits(7, 0));
  const disp16_part_1 = rd_modregrm_mod.eq(m.lit(1, 2));
  const disp16_part_2 = rd_modregrm_mod.eq(m.lit(2, 2));
  m.at(source, 137, () => disp16.connect(m.mux(disp16_part_2, address_disp16, m.mux(disp16_part_1, disp16_part, m.lit(0, 16)))));
  m.at(source, 142, () => base16_plus_disp16.connect(base16.add(disp16).resize(16)));
  m.at(source, 146, () => address_disp32_no_sib.connect(rd_decoder.bits(47, 16)));
  m.at(source, 147, () => address_disp32_sib.connect(rd_decoder.bits(55, 24)));
  m.at(source, 148, () => address_disp32.connect(m.mux(base16_part_7, address_disp32_sib, address_disp32_no_sib)));
  const sib_base32_part = rd_sib.bits(2, 0);
  const sib_base32_part_1 = sib_base32_part.eq(m.lit(5, 3));
  const sib_base32_part_2 = m.mux(sib_base32_part_1, ebp, m.mux(sib_base32_part.eq(m.lit(6, 3)), esi, edi));
  const sib_base32_part_3 = rd_modregrm_mod.eq(m.lit(0, 2));
  const sib_base32_part_4 = m.mux(sib_base32_part_1.and(sib_base32_part_3), address_disp32_sib, sib_base32_part_2);
  const sib_base32_part_5 = m.mux(sib_base32_part.eq(m.lit(3, 3)), ebx, m.mux(sib_base32_part.eq(m.lit(4, 3)), esp, sib_base32_part_4));
  const sib_base32_part_6 = m.mux(sib_base32_part.eq(m.lit(1, 3)), ecx, m.mux(sib_base32_part.eq(m.lit(2, 3)), edx, sib_base32_part_5));
  m.at(source, 150, () => sib_base32.connect(m.mux(sib_base32_part.eq(m.lit(0, 3)), eax, sib_base32_part_6)));
  const sib_index32_part = rd_sib.bits(5, 3);
  const sib_index32_part_1 = m.mux(sib_index32_part.eq(m.lit(5, 3)), ebp, m.mux(sib_index32_part.eq(m.lit(6, 3)), esi, edi));
  const sib_index32_part_2 = m.mux(sib_index32_part.eq(m.lit(4, 3)), m.lit(0, 32), sib_index32_part_1);
  const sib_index32_part_3 = m.mux(sib_index32_part.eq(m.lit(3, 3)), ebx, sib_index32_part_2);
  const sib_index32_part_4 = m.mux(sib_index32_part.eq(m.lit(2, 3)), edx, sib_index32_part_3);
  const sib_index32_part_5 = m.mux(sib_index32_part.eq(m.lit(1, 3)), ecx, sib_index32_part_4);
  m.at(source, 161, () => sib_index32.connect(m.mux(sib_index32_part.eq(m.lit(0, 3)), eax, sib_index32_part_5)));
  const sib_index32_scaled_part = rd_sib.bits(7, 6);
  const sib_index32_scaled_part_1 = m.mux(sib_index32_scaled_part.eq(m.lit(2, 2)), m.cat(sib_index32.bits(29, 0), m.lit(0, 2)), m.cat(sib_index32.bits(28, 0), m.lit(0, 3)));
  const sib_index32_scaled_part_2 = m.mux(sib_index32_scaled_part.eq(m.lit(1, 2)), m.cat(sib_index32.bits(30, 0), m.lit(0, 1)), sib_index32_scaled_part_1);
  m.at(source, 171, () => sib_index32_scaled.connect(m.mux(sib_index32_scaled_part.eq(m.lit(0, 2)), sib_index32, sib_index32_scaled_part_2)));
  m.at(source, 177, () => sib_base32_plus_index32_scaled.connect(sib_base32.add(sib_index32_scaled).resize(32)));
  const base32_part = m.mux(base16_part_7, sib_base32_plus_index32_scaled, m.mux(base16_part_4, ebp, m.mux(base16_part_2, esi, edi)));
  const base32_part_1 = m.mux(base16_part_10, edx, m.mux(base16_part_8, ebx, base32_part));
  m.at(source, 179, () => base32.connect(m.mux(base16_part_14, eax, m.mux(base16_part_12, ecx, base32_part_1))));
  const disp32_part = m.cat(m.cat(...Array(24).fill(address_disp32.bits(7))), address_disp32.bits(7, 0));
  m.at(source, 189, () => disp32.connect(m.mux(disp16_part_2, address_disp32, m.mux(disp16_part_1, disp32_part, m.lit(0, 32)))));
  m.at(source, 194, () => base32_plus_disp32.connect(base32.add(disp32).resize(32)));
  const address_effective_modrm_part = m.mux(rd_address_16bit, m.cat(m.lit(0, 16), base16_plus_disp16), base32_plus_disp32);
  const address_effective_modrm_part_1 = m.mux(rd_address_32bit.and(sib_base32_part_3).and(base16_part_4), address_disp32_no_sib, address_effective_modrm_part);
  m.at(source, 198, () => address_effective_modrm.connect(m.mux(rd_address_16bit.and(sib_base32_part_3).and(base16_part_2), m.cat(m.lit(0, 16), address_disp16), address_effective_modrm_part_1)));
  m.at(source, 212, () => esi_offset.connect(m.mux(rd_address_16bit, m.cat(m.lit(0, 16), base16_part_6), esi)));
  m.at(source, 213, () => edi_offset.connect(m.mux(rd_address_16bit, m.cat(m.lit(0, 16), base16_part_3), edi)));
  const pop_next_part = m.mux(rd_operand_16bit, esp.add(m.lit(2, 32)).resize(32), esp.add(m.lit(4, 32)).resize(32));
  const pop_next_part_1 = m.mux(address_stack_pop_speedup, pop_offset_speedup.add(m.lit(4, 32)).resize(32), pop_next_part);
  m.at(source, 223, () => pop_next.connect(m.mux(address_stack_pop_speedup.and(rd_operand_16bit), pop_offset_speedup.add(m.lit(2, 32)).resize(32), pop_next_part_1)));
  const pop_offset_speedup_next_part = ss_cache.bits(54);
  m.at(source, 229, () => pop_offset_speedup_next.connect(m.mux(pop_offset_speedup_next_part, pop_next, m.cat(m.lit(0, 16), pop_next.bits(15, 0)))));
  const pop_offset_part = m.mux(pop_offset_speedup_next_part, esp, m.cat(m.lit(0, 16), esp.bits(15, 0)));
  m.at(source, 236, () => pop_offset.connect(m.mux(address_stack_pop_speedup, pop_offset_speedup, pop_offset_part)));
  m.at(source, 263, () => stack_initial.connect(m.mux(address_stack_pop_esp_prev, wr_esp_prev, esp)));
  m.at(source, 267, () => stack.connect(m.mux(pop_offset_speedup_next_part, stack_initial, m.cat(m.lit(0, 16), stack_initial.bits(15, 0)))));
  const stack_for_ret_first_part = stack.add(m.lit(4, 32)).resize(32);
  m.at(source, 271, () => stack_for_ret_first.connect(m.mux(rd_operand_16bit, stack.add(m.lit(2, 32)).resize(32), stack_for_ret_first_part)));
  const stack_for_ret_second_imm_offset_part = m.cat(m.lit(0, 16), rd_decoder.bits(23, 8));
  m.at(source, 275, () => stack_for_ret_second_imm_offset.connect(m.mux(rd_decoder.bits(0).eq(m.lit(0, 1)), stack_for_ret_second_imm_offset_part, m.lit(0, 32))));
  const stack_for_ret_second_part = stack.add(m.lit(12, 32)).resize(32);
  const stack_for_ret_second_part_1 = stack_for_ret_second_part.add(stack_for_ret_second_imm_offset).resize(32);
  const stack_for_ret_second_part_2 = stack.add(m.lit(6, 32)).resize(32);
  const stack_for_ret_second_part_3 = stack_for_ret_second_part_2.add(stack_for_ret_second_imm_offset).resize(32);
  m.at(source, 279, () => stack_for_ret_second.connect(m.mux(rd_operand_16bit, stack_for_ret_second_part_3, stack_for_ret_second_part_1)));
  const stack_for_iret_first_part = stack.add(m.lit(8, 32)).resize(32);
  m.at(source, 283, () => stack_for_iret_first.connect(m.mux(rd_operand_16bit, stack_for_ret_first_part, stack_for_iret_first_part)));
  m.at(source, 287, () => stack_for_iret_second.connect(m.mux(rd_operand_16bit, stack_for_iret_first_part, stack.add(m.lit(16, 32)).resize(32))));
  m.at(source, 291, () => stack_for_iret_third.connect(m.mux(rd_operand_16bit, stack_for_ret_second_part_2, stack_for_ret_second_part)));
  m.at(source, 295, () => stack_for_iret_to_v86.connect(stack_for_ret_second_part));
  m.at(source, 298, () => call_gate_param.connect(glob_param_3.bits(24, 20).sub(m.lit(1, 5)).resize(5)));
  const stack_for_call_param_first_part = stack.add(m.cat(m.lit(0, 25), call_gate_param, m.lit(0, 2))).resize(32);
  const stack_for_call_param_first_part_1 = stack.add(m.cat(m.lit(0, 26), call_gate_param, m.lit(0, 1))).resize(32);
  const stack_for_call_param_first_part_2 = glob_param_3.bits(19).not();
  m.at(source, 300, () => stack_for_call_param_first.connect(m.mux(stack_for_call_param_first_part_2, stack_for_call_param_first_part_1, stack_for_call_param_first_part)));
  const stack_next_part = stack_saved.sub(m.lit(4, 32)).resize(32);
  const stack_next_part_1 = stack_saved.sub(m.lit(2, 32)).resize(32);
  const stack_next_part_2 = m.mux(address_stack_pop_for_call, stack_next_part, m.mux(rd_operand_16bit, stack_next_part_1, stack_next_part));
  const stack_next_part_3 = address_stack_pop_for_call.and(stack_for_call_param_first_part_2);
  m.at(source, 304, () => stack_next.connect(m.mux(stack_next_part_3, stack_next_part_1, stack_next_part_2)));
  const stack_offset_part = m.mux(address_stack_for_call_param_first, stack_for_call_param_first, stack_saved);
  const stack_offset_part_1 = m.mux(address_stack_for_iret_to_v86, stack_for_iret_to_v86, stack_offset_part);
  const stack_offset_part_2 = m.mux(address_stack_for_iret_third, stack_for_iret_third, m.mux(address_stack_for_iret_last, stack, stack_offset_part_1));
  const stack_offset_part_3 = m.mux(address_stack_for_iret_second, stack_for_iret_second, stack_offset_part_2);
  const stack_offset_part_4 = m.mux(address_stack_for_iret_first, stack_for_iret_first, stack_offset_part_3);
  const stack_offset_part_5 = m.mux(address_stack_for_ret_second, stack_for_ret_second, stack_offset_part_4);
  m.at(source, 317, () => stack_offset.connect(m.mux(address_stack_for_ret_first, stack_for_ret_first, stack_offset_part_5)));
  m.at(source, 332, () => xlat_offset.connect(ebx.add(m.cat(m.lit(0, 24), eax.bits(7, 0))).resize(32)));
  m.at(source, 338, () => ebp_for_leave_offset.connect(m.mux(pop_offset_speedup_next_part, ebp, m.cat(m.lit(0, 16), base16_part_1))));
  const address_bits_transform_reg_part = m.mux(rd_modregrm_reg.eq(m.lit(5, 3)), ebp, m.mux(rd_modregrm_reg.eq(m.lit(6, 3)), esi, edi));
  const address_bits_transform_reg_part_1 = m.mux(rd_modregrm_reg.eq(m.lit(4, 3)), esp, address_bits_transform_reg_part);
  const address_bits_transform_reg_part_2 = m.mux(rd_modregrm_reg.eq(m.lit(3, 3)), ebx, address_bits_transform_reg_part_1);
  const address_bits_transform_reg_part_3 = m.mux(rd_modregrm_reg.eq(m.lit(2, 3)), edx, address_bits_transform_reg_part_2);
  const address_bits_transform_reg_part_4 = m.mux(rd_modregrm_reg.eq(m.lit(1, 3)), ecx, address_bits_transform_reg_part_3);
  m.at(source, 345, () => address_bits_transform_reg.connect(m.mux(rd_modregrm_reg.eq(m.lit(0, 3)), eax, address_bits_transform_reg_part_4)));
  const address_bits_transform_sum_part = m.cat(
    m.cat(...Array(19).fill(address_bits_transform_reg.bits(15))),
    address_bits_transform_reg.bits(15, 4), m.lit(0, 1)
  );
  const address_bits_transform_sum_part_1 = address_effective_modrm.add(address_bits_transform_sum_part).resize(32);
  const address_bits_transform_sum_part_2 = m.cat(
    m.cat(...Array(3).fill(address_bits_transform_reg.bits(31))),
    address_bits_transform_reg.bits(31, 5), m.lit(0, 2)
  );
  const address_bits_transform_sum_part_3 = address_effective_modrm.add(address_bits_transform_sum_part_2).resize(32);
  m.at(source, 355, () => address_bits_transform_sum.connect(m.mux(rd_operand_32bit, address_bits_transform_sum_part_3, address_bits_transform_sum_part_1)));
  m.at(source, 370, () => ebp_for_enter_next.connect(m.mux(rd_operand_16bit, ebp_for_enter.sub(m.lit(2, 32)).resize(32), ebp_for_enter.sub(m.lit(4, 32)).resize(32))));
  m.at(source, 371, () => ebp_for_enter_offset.connect(m.mux(pop_offset_speedup_next_part, ebp_for_enter_next, m.cat(m.lit(0, 16), ebp_for_enter_next.bits(15, 0)))));
  m.at(source, 379, () => esp_for_enter_next.connect(esp.sub(stack_for_ret_second_imm_offset_part).resize(32)));
  m.at(source, 380, () => esp_for_enter_offset.connect(m.mux(pop_offset_speedup_next_part, esp_for_enter_next, m.cat(m.lit(0, 16), esp_for_enter_next.bits(15, 0)))));
  m.at(source, 389, () => ea_buffer_sum.connect(m.mux(rd_operand_16bit.or(address_ea_buffer_plus_2), rd_address_effective.add(m.lit(2, 32)).resize(32), rd_address_effective.add(m.lit(4, 32)).resize(32))));
  m.at(source, 393, () => ea_buffer_next.connect(m.mux(rd_address_16bit, m.cat(m.lit(0, 16), ea_buffer_sum.bits(15, 0)), ea_buffer_sum)));
  const _unused_ok_part = m.cat(
    m.lit(0, 1), ss_cache.bits(63, 55), ss_cache.bits(53, 0), glob_param_3.bits(31, 25),
    glob_param_3.bits(18, 0), rd_decoder.bits(87, 56), rd_decoder.bits(7, 1),
    address_bits_transform_reg.bits(3, 0), m.lit(0, 1)
  );
  m.at(source, 428, () => _unused_ok.connect(_unused_ok_part.andR()));

  const clk_clock = clk.asClock();
  const pop_offset_speedup_reg = m.reg("pop_offset_speedup_reg", 32, { clock: clk_clock });
  m.dontTouch(pop_offset_speedup_reg);
  pop_offset_speedup.connect(pop_offset_speedup_reg);
  const pop_offset_speedup_part = rst_n.eq(m.lit(0, 1));
  m.at(source, 231, () => pop_offset_speedup_reg.connect(m.mux(pop_offset_speedup_part, m.lit(0, 32), m.mux(rd_ready, pop_offset_speedup_next, pop_offset_speedup))));

  const clk_clock_1 = clk.asClock();
  const stack_saved_reg = m.reg("stack_saved_reg", 32, { clock: clk_clock_1 });
  m.dontTouch(stack_saved_reg);
  stack_saved.connect(stack_saved_reg);
  const stack_saved_part = m.mux(rd_ready, stack_next, m.mux(address_stack_save, stack_offset, stack_saved));
  const stack_saved_part_1 = rd_ready.and(address_stack_add_4_to_saved);
  const stack_saved_part_2 = m.mux(stack_saved_part_1, stack_saved.add(m.lit(4, 32)).resize(32), stack_saved_part);
  m.at(source, 310, () => stack_saved_reg.connect(m.mux(pop_offset_speedup_part, m.lit(0, 32), stack_saved_part_2)));

  const clk_clock_2 = clk.asClock();
  const ebp_for_enter_reg = m.reg("ebp_for_enter_reg", 32, { clock: clk_clock_2 });
  m.dontTouch(ebp_for_enter_reg);
  ebp_for_enter.connect(ebp_for_enter_reg);
  const ebp_for_enter_part = m.mux(address_enter_init, ebp, m.mux(rd_ready, ebp_for_enter_offset, ebp_for_enter));
  m.at(source, 373, () => ebp_for_enter_reg.connect(m.mux(pop_offset_speedup_part, m.lit(0, 32), ebp_for_enter_part)));

  const clk_clock_3 = clk.asClock();
  const ea_buffer_reg = m.reg("ea_buffer_reg", 32, { clock: clk_clock_3 });
  m.dontTouch(ea_buffer_reg);
  ea_buffer.connect(ea_buffer_reg);
  const ea_buffer_part = rd_ready.and(rd_address_effective_ready);
  m.at(source, 395, () => ea_buffer_reg.connect(m.mux(pop_offset_speedup_part, m.lit(0, 32), m.mux(ea_buffer_part, ea_buffer_next, ea_buffer))));

  const clk_clock_4 = clk.asClock();
  const rd_address_effective_ready_reg = m.reg("rd_address_effective_ready_reg", 1, { clock: clk_clock_4 });
  m.dontTouch(rd_address_effective_ready_reg);
  rd_address_effective_ready.connect(rd_address_effective_ready_reg);
  const rd_address_effective_ready_part = m.mux(rd_address_effective_do, m.lit(1, 1), rd_address_effective_ready);
  const rd_address_effective_ready_part_1 = rd_ready.or(rd_reset);
  const rd_address_effective_ready_part_2 = m.mux(rd_address_effective_ready_part_1, m.lit(0, 1), rd_address_effective_ready_part);
  m.at(source, 402, () => rd_address_effective_ready_reg.connect(m.mux(pop_offset_speedup_part, m.lit(0, 1), rd_address_effective_ready_part_2)));

  const clk_clock_5 = clk.asClock();
  const rd_address_effective_reg = m.reg("rd_address_effective_reg", 32, { clock: clk_clock_5 });
  m.dontTouch(rd_address_effective_reg);
  rd_address_effective.connect(rd_address_effective_reg);
  const rd_address_effective_part = m.cat(...Array(16).fill(rd_address_32bit));
  const rd_address_effective_part_1 = rd_address_effective_part.and(address_bits_transform_sum.bits(31, 16));
  const rd_address_effective_part_2 = m.cat(rd_address_effective_part_1, address_bits_transform_sum.bits(15, 0));
  const rd_address_effective_part_3 = m.mux(address_bits_transform, rd_address_effective_part_2, address_effective_modrm);
  const rd_address_effective_part_4 = m.cat(rd_address_effective_part.and(xlat_offset.bits(31, 16)), xlat_offset.bits(15, 0));
  const rd_address_effective_part_5 = m.mux(address_xlat_transform, rd_address_effective_part_4, rd_address_effective_part_3);
  const rd_address_effective_part_6 = m.mux(address_stack_pop_next, stack_offset, rd_address_effective_part_5);
  const rd_address_effective_part_7 = m.mux(address_stack_pop, pop_offset, rd_address_effective_part_6);
  const rd_address_effective_part_8 = m.mux(address_esi, esi_offset, m.mux(address_edi, edi_offset, rd_address_effective_part_7));
  const rd_address_effective_part_9 = m.mux(address_leave, ebp_for_leave_offset, rd_address_effective_part_8);
  const rd_address_effective_part_10 = m.mux(address_enter_last, esp_for_enter_offset, rd_address_effective_part_9);
  const rd_address_effective_part_11 = m.mux(address_enter, ebp_for_enter_offset, rd_address_effective_part_10);
  const rd_address_effective_part_12 = m.mux(address_ea_buffer, ea_buffer, rd_address_effective_part_11);
  const rd_address_effective_part_13 = address_memoffset.and(rd_address_32bit);
  const rd_address_effective_part_14 = m.mux(rd_address_effective_part_13, rd_decoder.bits(39, 8), rd_address_effective_part_12);
  const rd_address_effective_part_15 = address_memoffset.and(rd_address_16bit);
  const rd_address_effective_part_16 = m.mux(rd_address_effective_part_15, stack_for_ret_second_imm_offset_part, rd_address_effective_part_14);
  m.at(source, 408, () => rd_address_effective_reg.connect(m.mux(pop_offset_speedup_part, m.lit(0, 32), rd_address_effective_part_16)));
}));
