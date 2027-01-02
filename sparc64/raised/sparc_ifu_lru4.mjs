// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_ifu_lru4.v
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
// T1-CPU/ifu/sparc_ifu_lru4.v:30 (fixed configuration)
import { defineModule } from '@circt/circt';
import dp_buffer_239Module from './dp_buffer_239.mjs';
import dff_s_5Module from './dff_s_5.mjs';
import mux4ds_9Module from './mux4ds_9.mjs';

const source = "T1-CPU/ifu/sparc_ifu_lru4.v";
export default defineModule("sparc_ifu_lru4", m => m.at(source, 30, () => {
  const grant_vec = m.output("grant_vec", 4);
  const so = m.output("so", 1);
  const clk = m.input("clk", 1);
  const reset = m.input("reset", 1);
  const se = m.input("se", 1);
  const si = m.input("si", 1);
  const recent_vec = m.input("recent_vec", 4);
  const load_recent = m.input("load_recent", 1);
  const req_vec = m.input("req_vec", 4);
  const spec_vec = m.input("spec_vec", 4);
  const use_spec = m.input("use_spec", 1);

  const used0 = m.wire("used0", 4);
  const used1 = m.wire("used1", 4);
  const used2 = m.wire("used2", 4);
  const used3 = m.wire("used3", 4);
  const used23 = m.wire("used23", 4);
  const used23_nxt = m.wire("used23_nxt", 4);
  const used0_buf = m.wire("used0_buf", 4);
  const used1_buf = m.wire("used1_buf", 4);
  const used2_buf = m.wire("used2_buf", 4);
  const used3_buf = m.wire("used3_buf", 4);
  const sp_used0 = m.wire("sp_used0", 4);
  const sp_used1 = m.wire("sp_used1", 4);
  const sp_used2 = m.wire("sp_used2", 4);
  const sp_used3 = m.wire("sp_used3", 4);
  const nosp_used0 = m.wire("nosp_used0", 4);
  const nosp_used1 = m.wire("nosp_used1", 4);
  const nosp_used2 = m.wire("nosp_used2", 4);
  const nosp_used3 = m.wire("nosp_used3", 4);
  const used0_calc = m.wire("used0_calc", 4);
  const used0_nxt = m.wire("used0_nxt", 4);
  const used1_calc = m.wire("used1_calc", 4);
  const used1_nxt = m.wire("used1_nxt", 4);
  const used2_calc = m.wire("used2_calc", 4);
  const used2_nxt = m.wire("used2_nxt", 4);
  const used3_calc = m.wire("used3_calc", 4);
  const used3_nxt = m.wire("used3_nxt", 4);
  const hit1 = m.wire("hit1", 1);
  const hit2 = m.wire("hit2", 1);
  const hit3 = m.wire("hit3", 1);
  const nospec_grant = m.wire("nospec_grant", 4);
  const spec_grant = m.wire("spec_grant", 4);
  const reqhit1 = m.wire("reqhit1", 1);
  const reqhit2 = m.wire("reqhit2", 1);
  const reqhit3 = m.wire("reqhit3", 1);
  const reqhit23 = m.wire("reqhit23", 1);
  const spechit1 = m.wire("spechit1", 1);
  const spechit2 = m.wire("spechit2", 1);
  const spechit3 = m.wire("spechit3", 1);
  const spechit23 = m.wire("spechit23", 1);
  const sel_u0 = m.wire("sel_u0", 1);
  const sel_u1 = m.wire("sel_u1", 1);
  const sel_u2 = m.wire("sel_u2", 1);
  const sel_u3 = m.wire("sel_u3", 1);
  const sel_su0 = m.wire("sel_su0", 1);
  const sel_su1 = m.wire("sel_su1", 1);
  const sel_su2 = m.wire("sel_su2", 1);
  const sel_su3 = m.wire("sel_su3", 1);
  const use0_reg_si = m.wire("use0_reg_si", 4);
  const use1_reg_si = m.wire("use1_reg_si", 4);
  const use2_reg_si = m.wire("use2_reg_si", 4);
  const use3_reg_si = m.wire("use3_reg_si", 4);
  const use23_reg_si = m.wire("use23_reg_si", 4);

  const use_buf0 = m.instance("use_buf0", dp_buffer_239Module, { SIZE: 4 });
  used0_buf.connect(use_buf0.field("dout"));
  use_buf0.field("in").connect(used0);

  const use_buf1 = m.instance("use_buf1", dp_buffer_239Module, { SIZE: 4 });
  used1_buf.connect(use_buf1.field("dout"));
  use_buf1.field("in").connect(used1);

  const use_buf2 = m.instance("use_buf2", dp_buffer_239Module, { SIZE: 4 });
  used2_buf.connect(use_buf2.field("dout"));
  use_buf2.field("in").connect(used2);

  const use_buf3 = m.instance("use_buf3", dp_buffer_239Module, { SIZE: 4 });
  used3_buf.connect(use_buf3.field("dout"));
  use_buf3.field("in").connect(used3);

  const use0_reg = m.instance("use0_reg", dff_s_5Module, { SIZE: 4 });
  use0_reg.field("din").connect(used0_nxt);
  use0_reg.field("clk").connect(clk);
  used0.connect(use0_reg.field("q"));
  use0_reg.field("se").connect(se);
  use0_reg.field("si").connect(use0_reg_si);

  const use1_reg = m.instance("use1_reg", dff_s_5Module, { SIZE: 4 });
  use1_reg.field("din").connect(used1_nxt);
  use1_reg.field("clk").connect(clk);
  used1.connect(use1_reg.field("q"));
  use1_reg.field("se").connect(se);
  use1_reg.field("si").connect(use1_reg_si);

  const use2_reg = m.instance("use2_reg", dff_s_5Module, { SIZE: 4 });
  use2_reg.field("din").connect(used2_nxt);
  use2_reg.field("clk").connect(clk);
  used2.connect(use2_reg.field("q"));
  use2_reg.field("se").connect(se);
  use2_reg.field("si").connect(use2_reg_si);

  const use3_reg = m.instance("use3_reg", dff_s_5Module, { SIZE: 4 });
  use3_reg.field("din").connect(used3_nxt);
  use3_reg.field("clk").connect(clk);
  used3.connect(use3_reg.field("q"));
  use3_reg.field("se").connect(se);
  use3_reg.field("si").connect(use3_reg_si);

  const use23_reg = m.instance("use23_reg", dff_s_5Module, { SIZE: 4 });
  use23_reg.field("din").connect(used23_nxt);
  use23_reg.field("clk").connect(clk);
  used23.connect(use23_reg.field("q"));
  use23_reg.field("se").connect(se);
  use23_reg.field("si").connect(use23_reg_si);

  const nsgnt_mux = m.instance("nsgnt_mux", mux4ds_9Module, { SIZE: 4 });
  nospec_grant.connect(nsgnt_mux.field("dout"));
  nsgnt_mux.field("in0").connect(nosp_used0);
  nsgnt_mux.field("in1").connect(nosp_used1);
  nsgnt_mux.field("in2").connect(nosp_used2);
  nsgnt_mux.field("in3").connect(nosp_used3);
  nsgnt_mux.field("sel0").connect(sel_u0);
  nsgnt_mux.field("sel1").connect(sel_u1);
  nsgnt_mux.field("sel2").connect(sel_u2);
  nsgnt_mux.field("sel3").connect(sel_u3);

  const sgnt_mux = m.instance("sgnt_mux", mux4ds_9Module, { SIZE: 4 });
  spec_grant.connect(sgnt_mux.field("dout"));
  sgnt_mux.field("in0").connect(sp_used0);
  sgnt_mux.field("in1").connect(sp_used1);
  sgnt_mux.field("in2").connect(sp_used2);
  sgnt_mux.field("in3").connect(sp_used3);
  sgnt_mux.field("sel0").connect(sel_su0);
  sgnt_mux.field("sel1").connect(sel_su1);
  sgnt_mux.field("sel2").connect(sel_su2);
  sgnt_mux.field("sel3").connect(sel_su3);

  const hit1_part = recent_vec.bits(3);
  const hit1_part_1 = recent_vec.bits(2);
  const hit1_part_2 = recent_vec.bits(1);
  const hit1_part_3 = recent_vec.bits(0);
  const hit1_part_4 = used1_buf.bits(0).and(hit1_part_3).or(used1_buf.bits(1).and(hit1_part_2));
  const hit1_part_5 = hit1_part_4.or(used1_buf.bits(2).and(hit1_part_1)).or(used1_buf.bits(3).and(hit1_part));
  m.at(source, 126, () => hit1.connect(hit1_part_5.and(load_recent)));
  const hit2_part = used2_buf.bits(0).and(hit1_part_3).or(used2_buf.bits(1).and(hit1_part_2));
  const hit2_part_1 = hit2_part.or(used2_buf.bits(2).and(hit1_part_1)).or(used2_buf.bits(3).and(hit1_part));
  m.at(source, 131, () => hit2.connect(hit2_part_1.and(load_recent)));
  const hit3_part = used3_buf.bits(0).and(hit1_part_3).or(used3_buf.bits(1).and(hit1_part_2));
  const hit3_part_1 = hit3_part.or(used3_buf.bits(2).and(hit1_part_1)).or(used3_buf.bits(3).and(hit1_part));
  m.at(source, 136, () => hit3.connect(hit3_part_1.and(load_recent)));
  m.at(source, 142, () => used0_calc.connect(m.mux(load_recent, recent_vec, used0_buf)));
  const used1_calc_part = hit3.or(hit2);
  m.at(source, 143, () => used1_calc.connect(m.mux(used1_calc_part.or(hit1), used0_buf, used1_buf)));
  m.at(source, 144, () => used2_calc.connect(m.mux(used1_calc_part, used1_buf, used2_buf)));
  m.at(source, 145, () => used3_calc.connect(m.mux(hit3, used2_buf, used3_buf)));
  m.at(source, 147, () => used0_nxt.connect(m.mux(reset, m.lit(1, 4), used0_calc)));
  m.at(source, 148, () => used1_nxt.connect(m.mux(reset, m.lit(2, 4), used1_calc)));
  m.at(source, 149, () => used2_nxt.connect(m.mux(reset, m.lit(4, 4), used2_calc)));
  m.at(source, 150, () => used3_nxt.connect(m.mux(reset, m.lit(8, 4), used3_calc)));
  m.at(source, 170, () => used23_nxt.connect(used2_nxt.or(used3_nxt)));
  const reqhit1_part = req_vec.bits(3);
  const reqhit1_part_1 = used1.bits(3);
  const reqhit1_part_2 = req_vec.bits(2);
  const reqhit1_part_3 = used1.bits(2);
  const reqhit1_part_4 = req_vec.bits(1);
  const reqhit1_part_5 = used1.bits(1);
  const reqhit1_part_6 = req_vec.bits(0);
  const reqhit1_part_7 = used1.bits(0);
  const reqhit1_part_8 = reqhit1_part_7.and(reqhit1_part_6).or(reqhit1_part_5.and(reqhit1_part_4));
  m.at(source, 185, () => reqhit1.connect(reqhit1_part_8.or(reqhit1_part_3.and(reqhit1_part_2)).or(reqhit1_part_1.and(reqhit1_part))));
  const reqhit2_part = used2.bits(3);
  const reqhit2_part_1 = used2.bits(2);
  const reqhit2_part_2 = used2.bits(1);
  const reqhit2_part_3 = used2.bits(0);
  const reqhit2_part_4 = reqhit2_part_3.and(reqhit1_part_6).or(reqhit2_part_2.and(reqhit1_part_4));
  m.at(source, 190, () => reqhit2.connect(reqhit2_part_4.or(reqhit2_part_1.and(reqhit1_part_2)).or(reqhit2_part.and(reqhit1_part))));
  const reqhit3_part = used3.bits(3);
  const reqhit3_part_1 = used3.bits(2);
  const reqhit3_part_2 = used3.bits(1);
  const reqhit3_part_3 = used3.bits(0);
  const reqhit3_part_4 = reqhit3_part_3.and(reqhit1_part_6).or(reqhit3_part_2.and(reqhit1_part_4));
  m.at(source, 195, () => reqhit3.connect(reqhit3_part_4.or(reqhit3_part_1.and(reqhit1_part_2)).or(reqhit3_part.and(reqhit1_part))));
  const reqhit23_part = used23.bits(3);
  const reqhit23_part_1 = used23.bits(2);
  const reqhit23_part_2 = used23.bits(1);
  const reqhit23_part_3 = used23.bits(0);
  const reqhit23_part_4 = reqhit23_part_3.and(reqhit1_part_6).or(reqhit23_part_2.and(reqhit1_part_4));
  m.at(source, 200, () => reqhit23.connect(reqhit23_part_4.or(reqhit23_part_1.and(reqhit1_part_2)).or(reqhit23_part.and(reqhit1_part))));
  m.at(source, 205, () => sel_u3.connect(reqhit3));
  m.at(source, 206, () => sel_u2.connect(reqhit3.not().and(reqhit2)));
  const sel_u1_part = reqhit23.not();
  m.at(source, 207, () => sel_u1.connect(sel_u1_part.and(reqhit1)));
  m.at(source, 208, () => sel_u0.connect(sel_u1_part.and(reqhit1.not())));
  const nosp_used0_part = m.cat(...Array(4).fill(use_spec.not()));
  m.at(source, 210, () => nosp_used0.connect(used0.and(nosp_used0_part)));
  m.at(source, 211, () => nosp_used1.connect(used1.and(nosp_used0_part)));
  m.at(source, 212, () => nosp_used2.connect(used2.and(nosp_used0_part)));
  m.at(source, 213, () => nosp_used3.connect(used3.and(nosp_used0_part)));
  const spechit1_part = spec_vec.bits(3);
  const spechit1_part_1 = spec_vec.bits(2);
  const spechit1_part_2 = spec_vec.bits(1);
  const spechit1_part_3 = spec_vec.bits(0);
  const spechit1_part_4 = reqhit1_part_7.and(spechit1_part_3).or(reqhit1_part_5.and(spechit1_part_2));
  m.at(source, 225, () => spechit1.connect(spechit1_part_4.or(reqhit1_part_3.and(spechit1_part_1)).or(reqhit1_part_1.and(spechit1_part))));
  const spechit2_part = reqhit2_part_3.and(spechit1_part_3).or(reqhit2_part_2.and(spechit1_part_2));
  m.at(source, 230, () => spechit2.connect(spechit2_part.or(reqhit2_part_1.and(spechit1_part_1)).or(reqhit2_part.and(spechit1_part))));
  const spechit3_part = reqhit3_part_3.and(spechit1_part_3).or(reqhit3_part_2.and(spechit1_part_2));
  m.at(source, 235, () => spechit3.connect(spechit3_part.or(reqhit3_part_1.and(spechit1_part_1)).or(reqhit3_part.and(spechit1_part))));
  const spechit23_part = reqhit23_part_3.and(spechit1_part_3).or(reqhit23_part_2.and(spechit1_part_2));
  m.at(source, 240, () => spechit23.connect(spechit23_part.or(reqhit23_part_1.and(spechit1_part_1)).or(reqhit23_part.and(spechit1_part))));
  m.at(source, 245, () => sel_su3.connect(spechit3));
  m.at(source, 246, () => sel_su2.connect(spechit3.not().and(spechit2)));
  const sel_su1_part = spechit23.not();
  m.at(source, 247, () => sel_su1.connect(sel_su1_part.and(spechit1)));
  m.at(source, 248, () => sel_su0.connect(sel_su1_part.and(spechit1.not())));
  const sp_used0_part = m.cat(...Array(4).fill(use_spec));
  m.at(source, 250, () => sp_used0.connect(used0.and(sp_used0_part)));
  m.at(source, 251, () => sp_used1.connect(used1.and(sp_used0_part)));
  m.at(source, 252, () => sp_used2.connect(used2.and(sp_used0_part)));
  m.at(source, 253, () => sp_used3.connect(used3.and(sp_used0_part)));
  m.at(source, 265, () => grant_vec.connect(spec_grant.or(nospec_grant)));
  use0_reg_si.connect(m.lit(0, 4));
  use1_reg_si.connect(m.lit(0, 4));
  use2_reg_si.connect(m.lit(0, 4));
  use3_reg_si.connect(m.lit(0, 4));
  use23_reg_si.connect(m.lit(0, 4));
  so.connect(m.lit(0, 1));
}));
