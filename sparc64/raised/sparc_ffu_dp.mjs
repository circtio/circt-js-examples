// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_ffu_dp.v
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
// T1-CPU/ffu/sparc_ffu_dp.v:30 (fixed configuration)
import { defineModule } from '@circt/circt';
import dff_s_61Module from './dff_s_61.mjs';
import mux3ds_127Module from './mux3ds_127.mjs';
import mux4ds_92Module from './mux4ds_92.mjs';
import dp_buffer_146Module from './dp_buffer_146.mjs';
import dp_mux2es_59Module from './dp_mux2es_59.mjs';
import mux3ds_215Module from './mux3ds_215.mjs';
import dffr_s_216Module from './dffr_s_216.mjs';
import mux4ds_217Module from './mux4ds_217.mjs';
import zzecc_sctag_ecc39Module from './zzecc_sctag_ecc39.mjs';
import dffr_s_218Module from './dffr_s_218.mjs';
import dp_mux2es_219Module from './dp_mux2es_219.mjs';
import mux4ds_220Module from './mux4ds_220.mjs';

const source = "T1-CPU/ffu/sparc_ffu_dp.v";
export default defineModule("sparc_ffu_dp", m => m.at(source, 30, () => {
  const so = m.output("so", 1);
  const dp_frf_data = m.output("dp_frf_data", 64);
  const ffu_lsu_data = m.output("ffu_lsu_data", 64);
  const dp_vis_rs1_data = m.output("dp_vis_rs1_data", 64);
  const dp_vis_rs2_data = m.output("dp_vis_rs2_data", 64);
  const dp_ctl_rs2_sign = m.output("dp_ctl_rs2_sign", 2);
  const dp_ctl_fsr_fcc = m.output("dp_ctl_fsr_fcc", 8);
  const dp_ctl_fsr_rnd = m.output("dp_ctl_fsr_rnd", 2);
  const dp_ctl_fsr_tem = m.output("dp_ctl_fsr_tem", 5);
  const dp_ctl_fsr_aexc = m.output("dp_ctl_fsr_aexc", 5);
  const dp_ctl_fsr_cexc = m.output("dp_ctl_fsr_cexc", 5);
  const dp_ctl_ld_fcc = m.output("dp_ctl_ld_fcc", 8);
  const dp_ctl_gsr_mask_e = m.output("dp_ctl_gsr_mask_e", 32);
  const dp_ctl_gsr_scale_e = m.output("dp_ctl_gsr_scale_e", 5);
  const dp_ctl_synd_out_low = m.output("dp_ctl_synd_out_low", 7);
  const dp_ctl_synd_out_high = m.output("dp_ctl_synd_out_high", 7);
  const rclk = m.input("rclk", 1);
  const se = m.input("se", 1);
  const si = m.input("si", 1);
  const ctl_dp_rst_l = m.input("ctl_dp_rst_l", 1);
  const frf_dp_data = m.input("frf_dp_data", 78);
  const cpx_fpu_data = m.input("cpx_fpu_data", 64);
  const lsu_ffu_ld_data = m.input("lsu_ffu_ld_data", 64);
  const vis_dp_rd_data = m.input("vis_dp_rd_data", 64);
  const ctl_dp_wsr_data_w2 = m.input("ctl_dp_wsr_data_w2", 37);
  const ctl_dp_sign = m.input("ctl_dp_sign", 2);
  const ctl_dp_exc_w2 = m.input("ctl_dp_exc_w2", 10);
  const ctl_dp_fcc_w2 = m.input("ctl_dp_fcc_w2", 8);
  const ctl_dp_ftt_w2 = m.input("ctl_dp_ftt_w2", 3);
  const ctl_dp_noshift64_frf = m.input("ctl_dp_noshift64_frf", 1);
  const ctl_dp_shift_frf_right = m.input("ctl_dp_shift_frf_right", 1);
  const ctl_dp_shift_frf_left = m.input("ctl_dp_shift_frf_left", 1);
  const ctl_dp_zero_low32_frf = m.input("ctl_dp_zero_low32_frf", 1);
  const ctl_dp_output_sel_rs1 = m.input("ctl_dp_output_sel_rs1", 1);
  const ctl_dp_output_sel_rs2 = m.input("ctl_dp_output_sel_rs2", 1);
  const ctl_dp_output_sel_frf = m.input("ctl_dp_output_sel_frf", 1);
  const ctl_dp_output_sel_fsr = m.input("ctl_dp_output_sel_fsr", 1);
  const ctl_dp_noflip_lsu = m.input("ctl_dp_noflip_lsu", 1);
  const ctl_dp_flip_lsu = m.input("ctl_dp_flip_lsu", 1);
  const ctl_dp_noflip_fpu = m.input("ctl_dp_noflip_fpu", 1);
  const ctl_dp_flip_fpu = m.input("ctl_dp_flip_fpu", 1);
  const ctl_dp_rs2_frf_read = m.input("ctl_dp_rs2_frf_read", 1);
  const ctl_dp_rs2_sel_vis = m.input("ctl_dp_rs2_sel_vis", 1);
  const ctl_dp_rs2_sel_fpu_lsu = m.input("ctl_dp_rs2_sel_fpu_lsu", 1);
  const ctl_dp_rs2_keep_data = m.input("ctl_dp_rs2_keep_data", 1);
  const ctl_dp_rd_ecc = m.input("ctl_dp_rd_ecc", 1);
  const ctl_dp_fp_thr = m.input("ctl_dp_fp_thr", 4);
  const ctl_dp_fsr_sel_old = m.input("ctl_dp_fsr_sel_old", 4);
  const ctl_dp_fsr_sel_ld = m.input("ctl_dp_fsr_sel_ld", 4);
  const ctl_dp_fsr_sel_fpu = m.input("ctl_dp_fsr_sel_fpu", 4);
  const ctl_dp_gsr_wsr_w2 = m.input("ctl_dp_gsr_wsr_w2", 4);
  const ctl_dp_thr_e = m.input("ctl_dp_thr_e", 4);
  const ctl_dp_new_rs1 = m.input("ctl_dp_new_rs1", 1);
  const ctl_dp_ecc_sel_frf = m.input("ctl_dp_ecc_sel_frf", 1);

  const clk = m.wire("clk", 1);
  const reset = m.wire("reset", 1);
  const fpu_ffu_data = m.wire("fpu_ffu_data", 64);
  const lsu_ffu_ld_data_d1 = m.wire("lsu_ffu_ld_data_d1", 64);
  const rs2_rd_data = m.wire("rs2_rd_data", 64);
  const rs2_rd_data_next = m.wire("rs2_rd_data_next", 64);
  const write_data = m.wire("write_data", 64);
  const rs2_data_changed = m.wire("rs2_data_changed", 64);
  const local_rd_data = m.wire("local_rd_data", 64);
  const rs1_data = m.wire("rs1_data", 64);
  const rs1_data_next = m.wire("rs1_data_next", 64);
  const shifted_frf_data = m.wire("shifted_frf_data", 64);
  const new_frf_data = m.wire("new_frf_data", 64);
  const lsu_fpu_data = m.wire("lsu_fpu_data", 64);
  const frf_data_in = m.wire("frf_data_in", 64);
  const synd_in_low = m.wire("synd_in_low", 7);
  const synd_in_h = m.wire("synd_in_h", 7);
  const corr_data_next = m.wire("corr_data_next", 64);
  const corr_data = m.wire("corr_data", 64);
  const ecc_data_in = m.wire("ecc_data_in", 64);
  const current_fsr = m.wire("current_fsr", 28);
  const t0_fsr = m.wire("t0_fsr", 28);
  const t1_fsr = m.wire("t1_fsr", 28);
  const t2_fsr = m.wire("t2_fsr", 28);
  const t3_fsr = m.wire("t3_fsr", 28);
  const t0_fsr_nxt = m.wire("t0_fsr_nxt", 28);
  const t1_fsr_nxt = m.wire("t1_fsr_nxt", 28);
  const t2_fsr_nxt = m.wire("t2_fsr_nxt", 28);
  const t3_fsr_nxt = m.wire("t3_fsr_nxt", 28);
  const t0_ldfsr_data = m.wire("t0_ldfsr_data", 28);
  const t0_fpufsr_data = m.wire("t0_fpufsr_data", 28);
  const t1_ldfsr_data = m.wire("t1_ldfsr_data", 28);
  const t1_fpufsr_data = m.wire("t1_fpufsr_data", 28);
  const t2_ldfsr_data = m.wire("t2_ldfsr_data", 28);
  const t2_fpufsr_data = m.wire("t2_fpufsr_data", 28);
  const t3_ldfsr_data = m.wire("t3_ldfsr_data", 28);
  const t3_fpufsr_data = m.wire("t3_fpufsr_data", 28);
  const gsr_e = m.wire("gsr_e", 37);
  const t0_gsr = m.wire("t0_gsr", 37);
  const t0_gsr_nxt = m.wire("t0_gsr_nxt", 37);
  const t1_gsr = m.wire("t1_gsr", 37);
  const t1_gsr_nxt = m.wire("t1_gsr_nxt", 37);
  const t2_gsr = m.wire("t2_gsr", 37);
  const t2_gsr_nxt = m.wire("t2_gsr_nxt", 37);
  const t3_gsr = m.wire("t3_gsr", 37);
  const t3_gsr_nxt = m.wire("t3_gsr_nxt", 37);
  const cpx_reg_q = m.wire("cpx_reg_q", 64);
  const cpx_reg_si = m.wire("cpx_reg_si", 64);
  const lsu_data_dff_q = m.wire("lsu_data_dff_q", 64);
  const lsu_data_dff_si = m.wire("lsu_data_dff_si", 64);
  const frf_input_mux_dout = m.wire("frf_input_mux_dout", 64);
  const frf_input_mux_in1 = m.wire("frf_input_mux_in1", 64);
  const frf_input_mux_in2 = m.wire("frf_input_mux_in2", 64);
  const lsu_fpu_input_mux_dout = m.wire("lsu_fpu_input_mux_dout", 64);
  const lsu_fpu_input_mux_in1 = m.wire("lsu_fpu_input_mux_in1", 64);
  const lsu_fpu_input_mux_in3 = m.wire("lsu_fpu_input_mux_in3", 64);
  const frf_out_buf_dout = m.wire("frf_out_buf_dout", 64);
  const output_mux_dout = m.wire("output_mux_dout", 64);
  const output_mux_in3 = m.wire("output_mux_in3", 64);
  const local_rd_mux_dout = m.wire("local_rd_mux_dout", 64);
  const rs2_rd_mux_dout = m.wire("rs2_rd_mux_dout", 64);
  const rs2_rd_dff_q = m.wire("rs2_rd_dff_q", 64);
  const rs2_rd_dff_si = m.wire("rs2_rd_dff_si", 64);
  const write_data_dff_q = m.wire("write_data_dff_q", 64);
  const write_data_dff_si = m.wire("write_data_dff_si", 64);
  const rs1_mux_dout = m.wire("rs1_mux_dout", 64);
  const rs1_dff_q = m.wire("rs1_dff_q", 64);
  const rs1_dff_si = m.wire("rs1_dff_si", 64);
  const fsr0_mux_dout = m.wire("fsr0_mux_dout", 28);
  const fsr0_mux_sel0 = m.wire("fsr0_mux_sel0", 1);
  const fsr0_mux_sel1 = m.wire("fsr0_mux_sel1", 1);
  const fsr0_mux_sel2 = m.wire("fsr0_mux_sel2", 1);
  const fsr1_mux_dout = m.wire("fsr1_mux_dout", 28);
  const fsr1_mux_sel0 = m.wire("fsr1_mux_sel0", 1);
  const fsr1_mux_sel1 = m.wire("fsr1_mux_sel1", 1);
  const fsr1_mux_sel2 = m.wire("fsr1_mux_sel2", 1);
  const fsr2_mux_dout = m.wire("fsr2_mux_dout", 28);
  const fsr2_mux_sel0 = m.wire("fsr2_mux_sel0", 1);
  const fsr2_mux_sel1 = m.wire("fsr2_mux_sel1", 1);
  const fsr2_mux_sel2 = m.wire("fsr2_mux_sel2", 1);
  const fsr3_mux_dout = m.wire("fsr3_mux_dout", 28);
  const fsr3_mux_sel0 = m.wire("fsr3_mux_sel0", 1);
  const fsr3_mux_sel1 = m.wire("fsr3_mux_sel1", 1);
  const fsr3_mux_sel2 = m.wire("fsr3_mux_sel2", 1);
  const fsr0_reg_q = m.wire("fsr0_reg_q", 28);
  const fsr0_reg_si = m.wire("fsr0_reg_si", 28);
  const fsr1_reg_q = m.wire("fsr1_reg_q", 28);
  const fsr1_reg_si = m.wire("fsr1_reg_si", 28);
  const fsr2_reg_q = m.wire("fsr2_reg_q", 28);
  const fsr2_reg_si = m.wire("fsr2_reg_si", 28);
  const fsr3_reg_q = m.wire("fsr3_reg_q", 28);
  const fsr3_reg_si = m.wire("fsr3_reg_si", 28);
  const curr_fsr_mux_dout = m.wire("curr_fsr_mux_dout", 28);
  const curr_fsr_mux_sel0 = m.wire("curr_fsr_mux_sel0", 1);
  const curr_fsr_mux_sel1 = m.wire("curr_fsr_mux_sel1", 1);
  const curr_fsr_mux_sel2 = m.wire("curr_fsr_mux_sel2", 1);
  const curr_fsr_mux_sel3 = m.wire("curr_fsr_mux_sel3", 1);
  const ecc_mux_dout = m.wire("ecc_mux_dout", 64);
  const ecc_mux_in1 = m.wire("ecc_mux_in1", 64);
  const ecccor_low_dout = m.wire("ecccor_low_dout", 32);
  const ecccor_low_cflag = m.wire("ecccor_low_cflag", 6);
  const ecccor_low_pflag = m.wire("ecccor_low_pflag", 1);
  const ecccor_low_din = m.wire("ecccor_low_din", 32);
  const ecccor_high_dout = m.wire("ecccor_high_dout", 32);
  const ecccor_high_cflag = m.wire("ecccor_high_cflag", 6);
  const ecccor_high_pflag = m.wire("ecccor_high_pflag", 1);
  const ecccor_high_din = m.wire("ecccor_high_din", 32);
  const ecc_corr_data_q = m.wire("ecc_corr_data_q", 64);
  const ecc_corr_data_si = m.wire("ecc_corr_data_si", 64);
  const gsr0_reg_q = m.wire("gsr0_reg_q", 37);
  const gsr0_reg_si = m.wire("gsr0_reg_si", 37);
  const gsr1_reg_q = m.wire("gsr1_reg_q", 37);
  const gsr1_reg_si = m.wire("gsr1_reg_si", 37);
  const gsr2_reg_q = m.wire("gsr2_reg_q", 37);
  const gsr2_reg_si = m.wire("gsr2_reg_si", 37);
  const gsr3_reg_q = m.wire("gsr3_reg_q", 37);
  const gsr3_reg_si = m.wire("gsr3_reg_si", 37);
  const gsr0_mux_dout = m.wire("gsr0_mux_dout", 37);
  const gsr0_mux_sel = m.wire("gsr0_mux_sel", 1);
  const gsr1_mux_dout = m.wire("gsr1_mux_dout", 37);
  const gsr1_mux_sel = m.wire("gsr1_mux_sel", 1);
  const gsr2_mux_dout = m.wire("gsr2_mux_dout", 37);
  const gsr2_mux_sel = m.wire("gsr2_mux_sel", 1);
  const gsr3_mux_dout = m.wire("gsr3_mux_dout", 37);
  const gsr3_mux_sel = m.wire("gsr3_mux_sel", 1);
  const curr_gsr_mux_dout = m.wire("curr_gsr_mux_dout", 37);
  const curr_gsr_mux_sel0 = m.wire("curr_gsr_mux_sel0", 1);
  const curr_gsr_mux_sel1 = m.wire("curr_gsr_mux_sel1", 1);
  const curr_gsr_mux_sel2 = m.wire("curr_gsr_mux_sel2", 1);
  const curr_gsr_mux_sel3 = m.wire("curr_gsr_mux_sel3", 1);
  const frf_data_in_31_0 = m.wire("frf_data_in_31_0", 32);
  const frf_data_in_63_32 = m.wire("frf_data_in_63_32", 32);
  const new_frf_data_31_0 = m.wire("new_frf_data_31_0", 32);
  const new_frf_data_63_32 = m.wire("new_frf_data_63_32", 32);

  const cpx_reg = m.instance("cpx_reg", dff_s_61Module, { SIZE: 64 });
  cpx_reg.field("din").connect(cpx_fpu_data);
  cpx_reg.field("clk").connect(clk);
  cpx_reg_q.connect(cpx_reg.field("q"));
  cpx_reg.field("se").connect(se);
  cpx_reg.field("si").connect(cpx_reg_si);

  const lsu_data_dff = m.instance("lsu_data_dff", dff_s_61Module, { SIZE: 64 });
  lsu_data_dff.field("din").connect(lsu_ffu_ld_data);
  lsu_data_dff.field("clk").connect(clk);
  lsu_data_dff_q.connect(lsu_data_dff.field("q"));
  lsu_data_dff.field("se").connect(se);
  lsu_data_dff.field("si").connect(lsu_data_dff_si);

  const frf_input_mux = m.instance("frf_input_mux", mux3ds_127Module, { SIZE: 64 });
  frf_input_mux_dout.connect(frf_input_mux.field("dout"));
  frf_input_mux.field("in0").connect(frf_data_in);
  frf_input_mux.field("in1").connect(frf_input_mux_in1);
  frf_input_mux.field("in2").connect(frf_input_mux_in2);
  frf_input_mux.field("sel0").connect(ctl_dp_noshift64_frf);
  frf_input_mux.field("sel1").connect(ctl_dp_shift_frf_right);
  frf_input_mux.field("sel2").connect(ctl_dp_shift_frf_left);

  const lsu_fpu_input_mux = m.instance("lsu_fpu_input_mux", mux4ds_92Module, { SIZE: 64 });
  lsu_fpu_input_mux_dout.connect(lsu_fpu_input_mux.field("dout"));
  lsu_fpu_input_mux.field("in0").connect(lsu_ffu_ld_data_d1);
  lsu_fpu_input_mux.field("in1").connect(lsu_fpu_input_mux_in1);
  lsu_fpu_input_mux.field("in2").connect(fpu_ffu_data);
  lsu_fpu_input_mux.field("in3").connect(lsu_fpu_input_mux_in3);
  lsu_fpu_input_mux.field("sel0").connect(ctl_dp_noflip_lsu);
  lsu_fpu_input_mux.field("sel1").connect(ctl_dp_flip_lsu);
  lsu_fpu_input_mux.field("sel2").connect(ctl_dp_noflip_fpu);
  lsu_fpu_input_mux.field("sel3").connect(ctl_dp_flip_fpu);

  const frf_out_buf = m.instance("frf_out_buf", dp_buffer_146Module, { SIZE: 64 });
  frf_out_buf_dout.connect(frf_out_buf.field("dout"));
  frf_out_buf.field("in").connect(write_data);

  const output_mux = m.instance("output_mux", mux4ds_92Module, { SIZE: 64 });
  output_mux_dout.connect(output_mux.field("dout"));
  output_mux.field("in0").connect(rs2_rd_data);
  output_mux.field("in1").connect(rs1_data);
  output_mux.field("in2").connect(shifted_frf_data);
  output_mux.field("in3").connect(output_mux_in3);
  output_mux.field("sel0").connect(ctl_dp_output_sel_rs2);
  output_mux.field("sel1").connect(ctl_dp_output_sel_rs1);
  output_mux.field("sel2").connect(ctl_dp_output_sel_frf);
  output_mux.field("sel3").connect(ctl_dp_output_sel_fsr);

  const local_rd_mux = m.instance("local_rd_mux", dp_mux2es_59Module, { SIZE: 64 });
  local_rd_mux_dout.connect(local_rd_mux.field("dout"));
  local_rd_mux.field("in0").connect(rs2_data_changed);
  local_rd_mux.field("in1").connect(corr_data);
  local_rd_mux.field("sel").connect(ctl_dp_rd_ecc);

  const rs2_rd_mux = m.instance("rs2_rd_mux", mux4ds_92Module, { SIZE: 64 });
  rs2_rd_mux_dout.connect(rs2_rd_mux.field("dout"));
  rs2_rd_mux.field("in0").connect(local_rd_data);
  rs2_rd_mux.field("in1").connect(vis_dp_rd_data);
  rs2_rd_mux.field("in2").connect(lsu_fpu_data);
  rs2_rd_mux.field("in3").connect(rs2_rd_data);
  rs2_rd_mux.field("sel0").connect(ctl_dp_rs2_frf_read);
  rs2_rd_mux.field("sel1").connect(ctl_dp_rs2_sel_vis);
  rs2_rd_mux.field("sel2").connect(ctl_dp_rs2_sel_fpu_lsu);
  rs2_rd_mux.field("sel3").connect(ctl_dp_rs2_keep_data);

  const rs2_rd_dff = m.instance("rs2_rd_dff", dff_s_61Module, { SIZE: 64 });
  rs2_rd_dff.field("din").connect(rs2_rd_data_next);
  rs2_rd_dff.field("clk").connect(clk);
  rs2_rd_dff_q.connect(rs2_rd_dff.field("q"));
  rs2_rd_dff.field("se").connect(se);
  rs2_rd_dff.field("si").connect(rs2_rd_dff_si);

  const write_data_dff = m.instance("write_data_dff", dff_s_61Module, { SIZE: 64 });
  write_data_dff.field("din").connect(rs2_rd_data);
  write_data_dff.field("clk").connect(clk);
  write_data_dff_q.connect(write_data_dff.field("q"));
  write_data_dff.field("se").connect(se);
  write_data_dff.field("si").connect(write_data_dff_si);

  const rs1_mux = m.instance("rs1_mux", dp_mux2es_59Module, { SIZE: 64 });
  rs1_mux_dout.connect(rs1_mux.field("dout"));
  rs1_mux.field("in0").connect(rs1_data);
  rs1_mux.field("in1").connect(new_frf_data);
  rs1_mux.field("sel").connect(ctl_dp_new_rs1);

  const rs1_dff = m.instance("rs1_dff", dff_s_61Module, { SIZE: 64 });
  rs1_dff.field("din").connect(rs1_data_next);
  rs1_dff.field("clk").connect(clk);
  rs1_dff_q.connect(rs1_dff.field("q"));
  rs1_dff.field("se").connect(se);
  rs1_dff.field("si").connect(rs1_dff_si);

  const fsr0_mux = m.instance("fsr0_mux", mux3ds_215Module, { SIZE: 28 });
  fsr0_mux_dout.connect(fsr0_mux.field("dout"));
  fsr0_mux.field("in0").connect(t0_fsr);
  fsr0_mux.field("in1").connect(t0_ldfsr_data);
  fsr0_mux.field("in2").connect(t0_fpufsr_data);
  fsr0_mux.field("sel0").connect(fsr0_mux_sel0);
  fsr0_mux.field("sel1").connect(fsr0_mux_sel1);
  fsr0_mux.field("sel2").connect(fsr0_mux_sel2);

  const fsr1_mux = m.instance("fsr1_mux", mux3ds_215Module, { SIZE: 28 });
  fsr1_mux_dout.connect(fsr1_mux.field("dout"));
  fsr1_mux.field("in0").connect(t1_fsr);
  fsr1_mux.field("in1").connect(t1_ldfsr_data);
  fsr1_mux.field("in2").connect(t1_fpufsr_data);
  fsr1_mux.field("sel0").connect(fsr1_mux_sel0);
  fsr1_mux.field("sel1").connect(fsr1_mux_sel1);
  fsr1_mux.field("sel2").connect(fsr1_mux_sel2);

  const fsr2_mux = m.instance("fsr2_mux", mux3ds_215Module, { SIZE: 28 });
  fsr2_mux_dout.connect(fsr2_mux.field("dout"));
  fsr2_mux.field("in0").connect(t2_fsr);
  fsr2_mux.field("in1").connect(t2_ldfsr_data);
  fsr2_mux.field("in2").connect(t2_fpufsr_data);
  fsr2_mux.field("sel0").connect(fsr2_mux_sel0);
  fsr2_mux.field("sel1").connect(fsr2_mux_sel1);
  fsr2_mux.field("sel2").connect(fsr2_mux_sel2);

  const fsr3_mux = m.instance("fsr3_mux", mux3ds_215Module, { SIZE: 28 });
  fsr3_mux_dout.connect(fsr3_mux.field("dout"));
  fsr3_mux.field("in0").connect(t3_fsr);
  fsr3_mux.field("in1").connect(t3_ldfsr_data);
  fsr3_mux.field("in2").connect(t3_fpufsr_data);
  fsr3_mux.field("sel0").connect(fsr3_mux_sel0);
  fsr3_mux.field("sel1").connect(fsr3_mux_sel1);
  fsr3_mux.field("sel2").connect(fsr3_mux_sel2);

  const fsr0_reg = m.instance("fsr0_reg", dffr_s_216Module, { SIZE: 28 });
  fsr0_reg.field("din").connect(t0_fsr_nxt);
  fsr0_reg.field("clk").connect(clk);
  fsr0_reg.field("rst").connect(reset);
  fsr0_reg_q.connect(fsr0_reg.field("q"));
  fsr0_reg.field("se").connect(se);
  fsr0_reg.field("si").connect(fsr0_reg_si);

  const fsr1_reg = m.instance("fsr1_reg", dffr_s_216Module, { SIZE: 28 });
  fsr1_reg.field("din").connect(t1_fsr_nxt);
  fsr1_reg.field("clk").connect(clk);
  fsr1_reg.field("rst").connect(reset);
  fsr1_reg_q.connect(fsr1_reg.field("q"));
  fsr1_reg.field("se").connect(se);
  fsr1_reg.field("si").connect(fsr1_reg_si);

  const fsr2_reg = m.instance("fsr2_reg", dffr_s_216Module, { SIZE: 28 });
  fsr2_reg.field("din").connect(t2_fsr_nxt);
  fsr2_reg.field("clk").connect(clk);
  fsr2_reg.field("rst").connect(reset);
  fsr2_reg_q.connect(fsr2_reg.field("q"));
  fsr2_reg.field("se").connect(se);
  fsr2_reg.field("si").connect(fsr2_reg_si);

  const fsr3_reg = m.instance("fsr3_reg", dffr_s_216Module, { SIZE: 28 });
  fsr3_reg.field("din").connect(t3_fsr_nxt);
  fsr3_reg.field("clk").connect(clk);
  fsr3_reg.field("rst").connect(reset);
  fsr3_reg_q.connect(fsr3_reg.field("q"));
  fsr3_reg.field("se").connect(se);
  fsr3_reg.field("si").connect(fsr3_reg_si);

  const curr_fsr_mux = m.instance("curr_fsr_mux", mux4ds_217Module, { SIZE: 28 });
  curr_fsr_mux_dout.connect(curr_fsr_mux.field("dout"));
  curr_fsr_mux.field("in0").connect(t0_fsr);
  curr_fsr_mux.field("in1").connect(t1_fsr);
  curr_fsr_mux.field("in2").connect(t2_fsr);
  curr_fsr_mux.field("in3").connect(t3_fsr);
  curr_fsr_mux.field("sel0").connect(curr_fsr_mux_sel0);
  curr_fsr_mux.field("sel1").connect(curr_fsr_mux_sel1);
  curr_fsr_mux.field("sel2").connect(curr_fsr_mux_sel2);
  curr_fsr_mux.field("sel3").connect(curr_fsr_mux_sel3);

  const ecc_mux = m.instance("ecc_mux", dp_mux2es_59Module, { SIZE: 64 });
  ecc_mux_dout.connect(ecc_mux.field("dout"));
  ecc_mux.field("in0").connect(rs2_rd_data);
  ecc_mux.field("in1").connect(ecc_mux_in1);
  ecc_mux.field("sel").connect(ctl_dp_ecc_sel_frf);

  const ecccor_low = m.instance("ecccor_low", zzecc_sctag_ecc39Module);
  ecccor_low_dout.connect(ecccor_low.field("dout"));
  ecccor_low_cflag.connect(ecccor_low.field("cflag"));
  ecccor_low_pflag.connect(ecccor_low.field("pflag"));
  ecccor_low.field("parity").connect(synd_in_low);
  ecccor_low.field("din").connect(ecccor_low_din);

  const ecccor_high = m.instance("ecccor_high", zzecc_sctag_ecc39Module);
  ecccor_high_dout.connect(ecccor_high.field("dout"));
  ecccor_high_cflag.connect(ecccor_high.field("cflag"));
  ecccor_high_pflag.connect(ecccor_high.field("pflag"));
  ecccor_high.field("parity").connect(synd_in_h);
  ecccor_high.field("din").connect(ecccor_high_din);

  const ecc_corr_data = m.instance("ecc_corr_data", dff_s_61Module, { SIZE: 64 });
  ecc_corr_data.field("din").connect(corr_data_next);
  ecc_corr_data.field("clk").connect(clk);
  ecc_corr_data_q.connect(ecc_corr_data.field("q"));
  ecc_corr_data.field("se").connect(se);
  ecc_corr_data.field("si").connect(ecc_corr_data_si);

  const gsr0_reg = m.instance("gsr0_reg", dffr_s_218Module, { SIZE: 37 });
  gsr0_reg.field("din").connect(t0_gsr_nxt);
  gsr0_reg.field("clk").connect(clk);
  gsr0_reg.field("rst").connect(reset);
  gsr0_reg_q.connect(gsr0_reg.field("q"));
  gsr0_reg.field("se").connect(se);
  gsr0_reg.field("si").connect(gsr0_reg_si);

  const gsr1_reg = m.instance("gsr1_reg", dffr_s_218Module, { SIZE: 37 });
  gsr1_reg.field("din").connect(t1_gsr_nxt);
  gsr1_reg.field("clk").connect(clk);
  gsr1_reg.field("rst").connect(reset);
  gsr1_reg_q.connect(gsr1_reg.field("q"));
  gsr1_reg.field("se").connect(se);
  gsr1_reg.field("si").connect(gsr1_reg_si);

  const gsr2_reg = m.instance("gsr2_reg", dffr_s_218Module, { SIZE: 37 });
  gsr2_reg.field("din").connect(t2_gsr_nxt);
  gsr2_reg.field("clk").connect(clk);
  gsr2_reg.field("rst").connect(reset);
  gsr2_reg_q.connect(gsr2_reg.field("q"));
  gsr2_reg.field("se").connect(se);
  gsr2_reg.field("si").connect(gsr2_reg_si);

  const gsr3_reg = m.instance("gsr3_reg", dffr_s_218Module, { SIZE: 37 });
  gsr3_reg.field("din").connect(t3_gsr_nxt);
  gsr3_reg.field("clk").connect(clk);
  gsr3_reg.field("rst").connect(reset);
  gsr3_reg_q.connect(gsr3_reg.field("q"));
  gsr3_reg.field("se").connect(se);
  gsr3_reg.field("si").connect(gsr3_reg_si);

  const gsr0_mux = m.instance("gsr0_mux", dp_mux2es_219Module, { SIZE: 37 });
  gsr0_mux_dout.connect(gsr0_mux.field("dout"));
  gsr0_mux.field("in0").connect(t0_gsr);
  gsr0_mux.field("in1").connect(ctl_dp_wsr_data_w2);
  gsr0_mux.field("sel").connect(gsr0_mux_sel);

  const gsr1_mux = m.instance("gsr1_mux", dp_mux2es_219Module, { SIZE: 37 });
  gsr1_mux_dout.connect(gsr1_mux.field("dout"));
  gsr1_mux.field("in0").connect(t1_gsr);
  gsr1_mux.field("in1").connect(ctl_dp_wsr_data_w2);
  gsr1_mux.field("sel").connect(gsr1_mux_sel);

  const gsr2_mux = m.instance("gsr2_mux", dp_mux2es_219Module, { SIZE: 37 });
  gsr2_mux_dout.connect(gsr2_mux.field("dout"));
  gsr2_mux.field("in0").connect(t2_gsr);
  gsr2_mux.field("in1").connect(ctl_dp_wsr_data_w2);
  gsr2_mux.field("sel").connect(gsr2_mux_sel);

  const gsr3_mux = m.instance("gsr3_mux", dp_mux2es_219Module, { SIZE: 37 });
  gsr3_mux_dout.connect(gsr3_mux.field("dout"));
  gsr3_mux.field("in0").connect(t3_gsr);
  gsr3_mux.field("in1").connect(ctl_dp_wsr_data_w2);
  gsr3_mux.field("sel").connect(gsr3_mux_sel);

  const curr_gsr_mux = m.instance("curr_gsr_mux", mux4ds_220Module, { SIZE: 37 });
  curr_gsr_mux_dout.connect(curr_gsr_mux.field("dout"));
  curr_gsr_mux.field("in0").connect(t0_gsr);
  curr_gsr_mux.field("in1").connect(t1_gsr);
  curr_gsr_mux.field("in2").connect(t2_gsr);
  curr_gsr_mux.field("in3").connect(t3_gsr);
  curr_gsr_mux.field("sel0").connect(curr_gsr_mux_sel0);
  curr_gsr_mux.field("sel1").connect(curr_gsr_mux_sel1);
  curr_gsr_mux.field("sel2").connect(curr_gsr_mux_sel2);
  curr_gsr_mux.field("sel3").connect(curr_gsr_mux_sel3);

  m.at(source, 178, () => reset.connect(ctl_dp_rst_l.not()));
  m.at(source, 179, () => clk.connect(rclk));
  m.at(source, 190, () => dp_ctl_ld_fcc.connect(m.cat(lsu_ffu_ld_data_d1.bits(37, 32), lsu_ffu_ld_data_d1.bits(11, 10))));
  const dp_ctl_rs2_sign_part = ctl_dp_zero_low32_frf.not();
  const dp_ctl_rs2_sign_part_1 = shifted_frf_data.bits(31);
  m.at(source, 247, () => dp_ctl_rs2_sign.connect(m.cat(shifted_frf_data.bits(63), dp_ctl_rs2_sign_part_1.and(dp_ctl_rs2_sign_part))));
  const rs2_data_changed_part = m.cat(...Array(31).fill(dp_ctl_rs2_sign_part));
  const rs2_data_changed_part_1 = shifted_frf_data.bits(30, 0);
  m.at(source, 249, () => rs2_data_changed.connect(m.cat(
    ctl_dp_sign.bits(1), shifted_frf_data.bits(62, 32), ctl_dp_sign.bits(0),
    rs2_data_changed_part_1.and(rs2_data_changed_part)
  )));
  m.at(source, 270, () => dp_vis_rs2_data.connect(rs2_rd_data));
  m.at(source, 287, () => dp_vis_rs1_data.connect(rs1_data));
  const t0_ldfsr_data_part = lsu_ffu_ld_data_d1.bits(11, 0);
  const t0_ldfsr_data_part_1 = lsu_ffu_ld_data_d1.bits(27, 23);
  const t0_ldfsr_data_part_2 = lsu_ffu_ld_data_d1.bits(31, 30);
  const t0_ldfsr_data_part_3 = ctl_dp_fcc_w2.bits(7, 2);
  m.at(source, 295, () => t0_ldfsr_data.connect(m.cat(
    t0_ldfsr_data_part_3, t0_ldfsr_data_part_2, t0_ldfsr_data_part_1, t0_fsr.bits(14, 12),
    t0_ldfsr_data_part
  )));
  const t0_fpufsr_data_part = ctl_dp_fcc_w2.bits(1, 0);
  m.at(source, 304, () => t0_fpufsr_data.connect(m.cat(
    t0_ldfsr_data_part_3, t0_fsr.bits(21, 20), t0_fsr.bits(19, 15), ctl_dp_ftt_w2,
    t0_fpufsr_data_part, ctl_dp_exc_w2
  )));
  m.at(source, 311, () => t1_ldfsr_data.connect(m.cat(
    t0_ldfsr_data_part_3, t0_ldfsr_data_part_2, t0_ldfsr_data_part_1, t1_fsr.bits(14, 12),
    t0_ldfsr_data_part
  )));
  m.at(source, 320, () => t1_fpufsr_data.connect(m.cat(
    t0_ldfsr_data_part_3, t1_fsr.bits(21, 20), t1_fsr.bits(19, 15), ctl_dp_ftt_w2,
    t0_fpufsr_data_part, ctl_dp_exc_w2
  )));
  m.at(source, 327, () => t2_ldfsr_data.connect(m.cat(
    t0_ldfsr_data_part_3, t0_ldfsr_data_part_2, t0_ldfsr_data_part_1, t2_fsr.bits(14, 12),
    t0_ldfsr_data_part
  )));
  m.at(source, 336, () => t2_fpufsr_data.connect(m.cat(
    t0_ldfsr_data_part_3, t2_fsr.bits(21, 20), t2_fsr.bits(19, 15), ctl_dp_ftt_w2,
    t0_fpufsr_data_part, ctl_dp_exc_w2
  )));
  m.at(source, 343, () => t3_ldfsr_data.connect(m.cat(
    t0_ldfsr_data_part_3, t0_ldfsr_data_part_2, t0_ldfsr_data_part_1, t3_fsr.bits(14, 12),
    t0_ldfsr_data_part
  )));
  m.at(source, 352, () => t3_fpufsr_data.connect(m.cat(
    t0_ldfsr_data_part_3, t3_fsr.bits(21, 20), t3_fsr.bits(19, 15), ctl_dp_ftt_w2,
    t0_fpufsr_data_part, ctl_dp_exc_w2
  )));
  m.at(source, 438, () => dp_ctl_fsr_fcc.connect(m.cat(current_fsr.bits(27, 22), current_fsr.bits(11, 10))));
  m.at(source, 439, () => dp_ctl_fsr_rnd.connect(current_fsr.bits(21, 20)));
  m.at(source, 440, () => dp_ctl_fsr_tem.connect(current_fsr.bits(19, 15)));
  m.at(source, 441, () => dp_ctl_fsr_aexc.connect(current_fsr.bits(9, 5)));
  m.at(source, 442, () => dp_ctl_fsr_cexc.connect(current_fsr.bits(4, 0)));
  const synd_in_low_part = m.cat(...Array(7).fill(ctl_dp_ecc_sel_frf));
  m.at(source, 452, () => synd_in_low.connect(synd_in_low_part.and(frf_dp_data.bits(38, 32))));
  m.at(source, 453, () => synd_in_h.connect(synd_in_low_part.and(frf_dp_data.bits(77, 71))));
  m.at(source, 535, () => dp_ctl_gsr_scale_e.connect(gsr_e.bits(4, 0)));
  m.at(source, 536, () => dp_ctl_gsr_mask_e.connect(gsr_e.bits(36, 5)));
  m.at(source, 182, () => fpu_ffu_data.connect(cpx_reg_q));
  cpx_reg_si.connect(m.lit(0, 64));
  m.at(source, 188, () => lsu_ffu_ld_data_d1.connect(lsu_data_dff_q));
  lsu_data_dff_si.connect(m.lit(0, 64));
  m.at(source, 206, () => shifted_frf_data.connect(frf_input_mux_dout));
  frf_input_mux_in1.connect(m.cat(m.lit(0, 32), frf_data_in_63_32));
  frf_input_mux_in2.connect(m.cat(frf_data_in_31_0, m.lit(0, 32)));
  m.at(source, 216, () => lsu_fpu_data.connect(lsu_fpu_input_mux_dout));
  lsu_fpu_input_mux_in1.connect(m.cat(lsu_ffu_ld_data_d1.bits(31, 0), m.lit(0, 32)));
  lsu_fpu_input_mux_in3.connect(m.cat(m.lit(0, 32), fpu_ffu_data.bits(63, 32)));
  m.at(source, 227, () => dp_frf_data.connect(frf_out_buf_dout));
  m.at(source, 234, () => ffu_lsu_data.connect(output_mux_dout));
  output_mux_in3.connect(m.cat(
    m.lit(0, 26), current_fsr.bits(27, 20), m.lit(0, 2), current_fsr.bits(19, 15),
    m.lit(0, 6), current_fsr.bits(14, 12), m.lit(0, 2), current_fsr.bits(11, 0)
  ));
  m.at(source, 252, () => local_rd_data.connect(local_rd_mux_dout));
  m.at(source, 257, () => rs2_rd_data_next.connect(rs2_rd_mux_dout));
  m.at(source, 268, () => rs2_rd_data.connect(rs2_rd_dff_q));
  rs2_rd_dff_si.connect(m.lit(0, 64));
  m.at(source, 272, () => write_data.connect(write_data_dff_q));
  write_data_dff_si.connect(m.lit(0, 64));
  m.at(source, 279, () => rs1_data_next.connect(rs1_mux_dout));
  m.at(source, 285, () => rs1_data.connect(rs1_dff_q));
  rs1_dff_si.connect(m.lit(0, 64));
  m.at(source, 378, () => t0_fsr_nxt.connect(fsr0_mux_dout));
  fsr0_mux_sel0.connect(ctl_dp_fsr_sel_old.bits(0));
  fsr0_mux_sel1.connect(ctl_dp_fsr_sel_ld.bits(0));
  fsr0_mux_sel2.connect(ctl_dp_fsr_sel_fpu.bits(0));
  m.at(source, 385, () => t1_fsr_nxt.connect(fsr1_mux_dout));
  fsr1_mux_sel0.connect(ctl_dp_fsr_sel_old.bits(1));
  fsr1_mux_sel1.connect(ctl_dp_fsr_sel_ld.bits(1));
  fsr1_mux_sel2.connect(ctl_dp_fsr_sel_fpu.bits(1));
  m.at(source, 392, () => t2_fsr_nxt.connect(fsr2_mux_dout));
  fsr2_mux_sel0.connect(ctl_dp_fsr_sel_old.bits(2));
  fsr2_mux_sel1.connect(ctl_dp_fsr_sel_ld.bits(2));
  fsr2_mux_sel2.connect(ctl_dp_fsr_sel_fpu.bits(2));
  m.at(source, 399, () => t3_fsr_nxt.connect(fsr3_mux_dout));
  fsr3_mux_sel0.connect(ctl_dp_fsr_sel_old.bits(3));
  fsr3_mux_sel1.connect(ctl_dp_fsr_sel_ld.bits(3));
  fsr3_mux_sel2.connect(ctl_dp_fsr_sel_fpu.bits(3));
  m.at(source, 410, () => t0_fsr.connect(fsr0_reg_q));
  fsr0_reg_si.connect(m.lit(0, 28));
  m.at(source, 414, () => t1_fsr.connect(fsr1_reg_q));
  fsr1_reg_si.connect(m.lit(0, 28));
  m.at(source, 418, () => t2_fsr.connect(fsr2_reg_q));
  fsr2_reg_si.connect(m.lit(0, 28));
  m.at(source, 422, () => t3_fsr.connect(fsr3_reg_q));
  fsr3_reg_si.connect(m.lit(0, 28));
  m.at(source, 427, () => current_fsr.connect(curr_fsr_mux_dout));
  curr_fsr_mux_sel0.connect(ctl_dp_fp_thr.bits(0));
  curr_fsr_mux_sel1.connect(ctl_dp_fp_thr.bits(1));
  curr_fsr_mux_sel2.connect(ctl_dp_fp_thr.bits(2));
  curr_fsr_mux_sel3.connect(ctl_dp_fp_thr.bits(3));
  m.at(source, 447, () => ecc_data_in.connect(ecc_mux_dout));
  ecc_mux_in1.connect(m.cat(frf_dp_data.bits(70, 39), frf_dp_data.bits(31, 0)));
  ecccor_low_din.connect(ecc_data_in.bits(31, 0));
  ecccor_high_din.connect(ecc_data_in.bits(63, 32));
  m.at(source, 468, () => corr_data.connect(ecc_corr_data_q));
  ecc_corr_data_si.connect(m.lit(0, 64));
  m.at(source, 489, () => t0_gsr.connect(gsr0_reg_q));
  gsr0_reg_si.connect(m.lit(0, 37));
  m.at(source, 493, () => t1_gsr.connect(gsr1_reg_q));
  gsr1_reg_si.connect(m.lit(0, 37));
  m.at(source, 497, () => t2_gsr.connect(gsr2_reg_q));
  gsr2_reg_si.connect(m.lit(0, 37));
  m.at(source, 501, () => t3_gsr.connect(gsr3_reg_q));
  gsr3_reg_si.connect(m.lit(0, 37));
  m.at(source, 505, () => t0_gsr_nxt.connect(gsr0_mux_dout));
  gsr0_mux_sel.connect(ctl_dp_gsr_wsr_w2.bits(0));
  m.at(source, 509, () => t1_gsr_nxt.connect(gsr1_mux_dout));
  gsr1_mux_sel.connect(ctl_dp_gsr_wsr_w2.bits(1));
  m.at(source, 513, () => t2_gsr_nxt.connect(gsr2_mux_dout));
  gsr2_mux_sel.connect(ctl_dp_gsr_wsr_w2.bits(2));
  m.at(source, 517, () => t3_gsr_nxt.connect(gsr3_mux_dout));
  gsr3_mux_sel.connect(ctl_dp_gsr_wsr_w2.bits(3));
  m.at(source, 524, () => gsr_e.connect(curr_gsr_mux_dout));
  curr_gsr_mux_sel0.connect(ctl_dp_thr_e.bits(0));
  curr_gsr_mux_sel1.connect(ctl_dp_thr_e.bits(1));
  curr_gsr_mux_sel2.connect(ctl_dp_thr_e.bits(2));
  curr_gsr_mux_sel3.connect(ctl_dp_thr_e.bits(3));
  frf_data_in_31_0.connect(frf_dp_data.bits(31, 0));
  frf_data_in_63_32.connect(frf_dp_data.bits(70, 39));
  m.at(source, 205, () => frf_data_in.connect(m.cat(frf_data_in_63_32, frf_data_in_31_0)));
  new_frf_data_31_0.connect(shifted_frf_data.bits(31, 0).and(m.cat(...Array(32).fill(dp_ctl_rs2_sign_part))));
  new_frf_data_63_32.connect(shifted_frf_data.bits(63, 32));
  m.at(source, 214, () => new_frf_data.connect(m.cat(new_frf_data_63_32, new_frf_data_31_0)));
  m.at(source, 463, () => corr_data_next.connect(m.cat(ecccor_high_dout, ecccor_low_dout)));
  m.at(source, 458, () => dp_ctl_synd_out_low.connect(m.cat(ecccor_low_pflag, ecccor_low_cflag)));
  m.at(source, 464, () => dp_ctl_synd_out_high.connect(m.cat(ecccor_high_pflag, ecccor_high_cflag)));
  so.connect(m.lit(0, 1));
}));
