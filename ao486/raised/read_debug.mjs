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
// ao486/pipeline/read_debug.v:29 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "ao486/pipeline/read_debug.v";
export default defineModule("read_debug", m => m.at(source, 29, () => {
  const clk = m.input("clk", 1);
  const rst_n = m.input("rst_n", 1);
  const dr0 = m.input("dr0", 32);
  const dr1 = m.input("dr1", 32);
  const dr2 = m.input("dr2", 32);
  const dr3 = m.input("dr3", 32);
  const dr7 = m.input("dr7", 32);
  const debug_len0 = m.input("debug_len0", 3);
  const debug_len1 = m.input("debug_len1", 3);
  const debug_len2 = m.input("debug_len2", 3);
  const debug_len3 = m.input("debug_len3", 3);
  const rd_ready = m.input("rd_ready", 1);
  const read_do = m.input("read_do", 1);
  const read_address = m.input("read_address", 32);
  const read_length = m.input("read_length", 4);
  const rd_debug_read = m.output("rd_debug_read", 4);

  const rd_debug_trigger = m.wire("rd_debug_trigger", 1);
  const rd_debug_linear = m.wire("rd_debug_linear", 32);
  const rd_debug_length = m.wire("rd_debug_length", 4);
  const rd_debug_linear_last = m.wire("rd_debug_linear_last", 32);
  const rd_debug_b0_trigger = m.wire("rd_debug_b0_trigger", 1);
  const rd_debug_b1_trigger = m.wire("rd_debug_b1_trigger", 1);
  const rd_debug_b2_trigger = m.wire("rd_debug_b2_trigger", 1);
  const rd_debug_b3_trigger = m.wire("rd_debug_b3_trigger", 1);
  const rd_debug_b0_reg = m.wire("rd_debug_b0_reg", 1);
  const rd_debug_b1_reg = m.wire("rd_debug_b1_reg", 1);
  const rd_debug_b2_reg = m.wire("rd_debug_b2_reg", 1);
  const rd_debug_b3_reg = m.wire("rd_debug_b3_reg", 1);
  const _unused_ok = m.wire("_unused_ok", 1);

  const rd_debug_linear_last_part = rd_debug_linear.add(m.cat(m.lit(0, 28), rd_debug_length)).resize(32);
  m.at(source, 80, () => rd_debug_linear_last.connect(rd_debug_linear_last_part.sub(m.lit(1, 32)).resize(32)));
  m.at(source, 82, () => rd_debug_read.connect(m.cat(
    rd_debug_b3_trigger.or(rd_debug_b3_reg), rd_debug_b2_trigger.or(rd_debug_b2_reg),
    rd_debug_b1_trigger.or(rd_debug_b1_reg), rd_debug_b0_trigger.or(rd_debug_b0_reg)
  )));
  const rd_debug_b0_trigger_part = dr0.bits(2, 0);
  const rd_debug_b0_trigger_part_1 = dr0.bits(31, 3);
  const rd_debug_b0_trigger_part_2 = m.cat(rd_debug_b0_trigger_part_1, rd_debug_b0_trigger_part.and(debug_len0));
  const rd_debug_b0_trigger_part_3 = m.cat(rd_debug_b0_trigger_part_1, rd_debug_b0_trigger_part.or(debug_len0.not()));
  const rd_debug_b0_trigger_part_4 = rd_debug_trigger.and(dr7.bits(17, 16).eq(m.lit(3, 2))).and(rd_debug_linear.leq(rd_debug_b0_trigger_part_3));
  m.at(source, 87, () => rd_debug_b0_trigger.connect(rd_debug_b0_trigger_part_4.and(rd_debug_linear_last.geq(rd_debug_b0_trigger_part_2))));
  const rd_debug_b1_trigger_part = dr1.bits(2, 0);
  const rd_debug_b1_trigger_part_1 = dr1.bits(31, 3);
  const rd_debug_b1_trigger_part_2 = m.cat(rd_debug_b1_trigger_part_1, rd_debug_b1_trigger_part.and(debug_len1));
  const rd_debug_b1_trigger_part_3 = m.cat(rd_debug_b1_trigger_part_1, rd_debug_b1_trigger_part.or(debug_len1.not()));
  const rd_debug_b1_trigger_part_4 = rd_debug_trigger.and(dr7.bits(21, 20).eq(m.lit(3, 2))).and(rd_debug_linear.leq(rd_debug_b1_trigger_part_3));
  m.at(source, 99, () => rd_debug_b1_trigger.connect(rd_debug_b1_trigger_part_4.and(rd_debug_linear_last.geq(rd_debug_b1_trigger_part_2))));
  const rd_debug_b2_trigger_part = dr2.bits(2, 0);
  const rd_debug_b2_trigger_part_1 = dr2.bits(31, 3);
  const rd_debug_b2_trigger_part_2 = m.cat(rd_debug_b2_trigger_part_1, rd_debug_b2_trigger_part.and(debug_len2));
  const rd_debug_b2_trigger_part_3 = m.cat(rd_debug_b2_trigger_part_1, rd_debug_b2_trigger_part.or(debug_len2.not()));
  const rd_debug_b2_trigger_part_4 = rd_debug_trigger.and(dr7.bits(25, 24).eq(m.lit(3, 2))).and(rd_debug_linear.leq(rd_debug_b2_trigger_part_3));
  m.at(source, 111, () => rd_debug_b2_trigger.connect(rd_debug_b2_trigger_part_4.and(rd_debug_linear_last.geq(rd_debug_b2_trigger_part_2))));
  const rd_debug_b3_trigger_part = dr3.bits(2, 0);
  const rd_debug_b3_trigger_part_1 = dr3.bits(31, 3);
  const rd_debug_b3_trigger_part_2 = m.cat(rd_debug_b3_trigger_part_1, rd_debug_b3_trigger_part.and(debug_len3));
  const rd_debug_b3_trigger_part_3 = m.cat(rd_debug_b3_trigger_part_1, rd_debug_b3_trigger_part.or(debug_len3.not()));
  const rd_debug_b3_trigger_part_4 = rd_debug_trigger.and(dr7.bits(29, 28).eq(m.lit(3, 2))).and(rd_debug_linear.leq(rd_debug_b3_trigger_part_3));
  m.at(source, 123, () => rd_debug_b3_trigger.connect(rd_debug_b3_trigger_part_4.and(rd_debug_linear_last.geq(rd_debug_b3_trigger_part_2))));
  const _unused_ok_part = m.cat(
    m.lit(0, 1), dr7.bits(31, 30), dr7.bits(27, 26), dr7.bits(23, 22), dr7.bits(19, 18),
    dr7.bits(15, 0), m.lit(0, 1)
  );
  m.at(source, 137, () => _unused_ok.connect(_unused_ok_part.andR()));

  const clk_clock = clk.asClock();
  const rd_debug_trigger_reg = m.reg("rd_debug_trigger_reg", 1, { clock: clk_clock });
  m.dontTouch(rd_debug_trigger_reg);
  rd_debug_trigger.connect(rd_debug_trigger_reg);
  m.at(source, 76, () => rd_debug_trigger_reg.connect(read_do));

  const clk_clock_1 = clk.asClock();
  const rd_debug_linear_reg = m.reg("rd_debug_linear_reg", 32, { clock: clk_clock_1 });
  m.dontTouch(rd_debug_linear_reg);
  rd_debug_linear.connect(rd_debug_linear_reg);
  m.at(source, 77, () => rd_debug_linear_reg.connect(read_address));

  const clk_clock_2 = clk.asClock();
  const rd_debug_length_reg = m.reg("rd_debug_length_reg", 4, { clock: clk_clock_2 });
  m.dontTouch(rd_debug_length_reg);
  rd_debug_length.connect(rd_debug_length_reg);
  m.at(source, 78, () => rd_debug_length_reg.connect(read_length));

  const clk_clock_3 = clk.asClock();
  const rd_debug_b0_reg_reg = m.reg("rd_debug_b0_reg_reg", 1, { clock: clk_clock_3 });
  m.dontTouch(rd_debug_b0_reg_reg);
  rd_debug_b0_reg.connect(rd_debug_b0_reg_reg);
  const rd_debug_b0_reg_part = m.mux(rd_ready, m.lit(0, 1), m.mux(rd_debug_b0_trigger, m.lit(1, 1), rd_debug_b0_reg));
  const rd_debug_b0_reg_part_1 = rst_n.eq(m.lit(0, 1));
  m.at(source, 92, () => rd_debug_b0_reg_reg.connect(m.mux(rd_debug_b0_reg_part_1, m.lit(0, 1), rd_debug_b0_reg_part)));

  const clk_clock_4 = clk.asClock();
  const rd_debug_b1_reg_reg = m.reg("rd_debug_b1_reg_reg", 1, { clock: clk_clock_4 });
  m.dontTouch(rd_debug_b1_reg_reg);
  rd_debug_b1_reg.connect(rd_debug_b1_reg_reg);
  const rd_debug_b1_reg_part = m.mux(rd_ready, m.lit(0, 1), m.mux(rd_debug_b1_trigger, m.lit(1, 1), rd_debug_b1_reg));
  m.at(source, 104, () => rd_debug_b1_reg_reg.connect(m.mux(rd_debug_b0_reg_part_1, m.lit(0, 1), rd_debug_b1_reg_part)));

  const clk_clock_5 = clk.asClock();
  const rd_debug_b2_reg_reg = m.reg("rd_debug_b2_reg_reg", 1, { clock: clk_clock_5 });
  m.dontTouch(rd_debug_b2_reg_reg);
  rd_debug_b2_reg.connect(rd_debug_b2_reg_reg);
  const rd_debug_b2_reg_part = m.mux(rd_ready, m.lit(0, 1), m.mux(rd_debug_b2_trigger, m.lit(1, 1), rd_debug_b2_reg));
  m.at(source, 116, () => rd_debug_b2_reg_reg.connect(m.mux(rd_debug_b0_reg_part_1, m.lit(0, 1), rd_debug_b2_reg_part)));

  const clk_clock_6 = clk.asClock();
  const rd_debug_b3_reg_reg = m.reg("rd_debug_b3_reg_reg", 1, { clock: clk_clock_6 });
  m.dontTouch(rd_debug_b3_reg_reg);
  rd_debug_b3_reg.connect(rd_debug_b3_reg_reg);
  const rd_debug_b3_reg_part = m.mux(rd_ready, m.lit(0, 1), m.mux(rd_debug_b3_trigger, m.lit(1, 1), rd_debug_b3_reg));
  m.at(source, 128, () => rd_debug_b3_reg_reg.connect(m.mux(rd_debug_b0_reg_part_1, m.lit(0, 1), rd_debug_b3_reg_part)));
}));
