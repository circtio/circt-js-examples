// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_ifu_mbist.v
// Copyright (c) 2006 Sun Microsystems, Inc.  All Rights Reserved.
// DO NOT ALTER OR REMOVE COPYRIGHT NOTICES.
//
// The above named program is free software; you can redistribute it and/or
// modify it under the terms of the GNU General Public
// License version 2 as published by the Free Software Foundation.
//
// The above named program is distributed in the hope that it will be
// useful, but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the GNU
// General Public License for more details.
//
// You should have received a copy of the GNU General Public
// License along with this work; if not, write to the Free Software
// Foundation, Inc., 51 Franklin St, Fifth Floor, Boston, MA 02110-1301, USA.
//
// ========== Copyright Header End ============================================

// Modified 2027-01-02 by circtio. Translated from W1 RTL to JavaScript for two-state simulation.
// T1-CPU/ifu/sparc_ifu_mbist.v:30 (fixed configuration)
import { defineModule } from '@circt/circt';
import dffrl_asyncModule from './dffrl_async.mjs';
import dff_s_32Module from './dff_s_32.mjs';
import dff_s_54Module from './dff_s_54.mjs';
import dff_s_72Module from './dff_s_72.mjs';
import dff_sModule from './dff_s.mjs';
import dff_s_73Module from './dff_s_73.mjs';
import dff_s_4Module from './dff_s_4.mjs';
import dff_s_74Module from './dff_s_74.mjs';

