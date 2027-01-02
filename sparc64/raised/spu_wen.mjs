// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: spu_wen.v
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
// T1-CPU/spu/spu_wen.v:29 (fixed configuration)
import { defineModule } from '@circt/circt';
import dff_s_3Module from './dff_s_3.mjs';
import dffre_sModule from './dffre_s.mjs';
import dff_s_4Module from './dff_s_4.mjs';
import dff_sModule from './dff_s.mjs';
import dffre_s_88Module from './dffre_s_88.mjs';
import dp_mux2es_244Module from './dp_mux2es_244.mjs';

const source = "T1-CPU/spu/spu_wen.v";
export default defineModule("spu_wen", m => m.at(source, 29, () => {
  const spu_wen_maln_wen = m.output("spu_wen_maln_wen", 1);
  const spu_wen_vld_maln = m.output("spu_wen_vld_maln", 1);
  const spu_wen_mast_ack = m.output("spu_wen_mast_ack", 1);
  const spu_wen_mald_ack = m.output("spu_wen_mald_ack", 1);
  const spu_wen_ldst_pcx_vld = m.output("spu_wen_ldst_pcx_vld", 1);
  const spu_wen_allma_stacks_ok = m.output("spu_wen_allma_stacks_ok", 1);
  const spu_wen_ma_unc_err_pulse = m.output("spu_wen_ma_unc_err_pulse", 1);
  const spu_wen_ma_unc_err = m.output("spu_wen_ma_unc_err", 1);
  const spu_wen_ma_cor_err = m.output("spu_wen_ma_cor_err", 1);
  const spu_wen_pckt_req = m.output("spu_wen_pckt_req", 19);
  const spu_mald_ldreq = m.input("spu_mald_ldreq", 1);
  const spu_mactl_streq = m.input("spu_mactl_streq", 1);
  const lsu_spu_vload_rtntyp = m.input("lsu_spu_vload_rtntyp", 4);
  const lsu_spu_vload_vld = m.input("lsu_spu_vload_vld", 1);
  const lsu_spu_st_ack_tid = m.input("lsu_spu_st_ack_tid", 2);
  const lsu_spu_st_asop = m.input("lsu_spu_st_asop", 1);
  const lsu_spu_st_ackvld = m.input("lsu_spu_st_ackvld", 1);
  const lsu_spu_ld_ack_tid = m.input("lsu_spu_ld_ack_tid", 2);
  const lsu_spu_ld_asop = m.input("lsu_spu_ld_asop", 1);
  const lsu_spu_ld_ackvld = m.input("lsu_spu_ld_ackvld", 1);
  const spu_mald_done = m.input("spu_mald_done", 1);
  const spu_mald_rstln = m.input("spu_mald_rstln", 1);
  const lsu_spu_strm_ack_cmplt = m.input("lsu_spu_strm_ack_cmplt", 2);
  const l2_err = m.input("l2_err", 2);
  const spu_mactl_uncerr_rst = m.input("spu_mactl_uncerr_rst", 1);
  const cpuid = m.input("cpuid", 3);
  const se = m.input("se", 1);
  const reset = m.input("reset", 1);
  const rclk = m.input("rclk", 1);

  const spu_wen_maln_wen_local = m.wire("spu_wen_maln_wen_local", 1);
  const l2_err_q = m.wire("l2_err_q", 2);
  const spu_wen_maln_wen_local_q = m.wire("spu_wen_maln_wen_local_q", 1);
  const spu_wen_ma_unc_err_decode = m.wire("spu_wen_ma_unc_err_decode", 1);
  const spu_lsu_load_req = m.wire("spu_lsu_load_req", 1);
  const spu_lsu_store_req = m.wire("spu_lsu_store_req", 1);
  const lsu_spu_st_ack_tid_q = m.wire("lsu_spu_st_ack_tid_q", 2);
  const lsu_spu_st_asop_q = m.wire("lsu_spu_st_asop_q", 1);
  const lsu_spu_ld_ack_tid_q = m.wire("lsu_spu_ld_ack_tid_q", 2);
  const lsu_spu_ld_asop_q = m.wire("lsu_spu_ld_asop_q", 1);
  const spu_wen_ma_st_req_q = m.wire("spu_wen_ma_st_req_q", 1);
  const load_rtntyp = m.wire("load_rtntyp", 1);
  const spu_wen_mast_ack_prequal = m.wire("spu_wen_mast_ack_prequal", 1);
  const spu_wen_mald_ack_prequal = m.wire("spu_wen_mald_ack_prequal", 1);
  const spu_wen_ma_reset = m.wire("spu_wen_ma_reset", 1);
  const reset_vld_maln = m.wire("reset_vld_maln", 1);
  const lsu_spu_strm_ack_cmplt_q = m.wire("lsu_spu_strm_ack_cmplt_q", 2);
  const lsu_spu_st_ackvld_q = m.wire("lsu_spu_st_ackvld_q", 1);
  const spu_wen_ma_st_req_qq = m.wire("spu_wen_ma_st_req_qq", 1);
  const ma_stack_decr_sel = m.wire("ma_stack_decr_sel", 1);
  const ma_stack_incr_sel = m.wire("ma_stack_incr_sel", 1);
  const ma_stack_cntr_wen = m.wire("ma_stack_cntr_wen", 1);
  const ma_stack_cntr_q = m.wire("ma_stack_cntr_q", 6);
  const ma_stack_incrdecr_val = m.wire("ma_stack_incrdecr_val", 6);
  const l2_err_ff_din = m.wire("l2_err_ff_din", 3);
  const l2_err_ff_q = m.wire("l2_err_ff_q", 3);
  const l2_err_ff_si = m.wire("l2_err_ff_si", 3);
  const ma_unc_err_ff_din = m.wire("ma_unc_err_ff_din", 1);
  const ma_unc_err_ff_rst = m.wire("ma_unc_err_ff_rst", 1);
  const ma_unc_err_ff_si = m.wire("ma_unc_err_ff_si", 1);
  const lsu_spu_st_ack_tid_ff_q = m.wire("lsu_spu_st_ack_tid_ff_q", 2);
  const lsu_spu_st_ack_tid_ff_si = m.wire("lsu_spu_st_ack_tid_ff_si", 2);
  const lsu_spu_st_asop_ff_si = m.wire("lsu_spu_st_asop_ff_si", 1);
  const lsu_spu_ld_ack_tid_ff_q = m.wire("lsu_spu_ld_ack_tid_ff_q", 2);
  const lsu_spu_ld_ack_tid_ff_si = m.wire("lsu_spu_ld_ack_tid_ff_si", 2);
  const lsu_spu_ld_asop_ff_si = m.wire("lsu_spu_ld_asop_ff_si", 1);
  const spu_wen_ma_st_req_ff_si = m.wire("spu_wen_ma_st_req_ff_si", 1);
  const maln_vld_bit_ff_din = m.wire("maln_vld_bit_ff_din", 1);
  const maln_vld_bit_ff_si = m.wire("maln_vld_bit_ff_si", 1);
  const lsu_spu_strm_ff_q = m.wire("lsu_spu_strm_ff_q", 2);
  const lsu_spu_strm_ff_si = m.wire("lsu_spu_strm_ff_si", 2);
  const lsu_spu_st_ackvld_ff_si = m.wire("lsu_spu_st_ackvld_ff_si", 1);
  const spu_wen_ma_st_req_q_ff_si = m.wire("spu_wen_ma_st_req_q_ff_si", 1);
  const ma_stack_cntr_ff_q = m.wire("ma_stack_cntr_ff_q", 6);
  const ma_stack_cntr_ff_si = m.wire("ma_stack_cntr_ff_si", 6);
  const ldstreq_misc_mx_dout = m.wire("ldstreq_misc_mx_dout", 19);
  const ldstreq_misc_mx_in0 = m.wire("ldstreq_misc_mx_in0", 19);
  const ldstreq_misc_mx_in1 = m.wire("ldstreq_misc_mx_in1", 19);

  const l2_err_ff = m.instance("l2_err_ff", dff_s_3Module, { SIZE: 3 });
  l2_err_ff.field("din").connect(l2_err_ff_din);
  l2_err_ff.field("clk").connect(rclk);
  l2_err_ff_q.connect(l2_err_ff.field("q"));
  l2_err_ff.field("se").connect(se);
  l2_err_ff.field("si").connect(l2_err_ff_si);

  const ma_unc_err_ff = m.instance("ma_unc_err_ff", dffre_sModule, { SIZE: 1 });
  ma_unc_err_ff.field("din").connect(ma_unc_err_ff_din);
  ma_unc_err_ff.field("rst").connect(ma_unc_err_ff_rst);
  ma_unc_err_ff.field("en").connect(spu_wen_ma_unc_err_decode);
  ma_unc_err_ff.field("clk").connect(rclk);
  spu_wen_ma_unc_err.connect(ma_unc_err_ff.field("q"));
  ma_unc_err_ff.field("se").connect(se);
  ma_unc_err_ff.field("si").connect(ma_unc_err_ff_si);

  const lsu_spu_st_ack_tid_ff = m.instance("lsu_spu_st_ack_tid_ff", dff_s_4Module, { SIZE: 2 });
  lsu_spu_st_ack_tid_ff.field("din").connect(lsu_spu_st_ack_tid);
  lsu_spu_st_ack_tid_ff.field("clk").connect(rclk);
  lsu_spu_st_ack_tid_ff_q.connect(lsu_spu_st_ack_tid_ff.field("q"));
  lsu_spu_st_ack_tid_ff.field("se").connect(se);
  lsu_spu_st_ack_tid_ff.field("si").connect(lsu_spu_st_ack_tid_ff_si);

  const lsu_spu_st_asop_ff = m.instance("lsu_spu_st_asop_ff", dff_sModule, { SIZE: 1 });
  lsu_spu_st_asop_ff.field("din").connect(lsu_spu_st_asop);
  lsu_spu_st_asop_ff.field("clk").connect(rclk);
  lsu_spu_st_asop_q.connect(lsu_spu_st_asop_ff.field("q"));
  lsu_spu_st_asop_ff.field("se").connect(se);
  lsu_spu_st_asop_ff.field("si").connect(lsu_spu_st_asop_ff_si);

  const lsu_spu_ld_ack_tid_ff = m.instance("lsu_spu_ld_ack_tid_ff", dff_s_4Module, { SIZE: 2 });
  lsu_spu_ld_ack_tid_ff.field("din").connect(lsu_spu_ld_ack_tid);
  lsu_spu_ld_ack_tid_ff.field("clk").connect(rclk);
  lsu_spu_ld_ack_tid_ff_q.connect(lsu_spu_ld_ack_tid_ff.field("q"));
  lsu_spu_ld_ack_tid_ff.field("se").connect(se);
  lsu_spu_ld_ack_tid_ff.field("si").connect(lsu_spu_ld_ack_tid_ff_si);

  const lsu_spu_ld_asop_ff = m.instance("lsu_spu_ld_asop_ff", dff_sModule, { SIZE: 1 });
  lsu_spu_ld_asop_ff.field("din").connect(lsu_spu_ld_asop);
  lsu_spu_ld_asop_ff.field("clk").connect(rclk);
  lsu_spu_ld_asop_q.connect(lsu_spu_ld_asop_ff.field("q"));
  lsu_spu_ld_asop_ff.field("se").connect(se);
  lsu_spu_ld_asop_ff.field("si").connect(lsu_spu_ld_asop_ff_si);

  const spu_wen_ma_st_req_ff = m.instance("spu_wen_ma_st_req_ff", dff_sModule, { SIZE: 1 });
  spu_wen_ma_st_req_ff.field("din").connect(spu_lsu_store_req);
  spu_wen_ma_st_req_ff.field("clk").connect(rclk);
  spu_wen_ma_st_req_q.connect(spu_wen_ma_st_req_ff.field("q"));
  spu_wen_ma_st_req_ff.field("se").connect(se);
  spu_wen_ma_st_req_ff.field("si").connect(spu_wen_ma_st_req_ff_si);

  const maln_vld_bit_ff = m.instance("maln_vld_bit_ff", dffre_sModule, { SIZE: 1 });
  maln_vld_bit_ff.field("din").connect(maln_vld_bit_ff_din);
  maln_vld_bit_ff.field("rst").connect(reset_vld_maln);
  maln_vld_bit_ff.field("en").connect(spu_wen_maln_wen_local);
  maln_vld_bit_ff.field("clk").connect(rclk);
  spu_wen_vld_maln.connect(maln_vld_bit_ff.field("q"));
  maln_vld_bit_ff.field("se").connect(se);
  maln_vld_bit_ff.field("si").connect(maln_vld_bit_ff_si);

  const lsu_spu_strm_ff = m.instance("lsu_spu_strm_ff", dff_s_4Module, { SIZE: 2 });
  lsu_spu_strm_ff.field("din").connect(lsu_spu_strm_ack_cmplt);
  lsu_spu_strm_ff.field("clk").connect(rclk);
  lsu_spu_strm_ff_q.connect(lsu_spu_strm_ff.field("q"));
  lsu_spu_strm_ff.field("se").connect(se);
  lsu_spu_strm_ff.field("si").connect(lsu_spu_strm_ff_si);

  const lsu_spu_st_ackvld_ff = m.instance("lsu_spu_st_ackvld_ff", dff_sModule, { SIZE: 1 });
  lsu_spu_st_ackvld_ff.field("din").connect(lsu_spu_st_ackvld);
  lsu_spu_st_ackvld_ff.field("clk").connect(rclk);
  lsu_spu_st_ackvld_q.connect(lsu_spu_st_ackvld_ff.field("q"));
  lsu_spu_st_ackvld_ff.field("se").connect(se);
  lsu_spu_st_ackvld_ff.field("si").connect(lsu_spu_st_ackvld_ff_si);

  const spu_wen_ma_st_req_q_ff = m.instance("spu_wen_ma_st_req_q_ff", dff_sModule, { SIZE: 1 });
  spu_wen_ma_st_req_q_ff.field("din").connect(spu_wen_ma_st_req_q);
  spu_wen_ma_st_req_q_ff.field("clk").connect(rclk);
  spu_wen_ma_st_req_qq.connect(spu_wen_ma_st_req_q_ff.field("q"));
  spu_wen_ma_st_req_q_ff.field("se").connect(se);
  spu_wen_ma_st_req_q_ff.field("si").connect(spu_wen_ma_st_req_q_ff_si);

  const ma_stack_cntr_ff = m.instance("ma_stack_cntr_ff", dffre_s_88Module, { SIZE: 6 });
  ma_stack_cntr_ff.field("din").connect(ma_stack_incrdecr_val);
  ma_stack_cntr_ff.field("rst").connect(reset);
  ma_stack_cntr_ff.field("en").connect(ma_stack_cntr_wen);
  ma_stack_cntr_ff.field("clk").connect(rclk);
  ma_stack_cntr_ff_q.connect(ma_stack_cntr_ff.field("q"));
  ma_stack_cntr_ff.field("se").connect(se);
  ma_stack_cntr_ff.field("si").connect(ma_stack_cntr_ff_si);

  const ldstreq_misc_mx = m.instance("ldstreq_misc_mx", dp_mux2es_244Module, { SIZE: 19 });
  ldstreq_misc_mx_dout.connect(ldstreq_misc_mx.field("dout"));
  ldstreq_misc_mx.field("in0").connect(ldstreq_misc_mx_in0);
  ldstreq_misc_mx.field("in1").connect(ldstreq_misc_mx_in1);
  ldstreq_misc_mx.field("sel").connect(spu_lsu_store_req);

  const spu_wen_ma_unc_err_decode_part = l2_err_q.bits(1);
  m.at(source, 153, () => spu_wen_ma_unc_err_decode.connect(spu_wen_ma_unc_err_decode_part.and(spu_wen_maln_wen_local_q)));
  m.at(source, 155, () => spu_wen_ma_unc_err_pulse.connect(spu_wen_ma_unc_err_decode));
  m.at(source, 157, () => spu_wen_ma_cor_err.connect(spu_wen_ma_unc_err_decode_part.not().and(l2_err_q.bits(0)).and(spu_wen_maln_wen_local_q)));
  m.at(source, 168, () => spu_wen_ldst_pcx_vld.connect(spu_mald_ldreq.or(spu_mactl_streq)));
  m.at(source, 170, () => spu_lsu_load_req.connect(spu_mald_ldreq));
  m.at(source, 171, () => spu_lsu_store_req.connect(spu_mactl_streq));
  m.at(source, 222, () => load_rtntyp.connect(lsu_spu_vload_rtntyp.eq(m.lit(2, 4))));
  m.at(source, 233, () => spu_wen_maln_wen.connect(lsu_spu_vload_vld.and(load_rtntyp)));
  m.at(source, 235, () => spu_wen_maln_wen_local.connect(spu_wen_maln_wen));
  m.at(source, 243, () => spu_wen_mast_ack_prequal.connect(lsu_spu_st_ack_tid_q.eq(m.lit(0, 2)).and(lsu_spu_st_asop_q).and(spu_lsu_store_req)));
  m.at(source, 246, () => spu_wen_mast_ack.connect(lsu_spu_st_ackvld.and(spu_wen_mast_ack_prequal)));
  const spu_wen_mald_ack_prequal_part = lsu_spu_ld_ack_tid_q.eq(m.lit(0, 2)).and(lsu_spu_ld_asop_q).and(spu_lsu_load_req);
  m.at(source, 249, () => spu_wen_mald_ack_prequal.connect(spu_wen_mald_ack_prequal_part.and(spu_lsu_store_req.not())));
  m.at(source, 252, () => spu_wen_mald_ack.connect(lsu_spu_ld_ackvld.and(spu_wen_mald_ack_prequal)));
  m.at(source, 260, () => spu_wen_ma_reset.connect(reset));
  m.at(source, 264, () => reset_vld_maln.connect(spu_wen_ma_reset.or(spu_mald_rstln).or(spu_mald_done)));
  m.at(source, 306, () => ma_stack_decr_sel.connect(lsu_spu_strm_ack_cmplt_q.bits(0).or(lsu_spu_strm_ack_cmplt_q.bits(1))));
  m.at(source, 309, () => ma_stack_incr_sel.connect(spu_wen_ma_st_req_qq.and(lsu_spu_st_ackvld_q)));
  m.at(source, 312, () => ma_stack_cntr_wen.connect(ma_stack_incr_sel.or(ma_stack_decr_sel)));
  const ma_stack_incrdecr_val_part = ma_stack_cntr_q.add(m.cat(m.lit(0, 5), ma_stack_incr_sel)).resize(6);
  m.at(source, 335, () => ma_stack_incrdecr_val.connect(ma_stack_incrdecr_val_part.sub(m.cat(m.lit(0, 4), lsu_spu_strm_ack_cmplt_q)).resize(6)));
  m.at(source, 345, () => spu_wen_allma_stacks_ok.connect(ma_stack_cntr_q.orR().not()));
  l2_err_ff_din.connect(m.cat(l2_err, spu_wen_maln_wen_local));
  m.at(source, 150, () => spu_wen_maln_wen_local_q.connect(l2_err_ff_q.bits(0)));
  m.at(source, 150, () => l2_err_q.connect(l2_err_ff_q.bits(2, 1)));
  l2_err_ff_si.connect(m.lit(0, 3));
  ma_unc_err_ff_din.connect(m.lit(1, 1));
  ma_unc_err_ff_rst.connect(reset.or(spu_mactl_uncerr_rst));
  ma_unc_err_ff_si.connect(m.lit(0, 1));
  m.at(source, 178, () => lsu_spu_st_ack_tid_q.connect(lsu_spu_st_ack_tid_ff_q));
  lsu_spu_st_ack_tid_ff_si.connect(m.lit(0, 2));
  lsu_spu_st_asop_ff_si.connect(m.lit(0, 1));
  m.at(source, 191, () => lsu_spu_ld_ack_tid_q.connect(lsu_spu_ld_ack_tid_ff_q));
  lsu_spu_ld_ack_tid_ff_si.connect(m.lit(0, 2));
  lsu_spu_ld_asop_ff_si.connect(m.lit(0, 1));
  spu_wen_ma_st_req_ff_si.connect(m.lit(0, 1));
  maln_vld_bit_ff_din.connect(m.lit(1, 1));
  maln_vld_bit_ff_si.connect(m.lit(0, 1));
  m.at(source, 290, () => lsu_spu_strm_ack_cmplt_q.connect(lsu_spu_strm_ff_q));
  lsu_spu_strm_ff_si.connect(m.lit(0, 2));
  lsu_spu_st_ackvld_ff_si.connect(m.lit(0, 1));
  spu_wen_ma_st_req_q_ff_si.connect(m.lit(0, 1));
  m.at(source, 340, () => ma_stack_cntr_q.connect(ma_stack_cntr_ff_q));
  ma_stack_cntr_ff_si.connect(m.lit(0, 6));
  m.at(source, 355, () => spu_wen_pckt_req.connect(ldstreq_misc_mx_dout));
  ldstreq_misc_mx_in0.connect(m.cat(m.lit(9, 6), cpuid, m.lit(0, 1), m.lit(0, 1), m.lit(4, 8)));
  ldstreq_misc_mx_in1.connect(m.cat(m.lit(11, 6), cpuid, m.lit(0, 1), m.lit(0, 1), m.lit(16, 8)));
}));
