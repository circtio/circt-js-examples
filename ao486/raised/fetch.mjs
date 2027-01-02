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
// ao486/pipeline/fetch.v:29 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "ao486/pipeline/fetch.v";
export default defineModule("fetch", m => m.at(source, 29, () => {
  const clk = m.input("clk", 1);
  const rst_n = m.input("rst_n", 1);
  const pr_reset = m.input("pr_reset", 1);
  const wr_eip = m.input("wr_eip", 32);
  const prefetch_eip = m.output("prefetch_eip", 32);
  const prefetchfifo_accept_do = m.output("prefetchfifo_accept_do", 1);
  const prefetchfifo_accept_data = m.input("prefetchfifo_accept_data", 68);
  const prefetchfifo_accept_empty = m.input("prefetchfifo_accept_empty", 1);
  const fetch_valid = m.output("fetch_valid", 4);
  const fetch = m.output("fetch", 64);
  const fetch_limit = m.output("fetch_limit", 1);
  const fetch_page_fault = m.output("fetch_page_fault", 1);
  const dec_acceptable = m.input("dec_acceptable", 4);

  const partial = m.wire("partial", 1);
  const fetch_count = m.wire("fetch_count", 4);

  m.at(source, 63, () => prefetch_eip.connect(wr_eip));
  const fetch_valid_part = prefetchfifo_accept_data.bits(67, 64);
  m.at(source, 67, () => fetch_valid.connect(m.mux(prefetchfifo_accept_empty.or(fetch_valid_part.geq(m.lit(9, 4))), m.lit(0, 4), fetch_valid_part.sub(fetch_count).resize(4))));
  const fetch_limit_part = prefetchfifo_accept_empty.eq(m.lit(0, 1));
  m.at(source, 69, () => fetch_limit.connect(fetch_limit_part.and(fetch_valid_part.eq(m.lit(15, 4)))));
  m.at(source, 70, () => fetch_page_fault.connect(fetch_limit_part.and(fetch_valid_part.eq(m.lit(14, 4)))));
  const fetch_part = m.mux(fetch_count.eq(m.lit(6, 4)), m.cat(m.lit(0, 48), prefetchfifo_accept_data.bits(63, 48)), m.cat(m.lit(0, 56), prefetchfifo_accept_data.bits(63, 56)));
  const fetch_part_1 = m.mux(fetch_count.eq(m.lit(5, 4)), m.cat(m.lit(0, 40), prefetchfifo_accept_data.bits(63, 40)), fetch_part);
  const fetch_part_2 = m.mux(fetch_count.eq(m.lit(4, 4)), m.cat(m.lit(0, 32), prefetchfifo_accept_data.bits(63, 32)), fetch_part_1);
  const fetch_part_3 = m.mux(fetch_count.eq(m.lit(3, 4)), m.cat(m.lit(0, 24), prefetchfifo_accept_data.bits(63, 24)), fetch_part_2);
  const fetch_part_4 = m.mux(fetch_count.eq(m.lit(2, 4)), m.cat(m.lit(0, 16), prefetchfifo_accept_data.bits(63, 16)), fetch_part_3);
  const fetch_part_5 = m.mux(fetch_count.eq(m.lit(1, 4)), m.cat(m.lit(0, 8), prefetchfifo_accept_data.bits(63, 8)), fetch_part_4);
  const fetch_part_6 = m.mux(fetch_count.eq(m.lit(0, 4)), prefetchfifo_accept_data.bits(63, 0), fetch_part_5);
  m.at(source, 72, () => fetch.connect(m.mux(prefetchfifo_accept_empty, m.lit(0, 64), fetch_part_6)));
  const prefetchfifo_accept_do_part = fetch_valid_part.lt(m.lit(9, 4));
  m.at(source, 85, () => prefetchfifo_accept_do.connect(dec_acceptable.geq(fetch_valid).and(fetch_limit_part).and(prefetchfifo_accept_do_part)));
  m.at(source, 87, () => partial.connect(dec_acceptable.lt(fetch_valid).and(fetch_limit_part).and(prefetchfifo_accept_do_part)));

  const clk_clock = clk.asClock();
  const fetch_count_reg = m.reg("fetch_count_reg", 4, { clock: clk_clock });
  m.dontTouch(fetch_count_reg);
  fetch_count.connect(fetch_count_reg);
  const fetch_count_part = m.mux(partial, fetch_count.add(dec_acceptable).resize(4), fetch_count);
  const fetch_count_part_1 = m.mux(pr_reset, m.lit(0, 4), m.mux(prefetchfifo_accept_do, m.lit(0, 4), fetch_count_part));
  const fetch_count_part_2 = rst_n.eq(m.lit(0, 1));
  m.at(source, 91, () => fetch_count_reg.connect(m.mux(fetch_count_part_2, m.lit(0, 4), fetch_count_part_1)));
}));
