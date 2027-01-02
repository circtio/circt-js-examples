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
// ao486/memory/link_dcachewrite.v:32 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "ao486/memory/link_dcachewrite.v";
export default defineModule("link_dcachewrite", m => m.at(source, 32, () => {
  const clk = m.input("clk", 1);
  const rst_n = m.input("rst_n", 1);
  const req_dcachewrite_do = m.input("req_dcachewrite_do", 1);
  const req_dcachewrite_done = m.output("req_dcachewrite_done", 1);
  const req_dcachewrite_length = m.input("req_dcachewrite_length", 3);
  const req_dcachewrite_cache_disable = m.input("req_dcachewrite_cache_disable", 1);
  const req_dcachewrite_address = m.input("req_dcachewrite_address", 32);
  const req_dcachewrite_write_through = m.input("req_dcachewrite_write_through", 1);
  const req_dcachewrite_data = m.input("req_dcachewrite_data", 32);
  const resp_dcachewrite_do = m.output("resp_dcachewrite_do", 1);
  const resp_dcachewrite_done = m.input("resp_dcachewrite_done", 1);
  const resp_dcachewrite_length = m.output("resp_dcachewrite_length", 3);
  const resp_dcachewrite_cache_disable = m.output("resp_dcachewrite_cache_disable", 1);
  const resp_dcachewrite_address = m.output("resp_dcachewrite_address", 32);
  const resp_dcachewrite_write_through = m.output("resp_dcachewrite_write_through", 1);
  const resp_dcachewrite_data = m.output("resp_dcachewrite_data", 32);

  const current_do = m.wire("current_do", 1);
  const length = m.wire("length", 3);
  const cache_disable = m.wire("cache_disable", 1);
  const address = m.wire("address", 32);
  const write_through = m.wire("write_through", 1);
  const data = m.wire("data", 32);
  const done_delayed = m.wire("done_delayed", 1);
  const save = m.wire("save", 1);

  const save_part = resp_dcachewrite_done.not();
  m.at(source, 74, () => save.connect(req_dcachewrite_do.and(save_part).and(req_dcachewrite_done.not())));
  m.at(source, 97, () => req_dcachewrite_done.connect(done_delayed));
  m.at(source, 99, () => resp_dcachewrite_do.connect(m.mux(req_dcachewrite_do, req_dcachewrite_do, current_do)));
  m.at(source, 100, () => resp_dcachewrite_length.connect(m.mux(req_dcachewrite_do, req_dcachewrite_length, length)));
  m.at(source, 101, () => resp_dcachewrite_cache_disable.connect(m.mux(req_dcachewrite_do, req_dcachewrite_cache_disable, cache_disable)));
  m.at(source, 102, () => resp_dcachewrite_address.connect(m.mux(req_dcachewrite_do, req_dcachewrite_address, address)));
  m.at(source, 103, () => resp_dcachewrite_write_through.connect(m.mux(req_dcachewrite_do, req_dcachewrite_write_through, write_through)));
  m.at(source, 104, () => resp_dcachewrite_data.connect(m.mux(req_dcachewrite_do, req_dcachewrite_data, data)));

  const clk_clock = clk.asClock();
  const current_do_reg = m.reg("current_do_reg", 1, { clock: clk_clock });
  m.dontTouch(current_do_reg);
  current_do.connect(current_do_reg);
  const current_do_part = m.mux(save, req_dcachewrite_do, m.mux(resp_dcachewrite_done, m.lit(0, 1), current_do));
  const current_do_part_1 = rst_n.eq(m.lit(0, 1));
  m.at(source, 78, () => current_do_reg.connect(m.mux(current_do_part_1, m.lit(0, 1), current_do_part)));

  const clk_clock_1 = clk.asClock();
  const length_reg = m.reg("length_reg", 3, { clock: clk_clock_1 });
  m.dontTouch(length_reg);
  length.connect(length_reg);
  m.at(source, 84, () => length_reg.connect(m.mux(current_do_part_1, m.lit(0, 3), m.mux(save, req_dcachewrite_length, length))));

  const clk_clock_2 = clk.asClock();
  const cache_disable_reg = m.reg("cache_disable_reg", 1, { clock: clk_clock_2 });
  m.dontTouch(cache_disable_reg);
  cache_disable.connect(cache_disable_reg);
  m.at(source, 85, () => cache_disable_reg.connect(m.mux(current_do_part_1, m.lit(0, 1), m.mux(save, req_dcachewrite_cache_disable, cache_disable))));

  const clk_clock_3 = clk.asClock();
  const address_reg = m.reg("address_reg", 32, { clock: clk_clock_3 });
  m.dontTouch(address_reg);
  address.connect(address_reg);
  m.at(source, 86, () => address_reg.connect(m.mux(current_do_part_1, m.lit(0, 32), m.mux(save, req_dcachewrite_address, address))));

  const clk_clock_4 = clk.asClock();
  const write_through_reg = m.reg("write_through_reg", 1, { clock: clk_clock_4 });
  m.dontTouch(write_through_reg);
  write_through.connect(write_through_reg);
  m.at(source, 87, () => write_through_reg.connect(m.mux(current_do_part_1, m.lit(0, 1), m.mux(save, req_dcachewrite_write_through, write_through))));

  const clk_clock_5 = clk.asClock();
  const data_reg = m.reg("data_reg", 32, { clock: clk_clock_5 });
  m.dontTouch(data_reg);
  data.connect(data_reg);
  m.at(source, 88, () => data_reg.connect(m.mux(current_do_part_1, m.lit(0, 32), m.mux(save, req_dcachewrite_data, data))));

  const clk_clock_6 = clk.asClock();
  const done_delayed_reg = m.reg("done_delayed_reg", 1, { clock: clk_clock_6 });
  m.dontTouch(done_delayed_reg);
  done_delayed.connect(done_delayed_reg);
  m.at(source, 90, () => done_delayed_reg.connect(m.mux(current_do_part_1, m.lit(0, 1), resp_dcachewrite_done)));
}));
