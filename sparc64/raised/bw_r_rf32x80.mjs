// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: bw_r_rf32x80.v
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
// T1-common/srams/bw_r_rf32x80.v:42 (fixed configuration)
// Specialized for child_instance at T1-common/srams/bw_r_rf32x80.v:114.
import { defineModule } from '@circt/circt';
import dp_mux2es_51Module from './dp_mux2es_51.mjs';
import dff_sModule from './dff_s.mjs';
import dp_mux2es_120Module from './dp_mux2es_120.mjs';
import dff_s_72Module from './dff_s_72.mjs';
import dp_mux2es_121Module from './dp_mux2es_121.mjs';
import dff_s_122Module from './dff_s_122.mjs';

const source = "T1-common/srams/bw_r_rf32x80.v";
export default defineModule("bw_r_rf32x80", m => m.at(source, 42, () => {
  const dout = m.output("dout", 80);
  const so = m.output("so", 1);
  const rd_en = m.input("rd_en", 1);
  const rd_adr = m.input("rd_adr", 5);
  const wr_en = m.input("wr_en", 1);
  const nib_wr_en = m.input("nib_wr_en", 20);
  const wr_adr = m.input("wr_adr", 5);
  const din = m.input("din", 80);
  const si = m.input("si", 1);
  const se = m.input("se", 1);
  const sehold = m.input("sehold", 1);
  const rclk = m.input("rclk", 1);
  const rst_tri_en = m.input("rst_tri_en", 1);
  const reset_l = m.input("reset_l", 1);

  const clk = m.wire("clk", 1);
  const wr_vld = m.wire("wr_vld", 1);
  const wr_vld_d1 = m.wire("wr_vld_d1", 1);
  const local_dout = m.wire("local_dout", 80);
  const write_mask = m.wire("write_mask", 80);
  const write_mask_d1 = m.wire("write_mask_d1", 80);
  const sehold_rd_adr = m.wire("sehold_rd_adr", 5);
  const sehold_rd_en = m.wire("sehold_rd_en", 1);
  const sehold_wr_en = m.wire("sehold_wr_en", 1);
  const sehold_nib_wr_en = m.wire("sehold_nib_wr_en", 20);
  const sehold_wr_adr = m.wire("sehold_wr_adr", 5);
  const sehold_din = m.wire("sehold_din", 80);
  const rd_adr_d1 = m.wire("rd_adr_d1", 5);
  const rd_en_d1 = m.wire("rd_en_d1", 1);
  const wr_en_d1 = m.wire("wr_en_d1", 1);
  const nib_wr_en_d1 = m.wire("nib_wr_en_d1", 20);
  const wr_adr_d1 = m.wire("wr_adr_d1", 5);
  const din_d1 = m.wire("din_d1", 80);
  const temp_tlvl = m.wire("temp_tlvl", 80);
  const temp_tlvl2 = m.wire("temp_tlvl2", 80);
  const tsa_mem_write_en = m.wire("tsa_mem_write_en", 1);
  const tsa_mem_write_data = m.wire("tsa_mem_write_data", 80);
  const mux_sehold_rd_ctrl_dout = m.wire("mux_sehold_rd_ctrl_dout", 1);
  const dff_rd_ctrl_d1_q = m.wire("dff_rd_ctrl_d1_q", 1);
  const dff_rd_ctrl_d1_si = m.wire("dff_rd_ctrl_d1_si", 1);
  const mux_sehold_wr_ctrl_dout = m.wire("mux_sehold_wr_ctrl_dout", 21);
  const mux_sehold_wr_ctrl_in0 = m.wire("mux_sehold_wr_ctrl_in0", 21);
  const mux_sehold_wr_ctrl_in1 = m.wire("mux_sehold_wr_ctrl_in1", 21);
  const dff_wr_ctrl_d1_din = m.wire("dff_wr_ctrl_d1_din", 21);
  const dff_wr_ctrl_d1_q = m.wire("dff_wr_ctrl_d1_q", 21);
  const dff_wr_ctrl_d1_si = m.wire("dff_wr_ctrl_d1_si", 21);
  const mux_sehold_din_dout = m.wire("mux_sehold_din_dout", 80);
  const dff_din_d1_q = m.wire("dff_din_d1_q", 80);
  const dff_din_d1_si = m.wire("dff_din_d1_si", 80);
  const tsa_mem = m.memory("tsa_mem", 80, { depth: 32 });

  const mux_sehold_rd_ctrl = m.instance("mux_sehold_rd_ctrl", dp_mux2es_51Module, { SIZE: 1 });
  mux_sehold_rd_ctrl_dout.connect(mux_sehold_rd_ctrl.field("dout"));
  mux_sehold_rd_ctrl.field("in0").connect(rd_en);
  mux_sehold_rd_ctrl.field("in1").connect(rd_en_d1);
  mux_sehold_rd_ctrl.field("sel").connect(sehold);

  const dff_rd_ctrl_d1 = m.instance("dff_rd_ctrl_d1", dff_sModule, { SIZE: 1 });
  dff_rd_ctrl_d1.field("din").connect(sehold_rd_en);
  dff_rd_ctrl_d1.field("clk").connect(clk);
  dff_rd_ctrl_d1_q.connect(dff_rd_ctrl_d1.field("q"));
  dff_rd_ctrl_d1.field("se").connect(se);
  dff_rd_ctrl_d1.field("si").connect(dff_rd_ctrl_d1_si);

  const mux_sehold_wr_ctrl = m.instance("mux_sehold_wr_ctrl", dp_mux2es_120Module, { SIZE: 21 });
  mux_sehold_wr_ctrl_dout.connect(mux_sehold_wr_ctrl.field("dout"));
  mux_sehold_wr_ctrl.field("in0").connect(mux_sehold_wr_ctrl_in0);
  mux_sehold_wr_ctrl.field("in1").connect(mux_sehold_wr_ctrl_in1);
  mux_sehold_wr_ctrl.field("sel").connect(sehold);

  const dff_wr_ctrl_d1 = m.instance("dff_wr_ctrl_d1", dff_s_72Module, { SIZE: 21 });
  dff_wr_ctrl_d1.field("din").connect(dff_wr_ctrl_d1_din);
  dff_wr_ctrl_d1.field("clk").connect(clk);
  dff_wr_ctrl_d1_q.connect(dff_wr_ctrl_d1.field("q"));
  dff_wr_ctrl_d1.field("se").connect(se);
  dff_wr_ctrl_d1.field("si").connect(dff_wr_ctrl_d1_si);

  const mux_sehold_din = m.instance("mux_sehold_din", dp_mux2es_121Module, { SIZE: 80 });
  mux_sehold_din_dout.connect(mux_sehold_din.field("dout"));
  mux_sehold_din.field("in0").connect(din);
  mux_sehold_din.field("in1").connect(din_d1);
  mux_sehold_din.field("sel").connect(sehold);

  const dff_din_d1 = m.instance("dff_din_d1", dff_s_122Module, { SIZE: 80 });
  dff_din_d1.field("din").connect(sehold_din);
  dff_din_d1.field("clk").connect(clk);
  dff_din_d1_q.connect(dff_din_d1.field("q"));
  dff_din_d1.field("se").connect(se);
  dff_din_d1.field("si").connect(dff_din_d1_si);

  m.at(source, 107, () => clk.connect(rclk));
  const wr_vld_part = rst_tri_en.not();
  m.at(source, 170, () => wr_vld.connect(sehold_wr_en.and(wr_vld_part)));
  m.at(source, 171, () => wr_vld_d1.connect(wr_en_d1.and(wr_vld_part)));
  m.at(source, 189, () => write_mask.connect(m.cat(
    m.cat(...Array(4).fill(sehold_nib_wr_en.bits(19))),
    m.cat(...Array(4).fill(sehold_nib_wr_en.bits(18))),
    m.cat(...Array(4).fill(sehold_nib_wr_en.bits(17))),
    m.cat(...Array(4).fill(sehold_nib_wr_en.bits(16))),
    m.cat(...Array(4).fill(sehold_nib_wr_en.bits(15))),
    m.cat(...Array(4).fill(sehold_nib_wr_en.bits(14))),
    m.cat(...Array(4).fill(sehold_nib_wr_en.bits(13))),
    m.cat(...Array(4).fill(sehold_nib_wr_en.bits(12))),
    m.cat(...Array(4).fill(sehold_nib_wr_en.bits(11))),
    m.cat(...Array(4).fill(sehold_nib_wr_en.bits(10))),
    m.cat(...Array(4).fill(sehold_nib_wr_en.bits(9))),
    m.cat(...Array(4).fill(sehold_nib_wr_en.bits(8))),
    m.cat(...Array(4).fill(sehold_nib_wr_en.bits(7))),
    m.cat(...Array(4).fill(sehold_nib_wr_en.bits(6))),
    m.cat(...Array(4).fill(sehold_nib_wr_en.bits(5))),
    m.cat(...Array(4).fill(sehold_nib_wr_en.bits(4))),
    m.cat(...Array(4).fill(sehold_nib_wr_en.bits(3))),
    m.cat(...Array(4).fill(sehold_nib_wr_en.bits(2))),
    m.cat(...Array(4).fill(sehold_nib_wr_en.bits(1))),
    m.cat(...Array(4).fill(sehold_nib_wr_en.bits(0)))
  )));
  m.at(source, 212, () => write_mask_d1.connect(m.cat(
    m.cat(...Array(4).fill(nib_wr_en_d1.bits(19))),
    m.cat(...Array(4).fill(nib_wr_en_d1.bits(18))),
    m.cat(...Array(4).fill(nib_wr_en_d1.bits(17))),
    m.cat(...Array(4).fill(nib_wr_en_d1.bits(16))),
    m.cat(...Array(4).fill(nib_wr_en_d1.bits(15))),
    m.cat(...Array(4).fill(nib_wr_en_d1.bits(14))),
    m.cat(...Array(4).fill(nib_wr_en_d1.bits(13))),
    m.cat(...Array(4).fill(nib_wr_en_d1.bits(12))),
    m.cat(...Array(4).fill(nib_wr_en_d1.bits(11))),
    m.cat(...Array(4).fill(nib_wr_en_d1.bits(10))),
    m.cat(...Array(4).fill(nib_wr_en_d1.bits(9))),
    m.cat(...Array(4).fill(nib_wr_en_d1.bits(8))),
    m.cat(...Array(4).fill(nib_wr_en_d1.bits(7))),
    m.cat(...Array(4).fill(nib_wr_en_d1.bits(6))),
    m.cat(...Array(4).fill(nib_wr_en_d1.bits(5))),
    m.cat(...Array(4).fill(nib_wr_en_d1.bits(4))),
    m.cat(...Array(4).fill(nib_wr_en_d1.bits(3))),
    m.cat(...Array(4).fill(nib_wr_en_d1.bits(2))),
    m.cat(...Array(4).fill(nib_wr_en_d1.bits(1))),
    m.cat(...Array(4).fill(nib_wr_en_d1.bits(0)))
  )));
  m.at(source, 247, () => sehold_wr_adr.connect(m.mux(sehold, wr_adr_d1, wr_adr)));
  m.at(source, 248, () => sehold_rd_adr.connect(m.mux(sehold, rd_adr_d1, rd_adr)));
  m.at(source, 250, () => temp_tlvl2.connect(tsa_mem.read(sehold_rd_adr)));
  tsa_mem_write_en.connect(wr_vld.and(reset_l));
  tsa_mem_write_data.connect(tsa_mem.read(sehold_wr_adr).and(write_mask.not()).or(sehold_din.and(write_mask)));
  m.at(source, 267, () => dout.connect(local_dout));
  m.at(source, 118, () => sehold_rd_en.connect(mux_sehold_rd_ctrl_dout));
  m.at(source, 124, () => rd_en_d1.connect(dff_rd_ctrl_d1_q));
  dff_rd_ctrl_d1_si.connect(m.lit(0, 1));
  m.at(source, 137, () => sehold_wr_en.connect(mux_sehold_wr_ctrl_dout.bits(0)));
  m.at(source, 137, () => sehold_nib_wr_en.connect(mux_sehold_wr_ctrl_dout.bits(20, 1)));
  mux_sehold_wr_ctrl_in0.connect(m.cat(nib_wr_en, wr_en));
  mux_sehold_wr_ctrl_in1.connect(m.cat(nib_wr_en_d1, wr_en_d1));
  dff_wr_ctrl_d1_din.connect(m.cat(sehold_nib_wr_en, sehold_wr_en));
  m.at(source, 143, () => wr_en_d1.connect(dff_wr_ctrl_d1_q.bits(0)));
  m.at(source, 143, () => nib_wr_en_d1.connect(dff_wr_ctrl_d1_q.bits(20, 1)));
  dff_wr_ctrl_d1_si.connect(m.lit(0, 21));
  m.at(source, 155, () => sehold_din.connect(mux_sehold_din_dout));
  m.at(source, 160, () => din_d1.connect(dff_din_d1_q));
  dff_din_d1_si.connect(m.lit(0, 80));
  so.connect(m.lit(0, 1));

  const clk_clock = clk.asClock();
  const rd_adr_d1_reg = m.reg("rd_adr_d1_reg", 5, { clock: clk_clock });
  m.dontTouch(rd_adr_d1_reg);
  rd_adr_d1.connect(rd_adr_d1_reg);
  m.at(source, 242, () => rd_adr_d1_reg.connect(sehold_rd_adr));
  const wr_adr_d1_reg = m.reg("wr_adr_d1_reg", 5, { clock: clk_clock });
  m.dontTouch(wr_adr_d1_reg);
  wr_adr_d1.connect(wr_adr_d1_reg);
  m.at(source, 242, () => wr_adr_d1_reg.connect(sehold_wr_adr));

  const clk_clock_1 = clk.asClock();
  const local_dout_reg = m.reg("local_dout_reg", 80, { clock: clk_clock_1 });
  m.dontTouch(local_dout_reg);
  local_dout.connect(local_dout_reg);
  m.at(source, 252, () => local_dout_reg.connect(m.mux(reset_l.not(), m.lit(0, 80), m.mux(sehold_rd_en, temp_tlvl2, local_dout))));

  const clk_clock_2 = clk.asClock();
  const temp_tlvl_reg = m.reg("temp_tlvl_reg", 80, { clock: clk_clock_2 });
  m.dontTouch(temp_tlvl_reg);
  temp_tlvl.connect(temp_tlvl_reg);
  m.at(source, 259, () => temp_tlvl_reg.connect(tsa_mem.read(sehold_wr_adr)));

  tsa_mem.write(sehold_wr_adr, tsa_mem_write_data, { clock: clk.asClock(), enable: tsa_mem_write_en });
}));
