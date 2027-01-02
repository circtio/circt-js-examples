/////////////////////////////////////////////////////////////////////
////                                                             ////
////  WISHBONE Connection Bus Top Level		                 ////
////                                                             ////
////                                                             ////
////  Author: Johny Chi			                         ////
////          chisuhua@yahoo.com.cn                              ////
////                                                             ////
////                                                             ////
////                                                             ////
/////////////////////////////////////////////////////////////////////
////                                                              ////
//// Copyright (C) 2000 Authors and OPENCORES.ORG                 ////
////                                                              ////
//// This source file may be used and distributed without         ////
//// restriction provided that this copyright statement is not    ////
//// removed from the file and that any derivative work contains  ////
//// the original copyright notice and the associated disclaimer. ////
////                                                              ////
//// This source file is free software; you can redistribute it   ////
//// and/or modify it under the terms of the GNU Lesser General   ////
//// Public License as published by the Free Software Foundation; ////
//// either version 2.1 of the License, or (at your option) any   ////
//// later version.                                               ////
////                                                              ////
//// This source is distributed in the hope that it will be       ////
//// useful, but WITHOUT ANY WARRANTY; without even the implied   ////
//// warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR      ////
//// PURPOSE.  See the GNU Lesser General Public License for more ////
//// details.                                                     ////
////                                                              ////
//// You should have received a copy of the GNU Lesser General    ////
//// Public License along with this source; if not, download it   ////
//// from http://www.opencores.org/lgpl.shtml                     ////
////                                                              ////
//////////////////////////////////////////////////////////////////////
//
//  Description
//	1. Up to 8 masters and 8 slaves share bus Wishbone connection
//	2. no priorty arbitor , 8 masters are processed in a round
//	   robin way,
//	3. if WB_USE_TRISTATE was defined, the share bus is a tristate
//	   bus, and use less logic resource.
//	4. wb_conbus was synthesis to XC2S100-5-PQ208 using synplify,
//     Max speed >60M , and 374 SLICE if using Multiplexor bus
//		or 150 SLICE if using tri-state bus.
//

// Modified 2027-01-02 by circtio. Translated from W1 RTL to JavaScript for two-state simulation.
// WB/wb_conbus_top.v:60 (fixed configuration)
// Specialized for child_instance at WB/wb_conbus_top.v:544.
import { defineModule } from '@circt/circt';
import wb_conbus_arbModule from './wb_conbus_arb.mjs';

