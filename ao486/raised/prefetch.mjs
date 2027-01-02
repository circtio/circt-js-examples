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
// ao486/memory/prefetch.v:29 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "ao486/memory/prefetch.v";
export default defineModule("prefetch", m => m.at(source, 29, () => {
  const clk = m.input("clk", 1);
  const rst_n = m.input("rst_n", 1);
  const pr_reset = m.input("pr_reset", 1);
  const reset_prefetch = m.input("reset_prefetch", 1);
  const prefetch_cpl = m.input("prefetch_cpl", 2);
  const prefetch_eip = m.input("prefetch_eip", 32);
  const cs_cache = m.input("cs_cache", 64);
  const prefetch_address = m.output("prefetch_address", 32);
  const prefetch_length = m.output("prefetch_length", 5);
  const prefetch_su = m.output("prefetch_su", 1);
  const prefetched_do = m.input("prefetched_do", 1);
  const prefetched_length = m.input("prefetched_length", 5);
  const prefetched_accept_do = m.input("prefetched_accept_do", 1);
  const prefetched_accept_length = m.input("prefetched_accept_length", 4);
  const prefetchfifo_signal_limit_do = m.output("prefetchfifo_signal_limit_do", 1);
  const delivered_eip = m.output("delivered_eip", 32);

  const linear = m.wire("linear", 32);
  const limit = m.wire("limit", 32);
  const limit_signaled = m.wire("limit_signaled", 1);
  const prefetched_accept_do_1 = m.wire("prefetched_accept_do_1", 1);
  const prefetched_accept_length_1 = m.wire("prefetched_accept_length_1", 4);
  const length = m.wire("length", 5);
  const cs_base = m.wire("cs_base", 32);
  const cs_limit = m.wire("cs_limit", 32);
  const _unused_ok = m.wire("_unused_ok", 1);

  m.at(source, 73, () => cs_base.connect(m.cat(cs_cache.bits(63, 56), cs_cache.bits(39, 16))));
  const cs_limit_part = cs_cache.bits(15, 0);
  const cs_limit_part_1 = cs_cache.bits(51, 48);
  m.at(source, 74, () => cs_limit.connect(m.mux(cs_cache.bits(55), m.cat(cs_limit_part_1, cs_limit_part, m.lit(0xfff, 12)), m.cat(m.lit(0, 12), cs_limit_part_1, cs_limit_part))));
  m.at(source, 77, () => prefetch_su.connect(prefetch_cpl.eq(m.lit(3, 2))));
  m.at(source, 79, () => prefetch_address.connect(linear));
  const prefetch_length_part = limit.bits(4, 0);
  m.at(source, 81, () => prefetch_length.connect(m.mux(limit.gt(m.lit(16, 32)), m.lit(16, 5), prefetch_length_part)));
  m.at(source, 83, () => length.connect(m.mux(limit.lt(m.cat(m.lit(0, 27), prefetched_length)), prefetch_length_part, prefetched_length)));
  m.at(source, 85, () => prefetchfifo_signal_limit_do.connect(limit.eq(m.lit(0, 32)).and(limit_signaled.eq(m.lit(0, 1)))));
  const _unused_ok_part = m.cat(m.lit(0, 1), cs_cache.bits(54, 52), cs_cache.bits(47, 40), m.lit(0, 1));
  m.at(source, 121, () => _unused_ok.connect(_unused_ok_part.andR()));

  const clk_clock = clk.asClock();
  const limit_reg = m.reg("limit_reg", 32, { clock: clk_clock });
  m.dontTouch(limit_reg);
  limit.connect(limit_reg);
  const limit_part = m.cat(m.lit(0, 27), length);
  const limit_part_1 = cs_limit.sub(prefetch_eip).resize(32).add(m.lit(1, 32)).resize(32);
  const limit_part_2 = m.mux(cs_limit.geq(prefetch_eip), limit_part_1, m.lit(0, 32));
  const limit_part_3 = m.mux(reset_prefetch, limit_part_2, m.mux(prefetched_do, limit.sub(limit_part).resize(32), limit));
  const limit_part_4 = rst_n.eq(m.lit(0, 1));
  m.at(source, 89, () => limit_reg.connect(m.mux(limit_part_4, m.lit(16, 32), m.mux(pr_reset, limit_part_2, limit_part_3))));

  const clk_clock_1 = clk.asClock();
  const prefetched_accept_do_1_reg = m.reg("prefetched_accept_do_1_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(prefetched_accept_do_1_reg);
  prefetched_accept_do_1.connect(prefetched_accept_do_1_reg);
  m.at(source, 96, () => prefetched_accept_do_1_reg.connect(prefetched_accept_do));
  const prefetched_accept_length_1_reg = m.reg("prefetched_accept_length_1_reg", 4, { clock: clk_clock_1 });
  m.dontTouch(prefetched_accept_length_1_reg);
  prefetched_accept_length_1.connect(prefetched_accept_length_1_reg);
  m.at(source, 96, () => prefetched_accept_length_1_reg.connect(prefetched_accept_length));
  const linear_reg = m.reg("linear_reg", 32, { clock: clk_clock_1 });
  m.dontTouch(linear_reg);
  linear.connect(linear_reg);
  const linear_part = delivered_eip.add(prefetched_accept_length_1.resize(32)).resize(32);
  const linear_part_1 = m.mux(prefetched_accept_do_1, linear_part, delivered_eip);
  const linear_part_2 = m.mux(reset_prefetch, linear_part_1, m.mux(prefetched_do, linear.add(limit_part).resize(32), linear));
  const linear_part_3 = cs_base.add(prefetch_eip).resize(32);
  m.at(source, 96, () => linear_reg.connect(m.mux(limit_part_4, m.lit(0xffff0, 32), m.mux(pr_reset, linear_part_3, linear_part_2))));
  const delivered_eip_reg = m.reg("delivered_eip_reg", 32, { clock: clk_clock_1 });
  m.dontTouch(delivered_eip_reg);
  delivered_eip.connect(delivered_eip_reg);
  m.at(source, 96, () => delivered_eip_reg.connect(m.mux(limit_part_4, delivered_eip, m.mux(pr_reset, linear_part_3, linear_part_1))));

  const clk_clock_2 = clk.asClock();
  const limit_signaled_reg = m.reg("limit_signaled_reg", 1, { clock: clk_clock_2 });
  m.dontTouch(limit_signaled_reg);
  limit_signaled.connect(limit_signaled_reg);
  const limit_signaled_part = m.mux(prefetchfifo_signal_limit_do, m.lit(1, 1), limit_signaled);
  m.at(source, 112, () => limit_signaled_reg.connect(m.mux(limit_part_4, m.lit(0, 1), m.mux(pr_reset, m.lit(0, 1), limit_signaled_part))));
}));
