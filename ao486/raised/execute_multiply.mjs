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
// ao486/pipeline/execute_multiply.v:29 (fixed configuration)
import { defineModule } from '@circt/circt';
import simple_multModule from './simple_mult.mjs';

const source = "ao486/pipeline/execute_multiply.v";
export default defineModule("execute_multiply", m => m.at(source, 29, () => {
  const clk = m.input("clk", 1);
  const rst_n = m.input("rst_n", 1);
  const exe_reset = m.input("exe_reset", 1);
  const exe_cmd = m.input("exe_cmd", 7);
  const exe_is_8bit = m.input("exe_is_8bit", 1);
  const exe_operand_16bit = m.input("exe_operand_16bit", 1);
  const exe_operand_32bit = m.input("exe_operand_32bit", 1);
  const src = m.input("src", 32);
  const dst = m.input("dst", 32);
  const mult_result = m.output("mult_result", 66);
  const mult_busy = m.output("mult_busy", 1);
  const exe_mult_overflow = m.output("exe_mult_overflow", 1);

  const mult_start = m.wire("mult_start", 1);
  const mult_counter = m.wire("mult_counter", 2);
  const mult_a = m.wire("mult_a", 33);
  const mult_b = m.wire("mult_b", 33);

  const mult_inst = m.instance("mult_inst", simple_multModule, { widtha: 33, widthb: 33, widthp: 66 });
  mult_inst.field("clk").connect(clk);
  mult_inst.field("a").connect(mult_a);
  mult_inst.field("b").connect(mult_b);
  mult_result.connect(mult_inst.field("out"));

  const mult_start_part = exe_cmd.eq(m.lit(31, 7));
  const mult_start_part_1 = exe_cmd.eq(m.lit(54, 7));
  const mult_start_part_2 = mult_start_part_1.or(exe_cmd.eq(m.lit(59, 7))).or(mult_start_part);
  m.at(source, 61, () => mult_start.connect(mult_counter.eq(m.lit(0, 2)).and(mult_start_part_2)));
  m.at(source, 62, () => mult_busy.connect(mult_counter.neq(m.lit(1, 2))));
  const mult_a_part = m.cat(m.cat(...Array(17).fill(mult_start_part_1.and(src.bits(15)))), src.bits(15, 0));
  const mult_a_part_1 = m.mux(exe_operand_16bit, mult_a_part, m.cat(mult_start_part_1.and(src.bits(31)), src));
  const mult_a_part_2 = m.cat(m.cat(...Array(25).fill(mult_start_part_1.and(src.bits(7)))), src.bits(7, 0));
  m.at(source, 72, () => mult_a.connect(m.mux(exe_is_8bit, mult_a_part_2, mult_a_part_1)));
  const mult_b_part = m.cat(m.cat(...Array(17).fill(mult_start_part_1.and(dst.bits(15)))), dst.bits(15, 0));
  const mult_b_part_1 = m.mux(exe_operand_16bit, mult_b_part, m.cat(mult_start_part_1.and(dst.bits(31)), dst));
  const mult_b_part_2 = m.cat(m.cat(...Array(25).fill(mult_start_part_1.and(dst.bits(7)))), dst.bits(7, 0));
  m.at(source, 77, () => mult_b.connect(m.mux(mult_start_part, m.cat(m.lit(0, 25), dst.bits(15, 8)), m.mux(exe_is_8bit, mult_b_part_2, mult_b_part_1))));
  const exe_mult_overflow_part = m.cat(...Array(34).fill(mult_start_part_1.and(mult_result.bits(31))));
  const exe_mult_overflow_part_1 = exe_operand_32bit.and(mult_result.bits(65, 32).neq(exe_mult_overflow_part));
  const exe_mult_overflow_part_2 = m.cat(...Array(50).fill(mult_start_part_1.and(mult_result.bits(15))));
  const exe_mult_overflow_part_3 = exe_operand_16bit.and(mult_result.bits(65, 16).neq(exe_mult_overflow_part_2));
  const exe_mult_overflow_part_4 = m.cat(...Array(58).fill(mult_start_part_1.and(mult_result.bits(7))));
  const exe_mult_overflow_part_5 = exe_is_8bit.and(mult_result.bits(65, 8).neq(exe_mult_overflow_part_4));
  m.at(source, 96, () => exe_mult_overflow.connect(exe_mult_overflow_part_5.or(exe_mult_overflow_part_3).or(exe_mult_overflow_part_1)));

  const clk_clock = clk.asClock();
  const mult_counter_reg = m.reg("mult_counter_reg", 2, { clock: clk_clock });
  m.dontTouch(mult_counter_reg);
  mult_counter.connect(mult_counter_reg);
  const mult_counter_part = mult_counter.neq(m.lit(0, 2));
  const mult_counter_part_1 = m.mux(mult_counter_part, mult_counter.sub(m.lit(1, 2)).resize(2), mult_counter);
  const mult_counter_part_2 = m.mux(exe_reset, m.lit(0, 2), m.mux(mult_start, m.lit(2, 2), mult_counter_part_1));
  const mult_counter_part_3 = rst_n.eq(m.lit(0, 1));
  m.at(source, 65, () => mult_counter_reg.connect(m.mux(mult_counter_part_3, m.lit(0, 2), mult_counter_part_2)));
}));