const source = "WB/wb_conbus_top.v";
export default defineModule("wb_conbus_top", m => m.at(source, 60, () => {
  const clk_i = m.input("clk_i", 1);
  const rst_i = m.input("rst_i", 1);
  const m0_dat_i = m.input("m0_dat_i", 64);
  const m0_dat_o = m.output("m0_dat_o", 64);
  const m0_adr_i = m.input("m0_adr_i", 64);
  const m0_sel_i = m.input("m0_sel_i", 8);
  const m0_we_i = m.input("m0_we_i", 1);
  const m0_cyc_i = m.input("m0_cyc_i", 1);
  const m0_stb_i = m.input("m0_stb_i", 1);
  const m0_ack_o = m.output("m0_ack_o", 1);
  const m0_err_o = m.output("m0_err_o", 1);
  const m0_rty_o = m.output("m0_rty_o", 1);
  const m0_cab_i = m.input("m0_cab_i", 1);
  const m1_dat_i = m.input("m1_dat_i", 64);
  const m1_dat_o = m.output("m1_dat_o", 64);
  const m1_adr_i = m.input("m1_adr_i", 64);
  const m1_sel_i = m.input("m1_sel_i", 8);
  const m1_we_i = m.input("m1_we_i", 1);
  const m1_cyc_i = m.input("m1_cyc_i", 1);
  const m1_stb_i = m.input("m1_stb_i", 1);
  const m1_ack_o = m.output("m1_ack_o", 1);
  const m1_err_o = m.output("m1_err_o", 1);
  const m1_rty_o = m.output("m1_rty_o", 1);
  const m1_cab_i = m.input("m1_cab_i", 1);
  const m2_dat_i = m.input("m2_dat_i", 64);
  const m2_dat_o = m.output("m2_dat_o", 64);
  const m2_adr_i = m.input("m2_adr_i", 64);
  const m2_sel_i = m.input("m2_sel_i", 8);
  const m2_we_i = m.input("m2_we_i", 1);
  const m2_cyc_i = m.input("m2_cyc_i", 1);
  const m2_stb_i = m.input("m2_stb_i", 1);
  const m2_ack_o = m.output("m2_ack_o", 1);
  const m2_err_o = m.output("m2_err_o", 1);
  const m2_rty_o = m.output("m2_rty_o", 1);
  const m2_cab_i = m.input("m2_cab_i", 1);
  const m3_dat_i = m.input("m3_dat_i", 64);
  const m3_dat_o = m.output("m3_dat_o", 64);
  const m3_adr_i = m.input("m3_adr_i", 64);
  const m3_sel_i = m.input("m3_sel_i", 8);
  const m3_we_i = m.input("m3_we_i", 1);
  const m3_cyc_i = m.input("m3_cyc_i", 1);
  const m3_stb_i = m.input("m3_stb_i", 1);
  const m3_ack_o = m.output("m3_ack_o", 1);
  const m3_err_o = m.output("m3_err_o", 1);
  const m3_rty_o = m.output("m3_rty_o", 1);
  const m3_cab_i = m.input("m3_cab_i", 1);
  const m4_dat_i = m.input("m4_dat_i", 64);
  const m4_dat_o = m.output("m4_dat_o", 64);
  const m4_adr_i = m.input("m4_adr_i", 64);
  const m4_sel_i = m.input("m4_sel_i", 8);
  const m4_we_i = m.input("m4_we_i", 1);
  const m4_cyc_i = m.input("m4_cyc_i", 1);
  const m4_stb_i = m.input("m4_stb_i", 1);
  const m4_ack_o = m.output("m4_ack_o", 1);
  const m4_err_o = m.output("m4_err_o", 1);
  const m4_rty_o = m.output("m4_rty_o", 1);
  const m4_cab_i = m.input("m4_cab_i", 1);
  const m5_dat_i = m.input("m5_dat_i", 64);
  const m5_dat_o = m.output("m5_dat_o", 64);
  const m5_adr_i = m.input("m5_adr_i", 64);
  const m5_sel_i = m.input("m5_sel_i", 8);
  const m5_we_i = m.input("m5_we_i", 1);
  const m5_cyc_i = m.input("m5_cyc_i", 1);
  const m5_stb_i = m.input("m5_stb_i", 1);
  const m5_ack_o = m.output("m5_ack_o", 1);
  const m5_err_o = m.output("m5_err_o", 1);
  const m5_rty_o = m.output("m5_rty_o", 1);
  const m5_cab_i = m.input("m5_cab_i", 1);
  const m6_dat_i = m.input("m6_dat_i", 64);
  const m6_dat_o = m.output("m6_dat_o", 64);
  const m6_adr_i = m.input("m6_adr_i", 64);
  const m6_sel_i = m.input("m6_sel_i", 8);
  const m6_we_i = m.input("m6_we_i", 1);
  const m6_cyc_i = m.input("m6_cyc_i", 1);
  const m6_stb_i = m.input("m6_stb_i", 1);
  const m6_ack_o = m.output("m6_ack_o", 1);
  const m6_err_o = m.output("m6_err_o", 1);
  const m6_rty_o = m.output("m6_rty_o", 1);
  const m6_cab_i = m.input("m6_cab_i", 1);
  const m7_dat_i = m.input("m7_dat_i", 64);
  const m7_dat_o = m.output("m7_dat_o", 64);
  const m7_adr_i = m.input("m7_adr_i", 64);
  const m7_sel_i = m.input("m7_sel_i", 8);
  const m7_we_i = m.input("m7_we_i", 1);
  const m7_cyc_i = m.input("m7_cyc_i", 1);
  const m7_stb_i = m.input("m7_stb_i", 1);
  const m7_ack_o = m.output("m7_ack_o", 1);
  const m7_err_o = m.output("m7_err_o", 1);
  const m7_rty_o = m.output("m7_rty_o", 1);
  const m7_cab_i = m.input("m7_cab_i", 1);
  const s0_dat_i = m.input("s0_dat_i", 64);
  const s0_dat_o = m.output("s0_dat_o", 64);
  const s0_adr_o = m.output("s0_adr_o", 64);
  const s0_sel_o = m.output("s0_sel_o", 8);
  const s0_we_o = m.output("s0_we_o", 1);
  const s0_cyc_o = m.output("s0_cyc_o", 1);
  const s0_stb_o = m.output("s0_stb_o", 1);
  const s0_ack_i = m.input("s0_ack_i", 1);
  const s0_err_i = m.input("s0_err_i", 1);
  const s0_rty_i = m.input("s0_rty_i", 1);
  const s0_cab_o = m.output("s0_cab_o", 1);
  const s1_dat_i = m.input("s1_dat_i", 64);
  const s1_dat_o = m.output("s1_dat_o", 64);
  const s1_adr_o = m.output("s1_adr_o", 64);
  const s1_sel_o = m.output("s1_sel_o", 8);
  const s1_we_o = m.output("s1_we_o", 1);
  const s1_cyc_o = m.output("s1_cyc_o", 1);
  const s1_stb_o = m.output("s1_stb_o", 1);
  const s1_ack_i = m.input("s1_ack_i", 1);
  const s1_err_i = m.input("s1_err_i", 1);
  const s1_rty_i = m.input("s1_rty_i", 1);
  const s1_cab_o = m.output("s1_cab_o", 1);
  const s2_dat_i = m.input("s2_dat_i", 64);
  const s2_dat_o = m.output("s2_dat_o", 64);
  const s2_adr_o = m.output("s2_adr_o", 64);
  const s2_sel_o = m.output("s2_sel_o", 8);
  const s2_we_o = m.output("s2_we_o", 1);
  const s2_cyc_o = m.output("s2_cyc_o", 1);
  const s2_stb_o = m.output("s2_stb_o", 1);
  const s2_ack_i = m.input("s2_ack_i", 1);
  const s2_err_i = m.input("s2_err_i", 1);
  const s2_rty_i = m.input("s2_rty_i", 1);
  const s2_cab_o = m.output("s2_cab_o", 1);
  const s3_dat_i = m.input("s3_dat_i", 64);
  const s3_dat_o = m.output("s3_dat_o", 64);
  const s3_adr_o = m.output("s3_adr_o", 64);
  const s3_sel_o = m.output("s3_sel_o", 8);
  const s3_we_o = m.output("s3_we_o", 1);
  const s3_cyc_o = m.output("s3_cyc_o", 1);
  const s3_stb_o = m.output("s3_stb_o", 1);
  const s3_ack_i = m.input("s3_ack_i", 1);
  const s3_err_i = m.input("s3_err_i", 1);
  const s3_rty_i = m.input("s3_rty_i", 1);
  const s3_cab_o = m.output("s3_cab_o", 1);
  const s4_dat_i = m.input("s4_dat_i", 64);
  const s4_dat_o = m.output("s4_dat_o", 64);
  const s4_adr_o = m.output("s4_adr_o", 64);
  const s4_sel_o = m.output("s4_sel_o", 8);
  const s4_we_o = m.output("s4_we_o", 1);
  const s4_cyc_o = m.output("s4_cyc_o", 1);
  const s4_stb_o = m.output("s4_stb_o", 1);
  const s4_ack_i = m.input("s4_ack_i", 1);
  const s4_err_i = m.input("s4_err_i", 1);
  const s4_rty_i = m.input("s4_rty_i", 1);
  const s4_cab_o = m.output("s4_cab_o", 1);
  const s5_dat_i = m.input("s5_dat_i", 64);
  const s5_dat_o = m.output("s5_dat_o", 64);
  const s5_adr_o = m.output("s5_adr_o", 64);
  const s5_sel_o = m.output("s5_sel_o", 8);
  const s5_we_o = m.output("s5_we_o", 1);
  const s5_cyc_o = m.output("s5_cyc_o", 1);
  const s5_stb_o = m.output("s5_stb_o", 1);
  const s5_ack_i = m.input("s5_ack_i", 1);
  const s5_err_i = m.input("s5_err_i", 1);
  const s5_rty_i = m.input("s5_rty_i", 1);
  const s5_cab_o = m.output("s5_cab_o", 1);
  const s6_dat_i = m.input("s6_dat_i", 64);
  const s6_dat_o = m.output("s6_dat_o", 64);
  const s6_adr_o = m.output("s6_adr_o", 64);
  const s6_sel_o = m.output("s6_sel_o", 8);
  const s6_we_o = m.output("s6_we_o", 1);
  const s6_cyc_o = m.output("s6_cyc_o", 1);
  const s6_stb_o = m.output("s6_stb_o", 1);
  const s6_ack_i = m.input("s6_ack_i", 1);
  const s6_err_i = m.input("s6_err_i", 1);
  const s6_rty_i = m.input("s6_rty_i", 1);
  const s6_cab_o = m.output("s6_cab_o", 1);
  const s7_dat_i = m.input("s7_dat_i", 64);
  const s7_dat_o = m.output("s7_dat_o", 64);
  const s7_adr_o = m.output("s7_adr_o", 64);
  const s7_sel_o = m.output("s7_sel_o", 8);
  const s7_we_o = m.output("s7_we_o", 1);
  const s7_cyc_o = m.output("s7_cyc_o", 1);
  const s7_stb_o = m.output("s7_stb_o", 1);
  const s7_ack_i = m.input("s7_ack_i", 1);
  const s7_err_i = m.input("s7_err_i", 1);
  const s7_rty_i = m.input("s7_rty_i", 1);
  const s7_cab_o = m.output("s7_cab_o", 1);

  const i_gnt_arb = m.wire("i_gnt_arb", 8);
  const gnt = m.wire("gnt", 3);
  const i_ssel_dec = m.wire("i_ssel_dec", 8);
  const i_bus_m = m.wire("i_bus_m", 140);
  const i_dat_s = m.wire("i_dat_s", 64);
  const i_bus_s = m.wire("i_bus_s", 3);
  const m0_ssel_dec = m.wire("m0_ssel_dec", 8);
  const m1_ssel_dec = m.wire("m1_ssel_dec", 8);
  const m2_ssel_dec = m.wire("m2_ssel_dec", 8);
  const m3_ssel_dec = m.wire("m3_ssel_dec", 8);
  const m4_ssel_dec = m.wire("m4_ssel_dec", 8);
  const m5_ssel_dec = m.wire("m5_ssel_dec", 8);
  const m6_ssel_dec = m.wire("m6_ssel_dec", 8);
  const m7_ssel_dec = m.wire("m7_ssel_dec", 8);
  const wb_conbus_arb_req = m.wire("wb_conbus_arb_req", 8);
  const i_gnt_arb_0_0 = m.wire("i_gnt_arb_0_0", 1);
  const i_gnt_arb_1_1 = m.wire("i_gnt_arb_1_1", 1);
  const i_gnt_arb_2_2 = m.wire("i_gnt_arb_2_2", 1);
  const i_gnt_arb_3_3 = m.wire("i_gnt_arb_3_3", 1);
  const i_gnt_arb_4_4 = m.wire("i_gnt_arb_4_4", 1);
  const i_gnt_arb_5_5 = m.wire("i_gnt_arb_5_5", 1);
  const i_gnt_arb_6_6 = m.wire("i_gnt_arb_6_6", 1);
  const i_gnt_arb_7_7 = m.wire("i_gnt_arb_7_7", 1);
  const m0_ssel_dec_0_0 = m.wire("m0_ssel_dec_0_0", 1);
  const m0_ssel_dec_1_1 = m.wire("m0_ssel_dec_1_1", 1);
  const m0_ssel_dec_2_2 = m.wire("m0_ssel_dec_2_2", 1);
  const m0_ssel_dec_3_3 = m.wire("m0_ssel_dec_3_3", 1);
  const m0_ssel_dec_4_4 = m.wire("m0_ssel_dec_4_4", 1);
  const m0_ssel_dec_5_5 = m.wire("m0_ssel_dec_5_5", 1);
  const m0_ssel_dec_6_6 = m.wire("m0_ssel_dec_6_6", 1);
  const m0_ssel_dec_7_7 = m.wire("m0_ssel_dec_7_7", 1);
  const m1_ssel_dec_0_0 = m.wire("m1_ssel_dec_0_0", 1);
  const m1_ssel_dec_1_1 = m.wire("m1_ssel_dec_1_1", 1);
  const m1_ssel_dec_2_2 = m.wire("m1_ssel_dec_2_2", 1);
  const m1_ssel_dec_3_3 = m.wire("m1_ssel_dec_3_3", 1);
  const m1_ssel_dec_4_4 = m.wire("m1_ssel_dec_4_4", 1);
  const m1_ssel_dec_5_5 = m.wire("m1_ssel_dec_5_5", 1);
  const m1_ssel_dec_6_6 = m.wire("m1_ssel_dec_6_6", 1);
  const m1_ssel_dec_7_7 = m.wire("m1_ssel_dec_7_7", 1);
  const m2_ssel_dec_0_0 = m.wire("m2_ssel_dec_0_0", 1);
  const m2_ssel_dec_1_1 = m.wire("m2_ssel_dec_1_1", 1);
  const m2_ssel_dec_2_2 = m.wire("m2_ssel_dec_2_2", 1);
  const m2_ssel_dec_3_3 = m.wire("m2_ssel_dec_3_3", 1);
  const m2_ssel_dec_4_4 = m.wire("m2_ssel_dec_4_4", 1);
  const m2_ssel_dec_5_5 = m.wire("m2_ssel_dec_5_5", 1);
  const m2_ssel_dec_6_6 = m.wire("m2_ssel_dec_6_6", 1);
  const m2_ssel_dec_7_7 = m.wire("m2_ssel_dec_7_7", 1);
  const m3_ssel_dec_0_0 = m.wire("m3_ssel_dec_0_0", 1);
  const m3_ssel_dec_1_1 = m.wire("m3_ssel_dec_1_1", 1);
  const m3_ssel_dec_2_2 = m.wire("m3_ssel_dec_2_2", 1);
  const m3_ssel_dec_3_3 = m.wire("m3_ssel_dec_3_3", 1);
  const m3_ssel_dec_4_4 = m.wire("m3_ssel_dec_4_4", 1);
  const m3_ssel_dec_5_5 = m.wire("m3_ssel_dec_5_5", 1);
  const m3_ssel_dec_6_6 = m.wire("m3_ssel_dec_6_6", 1);
  const m3_ssel_dec_7_7 = m.wire("m3_ssel_dec_7_7", 1);
  const m4_ssel_dec_0_0 = m.wire("m4_ssel_dec_0_0", 1);
  const m4_ssel_dec_1_1 = m.wire("m4_ssel_dec_1_1", 1);
  const m4_ssel_dec_2_2 = m.wire("m4_ssel_dec_2_2", 1);
  const m4_ssel_dec_3_3 = m.wire("m4_ssel_dec_3_3", 1);
  const m4_ssel_dec_4_4 = m.wire("m4_ssel_dec_4_4", 1);
  const m4_ssel_dec_5_5 = m.wire("m4_ssel_dec_5_5", 1);
  const m4_ssel_dec_6_6 = m.wire("m4_ssel_dec_6_6", 1);
  const m4_ssel_dec_7_7 = m.wire("m4_ssel_dec_7_7", 1);
  const m5_ssel_dec_0_0 = m.wire("m5_ssel_dec_0_0", 1);
  const m5_ssel_dec_1_1 = m.wire("m5_ssel_dec_1_1", 1);
  const m5_ssel_dec_2_2 = m.wire("m5_ssel_dec_2_2", 1);
  const m5_ssel_dec_3_3 = m.wire("m5_ssel_dec_3_3", 1);
  const m5_ssel_dec_4_4 = m.wire("m5_ssel_dec_4_4", 1);
  const m5_ssel_dec_5_5 = m.wire("m5_ssel_dec_5_5", 1);
  const m5_ssel_dec_6_6 = m.wire("m5_ssel_dec_6_6", 1);
  const m5_ssel_dec_7_7 = m.wire("m5_ssel_dec_7_7", 1);
  const m6_ssel_dec_0_0 = m.wire("m6_ssel_dec_0_0", 1);
  const m6_ssel_dec_1_1 = m.wire("m6_ssel_dec_1_1", 1);
  const m6_ssel_dec_2_2 = m.wire("m6_ssel_dec_2_2", 1);
  const m6_ssel_dec_3_3 = m.wire("m6_ssel_dec_3_3", 1);
  const m6_ssel_dec_4_4 = m.wire("m6_ssel_dec_4_4", 1);
  const m6_ssel_dec_5_5 = m.wire("m6_ssel_dec_5_5", 1);
  const m6_ssel_dec_6_6 = m.wire("m6_ssel_dec_6_6", 1);
  const m6_ssel_dec_7_7 = m.wire("m6_ssel_dec_7_7", 1);
  const m7_ssel_dec_0_0 = m.wire("m7_ssel_dec_0_0", 1);
  const m7_ssel_dec_1_1 = m.wire("m7_ssel_dec_1_1", 1);
  const m7_ssel_dec_2_2 = m.wire("m7_ssel_dec_2_2", 1);
  const m7_ssel_dec_3_3 = m.wire("m7_ssel_dec_3_3", 1);
  const m7_ssel_dec_4_4 = m.wire("m7_ssel_dec_4_4", 1);
  const m7_ssel_dec_5_5 = m.wire("m7_ssel_dec_5_5", 1);
  const m7_ssel_dec_6_6 = m.wire("m7_ssel_dec_6_6", 1);
  const m7_ssel_dec_7_7 = m.wire("m7_ssel_dec_7_7", 1);

  const wb_conbus_arb = m.instance("wb_conbus_arb", wb_conbus_arbModule);
  wb_conbus_arb.field("clk").connect(clk_i);
  wb_conbus_arb.field("rst").connect(rst_i);
  wb_conbus_arb.field("req").connect(wb_conbus_arb_req);
  gnt.connect(wb_conbus_arb.field("gnt"));

  m.at(source, 393, () => m0_dat_o.connect(i_dat_s));
  const m0_rty_o_part = i_bus_s.and(m.cat(...Array(3).fill(i_gnt_arb_0_0)));
  m.at(source, 394, () => m0_rty_o.connect(m0_rty_o_part.bits(0)));
  m.at(source, 394, () => m0_err_o.connect(m0_rty_o_part.bits(1)));
  m.at(source, 394, () => m0_ack_o.connect(m0_rty_o_part.bits(2)));
  m.at(source, 397, () => m1_dat_o.connect(i_dat_s));
  const m1_rty_o_part = i_bus_s.and(m.cat(...Array(3).fill(i_gnt_arb_1_1)));
  m.at(source, 398, () => m1_rty_o.connect(m1_rty_o_part.bits(0)));
  m.at(source, 398, () => m1_err_o.connect(m1_rty_o_part.bits(1)));
  m.at(source, 398, () => m1_ack_o.connect(m1_rty_o_part.bits(2)));
  m.at(source, 402, () => m2_dat_o.connect(i_dat_s));
  const m2_rty_o_part = i_bus_s.and(m.cat(...Array(3).fill(i_gnt_arb_2_2)));
  m.at(source, 403, () => m2_rty_o.connect(m2_rty_o_part.bits(0)));
  m.at(source, 403, () => m2_err_o.connect(m2_rty_o_part.bits(1)));
  m.at(source, 403, () => m2_ack_o.connect(m2_rty_o_part.bits(2)));
  m.at(source, 407, () => m3_dat_o.connect(i_dat_s));
  const m3_rty_o_part = i_bus_s.and(m.cat(...Array(3).fill(i_gnt_arb_3_3)));
  m.at(source, 408, () => m3_rty_o.connect(m3_rty_o_part.bits(0)));
  m.at(source, 408, () => m3_err_o.connect(m3_rty_o_part.bits(1)));
  m.at(source, 408, () => m3_ack_o.connect(m3_rty_o_part.bits(2)));
  m.at(source, 412, () => m4_dat_o.connect(i_dat_s));
  const m4_rty_o_part = i_bus_s.and(m.cat(...Array(3).fill(i_gnt_arb_4_4)));
  m.at(source, 413, () => m4_rty_o.connect(m4_rty_o_part.bits(0)));
  m.at(source, 413, () => m4_err_o.connect(m4_rty_o_part.bits(1)));
  m.at(source, 413, () => m4_ack_o.connect(m4_rty_o_part.bits(2)));
  m.at(source, 417, () => m5_dat_o.connect(i_dat_s));
  const m5_rty_o_part = i_bus_s.and(m.cat(...Array(3).fill(i_gnt_arb_5_5)));
  m.at(source, 418, () => m5_rty_o.connect(m5_rty_o_part.bits(0)));
  m.at(source, 418, () => m5_err_o.connect(m5_rty_o_part.bits(1)));
  m.at(source, 418, () => m5_ack_o.connect(m5_rty_o_part.bits(2)));
  m.at(source, 422, () => m6_dat_o.connect(i_dat_s));
  const m6_rty_o_part = i_bus_s.and(m.cat(...Array(3).fill(i_gnt_arb_6_6)));
  m.at(source, 423, () => m6_rty_o.connect(m6_rty_o_part.bits(0)));
  m.at(source, 423, () => m6_err_o.connect(m6_rty_o_part.bits(1)));
  m.at(source, 423, () => m6_ack_o.connect(m6_rty_o_part.bits(2)));
  m.at(source, 427, () => m7_dat_o.connect(i_dat_s));
  const m7_rty_o_part = i_bus_s.and(m.cat(...Array(3).fill(i_gnt_arb_7_7)));
  m.at(source, 428, () => m7_rty_o.connect(m7_rty_o_part.bits(0)));
  m.at(source, 428, () => m7_err_o.connect(m7_rty_o_part.bits(1)));
  m.at(source, 428, () => m7_ack_o.connect(m7_rty_o_part.bits(2)));
  const i_bus_s_part = s0_rty_i.or(s1_rty_i).or(s2_rty_i).or(s3_rty_i).or(s4_rty_i).or(s5_rty_i);
  const i_bus_s_part_1 = s0_err_i.or(s1_err_i).or(s2_err_i).or(s3_err_i).or(s4_err_i).or(s5_err_i);
  const i_bus_s_part_2 = s0_ack_i.or(s1_ack_i).or(s2_ack_i).or(s3_ack_i).or(s4_ack_i).or(s5_ack_i);
  m.at(source, 431, () => i_bus_s.connect(m.cat(
    i_bus_s_part_2.or(s6_ack_i).or(s7_ack_i), i_bus_s_part_1.or(s6_err_i).or(s7_err_i),
    i_bus_s_part.or(s6_rty_i).or(s7_rty_i)
  )));
  m.at(source, 439, () => s0_cyc_o.connect(i_bus_m.bits(1)));
  m.at(source, 439, () => s0_cab_o.connect(i_bus_m.bits(2)));
  m.at(source, 439, () => s0_we_o.connect(i_bus_m.bits(3)));
  m.at(source, 439, () => s0_dat_o.connect(i_bus_m.bits(67, 4)));
  m.at(source, 439, () => s0_sel_o.connect(i_bus_m.bits(75, 68)));
  m.at(source, 439, () => s0_adr_o.connect(i_bus_m.bits(139, 76)));
  const s0_stb_o_part = i_ssel_dec.bits(0);
  const s0_stb_o_part_1 = i_bus_m.bits(1).and(i_bus_m.bits(0));
  m.at(source, 440, () => s0_stb_o.connect(s0_stb_o_part_1.and(s0_stb_o_part)));
  m.at(source, 444, () => s1_cyc_o.connect(i_bus_m.bits(1)));
  m.at(source, 444, () => s1_cab_o.connect(i_bus_m.bits(2)));
  m.at(source, 444, () => s1_we_o.connect(i_bus_m.bits(3)));
  m.at(source, 444, () => s1_dat_o.connect(i_bus_m.bits(67, 4)));
  m.at(source, 444, () => s1_sel_o.connect(i_bus_m.bits(75, 68)));
  m.at(source, 444, () => s1_adr_o.connect(i_bus_m.bits(139, 76)));
  const s1_stb_o_part = i_ssel_dec.bits(1);
  m.at(source, 445, () => s1_stb_o.connect(s0_stb_o_part_1.and(s1_stb_o_part)));
  m.at(source, 449, () => s2_cyc_o.connect(i_bus_m.bits(1)));
  m.at(source, 449, () => s2_cab_o.connect(i_bus_m.bits(2)));
  m.at(source, 449, () => s2_we_o.connect(i_bus_m.bits(3)));
  m.at(source, 449, () => s2_dat_o.connect(i_bus_m.bits(67, 4)));
  m.at(source, 449, () => s2_sel_o.connect(i_bus_m.bits(75, 68)));
  m.at(source, 449, () => s2_adr_o.connect(i_bus_m.bits(139, 76)));
  const s2_stb_o_part = i_ssel_dec.bits(2);
  m.at(source, 450, () => s2_stb_o.connect(s0_stb_o_part_1.and(s2_stb_o_part)));
  m.at(source, 454, () => s3_cyc_o.connect(i_bus_m.bits(1)));
  m.at(source, 454, () => s3_cab_o.connect(i_bus_m.bits(2)));
  m.at(source, 454, () => s3_we_o.connect(i_bus_m.bits(3)));
  m.at(source, 454, () => s3_dat_o.connect(i_bus_m.bits(67, 4)));
  m.at(source, 454, () => s3_sel_o.connect(i_bus_m.bits(75, 68)));
  m.at(source, 454, () => s3_adr_o.connect(i_bus_m.bits(139, 76)));
  const s3_stb_o_part = i_ssel_dec.bits(3);
  m.at(source, 455, () => s3_stb_o.connect(s0_stb_o_part_1.and(s3_stb_o_part)));
  m.at(source, 459, () => s4_cyc_o.connect(i_bus_m.bits(1)));
  m.at(source, 459, () => s4_cab_o.connect(i_bus_m.bits(2)));
  m.at(source, 459, () => s4_we_o.connect(i_bus_m.bits(3)));
  m.at(source, 459, () => s4_dat_o.connect(i_bus_m.bits(67, 4)));
  m.at(source, 459, () => s4_sel_o.connect(i_bus_m.bits(75, 68)));
  m.at(source, 459, () => s4_adr_o.connect(i_bus_m.bits(139, 76)));
  const s4_stb_o_part = i_ssel_dec.bits(4);
  m.at(source, 460, () => s4_stb_o.connect(s0_stb_o_part_1.and(s4_stb_o_part)));
  m.at(source, 464, () => s5_cyc_o.connect(i_bus_m.bits(1)));
  m.at(source, 464, () => s5_cab_o.connect(i_bus_m.bits(2)));
  m.at(source, 464, () => s5_we_o.connect(i_bus_m.bits(3)));
  m.at(source, 464, () => s5_dat_o.connect(i_bus_m.bits(67, 4)));
  m.at(source, 464, () => s5_sel_o.connect(i_bus_m.bits(75, 68)));
  m.at(source, 464, () => s5_adr_o.connect(i_bus_m.bits(139, 76)));
  const s5_stb_o_part = i_ssel_dec.bits(5);
  m.at(source, 465, () => s5_stb_o.connect(s0_stb_o_part_1.and(s5_stb_o_part)));
  m.at(source, 469, () => s6_cyc_o.connect(i_bus_m.bits(1)));
  m.at(source, 469, () => s6_cab_o.connect(i_bus_m.bits(2)));
  m.at(source, 469, () => s6_we_o.connect(i_bus_m.bits(3)));
  m.at(source, 469, () => s6_dat_o.connect(i_bus_m.bits(67, 4)));
  m.at(source, 469, () => s6_sel_o.connect(i_bus_m.bits(75, 68)));
  m.at(source, 469, () => s6_adr_o.connect(i_bus_m.bits(139, 76)));
  const s6_stb_o_part = i_ssel_dec.bits(6);
  m.at(source, 470, () => s6_stb_o.connect(s0_stb_o_part_1.and(s6_stb_o_part)));
  m.at(source, 474, () => s7_cyc_o.connect(i_bus_m.bits(1)));
  m.at(source, 474, () => s7_cab_o.connect(i_bus_m.bits(2)));
  m.at(source, 474, () => s7_we_o.connect(i_bus_m.bits(3)));
  m.at(source, 474, () => s7_dat_o.connect(i_bus_m.bits(67, 4)));
  m.at(source, 474, () => s7_sel_o.connect(i_bus_m.bits(75, 68)));
  m.at(source, 474, () => s7_adr_o.connect(i_bus_m.bits(139, 76)));
  const s7_stb_o_part = i_ssel_dec.bits(7);
  m.at(source, 475, () => s7_stb_o.connect(s0_stb_o_part_1.and(s7_stb_o_part)));
  const i_bus_m_part = m.cat(m7_adr_i, m7_sel_i, m7_dat_i, m7_we_i, m7_cab_i, m7_cyc_i, m7_stb_i);
  const i_bus_m_part_1 = gnt.eq(m.lit(7, 3));
  const i_bus_m_part_2 = m.cat(m6_adr_i, m6_sel_i, m6_dat_i, m6_we_i, m6_cab_i, m6_cyc_i, m6_stb_i);
  const i_bus_m_part_3 = gnt.eq(m.lit(6, 3));
  const i_bus_m_part_4 = m.mux(i_bus_m_part_3, i_bus_m_part_2, m.mux(i_bus_m_part_1, i_bus_m_part, m.lit(0, 140)));
  const i_bus_m_part_5 = m.cat(m5_adr_i, m5_sel_i, m5_dat_i, m5_we_i, m5_cab_i, m5_cyc_i, m5_stb_i);
  const i_bus_m_part_6 = gnt.eq(m.lit(5, 3));
  const i_bus_m_part_7 = m.cat(m4_adr_i, m4_sel_i, m4_dat_i, m4_we_i, m4_cab_i, m4_cyc_i, m4_stb_i);
  const i_bus_m_part_8 = gnt.eq(m.lit(4, 3));
  const i_bus_m_part_9 = m.mux(i_bus_m_part_8, i_bus_m_part_7, m.mux(i_bus_m_part_6, i_bus_m_part_5, i_bus_m_part_4));
  const i_bus_m_part_10 = m.cat(m3_adr_i, m3_sel_i, m3_dat_i, m3_we_i, m3_cab_i, m3_cyc_i, m3_stb_i);
  const i_bus_m_part_11 = gnt.eq(m.lit(3, 3));
  const i_bus_m_part_12 = m.cat(m2_adr_i, m2_sel_i, m2_dat_i, m2_we_i, m2_cab_i, m2_cyc_i, m2_stb_i);
  const i_bus_m_part_13 = gnt.eq(m.lit(2, 3));
  const i_bus_m_part_14 = m.mux(i_bus_m_part_13, i_bus_m_part_12, m.mux(i_bus_m_part_11, i_bus_m_part_10, i_bus_m_part_9));
  const i_bus_m_part_15 = m.cat(m1_adr_i, m1_sel_i, m1_dat_i, m1_we_i, m1_cab_i, m1_cyc_i, m1_stb_i);
  const i_bus_m_part_16 = gnt.eq(m.lit(1, 3));
  const i_bus_m_part_17 = m.cat(m0_adr_i, m0_sel_i, m0_dat_i, m0_we_i, m0_cab_i, m0_cyc_i, m0_stb_i);
  const i_bus_m_part_18 = gnt.eq(m.lit(0, 3));
  m.at(source, 503, () => i_bus_m.connect(m.mux(i_bus_m_part_18, i_bus_m_part_17, m.mux(i_bus_m_part_16, i_bus_m_part_15, i_bus_m_part_14))));
  const i_dat_s_part = m.mux(s6_stb_o_part, s6_dat_i, m.mux(s7_stb_o_part, s7_dat_i, m.lit(0, 64)));
  const i_dat_s_part_1 = m.mux(s4_stb_o_part, s4_dat_i, m.mux(s5_stb_o_part, s5_dat_i, i_dat_s_part));
  const i_dat_s_part_2 = m.mux(s2_stb_o_part, s2_dat_i, m.mux(s3_stb_o_part, s3_dat_i, i_dat_s_part_1));
  m.at(source, 523, () => i_dat_s.connect(m.mux(s0_stb_o_part, s0_dat_i, m.mux(s1_stb_o_part, s1_dat_i, i_dat_s_part_2))));
  const i_ssel_dec_part = m.mux(i_bus_m_part_3, m6_ssel_dec, m.mux(i_bus_m_part_1, m7_ssel_dec, m.lit(0, 8)));
  const i_ssel_dec_part_1 = m.mux(i_bus_m_part_8, m4_ssel_dec, m.mux(i_bus_m_part_6, m5_ssel_dec, i_ssel_dec_part));
  const i_ssel_dec_part_2 = m.mux(i_bus_m_part_13, m2_ssel_dec, m.mux(i_bus_m_part_11, m3_ssel_dec, i_ssel_dec_part_1));
  m.at(source, 562, () => i_ssel_dec.connect(m.mux(i_bus_m_part_18, m0_ssel_dec, m.mux(i_bus_m_part_16, m1_ssel_dec, i_ssel_dec_part_2))));
  wb_conbus_arb_req.connect(m.cat(m7_cyc_i, m6_cyc_i, m5_cyc_i, m4_cyc_i, m3_cyc_i, m2_cyc_i, m1_cyc_i, m0_cyc_i));
  i_gnt_arb_0_0.connect(i_bus_m_part_18);
  i_gnt_arb_1_1.connect(i_bus_m_part_16);
  i_gnt_arb_2_2.connect(i_bus_m_part_13);
  i_gnt_arb_3_3.connect(i_bus_m_part_11);
  i_gnt_arb_4_4.connect(i_bus_m_part_8);
  i_gnt_arb_5_5.connect(i_bus_m_part_6);
  i_gnt_arb_6_6.connect(i_bus_m_part_3);
  i_gnt_arb_7_7.connect(i_bus_m_part_1);
  m.at(source, 542, () => i_gnt_arb.connect(m.cat(
    i_gnt_arb_7_7, i_gnt_arb_6_6, i_gnt_arb_5_5, i_gnt_arb_4_4, i_gnt_arb_3_3,
    i_gnt_arb_2_2, i_gnt_arb_1_1, i_gnt_arb_0_0
  )));
  m0_ssel_dec_0_0.connect(m0_adr_i.bits(63).eq(m.lit(0, 1)));
  m0_ssel_dec_1_1.connect(m0_adr_i.bits(63, 23).eq(m.lit(0x1000001ffe0, 41)));
  m0_ssel_dec_2_2.connect(m0_adr_i.bits(63, 8).eq(m.lit(0x800000fff0c2c1n, 56)));
  const m0_ssel_dec_3_3_part = m0_adr_i.bits(63, 4);
  m0_ssel_dec_3_3.connect(m0_ssel_dec_3_3_part.eq(m.lit(0x800000fff0c2c00n, 60)));
  m0_ssel_dec_4_4.connect(m0_adr_i.bits(63, 27).eq(m.lit(0x1000001fff, 37)));
  m0_ssel_dec_5_5.connect(m0_ssel_dec_3_3_part.eq(m.lit(0x400000f00000000n, 60)));
  m0_ssel_dec_6_6.connect(m0_ssel_dec_3_3_part.eq(m.lit(0x500000f00000000n, 60)));
  m0_ssel_dec_7_7.connect(m0_ssel_dec_3_3_part.eq(m.lit(0x600000f00000000n, 60)));
  m.at(source, 584, () => m0_ssel_dec.connect(m.cat(
    m0_ssel_dec_7_7, m0_ssel_dec_6_6, m0_ssel_dec_5_5, m0_ssel_dec_4_4, m0_ssel_dec_3_3,
    m0_ssel_dec_2_2, m0_ssel_dec_1_1, m0_ssel_dec_0_0
  )));
  m1_ssel_dec_0_0.connect(m1_adr_i.bits(63).eq(m.lit(0, 1)));
  m1_ssel_dec_1_1.connect(m1_adr_i.bits(63, 23).eq(m.lit(0x1000001ffe0, 41)));
  m1_ssel_dec_2_2.connect(m1_adr_i.bits(63, 8).eq(m.lit(0x800000fff0c2c1n, 56)));
  const m1_ssel_dec_3_3_part = m1_adr_i.bits(63, 4);
  m1_ssel_dec_3_3.connect(m1_ssel_dec_3_3_part.eq(m.lit(0x800000fff0c2c00n, 60)));
  m1_ssel_dec_4_4.connect(m1_adr_i.bits(63, 27).eq(m.lit(0x1000001fff, 37)));
  m1_ssel_dec_5_5.connect(m1_ssel_dec_3_3_part.eq(m.lit(0x400000f00000000n, 60)));
  m1_ssel_dec_6_6.connect(m1_ssel_dec_3_3_part.eq(m.lit(0x500000f00000000n, 60)));
  m1_ssel_dec_7_7.connect(m1_ssel_dec_3_3_part.eq(m.lit(0x600000f00000000n, 60)));
  m.at(source, 593, () => m1_ssel_dec.connect(m.cat(
    m1_ssel_dec_7_7, m1_ssel_dec_6_6, m1_ssel_dec_5_5, m1_ssel_dec_4_4, m1_ssel_dec_3_3,
    m1_ssel_dec_2_2, m1_ssel_dec_1_1, m1_ssel_dec_0_0
  )));
  m2_ssel_dec_0_0.connect(m2_adr_i.bits(63).eq(m.lit(0, 1)));
  m2_ssel_dec_1_1.connect(m2_adr_i.bits(63, 23).eq(m.lit(0x1000001ffe0, 41)));
  m2_ssel_dec_2_2.connect(m2_adr_i.bits(63, 8).eq(m.lit(0x800000fff0c2c1n, 56)));
  const m2_ssel_dec_3_3_part = m2_adr_i.bits(63, 4);
  m2_ssel_dec_3_3.connect(m2_ssel_dec_3_3_part.eq(m.lit(0x800000fff0c2c00n, 60)));
  m2_ssel_dec_4_4.connect(m2_adr_i.bits(63, 27).eq(m.lit(0x1000001fff, 37)));
  m2_ssel_dec_5_5.connect(m2_ssel_dec_3_3_part.eq(m.lit(0x400000f00000000n, 60)));
  m2_ssel_dec_6_6.connect(m2_ssel_dec_3_3_part.eq(m.lit(0x500000f00000000n, 60)));
  m2_ssel_dec_7_7.connect(m2_ssel_dec_3_3_part.eq(m.lit(0x600000f00000000n, 60)));
  m.at(source, 602, () => m2_ssel_dec.connect(m.cat(
    m2_ssel_dec_7_7, m2_ssel_dec_6_6, m2_ssel_dec_5_5, m2_ssel_dec_4_4, m2_ssel_dec_3_3,
    m2_ssel_dec_2_2, m2_ssel_dec_1_1, m2_ssel_dec_0_0
  )));
  m3_ssel_dec_0_0.connect(m3_adr_i.bits(63).eq(m.lit(0, 1)));
  m3_ssel_dec_1_1.connect(m3_adr_i.bits(63, 23).eq(m.lit(0x1000001ffe0, 41)));
  m3_ssel_dec_2_2.connect(m3_adr_i.bits(63, 8).eq(m.lit(0x800000fff0c2c1n, 56)));
  const m3_ssel_dec_3_3_part = m3_adr_i.bits(63, 4);
  m3_ssel_dec_3_3.connect(m3_ssel_dec_3_3_part.eq(m.lit(0x800000fff0c2c00n, 60)));
  m3_ssel_dec_4_4.connect(m3_adr_i.bits(63, 27).eq(m.lit(0x1000001fff, 37)));
  m3_ssel_dec_5_5.connect(m3_ssel_dec_3_3_part.eq(m.lit(0x400000f00000000n, 60)));
  m3_ssel_dec_6_6.connect(m3_ssel_dec_3_3_part.eq(m.lit(0x500000f00000000n, 60)));
  m3_ssel_dec_7_7.connect(m3_ssel_dec_3_3_part.eq(m.lit(0x600000f00000000n, 60)));
  m.at(source, 611, () => m3_ssel_dec.connect(m.cat(
    m3_ssel_dec_7_7, m3_ssel_dec_6_6, m3_ssel_dec_5_5, m3_ssel_dec_4_4, m3_ssel_dec_3_3,
    m3_ssel_dec_2_2, m3_ssel_dec_1_1, m3_ssel_dec_0_0
  )));
  m4_ssel_dec_0_0.connect(m4_adr_i.bits(63).eq(m.lit(0, 1)));
  m4_ssel_dec_1_1.connect(m4_adr_i.bits(63, 23).eq(m.lit(0x1000001ffe0, 41)));
  m4_ssel_dec_2_2.connect(m4_adr_i.bits(63, 8).eq(m.lit(0x800000fff0c2c1n, 56)));
  const m4_ssel_dec_3_3_part = m4_adr_i.bits(63, 4);
  m4_ssel_dec_3_3.connect(m4_ssel_dec_3_3_part.eq(m.lit(0x800000fff0c2c00n, 60)));
  m4_ssel_dec_4_4.connect(m4_adr_i.bits(63, 27).eq(m.lit(0x1000001fff, 37)));
  m4_ssel_dec_5_5.connect(m4_ssel_dec_3_3_part.eq(m.lit(0x400000f00000000n, 60)));
  m4_ssel_dec_6_6.connect(m4_ssel_dec_3_3_part.eq(m.lit(0x500000f00000000n, 60)));
  m4_ssel_dec_7_7.connect(m4_ssel_dec_3_3_part.eq(m.lit(0x600000f00000000n, 60)));
  m.at(source, 620, () => m4_ssel_dec.connect(m.cat(
    m4_ssel_dec_7_7, m4_ssel_dec_6_6, m4_ssel_dec_5_5, m4_ssel_dec_4_4, m4_ssel_dec_3_3,
    m4_ssel_dec_2_2, m4_ssel_dec_1_1, m4_ssel_dec_0_0
  )));
  m5_ssel_dec_0_0.connect(m5_adr_i.bits(63).eq(m.lit(0, 1)));
  m5_ssel_dec_1_1.connect(m5_adr_i.bits(63, 23).eq(m.lit(0x1000001ffe0, 41)));
  m5_ssel_dec_2_2.connect(m5_adr_i.bits(63, 8).eq(m.lit(0x800000fff0c2c1n, 56)));
  const m5_ssel_dec_3_3_part = m5_adr_i.bits(63, 4);
  m5_ssel_dec_3_3.connect(m5_ssel_dec_3_3_part.eq(m.lit(0x800000fff0c2c00n, 60)));
  m5_ssel_dec_4_4.connect(m5_adr_i.bits(63, 27).eq(m.lit(0x1000001fff, 37)));
  m5_ssel_dec_5_5.connect(m5_ssel_dec_3_3_part.eq(m.lit(0x400000f00000000n, 60)));
  m5_ssel_dec_6_6.connect(m5_ssel_dec_3_3_part.eq(m.lit(0x500000f00000000n, 60)));
  m5_ssel_dec_7_7.connect(m5_ssel_dec_3_3_part.eq(m.lit(0x600000f00000000n, 60)));
  m.at(source, 629, () => m5_ssel_dec.connect(m.cat(
    m5_ssel_dec_7_7, m5_ssel_dec_6_6, m5_ssel_dec_5_5, m5_ssel_dec_4_4, m5_ssel_dec_3_3,
    m5_ssel_dec_2_2, m5_ssel_dec_1_1, m5_ssel_dec_0_0
  )));
  m6_ssel_dec_0_0.connect(m6_adr_i.bits(63).eq(m.lit(0, 1)));
  m6_ssel_dec_1_1.connect(m6_adr_i.bits(63, 23).eq(m.lit(0x1000001ffe0, 41)));
  m6_ssel_dec_2_2.connect(m6_adr_i.bits(63, 8).eq(m.lit(0x800000fff0c2c1n, 56)));
  const m6_ssel_dec_3_3_part = m6_adr_i.bits(63, 4);
  m6_ssel_dec_3_3.connect(m6_ssel_dec_3_3_part.eq(m.lit(0x800000fff0c2c00n, 60)));
  m6_ssel_dec_4_4.connect(m6_adr_i.bits(63, 27).eq(m.lit(0x1000001fff, 37)));
  m6_ssel_dec_5_5.connect(m6_ssel_dec_3_3_part.eq(m.lit(0x400000f00000000n, 60)));
  m6_ssel_dec_6_6.connect(m6_ssel_dec_3_3_part.eq(m.lit(0x500000f00000000n, 60)));
  m6_ssel_dec_7_7.connect(m6_ssel_dec_3_3_part.eq(m.lit(0x600000f00000000n, 60)));
  m.at(source, 638, () => m6_ssel_dec.connect(m.cat(
    m6_ssel_dec_7_7, m6_ssel_dec_6_6, m6_ssel_dec_5_5, m6_ssel_dec_4_4, m6_ssel_dec_3_3,
    m6_ssel_dec_2_2, m6_ssel_dec_1_1, m6_ssel_dec_0_0
  )));
  m7_ssel_dec_0_0.connect(m7_adr_i.bits(63).eq(m.lit(0, 1)));
  m7_ssel_dec_1_1.connect(m7_adr_i.bits(63, 23).eq(m.lit(0x1000001ffe0, 41)));
  m7_ssel_dec_2_2.connect(m7_adr_i.bits(63, 8).eq(m.lit(0x800000fff0c2c1n, 56)));
  const m7_ssel_dec_3_3_part = m7_adr_i.bits(63, 4);
  m7_ssel_dec_3_3.connect(m7_ssel_dec_3_3_part.eq(m.lit(0x800000fff0c2c00n, 60)));
  m7_ssel_dec_4_4.connect(m7_adr_i.bits(63, 27).eq(m.lit(0x1000001fff, 37)));
  m7_ssel_dec_5_5.connect(m7_ssel_dec_3_3_part.eq(m.lit(0x400000f00000000n, 60)));
  m7_ssel_dec_6_6.connect(m7_ssel_dec_3_3_part.eq(m.lit(0x500000f00000000n, 60)));
  m7_ssel_dec_7_7.connect(m7_ssel_dec_3_3_part.eq(m.lit(0x600000f00000000n, 60)));
  m.at(source, 647, () => m7_ssel_dec.connect(m.cat(
    m7_ssel_dec_7_7, m7_ssel_dec_6_6, m7_ssel_dec_5_5, m7_ssel_dec_4_4, m7_ssel_dec_3_3,
    m7_ssel_dec_2_2, m7_ssel_dec_1_1, m7_ssel_dec_0_0
  )));
}));
