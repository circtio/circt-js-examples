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
// ao486/pipeline/write_stack.v:29 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "ao486/pipeline/write_stack.v";
export default defineModule("write_stack", m => m.at(source, 29, () => {
  const glob_descriptor = m.input("glob_descriptor", 64);
  const esp = m.input("esp", 32);
  const ss_cache = m.input("ss_cache", 64);
  const ss_base = m.input("ss_base", 32);
  const ss_limit = m.input("ss_limit", 32);
  const glob_desc_base = m.input("glob_desc_base", 32);
  const glob_desc_limit = m.input("glob_desc_limit", 32);
  const wr_operand_16bit = m.input("wr_operand_16bit", 1);
  const wr_stack_offset = m.input("wr_stack_offset", 32);
  const wr_new_push_ss_fault_check = m.input("wr_new_push_ss_fault_check", 1);
  const wr_push_length_word = m.input("wr_push_length_word", 1);
  const wr_push_length_dword = m.input("wr_push_length_dword", 1);
  const wr_push_ss_fault_check = m.input("wr_push_ss_fault_check", 1);
  const wr_stack_esp = m.output("wr_stack_esp", 32);
  const wr_push_linear = m.output("wr_push_linear", 32);
  const wr_new_stack_esp = m.output("wr_new_stack_esp", 32);
  const wr_new_push_linear = m.output("wr_new_push_linear", 32);
  const wr_push_length = m.output("wr_push_length", 3);
  const wr_push_ss_fault = m.output("wr_push_ss_fault", 1);
  const wr_new_push_ss_fault = m.output("wr_new_push_ss_fault", 1);

  const wr_push_length_minus_1 = m.wire("wr_push_length_minus_1", 3);
  const w_new_upper_limit = m.wire("w_new_upper_limit", 32);
  const w_new_push_not_fit = m.wire("w_new_push_not_fit", 1);
  const w_new_push_limit_overflow = m.wire("w_new_push_limit_overflow", 1);
  const w_upper_limit = m.wire("w_upper_limit", 32);
  const w_push_not_fit = m.wire("w_push_not_fit", 1);
  const w_push_limit_overflow = m.wire("w_push_limit_overflow", 1);
  const _unused_ok = m.wire("_unused_ok", 1);

  const wr_stack_esp_part = m.cat(esp.bits(31, 16), wr_stack_offset.bits(15, 0));
  const wr_stack_esp_part_1 = ss_cache.bits(54);
  m.at(source, 70, () => wr_stack_esp.connect(m.mux(wr_stack_esp_part_1, wr_stack_offset, wr_stack_esp_part)));
  m.at(source, 72, () => wr_push_linear.connect(ss_base.add(wr_stack_offset).resize(32)));
  const wr_push_length_part = wr_push_length_word.or(wr_push_length_dword.not().and(wr_operand_16bit));
  m.at(source, 74, () => wr_push_length.connect(m.mux(wr_push_length_part, m.lit(2, 3), m.lit(4, 3))));
  m.at(source, 76, () => wr_push_length_minus_1.connect(wr_push_length.sub(m.lit(1, 3)).resize(3)));
  const wr_new_stack_esp_part = glob_descriptor.bits(54);
  m.at(source, 84, () => wr_new_stack_esp.connect(m.mux(wr_new_stack_esp_part, wr_stack_offset, wr_stack_esp_part)));
  m.at(source, 86, () => wr_new_push_linear.connect(glob_desc_base.add(wr_stack_offset).resize(32)));
  m.at(source, 89, () => w_new_upper_limit.connect(m.mux(wr_new_stack_esp_part, m.lit(0xffffffff, 32), m.lit(0xffff, 32))));
  const w_new_push_not_fit_part = m.cat(m.lit(0, 29), wr_push_length_minus_1);
  const w_new_push_not_fit_part_1 = w_new_upper_limit.sub(wr_stack_offset).resize(32).lt(w_new_push_not_fit_part);
  const w_new_push_not_fit_part_2 = glob_desc_limit.sub(wr_stack_offset).resize(32).lt(w_new_push_not_fit_part);
  const w_new_push_not_fit_part_3 = glob_descriptor.bits(42);
  const w_new_push_not_fit_part_4 = glob_descriptor.bits(43);
  const w_new_push_not_fit_part_5 = w_new_push_not_fit_part_4.or(w_new_push_not_fit_part_3.not());
  m.at(source, 92, () => w_new_push_not_fit.connect(m.mux(w_new_push_not_fit_part_5, w_new_push_not_fit_part_2, w_new_push_not_fit_part_1)));
  const w_new_push_limit_overflow_part = wr_stack_offset.leq(glob_desc_limit).or(wr_stack_offset.gt(w_new_upper_limit));
  const w_new_push_limit_overflow_part_1 = w_new_push_not_fit_part_4.not().and(w_new_push_not_fit_part_3).and(w_new_push_limit_overflow_part);
  const w_new_push_limit_overflow_part_2 = w_new_push_not_fit_part_5.and(wr_stack_offset.gt(glob_desc_limit));
  m.at(source, 96, () => w_new_push_limit_overflow.connect(w_new_push_limit_overflow_part_2.or(w_new_push_limit_overflow_part_1)));
  const wr_new_push_ss_fault_part = w_new_push_not_fit_part_4.or(glob_descriptor.bits(41).not()).or(w_new_push_not_fit);
  m.at(source, 101, () => wr_new_push_ss_fault.connect(wr_new_push_ss_fault_check.and(wr_new_push_ss_fault_part.or(w_new_push_limit_overflow))));
  m.at(source, 110, () => w_upper_limit.connect(m.mux(wr_stack_esp_part_1, m.lit(0xffffffff, 32), m.lit(0xffff, 32))));
  const w_push_not_fit_part = w_upper_limit.sub(wr_stack_offset).resize(32).lt(w_new_push_not_fit_part);
  const w_push_not_fit_part_1 = ss_limit.sub(wr_stack_offset).resize(32).lt(w_new_push_not_fit_part);
  const w_push_not_fit_part_2 = ss_cache.bits(42);
  const w_push_not_fit_part_3 = ss_cache.bits(43);
  const w_push_not_fit_part_4 = w_push_not_fit_part_3.or(w_push_not_fit_part_2.not());
  m.at(source, 113, () => w_push_not_fit.connect(m.mux(w_push_not_fit_part_4, w_push_not_fit_part_1, w_push_not_fit_part)));
  const w_push_limit_overflow_part = wr_stack_offset.leq(ss_limit).or(wr_stack_offset.gt(w_upper_limit));
  const w_push_limit_overflow_part_1 = w_push_not_fit_part_3.not().and(w_push_not_fit_part_2).and(w_push_limit_overflow_part);
  m.at(source, 117, () => w_push_limit_overflow.connect(w_push_not_fit_part_4.and(wr_stack_offset.gt(ss_limit)).or(w_push_limit_overflow_part_1)));
  m.at(source, 120, () => wr_push_ss_fault.connect(wr_push_ss_fault_check.and(w_push_not_fit.or(w_push_limit_overflow))));
  const _unused_ok_part = m.cat(
    m.lit(0, 1), glob_descriptor.bits(63, 55), glob_descriptor.bits(53, 44),
    glob_descriptor.bits(40, 0), esp.bits(15, 0), ss_cache.bits(63, 55),
    ss_cache.bits(53, 44), ss_cache.bits(41, 0), m.lit(0, 1)
  );
  m.at(source, 125, () => _unused_ok.connect(_unused_ok_part.andR()));
}));
