// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: test_stub_bist.v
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
// T1-common/common/test_stub_bist.v:29 (fixed configuration)
import { defineModule } from '@circt/circt';
import test_stub_scanModule from './test_stub_scan.mjs';
import dffrl_nsModule from './dffrl_ns.mjs';
import dffrle_nsModule from './dffrle_ns.mjs';
import dffrle_ns_1Module from './dffrle_ns_1.mjs';
import dff_nsModule from './dff_ns.mjs';
import dffrl_ns_2Module from './dffrl_ns_2.mjs';

const source = "T1-common/common/test_stub_bist.v";
export default defineModule("test_stub_bist", m => m.at(source, 29, () => {
  const mux_drive_disable = m.output("mux_drive_disable", 1);
  const mem_write_disable = m.output("mem_write_disable", 1);
  const sehold = m.output("sehold", 1);
  const se = m.output("se", 1);
  const testmode_l = m.output("testmode_l", 1);
  const mem_bypass = m.output("mem_bypass", 1);
  const so_0 = m.output("so_0", 1);
  const so_1 = m.output("so_1", 1);
  const so_2 = m.output("so_2", 1);
  const so = m.output("so", 1);
  const tst_ctu_mbist_done = m.output("tst_ctu_mbist_done", 1);
  const tst_ctu_mbist_fail = m.output("tst_ctu_mbist_fail", 1);
  const bist_ctl_reg_out = m.output("bist_ctl_reg_out", 11);
  const mbist_bisi_mode = m.output("mbist_bisi_mode", 1);
  const mbist_stop_on_next_fail = m.output("mbist_stop_on_next_fail", 1);
  const mbist_stop_on_fail = m.output("mbist_stop_on_fail", 1);
  const mbist_loop_mode = m.output("mbist_loop_mode", 1);
  const mbist_loop_on_addr = m.output("mbist_loop_on_addr", 1);
  const mbist_data_mode = m.output("mbist_data_mode", 1);
  const mbist_start = m.output("mbist_start", 1);
  const ctu_tst_pre_grst_l = m.input("ctu_tst_pre_grst_l", 1);
  const arst_l = m.input("arst_l", 1);
  const cluster_grst_l = m.input("cluster_grst_l", 1);
  const global_shift_enable = m.input("global_shift_enable", 1);
  const ctu_tst_scan_disable = m.input("ctu_tst_scan_disable", 1);
  const ctu_tst_scanmode = m.input("ctu_tst_scanmode", 1);
  const ctu_tst_macrotest = m.input("ctu_tst_macrotest", 1);
  const ctu_tst_short_chain = m.input("ctu_tst_short_chain", 1);
  const long_chain_so_0 = m.input("long_chain_so_0", 1);
  const short_chain_so_0 = m.input("short_chain_so_0", 1);
  const long_chain_so_1 = m.input("long_chain_so_1", 1);
  const short_chain_so_1 = m.input("short_chain_so_1", 1);
  const long_chain_so_2 = m.input("long_chain_so_2", 1);
  const short_chain_so_2 = m.input("short_chain_so_2", 1);
  const si = m.input("si", 1);
  const ctu_tst_mbist_enable = m.input("ctu_tst_mbist_enable", 1);
  const rclk = m.input("rclk", 1);
  const bist_ctl_reg_in = m.input("bist_ctl_reg_in", 7);
  const bist_ctl_reg_wr_en = m.input("bist_ctl_reg_wr_en", 1);
  const mbist_done = m.input("mbist_done", 1);
  const mbist_err = m.input("mbist_err", 3);

  const csr_write = m.wire("csr_write", 1);
  const mbist_enable_d1 = m.wire("mbist_enable_d1", 1);
  const mbist_enable_d2 = m.wire("mbist_enable_d2", 1);
  const bist_diag_mode = m.wire("bist_diag_mode", 7);
  const mbist_done_delayed = m.wire("mbist_done_delayed", 1);
  const clr_mbist_ctl_l = m.wire("clr_mbist_ctl_l", 1);
  const mbist_fail_flag = m.wire("mbist_fail_flag", 1);
  const serial_setup_mode = m.wire("serial_setup_mode", 1);
  const serial_setup_start = m.wire("serial_setup_start", 1);
  const serial_setup_enable = m.wire("serial_setup_enable", 1);
  const serial_setup_stop = m.wire("serial_setup_stop", 1);
  const serial_setup_valid = m.wire("serial_setup_valid", 1);
  const bist_ctl_reg_10_7_din = m.wire("bist_ctl_reg_10_7_din", 4);
  const bist_ctl_reg_10_7_q = m.wire("bist_ctl_reg_10_7_q", 4);
  const bist_ctl_reg_6_din = m.wire("bist_ctl_reg_6_din", 1);
  const bist_ctl_reg_6_q = m.wire("bist_ctl_reg_6_q", 1);
  const bist_ctl_reg_5_1_din = m.wire("bist_ctl_reg_5_1_din", 5);
  const bist_ctl_reg_5_1_q = m.wire("bist_ctl_reg_5_1_q", 5);
  const bist_ctl_reg_0_din = m.wire("bist_ctl_reg_0_din", 1);
  const bist_ctl_reg_0_q = m.wire("bist_ctl_reg_0_q", 1);
  const serial_setup_valid_reg_din = m.wire("serial_setup_valid_reg_din", 1);
  const bist_diag_mode_0_0 = m.wire("bist_diag_mode_0_0", 1);
  const bist_diag_mode_5_1 = m.wire("bist_diag_mode_5_1", 5);
  const bist_diag_mode_6_6 = m.wire("bist_diag_mode_6_6", 1);

  const scan_ctls = m.instance("scan_ctls", test_stub_scanModule);
  mux_drive_disable.connect(scan_ctls.field("mux_drive_disable"));
  mem_write_disable.connect(scan_ctls.field("mem_write_disable"));
  sehold.connect(scan_ctls.field("sehold"));
  se.connect(scan_ctls.field("se"));
  testmode_l.connect(scan_ctls.field("testmode_l"));
  mem_bypass.connect(scan_ctls.field("mem_bypass"));
  so_0.connect(scan_ctls.field("so_0"));
  so_1.connect(scan_ctls.field("so_1"));
  so_2.connect(scan_ctls.field("so_2"));
  scan_ctls.field("ctu_tst_pre_grst_l").connect(ctu_tst_pre_grst_l);
  scan_ctls.field("arst_l").connect(arst_l);
  scan_ctls.field("global_shift_enable").connect(global_shift_enable);
  scan_ctls.field("ctu_tst_scan_disable").connect(ctu_tst_scan_disable);
  scan_ctls.field("ctu_tst_scanmode").connect(ctu_tst_scanmode);
  scan_ctls.field("ctu_tst_macrotest").connect(ctu_tst_macrotest);
  scan_ctls.field("ctu_tst_short_chain").connect(ctu_tst_short_chain);
  scan_ctls.field("long_chain_so_0").connect(long_chain_so_0);
  scan_ctls.field("short_chain_so_0").connect(short_chain_so_0);
  scan_ctls.field("long_chain_so_1").connect(long_chain_so_1);
  scan_ctls.field("short_chain_so_1").connect(short_chain_so_1);
  scan_ctls.field("long_chain_so_2").connect(long_chain_so_2);
  scan_ctls.field("short_chain_so_2").connect(short_chain_so_2);

  const bist_ctl_reg_10_7 = m.instance("bist_ctl_reg_10_7", dffrl_nsModule, { SIZE: 4 });
  bist_ctl_reg_10_7.field("din").connect(bist_ctl_reg_10_7_din);
  bist_ctl_reg_10_7.field("clk").connect(rclk);
  bist_ctl_reg_10_7.field("rst_l").connect(cluster_grst_l);
  bist_ctl_reg_10_7_q.connect(bist_ctl_reg_10_7.field("q"));

  const bist_ctl_reg_6 = m.instance("bist_ctl_reg_6", dffrle_nsModule, { SIZE: 1 });
  bist_ctl_reg_6.field("din").connect(bist_ctl_reg_6_din);
  bist_ctl_reg_6.field("rst_l").connect(clr_mbist_ctl_l);
  bist_ctl_reg_6.field("en").connect(csr_write);
  bist_ctl_reg_6.field("clk").connect(rclk);
  bist_ctl_reg_6_q.connect(bist_ctl_reg_6.field("q"));

  const bist_ctl_reg_5_1 = m.instance("bist_ctl_reg_5_1", dffrle_ns_1Module, { SIZE: 5 });
  bist_ctl_reg_5_1.field("din").connect(bist_ctl_reg_5_1_din);
  bist_ctl_reg_5_1.field("rst_l").connect(clr_mbist_ctl_l);
  bist_ctl_reg_5_1.field("en").connect(csr_write);
  bist_ctl_reg_5_1.field("clk").connect(rclk);
  bist_ctl_reg_5_1_q.connect(bist_ctl_reg_5_1.field("q"));

  const bist_ctl_reg_0 = m.instance("bist_ctl_reg_0", dffrle_nsModule, { SIZE: 1 });
  bist_ctl_reg_0.field("din").connect(bist_ctl_reg_0_din);
  bist_ctl_reg_0.field("rst_l").connect(clr_mbist_ctl_l);
  bist_ctl_reg_0.field("en").connect(csr_write);
  bist_ctl_reg_0.field("clk").connect(rclk);
  bist_ctl_reg_0_q.connect(bist_ctl_reg_0.field("q"));

  const tst_ctu_mbist_fail_reg = m.instance("tst_ctu_mbist_fail_reg", dff_nsModule, { SIZE: 1 });
  tst_ctu_mbist_fail_reg.field("din").connect(mbist_fail_flag);
  tst_ctu_mbist_fail_reg.field("clk").connect(rclk);
  tst_ctu_mbist_fail.connect(tst_ctu_mbist_fail_reg.field("q"));

  const mbist_enable_d1_reg = m.instance("mbist_enable_d1_reg", dff_nsModule, { SIZE: 1 });
  mbist_enable_d1_reg.field("din").connect(ctu_tst_mbist_enable);
  mbist_enable_d1_reg.field("clk").connect(rclk);
  mbist_enable_d1.connect(mbist_enable_d1_reg.field("q"));

  const mbist_enable_d2_reg = m.instance("mbist_enable_d2_reg", dff_nsModule, { SIZE: 1 });
  mbist_enable_d2_reg.field("din").connect(mbist_enable_d1);
  mbist_enable_d2_reg.field("clk").connect(rclk);
  mbist_enable_d2.connect(mbist_enable_d2_reg.field("q"));

  const serial_setup_valid_reg = m.instance("serial_setup_valid_reg", dff_nsModule, { SIZE: 1 });
  serial_setup_valid_reg.field("din").connect(serial_setup_valid_reg_din);
  serial_setup_valid_reg.field("clk").connect(rclk);
  serial_setup_valid.connect(serial_setup_valid_reg.field("q"));

  const serial_setup_mode_reg = m.instance("serial_setup_mode_reg", dffrl_ns_2Module, { SIZE: 1 });
  serial_setup_mode_reg.field("din").connect(serial_setup_enable);
  serial_setup_mode_reg.field("clk").connect(rclk);
  serial_setup_mode_reg.field("rst_l").connect(serial_setup_stop);
  serial_setup_mode.connect(serial_setup_mode_reg.field("q"));

  m.at(source, 146, () => csr_write.connect(bist_ctl_reg_wr_en.or(serial_setup_mode)));
  m.at(source, 147, () => mbist_done_delayed.connect(bist_ctl_reg_10_7_q.bits(3)));
  m.at(source, 148, () => clr_mbist_ctl_l.connect(cluster_grst_l.and(serial_setup_start.not())));
  m.at(source, 149, () => mbist_start.connect(bist_ctl_reg_0_q));
  m.at(source, 149, () => mbist_data_mode.connect(bist_ctl_reg_5_1_q.bits(0)));
  m.at(source, 149, () => mbist_loop_on_addr.connect(bist_ctl_reg_5_1_q.bits(1)));
  m.at(source, 149, () => mbist_loop_mode.connect(bist_ctl_reg_5_1_q.bits(2)));
  m.at(source, 149, () => mbist_stop_on_fail.connect(bist_ctl_reg_5_1_q.bits(3)));
  m.at(source, 149, () => mbist_stop_on_next_fail.connect(bist_ctl_reg_5_1_q.bits(4)));
  m.at(source, 149, () => mbist_bisi_mode.connect(bist_ctl_reg_6_q));
  m.at(source, 207, () => tst_ctu_mbist_done.connect(mbist_done_delayed));
  m.at(source, 208, () => mbist_fail_flag.connect(mbist_err.orR()));
  m.at(source, 209, () => serial_setup_start.connect(mbist_enable_d1.and(mbist_enable_d2.not()).and(serial_setup_mode.not())));
  m.at(source, 210, () => serial_setup_stop.connect(cluster_grst_l.and(serial_setup_valid.not())));
  m.at(source, 211, () => serial_setup_enable.connect(serial_setup_start.or(serial_setup_mode)));
  bist_ctl_reg_10_7_din.connect(m.cat(mbist_done, mbist_err));
  bist_ctl_reg_6_din.connect(bist_diag_mode_6_6);
  bist_ctl_reg_5_1_din.connect(bist_diag_mode_5_1);
  bist_ctl_reg_0_din.connect(bist_diag_mode_0_0);
  serial_setup_valid_reg_din.connect(bist_ctl_reg_6_q);
  bist_diag_mode_0_0.connect(m.mux(serial_setup_mode, bist_ctl_reg_6_q.and(serial_setup_valid), bist_ctl_reg_in.bits(0)));
  bist_diag_mode_5_1.connect(m.mux(serial_setup_mode, m.cat(mbist_enable_d2, bist_ctl_reg_5_1_q.bits(4, 1)), bist_ctl_reg_in.bits(5, 1)));
  bist_diag_mode_6_6.connect(m.mux(serial_setup_mode, bist_ctl_reg_5_1_q.bits(0), bist_ctl_reg_in.bits(6)));
  m.at(source, 214, () => bist_diag_mode.connect(m.cat(bist_diag_mode_6_6, bist_diag_mode_5_1, bist_diag_mode_0_0)));
  m.at(source, 202, () => bist_ctl_reg_out.connect(m.cat(bist_ctl_reg_10_7_q, bist_ctl_reg_6_q, bist_ctl_reg_5_1_q, bist_ctl_reg_0_q)));
  so.connect(m.lit(0, 1));
}));
