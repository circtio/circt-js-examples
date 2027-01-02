// /*
//  * Simply RISC S1 Core Top-Level
//  *
//  * (C) 2007 Simply RISC LLP
//  * AUTHOR: Fabrizio Fazzino <fabrizio.fazzino@srisc.com>
//  *
//  * LICENSE:
//  * This is a Free Hardware Design; you can redistribute it and/or
//  * modify it under the terms of the GNU General Public License
//  * version 2 as published by the Free Software Foundation.
//  * The above named program is distributed in the hope that it will
//  * be useful, but WITHOUT ANY WARRANTY; without even the implied
//  * warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
//  * See the GNU General Public License for more details.
//  *
//  * DESCRIPTION:
//  * This block implements the top-level of the S1 Core.
//  * It is just a schematic with four instances:
//  * 1) one single SPARC Core of the OpenSPARC T1;
//  * 2) a SPARC Core to Wishbone Master bridge;
//  * 3) a Reset Controller;
//  * 4) an Interrupt Controller.
//  *
//  */

// Modified 2027-01-02 by circtio. Translated from W1 RTL to JavaScript for two-state simulation.
// os2wb/s1_top.v:26 (fixed configuration)
import { defineModule } from '@circt/circt';
import sparcModule from './sparc.mjs';
import os2wb_dualModule from './os2wb_dual.mjs';
import fpuModule from './fpu.mjs';
import rst_ctrlModule from './rst_ctrl.mjs';

