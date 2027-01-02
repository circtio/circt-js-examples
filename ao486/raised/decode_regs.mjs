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
// ao486/pipeline/decode_regs.v:27 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "ao486/pipeline/decode_regs.v";
export default defineModule("decode_regs", m => m.at(source, 27, () => {
  const clk = m.input("clk", 1);
  const rst_n = m.input("rst_n", 1);
  const dec_reset = m.input("dec_reset", 1);
  const fetch_valid = m.input("fetch_valid", 4);
  const fetch = m.input("fetch", 64);
  const prefix_count = m.input("prefix_count", 4);
  const consume_count = m.input("consume_count", 4);
  const dec_acceptable = m.output("dec_acceptable", 4);
  const decoder = m.output("decoder", 96);
  const decoder_count = m.output("decoder_count", 4);

  const after_consume_count = m.wire("after_consume_count", 4);
  const total_count = m.wire("total_count", 5);
  const acceptable_1 = m.wire("acceptable_1", 4);
  const acceptable_2 = m.wire("acceptable_2", 4);
  const accepted = m.wire("accepted", 4);
  const after_consume = m.wire("after_consume", 96);
  const decoder_next = m.wire("decoder_next", 96);

  m.at(source, 64, () => after_consume_count.connect(decoder_count.sub(consume_count).resize(4)));
  m.at(source, 66, () => total_count.connect(prefix_count.resize(5).add(decoder_count.resize(5)).resize(5)));
  m.at(source, 71, () => acceptable_1.connect(m.lit(12, 4).sub(decoder_count).resize(4).add(consume_count).resize(4)));
  m.at(source, 74, () => acceptable_2.connect(m.mux(total_count.lt(m.lit(15, 5)), m.lit(15, 4).sub(total_count.bits(3, 0)).resize(4), m.lit(0, 4))));
  const dec_acceptable_part = m.mux(acceptable_1.lt(acceptable_2), acceptable_1, acceptable_2);
  m.at(source, 76, () => dec_acceptable.connect(m.mux(dec_reset, m.lit(0, 4), dec_acceptable_part)));
  m.at(source, 79, () => accepted.connect(m.mux(dec_acceptable.gt(fetch_valid), fetch_valid, dec_acceptable)));
  const after_consume_part = m.mux(consume_count.eq(m.lit(10, 4)), m.cat(m.lit(0, 80), decoder.bits(95, 80)), m.cat(m.lit(0, 88), decoder.bits(95, 88)));
  const after_consume_part_1 = m.mux(consume_count.eq(m.lit(9, 4)), m.cat(m.lit(0, 72), decoder.bits(95, 72)), after_consume_part);
  const after_consume_part_2 = m.mux(consume_count.eq(m.lit(8, 4)), m.cat(m.lit(0, 64), decoder.bits(95, 64)), after_consume_part_1);
  const after_consume_part_3 = m.mux(consume_count.eq(m.lit(7, 4)), m.cat(m.lit(0, 56), decoder.bits(95, 56)), after_consume_part_2);
  const after_consume_part_4 = m.mux(consume_count.eq(m.lit(6, 4)), m.cat(m.lit(0, 48), decoder.bits(95, 48)), after_consume_part_3);
  const after_consume_part_5 = m.mux(consume_count.eq(m.lit(5, 4)), m.cat(m.lit(0, 40), decoder.bits(95, 40)), after_consume_part_4);
  const after_consume_part_6 = m.mux(consume_count.eq(m.lit(4, 4)), m.cat(m.lit(0, 32), decoder.bits(95, 32)), after_consume_part_5);
  const after_consume_part_7 = m.mux(consume_count.eq(m.lit(3, 4)), m.cat(m.lit(0, 24), decoder.bits(95, 24)), after_consume_part_6);
  const after_consume_part_8 = m.mux(consume_count.eq(m.lit(2, 4)), m.cat(m.lit(0, 16), decoder.bits(95, 16)), after_consume_part_7);
  const after_consume_part_9 = m.mux(consume_count.eq(m.lit(1, 4)), m.cat(m.lit(0, 8), decoder.bits(95, 8)), after_consume_part_8);
  m.at(source, 83, () => after_consume.connect(m.mux(consume_count.eq(m.lit(0, 4)), decoder, after_consume_part_9)));
  const decoder_next_part = m.mux(after_consume_count.eq(m.lit(11, 4)), m.cat(fetch.bits(7, 0), after_consume.bits(87, 0)), after_consume);
  const decoder_next_part_1 = m.mux(after_consume_count.eq(m.lit(10, 4)), m.cat(fetch.bits(15, 0), after_consume.bits(79, 0)), decoder_next_part);
  const decoder_next_part_2 = m.mux(after_consume_count.eq(m.lit(9, 4)), m.cat(fetch.bits(23, 0), after_consume.bits(71, 0)), decoder_next_part_1);
  const decoder_next_part_3 = m.mux(after_consume_count.eq(m.lit(8, 4)), m.cat(fetch.bits(31, 0), after_consume.bits(63, 0)), decoder_next_part_2);
  const decoder_next_part_4 = m.mux(after_consume_count.eq(m.lit(7, 4)), m.cat(fetch.bits(39, 0), after_consume.bits(55, 0)), decoder_next_part_3);
  const decoder_next_part_5 = m.mux(after_consume_count.eq(m.lit(6, 4)), m.cat(fetch.bits(47, 0), after_consume.bits(47, 0)), decoder_next_part_4);
  const decoder_next_part_6 = m.mux(after_consume_count.eq(m.lit(5, 4)), m.cat(fetch.bits(55, 0), after_consume.bits(39, 0)), decoder_next_part_5);
  const decoder_next_part_7 = m.mux(after_consume_count.eq(m.lit(4, 4)), m.cat(fetch, after_consume.bits(31, 0)), decoder_next_part_6);
  const decoder_next_part_8 = m.mux(after_consume_count.eq(m.lit(3, 4)), m.cat(m.lit(0, 8), fetch, after_consume.bits(23, 0)), decoder_next_part_7);
  const decoder_next_part_9 = m.mux(after_consume_count.eq(m.lit(2, 4)), m.cat(m.lit(0, 16), fetch, after_consume.bits(15, 0)), decoder_next_part_8);
  const decoder_next_part_10 = m.mux(after_consume_count.eq(m.lit(1, 4)), m.cat(m.lit(0, 24), fetch, after_consume.bits(7, 0)), decoder_next_part_9);
  m.at(source, 97, () => decoder_next.connect(m.mux(after_consume_count.eq(m.lit(0, 4)), m.cat(m.lit(0, 32), fetch), decoder_next_part_10)));

  const clk_clock = clk.asClock();
  const decoder_reg = m.reg("decoder_reg", 96, { clock: clk_clock });
  m.dontTouch(decoder_reg);
  decoder.connect(decoder_reg);
  const decoder_part = rst_n.eq(m.lit(0, 1));
  m.at(source, 114, () => decoder_reg.connect(m.mux(decoder_part, m.lit(0, 96), decoder_next)));

  const clk_clock_1 = clk.asClock();
  const decoder_count_reg = m.reg("decoder_count_reg", 4, { clock: clk_clock_1 });
  m.dontTouch(decoder_count_reg);
  decoder_count.connect(decoder_count_reg);
  const decoder_count_part = m.mux(dec_reset, m.lit(0, 4), after_consume_count.add(accepted).resize(4));
  m.at(source, 119, () => decoder_count_reg.connect(m.mux(decoder_part, m.lit(0, 4), decoder_count_part)));
}));
