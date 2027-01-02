// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_tlu_intdp.v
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
// T1-CPU/tlu/sparc_tlu_intdp.v:55 (fixed configuration)
import { defineModule } from '@circt/circt';
import dp_mux2es_154Module from './dp_mux2es_154.mjs';
import dff_s_11Module from './dff_s_11.mjs';
import dp_mux4ds_155Module from './dp_mux4ds_155.mjs';
import sparc_tlu_dec64Module from './sparc_tlu_dec64.mjs';
import dp_mux2es_59Module from './dp_mux2es_59.mjs';
import dffr_s_156Module from './dffr_s_156.mjs';
import dp_mux4ds_60Module from './dp_mux4ds_60.mjs';
import sparc_tlu_zcmp64Module from './sparc_tlu_zcmp64.mjs';
import sparc_tlu_penc64Module from './sparc_tlu_penc64.mjs';
import dff_s_61Module from './dff_s_61.mjs';
import dp_mux2es_157Module from './dp_mux2es_157.mjs';
import dff_s_73Module from './dff_s_73.mjs';
import dp_mux4ds_158Module from './dp_mux4ds_158.mjs';

const source = "T1-CPU/tlu/sparc_tlu_intdp.v";
export default defineModule("sparc_tlu_intdp", m => m.at(source, 55, () => {
  const int_pending_i2_l = m.output("int_pending_i2_l", 4);
  const ind_inc_thrid_i1 = m.output("ind_inc_thrid_i1", 5);
  const ind_inc_type_i1 = m.output("ind_inc_type_i1", 2);
  const tlu_lsu_int_ldxa_data_w2 = m.output("tlu_lsu_int_ldxa_data_w2", 64);
  const int_tlu_rstid_m = m.output("int_tlu_rstid_m", 6);
  const tlu_lsu_pcxpkt = m.output("tlu_lsu_pcxpkt", 26);
  const so = m.output("so", 1);
  const rclk = m.input("rclk", 1);
  const se = m.input("se", 1);
  const si = m.input("si", 1);
  const tlu_rst_l = m.input("tlu_rst_l", 1);
  const lsu_tlu_st_rs3_data_g = m.input("lsu_tlu_st_rs3_data_g", 64);
  const inc_ind_ld_int_i1 = m.input("inc_ind_ld_int_i1", 4);
  const inc_ind_rstthr_i1 = m.input("inc_ind_rstthr_i1", 4);
  const inc_ind_asi_thr = m.input("inc_ind_asi_thr", 4);
  const inc_ind_asi_wr_indr = m.input("inc_ind_asi_wr_indr", 4);
  const inc_ind_indr_grant = m.input("inc_ind_indr_grant", 4);
  const inc_ind_thr_m = m.input("inc_ind_thr_m", 4);
  const inc_ind_asi_wr_inrr = m.input("inc_ind_asi_wr_inrr", 4);
  const inc_ind_asi_rd_invr = m.input("inc_ind_asi_rd_invr", 4);
  const inc_indr_req_valid = m.input("inc_indr_req_valid", 1);
  const inc_indr_req_thrid = m.input("inc_indr_req_thrid", 2);
  const tlu_asi_rdata_mxsel_g = m.input("tlu_asi_rdata_mxsel_g", 4);
  const tlu_asi_queue_rdata_g = m.input("tlu_asi_queue_rdata_g", 8);
  const tlu_scpd_asi_rdata_g = m.input("tlu_scpd_asi_rdata_g", 64);
  const lsu_ind_intpkt_id = m.input("lsu_ind_intpkt_id", 6);
  const lsu_ind_intpkt_type = m.input("lsu_ind_intpkt_type", 2);
  const lsu_ind_intpkt_thr = m.input("lsu_ind_intpkt_thr", 5);

  const local_rst = m.wire("local_rst", 1);
  const int_tlu_asi_data = m.wire("int_tlu_asi_data", 64);
  const int_id_i1 = m.wire("int_id_i1", 6);
  const t0_rstid_i2 = m.wire("t0_rstid_i2", 6);
  const t1_rstid_i2 = m.wire("t1_rstid_i2", 6);
  const t2_rstid_i2 = m.wire("t2_rstid_i2", 6);
  const t3_rstid_i2 = m.wire("t3_rstid_i2", 6);
  const next_t0_rstid_i1 = m.wire("next_t0_rstid_i1", 6);
  const next_t1_rstid_i1 = m.wire("next_t1_rstid_i1", 6);
  const next_t2_rstid_i1 = m.wire("next_t2_rstid_i1", 6);
  const next_t3_rstid_i1 = m.wire("next_t3_rstid_i1", 6);
  const inrr_dec_i1 = m.wire("inrr_dec_i1", 64);
  const inrr_rd_data_i2 = m.wire("inrr_rd_data_i2", 64);
  const t0_inrr_i2 = m.wire("t0_inrr_i2", 64);
  const t1_inrr_i2 = m.wire("t1_inrr_i2", 64);
  const t2_inrr_i2 = m.wire("t2_inrr_i2", 64);
  const t3_inrr_i2 = m.wire("t3_inrr_i2", 64);
  const t0_inrr_aw_i2 = m.wire("t0_inrr_aw_i2", 64);
  const t1_inrr_aw_i2 = m.wire("t1_inrr_aw_i2", 64);
  const t2_inrr_aw_i2 = m.wire("t2_inrr_aw_i2", 64);
  const t3_inrr_aw_i2 = m.wire("t3_inrr_aw_i2", 64);
  const t0_inrr_arw_i1 = m.wire("t0_inrr_arw_i1", 64);
  const t1_inrr_arw_i1 = m.wire("t1_inrr_arw_i1", 64);
  const t2_inrr_arw_i1 = m.wire("t2_inrr_arw_i1", 64);
  const t3_inrr_arw_i1 = m.wire("t3_inrr_arw_i1", 64);
  const next_t0_inrr_i1 = m.wire("next_t0_inrr_i1", 64);
  const next_t1_inrr_i1 = m.wire("next_t1_inrr_i1", 64);
  const next_t2_inrr_i1 = m.wire("next_t2_inrr_i1", 64);
  const next_t3_inrr_i1 = m.wire("next_t3_inrr_i1", 64);
  const new_t0_inrr_i1 = m.wire("new_t0_inrr_i1", 64);
  const new_t1_inrr_i1 = m.wire("new_t1_inrr_i1", 64);
  const new_t2_inrr_i1 = m.wire("new_t2_inrr_i1", 64);
  const new_t3_inrr_i1 = m.wire("new_t3_inrr_i1", 64);
  const t0_asi_wr_data = m.wire("t0_asi_wr_data", 64);
  const t1_asi_wr_data = m.wire("t1_asi_wr_data", 64);
  const t2_asi_wr_data = m.wire("t2_asi_wr_data", 64);
  const t3_asi_wr_data = m.wire("t3_asi_wr_data", 64);
  const t0_invr_i3 = m.wire("t0_invr_i3", 6);
  const t1_invr_i3 = m.wire("t1_invr_i3", 6);
  const t2_invr_i3 = m.wire("t2_invr_i3", 6);
  const t3_invr_i3 = m.wire("t3_invr_i3", 6);
  const t0_invr_i2 = m.wire("t0_invr_i2", 6);
  const t1_invr_i2 = m.wire("t1_invr_i2", 6);
  const t2_invr_i2 = m.wire("t2_invr_i2", 6);
  const t3_invr_i2 = m.wire("t3_invr_i2", 6);
  const invr_rd_data_i3 = m.wire("invr_rd_data_i3", 6);
  const pe_ivec_i3 = m.wire("pe_ivec_i3", 64);
  const t0_pe_ivec_i3 = m.wire("t0_pe_ivec_i3", 64);
  const t1_pe_ivec_i3 = m.wire("t1_pe_ivec_i3", 64);
  const t2_pe_ivec_i3 = m.wire("t2_pe_ivec_i3", 64);
  const t3_pe_ivec_i3 = m.wire("t3_pe_ivec_i3", 64);
  const indr_wr_pkt = m.wire("indr_wr_pkt", 11);
  const indr_pcxpkt = m.wire("indr_pcxpkt", 11);
  const t0_indr = m.wire("t0_indr", 11);
  const t1_indr = m.wire("t1_indr", 11);
  const t2_indr = m.wire("t2_indr", 11);
  const t3_indr = m.wire("t3_indr", 11);
  const t0_indr_next = m.wire("t0_indr_next", 11);
  const t1_indr_next = m.wire("t1_indr_next", 11);
  const t2_indr_next = m.wire("t2_indr_next", 11);
  const t3_indr_next = m.wire("t3_indr_next", 11);
  const clk = m.wire("clk", 1);
  const rid_mux0_dout = m.wire("rid_mux0_dout", 6);
  const rid_mux0_sel = m.wire("rid_mux0_sel", 1);
  const rid_mux1_dout = m.wire("rid_mux1_dout", 6);
  const rid_mux1_sel = m.wire("rid_mux1_sel", 1);
  const rid_mux2_dout = m.wire("rid_mux2_dout", 6);
  const rid_mux2_sel = m.wire("rid_mux2_sel", 1);
  const rid_mux3_dout = m.wire("rid_mux3_dout", 6);
  const rid_mux3_sel = m.wire("rid_mux3_sel", 1);
  const rid0_reg_q = m.wire("rid0_reg_q", 6);
  const rid0_reg_si = m.wire("rid0_reg_si", 6);
  const rid1_reg_q = m.wire("rid1_reg_q", 6);
  const rid1_reg_si = m.wire("rid1_reg_si", 6);
  const rid2_reg_q = m.wire("rid2_reg_q", 6);
  const rid2_reg_si = m.wire("rid2_reg_si", 6);
  const rid3_reg_q = m.wire("rid3_reg_q", 6);
  const rid3_reg_si = m.wire("rid3_reg_si", 6);
  const tlurid_mux_dout = m.wire("tlurid_mux_dout", 6);
  const tlurid_mux_sel0_l = m.wire("tlurid_mux_sel0_l", 1);
  const tlurid_mux_sel1_l = m.wire("tlurid_mux_sel1_l", 1);
  const tlurid_mux_sel2_l = m.wire("tlurid_mux_sel2_l", 1);
  const tlurid_mux_sel3_l = m.wire("tlurid_mux_sel3_l", 1);
  const iv_dec_out = m.wire("iv_dec_out", 64);
  const inrr_en_mux0_dout = m.wire("inrr_en_mux0_dout", 64);
  const inrr_en_mux0_sel = m.wire("inrr_en_mux0_sel", 1);
  const inrr_en_mux1_dout = m.wire("inrr_en_mux1_dout", 64);
  const inrr_en_mux1_sel = m.wire("inrr_en_mux1_sel", 1);
  const inrr_en_mux2_dout = m.wire("inrr_en_mux2_dout", 64);
  const inrr_en_mux2_sel = m.wire("inrr_en_mux2_sel", 1);
  const inrr_en_mux3_dout = m.wire("inrr_en_mux3_dout", 64);
  const inrr_en_mux3_sel = m.wire("inrr_en_mux3_sel", 1);
  const t0_inrr_q = m.wire("t0_inrr_q", 64);
  const t0_inrr_si = m.wire("t0_inrr_si", 64);
  const t1_inrr_q = m.wire("t1_inrr_q", 64);
  const t1_inrr_si = m.wire("t1_inrr_si", 64);
  const t2_inrr_q = m.wire("t2_inrr_q", 64);
  const t2_inrr_si = m.wire("t2_inrr_si", 64);
  const t3_inrr_q = m.wire("t3_inrr_q", 64);
  const t3_inrr_si = m.wire("t3_inrr_si", 64);
  const inrr_rd_mux_dout = m.wire("inrr_rd_mux_dout", 64);
  const inrr_rd_mux_sel0_l = m.wire("inrr_rd_mux_sel0_l", 1);
  const inrr_rd_mux_sel1_l = m.wire("inrr_rd_mux_sel1_l", 1);
  const inrr_rd_mux_sel2_l = m.wire("inrr_rd_mux_sel2_l", 1);
  const inrr_rd_mux_sel3_l = m.wire("inrr_rd_mux_sel3_l", 1);
  const zcmp0_zero = m.wire("zcmp0_zero", 1);
  const zcmp1_zero = m.wire("zcmp1_zero", 1);
  const zcmp2_zero = m.wire("zcmp2_zero", 1);
  const zcmp3_zero = m.wire("zcmp3_zero", 1);
  const t0_invr_penc_out = m.wire("t0_invr_penc_out", 6);
  const t1_invr_penc_out = m.wire("t1_invr_penc_out", 6);
  const t2_invr_penc_out = m.wire("t2_invr_penc_out", 6);
  const t3_invr_penc_out = m.wire("t3_invr_penc_out", 6);
  const t0_invr_q = m.wire("t0_invr_q", 6);
  const t0_invr_si = m.wire("t0_invr_si", 6);
  const t1_invr_q = m.wire("t1_invr_q", 6);
  const t1_invr_si = m.wire("t1_invr_si", 6);
  const t2_invr_q = m.wire("t2_invr_q", 6);
  const t2_invr_si = m.wire("t2_invr_si", 6);
  const t3_invr_q = m.wire("t3_invr_q", 6);
  const t3_invr_si = m.wire("t3_invr_si", 6);
  const invr_rd_mux_dout = m.wire("invr_rd_mux_dout", 6);
  const invr_rd_mux_sel0_l = m.wire("invr_rd_mux_sel0_l", 1);
  const invr_rd_mux_sel1_l = m.wire("invr_rd_mux_sel1_l", 1);
  const invr_rd_mux_sel2_l = m.wire("invr_rd_mux_sel2_l", 1);
  const invr_rd_mux_sel3_l = m.wire("invr_rd_mux_sel3_l", 1);
  const asi_rd_mux_dout = m.wire("asi_rd_mux_dout", 64);
  const asi_rd_mux_in0 = m.wire("asi_rd_mux_in0", 64);
  const asi_rd_mux_in3 = m.wire("asi_rd_mux_in3", 64);
  const asi_rd_mux_sel0_l = m.wire("asi_rd_mux_sel0_l", 1);
  const asi_rd_mux_sel1_l = m.wire("asi_rd_mux_sel1_l", 1);
  const asi_rd_mux_sel2_l = m.wire("asi_rd_mux_sel2_l", 1);
  const asi_rd_mux_sel3_l = m.wire("asi_rd_mux_sel3_l", 1);
  const dff_tlu_lsu_int_ldxa_data_w2_q = m.wire("dff_tlu_lsu_int_ldxa_data_w2_q", 64);
  const dff_tlu_lsu_int_ldxa_data_w2_si = m.wire("dff_tlu_lsu_int_ldxa_data_w2_si", 64);
  const inrr_pe_dec_out = m.wire("inrr_pe_dec_out", 64);
  const t0_indr_mux_dout = m.wire("t0_indr_mux_dout", 11);
  const t0_indr_mux_sel = m.wire("t0_indr_mux_sel", 1);
  const t1_indr_mux_dout = m.wire("t1_indr_mux_dout", 11);
  const t1_indr_mux_sel = m.wire("t1_indr_mux_sel", 1);
  const t2_indr_mux_dout = m.wire("t2_indr_mux_dout", 11);
  const t2_indr_mux_sel = m.wire("t2_indr_mux_sel", 1);
  const t3_indr_mux_dout = m.wire("t3_indr_mux_dout", 11);
  const t3_indr_mux_sel = m.wire("t3_indr_mux_sel", 1);
  const t0_indr_reg_q = m.wire("t0_indr_reg_q", 11);
  const t0_indr_reg_si = m.wire("t0_indr_reg_si", 11);
  const t1_indr_reg_q = m.wire("t1_indr_reg_q", 11);
  const t1_indr_reg_si = m.wire("t1_indr_reg_si", 11);
  const t2_indr_reg_q = m.wire("t2_indr_reg_q", 11);
  const t2_indr_reg_si = m.wire("t2_indr_reg_si", 11);
  const t3_indr_reg_q = m.wire("t3_indr_reg_q", 11);
  const t3_indr_reg_si = m.wire("t3_indr_reg_si", 11);
  const int_dsp_mux_dout = m.wire("int_dsp_mux_dout", 11);
  const int_dsp_mux_sel0_l = m.wire("int_dsp_mux_sel0_l", 1);
  const int_dsp_mux_sel1_l = m.wire("int_dsp_mux_sel1_l", 1);
  const int_dsp_mux_sel2_l = m.wire("int_dsp_mux_sel2_l", 1);
  const int_dsp_mux_sel3_l = m.wire("int_dsp_mux_sel3_l", 1);

  const rid_mux0 = m.instance("rid_mux0", dp_mux2es_154Module, { SIZE: 6 });
  rid_mux0_dout.connect(rid_mux0.field("dout"));
  rid_mux0.field("in0").connect(t0_rstid_i2);
  rid_mux0.field("in1").connect(int_id_i1);
  rid_mux0.field("sel").connect(rid_mux0_sel);

  const rid_mux1 = m.instance("rid_mux1", dp_mux2es_154Module, { SIZE: 6 });
  rid_mux1_dout.connect(rid_mux1.field("dout"));
  rid_mux1.field("in0").connect(t1_rstid_i2);
  rid_mux1.field("in1").connect(int_id_i1);
  rid_mux1.field("sel").connect(rid_mux1_sel);

  const rid_mux2 = m.instance("rid_mux2", dp_mux2es_154Module, { SIZE: 6 });
  rid_mux2_dout.connect(rid_mux2.field("dout"));
  rid_mux2.field("in0").connect(t2_rstid_i2);
  rid_mux2.field("in1").connect(int_id_i1);
  rid_mux2.field("sel").connect(rid_mux2_sel);

  const rid_mux3 = m.instance("rid_mux3", dp_mux2es_154Module, { SIZE: 6 });
  rid_mux3_dout.connect(rid_mux3.field("dout"));
  rid_mux3.field("in0").connect(t3_rstid_i2);
  rid_mux3.field("in1").connect(int_id_i1);
  rid_mux3.field("sel").connect(rid_mux3_sel);

  const rid0_reg = m.instance("rid0_reg", dff_s_11Module, { SIZE: 6 });
  rid0_reg.field("din").connect(next_t0_rstid_i1);
  rid0_reg.field("clk").connect(clk);
  rid0_reg_q.connect(rid0_reg.field("q"));
  rid0_reg.field("se").connect(se);
  rid0_reg.field("si").connect(rid0_reg_si);

  const rid1_reg = m.instance("rid1_reg", dff_s_11Module, { SIZE: 6 });
  rid1_reg.field("din").connect(next_t1_rstid_i1);
  rid1_reg.field("clk").connect(clk);
  rid1_reg_q.connect(rid1_reg.field("q"));
  rid1_reg.field("se").connect(se);
  rid1_reg.field("si").connect(rid1_reg_si);

  const rid2_reg = m.instance("rid2_reg", dff_s_11Module, { SIZE: 6 });
  rid2_reg.field("din").connect(next_t2_rstid_i1);
  rid2_reg.field("clk").connect(clk);
  rid2_reg_q.connect(rid2_reg.field("q"));
  rid2_reg.field("se").connect(se);
  rid2_reg.field("si").connect(rid2_reg_si);

  const rid3_reg = m.instance("rid3_reg", dff_s_11Module, { SIZE: 6 });
  rid3_reg.field("din").connect(next_t3_rstid_i1);
  rid3_reg.field("clk").connect(clk);
  rid3_reg_q.connect(rid3_reg.field("q"));
  rid3_reg.field("se").connect(se);
  rid3_reg.field("si").connect(rid3_reg_si);

  const tlurid_mux = m.instance("tlurid_mux", dp_mux4ds_155Module, { SIZE: 6 });
  tlurid_mux_dout.connect(tlurid_mux.field("dout"));
  tlurid_mux.field("in0").connect(t0_rstid_i2);
  tlurid_mux.field("in1").connect(t1_rstid_i2);
  tlurid_mux.field("in2").connect(t2_rstid_i2);
  tlurid_mux.field("in3").connect(t3_rstid_i2);
  tlurid_mux.field("sel0_l").connect(tlurid_mux_sel0_l);
  tlurid_mux.field("sel1_l").connect(tlurid_mux_sel1_l);
  tlurid_mux.field("sel2_l").connect(tlurid_mux_sel2_l);
  tlurid_mux.field("sel3_l").connect(tlurid_mux_sel3_l);

  const iv_dec = m.instance("iv_dec", sparc_tlu_dec64Module);
  iv_dec_out.connect(iv_dec.field("out"));
  iv_dec.field("in").connect(int_id_i1);

  const inrr_en_mux0 = m.instance("inrr_en_mux0", dp_mux2es_59Module, { SIZE: 64 });
  inrr_en_mux0_dout.connect(inrr_en_mux0.field("dout"));
  inrr_en_mux0.field("in0").connect(t0_inrr_arw_i1);
  inrr_en_mux0.field("in1").connect(new_t0_inrr_i1);
  inrr_en_mux0.field("sel").connect(inrr_en_mux0_sel);

  const inrr_en_mux1 = m.instance("inrr_en_mux1", dp_mux2es_59Module, { SIZE: 64 });
  inrr_en_mux1_dout.connect(inrr_en_mux1.field("dout"));
  inrr_en_mux1.field("in0").connect(t1_inrr_arw_i1);
  inrr_en_mux1.field("in1").connect(new_t1_inrr_i1);
  inrr_en_mux1.field("sel").connect(inrr_en_mux1_sel);

  const inrr_en_mux2 = m.instance("inrr_en_mux2", dp_mux2es_59Module, { SIZE: 64 });
  inrr_en_mux2_dout.connect(inrr_en_mux2.field("dout"));
  inrr_en_mux2.field("in0").connect(t2_inrr_arw_i1);
  inrr_en_mux2.field("in1").connect(new_t2_inrr_i1);
  inrr_en_mux2.field("sel").connect(inrr_en_mux2_sel);

  const inrr_en_mux3 = m.instance("inrr_en_mux3", dp_mux2es_59Module, { SIZE: 64 });
  inrr_en_mux3_dout.connect(inrr_en_mux3.field("dout"));
  inrr_en_mux3.field("in0").connect(t3_inrr_arw_i1);
  inrr_en_mux3.field("in1").connect(new_t3_inrr_i1);
  inrr_en_mux3.field("sel").connect(inrr_en_mux3_sel);

  const t0_inrr = m.instance("t0_inrr", dffr_s_156Module, { SIZE: 64 });
  t0_inrr.field("din").connect(next_t0_inrr_i1);
  t0_inrr.field("clk").connect(clk);
  t0_inrr.field("rst").connect(local_rst);
  t0_inrr_q.connect(t0_inrr.field("q"));
  t0_inrr.field("se").connect(se);
  t0_inrr.field("si").connect(t0_inrr_si);

  const t1_inrr = m.instance("t1_inrr", dffr_s_156Module, { SIZE: 64 });
  t1_inrr.field("din").connect(next_t1_inrr_i1);
  t1_inrr.field("clk").connect(clk);
  t1_inrr.field("rst").connect(local_rst);
  t1_inrr_q.connect(t1_inrr.field("q"));
  t1_inrr.field("se").connect(se);
  t1_inrr.field("si").connect(t1_inrr_si);

  const t2_inrr = m.instance("t2_inrr", dffr_s_156Module, { SIZE: 64 });
  t2_inrr.field("din").connect(next_t2_inrr_i1);
  t2_inrr.field("clk").connect(clk);
  t2_inrr.field("rst").connect(local_rst);
  t2_inrr_q.connect(t2_inrr.field("q"));
  t2_inrr.field("se").connect(se);
  t2_inrr.field("si").connect(t2_inrr_si);

  const t3_inrr = m.instance("t3_inrr", dffr_s_156Module, { SIZE: 64 });
  t3_inrr.field("din").connect(next_t3_inrr_i1);
  t3_inrr.field("clk").connect(clk);
  t3_inrr.field("rst").connect(local_rst);
  t3_inrr_q.connect(t3_inrr.field("q"));
  t3_inrr.field("se").connect(se);
  t3_inrr.field("si").connect(t3_inrr_si);

  const inrr_rd_mux = m.instance("inrr_rd_mux", dp_mux4ds_60Module, { SIZE: 64 });
  inrr_rd_mux_dout.connect(inrr_rd_mux.field("dout"));
  inrr_rd_mux.field("in0").connect(t0_inrr_i2);
  inrr_rd_mux.field("in1").connect(t1_inrr_i2);
  inrr_rd_mux.field("in2").connect(t2_inrr_i2);
  inrr_rd_mux.field("in3").connect(t3_inrr_i2);
  inrr_rd_mux.field("sel0_l").connect(inrr_rd_mux_sel0_l);
  inrr_rd_mux.field("sel1_l").connect(inrr_rd_mux_sel1_l);
  inrr_rd_mux.field("sel2_l").connect(inrr_rd_mux_sel2_l);
  inrr_rd_mux.field("sel3_l").connect(inrr_rd_mux_sel3_l);

  const zcmp0 = m.instance("zcmp0", sparc_tlu_zcmp64Module);
  zcmp0_zero.connect(zcmp0.field("zero"));
  zcmp0.field("in").connect(t0_inrr_i2);

  const zcmp1 = m.instance("zcmp1", sparc_tlu_zcmp64Module);
  zcmp1_zero.connect(zcmp1.field("zero"));
  zcmp1.field("in").connect(t1_inrr_i2);

  const zcmp2 = m.instance("zcmp2", sparc_tlu_zcmp64Module);
  zcmp2_zero.connect(zcmp2.field("zero"));
  zcmp2.field("in").connect(t2_inrr_i2);

  const zcmp3 = m.instance("zcmp3", sparc_tlu_zcmp64Module);
  zcmp3_zero.connect(zcmp3.field("zero"));
  zcmp3.field("in").connect(t3_inrr_i2);

  const t0_invr_penc = m.instance("t0_invr_penc", sparc_tlu_penc64Module);
  t0_invr_penc_out.connect(t0_invr_penc.field("out"));
  t0_invr_penc.field("in").connect(t0_inrr_i2);

  const t1_invr_penc = m.instance("t1_invr_penc", sparc_tlu_penc64Module);
  t1_invr_penc_out.connect(t1_invr_penc.field("out"));
  t1_invr_penc.field("in").connect(t1_inrr_i2);

  const t2_invr_penc = m.instance("t2_invr_penc", sparc_tlu_penc64Module);
  t2_invr_penc_out.connect(t2_invr_penc.field("out"));
  t2_invr_penc.field("in").connect(t2_inrr_i2);

  const t3_invr_penc = m.instance("t3_invr_penc", sparc_tlu_penc64Module);
  t3_invr_penc_out.connect(t3_invr_penc.field("out"));
  t3_invr_penc.field("in").connect(t3_inrr_i2);

  const t0_invr = m.instance("t0_invr", dff_s_11Module, { SIZE: 6 });
  t0_invr.field("din").connect(t0_invr_i2);
  t0_invr.field("clk").connect(clk);
  t0_invr_q.connect(t0_invr.field("q"));
  t0_invr.field("se").connect(se);
  t0_invr.field("si").connect(t0_invr_si);

  const t1_invr = m.instance("t1_invr", dff_s_11Module, { SIZE: 6 });
  t1_invr.field("din").connect(t1_invr_i2);
  t1_invr.field("clk").connect(clk);
  t1_invr_q.connect(t1_invr.field("q"));
  t1_invr.field("se").connect(se);
  t1_invr.field("si").connect(t1_invr_si);

  const t2_invr = m.instance("t2_invr", dff_s_11Module, { SIZE: 6 });
  t2_invr.field("din").connect(t2_invr_i2);
  t2_invr.field("clk").connect(clk);
  t2_invr_q.connect(t2_invr.field("q"));
  t2_invr.field("se").connect(se);
  t2_invr.field("si").connect(t2_invr_si);

  const t3_invr = m.instance("t3_invr", dff_s_11Module, { SIZE: 6 });
  t3_invr.field("din").connect(t3_invr_i2);
  t3_invr.field("clk").connect(clk);
  t3_invr_q.connect(t3_invr.field("q"));
  t3_invr.field("se").connect(se);
  t3_invr.field("si").connect(t3_invr_si);

  const invr_rd_mux = m.instance("invr_rd_mux", dp_mux4ds_155Module, { SIZE: 6 });
  invr_rd_mux_dout.connect(invr_rd_mux.field("dout"));
  invr_rd_mux.field("in0").connect(t0_invr_i3);
  invr_rd_mux.field("in1").connect(t1_invr_i3);
  invr_rd_mux.field("in2").connect(t2_invr_i3);
  invr_rd_mux.field("in3").connect(t3_invr_i3);
  invr_rd_mux.field("sel0_l").connect(invr_rd_mux_sel0_l);
  invr_rd_mux.field("sel1_l").connect(invr_rd_mux_sel1_l);
  invr_rd_mux.field("sel2_l").connect(invr_rd_mux_sel2_l);
  invr_rd_mux.field("sel3_l").connect(invr_rd_mux_sel3_l);

  const asi_rd_mux = m.instance("asi_rd_mux", dp_mux4ds_60Module, { SIZE: 64 });
  asi_rd_mux_dout.connect(asi_rd_mux.field("dout"));
  asi_rd_mux.field("in0").connect(asi_rd_mux_in0);
  asi_rd_mux.field("in1").connect(inrr_rd_data_i2);
  asi_rd_mux.field("in2").connect(tlu_scpd_asi_rdata_g);
  asi_rd_mux.field("in3").connect(asi_rd_mux_in3);
  asi_rd_mux.field("sel0_l").connect(asi_rd_mux_sel0_l);
  asi_rd_mux.field("sel1_l").connect(asi_rd_mux_sel1_l);
  asi_rd_mux.field("sel2_l").connect(asi_rd_mux_sel2_l);
  asi_rd_mux.field("sel3_l").connect(asi_rd_mux_sel3_l);

  const dff_tlu_lsu_int_ldxa_data_w2 = m.instance("dff_tlu_lsu_int_ldxa_data_w2", dff_s_61Module, { SIZE: 64 });
  dff_tlu_lsu_int_ldxa_data_w2.field("din").connect(int_tlu_asi_data);
  dff_tlu_lsu_int_ldxa_data_w2.field("clk").connect(clk);
  dff_tlu_lsu_int_ldxa_data_w2_q.connect(dff_tlu_lsu_int_ldxa_data_w2.field("q"));
  dff_tlu_lsu_int_ldxa_data_w2.field("se").connect(se);
  dff_tlu_lsu_int_ldxa_data_w2.field("si").connect(dff_tlu_lsu_int_ldxa_data_w2_si);

  const inrr_pe_dec = m.instance("inrr_pe_dec", sparc_tlu_dec64Module);
  inrr_pe_dec_out.connect(inrr_pe_dec.field("out"));
  inrr_pe_dec.field("in").connect(invr_rd_data_i3);

  const t0_indr_mux = m.instance("t0_indr_mux", dp_mux2es_157Module, { SIZE: 11 });
  t0_indr_mux_dout.connect(t0_indr_mux.field("dout"));
  t0_indr_mux.field("in0").connect(t0_indr);
  t0_indr_mux.field("in1").connect(indr_wr_pkt);
  t0_indr_mux.field("sel").connect(t0_indr_mux_sel);

  const t1_indr_mux = m.instance("t1_indr_mux", dp_mux2es_157Module, { SIZE: 11 });
  t1_indr_mux_dout.connect(t1_indr_mux.field("dout"));
  t1_indr_mux.field("in0").connect(t1_indr);
  t1_indr_mux.field("in1").connect(indr_wr_pkt);
  t1_indr_mux.field("sel").connect(t1_indr_mux_sel);

  const t2_indr_mux = m.instance("t2_indr_mux", dp_mux2es_157Module, { SIZE: 11 });
  t2_indr_mux_dout.connect(t2_indr_mux.field("dout"));
  t2_indr_mux.field("in0").connect(t2_indr);
  t2_indr_mux.field("in1").connect(indr_wr_pkt);
  t2_indr_mux.field("sel").connect(t2_indr_mux_sel);

  const t3_indr_mux = m.instance("t3_indr_mux", dp_mux2es_157Module, { SIZE: 11 });
  t3_indr_mux_dout.connect(t3_indr_mux.field("dout"));
  t3_indr_mux.field("in0").connect(t3_indr);
  t3_indr_mux.field("in1").connect(indr_wr_pkt);
  t3_indr_mux.field("sel").connect(t3_indr_mux_sel);

  const t0_indr_reg = m.instance("t0_indr_reg", dff_s_73Module, { SIZE: 11 });
  t0_indr_reg.field("din").connect(t0_indr_next);
  t0_indr_reg.field("clk").connect(clk);
  t0_indr_reg_q.connect(t0_indr_reg.field("q"));
  t0_indr_reg.field("se").connect(se);
  t0_indr_reg.field("si").connect(t0_indr_reg_si);

  const t1_indr_reg = m.instance("t1_indr_reg", dff_s_73Module, { SIZE: 11 });
  t1_indr_reg.field("din").connect(t1_indr_next);
  t1_indr_reg.field("clk").connect(clk);
  t1_indr_reg_q.connect(t1_indr_reg.field("q"));
  t1_indr_reg.field("se").connect(se);
  t1_indr_reg.field("si").connect(t1_indr_reg_si);

  const t2_indr_reg = m.instance("t2_indr_reg", dff_s_73Module, { SIZE: 11 });
  t2_indr_reg.field("din").connect(t2_indr_next);
  t2_indr_reg.field("clk").connect(clk);
  t2_indr_reg_q.connect(t2_indr_reg.field("q"));
  t2_indr_reg.field("se").connect(se);
  t2_indr_reg.field("si").connect(t2_indr_reg_si);

  const t3_indr_reg = m.instance("t3_indr_reg", dff_s_73Module, { SIZE: 11 });
  t3_indr_reg.field("din").connect(t3_indr_next);
  t3_indr_reg.field("clk").connect(clk);
  t3_indr_reg_q.connect(t3_indr_reg.field("q"));
  t3_indr_reg.field("se").connect(se);
  t3_indr_reg.field("si").connect(t3_indr_reg_si);

  const int_dsp_mux = m.instance("int_dsp_mux", dp_mux4ds_158Module, { SIZE: 11 });
  int_dsp_mux_dout.connect(int_dsp_mux.field("dout"));
  int_dsp_mux.field("in0").connect(t0_indr);
  int_dsp_mux.field("in1").connect(t1_indr);
  int_dsp_mux.field("in2").connect(t2_indr);
  int_dsp_mux.field("in3").connect(t3_indr);
  int_dsp_mux.field("sel0_l").connect(int_dsp_mux_sel0_l);
  int_dsp_mux.field("sel1_l").connect(int_dsp_mux_sel1_l);
  int_dsp_mux.field("sel2_l").connect(int_dsp_mux_sel2_l);
  int_dsp_mux.field("sel3_l").connect(int_dsp_mux_sel3_l);

  m.at(source, 224, () => clk.connect(rclk));
  m.at(source, 231, () => local_rst.connect(tlu_rst_l.not()));
  m.at(source, 241, () => int_id_i1.connect(lsu_ind_intpkt_id));
  m.at(source, 242, () => ind_inc_type_i1.connect(lsu_ind_intpkt_type));
  m.at(source, 243, () => ind_inc_thrid_i1.connect(lsu_ind_intpkt_thr));
  m.at(source, 322, () => new_t0_inrr_i1.connect(inrr_dec_i1.or(t0_inrr_arw_i1)));
  m.at(source, 323, () => new_t1_inrr_i1.connect(inrr_dec_i1.or(t1_inrr_arw_i1)));
  m.at(source, 324, () => new_t2_inrr_i1.connect(inrr_dec_i1.or(t2_inrr_arw_i1)));
  m.at(source, 325, () => new_t3_inrr_i1.connect(inrr_dec_i1.or(t3_inrr_arw_i1)));
  const t0_asi_wr_data_part = lsu_tlu_st_rs3_data_g.not();
  const t0_asi_wr_data_part_1 = t0_asi_wr_data_part.and(m.cat(...Array(64).fill(inc_ind_asi_wr_inrr.bits(0))));
  m.at(source, 449, () => t0_asi_wr_data.connect(t0_asi_wr_data_part_1.not()));
  const t1_asi_wr_data_part = t0_asi_wr_data_part.and(m.cat(...Array(64).fill(inc_ind_asi_wr_inrr.bits(1))));
  m.at(source, 451, () => t1_asi_wr_data.connect(t1_asi_wr_data_part.not()));
  const t2_asi_wr_data_part = t0_asi_wr_data_part.and(m.cat(...Array(64).fill(inc_ind_asi_wr_inrr.bits(2))));
  m.at(source, 453, () => t2_asi_wr_data.connect(t2_asi_wr_data_part.not()));
  const t3_asi_wr_data_part = t0_asi_wr_data_part.and(m.cat(...Array(64).fill(inc_ind_asi_wr_inrr.bits(3))));
  m.at(source, 455, () => t3_asi_wr_data.connect(t3_asi_wr_data_part.not()));
  m.at(source, 458, () => t0_inrr_aw_i2.connect(t0_inrr_i2.and(t0_asi_wr_data)));
  m.at(source, 459, () => t1_inrr_aw_i2.connect(t1_inrr_i2.and(t1_asi_wr_data)));
  m.at(source, 460, () => t2_inrr_aw_i2.connect(t2_inrr_i2.and(t2_asi_wr_data)));
  m.at(source, 461, () => t3_inrr_aw_i2.connect(t3_inrr_i2.and(t3_asi_wr_data)));
  m.at(source, 544, () => t0_pe_ivec_i3.connect(pe_ivec_i3.and(m.cat(...Array(64).fill(inc_ind_asi_rd_invr.bits(0))))));
  m.at(source, 545, () => t1_pe_ivec_i3.connect(pe_ivec_i3.and(m.cat(...Array(64).fill(inc_ind_asi_rd_invr.bits(1))))));
  m.at(source, 546, () => t2_pe_ivec_i3.connect(pe_ivec_i3.and(m.cat(...Array(64).fill(inc_ind_asi_rd_invr.bits(2))))));
  m.at(source, 547, () => t3_pe_ivec_i3.connect(pe_ivec_i3.and(m.cat(...Array(64).fill(inc_ind_asi_rd_invr.bits(3))))));
  m.at(source, 549, () => t0_inrr_arw_i1.connect(t0_inrr_aw_i2.and(t0_pe_ivec_i3.not())));
  m.at(source, 550, () => t1_inrr_arw_i1.connect(t1_inrr_aw_i2.and(t1_pe_ivec_i3.not())));
  m.at(source, 551, () => t2_inrr_arw_i1.connect(t2_inrr_aw_i2.and(t2_pe_ivec_i3.not())));
  m.at(source, 552, () => t3_inrr_arw_i1.connect(t3_inrr_aw_i2.and(t3_pe_ivec_i3.not())));
  m.at(source, 560, () => indr_wr_pkt.connect(m.cat(lsu_tlu_st_rs3_data_g.bits(12, 8), lsu_tlu_st_rs3_data_g.bits(5, 0))));
  m.at(source, 634, () => tlu_lsu_pcxpkt.connect(m.cat(
    inc_indr_req_valid, m.lit(9, 5), inc_indr_req_thrid, m.lit(0, 2), m.lit(0, 3),
    indr_pcxpkt.bits(10, 6), m.lit(0, 2), indr_pcxpkt.bits(5, 0)
  )));
  m.at(source, 246, () => next_t0_rstid_i1.connect(rid_mux0_dout));
  rid_mux0_sel.connect(inc_ind_rstthr_i1.bits(0));
  m.at(source, 260, () => next_t1_rstid_i1.connect(rid_mux1_dout));
  rid_mux1_sel.connect(inc_ind_rstthr_i1.bits(1));
  m.at(source, 265, () => next_t2_rstid_i1.connect(rid_mux2_dout));
  rid_mux2_sel.connect(inc_ind_rstthr_i1.bits(2));
  m.at(source, 270, () => next_t3_rstid_i1.connect(rid_mux3_dout));
  rid_mux3_sel.connect(inc_ind_rstthr_i1.bits(3));
  m.at(source, 277, () => t0_rstid_i2.connect(rid0_reg_q));
  rid0_reg_si.connect(m.lit(0, 6));
  m.at(source, 281, () => t1_rstid_i2.connect(rid1_reg_q));
  rid1_reg_si.connect(m.lit(0, 6));
  m.at(source, 285, () => t2_rstid_i2.connect(rid2_reg_q));
  rid2_reg_si.connect(m.lit(0, 6));
  m.at(source, 289, () => t3_rstid_i2.connect(rid3_reg_q));
  rid3_reg_si.connect(m.lit(0, 6));
  m.at(source, 306, () => int_tlu_rstid_m.connect(tlurid_mux_dout));
  tlurid_mux_sel0_l.connect(inc_ind_thr_m.bits(0).not());
  tlurid_mux_sel1_l.connect(inc_ind_thr_m.bits(1).not());
  tlurid_mux_sel2_l.connect(inc_ind_thr_m.bits(2).not());
  tlurid_mux_sel3_l.connect(inc_ind_thr_m.bits(3).not());
  m.at(source, 319, () => inrr_dec_i1.connect(iv_dec_out));
  m.at(source, 328, () => next_t0_inrr_i1.connect(inrr_en_mux0_dout));
  inrr_en_mux0_sel.connect(inc_ind_ld_int_i1.bits(0));
  m.at(source, 347, () => next_t1_inrr_i1.connect(inrr_en_mux1_dout));
  inrr_en_mux1_sel.connect(inc_ind_ld_int_i1.bits(1));
  m.at(source, 351, () => next_t2_inrr_i1.connect(inrr_en_mux2_dout));
  inrr_en_mux2_sel.connect(inc_ind_ld_int_i1.bits(2));
  m.at(source, 355, () => next_t3_inrr_i1.connect(inrr_en_mux3_dout));
  inrr_en_mux3_sel.connect(inc_ind_ld_int_i1.bits(3));
  m.at(source, 363, () => t0_inrr_i2.connect(t0_inrr_q));
  t0_inrr_si.connect(m.lit(0, 64));
  m.at(source, 371, () => t1_inrr_i2.connect(t1_inrr_q));
  t1_inrr_si.connect(m.lit(0, 64));
  m.at(source, 379, () => t2_inrr_i2.connect(t2_inrr_q));
  t2_inrr_si.connect(m.lit(0, 64));
  m.at(source, 387, () => t3_inrr_i2.connect(t3_inrr_q));
  t3_inrr_si.connect(m.lit(0, 64));
  m.at(source, 409, () => inrr_rd_data_i2.connect(inrr_rd_mux_dout));
  inrr_rd_mux_sel0_l.connect(inc_ind_asi_thr.bits(0).not());
  inrr_rd_mux_sel1_l.connect(inc_ind_asi_thr.bits(1).not());
  inrr_rd_mux_sel2_l.connect(inc_ind_asi_thr.bits(2).not());
  inrr_rd_mux_sel3_l.connect(inc_ind_asi_thr.bits(3).not());
  m.at(source, 466, () => t0_invr_i2.connect(t0_invr_penc_out));
  m.at(source, 468, () => t1_invr_i2.connect(t1_invr_penc_out));
  m.at(source, 470, () => t2_invr_i2.connect(t2_invr_penc_out));
  m.at(source, 472, () => t3_invr_i2.connect(t3_invr_penc_out));
  m.at(source, 477, () => t0_invr_i3.connect(t0_invr_q));
  t0_invr_si.connect(m.lit(0, 6));
  m.at(source, 481, () => t1_invr_i3.connect(t1_invr_q));
  t1_invr_si.connect(m.lit(0, 6));
  m.at(source, 485, () => t2_invr_i3.connect(t2_invr_q));
  t2_invr_si.connect(m.lit(0, 6));
  m.at(source, 489, () => t3_invr_i3.connect(t3_invr_q));
  t3_invr_si.connect(m.lit(0, 6));
  m.at(source, 507, () => invr_rd_data_i3.connect(invr_rd_mux_dout));
  invr_rd_mux_sel0_l.connect(inc_ind_asi_thr.bits(0).not());
  invr_rd_mux_sel1_l.connect(inc_ind_asi_thr.bits(1).not());
  invr_rd_mux_sel2_l.connect(inc_ind_asi_thr.bits(2).not());
  invr_rd_mux_sel3_l.connect(inc_ind_asi_thr.bits(3).not());
  m.at(source, 530, () => int_tlu_asi_data.connect(asi_rd_mux_dout));
  asi_rd_mux_in0.connect(m.cat(m.lit(0, 58), invr_rd_data_i3));
  asi_rd_mux_in3.connect(m.cat(m.lit(0, 50), tlu_asi_queue_rdata_g, m.lit(0, 6)));
  asi_rd_mux_sel0_l.connect(tlu_asi_rdata_mxsel_g.bits(0).not());
  asi_rd_mux_sel1_l.connect(tlu_asi_rdata_mxsel_g.bits(1).not());
  asi_rd_mux_sel2_l.connect(tlu_asi_rdata_mxsel_g.bits(2).not());
  asi_rd_mux_sel3_l.connect(tlu_asi_rdata_mxsel_g.bits(3).not());
  m.at(source, 534, () => tlu_lsu_int_ldxa_data_w2.connect(dff_tlu_lsu_int_ldxa_data_w2_q));
  dff_tlu_lsu_int_ldxa_data_w2_si.connect(m.lit(0, 64));
  m.at(source, 541, () => pe_ivec_i3.connect(inrr_pe_dec_out));
  m.at(source, 567, () => t0_indr_next.connect(t0_indr_mux_dout));
  t0_indr_mux_sel.connect(inc_ind_asi_wr_indr.bits(0));
  m.at(source, 580, () => t1_indr_next.connect(t1_indr_mux_dout));
  t1_indr_mux_sel.connect(inc_ind_asi_wr_indr.bits(1));
  m.at(source, 584, () => t2_indr_next.connect(t2_indr_mux_dout));
  t2_indr_mux_sel.connect(inc_ind_asi_wr_indr.bits(2));
  m.at(source, 588, () => t3_indr_next.connect(t3_indr_mux_dout));
  t3_indr_mux_sel.connect(inc_ind_asi_wr_indr.bits(3));
  m.at(source, 594, () => t0_indr.connect(t0_indr_reg_q));
  t0_indr_reg_si.connect(m.lit(0, 11));
  m.at(source, 598, () => t1_indr.connect(t1_indr_reg_q));
  t1_indr_reg_si.connect(m.lit(0, 11));
  m.at(source, 602, () => t2_indr.connect(t2_indr_reg_q));
  t2_indr_reg_si.connect(m.lit(0, 11));
  m.at(source, 606, () => t3_indr.connect(t3_indr_reg_q));
  t3_indr_reg_si.connect(m.lit(0, 11));
  m.at(source, 622, () => indr_pcxpkt.connect(int_dsp_mux_dout));
  int_dsp_mux_sel0_l.connect(inc_ind_indr_grant.bits(0).not());
  int_dsp_mux_sel1_l.connect(inc_ind_indr_grant.bits(1).not());
  int_dsp_mux_sel2_l.connect(inc_ind_indr_grant.bits(2).not());
  int_dsp_mux_sel3_l.connect(inc_ind_indr_grant.bits(3).not());
  m.at(source, 444, () => int_pending_i2_l.connect(m.cat(zcmp3_zero, zcmp2_zero, zcmp1_zero, zcmp0_zero)));
  so.connect(m.lit(0, 1));
}));