const source = "os2wb/s1_top.v";
export default defineModule("s1_top", m => m.at(source, 26, () => {
  const sys_clock_i = m.input("sys_clock_i", 1);
  const sys_reset_i = m.input("sys_reset_i", 1);
  const eth_irq_i = m.input("eth_irq_i", 1);
  const wbm_ack_i = m.input("wbm_ack_i", 1);
  const wbm_data_i = m.input("wbm_data_i", 64);
  const wbm_cycle_o = m.output("wbm_cycle_o", 1);
  const wbm_strobe_o = m.output("wbm_strobe_o", 1);
  const wbm_we_o = m.output("wbm_we_o", 1);
  const wbm_addr_o = m.output("wbm_addr_o", 64);
  const wbm_data_o = m.output("wbm_data_o", 64);
  const wbm_sel_o = m.output("wbm_sel_o", 8);

  const spc_pcx_req_pq = m.wire("spc_pcx_req_pq", 5);
  const spc_pcx_atom_pq = m.wire("spc_pcx_atom_pq", 1);
  const spc_pcx_data_pa = m.wire("spc_pcx_data_pa", 124);
  const spc1_pcx_req_pq = m.wire("spc1_pcx_req_pq", 5);
  const spc1_pcx_atom_pq = m.wire("spc1_pcx_atom_pq", 1);
  const spc1_pcx_data_pa = m.wire("spc1_pcx_data_pa", 124);
  const pcx_spc_grant_px = m.wire("pcx_spc_grant_px", 5);
  const cpx_spc_data_rdy_cx2 = m.wire("cpx_spc_data_rdy_cx2", 1);
  const cpx_spc_data_cx2 = m.wire("cpx_spc_data_cx2", 145);
  const pcx1_spc_grant_px = m.wire("pcx1_spc_grant_px", 5);
  const cpx1_spc_data_rdy_cx2 = m.wire("cpx1_spc_data_rdy_cx2", 1);
  const cpx1_spc_data_cx2 = m.wire("cpx1_spc_data_cx2", 145);
  const const_cpuid = m.wire("const_cpuid", 4);
  const const_cpuid1 = m.wire("const_cpuid1", 4);
  const const_maskid = m.wire("const_maskid", 8);
  const ctu_tck = m.wire("ctu_tck", 1);
  const ctu_sscan_se = m.wire("ctu_sscan_se", 1);
  const ctu_sscan_snap = m.wire("ctu_sscan_snap", 1);
  const ctu_sscan_tid = m.wire("ctu_sscan_tid", 4);
  const ctu_tst_mbist_enable = m.wire("ctu_tst_mbist_enable", 1);
  const efc_spc_fuse_clk1 = m.wire("efc_spc_fuse_clk1", 1);
  const efc_spc_fuse_clk2 = m.wire("efc_spc_fuse_clk2", 1);
  const efc_spc_ifuse_ashift = m.wire("efc_spc_ifuse_ashift", 1);
  const efc_spc_ifuse_dshift = m.wire("efc_spc_ifuse_dshift", 1);
  const efc_spc_ifuse_data = m.wire("efc_spc_ifuse_data", 1);
  const efc_spc_dfuse_ashift = m.wire("efc_spc_dfuse_ashift", 1);
  const efc_spc_dfuse_dshift = m.wire("efc_spc_dfuse_dshift", 1);
  const efc_spc_dfuse_data = m.wire("efc_spc_dfuse_data", 1);
  const ctu_tst_macrotest = m.wire("ctu_tst_macrotest", 1);
  const ctu_tst_scan_disable = m.wire("ctu_tst_scan_disable", 1);
  const ctu_tst_short_chain = m.wire("ctu_tst_short_chain", 1);
  const global_shift_enable = m.wire("global_shift_enable", 1);
  const ctu_tst_scanmode = m.wire("ctu_tst_scanmode", 1);
  const spc_scanin0 = m.wire("spc_scanin0", 1);
  const spc_scanin1 = m.wire("spc_scanin1", 1);
  const cluster_cken = m.wire("cluster_cken", 1);
  const gclk = m.wire("gclk", 1);
  const cmp_grst_l = m.wire("cmp_grst_l", 1);
  const cmp_arst_l = m.wire("cmp_arst_l", 1);
  const ctu_tst_pre_grst_l = m.wire("ctu_tst_pre_grst_l", 1);
  const adbginit_l = m.wire("adbginit_l", 1);
  const gdbginit_l = m.wire("gdbginit_l", 1);
  const sys_reset_final = m.wire("sys_reset_final", 1);
  const fp_req = m.wire("fp_req", 1);
  const fp_pcx = m.wire("fp_pcx", 124);
  const fp_rdy = m.wire("fp_rdy", 8);
  const fp_cpx = m.wire("fp_cpx", 145);
  const os2wb_inst_rstn = m.wire("os2wb_inst_rstn", 1);
  const os2wb_inst_fp_rdy = m.wire("os2wb_inst_fp_rdy", 1);
  const os2wb_inst_eth_int = m.wire("os2wb_inst_eth_int", 1);
  const fpu_inst_si = m.wire("fpu_inst_si", 1);

  const sparc_0 = m.instance("sparc_0", sparcModule);
  spc_pcx_req_pq.connect(sparc_0.field("spc_pcx_req_pq"));
  spc_pcx_atom_pq.connect(sparc_0.field("spc_pcx_atom_pq"));
  spc_pcx_data_pa.connect(sparc_0.field("spc_pcx_data_pa"));
  sparc_0.field("pcx_spc_grant_px").connect(pcx_spc_grant_px);
  sparc_0.field("cpx_spc_data_rdy_cx2").connect(cpx_spc_data_rdy_cx2);
  sparc_0.field("cpx_spc_data_cx2").connect(cpx_spc_data_cx2);
  sparc_0.field("const_cpuid").connect(const_cpuid);
  sparc_0.field("const_maskid").connect(const_maskid);
  sparc_0.field("ctu_tck").connect(ctu_tck);
  sparc_0.field("ctu_sscan_se").connect(ctu_sscan_se);
  sparc_0.field("ctu_sscan_snap").connect(ctu_sscan_snap);
  sparc_0.field("ctu_sscan_tid").connect(ctu_sscan_tid);
  sparc_0.field("ctu_tst_mbist_enable").connect(ctu_tst_mbist_enable);
  sparc_0.field("efc_spc_fuse_clk1").connect(efc_spc_fuse_clk1);
  sparc_0.field("efc_spc_fuse_clk2").connect(efc_spc_fuse_clk2);
  sparc_0.field("efc_spc_ifuse_ashift").connect(efc_spc_ifuse_ashift);
  sparc_0.field("efc_spc_ifuse_dshift").connect(efc_spc_ifuse_dshift);
  sparc_0.field("efc_spc_ifuse_data").connect(efc_spc_ifuse_data);
  sparc_0.field("efc_spc_dfuse_ashift").connect(efc_spc_dfuse_ashift);
  sparc_0.field("efc_spc_dfuse_dshift").connect(efc_spc_dfuse_dshift);
  sparc_0.field("efc_spc_dfuse_data").connect(efc_spc_dfuse_data);
  sparc_0.field("ctu_tst_macrotest").connect(ctu_tst_macrotest);
  sparc_0.field("ctu_tst_scan_disable").connect(ctu_tst_scan_disable);
  sparc_0.field("ctu_tst_short_chain").connect(ctu_tst_short_chain);
  sparc_0.field("global_shift_enable").connect(global_shift_enable);
  sparc_0.field("ctu_tst_scanmode").connect(ctu_tst_scanmode);
  sparc_0.field("spc_scanin0").connect(spc_scanin0);
  sparc_0.field("spc_scanin1").connect(spc_scanin1);
  sparc_0.field("cluster_cken").connect(cluster_cken);
  sparc_0.field("gclk").connect(gclk);
  sparc_0.field("cmp_grst_l").connect(cmp_grst_l);
  sparc_0.field("cmp_arst_l").connect(cmp_arst_l);
  sparc_0.field("ctu_tst_pre_grst_l").connect(ctu_tst_pre_grst_l);
  sparc_0.field("adbginit_l").connect(adbginit_l);
  sparc_0.field("gdbginit_l").connect(gdbginit_l);

  const sparc_1 = m.instance("sparc_1", sparcModule);
  spc1_pcx_req_pq.connect(sparc_1.field("spc_pcx_req_pq"));
  spc1_pcx_atom_pq.connect(sparc_1.field("spc_pcx_atom_pq"));
  spc1_pcx_data_pa.connect(sparc_1.field("spc_pcx_data_pa"));
  sparc_1.field("pcx_spc_grant_px").connect(pcx1_spc_grant_px);
  sparc_1.field("cpx_spc_data_rdy_cx2").connect(cpx1_spc_data_rdy_cx2);
  sparc_1.field("cpx_spc_data_cx2").connect(cpx1_spc_data_cx2);
  sparc_1.field("const_cpuid").connect(const_cpuid1);
  sparc_1.field("const_maskid").connect(const_maskid);
  sparc_1.field("ctu_tck").connect(ctu_tck);
  sparc_1.field("ctu_sscan_se").connect(ctu_sscan_se);
  sparc_1.field("ctu_sscan_snap").connect(ctu_sscan_snap);
  sparc_1.field("ctu_sscan_tid").connect(ctu_sscan_tid);
  sparc_1.field("ctu_tst_mbist_enable").connect(ctu_tst_mbist_enable);
  sparc_1.field("efc_spc_fuse_clk1").connect(efc_spc_fuse_clk1);
  sparc_1.field("efc_spc_fuse_clk2").connect(efc_spc_fuse_clk2);
  sparc_1.field("efc_spc_ifuse_ashift").connect(efc_spc_ifuse_ashift);
  sparc_1.field("efc_spc_ifuse_dshift").connect(efc_spc_ifuse_dshift);
  sparc_1.field("efc_spc_ifuse_data").connect(efc_spc_ifuse_data);
  sparc_1.field("efc_spc_dfuse_ashift").connect(efc_spc_dfuse_ashift);
  sparc_1.field("efc_spc_dfuse_dshift").connect(efc_spc_dfuse_dshift);
  sparc_1.field("efc_spc_dfuse_data").connect(efc_spc_dfuse_data);
  sparc_1.field("ctu_tst_macrotest").connect(ctu_tst_macrotest);
  sparc_1.field("ctu_tst_scan_disable").connect(ctu_tst_scan_disable);
  sparc_1.field("ctu_tst_short_chain").connect(ctu_tst_short_chain);
  sparc_1.field("global_shift_enable").connect(global_shift_enable);
  sparc_1.field("ctu_tst_scanmode").connect(ctu_tst_scanmode);
  sparc_1.field("spc_scanin0").connect(spc_scanin0);
  sparc_1.field("spc_scanin1").connect(spc_scanin1);
  sparc_1.field("cluster_cken").connect(cluster_cken);
  sparc_1.field("gclk").connect(gclk);
  sparc_1.field("cmp_grst_l").connect(cmp_grst_l);
  sparc_1.field("cmp_arst_l").connect(cmp_arst_l);
  sparc_1.field("ctu_tst_pre_grst_l").connect(ctu_tst_pre_grst_l);
  sparc_1.field("adbginit_l").connect(adbginit_l);
  sparc_1.field("gdbginit_l").connect(gdbginit_l);

  const os2wb_inst = m.instance("os2wb_inst", os2wb_dualModule);
  os2wb_inst.field("clk").connect(sys_clock_i);
  os2wb_inst.field("rstn").connect(os2wb_inst_rstn);
  os2wb_inst.field("pcx_req").connect(spc_pcx_req_pq);
  os2wb_inst.field("pcx_atom").connect(spc_pcx_atom_pq);
  os2wb_inst.field("pcx_data").connect(spc_pcx_data_pa);
  pcx_spc_grant_px.connect(os2wb_inst.field("pcx_grant"));
  cpx_spc_data_rdy_cx2.connect(os2wb_inst.field("cpx_ready"));
  cpx_spc_data_cx2.connect(os2wb_inst.field("cpx_packet"));
  os2wb_inst.field("pcx1_req").connect(spc1_pcx_req_pq);
  os2wb_inst.field("pcx1_atom").connect(spc1_pcx_atom_pq);
  os2wb_inst.field("pcx1_data").connect(spc1_pcx_data_pa);
  pcx1_spc_grant_px.connect(os2wb_inst.field("pcx1_grant"));
  cpx1_spc_data_rdy_cx2.connect(os2wb_inst.field("cpx1_ready"));
  cpx1_spc_data_cx2.connect(os2wb_inst.field("cpx1_packet"));
  os2wb_inst.field("wb_data_i").connect(wbm_data_i);
  os2wb_inst.field("wb_ack").connect(wbm_ack_i);
  wbm_cycle_o.connect(os2wb_inst.field("wb_cycle"));
  wbm_strobe_o.connect(os2wb_inst.field("wb_strobe"));
  wbm_we_o.connect(os2wb_inst.field("wb_we"));
  wbm_sel_o.connect(os2wb_inst.field("wb_sel"));
  wbm_addr_o.connect(os2wb_inst.field("wb_addr"));
  wbm_data_o.connect(os2wb_inst.field("wb_data_o"));
  fp_pcx.connect(os2wb_inst.field("fp_pcx"));
  fp_req.connect(os2wb_inst.field("fp_req"));
  os2wb_inst.field("fp_cpx").connect(fp_cpx);
  os2wb_inst.field("fp_rdy").connect(os2wb_inst_fp_rdy);
  os2wb_inst.field("eth_int").connect(os2wb_inst_eth_int);

  const fpu_inst = m.instance("fpu_inst", fpuModule);
  fpu_inst.field("pcx_fpio_data_rdy_px2").connect(fp_req);
  fpu_inst.field("pcx_fpio_data_px2").connect(fp_pcx);
  fpu_inst.field("arst_l").connect(cmp_arst_l);
  fpu_inst.field("grst_l").connect(cmp_grst_l);
  fpu_inst.field("gclk").connect(gclk);
  fpu_inst.field("cluster_cken").connect(cluster_cken);
  fp_rdy.connect(fpu_inst.field("fp_cpx_req_cq"));
  fp_cpx.connect(fpu_inst.field("fp_cpx_data_ca"));
  fpu_inst.field("ctu_tst_pre_grst_l").connect(ctu_tst_pre_grst_l);
  fpu_inst.field("global_shift_enable").connect(global_shift_enable);
  fpu_inst.field("ctu_tst_scan_disable").connect(ctu_tst_scan_disable);
  fpu_inst.field("ctu_tst_scanmode").connect(ctu_tst_scanmode);
  fpu_inst.field("ctu_tst_macrotest").connect(ctu_tst_macrotest);
  fpu_inst.field("ctu_tst_short_chain").connect(ctu_tst_short_chain);
  fpu_inst.field("si").connect(fpu_inst_si);

  const rst_ctrl_0 = m.instance("rst_ctrl_0", rst_ctrlModule);
  rst_ctrl_0.field("sys_clock_i").connect(sys_clock_i);
  rst_ctrl_0.field("sys_reset_i").connect(sys_reset_i);
  cluster_cken.connect(rst_ctrl_0.field("cluster_cken_o"));
  gclk.connect(rst_ctrl_0.field("gclk_o"));
  cmp_grst_l.connect(rst_ctrl_0.field("cmp_grst_o"));
  cmp_arst_l.connect(rst_ctrl_0.field("cmp_arst_o"));
  ctu_tst_pre_grst_l.connect(rst_ctrl_0.field("ctu_tst_pre_grst_o"));
  adbginit_l.connect(rst_ctrl_0.field("adbginit_o"));
  gdbginit_l.connect(rst_ctrl_0.field("gdbginit_o"));
  sys_reset_final.connect(rst_ctrl_0.field("sys_reset_final_o"));

  m.at(source, 326, () => const_cpuid.connect(m.lit(0, 4)));
  m.at(source, 327, () => const_cpuid1.connect(m.lit(1, 4)));
  m.at(source, 328, () => const_maskid.connect(m.lit(32, 8)));
  m.at(source, 331, () => ctu_tck.connect(m.lit(0, 1)));
  m.at(source, 332, () => ctu_sscan_se.connect(m.lit(0, 1)));
  m.at(source, 333, () => ctu_sscan_snap.connect(m.lit(0, 1)));
  m.at(source, 334, () => ctu_sscan_tid.connect(m.lit(1, 4)));
  m.at(source, 337, () => ctu_tst_mbist_enable.connect(m.lit(0, 1)));
  m.at(source, 340, () => efc_spc_fuse_clk1.connect(m.lit(0, 1)));
  m.at(source, 341, () => efc_spc_fuse_clk2.connect(m.lit(0, 1)));
  m.at(source, 342, () => efc_spc_ifuse_ashift.connect(m.lit(0, 1)));
  m.at(source, 343, () => efc_spc_ifuse_dshift.connect(m.lit(0, 1)));
  m.at(source, 344, () => efc_spc_ifuse_data.connect(m.lit(0, 1)));
  m.at(source, 345, () => efc_spc_dfuse_ashift.connect(m.lit(0, 1)));
  m.at(source, 346, () => efc_spc_dfuse_dshift.connect(m.lit(0, 1)));
  m.at(source, 347, () => efc_spc_dfuse_data.connect(m.lit(0, 1)));
  m.at(source, 350, () => ctu_tst_macrotest.connect(m.lit(0, 1)));
  m.at(source, 351, () => ctu_tst_scan_disable.connect(m.lit(0, 1)));
  m.at(source, 352, () => ctu_tst_short_chain.connect(m.lit(0, 1)));
  m.at(source, 353, () => global_shift_enable.connect(m.lit(0, 1)));
  m.at(source, 354, () => ctu_tst_scanmode.connect(m.lit(0, 1)));
  m.at(source, 355, () => spc_scanin0.connect(m.lit(0, 1)));
  m.at(source, 356, () => spc_scanin1.connect(m.lit(0, 1)));
  os2wb_inst_rstn.connect(sys_reset_final.not());
  os2wb_inst_fp_rdy.connect(fp_rdy.neq(m.lit(0, 8)));
  os2wb_inst_eth_int.connect(m.lit(0, 1));
  fpu_inst_si.connect(m.lit(0, 1));
}));
