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
// ao486/memory/prefetch_fifo.v:29 (fixed configuration)
import { defineModule } from '@circt/circt';
import simple_fifo_mlabModule from './simple_fifo_mlab.mjs';

const source = "ao486/memory/prefetch_fifo.v";
export default defineModule("prefetch_fifo", m => m.at(source, 29, () => {
  const clk = m.input("clk", 1);
  const rst_n = m.input("rst_n", 1);
  const pr_reset = m.input("pr_reset", 1);
  const prefetchfifo_signal_limit_do = m.input("prefetchfifo_signal_limit_do", 1);
  const prefetchfifo_signal_pf_do = m.input("prefetchfifo_signal_pf_do", 1);
  const prefetchfifo_write_do = m.input("prefetchfifo_write_do", 1);
  const prefetchfifo_write_data = m.input("prefetchfifo_write_data", 36);
  const prefetchfifo_used = m.output("prefetchfifo_used", 5);
  const prefetchfifo_accept_do = m.input("prefetchfifo_accept_do", 1);
  const prefetchfifo_accept_data = m.output("prefetchfifo_accept_data", 68);
  const prefetchfifo_accept_empty = m.output("prefetchfifo_accept_empty", 1);

  const q = m.wire("q", 36);
  const empty = m.wire("empty", 1);
  const bypass = m.wire("bypass", 1);
  const prefetch_fifo_inst_wrreq = m.wire("prefetch_fifo_inst_wrreq", 1);
  const prefetch_fifo_inst_data = m.wire("prefetch_fifo_inst_data", 36);
  const prefetch_fifo_inst_full = m.wire("prefetch_fifo_inst_full", 1);
  const prefetch_fifo_inst_usedw = m.wire("prefetch_fifo_inst_usedw", 4);

  const prefetch_fifo_inst = m.instance("prefetch_fifo_inst", simple_fifo_mlabModule);
  prefetch_fifo_inst.field("clk").connect(clk);
  prefetch_fifo_inst.field("rst_n").connect(rst_n);
  prefetch_fifo_inst.field("sclr").connect(pr_reset);
  prefetch_fifo_inst.field("rdreq").connect(prefetchfifo_accept_do);
  prefetch_fifo_inst.field("wrreq").connect(prefetch_fifo_inst_wrreq);
  prefetch_fifo_inst.field("data").connect(prefetch_fifo_inst_data);
  empty.connect(prefetch_fifo_inst.field("empty"));
  prefetch_fifo_inst_full.connect(prefetch_fifo_inst.field("full"));
  q.connect(prefetch_fifo_inst.field("q"));
  prefetch_fifo_inst_usedw.connect(prefetch_fifo_inst.field("usedw"));

  m.at(source, 63, () => bypass.connect(prefetchfifo_write_do.and(empty)));
  const prefetchfifo_accept_data_part = m.cat(
    prefetchfifo_write_data.bits(35, 32), m.lit(0, 32),
    prefetchfifo_write_data.bits(31, 0)
  );
  m.at(source, 65, () => prefetchfifo_accept_data.connect(m.mux(bypass, prefetchfifo_accept_data_part, m.cat(q.bits(35, 32), m.lit(0, 32), q.bits(31, 0)))));
  m.at(source, 67, () => prefetchfifo_accept_empty.connect(empty.and(bypass.not())));
  const prefetch_fifo_inst_wrreq_part = prefetchfifo_write_do.and(empty.not().or(prefetchfifo_accept_do.not()));
  prefetch_fifo_inst_wrreq.connect(prefetch_fifo_inst_wrreq_part.or(prefetchfifo_signal_limit_do).or(prefetchfifo_signal_pf_do));
  const prefetch_fifo_inst_data_part = m.mux(prefetchfifo_signal_pf_do, m.lit(0xe00000000, 36), prefetchfifo_write_data);
  prefetch_fifo_inst_data.connect(m.mux(prefetchfifo_signal_limit_do, m.lit(0xf00000000, 36), prefetch_fifo_inst_data_part));
  m.at(source, 90, () => prefetchfifo_used.connect(m.cat(prefetch_fifo_inst_full, prefetch_fifo_inst_usedw)));
}));
