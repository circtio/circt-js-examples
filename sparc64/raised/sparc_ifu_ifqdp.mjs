// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_ifu_ifqdp.v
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
// T1-CPU/ifu/sparc_ifu_ifqdp.v:48 (fixed configuration)
import { defineModule } from '@circt/circt';
import dff_s_32Module from './dff_s_32.mjs';
import sparc_ifu_cmp35Module from './sparc_ifu_cmp35.mjs';
import sparc_ifu_par32Module from './sparc_ifu_par32.mjs';
import dffe_s_36Module from './dffe_s_36.mjs';
import dp_mux4ds_37Module from './dp_mux4ds_37.mjs';
import dff_s_38Module from './dff_s_38.mjs';
import dff_s_39Module from './dff_s_39.mjs';
import dffe_s_40Module from './dffe_s_40.mjs';
import dp_mux4ds_41Module from './dp_mux4ds_41.mjs';
import sparc_ifu_swplaModule from './sparc_ifu_swpla.mjs';
import dp_mux4ds_28Module from './dp_mux4ds_28.mjs';
import dff_s_42Module from './dff_s_42.mjs';
import dp_mux2es_43Module from './dp_mux2es_43.mjs';
import dff_s_44Module from './dff_s_44.mjs';
import sink_0Module from './sink_0.mjs';
import sink_45Module from './sink_45.mjs';

