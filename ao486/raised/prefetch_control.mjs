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
// ao486/memory/prefetch_control.v:31 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "ao486/memory/prefetch_control.v";
export default defineModule("prefetch_control", m => m.at(source, 31, () => {
  const STATE_TLB_REQUEST = 0;
  const STATE_ICACHE = 1;

  const clk = m.input("clk", 1);
  const rst_n = m.input("rst_n", 1);
  const pr_reset = m.input("pr_reset", 1);
  const prefetch_address = m.input("prefetch_address", 32);
  const prefetch_length = m.input("prefetch_length", 5);
  const prefetch_su = m.input("prefetch_su", 1);
  const prefetchfifo_used = m.input("prefetchfifo_used", 5);
  const tlbcoderequest_do = m.output("tlbcoderequest_do", 1);
  const tlbcoderequest_address = m.output("tlbcoderequest_address", 32);
  const tlbcoderequest_su = m.output("tlbcoderequest_su", 1);
  const tlbcode_do = m.input("tlbcode_do", 1);
  const tlbcode_linear = m.input("tlbcode_linear", 32);
  const tlbcode_physical = m.input("tlbcode_physical", 32);
  const tlbcode_cache_disable = m.input("tlbcode_cache_disable", 1);
  const icacheread_do = m.output("icacheread_do", 1);
  const icacheread_address = m.output("icacheread_address", 32);
  const icacheread_length = m.output("icacheread_length", 5);
  const icacheread_cache_disable = m.output("icacheread_cache_disable", 1);

  const state = m.wire("state", 2);
  const linear = m.wire("linear", 32);
  const physical = m.wire("physical", 32);
  const cache_disable = m.wire("cache_disable", 1);
  const left_in_page = m.wire("left_in_page", 13);
  const length = m.wire("length", 5);
  const offset_update = m.wire("offset_update", 1);
  const page_cross = m.wire("page_cross", 1);
  const cond_0 = m.wire("cond_0", 1);
  const cond_1 = m.wire("cond_1", 1);
  const cond_2 = m.wire("cond_2", 1);
  const cond_3 = m.wire("cond_3", 1);
  const cond_4 = m.wire("cond_4", 1);
  const cond_5 = m.wire("cond_5", 1);
  const physical_to_reg = m.wire("physical_to_reg", 32);
  const linear_to_reg = m.wire("linear_to_reg", 32);
  const state_to_reg = m.wire("state_to_reg", 2);
  const cache_disable_to_reg = m.wire("cache_disable_to_reg", 1);

  m.at(source, 88, () => tlbcoderequest_address.connect(prefetch_address));
  m.at(source, 89, () => tlbcoderequest_su.connect(prefetch_su));
  const left_in_page_part = prefetch_address.bits(11, 0);
  m.at(source, 91, () => left_in_page.connect(m.lit(0x1000, 13).sub(m.cat(m.lit(0, 1), left_in_page_part)).resize(13)));
  m.at(source, 92, () => length.connect(m.mux(left_in_page.lt(m.cat(m.lit(0, 8), prefetch_length)), left_in_page.bits(4, 0), prefetch_length)));
  const offset_update_part = linear.bits(31, 12);
  const offset_update_part_1 = prefetch_address.bits(31, 12);
  m.at(source, 94, () => offset_update.connect(offset_update_part_1.eq(offset_update_part).and(left_in_page_part.neq(linear.bits(11, 0)))));
  m.at(source, 95, () => page_cross.connect(offset_update_part_1.neq(offset_update_part)));
  m.at("ao486/autogen/prefetch_control.v", 2, () => cond_0.connect(state.eq(m.lit(STATE_TLB_REQUEST, 2))));
  m.at("ao486/autogen/prefetch_control.v", 3, () => cond_1.connect(pr_reset.not().and(prefetch_length.gt(m.lit(0, 5))).and(prefetchfifo_used.lt(m.lit(3, 5)))));
  m.at("ao486/autogen/prefetch_control.v", 4, () => cond_2.connect(tlbcode_do));
  m.at("ao486/autogen/prefetch_control.v", 5, () => cond_3.connect(state.eq(m.lit(STATE_ICACHE, 2))));
  m.at("ao486/autogen/prefetch_control.v", 6, () => cond_4.connect(page_cross.or(pr_reset).or(prefetchfifo_used.geq(m.lit(8, 5)))));
  m.at("ao486/autogen/prefetch_control.v", 7, () => cond_5.connect(offset_update));
  const physical_to_reg_part = m.cat(physical.bits(31, 12), left_in_page_part);
  const physical_to_reg_part_1 = cond_3.and(cond_5);
  const physical_to_reg_part_2 = cond_0.and(cond_1).and(cond_2);
  m.at("ao486/autogen/prefetch_control.v", 9, () => physical_to_reg.connect(m.mux(physical_to_reg_part_2, tlbcode_physical, m.mux(physical_to_reg_part_1, physical_to_reg_part, physical))));
  const linear_to_reg_part = m.mux(physical_to_reg_part_1, m.cat(offset_update_part, left_in_page_part), linear);
  m.at("ao486/autogen/prefetch_control.v", 13, () => linear_to_reg.connect(m.mux(physical_to_reg_part_2, tlbcode_linear, linear_to_reg_part)));
  m.at("ao486/autogen/prefetch_control.v", 17, () => state_to_reg.connect(m.mux(physical_to_reg_part_2, m.lit(STATE_ICACHE, 2), m.mux(cond_3.and(cond_4), m.lit(STATE_TLB_REQUEST, 2), state))));
  m.at("ao486/autogen/prefetch_control.v", 21, () => cache_disable_to_reg.connect(m.mux(physical_to_reg_part_2, tlbcode_cache_disable, cache_disable)));
  m.at("ao486/autogen/prefetch_control.v", 42, () => icacheread_length.connect(m.mux(physical_to_reg_part_2, length, m.mux(cond_3, length, m.lit(0, 5)))));
  m.at("ao486/autogen/prefetch_control.v", 46, () => tlbcoderequest_do.connect(cond_0.and(cond_1)));
  m.at("ao486/autogen/prefetch_control.v", 49, () => icacheread_do.connect(m.mux(physical_to_reg_part_2, m.lit(1, 1), cond_3.and(cond_4.not()))));
  m.at("ao486/autogen/prefetch_control.v", 53, () => icacheread_cache_disable.connect(m.mux(physical_to_reg_part_2, tlbcode_cache_disable, m.mux(cond_3, cache_disable, m.lit(0, 1)))));
  const icacheread_address_part = m.mux(cond_3, m.mux(offset_update, physical_to_reg_part, physical), m.lit(0, 32));
  m.at("ao486/autogen/prefetch_control.v", 57, () => icacheread_address.connect(m.mux(physical_to_reg_part_2, tlbcode_physical, icacheread_address_part)));

  const clk_clock = clk.asClock();
  const physical_reg = m.reg("physical_reg", 32, { clock: clk_clock });
  m.dontTouch(physical_reg);
  physical.connect(physical_reg);
  const physical_part = rst_n.eq(m.lit(0, 1));
  m.at("ao486/autogen/prefetch_control.v", 25, () => physical_reg.connect(m.mux(physical_part, m.lit(0, 32), physical_to_reg)));

  const clk_clock_1 = clk.asClock();
  const linear_reg = m.reg("linear_reg", 32, { clock: clk_clock_1 });
  m.dontTouch(linear_reg);
  linear.connect(linear_reg);
  m.at("ao486/autogen/prefetch_control.v", 29, () => linear_reg.connect(m.mux(physical_part, m.lit(0, 32), linear_to_reg)));

  const clk_clock_2 = clk.asClock();
  const state_reg = m.reg("state_reg", 2, { clock: clk_clock_2 });
  m.dontTouch(state_reg);
  state.connect(state_reg);
  m.at("ao486/autogen/prefetch_control.v", 33, () => state_reg.connect(m.mux(physical_part, m.lit(0, 2), state_to_reg)));

  const clk_clock_3 = clk.asClock();
  const cache_disable_reg = m.reg("cache_disable_reg", 1, { clock: clk_clock_3 });
  m.dontTouch(cache_disable_reg);
  cache_disable.connect(cache_disable_reg);
  m.at("ao486/autogen/prefetch_control.v", 37, () => cache_disable_reg.connect(m.mux(physical_part, m.lit(0, 1), cache_disable_to_reg)));
}));
