// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_ifu_milfsm.v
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
// T1-CPU/ifu/sparc_ifu_milfsm.v:47 (fixed configuration)
import { defineModule } from '@circt/circt';
import dffr_s_8Module from './dffr_s_8.mjs';
import dffr_s_7Module from './dffr_s_7.mjs';
import dffr_s_48Module from './dffr_s_48.mjs';
import dff_sModule from './dff_s.mjs';

const source = "T1-CPU/ifu/sparc_ifu_milfsm.v";
export default defineModule("sparc_ifu_milfsm", m => m.at(source, 47, () => {
  const so = m.output("so", 1);
  const fsm_ifc_errreq = m.output("fsm_ifc_errreq", 1);
  const fsm_ifc_wrt_tir = m.output("fsm_ifc_wrt_tir", 1);
  const fsm_ifc_comp_valid = m.output("fsm_ifc_comp_valid", 1);
  const fsm_ifc_mil_valid = m.output("fsm_ifc_mil_valid", 1);
  const fsm_ifc_mil_cancel = m.output("fsm_ifc_mil_cancel", 1);
  const fsm_ifc_thr_ready = m.output("fsm_ifc_thr_ready", 1);
  const fsm_ifc_pred_rdy = m.output("fsm_ifc_pred_rdy", 1);
  const fsm_ifc_pcxreq = m.output("fsm_ifc_pcxreq", 1);
  const fsm_ifc_addrbit4_i2 = m.output("fsm_ifc_addrbit4_i2", 1);
  const fsm_ifc_milchld = m.output("fsm_ifc_milchld", 3);
  const fsm_ifc_milstate = m.output("fsm_ifc_milstate", 4);
  const ifc_fsm_can_thisthr = m.input("ifc_fsm_can_thisthr", 1);
  const ifc_fsm_fill_thisthr_i2 = m.input("ifc_fsm_fill_thisthr_i2", 1);
  const ifc_fsm_wr_complete_f = m.input("ifc_fsm_wr_complete_f", 1);
  const ifqadv_i2 = m.input("ifqadv_i2", 1);
  const ifd_ifc_4bpkt_i2 = m.input("ifd_ifc_4bpkt_i2", 1);
  const fcl_ifq_thr_s1 = m.input("fcl_ifq_thr_s1", 2);
  const ifc_fsm_imiss_thisthr_s = m.input("ifc_fsm_imiss_thisthr_s", 1);
  const ifc_fsm_milhit_s = m.input("ifc_fsm_milhit_s", 1);
  const ifc_fsm_hiton_thismil_s = m.input("ifc_fsm_hiton_thismil_s", 1);
  const ifc_fsm_pcxaccept_thisthr = m.input("ifc_fsm_pcxaccept_thisthr", 1);
  const ifc_fsm_miladdr4 = m.input("ifc_fsm_miladdr4", 1);
  const clk = m.input("clk", 1);
  const se = m.input("se", 1);
  const si = m.input("si", 1);
  const reset = m.input("reset", 1);
  const ifc_fsm_err_thisthr = m.input("ifc_fsm_err_thisthr", 1);

  const next_state = m.wire("next_state", 4);
  const milstate = m.wire("milstate", 4);
  const local_milchld = m.wire("local_milchld", 3);
  const milchld_valid = m.wire("milchld_valid", 1);
  const fill_this16b = m.wire("fill_this16b", 1);
  const cancel_mil = m.wire("cancel_mil", 1);
  const cancel_next = m.wire("cancel_next", 1);
  const err_pending = m.wire("err_pending", 1);
  const err_pending_next = m.wire("err_pending_next", 1);
  const valid_d1 = m.wire("valid_d1", 1);
  const valid_i2 = m.wire("valid_i2", 1);
  const next_milchld = m.wire("next_milchld", 3);
  const milst_reg_q = m.wire("milst_reg_q", 4);
  const milst_reg_si = m.wire("milst_reg_si", 4);
  const can_ff_si = m.wire("can_ff_si", 1);
  const err_ff_si = m.wire("err_ff_si", 1);
  const milchld_reg_si = m.wire("milchld_reg_si", 3);
  const vld_ff_si = m.wire("vld_ff_si", 1);
  const next_milchld_1_0 = m.wire("next_milchld_1_0", 2);
  const next_milchld_2_2 = m.wire("next_milchld_2_2", 1);
  const fsm_ifc_milchld_1_0 = m.wire("fsm_ifc_milchld_1_0", 2);
  const fsm_ifc_milchld_2_2 = m.wire("fsm_ifc_milchld_2_2", 1);

  const milst_reg = m.instance("milst_reg", dffr_s_8Module, { SIZE: 4 });
  milst_reg.field("din").connect(next_state);
  milst_reg.field("clk").connect(clk);
  milst_reg.field("rst").connect(reset);
  milst_reg_q.connect(milst_reg.field("q"));
  milst_reg.field("se").connect(se);
  milst_reg.field("si").connect(milst_reg_si);

  const can_ff = m.instance("can_ff", dffr_s_7Module, { SIZE: 1 });
  can_ff.field("din").connect(cancel_next);
  can_ff.field("clk").connect(clk);
  can_ff.field("rst").connect(reset);
  cancel_mil.connect(can_ff.field("q"));
  can_ff.field("se").connect(se);
  can_ff.field("si").connect(can_ff_si);

  const err_ff = m.instance("err_ff", dffr_s_7Module, { SIZE: 1 });
  err_ff.field("din").connect(err_pending_next);
  err_ff.field("clk").connect(clk);
  err_ff.field("rst").connect(reset);
  err_pending.connect(err_ff.field("q"));
  err_ff.field("se").connect(se);
  err_ff.field("si").connect(err_ff_si);

  const milchld_reg = m.instance("milchld_reg", dffr_s_48Module, { SIZE: 3 });
  milchld_reg.field("din").connect(next_milchld);
  milchld_reg.field("clk").connect(clk);
  milchld_reg.field("rst").connect(reset);
  local_milchld.connect(milchld_reg.field("q"));
  milchld_reg.field("se").connect(se);
  milchld_reg.field("si").connect(milchld_reg_si);

  const vld_ff = m.instance("vld_ff", dff_sModule, { SIZE: 1 });
  vld_ff.field("din").connect(valid_i2);
  vld_ff.field("clk").connect(clk);
  valid_d1.connect(vld_ff.field("q"));
  vld_ff.field("se").connect(se);
  vld_ff.field("si").connect(vld_ff_si);

  const next_state_part = milstate.eq(m.lit(11, 4));
  const next_state_part_1 = m.mux(next_state_part, m.mux(ifc_fsm_wr_complete_f, m.lit(0, 4), milstate), milstate);
  const next_state_part_2 = milstate.eq(m.lit(9, 4));
  const next_state_part_3 = m.mux(next_state_part_2, m.mux(ifc_fsm_wr_complete_f, m.lit(11, 4), milstate), next_state_part_1);
  const next_state_part_4 = ifd_ifc_4bpkt_i2.not();
  const next_state_part_5 = ifd_ifc_4bpkt_i2.and(ifqadv_i2);
  const next_state_part_6 = m.mux(next_state_part_5, m.lit(0, 4), m.mux(next_state_part_4, m.lit(9, 4), milstate));
  const next_state_part_7 = milstate.eq(m.lit(8, 4));
  const next_state_part_8 = m.mux(next_state_part_7, m.mux(ifc_fsm_fill_thisthr_i2, next_state_part_6, milstate), next_state_part_3);
  const next_state_part_9 = ifc_fsm_pcxaccept_thisthr.and(ifc_fsm_err_thisthr.or(err_pending).not());
  const next_state_part_10 = milstate.eq(m.lit(12, 4));
  const next_state_part_11 = m.mux(next_state_part_10, m.mux(next_state_part_9, m.lit(8, 4), milstate), next_state_part_8);
  const next_state_part_12 = ifc_fsm_milhit_s.and(ifc_fsm_err_thisthr.not());
  const next_state_part_13 = ifc_fsm_err_thisthr.or(ifc_fsm_imiss_thisthr_s);
  const next_state_part_14 = m.mux(next_state_part_13, m.mux(next_state_part_12, m.lit(8, 4), m.lit(12, 4)), milstate);
  const next_state_part_15 = milstate.eq(m.lit(0, 4));
  m.at(source, 141, () => next_state.connect(m.mux(next_state_part_15, next_state_part_14, next_state_part_11)));
  const cancel_next_part = milstate.bits(3);
  const cancel_next_part_1 = cancel_next_part.or(ifc_fsm_imiss_thisthr_s).or(ifc_fsm_err_thisthr);
  m.at(source, 294, () => cancel_next.connect(ifc_fsm_can_thisthr.or(cancel_mil).and(cancel_next_part_1)));
  const err_pending_next_part = cancel_next_part.not();
  const err_pending_next_part_1 = milstate.bits(2);
  const err_pending_next_part_2 = ifc_fsm_err_thisthr.and(err_pending_next_part_1.or(err_pending_next_part));
  m.at(source, 305, () => err_pending_next.connect(err_pending_next_part_2.or(err_pending.and(cancel_next_part)).and(ifc_fsm_pcxaccept_thisthr.not())));
  m.at(source, 316, () => fsm_ifc_errreq.connect(err_pending));
  m.at(source, 335, () => milchld_valid.connect(local_milchld.bits(2).and(cancel_next_part)));
  const fsm_ifc_addrbit4_i2_part = milstate.bits(1);
  const fsm_ifc_addrbit4_i2_part_1 = milstate.bits(0);
  m.at(source, 338, () => fsm_ifc_addrbit4_i2.connect(fsm_ifc_addrbit4_i2_part_1.and(cancel_next_part).and(fsm_ifc_addrbit4_i2_part.or(ifc_fsm_wr_complete_f))));
  m.at(source, 342, () => fill_this16b.connect(fsm_ifc_addrbit4_i2_part_1.xor(ifc_fsm_miladdr4).not().or(ifd_ifc_4bpkt_i2)));
  const fsm_ifc_wrt_tir_part = cancel_next_part.and(err_pending_next_part_1.not()).and(cancel_mil.or(ifc_fsm_can_thisthr).not());
  m.at(source, 348, () => fsm_ifc_wrt_tir.connect(fsm_ifc_wrt_tir_part.and(ifc_fsm_fill_thisthr_i2).and(fill_this16b)));
  m.at(source, 355, () => valid_i2.connect(cancel_next_part.and(fsm_ifc_thr_ready.not())));
  const fsm_ifc_thr_ready_part = cancel_next_part.and(fsm_ifc_addrbit4_i2_part_1);
  const fsm_ifc_thr_ready_part_1 = fsm_ifc_thr_ready_part.and(fsm_ifc_addrbit4_i2_part).and(ifc_fsm_wr_complete_f);
  m.at(source, 363, () => fsm_ifc_thr_ready.connect(fsm_ifc_thr_ready_part_1.or(err_pending_next_part.and(valid_d1))));
  m.at(source, 368, () => fsm_ifc_pred_rdy.connect(fsm_ifc_thr_ready_part.and(ifc_fsm_wr_complete_f.or(fsm_ifc_addrbit4_i2_part))));
  m.at(source, 373, () => fsm_ifc_comp_valid.connect(cancel_next_part.and(fsm_ifc_addrbit4_i2_part_1.not()).and(milchld_valid.not())));
  m.at(source, 377, () => fsm_ifc_mil_valid.connect(cancel_next_part));
  m.at(source, 378, () => fsm_ifc_mil_cancel.connect(cancel_mil));
  m.at(source, 392, () => fsm_ifc_pcxreq.connect(cancel_next_part.and(err_pending_next_part_1)));
  m.at(source, 394, () => fsm_ifc_milstate.connect(milstate));
  m.at(source, 278, () => milstate.connect(milst_reg_q));
  milst_reg_si.connect(m.lit(0, 4));
  can_ff_si.connect(m.lit(0, 1));
  err_ff_si.connect(m.lit(0, 1));
  milchld_reg_si.connect(m.lit(0, 3));
  vld_ff_si.connect(m.lit(0, 1));
  next_milchld_1_0.connect(m.mux(ifc_fsm_hiton_thismil_s, fcl_ifq_thr_s1, fsm_ifc_milchld_1_0));
  next_milchld_2_2.connect(ifc_fsm_hiton_thismil_s.or(fsm_ifc_milchld_2_2.and(cancel_next_part)));
  m.at(source, 323, () => next_milchld.connect(m.cat(next_milchld_2_2, next_milchld_1_0)));
  fsm_ifc_milchld_1_0.connect(local_milchld.bits(1, 0));
  fsm_ifc_milchld_2_2.connect(local_milchld.bits(2).and(cancel_next_part));
  m.at(source, 333, () => fsm_ifc_milchld.connect(m.cat(fsm_ifc_milchld_2_2, fsm_ifc_milchld_1_0)));
  so.connect(m.lit(0, 1));
}));
