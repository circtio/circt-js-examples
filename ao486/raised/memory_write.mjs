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
// ao486/memory/memory_write.v:31 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "ao486/memory/memory_write.v";
export default defineModule("memory_write", m => m.at(source, 31, () => {
  const STATE_IDLE = 0;
  const STATE_FIRST_WAIT = 1;
  const STATE_SECOND = 2;

  const clk = m.input("clk", 1);
  const rst_n = m.input("rst_n", 1);
  const wr_reset = m.input("wr_reset", 1);
  const write_do = m.input("write_do", 1);
  const write_done = m.output("write_done", 1);
  const write_page_fault = m.output("write_page_fault", 1);
  const write_ac_fault = m.output("write_ac_fault", 1);
  const write_cpl = m.input("write_cpl", 2);
  const write_address = m.input("write_address", 32);
  const write_length = m.input("write_length", 3);
  const write_lock = m.input("write_lock", 1);
  const write_rmw = m.input("write_rmw", 1);
  const write_data = m.input("write_data", 32);
  const tlbwrite_do = m.output("tlbwrite_do", 1);
  const tlbwrite_done = m.input("tlbwrite_done", 1);
  const tlbwrite_page_fault = m.input("tlbwrite_page_fault", 1);
  const tlbwrite_ac_fault = m.input("tlbwrite_ac_fault", 1);
  const tlbwrite_cpl = m.output("tlbwrite_cpl", 2);
  const tlbwrite_address = m.output("tlbwrite_address", 32);
  const tlbwrite_length = m.output("tlbwrite_length", 3);
  const tlbwrite_length_full = m.output("tlbwrite_length_full", 3);
  const tlbwrite_lock = m.output("tlbwrite_lock", 1);
  const tlbwrite_rmw = m.output("tlbwrite_rmw", 1);
  const tlbwrite_data = m.output("tlbwrite_data", 32);

  const state = m.wire("state", 2);
  const buffer = m.wire("buffer", 24);
  const length_2_reg = m.wire("length_2_reg", 3);
  const address_2_reg = m.wire("address_2_reg", 32);
  const reset_waiting = m.wire("reset_waiting", 1);
  const page_fault = m.wire("page_fault", 1);
  const ac_fault = m.wire("ac_fault", 1);
  const left_in_line = m.wire("left_in_line", 5);
  const length_1 = m.wire("length_1", 3);
  const length_2 = m.wire("length_2", 3);
  const address_2 = m.wire("address_2", 32);
  const _unused_ok = m.wire("_unused_ok", 1);
  const cond_0 = m.wire("cond_0", 1);
  const cond_1 = m.wire("cond_1", 1);
  const cond_2 = m.wire("cond_2", 1);
  const cond_3 = m.wire("cond_3", 1);
  const cond_4 = m.wire("cond_4", 1);
  const cond_5 = m.wire("cond_5", 1);
  const cond_6 = m.wire("cond_6", 1);
  const cond_7 = m.wire("cond_7", 1);
  const cond_8 = m.wire("cond_8", 1);
  const cond_9 = m.wire("cond_9", 1);
  const cond_10 = m.wire("cond_10", 1);
  const cond_11 = m.wire("cond_11", 1);
  const buffer_to_reg = m.wire("buffer_to_reg", 24);
  const address_2_reg_to_reg = m.wire("address_2_reg_to_reg", 32);
  const length_2_reg_to_reg = m.wire("length_2_reg_to_reg", 3);
  const state_to_reg = m.wire("state_to_reg", 2);

  m.at(source, 98, () => write_page_fault.connect(tlbwrite_page_fault.or(page_fault)));
  m.at(source, 100, () => write_ac_fault.connect(tlbwrite_ac_fault.or(ac_fault)));
  m.at(source, 102, () => left_in_line.connect(m.lit(16, 5).sub(m.cat(m.lit(0, 1), write_address.bits(3, 0))).resize(5)));
  m.at(source, 104, () => length_1.connect(m.mux(left_in_line.geq(m.cat(m.lit(0, 2), write_length)), write_length, left_in_line.bits(2, 0))));
  m.at(source, 106, () => length_2.connect(write_length.sub(length_1).resize(3)));
  m.at(source, 108, () => address_2.connect(m.cat(write_address.bits(31, 4), m.lit(0, 4)).add(m.lit(16, 32)).resize(32)));
  m.at(source, 110, () => tlbwrite_cpl.connect(write_cpl));
  m.at(source, 111, () => tlbwrite_length_full.connect(write_length));
  m.at(source, 112, () => tlbwrite_lock.connect(write_lock));
  m.at(source, 113, () => tlbwrite_rmw.connect(write_rmw));
  m.at(source, 143, () => _unused_ok.connect(m.cat(m.lit(0, 1), address_2.bits(3, 0), m.lit(0, 1)).andR()));
  const cond_0_part = state.eq(m.lit(STATE_IDLE, 2));
  m.at("ao486/autogen/memory_write.v", 2, () => cond_0.connect(cond_0_part));
  m.at("ao486/autogen/memory_write.v", 3, () => cond_1.connect(length_1.eq(m.lit(1, 3))));
  m.at("ao486/autogen/memory_write.v", 4, () => cond_2.connect(length_1.eq(m.lit(2, 3))));
  const cond_3_part = wr_reset.not();
  m.at("ao486/autogen/memory_write.v", 5, () => cond_3.connect(write_do.and(cond_3_part).and(write_page_fault.not()).and(write_ac_fault.not())));
  m.at("ao486/autogen/memory_write.v", 6, () => cond_4.connect(state.eq(m.lit(STATE_FIRST_WAIT, 2))));
  m.at("ao486/autogen/memory_write.v", 7, () => cond_5.connect(tlbwrite_page_fault.or(tlbwrite_ac_fault)));
  m.at("ao486/autogen/memory_write.v", 8, () => cond_6.connect(tlbwrite_done.and(length_2_reg.neq(m.lit(0, 3)))));
  m.at("ao486/autogen/memory_write.v", 9, () => cond_7.connect(tlbwrite_done));
  m.at("ao486/autogen/memory_write.v", 10, () => cond_8.connect(reset_waiting.eq(m.lit(0, 1))));
  m.at("ao486/autogen/memory_write.v", 11, () => cond_9.connect(state.eq(m.lit(STATE_SECOND, 2))));
  m.at("ao486/autogen/memory_write.v", 12, () => cond_10.connect(tlbwrite_page_fault.or(tlbwrite_ac_fault).or(tlbwrite_done)));
  m.at("ao486/autogen/memory_write.v", 13, () => cond_11.connect(tlbwrite_done.and(reset_waiting.eq(m.lit(0, 1)))));
  const buffer_to_reg_part = cond_0.and(cond_1.not());
  const buffer_to_reg_part_1 = m.mux(buffer_to_reg_part.and(cond_2.not()), m.cat(m.lit(0, 16), write_data.bits(31, 24)), buffer);
  const buffer_to_reg_part_2 = m.mux(buffer_to_reg_part.and(cond_2), m.cat(m.lit(0, 8), write_data.bits(31, 16)), buffer_to_reg_part_1);
  m.at("ao486/autogen/memory_write.v", 15, () => buffer_to_reg.connect(m.mux(cond_0.and(cond_1), write_data.bits(31, 8), buffer_to_reg_part_2)));
  m.at("ao486/autogen/memory_write.v", 20, () => address_2_reg_to_reg.connect(m.mux(cond_0, m.cat(address_2.bits(31, 4), m.lit(0, 4)), address_2_reg)));
  m.at("ao486/autogen/memory_write.v", 23, () => length_2_reg_to_reg.connect(m.mux(cond_0, length_2, length_2_reg)));
  const state_to_reg_part = cond_4.and(cond_5.not());
  const state_to_reg_part_1 = state_to_reg_part.and(cond_6.not()).and(cond_7);
  const state_to_reg_part_2 = m.mux(state_to_reg_part_1, m.lit(STATE_IDLE, 2), m.mux(cond_9.and(cond_10), m.lit(STATE_IDLE, 2), state));
  const state_to_reg_part_3 = m.mux(state_to_reg_part.and(cond_6), m.lit(STATE_SECOND, 2), state_to_reg_part_2);
  const state_to_reg_part_4 = m.mux(cond_4.and(cond_5), m.lit(STATE_IDLE, 2), state_to_reg_part_3);
  const state_to_reg_part_5 = cond_0.and(cond_3);
  m.at("ao486/autogen/memory_write.v", 26, () => state_to_reg.connect(m.mux(state_to_reg_part_5, m.lit(STATE_FIRST_WAIT, 2), state_to_reg_part_4)));
  m.at("ao486/autogen/memory_write.v", 51, () => write_done.connect(m.mux(state_to_reg_part_1.and(cond_8), m.lit(1, 1), cond_9.and(cond_11))));
  m.at("ao486/autogen/memory_write.v", 55, () => tlbwrite_do.connect(m.mux(state_to_reg_part_5, m.lit(1, 1), m.mux(cond_4, m.lit(1, 1), cond_9))));
  const tlbwrite_address_part = m.mux(cond_4, write_address, m.mux(cond_9, address_2_reg, m.lit(0, 32)));
  m.at("ao486/autogen/memory_write.v", 60, () => tlbwrite_address.connect(m.mux(cond_0, write_address, tlbwrite_address_part)));
  const tlbwrite_length_part = m.mux(cond_4, length_1, m.mux(cond_9, length_2_reg, m.lit(0, 3)));
  m.at("ao486/autogen/memory_write.v", 65, () => tlbwrite_length.connect(m.mux(cond_0, length_1, tlbwrite_length_part)));
  const tlbwrite_data_part = m.mux(cond_4, write_data, m.mux(cond_9, m.cat(m.lit(0, 8), buffer), m.lit(0, 32)));
  m.at("ao486/autogen/memory_write.v", 70, () => tlbwrite_data.connect(m.mux(cond_0, write_data, tlbwrite_data_part)));

  const clk_clock = clk.asClock();
  const reset_waiting_reg = m.reg("reset_waiting_reg", 1, { clock: clk_clock });
  m.dontTouch(reset_waiting_reg);
  reset_waiting.connect(reset_waiting_reg);
  const reset_waiting_part = wr_reset.and(state.neq(m.lit(STATE_IDLE, 2)));
  const reset_waiting_part_1 = m.mux(reset_waiting_part, m.lit(1, 1), m.mux(cond_0_part, m.lit(0, 1), reset_waiting));
  const reset_waiting_part_2 = rst_n.eq(m.lit(0, 1));
  m.at(source, 121, () => reset_waiting_reg.connect(m.mux(reset_waiting_part_2, m.lit(0, 1), reset_waiting_part_1)));

  const clk_clock_1 = clk.asClock();
  const page_fault_reg = m.reg("page_fault_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(page_fault_reg);
  page_fault.connect(page_fault_reg);
  const page_fault_part = reset_waiting.not();
  const page_fault_part_1 = tlbwrite_page_fault.and(page_fault_part);
  const page_fault_part_2 = m.mux(wr_reset, m.lit(0, 1), m.mux(page_fault_part_1, m.lit(1, 1), page_fault));
  m.at(source, 127, () => page_fault_reg.connect(m.mux(reset_waiting_part_2, m.lit(0, 1), page_fault_part_2)));

  const clk_clock_2 = clk.asClock();
  const ac_fault_reg = m.reg("ac_fault_reg", 1, { clock: clk_clock_2 });
  m.dontTouch(ac_fault_reg);
  ac_fault.connect(ac_fault_reg);
  const ac_fault_part = tlbwrite_ac_fault.and(page_fault_part);
  const ac_fault_part_1 = m.mux(wr_reset, m.lit(0, 1), m.mux(ac_fault_part, m.lit(1, 1), ac_fault));
  m.at(source, 133, () => ac_fault_reg.connect(m.mux(reset_waiting_part_2, m.lit(0, 1), ac_fault_part_1)));

  const clk_clock_3 = clk.asClock();
  const buffer_reg = m.reg("buffer_reg", 24, { clock: clk_clock_3 });
  m.dontTouch(buffer_reg);
  buffer.connect(buffer_reg);
  m.at("ao486/autogen/memory_write.v", 34, () => buffer_reg.connect(m.mux(reset_waiting_part_2, m.lit(0, 24), buffer_to_reg)));

  const clk_clock_4 = clk.asClock();
  const address_2_reg_reg = m.reg("address_2_reg_reg", 32, { clock: clk_clock_4 });
  m.dontTouch(address_2_reg_reg);
  address_2_reg.connect(address_2_reg_reg);
  m.at("ao486/autogen/memory_write.v", 38, () => address_2_reg_reg.connect(m.mux(reset_waiting_part_2, m.lit(0, 32), address_2_reg_to_reg)));

  const clk_clock_5 = clk.asClock();
  const length_2_reg_reg = m.reg("length_2_reg_reg", 3, { clock: clk_clock_5 });
  m.dontTouch(length_2_reg_reg);
  length_2_reg.connect(length_2_reg_reg);
  m.at("ao486/autogen/memory_write.v", 42, () => length_2_reg_reg.connect(m.mux(reset_waiting_part_2, m.lit(0, 3), length_2_reg_to_reg)));

  const clk_clock_6 = clk.asClock();
  const state_reg = m.reg("state_reg", 2, { clock: clk_clock_6 });
  m.dontTouch(state_reg);
  state.connect(state_reg);
  m.at("ao486/autogen/memory_write.v", 46, () => state_reg.connect(m.mux(reset_waiting_part_2, m.lit(0, 2), state_to_reg)));
}));
