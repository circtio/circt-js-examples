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
// ao486/pipeline/write_debug.v:29 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "ao486/pipeline/write_debug.v";
export default defineModule("write_debug", m => m.at(source, 29, () => {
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
  const rflag_to_reg = m.input("rflag_to_reg", 1);
  const tflag_to_reg = m.input("tflag_to_reg", 1);
  const wr_eip = m.input("wr_eip", 32);
  const cs_base = m.input("cs_base", 32);
  const cs_limit = m.input("cs_limit", 32);
  const write_address = m.input("write_address", 32);
  const write_length = m.input("write_length", 3);
  const write_for_wr_ready = m.input("write_for_wr_ready", 1);
  const w_load = m.input("w_load", 1);
  const wr_finished = m.input("wr_finished", 1);
  const wr_inhibit_interrupts_and_debug = m.input("wr_inhibit_interrupts_and_debug", 1);
  const wr_debug_task_trigger = m.input("wr_debug_task_trigger", 1);
  const wr_debug_trap_clear = m.input("wr_debug_trap_clear", 1);
  const wr_string_in_progress = m.input("wr_string_in_progress", 1);
  const exe_debug_read = m.input("exe_debug_read", 4);
  const wr_debug_prepare = m.output("wr_debug_prepare", 1);
  const wr_debug_code_reg = m.output("wr_debug_code_reg", 4);
  const wr_debug_write_reg = m.output("wr_debug_write_reg", 4);
  const wr_debug_read_reg = m.output("wr_debug_read_reg", 4);
  const wr_debug_step_reg = m.output("wr_debug_step_reg", 1);
  const wr_debug_task_reg = m.output("wr_debug_task_reg", 1);

  const wr_debug_breakpoints_disabled = m.wire("wr_debug_breakpoints_disabled", 1);
  const wr_debug_read_active = m.wire("wr_debug_read_active", 1);
  const wr_debug_read_current = m.wire("wr_debug_read_current", 4);
  const wr_debug_linear_last = m.wire("wr_debug_linear_last", 32);
  const wr_debug_b0_write_trigger = m.wire("wr_debug_b0_write_trigger", 1);
  const wr_debug_b1_write_trigger = m.wire("wr_debug_b1_write_trigger", 1);
  const wr_debug_b2_write_trigger = m.wire("wr_debug_b2_write_trigger", 1);
  const wr_debug_b3_write_trigger = m.wire("wr_debug_b3_write_trigger", 1);
  const wr_debug_linear_last_reg = m.wire("wr_debug_linear_last_reg", 32);
  const write_address_last = m.wire("write_address_last", 32);
  const wr_debug_write = m.wire("wr_debug_write", 4);
  const wr_debug_write_active = m.wire("wr_debug_write_active", 1);
  const wr_debug_write_current = m.wire("wr_debug_write_current", 4);
  const wr_debug_code_trigger = m.wire("wr_debug_code_trigger", 1);
  const wr_debug_b0_code_trigger = m.wire("wr_debug_b0_code_trigger", 1);
  const wr_debug_b1_code_trigger = m.wire("wr_debug_b1_code_trigger", 1);
  const wr_debug_b2_code_trigger = m.wire("wr_debug_b2_code_trigger", 1);
  const wr_debug_b3_code_trigger = m.wire("wr_debug_b3_code_trigger", 1);
  const wr_debug_code_active = m.wire("wr_debug_code_active", 1);
  const wr_debug_code = m.wire("wr_debug_code", 4);
  const wr_code_linear = m.wire("wr_code_linear", 32);
  const wr_debug_step = m.wire("wr_debug_step", 1);
  const _unused_ok = m.wire("_unused_ok", 1);

  m.at(source, 84, () => wr_debug_breakpoints_disabled.connect(dr7.bits(7, 0).eq(m.lit(0, 8))));
  m.at(source, 93, () => wr_debug_read_current.connect(m.mux(wr_debug_breakpoints_disabled, m.lit(0, 4), exe_debug_read)));
  const wr_debug_read_active_part = dr7.bits(1, 0).neq(m.lit(0, 2));
  const wr_debug_read_active_part_1 = dr7.bits(3, 2).neq(m.lit(0, 2));
  const wr_debug_read_active_part_2 = dr7.bits(5, 4).neq(m.lit(0, 2));
  const wr_debug_read_active_part_3 = dr7.bits(7, 6).neq(m.lit(0, 2));
  const wr_debug_read_active_part_4 = wr_debug_read_reg.bits(3).and(wr_debug_read_active_part_3).or(wr_debug_read_reg.bits(2).and(wr_debug_read_active_part_2));
  const wr_debug_read_active_part_5 = wr_debug_read_active_part_4.or(wr_debug_read_reg.bits(1).and(wr_debug_read_active_part_1));
  m.at(source, 107, () => wr_debug_read_active.connect(wr_debug_read_active_part_5.or(wr_debug_read_reg.bits(0).and(wr_debug_read_active_part))));
  m.at(source, 122, () => wr_debug_linear_last.connect(write_address.add(m.cat(m.lit(0, 29), write_length)).resize(32).sub(m.lit(1, 32)).resize(32)));
  const wr_debug_write_current_part = m.cat(
    wr_debug_b3_write_trigger, wr_debug_b2_write_trigger, wr_debug_b1_write_trigger,
    wr_debug_b0_write_trigger
  );
  m.at(source, 170, () => wr_debug_write_current.connect(m.mux(wr_debug_breakpoints_disabled, m.lit(0, 4), wr_debug_write_current_part)));
  m.at(source, 184, () => wr_debug_write.connect(wr_debug_write_current.or(wr_debug_write_reg)));
  const wr_debug_write_active_part = wr_debug_write.bits(3).and(wr_debug_read_active_part_3).or(wr_debug_write.bits(2).and(wr_debug_read_active_part_2));
  const wr_debug_write_active_part_1 = wr_debug_write_active_part.or(wr_debug_write.bits(1).and(wr_debug_read_active_part_1));
  m.at(source, 186, () => wr_debug_write_active.connect(wr_debug_write_active_part_1.or(wr_debug_write.bits(0).and(wr_debug_read_active_part))));
  m.at(source, 203, () => wr_code_linear.connect(cs_base.add(wr_eip).resize(32)));
  const wr_debug_code_trigger_part = wr_finished.and(wr_eip.leq(cs_limit)).and(rflag_to_reg.eq(m.lit(0, 1)));
  const wr_debug_code_trigger_part_1 = wr_debug_code_trigger_part.and(wr_debug_breakpoints_disabled.not());
  m.at(source, 205, () => wr_debug_code_trigger.connect(wr_debug_code_trigger_part_1.and(wr_string_in_progress.not())));
  const wr_debug_b0_code_trigger_part = wr_code_linear.bits(2, 0);
  const wr_debug_b0_code_trigger_part_1 = wr_code_linear.bits(31, 3);
  const wr_debug_b0_code_trigger_part_2 = m.cat(wr_debug_b0_code_trigger_part_1, wr_debug_b0_code_trigger_part.and(debug_len0));
  const wr_debug_b0_code_trigger_part_3 = dr0.bits(2, 0);
  const wr_debug_b0_code_trigger_part_4 = dr0.bits(31, 3);
  const wr_debug_b0_code_trigger_part_5 = m.cat(wr_debug_b0_code_trigger_part_4, wr_debug_b0_code_trigger_part_3.and(debug_len0));
  const wr_debug_b0_code_trigger_part_6 = wr_debug_b0_code_trigger_part_5.eq(wr_debug_b0_code_trigger_part_2);
  m.at(source, 208, () => wr_debug_b0_code_trigger.connect(wr_debug_code_trigger.and(dr7.bits(17, 16).eq(m.lit(0, 2))).and(wr_debug_b0_code_trigger_part_6)));
  const wr_debug_b1_code_trigger_part = m.cat(wr_debug_b0_code_trigger_part_1, wr_debug_b0_code_trigger_part.and(debug_len1));
  const wr_debug_b1_code_trigger_part_1 = dr1.bits(2, 0);
  const wr_debug_b1_code_trigger_part_2 = dr1.bits(31, 3);
  const wr_debug_b1_code_trigger_part_3 = m.cat(wr_debug_b1_code_trigger_part_2, wr_debug_b1_code_trigger_part_1.and(debug_len1));
  const wr_debug_b1_code_trigger_part_4 = wr_debug_b1_code_trigger_part_3.eq(wr_debug_b1_code_trigger_part);
  m.at(source, 211, () => wr_debug_b1_code_trigger.connect(wr_debug_code_trigger.and(dr7.bits(21, 20).eq(m.lit(0, 2))).and(wr_debug_b1_code_trigger_part_4)));
  const wr_debug_b2_code_trigger_part = m.cat(wr_debug_b0_code_trigger_part_1, wr_debug_b0_code_trigger_part.and(debug_len2));
  const wr_debug_b2_code_trigger_part_1 = dr2.bits(2, 0);
  const wr_debug_b2_code_trigger_part_2 = dr2.bits(31, 3);
  const wr_debug_b2_code_trigger_part_3 = m.cat(wr_debug_b2_code_trigger_part_2, wr_debug_b2_code_trigger_part_1.and(debug_len2));
  const wr_debug_b2_code_trigger_part_4 = wr_debug_b2_code_trigger_part_3.eq(wr_debug_b2_code_trigger_part);
  m.at(source, 214, () => wr_debug_b2_code_trigger.connect(wr_debug_code_trigger.and(dr7.bits(25, 24).eq(m.lit(0, 2))).and(wr_debug_b2_code_trigger_part_4)));
  const wr_debug_b3_code_trigger_part = m.cat(wr_debug_b0_code_trigger_part_1, wr_debug_b0_code_trigger_part.and(debug_len3));
  const wr_debug_b3_code_trigger_part_1 = dr3.bits(2, 0);
  const wr_debug_b3_code_trigger_part_2 = dr3.bits(31, 3);
  const wr_debug_b3_code_trigger_part_3 = m.cat(wr_debug_b3_code_trigger_part_2, wr_debug_b3_code_trigger_part_1.and(debug_len3));
  const wr_debug_b3_code_trigger_part_4 = wr_debug_b3_code_trigger_part_3.eq(wr_debug_b3_code_trigger_part);
  m.at(source, 217, () => wr_debug_b3_code_trigger.connect(wr_debug_code_trigger.and(dr7.bits(29, 28).eq(m.lit(0, 2))).and(wr_debug_b3_code_trigger_part_4)));
  const wr_debug_code_active_part = wr_debug_b3_code_trigger.and(wr_debug_read_active_part_3).or(wr_debug_b2_code_trigger.and(wr_debug_read_active_part_2));
  const wr_debug_code_active_part_1 = wr_debug_code_active_part.or(wr_debug_b1_code_trigger.and(wr_debug_read_active_part_1));
  m.at(source, 220, () => wr_debug_code_active.connect(wr_debug_code_active_part_1.or(wr_debug_b0_code_trigger.and(wr_debug_read_active_part))));
  const wr_debug_code_part = m.cat(
    wr_debug_b3_code_trigger, wr_debug_b2_code_trigger, wr_debug_b1_code_trigger,
    wr_debug_b0_code_trigger
  );
  m.at(source, 224, () => wr_debug_code.connect(m.mux(wr_debug_code_active, wr_debug_code_part, m.lit(0, 4))));
  const wr_debug_prepare_part = wr_debug_task_trigger.or(wr_debug_step).or(wr_debug_code_active);
  const wr_debug_prepare_part_1 = wr_debug_prepare_part.or(wr_debug_read_active).or(wr_debug_write_active);
  const wr_debug_prepare_part_2 = wr_inhibit_interrupts_and_debug.not();
  m.at(source, 256, () => wr_debug_prepare.connect(wr_finished.and(wr_debug_prepare_part_2).and(wr_debug_prepare_part_1)));
  const _unused_ok_part = m.cat(
    m.lit(0, 1), dr7.bits(31, 30), dr7.bits(27, 26), dr7.bits(23, 22), dr7.bits(19, 18),
    dr7.bits(15, 8), m.lit(0, 1)
  );
  m.at(source, 264, () => _unused_ok.connect(_unused_ok_part.andR()));

  const clk_clock = clk.asClock();
  const wr_debug_read_reg_reg = m.reg("wr_debug_read_reg_reg", 4, { clock: clk_clock });
  m.dontTouch(wr_debug_read_reg_reg);
  wr_debug_read_reg.connect(wr_debug_read_reg_reg);
  const wr_debug_read_reg_part = m.mux(w_load, wr_debug_read_reg.or(wr_debug_read_current), wr_debug_read_reg);
  const wr_debug_read_reg_part_1 = w_load.not();
  const wr_debug_read_reg_part_2 = wr_finished.and(wr_debug_read_reg_part_1);
  const wr_debug_read_reg_part_3 = m.mux(wr_debug_read_reg_part_2, m.lit(0, 4), wr_debug_read_reg_part);
  const wr_debug_read_reg_part_4 = wr_finished.and(w_load);
  const wr_debug_read_reg_part_5 = m.mux(wr_debug_read_reg_part_4, wr_debug_read_current, wr_debug_read_reg_part_3);
  const wr_debug_read_reg_part_6 = m.mux(wr_debug_trap_clear, m.lit(0, 4), wr_debug_read_reg_part_5);
  const wr_debug_read_reg_part_7 = wr_inhibit_interrupts_and_debug.or(wr_debug_prepare);
  const wr_debug_read_reg_part_8 = m.mux(wr_debug_read_reg_part_7, wr_debug_read_reg, wr_debug_read_reg_part_6);
  const wr_debug_read_reg_part_9 = rst_n.eq(m.lit(0, 1));
  m.at(source, 95, () => wr_debug_read_reg_reg.connect(m.mux(wr_debug_read_reg_part_9, m.lit(0, 4), wr_debug_read_reg_part_8)));

  const clk_clock_1 = clk.asClock();
  const wr_debug_linear_last_reg_reg = m.reg("wr_debug_linear_last_reg_reg", 32, { clock: clk_clock_1 });
  m.dontTouch(wr_debug_linear_last_reg_reg);
  wr_debug_linear_last_reg.connect(wr_debug_linear_last_reg_reg);
  m.at(source, 126, () => wr_debug_linear_last_reg_reg.connect(m.mux(wr_debug_read_reg_part_9, m.lit(0, 32), wr_debug_linear_last)));

  const clk_clock_2 = clk.asClock();
  const write_address_last_reg = m.reg("write_address_last_reg", 32, { clock: clk_clock_2 });
  m.dontTouch(write_address_last_reg);
  write_address_last.connect(write_address_last_reg);
  m.at(source, 131, () => write_address_last_reg.connect(m.mux(wr_debug_read_reg_part_9, m.lit(0, 32), write_address)));

  const clk_clock_3 = clk.asClock();
  const wr_debug_b0_write_trigger_reg = m.reg("wr_debug_b0_write_trigger_reg", 1, { clock: clk_clock_3 });
  m.dontTouch(wr_debug_b0_write_trigger_reg);
  wr_debug_b0_write_trigger.connect(wr_debug_b0_write_trigger_reg);
  const wr_debug_b0_write_trigger_part = m.cat(
    wr_debug_b0_code_trigger_part_4, wr_debug_b0_code_trigger_part_3.or(debug_len0.not())
  );
  const wr_debug_b0_write_trigger_part_1 = write_for_wr_ready.and(dr7.bits(16).eq(m.lit(1, 1))).and(write_address_last.leq(wr_debug_b0_write_trigger_part));
  const wr_debug_b0_write_trigger_part_2 = wr_debug_b0_write_trigger_part_1.and(wr_debug_linear_last_reg.geq(wr_debug_b0_code_trigger_part_5));
  m.at(source, 136, () => wr_debug_b0_write_trigger_reg.connect(m.mux(wr_debug_read_reg_part_9, m.lit(0, 1), wr_debug_b0_write_trigger_part_2)));

  const clk_clock_4 = clk.asClock();
  const wr_debug_b1_write_trigger_reg = m.reg("wr_debug_b1_write_trigger_reg", 1, { clock: clk_clock_4 });
  m.dontTouch(wr_debug_b1_write_trigger_reg);
  wr_debug_b1_write_trigger.connect(wr_debug_b1_write_trigger_reg);
  const wr_debug_b1_write_trigger_part = m.cat(
    wr_debug_b1_code_trigger_part_2, wr_debug_b1_code_trigger_part_1.or(debug_len1.not())
  );
  const wr_debug_b1_write_trigger_part_1 = write_for_wr_ready.and(dr7.bits(20).eq(m.lit(1, 1))).and(write_address_last.leq(wr_debug_b1_write_trigger_part));
  const wr_debug_b1_write_trigger_part_2 = wr_debug_b1_write_trigger_part_1.and(wr_debug_linear_last_reg.geq(wr_debug_b1_code_trigger_part_3));
  m.at(source, 143, () => wr_debug_b1_write_trigger_reg.connect(m.mux(wr_debug_read_reg_part_9, m.lit(0, 1), wr_debug_b1_write_trigger_part_2)));

  const clk_clock_5 = clk.asClock();
  const wr_debug_b2_write_trigger_reg = m.reg("wr_debug_b2_write_trigger_reg", 1, { clock: clk_clock_5 });
  m.dontTouch(wr_debug_b2_write_trigger_reg);
  wr_debug_b2_write_trigger.connect(wr_debug_b2_write_trigger_reg);
  const wr_debug_b2_write_trigger_part = m.cat(
    wr_debug_b2_code_trigger_part_2, wr_debug_b2_code_trigger_part_1.or(debug_len2.not())
  );
  const wr_debug_b2_write_trigger_part_1 = write_for_wr_ready.and(dr7.bits(24).eq(m.lit(1, 1))).and(write_address_last.leq(wr_debug_b2_write_trigger_part));
  const wr_debug_b2_write_trigger_part_2 = wr_debug_b2_write_trigger_part_1.and(wr_debug_linear_last_reg.geq(wr_debug_b2_code_trigger_part_3));
  m.at(source, 150, () => wr_debug_b2_write_trigger_reg.connect(m.mux(wr_debug_read_reg_part_9, m.lit(0, 1), wr_debug_b2_write_trigger_part_2)));

  const clk_clock_6 = clk.asClock();
  const wr_debug_b3_write_trigger_reg = m.reg("wr_debug_b3_write_trigger_reg", 1, { clock: clk_clock_6 });
  m.dontTouch(wr_debug_b3_write_trigger_reg);
  wr_debug_b3_write_trigger.connect(wr_debug_b3_write_trigger_reg);
  const wr_debug_b3_write_trigger_part = m.cat(
    wr_debug_b3_code_trigger_part_2, wr_debug_b3_code_trigger_part_1.or(debug_len3.not())
  );
  const wr_debug_b3_write_trigger_part_1 = write_for_wr_ready.and(dr7.bits(28).eq(m.lit(1, 1))).and(write_address_last.leq(wr_debug_b3_write_trigger_part));
  const wr_debug_b3_write_trigger_part_2 = wr_debug_b3_write_trigger_part_1.and(wr_debug_linear_last_reg.geq(wr_debug_b3_code_trigger_part_3));
  m.at(source, 157, () => wr_debug_b3_write_trigger_reg.connect(m.mux(wr_debug_read_reg_part_9, m.lit(0, 1), wr_debug_b3_write_trigger_part_2)));

  const clk_clock_7 = clk.asClock();
  const wr_debug_write_reg_reg = m.reg("wr_debug_write_reg_reg", 4, { clock: clk_clock_7 });
  m.dontTouch(wr_debug_write_reg_reg);
  wr_debug_write_reg.connect(wr_debug_write_reg_reg);
  const wr_debug_write_reg_part = write_for_wr_ready.or(wr_debug_prepare);
  const wr_debug_write_reg_part_1 = m.mux(wr_debug_write_reg_part, wr_debug_write, m.mux(wr_finished, m.lit(0, 4), wr_debug_write_reg));
  const wr_debug_write_reg_part_2 = m.mux(wr_debug_trap_clear, m.lit(0, 4), wr_debug_write_reg_part_1);
  const wr_debug_write_reg_part_3 = m.mux(wr_inhibit_interrupts_and_debug, wr_debug_write_reg, wr_debug_write_reg_part_2);
  m.at(source, 174, () => wr_debug_write_reg_reg.connect(m.mux(wr_debug_read_reg_part_9, m.lit(0, 4), wr_debug_write_reg_part_3)));

  const clk_clock_8 = clk.asClock();
  const wr_debug_code_reg_reg = m.reg("wr_debug_code_reg_reg", 4, { clock: clk_clock_8 });
  m.dontTouch(wr_debug_code_reg_reg);
  wr_debug_code_reg.connect(wr_debug_code_reg_reg);
  m.at(source, 227, () => wr_debug_code_reg_reg.connect(m.mux(wr_debug_read_reg_part_9, m.lit(0, 4), m.mux(wr_debug_prepare, wr_debug_code, wr_debug_code_reg))));

  const clk_clock_9 = clk.asClock();
  const wr_debug_step_reg_reg = m.reg("wr_debug_step_reg_reg", 1, { clock: clk_clock_9 });
  m.dontTouch(wr_debug_step_reg_reg);
  wr_debug_step_reg.connect(wr_debug_step_reg_reg);
  m.at(source, 236, () => wr_debug_step_reg_reg.connect(m.mux(wr_debug_read_reg_part_9, m.lit(0, 1), m.mux(wr_debug_prepare, wr_debug_step, wr_debug_step_reg))));

  const clk_clock_10 = clk.asClock();
  const wr_debug_step_reg_1 = m.reg("wr_debug_step_reg_1", 1, { clock: clk_clock_10 });
  m.dontTouch(wr_debug_step_reg_1);
  wr_debug_step.connect(wr_debug_step_reg_1);
  const wr_debug_step_part = m.mux(wr_debug_trap_clear, m.lit(0, 1), m.mux(wr_finished, tflag_to_reg, wr_debug_step));
  m.at(source, 241, () => wr_debug_step_reg_1.connect(m.mux(wr_debug_read_reg_part_9, m.lit(0, 1), wr_debug_step_part)));

  const clk_clock_11 = clk.asClock();
  const wr_debug_task_reg_reg = m.reg("wr_debug_task_reg_reg", 1, { clock: clk_clock_11 });
  m.dontTouch(wr_debug_task_reg_reg);
  wr_debug_task_reg.connect(wr_debug_task_reg_reg);
  const wr_debug_task_reg_part = m.mux(wr_debug_prepare, wr_debug_task_trigger, wr_debug_task_reg);
  m.at(source, 249, () => wr_debug_task_reg_reg.connect(m.mux(wr_debug_read_reg_part_9, m.lit(0, 1), wr_debug_task_reg_part)));
}));
