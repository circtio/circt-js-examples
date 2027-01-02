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
// ao486/memory/memory_read.v:31 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "ao486/memory/memory_read.v";
export default defineModule("memory_read", m => m.at(source, 31, () => {
  const STATE_IDLE = 0;
  const STATE_SECOND = 3;
  const STATE_WAIT = 1;
  const STATE_FIRST = 2;

  const clk = m.input("clk", 1);
  const rst_n = m.input("rst_n", 1);
  const rd_reset = m.input("rd_reset", 1);
  const read_do = m.input("read_do", 1);
  const read_done = m.output("read_done", 1);
  const read_page_fault = m.output("read_page_fault", 1);
  const read_ac_fault = m.output("read_ac_fault", 1);
  const read_cpl = m.input("read_cpl", 2);
  const read_address = m.input("read_address", 32);
  const read_length = m.input("read_length", 4);
  const read_lock = m.input("read_lock", 1);
  const read_rmw = m.input("read_rmw", 1);
  const read_data = m.output("read_data", 64);
  const tlbread_do = m.output("tlbread_do", 1);
  const tlbread_done = m.input("tlbread_done", 1);
  const tlbread_page_fault = m.input("tlbread_page_fault", 1);
  const tlbread_ac_fault = m.input("tlbread_ac_fault", 1);
  const tlbread_retry = m.input("tlbread_retry", 1);
  const tlbread_cpl = m.output("tlbread_cpl", 2);
  const tlbread_address = m.output("tlbread_address", 32);
  const tlbread_length = m.output("tlbread_length", 4);
  const tlbread_length_full = m.output("tlbread_length_full", 4);
  const tlbread_lock = m.output("tlbread_lock", 1);
  const tlbread_rmw = m.output("tlbread_rmw", 1);
  const tlbread_data = m.input("tlbread_data", 64);

  const state = m.wire("state", 2);
  const buffer = m.wire("buffer", 56);
  const length_2_reg = m.wire("length_2_reg", 4);
  const address_2_reg = m.wire("address_2_reg", 32);
  const reset_waiting = m.wire("reset_waiting", 1);
  const read_done_next = m.wire("read_done_next", 1);
  const read_data_next = m.wire("read_data_next", 64);
  const merged = m.wire("merged", 64);
  const left_in_line = m.wire("left_in_line", 5);
  const length_1 = m.wire("length_1", 4);
  const length_2 = m.wire("length_2", 4);
  const address_2 = m.wire("address_2", 32);
  const length_1_save = m.wire("length_1_save", 4);

  m.at(source, 98, () => left_in_line.connect(m.lit(16, 5).sub(m.cat(m.lit(0, 1), read_address.bits(3, 0))).resize(5)));
  m.at(source, 100, () => length_1.connect(m.mux(left_in_line.geq(m.cat(m.lit(0, 1), read_length)), read_length, left_in_line.bits(3, 0))));
  m.at(source, 102, () => length_2.connect(read_length.sub(length_1).resize(4)));
  m.at(source, 104, () => address_2.connect(m.cat(read_address.bits(31, 4), m.lit(0, 4)).add(m.lit(16, 32)).resize(32)));
  m.at(source, 106, () => tlbread_cpl.connect(read_cpl));
  m.at(source, 107, () => tlbread_length_full.connect(read_length));
  m.at(source, 108, () => tlbread_lock.connect(read_lock));
  m.at(source, 109, () => tlbread_rmw.connect(read_rmw));
  const merged_part = m.mux(length_1_save.eq(m.lit(6, 4)), m.cat(tlbread_data.bits(15, 0), buffer.bits(47, 0)), m.cat(tlbread_data.bits(7, 0), buffer));
  const merged_part_1 = m.mux(length_1_save.eq(m.lit(5, 4)), m.cat(tlbread_data.bits(23, 0), buffer.bits(39, 0)), merged_part);
  const merged_part_2 = m.mux(length_1_save.eq(m.lit(4, 4)), m.cat(tlbread_data.bits(31, 0), buffer.bits(31, 0)), merged_part_1);
  const merged_part_3 = m.mux(length_1_save.eq(m.lit(3, 4)), m.cat(tlbread_data.bits(39, 0), buffer.bits(23, 0)), merged_part_2);
  const merged_part_4 = m.mux(length_1_save.eq(m.lit(2, 4)), m.cat(tlbread_data.bits(47, 0), buffer.bits(15, 0)), merged_part_3);
  const merged_part_5 = tlbread_data.bits(55, 0);
  m.at(source, 116, () => merged.connect(m.mux(length_1_save.eq(m.lit(1, 4)), m.cat(merged_part_5, buffer.bits(7, 0)), merged_part_4)));
  const tlbread_address_part = state.eq(m.lit(STATE_SECOND, 2));
  m.at(source, 147, () => tlbread_address.connect(m.mux(tlbread_address_part, address_2_reg, read_address)));
  m.at(source, 148, () => tlbread_length.connect(m.mux(tlbread_address_part, length_2_reg, length_1)));
  const tlbread_do_part = state.eq(m.lit(STATE_FIRST, 2));
  const tlbread_do_part_1 = state.eq(m.lit(STATE_WAIT, 2));
  const tlbread_do_part_2 = m.mux(tlbread_do_part_1, m.lit(1, 1), m.mux(tlbread_do_part, m.lit(1, 1), tlbread_address_part));
  const tlbread_do_part_3 = read_ac_fault.not();
  const tlbread_do_part_4 = read_page_fault.not();
  const tlbread_do_part_5 = rd_reset.not();
  const tlbread_do_part_6 = read_done_next.not();
  const tlbread_do_part_7 = state.eq(m.lit(STATE_IDLE, 2));
  const tlbread_do_part_8 = tlbread_do_part_7.and(read_do).and(tlbread_do_part_6).and(tlbread_do_part_5);
  m.at(source, 150, () => tlbread_do.connect(m.mux(tlbread_do_part_8.and(tlbread_do_part_4).and(tlbread_do_part_3), m.lit(1, 1), tlbread_do_part_2)));
  const read_done_part = reset_waiting.not();
  const read_done_part_1 = tlbread_retry.and(reset_waiting);
  const read_done_part_2 = tlbread_page_fault.or(tlbread_ac_fault);
  const read_done_part_3 = read_done_part_2.or(read_done_part_1);
  const read_done_part_4 = read_done_part_3.not();
  const read_done_part_5 = tlbread_do_part_1.and(read_done_part_4).and(tlbread_done).and(tlbread_do_part_5);
  m.at(source, 158, () => read_done.connect(m.mux(read_done_part_5.and(read_done_part), m.lit(1, 1), read_done_next)));
  m.at(source, 159, () => read_data.connect(m.mux(tlbread_do_part_1, tlbread_data, read_data_next)));

  const clk_clock = clk.asClock();
  const length_1_save_reg = m.reg("length_1_save_reg", 4, { clock: clk_clock });
  m.dontTouch(length_1_save_reg);
  length_1_save.connect(length_1_save_reg);
  m.at(source, 114, () => length_1_save_reg.connect(length_1));

  const clk_clock_1 = clk.asClock();
  const reset_waiting_reg = m.reg("reset_waiting_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(reset_waiting_reg);
  reset_waiting.connect(reset_waiting_reg);
  const reset_waiting_part = rd_reset.and(state.neq(m.lit(STATE_IDLE, 2)));
  const reset_waiting_part_1 = m.mux(reset_waiting_part, m.lit(1, 1), m.mux(tlbread_do_part_7, m.lit(0, 1), reset_waiting));
  const reset_waiting_part_2 = rst_n.eq(m.lit(0, 1));
  m.at(source, 127, () => reset_waiting_reg.connect(m.mux(reset_waiting_part_2, m.lit(0, 1), reset_waiting_part_1)));

  const clk_clock_2 = clk.asClock();
  const read_page_fault_reg = m.reg("read_page_fault_reg", 1, { clock: clk_clock_2 });
  m.dontTouch(read_page_fault_reg);
  read_page_fault.connect(read_page_fault_reg);
  const read_page_fault_part = tlbread_page_fault.and(read_done_part);
  const read_page_fault_part_1 = m.mux(rd_reset, m.lit(0, 1), m.mux(read_page_fault_part, m.lit(1, 1), read_page_fault));
  m.at(source, 133, () => read_page_fault_reg.connect(m.mux(reset_waiting_part_2, m.lit(0, 1), read_page_fault_part_1)));

  const clk_clock_3 = clk.asClock();
  const read_ac_fault_reg = m.reg("read_ac_fault_reg", 1, { clock: clk_clock_3 });
  m.dontTouch(read_ac_fault_reg);
  read_ac_fault.connect(read_ac_fault_reg);
  const read_ac_fault_part = tlbread_ac_fault.and(read_done_part);
  const read_ac_fault_part_1 = m.mux(rd_reset, m.lit(0, 1), m.mux(read_ac_fault_part, m.lit(1, 1), read_ac_fault));
  m.at(source, 139, () => read_ac_fault_reg.connect(m.mux(reset_waiting_part_2, m.lit(0, 1), read_ac_fault_part_1)));

  const clk_clock_4 = clk.asClock();
  const state_reg = m.reg("state_reg", 2, { clock: clk_clock_4 });
  m.dontTouch(state_reg);
  state.connect(state_reg);
  const state_part = read_done_part_2.or(tlbread_done).or(read_done_part_1);
  const state_part_1 = m.mux(read_done_part_3, m.lit(STATE_IDLE, 2), m.mux(tlbread_done, m.lit(STATE_SECOND, 2), state));
  const state_part_2 = m.mux(tlbread_do_part, state_part_1, m.mux(state_part, m.lit(STATE_IDLE, 2), state));
  const state_part_3 = m.mux(read_done_part_3, m.lit(STATE_IDLE, 2), m.mux(tlbread_done, m.lit(STATE_IDLE, 2), state));
  const state_part_4 = length_2.eq(m.lit(0, 4));
  const state_part_5 = m.mux(state_part_4, m.lit(STATE_WAIT, 2), m.lit(STATE_FIRST, 2));
  const state_part_6 = read_do.and(tlbread_do_part_6).and(tlbread_do_part_5).and(tlbread_do_part_4);
  const state_part_7 = state_part_6.and(tlbread_do_part_3);
  const state_part_8 = m.mux(tlbread_do_part_7, m.mux(state_part_7, state_part_5, state), m.mux(tlbread_do_part_1, state_part_3, state_part_2));
  const state_part_9 = rst_n.not();
  m.at(source, 162, () => state_reg.connect(m.mux(state_part_9, m.lit(STATE_IDLE, 2), state_part_8)));
  const read_done_next_reg = m.reg("read_done_next_reg", 1, { clock: clk_clock_4 });
  m.dontTouch(read_done_next_reg);
  read_done_next.connect(read_done_next_reg);
  const read_done_next_part = tlbread_done.and(rd_reset.eq(m.lit(0, 1))).and(reset_waiting.eq(m.lit(0, 1)));
  const read_done_next_part_1 = m.mux(tlbread_do_part_1, m.lit(0, 1), m.mux(tlbread_do_part, m.lit(0, 1), read_done_next_part));
  m.at(source, 162, () => read_done_next_reg.connect(m.mux(state_part_9, read_done_next, m.mux(tlbread_do_part_7, m.lit(0, 1), read_done_next_part_1))));
  const length_2_reg_reg = m.reg("length_2_reg_reg", 4, { clock: clk_clock_4 });
  m.dontTouch(length_2_reg_reg);
  length_2_reg.connect(length_2_reg_reg);
  m.at(source, 162, () => length_2_reg_reg.connect(m.mux(state_part_9, length_2_reg, m.mux(tlbread_do_part_7, length_2, length_2_reg))));
  const address_2_reg_reg = m.reg("address_2_reg_reg", 32, { clock: clk_clock_4 });
  m.dontTouch(address_2_reg_reg);
  address_2_reg.connect(address_2_reg_reg);
  const address_2_reg_part = m.mux(tlbread_do_part_7, m.cat(address_2.bits(31, 4), m.lit(0, 4)), address_2_reg);
  m.at(source, 162, () => address_2_reg_reg.connect(m.mux(state_part_9, address_2_reg, address_2_reg_part)));
  const read_data_next_reg = m.reg("read_data_next_reg", 64, { clock: clk_clock_4 });
  m.dontTouch(read_data_next_reg);
  read_data_next.connect(read_data_next_reg);
  const read_data_next_part = m.mux(tlbread_do_part, read_data_next, m.mux(read_done_next_part, merged, read_data_next));
  const read_data_next_part_1 = m.mux(read_done_part_3, read_data_next, m.mux(tlbread_done, tlbread_data, read_data_next));
  const read_data_next_part_2 = m.mux(tlbread_do_part_1, read_data_next_part_1, read_data_next_part);
  m.at(source, 162, () => read_data_next_reg.connect(m.mux(state_part_9, read_data_next, m.mux(tlbread_do_part_7, read_data_next, read_data_next_part_2))));
  const buffer_reg = m.reg("buffer_reg", 56, { clock: clk_clock_4 });
  m.dontTouch(buffer_reg);
  buffer.connect(buffer_reg);
  const buffer_part = m.mux(read_done_part_3, buffer, m.mux(tlbread_done, merged_part_5, buffer));
  const buffer_part_1 = m.mux(tlbread_do_part_1, buffer, m.mux(tlbread_do_part, buffer_part, buffer));
  m.at(source, 162, () => buffer_reg.connect(m.mux(state_part_9, buffer, m.mux(tlbread_do_part_7, buffer, buffer_part_1))));
}));
