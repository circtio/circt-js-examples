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
// common/simple_fifo_mlab.v:27 (fixed configuration)
// Specialized for child_instance at common/simple_fifo_mlab.v:82.
import { defineModule } from '@circt/circt';
import altdpram_4Module from './altdpram_4.mjs';

const source = "common/simple_fifo_mlab.v";
export default defineModule("simple_fifo_mlab_0", m => m.at(source, 27, () => {
  const clk = m.input("clk", 1);
  const rst_n = m.input("rst_n", 1);
  const sclr = m.input("sclr", 1);
  const rdreq = m.input("rdreq", 1);
  const wrreq = m.input("wrreq", 1);
  const data = m.input("data", 62);
  const empty = m.output("empty", 1);
  const full = m.output("full", 1);
  const q = m.output("q", 62);
  const usedw = m.output("usedw", 4);

  const rd_index = m.wire("rd_index", 4);
  const wr_index = m.wire("wr_index", 4);
  const altdpram_component_wren = m.wire("altdpram_component_wren", 1);
  const altdpram_component_aclr = m.wire("altdpram_component_aclr", 1);
  const altdpram_component_byteena = m.wire("altdpram_component_byteena", 1);
  const altdpram_component_inclocken = m.wire("altdpram_component_inclocken", 1);
  const altdpram_component_outclocken = m.wire("altdpram_component_outclocken", 1);
  const altdpram_component_rdaddressstall = m.wire("altdpram_component_rdaddressstall", 1);
  const altdpram_component_rden = m.wire("altdpram_component_rden", 1);
  const altdpram_component_sclr = m.wire("altdpram_component_sclr", 1);
  const altdpram_component_wraddressstall = m.wire("altdpram_component_wraddressstall", 1);
  const mem = m.memory("mem", 62, { depth: 16 });

  const altdpram_component = m.instance("altdpram_component", altdpram_4Module);
  altdpram_component.field("inclock").connect(clk);
  altdpram_component.field("outclock").connect(clk);
  altdpram_component.field("data").connect(data);
  altdpram_component.field("rdaddress").connect(rd_index);
  altdpram_component.field("wraddress").connect(wr_index);
  altdpram_component.field("wren").connect(altdpram_component_wren);
  q.connect(altdpram_component.field("q"));
  altdpram_component.field("aclr").connect(altdpram_component_aclr);
  altdpram_component.field("byteena").connect(altdpram_component_byteena);
  altdpram_component.field("inclocken").connect(altdpram_component_inclocken);
  altdpram_component.field("outclocken").connect(altdpram_component_outclocken);
  altdpram_component.field("rdaddressstall").connect(altdpram_component_rdaddressstall);
  altdpram_component.field("rden").connect(altdpram_component_rden);
  altdpram_component.field("sclr").connect(altdpram_component_sclr);
  altdpram_component.field("wraddressstall").connect(altdpram_component_wraddressstall);

  const empty_part = full.not();
  const empty_part_1 = usedw.resize(32);
  m.at(source, 53, () => empty.connect(empty_part_1.eq(m.lit(0, 32)).and(empty_part)));
  const altdpram_component_wren_part = wrreq.and(empty_part.or(rdreq));
  altdpram_component_wren.connect(altdpram_component_wren_part);
  altdpram_component_aclr.connect(m.lit(0, 1));
  altdpram_component_byteena.connect(m.lit(1, 1));
  altdpram_component_inclocken.connect(m.lit(1, 1));
  altdpram_component_outclocken.connect(m.lit(1, 1));
  altdpram_component_rdaddressstall.connect(m.lit(0, 1));
  altdpram_component_rden.connect(m.lit(1, 1));
  altdpram_component_sclr.connect(m.lit(0, 1));
  altdpram_component_wraddressstall.connect(m.lit(0, 1));

  const clk_clock = clk.asClock();
  const rd_index_reg = m.reg("rd_index_reg", 4, { clock: clk_clock, preset: 0 });
  m.dontTouch(rd_index_reg);
  rd_index.connect(rd_index_reg);
  const rd_index_part = empty.not();
  const rd_index_part_1 = rdreq.and(rd_index_part);
  const rd_index_part_2 = m.mux(rd_index_part_1, rd_index.add(m.lit(1, 4)).resize(4), rd_index);
  const rd_index_part_3 = rst_n.eq(m.lit(0, 1));
  m.at(source, 55, () => rd_index_reg.connect(m.mux(rd_index_part_3, m.lit(0, 4), m.mux(sclr, m.lit(0, 4), rd_index_part_2))));

  const clk_clock_1 = clk.asClock();
  const wr_index_reg = m.reg("wr_index_reg", 4, { clock: clk_clock_1, preset: 0 });
  m.dontTouch(wr_index_reg);
  wr_index.connect(wr_index_reg);
  const wr_index_part = m.mux(altdpram_component_wren_part, wr_index.add(m.lit(1, 4)).resize(4), wr_index);
  m.at(source, 61, () => wr_index_reg.connect(m.mux(rd_index_part_3, m.lit(0, 4), m.mux(sclr, m.lit(0, 4), wr_index_part))));

  const clk_clock_2 = clk.asClock();
  const full_reg = m.reg("full_reg", 1, { clock: clk_clock_2 });
  m.dontTouch(full_reg);
  full.connect(full_reg);
  const full_part = rdreq.not().and(wrreq).and(empty_part);
  const full_part_1 = full_part.and(empty_part_1.eq(m.lit(15, 32)));
  const full_part_2 = rdreq.and(wrreq.not());
  const full_part_3 = full_part_2.and(full);
  const full_part_4 = m.mux(full_part_3, m.lit(0, 1), m.mux(full_part_1, m.lit(1, 1), full));
  m.at(source, 67, () => full_reg.connect(m.mux(rd_index_part_3, m.lit(0, 1), m.mux(sclr, m.lit(0, 1), full_part_4))));

  const clk_clock_3 = clk.asClock();
  const usedw_reg = m.reg("usedw_reg", 4, { clock: clk_clock_3 });
  m.dontTouch(usedw_reg);
  usedw.connect(usedw_reg);
  const usedw_part = rdreq.and(wrreq).and(empty);
  const usedw_part_1 = m.mux(full_part, usedw.add(m.lit(1, 4)).resize(4), m.mux(usedw_part, m.lit(1, 4), usedw));
  const usedw_part_2 = full_part_2.and(rd_index_part);
  const usedw_part_3 = m.mux(usedw_part_2, usedw.sub(m.lit(1, 4)).resize(4), usedw_part_1);
  m.at(source, 74, () => usedw_reg.connect(m.mux(rd_index_part_3, m.lit(0, 4), m.mux(sclr, m.lit(0, 4), usedw_part_3))));
}));
