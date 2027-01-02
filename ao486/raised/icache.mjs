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
// ao486/memory/icache.v:29 (fixed configuration)
import { defineModule } from '@circt/circt';
import l1_icacheModule from './l1_icache.mjs';

const source = "ao486/memory/icache.v";
export default defineModule("icache", m => m.at(source, 29, () => {
  const STATE_IDLE = 0;
  const STATE_READ = 1;

  const clk = m.input("clk", 1);
  const rst_n = m.input("rst_n", 1);
  const cache_disable = m.input("cache_disable", 1);
  const pr_reset = m.input("pr_reset", 1);
  const prefetch_address = m.input("prefetch_address", 32);
  const delivered_eip = m.input("delivered_eip", 32);
  const reset_prefetch = m.output("reset_prefetch", 1);
  const icacheread_do = m.input("icacheread_do", 1);
  const icacheread_address = m.input("icacheread_address", 32);
  const icacheread_length = m.input("icacheread_length", 5);
  const readcode_do = m.output("readcode_do", 1);
  const readcode_done = m.input("readcode_done", 1);
  const readcode_address = m.output("readcode_address", 32);
  const readcode_partial = m.input("readcode_partial", 32);
  const prefetchfifo_write_do = m.output("prefetchfifo_write_do", 1);
  const prefetchfifo_write_data = m.output("prefetchfifo_write_data", 36);
  const prefetched_do = m.output("prefetched_do", 1);
  const prefetched_length = m.output("prefetched_length", 5);
  const snoop_addr = m.input("snoop_addr", 26);
  const snoop_data = m.input("snoop_data", 32);
  const snoop_be = m.input("snoop_be", 4);
  const snoop_we = m.input("snoop_we", 1);

  const state = m.wire("state", 1);
  const length = m.wire("length", 5);
  const partial_length = m.wire("partial_length", 12);
  const reset_waiting = m.wire("reset_waiting", 1);
  const partial_length_current = m.wire("partial_length_current", 5);
  const length_burst = m.wire("length_burst", 12);
  const readcode_cache_do = m.wire("readcode_cache_do", 1);
  const readcode_cache_address = m.wire("readcode_cache_address", 32);
  const readcode_cache_valid = m.wire("readcode_cache_valid", 1);
  const readcode_cache_done = m.wire("readcode_cache_done", 1);
  const readcode_cache_data = m.wire("readcode_cache_data", 32);
  const prefetch_checknext = m.wire("prefetch_checknext", 1);
  const prefetch_checkaddr = m.wire("prefetch_checkaddr", 32);
  const min_check = m.wire("min_check", 32);
  const max_check = m.wire("max_check", 32);
  const reset_prefetch_count = m.wire("reset_prefetch_count", 2);
  const reset_combined = m.wire("reset_combined", 1);
  const l1_icache_inst_RESET = m.wire("l1_icache_inst_RESET", 1);

  const l1_icache_inst = m.instance("l1_icache_inst", l1_icacheModule);
  l1_icache_inst.field("CLK").connect(clk);
  l1_icache_inst.field("RESET").connect(l1_icache_inst_RESET);
  l1_icache_inst.field("pr_reset").connect(reset_combined);
  l1_icache_inst.field("DISABLE").connect(cache_disable);
  l1_icache_inst.field("CPU_REQ").connect(readcode_cache_do);
  l1_icache_inst.field("CPU_ADDR").connect(readcode_cache_address);
  readcode_cache_valid.connect(l1_icache_inst.field("CPU_VALID"));
  readcode_cache_done.connect(l1_icache_inst.field("CPU_DONE"));
  readcode_cache_data.connect(l1_icache_inst.field("CPU_DATA"));
  readcode_do.connect(l1_icache_inst.field("MEM_REQ"));
  readcode_address.connect(l1_icache_inst.field("MEM_ADDR"));
  l1_icache_inst.field("MEM_DONE").connect(readcode_done);
  l1_icache_inst.field("MEM_DATA").connect(readcode_partial);
  l1_icache_inst.field("snoop_addr").connect(snoop_addr);
  l1_icache_inst.field("snoop_data").connect(snoop_data);
  l1_icache_inst.field("snoop_be").connect(snoop_be);
  l1_icache_inst.field("snoop_we").connect(snoop_we);

  m.at(source, 102, () => reset_combined.connect(reset_prefetch.or(pr_reset)));
  const partial_length_current_part = partial_length.bits(2, 0);
  const partial_length_current_part_1 = m.cat(m.lit(0, 2), partial_length_current_part);
  m.at(source, 127, () => partial_length_current.connect(m.mux(partial_length_current_part_1.gt(length), length, partial_length_current_part_1)));
  const length_burst_part = icacheread_address.bits(1, 0);
  const length_burst_part_1 = m.mux(length_burst_part.eq(m.lit(2, 2)), m.lit(0x922, 12), m.lit(0x921, 12));
  const length_burst_part_2 = m.mux(length_burst_part.eq(m.lit(1, 2)), m.lit(0x923, 12), length_burst_part_1);
  m.at(source, 140, () => length_burst.connect(m.mux(length_burst_part.eq(m.lit(0, 2)), m.lit(0x924, 12), length_burst_part_2)));
  const prefetchfifo_write_data_part = length.bits(3, 0);
  const prefetchfifo_write_data_part_1 = m.mux(length.gt(m.lit(4, 5)), m.lit(4, 4), prefetchfifo_write_data_part);
  const prefetchfifo_write_data_part_2 = m.mux(length.gt(m.lit(3, 5)), m.lit(3, 4), prefetchfifo_write_data_part);
  const prefetchfifo_write_data_part_3 = m.cat(prefetchfifo_write_data_part_2, m.lit(0, 8), readcode_cache_data.bits(31, 8));
  const prefetchfifo_write_data_part_4 = m.mux(partial_length_current_part.eq(m.lit(3, 3)), prefetchfifo_write_data_part_3, m.cat(prefetchfifo_write_data_part_1, readcode_cache_data));
  const prefetchfifo_write_data_part_5 = m.mux(length.gt(m.lit(2, 5)), m.lit(2, 4), prefetchfifo_write_data_part);
  const prefetchfifo_write_data_part_6 = m.cat(prefetchfifo_write_data_part_5, m.lit(0, 16), readcode_cache_data.bits(31, 16));
  const prefetchfifo_write_data_part_7 = m.mux(partial_length_current_part.eq(m.lit(2, 3)), prefetchfifo_write_data_part_6, prefetchfifo_write_data_part_4);
  const prefetchfifo_write_data_part_8 = m.cat(m.lit(1, 4), m.lit(0, 24), readcode_cache_data.bits(31, 24));
  m.at(source, 146, () => prefetchfifo_write_data.connect(m.mux(partial_length_current_part.eq(m.lit(1, 3)), prefetchfifo_write_data_part_8, prefetchfifo_write_data_part_7)));
  const readcode_cache_do_part = state.eq(m.lit(STATE_IDLE, 1));
  const readcode_cache_do_part_1 = readcode_cache_do_part.and(reset_combined.not()).and(icacheread_do);
  const readcode_cache_do_part_2 = readcode_cache_do_part_1.and(icacheread_length.gt(m.lit(0, 5)));
  const readcode_cache_do_part_3 = rst_n.not();
  m.at(source, 179, () => readcode_cache_do.connect(m.mux(readcode_cache_do_part_3, m.lit(0, 1), readcode_cache_do_part_2)));
  m.at(source, 184, () => readcode_cache_address.connect(m.cat(icacheread_address.bits(31, 2), m.lit(0, 2))));
  const prefetchfifo_write_do_part = reset_waiting.eq(m.lit(0, 1));
  const prefetchfifo_write_do_part_1 = reset_combined.eq(m.lit(0, 1));
  const prefetchfifo_write_do_part_2 = state.eq(m.lit(STATE_READ, 1));
  const prefetchfifo_write_do_part_3 = prefetchfifo_write_do_part_2.and(prefetchfifo_write_do_part_1).and(prefetchfifo_write_do_part);
  m.at(source, 186, () => prefetchfifo_write_do.connect(m.mux(readcode_cache_do_part_3, m.lit(0, 1), prefetchfifo_write_do_part_3.and(readcode_cache_valid))));
  m.at(source, 191, () => prefetched_length.connect(partial_length_current));
  m.at(source, 193, () => prefetched_do.connect(m.mux(readcode_cache_do_part_3, m.lit(0, 1), prefetchfifo_write_do_part_3.and(readcode_cache_valid))));
  l1_icache_inst_RESET.connect(readcode_cache_do_part_3);

  const clk_clock = clk.asClock();
  const prefetch_checknext_reg = m.reg("prefetch_checknext_reg", 1, { clock: clk_clock });
  m.dontTouch(prefetch_checknext_reg);
  prefetch_checknext.connect(prefetch_checknext_reg);
  m.at(source, 104, () => prefetch_checknext_reg.connect(snoop_we));
  const prefetch_checkaddr_reg = m.reg("prefetch_checkaddr_reg", 32, { clock: clk_clock });
  m.dontTouch(prefetch_checkaddr_reg);
  prefetch_checkaddr.connect(prefetch_checkaddr_reg);
  m.at(source, 104, () => prefetch_checkaddr_reg.connect(m.cat(m.lit(0, 4), snoop_addr, m.lit(0, 2))));
  const min_check_reg = m.reg("min_check_reg", 32, { clock: clk_clock });
  m.dontTouch(min_check_reg);
  min_check.connect(min_check_reg);
  m.at(source, 104, () => min_check_reg.connect(delivered_eip));
  const max_check_reg = m.reg("max_check_reg", 32, { clock: clk_clock });
  m.dontTouch(max_check_reg);
  max_check.connect(max_check_reg);
  m.at(source, 104, () => max_check_reg.connect(prefetch_address.add(m.lit(20, 32)).resize(32)));
  const reset_prefetch_reg = m.reg("reset_prefetch_reg", 1, { clock: clk_clock, preset: 0 });
  m.dontTouch(reset_prefetch_reg);
  reset_prefetch.connect(reset_prefetch_reg);
  const reset_prefetch_part = prefetch_checknext.and(prefetch_checkaddr.geq(min_check)).and(prefetch_checkaddr.leq(max_check));
  const reset_prefetch_part_1 = m.mux(reset_prefetch_part, m.lit(1, 1), reset_prefetch);
  const reset_prefetch_part_2 = reset_prefetch_count.eq(m.lit(1, 2));
  const reset_prefetch_part_3 = m.mux(reset_prefetch_part_2, m.lit(0, 1), reset_prefetch_part_1);
  const reset_prefetch_part_4 = reset_prefetch_count.gt(m.lit(0, 2));
  m.at(source, 104, () => reset_prefetch_reg.connect(m.mux(reset_prefetch_part_4, reset_prefetch_part_3, reset_prefetch_part_1)));
  const reset_prefetch_count_reg = m.reg("reset_prefetch_count_reg", 2, { clock: clk_clock, preset: 0 });
  m.dontTouch(reset_prefetch_count_reg);
  reset_prefetch_count.connect(reset_prefetch_count_reg);
  m.at(source, 104, () => reset_prefetch_count_reg.connect(m.mux(reset_prefetch_part_4, reset_prefetch_count.sub(m.lit(1, 2)).resize(2), m.mux(reset_prefetch_part, m.lit(2, 2), reset_prefetch_count))));

  const clk_clock_1 = clk.asClock();
  const reset_waiting_reg = m.reg("reset_waiting_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(reset_waiting_reg);
  reset_waiting.connect(reset_waiting_reg);
  const reset_waiting_part = reset_combined.and(state.neq(m.lit(STATE_IDLE, 1)));
  const reset_waiting_part_1 = m.mux(reset_waiting_part, m.lit(1, 1), m.mux(readcode_cache_do_part, m.lit(0, 1), reset_waiting));
  const reset_waiting_part_2 = rst_n.eq(m.lit(0, 1));
  m.at(source, 132, () => reset_waiting_reg.connect(m.mux(reset_waiting_part_2, m.lit(0, 1), reset_waiting_part_1)));

  const clk_clock_2 = clk.asClock();
  const state_reg = m.reg("state_reg", 1, { clock: clk_clock_2 });
  m.dontTouch(state_reg);
  state.connect(state_reg);
  const state_part = m.mux(prefetchfifo_write_do_part_2, m.mux(readcode_cache_done, m.lit(STATE_IDLE, 1), state), state);
  const state_part_1 = m.mux(readcode_cache_do_part_2, m.lit(STATE_READ, 1), state_part);
  m.at(source, 198, () => state_reg.connect(m.mux(reset_waiting_part_2, m.lit(STATE_IDLE, 1), state_part_1)));
  const length_reg = m.reg("length_reg", 5, { clock: clk_clock_2 });
  m.dontTouch(length_reg);
  length.connect(length_reg);
  const length_part = partial_length_current_part.gt(m.lit(0, 3)).and(length.gt(m.lit(0, 5)));
  const length_part_1 = m.mux(length_part, length.sub(partial_length_current).resize(5), length);
  const length_part_2 = prefetchfifo_write_do_part_1.and(prefetchfifo_write_do_part);
  const length_part_3 = m.mux(length_part_2, m.mux(readcode_cache_valid, length_part_1, length), length);
  const length_part_4 = m.mux(readcode_cache_do_part_2, icacheread_length, m.mux(prefetchfifo_write_do_part_2, length_part_3, length));
  m.at(source, 198, () => length_reg.connect(m.mux(reset_waiting_part_2, m.lit(0, 5), length_part_4)));
  const partial_length_reg = m.reg("partial_length_reg", 12, { clock: clk_clock_2 });
  m.dontTouch(partial_length_reg);
  partial_length.connect(partial_length_reg);
  const partial_length_part = m.mux(length_part, m.cat(m.lit(0, 3), partial_length.bits(11, 3)), partial_length);
  const partial_length_part_1 = m.mux(readcode_cache_valid, partial_length_part, partial_length);
  const partial_length_part_2 = m.mux(prefetchfifo_write_do_part_2, m.mux(length_part_2, partial_length_part_1, partial_length), partial_length);
  const partial_length_part_3 = m.mux(readcode_cache_do_part_2, length_burst, partial_length_part_2);
  m.at(source, 198, () => partial_length_reg.connect(m.mux(reset_waiting_part_2, m.lit(0, 12), partial_length_part_3)));
}));
