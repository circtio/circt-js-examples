// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: lsu_stb_ctldp.v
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
// T1-CPU/lsu/lsu_stb_ctldp.v:27 (fixed configuration)
import { defineModule } from '@circt/circt';
import dffe_s_89Module from './dffe_s_89.mjs';

const source = "T1-CPU/lsu/lsu_stb_ctldp.v";
export default defineModule("lsu_stb_ctldp", m => m.at(source, 27, () => {
  const so = m.output("so", 1);
  const stb_state_si_0 = m.output("stb_state_si_0", 2);
  const stb_state_si_1 = m.output("stb_state_si_1", 2);
  const stb_state_si_2 = m.output("stb_state_si_2", 2);
  const stb_state_si_3 = m.output("stb_state_si_3", 2);
  const stb_state_si_4 = m.output("stb_state_si_4", 2);
  const stb_state_si_5 = m.output("stb_state_si_5", 2);
  const stb_state_si_6 = m.output("stb_state_si_6", 2);
  const stb_state_si_7 = m.output("stb_state_si_7", 2);
  const stb_state_rtype_0 = m.output("stb_state_rtype_0", 2);
  const stb_state_rtype_1 = m.output("stb_state_rtype_1", 2);
  const stb_state_rtype_2 = m.output("stb_state_rtype_2", 2);
  const stb_state_rtype_3 = m.output("stb_state_rtype_3", 2);
  const stb_state_rtype_4 = m.output("stb_state_rtype_4", 2);
  const stb_state_rtype_5 = m.output("stb_state_rtype_5", 2);
  const stb_state_rtype_6 = m.output("stb_state_rtype_6", 2);
  const stb_state_rtype_7 = m.output("stb_state_rtype_7", 2);
  const stb_state_rmo = m.output("stb_state_rmo", 8);
  const rclk = m.input("rclk", 1);
  const si = m.input("si", 1);
  const se = m.input("se", 1);
  const stb_clk_en_l = m.input("stb_clk_en_l", 8);
  const lsu_stb_va_m = m.input("lsu_stb_va_m", 2);
  const lsu_st_rq_type_m = m.input("lsu_st_rq_type_m", 2);
  const lsu_st_rmo_m = m.input("lsu_st_rmo_m", 1);

  const clk = m.wire("clk", 1);
  const ff_spec_write_0_din = m.wire("ff_spec_write_0_din", 5);
  const ff_spec_write_0_en = m.wire("ff_spec_write_0_en", 1);
  const ff_spec_write_0_q = m.wire("ff_spec_write_0_q", 5);
  const ff_spec_write_0_si = m.wire("ff_spec_write_0_si", 5);
  const ff_spec_write_1_din = m.wire("ff_spec_write_1_din", 5);
  const ff_spec_write_1_en = m.wire("ff_spec_write_1_en", 1);
  const ff_spec_write_1_q = m.wire("ff_spec_write_1_q", 5);
  const ff_spec_write_1_si = m.wire("ff_spec_write_1_si", 5);
  const ff_spec_write_2_din = m.wire("ff_spec_write_2_din", 5);
  const ff_spec_write_2_en = m.wire("ff_spec_write_2_en", 1);
  const ff_spec_write_2_q = m.wire("ff_spec_write_2_q", 5);
  const ff_spec_write_2_si = m.wire("ff_spec_write_2_si", 5);
  const ff_spec_write_3_din = m.wire("ff_spec_write_3_din", 5);
  const ff_spec_write_3_en = m.wire("ff_spec_write_3_en", 1);
  const ff_spec_write_3_q = m.wire("ff_spec_write_3_q", 5);
  const ff_spec_write_3_si = m.wire("ff_spec_write_3_si", 5);
  const ff_spec_write_4_din = m.wire("ff_spec_write_4_din", 5);
  const ff_spec_write_4_en = m.wire("ff_spec_write_4_en", 1);
  const ff_spec_write_4_q = m.wire("ff_spec_write_4_q", 5);
  const ff_spec_write_4_si = m.wire("ff_spec_write_4_si", 5);
  const ff_spec_write_5_din = m.wire("ff_spec_write_5_din", 5);
  const ff_spec_write_5_en = m.wire("ff_spec_write_5_en", 1);
  const ff_spec_write_5_q = m.wire("ff_spec_write_5_q", 5);
  const ff_spec_write_5_si = m.wire("ff_spec_write_5_si", 5);
  const ff_spec_write_6_din = m.wire("ff_spec_write_6_din", 5);
  const ff_spec_write_6_en = m.wire("ff_spec_write_6_en", 1);
  const ff_spec_write_6_q = m.wire("ff_spec_write_6_q", 5);
  const ff_spec_write_6_si = m.wire("ff_spec_write_6_si", 5);
  const ff_spec_write_7_din = m.wire("ff_spec_write_7_din", 5);
  const ff_spec_write_7_en = m.wire("ff_spec_write_7_en", 1);
  const ff_spec_write_7_q = m.wire("ff_spec_write_7_q", 5);
  const ff_spec_write_7_si = m.wire("ff_spec_write_7_si", 5);
  const stb_state_rmo_0_0 = m.wire("stb_state_rmo_0_0", 1);
  const stb_state_rmo_1_1 = m.wire("stb_state_rmo_1_1", 1);
  const stb_state_rmo_2_2 = m.wire("stb_state_rmo_2_2", 1);
  const stb_state_rmo_3_3 = m.wire("stb_state_rmo_3_3", 1);
  const stb_state_rmo_4_4 = m.wire("stb_state_rmo_4_4", 1);
  const stb_state_rmo_5_5 = m.wire("stb_state_rmo_5_5", 1);
  const stb_state_rmo_6_6 = m.wire("stb_state_rmo_6_6", 1);
  const stb_state_rmo_7_7 = m.wire("stb_state_rmo_7_7", 1);

  const ff_spec_write_0 = m.instance("ff_spec_write_0", dffe_s_89Module, { SIZE: 5 });
  ff_spec_write_0.field("din").connect(ff_spec_write_0_din);
  ff_spec_write_0.field("en").connect(ff_spec_write_0_en);
  ff_spec_write_0.field("clk").connect(clk);
  ff_spec_write_0_q.connect(ff_spec_write_0.field("q"));
  ff_spec_write_0.field("se").connect(se);
  ff_spec_write_0.field("si").connect(ff_spec_write_0_si);

  const ff_spec_write_1 = m.instance("ff_spec_write_1", dffe_s_89Module, { SIZE: 5 });
  ff_spec_write_1.field("din").connect(ff_spec_write_1_din);
  ff_spec_write_1.field("en").connect(ff_spec_write_1_en);
  ff_spec_write_1.field("clk").connect(clk);
  ff_spec_write_1_q.connect(ff_spec_write_1.field("q"));
  ff_spec_write_1.field("se").connect(se);
  ff_spec_write_1.field("si").connect(ff_spec_write_1_si);

  const ff_spec_write_2 = m.instance("ff_spec_write_2", dffe_s_89Module, { SIZE: 5 });
  ff_spec_write_2.field("din").connect(ff_spec_write_2_din);
  ff_spec_write_2.field("en").connect(ff_spec_write_2_en);
  ff_spec_write_2.field("clk").connect(clk);
  ff_spec_write_2_q.connect(ff_spec_write_2.field("q"));
  ff_spec_write_2.field("se").connect(se);
  ff_spec_write_2.field("si").connect(ff_spec_write_2_si);

  const ff_spec_write_3 = m.instance("ff_spec_write_3", dffe_s_89Module, { SIZE: 5 });
  ff_spec_write_3.field("din").connect(ff_spec_write_3_din);
  ff_spec_write_3.field("en").connect(ff_spec_write_3_en);
  ff_spec_write_3.field("clk").connect(clk);
  ff_spec_write_3_q.connect(ff_spec_write_3.field("q"));
  ff_spec_write_3.field("se").connect(se);
  ff_spec_write_3.field("si").connect(ff_spec_write_3_si);

  const ff_spec_write_4 = m.instance("ff_spec_write_4", dffe_s_89Module, { SIZE: 5 });
  ff_spec_write_4.field("din").connect(ff_spec_write_4_din);
  ff_spec_write_4.field("en").connect(ff_spec_write_4_en);
  ff_spec_write_4.field("clk").connect(clk);
  ff_spec_write_4_q.connect(ff_spec_write_4.field("q"));
  ff_spec_write_4.field("se").connect(se);
  ff_spec_write_4.field("si").connect(ff_spec_write_4_si);

  const ff_spec_write_5 = m.instance("ff_spec_write_5", dffe_s_89Module, { SIZE: 5 });
  ff_spec_write_5.field("din").connect(ff_spec_write_5_din);
  ff_spec_write_5.field("en").connect(ff_spec_write_5_en);
  ff_spec_write_5.field("clk").connect(clk);
  ff_spec_write_5_q.connect(ff_spec_write_5.field("q"));
  ff_spec_write_5.field("se").connect(se);
  ff_spec_write_5.field("si").connect(ff_spec_write_5_si);

  const ff_spec_write_6 = m.instance("ff_spec_write_6", dffe_s_89Module, { SIZE: 5 });
  ff_spec_write_6.field("din").connect(ff_spec_write_6_din);
  ff_spec_write_6.field("en").connect(ff_spec_write_6_en);
  ff_spec_write_6.field("clk").connect(clk);
  ff_spec_write_6_q.connect(ff_spec_write_6.field("q"));
  ff_spec_write_6.field("se").connect(se);
  ff_spec_write_6.field("si").connect(ff_spec_write_6_si);

  const ff_spec_write_7 = m.instance("ff_spec_write_7", dffe_s_89Module, { SIZE: 5 });
  ff_spec_write_7.field("din").connect(ff_spec_write_7_din);
  ff_spec_write_7.field("en").connect(ff_spec_write_7_en);
  ff_spec_write_7.field("clk").connect(clk);
  ff_spec_write_7_q.connect(ff_spec_write_7.field("q"));
  ff_spec_write_7.field("se").connect(se);
  ff_spec_write_7.field("si").connect(ff_spec_write_7_si);

  m.at(source, 77, () => clk.connect(rclk));
  ff_spec_write_0_din.connect(m.cat(lsu_stb_va_m, lsu_st_rq_type_m, lsu_st_rmo_m));
  ff_spec_write_0_en.connect(stb_clk_en_l.bits(0).not());
  m.at(source, 165, () => stb_state_rtype_0.connect(ff_spec_write_0_q.bits(2, 1)));
  m.at(source, 165, () => stb_state_si_0.connect(ff_spec_write_0_q.bits(4, 3)));
  ff_spec_write_0_si.connect(m.lit(0, 5));
  ff_spec_write_1_din.connect(m.cat(lsu_stb_va_m, lsu_st_rq_type_m, lsu_st_rmo_m));
  ff_spec_write_1_en.connect(stb_clk_en_l.bits(1).not());
  m.at(source, 185, () => stb_state_rtype_1.connect(ff_spec_write_1_q.bits(2, 1)));
  m.at(source, 185, () => stb_state_si_1.connect(ff_spec_write_1_q.bits(4, 3)));
  ff_spec_write_1_si.connect(m.lit(0, 5));
  ff_spec_write_2_din.connect(m.cat(lsu_stb_va_m, lsu_st_rq_type_m, lsu_st_rmo_m));
  ff_spec_write_2_en.connect(stb_clk_en_l.bits(2).not());
  m.at(source, 205, () => stb_state_rtype_2.connect(ff_spec_write_2_q.bits(2, 1)));
  m.at(source, 205, () => stb_state_si_2.connect(ff_spec_write_2_q.bits(4, 3)));
  ff_spec_write_2_si.connect(m.lit(0, 5));
  ff_spec_write_3_din.connect(m.cat(lsu_stb_va_m, lsu_st_rq_type_m, lsu_st_rmo_m));
  ff_spec_write_3_en.connect(stb_clk_en_l.bits(3).not());
  m.at(source, 224, () => stb_state_rtype_3.connect(ff_spec_write_3_q.bits(2, 1)));
  m.at(source, 224, () => stb_state_si_3.connect(ff_spec_write_3_q.bits(4, 3)));
  ff_spec_write_3_si.connect(m.lit(0, 5));
  ff_spec_write_4_din.connect(m.cat(lsu_stb_va_m, lsu_st_rq_type_m, lsu_st_rmo_m));
  ff_spec_write_4_en.connect(stb_clk_en_l.bits(4).not());
  m.at(source, 243, () => stb_state_rtype_4.connect(ff_spec_write_4_q.bits(2, 1)));
  m.at(source, 243, () => stb_state_si_4.connect(ff_spec_write_4_q.bits(4, 3)));
  ff_spec_write_4_si.connect(m.lit(0, 5));
  ff_spec_write_5_din.connect(m.cat(lsu_stb_va_m, lsu_st_rq_type_m, lsu_st_rmo_m));
  ff_spec_write_5_en.connect(stb_clk_en_l.bits(5).not());
  m.at(source, 262, () => stb_state_rtype_5.connect(ff_spec_write_5_q.bits(2, 1)));
  m.at(source, 262, () => stb_state_si_5.connect(ff_spec_write_5_q.bits(4, 3)));
  ff_spec_write_5_si.connect(m.lit(0, 5));
  ff_spec_write_6_din.connect(m.cat(lsu_stb_va_m, lsu_st_rq_type_m, lsu_st_rmo_m));
  ff_spec_write_6_en.connect(stb_clk_en_l.bits(6).not());
  m.at(source, 281, () => stb_state_rtype_6.connect(ff_spec_write_6_q.bits(2, 1)));
  m.at(source, 281, () => stb_state_si_6.connect(ff_spec_write_6_q.bits(4, 3)));
  ff_spec_write_6_si.connect(m.lit(0, 5));
  ff_spec_write_7_din.connect(m.cat(lsu_stb_va_m, lsu_st_rq_type_m, lsu_st_rmo_m));
  ff_spec_write_7_en.connect(stb_clk_en_l.bits(7).not());
  m.at(source, 301, () => stb_state_rtype_7.connect(ff_spec_write_7_q.bits(2, 1)));
  m.at(source, 301, () => stb_state_si_7.connect(ff_spec_write_7_q.bits(4, 3)));
  ff_spec_write_7_si.connect(m.lit(0, 5));
  stb_state_rmo_0_0.connect(ff_spec_write_0_q.bits(0));
  stb_state_rmo_1_1.connect(ff_spec_write_1_q.bits(0));
  stb_state_rmo_2_2.connect(ff_spec_write_2_q.bits(0));
  stb_state_rmo_3_3.connect(ff_spec_write_3_q.bits(0));
  stb_state_rmo_4_4.connect(ff_spec_write_4_q.bits(0));
  stb_state_rmo_5_5.connect(ff_spec_write_5_q.bits(0));
  stb_state_rmo_6_6.connect(ff_spec_write_6_q.bits(0));
  stb_state_rmo_7_7.connect(ff_spec_write_7_q.bits(0));
  m.at(source, 301, () => stb_state_rmo.connect(m.cat(
    stb_state_rmo_7_7, stb_state_rmo_6_6, stb_state_rmo_5_5, stb_state_rmo_4_4,
    stb_state_rmo_3_3, stb_state_rmo_2_2, stb_state_rmo_1_1, stb_state_rmo_0_0
  )));
  so.connect(m.lit(0, 1));
}));