const source = "T1-CPU/ifu/sparc_ifu_ifqdp.v";
export default defineModule("sparc_ifu_ifqdp", m => m.at(source, 48, () => {
  const so = m.output("so", 1);
  const ifu_lsu_pcxpkt_e = m.output("ifu_lsu_pcxpkt_e", 52);
  const ifq_fdp_fill_inst = m.output("ifq_fdp_fill_inst", 33);
  const ifq_erb_asidata_i2 = m.output("ifq_erb_asidata_i2", 48);
  const ifd_inv_ifqop_i2 = m.output("ifd_inv_ifqop_i2", 145);
  const ifq_icd_index_bf = m.output("ifq_icd_index_bf", 10);
  const ifq_icd_wrdata_i2 = m.output("ifq_icd_wrdata_i2", 136);
  const ifq_ict_wrtag_f = m.output("ifq_ict_wrtag_f", 29);
  const ifq_erb_wrindex_f = m.output("ifq_erb_wrindex_f", 8);
  const ifq_icd_wrway_bf = m.output("ifq_icd_wrway_bf", 2);
  const ifd_ifc_milhit_s = m.output("ifd_ifc_milhit_s", 4);
  const ifd_ifc_instoffset0 = m.output("ifd_ifc_instoffset0", 2);
  const ifd_ifc_instoffset1 = m.output("ifd_ifc_instoffset1", 2);
  const ifd_ifc_instoffset2 = m.output("ifd_ifc_instoffset2", 2);
  const ifd_ifc_instoffset3 = m.output("ifd_ifc_instoffset3", 2);
  const ifd_ifc_cpxthr_nxt = m.output("ifd_ifc_cpxthr_nxt", 2);
  const ifd_ifc_cpxreq_nxt = m.output("ifd_ifc_cpxreq_nxt", 4);
  const ifd_ifc_cpxreq_i1 = m.output("ifd_ifc_cpxreq_i1", 5);
  const ifd_ifc_destid0 = m.output("ifd_ifc_destid0", 3);
  const ifd_ifc_destid1 = m.output("ifd_ifc_destid1", 3);
  const ifd_ifc_destid2 = m.output("ifd_ifc_destid2", 3);
  const ifd_ifc_destid3 = m.output("ifd_ifc_destid3", 3);
  const ifd_ifc_newdestid_s = m.output("ifd_ifc_newdestid_s", 3);
  const ifd_ifc_pcxline_d = m.output("ifd_ifc_pcxline_d", 3);
  const ifd_ifc_asi_vachklo_i2 = m.output("ifd_ifc_asi_vachklo_i2", 1);
  const ifd_ifc_cpxvld_i2 = m.output("ifd_ifc_cpxvld_i2", 1);
  const ifd_ifc_asiaddr_i2 = m.output("ifd_ifc_asiaddr_i2", 2);
  const ifd_ifc_iobpkt_i2 = m.output("ifd_ifc_iobpkt_i2", 1);
  const ifd_ifc_fwd2ic_i2 = m.output("ifd_ifc_fwd2ic_i2", 1);
  const ifd_ifc_4bpkt_i2 = m.output("ifd_ifc_4bpkt_i2", 1);
  const ifd_ifc_cpxnc_i2 = m.output("ifd_ifc_cpxnc_i2", 1);
  const ifd_ifc_cpxce_i2 = m.output("ifd_ifc_cpxce_i2", 1);
  const ifd_ifc_cpxue_i2 = m.output("ifd_ifc_cpxue_i2", 1);
  const ifd_ifc_cpxms_i2 = m.output("ifd_ifc_cpxms_i2", 1);
  const ifd_ifc_miladdr4_i2 = m.output("ifd_ifc_miladdr4_i2", 4);
  const ifd_inv_wrway_i2 = m.output("ifd_inv_wrway_i2", 2);
  const rclk = m.input("rclk", 1);
  const se = m.input("se", 1);
  const si = m.input("si", 1);
  const lsu_ifu_cpxpkt_i1 = m.input("lsu_ifu_cpxpkt_i1", 145);
  const lsu_ifu_asi_addr = m.input("lsu_ifu_asi_addr", 18);
  const lsu_ifu_stxa_data = m.input("lsu_ifu_stxa_data", 48);
  const itlb_ifq_paddr_s = m.input("itlb_ifq_paddr_s", 30);
  const fdp_ifq_paddr_f = m.input("fdp_ifq_paddr_f", 8);
  const ifc_ifd_reqvalid_e = m.input("ifc_ifd_reqvalid_e", 1);
  const ifc_ifd_filladdr4_i2 = m.input("ifc_ifd_filladdr4_i2", 1);
  const ifc_ifd_repway_s = m.input("ifc_ifd_repway_s", 2);
  const ifc_ifd_uncached_e = m.input("ifc_ifd_uncached_e", 1);
  const ifc_ifd_thrid_e = m.input("ifc_ifd_thrid_e", 2);
  const ifc_ifd_pcxline_adj_d = m.input("ifc_ifd_pcxline_adj_d", 3);
  const ifc_ifd_errinv_e = m.input("ifc_ifd_errinv_e", 1);
  const ifc_ifd_ldmil_sel_new = m.input("ifc_ifd_ldmil_sel_new", 4);
  const ifc_ifd_ld_inq_i1 = m.input("ifc_ifd_ld_inq_i1", 1);
  const ifc_ifd_idx_sel_fwd_i2 = m.input("ifc_ifd_idx_sel_fwd_i2", 1);
  const ifc_ifd_milreq_sel_d_l = m.input("ifc_ifd_milreq_sel_d_l", 4);
  const ifc_ifd_milfill_sel_i2_l = m.input("ifc_ifd_milfill_sel_i2_l", 4);
  const ifc_ifd_finst_sel_l = m.input("ifc_ifd_finst_sel_l", 4);
  const ifc_ifd_ifqbyp_sel_fwd_l = m.input("ifc_ifd_ifqbyp_sel_fwd_l", 1);
  const ifc_ifd_ifqbyp_sel_inq_l = m.input("ifc_ifd_ifqbyp_sel_inq_l", 1);
  const ifc_ifd_ifqbyp_sel_asi_l = m.input("ifc_ifd_ifqbyp_sel_asi_l", 1);
  const ifc_ifd_ifqbyp_sel_lsu_l = m.input("ifc_ifd_ifqbyp_sel_lsu_l", 1);
  const ifc_ifd_ifqbyp_en_l = m.input("ifc_ifd_ifqbyp_en_l", 1);
  const ifc_ifd_addr_sel_bist_i2_l = m.input("ifc_ifd_addr_sel_bist_i2_l", 1);
  const ifc_ifd_addr_sel_asi_i2_l = m.input("ifc_ifd_addr_sel_asi_i2_l", 1);
  const ifc_ifd_addr_sel_old_i2_l = m.input("ifc_ifd_addr_sel_old_i2_l", 1);
  const ifc_ifd_addr_sel_fill_i2_l = m.input("ifc_ifd_addr_sel_fill_i2_l", 1);
  const mbist_icache_way = m.input("mbist_icache_way", 2);
  const mbist_icache_word = m.input("mbist_icache_word", 1);
  const mbist_icache_index = m.input("mbist_icache_index", 8);

  const imiss_paddr_s = m.wire("imiss_paddr_s", 40);
  const lcl_paddr_s = m.wire("lcl_paddr_s", 8);
  const mil_entry0 = m.wire("mil_entry0", 41);
  const mil_entry1 = m.wire("mil_entry1", 41);
  const mil_entry2 = m.wire("mil_entry2", 41);
  const mil_entry3 = m.wire("mil_entry3", 41);
  const tag_par_s = m.wire("tag_par_s", 1);
  const tag_par_i2 = m.wire("tag_par_i2", 1);
  const newmil_entry_s = m.wire("newmil_entry_s", 41);
  const mil_pcxreq_d = m.wire("mil_pcxreq_d", 41);
  const pcxreq_d = m.wire("pcxreq_d", 41);
  const pcxreq_e = m.wire("pcxreq_e", 41);
  const fill_addr_i2 = m.wire("fill_addr_i2", 41);
  const fill_addr_adj = m.wire("fill_addr_adj", 41);
  const icaddr_i2 = m.wire("icaddr_i2", 41);
  const asi_addr_i2 = m.wire("asi_addr_i2", 41);
  const bist_addr_i2 = m.wire("bist_addr_i2", 41);
  const wraddr_f = m.wire("wraddr_f", 39);
  const inq_cpxpkt_i1 = m.wire("inq_cpxpkt_i1", 145);
  const stxa_data_pkt = m.wire("stxa_data_pkt", 145);
  const fwd_data_pkt = m.wire("fwd_data_pkt", 145);
  const ifqop_i1 = m.wire("ifqop_i1", 145);
  const ifqop_i2 = m.wire("ifqop_i2", 145);
  const swc_i2 = m.wire("swc_i2", 4);
  const icdata_i2 = m.wire("icdata_i2", 136);
  const parity_i2 = m.wire("parity_i2", 4);
  const par_i2 = m.wire("par_i2", 4);
  const asi_va_i2 = m.wire("asi_va_i2", 18);
  const asi_va_i1 = m.wire("asi_va_i1", 18);
  const asi_fwd_index = m.wire("asi_fwd_index", 12);
  const clk = m.wire("clk", 1);
  const pcs_reg_q = m.wire("pcs_reg_q", 8);
  const pcs_reg_si = m.wire("pcs_reg_si", 8);
  const milcmp0_hit = m.wire("milcmp0_hit", 1);
  const milcmp0_a = m.wire("milcmp0_a", 35);
  const milcmp0_b = m.wire("milcmp0_b", 35);
  const milcmp0_valid = m.wire("milcmp0_valid", 1);
  const milcmp1_hit = m.wire("milcmp1_hit", 1);
  const milcmp1_a = m.wire("milcmp1_a", 35);
  const milcmp1_b = m.wire("milcmp1_b", 35);
  const milcmp1_valid = m.wire("milcmp1_valid", 1);
  const milcmp2_hit = m.wire("milcmp2_hit", 1);
  const milcmp2_a = m.wire("milcmp2_a", 35);
  const milcmp2_b = m.wire("milcmp2_b", 35);
  const milcmp2_valid = m.wire("milcmp2_valid", 1);
  const milcmp3_hit = m.wire("milcmp3_hit", 1);
  const milcmp3_a = m.wire("milcmp3_a", 35);
  const milcmp3_b = m.wire("milcmp3_b", 35);
  const milcmp3_valid = m.wire("milcmp3_valid", 1);
  const tag_par_in = m.wire("tag_par_in", 32);
  const mil0_en = m.wire("mil0_en", 1);
  const mil0_si = m.wire("mil0_si", 41);
  const mil1_en = m.wire("mil1_en", 1);
  const mil1_si = m.wire("mil1_si", 41);
  const mil2_en = m.wire("mil2_en", 1);
  const mil2_si = m.wire("mil2_si", 41);
  const mil3_en = m.wire("mil3_en", 1);
  const mil3_si = m.wire("mil3_si", 41);
  const milreq_mux_sel0_l = m.wire("milreq_mux_sel0_l", 1);
  const milreq_mux_sel1_l = m.wire("milreq_mux_sel1_l", 1);
  const milreq_mux_sel2_l = m.wire("milreq_mux_sel2_l", 1);
  const milreq_mux_sel3_l = m.wire("milreq_mux_sel3_l", 1);
  const pcxreq_reg_si = m.wire("pcxreq_reg_si", 41);
  const milfill_mux_sel0_l = m.wire("milfill_mux_sel0_l", 1);
  const milfill_mux_sel1_l = m.wire("milfill_mux_sel1_l", 1);
  const milfill_mux_sel2_l = m.wire("milfill_mux_sel2_l", 1);
  const milfill_mux_sel3_l = m.wire("milfill_mux_sel3_l", 1);
  const icadr_mux_in3 = m.wire("icadr_mux_in3", 41);
  const wraddr_reg_din = m.wire("wraddr_reg_din", 39);
  const wraddr_reg_q = m.wire("wraddr_reg_q", 39);
  const wraddr_reg_si = m.wire("wraddr_reg_si", 39);
  const ibuf_si = m.wire("ibuf_si", 145);
  const ifqop_reg_en = m.wire("ifqop_reg_en", 1);
  const ifqop_reg_si = m.wire("ifqop_reg_si", 145);
  const swpla0_out = m.wire("swpla0_out", 1);
  const swpla0_in = m.wire("swpla0_in", 32);
  const swpla1_out = m.wire("swpla1_out", 1);
  const swpla1_in = m.wire("swpla1_in", 32);
  const swpla2_out = m.wire("swpla2_out", 1);
  const swpla2_in = m.wire("swpla2_in", 32);
  const swpla3_out = m.wire("swpla3_out", 1);
  const swpla3_in = m.wire("swpla3_in", 32);
  const par0_out = m.wire("par0_out", 1);
  const par0_in = m.wire("par0_in", 32);
  const par1_out = m.wire("par1_out", 1);
  const par1_in = m.wire("par1_in", 32);
  const par2_out = m.wire("par2_out", 1);
  const par2_in = m.wire("par2_in", 32);
  const par3_out = m.wire("par3_out", 1);
  const par3_in = m.wire("par3_in", 32);
  const fillinst_mux_in0 = m.wire("fillinst_mux_in0", 33);
  const fillinst_mux_in1 = m.wire("fillinst_mux_in1", 33);
  const fillinst_mux_in2 = m.wire("fillinst_mux_in2", 33);
  const fillinst_mux_in3 = m.wire("fillinst_mux_in3", 33);
  const fillinst_mux_sel0_l = m.wire("fillinst_mux_sel0_l", 1);
  const fillinst_mux_sel1_l = m.wire("fillinst_mux_sel1_l", 1);
  const fillinst_mux_sel2_l = m.wire("fillinst_mux_sel2_l", 1);
  const fillinst_mux_sel3_l = m.wire("fillinst_mux_sel3_l", 1);
  const stxa_ff_din = m.wire("stxa_ff_din", 16);
  const stxa_ff_q = m.wire("stxa_ff_q", 16);
  const stxa_ff_si = m.wire("stxa_ff_si", 16);
  const asifwd_mx_dout = m.wire("asifwd_mx_dout", 12);
  const asifwd_mx_in0 = m.wire("asifwd_mx_in0", 12);
  const asifwd_mx_in1 = m.wire("asifwd_mx_in1", 12);
  const asi_addr_reg_q = m.wire("asi_addr_reg_q", 18);
  const asi_addr_reg_si = m.wire("asi_addr_reg_si", 18);
  const s0_in = m.wire("s0_in", 2);
  const s1_in = m.wire("s1_in", 1);
  const s2_in = m.wire("s2_in", 1);
  const pcxreq_d_40_3 = m.wire("pcxreq_d_40_3", 38);
  const stxa_data_pkt_127_0 = m.wire("stxa_data_pkt_127_0", 128);
  const stxa_data_pkt_138_138 = m.wire("stxa_data_pkt_138_138", 1);
  const stxa_data_pkt_143_140 = m.wire("stxa_data_pkt_143_140", 4);
  const fwd_data_pkt_127_0 = m.wire("fwd_data_pkt_127_0", 128);
  const fwd_data_pkt_137_128 = m.wire("fwd_data_pkt_137_128", 10);
  const fwd_data_pkt_138_138 = m.wire("fwd_data_pkt_138_138", 1);
  const fwd_data_pkt_144_139 = m.wire("fwd_data_pkt_144_139", 6);
  const ifq_erb_asidata_i2_31_0 = m.wire("ifq_erb_asidata_i2_31_0", 32);

  const pcs_reg = m.instance("pcs_reg", dff_s_32Module, { SIZE: 8 });
  pcs_reg.field("din").connect(fdp_ifq_paddr_f);
  pcs_reg.field("clk").connect(clk);
  pcs_reg_q.connect(pcs_reg.field("q"));
  pcs_reg.field("se").connect(se);
  pcs_reg.field("si").connect(pcs_reg_si);

  const milcmp0 = m.instance("milcmp0", sparc_ifu_cmp35Module);
  milcmp0_hit.connect(milcmp0.field("hit"));
  milcmp0.field("a").connect(milcmp0_a);
  milcmp0.field("b").connect(milcmp0_b);
  milcmp0.field("valid").connect(milcmp0_valid);

  const milcmp1 = m.instance("milcmp1", sparc_ifu_cmp35Module);
  milcmp1_hit.connect(milcmp1.field("hit"));
  milcmp1.field("a").connect(milcmp1_a);
  milcmp1.field("b").connect(milcmp1_b);
  milcmp1.field("valid").connect(milcmp1_valid);

  const milcmp2 = m.instance("milcmp2", sparc_ifu_cmp35Module);
  milcmp2_hit.connect(milcmp2.field("hit"));
  milcmp2.field("a").connect(milcmp2_a);
  milcmp2.field("b").connect(milcmp2_b);
  milcmp2.field("valid").connect(milcmp2_valid);

  const milcmp3 = m.instance("milcmp3", sparc_ifu_cmp35Module);
  milcmp3_hit.connect(milcmp3.field("hit"));
  milcmp3.field("a").connect(milcmp3_a);
  milcmp3.field("b").connect(milcmp3_b);
  milcmp3.field("valid").connect(milcmp3_valid);

  const tag_par = m.instance("tag_par", sparc_ifu_par32Module);
  tag_par_s.connect(tag_par.field("out"));
  tag_par.field("in").connect(tag_par_in);

  const mil0 = m.instance("mil0", dffe_s_36Module, { SIZE: 41 });
  mil0.field("din").connect(newmil_entry_s);
  mil0.field("en").connect(mil0_en);
  mil0.field("clk").connect(rclk);
  mil_entry0.connect(mil0.field("q"));
  mil0.field("se").connect(se);
  mil0.field("si").connect(mil0_si);

  const mil1 = m.instance("mil1", dffe_s_36Module, { SIZE: 41 });
  mil1.field("din").connect(newmil_entry_s);
  mil1.field("en").connect(mil1_en);
  mil1.field("clk").connect(rclk);
  mil_entry1.connect(mil1.field("q"));
  mil1.field("se").connect(se);
  mil1.field("si").connect(mil1_si);

  const mil2 = m.instance("mil2", dffe_s_36Module, { SIZE: 41 });
  mil2.field("din").connect(newmil_entry_s);
  mil2.field("en").connect(mil2_en);
  mil2.field("clk").connect(rclk);
  mil_entry2.connect(mil2.field("q"));
  mil2.field("se").connect(se);
  mil2.field("si").connect(mil2_si);

  const mil3 = m.instance("mil3", dffe_s_36Module, { SIZE: 41 });
  mil3.field("din").connect(newmil_entry_s);
  mil3.field("en").connect(mil3_en);
  mil3.field("clk").connect(rclk);
  mil_entry3.connect(mil3.field("q"));
  mil3.field("se").connect(se);
  mil3.field("si").connect(mil3_si);

  const milreq_mux = m.instance("milreq_mux", dp_mux4ds_37Module, { SIZE: 41 });
  mil_pcxreq_d.connect(milreq_mux.field("dout"));
  milreq_mux.field("in0").connect(mil_entry0);
  milreq_mux.field("in1").connect(mil_entry1);
  milreq_mux.field("in2").connect(mil_entry2);
  milreq_mux.field("in3").connect(mil_entry3);
  milreq_mux.field("sel0_l").connect(milreq_mux_sel0_l);
  milreq_mux.field("sel1_l").connect(milreq_mux_sel1_l);
  milreq_mux.field("sel2_l").connect(milreq_mux_sel2_l);
  milreq_mux.field("sel3_l").connect(milreq_mux_sel3_l);

  const pcxreq_reg = m.instance("pcxreq_reg", dff_s_38Module, { SIZE: 41 });
  pcxreq_reg.field("din").connect(pcxreq_d);
  pcxreq_reg.field("clk").connect(clk);
  pcxreq_e.connect(pcxreq_reg.field("q"));
  pcxreq_reg.field("se").connect(se);
  pcxreq_reg.field("si").connect(pcxreq_reg_si);

  const milfill_mux = m.instance("milfill_mux", dp_mux4ds_37Module, { SIZE: 41 });
  fill_addr_i2.connect(milfill_mux.field("dout"));
  milfill_mux.field("in0").connect(mil_entry0);
  milfill_mux.field("in1").connect(mil_entry1);
  milfill_mux.field("in2").connect(mil_entry2);
  milfill_mux.field("in3").connect(mil_entry3);
  milfill_mux.field("sel0_l").connect(milfill_mux_sel0_l);
  milfill_mux.field("sel1_l").connect(milfill_mux_sel1_l);
  milfill_mux.field("sel2_l").connect(milfill_mux_sel2_l);
  milfill_mux.field("sel3_l").connect(milfill_mux_sel3_l);

  const icadr_mux = m.instance("icadr_mux", dp_mux4ds_37Module, { SIZE: 41 });
  icaddr_i2.connect(icadr_mux.field("dout"));
  icadr_mux.field("in0").connect(fill_addr_adj);
  icadr_mux.field("in1").connect(asi_addr_i2);
  icadr_mux.field("in2").connect(bist_addr_i2);
  icadr_mux.field("in3").connect(icadr_mux_in3);
  icadr_mux.field("sel0_l").connect(ifc_ifd_addr_sel_fill_i2_l);
  icadr_mux.field("sel1_l").connect(ifc_ifd_addr_sel_asi_i2_l);
  icadr_mux.field("sel2_l").connect(ifc_ifd_addr_sel_bist_i2_l);
  icadr_mux.field("sel3_l").connect(ifc_ifd_addr_sel_old_i2_l);

  const wraddr_reg = m.instance("wraddr_reg", dff_s_39Module, { SIZE: 39 });
  wraddr_reg.field("din").connect(wraddr_reg_din);
  wraddr_reg.field("clk").connect(clk);
  wraddr_reg_q.connect(wraddr_reg.field("q"));
  wraddr_reg.field("se").connect(se);
  wraddr_reg.field("si").connect(wraddr_reg_si);

  const ibuf = m.instance("ibuf", dffe_s_40Module, { SIZE: 145 });
  ibuf.field("din").connect(lsu_ifu_cpxpkt_i1);
  ibuf.field("en").connect(ifc_ifd_ld_inq_i1);
  ibuf.field("clk").connect(rclk);
  inq_cpxpkt_i1.connect(ibuf.field("q"));
  ibuf.field("se").connect(se);
  ibuf.field("si").connect(ibuf_si);

  const ifq_bypmux = m.instance("ifq_bypmux", dp_mux4ds_41Module, { SIZE: 145 });
  ifqop_i1.connect(ifq_bypmux.field("dout"));
  ifq_bypmux.field("in0").connect(fwd_data_pkt);
  ifq_bypmux.field("in1").connect(inq_cpxpkt_i1);
  ifq_bypmux.field("in2").connect(stxa_data_pkt);
  ifq_bypmux.field("in3").connect(lsu_ifu_cpxpkt_i1);
  ifq_bypmux.field("sel0_l").connect(ifc_ifd_ifqbyp_sel_fwd_l);
  ifq_bypmux.field("sel1_l").connect(ifc_ifd_ifqbyp_sel_inq_l);
  ifq_bypmux.field("sel2_l").connect(ifc_ifd_ifqbyp_sel_asi_l);
  ifq_bypmux.field("sel3_l").connect(ifc_ifd_ifqbyp_sel_lsu_l);

  const ifqop_reg = m.instance("ifqop_reg", dffe_s_40Module, { SIZE: 145 });
  ifqop_reg.field("din").connect(ifqop_i1);
  ifqop_reg.field("en").connect(ifqop_reg_en);
  ifqop_reg.field("clk").connect(rclk);
  ifqop_i2.connect(ifqop_reg.field("q"));
  ifqop_reg.field("se").connect(se);
  ifqop_reg.field("si").connect(ifqop_reg_si);

  const swpla0 = m.instance("swpla0", sparc_ifu_swplaModule);
  swpla0_out.connect(swpla0.field("out"));
  swpla0.field("in").connect(swpla0_in);

  const swpla1 = m.instance("swpla1", sparc_ifu_swplaModule);
  swpla1_out.connect(swpla1.field("out"));
  swpla1.field("in").connect(swpla1_in);

  const swpla2 = m.instance("swpla2", sparc_ifu_swplaModule);
  swpla2_out.connect(swpla2.field("out"));
  swpla2.field("in").connect(swpla2_in);

  const swpla3 = m.instance("swpla3", sparc_ifu_swplaModule);
  swpla3_out.connect(swpla3.field("out"));
  swpla3.field("in").connect(swpla3_in);

  const par0 = m.instance("par0", sparc_ifu_par32Module);
  par0_out.connect(par0.field("out"));
  par0.field("in").connect(par0_in);

  const par1 = m.instance("par1", sparc_ifu_par32Module);
  par1_out.connect(par1.field("out"));
  par1.field("in").connect(par1_in);

  const par2 = m.instance("par2", sparc_ifu_par32Module);
  par2_out.connect(par2.field("out"));
  par2.field("in").connect(par2_in);

  const par3 = m.instance("par3", sparc_ifu_par32Module);
  par3_out.connect(par3.field("out"));
  par3.field("in").connect(par3_in);

  const fillinst_mux = m.instance("fillinst_mux", dp_mux4ds_28Module, { SIZE: 33 });
  ifq_fdp_fill_inst.connect(fillinst_mux.field("dout"));
  fillinst_mux.field("in0").connect(fillinst_mux_in0);
  fillinst_mux.field("in1").connect(fillinst_mux_in1);
  fillinst_mux.field("in2").connect(fillinst_mux_in2);
  fillinst_mux.field("in3").connect(fillinst_mux_in3);
  fillinst_mux.field("sel0_l").connect(fillinst_mux_sel0_l);
  fillinst_mux.field("sel1_l").connect(fillinst_mux_sel1_l);
  fillinst_mux.field("sel2_l").connect(fillinst_mux_sel2_l);
  fillinst_mux.field("sel3_l").connect(fillinst_mux_sel3_l);

  const stxa_ff = m.instance("stxa_ff", dff_s_42Module, { SIZE: 16 });
  stxa_ff.field("din").connect(stxa_ff_din);
  stxa_ff.field("clk").connect(clk);
  stxa_ff_q.connect(stxa_ff.field("q"));
  stxa_ff.field("se").connect(se);
  stxa_ff.field("si").connect(stxa_ff_si);

  const asifwd_mx = m.instance("asifwd_mx", dp_mux2es_43Module, { SIZE: 12 });
  asifwd_mx_dout.connect(asifwd_mx.field("dout"));
  asifwd_mx.field("in0").connect(asifwd_mx_in0);
  asifwd_mx.field("in1").connect(asifwd_mx_in1);
  asifwd_mx.field("sel").connect(ifc_ifd_idx_sel_fwd_i2);

  const asi_addr_reg = m.instance("asi_addr_reg", dff_s_44Module, { SIZE: 18 });
  asi_addr_reg.field("din").connect(asi_va_i1);
  asi_addr_reg.field("clk").connect(clk);
  asi_addr_reg_q.connect(asi_addr_reg.field("q"));
  asi_addr_reg.field("se").connect(se);
  asi_addr_reg.field("si").connect(asi_addr_reg_si);

  const s0 = m.instance("s0", sink_0Module, { SIZE: 2 });
  s0.field("in").connect(s0_in);

  const s1 = m.instance("s1", sink_45Module, { SIZE: 1 });
  s1.field("in").connect(s1_in);

  const s2 = m.instance("s2", sink_45Module, { SIZE: 1 });
  s2.field("in").connect(s2_in);

  m.at(source, 245, () => clk.connect(rclk));
  m.at(source, 258, () => imiss_paddr_s.connect(m.cat(itlb_ifq_paddr_s, lcl_paddr_s, m.lit(0, 2))));
  m.at(source, 309, () => newmil_entry_s.connect(m.cat(tag_par_s, ifc_ifd_repway_s, imiss_paddr_s.bits(39, 2))));
  m.at(source, 413, () => ifd_ifc_newdestid_s.connect(m.cat(imiss_paddr_s.bits(39), imiss_paddr_s.bits(7, 6))));
  m.at(source, 415, () => ifd_ifc_destid0.connect(m.cat(mil_entry0.bits(37), mil_entry0.bits(5, 4))));
  m.at(source, 417, () => ifd_ifc_destid1.connect(m.cat(mil_entry1.bits(37), mil_entry1.bits(5, 4))));
  m.at(source, 419, () => ifd_ifc_destid2.connect(m.cat(mil_entry2.bits(37), mil_entry2.bits(5, 4))));
  m.at(source, 421, () => ifd_ifc_destid3.connect(m.cat(mil_entry3.bits(37), mil_entry3.bits(5, 4))));
  m.at(source, 424, () => ifd_ifc_instoffset0.connect(mil_entry0.bits(1, 0)));
  m.at(source, 425, () => ifd_ifc_instoffset1.connect(mil_entry1.bits(1, 0)));
  m.at(source, 426, () => ifd_ifc_instoffset2.connect(mil_entry2.bits(1, 0)));
  m.at(source, 427, () => ifd_ifc_instoffset3.connect(mil_entry3.bits(1, 0)));
  m.at(source, 453, () => ifd_ifc_pcxline_d.connect(mil_pcxreq_d.bits(2, 0)));
  m.at(source, 472, () => ifu_lsu_pcxpkt_e.connect(m.cat(
    ifc_ifd_reqvalid_e, ifc_ifd_errinv_e, ifc_ifd_uncached_e, m.lit(16, 5),
    pcxreq_e.bits(39, 38), ifc_ifd_thrid_e, pcxreq_e.bits(37, 0), m.lit(0, 2)
  )));
  m.at(source, 497, () => ifd_ifc_miladdr4_i2.connect(m.cat(mil_entry3.bits(2), mil_entry2.bits(2), mil_entry1.bits(2), mil_entry0.bits(2))));
  m.at(source, 502, () => ifd_ifc_iobpkt_i2.connect(fill_addr_i2.bits(37)));
  m.at(source, 503, () => fill_addr_adj.connect(m.cat(fill_addr_i2.bits(40, 3), ifc_ifd_filladdr4_i2, fill_addr_i2.bits(1, 0))));
  m.at(source, 522, () => ifd_inv_wrway_i2.connect(icaddr_i2.bits(39, 38)));
  m.at(source, 536, () => ifq_erb_wrindex_f.connect(wraddr_f.bits(7, 0)));
  m.at(source, 537, () => ifq_ict_wrtag_f.connect(m.cat(wraddr_f.bits(38), wraddr_f.bits(35, 8))));
  m.at(source, 539, () => ifq_icd_index_bf.connect(icaddr_i2.bits(9, 0)));
  m.at(source, 540, () => ifq_icd_wrway_bf.connect(icaddr_i2.bits(39, 38)));
  m.at(source, 576, () => ifd_ifc_cpxreq_i1.connect(m.cat(inq_cpxpkt_i1.bits(144), inq_cpxpkt_i1.bits(143, 140))));
  m.at(source, 611, () => ifd_inv_ifqop_i2.connect(ifqop_i2));
  m.at(source, 638, () => parity_i2.connect(par_i2.xor(swc_i2).xor(m.cat(...Array(4).fill(ifd_ifc_cpxue_i2)))));
  m.at(source, 639, () => tag_par_i2.connect(par0_out.xor(ifd_ifc_cpxue_i2)));
  const icdata_i2_part = ifqop_i2.bits(31, 0);
  m.at(source, 642, () => icdata_i2.connect(m.cat(
    parity_i2.bits(3), ifqop_i2.bits(127, 96), swpla3_out, parity_i2.bits(2),
    ifqop_i2.bits(95, 64), swpla2_out, parity_i2.bits(1), ifqop_i2.bits(63, 32),
    swpla1_out, parity_i2.bits(0), icdata_i2_part, swpla0_out
  )));
  m.at(source, 648, () => ifq_icd_wrdata_i2.connect(icdata_i2));
  m.at(source, 652, () => ifd_ifc_cpxreq_nxt.connect(ifqop_i1.bits(143, 140)));
  m.at(source, 653, () => ifd_ifc_cpxthr_nxt.connect(ifqop_i1.bits(135, 134)));
  m.at(source, 655, () => ifd_ifc_cpxvld_i2.connect(ifqop_i2.bits(144)));
  m.at(source, 656, () => ifd_ifc_4bpkt_i2.connect(ifqop_i2.bits(130)));
  m.at(source, 657, () => ifd_ifc_cpxce_i2.connect(ifqop_i2.bits(137)));
  m.at(source, 658, () => ifd_ifc_cpxue_i2.connect(ifqop_i2.bits(138)));
  m.at(source, 659, () => ifd_ifc_cpxms_i2.connect(ifqop_i2.bits(139)));
  m.at(source, 660, () => ifd_ifc_cpxnc_i2.connect(ifqop_i2.bits(136)));
  m.at(source, 661, () => ifd_ifc_fwd2ic_i2.connect(ifqop_i2.bits(103)));
  m.at(source, 739, () => asi_va_i1.connect(m.cat(
    asi_fwd_index.bits(11, 10), lsu_ifu_asi_addr.bits(15, 13), asi_fwd_index.bits(9, 0),
    lsu_ifu_asi_addr.bits(2, 0)
  )));
  m.at(source, 750, () => ifd_ifc_asi_vachklo_i2.connect(asi_va_i2.bits(16, 4).orR().or(asi_va_i2.bits(2, 0).orR())));
  m.at(source, 754, () => ifd_ifc_asiaddr_i2.connect(asi_va_i2.bits(4, 3)));
  m.at(source, 756, () => asi_addr_i2.connect(m.cat(tag_par_i2, asi_va_i2.bits(17, 16), ifqop_i2.bits(27, 0), asi_va_i2.bits(12, 3))));
  m.at(source, 764, () => bist_addr_i2.connect(m.cat(
    m.lit(0, 1), mbist_icache_way, m.lit(0, 28), mbist_icache_index, mbist_icache_word,
    m.lit(0, 1)
  )));
  m.at(source, 253, () => lcl_paddr_s.connect(pcs_reg_q));
  pcs_reg_si.connect(m.lit(0, 8));
  milcmp0_a.connect(imiss_paddr_s.bits(39, 5));
  milcmp0_b.connect(mil_entry0.bits(37, 3));
  milcmp0_valid.connect(m.lit(1, 1));
  milcmp1_a.connect(imiss_paddr_s.bits(39, 5));
  milcmp1_b.connect(mil_entry1.bits(37, 3));
  milcmp1_valid.connect(m.lit(1, 1));
  milcmp2_a.connect(imiss_paddr_s.bits(39, 5));
  milcmp2_b.connect(mil_entry2.bits(37, 3));
  milcmp2_valid.connect(m.lit(1, 1));
  milcmp3_a.connect(imiss_paddr_s.bits(39, 5));
  milcmp3_b.connect(mil_entry3.bits(37, 3));
  milcmp3_valid.connect(m.lit(1, 1));
  tag_par_in.connect(m.cat(m.cat(...Array(4).fill(m.lit(0, 1))), imiss_paddr_s.bits(39, 12)));
  mil0_en.connect(ifc_ifd_ldmil_sel_new.bits(0));
  mil0_si.connect(m.lit(0, 41));
  mil1_en.connect(ifc_ifd_ldmil_sel_new.bits(1));
  mil1_si.connect(m.lit(0, 41));
  mil2_en.connect(ifc_ifd_ldmil_sel_new.bits(2));
  mil2_si.connect(m.lit(0, 41));
  mil3_en.connect(ifc_ifd_ldmil_sel_new.bits(3));
  mil3_si.connect(m.lit(0, 41));
  milreq_mux_sel0_l.connect(ifc_ifd_milreq_sel_d_l.bits(0));
  milreq_mux_sel1_l.connect(ifc_ifd_milreq_sel_d_l.bits(1));
  milreq_mux_sel2_l.connect(ifc_ifd_milreq_sel_d_l.bits(2));
  milreq_mux_sel3_l.connect(ifc_ifd_milreq_sel_d_l.bits(3));
  pcxreq_reg_si.connect(m.lit(0, 41));
  milfill_mux_sel0_l.connect(ifc_ifd_milfill_sel_i2_l.bits(0));
  milfill_mux_sel1_l.connect(ifc_ifd_milfill_sel_i2_l.bits(1));
  milfill_mux_sel2_l.connect(ifc_ifd_milfill_sel_i2_l.bits(2));
  milfill_mux_sel3_l.connect(ifc_ifd_milfill_sel_i2_l.bits(3));
  icadr_mux_in3.connect(m.cat(wraddr_f, m.lit(0, 2)));
  wraddr_reg_din.connect(icaddr_i2.bits(40, 2));
  m.at(source, 532, () => wraddr_f.connect(wraddr_reg_q));
  wraddr_reg_si.connect(m.lit(0, 39));
  ibuf_si.connect(m.lit(0, 145));
  ifqop_reg_en.connect(ifc_ifd_ifqbyp_en_l.not());
  ifqop_reg_si.connect(m.lit(0, 145));
  swpla0_in.connect(icdata_i2_part);
  swpla1_in.connect(ifqop_i2.bits(63, 32));
  swpla2_in.connect(ifqop_i2.bits(95, 64));
  swpla3_in.connect(ifqop_i2.bits(127, 96));
  par0_in.connect(icdata_i2_part);
  par1_in.connect(ifqop_i2.bits(63, 32));
  par2_in.connect(ifqop_i2.bits(95, 64));
  par3_in.connect(ifqop_i2.bits(127, 96));
  fillinst_mux_in0.connect(icdata_i2.bits(134, 102));
  fillinst_mux_in1.connect(icdata_i2.bits(100, 68));
  fillinst_mux_in2.connect(icdata_i2.bits(66, 34));
  fillinst_mux_in3.connect(icdata_i2.bits(32, 0));
  fillinst_mux_sel0_l.connect(ifc_ifd_finst_sel_l.bits(0));
  fillinst_mux_sel1_l.connect(ifc_ifd_finst_sel_l.bits(1));
  fillinst_mux_sel2_l.connect(ifc_ifd_finst_sel_l.bits(2));
  fillinst_mux_sel3_l.connect(ifc_ifd_finst_sel_l.bits(3));
  stxa_ff_din.connect(lsu_ifu_stxa_data.bits(47, 32));
  stxa_ff_si.connect(m.lit(0, 16));
  m.at(source, 732, () => asi_fwd_index.connect(asifwd_mx_dout));
  asifwd_mx_in0.connect(m.cat(lsu_ifu_asi_addr.bits(17, 16), lsu_ifu_asi_addr.bits(12, 3)));
  asifwd_mx_in1.connect(m.cat(ifqop_i2.bits(81, 80), ifqop_i2.bits(76, 67)));
  m.at(source, 745, () => asi_va_i2.connect(asi_addr_reg_q));
  asi_addr_reg_si.connect(m.lit(0, 18));
  s0_in.connect(imiss_paddr_s.bits(1, 0));
  s1_in.connect(pcxreq_e.bits(40));
  s2_in.connect(fill_addr_i2.bits(2));
  pcxreq_d_40_3.connect(mil_pcxreq_d.bits(40, 3));
  m.at(source, 456, () => pcxreq_d.connect(m.cat(pcxreq_d_40_3, ifc_ifd_pcxline_adj_d)));
  stxa_data_pkt_127_0.connect(m.cat(...Array(4).fill(lsu_ifu_stxa_data.bits(31, 0))));
  stxa_data_pkt_138_138.connect(lsu_ifu_stxa_data.bits(32));
  stxa_data_pkt_143_140.connect(m.cat(m.lit(1, 1), lsu_ifu_stxa_data.bits(34, 32)));
  m.at(source, 710, () => stxa_data_pkt.connect(m.cat(
    m.lit(0, 1), stxa_data_pkt_143_140, m.lit(0, 1), stxa_data_pkt_138_138, m.lit(0, 2),
    m.lit(0, 2), m.lit(0, 6), stxa_data_pkt_127_0
  )));
  fwd_data_pkt_127_0.connect(m.cat(...Array(4).fill(icdata_i2_part)));
  fwd_data_pkt_137_128.connect(ifqop_i2.bits(137, 128));
  fwd_data_pkt_138_138.connect(ifqop_i2.bits(32));
  fwd_data_pkt_144_139.connect(ifqop_i2.bits(144, 139));
  m.at(source, 716, () => fwd_data_pkt.connect(m.cat(fwd_data_pkt_144_139, fwd_data_pkt_138_138, fwd_data_pkt_137_128, fwd_data_pkt_127_0)));
  ifq_erb_asidata_i2_31_0.connect(icdata_i2_part);
  m.at(source, 721, () => ifq_erb_asidata_i2.connect(m.cat(stxa_ff_q, ifq_erb_asidata_i2_31_0)));
  m.at(source, 283, () => ifd_ifc_milhit_s.connect(m.cat(milcmp3_hit, milcmp2_hit, milcmp1_hit, milcmp0_hit)));
  m.at(source, 621, () => swc_i2.connect(m.cat(swpla3_out, swpla2_out, swpla1_out, swpla0_out)));
  m.at(source, 631, () => par_i2.connect(m.cat(par3_out, par2_out, par1_out, par0_out)));
  so.connect(m.lit(0, 1));
}));
