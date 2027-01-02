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
// ao486/pipeline/decode_ready.v:27 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "ao486/pipeline/decode_ready.v";
export default defineModule("decode_ready", m => m.at(source, 27, () => {
  const enable = m.input("enable", 1);
  const is_prefix = m.input("is_prefix", 1);
  const decoder_count = m.input("decoder_count", 4);
  const decoder = m.input("decoder", 96);
  const dec_operand_32bit = m.input("dec_operand_32bit", 1);
  const dec_address_32bit = m.input("dec_address_32bit", 1);
  const dec_prefix_2byte = m.input("dec_prefix_2byte", 1);
  const dec_modregrm_len = m.input("dec_modregrm_len", 3);
  const dec_ready_one = m.output("dec_ready_one", 1);
  const dec_ready_one_one = m.output("dec_ready_one_one", 1);
  const dec_ready_one_two = m.output("dec_ready_one_two", 1);
  const dec_ready_one_three = m.output("dec_ready_one_three", 1);
  const dec_ready_2byte_one = m.output("dec_ready_2byte_one", 1);
  const dec_ready_modregrm_one = m.output("dec_ready_modregrm_one", 1);
  const dec_ready_2byte_modregrm = m.output("dec_ready_2byte_modregrm", 1);
  const dec_ready_call_jmp_imm = m.output("dec_ready_call_jmp_imm", 1);
  const dec_ready_one_imm = m.output("dec_ready_one_imm", 1);
  const dec_ready_2byte_imm = m.output("dec_ready_2byte_imm", 1);
  const dec_ready_mem_offset = m.output("dec_ready_mem_offset", 1);
  const dec_ready_modregrm_imm = m.output("dec_ready_modregrm_imm", 1);
  const dec_ready_2byte_modregrm_imm = m.output("dec_ready_2byte_modregrm_imm", 1);
  const consume_one = m.input("consume_one", 1);
  const consume_one_one = m.input("consume_one_one", 1);
  const consume_one_two = m.input("consume_one_two", 1);
  const consume_one_three = m.input("consume_one_three", 1);
  const consume_call_jmp_imm = m.input("consume_call_jmp_imm", 1);
  const consume_modregrm_one = m.input("consume_modregrm_one", 1);
  const consume_one_imm = m.input("consume_one_imm", 1);
  const consume_modregrm_imm = m.input("consume_modregrm_imm", 1);
  const consume_mem_offset = m.input("consume_mem_offset", 1);
  const consume_count_local = m.output("consume_count_local", 4);
  const dec_is_modregrm = m.output("dec_is_modregrm", 1);

  const call_jmp_imm_len = m.wire("call_jmp_imm_len", 3);
  const one_imm_len = m.wire("one_imm_len", 3);
  const mem_offset_len = m.wire("mem_offset_len", 3);
  const modregrm_imm_only_len = m.wire("modregrm_imm_only_len", 3);
  const modregrm_imm_len = m.wire("modregrm_imm_len", 4);
  const _unused_ok = m.wire("_unused_ok", 1);

  m.at(source, 81, () => dec_is_modregrm.connect(consume_modregrm_one.or(consume_modregrm_imm)));
  const call_jmp_imm_len_part = decoder.bits(1);
  const call_jmp_imm_len_part_1 = call_jmp_imm_len_part.eq(m.lit(0, 1)).and(dec_operand_32bit.not());
  const call_jmp_imm_len_part_2 = m.mux(call_jmp_imm_len_part.eq(m.lit(1, 1)).and(dec_operand_32bit), m.lit(7, 3), m.mux(call_jmp_imm_len_part_1, m.lit(3, 3), m.lit(5, 3)));
  const call_jmp_imm_len_part_3 = decoder.bits(1, 0);
  m.at(source, 101, () => call_jmp_imm_len.connect(m.mux(call_jmp_imm_len_part_3.eq(m.lit(3, 2)), m.lit(2, 3), call_jmp_imm_len_part_2)));
  const one_imm_len_part = decoder.bits(7, 0);
  const one_imm_len_part_1 = m.cat(decoder.bits(7, 3), m.lit(0, 3)).eq(m.lit(176, 8)).or(one_imm_len_part.eq(m.lit(168, 8)));
  const one_imm_len_part_2 = one_imm_len_part_1.or(one_imm_len_part.eq(m.lit(106, 8))).or(m.cat(decoder.bits(7, 6), decoder.bits(0)).eq(m.lit(0, 3)));
  const one_imm_len_part_3 = dec_prefix_2byte.not();
  m.at(source, 138, () => one_imm_len.connect(m.mux(one_imm_len_part_3.and(one_imm_len_part_2), m.lit(2, 3), m.mux(dec_operand_32bit, m.lit(5, 3), m.lit(3, 3)))));
  m.at(source, 144, () => mem_offset_len.connect(m.mux(dec_address_32bit, m.lit(5, 3), m.lit(3, 3))));
  const modregrm_imm_only_len_part = dec_prefix_2byte.or(m.cat(decoder.bits(7, 1), m.lit(0, 1)).eq(m.lit(192, 8)));
  const modregrm_imm_only_len_part_1 = modregrm_imm_only_len_part.or(call_jmp_imm_len_part_3.eq(m.lit(0, 2)));
  const modregrm_imm_only_len_part_2 = modregrm_imm_only_len_part_1.or(call_jmp_imm_len_part_3.eq(m.lit(2, 2)));
  const modregrm_imm_only_len_part_3 = modregrm_imm_only_len_part_2.or(decoder.bits(2, 0).eq(m.lit(3, 3)));
  m.at(source, 176, () => modregrm_imm_only_len.connect(m.mux(modregrm_imm_only_len_part_3, m.lit(1, 3), m.mux(dec_operand_32bit, m.lit(4, 3), m.lit(2, 3)))));
  const modregrm_imm_len_part = m.cat(m.lit(0, 1), dec_modregrm_len);
  m.at(source, 183, () => modregrm_imm_len.connect(modregrm_imm_len_part.add(m.cat(m.lit(0, 1), modregrm_imm_only_len)).resize(4)));
  const consume_count_local_part = m.cat(m.lit(0, 1), mem_offset_len);
  const consume_count_local_part_1 = m.mux(consume_mem_offset, consume_count_local_part, m.lit(0, 4));
  const consume_count_local_part_2 = m.mux(consume_modregrm_imm, modregrm_imm_len, consume_count_local_part_1);
  const consume_count_local_part_3 = m.cat(m.lit(0, 1), one_imm_len);
  const consume_count_local_part_4 = m.mux(consume_one_imm, consume_count_local_part_3, consume_count_local_part_2);
  const consume_count_local_part_5 = m.mux(consume_modregrm_one, modregrm_imm_len_part, consume_count_local_part_4);
  const consume_count_local_part_6 = m.cat(m.lit(0, 1), call_jmp_imm_len);
  const consume_count_local_part_7 = m.mux(consume_call_jmp_imm, consume_count_local_part_6, consume_count_local_part_5);
  const consume_count_local_part_8 = m.mux(consume_one_three, m.lit(4, 4), consume_count_local_part_7);
  const consume_count_local_part_9 = m.mux(consume_one_one, m.lit(2, 4), m.mux(consume_one_two, m.lit(3, 4), consume_count_local_part_8));
  m.at(source, 188, () => consume_count_local.connect(m.mux(consume_one, m.lit(1, 4), consume_count_local_part_9)));
  const dec_ready_one_part = decoder_count.geq(m.lit(1, 4));
  const dec_ready_one_part_1 = enable.and(is_prefix.not()).and(one_imm_len_part_3);
  m.at(source, 202, () => dec_ready_one.connect(dec_ready_one_part_1.and(dec_ready_one_part)));
  m.at(source, 204, () => dec_ready_one_one.connect(dec_ready_one_part_1.and(decoder_count.geq(m.lit(2, 4)))));
  m.at(source, 206, () => dec_ready_one_two.connect(dec_ready_one_part_1.and(decoder_count.geq(m.lit(3, 4)))));
  m.at(source, 208, () => dec_ready_one_three.connect(dec_ready_one_part_1.and(decoder_count.geq(m.lit(4, 4)))));
  const dec_ready_2byte_one_part = enable.and(dec_prefix_2byte);
  m.at(source, 210, () => dec_ready_2byte_one.connect(dec_ready_2byte_one_part.and(dec_ready_one_part)));
  const dec_ready_modregrm_one_part = decoder_count.geq(modregrm_imm_len_part);
  m.at(source, 212, () => dec_ready_modregrm_one.connect(dec_ready_one_part_1.and(dec_ready_modregrm_one_part)));
  m.at(source, 214, () => dec_ready_2byte_modregrm.connect(dec_ready_2byte_one_part.and(dec_ready_modregrm_one_part)));
  m.at(source, 216, () => dec_ready_call_jmp_imm.connect(dec_ready_one_part_1.and(decoder_count.geq(consume_count_local_part_6))));
  const dec_ready_one_imm_part = decoder_count.geq(consume_count_local_part_3);
  m.at(source, 218, () => dec_ready_one_imm.connect(dec_ready_one_part_1.and(dec_ready_one_imm_part)));
  m.at(source, 220, () => dec_ready_2byte_imm.connect(dec_ready_2byte_one_part.and(dec_ready_one_imm_part)));
  m.at(source, 222, () => dec_ready_mem_offset.connect(dec_ready_one_part_1.and(decoder_count.geq(consume_count_local_part))));
  const dec_ready_modregrm_imm_part = decoder_count.geq(modregrm_imm_len);
  m.at(source, 224, () => dec_ready_modregrm_imm.connect(dec_ready_one_part_1.and(dec_ready_modregrm_imm_part)));
  m.at(source, 226, () => dec_ready_2byte_modregrm_imm.connect(dec_ready_2byte_one_part.and(dec_ready_modregrm_imm_part)));
  m.at(source, 233, () => _unused_ok.connect(m.cat(m.lit(0, 1), decoder.bits(95, 8), m.lit(0, 1)).andR()));
}));
