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
// ao486/pipeline/execute_divide.v:29 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "ao486/pipeline/execute_divide.v";
export default defineModule("execute_divide", m => m.at(source, 29, () => {
  const clk = m.input("clk", 1);
  const rst_n = m.input("rst_n", 1);
  const exe_reset = m.input("exe_reset", 1);
  const exe_ready = m.input("exe_ready", 1);
  const exe_is_8bit = m.input("exe_is_8bit", 1);
  const exe_operand_16bit = m.input("exe_operand_16bit", 1);
  const exe_operand_32bit = m.input("exe_operand_32bit", 1);
  const exe_cmd = m.input("exe_cmd", 7);
  const eax = m.input("eax", 32);
  const edx = m.input("edx", 32);
  const src = m.input("src", 32);
  const div_busy = m.output("div_busy", 1);
  const exe_div_exception = m.output("exe_div_exception", 1);
  const div_result_quotient = m.output("div_result_quotient", 32);
  const div_result_remainder = m.output("div_result_remainder", 32);

  const div_start = m.wire("div_start", 1);
  const div_working = m.wire("div_working", 1);
  const div_exception_min_int = m.wire("div_exception_min_int", 1);
  const div_exception_zero = m.wire("div_exception_zero", 1);
  const div_overflow_waiting = m.wire("div_overflow_waiting", 1);
  const div_counter = m.wire("div_counter", 6);
  const div_one_time = m.wire("div_one_time", 1);
  const div_numer = m.wire("div_numer", 65);
  const div_denom = m.wire("div_denom", 33);
  const div_denom_neg = m.wire("div_denom_neg", 33);
  const div_diff = m.wire("div_diff", 65);
  const div_dividend = m.wire("div_dividend", 64);
  const div_divisor = m.wire("div_divisor", 64);
  const div_quotient = m.wire("div_quotient", 33);
  const div_quotient_neg = m.wire("div_quotient_neg", 1);
  const div_remainder_neg = m.wire("div_remainder_neg", 1);
  const div_overflow_8bit = m.wire("div_overflow_8bit", 1);
  const div_overflow_16bit = m.wire("div_overflow_16bit", 1);
  const div_overflow_32bit = m.wire("div_overflow_32bit", 1);
  const div_overflow = m.wire("div_overflow", 1);
  const _unused_ok = m.wire("_unused_ok", 1);

  m.at(source, 90, () => exe_div_exception.connect(div_exception_zero.or(div_exception_min_int).or(div_overflow_waiting)));
  const div_start_part = exe_cmd.eq(m.lit(32, 7));
  const div_start_part_1 = exe_cmd.eq(m.lit(43, 7));
  const div_start_part_2 = div_start_part_1.or(exe_cmd.eq(m.lit(42, 7)));
  const div_start_part_3 = div_start_part_2.or(div_start_part);
  const div_start_part_4 = div_counter.eq(m.lit(0, 6));
  const div_start_part_5 = div_one_time.not();
  const div_start_part_6 = exe_div_exception.not().and(div_start_part_5).and(div_start_part_4);
  m.at(source, 92, () => div_start.connect(div_start_part_6.and(div_start_part_3)));
  const div_working_part = div_counter.gt(m.lit(1, 6));
  m.at(source, 93, () => div_working.connect(div_working_part));
  const div_busy_part = div_counter.neq(m.lit(0, 6));
  m.at(source, 94, () => div_busy.connect(div_busy_part.or(div_start_part_5)));
  const div_exception_min_int_part = exe_is_8bit.not();
  const div_exception_min_int_part_1 = div_exception_min_int_part.and(exe_operand_32bit).and(edx.eq(m.lit(0x80000000, 32)));
  const div_exception_min_int_part_2 = eax.bits(15, 0);
  const div_exception_min_int_part_3 = edx.bits(15, 0);
  const div_exception_min_int_part_4 = div_exception_min_int_part.and(exe_operand_16bit).and(div_exception_min_int_part_3.eq(m.lit(0x8000, 16)));
  const div_exception_min_int_part_5 = div_exception_min_int_part_4.and(div_exception_min_int_part_2.eq(m.lit(0, 16)));
  const div_exception_min_int_part_6 = exe_is_8bit.and(div_exception_min_int_part_2.eq(m.lit(0x8000, 16)));
  const div_exception_min_int_part_7 = div_exception_min_int_part_6.or(div_exception_min_int_part_5).or(div_exception_min_int_part_1.and(eax.eq(m.lit(0, 32))));
  m.at(source, 104, () => div_exception_min_int.connect(div_start_part_4.and(div_start_part_1).and(div_exception_min_int_part_7)));
  const div_exception_zero_part = src.bits(15, 0);
  const div_exception_zero_part_1 = src.bits(7, 0);
  const div_exception_zero_part_2 = exe_is_8bit.and(div_exception_zero_part_1.eq(m.lit(0, 8))).or(exe_operand_16bit.and(div_exception_zero_part.eq(m.lit(0, 16))));
  const div_exception_zero_part_3 = div_exception_zero_part_2.or(exe_operand_32bit.and(src.eq(m.lit(0, 32))));
  m.at(source, 109, () => div_exception_zero.connect(div_start_part_4.and(div_start_part_3).and(div_exception_zero_part_3)));
  const div_numer_part = m.cat(
    m.cat(...Array(33).fill(div_start_part_1.and(edx.bits(15)))),
    div_exception_min_int_part_3, div_exception_min_int_part_2
  );
  const div_numer_part_1 = m.mux(exe_operand_16bit, div_numer_part, m.cat(div_start_part_1.and(edx.bits(31)), edx, eax));
  const div_numer_part_2 = m.cat(
    m.cat(...Array(49).fill(div_start_part_1.and(eax.bits(15)))),
    div_exception_min_int_part_2
  );
  m.at(source, 129, () => div_numer.connect(m.mux(div_start_part, m.cat(m.lit(0, 57), eax.bits(7, 0)), m.mux(exe_is_8bit, div_numer_part_2, div_numer_part_1))));
  const div_denom_part = m.cat(
    m.cat(...Array(17).fill(div_start_part_1.and(src.bits(15)))), div_exception_zero_part
  );
  const div_denom_part_1 = m.mux(exe_operand_16bit, div_denom_part, m.cat(div_start_part_1.and(src.bits(31)), src));
  const div_denom_part_2 = m.cat(
    m.cat(...Array(25).fill(div_start_part_1.and(src.bits(7)))), div_exception_zero_part_1
  );
  m.at(source, 135, () => div_denom.connect(m.mux(exe_is_8bit, div_denom_part_2, div_denom_part_1)));
  m.at(source, 140, () => div_denom_neg.connect(m.lit(0, 33).sub(div_denom).resize(33)));
  m.at(source, 142, () => div_diff.connect(div_dividend.resize(65).sub(div_divisor.resize(65)).resize(65)));
  const div_quotient_neg_part = div_denom.bits(32);
  const div_quotient_neg_part_1 = div_numer.bits(64);
  m.at(source, 169, () => div_quotient_neg.connect(div_quotient_neg_part_1.xor(div_quotient_neg_part)));
  m.at(source, 170, () => div_remainder_neg.connect(div_quotient_neg_part_1));
  const div_overflow_8bit_part = exe_cmd.neq(m.lit(43, 7));
  const div_overflow_8bit_part_1 = div_quotient_neg.not();
  const div_overflow_8bit_part_2 = div_overflow_8bit_part_1.and(div_quotient.bits(8, 7).neq(m.lit(0, 2)));
  const div_overflow_8bit_part_3 = div_overflow_8bit_part_2.or(div_quotient_neg.and(div_quotient.bits(8, 0).gt(m.lit(128, 9))));
  m.at(source, 172, () => div_overflow_8bit.connect(div_start_part_1.and(div_overflow_8bit_part_3).or(div_overflow_8bit_part.and(div_quotient.bits(8)))));
  const div_overflow_16bit_part = div_quotient_neg.and(div_quotient.bits(16, 0).gt(m.lit(0x8000, 17)));
  const div_overflow_16bit_part_1 = div_overflow_8bit_part_1.and(div_quotient.bits(16, 15).neq(m.lit(0, 2)));
  const div_overflow_16bit_part_2 = div_start_part_1.and(div_overflow_16bit_part_1.or(div_overflow_16bit_part));
  m.at(source, 176, () => div_overflow_16bit.connect(div_overflow_16bit_part_2.or(div_overflow_8bit_part.and(div_quotient.bits(16)))));
  const div_overflow_32bit_part = div_overflow_8bit_part_1.and(div_quotient.bits(32, 31).neq(m.lit(0, 2)));
  const div_overflow_32bit_part_1 = div_overflow_32bit_part.or(div_quotient_neg.and(div_quotient.gt(m.lit(0x80000000, 33))));
  m.at(source, 180, () => div_overflow_32bit.connect(div_start_part_1.and(div_overflow_32bit_part_1).or(div_overflow_8bit_part.and(div_quotient.bits(32)))));
  const div_overflow_part = exe_is_8bit.and(div_overflow_8bit).or(exe_operand_16bit.and(div_overflow_16bit));
  m.at(source, 184, () => div_overflow.connect(div_start_part_2.and(div_overflow_part.or(exe_operand_32bit.and(div_overflow_32bit)))));
  const div_result_quotient_part = div_quotient.bits(31, 0);
  m.at(source, 189, () => div_result_quotient.connect(m.mux(div_quotient_neg, m.lit(0, 32).sub(div_result_quotient_part).resize(32), div_result_quotient_part)));
  const div_result_remainder_part = div_dividend.bits(31, 0);
  m.at(source, 190, () => div_result_remainder.connect(m.mux(div_remainder_neg, m.lit(0, 32).sub(div_result_remainder_part).resize(32), div_result_remainder_part)));
  m.at(source, 197, () => _unused_ok.connect(m.cat(m.lit(0, 1), div_denom_neg.bits(32), m.lit(0, 1)).andR()));

  const clk_clock = clk.asClock();
  const div_one_time_reg = m.reg("div_one_time_reg", 1, { clock: clk_clock });
  m.dontTouch(div_one_time_reg);
  div_one_time.connect(div_one_time_reg);
  const div_one_time_part = m.mux(exe_ready, m.lit(0, 1), m.mux(div_working_part, m.lit(1, 1), div_one_time));
  const div_one_time_part_1 = rst_n.eq(m.lit(0, 1));
  m.at(source, 97, () => div_one_time_reg.connect(m.mux(div_one_time_part_1, m.lit(0, 1), m.mux(exe_reset, m.lit(0, 1), div_one_time_part))));

  const clk_clock_1 = clk.asClock();
  const div_overflow_waiting_reg = m.reg("div_overflow_waiting_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(div_overflow_waiting_reg);
  div_overflow_waiting.connect(div_overflow_waiting_reg);
  const div_overflow_waiting_part = div_counter.eq(m.lit(1, 6)).and(div_overflow);
  const div_overflow_waiting_part_1 = m.mux(div_overflow_waiting_part, m.lit(1, 1), div_overflow_waiting);
  m.at(source, 114, () => div_overflow_waiting_reg.connect(m.mux(div_one_time_part_1, m.lit(0, 1), m.mux(exe_reset, m.lit(0, 1), div_overflow_waiting_part_1))));

  const clk_clock_2 = clk.asClock();
  const div_counter_reg = m.reg("div_counter_reg", 6, { clock: clk_clock_2 });
  m.dontTouch(div_counter_reg);
  div_counter.connect(div_counter_reg);
  const div_counter_part = m.mux(div_busy_part, div_counter.sub(m.lit(1, 6)).resize(6), div_counter);
  const div_counter_part_1 = div_start.and(exe_operand_32bit);
  const div_counter_part_2 = div_start.and(exe_operand_16bit);
  const div_counter_part_3 = m.mux(div_counter_part_2, m.lit(18, 6), m.mux(div_counter_part_1, m.lit(34, 6), div_counter_part));
  const div_counter_part_4 = div_start.and(exe_is_8bit);
  const div_counter_part_5 = m.mux(exe_reset, m.lit(0, 6), m.mux(div_counter_part_4, m.lit(10, 6), div_counter_part_3));
  m.at(source, 120, () => div_counter_reg.connect(m.mux(div_one_time_part_1, m.lit(0, 6), div_counter_part_5)));

  const clk_clock_3 = clk.asClock();
  const div_dividend_reg = m.reg("div_dividend_reg", 64, { clock: clk_clock_3 });
  m.dontTouch(div_dividend_reg);
  div_dividend.connect(div_dividend_reg);
  const div_dividend_part = div_diff.bits(64);
  const div_dividend_part_1 = div_working.and(div_dividend_part.eq(m.lit(0, 1)));
  const div_dividend_part_2 = div_numer.bits(63, 0);
  const div_dividend_part_3 = div_start.and(div_quotient_neg_part_1.eq(m.lit(1, 1)));
  const div_dividend_part_4 = m.mux(div_dividend_part_3, m.lit(0, 64).sub(div_dividend_part_2).resize(64), m.mux(div_dividend_part_1, div_diff.bits(63, 0), div_dividend));
  const div_dividend_part_5 = div_start.and(div_quotient_neg_part_1.eq(m.lit(0, 1)));
  const div_dividend_part_6 = m.mux(div_dividend_part_5, div_dividend_part_2, div_dividend_part_4);
  m.at(source, 144, () => div_dividend_reg.connect(m.mux(div_one_time_part_1, m.lit(0, 64), div_dividend_part_6)));

  const clk_clock_4 = clk.asClock();
  const div_divisor_reg = m.reg("div_divisor_reg", 64, { clock: clk_clock_4 });
  m.dontTouch(div_divisor_reg);
  div_divisor.connect(div_divisor_reg);
  const div_divisor_part = m.mux(div_working, m.cat(m.lit(0, 1), div_divisor.bits(63, 1)), div_divisor);
  const div_divisor_part_1 = div_start.and(div_quotient_neg_part.eq(m.lit(1, 1)));
  const div_divisor_part_2 = div_divisor_part_1.and(exe_operand_32bit);
  const div_divisor_part_3 = m.mux(div_divisor_part_2, m.cat(div_denom_neg.bits(31, 0), m.lit(0, 32)), div_divisor_part);
  const div_divisor_part_4 = div_start.and(div_quotient_neg_part.eq(m.lit(0, 1)));
  const div_divisor_part_5 = div_divisor_part_4.and(exe_operand_32bit);
  const div_divisor_part_6 = m.mux(div_divisor_part_5, m.cat(div_denom.bits(31, 0), m.lit(0, 32)), div_divisor_part_3);
  const div_divisor_part_7 = div_divisor_part_1.and(exe_operand_16bit);
  const div_divisor_part_8 = m.mux(div_divisor_part_7, m.cat(m.lit(0, 32), div_denom_neg.bits(15, 0), m.lit(0, 16)), div_divisor_part_6);
  const div_divisor_part_9 = div_divisor_part_4.and(exe_operand_16bit);
  const div_divisor_part_10 = m.mux(div_divisor_part_9, m.cat(m.lit(0, 32), div_denom.bits(15, 0), m.lit(0, 16)), div_divisor_part_8);
  const div_divisor_part_11 = div_divisor_part_1.and(exe_is_8bit);
  const div_divisor_part_12 = m.mux(div_divisor_part_11, m.cat(m.lit(0, 48), div_denom_neg.bits(7, 0), m.lit(0, 8)), div_divisor_part_10);
  const div_divisor_part_13 = div_divisor_part_4.and(exe_is_8bit);
  const div_divisor_part_14 = m.mux(div_divisor_part_13, m.cat(m.lit(0, 48), div_denom.bits(7, 0), m.lit(0, 8)), div_divisor_part_12);
  m.at(source, 151, () => div_divisor_reg.connect(m.mux(div_one_time_part_1, m.lit(0, 64), div_divisor_part_14)));

  const clk_clock_5 = clk.asClock();
  const div_quotient_reg = m.reg("div_quotient_reg", 33, { clock: clk_clock_5 });
  m.dontTouch(div_quotient_reg);
  div_quotient.connect(div_quotient_reg);
  const div_quotient_part = div_working.and(div_dividend_part.eq(m.lit(1, 1)));
  const div_quotient_part_1 = m.mux(div_quotient_part, m.cat(div_result_quotient_part, m.lit(0, 1)), div_quotient);
  const div_quotient_part_2 = m.mux(div_dividend_part_1, m.cat(div_result_quotient_part, m.lit(1, 1)), div_quotient_part_1);
  m.at(source, 162, () => div_quotient_reg.connect(m.mux(div_one_time_part_1, m.lit(0, 33), m.mux(div_start, m.lit(0, 33), div_quotient_part_2))));
}));
