// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: fpu_out_ctl.v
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
// T1-FPU/fpu_out_ctl.v:28 (fixed configuration)
import { defineModule } from '@circt/circt';
import dffrl_asyncModule from './dffrl_async.mjs';
import dffre_sModule from './dffre_s.mjs';
import dff_s_32Module from './dff_s_32.mjs';
import dff_s_4Module from './dff_s_4.mjs';
import dff_s_3Module from './dff_s_3.mjs';
import dff_sModule from './dff_s.mjs';

const source = "T1-FPU/fpu_out_ctl.v";
export default defineModule("fpu_out_ctl", m => m.at(source, 28, () => {
  const d8stg_fdiv_in = m.input("d8stg_fdiv_in", 1);
  const m6stg_fmul_in = m.input("m6stg_fmul_in", 1);
  const a6stg_fadd_in = m.input("a6stg_fadd_in", 1);
  const div_id_out_in = m.input("div_id_out_in", 10);
  const m6stg_id_in = m.input("m6stg_id_in", 10);
  const add_id_out_in = m.input("add_id_out_in", 10);
  const arst_l = m.input("arst_l", 1);
  const grst_l = m.input("grst_l", 1);
  const rclk = m.input("rclk", 1);
  const fp_cpx_req_cq = m.output("fp_cpx_req_cq", 8);
  const req_thread = m.output("req_thread", 2);
  const dest_rdy = m.output("dest_rdy", 3);
  const add_dest_rdy = m.output("add_dest_rdy", 1);
  const mul_dest_rdy = m.output("mul_dest_rdy", 1);
  const div_dest_rdy = m.output("div_dest_rdy", 1);
  const se = m.input("se", 1);
  const si = m.input("si", 1);
  const so = m.output("so", 1);

  const reset = m.wire("reset", 1);
  const add_req_in = m.wire("add_req_in", 1);
  const add_req_step = m.wire("add_req_step", 1);
  const add_req = m.wire("add_req", 1);
  const div_req_sel = m.wire("div_req_sel", 1);
  const mul_req_sel = m.wire("mul_req_sel", 1);
  const add_req_sel = m.wire("add_req_sel", 1);
  const out_id = m.wire("out_id", 10);
  const dest_rdy_in = m.wire("dest_rdy_in", 3);
  const out_ctl_rst_l = m.wire("out_ctl_rst_l", 1);
  const dffrl_out_ctl_si = m.wire("dffrl_out_ctl_si", 1);
  const i_add_req_si = m.wire("i_add_req_si", 1);
  const i_fp_cpx_req_cq_din = m.wire("i_fp_cpx_req_cq_din", 8);
  const i_fp_cpx_req_cq_q = m.wire("i_fp_cpx_req_cq_q", 8);
  const i_fp_cpx_req_cq_si = m.wire("i_fp_cpx_req_cq_si", 8);
  const i_req_thread_din = m.wire("i_req_thread_din", 2);
  const i_req_thread_q = m.wire("i_req_thread_q", 2);
  const i_req_thread_si = m.wire("i_req_thread_si", 2);
  const i_dest_rdy_q = m.wire("i_dest_rdy_q", 3);
  const i_dest_rdy_si = m.wire("i_dest_rdy_si", 3);
  const i_add_dest_rdy_si = m.wire("i_add_dest_rdy_si", 1);
  const i_mul_dest_rdy_si = m.wire("i_mul_dest_rdy_si", 1);
  const i_div_dest_rdy_si = m.wire("i_div_dest_rdy_si", 1);

  const dffrl_out_ctl = m.instance("dffrl_out_ctl", dffrl_asyncModule, { SIZE: 1 });
  dffrl_out_ctl.field("din").connect(grst_l);
  dffrl_out_ctl.field("clk").connect(rclk);
  dffrl_out_ctl.field("rst_l").connect(arst_l);
  out_ctl_rst_l.connect(dffrl_out_ctl.field("q"));
  dffrl_out_ctl.field("se").connect(se);
  dffrl_out_ctl.field("si").connect(dffrl_out_ctl_si);

  const i_add_req = m.instance("i_add_req", dffre_sModule, { SIZE: 1 });
  i_add_req.field("din").connect(add_req_in);
  i_add_req.field("rst").connect(reset);
  i_add_req.field("en").connect(add_req_step);
  i_add_req.field("clk").connect(rclk);
  add_req.connect(i_add_req.field("q"));
  i_add_req.field("se").connect(se);
  i_add_req.field("si").connect(i_add_req_si);

  const i_fp_cpx_req_cq = m.instance("i_fp_cpx_req_cq", dff_s_32Module, { SIZE: 8 });
  i_fp_cpx_req_cq.field("din").connect(i_fp_cpx_req_cq_din);
  i_fp_cpx_req_cq.field("clk").connect(rclk);
  i_fp_cpx_req_cq_q.connect(i_fp_cpx_req_cq.field("q"));
  i_fp_cpx_req_cq.field("se").connect(se);
  i_fp_cpx_req_cq.field("si").connect(i_fp_cpx_req_cq_si);

  const i_req_thread = m.instance("i_req_thread", dff_s_4Module, { SIZE: 2 });
  i_req_thread.field("din").connect(i_req_thread_din);
  i_req_thread.field("clk").connect(rclk);
  i_req_thread_q.connect(i_req_thread.field("q"));
  i_req_thread.field("se").connect(se);
  i_req_thread.field("si").connect(i_req_thread_si);

  const i_dest_rdy = m.instance("i_dest_rdy", dff_s_3Module, { SIZE: 3 });
  i_dest_rdy.field("din").connect(dest_rdy_in);
  i_dest_rdy.field("clk").connect(rclk);
  i_dest_rdy_q.connect(i_dest_rdy.field("q"));
  i_dest_rdy.field("se").connect(se);
  i_dest_rdy.field("si").connect(i_dest_rdy_si);

  const i_add_dest_rdy = m.instance("i_add_dest_rdy", dff_sModule, { SIZE: 1 });
  i_add_dest_rdy.field("din").connect(add_req_sel);
  i_add_dest_rdy.field("clk").connect(rclk);
  add_dest_rdy.connect(i_add_dest_rdy.field("q"));
  i_add_dest_rdy.field("se").connect(se);
  i_add_dest_rdy.field("si").connect(i_add_dest_rdy_si);

  const i_mul_dest_rdy = m.instance("i_mul_dest_rdy", dff_sModule, { SIZE: 1 });
  i_mul_dest_rdy.field("din").connect(mul_req_sel);
  i_mul_dest_rdy.field("clk").connect(rclk);
  mul_dest_rdy.connect(i_mul_dest_rdy.field("q"));
  i_mul_dest_rdy.field("se").connect(se);
  i_mul_dest_rdy.field("si").connect(i_mul_dest_rdy_si);

  const i_div_dest_rdy = m.instance("i_div_dest_rdy", dff_sModule, { SIZE: 1 });
  i_div_dest_rdy.field("din").connect(div_req_sel);
  i_div_dest_rdy.field("clk").connect(rclk);
  div_dest_rdy.connect(i_div_dest_rdy.field("q"));
  i_div_dest_rdy.field("se").connect(se);
  i_div_dest_rdy.field("si").connect(i_div_dest_rdy_si);

  m.at(source, 100, () => reset.connect(out_ctl_rst_l.not()));
  m.at(source, 113, () => add_req_in.connect(add_req.not()));
  m.at(source, 115, () => add_req_step.connect(add_req_sel.or(mul_req_sel)));
  m.at(source, 130, () => div_req_sel.connect(d8stg_fdiv_in));
  const mul_req_sel_part = div_req_sel.not();
  m.at(source, 132, () => mul_req_sel.connect(m6stg_fmul_in.and(add_req.not().or(a6stg_fadd_in.not())).and(mul_req_sel_part)));
  m.at(source, 136, () => add_req_sel.connect(a6stg_fadd_in.and(add_req.or(m6stg_fmul_in.not())).and(mul_req_sel_part)));
  const out_id_part = m.cat(...Array(10).fill(div_req_sel)).and(div_id_out_in).or(m.cat(...Array(10).fill(mul_req_sel)).and(m6stg_id_in));
  m.at(source, 149, () => out_id.connect(out_id_part.or(m.cat(...Array(10).fill(add_req_sel)).and(add_id_out_in))));
  m.at(source, 196, () => dest_rdy_in.connect(m.cat(div_req_sel, mul_req_sel, add_req_sel)));
  dffrl_out_ctl_si.connect(m.lit(0, 1));
  i_add_req_si.connect(m.lit(0, 1));
  i_fp_cpx_req_cq_din.connect(out_id.bits(9, 2));
  m.at(source, 160, () => fp_cpx_req_cq.connect(i_fp_cpx_req_cq_q));
  i_fp_cpx_req_cq_si.connect(m.lit(0, 8));
  i_req_thread_din.connect(out_id.bits(1, 0));
  m.at(source, 180, () => req_thread.connect(i_req_thread_q));
  i_req_thread_si.connect(m.lit(0, 2));
  m.at(source, 202, () => dest_rdy.connect(i_dest_rdy_q));
  i_dest_rdy_si.connect(m.lit(0, 3));
  i_add_dest_rdy_si.connect(m.lit(0, 1));
  i_mul_dest_rdy_si.connect(m.lit(0, 1));
  i_div_dest_rdy_si.connect(m.lit(0, 1));
  so.connect(m.lit(0, 1));
}));
