//////////////////////////////////////////////////////////////////////////////////
// Company:  (C) Athree, 2009
// Engineer: Dmitry Rozhdestvenskiy
// Email dmitry.rozhdestvenskiy@srisc.com dmitryr@a3.spb.ru divx4log@narod.ru
//
// Design Name:    Bridge from SPARC Core to Wishbone Master
// Module Name:    os2wb
// Project Name:   SPARC SoC single-core
//
// LICENSE:
// This is a Free Hardware Design; you can redistribute it and/or
// modify it under the terms of the GNU General Public License
// version 2 as published by the Free Software Foundation.
// The above named program is distributed in the hope that it will
// be useful, but WITHOUT ANY WARRANTY; without even the implied
// warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
// See the GNU General Public License for more details.
//
//////////////////////////////////////////////////////////////////////////////////

// Modified 2027-01-02 by circtio. Translated from W1 RTL to JavaScript for two-state simulation.
// os2wb/os2wb_dual.v:21 (fixed configuration)
import { defineModule } from '@circt/circt';
import pcx_fifoModule from './pcx_fifo.mjs';
import l1dirModule from './l1dir.mjs';

const source = "os2wb/os2wb_dual.v";
export default defineModule("os2wb_dual", m => m.at(source, 21, () => {
  const clk = m.input("clk", 1);
  const rstn = m.input("rstn", 1);
  const pcx_req = m.input("pcx_req", 5);
  const pcx_atom = m.input("pcx_atom", 1);
  const pcx_data = m.input("pcx_data", 124);
  const pcx_grant = m.output("pcx_grant", 5);
  const cpx_ready = m.output("cpx_ready", 1);
  const cpx_packet = m.output("cpx_packet", 145);
  const pcx1_req = m.input("pcx1_req", 5);
  const pcx1_atom = m.input("pcx1_atom", 1);
  const pcx1_data = m.input("pcx1_data", 124);
  const pcx1_grant = m.output("pcx1_grant", 5);
  const cpx1_ready = m.output("cpx1_ready", 1);
  const cpx1_packet = m.output("cpx1_packet", 145);
  const wb_data_i = m.input("wb_data_i", 64);
  const wb_ack = m.input("wb_ack", 1);
  const wb_cycle = m.output("wb_cycle", 1);
  const wb_strobe = m.output("wb_strobe", 1);
  const wb_we = m.output("wb_we", 1);
  const wb_sel = m.output("wb_sel", 8);
  const wb_addr = m.output("wb_addr", 64);
  const wb_data_o = m.output("wb_data_o", 64);
  const fp_pcx = m.output("fp_pcx", 124);
  const fp_req = m.output("fp_req", 1);
  const fp_cpx = m.input("fp_cpx", 145);
  const fp_rdy = m.input("fp_rdy", 1);
  const eth_int = m.input("eth_int", 1);

  const pcx_packet_d = m.wire("pcx_packet_d", 124);
  const pcx_packet_2nd = m.wire("pcx_packet_2nd", 124);
  const pcx_req_d = m.wire("pcx_req_d", 5);
  const pcx_atom_d = m.wire("pcx_atom_d", 1);
  const state = m.wire("state", 5);
  const cpx_packet_1 = m.wire("cpx_packet_1", 145);
  const cpx_packet_2 = m.wire("cpx_packet_2", 145);
  const cpx_two_packet = m.wire("cpx_two_packet", 1);
  const inval_vect0 = m.wire("inval_vect0", 112);
  const inval_vect1 = m.wire("inval_vect1", 112);
  const othercachehit = m.wire("othercachehit", 2);
  const othercpuhit = m.wire("othercpuhit", 2);
  const wayval0 = m.wire("wayval0", 2);
  const wayval1 = m.wire("wayval1", 2);
  const cache_init = m.wire("cache_init", 1);
  const multi_hit = m.wire("multi_hit", 1);
  const multi_hit1 = m.wire("multi_hit1", 1);
  const eth_int_d = m.wire("eth_int_d", 1);
  const eth_int_send = m.wire("eth_int_send", 1);
  const eth_int_sent = m.wire("eth_int_sent", 1);
  const cnt = m.wire("cnt", 4);
  const pcx_data_fifo = m.wire("pcx_data_fifo", 130);
  const pcx_fifo_empty = m.wire("pcx_fifo_empty", 1);
  const pcx_req_1 = m.wire("pcx_req_1", 5);
  const pcx_req_2 = m.wire("pcx_req_2", 5);
  const pcx_atom_1 = m.wire("pcx_atom_1", 1);
  const pcx_atom_2 = m.wire("pcx_atom_2", 1);
  const pcx_data_123_d = m.wire("pcx_data_123_d", 1);
  const pcx1_data_fifo = m.wire("pcx1_data_fifo", 130);
  const pcx1_fifo_empty = m.wire("pcx1_fifo_empty", 1);
  const pcx1_req_1 = m.wire("pcx1_req_1", 5);
  const pcx1_req_2 = m.wire("pcx1_req_2", 5);
  const pcx1_atom_1 = m.wire("pcx1_atom_1", 1);
  const pcx1_atom_2 = m.wire("pcx1_atom_2", 1);
  const pcx1_data_123_d = m.wire("pcx1_data_123_d", 1);
  const fifo_rd = m.wire("fifo_rd", 1);
  const fifo_rd1 = m.wire("fifo_rd1", 1);
  const cpu = m.wire("cpu", 1);
  const cpu2 = m.wire("cpu2", 1);
  const wb_ack_d = m.wire("wb_ack_d", 1);
  const pcx_packet = m.wire("pcx_packet", 124);
  const ready = m.wire("ready", 1);
  const pcx_fifo_inst_aclr = m.wire("pcx_fifo_inst_aclr", 1);
  const pcx_fifo_inst_data = m.wire("pcx_fifo_inst_data", 130);
  const pcx_fifo_inst_wrreq = m.wire("pcx_fifo_inst_wrreq", 1);
  const pcx_fifo_inst1_aclr = m.wire("pcx_fifo_inst1_aclr", 1);
  const pcx_fifo_inst1_data = m.wire("pcx_fifo_inst1_data", 130);
  const pcx_fifo_inst1_wrreq = m.wire("pcx_fifo_inst1_wrreq", 1);
  const l1dir_inst_reset = m.wire("l1dir_inst_reset", 1);
  const l1dir_inst_strobe = m.wire("l1dir_inst_strobe", 1);
  const l1dir_inst_way = m.wire("l1dir_inst_way", 2);
  const l1dir_inst_address = m.wire("l1dir_inst_address", 40);
  const l1dir_inst_load = m.wire("l1dir_inst_load", 1);
  const l1dir_inst_ifill = m.wire("l1dir_inst_ifill", 1);
  const l1dir_inst_store = m.wire("l1dir_inst_store", 1);
  const l1dir_inst_cas = m.wire("l1dir_inst_cas", 1);
  const l1dir_inst_swap = m.wire("l1dir_inst_swap", 1);
  const l1dir_inst_strload = m.wire("l1dir_inst_strload", 1);
  const l1dir_inst_strstore = m.wire("l1dir_inst_strstore", 1);
  const l1dir_inst_cacheable = m.wire("l1dir_inst_cacheable", 1);
  const l1dir_inst_prefetch = m.wire("l1dir_inst_prefetch", 1);
  const l1dir_inst_invalidate = m.wire("l1dir_inst_invalidate", 1);
  const l1dir_inst_blockstore = m.wire("l1dir_inst_blockstore", 1);

  const pcx_fifo_inst = m.instance("pcx_fifo_inst", pcx_fifoModule);
  pcx_fifo_inst.field("aclr").connect(pcx_fifo_inst_aclr);
  pcx_fifo_inst.field("clock").connect(clk);
  pcx_fifo_inst.field("data").connect(pcx_fifo_inst_data);
  pcx_fifo_inst.field("rdreq").connect(fifo_rd);
  pcx_fifo_inst.field("wrreq").connect(pcx_fifo_inst_wrreq);
  pcx_fifo_empty.connect(pcx_fifo_inst.field("empty"));
  pcx_data_fifo.connect(pcx_fifo_inst.field("q"));

  const pcx_fifo_inst1 = m.instance("pcx_fifo_inst1", pcx_fifoModule);
  pcx_fifo_inst1.field("aclr").connect(pcx_fifo_inst1_aclr);
  pcx_fifo_inst1.field("clock").connect(clk);
  pcx_fifo_inst1.field("data").connect(pcx_fifo_inst1_data);
  pcx_fifo_inst1.field("rdreq").connect(fifo_rd1);
  pcx_fifo_inst1.field("wrreq").connect(pcx_fifo_inst1_wrreq);
  pcx1_fifo_empty.connect(pcx_fifo_inst1.field("empty"));
  pcx1_data_fifo.connect(pcx_fifo_inst1.field("q"));

  const l1dir_inst = m.instance("l1dir_inst", l1dirModule);
  l1dir_inst.field("clk").connect(clk);
  l1dir_inst.field("reset").connect(l1dir_inst_reset);
  l1dir_inst.field("cpu").connect(cpu);
  l1dir_inst.field("strobe").connect(l1dir_inst_strobe);
  l1dir_inst.field("way").connect(l1dir_inst_way);
  l1dir_inst.field("address").connect(l1dir_inst_address);
  l1dir_inst.field("load").connect(l1dir_inst_load);
  l1dir_inst.field("ifill").connect(l1dir_inst_ifill);
  l1dir_inst.field("store").connect(l1dir_inst_store);
  l1dir_inst.field("cas").connect(l1dir_inst_cas);
  l1dir_inst.field("swap").connect(l1dir_inst_swap);
  l1dir_inst.field("strload").connect(l1dir_inst_strload);
  l1dir_inst.field("strstore").connect(l1dir_inst_strstore);
  l1dir_inst.field("cacheable").connect(l1dir_inst_cacheable);
  l1dir_inst.field("prefetch").connect(l1dir_inst_prefetch);
  l1dir_inst.field("invalidate").connect(l1dir_inst_invalidate);
  l1dir_inst.field("blockstore").connect(l1dir_inst_blockstore);
  inval_vect0.connect(l1dir_inst.field("inval_vect0"));
  inval_vect1.connect(l1dir_inst.field("inval_vect1"));
  othercachehit.connect(l1dir_inst.field("othercachehit"));
  othercpuhit.connect(l1dir_inst.field("othercpuhit"));
  wayval0.connect(l1dir_inst.field("wayval0"));
  wayval1.connect(l1dir_inst.field("wayval1"));
  ready.connect(l1dir_inst.field("ready"));

  m.at(source, 219, () => pcx_packet.connect(m.mux(cpu, pcx1_data_fifo.bits(123, 0), pcx_data_fifo.bits(123, 0))));
  const pcx_fifo_inst_aclr_part = rstn.not();
  pcx_fifo_inst_aclr.connect(pcx_fifo_inst_aclr_part);
  pcx_fifo_inst_data.connect(m.cat(pcx_atom_1, pcx_req_1, pcx_data));
  pcx_fifo_inst_wrreq.connect(pcx_req_1.neq(m.lit(0, 5)).and(pcx_data.bits(123)).or(pcx_atom_2.and(pcx_data_123_d)));
  pcx_fifo_inst1_aclr.connect(pcx_fifo_inst_aclr_part);
  pcx_fifo_inst1_data.connect(m.cat(pcx1_atom_1, pcx1_req_1, pcx1_data));
  pcx_fifo_inst1_wrreq.connect(pcx1_req_1.neq(m.lit(0, 5)).and(pcx1_data.bits(123)).or(pcx1_atom_2.and(pcx1_data_123_d)));
  l1dir_inst_reset.connect(pcx_fifo_inst_aclr_part);
  const l1dir_inst_strobe_part = state.eq(m.lit(8, 5));
  l1dir_inst_strobe.connect(l1dir_inst_strobe_part);
  l1dir_inst_way.connect(pcx_packet.bits(108, 107));
  l1dir_inst_address.connect(pcx_packet.bits(103, 64));
  const l1dir_inst_load_part = pcx_packet.bits(122, 118);
  l1dir_inst_load.connect(l1dir_inst_load_part.eq(m.lit(0, 5)));
  l1dir_inst_ifill.connect(l1dir_inst_load_part.eq(m.lit(16, 5)));
  l1dir_inst_store.connect(l1dir_inst_load_part.eq(m.lit(1, 5)));
  l1dir_inst_cas.connect(l1dir_inst_load_part.eq(m.lit(2, 5)));
  l1dir_inst_swap.connect(l1dir_inst_load_part.eq(m.lit(6, 5)));
  l1dir_inst_strload.connect(l1dir_inst_load_part.eq(m.lit(4, 5)));
  l1dir_inst_strstore.connect(l1dir_inst_load_part.eq(m.lit(5, 5)));
  const l1dir_inst_cacheable_part = pcx_req_d.bits(4);
  const l1dir_inst_cacheable_part_1 = l1dir_inst_cacheable_part.not();
  l1dir_inst_cacheable.connect(pcx_packet.bits(117).not().and(l1dir_inst_cacheable_part_1));
  l1dir_inst_prefetch.connect(pcx_packet.bits(110));
  l1dir_inst_invalidate.connect(pcx_packet.bits(111));
  l1dir_inst_blockstore.connect(pcx_packet.bits(109).or(pcx_packet.bits(110)));

  const clk_clock = clk.asClock();
  const pcx_req_1_reg = m.reg("pcx_req_1_reg", 5, { clock: clk_clock });
  m.dontTouch(pcx_req_1_reg);
  pcx_req_1.connect(pcx_req_1_reg);
  m.at(source, 145, () => pcx_req_1_reg.connect(pcx_req));
  const pcx_atom_1_reg = m.reg("pcx_atom_1_reg", 1, { clock: clk_clock });
  m.dontTouch(pcx_atom_1_reg);
  pcx_atom_1.connect(pcx_atom_1_reg);
  m.at(source, 145, () => pcx_atom_1_reg.connect(pcx_atom));
  const pcx_atom_2_reg = m.reg("pcx_atom_2_reg", 1, { clock: clk_clock });
  m.dontTouch(pcx_atom_2_reg);
  pcx_atom_2.connect(pcx_atom_2_reg);
  m.at(source, 145, () => pcx_atom_2_reg.connect(pcx_atom_1));
  const pcx_req_2_reg = m.reg("pcx_req_2_reg", 5, { clock: clk_clock });
  m.dontTouch(pcx_req_2_reg);
  pcx_req_2.connect(pcx_req_2_reg);
  m.at(source, 145, () => pcx_req_2_reg.connect(m.mux(pcx_atom_1, pcx_req_1, m.lit(0, 5))));
  const pcx_grant_reg = m.reg("pcx_grant_reg", 5, { clock: clk_clock });
  m.dontTouch(pcx_grant_reg);
  pcx_grant.connect(pcx_grant_reg);
  m.at(source, 145, () => pcx_grant_reg.connect(pcx_req_1.or(pcx_req_2)));
  const pcx_data_123_d_reg = m.reg("pcx_data_123_d_reg", 1, { clock: clk_clock });
  m.dontTouch(pcx_data_123_d_reg);
  pcx_data_123_d.connect(pcx_data_123_d_reg);
  m.at(source, 145, () => pcx_data_123_d_reg.connect(pcx_data.bits(123)));
  const pcx1_req_1_reg = m.reg("pcx1_req_1_reg", 5, { clock: clk_clock });
  m.dontTouch(pcx1_req_1_reg);
  pcx1_req_1.connect(pcx1_req_1_reg);
  m.at(source, 145, () => pcx1_req_1_reg.connect(pcx1_req));
  const pcx1_atom_1_reg = m.reg("pcx1_atom_1_reg", 1, { clock: clk_clock });
  m.dontTouch(pcx1_atom_1_reg);
  pcx1_atom_1.connect(pcx1_atom_1_reg);
  m.at(source, 145, () => pcx1_atom_1_reg.connect(pcx1_atom));
  const pcx1_atom_2_reg = m.reg("pcx1_atom_2_reg", 1, { clock: clk_clock });
  m.dontTouch(pcx1_atom_2_reg);
  pcx1_atom_2.connect(pcx1_atom_2_reg);
  m.at(source, 145, () => pcx1_atom_2_reg.connect(pcx1_atom_1));
  const pcx1_req_2_reg = m.reg("pcx1_req_2_reg", 5, { clock: clk_clock });
  m.dontTouch(pcx1_req_2_reg);
  pcx1_req_2.connect(pcx1_req_2_reg);
  m.at(source, 145, () => pcx1_req_2_reg.connect(m.mux(pcx1_atom_1, pcx1_req_1, m.lit(0, 5))));
  const pcx1_grant_reg = m.reg("pcx1_grant_reg", 5, { clock: clk_clock });
  m.dontTouch(pcx1_grant_reg);
  pcx1_grant.connect(pcx1_grant_reg);
  m.at(source, 145, () => pcx1_grant_reg.connect(pcx1_req_1.or(pcx1_req_2)));
  const pcx1_data_123_d_reg = m.reg("pcx1_data_123_d_reg", 1, { clock: clk_clock });
  m.dontTouch(pcx1_data_123_d_reg);
  pcx1_data_123_d.connect(pcx1_data_123_d_reg);
  m.at(source, 145, () => pcx1_data_123_d_reg.connect(pcx1_data.bits(123)));

  const clk_clock_1 = clk.asClock();
  const wb_ack_d_reg = m.reg("wb_ack_d_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(wb_ack_d_reg);
  wb_ack_d.connect(wb_ack_d_reg);
  m.at(source, 202, () => wb_ack_d_reg.connect(m.mux(pcx_fifo_inst_aclr_part, wb_ack_d, wb_ack)));
  const eth_int_d_reg = m.reg("eth_int_d_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(eth_int_d_reg);
  eth_int_d.connect(eth_int_d_reg);
  m.at(source, 202, () => eth_int_d_reg.connect(m.mux(pcx_fifo_inst_aclr_part, eth_int_d, eth_int)));
  const eth_int_send_reg = m.reg("eth_int_send_reg", 1, { clock: clk_clock_1, reset: rstn.not().asAsyncReset(), init: 0 });
  m.dontTouch(eth_int_send_reg);
  eth_int_send.connect(eth_int_send_reg);
  const eth_int_send_part = eth_int.and(eth_int_d.not());
  m.at(source, 202, () => eth_int_send_reg.connect(m.mux(eth_int_send_part, m.lit(1, 1), m.mux(eth_int_sent, m.lit(0, 1), eth_int_send))));

  const clk_clock_2 = clk.asClock();
  const wb_cycle_reg = m.reg("wb_cycle_reg", 1, { clock: clk_clock_2, reset: rstn.not().asAsyncReset(), init: 0 });
  m.dontTouch(wb_cycle_reg);
  wb_cycle.connect(wb_cycle_reg);
  const wb_cycle_part = pcx_packet_d.bits(103, 64);
  const wb_cycle_part_1 = wb_addr.bits(39, 0).lt(wb_cycle_part.add(m.lit(56, 40)).resize(40));
  const wb_cycle_part_2 = m.mux(wb_ack, m.mux(wb_cycle_part_1, wb_cycle, m.lit(0, 1)), wb_cycle);
  const wb_cycle_part_3 = state.eq(m.lit(19, 5));
  const wb_cycle_part_4 = state.eq(m.lit(18, 5));
  const wb_cycle_part_5 = m.mux(wb_cycle_part_4, wb_cycle, m.mux(wb_cycle_part_3, wb_cycle_part_2, wb_cycle));
  const wb_cycle_part_6 = wb_ack.resize(32).eq(m.lit(1, 32));
  const wb_cycle_part_7 = state.eq(m.lit(17, 5));
  const wb_cycle_part_8 = m.mux(wb_cycle_part_7, m.mux(wb_cycle_part_6, m.lit(0, 1), wb_cycle), wb_cycle_part_5);
  const wb_cycle_part_9 = state.eq(m.lit(16, 5));
  const wb_cycle_part_10 = pcx_packet_d.bits(122, 118);
  const wb_cycle_part_11 = wb_cycle_part_10.eq(m.lit(16, 5));
  const wb_cycle_part_12 = m.mux(wb_cycle_part_6, m.mux(wb_cycle_part_11, wb_cycle, m.lit(0, 1)), wb_cycle);
  const wb_cycle_part_13 = state.eq(m.lit(15, 5));
  const wb_cycle_part_14 = m.mux(wb_cycle_part_13, wb_cycle_part_12, m.mux(wb_cycle_part_9, wb_cycle, wb_cycle_part_8));
  const wb_cycle_part_15 = state.eq(m.lit(14, 5));
  const wb_cycle_part_16 = state.eq(m.lit(31, 5));
  const wb_cycle_part_17 = m.mux(wb_cycle_part_16, wb_cycle, m.mux(wb_cycle_part_15, wb_cycle, wb_cycle_part_14));
  const wb_cycle_part_18 = wb_cycle_part_10.neq(m.lit(0, 5)).and(wb_cycle_part_10.neq(m.lit(4, 5)));
  const wb_cycle_part_19 = m.mux(wb_cycle_part_6, m.mux(wb_cycle_part_18, wb_cycle, m.lit(0, 1)), wb_cycle);
  const wb_cycle_part_20 = state.eq(m.lit(13, 5));
  const wb_cycle_part_21 = state.eq(m.lit(12, 5));
  const wb_cycle_part_22 = m.mux(wb_cycle_part_21, wb_cycle, m.mux(wb_cycle_part_20, wb_cycle_part_19, wb_cycle_part_17));
  const wb_cycle_part_23 = m.mux(wb_cycle_part_11, m.mux(l1dir_inst_cacheable_part, m.lit(0, 1), wb_cycle), m.lit(0, 1));
  const wb_cycle_part_24 = wb_cycle_part_10.eq(m.lit(6, 5));
  const wb_cycle_part_25 = wb_cycle_part_10.eq(m.lit(5, 5));
  const wb_cycle_part_26 = m.mux(wb_cycle_part_25, m.lit(0, 1), m.mux(wb_cycle_part_24, wb_cycle, wb_cycle_part_23));
  const wb_cycle_part_27 = wb_cycle_part_10.eq(m.lit(4, 5));
  const wb_cycle_part_28 = wb_cycle_part_10.eq(m.lit(2, 5));
  const wb_cycle_part_29 = m.mux(wb_cycle_part_28, wb_cycle, m.mux(wb_cycle_part_27, wb_cycle, wb_cycle_part_26));
  const wb_cycle_part_30 = wb_cycle_part_10.eq(m.lit(1, 5));
  const wb_cycle_part_31 = wb_cycle_part_10.eq(m.lit(0, 5));
  const wb_cycle_part_32 = m.mux(wb_cycle_part_31, m.mux(l1dir_inst_cacheable_part_1, wb_cycle, m.lit(0, 1)), m.mux(wb_cycle_part_30, m.lit(0, 1), wb_cycle_part_29));
  const wb_cycle_part_33 = wb_ack.or(wb_ack_d);
  const wb_cycle_part_34 = state.eq(m.lit(23, 5));
  const wb_cycle_part_35 = m.mux(wb_cycle_part_34, m.mux(wb_cycle_part_33, wb_cycle_part_32, wb_cycle), wb_cycle_part_22);
  const wb_cycle_part_36 = state.eq(m.lit(11, 5));
  const wb_cycle_part_37 = wb_cycle_part_10.neq(m.lit(9, 5));
  const wb_cycle_part_38 = pcx_packet_d.bits(111).eq(m.lit(1, 1));
  const wb_cycle_part_39 = m.mux(wb_cycle_part_38, wb_cycle, m.mux(wb_cycle_part_37, m.lit(1, 1), wb_cycle));
  const wb_cycle_part_40 = state.eq(m.lit(10, 5));
  const wb_cycle_part_41 = m.mux(wb_cycle_part_40, wb_cycle_part_39, m.mux(wb_cycle_part_36, wb_cycle, wb_cycle_part_35));
  const wb_cycle_part_42 = state.eq(m.lit(9, 5));
  const wb_cycle_part_43 = m.mux(l1dir_inst_strobe_part, wb_cycle, m.mux(wb_cycle_part_42, wb_cycle, wb_cycle_part_41));
  const wb_cycle_part_44 = state.eq(m.lit(7, 5));
  const wb_cycle_part_45 = state.eq(m.lit(6, 5));
  const wb_cycle_part_46 = m.mux(wb_cycle_part_45, wb_cycle, m.mux(wb_cycle_part_44, wb_cycle, wb_cycle_part_43));
  const wb_cycle_part_47 = wb_addr.lt(m.lit(24, 64));
  const wb_cycle_part_48 = m.mux(wb_ack, m.mux(wb_cycle_part_47, wb_cycle, m.lit(0, 1)), wb_cycle);
  const wb_cycle_part_49 = state.eq(m.lit(5, 5));
  const wb_cycle_part_50 = state.eq(m.lit(4, 5));
  const wb_cycle_part_51 = m.mux(wb_cycle_part_50, m.lit(1, 1), m.mux(wb_cycle_part_49, wb_cycle_part_48, wb_cycle_part_46));
  const wb_cycle_part_52 = state.eq(m.lit(3, 5));
  const wb_cycle_part_53 = state.eq(m.lit(2, 5));
  const wb_cycle_part_54 = m.mux(wb_cycle_part_53, m.lit(1, 1), m.mux(wb_cycle_part_52, wb_cycle_part_48, wb_cycle_part_51));
  const wb_cycle_part_55 = state.eq(m.lit(1, 5));
  const wb_cycle_part_56 = state.eq(m.lit(0, 5));
  m.at(source, 223, () => wb_cycle_reg.connect(m.mux(wb_cycle_part_56, m.lit(1, 1), m.mux(wb_cycle_part_55, wb_cycle_part_48, wb_cycle_part_54))));
  const wb_strobe_reg = m.reg("wb_strobe_reg", 1, { clock: clk_clock_2, reset: rstn.not().asAsyncReset(), init: 0 });
  m.dontTouch(wb_strobe_reg);
  wb_strobe.connect(wb_strobe_reg);
  const wb_strobe_part = state.eq(m.lit(20, 5));
  const wb_strobe_part_1 = m.mux(wb_ack, m.lit(0, 1), wb_strobe);
  const wb_strobe_part_2 = m.mux(wb_cycle_part_3, wb_strobe_part_1, m.mux(wb_strobe_part, m.lit(1, 1), wb_strobe));
  const wb_strobe_part_3 = m.mux(wb_cycle_part_6, m.lit(0, 1), wb_strobe);
  const wb_strobe_part_4 = m.mux(wb_cycle_part_7, wb_strobe_part_3, m.mux(wb_cycle_part_4, m.lit(1, 1), wb_strobe_part_2));
  const wb_strobe_part_5 = m.mux(wb_cycle_part_13, wb_strobe_part_3, m.mux(wb_cycle_part_9, m.lit(1, 1), wb_strobe_part_4));
  const wb_strobe_part_6 = m.mux(wb_cycle_part_16, wb_strobe, m.mux(wb_cycle_part_15, m.lit(1, 1), wb_strobe_part_5));
  const wb_strobe_part_7 = m.mux(wb_cycle_part_21, m.lit(1, 1), m.mux(wb_cycle_part_20, wb_strobe_part_3, wb_strobe_part_6));
  const wb_strobe_part_8 = m.mux(wb_cycle_part_34, m.mux(wb_cycle_part_33, m.lit(0, 1), wb_strobe), wb_strobe_part_7);
  const wb_strobe_part_9 = m.mux(wb_cycle_part_38, wb_strobe, m.mux(wb_cycle_part_37, m.lit(1, 1), wb_strobe));
  const wb_strobe_part_10 = m.mux(wb_cycle_part_40, wb_strobe_part_9, m.mux(wb_cycle_part_36, wb_strobe, wb_strobe_part_8));
  const wb_strobe_part_11 = m.mux(l1dir_inst_strobe_part, wb_strobe, m.mux(wb_cycle_part_42, wb_strobe, wb_strobe_part_10));
  const wb_strobe_part_12 = m.mux(wb_cycle_part_45, wb_strobe, m.mux(wb_cycle_part_44, wb_strobe, wb_strobe_part_11));
  const wb_strobe_part_13 = m.mux(wb_cycle_part_50, m.lit(1, 1), m.mux(wb_cycle_part_49, wb_strobe_part_1, wb_strobe_part_12));
  const wb_strobe_part_14 = m.mux(wb_cycle_part_53, m.lit(1, 1), m.mux(wb_cycle_part_52, wb_strobe_part_1, wb_strobe_part_13));
  m.at(source, 223, () => wb_strobe_reg.connect(m.mux(wb_cycle_part_56, m.lit(1, 1), m.mux(wb_cycle_part_55, wb_strobe_part_1, wb_strobe_part_14))));
  const wb_sel_reg = m.reg("wb_sel_reg", 8, { clock: clk_clock_2, reset: rstn.not().asAsyncReset(), init: 0 });
  m.dontTouch(wb_sel_reg);
  wb_sel.connect(wb_sel_reg);
  const wb_sel_part = state.eq(m.lit(22, 5));
  const wb_sel_part_1 = multi_hit.or(multi_hit1);
  const wb_sel_part_2 = state.eq(m.lit(21, 5));
  const wb_sel_part_3 = m.mux(wb_sel_part_2, m.mux(wb_sel_part_1, m.lit(17, 8), wb_sel), m.mux(wb_sel_part, wb_sel, m.lit(165, 8)));
  const wb_sel_part_4 = state.eq(m.lit(30, 5));
  const wb_sel_part_5 = state.eq(m.lit(29, 5));
  const wb_sel_part_6 = m.mux(wb_sel_part_5, wb_sel, m.mux(wb_sel_part_4, wb_sel, wb_sel_part_3));
  const wb_sel_part_7 = state.eq(m.lit(28, 5));
  const wb_sel_part_8 = state.eq(m.lit(27, 5));
  const wb_sel_part_9 = m.mux(wb_sel_part_8, m.lit(36, 8), m.mux(wb_sel_part_7, wb_sel, wb_sel_part_6));
  const wb_sel_part_10 = state.eq(m.lit(26, 5));
  const wb_sel_part_11 = state.eq(m.lit(25, 5));
  const wb_sel_part_12 = m.mux(wb_sel_part_11, m.lit(34, 8), m.mux(wb_sel_part_10, m.lit(35, 8), wb_sel_part_9));
  const wb_sel_part_13 = m.mux(wb_ack, m.mux(wb_cycle_part_1, wb_sel, m.lit(0, 8)), wb_sel);
  const wb_sel_part_14 = m.mux(wb_cycle_part_3, wb_sel_part_13, m.mux(wb_strobe_part, wb_sel, wb_sel_part_12));
  const wb_sel_part_15 = m.mux(wb_cycle_part_6, m.lit(0, 8), wb_sel);
  const wb_sel_part_16 = m.mux(wb_cycle_part_7, wb_sel_part_15, m.mux(wb_cycle_part_4, m.lit(255, 8), wb_sel_part_14));
  const wb_sel_part_17 = m.mux(wb_cycle_part_13, wb_sel_part_15, m.mux(wb_cycle_part_9, m.lit(255, 8), wb_sel_part_16));
  const wb_sel_part_18 = pcx_packet_d.bits(66).resize(32).eq(m.lit(0, 32));
  const wb_sel_part_19 = m.mux(wb_sel_part_18, m.lit(240, 8), m.lit(15, 8));
  const wb_sel_part_20 = pcx_packet_d.bits(66, 64);
  const wb_sel_part_21 = wb_sel_part_20.eq(m.lit(6, 3));
  const wb_sel_part_22 = wb_sel_part_20.eq(m.lit(5, 3));
  const wb_sel_part_23 = m.mux(wb_sel_part_22, m.lit(4, 8), m.mux(wb_sel_part_21, m.lit(2, 8), m.lit(1, 8)));
  const wb_sel_part_24 = wb_sel_part_20.eq(m.lit(4, 3));
  const wb_sel_part_25 = wb_sel_part_20.eq(m.lit(3, 3));
  const wb_sel_part_26 = m.mux(wb_sel_part_25, m.lit(16, 8), m.mux(wb_sel_part_24, m.lit(8, 8), wb_sel_part_23));
  const wb_sel_part_27 = wb_sel_part_20.eq(m.lit(2, 3));
  const wb_sel_part_28 = wb_sel_part_20.eq(m.lit(1, 3));
  const wb_sel_part_29 = m.mux(wb_sel_part_28, m.lit(64, 8), m.mux(wb_sel_part_27, m.lit(32, 8), wb_sel_part_26));
  const wb_sel_part_30 = wb_sel_part_20.eq(m.lit(0, 3));
  const wb_sel_part_31 = m.mux(wb_sel_part_30, m.lit(128, 8), wb_sel_part_29);
  const wb_sel_part_32 = pcx_packet_d.bits(106, 104);
  const wb_sel_part_33 = wb_sel_part_32.eq(m.lit(0, 3));
  const wb_sel_part_34 = m.mux(wb_cycle_part_24, m.mux(wb_sel_part_33, wb_sel_part_31, wb_sel_part_19), m.lit(255, 8));
  const wb_sel_part_35 = wb_sel_part_32.eq(m.lit(2, 3));
  const wb_sel_part_36 = m.mux(wb_cycle_part_28, m.mux(wb_sel_part_35, wb_sel_part_19, m.lit(255, 8)), wb_sel_part_34);
  const wb_sel_part_37 = m.mux(wb_cycle_part_16, wb_sel, m.mux(wb_cycle_part_15, wb_sel_part_36, wb_sel_part_17));
  const wb_sel_part_38 = m.mux(wb_cycle_part_21, m.lit(255, 8), m.mux(wb_cycle_part_20, wb_sel_part_15, wb_sel_part_37));
  const wb_sel_part_39 = m.mux(wb_cycle_part_34, m.mux(wb_cycle_part_33, m.lit(0, 8), wb_sel), wb_sel_part_38);
  const wb_sel_part_40 = m.mux(wb_cycle_part_11, m.mux(l1dir_inst_cacheable_part, wb_sel_part_19, m.lit(255, 8)), m.lit(170, 8));
  const wb_sel_part_41 = wb_cycle_part_10.eq(m.lit(9, 5));
  const wb_sel_part_42 = m.mux(wb_cycle_part_24, m.lit(255, 8), m.mux(wb_sel_part_41, wb_sel, wb_sel_part_40));
  const wb_sel_part_43 = wb_sel_part_32.eq(m.lit(7, 3));
  const wb_sel_part_44 = wb_sel_part_32.eq(m.lit(4, 3));
  const wb_sel_part_45 = m.mux(wb_sel_part_44, m.lit(255, 8), m.mux(wb_sel_part_43, m.lit(255, 8), m.lit(90, 8)));
  const wb_sel_part_46 = wb_sel_part_32.eq(m.lit(3, 3));
  const wb_sel_part_47 = m.mux(wb_sel_part_35, wb_sel_part_19, m.mux(wb_sel_part_46, m.lit(255, 8), wb_sel_part_45));
  const wb_sel_part_48 = pcx_packet_d.bits(66, 65);
  const wb_sel_part_49 = wb_sel_part_48.eq(m.lit(2, 2));
  const wb_sel_part_50 = wb_sel_part_48.eq(m.lit(1, 2));
  const wb_sel_part_51 = m.mux(wb_sel_part_50, m.lit(48, 8), m.mux(wb_sel_part_49, m.lit(12, 8), m.lit(3, 8)));
  const wb_sel_part_52 = wb_sel_part_48.eq(m.lit(0, 2));
  const wb_sel_part_53 = m.mux(wb_sel_part_52, m.lit(192, 8), wb_sel_part_51);
  const wb_sel_part_54 = wb_sel_part_32.eq(m.lit(1, 3));
  const wb_sel_part_55 = m.mux(wb_sel_part_33, wb_sel_part_31, m.mux(wb_sel_part_54, wb_sel_part_53, wb_sel_part_47));
  const wb_sel_part_56 = m.mux(wb_cycle_part_27, m.lit(255, 8), m.mux(wb_cycle_part_25, wb_sel_part_55, wb_sel_part_42));
  const wb_sel_part_57 = m.mux(wb_sel_part_35, wb_sel_part_19, m.mux(wb_sel_part_46, m.lit(255, 8), m.lit(90, 8)));
  const wb_sel_part_58 = m.mux(wb_sel_part_33, wb_sel_part_31, m.mux(wb_sel_part_54, wb_sel_part_53, wb_sel_part_57));
  const wb_sel_part_59 = pcx_packet_d.bits(110, 109).neq(m.lit(0, 2));
  const wb_sel_part_60 = m.mux(wb_cycle_part_30, m.mux(wb_sel_part_59, m.lit(255, 8), wb_sel_part_58), m.mux(wb_cycle_part_28, m.lit(255, 8), wb_sel_part_56));
  const wb_sel_part_61 = m.mux(l1dir_inst_cacheable_part_1, m.lit(255, 8), wb_sel_part_55);
  const wb_sel_part_62 = m.mux(wb_cycle_part_40, m.mux(wb_cycle_part_31, wb_sel_part_61, wb_sel_part_60), m.mux(wb_cycle_part_36, wb_sel, wb_sel_part_39));
  const wb_sel_part_63 = m.mux(wb_cycle_part_42, m.mux(pcx_fifo_empty, m.lit(103, 8), wb_sel), wb_sel_part_62);
  const wb_sel_part_64 = m.cat(wb_sel.bits(7, 2), pcx_packet.bits(113, 112));
  const wb_sel_part_65 = m.cat(wb_sel_part_64.bits(7, 3), m.lit(1, 1), wb_sel_part_64.bits(1, 0));
  const wb_sel_part_66 = m.mux(wb_cycle_part_44, wb_sel, m.mux(l1dir_inst_strobe_part, wb_sel_part_65, wb_sel_part_63));
  const wb_sel_part_67 = m.mux(wb_ack, m.mux(wb_cycle_part_47, wb_sel, m.lit(0, 8)), wb_sel);
  const wb_sel_part_68 = m.mux(wb_cycle_part_49, wb_sel_part_67, m.mux(wb_cycle_part_45, wb_sel, wb_sel_part_66));
  const wb_sel_part_69 = m.mux(wb_cycle_part_52, wb_sel_part_67, m.mux(wb_cycle_part_50, m.lit(255, 8), wb_sel_part_68));
  const wb_sel_part_70 = m.mux(wb_cycle_part_55, wb_sel_part_67, m.mux(wb_cycle_part_53, m.lit(255, 8), wb_sel_part_69));
  m.at(source, 223, () => wb_sel_reg.connect(m.mux(wb_cycle_part_56, m.lit(255, 8), wb_sel_part_70)));
  const wb_we_reg = m.reg("wb_we_reg", 1, { clock: clk_clock_2, reset: rstn.not().asAsyncReset(), init: 0 });
  m.dontTouch(wb_we_reg);
  wb_we.connect(wb_we_reg);
  const wb_we_part = m.mux(wb_ack, m.mux(wb_cycle_part_1, wb_we, m.lit(0, 1)), wb_we);
  const wb_we_part_1 = m.mux(wb_cycle_part_4, m.lit(1, 1), m.mux(wb_cycle_part_3, wb_we_part, wb_we));
  const wb_we_part_2 = m.mux(wb_cycle_part_6, m.lit(0, 1), wb_we);
  const wb_we_part_3 = m.mux(wb_cycle_part_9, wb_we, m.mux(wb_cycle_part_7, wb_we_part_2, wb_we_part_1));
  const wb_we_part_4 = wb_cycle_part_11.not();
  const wb_we_part_5 = m.mux(wb_cycle_part_15, wb_we_part_4, m.mux(wb_cycle_part_13, wb_we_part_2, wb_we_part_3));
  const wb_we_part_6 = m.mux(wb_cycle_part_20, wb_we_part_2, m.mux(wb_cycle_part_16, wb_we, wb_we_part_5));
  const wb_we_part_7 = m.mux(wb_cycle_part_34, m.mux(wb_cycle_part_33, m.lit(0, 1), wb_we), m.mux(wb_cycle_part_21, wb_we, wb_we_part_6));
  const wb_we_part_8 = m.mux(wb_cycle_part_24, m.lit(0, 1), m.mux(wb_sel_part_41, wb_we, m.lit(0, 1)));
  const wb_we_part_9 = m.mux(wb_cycle_part_27, m.lit(0, 1), m.mux(wb_cycle_part_25, m.lit(1, 1), wb_we_part_8));
  const wb_we_part_10 = m.mux(wb_cycle_part_30, m.lit(1, 1), m.mux(wb_cycle_part_28, m.lit(0, 1), wb_we_part_9));
  const wb_we_part_11 = m.mux(wb_cycle_part_40, m.mux(wb_cycle_part_31, m.lit(0, 1), wb_we_part_10), m.mux(wb_cycle_part_36, wb_we, wb_we_part_7));
  const wb_we_part_12 = m.mux(l1dir_inst_strobe_part, wb_we, m.mux(wb_cycle_part_42, wb_we, wb_we_part_11));
  const wb_we_part_13 = m.mux(wb_cycle_part_45, wb_we, m.mux(wb_cycle_part_44, wb_we, wb_we_part_12));
  const wb_we_part_14 = m.mux(wb_ack, m.mux(wb_cycle_part_47, wb_we, m.lit(0, 1)), wb_we);
  const wb_we_part_15 = m.mux(wb_cycle_part_50, m.lit(1, 1), m.mux(wb_cycle_part_49, wb_we_part_14, wb_we_part_13));
  const wb_we_part_16 = m.mux(wb_cycle_part_53, wb_we, m.mux(wb_cycle_part_52, wb_we_part_14, wb_we_part_15));
  m.at(source, 223, () => wb_we_reg.connect(m.mux(wb_cycle_part_56, m.lit(1, 1), m.mux(wb_cycle_part_55, wb_we_part_14, wb_we_part_16))));
  const state_reg = m.reg("state_reg", 5, { clock: clk_clock_2, reset: rstn.not().asAsyncReset(), init: 4 });
  m.dontTouch(state_reg);
  state.connect(state_reg);
  const state_part = m.mux(wb_sel_part_4, m.lit(21, 5), m.mux(wb_sel_part_2, m.lit(22, 5), m.lit(7, 5)));
  const state_part_1 = fp_rdy.not();
  const state_part_2 = fp_cpx.bits(144);
  const state_part_3 = m.mux(state_part_2, m.lit(21, 5), m.mux(state_part_1, m.lit(27, 5), state));
  const state_part_4 = m.mux(wb_sel_part_7, state_part_3, m.mux(wb_sel_part_5, m.lit(21, 5), state_part));
  const state_part_5 = m.mux(wb_sel_part_8, m.mux(fp_rdy, m.lit(28, 5), state), state_part_4);
  const state_part_6 = m.mux(wb_sel_part_11, m.lit(26, 5), m.mux(wb_sel_part_10, m.lit(27, 5), state_part_5));
  const state_part_7 = m.mux(wb_ack, m.mux(wb_cycle_part_1, m.lit(20, 5), m.lit(21, 5)), state);
  const state_part_8 = m.mux(wb_cycle_part_3, state_part_7, m.mux(wb_strobe_part, m.lit(19, 5), state_part_6));
  const state_part_9 = m.mux(wb_cycle_part_7, m.mux(wb_cycle_part_6, m.lit(21, 5), state), m.mux(wb_cycle_part_4, m.lit(19, 5), state_part_8));
  const state_part_10 = m.mux(wb_cycle_part_6, m.mux(wb_cycle_part_11, m.lit(16, 5), m.lit(21, 5)), state);
  const state_part_11 = m.mux(wb_cycle_part_13, state_part_10, m.mux(wb_cycle_part_9, m.lit(17, 5), state_part_9));
  const state_part_12 = pcx_packet_d.bits(63, 0);
  const state_part_13 = m.mux(cpx_packet_1.bits(63, 0).eq(state_part_12), m.lit(14, 5), m.lit(21, 5));
  const state_part_14 = m.mux(cpx_packet_1.bits(127, 64).eq(state_part_12), m.lit(14, 5), m.lit(21, 5));
  const state_part_15 = pcx_packet_d.bits(67).resize(32).eq(m.lit(0, 32));
  const state_part_16 = pcx_packet_d.bits(63, 32);
  const state_part_17 = m.mux(cpx_packet_1.bits(31, 0).eq(state_part_16), m.lit(14, 5), m.lit(21, 5));
  const state_part_18 = m.mux(cpx_packet_1.bits(63, 32).eq(state_part_16), m.lit(14, 5), m.lit(21, 5));
  const state_part_19 = pcx_packet_d.bits(67, 66);
  const state_part_20 = state_part_19.eq(m.lit(2, 2));
  const state_part_21 = m.mux(cpx_packet_1.bits(95, 64).eq(state_part_16), m.lit(14, 5), m.lit(21, 5));
  const state_part_22 = state_part_19.eq(m.lit(1, 2));
  const state_part_23 = m.mux(state_part_22, state_part_21, m.mux(state_part_20, state_part_18, state_part_17));
  const state_part_24 = m.mux(cpx_packet_1.bits(127, 96).eq(state_part_16), m.lit(14, 5), m.lit(21, 5));
  const state_part_25 = state_part_19.eq(m.lit(0, 2));
  const state_part_26 = m.mux(wb_sel_part_35, m.mux(state_part_25, state_part_24, state_part_23), m.mux(state_part_15, state_part_14, state_part_13));
  const state_part_27 = m.mux(wb_cycle_part_16, state_part_26, m.mux(wb_cycle_part_15, m.lit(15, 5), state_part_11));
  const state_part_28 = wb_cycle_part_10.neq(m.lit(2, 5));
  const state_part_29 = m.mux(wb_cycle_part_18, m.mux(state_part_28, m.lit(14, 5), m.lit(31, 5)), m.lit(21, 5));
  const state_part_30 = m.mux(wb_cycle_part_20, m.mux(wb_cycle_part_6, state_part_29, state), state_part_27);
  const state_part_31 = m.mux(wb_cycle_part_11, m.mux(l1dir_inst_cacheable_part, m.lit(21, 5), m.lit(12, 5)), m.lit(24, 5));
  const state_part_32 = m.mux(wb_cycle_part_25, m.lit(21, 5), m.mux(wb_cycle_part_24, m.lit(12, 5), state_part_31));
  const state_part_33 = m.mux(wb_cycle_part_28, m.lit(12, 5), m.mux(wb_cycle_part_27, m.lit(12, 5), state_part_32));
  const state_part_34 = m.mux(wb_sel_part_44, m.lit(21, 5), m.mux(wb_sel_part_43, m.lit(21, 5), m.lit(24, 5)));
  const state_part_35 = m.mux(wb_sel_part_35, m.lit(21, 5), m.mux(wb_sel_part_46, m.lit(21, 5), state_part_34));
  const state_part_36 = m.mux(wb_sel_part_33, m.lit(21, 5), m.mux(wb_sel_part_54, m.lit(21, 5), state_part_35));
  const state_part_37 = m.mux(wb_cycle_part_31, m.mux(l1dir_inst_cacheable_part_1, m.lit(12, 5), state_part_36), m.mux(wb_cycle_part_30, m.lit(21, 5), state_part_33));
  const state_part_38 = m.mux(wb_cycle_part_34, m.mux(wb_cycle_part_33, state_part_37, state), m.mux(wb_cycle_part_21, m.lit(13, 5), state_part_30));
  const state_part_39 = m.mux(wb_cycle_part_38, m.lit(21, 5), m.mux(wb_cycle_part_37, m.lit(11, 5), m.lit(21, 5)));
  const state_part_40 = m.mux(wb_cycle_part_40, state_part_39, m.mux(wb_cycle_part_36, m.lit(23, 5), state_part_38));
  const state_part_41 = wb_cycle_part_10.eq(m.lit(10, 5));
  const state_part_42 = m.mux(wb_cycle_part_42, m.mux(state_part_41, m.lit(25, 5), m.lit(10, 5)), state_part_40);
  const state_part_43 = l1dir_inst_load_part.eq(m.lit(10, 5));
  const state_part_44 = pcx_atom_d.resize(32).eq(m.lit(0, 32));
  const state_part_45 = m.mux(state_part_44, m.mux(state_part_43, m.lit(25, 5), m.lit(10, 5)), m.lit(9, 5));
  const state_part_46 = pcx_packet.bits(103, 64).eq(m.lit(0x9800000800, 40)).and(l1dir_inst_load_part.eq(m.lit(1, 5)));
  const state_part_47 = m.mux(l1dir_inst_strobe_part, m.mux(state_part_46, m.lit(30, 5), state_part_45), state_part_42);
  const state_part_48 = pcx1_fifo_empty.not();
  const state_part_49 = pcx_fifo_empty.not();
  const state_part_50 = m.mux(state_part_49, m.lit(8, 5), m.mux(state_part_48, m.lit(8, 5), state));
  const state_part_51 = m.mux(wb_cycle_part_44, m.mux(eth_int_send, m.lit(29, 5), state_part_50), state_part_47);
  const state_part_52 = m.mux(wb_ack, m.mux(wb_cycle_part_47, m.lit(4, 5), m.lit(6, 5)), state);
  const state_part_53 = m.mux(wb_cycle_part_49, state_part_52, m.mux(wb_cycle_part_45, m.lit(7, 5), state_part_51));
  const state_part_54 = wb_addr.bits(31, 0);
  const state_part_55 = wb_data_i.eq(m.cat(state_part_54, state_part_54));
  const state_part_56 = m.mux(wb_cycle_part_47, m.mux(state_part_55, m.lit(2, 5), state), m.lit(4, 5));
  const state_part_57 = m.mux(wb_cycle_part_52, m.mux(wb_ack, state_part_56, state), m.mux(wb_cycle_part_50, m.lit(5, 5), state_part_53));
  const state_part_58 = m.mux(wb_ack, m.mux(wb_cycle_part_47, m.lit(0, 5), m.lit(2, 5)), state);
  const state_part_59 = m.mux(wb_cycle_part_55, state_part_58, m.mux(wb_cycle_part_53, m.lit(3, 5), state_part_57));
  m.at(source, 223, () => state_reg.connect(m.mux(wb_cycle_part_56, m.lit(1, 5), state_part_59)));
  const wb_addr_reg = m.reg("wb_addr_reg", 64, { clock: clk_clock_2, reset: rstn.not().asAsyncReset(), init: 0 });
  m.dontTouch(wb_addr_reg);
  wb_addr.connect(wb_addr_reg);
  const wb_addr_part = m.mux(wb_sel_part_7, m.mux(state_part_2, fp_cpx.bits(63, 0), wb_addr), wb_addr);
  const wb_addr_part_1 = m.mux(wb_sel_part_10, pcx_packet_2nd.bits(103, 64).resize(64), m.mux(wb_sel_part_8, wb_addr, wb_addr_part));
  const wb_addr_part_2 = wb_addr.bits(5, 0).resize(32).add(m.lit(8, 32)).resize(32).resize(6);
  const wb_addr_part_3 = m.mux(wb_strobe_part, m.cat(wb_addr.bits(63, 6), wb_addr_part_2), m.mux(wb_sel_part_11, wb_cycle_part.resize(64), wb_addr_part_1));
  const wb_addr_part_4 = m.mux(wb_ack, m.mux(wb_cycle_part_1, wb_addr, m.lit(0, 64)), wb_addr);
  const wb_addr_part_5 = m.cat(pcx_req_d, m.lit(0, 19), pcx_packet_d.bits(103, 70), m.lit(8, 6));
  const wb_addr_part_6 = m.mux(wb_cycle_part_4, wb_addr_part_5, m.mux(wb_cycle_part_3, wb_addr_part_4, wb_addr_part_3));
  const wb_addr_part_7 = m.mux(wb_cycle_part_6, m.lit(0, 64), wb_addr);
  const wb_addr_part_8 = pcx_packet_d.bits(103, 69);
  const wb_addr_part_9 = m.mux(wb_cycle_part_9, m.cat(pcx_req_d, m.lit(0, 19), wb_addr_part_8, m.lit(24, 5)), m.mux(wb_cycle_part_7, wb_addr_part_7, wb_addr_part_6));
  const wb_addr_part_10 = pcx_packet_d.bits(103, 67);
  const wb_addr_part_11 = m.cat(pcx_req_d, m.lit(0, 19), wb_addr_part_10, m.lit(0, 3));
  const wb_addr_part_12 = m.mux(wb_cycle_part_11, m.cat(pcx_req_d, m.lit(0, 19), wb_addr_part_8, m.lit(16, 5)), wb_addr_part_11);
  const wb_addr_part_13 = m.mux(wb_cycle_part_15, wb_addr_part_12, m.mux(wb_cycle_part_13, wb_addr_part_7, wb_addr_part_9));
  const wb_addr_part_14 = m.mux(wb_cycle_part_20, wb_addr_part_7, m.mux(wb_cycle_part_16, wb_addr, wb_addr_part_13));
  const wb_addr_part_15 = pcx_packet_d.bits(103, 68);
  const wb_addr_part_16 = m.mux(wb_cycle_part_11, m.cat(pcx_req_d, m.lit(0, 19), wb_addr_part_8, m.lit(8, 5)), m.cat(pcx_req_d, m.lit(0, 19), wb_addr_part_15, m.lit(8, 4)));
  const wb_addr_part_17 = m.mux(wb_cycle_part_34, m.mux(wb_cycle_part_33, m.lit(0, 64), wb_addr), m.mux(wb_cycle_part_21, wb_addr_part_16, wb_addr_part_14));
  const wb_addr_part_18 = m.cat(
    pcx_req_d, m.lit(0, 19), wb_addr_part_10.add(m.lit(0xe00000, 37)).resize(37),
    m.lit(0, 3)
  );
  const wb_addr_part_19 = pcx_packet_d.bits(103, 92).eq(m.lit(0xfff, 12)).and(pcx_packet_d.bits(91, 88).neq(m.lit(0, 4)));
  const wb_addr_part_20 = wb_cycle_part_11.and(l1dir_inst_cacheable_part_1);
  const wb_addr_part_21 = m.mux(wb_addr_part_20, m.cat(pcx_req_d, m.lit(0, 19), wb_addr_part_8, m.lit(0, 5)), m.mux(wb_addr_part_19, wb_addr_part_18, wb_addr_part_11));
  const wb_addr_part_22 = wb_cycle_part_31.and(l1dir_inst_cacheable_part_1).or(wb_cycle_part_28);
  const wb_addr_part_23 = wb_addr_part_22.or(wb_cycle_part_27).or(wb_cycle_part_24);
  const wb_addr_part_24 = m.mux(wb_addr_part_23, m.cat(pcx_req_d, m.lit(0, 19), wb_addr_part_15, m.lit(0, 4)), wb_addr_part_21);
  const wb_addr_part_25 = m.mux(wb_cycle_part_38, wb_addr, m.mux(wb_cycle_part_37, wb_addr_part_24, wb_addr));
  const wb_addr_part_26 = m.mux(wb_cycle_part_40, wb_addr_part_25, m.mux(wb_cycle_part_36, wb_addr, wb_addr_part_17));
  const wb_addr_part_27 = m.mux(l1dir_inst_strobe_part, wb_addr, m.mux(wb_cycle_part_42, wb_addr, wb_addr_part_26));
  const wb_addr_part_28 = m.mux(wb_cycle_part_45, wb_addr, m.mux(wb_cycle_part_44, wb_addr, wb_addr_part_27));
  const wb_addr_part_29 = state_part_54.add(m.lit(8, 32)).resize(32);
  const wb_addr_part_30 = m.cat(wb_addr.bits(63, 32), wb_addr_part_29);
  const wb_addr_part_31 = m.mux(wb_ack, m.mux(wb_cycle_part_47, wb_addr_part_30, m.lit(0, 64)), wb_addr);
  const wb_addr_part_32 = m.mux(wb_cycle_part_50, wb_addr, m.mux(wb_cycle_part_49, wb_addr_part_31, wb_addr_part_28));
  const wb_addr_part_33 = m.mux(wb_cycle_part_47, m.mux(state_part_55, wb_addr_part_30, wb_addr), m.lit(0, 64));
  const wb_addr_part_34 = m.mux(wb_cycle_part_52, m.mux(wb_ack, wb_addr_part_33, wb_addr), wb_addr_part_32);
  const wb_addr_part_35 = m.mux(wb_cycle_part_55, wb_addr_part_31, m.mux(wb_cycle_part_53, wb_addr, wb_addr_part_34));
  m.at(source, 223, () => wb_addr_reg.connect(m.mux(wb_cycle_part_56, wb_addr, wb_addr_part_35)));
  const wb_data_o_reg = m.reg("wb_data_o_reg", 64, { clock: clk_clock_2, reset: rstn.not().asAsyncReset(), init: 0 });
  m.dontTouch(wb_data_o_reg);
  wb_data_o.connect(wb_data_o_reg);
  const wb_data_o_part = m.mux(wb_sel_part_7, m.mux(state_part_2, fp_cpx.bits(127, 64), wb_data_o), wb_data_o);
  const wb_data_o_part_1 = m.mux(wb_sel_part_10, state_part_12, m.mux(wb_sel_part_8, wb_data_o, wb_data_o_part));
  const wb_data_o_part_2 = m.mux(wb_strobe_part, wb_data_o, m.mux(wb_sel_part_11, state_part_12, wb_data_o_part_1));
  const wb_data_o_part_3 = m.mux(wb_cycle_part_4, m.lit(0, 64), m.mux(wb_cycle_part_3, wb_data_o, wb_data_o_part_2));
  const wb_data_o_part_4 = m.mux(wb_cycle_part_9, wb_data_o, m.mux(wb_cycle_part_7, wb_data_o, wb_data_o_part_3));
  const wb_data_o_part_5 = m.mux(wb_cycle_part_6, m.lit(0, 64), wb_data_o);
  const wb_data_o_part_6 = m.mux(wb_cycle_part_24, m.cat(state_part_16, state_part_16), pcx_packet_2nd.bits(63, 0));
  const wb_data_o_part_7 = m.mux(wb_cycle_part_15, wb_data_o_part_6, m.mux(wb_cycle_part_13, wb_data_o_part_5, wb_data_o_part_4));
  const wb_data_o_part_8 = m.mux(wb_cycle_part_20, wb_data_o_part_5, m.mux(wb_cycle_part_16, wb_data_o, wb_data_o_part_7));
  const wb_data_o_part_9 = m.mux(wb_cycle_part_34, m.mux(wb_cycle_part_33, m.lit(0, 64), wb_data_o), m.mux(wb_cycle_part_21, wb_data_o, wb_data_o_part_8));
  const wb_data_o_part_10 = m.mux(wb_cycle_part_38, wb_data_o, m.mux(wb_cycle_part_37, state_part_12, wb_data_o));
  const wb_data_o_part_11 = m.mux(wb_cycle_part_40, wb_data_o_part_10, m.mux(wb_cycle_part_36, wb_data_o, wb_data_o_part_9));
  const wb_data_o_part_12 = m.mux(l1dir_inst_strobe_part, wb_data_o, m.mux(wb_cycle_part_42, wb_data_o, wb_data_o_part_11));
  const wb_data_o_part_13 = m.mux(wb_cycle_part_45, wb_data_o, m.mux(wb_cycle_part_44, wb_data_o, wb_data_o_part_12));
  const wb_data_o_part_14 = m.mux(wb_cycle_part_50, wb_data_o, m.mux(wb_cycle_part_49, wb_data_o, wb_data_o_part_13));
  const wb_data_o_part_15 = m.mux(wb_ack, m.mux(wb_cycle_part_47, wb_data_o, m.lit(0, 64)), wb_data_o);
  const wb_data_o_part_16 = m.mux(wb_cycle_part_53, wb_data_o, m.mux(wb_cycle_part_52, wb_data_o_part_15, wb_data_o_part_14));
  const wb_data_o_part_17 = m.mux(wb_cycle_part_47, m.cat(wb_addr_part_29, wb_addr_part_29), m.lit(0, 64));
  const wb_data_o_part_18 = m.mux(wb_cycle_part_55, m.mux(wb_ack, wb_data_o_part_17, wb_data_o), wb_data_o_part_16);
  m.at(source, 223, () => wb_data_o_reg.connect(m.mux(wb_cycle_part_56, wb_data_o, wb_data_o_part_18)));
  const cache_init_reg = m.reg("cache_init_reg", 1, { clock: clk_clock_2 });
  m.dontTouch(cache_init_reg);
  cache_init.connect(cache_init_reg);
  const cache_init_part = m.mux(wb_ack, m.mux(wb_cycle_part_47, cache_init, m.lit(0, 1)), cache_init);
  const cache_init_part_1 = m.mux(wb_cycle_part_50, m.lit(1, 1), m.mux(wb_cycle_part_49, cache_init_part, cache_init));
  const cache_init_part_2 = m.mux(wb_cycle_part_53, cache_init, m.mux(wb_cycle_part_52, cache_init, cache_init_part_1));
  const cache_init_part_3 = m.mux(wb_cycle_part_56, cache_init, m.mux(wb_cycle_part_55, cache_init, cache_init_part_2));
  m.at(source, 223, () => cache_init_reg.connect(m.mux(pcx_fifo_inst_aclr_part, cache_init, cache_init_part_3)));
  const pcx_packet_d_reg = m.reg("pcx_packet_d_reg", 124, { clock: clk_clock_2, reset: rstn.not().asAsyncReset(), init: 0 });
  m.dontTouch(pcx_packet_d_reg);
  pcx_packet_d.connect(pcx_packet_d_reg);
  const pcx_packet_d_part = m.mux(wb_cycle_part_44, pcx_packet_d, m.mux(l1dir_inst_strobe_part, pcx_packet, pcx_packet_d));
  const pcx_packet_d_part_1 = pcx_packet_d.bits(75, 68).resize(32).add(m.lit(1, 32)).resize(32);
  const pcx_packet_d_part_2 = m.cat(pcx_packet_d.bits(123, 76), pcx_packet_d_part_1.resize(8), pcx_packet_d.bits(67, 0));
  const pcx_packet_d_part_3 = m.mux(wb_ack, m.mux(wb_cycle_part_47, pcx_packet_d_part_2, pcx_packet_d), pcx_packet_d);
  const pcx_packet_d_part_4 = m.mux(wb_cycle_part_49, pcx_packet_d_part_3, m.mux(wb_cycle_part_45, pcx_packet_d, pcx_packet_d_part));
  const pcx_packet_d_part_5 = m.mux(wb_cycle_part_52, pcx_packet_d, m.mux(wb_cycle_part_50, pcx_packet_d, pcx_packet_d_part_4));
  const pcx_packet_d_part_6 = m.mux(wb_cycle_part_55, pcx_packet_d, m.mux(wb_cycle_part_53, pcx_packet_d, pcx_packet_d_part_5));
  m.at(source, 223, () => pcx_packet_d_reg.connect(m.mux(wb_cycle_part_56, pcx_packet_d, pcx_packet_d_part_6)));
  const cpx_packet_reg = m.reg("cpx_packet_reg", 145, { clock: clk_clock_2, reset: rstn.not().asAsyncReset(), init: 0 });
  m.dontTouch(cpx_packet_reg);
  cpx_packet.connect(cpx_packet_reg);
  const cpx_packet_part = pcx_packet_d.bits(75, 70);
  const cpx_packet_part_1 = pcx_packet_d.bits(69);
  const cpx_packet_part_2 = m.cat(
    m.lit(1, 1), m.lit(3, 4), m.lit(0, 12), m.lit(0, 5), cpx_packet_part_1, m.lit(1, 1),
    m.lit(0, 3), cpx_packet_part, inval_vect1
  );
  const cpx_packet_part_3 = othercpuhit.bits(1);
  const cpx_packet_part_4 = cpu2.and(cpx_packet_part_3);
  const cpx_packet_part_5 = cpu2.not();
  const cpx_packet_part_6 = cpx_two_packet.and(cpx_packet_part_5);
  const cpx_packet_part_7 = m.mux(cpx_packet_part_6, cpx_packet_2, m.mux(cpx_packet_part_4, cpx_packet_part_2, m.lit(0, 145)));
  const cpx_packet_part_8 = pcx_packet_d.bits(69, 68);
  const cpx_packet_part_9 = m.cat(
    m.lit(1, 1), m.lit(3, 4), m.lit(0, 12), m.lit(0, 5), cpx_packet_part_8, m.lit(0, 3),
    cpx_packet_part, inval_vect0
  );
  const cpx_packet_part_10 = othercpuhit.bits(0);
  const cpx_packet_part_11 = cpu.not();
  const cpx_packet_part_12 = m.mux(cpx_packet_part_11, cpx_packet_1, m.mux(cpx_packet_part_10, cpx_packet_part_9, cpx_packet));
  const cpx_packet_part_13 = m.mux(wb_sel_part_2, cpx_packet_part_12, m.mux(wb_sel_part, cpx_packet_part_7, cpx_packet));
  const cpx_packet_part_14 = m.mux(wb_sel_part_5, cpx_packet, m.mux(wb_sel_part_4, cpx_packet, cpx_packet_part_13));
  const cpx_packet_part_15 = m.mux(wb_sel_part_8, cpx_packet, m.mux(wb_sel_part_7, cpx_packet, cpx_packet_part_14));
  const cpx_packet_part_16 = m.mux(wb_sel_part_11, cpx_packet, m.mux(wb_sel_part_10, cpx_packet, cpx_packet_part_15));
  const cpx_packet_part_17 = m.mux(wb_cycle_part_3, cpx_packet, m.mux(wb_strobe_part, cpx_packet, cpx_packet_part_16));
  const cpx_packet_part_18 = m.mux(wb_cycle_part_7, cpx_packet, m.mux(wb_cycle_part_4, cpx_packet, cpx_packet_part_17));
  const cpx_packet_part_19 = m.mux(wb_cycle_part_13, cpx_packet, m.mux(wb_cycle_part_9, cpx_packet, cpx_packet_part_18));
  const cpx_packet_part_20 = m.mux(wb_cycle_part_16, cpx_packet, m.mux(wb_cycle_part_15, cpx_packet, cpx_packet_part_19));
  const cpx_packet_part_21 = m.mux(wb_cycle_part_21, cpx_packet, m.mux(wb_cycle_part_20, cpx_packet, cpx_packet_part_20));
  const cpx_packet_part_22 = m.mux(wb_cycle_part_36, cpx_packet, m.mux(wb_cycle_part_34, cpx_packet, cpx_packet_part_21));
  const cpx_packet_part_23 = m.mux(wb_cycle_part_42, cpx_packet, m.mux(wb_cycle_part_40, cpx_packet, cpx_packet_part_22));
  const cpx_packet_part_24 = m.mux(wb_cycle_part_44, m.lit(0, 145), m.mux(l1dir_inst_strobe_part, cpx_packet, cpx_packet_part_23));
  const cpx_packet_part_25 = m.mux(wb_cycle_part_45, m.lit(0x1700000000000000000000000000000010001n, 145), cpx_packet_part_24);
  const cpx_packet_part_26 = m.mux(wb_cycle_part_50, cpx_packet, m.mux(wb_cycle_part_49, cpx_packet, cpx_packet_part_25));
  const cpx_packet_part_27 = m.mux(wb_cycle_part_53, cpx_packet, m.mux(wb_cycle_part_52, cpx_packet, cpx_packet_part_26));
  m.at(source, 223, () => cpx_packet_reg.connect(m.mux(wb_cycle_part_56, cpx_packet, m.mux(wb_cycle_part_55, cpx_packet, cpx_packet_part_27))));
  const cpx_ready_reg = m.reg("cpx_ready_reg", 1, { clock: clk_clock_2, reset: rstn.not().asAsyncReset(), init: 0 });
  m.dontTouch(cpx_ready_reg);
  cpx_ready.connect(cpx_ready_reg);
  const cpx_ready_part = m.mux(wb_sel_part, m.mux(cpx_packet_part_6, m.lit(1, 1), cpx_packet_part_4), cpx_ready);
  const cpx_ready_part_1 = m.mux(cpx_packet_part_11, m.lit(1, 1), m.mux(cpx_packet_part_10, m.lit(1, 1), cpx_ready));
  const cpx_ready_part_2 = m.mux(wb_sel_part_4, cpx_ready, m.mux(wb_sel_part_2, cpx_ready_part_1, cpx_ready_part));
  const cpx_ready_part_3 = m.mux(wb_sel_part_7, cpx_ready, m.mux(wb_sel_part_5, cpx_ready, cpx_ready_part_2));
  const cpx_ready_part_4 = m.mux(wb_sel_part_10, cpx_ready, m.mux(wb_sel_part_8, cpx_ready, cpx_ready_part_3));
  const cpx_ready_part_5 = m.mux(wb_strobe_part, cpx_ready, m.mux(wb_sel_part_11, cpx_ready, cpx_ready_part_4));
  const cpx_ready_part_6 = m.mux(wb_cycle_part_4, cpx_ready, m.mux(wb_cycle_part_3, cpx_ready, cpx_ready_part_5));
  const cpx_ready_part_7 = m.mux(wb_cycle_part_9, cpx_ready, m.mux(wb_cycle_part_7, cpx_ready, cpx_ready_part_6));
  const cpx_ready_part_8 = m.mux(wb_cycle_part_15, cpx_ready, m.mux(wb_cycle_part_13, cpx_ready, cpx_ready_part_7));
  const cpx_ready_part_9 = m.mux(wb_cycle_part_20, cpx_ready, m.mux(wb_cycle_part_16, cpx_ready, cpx_ready_part_8));
  const cpx_ready_part_10 = m.mux(wb_cycle_part_34, cpx_ready, m.mux(wb_cycle_part_21, cpx_ready, cpx_ready_part_9));
  const cpx_ready_part_11 = m.mux(wb_cycle_part_40, cpx_ready, m.mux(wb_cycle_part_36, cpx_ready, cpx_ready_part_10));
  const cpx_ready_part_12 = m.mux(l1dir_inst_strobe_part, cpx_ready, m.mux(wb_cycle_part_42, cpx_ready, cpx_ready_part_11));
  const cpx_ready_part_13 = m.mux(wb_cycle_part_45, m.lit(1, 1), m.mux(wb_cycle_part_44, m.lit(0, 1), cpx_ready_part_12));
  const cpx_ready_part_14 = m.mux(wb_cycle_part_50, cpx_ready, m.mux(wb_cycle_part_49, cpx_ready, cpx_ready_part_13));
  const cpx_ready_part_15 = m.mux(wb_cycle_part_53, cpx_ready, m.mux(wb_cycle_part_52, cpx_ready, cpx_ready_part_14));
  m.at(source, 223, () => cpx_ready_reg.connect(m.mux(wb_cycle_part_56, cpx_ready, m.mux(wb_cycle_part_55, cpx_ready, cpx_ready_part_15))));
  const cnt_reg = m.reg("cnt_reg", 4, { clock: clk_clock_2 });
  m.dontTouch(cnt_reg);
  cnt.connect(cnt_reg);
  const cnt_part = m.mux(wb_sel_part_2, cnt.resize(32).add(m.lit(1, 32)).resize(32).resize(4), cnt);
  const cnt_part_1 = m.mux(wb_sel_part_7, cnt, m.mux(wb_sel_part_5, cnt, m.mux(wb_sel_part_4, cnt, cnt_part)));
  const cnt_part_2 = m.mux(wb_sel_part_10, cnt, m.mux(wb_sel_part_8, cnt, cnt_part_1));
  const cnt_part_3 = m.mux(wb_strobe_part, cnt, m.mux(wb_sel_part_11, cnt, cnt_part_2));
  const cnt_part_4 = m.mux(wb_cycle_part_4, cnt, m.mux(wb_cycle_part_3, cnt, cnt_part_3));
  const cnt_part_5 = m.mux(wb_cycle_part_9, cnt, m.mux(wb_cycle_part_7, cnt, cnt_part_4));
  const cnt_part_6 = m.mux(wb_cycle_part_15, cnt, m.mux(wb_cycle_part_13, cnt, cnt_part_5));
  const cnt_part_7 = m.mux(wb_cycle_part_20, cnt, m.mux(wb_cycle_part_16, cnt, cnt_part_6));
  const cnt_part_8 = m.mux(wb_cycle_part_34, cnt, m.mux(wb_cycle_part_21, cnt, cnt_part_7));
  const cnt_part_9 = m.mux(wb_cycle_part_40, cnt, m.mux(wb_cycle_part_36, cnt, cnt_part_8));
  const cnt_part_10 = m.mux(l1dir_inst_strobe_part, cnt, m.mux(wb_cycle_part_42, cnt, cnt_part_9));
  const cnt_part_11 = m.mux(wb_cycle_part_45, cnt, m.mux(wb_cycle_part_44, m.lit(0, 4), cnt_part_10));
  const cnt_part_12 = m.mux(wb_cycle_part_50, cnt, m.mux(wb_cycle_part_49, cnt, cnt_part_11));
  const cnt_part_13 = m.mux(wb_cycle_part_53, cnt, m.mux(wb_cycle_part_52, cnt, cnt_part_12));
  const cnt_part_14 = m.mux(wb_cycle_part_56, cnt, m.mux(wb_cycle_part_55, cnt, cnt_part_13));
  m.at(source, 223, () => cnt_reg.connect(m.mux(pcx_fifo_inst_aclr_part, cnt, cnt_part_14)));
  const cpx1_packet_reg = m.reg("cpx1_packet_reg", 145, { clock: clk_clock_2 });
  m.dontTouch(cpx1_packet_reg);
  cpx1_packet.connect(cpx1_packet_reg);
  const cpx1_packet_part = m.cat(
    m.lit(1, 1), m.lit(3, 4), m.lit(0, 12), m.lit(0, 5), cpx_packet_part_1, m.lit(1, 1),
    m.lit(1, 3), cpx_packet_part, inval_vect1
  );
  const cpx1_packet_part_1 = cpx_packet_part_5.and(cpx_packet_part_3);
  const cpx1_packet_part_2 = cpx_two_packet.and(cpu2);
  const cpx1_packet_part_3 = m.mux(cpx1_packet_part_2, cpx_packet_2, m.mux(cpx1_packet_part_1, cpx1_packet_part, m.lit(0, 145)));
  const cpx1_packet_part_4 = m.cat(
    m.lit(1, 1), m.lit(3, 4), m.lit(0, 12), m.lit(0, 5), cpx_packet_part_8, m.lit(1, 3),
    cpx_packet_part, inval_vect0
  );
  const cpx1_packet_part_5 = m.mux(cpx_packet_part_11, m.mux(cpx_packet_part_10, cpx1_packet_part_4, cpx1_packet), cpx_packet_1);
  const cpx1_packet_part_6 = m.mux(wb_sel_part_2, cpx1_packet_part_5, m.mux(wb_sel_part, cpx1_packet_part_3, cpx1_packet));
  const cpx1_packet_part_7 = m.mux(wb_sel_part_5, cpx1_packet, m.mux(wb_sel_part_4, cpx1_packet, cpx1_packet_part_6));
  const cpx1_packet_part_8 = m.mux(wb_sel_part_8, cpx1_packet, m.mux(wb_sel_part_7, cpx1_packet, cpx1_packet_part_7));
  const cpx1_packet_part_9 = m.mux(wb_sel_part_11, cpx1_packet, m.mux(wb_sel_part_10, cpx1_packet, cpx1_packet_part_8));
  const cpx1_packet_part_10 = m.mux(wb_cycle_part_3, cpx1_packet, m.mux(wb_strobe_part, cpx1_packet, cpx1_packet_part_9));
  const cpx1_packet_part_11 = m.mux(wb_cycle_part_7, cpx1_packet, m.mux(wb_cycle_part_4, cpx1_packet, cpx1_packet_part_10));
  const cpx1_packet_part_12 = m.mux(wb_cycle_part_13, cpx1_packet, m.mux(wb_cycle_part_9, cpx1_packet, cpx1_packet_part_11));
  const cpx1_packet_part_13 = m.mux(wb_cycle_part_16, cpx1_packet, m.mux(wb_cycle_part_15, cpx1_packet, cpx1_packet_part_12));
  const cpx1_packet_part_14 = m.mux(wb_cycle_part_21, cpx1_packet, m.mux(wb_cycle_part_20, cpx1_packet, cpx1_packet_part_13));
  const cpx1_packet_part_15 = m.mux(wb_cycle_part_36, cpx1_packet, m.mux(wb_cycle_part_34, cpx1_packet, cpx1_packet_part_14));
  const cpx1_packet_part_16 = m.mux(wb_cycle_part_42, cpx1_packet, m.mux(wb_cycle_part_40, cpx1_packet, cpx1_packet_part_15));
  const cpx1_packet_part_17 = m.mux(wb_cycle_part_44, m.lit(0, 145), m.mux(l1dir_inst_strobe_part, cpx1_packet, cpx1_packet_part_16));
  const cpx1_packet_part_18 = m.mux(wb_cycle_part_49, cpx1_packet, m.mux(wb_cycle_part_45, cpx1_packet, cpx1_packet_part_17));
  const cpx1_packet_part_19 = m.mux(wb_cycle_part_52, cpx1_packet, m.mux(wb_cycle_part_50, cpx1_packet, cpx1_packet_part_18));
  const cpx1_packet_part_20 = m.mux(wb_cycle_part_55, cpx1_packet, m.mux(wb_cycle_part_53, cpx1_packet, cpx1_packet_part_19));
  m.at(source, 223, () => cpx1_packet_reg.connect(m.mux(pcx_fifo_inst_aclr_part, cpx1_packet, m.mux(wb_cycle_part_56, cpx1_packet, cpx1_packet_part_20))));
  const cpx1_ready_reg = m.reg("cpx1_ready_reg", 1, { clock: clk_clock_2 });
  m.dontTouch(cpx1_ready_reg);
  cpx1_ready.connect(cpx1_ready_reg);
  const cpx1_ready_part = m.mux(wb_sel_part, m.mux(cpx1_packet_part_2, m.lit(1, 1), cpx1_packet_part_1), cpx1_ready);
  const cpx1_ready_part_1 = m.mux(cpx_packet_part_11, m.mux(cpx_packet_part_10, m.lit(1, 1), cpx1_ready), m.lit(1, 1));
  const cpx1_ready_part_2 = m.mux(wb_sel_part_4, cpx1_ready, m.mux(wb_sel_part_2, cpx1_ready_part_1, cpx1_ready_part));
  const cpx1_ready_part_3 = m.mux(wb_sel_part_7, cpx1_ready, m.mux(wb_sel_part_5, cpx1_ready, cpx1_ready_part_2));
  const cpx1_ready_part_4 = m.mux(wb_sel_part_10, cpx1_ready, m.mux(wb_sel_part_8, cpx1_ready, cpx1_ready_part_3));
  const cpx1_ready_part_5 = m.mux(wb_strobe_part, cpx1_ready, m.mux(wb_sel_part_11, cpx1_ready, cpx1_ready_part_4));
  const cpx1_ready_part_6 = m.mux(wb_cycle_part_4, cpx1_ready, m.mux(wb_cycle_part_3, cpx1_ready, cpx1_ready_part_5));
  const cpx1_ready_part_7 = m.mux(wb_cycle_part_9, cpx1_ready, m.mux(wb_cycle_part_7, cpx1_ready, cpx1_ready_part_6));
  const cpx1_ready_part_8 = m.mux(wb_cycle_part_15, cpx1_ready, m.mux(wb_cycle_part_13, cpx1_ready, cpx1_ready_part_7));
  const cpx1_ready_part_9 = m.mux(wb_cycle_part_20, cpx1_ready, m.mux(wb_cycle_part_16, cpx1_ready, cpx1_ready_part_8));
  const cpx1_ready_part_10 = m.mux(wb_cycle_part_34, cpx1_ready, m.mux(wb_cycle_part_21, cpx1_ready, cpx1_ready_part_9));
  const cpx1_ready_part_11 = m.mux(wb_cycle_part_40, cpx1_ready, m.mux(wb_cycle_part_36, cpx1_ready, cpx1_ready_part_10));
  const cpx1_ready_part_12 = m.mux(l1dir_inst_strobe_part, cpx1_ready, m.mux(wb_cycle_part_42, cpx1_ready, cpx1_ready_part_11));
  const cpx1_ready_part_13 = m.mux(wb_cycle_part_45, cpx1_ready, m.mux(wb_cycle_part_44, m.lit(0, 1), cpx1_ready_part_12));
  const cpx1_ready_part_14 = m.mux(wb_cycle_part_50, cpx1_ready, m.mux(wb_cycle_part_49, cpx1_ready, cpx1_ready_part_13));
  const cpx1_ready_part_15 = m.mux(wb_cycle_part_53, cpx1_ready, m.mux(wb_cycle_part_52, cpx1_ready, cpx1_ready_part_14));
  const cpx1_ready_part_16 = m.mux(wb_cycle_part_56, cpx1_ready, m.mux(wb_cycle_part_55, cpx1_ready, cpx1_ready_part_15));
  m.at(source, 223, () => cpx1_ready_reg.connect(m.mux(pcx_fifo_inst_aclr_part, cpx1_ready, cpx1_ready_part_16)));
  const cpx_two_packet_reg = m.reg("cpx_two_packet_reg", 1, { clock: clk_clock_2 });
  m.dontTouch(cpx_two_packet_reg);
  cpx_two_packet.connect(cpx_two_packet_reg);
  const cpx_two_packet_part = m.mux(wb_sel_part_5, cpx_two_packet, m.mux(wb_sel_part_4, m.lit(1, 1), cpx_two_packet));
  const cpx_two_packet_part_1 = m.mux(wb_sel_part_8, cpx_two_packet, m.mux(wb_sel_part_7, cpx_two_packet, cpx_two_packet_part));
  const cpx_two_packet_part_2 = m.mux(wb_sel_part_11, cpx_two_packet, m.mux(wb_sel_part_10, cpx_two_packet, cpx_two_packet_part_1));
  const cpx_two_packet_part_3 = m.mux(wb_cycle_part_3, cpx_two_packet, m.mux(wb_strobe_part, cpx_two_packet, cpx_two_packet_part_2));
  const cpx_two_packet_part_4 = m.mux(wb_cycle_part_7, cpx_two_packet, m.mux(wb_cycle_part_4, cpx_two_packet, cpx_two_packet_part_3));
  const cpx_two_packet_part_5 = m.mux(wb_cycle_part_13, cpx_two_packet, m.mux(wb_cycle_part_9, cpx_two_packet, cpx_two_packet_part_4));
  const cpx_two_packet_part_6 = m.mux(wb_cycle_part_16, m.lit(1, 1), m.mux(wb_cycle_part_15, m.lit(1, 1), cpx_two_packet_part_5));
  const cpx_two_packet_part_7 = m.mux(wb_cycle_part_21, cpx_two_packet, m.mux(wb_cycle_part_20, cpx_two_packet, cpx_two_packet_part_6));
  const cpx_two_packet_part_8 = m.mux(wb_cycle_part_36, cpx_two_packet, m.mux(wb_cycle_part_34, cpx_two_packet, cpx_two_packet_part_7));
  const cpx_two_packet_part_9 = m.mux(wb_cycle_part_42, cpx_two_packet, m.mux(wb_cycle_part_40, cpx_two_packet, cpx_two_packet_part_8));
  const cpx_two_packet_part_10 = m.mux(l1dir_inst_strobe_part, cpx_two_packet, cpx_two_packet_part_9);
  const cpx_two_packet_part_11 = m.mux(wb_cycle_part_45, cpx_two_packet, m.mux(wb_cycle_part_44, m.lit(0, 1), cpx_two_packet_part_10));
  const cpx_two_packet_part_12 = m.mux(wb_cycle_part_50, cpx_two_packet, m.mux(wb_cycle_part_49, cpx_two_packet, cpx_two_packet_part_11));
  const cpx_two_packet_part_13 = m.mux(wb_cycle_part_53, cpx_two_packet, m.mux(wb_cycle_part_52, cpx_two_packet, cpx_two_packet_part_12));
  const cpx_two_packet_part_14 = m.mux(wb_cycle_part_56, cpx_two_packet, m.mux(wb_cycle_part_55, cpx_two_packet, cpx_two_packet_part_13));
  m.at(source, 223, () => cpx_two_packet_reg.connect(m.mux(pcx_fifo_inst_aclr_part, cpx_two_packet, cpx_two_packet_part_14)));
  const multi_hit_reg = m.reg("multi_hit_reg", 1, { clock: clk_clock_2 });
  m.dontTouch(multi_hit_reg);
  multi_hit.connect(multi_hit_reg);
  const multi_hit_part = m.mux(wb_cycle_part_45, multi_hit, m.mux(wb_cycle_part_44, m.lit(0, 1), multi_hit));
  const multi_hit_part_1 = m.mux(wb_cycle_part_50, multi_hit, m.mux(wb_cycle_part_49, multi_hit, multi_hit_part));
  const multi_hit_part_2 = m.mux(wb_cycle_part_53, multi_hit, m.mux(wb_cycle_part_52, multi_hit, multi_hit_part_1));
  const multi_hit_part_3 = m.mux(wb_cycle_part_56, multi_hit, m.mux(wb_cycle_part_55, multi_hit, multi_hit_part_2));
  m.at(source, 223, () => multi_hit_reg.connect(m.mux(pcx_fifo_inst_aclr_part, multi_hit, multi_hit_part_3)));
  const multi_hit1_reg = m.reg("multi_hit1_reg", 1, { clock: clk_clock_2 });
  m.dontTouch(multi_hit1_reg);
  multi_hit1.connect(multi_hit1_reg);
  const multi_hit1_part = m.mux(wb_cycle_part_45, multi_hit1, m.mux(wb_cycle_part_44, m.lit(0, 1), multi_hit1));
  const multi_hit1_part_1 = m.mux(wb_cycle_part_50, multi_hit1, m.mux(wb_cycle_part_49, multi_hit1, multi_hit1_part));
  const multi_hit1_part_2 = m.mux(wb_cycle_part_53, multi_hit1, m.mux(wb_cycle_part_52, multi_hit1, multi_hit1_part_1));
  const multi_hit1_part_3 = m.mux(wb_cycle_part_56, multi_hit1, m.mux(wb_cycle_part_55, multi_hit1, multi_hit1_part_2));
  m.at(source, 223, () => multi_hit1_reg.connect(m.mux(pcx_fifo_inst_aclr_part, multi_hit1, multi_hit1_part_3)));
  const eth_int_sent_reg = m.reg("eth_int_sent_reg", 1, { clock: clk_clock_2 });
  m.dontTouch(eth_int_sent_reg);
  eth_int_sent.connect(eth_int_sent_reg);
  const eth_int_sent_part = m.mux(wb_sel_part_7, eth_int_sent, m.mux(wb_sel_part_5, m.lit(0, 1), eth_int_sent));
  const eth_int_sent_part_1 = m.mux(wb_sel_part_10, eth_int_sent, m.mux(wb_sel_part_8, eth_int_sent, eth_int_sent_part));
  const eth_int_sent_part_2 = m.mux(wb_strobe_part, eth_int_sent, m.mux(wb_sel_part_11, eth_int_sent, eth_int_sent_part_1));
  const eth_int_sent_part_3 = m.mux(wb_cycle_part_4, eth_int_sent, m.mux(wb_cycle_part_3, eth_int_sent, eth_int_sent_part_2));
  const eth_int_sent_part_4 = m.mux(wb_cycle_part_9, eth_int_sent, m.mux(wb_cycle_part_7, eth_int_sent, eth_int_sent_part_3));
  const eth_int_sent_part_5 = m.mux(wb_cycle_part_15, eth_int_sent, m.mux(wb_cycle_part_13, eth_int_sent, eth_int_sent_part_4));
  const eth_int_sent_part_6 = m.mux(wb_cycle_part_20, eth_int_sent, m.mux(wb_cycle_part_16, eth_int_sent, eth_int_sent_part_5));
  const eth_int_sent_part_7 = m.mux(wb_cycle_part_34, eth_int_sent, m.mux(wb_cycle_part_21, eth_int_sent, eth_int_sent_part_6));
  const eth_int_sent_part_8 = m.mux(wb_cycle_part_40, eth_int_sent, m.mux(wb_cycle_part_36, eth_int_sent, eth_int_sent_part_7));
  const eth_int_sent_part_9 = m.mux(l1dir_inst_strobe_part, eth_int_sent, m.mux(wb_cycle_part_42, eth_int_sent, eth_int_sent_part_8));
  const eth_int_sent_part_10 = m.mux(wb_cycle_part_44, m.mux(eth_int_send, m.lit(1, 1), eth_int_sent), eth_int_sent_part_9);
  const eth_int_sent_part_11 = m.mux(wb_cycle_part_49, eth_int_sent, m.mux(wb_cycle_part_45, eth_int_sent, eth_int_sent_part_10));
  const eth_int_sent_part_12 = m.mux(wb_cycle_part_52, eth_int_sent, m.mux(wb_cycle_part_50, eth_int_sent, eth_int_sent_part_11));
  const eth_int_sent_part_13 = m.mux(wb_cycle_part_55, eth_int_sent, m.mux(wb_cycle_part_53, eth_int_sent, eth_int_sent_part_12));
  m.at(source, 223, () => eth_int_sent_reg.connect(m.mux(pcx_fifo_inst_aclr_part, eth_int_sent, m.mux(wb_cycle_part_56, eth_int_sent, eth_int_sent_part_13))));
  const pcx_req_d_reg = m.reg("pcx_req_d_reg", 5, { clock: clk_clock_2 });
  m.dontTouch(pcx_req_d_reg);
  pcx_req_d.connect(pcx_req_d_reg);
  const pcx_req_d_part = m.mux(state_part_49, pcx_data_fifo.bits(128, 124), m.mux(state_part_48, pcx1_data_fifo.bits(128, 124), pcx_req_d));
  const pcx_req_d_part_1 = m.mux(wb_cycle_part_44, m.mux(eth_int_send, pcx_req_d, pcx_req_d_part), pcx_req_d);
  const pcx_req_d_part_2 = m.mux(wb_cycle_part_49, pcx_req_d, m.mux(wb_cycle_part_45, pcx_req_d, pcx_req_d_part_1));
  const pcx_req_d_part_3 = m.mux(wb_cycle_part_52, pcx_req_d, m.mux(wb_cycle_part_50, pcx_req_d, pcx_req_d_part_2));
  const pcx_req_d_part_4 = m.mux(wb_cycle_part_55, pcx_req_d, m.mux(wb_cycle_part_53, pcx_req_d, pcx_req_d_part_3));
  m.at(source, 223, () => pcx_req_d_reg.connect(m.mux(pcx_fifo_inst_aclr_part, pcx_req_d, m.mux(wb_cycle_part_56, pcx_req_d, pcx_req_d_part_4))));
  const pcx_atom_d_reg = m.reg("pcx_atom_d_reg", 1, { clock: clk_clock_2 });
  m.dontTouch(pcx_atom_d_reg);
  pcx_atom_d.connect(pcx_atom_d_reg);
  const pcx_atom_d_part = m.mux(state_part_49, pcx_data_fifo.bits(129), m.mux(state_part_48, pcx1_data_fifo.bits(129), pcx_atom_d));
  const pcx_atom_d_part_1 = m.mux(wb_cycle_part_44, m.mux(eth_int_send, pcx_atom_d, pcx_atom_d_part), pcx_atom_d);
  const pcx_atom_d_part_2 = m.mux(wb_cycle_part_49, pcx_atom_d, m.mux(wb_cycle_part_45, pcx_atom_d, pcx_atom_d_part_1));
  const pcx_atom_d_part_3 = m.mux(wb_cycle_part_52, pcx_atom_d, m.mux(wb_cycle_part_50, pcx_atom_d, pcx_atom_d_part_2));
  const pcx_atom_d_part_4 = m.mux(wb_cycle_part_55, pcx_atom_d, m.mux(wb_cycle_part_53, pcx_atom_d, pcx_atom_d_part_3));
  m.at(source, 223, () => pcx_atom_d_reg.connect(m.mux(pcx_fifo_inst_aclr_part, pcx_atom_d, m.mux(wb_cycle_part_56, pcx_atom_d, pcx_atom_d_part_4))));
  const fifo_rd_reg = m.reg("fifo_rd_reg", 1, { clock: clk_clock_2, reset: rstn.not().asAsyncReset(), init: 0 });
  m.dontTouch(fifo_rd_reg);
  fifo_rd.connect(fifo_rd_reg);
  const fifo_rd_part = m.mux(state_part_46, m.lit(0, 1), m.mux(state_part_44, m.lit(0, 1), fifo_rd));
  const fifo_rd_part_1 = m.mux(l1dir_inst_strobe_part, fifo_rd_part, m.mux(wb_cycle_part_42, m.lit(0, 1), fifo_rd));
  const fifo_rd_part_2 = m.mux(eth_int_send, fifo_rd, m.mux(state_part_49, m.lit(1, 1), fifo_rd));
  const fifo_rd_part_3 = m.mux(wb_cycle_part_45, fifo_rd, m.mux(wb_cycle_part_44, fifo_rd_part_2, fifo_rd_part_1));
  const fifo_rd_part_4 = m.mux(wb_cycle_part_50, fifo_rd, m.mux(wb_cycle_part_49, fifo_rd, fifo_rd_part_3));
  const fifo_rd_part_5 = m.mux(wb_cycle_part_53, fifo_rd, m.mux(wb_cycle_part_52, fifo_rd, fifo_rd_part_4));
  m.at(source, 223, () => fifo_rd_reg.connect(m.mux(wb_cycle_part_56, fifo_rd, m.mux(wb_cycle_part_55, fifo_rd, fifo_rd_part_5))));
  const cpu_reg = m.reg("cpu_reg", 1, { clock: clk_clock_2 });
  m.dontTouch(cpu_reg);
  cpu.connect(cpu_reg);
  const cpu_part = pcx_packet_d.bits(10);
  const cpu_part_1 = pcx_packet_d.bits(117);
  const cpu_part_2 = m.mux(wb_cycle_part_24, cpu, m.mux(wb_sel_part_41, m.mux(cpu_part_1, cpu, cpu_part), cpu));
  const cpu_part_3 = m.mux(wb_cycle_part_27, cpu, m.mux(wb_cycle_part_25, cpu, cpu_part_2));
  const cpu_part_4 = m.mux(wb_cycle_part_30, cpu, m.mux(wb_cycle_part_28, cpu, cpu_part_3));
  const cpu_part_5 = m.mux(wb_cycle_part_40, m.mux(wb_cycle_part_31, cpu, cpu_part_4), cpu);
  const cpu_part_6 = m.mux(l1dir_inst_strobe_part, cpu, m.mux(wb_cycle_part_42, cpu, cpu_part_5));
  const cpu_part_7 = m.mux(state_part_49, m.lit(0, 1), m.mux(state_part_48, m.lit(1, 1), cpu));
  const cpu_part_8 = m.mux(wb_cycle_part_44, m.mux(eth_int_send, cpu, cpu_part_7), cpu_part_6);
  const cpu_part_9 = m.mux(wb_cycle_part_49, cpu, m.mux(wb_cycle_part_45, cpu, cpu_part_8));
  const cpu_part_10 = m.mux(wb_cycle_part_52, cpu, m.mux(wb_cycle_part_50, cpu, cpu_part_9));
  const cpu_part_11 = m.mux(wb_cycle_part_55, cpu, m.mux(wb_cycle_part_53, cpu, cpu_part_10));
  m.at(source, 223, () => cpu_reg.connect(m.mux(pcx_fifo_inst_aclr_part, cpu, m.mux(wb_cycle_part_56, cpu, cpu_part_11))));
  const cpu2_reg = m.reg("cpu2_reg", 1, { clock: clk_clock_2 });
  m.dontTouch(cpu2_reg);
  cpu2.connect(cpu2_reg);
  const cpu2_part = m.mux(wb_sel_part_5, cpu2, m.mux(wb_sel_part_4, cpu_part, cpu2));
  const cpu2_part_1 = m.mux(wb_sel_part_8, cpu2, m.mux(wb_sel_part_7, cpu2, cpu2_part));
  const cpu2_part_2 = m.mux(wb_sel_part_11, cpu2, m.mux(wb_sel_part_10, cpu2, cpu2_part_1));
  const cpu2_part_3 = m.mux(wb_cycle_part_3, cpu2, m.mux(wb_strobe_part, cpu2, cpu2_part_2));
  const cpu2_part_4 = m.mux(wb_cycle_part_7, cpu2, m.mux(wb_cycle_part_4, cpu2, cpu2_part_3));
  const cpu2_part_5 = m.mux(wb_cycle_part_13, cpu2, m.mux(wb_cycle_part_9, cpu2, cpu2_part_4));
  const cpu2_part_6 = m.mux(wb_cycle_part_16, cpu2, m.mux(wb_cycle_part_15, cpu2, cpu2_part_5));
  const cpu2_part_7 = m.mux(wb_cycle_part_21, cpu2, m.mux(wb_cycle_part_20, cpu2, cpu2_part_6));
  const cpu2_part_8 = m.mux(wb_cycle_part_36, cpu2, m.mux(wb_cycle_part_34, cpu2, cpu2_part_7));
  const cpu2_part_9 = m.mux(wb_cycle_part_42, cpu2, m.mux(wb_cycle_part_40, cpu2, cpu2_part_8));
  const cpu2_part_10 = m.mux(state_part_49, m.lit(0, 1), m.mux(state_part_48, m.lit(1, 1), cpu2));
  const cpu2_part_11 = m.mux(wb_cycle_part_44, m.mux(eth_int_send, cpu2, cpu2_part_10), m.mux(l1dir_inst_strobe_part, cpu2, cpu2_part_9));
  const cpu2_part_12 = m.mux(wb_cycle_part_49, cpu2, m.mux(wb_cycle_part_45, cpu2, cpu2_part_11));
  const cpu2_part_13 = m.mux(wb_cycle_part_52, cpu2, m.mux(wb_cycle_part_50, cpu2, cpu2_part_12));
  const cpu2_part_14 = m.mux(wb_cycle_part_55, cpu2, m.mux(wb_cycle_part_53, cpu2, cpu2_part_13));
  m.at(source, 223, () => cpu2_reg.connect(m.mux(pcx_fifo_inst_aclr_part, cpu2, m.mux(wb_cycle_part_56, cpu2, cpu2_part_14))));
  const fifo_rd1_reg = m.reg("fifo_rd1_reg", 1, { clock: clk_clock_2 });
  m.dontTouch(fifo_rd1_reg);
  fifo_rd1.connect(fifo_rd1_reg);
  const fifo_rd1_part = m.mux(state_part_46, m.lit(0, 1), m.mux(state_part_44, m.lit(0, 1), fifo_rd1));
  const fifo_rd1_part_1 = m.mux(l1dir_inst_strobe_part, fifo_rd1_part, m.mux(wb_cycle_part_42, m.lit(0, 1), fifo_rd1));
  const fifo_rd1_part_2 = m.mux(state_part_49, fifo_rd1, m.mux(state_part_48, m.lit(1, 1), fifo_rd1));
  const fifo_rd1_part_3 = m.mux(wb_cycle_part_44, m.mux(eth_int_send, fifo_rd1, fifo_rd1_part_2), fifo_rd1_part_1);
  const fifo_rd1_part_4 = m.mux(wb_cycle_part_49, fifo_rd1, m.mux(wb_cycle_part_45, fifo_rd1, fifo_rd1_part_3));
  const fifo_rd1_part_5 = m.mux(wb_cycle_part_52, fifo_rd1, m.mux(wb_cycle_part_50, fifo_rd1, fifo_rd1_part_4));
  const fifo_rd1_part_6 = m.mux(wb_cycle_part_55, fifo_rd1, m.mux(wb_cycle_part_53, fifo_rd1, fifo_rd1_part_5));
  m.at(source, 223, () => fifo_rd1_reg.connect(m.mux(pcx_fifo_inst_aclr_part, fifo_rd1, m.mux(wb_cycle_part_56, fifo_rd1, fifo_rd1_part_6))));
  const pcx_packet_2nd_reg = m.reg("pcx_packet_2nd_reg", 124, { clock: clk_clock_2 });
  m.dontTouch(pcx_packet_2nd_reg);
  pcx_packet_2nd.connect(pcx_packet_2nd_reg);
  const pcx_packet_2nd_part = m.mux(state_part_43, m.cat(m.lit(0, 1), pcx_packet_2nd.bits(122, 0)), pcx_packet_2nd);
  const pcx_packet_2nd_part_1 = m.mux(state_part_46, pcx_packet_2nd, m.mux(state_part_44, pcx_packet_2nd_part, pcx_packet_2nd));
  const pcx_packet_2nd_part_2 = m.mux(l1dir_inst_strobe_part, pcx_packet_2nd_part_1, m.mux(wb_cycle_part_42, pcx_packet, pcx_packet_2nd));
  const pcx_packet_2nd_part_3 = m.mux(wb_cycle_part_45, pcx_packet_2nd, m.mux(wb_cycle_part_44, pcx_packet_2nd, pcx_packet_2nd_part_2));
  const pcx_packet_2nd_part_4 = m.mux(wb_cycle_part_50, pcx_packet_2nd, m.mux(wb_cycle_part_49, pcx_packet_2nd, pcx_packet_2nd_part_3));
  const pcx_packet_2nd_part_5 = m.mux(wb_cycle_part_53, pcx_packet_2nd, m.mux(wb_cycle_part_52, pcx_packet_2nd, pcx_packet_2nd_part_4));
  const pcx_packet_2nd_part_6 = m.mux(wb_cycle_part_56, pcx_packet_2nd, m.mux(wb_cycle_part_55, pcx_packet_2nd, pcx_packet_2nd_part_5));
  m.at(source, 223, () => pcx_packet_2nd_reg.connect(m.mux(pcx_fifo_inst_aclr_part, pcx_packet_2nd, pcx_packet_2nd_part_6)));
  const cpx_packet_1_reg = m.reg("cpx_packet_1_reg", 145, { clock: clk_clock_2 });
  m.dontTouch(cpx_packet_1_reg);
  cpx_packet_1.connect(cpx_packet_1_reg);
  const cpx_packet_1_part = m.cat(m.lit(0, 5), cpx_packet_part_8, m.lit(0, 2), cpu, cpx_packet_part, m.lit(0, 112));
  const cpx_packet_1_part_1 = m.cat(m.lit(20, 5), cpx_packet_1.bits(139, 0));
  const cpx_packet_1_part_2 = m.cat(cpx_packet_1_part_1.bits(144, 140), m.lit(0, 3), cpx_packet_1_part_1.bits(136, 0));
  const cpx_packet_1_part_3 = m.cat(cpx_packet_1_part_2.bits(144, 137), m.lit(1, 1), cpx_packet_1_part_2.bits(135, 0));
  const cpx_packet_1_part_4 = pcx_packet_d.bits(113, 112);
  const cpx_packet_1_part_5 = m.cat(
    cpx_packet_1_part_3.bits(144, 136), cpx_packet_1_part_4,
    cpx_packet_1_part_3.bits(133, 0)
  );
  const cpx_packet_1_part_6 = m.cat(cpx_packet_1_part_5.bits(144, 134), m.lit(0, 4), cpx_packet_1_part_5.bits(129, 0));
  const cpx_packet_1_part_7 = m.cat(cpx_packet_1_part_6.bits(144, 130), pcx_atom_d, cpx_packet_1_part_6.bits(128, 0));
  const cpx_packet_1_part_8 = m.cat(cpx_packet_1_part_7.bits(144, 129), m.lit(0, 1), cpx_packet_1_part_7.bits(127, 0));
  const cpx_packet_1_part_9 = m.mux(wb_sel_part_4, m.cat(cpx_packet_1_part_8.bits(144, 128), cpx_packet_1_part), cpx_packet_1);
  const cpx_packet_1_part_10 = m.mux(wb_sel_part_5, m.lit(0x17000000000000000001d000000000000001dn, 145), cpx_packet_1_part_9);
  const cpx_packet_1_part_11 = m.mux(wb_sel_part_7, m.mux(state_part_2, fp_cpx, cpx_packet_1), cpx_packet_1_part_10);
  const cpx_packet_1_part_12 = m.mux(wb_sel_part_10, cpx_packet_1, m.mux(wb_sel_part_8, cpx_packet_1, cpx_packet_1_part_11));
  const cpx_packet_1_part_13 = m.mux(wb_strobe_part, cpx_packet_1, m.mux(wb_sel_part_11, cpx_packet_1, cpx_packet_1_part_12));
  const cpx_packet_1_part_14 = m.mux(wb_cycle_part_4, cpx_packet_1, m.mux(wb_cycle_part_3, cpx_packet_1, cpx_packet_1_part_13));
  const cpx_packet_1_part_15 = m.mux(wb_cycle_part_9, cpx_packet_1, m.mux(wb_cycle_part_7, cpx_packet_1, cpx_packet_1_part_14));
  const cpx_packet_1_part_16 = m.mux(wb_cycle_part_15, cpx_packet_1, m.mux(wb_cycle_part_13, cpx_packet_1, cpx_packet_1_part_15));
  const cpx_packet_1_part_17 = m.mux(wb_cycle_part_6, m.cat(cpx_packet_1.bits(144, 64), wb_data_i), cpx_packet_1);
  const cpx_packet_1_part_18 = m.mux(wb_cycle_part_20, cpx_packet_1_part_17, m.mux(wb_cycle_part_16, cpx_packet_1, cpx_packet_1_part_16));
  const cpx_packet_1_part_19 = m.cat(m.lit(1, 1), cpx_packet_1.bits(143, 0));
  const cpx_packet_1_part_20 = m.mux(wb_cycle_part_31.or(wb_cycle_part_11), m.lit(1, 32), m.lit(0, 32));
  const cpx_packet_1_part_21 = m.cat(
    cpx_packet_1_part_19.bits(144, 140), cpx_packet_1_part_20.resize(1),
    cpx_packet_1_part_19.bits(138, 0)
  );
  const cpx_packet_1_part_22 = m.cat(cpx_packet_1_part_21.bits(144, 139), m.lit(0, 2), cpx_packet_1_part_21.bits(136, 0));
  const cpx_packet_1_part_23 = m.mux(cpu_part_1.or(wb_cycle_part_30), m.lit(1, 32), m.lit(0, 32));
  const cpx_packet_1_part_24 = cpx_packet_1_part_23.resize(1);
  const cpx_packet_1_part_25 = m.cat(
    cpx_packet_1_part_22.bits(144, 137), cpx_packet_1_part_24,
    cpx_packet_1_part_22.bits(135, 0)
  );
  const cpx_packet_1_part_26 = m.cat(
    cpx_packet_1_part_25.bits(144, 136), cpx_packet_1_part_4,
    cpx_packet_1_part_25.bits(133, 0)
  );
  const cpx_packet_1_part_27 = cpx_packet_1_part_26.bits(130, 0);
  const cpx_packet_1_part_28 = cpx_packet_1_part_26.bits(144, 134);
  const cpx_packet_1_part_29 = m.cat(cpx_packet_1_part_28, m.cat(othercachehit.bits(0), wayval0), cpx_packet_1_part_27);
  const cpx_packet_1_part_30 = pcx_packet_d.bits(110);
  const cpx_packet_1_part_31 = cpu_part_1.not();
  const cpx_packet_1_part_32 = wb_cycle_part_31.and(cpx_packet_1_part_31).and(cpx_packet_1_part_30.not());
  const cpx_packet_1_part_33 = cpx_packet_1_part_32.or(wb_cycle_part_11);
  const cpx_packet_1_part_34 = m.mux(cpx_packet_1_part_33, cpx_packet_1_part_29, m.cat(cpx_packet_1_part_28, m.lit(0, 3), cpx_packet_1_part_27));
  const cpx_packet_1_part_35 = cpx_packet_1_part_34.bits(129, 0);
  const cpx_packet_1_part_36 = m.mux(wb_cycle_part_11.and(l1dir_inst_cacheable_part), m.lit(1, 32), m.lit(0, 32));
  const cpx_packet_1_part_37 = cpx_packet_1_part_34.bits(144, 131);
  const cpx_packet_1_part_38 = m.cat(cpx_packet_1_part_37, cpx_packet_1_part_36.resize(1), cpx_packet_1_part_35);
  const cpx_packet_1_part_39 = m.cat(cpx_packet_1_part_37, pcx_packet_d.bits(108), cpx_packet_1_part_35);
  const cpx_packet_1_part_40 = m.mux(wb_cycle_part_25, cpx_packet_1_part_39, cpx_packet_1_part_38);
  const cpx_packet_1_part_41 = m.cat(cpx_packet_1_part_37, pcx_packet_d.bits(106), cpx_packet_1_part_35);
  const cpx_packet_1_part_42 = m.mux(wb_cycle_part_27, cpx_packet_1_part_41, cpx_packet_1_part_40);
  const cpx_packet_1_part_43 = cpx_packet_1_part_42.bits(128, 0);
  const cpx_packet_1_part_44 = pcx_atom_d.or(wb_cycle_part_24);
  const cpx_packet_1_part_45 = cpx_packet_1_part_42.bits(144, 130);
  const cpx_packet_1_part_46 = m.cat(cpx_packet_1_part_45, cpx_packet_1_part_44, cpx_packet_1_part_43);
  const cpx_packet_1_part_47 = m.cat(cpx_packet_1_part_45, pcx_packet_d.bits(105), cpx_packet_1_part_43);
  const cpx_packet_1_part_48 = m.mux(wb_cycle_part_27, cpx_packet_1_part_47, cpx_packet_1_part_46);
  const cpx_packet_1_part_49 = m.cat(
    cpx_packet_1_part_48.bits(144, 129), cpx_packet_1_part_30.and(wb_cycle_part_31),
    cpx_packet_1_part_48.bits(127, 0)
  );
  const cpx_packet_1_part_50 = m.cat(wb_data_i, wb_data_i);
  const cpx_packet_1_part_51 = cpx_packet_1_part_49.bits(139, 0);
  const cpx_packet_1_part_52 = cpx_packet_1_part_49.bits(144);
  const cpx_packet_1_part_53 = m.cat(cpx_packet_1_part_52, m.lit(1, 4), cpx_packet_1_part_51).bits(144, 128);
  const cpx_packet_1_part_54 = wb_data_i.bits(31, 0);
  const cpx_packet_1_part_55 = m.cat(
    cpx_packet_1_part_54, cpx_packet_1_part_54, cpx_packet_1_part_54, cpx_packet_1_part_54
  );
  const cpx_packet_1_part_56 = wb_data_i.bits(63, 32);
  const cpx_packet_1_part_57 = m.cat(
    cpx_packet_1_part_56, cpx_packet_1_part_56, cpx_packet_1_part_56, cpx_packet_1_part_56
  );
  const cpx_packet_1_part_58 = m.mux(wb_sel_part_18, m.cat(cpx_packet_1_part_53, cpx_packet_1_part_57), m.cat(cpx_packet_1_part_53, cpx_packet_1_part_55));
  const cpx_packet_1_part_59 = m.mux(l1dir_inst_cacheable_part, cpx_packet_1_part_58, m.cat(cpx_packet_1_part_53, cpx_packet_1_part_50));
  const cpx_packet_1_part_60 = m.mux(wb_cycle_part_11, cpx_packet_1_part_59, cpx_packet_1_part_49);
  const cpx_packet_1_part_61 = m.cat(cpx_packet_1_part_52, m.lit(0, 4), cpx_packet_1_part_51).bits(144, 128);
  const cpx_packet_1_part_62 = m.cat(cpx_packet_1_part_61, cpx_packet_1_part_50);
  const cpx_packet_1_part_63 = m.mux(wb_cycle_part_24, cpx_packet_1_part_62, cpx_packet_1_part_60);
  const cpx_packet_1_part_64 = m.cat(m.lit(0, 5), cpx_packet_part_8, m.lit(0, 2), cpu, cpx_packet_part, inval_vect0);
  const cpx_packet_1_part_65 = m.cat(cpx_packet_1_part_52, m.lit(6, 4), cpx_packet_1_part_51).bits(144, 128);
  const cpx_packet_1_part_66 = m.mux(wb_cycle_part_25, m.cat(cpx_packet_1_part_65, cpx_packet_1_part_64), cpx_packet_1_part_63);
  const cpx_packet_1_part_67 = m.cat(cpx_packet_1_part_52, m.lit(2, 4), cpx_packet_1_part_51).bits(144, 128);
  const cpx_packet_1_part_68 = m.mux(wb_cycle_part_27, m.cat(cpx_packet_1_part_67, cpx_packet_1_part_50), cpx_packet_1_part_66);
  const cpx_packet_1_part_69 = m.mux(wb_cycle_part_28, cpx_packet_1_part_62, cpx_packet_1_part_68);
  const cpx_packet_1_part_70 = pcx_packet_d.bits(109);
  const cpx_packet_1_part_71 = m.cat(
    m.lit(0, 2), cpx_packet_1_part_70, m.lit(0, 2), cpx_packet_part_8, m.lit(0, 2), cpu,
    cpx_packet_part, inval_vect0
  );
  const cpx_packet_1_part_72 = m.cat(cpx_packet_1_part_52, m.lit(4, 4), cpx_packet_1_part_51).bits(144, 128);
  const cpx_packet_1_part_73 = m.mux(wb_cycle_part_30, m.cat(cpx_packet_1_part_72, cpx_packet_1_part_71), cpx_packet_1_part_69);
  const cpx_packet_1_part_74 = m.mux(wb_sel_part_18, m.cat(cpx_packet_1_part_61, cpx_packet_1_part_57), m.cat(cpx_packet_1_part_61, cpx_packet_1_part_55));
  const cpx_packet_1_part_75 = m.mux(wb_sel_part_35, cpx_packet_1_part_74, cpx_packet_1_part_62);
  const cpx_packet_1_part_76 = wb_data_i.bits(15, 0);
  const cpx_packet_1_part_77 = m.cat(
    cpx_packet_1_part_76, cpx_packet_1_part_76, cpx_packet_1_part_76, cpx_packet_1_part_76,
    cpx_packet_1_part_76, cpx_packet_1_part_76, cpx_packet_1_part_76, cpx_packet_1_part_76
  );
  const cpx_packet_1_part_78 = wb_data_i.bits(31, 16);
  const cpx_packet_1_part_79 = m.cat(
    cpx_packet_1_part_78, cpx_packet_1_part_78, cpx_packet_1_part_78, cpx_packet_1_part_78,
    cpx_packet_1_part_78, cpx_packet_1_part_78, cpx_packet_1_part_78, cpx_packet_1_part_78
  );
  const cpx_packet_1_part_80 = m.mux(wb_sel_part_49, m.cat(cpx_packet_1_part_61, cpx_packet_1_part_79), m.cat(cpx_packet_1_part_61, cpx_packet_1_part_77));
  const cpx_packet_1_part_81 = wb_data_i.bits(47, 32);
  const cpx_packet_1_part_82 = m.cat(
    cpx_packet_1_part_81, cpx_packet_1_part_81, cpx_packet_1_part_81, cpx_packet_1_part_81,
    cpx_packet_1_part_81, cpx_packet_1_part_81, cpx_packet_1_part_81, cpx_packet_1_part_81
  );
  const cpx_packet_1_part_83 = m.mux(wb_sel_part_50, m.cat(cpx_packet_1_part_61, cpx_packet_1_part_82), cpx_packet_1_part_80);
  const cpx_packet_1_part_84 = wb_data_i.bits(63, 48);
  const cpx_packet_1_part_85 = m.cat(
    cpx_packet_1_part_84, cpx_packet_1_part_84, cpx_packet_1_part_84, cpx_packet_1_part_84,
    cpx_packet_1_part_84, cpx_packet_1_part_84, cpx_packet_1_part_84, cpx_packet_1_part_84
  );
  const cpx_packet_1_part_86 = m.mux(wb_sel_part_52, m.cat(cpx_packet_1_part_61, cpx_packet_1_part_85), cpx_packet_1_part_83);
  const cpx_packet_1_part_87 = m.mux(wb_sel_part_54, cpx_packet_1_part_86, cpx_packet_1_part_75);
  const cpx_packet_1_part_88 = wb_data_i.bits(7, 0);
  const cpx_packet_1_part_89 = m.cat(
    cpx_packet_1_part_88, cpx_packet_1_part_88, cpx_packet_1_part_88, cpx_packet_1_part_88,
    cpx_packet_1_part_88, cpx_packet_1_part_88, cpx_packet_1_part_88, cpx_packet_1_part_88,
    cpx_packet_1_part_88, cpx_packet_1_part_88, cpx_packet_1_part_88, cpx_packet_1_part_88,
    cpx_packet_1_part_88, cpx_packet_1_part_88, cpx_packet_1_part_88, cpx_packet_1_part_88
  );
  const cpx_packet_1_part_90 = wb_data_i.bits(15, 8);
  const cpx_packet_1_part_91 = m.cat(
    cpx_packet_1_part_90, cpx_packet_1_part_90, cpx_packet_1_part_90, cpx_packet_1_part_90,
    cpx_packet_1_part_90, cpx_packet_1_part_90, cpx_packet_1_part_90, cpx_packet_1_part_90,
    cpx_packet_1_part_90, cpx_packet_1_part_90, cpx_packet_1_part_90, cpx_packet_1_part_90,
    cpx_packet_1_part_90, cpx_packet_1_part_90, cpx_packet_1_part_90, cpx_packet_1_part_90
  );
  const cpx_packet_1_part_92 = m.mux(wb_sel_part_21, m.cat(cpx_packet_1_part_61, cpx_packet_1_part_91), m.cat(cpx_packet_1_part_61, cpx_packet_1_part_89));
  const cpx_packet_1_part_93 = wb_data_i.bits(23, 16);
  const cpx_packet_1_part_94 = m.cat(
    cpx_packet_1_part_93, cpx_packet_1_part_93, cpx_packet_1_part_93, cpx_packet_1_part_93,
    cpx_packet_1_part_93, cpx_packet_1_part_93, cpx_packet_1_part_93, cpx_packet_1_part_93,
    cpx_packet_1_part_93, cpx_packet_1_part_93, cpx_packet_1_part_93, cpx_packet_1_part_93,
    cpx_packet_1_part_93, cpx_packet_1_part_93, cpx_packet_1_part_93, cpx_packet_1_part_93
  );
  const cpx_packet_1_part_95 = m.mux(wb_sel_part_22, m.cat(cpx_packet_1_part_61, cpx_packet_1_part_94), cpx_packet_1_part_92);
  const cpx_packet_1_part_96 = wb_data_i.bits(31, 24);
  const cpx_packet_1_part_97 = m.cat(
    cpx_packet_1_part_96, cpx_packet_1_part_96, cpx_packet_1_part_96, cpx_packet_1_part_96,
    cpx_packet_1_part_96, cpx_packet_1_part_96, cpx_packet_1_part_96, cpx_packet_1_part_96,
    cpx_packet_1_part_96, cpx_packet_1_part_96, cpx_packet_1_part_96, cpx_packet_1_part_96,
    cpx_packet_1_part_96, cpx_packet_1_part_96, cpx_packet_1_part_96, cpx_packet_1_part_96
  );
  const cpx_packet_1_part_98 = m.mux(wb_sel_part_24, m.cat(cpx_packet_1_part_61, cpx_packet_1_part_97), cpx_packet_1_part_95);
  const cpx_packet_1_part_99 = wb_data_i.bits(39, 32);
  const cpx_packet_1_part_100 = m.cat(
    cpx_packet_1_part_99, cpx_packet_1_part_99, cpx_packet_1_part_99, cpx_packet_1_part_99,
    cpx_packet_1_part_99, cpx_packet_1_part_99, cpx_packet_1_part_99, cpx_packet_1_part_99,
    cpx_packet_1_part_99, cpx_packet_1_part_99, cpx_packet_1_part_99, cpx_packet_1_part_99,
    cpx_packet_1_part_99, cpx_packet_1_part_99, cpx_packet_1_part_99, cpx_packet_1_part_99
  );
  const cpx_packet_1_part_101 = m.mux(wb_sel_part_25, m.cat(cpx_packet_1_part_61, cpx_packet_1_part_100), cpx_packet_1_part_98);
  const cpx_packet_1_part_102 = wb_data_i.bits(47, 40);
  const cpx_packet_1_part_103 = m.cat(
    cpx_packet_1_part_102, cpx_packet_1_part_102, cpx_packet_1_part_102,
    cpx_packet_1_part_102, cpx_packet_1_part_102, cpx_packet_1_part_102,
    cpx_packet_1_part_102, cpx_packet_1_part_102, cpx_packet_1_part_102,
    cpx_packet_1_part_102, cpx_packet_1_part_102, cpx_packet_1_part_102,
    cpx_packet_1_part_102, cpx_packet_1_part_102, cpx_packet_1_part_102,
    cpx_packet_1_part_102
  );
  const cpx_packet_1_part_104 = m.mux(wb_sel_part_27, m.cat(cpx_packet_1_part_61, cpx_packet_1_part_103), cpx_packet_1_part_101);
  const cpx_packet_1_part_105 = wb_data_i.bits(55, 48);
  const cpx_packet_1_part_106 = m.cat(
    cpx_packet_1_part_105, cpx_packet_1_part_105, cpx_packet_1_part_105,
    cpx_packet_1_part_105, cpx_packet_1_part_105, cpx_packet_1_part_105,
    cpx_packet_1_part_105, cpx_packet_1_part_105, cpx_packet_1_part_105,
    cpx_packet_1_part_105, cpx_packet_1_part_105, cpx_packet_1_part_105,
    cpx_packet_1_part_105, cpx_packet_1_part_105, cpx_packet_1_part_105,
    cpx_packet_1_part_105
  );
  const cpx_packet_1_part_107 = m.mux(wb_sel_part_28, m.cat(cpx_packet_1_part_61, cpx_packet_1_part_106), cpx_packet_1_part_104);
  const cpx_packet_1_part_108 = wb_data_i.bits(63, 56);
  const cpx_packet_1_part_109 = m.cat(
    cpx_packet_1_part_108, cpx_packet_1_part_108, cpx_packet_1_part_108,
    cpx_packet_1_part_108, cpx_packet_1_part_108, cpx_packet_1_part_108,
    cpx_packet_1_part_108, cpx_packet_1_part_108, cpx_packet_1_part_108,
    cpx_packet_1_part_108, cpx_packet_1_part_108, cpx_packet_1_part_108,
    cpx_packet_1_part_108, cpx_packet_1_part_108, cpx_packet_1_part_108,
    cpx_packet_1_part_108
  );
  const cpx_packet_1_part_110 = m.mux(wb_sel_part_30, m.cat(cpx_packet_1_part_61, cpx_packet_1_part_109), cpx_packet_1_part_107);
  const cpx_packet_1_part_111 = m.mux(wb_sel_part_33, cpx_packet_1_part_110, cpx_packet_1_part_87);
  const cpx_packet_1_part_112 = m.mux(l1dir_inst_cacheable_part_1, cpx_packet_1_part_62, cpx_packet_1_part_111);
  const cpx_packet_1_part_113 = m.mux(wb_cycle_part_31, cpx_packet_1_part_112, cpx_packet_1_part_73);
  const cpx_packet_1_part_114 = m.mux(wb_cycle_part_34, m.mux(wb_cycle_part_33, cpx_packet_1_part_113, cpx_packet_1), m.mux(wb_cycle_part_21, cpx_packet_1, cpx_packet_1_part_18));
  const cpx_packet_1_part_115 = m.cat(
    m.lit(0, 2), cpx_packet_1_part_70, m.mux(wb_cycle_part_31, m.lit(1, 2), m.lit(2, 2)),
    cpx_packet_part_8, m.lit(0, 2), cpu, cpx_packet_part, m.lit(0, 112)
  );
  const cpx_packet_1_part_116 = m.cat(cpx_packet_1_part_19.bits(144), m.lit(4, 4), cpx_packet_1_part_19.bits(139, 0));
  const cpx_packet_1_part_117 = m.cat(
    cpx_packet_1_part_116.bits(144, 140), m.lit(1, 1), cpx_packet_1_part_116.bits(138, 0)
  );
  const cpx_packet_1_part_118 = m.cat(
    cpx_packet_1_part_117.bits(144, 139), m.lit(0, 2), cpx_packet_1_part_117.bits(136, 0)
  );
  const cpx_packet_1_part_119 = m.cat(cpx_packet_1_part_118.bits(144, 137), cpu_part_1, cpx_packet_1_part_118.bits(135, 0));
  const cpx_packet_1_part_120 = m.cat(
    cpx_packet_1_part_119.bits(144, 136), cpx_packet_1_part_4,
    cpx_packet_1_part_119.bits(133, 0)
  );
  const cpx_packet_1_part_121 = m.cat(
    cpx_packet_1_part_120.bits(144, 134), m.lit(0, 3), cpx_packet_1_part_120.bits(130, 0)
  );
  const cpx_packet_1_part_122 = m.mux(wb_cycle_part_11.and(pcx_req_d.eq(m.lit(16, 5))), m.lit(1, 32), m.lit(0, 32));
  const cpx_packet_1_part_123 = m.cat(
    cpx_packet_1_part_121.bits(144, 131), cpx_packet_1_part_122.resize(1),
    cpx_packet_1_part_121.bits(129, 0)
  );
  const cpx_packet_1_part_124 = m.cat(cpx_packet_1_part_123.bits(144, 130), pcx_atom_d, cpx_packet_1_part_123.bits(128, 0));
  const cpx_packet_1_part_125 = m.cat(
    cpx_packet_1_part_124.bits(144, 129), cpx_packet_1_part_30,
    cpx_packet_1_part_124.bits(127, 0)
  );
  const cpx_packet_1_part_126 = m.cat(cpx_packet_1_part_125.bits(144, 128), cpx_packet_1_part_115);
  const cpx_packet_1_part_127 = m.mux(wb_cycle_part_38, cpx_packet_1_part_126, cpx_packet_1);
  const cpx_packet_1_part_128 = pcx_packet_d.bits(17, 0);
  const cpx_packet_1_part_129 = m.cat(
    m.lit(0x170, 9), cpx_packet_1_part_4, m.lit(0, 52), cpx_packet_1_part_128,
    m.lit(0, 46), cpx_packet_1_part_128
  );
  const cpx_packet_1_part_130 = m.cat(
    m.lit(0x171, 9), cpx_packet_1_part_4, m.lit(0, 11), cpx_packet_part_8, m.lit(0, 2),
    cpu, cpx_packet_part, m.lit(0, 30), cpx_packet_1_part_128, m.lit(0, 46),
    cpx_packet_1_part_128
  );
  const cpx_packet_1_part_131 = m.mux(wb_sel_part_41, m.mux(cpu_part_1, cpx_packet_1_part_130, cpx_packet_1_part_129), cpx_packet_1_part_127);
  const cpx_packet_1_part_132 = m.mux(wb_cycle_part_24, cpx_packet_1_part_127, cpx_packet_1_part_131);
  const cpx_packet_1_part_133 = m.mux(wb_cycle_part_25, cpx_packet_1_part_127, cpx_packet_1_part_132);
  const cpx_packet_1_part_134 = m.mux(wb_cycle_part_27, cpx_packet_1_part_127, cpx_packet_1_part_133);
  const cpx_packet_1_part_135 = m.mux(wb_cycle_part_28, cpx_packet_1_part_127, cpx_packet_1_part_134);
  const cpx_packet_1_part_136 = m.mux(wb_cycle_part_30, cpx_packet_1_part_127, cpx_packet_1_part_135);
  const cpx_packet_1_part_137 = m.mux(wb_cycle_part_31, cpx_packet_1_part_127, cpx_packet_1_part_136);
  const cpx_packet_1_part_138 = m.mux(wb_cycle_part_40, cpx_packet_1_part_137, m.mux(wb_cycle_part_36, cpx_packet_1, cpx_packet_1_part_114));
  const cpx_packet_1_part_139 = m.mux(l1dir_inst_strobe_part, cpx_packet_1, m.mux(wb_cycle_part_42, cpx_packet_1, cpx_packet_1_part_138));
  const cpx_packet_1_part_140 = m.mux(wb_cycle_part_45, cpx_packet_1, m.mux(wb_cycle_part_44, cpx_packet_1, cpx_packet_1_part_139));
  const cpx_packet_1_part_141 = m.mux(wb_cycle_part_50, cpx_packet_1, m.mux(wb_cycle_part_49, cpx_packet_1, cpx_packet_1_part_140));
  const cpx_packet_1_part_142 = m.mux(wb_cycle_part_53, cpx_packet_1, m.mux(wb_cycle_part_52, cpx_packet_1, cpx_packet_1_part_141));
  const cpx_packet_1_part_143 = m.mux(wb_cycle_part_56, cpx_packet_1, m.mux(wb_cycle_part_55, cpx_packet_1, cpx_packet_1_part_142));
  m.at(source, 223, () => cpx_packet_1_reg.connect(m.mux(pcx_fifo_inst_aclr_part, cpx_packet_1, cpx_packet_1_part_143)));
  const cpx_packet_2_reg = m.reg("cpx_packet_2_reg", 145, { clock: clk_clock_2 });
  m.dontTouch(cpx_packet_2_reg);
  cpx_packet_2.connect(cpx_packet_2_reg);
  const cpx_packet_2_part = m.cat(
    m.lit(0x170, 9), m.lit(0, 54), cpx_packet_1_part_128, m.lit(0, 46),
    cpx_packet_1_part_128
  );
  const cpx_packet_2_part_1 = m.mux(wb_sel_part_5, cpx_packet_2, m.mux(wb_sel_part_4, cpx_packet_2_part, cpx_packet_2));
  const cpx_packet_2_part_2 = m.mux(wb_sel_part_8, cpx_packet_2, m.mux(wb_sel_part_7, cpx_packet_2, cpx_packet_2_part_1));
  const cpx_packet_2_part_3 = m.mux(wb_sel_part_11, cpx_packet_2, m.mux(wb_sel_part_10, cpx_packet_2, cpx_packet_2_part_2));
  const cpx_packet_2_part_4 = m.mux(wb_cycle_part_3, cpx_packet_2, m.mux(wb_strobe_part, cpx_packet_2, cpx_packet_2_part_3));
  const cpx_packet_2_part_5 = m.mux(wb_cycle_part_6, m.cat(cpx_packet_2.bits(144, 64), wb_data_i), cpx_packet_2);
  const cpx_packet_2_part_6 = m.mux(wb_cycle_part_7, cpx_packet_2_part_5, m.mux(wb_cycle_part_4, cpx_packet_2, cpx_packet_2_part_4));
  const cpx_packet_2_part_7 = m.cat(cpx_packet_2.bits(144, 128), wb_data_i, cpx_packet_2.bits(63, 0));
  const cpx_packet_2_part_8 = m.mux(wb_cycle_part_6, m.mux(wb_cycle_part_11, cpx_packet_2_part_7, cpx_packet_2), cpx_packet_2);
  const cpx_packet_2_part_9 = m.mux(wb_cycle_part_13, cpx_packet_2_part_8, m.mux(wb_cycle_part_9, cpx_packet_2, cpx_packet_2_part_6));
  const cpx_packet_2_part_10 = m.mux(wb_cycle_part_16, cpx_packet_2, m.mux(wb_cycle_part_15, cpx_packet_2, cpx_packet_2_part_9));
  const cpx_packet_2_part_11 = m.mux(wb_cycle_part_21, cpx_packet_2, m.mux(wb_cycle_part_20, cpx_packet_2, cpx_packet_2_part_10));
  const cpx_packet_2_part_12 = m.cat(m.lit(1, 1), cpx_packet_2.bits(143, 0));
  const cpx_packet_2_part_13 = m.cat(cpx_packet_2_part_12.bits(144, 140), m.lit(0, 1), cpx_packet_2_part_12.bits(138, 0));
  const cpx_packet_2_part_14 = m.cat(cpx_packet_2_part_13.bits(144, 139), m.lit(0, 2), cpx_packet_2_part_13.bits(136, 0));
  const cpx_packet_2_part_15 = m.cat(
    cpx_packet_2_part_14.bits(144, 137), cpx_packet_1_part_24,
    cpx_packet_2_part_14.bits(135, 0)
  );
  const cpx_packet_2_part_16 = m.cat(
    cpx_packet_2_part_15.bits(144, 136), cpx_packet_1_part_4,
    cpx_packet_2_part_15.bits(133, 0)
  );
  const cpx_packet_2_part_17 = cpx_packet_2_part_16.bits(130, 0);
  const cpx_packet_2_part_18 = cpx_packet_2_part_16.bits(144, 134);
  const cpx_packet_2_part_19 = m.cat(cpx_packet_2_part_18, m.cat(othercachehit.bits(1), wayval1), cpx_packet_2_part_17);
  const cpx_packet_2_part_20 = m.mux(wb_cycle_part_11, cpx_packet_2_part_19, m.cat(cpx_packet_2_part_18, m.lit(0, 3), cpx_packet_2_part_17));
  const cpx_packet_2_part_21 = m.cat(cpx_packet_2_part_20.bits(144, 131), m.lit(0, 1), cpx_packet_2_part_20.bits(129, 0));
  const cpx_packet_2_part_22 = m.cat(
    cpx_packet_2_part_21.bits(144, 130), cpx_packet_1_part_44.or(wb_addr_part_20),
    cpx_packet_2_part_21.bits(128, 0)
  );
  const cpx_packet_2_part_23 = m.cat(cpx_packet_2_part_22.bits(144, 129), m.lit(0, 1), cpx_packet_2_part_22.bits(127, 0));
  const cpx_packet_2_part_24 = cpx_packet_2_part_23.bits(139, 0);
  const cpx_packet_2_part_25 = cpx_packet_2_part_23.bits(144);
  const cpx_packet_2_part_26 = m.mux(wb_cycle_part_11, m.cat(cpx_packet_2_part_25, m.lit(1, 4), cpx_packet_2_part_24), cpx_packet_2_part_23);
  const cpx_packet_2_part_27 = m.cat(cpx_packet_2_part_25, m.lit(4, 4), cpx_packet_2_part_24).bits(144, 128);
  const cpx_packet_2_part_28 = m.cat(cpx_packet_2_part_27, cpx_packet_1_part_64);
  const cpx_packet_2_part_29 = m.mux(wb_cycle_part_24, cpx_packet_2_part_28, cpx_packet_2_part_26);
  const cpx_packet_2_part_30 = m.mux(wb_cycle_part_25, cpx_packet_2_part_23, cpx_packet_2_part_29);
  const cpx_packet_2_part_31 = m.mux(wb_cycle_part_27, cpx_packet_2_part_23, cpx_packet_2_part_30);
  const cpx_packet_2_part_32 = m.mux(wb_cycle_part_28, cpx_packet_2_part_28, cpx_packet_2_part_31);
  const cpx_packet_2_part_33 = m.mux(wb_cycle_part_30, cpx_packet_2_part_23, cpx_packet_2_part_32);
  const cpx_packet_2_part_34 = m.mux(wb_cycle_part_31, cpx_packet_2_part_23, cpx_packet_2_part_33);
  const cpx_packet_2_part_35 = m.mux(wb_cycle_part_34, m.mux(wb_cycle_part_33, cpx_packet_2_part_34, cpx_packet_2), cpx_packet_2_part_11);
  const cpx_packet_2_part_36 = m.mux(wb_cycle_part_40, cpx_packet_2, m.mux(wb_cycle_part_36, cpx_packet_2, cpx_packet_2_part_35));
  const cpx_packet_2_part_37 = m.mux(l1dir_inst_strobe_part, cpx_packet_2, m.mux(wb_cycle_part_42, cpx_packet_2, cpx_packet_2_part_36));
  const cpx_packet_2_part_38 = m.mux(wb_cycle_part_45, cpx_packet_2, m.mux(wb_cycle_part_44, cpx_packet_2, cpx_packet_2_part_37));
  const cpx_packet_2_part_39 = m.mux(wb_cycle_part_50, cpx_packet_2, m.mux(wb_cycle_part_49, cpx_packet_2, cpx_packet_2_part_38));
  const cpx_packet_2_part_40 = m.mux(wb_cycle_part_53, cpx_packet_2, m.mux(wb_cycle_part_52, cpx_packet_2, cpx_packet_2_part_39));
  const cpx_packet_2_part_41 = m.mux(wb_cycle_part_56, cpx_packet_2, m.mux(wb_cycle_part_55, cpx_packet_2, cpx_packet_2_part_40));
  m.at(source, 223, () => cpx_packet_2_reg.connect(m.mux(pcx_fifo_inst_aclr_part, cpx_packet_2, cpx_packet_2_part_41)));
  const fp_pcx_reg = m.reg("fp_pcx_reg", 124, { clock: clk_clock_2, reset: rstn.not().asAsyncReset(), init: 0 });
  m.dontTouch(fp_pcx_reg);
  fp_pcx.connect(fp_pcx_reg);
  const fp_pcx_part = m.mux(wb_sel_part_10, pcx_packet_2nd, m.mux(wb_sel_part_8, m.lit(0, 124), fp_pcx));
  const fp_pcx_part_1 = m.mux(wb_strobe_part, fp_pcx, m.mux(wb_sel_part_11, pcx_packet_d, fp_pcx_part));
  const fp_pcx_part_2 = m.mux(wb_cycle_part_4, fp_pcx, m.mux(wb_cycle_part_3, fp_pcx, fp_pcx_part_1));
  const fp_pcx_part_3 = m.mux(wb_cycle_part_9, fp_pcx, m.mux(wb_cycle_part_7, fp_pcx, fp_pcx_part_2));
  const fp_pcx_part_4 = m.mux(wb_cycle_part_15, fp_pcx, m.mux(wb_cycle_part_13, fp_pcx, fp_pcx_part_3));
  const fp_pcx_part_5 = m.mux(wb_cycle_part_20, fp_pcx, m.mux(wb_cycle_part_16, fp_pcx, fp_pcx_part_4));
  const fp_pcx_part_6 = m.mux(wb_cycle_part_34, fp_pcx, m.mux(wb_cycle_part_21, fp_pcx, fp_pcx_part_5));
  const fp_pcx_part_7 = m.mux(wb_cycle_part_40, fp_pcx, m.mux(wb_cycle_part_36, fp_pcx, fp_pcx_part_6));
  const fp_pcx_part_8 = m.mux(l1dir_inst_strobe_part, fp_pcx, m.mux(wb_cycle_part_42, fp_pcx, fp_pcx_part_7));
  const fp_pcx_part_9 = m.mux(wb_cycle_part_45, fp_pcx, m.mux(wb_cycle_part_44, fp_pcx, fp_pcx_part_8));
  const fp_pcx_part_10 = m.mux(wb_cycle_part_50, fp_pcx, m.mux(wb_cycle_part_49, fp_pcx, fp_pcx_part_9));
  const fp_pcx_part_11 = m.mux(wb_cycle_part_53, fp_pcx, m.mux(wb_cycle_part_52, fp_pcx, fp_pcx_part_10));
  m.at(source, 223, () => fp_pcx_reg.connect(m.mux(wb_cycle_part_56, fp_pcx, m.mux(wb_cycle_part_55, fp_pcx, fp_pcx_part_11))));
  const fp_req_reg = m.reg("fp_req_reg", 1, { clock: clk_clock_2, reset: rstn.not().asAsyncReset(), init: 0 });
  m.dontTouch(fp_req_reg);
  fp_req.connect(fp_req_reg);
  const fp_req_part = m.mux(wb_sel_part_10, fp_req, m.mux(wb_sel_part_8, m.lit(0, 1), fp_req));
  const fp_req_part_1 = m.mux(wb_strobe_part, fp_req, m.mux(wb_sel_part_11, m.lit(1, 1), fp_req_part));
  const fp_req_part_2 = m.mux(wb_cycle_part_4, fp_req, m.mux(wb_cycle_part_3, fp_req, fp_req_part_1));
  const fp_req_part_3 = m.mux(wb_cycle_part_9, fp_req, m.mux(wb_cycle_part_7, fp_req, fp_req_part_2));
  const fp_req_part_4 = m.mux(wb_cycle_part_15, fp_req, m.mux(wb_cycle_part_13, fp_req, fp_req_part_3));
  const fp_req_part_5 = m.mux(wb_cycle_part_20, fp_req, m.mux(wb_cycle_part_16, fp_req, fp_req_part_4));
  const fp_req_part_6 = m.mux(wb_cycle_part_34, fp_req, m.mux(wb_cycle_part_21, fp_req, fp_req_part_5));
  const fp_req_part_7 = m.mux(wb_cycle_part_40, fp_req, m.mux(wb_cycle_part_36, fp_req, fp_req_part_6));
  const fp_req_part_8 = m.mux(l1dir_inst_strobe_part, fp_req, m.mux(wb_cycle_part_42, fp_req, fp_req_part_7));
  const fp_req_part_9 = m.mux(wb_cycle_part_45, fp_req, m.mux(wb_cycle_part_44, fp_req, fp_req_part_8));
  const fp_req_part_10 = m.mux(wb_cycle_part_50, fp_req, m.mux(wb_cycle_part_49, fp_req, fp_req_part_9));
  const fp_req_part_11 = m.mux(wb_cycle_part_53, fp_req, m.mux(wb_cycle_part_52, fp_req, fp_req_part_10));
  m.at(source, 223, () => fp_req_reg.connect(m.mux(wb_cycle_part_56, fp_req, m.mux(wb_cycle_part_55, fp_req, fp_req_part_11))));
}));
