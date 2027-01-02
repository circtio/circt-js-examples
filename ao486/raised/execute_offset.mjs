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
// ao486/pipeline/execute_offset.v:29 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "ao486/pipeline/execute_offset.v";
export default defineModule("execute_offset", m => m.at(source, 29, () => {
  const exe_operand_16bit = m.input("exe_operand_16bit", 1);
  const exe_decoder = m.input("exe_decoder", 40);
  const ebp = m.input("ebp", 32);
  const esp = m.input("esp", 32);
  const ss_cache = m.input("ss_cache", 64);
  const glob_descriptor = m.input("glob_descriptor", 64);
  const glob_param_1 = m.input("glob_param_1", 32);
  const glob_param_3 = m.input("glob_param_3", 32);
  const glob_param_4 = m.input("glob_param_4", 32);
  const exe_address_effective = m.input("exe_address_effective", 32);
  const wr_stack_offset = m.input("wr_stack_offset", 32);
  const offset_ret_far_se = m.input("offset_ret_far_se", 1);
  const offset_new_stack = m.input("offset_new_stack", 1);
  const offset_new_stack_minus = m.input("offset_new_stack_minus", 1);
  const offset_new_stack_continue = m.input("offset_new_stack_continue", 1);
  const offset_leave = m.input("offset_leave", 1);
  const offset_pop = m.input("offset_pop", 1);
  const offset_enter_last = m.input("offset_enter_last", 1);
  const offset_ret = m.input("offset_ret", 1);
  const offset_iret_glob_param_4 = m.input("offset_iret_glob_param_4", 1);
  const offset_iret = m.input("offset_iret", 1);
  const offset_ret_imm = m.input("offset_ret_imm", 1);
  const offset_esp = m.input("offset_esp", 1);
  const offset_call = m.input("offset_call", 1);
  const offset_call_keep = m.input("offset_call_keep", 1);
  const offset_call_int_same_first = m.input("offset_call_int_same_first", 1);
  const offset_call_int_same_next = m.input("offset_call_int_same_next", 1);
  const offset_int_real = m.input("offset_int_real", 1);
  const offset_int_real_next = m.input("offset_int_real_next", 1);
  const offset_task = m.input("offset_task", 1);
  const exe_stack_offset = m.output("exe_stack_offset", 32);
  const exe_enter_offset = m.output("exe_enter_offset", 32);

  const e_pop_offset = m.wire("e_pop_offset", 32);
  const e_push_offset = m.wire("e_push_offset", 32);
  const e_task_switch_error_push = m.wire("e_task_switch_error_push", 32);
  const e_push_real_int_offset = m.wire("e_push_real_int_offset", 32);
  const e_leave_offset = m.wire("e_leave_offset", 32);
  const e_ret_offset = m.wire("e_ret_offset", 32);
  const e_iret_offset = m.wire("e_iret_offset", 32);
  const e_push_offset_for_call_int = m.wire("e_push_offset_for_call_int", 32);
  const e_temp_esp_real_int = m.wire("e_temp_esp_real_int", 32);
  const e_temp_esp = m.wire("e_temp_esp", 32);
  const e_push_offset_for_call_2_int = m.wire("e_push_offset_for_call_2_int", 32);
  const e_final_offset = m.wire("e_final_offset", 32);
  const e_new_stack_final_offset = m.wire("e_new_stack_final_offset", 32);
  const _unused_ok = m.wire("_unused_ok", 1);

  const e_pop_offset_part = esp.add(m.lit(4, 32)).resize(32);
  const e_pop_offset_part_1 = esp.add(m.lit(2, 32)).resize(32);
  m.at(source, 94, () => e_pop_offset.connect(m.mux(exe_operand_16bit, e_pop_offset_part_1, e_pop_offset_part)));
  const e_push_offset_part = esp.sub(m.lit(4, 32)).resize(32);
  const e_push_offset_part_1 = esp.sub(m.lit(2, 32)).resize(32);
  m.at(source, 97, () => e_push_offset.connect(m.mux(exe_operand_16bit, e_push_offset_part_1, e_push_offset_part)));
  m.at(source, 101, () => e_task_switch_error_push.connect(m.mux(glob_param_3.bits(17).not(), e_push_offset_part_1, e_push_offset_part)));
  m.at(source, 105, () => e_push_real_int_offset.connect(e_push_offset_part_1));
  m.at(source, 107, () => e_leave_offset.connect(m.mux(exe_operand_16bit, ebp.add(m.lit(2, 32)).resize(32), ebp.add(m.lit(4, 32)).resize(32))));
  const e_ret_offset_part = exe_decoder.bits(23, 8);
  const e_ret_offset_part_1 = m.cat(m.lit(0, 16), e_ret_offset_part);
  const e_ret_offset_part_2 = m.cat(...Array(16).fill(exe_decoder.bits(23).and(offset_ret_far_se)));
  const e_ret_offset_part_3 = e_pop_offset_part_1.add(m.cat(e_ret_offset_part_2, e_ret_offset_part)).resize(32);
  m.at(source, 110, () => e_ret_offset.connect(m.mux(exe_operand_16bit, e_ret_offset_part_3, e_pop_offset_part.add(e_ret_offset_part_1).resize(32))));
  m.at(source, 113, () => e_iret_offset.connect(m.mux(exe_operand_16bit, esp.add(m.lit(6, 32)).resize(32), esp.add(m.lit(12, 32)).resize(32))));
  const e_push_offset_for_call_int_part = glob_param_1.bits(19).not();
  m.at(source, 117, () => e_push_offset_for_call_int.connect(m.mux(e_push_offset_for_call_int_part, e_push_offset_part_1, e_push_offset_part)));
  const e_temp_esp_real_int_part = wr_stack_offset.sub(m.lit(2, 32)).resize(32);
  m.at(source, 121, () => e_temp_esp_real_int.connect(e_temp_esp_real_int_part));
  const e_temp_esp_part = wr_stack_offset.sub(m.lit(4, 32)).resize(32);
  m.at(source, 123, () => e_temp_esp.connect(m.mux(exe_operand_16bit, e_temp_esp_real_int_part, e_temp_esp_part)));
  m.at(source, 127, () => e_push_offset_for_call_2_int.connect(m.mux(e_push_offset_for_call_int_part, e_temp_esp_real_int_part, e_temp_esp_part)));
  const e_final_offset_part = m.mux(offset_int_real_next, e_temp_esp_real_int, m.mux(offset_task, e_task_switch_error_push, e_push_offset));
  const e_final_offset_part_1 = m.mux(offset_int_real, e_push_real_int_offset, e_final_offset_part);
  const e_final_offset_part_2 = m.mux(offset_call_int_same_next, e_push_offset_for_call_2_int, e_final_offset_part_1);
  const e_final_offset_part_3 = m.mux(offset_call_int_same_first, e_push_offset_for_call_int, e_final_offset_part_2);
  const e_final_offset_part_4 = m.mux(offset_call, e_temp_esp, m.mux(offset_call_keep, wr_stack_offset, e_final_offset_part_3));
  const e_final_offset_part_5 = m.mux(offset_ret_imm, glob_param_4.add(e_ret_offset_part_1).resize(32), m.mux(offset_esp, esp, e_final_offset_part_4));
  const e_final_offset_part_6 = m.mux(offset_iret_glob_param_4, glob_param_4, e_final_offset_part_5);
  const e_final_offset_part_7 = m.mux(offset_ret, e_ret_offset, m.mux(offset_iret, e_iret_offset, e_final_offset_part_6));
  const e_final_offset_part_8 = m.mux(offset_enter_last, exe_address_effective, e_final_offset_part_7);
  m.at(source, 131, () => e_final_offset.connect(m.mux(offset_leave, e_leave_offset, m.mux(offset_pop, e_pop_offset, e_final_offset_part_8))));
  const e_new_stack_final_offset_part = glob_param_3.bits(19).not();
  const e_new_stack_final_offset_part_1 = m.mux(e_new_stack_final_offset_part, e_temp_esp_real_int_part, e_temp_esp_part);
  const e_new_stack_final_offset_part_2 = m.mux(offset_new_stack_minus, glob_param_4.sub(m.lit(4, 32)).resize(32), e_new_stack_final_offset_part_1);
  const e_new_stack_final_offset_part_3 = m.mux(offset_new_stack_minus.and(e_new_stack_final_offset_part), glob_param_4.sub(m.lit(2, 32)).resize(32), e_new_stack_final_offset_part_2);
  m.at(source, 149, () => e_new_stack_final_offset.connect(m.mux(offset_new_stack, glob_param_4, e_new_stack_final_offset_part_3)));
  const exe_stack_offset_part = ss_cache.bits(54);
  const exe_stack_offset_part_1 = m.mux(exe_stack_offset_part, e_final_offset, m.cat(m.lit(0, 16), e_final_offset.bits(15, 0)));
  const exe_stack_offset_part_2 = offset_new_stack.or(offset_new_stack_minus).or(offset_new_stack_continue);
  const exe_stack_offset_part_3 = m.mux(exe_stack_offset_part_2, m.cat(m.lit(0, 16), e_new_stack_final_offset.bits(15, 0)), exe_stack_offset_part_1);
  m.at(source, 155, () => exe_stack_offset.connect(m.mux(exe_stack_offset_part_2.and(glob_descriptor.bits(54)), e_new_stack_final_offset, exe_stack_offset_part_3)));
  m.at(source, 160, () => exe_enter_offset.connect(m.mux(exe_stack_offset_part, e_push_offset, m.cat(esp.bits(31, 16), e_push_offset.bits(15, 0)))));
  const _unused_ok_part = m.cat(
    m.lit(0, 1), exe_decoder.bits(39, 24), exe_decoder.bits(7, 0), ss_cache.bits(63, 55),
    ss_cache.bits(53, 0), glob_descriptor.bits(63, 55), glob_descriptor.bits(53, 0),
    glob_param_1.bits(31, 20), glob_param_1.bits(18, 0), glob_param_3.bits(31, 20),
    glob_param_3.bits(18), glob_param_3.bits(16, 0), m.lit(0, 1)
  );
  m.at(source, 165, () => _unused_ok.connect(_unused_ok_part.andR()));
}));
