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
// ao486/memory/avalon_mem.v:31 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "ao486/memory/avalon_mem.v";
export default defineModule("avalon_mem", m => m.at(source, 31, () => {
  const STATE_READ_DMA = 5;
  const STATE_WRITE_DMA = 4;
  const STATE_IDLE = 0;
  const STATE_READ = 2;
  const STATE_READ_CODE = 3;
  const STATE_WRITE = 1;

  const clk = m.input("clk", 1);
  const rst_n = m.input("rst_n", 1);
  const writeburst_do = m.input("writeburst_do", 1);
  const writeburst_done = m.output("writeburst_done", 1);
  const writeburst_address = m.input("writeburst_address", 32);
  const writeburst_length = m.input("writeburst_length", 3);
  const writeburst_data_in = m.input("writeburst_data_in", 32);
  const readburst_do = m.input("readburst_do", 1);
  const readburst_done = m.output("readburst_done", 1);
  const readburst_address = m.input("readburst_address", 32);
  const readburst_length = m.input("readburst_length", 4);
  const readburst_data_out = m.output("readburst_data_out", 96);
  const readcode_do = m.input("readcode_do", 1);
  const readcode_done = m.output("readcode_done", 1);
  const readcode_address = m.input("readcode_address", 32);
  const readcode_partial = m.output("readcode_partial", 32);
  const snoop_addr = m.output("snoop_addr", 26);
  const snoop_data = m.output("snoop_data", 32);
  const snoop_be = m.output("snoop_be", 4);
  const snoop_we = m.output("snoop_we", 1);
  const avm_address = m.output("avm_address", 30);
  const avm_writedata = m.output("avm_writedata", 32);
  const avm_byteenable = m.output("avm_byteenable", 4);
  const avm_burstcount = m.output("avm_burstcount", 4);
  const avm_write = m.output("avm_write", 1);
  const avm_read = m.output("avm_read", 1);
  const avm_waitrequest = m.input("avm_waitrequest", 1);
  const avm_readdatavalid = m.input("avm_readdatavalid", 1);
  const avm_readdata = m.input("avm_readdata", 32);
  const dma_address = m.input("dma_address", 24);
  const dma_16bit = m.input("dma_16bit", 1);
  const dma_write = m.input("dma_write", 1);
  const dma_writedata = m.input("dma_writedata", 16);
  const dma_read = m.input("dma_read", 1);
  const dma_readdata = m.output("dma_readdata", 16);
  const dma_readdatavalid = m.output("dma_readdatavalid", 1);
  const dma_waitrequest = m.output("dma_waitrequest", 1);

  const bus_0 = m.wire("bus_0", 32);
  const bus_1 = m.wire("bus_1", 32);
  const save_readburst = m.wire("save_readburst", 2);
  const counter = m.wire("counter", 3);
  const state = m.wire("state", 3);
  const byteenable_next = m.wire("byteenable_next", 4);
  const writeaddr_next = m.wire("writeaddr_next", 30);
  const writedata_next = m.wire("writedata_next", 32);
  const readburst_dword_length = m.wire("readburst_dword_length", 2);
  const readburst_data = m.wire("readburst_data", 96);
  const readaddrmux = m.wire("readaddrmux", 2);
  const len_be = m.wire("len_be", 7);
  const read_burst_byteenable = m.wire("read_burst_byteenable", 4);
  const writeburst_dword_length = m.wire("writeburst_dword_length", 2);
  const writeburst_byteenable_0 = m.wire("writeburst_byteenable_0", 4);
  const writeburst_byteenable_1 = m.wire("writeburst_byteenable_1", 4);
  const writeburst_data = m.wire("writeburst_data", 56);
  const dma_start = m.wire("dma_start", 1);

  const readburst_dword_length_part = readburst_address.bits(1, 0);
  const readburst_dword_length_part_1 = readburst_dword_length_part.neq(m.lit(0, 2));
  const readburst_dword_length_part_2 = readburst_length.eq(m.lit(8, 4)).and(readburst_dword_length_part_1);
  const readburst_dword_length_part_3 = readburst_address.bits(1).eq(m.lit(1, 1));
  const readburst_dword_length_part_4 = readburst_length.eq(m.lit(7, 4)).and(readburst_dword_length_part_3);
  const readburst_dword_length_part_5 = m.mux(readburst_dword_length_part_4, m.lit(3, 2), m.mux(readburst_dword_length_part_2, m.lit(3, 2), m.lit(2, 2)));
  const readburst_dword_length_part_6 = readburst_dword_length_part.eq(m.lit(3, 2));
  const readburst_dword_length_part_7 = readburst_length.eq(m.lit(6, 4)).and(readburst_dword_length_part_6);
  const readburst_dword_length_part_8 = m.mux(readburst_dword_length_part_7, m.lit(3, 2), readburst_dword_length_part_5);
  const readburst_dword_length_part_9 = m.mux(readburst_length.eq(m.lit(5, 4)), m.lit(2, 2), readburst_dword_length_part_8);
  const readburst_dword_length_part_10 = m.mux(readburst_length.leq(m.lit(4, 4)), m.lit(1, 2), readburst_dword_length_part_9);
  const readburst_dword_length_part_11 = readburst_length.eq(m.lit(4, 4)).and(readburst_dword_length_part_1);
  const readburst_dword_length_part_12 = m.mux(readburst_dword_length_part_11, m.lit(2, 2), readburst_dword_length_part_10);
  const readburst_dword_length_part_13 = readburst_length.eq(m.lit(3, 4)).and(readburst_dword_length_part_3);
  const readburst_dword_length_part_14 = m.mux(readburst_dword_length_part_13, m.lit(2, 2), readburst_dword_length_part_12);
  const readburst_dword_length_part_15 = readburst_length.eq(m.lit(2, 4)).and(readburst_dword_length_part_6);
  m.at(source, 115, () => readburst_dword_length.connect(m.mux(readburst_dword_length_part_15, m.lit(2, 2), readburst_dword_length_part_14)));
  const readburst_data_out_part = m.mux(readaddrmux.eq(m.lit(2, 2)), readburst_data.bits(79, 16).resize(96), readburst_data.bits(87, 24).resize(96));
  const readburst_data_out_part_1 = m.mux(readaddrmux.eq(m.lit(1, 2)), readburst_data.bits(71, 8).resize(96), readburst_data_out_part);
  m.at(source, 126, () => readburst_data_out.connect(m.mux(readaddrmux.eq(m.lit(0, 2)), readburst_data.bits(63, 0).resize(96), readburst_data_out_part_1)));
  const len_be_part = readburst_length.resize(32);
  const len_be_part_1 = len_be_part.eq(m.lit(3, 32));
  const len_be_part_2 = len_be_part.eq(m.lit(2, 32));
  const len_be_part_3 = m.mux(len_be_part_2, m.lit(24, 7), m.mux(len_be_part_1, m.lit(56, 7), m.lit(120, 7)));
  const len_be_part_4 = len_be_part.eq(m.lit(1, 32));
  m.at(source, 133, () => len_be.connect(m.mux(len_be_part_4, m.lit(8, 7), len_be_part_3)));
  const read_burst_byteenable_part = m.lit(2, 2).sub(readburst_dword_length_part.add(m.lit(3, 2)).resize(2)).resize(2);
  m.at(source, 142, () => read_burst_byteenable.connect(len_be.shr(read_burst_byteenable_part).bits(3, 0)));
  m.at(source, 146, () => readburst_data.connect(m.cat(
    avm_readdata, m.mux(save_readburst.andR().not(), avm_readdata, bus_0),
    m.mux(save_readburst.bits(1).not(), avm_readdata, bus_1)
  )));
  m.at(source, 147, () => readcode_partial.connect(avm_readdata));
  const writeburst_dword_length_part = writeburst_address.bits(1, 0);
  const writeburst_dword_length_part_1 = writeburst_length.eq(m.lit(4, 3));
  const writeburst_dword_length_part_2 = writeburst_dword_length_part_1.and(writeburst_dword_length_part.neq(m.lit(0, 2)));
  const writeburst_dword_length_part_3 = writeburst_length.eq(m.lit(3, 3));
  const writeburst_dword_length_part_4 = writeburst_dword_length_part_3.and(writeburst_address.bits(1).eq(m.lit(1, 1)));
  const writeburst_dword_length_part_5 = m.mux(writeburst_dword_length_part_4, m.lit(2, 2), m.mux(writeburst_dword_length_part_2, m.lit(2, 2), m.lit(1, 2)));
  const writeburst_dword_length_part_6 = writeburst_dword_length_part.eq(m.lit(3, 2));
  const writeburst_dword_length_part_7 = writeburst_length.eq(m.lit(2, 3));
  const writeburst_dword_length_part_8 = writeburst_dword_length_part_7.and(writeburst_dword_length_part_6);
  m.at(source, 156, () => writeburst_dword_length.connect(m.mux(writeburst_dword_length_part_8, m.lit(2, 2), writeburst_dword_length_part_5)));
  const writeburst_byteenable_0_part = writeburst_dword_length_part.eq(m.lit(0, 2));
  const writeburst_byteenable_0_part_1 = writeburst_byteenable_0_part.and(writeburst_dword_length_part_1);
  const writeburst_byteenable_0_part_2 = m.mux(writeburst_byteenable_0_part_1, m.lit(15, 4), m.lit(8, 4));
  const writeburst_byteenable_0_part_3 = writeburst_dword_length_part.eq(m.lit(2, 2));
  const writeburst_byteenable_0_part_4 = writeburst_byteenable_0_part_3.and(writeburst_length.geq(m.lit(2, 3)));
  const writeburst_byteenable_0_part_5 = m.mux(writeburst_byteenable_0_part_4, m.lit(12, 4), writeburst_byteenable_0_part_2);
  const writeburst_byteenable_0_part_6 = writeburst_dword_length_part.eq(m.lit(1, 2));
  const writeburst_byteenable_0_part_7 = writeburst_byteenable_0_part_6.and(writeburst_length.geq(m.lit(3, 3)));
  const writeburst_byteenable_0_part_8 = m.mux(writeburst_byteenable_0_part_7, m.lit(14, 4), writeburst_byteenable_0_part_5);
  const writeburst_byteenable_0_part_9 = writeburst_byteenable_0_part.and(writeburst_dword_length_part_3);
  const writeburst_byteenable_0_part_10 = m.mux(writeburst_byteenable_0_part_9, m.lit(7, 4), writeburst_byteenable_0_part_8);
  const writeburst_byteenable_0_part_11 = writeburst_byteenable_0_part_6.and(writeburst_dword_length_part_7);
  const writeburst_byteenable_0_part_12 = m.mux(writeburst_byteenable_0_part_11, m.lit(6, 4), writeburst_byteenable_0_part_10);
  const writeburst_byteenable_0_part_13 = writeburst_byteenable_0_part.and(writeburst_dword_length_part_7);
  const writeburst_byteenable_0_part_14 = m.mux(writeburst_byteenable_0_part_13, m.lit(3, 4), writeburst_byteenable_0_part_12);
  const writeburst_byteenable_0_part_15 = writeburst_length.eq(m.lit(1, 3));
  const writeburst_byteenable_0_part_16 = writeburst_byteenable_0_part_3.and(writeburst_byteenable_0_part_15);
  const writeburst_byteenable_0_part_17 = m.mux(writeburst_byteenable_0_part_16, m.lit(4, 4), writeburst_byteenable_0_part_14);
  const writeburst_byteenable_0_part_18 = writeburst_byteenable_0_part_6.and(writeburst_byteenable_0_part_15);
  const writeburst_byteenable_0_part_19 = m.mux(writeburst_byteenable_0_part_18, m.lit(2, 4), writeburst_byteenable_0_part_17);
  const writeburst_byteenable_0_part_20 = writeburst_byteenable_0_part.and(writeburst_byteenable_0_part_15);
  m.at(source, 162, () => writeburst_byteenable_0.connect(m.mux(writeburst_byteenable_0_part_20, m.lit(1, 4), writeburst_byteenable_0_part_19)));
  const writeburst_byteenable_1_part = writeburst_byteenable_0_part_3.and(writeburst_dword_length_part_1);
  const writeburst_byteenable_1_part_1 = writeburst_byteenable_0_part_6.and(writeburst_dword_length_part_1);
  const writeburst_byteenable_1_part_2 = m.mux(writeburst_byteenable_1_part_1, m.lit(1, 4), m.mux(writeburst_byteenable_1_part, m.lit(3, 4), m.lit(7, 4)));
  const writeburst_byteenable_1_part_3 = writeburst_dword_length_part_6.and(writeburst_dword_length_part_3);
  const writeburst_byteenable_1_part_4 = m.mux(writeburst_byteenable_1_part_3, m.lit(3, 4), writeburst_byteenable_1_part_2);
  const writeburst_byteenable_1_part_5 = writeburst_byteenable_0_part_3.and(writeburst_dword_length_part_3);
  const writeburst_byteenable_1_part_6 = m.mux(writeburst_byteenable_1_part_5, m.lit(1, 4), writeburst_byteenable_1_part_4);
  const writeburst_byteenable_1_part_7 = writeburst_dword_length_part_6.and(writeburst_dword_length_part_7);
  m.at(source, 174, () => writeburst_byteenable_1.connect(m.mux(writeburst_byteenable_1_part_7, m.lit(1, 4), writeburst_byteenable_1_part_6)));
  const writeburst_data_part = m.mux(writeburst_byteenable_0_part_3, m.cat(m.lit(0, 8), writeburst_data_in, m.lit(0, 16)), m.cat(writeburst_data_in, m.lit(0, 24)));
  const writeburst_data_part_1 = m.mux(writeburst_byteenable_0_part_6, m.cat(m.lit(0, 16), writeburst_data_in, m.lit(0, 8)), writeburst_data_part);
  m.at(source, 182, () => writeburst_data.connect(m.mux(writeburst_byteenable_0_part, m.cat(m.lit(0, 24), writeburst_data_in), writeburst_data_part_1)));
  const dma_readdata_part = dma_address.bits(1, 0);
  const dma_readdata_part_1 = avm_readdata.shr(m.cat(dma_readdata_part, m.lit(0, 3))).bits(7, 0);
  const dma_readdata_part_2 = dma_address.bits(1);
  const dma_readdata_part_3 = avm_readdata.shr(m.cat(dma_readdata_part_2, m.lit(0, 4))).bits(15, 0);
  m.at(source, 190, () => dma_readdata.connect(m.mux(dma_16bit, dma_readdata_part_3, dma_readdata_part_1.resize(16))));
  m.at(source, 191, () => dma_waitrequest.connect(state.neq(m.lit(STATE_READ_DMA, 3)).and(state.neq(m.lit(STATE_WRITE_DMA, 3)))));
  const dma_readdatavalid_part = state.eq(m.lit(STATE_READ_DMA, 3));
  m.at(source, 192, () => dma_readdatavalid.connect(dma_readdatavalid_part.and(avm_readdatavalid)));
  const writeburst_done_part = avm_waitrequest.not();
  const writeburst_done_part_1 = state.eq(m.lit(STATE_IDLE, 3));
  m.at(source, 194, () => writeburst_done.connect(writeburst_done_part_1.and(writeburst_do).and(writeburst_done_part)));
  const readburst_done_part = counter.eq(m.lit(0, 3));
  const readburst_done_part_1 = state.eq(m.lit(STATE_READ, 3));
  m.at(source, 195, () => readburst_done.connect(readburst_done_part_1.and(readburst_done_part).and(avm_readdatavalid)));
  const readcode_done_part = state.eq(m.lit(STATE_READ_CODE, 3));
  m.at(source, 196, () => readcode_done.connect(readcode_done_part.and(avm_readdatavalid)));
  const avm_address_part = m.mux(readcode_do, readcode_address.bits(31, 2), dma_address.bits(23, 2).resize(30));
  const avm_address_part_1 = m.mux(readburst_do, readburst_address.bits(31, 2), avm_address_part);
  const avm_address_part_2 = writeburst_address.bits(31, 2);
  const avm_address_part_3 = state.neq(m.lit(STATE_IDLE, 3));
  m.at(source, 198, () => avm_address.connect(m.mux(avm_address_part_3, writeaddr_next, m.mux(writeburst_do, avm_address_part_2, avm_address_part_1))));
  const avm_writedata_part = m.mux(dma_16bit, m.cat(...Array(2).fill(dma_writedata)), m.cat(...Array(4).fill(dma_writedata.bits(7, 0))));
  const avm_writedata_part_1 = m.mux(writeburst_do, writeburst_data.bits(31, 0), avm_writedata_part);
  m.at(source, 205, () => avm_writedata.connect(m.mux(avm_address_part_3, writedata_next, avm_writedata_part_1)));
  const avm_byteenable_part = dma_readdata_part_2.not();
  const avm_byteenable_part_1 = m.cat(dma_readdata_part_2, dma_readdata_part_2, avm_byteenable_part, avm_byteenable_part);
  const avm_byteenable_part_2 = m.mux(dma_16bit, avm_byteenable_part_1, m.lit(1, 4).shlWrap(dma_readdata_part));
  const avm_byteenable_part_3 = readburst_do.or(readcode_do);
  const avm_byteenable_part_4 = m.mux(avm_byteenable_part_3, read_burst_byteenable, avm_byteenable_part_2);
  const avm_byteenable_part_5 = m.mux(writeburst_do, writeburst_byteenable_0, avm_byteenable_part_4);
  m.at(source, 211, () => avm_byteenable.connect(m.mux(avm_address_part_3, byteenable_next, avm_byteenable_part_5)));
  m.at(source, 218, () => avm_burstcount.connect(m.mux(readburst_do, m.cat(m.lit(0, 2), readburst_dword_length), m.mux(readcode_do, m.lit(8, 4), m.lit(1, 4)))));
  m.at(source, 223, () => dma_start.connect(writeburst_do.or(readburst_do).or(readcode_do).not()));
  const avm_write_part = state.eq(m.lit(STATE_WRITE, 3));
  const avm_write_part_1 = writeburst_done_part_1.and(writeburst_do.or(dma_write.and(dma_start)));
  m.at(source, 224, () => avm_write.connect(rst_n.and(avm_write_part_1.or(avm_write_part))));
  const avm_read_part = writeburst_do.not();
  const avm_read_part_1 = rst_n.and(writeburst_done_part_1);
  m.at(source, 225, () => avm_read.connect(avm_read_part_1.and(avm_read_part).and(avm_byteenable_part_3.or(dma_read))));
  m.at(source, 227, () => snoop_addr.connect(avm_address.bits(25, 0)));
  m.at(source, 228, () => snoop_data.connect(avm_writedata));
  const snoop_be_part = m.mux(writeburst_do, writeburst_byteenable_0, avm_byteenable_part_2);
  m.at(source, 229, () => snoop_be.connect(m.mux(avm_address_part_3, byteenable_next, snoop_be_part)));
  m.at(source, 235, () => snoop_we.connect(avm_address.bits(29, 26).orR().not().and(writeburst_done_part).and(avm_write)));

  const clk_clock = clk.asClock();
  const state_reg = m.reg("state_reg", 3, { clock: clk_clock });
  m.dontTouch(state_reg);
  state.connect(state_reg);
  const state_part = m.mux(dma_readdatavalid_part, m.mux(avm_readdatavalid, m.lit(STATE_IDLE, 3), state), state);
  const state_part_1 = state.eq(m.lit(STATE_WRITE_DMA, 3));
  const state_part_2 = m.mux(avm_readdatavalid, m.mux(readburst_done_part, m.lit(STATE_IDLE, 3), state), state);
  const state_part_3 = m.mux(readcode_done_part, state_part_2, m.mux(state_part_1, m.lit(STATE_IDLE, 3), state_part));
  const state_part_4 = counter.orR();
  const state_part_5 = state_part_4.not();
  const state_part_6 = m.mux(avm_readdatavalid, m.mux(state_part_5, m.lit(STATE_IDLE, 3), state), state);
  const state_part_7 = m.mux(avm_write_part, m.mux(writeburst_done_part, m.lit(STATE_IDLE, 3), state), m.mux(readburst_done_part_1, state_part_6, state_part_3));
  const state_part_8 = m.mux(dma_write, m.lit(STATE_WRITE_DMA, 3), m.mux(dma_read, m.lit(STATE_READ_DMA, 3), state));
  const state_part_9 = m.mux(readburst_do, m.lit(STATE_READ, 3), m.mux(readcode_do, m.lit(STATE_READ_CODE, 3), state_part_8));
  const state_part_10 = writeburst_dword_length.gt(m.lit(1, 2));
  const state_part_11 = m.mux(writeburst_do, m.mux(state_part_10, m.lit(STATE_WRITE, 3), state), state_part_9);
  const state_part_12 = m.mux(writeburst_done_part_1, m.mux(writeburst_done_part, state_part_11, state), state_part_7);
  const state_part_13 = rst_n.not();
  m.at(source, 237, () => state_reg.connect(m.mux(state_part_13, m.lit(STATE_IDLE, 3), state_part_12)));
  const readaddrmux_reg = m.reg("readaddrmux_reg", 2, { clock: clk_clock });
  m.dontTouch(readaddrmux_reg);
  readaddrmux.connect(readaddrmux_reg);
  const readaddrmux_part = m.mux(writeburst_done_part_1, readburst_dword_length_part, readaddrmux);
  m.at(source, 237, () => readaddrmux_reg.connect(m.mux(state_part_13, readaddrmux, readaddrmux_part)));
  const writedata_next_reg = m.reg("writedata_next_reg", 32, { clock: clk_clock });
  m.dontTouch(writedata_next_reg);
  writedata_next.connect(writedata_next_reg);
  const writedata_next_part = m.mux(writeburst_do, m.cat(m.lit(0, 8), writeburst_data.bits(55, 32)), writedata_next);
  const writedata_next_part_1 = m.mux(writeburst_done_part, writedata_next_part, writedata_next);
  const writedata_next_part_2 = m.mux(writeburst_done_part_1, writedata_next_part_1, writedata_next);
  m.at(source, 237, () => writedata_next_reg.connect(m.mux(state_part_13, writedata_next, writedata_next_part_2)));
  const byteenable_next_reg = m.reg("byteenable_next_reg", 4, { clock: clk_clock });
  m.dontTouch(byteenable_next_reg);
  byteenable_next.connect(byteenable_next_reg);
  const byteenable_next_part = m.mux(writeburst_done_part, m.mux(writeburst_do, writeburst_byteenable_1, byteenable_next), byteenable_next);
  const byteenable_next_part_1 = m.mux(writeburst_done_part_1, byteenable_next_part, byteenable_next);
  m.at(source, 237, () => byteenable_next_reg.connect(m.mux(state_part_13, byteenable_next, byteenable_next_part_1)));
  const writeaddr_next_reg = m.reg("writeaddr_next_reg", 30, { clock: clk_clock });
  m.dontTouch(writeaddr_next_reg);
  writeaddr_next.connect(writeaddr_next_reg);
  const writeaddr_next_part = m.mux(writeburst_do, avm_address_part_2.add(m.lit(1, 30)).resize(30), writeaddr_next);
  const writeaddr_next_part_1 = m.mux(writeburst_done_part, writeaddr_next_part, writeaddr_next);
  const writeaddr_next_part_2 = m.mux(writeburst_done_part_1, writeaddr_next_part_1, writeaddr_next);
  m.at(source, 237, () => writeaddr_next_reg.connect(m.mux(state_part_13, writeaddr_next, writeaddr_next_part_2)));
  const counter_reg = m.reg("counter_reg", 3, { clock: clk_clock });
  m.dontTouch(counter_reg);
  counter.connect(counter_reg);
  const counter_part = m.mux(avm_readdatavalid, counter.sub(m.lit(1, 3)).resize(3), counter);
  const counter_part_1 = m.mux(readburst_done_part_1, counter_part, m.mux(readcode_done_part, counter_part, counter));
  const counter_part_2 = m.mux(readburst_do, readburst_dword_length.resize(3).sub(m.lit(1, 3)).resize(3), m.mux(readcode_do, m.lit(7, 3), counter));
  const counter_part_3 = m.mux(writeburst_done_part, m.mux(writeburst_do, counter, counter_part_2), counter);
  const counter_part_4 = m.mux(writeburst_done_part_1, counter_part_3, m.mux(avm_write_part, counter, counter_part_1));
  m.at(source, 237, () => counter_reg.connect(m.mux(state_part_13, counter, counter_part_4)));
  const save_readburst_reg = m.reg("save_readburst_reg", 2, { clock: clk_clock });
  m.dontTouch(save_readburst_reg);
  save_readburst.connect(save_readburst_reg);
  const save_readburst_part = m.mux(writeburst_do, save_readburst, m.mux(readburst_do, readburst_dword_length, save_readburst));
  const save_readburst_part_1 = m.mux(writeburst_done_part, save_readburst_part, save_readburst);
  const save_readburst_part_2 = m.mux(writeburst_done_part_1, save_readburst_part_1, save_readburst);
  m.at(source, 237, () => save_readburst_reg.connect(m.mux(state_part_13, save_readburst, save_readburst_part_2)));
  const bus_1_reg = m.reg("bus_1_reg", 32, { clock: clk_clock });
  m.dontTouch(bus_1_reg);
  bus_1.connect(bus_1_reg);
  const bus_1_part = counter.eq(m.lit(2, 3)).or(save_readburst.eq(m.lit(2, 2)));
  const bus_1_part_1 = m.mux(state_part_5, bus_1, m.mux(bus_1_part, avm_readdata, bus_1));
  const bus_1_part_2 = m.mux(readburst_done_part_1, m.mux(avm_readdatavalid, bus_1_part_1, bus_1), bus_1);
  const bus_1_part_3 = m.mux(writeburst_done_part_1, bus_1, m.mux(avm_write_part, bus_1, bus_1_part_2));
  m.at(source, 237, () => bus_1_reg.connect(m.mux(state_part_13, bus_1, bus_1_part_3)));
  const bus_0_reg = m.reg("bus_0_reg", 32, { clock: clk_clock });
  m.dontTouch(bus_0_reg);
  bus_0.connect(bus_0_reg);
  const bus_0_part = m.mux(avm_readdatavalid, m.mux(state_part_5, bus_0, avm_readdata), bus_0);
  const bus_0_part_1 = m.mux(avm_write_part, bus_0, m.mux(readburst_done_part_1, bus_0_part, bus_0));
  m.at(source, 237, () => bus_0_reg.connect(m.mux(state_part_13, bus_0, m.mux(writeburst_done_part_1, bus_0, bus_0_part_1))));
}));
