// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_ifu_imd.v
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
// T1-CPU/ifu/sparc_ifu_imd.v:30 (fixed configuration)
import { defineModule } from '@circt/circt';
import dff_s_16Module from './dff_s_16.mjs';
import dff_sModule from './dff_s.mjs';
import dp_mux4dsModule from './dp_mux4ds.mjs';
import dp_mux2esModule from './dp_mux2es.mjs';
import dff_s_17Module from './dff_s_17.mjs';
import dp_mux2es_18Module from './dp_mux2es_18.mjs';

const source = "T1-CPU/ifu/sparc_ifu_imd.v";
export default defineModule("sparc_ifu_imd", m => m.at(source, 30, () => {
  const ifu_exu_imm_data_d = m.output("ifu_exu_imm_data_d", 32);
  const dtu_inst_d = m.output("dtu_inst_d", 32);
  const ifu_exu_rd_d = m.output("ifu_exu_rd_d", 5);
  const ifu_lsu_rd_e = m.output("ifu_lsu_rd_e", 5);
  const ifu_lsu_imm_asi_d = m.output("ifu_lsu_imm_asi_d", 8);
  const ifu_tlu_imm_asi_d = m.output("ifu_tlu_imm_asi_d", 9);
  const ifu_lsu_imm_asi_vld_d = m.output("ifu_lsu_imm_asi_vld_d", 1);
  const ifu_tlu_sraddr_d = m.output("ifu_tlu_sraddr_d", 7);
  const ifu_tlu_sraddr_d_v2 = m.output("ifu_tlu_sraddr_d_v2", 7);
  const imd_dcl_brcond_d = m.output("imd_dcl_brcond_d", 4);
  const imd_dcl_mvcond_d = m.output("imd_dcl_mvcond_d", 8);
  const imd_dcl_abit_d = m.output("imd_dcl_abit_d", 1);
  const so = m.output("so", 1);
  const ifu_ffu_frs1_d = m.output("ifu_ffu_frs1_d", 5);
  const ifu_ffu_frs2_d = m.output("ifu_ffu_frs2_d", 5);
  const ifu_ffu_frd_d = m.output("ifu_ffu_frd_d", 5);
  const ifu_ffu_fpopcode_d = m.output("ifu_ffu_fpopcode_d", 9);
  const ifu_ffu_fcc_num_d = m.output("ifu_ffu_fcc_num_d", 2);
  const rclk = m.input("rclk", 1);
  const se = m.input("se", 1);
  const si = m.input("si", 1);
  const fdp_dtu_inst_s = m.input("fdp_dtu_inst_s", 32);
  const fcl_imd_oddwin_d = m.input("fcl_imd_oddwin_d", 1);
  const dcl_imd_immdata_sel_simm13_d_l = m.input("dcl_imd_immdata_sel_simm13_d_l", 1);
  const dcl_imd_immdata_sel_movcc_d_l = m.input("dcl_imd_immdata_sel_movcc_d_l", 1);
  const dcl_imd_immdata_sel_sethi_d_l = m.input("dcl_imd_immdata_sel_sethi_d_l", 1);
  const dcl_imd_immdata_sel_movr_d_l = m.input("dcl_imd_immdata_sel_movr_d_l", 1);
  const dcl_imd_broff_sel_call_d_l = m.input("dcl_imd_broff_sel_call_d_l", 1);
  const dcl_imd_broff_sel_br_d_l = m.input("dcl_imd_broff_sel_br_d_l", 1);
  const dcl_imd_broff_sel_bcc_d_l = m.input("dcl_imd_broff_sel_bcc_d_l", 1);
  const dcl_imd_broff_sel_bpcc_d_l = m.input("dcl_imd_broff_sel_bpcc_d_l", 1);
  const dcl_imd_immbr_sel_br_d = m.input("dcl_imd_immbr_sel_br_d", 1);
  const dcl_imd_call_inst_d = m.input("dcl_imd_call_inst_d", 1);

  const sraddr5 = m.wire("sraddr5", 5);
  const imm_data_d = m.wire("imm_data_d", 32);
  const simm13 = m.wire("simm13", 32);
  const simm11 = m.wire("simm11", 32);
  const simm10 = m.wire("simm10", 32);
  const imm22 = m.wire("imm22", 32);
  const dbr16 = m.wire("dbr16", 32);
  const dbcc22_nopred = m.wire("dbcc22_nopred", 32);
  const dbcc19_pred = m.wire("dbcc19_pred", 32);
  const dcall = m.wire("dcall", 32);
  const broffset_d = m.wire("broffset_d", 32);
  const clk = m.wire("clk", 1);
  const ifu_lsu_imm_asi_vld_f = m.wire("ifu_lsu_imm_asi_vld_f", 1);
  const inst_d_reg_si = m.wire("inst_d_reg_si", 32);
  const ifu_lsu_imm_asi_inst_din = m.wire("ifu_lsu_imm_asi_inst_din", 1);
  const ifu_lsu_imm_asi_inst_si = m.wire("ifu_lsu_imm_asi_inst_si", 1);
  const broffset_mux_dout = m.wire("broffset_mux_dout", 32);
  const immbr_mux_dout = m.wire("immbr_mux_dout", 32);
  const rde_ff_q = m.wire("rde_ff_q", 5);
  const rde_ff_si = m.wire("rde_ff_si", 5);
  const sraddr_mux_dout = m.wire("sraddr_mux_dout", 5);
  const sraddr_mux_in0 = m.wire("sraddr_mux_in0", 5);
  const sraddr_mux_in1 = m.wire("sraddr_mux_in1", 5);
  const sraddr_mux_sel = m.wire("sraddr_mux_sel", 1);
  const ifu_exu_rd_d_3_0 = m.wire("ifu_exu_rd_d_3_0", 4);
  const ifu_exu_rd_d_4_4 = m.wire("ifu_exu_rd_d_4_4", 1);

  const inst_d_reg = m.instance("inst_d_reg", dff_s_16Module, { SIZE: 32 });
  inst_d_reg.field("din").connect(fdp_dtu_inst_s);
  inst_d_reg.field("clk").connect(clk);
  dtu_inst_d.connect(inst_d_reg.field("q"));
  inst_d_reg.field("se").connect(se);
  inst_d_reg.field("si").connect(inst_d_reg_si);

  const ifu_lsu_imm_asi_inst = m.instance("ifu_lsu_imm_asi_inst", dff_sModule, { SIZE: 1 });
  ifu_lsu_imm_asi_inst.field("din").connect(ifu_lsu_imm_asi_inst_din);
  ifu_lsu_imm_asi_inst.field("clk").connect(clk);
  ifu_lsu_imm_asi_vld_f.connect(ifu_lsu_imm_asi_inst.field("q"));
  ifu_lsu_imm_asi_inst.field("se").connect(se);
  ifu_lsu_imm_asi_inst.field("si").connect(ifu_lsu_imm_asi_inst_si);

  const immdata_mux = m.instance("immdata_mux", dp_mux4dsModule, { SIZE: 32 });
  imm_data_d.connect(immdata_mux.field("dout"));
  immdata_mux.field("in0").connect(simm13);
  immdata_mux.field("in1").connect(simm11);
  immdata_mux.field("in2").connect(simm10);
  immdata_mux.field("in3").connect(imm22);
  immdata_mux.field("sel0_l").connect(dcl_imd_immdata_sel_simm13_d_l);
  immdata_mux.field("sel1_l").connect(dcl_imd_immdata_sel_movcc_d_l);
  immdata_mux.field("sel2_l").connect(dcl_imd_immdata_sel_movr_d_l);
  immdata_mux.field("sel3_l").connect(dcl_imd_immdata_sel_sethi_d_l);

  const broffset_mux = m.instance("broffset_mux", dp_mux4dsModule, { SIZE: 32 });
  broffset_mux_dout.connect(broffset_mux.field("dout"));
  broffset_mux.field("in0").connect(dcall);
  broffset_mux.field("in1").connect(dbr16);
  broffset_mux.field("in2").connect(dbcc22_nopred);
  broffset_mux.field("in3").connect(dbcc19_pred);
  broffset_mux.field("sel0_l").connect(dcl_imd_broff_sel_call_d_l);
  broffset_mux.field("sel1_l").connect(dcl_imd_broff_sel_br_d_l);
  broffset_mux.field("sel2_l").connect(dcl_imd_broff_sel_bcc_d_l);
  broffset_mux.field("sel3_l").connect(dcl_imd_broff_sel_bpcc_d_l);

  const immbr_mux = m.instance("immbr_mux", dp_mux2esModule, { SIZE: 32 });
  immbr_mux_dout.connect(immbr_mux.field("dout"));
  immbr_mux.field("in0").connect(imm_data_d);
  immbr_mux.field("in1").connect(broffset_d);
  immbr_mux.field("sel").connect(dcl_imd_immbr_sel_br_d);

  const rde_ff = m.instance("rde_ff", dff_s_17Module, { SIZE: 5 });
  rde_ff.field("din").connect(ifu_exu_rd_d);
  rde_ff.field("clk").connect(clk);
  rde_ff_q.connect(rde_ff.field("q"));
  rde_ff.field("se").connect(se);
  rde_ff.field("si").connect(rde_ff_si);

  const sraddr_mux = m.instance("sraddr_mux", dp_mux2es_18Module, { SIZE: 5 });
  sraddr_mux_dout.connect(sraddr_mux.field("dout"));
  sraddr_mux.field("in0").connect(sraddr_mux_in0);
  sraddr_mux.field("in1").connect(sraddr_mux_in1);
  sraddr_mux.field("sel").connect(sraddr_mux_sel);

  m.at(source, 117, () => clk.connect(rclk));
  m.at(source, 153, () => imd_dcl_abit_d.connect(dtu_inst_d.bits(29)));
  m.at(source, 164, () => simm13.connect(m.cat(m.cat(...Array(19).fill(dtu_inst_d.bits(12))), dtu_inst_d.bits(12, 0))));
  m.at(source, 165, () => simm11.connect(m.cat(m.cat(...Array(21).fill(dtu_inst_d.bits(10))), dtu_inst_d.bits(10, 0))));
  m.at(source, 166, () => simm10.connect(m.cat(m.cat(...Array(22).fill(dtu_inst_d.bits(9))), dtu_inst_d.bits(9, 0))));
  const imm22_part = dtu_inst_d.bits(21, 0);
  m.at(source, 167, () => imm22.connect(m.cat(imm22_part, m.lit(0, 10))));
  const dbr16_part = dtu_inst_d.bits(21);
  m.at(source, 181, () => dbr16.connect(m.cat(
    m.cat(...Array(14).fill(dbr16_part)), dtu_inst_d.bits(21, 20), dtu_inst_d.bits(13, 0),
    m.lit(0, 2)
  )));
  m.at(source, 183, () => dbcc22_nopred.connect(m.cat(m.cat(...Array(8).fill(dbr16_part)), imm22_part, m.lit(0, 2))));
  m.at(source, 184, () => dbcc19_pred.connect(m.cat(m.cat(...Array(11).fill(dtu_inst_d.bits(18))), dtu_inst_d.bits(18, 0), m.lit(0, 2))));
  m.at(source, 185, () => dcall.connect(m.cat(dtu_inst_d.bits(29, 0), m.lit(0, 2))));
  m.at(source, 203, () => imd_dcl_brcond_d.connect(dtu_inst_d.bits(28, 25)));
  m.at(source, 204, () => imd_dcl_mvcond_d.connect(dtu_inst_d.bits(17, 10)));
  const ifu_tlu_sraddr_d_part = dtu_inst_d.bits(19);
  m.at(source, 222, () => ifu_tlu_sraddr_d.connect(m.cat(ifu_tlu_sraddr_d_part, dtu_inst_d.bits(20).and(ifu_tlu_sraddr_d_part.not()), sraddr5)));
  m.at(source, 225, () => ifu_tlu_sraddr_d_v2.connect(ifu_tlu_sraddr_d));
  m.at(source, 231, () => ifu_lsu_imm_asi_d.connect(dtu_inst_d.bits(12, 5)));
  m.at(source, 232, () => ifu_tlu_imm_asi_d.connect(dtu_inst_d.bits(13, 5)));
  m.at(source, 234, () => ifu_lsu_imm_asi_vld_d.connect(ifu_lsu_imm_asi_vld_f.not()));
  m.at(source, 237, () => ifu_ffu_frd_d.connect(dtu_inst_d.bits(29, 25)));
  m.at(source, 238, () => ifu_ffu_fcc_num_d.connect(dtu_inst_d.bits(26, 25)));
  m.at(source, 239, () => ifu_ffu_frs1_d.connect(dtu_inst_d.bits(18, 14)));
  m.at(source, 240, () => ifu_ffu_fpopcode_d.connect(dtu_inst_d.bits(13, 5)));
  m.at(source, 241, () => ifu_ffu_frs2_d.connect(dtu_inst_d.bits(4, 0)));
  inst_d_reg_si.connect(m.lit(0, 32));
  ifu_lsu_imm_asi_inst_din.connect(fdp_dtu_inst_s.bits(13));
  ifu_lsu_imm_asi_inst_si.connect(m.lit(0, 1));
  m.at(source, 187, () => broffset_d.connect(broffset_mux_dout));
  m.at(source, 197, () => ifu_exu_imm_data_d.connect(immbr_mux_dout));
  m.at(source, 213, () => ifu_lsu_rd_e.connect(rde_ff_q));
  rde_ff_si.connect(m.lit(0, 5));
  m.at(source, 217, () => sraddr5.connect(sraddr_mux_dout));
  sraddr_mux_in0.connect(dtu_inst_d.bits(18, 14));
  sraddr_mux_in1.connect(dtu_inst_d.bits(29, 25));
  sraddr_mux_sel.connect(dtu_inst_d.bits(23));
  ifu_exu_rd_d_3_0.connect(dtu_inst_d.bits(28, 25).or(m.cat(...Array(4).fill(dcl_imd_call_inst_d))));
  const ifu_exu_rd_d_4_4_part = dtu_inst_d.bits(28);
  const ifu_exu_rd_d_4_4_part_1 = ifu_exu_rd_d_4_4_part.or(dcl_imd_call_inst_d).and(fcl_imd_oddwin_d);
  ifu_exu_rd_d_4_4.connect(dtu_inst_d.bits(29).and(dcl_imd_call_inst_d.not()).xor(ifu_exu_rd_d_4_4_part_1));
  m.at(source, 208, () => ifu_exu_rd_d.connect(m.cat(ifu_exu_rd_d_4_4, ifu_exu_rd_d_3_0)));
  so.connect(m.lit(0, 1));
}));
