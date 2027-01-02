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
// ao486/memory/link_dcacheread.v:31 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "ao486/memory/link_dcacheread.v";
export default defineModule("link_dcacheread", m => m.at(source, 31, () => {
  const clk = m.input("clk", 1);
  const rst_n = m.input("rst_n", 1);
  const req_dcacheread_do = m.input("req_dcacheread_do", 1);
  const req_dcacheread_done = m.output("req_dcacheread_done", 1);
  const req_dcacheread_length = m.input("req_dcacheread_length", 4);
  const req_dcacheread_cache_disable = m.input("req_dcacheread_cache_disable", 1);
  const req_dcacheread_address = m.input("req_dcacheread_address", 32);
  const req_dcacheread_data = m.output("req_dcacheread_data", 64);
  const resp_dcacheread_do = m.output("resp_dcacheread_do", 1);
  const resp_dcacheread_done = m.input("resp_dcacheread_done", 1);
  const resp_dcacheread_length = m.output("resp_dcacheread_length", 4);
  const resp_dcacheread_cache_disable = m.output("resp_dcacheread_cache_disable", 1);
  const resp_dcacheread_address = m.output("resp_dcacheread_address", 32);
  const resp_dcacheread_data = m.input("resp_dcacheread_data", 64);

  const current_do = m.wire("current_do", 1);
  const length = m.wire("length", 4);
  const cache_disable = m.wire("cache_disable", 1);
  const address = m.wire("address", 32);
  const save = m.wire("save", 1);

  const save_part = resp_dcacheread_done.not();
  m.at(source, 67, () => save.connect(req_dcacheread_do.and(save_part)));
  m.at(source, 83, () => req_dcacheread_done.connect(resp_dcacheread_done));
  m.at(source, 84, () => req_dcacheread_data.connect(resp_dcacheread_data));
  m.at(source, 86, () => resp_dcacheread_do.connect(m.mux(req_dcacheread_do, req_dcacheread_do, current_do)));
  m.at(source, 87, () => resp_dcacheread_length.connect(m.mux(req_dcacheread_do, req_dcacheread_length, length)));
  m.at(source, 88, () => resp_dcacheread_cache_disable.connect(m.mux(req_dcacheread_do, req_dcacheread_cache_disable, cache_disable)));
  m.at(source, 89, () => resp_dcacheread_address.connect(m.mux(req_dcacheread_do, req_dcacheread_address, address)));

  const clk_clock = clk.asClock();
  const current_do_reg = m.reg("current_do_reg", 1, { clock: clk_clock });
  m.dontTouch(current_do_reg);
  current_do.connect(current_do_reg);
  const current_do_part = m.mux(save, req_dcacheread_do, m.mux(resp_dcacheread_done, m.lit(0, 1), current_do));
  const current_do_part_1 = rst_n.eq(m.lit(0, 1));
  m.at(source, 71, () => current_do_reg.connect(m.mux(current_do_part_1, m.lit(0, 1), current_do_part)));

  const clk_clock_1 = clk.asClock();
  const length_reg = m.reg("length_reg", 4, { clock: clk_clock_1 });
  m.dontTouch(length_reg);
  length.connect(length_reg);
  m.at(source, 77, () => length_reg.connect(m.mux(current_do_part_1, m.lit(0, 4), m.mux(save, req_dcacheread_length, length))));

  const clk_clock_2 = clk.asClock();
  const cache_disable_reg = m.reg("cache_disable_reg", 1, { clock: clk_clock_2 });
  m.dontTouch(cache_disable_reg);
  cache_disable.connect(cache_disable_reg);
  m.at(source, 78, () => cache_disable_reg.connect(m.mux(current_do_part_1, m.lit(0, 1), m.mux(save, req_dcacheread_cache_disable, cache_disable))));

  const clk_clock_3 = clk.asClock();
  const address_reg = m.reg("address_reg", 32, { clock: clk_clock_3 });
  m.dontTouch(address_reg);
  address.connect(address_reg);
  m.at(source, 79, () => address_reg.connect(m.mux(current_do_part_1, m.lit(0, 32), m.mux(save, req_dcacheread_address, address))));
}));
