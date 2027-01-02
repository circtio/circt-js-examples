// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_ifu_thrcmpl.v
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
// T1-CPU/ifu/sparc_ifu_thrcmpl.v:30 (fixed configuration)
import { defineModule } from '@circt/circt';
import dffr_s_8Module from './dffr_s_8.mjs';

const source = "T1-CPU/ifu/sparc_ifu_thrcmpl.v";
export default defineModule("sparc_ifu_thrcmpl", m => m.at(source, 30, () => {
  const completion = m.output("completion", 4);
  const wm_imiss = m.output("wm_imiss", 4);
  const wm_other = m.output("wm_other", 4);
  const clk = m.input("clk", 1);
  const se = m.input("se", 1);
  const si = m.input("si", 1);
  const reset = m.input("reset", 1);
  const fcl_ifq_icmiss_s1 = m.input("fcl_ifq_icmiss_s1", 1);
  const erb_dtu_ifeterr_d1 = m.input("erb_dtu_ifeterr_d1", 1);
  const sw_cond_s = m.input("sw_cond_s", 1);
  const en_spec_g = m.input("en_spec_g", 1);
  const atr_s = m.input("atr_s", 1);
  const dtu_fcl_thr_active = m.input("dtu_fcl_thr_active", 4);
  const ifq_dtu_thrrdy = m.input("ifq_dtu_thrrdy", 4);
  const ifq_dtu_pred_rdy = m.input("ifq_dtu_pred_rdy", 4);
  const exu_lop_done = m.input("exu_lop_done", 4);
  const branch_done_d = m.input("branch_done_d", 4);
  const fixedop_done = m.input("fixedop_done", 4);
  const ldmiss = m.input("ldmiss", 4);
  const spec_ld_d = m.input("spec_ld_d", 4);
  const trap = m.input("trap", 4);
  const retr_thr_wakeup = m.input("retr_thr_wakeup", 4);
  const flush_wake_w2 = m.input("flush_wake_w2", 4);
  const ldhit_thr = m.input("ldhit_thr", 4);
  const spec_ld_g = m.input("spec_ld_g", 4);
  const clear_wmo_e = m.input("clear_wmo_e", 1);
  const wm_stbwait = m.input("wm_stbwait", 4);
  const stb_retry = m.input("stb_retry", 4);
  const rst_thread = m.input("rst_thread", 4);
  const trap_thrrdy = m.input("trap_thrrdy", 4);
  const thr_s2 = m.input("thr_s2", 4);
  const thr_e = m.input("thr_e", 4);
  const thr_s1 = m.input("thr_s1", 4);
  const fp_thrrdy = m.input("fp_thrrdy", 4);
  const lsu_ifu_ldst_cmplt = m.input("lsu_ifu_ldst_cmplt", 4);
  const sta_done_e = m.input("sta_done_e", 1);
  const killed_inst_done_e = m.input("killed_inst_done_e", 1);

  const wmi_nxt = m.wire("wmi_nxt", 4);
  const wmo_nxt = m.wire("wmo_nxt", 4);
  const clr_wmo_thr_e = m.wire("clr_wmo_thr_e", 4);
  const ldst_thrrdy = m.wire("ldst_thrrdy", 4);
  const ld_thrrdy = m.wire("ld_thrrdy", 4);
  const sta_thrrdy = m.wire("sta_thrrdy", 4);
  const killed_thrrdy = m.wire("killed_thrrdy", 4);
  const pred_ifq_rdy = m.wire("pred_ifq_rdy", 4);
  const imiss_thrrdy = m.wire("imiss_thrrdy", 4);
  const other_thrrdy = m.wire("other_thrrdy", 4);
  const wmi_ff_si = m.wire("wmi_ff_si", 4);
  const wmo_ff_si = m.wire("wmo_ff_si", 4);

  const wmi_ff = m.instance("wmi_ff", dffr_s_8Module, { SIZE: 4 });
  wmi_ff.field("din").connect(wmi_nxt);
  wmi_ff.field("clk").connect(clk);
  wmi_ff.field("rst").connect(reset);
  wm_imiss.connect(wmi_ff.field("q"));
  wmi_ff.field("se").connect(se);
  wmi_ff.field("si").connect(wmi_ff_si);

  const wmo_ff = m.instance("wmo_ff", dffr_s_8Module, { SIZE: 4 });
  wmo_ff.field("din").connect(wmo_nxt);
  wmo_ff.field("clk").connect(clk);
  wmo_ff.field("rst").connect(reset);
  wm_other.connect(wmo_ff.field("q"));
  wmo_ff.field("se").connect(se);
  wmo_ff.field("si").connect(wmo_ff_si);

  const wmi_nxt_part = m.cat(...Array(4).fill(fcl_ifq_icmiss_s1)).and(thr_s1).or(m.cat(...Array(4).fill(erb_dtu_ifeterr_d1)).and(thr_e));
  m.at(source, 141, () => wmi_nxt.connect(wmi_nxt_part.or(wm_imiss.and(imiss_thrrdy.not()))));
  m.at(source, 146, () => clr_wmo_thr_e.connect(m.cat(...Array(4).fill(clear_wmo_e)).and(thr_e)));
  const wmo_nxt_part = wm_other.and(dtu_fcl_thr_active).and(other_thrrdy.or(spec_ld_d).or(clr_wmo_thr_e).not());
  const wmo_nxt_part_1 = m.cat(...Array(4).fill(sw_cond_s)).and(thr_s2).and(clr_wmo_thr_e.not());
  const wmo_nxt_part_2 = wmo_nxt_part_1.or(trap).or(ldmiss).and(dtu_fcl_thr_active).or(rst_thread);
  m.at(source, 148, () => wmo_nxt.connect(wmo_nxt_part_2.or(wmo_nxt_part)));
  m.at(source, 160, () => ldst_thrrdy.connect(lsu_ifu_ldst_cmplt.and(spec_ld_g.not())));
  m.at(source, 161, () => ld_thrrdy.connect(ldhit_thr.and(m.cat(...Array(4).fill(en_spec_g.not())))));
  m.at(source, 162, () => sta_thrrdy.connect(thr_e.and(m.cat(...Array(4).fill(sta_done_e)))));
  m.at(source, 163, () => killed_thrrdy.connect(thr_e.and(m.cat(...Array(4).fill(killed_inst_done_e)))));
  const other_thrrdy_part = ldst_thrrdy.or(branch_done_d).or(ld_thrrdy).or(exu_lop_done).or(fixedop_done);
  const other_thrrdy_part_1 = other_thrrdy_part.or(killed_thrrdy).or(retr_thr_wakeup).or(flush_wake_w2);
  m.at(source, 166, () => other_thrrdy.connect(other_thrrdy_part_1.or(fp_thrrdy).or(sta_thrrdy).or(trap_thrrdy)));
  m.at(source, 179, () => pred_ifq_rdy.connect(ifq_dtu_pred_rdy.and(m.cat(...Array(4).fill(atr_s.not()))).and(dtu_fcl_thr_active)));
  m.at(source, 180, () => imiss_thrrdy.connect(pred_ifq_rdy.or(ifq_dtu_thrrdy)));
  const completion_part = imiss_thrrdy.or(wm_imiss.not()).and(other_thrrdy.or(wm_other.not()));
  m.at(source, 193, () => completion.connect(completion_part.and(stb_retry.or(wm_stbwait.not())).and(wm_imiss.or(wm_other).or(wm_stbwait))));
  wmi_ff_si.connect(m.lit(0, 4));
  wmo_ff_si.connect(m.lit(0, 4));
}));