const source = "T1-CPU/ifu/sparc_ifu_mbist.v";
export default defineModule("sparc_ifu_mbist", m => m.at(source, 30, () => {
  const mbist_dcache_read = m.output("mbist_dcache_read", 1);
  const mbist_dcache_write = m.output("mbist_dcache_write", 1);
  const mbist_dcache_word = m.output("mbist_dcache_word", 1);
  const mbist_dcache_index = m.output("mbist_dcache_index", 7);
  const mbist_dcache_way = m.output("mbist_dcache_way", 2);
  const mbist_icache_read = m.output("mbist_icache_read", 1);
  const mbist_icache_write = m.output("mbist_icache_write", 1);
  const mbist_icache_index = m.output("mbist_icache_index", 8);
  const mbist_icache_word = m.output("mbist_icache_word", 1);
  const mbist_icache_way = m.output("mbist_icache_way", 2);
  const mbist_icache_wdata = m.output("mbist_icache_wdata", 8);
  const mbist_dcache_wdata = m.output("mbist_dcache_wdata", 8);
  const mbist_done = m.output("mbist_done", 1);
  const mbist_dcache_fail = m.output("mbist_dcache_fail", 1);
  const mbist_icache_fail = m.output("mbist_icache_fail", 1);
  const rclk = m.input("rclk", 1);
  const mbist_start = m.input("mbist_start", 1);
  const mbist_ifq_run_bist = m.output("mbist_ifq_run_bist", 1);
  const mbist_userdata_mode = m.input("mbist_userdata_mode", 1);
  const mbist_bisi_mode = m.input("mbist_bisi_mode", 1);
  const mbist_loop_mode = m.input("mbist_loop_mode", 1);
  const mbist_loop_on_address = m.input("mbist_loop_on_address", 1);
  const mbist_stop_on_fail = m.input("mbist_stop_on_fail", 1);
  const mbist_stop_on_next_fail = m.input("mbist_stop_on_next_fail", 1);
  const mbist_dcache_data_in = m.input("mbist_dcache_data_in", 72);
  const mbist_icache_data_in = m.input("mbist_icache_data_in", 68);
  const grst_l = m.input("grst_l", 1);
  const arst_l = m.input("arst_l", 1);
  const mbist_si = m.input("mbist_si", 1);
  const mbist_so = m.output("mbist_so", 1);
  const mbist_se = m.input("mbist_se", 1);

  const config_in = m.wire("config_in", 8);
  const config_out = m.wire("config_out", 8);
  const start_transition = m.wire("start_transition", 1);
  const reset_engine = m.wire("reset_engine", 1);
  const loop = m.wire("loop", 1);
  const run = m.wire("run", 1);
  const bisi = m.wire("bisi", 1);
  const userdata_mode = m.wire("userdata_mode", 1);
  const stop_on_fail = m.wire("stop_on_fail", 1);
  const stop_on_next_fail = m.wire("stop_on_next_fail", 1);
  const loop_on_address = m.wire("loop_on_address", 1);
  const userdata_in = m.wire("userdata_in", 8);
  const userdata_out = m.wire("userdata_out", 8);
  const useradd_in = m.wire("useradd_in", 7);
  const useradd_out = m.wire("useradd_out", 7);
  const control_in = m.wire("control_in", 21);
  const control_out = m.wire("control_out", 21);
  const msb = m.wire("msb", 1);
  const array_sel = m.wire("array_sel", 1);
  const data_control = m.wire("data_control", 2);
  const address_mix = m.wire("address_mix", 1);
  const march_element = m.wire("march_element", 3);
  const array_address = m.wire("array_address", 10);
  const dcache_sel = m.wire("dcache_sel", 1);
  const read_write_control = m.wire("read_write_control", 2);
  const qual_control_out = m.wire("qual_control_out", 21);
  const four_cycle_march = m.wire("four_cycle_march", 1);
  const add = m.wire("add", 10);
  const upaddress_march = m.wire("upaddress_march", 1);
  const mbist_address = m.wire("mbist_address", 11);
  const array_write = m.wire("array_write", 1);
  const array_read = m.wire("array_read", 1);
  const initialize = m.wire("initialize", 1);
  const fail = m.wire("fail", 1);
  const true_data = m.wire("true_data", 1);
  const data_pattern = m.wire("data_pattern", 8);
  const second_time_through = m.wire("second_time_through", 1);
  const icache_sel = m.wire("icache_sel", 1);
  const dc_read_pipe_out1 = m.wire("dc_read_pipe_out1", 1);
  const dc_read_pipe_out2 = m.wire("dc_read_pipe_out2", 1);
  const dcache_piped_read = m.wire("dcache_piped_read", 1);
  const ic_read_pipe_out1 = m.wire("ic_read_pipe_out1", 1);
  const ic_read_pipe_out2 = m.wire("ic_read_pipe_out2", 1);
  const icache_piped_read = m.wire("icache_piped_read", 1);
  const data_pipe_out1 = m.wire("data_pipe_out1", 8);
  const data_pipe_out2 = m.wire("data_pipe_out2", 8);
  const add_pipe_out1 = m.wire("add_pipe_out1", 11);
  const add_pipe_out2 = m.wire("add_pipe_out2", 11);
  const dcache_piped_address = m.wire("dcache_piped_address", 10);
  const icache_piped_address = m.wire("icache_piped_address", 11);
  const fail_reg_in = m.wire("fail_reg_in", 2);
  const fail_reg_out = m.wire("fail_reg_out", 2);
  const qual_dcache_fail = m.wire("qual_dcache_fail", 1);
  const qual_icache_fail = m.wire("qual_icache_fail", 1);
  const beyond_last_fail = m.wire("beyond_last_fail", 1);
  const dcache_fail = m.wire("dcache_fail", 1);
  const icache_fail = m.wire("icache_fail", 1);
  const mismatch = m.wire("mismatch", 1);
  const mbist_word_sel = m.wire("mbist_word_sel", 1);
  const expect_data = m.wire("expect_data", 72);
  const compare_data = m.wire("compare_data", 72);
  const qual_fail = m.wire("qual_fail", 1);
  const dcache_data_sel = m.wire("dcache_data_sel", 1);
  const fail_add_reg_in = m.wire("fail_add_reg_in", 11);
  const fail_add_reg_out = m.wire("fail_add_reg_out", 11);
  const fail_data_reg_in = m.wire("fail_data_reg_in", 72);
  const fail_data_reg_out = m.wire("fail_data_reg_out", 72);
  const fail_control_reg_in = m.wire("fail_control_reg_in", 21);
  const fail_control_reg_out = m.wire("fail_control_reg_out", 21);
  const mbist_icache_read_bf = m.wire("mbist_icache_read_bf", 1);
  const mbist_icache_write_bf = m.wire("mbist_icache_write_bf", 1);
  const compare_data_bf = m.wire("compare_data_bf", 72);
  const msb_rst = m.wire("msb_rst", 1);
  const msb_d1_rst = m.wire("msb_d1_rst", 1);
  const msb_d2_rst = m.wire("msb_d2_rst", 1);
  const msb_d3_rst = m.wire("msb_d3_rst", 1);
  const mbist_done_int = m.wire("mbist_done_int", 1);
  const msb_d1 = m.wire("msb_d1", 1);
  const msb_d2 = m.wire("msb_d2", 1);
  const msb_d3 = m.wire("msb_d3", 1);
  const msb_d4 = m.wire("msb_d4", 1);
  const mbist_reset_l = m.wire("mbist_reset_l", 1);
  const mbist_reset = m.wire("mbist_reset", 1);
  const add_data_int = m.wire("add_data_int", 2);
  const add_data = m.wire("add_data", 21);
  const mbist_address_bf = m.wire("mbist_address_bf", 10);
  const mbist_write_data_bf = m.wire("mbist_write_data_bf", 8);
  const dc_read_pipe_out3 = m.wire("dc_read_pipe_out3", 1);
  const dc_read_pipe_out4 = m.wire("dc_read_pipe_out4", 1);
  const ic_read_pipe_out3 = m.wire("ic_read_pipe_out3", 1);
  const ic_read_pipe_out4 = m.wire("ic_read_pipe_out4", 1);
  const dc_read_pipe_out1_bf = m.wire("dc_read_pipe_out1_bf", 1);
  const dc_read_pipe_out2_bf = m.wire("dc_read_pipe_out2_bf", 1);
  const dc_read_pipe_out3_bf = m.wire("dc_read_pipe_out3_bf", 1);
  const ic_read_pipe_out1_bf = m.wire("ic_read_pipe_out1_bf", 1);
  const ic_read_pipe_out2_bf = m.wire("ic_read_pipe_out2_bf", 1);
  const ic_read_pipe_out3_bf = m.wire("ic_read_pipe_out3_bf", 1);
  const data_pipe_out3 = m.wire("data_pipe_out3", 8);
  const data_pipe_out4 = m.wire("data_pipe_out4", 8);
  const add_pipe_out3 = m.wire("add_pipe_out3", 11);
  const add_pipe_out4 = m.wire("add_pipe_out4", 11);
  const mbist_word_sel_bf = m.wire("mbist_word_sel_bf", 1);
  const rstff_si = m.wire("rstff_si", 1);
  const config_reg_q = m.wire("config_reg_q", 8);
  const config_reg_si = m.wire("config_reg_si", 8);
  const userdata_reg_q = m.wire("userdata_reg_q", 8);
  const userdata_reg_si = m.wire("userdata_reg_si", 8);
  const user_address_reg_q = m.wire("user_address_reg_q", 7);
  const user_address_reg_si = m.wire("user_address_reg_si", 7);
  const control_reg_q = m.wire("control_reg_q", 21);
  const control_reg_si = m.wire("control_reg_si", 21);
  const msb_d1_inst_si = m.wire("msb_d1_inst_si", 1);
  const msb_d2_inst_si = m.wire("msb_d2_inst_si", 1);
  const msb_d3_inst_si = m.wire("msb_d3_inst_si", 1);
  const msb_d4_inst_si = m.wire("msb_d4_inst_si", 1);
  const dc_read_pipe_reg1_si = m.wire("dc_read_pipe_reg1_si", 1);
  const dc_read_pipe_reg2_si = m.wire("dc_read_pipe_reg2_si", 1);
  const dc_read_pipe_reg3_si = m.wire("dc_read_pipe_reg3_si", 1);
  const dc_read_pipe_reg4_si = m.wire("dc_read_pipe_reg4_si", 1);
  const ic_read_pipe_reg1_si = m.wire("ic_read_pipe_reg1_si", 1);
  const ic_read_pipe_reg2_si = m.wire("ic_read_pipe_reg2_si", 1);
  const ic_read_pipe_reg3_si = m.wire("ic_read_pipe_reg3_si", 1);
  const ic_read_pipe_reg4_si = m.wire("ic_read_pipe_reg4_si", 1);
  const ic_write_pipe_reg1_si = m.wire("ic_write_pipe_reg1_si", 1);
  const data_pipe_reg1_q = m.wire("data_pipe_reg1_q", 8);
  const data_pipe_reg1_si = m.wire("data_pipe_reg1_si", 8);
  const data_pipe_reg2_q = m.wire("data_pipe_reg2_q", 8);
  const data_pipe_reg2_si = m.wire("data_pipe_reg2_si", 8);
  const data_pipe_reg3_q = m.wire("data_pipe_reg3_q", 8);
  const data_pipe_reg3_si = m.wire("data_pipe_reg3_si", 8);
  const data_pipe_reg4_q = m.wire("data_pipe_reg4_q", 8);
  const data_pipe_reg4_si = m.wire("data_pipe_reg4_si", 8);
  const add_pipe_reg1_din = m.wire("add_pipe_reg1_din", 11);
  const add_pipe_reg1_q = m.wire("add_pipe_reg1_q", 11);
  const add_pipe_reg1_si = m.wire("add_pipe_reg1_si", 11);
  const add_pipe_reg2_q = m.wire("add_pipe_reg2_q", 11);
  const add_pipe_reg2_si = m.wire("add_pipe_reg2_si", 11);
  const add_pipe_reg3_q = m.wire("add_pipe_reg3_q", 11);
  const add_pipe_reg3_si = m.wire("add_pipe_reg3_si", 11);
  const add_pipe_reg4_q = m.wire("add_pipe_reg4_q", 11);
  const add_pipe_reg4_si = m.wire("add_pipe_reg4_si", 11);
  const fail_reg_q = m.wire("fail_reg_q", 2);
  const fail_reg_si = m.wire("fail_reg_si", 2);
  const compare_data_inst_q = m.wire("compare_data_inst_q", 72);
  const compare_data_inst_si = m.wire("compare_data_inst_si", 72);
  const fail_add_reg_q = m.wire("fail_add_reg_q", 11);
  const fail_add_reg_si = m.wire("fail_add_reg_si", 11);
  const fail_data_reg_q = m.wire("fail_data_reg_q", 72);
  const fail_data_reg_si = m.wire("fail_data_reg_si", 72);
  const fail_control_reg_inst_q = m.wire("fail_control_reg_inst_q", 21);
  const fail_control_reg_inst_si = m.wire("fail_control_reg_inst_si", 21);
  const config_in_1_1 = m.wire("config_in_1_1", 1);
  const config_in_2_2 = m.wire("config_in_2_2", 1);
  const config_in_3_3 = m.wire("config_in_3_3", 1);
  const config_in_4_4 = m.wire("config_in_4_4", 1);
  const config_in_5_5 = m.wire("config_in_5_5", 1);
  const config_in_6_6 = m.wire("config_in_6_6", 1);
  const config_in_7_7 = m.wire("config_in_7_7", 1);

  const rstff = m.instance("rstff", dffrl_asyncModule, { SIZE: 1 });
  rstff.field("din").connect(grst_l);
  rstff.field("clk").connect(rclk);
  rstff.field("rst_l").connect(arst_l);
  mbist_reset_l.connect(rstff.field("q"));
  rstff.field("se").connect(mbist_se);
  rstff.field("si").connect(rstff_si);

  const config_reg = m.instance("config_reg", dff_s_32Module, { SIZE: 8 });
  config_reg.field("din").connect(config_in);
  config_reg.field("clk").connect(rclk);
  config_reg_q.connect(config_reg.field("q"));
  config_reg.field("se").connect(mbist_se);
  config_reg.field("si").connect(config_reg_si);

  const userdata_reg = m.instance("userdata_reg", dff_s_32Module, { SIZE: 8 });
  userdata_reg.field("din").connect(userdata_in);
  userdata_reg.field("clk").connect(rclk);
  userdata_reg_q.connect(userdata_reg.field("q"));
  userdata_reg.field("se").connect(mbist_se);
  userdata_reg.field("si").connect(userdata_reg_si);

  const user_address_reg = m.instance("user_address_reg", dff_s_54Module, { SIZE: 7 });
  user_address_reg.field("din").connect(useradd_in);
  user_address_reg.field("clk").connect(rclk);
  user_address_reg_q.connect(user_address_reg.field("q"));
  user_address_reg.field("se").connect(mbist_se);
  user_address_reg.field("si").connect(user_address_reg_si);

  const control_reg = m.instance("control_reg", dff_s_72Module, { SIZE: 21 });
  control_reg.field("din").connect(control_in);
  control_reg.field("clk").connect(rclk);
  control_reg_q.connect(control_reg.field("q"));
  control_reg.field("se").connect(mbist_se);
  control_reg.field("si").connect(control_reg_si);

  const msb_d1_inst = m.instance("msb_d1_inst", dff_sModule, { SIZE: 1 });
  msb_d1_inst.field("din").connect(msb_rst);
  msb_d1_inst.field("clk").connect(rclk);
  msb_d1.connect(msb_d1_inst.field("q"));
  msb_d1_inst.field("se").connect(mbist_se);
  msb_d1_inst.field("si").connect(msb_d1_inst_si);

  const msb_d2_inst = m.instance("msb_d2_inst", dff_sModule, { SIZE: 1 });
  msb_d2_inst.field("din").connect(msb_d1_rst);
  msb_d2_inst.field("clk").connect(rclk);
  msb_d2.connect(msb_d2_inst.field("q"));
  msb_d2_inst.field("se").connect(mbist_se);
  msb_d2_inst.field("si").connect(msb_d2_inst_si);

  const msb_d3_inst = m.instance("msb_d3_inst", dff_sModule, { SIZE: 1 });
  msb_d3_inst.field("din").connect(msb_d2_rst);
  msb_d3_inst.field("clk").connect(rclk);
  msb_d3.connect(msb_d3_inst.field("q"));
  msb_d3_inst.field("se").connect(mbist_se);
  msb_d3_inst.field("si").connect(msb_d3_inst_si);

  const msb_d4_inst = m.instance("msb_d4_inst", dff_sModule, { SIZE: 1 });
  msb_d4_inst.field("din").connect(msb_d3_rst);
  msb_d4_inst.field("clk").connect(rclk);
  msb_d4.connect(msb_d4_inst.field("q"));
  msb_d4_inst.field("se").connect(mbist_se);
  msb_d4_inst.field("si").connect(msb_d4_inst_si);

  const dc_read_pipe_reg1 = m.instance("dc_read_pipe_reg1", dff_sModule, { SIZE: 1 });
  dc_read_pipe_reg1.field("din").connect(mbist_dcache_read);
  dc_read_pipe_reg1.field("clk").connect(rclk);
  dc_read_pipe_out1.connect(dc_read_pipe_reg1.field("q"));
  dc_read_pipe_reg1.field("se").connect(mbist_se);
  dc_read_pipe_reg1.field("si").connect(dc_read_pipe_reg1_si);

  const dc_read_pipe_reg2 = m.instance("dc_read_pipe_reg2", dff_sModule, { SIZE: 1 });
  dc_read_pipe_reg2.field("din").connect(dc_read_pipe_out1_bf);
  dc_read_pipe_reg2.field("clk").connect(rclk);
  dc_read_pipe_out2.connect(dc_read_pipe_reg2.field("q"));
  dc_read_pipe_reg2.field("se").connect(mbist_se);
  dc_read_pipe_reg2.field("si").connect(dc_read_pipe_reg2_si);

  const dc_read_pipe_reg3 = m.instance("dc_read_pipe_reg3", dff_sModule, { SIZE: 1 });
  dc_read_pipe_reg3.field("din").connect(dc_read_pipe_out2_bf);
  dc_read_pipe_reg3.field("clk").connect(rclk);
  dc_read_pipe_out3.connect(dc_read_pipe_reg3.field("q"));
  dc_read_pipe_reg3.field("se").connect(mbist_se);
  dc_read_pipe_reg3.field("si").connect(dc_read_pipe_reg3_si);

  const dc_read_pipe_reg4 = m.instance("dc_read_pipe_reg4", dff_sModule, { SIZE: 1 });
  dc_read_pipe_reg4.field("din").connect(dc_read_pipe_out3_bf);
  dc_read_pipe_reg4.field("clk").connect(rclk);
  dc_read_pipe_out4.connect(dc_read_pipe_reg4.field("q"));
  dc_read_pipe_reg4.field("se").connect(mbist_se);
  dc_read_pipe_reg4.field("si").connect(dc_read_pipe_reg4_si);

  const ic_read_pipe_reg1 = m.instance("ic_read_pipe_reg1", dff_sModule, { SIZE: 1 });
  ic_read_pipe_reg1.field("din").connect(mbist_icache_read_bf);
  ic_read_pipe_reg1.field("clk").connect(rclk);
  ic_read_pipe_out1.connect(ic_read_pipe_reg1.field("q"));
  ic_read_pipe_reg1.field("se").connect(mbist_se);
  ic_read_pipe_reg1.field("si").connect(ic_read_pipe_reg1_si);

  const ic_read_pipe_reg2 = m.instance("ic_read_pipe_reg2", dff_sModule, { SIZE: 1 });
  ic_read_pipe_reg2.field("din").connect(ic_read_pipe_out1_bf);
  ic_read_pipe_reg2.field("clk").connect(rclk);
  ic_read_pipe_out2.connect(ic_read_pipe_reg2.field("q"));
  ic_read_pipe_reg2.field("se").connect(mbist_se);
  ic_read_pipe_reg2.field("si").connect(ic_read_pipe_reg2_si);

  const ic_read_pipe_reg3 = m.instance("ic_read_pipe_reg3", dff_sModule, { SIZE: 1 });
  ic_read_pipe_reg3.field("din").connect(ic_read_pipe_out2_bf);
  ic_read_pipe_reg3.field("clk").connect(rclk);
  ic_read_pipe_out3.connect(ic_read_pipe_reg3.field("q"));
  ic_read_pipe_reg3.field("se").connect(mbist_se);
  ic_read_pipe_reg3.field("si").connect(ic_read_pipe_reg3_si);

  const ic_read_pipe_reg4 = m.instance("ic_read_pipe_reg4", dff_sModule, { SIZE: 1 });
  ic_read_pipe_reg4.field("din").connect(ic_read_pipe_out3_bf);
  ic_read_pipe_reg4.field("clk").connect(rclk);
  ic_read_pipe_out4.connect(ic_read_pipe_reg4.field("q"));
  ic_read_pipe_reg4.field("se").connect(mbist_se);
  ic_read_pipe_reg4.field("si").connect(ic_read_pipe_reg4_si);

  const ic_write_pipe_reg1 = m.instance("ic_write_pipe_reg1", dff_sModule, { SIZE: 1 });
  ic_write_pipe_reg1.field("din").connect(mbist_icache_write_bf);
  ic_write_pipe_reg1.field("clk").connect(rclk);
  mbist_icache_write.connect(ic_write_pipe_reg1.field("q"));
  ic_write_pipe_reg1.field("se").connect(mbist_se);
  ic_write_pipe_reg1.field("si").connect(ic_write_pipe_reg1_si);

  const data_pipe_reg1 = m.instance("data_pipe_reg1", dff_s_32Module, { SIZE: 8 });
  data_pipe_reg1.field("din").connect(mbist_write_data_bf);
  data_pipe_reg1.field("clk").connect(rclk);
  data_pipe_reg1_q.connect(data_pipe_reg1.field("q"));
  data_pipe_reg1.field("se").connect(mbist_se);
  data_pipe_reg1.field("si").connect(data_pipe_reg1_si);

  const data_pipe_reg2 = m.instance("data_pipe_reg2", dff_s_32Module, { SIZE: 8 });
  data_pipe_reg2.field("din").connect(data_pipe_out1);
  data_pipe_reg2.field("clk").connect(rclk);
  data_pipe_reg2_q.connect(data_pipe_reg2.field("q"));
  data_pipe_reg2.field("se").connect(mbist_se);
  data_pipe_reg2.field("si").connect(data_pipe_reg2_si);

  const data_pipe_reg3 = m.instance("data_pipe_reg3", dff_s_32Module, { SIZE: 8 });
  data_pipe_reg3.field("din").connect(data_pipe_out2);
  data_pipe_reg3.field("clk").connect(rclk);
  data_pipe_reg3_q.connect(data_pipe_reg3.field("q"));
  data_pipe_reg3.field("se").connect(mbist_se);
  data_pipe_reg3.field("si").connect(data_pipe_reg3_si);

  const data_pipe_reg4 = m.instance("data_pipe_reg4", dff_s_32Module, { SIZE: 8 });
  data_pipe_reg4.field("din").connect(data_pipe_out3);
  data_pipe_reg4.field("clk").connect(rclk);
  data_pipe_reg4_q.connect(data_pipe_reg4.field("q"));
  data_pipe_reg4.field("se").connect(mbist_se);
  data_pipe_reg4.field("si").connect(data_pipe_reg4_si);

  const add_pipe_reg1 = m.instance("add_pipe_reg1", dff_s_73Module, { SIZE: 11 });
  add_pipe_reg1.field("din").connect(add_pipe_reg1_din);
  add_pipe_reg1.field("clk").connect(rclk);
  add_pipe_reg1_q.connect(add_pipe_reg1.field("q"));
  add_pipe_reg1.field("se").connect(mbist_se);
  add_pipe_reg1.field("si").connect(add_pipe_reg1_si);

  const add_pipe_reg2 = m.instance("add_pipe_reg2", dff_s_73Module, { SIZE: 11 });
  add_pipe_reg2.field("din").connect(add_pipe_out1);
  add_pipe_reg2.field("clk").connect(rclk);
  add_pipe_reg2_q.connect(add_pipe_reg2.field("q"));
  add_pipe_reg2.field("se").connect(mbist_se);
  add_pipe_reg2.field("si").connect(add_pipe_reg2_si);

  const add_pipe_reg3 = m.instance("add_pipe_reg3", dff_s_73Module, { SIZE: 11 });
  add_pipe_reg3.field("din").connect(add_pipe_out2);
  add_pipe_reg3.field("clk").connect(rclk);
  add_pipe_reg3_q.connect(add_pipe_reg3.field("q"));
  add_pipe_reg3.field("se").connect(mbist_se);
  add_pipe_reg3.field("si").connect(add_pipe_reg3_si);

  const add_pipe_reg4 = m.instance("add_pipe_reg4", dff_s_73Module, { SIZE: 11 });
  add_pipe_reg4.field("din").connect(add_pipe_out3);
  add_pipe_reg4.field("clk").connect(rclk);
  add_pipe_reg4_q.connect(add_pipe_reg4.field("q"));
  add_pipe_reg4.field("se").connect(mbist_se);
  add_pipe_reg4.field("si").connect(add_pipe_reg4_si);

  const fail_reg = m.instance("fail_reg", dff_s_4Module, { SIZE: 2 });
  fail_reg.field("din").connect(fail_reg_in);
  fail_reg.field("clk").connect(rclk);
  fail_reg_q.connect(fail_reg.field("q"));
  fail_reg.field("se").connect(mbist_se);
  fail_reg.field("si").connect(fail_reg_si);

  const compare_data_inst = m.instance("compare_data_inst", dff_s_74Module, { SIZE: 72 });
  compare_data_inst.field("din").connect(compare_data_bf);
  compare_data_inst.field("clk").connect(rclk);
  compare_data_inst_q.connect(compare_data_inst.field("q"));
  compare_data_inst.field("se").connect(mbist_se);
  compare_data_inst.field("si").connect(compare_data_inst_si);

  const fail_add_reg = m.instance("fail_add_reg", dff_s_73Module, { SIZE: 11 });
  fail_add_reg.field("din").connect(fail_add_reg_in);
  fail_add_reg.field("clk").connect(rclk);
  fail_add_reg_q.connect(fail_add_reg.field("q"));
  fail_add_reg.field("se").connect(mbist_se);
  fail_add_reg.field("si").connect(fail_add_reg_si);

  const fail_data_reg = m.instance("fail_data_reg", dff_s_74Module, { SIZE: 72 });
  fail_data_reg.field("din").connect(fail_data_reg_in);
  fail_data_reg.field("clk").connect(rclk);
  fail_data_reg_q.connect(fail_data_reg.field("q"));
  fail_data_reg.field("se").connect(mbist_se);
  fail_data_reg.field("si").connect(fail_data_reg_si);

  const fail_control_reg_inst = m.instance("fail_control_reg_inst", dff_s_72Module, { SIZE: 21 });
  fail_control_reg_inst.field("din").connect(fail_control_reg_in);
  fail_control_reg_inst.field("clk").connect(rclk);
  fail_control_reg_inst_q.connect(fail_control_reg_inst.field("q"));
  fail_control_reg_inst.field("se").connect(mbist_se);
  fail_control_reg_inst.field("si").connect(fail_control_reg_inst_si);

  m.at(source, 202, () => mbist_reset.connect(mbist_reset_l.not()));
  const start_transition_part = config_out.bits(1);
  const start_transition_part_1 = config_out.bits(0);
  m.at(source, 232, () => start_transition.connect(start_transition_part_1.and(start_transition_part.not())));
  m.at(source, 233, () => reset_engine.connect(mbist_reset.or(start_transition).or(loop.or(loop_on_address).and(mbist_done))));
  m.at(source, 234, () => run.connect(start_transition_part.and(mbist_done_int.not())));
  m.at(source, 235, () => mbist_ifq_run_bist.connect(run));
  m.at(source, 238, () => bisi.connect(config_out.bits(2)));
  m.at(source, 241, () => userdata_mode.connect(config_out.bits(3)));
  m.at(source, 244, () => loop.connect(config_out.bits(4)));
  m.at(source, 247, () => stop_on_fail.connect(config_out.bits(5)));
  m.at(source, 250, () => stop_on_next_fail.connect(config_out.bits(6)));
  m.at(source, 253, () => loop_on_address.connect(config_out.bits(7)));
  m.at(source, 262, () => userdata_in.connect(userdata_out));
  m.at(source, 272, () => useradd_in.connect(useradd_out));
  m.at(source, 289, () => msb.connect(control_out.bits(20)));
  m.at(source, 290, () => array_sel.connect(control_out.bits(19)));
  m.at(source, 291, () => data_control.connect(m.mux(userdata_mode, m.lit(3, 2), control_out.bits(18, 17))));
  m.at(source, 292, () => address_mix.connect(m.mux(loop_on_address, m.lit(1, 1), control_out.bits(16))));
  m.at(source, 293, () => mbist_word_sel.connect(m.mux(loop_on_address, m.lit(1, 1), control_out.bits(15))));
  m.at(source, 294, () => march_element.connect(control_out.bits(14, 12)));
  const array_address_part = m.mux(dcache_sel.and(bisi.not()), m.cat(m.lit(1, 1), control_out.bits(10, 2)), control_out.bits(11, 2));
  m.at(source, 295, () => array_address.connect(m.mux(loop_on_address, m.cat(m.lit(63, 6), control_out.bits(5, 2)), array_address_part)));
  m.at(source, 297, () => read_write_control.connect(control_out.bits(1, 0)));
  m.at(source, 299, () => qual_control_out.connect(m.cat(
    msb, array_sel, data_control, address_mix, mbist_word_sel, march_element,
    array_address, read_write_control
  )));
  m.at(source, 307, () => add_data_int.connect(m.mux(four_cycle_march, m.lit(1, 2), m.lit(2, 2))));
  m.at(source, 308, () => add_data.connect(qual_control_out.add(m.cat(m.lit(0, 19), add_data_int)).resize(21)));
  const control_in_part = reset_engine.not();
  const control_in_part_1 = m.cat(...Array(21).fill(run.and(control_in_part))).and(add_data);
  const control_in_part_2 = run.not();
  const control_in_part_3 = m.cat(...Array(21).fill(control_in_part_2.and(control_in_part)));
  m.at(source, 309, () => control_in.connect(control_in_part_3.and(qual_control_out).or(control_in_part_1)));
  m.at(source, 311, () => add.connect(m.mux(upaddress_march, array_address, array_address.not())));
  const mbist_address_bf_part = add.bits(9, 8);
  const mbist_address_bf_part_1 = m.mux(dcache_sel, m.cat(mbist_address_bf_part, add.bits(0), add.bits(7, 1)), m.cat(mbist_address_bf_part, add.bits(6, 0), add.bits(7)));
  m.at(source, 312, () => mbist_address_bf.connect(m.mux(loop_on_address, m.cat(useradd_out.bits(5, 0), add.bits(3, 0)), m.mux(address_mix, mbist_address_bf_part_1, add))));
  const array_write_part = read_write_control.bits(1);
  const array_write_part_1 = m.mux(four_cycle_march, read_write_control.bits(0).xor(array_write_part), array_write_part);
  m.at(source, 318, () => array_write.connect(m.mux(control_in_part_2, m.lit(0, 1), array_write_part_1)));
  m.at(source, 320, () => array_read.connect(array_write.not().and(run).and(initialize.not())));
  const mbist_done_int_part = march_element.bits(0);
  const mbist_done_int_part_1 = stop_on_fail.and(fail).or(stop_on_next_fail.and(fail)).or(bisi.and(mbist_done_int_part));
  m.at(source, 322, () => mbist_done_int.connect(mbist_done_int_part_1.or(msb)));
  m.at(source, 325, () => mbist_done.connect(mbist_done_int_part_1.or(msb_d4)));
  m.at(source, 333, () => mbist_write_data_bf.connect(m.mux(true_data, data_pattern, data_pattern.not())));
  m.at(source, 334, () => mbist_dcache_wdata.connect(mbist_write_data_bf));
  m.at(source, 336, () => second_time_through.connect(loop_on_address.not().and(address_mix)));
  const initialize_part = march_element.eq(m.lit(0, 3));
  m.at(source, 337, () => initialize.connect(initialize_part.and(second_time_through.not())));
  const four_cycle_march_part = march_element.eq(m.lit(6, 3));
  m.at(source, 338, () => four_cycle_march.connect(four_cycle_march_part.or(march_element.eq(m.lit(7, 3)))));
  const upaddress_march_part = initialize_part.or(march_element.eq(m.lit(1, 3))).or(march_element.eq(m.lit(2, 3)));
  m.at(source, 339, () => upaddress_march.connect(upaddress_march_part.or(four_cycle_march_part)));
  m.at(source, 342, () => true_data.connect(array_write_part.xor(mbist_done_int_part.not())));
  const data_pattern_part = m.mux(data_control.eq(m.lit(1, 2)), m.lit(153, 8), m.mux(data_control.eq(m.lit(2, 2)), m.lit(204, 8), m.lit(0, 8)));
  const data_pattern_part_1 = m.mux(data_control.eq(m.lit(0, 2)), m.lit(170, 8), data_pattern_part);
  m.at(source, 343, () => data_pattern.connect(m.mux(userdata_mode, userdata_out, m.mux(bisi, m.lit(255, 8), data_pattern_part_1))));
  m.at(source, 349, () => dcache_sel.connect(array_sel.not()));
  m.at(source, 350, () => icache_sel.connect(array_sel));
  m.at(source, 355, () => mbist_dcache_index.connect(mbist_address.bits(6, 0)));
  const mbist_dcache_way_part = m.cat(...Array(2).fill(start_transition_part_1));
  m.at(source, 356, () => mbist_dcache_way.connect(mbist_address.bits(8, 7).and(mbist_dcache_way_part)));
  m.at(source, 357, () => mbist_dcache_word.connect(mbist_address.bits(10)));
  m.at(source, 358, () => mbist_dcache_read.connect(dcache_sel.and(array_read)));
  m.at(source, 359, () => mbist_dcache_write.connect(dcache_sel.or(bisi).and(array_write)));
  m.at(source, 361, () => mbist_icache_index.connect(mbist_address.bits(7, 0)));
  m.at(source, 362, () => mbist_icache_way.connect(mbist_address.bits(9, 8).and(mbist_dcache_way_part)));
  m.at(source, 363, () => mbist_icache_word.connect(mbist_address.bits(10)));
  m.at(source, 364, () => mbist_icache_read_bf.connect(icache_sel.and(array_read)));
  m.at(source, 365, () => mbist_icache_write_bf.connect(icache_sel.or(bisi).and(array_write)));
  m.at(source, 370, () => msb_rst.connect(msb.and(control_in_part)));
  m.at(source, 375, () => msb_d1_rst.connect(msb_d1.and(control_in_part)));
  m.at(source, 380, () => msb_d2_rst.connect(msb_d2.and(control_in_part)));
  m.at(source, 385, () => msb_d3_rst.connect(msb_d3.and(control_in_part)));
  m.at(source, 407, () => dc_read_pipe_out1_bf.connect(dc_read_pipe_out1.and(control_in_part)));
  m.at(source, 414, () => dc_read_pipe_out2_bf.connect(dc_read_pipe_out2.and(control_in_part)));
  m.at(source, 421, () => dc_read_pipe_out3_bf.connect(dc_read_pipe_out3.and(control_in_part)));
  m.at(source, 422, () => dcache_data_sel.connect(dc_read_pipe_out3_bf));
  m.at(source, 429, () => dcache_piped_read.connect(dc_read_pipe_out4.and(control_in_part)));
  m.at(source, 439, () => ic_read_pipe_out1_bf.connect(ic_read_pipe_out1.and(control_in_part)));
  m.at(source, 440, () => mbist_icache_read.connect(ic_read_pipe_out1));
  m.at(source, 447, () => ic_read_pipe_out2_bf.connect(ic_read_pipe_out2.and(control_in_part)));
  m.at(source, 454, () => ic_read_pipe_out3_bf.connect(ic_read_pipe_out3.and(control_in_part)));
  m.at(source, 462, () => icache_piped_read.connect(ic_read_pipe_out4.and(control_in_part)));
  m.at(source, 482, () => mbist_icache_wdata.connect(data_pipe_out1));
  m.at(source, 506, () => mbist_word_sel_bf.connect(m.mux(loop_on_address, useradd_out.bits(6), mbist_word_sel)));
  m.at(source, 513, () => mbist_address.connect(add_pipe_out1));
  m.at(source, 531, () => dcache_piped_address.connect(m.cat(add_pipe_out4.bits(10), add_pipe_out4.bits(8, 0))));
  m.at(source, 532, () => icache_piped_address.connect(add_pipe_out4));
  m.at(source, 544, () => fail_reg_in.connect(m.mux(reset_engine, m.lit(0, 2), m.cat(qual_dcache_fail, qual_icache_fail).or(fail_reg_out))));
  const qual_dcache_fail_part = stop_on_next_fail.not().or(stop_on_next_fail.and(beyond_last_fail));
  m.at(source, 547, () => qual_dcache_fail.connect(qual_dcache_fail_part.and(dcache_fail)));
  m.at(source, 548, () => qual_icache_fail.connect(qual_dcache_fail_part.and(icache_fail)));
  m.at(source, 550, () => dcache_fail.connect(dcache_piped_read.and(mismatch)));
  m.at(source, 551, () => icache_fail.connect(icache_piped_read.and(mismatch)));
  const expect_data_part = data_pipe_out4.bits(3, 0);
  const expect_data_part_1 = data_pipe_out4.bits(7, 4);
  const expect_data_part_2 = m.mux(icache_piped_read, m.cat(...Array(2).fill(data_pipe_out4.bits(1, 0))), expect_data_part);
  const expect_data_part_3 = m.cat(...Array(4).fill(dcache_piped_read)).and(expect_data_part_1);
  m.at(source, 558, () => expect_data.connect(m.cat(
    expect_data_part_3, expect_data_part_2, m.cat(...Array(7).fill(data_pipe_out4)),
    m.mux(icache_piped_read, expect_data_part_1, expect_data_part), expect_data_part
  )));
  m.at(source, 562, () => compare_data_bf.connect(m.mux(dcache_data_sel, mbist_dcache_data_in, m.cat(m.lit(0, 4), mbist_icache_data_in))));
  m.at(source, 569, () => mismatch.connect(expect_data.neq(compare_data)));
  m.at(source, 572, () => mbist_dcache_fail.connect(fail_reg_out.bits(1)));
  m.at(source, 573, () => mbist_icache_fail.connect(fail_reg_out.bits(0)));
  m.at(source, 575, () => fail.connect(fail_reg_out.orR()));
  m.at(source, 576, () => qual_fail.connect(qual_dcache_fail.or(qual_icache_fail)));
  const fail_add_reg_in_part = m.mux(qual_dcache_fail, m.cat(m.lit(0, 1), dcache_piped_address), m.mux(qual_icache_fail, icache_piped_address, fail_add_reg_out));
  m.at(source, 591, () => fail_add_reg_in.connect(m.mux(reset_engine, m.lit(0, 11), fail_add_reg_in_part)));
  m.at(source, 603, () => fail_data_reg_in.connect(m.mux(reset_engine, m.lit(0, 72), m.mux(qual_fail, compare_data, fail_data_reg_out))));
  m.at(source, 608, () => fail_control_reg_in.connect(m.mux(reset_engine.and(mbist_stop_on_next_fail.not()), m.lit(0, 21), m.mux(qual_fail, qual_control_out, fail_control_reg_out))));
  m.at(source, 619, () => beyond_last_fail.connect(qual_control_out.gt(fail_control_reg_out)));
  rstff_si.connect(m.lit(0, 1));
  m.at(source, 226, () => config_out.connect(config_reg_q));
  config_reg_si.connect(m.lit(0, 8));
  m.at(source, 259, () => userdata_out.connect(userdata_reg_q));
  userdata_reg_si.connect(m.lit(0, 8));
  m.at(source, 270, () => useradd_out.connect(user_address_reg_q));
  user_address_reg_si.connect(m.lit(0, 7));
  m.at(source, 287, () => control_out.connect(control_reg_q));
  control_reg_si.connect(m.lit(0, 21));
  msb_d1_inst_si.connect(m.lit(0, 1));
  msb_d2_inst_si.connect(m.lit(0, 1));
  msb_d3_inst_si.connect(m.lit(0, 1));
  msb_d4_inst_si.connect(m.lit(0, 1));
  dc_read_pipe_reg1_si.connect(m.lit(0, 1));
  dc_read_pipe_reg2_si.connect(m.lit(0, 1));
  dc_read_pipe_reg3_si.connect(m.lit(0, 1));
  dc_read_pipe_reg4_si.connect(m.lit(0, 1));
  ic_read_pipe_reg1_si.connect(m.lit(0, 1));
  ic_read_pipe_reg2_si.connect(m.lit(0, 1));
  ic_read_pipe_reg3_si.connect(m.lit(0, 1));
  ic_read_pipe_reg4_si.connect(m.lit(0, 1));
  ic_write_pipe_reg1_si.connect(m.lit(0, 1));
  m.at(source, 480, () => data_pipe_out1.connect(data_pipe_reg1_q));
  data_pipe_reg1_si.connect(m.lit(0, 8));
  m.at(source, 487, () => data_pipe_out2.connect(data_pipe_reg2_q));
  data_pipe_reg2_si.connect(m.lit(0, 8));
  m.at(source, 492, () => data_pipe_out3.connect(data_pipe_reg3_q));
  data_pipe_reg3_si.connect(m.lit(0, 8));
  m.at(source, 497, () => data_pipe_out4.connect(data_pipe_reg4_q));
  data_pipe_reg4_si.connect(m.lit(0, 8));
  add_pipe_reg1_din.connect(m.cat(mbist_word_sel_bf, mbist_address_bf));
  m.at(source, 511, () => add_pipe_out1.connect(add_pipe_reg1_q));
  add_pipe_reg1_si.connect(m.lit(0, 11));
  m.at(source, 518, () => add_pipe_out2.connect(add_pipe_reg2_q));
  add_pipe_reg2_si.connect(m.lit(0, 11));
  m.at(source, 523, () => add_pipe_out3.connect(add_pipe_reg3_q));
  add_pipe_reg3_si.connect(m.lit(0, 11));
  m.at(source, 528, () => add_pipe_out4.connect(add_pipe_reg4_q));
  add_pipe_reg4_si.connect(m.lit(0, 11));
  m.at(source, 541, () => fail_reg_out.connect(fail_reg_q));
  fail_reg_si.connect(m.lit(0, 2));
  m.at(source, 567, () => compare_data.connect(compare_data_inst_q));
  compare_data_inst_si.connect(m.lit(0, 72));
  m.at(source, 588, () => fail_add_reg_out.connect(fail_add_reg_q));
  fail_add_reg_si.connect(m.lit(0, 11));
  m.at(source, 600, () => fail_data_reg_out.connect(fail_data_reg_q));
  fail_data_reg_si.connect(m.lit(0, 72));
  m.at(source, 615, () => fail_control_reg_out.connect(fail_control_reg_inst_q));
  fail_control_reg_inst_si.connect(m.lit(0, 21));
  config_in_1_1.connect(start_transition_part_1);
  config_in_2_2.connect(m.mux(start_transition, mbist_bisi_mode, config_out.bits(2)));
  config_in_3_3.connect(m.mux(start_transition, mbist_userdata_mode, config_out.bits(3)));
  config_in_4_4.connect(m.mux(start_transition, mbist_loop_mode, config_out.bits(4)));
  config_in_5_5.connect(m.mux(start_transition, mbist_stop_on_fail, config_out.bits(5)));
  config_in_6_6.connect(m.mux(start_transition, mbist_stop_on_next_fail, config_out.bits(6)));
  config_in_7_7.connect(m.mux(start_transition, mbist_loop_on_address, config_out.bits(7)));
  m.at(source, 252, () => config_in.connect(m.cat(
    config_in_7_7, config_in_6_6, config_in_5_5, config_in_4_4, config_in_3_3,
    config_in_2_2, config_in_1_1, mbist_start
  )));
  mbist_so.connect(m.lit(0, 1));
}));
