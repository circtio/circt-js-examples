// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_exu_byp_eccgen.v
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
// T1-CPU/exu/sparc_exu_byp_eccgen.v:27 (fixed configuration)
import { defineModule } from '@circt/circt';
import dff_sModule from './dff_s.mjs';

const source = "T1-CPU/exu/sparc_exu_byp_eccgen.v";
export default defineModule("sparc_exu_byp_eccgen", m => m.at(source, 27, () => {
  const p_1 = m.output("p", 8);
  const d = m.input("d", 64);
  const msk = m.input("msk", 8);
  const clk = m.input("clk", 1);
  const se = m.input("se", 1);

  const p0_g = m.wire("p0_g", 8);
  const p0_w = m.wire("p0_w", 8);
  const p1_g = m.wire("p1_g", 8);
  const p1_w = m.wire("p1_w", 8);
  const p2_g = m.wire("p2_g", 8);
  const p2_w = m.wire("p2_w", 8);
  const p3_g = m.wire("p3_g", 8);
  const p3_w = m.wire("p3_w", 8);
  const p4_g = m.wire("p4_g", 4);
  const p4_w = m.wire("p4_w", 4);
  const p5_g = m.wire("p5_g", 2);
  const p5_w = m.wire("p5_w", 2);
  const p6_g = m.wire("p6_g", 2);
  const p6_w = m.wire("p6_w", 2);
  const p7_g = m.wire("p7_g", 8);
  const p7_w = m.wire("p7_w", 8);
  const msk_w5 = m.wire("msk_w5", 1);
  const msk_w4 = m.wire("msk_w4", 1);
  const Imsk_5__din = m.wire("Imsk_5__din", 1);
  const Imsk_5__si = m.wire("Imsk_5__si", 1);
  const Imsk_4__din = m.wire("Imsk_4__din", 1);
  const Imsk_4__si = m.wire("Imsk_4__si", 1);
  const Ip0ff_7__din = m.wire("Ip0ff_7__din", 1);
  const Ip0ff_7__q = m.wire("Ip0ff_7__q", 1);
  const Ip0ff_7__si = m.wire("Ip0ff_7__si", 1);
  const Ip0ff_6__din = m.wire("Ip0ff_6__din", 1);
  const Ip0ff_6__q = m.wire("Ip0ff_6__q", 1);
  const Ip0ff_6__si = m.wire("Ip0ff_6__si", 1);
  const Ip0ff_5__din = m.wire("Ip0ff_5__din", 1);
  const Ip0ff_5__q = m.wire("Ip0ff_5__q", 1);
  const Ip0ff_5__si = m.wire("Ip0ff_5__si", 1);
  const Ip0ff_4__din = m.wire("Ip0ff_4__din", 1);
  const Ip0ff_4__q = m.wire("Ip0ff_4__q", 1);
  const Ip0ff_4__si = m.wire("Ip0ff_4__si", 1);
  const Ip0ff_3__din = m.wire("Ip0ff_3__din", 1);
  const Ip0ff_3__q = m.wire("Ip0ff_3__q", 1);
  const Ip0ff_3__si = m.wire("Ip0ff_3__si", 1);
  const Ip0ff_2__din = m.wire("Ip0ff_2__din", 1);
  const Ip0ff_2__q = m.wire("Ip0ff_2__q", 1);
  const Ip0ff_2__si = m.wire("Ip0ff_2__si", 1);
  const Ip0ff_1__din = m.wire("Ip0ff_1__din", 1);
  const Ip0ff_1__q = m.wire("Ip0ff_1__q", 1);
  const Ip0ff_1__si = m.wire("Ip0ff_1__si", 1);
  const Ip0ff_0__din = m.wire("Ip0ff_0__din", 1);
  const Ip0ff_0__q = m.wire("Ip0ff_0__q", 1);
  const Ip0ff_0__si = m.wire("Ip0ff_0__si", 1);
  const Ip1ff_7__din = m.wire("Ip1ff_7__din", 1);
  const Ip1ff_7__q = m.wire("Ip1ff_7__q", 1);
  const Ip1ff_7__si = m.wire("Ip1ff_7__si", 1);
  const Ip1ff_6__din = m.wire("Ip1ff_6__din", 1);
  const Ip1ff_6__q = m.wire("Ip1ff_6__q", 1);
  const Ip1ff_6__si = m.wire("Ip1ff_6__si", 1);
  const Ip1ff_5__din = m.wire("Ip1ff_5__din", 1);
  const Ip1ff_5__q = m.wire("Ip1ff_5__q", 1);
  const Ip1ff_5__si = m.wire("Ip1ff_5__si", 1);
  const Ip1ff_4__din = m.wire("Ip1ff_4__din", 1);
  const Ip1ff_4__q = m.wire("Ip1ff_4__q", 1);
  const Ip1ff_4__si = m.wire("Ip1ff_4__si", 1);
  const Ip1ff_3__din = m.wire("Ip1ff_3__din", 1);
  const Ip1ff_3__q = m.wire("Ip1ff_3__q", 1);
  const Ip1ff_3__si = m.wire("Ip1ff_3__si", 1);
  const Ip1ff_2__din = m.wire("Ip1ff_2__din", 1);
  const Ip1ff_2__q = m.wire("Ip1ff_2__q", 1);
  const Ip1ff_2__si = m.wire("Ip1ff_2__si", 1);
  const Ip1ff_1__din = m.wire("Ip1ff_1__din", 1);
  const Ip1ff_1__q = m.wire("Ip1ff_1__q", 1);
  const Ip1ff_1__si = m.wire("Ip1ff_1__si", 1);
  const Ip1ff_0__din = m.wire("Ip1ff_0__din", 1);
  const Ip1ff_0__q = m.wire("Ip1ff_0__q", 1);
  const Ip1ff_0__si = m.wire("Ip1ff_0__si", 1);
  const Ip2ff_7__din = m.wire("Ip2ff_7__din", 1);
  const Ip2ff_7__q = m.wire("Ip2ff_7__q", 1);
  const Ip2ff_7__si = m.wire("Ip2ff_7__si", 1);
  const Ip2ff_6__din = m.wire("Ip2ff_6__din", 1);
  const Ip2ff_6__q = m.wire("Ip2ff_6__q", 1);
  const Ip2ff_6__si = m.wire("Ip2ff_6__si", 1);
  const Ip2ff_5__din = m.wire("Ip2ff_5__din", 1);
  const Ip2ff_5__q = m.wire("Ip2ff_5__q", 1);
  const Ip2ff_5__si = m.wire("Ip2ff_5__si", 1);
  const Ip2ff_4__din = m.wire("Ip2ff_4__din", 1);
  const Ip2ff_4__q = m.wire("Ip2ff_4__q", 1);
  const Ip2ff_4__si = m.wire("Ip2ff_4__si", 1);
  const Ip2ff_3__din = m.wire("Ip2ff_3__din", 1);
  const Ip2ff_3__q = m.wire("Ip2ff_3__q", 1);
  const Ip2ff_3__si = m.wire("Ip2ff_3__si", 1);
  const Ip2ff_2__din = m.wire("Ip2ff_2__din", 1);
  const Ip2ff_2__q = m.wire("Ip2ff_2__q", 1);
  const Ip2ff_2__si = m.wire("Ip2ff_2__si", 1);
  const Ip2ff_1__din = m.wire("Ip2ff_1__din", 1);
  const Ip2ff_1__q = m.wire("Ip2ff_1__q", 1);
  const Ip2ff_1__si = m.wire("Ip2ff_1__si", 1);
  const Ip2ff_0__din = m.wire("Ip2ff_0__din", 1);
  const Ip2ff_0__q = m.wire("Ip2ff_0__q", 1);
  const Ip2ff_0__si = m.wire("Ip2ff_0__si", 1);
  const Ip3ff_7__din = m.wire("Ip3ff_7__din", 1);
  const Ip3ff_7__q = m.wire("Ip3ff_7__q", 1);
  const Ip3ff_7__si = m.wire("Ip3ff_7__si", 1);
  const Ip3ff_6__din = m.wire("Ip3ff_6__din", 1);
  const Ip3ff_6__q = m.wire("Ip3ff_6__q", 1);
  const Ip3ff_6__si = m.wire("Ip3ff_6__si", 1);
  const Ip3ff_5__din = m.wire("Ip3ff_5__din", 1);
  const Ip3ff_5__q = m.wire("Ip3ff_5__q", 1);
  const Ip3ff_5__si = m.wire("Ip3ff_5__si", 1);
  const Ip3ff_4__din = m.wire("Ip3ff_4__din", 1);
  const Ip3ff_4__q = m.wire("Ip3ff_4__q", 1);
  const Ip3ff_4__si = m.wire("Ip3ff_4__si", 1);
  const Ip3ff_3__din = m.wire("Ip3ff_3__din", 1);
  const Ip3ff_3__q = m.wire("Ip3ff_3__q", 1);
  const Ip3ff_3__si = m.wire("Ip3ff_3__si", 1);
  const Ip3ff_2__din = m.wire("Ip3ff_2__din", 1);
  const Ip3ff_2__q = m.wire("Ip3ff_2__q", 1);
  const Ip3ff_2__si = m.wire("Ip3ff_2__si", 1);
  const Ip3ff_1__din = m.wire("Ip3ff_1__din", 1);
  const Ip3ff_1__q = m.wire("Ip3ff_1__q", 1);
  const Ip3ff_1__si = m.wire("Ip3ff_1__si", 1);
  const Ip3ff_0__din = m.wire("Ip3ff_0__din", 1);
  const Ip3ff_0__q = m.wire("Ip3ff_0__q", 1);
  const Ip3ff_0__si = m.wire("Ip3ff_0__si", 1);
  const Ip4ff_3__din = m.wire("Ip4ff_3__din", 1);
  const Ip4ff_3__q = m.wire("Ip4ff_3__q", 1);
  const Ip4ff_3__si = m.wire("Ip4ff_3__si", 1);
  const Ip4ff_2__din = m.wire("Ip4ff_2__din", 1);
  const Ip4ff_2__q = m.wire("Ip4ff_2__q", 1);
  const Ip4ff_2__si = m.wire("Ip4ff_2__si", 1);
  const Ip4ff_1__din = m.wire("Ip4ff_1__din", 1);
  const Ip4ff_1__q = m.wire("Ip4ff_1__q", 1);
  const Ip4ff_1__si = m.wire("Ip4ff_1__si", 1);
  const Ip4ff_0__din = m.wire("Ip4ff_0__din", 1);
  const Ip4ff_0__q = m.wire("Ip4ff_0__q", 1);
  const Ip4ff_0__si = m.wire("Ip4ff_0__si", 1);
  const Ip5ff_1__din = m.wire("Ip5ff_1__din", 1);
  const Ip5ff_1__q = m.wire("Ip5ff_1__q", 1);
  const Ip5ff_1__si = m.wire("Ip5ff_1__si", 1);
  const Ip5ff_0__din = m.wire("Ip5ff_0__din", 1);
  const Ip5ff_0__q = m.wire("Ip5ff_0__q", 1);
  const Ip5ff_0__si = m.wire("Ip5ff_0__si", 1);
  const Ip6ff_1__din = m.wire("Ip6ff_1__din", 1);
  const Ip6ff_1__q = m.wire("Ip6ff_1__q", 1);
  const Ip6ff_1__si = m.wire("Ip6ff_1__si", 1);
  const Ip6ff_0__din = m.wire("Ip6ff_0__din", 1);
  const Ip6ff_0__q = m.wire("Ip6ff_0__q", 1);
  const Ip6ff_0__si = m.wire("Ip6ff_0__si", 1);
  const Ip7ff_7__din = m.wire("Ip7ff_7__din", 1);
  const Ip7ff_7__q = m.wire("Ip7ff_7__q", 1);
  const Ip7ff_7__si = m.wire("Ip7ff_7__si", 1);
  const Ip7ff_6__din = m.wire("Ip7ff_6__din", 1);
  const Ip7ff_6__q = m.wire("Ip7ff_6__q", 1);
  const Ip7ff_6__si = m.wire("Ip7ff_6__si", 1);
  const Ip7ff_5__din = m.wire("Ip7ff_5__din", 1);
  const Ip7ff_5__q = m.wire("Ip7ff_5__q", 1);
  const Ip7ff_5__si = m.wire("Ip7ff_5__si", 1);
  const Ip7ff_4__din = m.wire("Ip7ff_4__din", 1);
  const Ip7ff_4__q = m.wire("Ip7ff_4__q", 1);
  const Ip7ff_4__si = m.wire("Ip7ff_4__si", 1);
  const Ip7ff_3__din = m.wire("Ip7ff_3__din", 1);
  const Ip7ff_3__q = m.wire("Ip7ff_3__q", 1);
  const Ip7ff_3__si = m.wire("Ip7ff_3__si", 1);
  const Ip7ff_2__din = m.wire("Ip7ff_2__din", 1);
  const Ip7ff_2__q = m.wire("Ip7ff_2__q", 1);
  const Ip7ff_2__si = m.wire("Ip7ff_2__si", 1);
  const Ip7ff_1__din = m.wire("Ip7ff_1__din", 1);
  const Ip7ff_1__q = m.wire("Ip7ff_1__q", 1);
  const Ip7ff_1__si = m.wire("Ip7ff_1__si", 1);
  const Ip7ff_0__din = m.wire("Ip7ff_0__din", 1);
  const Ip7ff_0__q = m.wire("Ip7ff_0__q", 1);
  const Ip7ff_0__si = m.wire("Ip7ff_0__si", 1);
  const p_0_0 = m.wire("p_0_0", 1);
  const p_1_1 = m.wire("p_1_1", 1);
  const p_2_2 = m.wire("p_2_2", 1);
  const p_3_3 = m.wire("p_3_3", 1);
  const p_4_4 = m.wire("p_4_4", 1);
  const p_5_5 = m.wire("p_5_5", 1);
  const p_6_6 = m.wire("p_6_6", 1);
  const p_7_7 = m.wire("p_7_7", 1);
  const p0_g_0_0 = m.wire("p0_g_0_0", 1);
  const p0_g_1_1 = m.wire("p0_g_1_1", 1);
  const p0_g_2_2 = m.wire("p0_g_2_2", 1);
  const p0_g_3_3 = m.wire("p0_g_3_3", 1);
  const p0_g_4_4 = m.wire("p0_g_4_4", 1);
  const p0_g_5_5 = m.wire("p0_g_5_5", 1);
  const p0_g_6_6 = m.wire("p0_g_6_6", 1);
  const p0_g_7_7 = m.wire("p0_g_7_7", 1);
  const p1_g_0_0 = m.wire("p1_g_0_0", 1);
  const p1_g_1_1 = m.wire("p1_g_1_1", 1);
  const p1_g_2_2 = m.wire("p1_g_2_2", 1);
  const p1_g_3_3 = m.wire("p1_g_3_3", 1);
  const p1_g_4_4 = m.wire("p1_g_4_4", 1);
  const p1_g_5_5 = m.wire("p1_g_5_5", 1);
  const p1_g_6_6 = m.wire("p1_g_6_6", 1);
  const p1_g_7_7 = m.wire("p1_g_7_7", 1);
  const p2_g_0_0 = m.wire("p2_g_0_0", 1);
  const p2_g_1_1 = m.wire("p2_g_1_1", 1);
  const p2_g_2_2 = m.wire("p2_g_2_2", 1);
  const p2_g_3_3 = m.wire("p2_g_3_3", 1);
  const p2_g_4_4 = m.wire("p2_g_4_4", 1);
  const p2_g_5_5 = m.wire("p2_g_5_5", 1);
  const p2_g_6_6 = m.wire("p2_g_6_6", 1);
  const p2_g_7_7 = m.wire("p2_g_7_7", 1);
  const p3_g_0_0 = m.wire("p3_g_0_0", 1);
  const p3_g_1_1 = m.wire("p3_g_1_1", 1);
  const p3_g_2_2 = m.wire("p3_g_2_2", 1);
  const p3_g_3_3 = m.wire("p3_g_3_3", 1);
  const p3_g_4_4 = m.wire("p3_g_4_4", 1);
  const p3_g_5_5 = m.wire("p3_g_5_5", 1);
  const p3_g_6_6 = m.wire("p3_g_6_6", 1);
  const p3_g_7_7 = m.wire("p3_g_7_7", 1);
  const p4_g_0_0 = m.wire("p4_g_0_0", 1);
  const p4_g_1_1 = m.wire("p4_g_1_1", 1);
  const p4_g_2_2 = m.wire("p4_g_2_2", 1);
  const p4_g_3_3 = m.wire("p4_g_3_3", 1);
  const p5_g_0_0 = m.wire("p5_g_0_0", 1);
  const p5_g_1_1 = m.wire("p5_g_1_1", 1);
  const p6_g_0_0 = m.wire("p6_g_0_0", 1);
  const p6_g_1_1 = m.wire("p6_g_1_1", 1);
  const p7_g_0_0 = m.wire("p7_g_0_0", 1);
  const p7_g_1_1 = m.wire("p7_g_1_1", 1);
  const p7_g_2_2 = m.wire("p7_g_2_2", 1);
  const p7_g_3_3 = m.wire("p7_g_3_3", 1);
  const p7_g_4_4 = m.wire("p7_g_4_4", 1);
  const p7_g_5_5 = m.wire("p7_g_5_5", 1);
  const p7_g_6_6 = m.wire("p7_g_6_6", 1);
  const p7_g_7_7 = m.wire("p7_g_7_7", 1);

  const Imsk_5_ = m.instance("Imsk_5_", dff_sModule, { SIZE: 1 });
  Imsk_5_.field("din").connect(Imsk_5__din);
  Imsk_5_.field("clk").connect(clk);
  msk_w5.connect(Imsk_5_.field("q"));
  Imsk_5_.field("se").connect(se);
  Imsk_5_.field("si").connect(Imsk_5__si);

  const Imsk_4_ = m.instance("Imsk_4_", dff_sModule, { SIZE: 1 });
  Imsk_4_.field("din").connect(Imsk_4__din);
  Imsk_4_.field("clk").connect(clk);
  msk_w4.connect(Imsk_4_.field("q"));
  Imsk_4_.field("se").connect(se);
  Imsk_4_.field("si").connect(Imsk_4__si);

  const Ip0ff_7_ = m.instance("Ip0ff_7_", dff_sModule, { SIZE: 1 });
  Ip0ff_7_.field("din").connect(Ip0ff_7__din);
  Ip0ff_7_.field("clk").connect(clk);
  Ip0ff_7__q.connect(Ip0ff_7_.field("q"));
  Ip0ff_7_.field("se").connect(se);
  Ip0ff_7_.field("si").connect(Ip0ff_7__si);

  const Ip0ff_6_ = m.instance("Ip0ff_6_", dff_sModule, { SIZE: 1 });
  Ip0ff_6_.field("din").connect(Ip0ff_6__din);
  Ip0ff_6_.field("clk").connect(clk);
  Ip0ff_6__q.connect(Ip0ff_6_.field("q"));
  Ip0ff_6_.field("se").connect(se);
  Ip0ff_6_.field("si").connect(Ip0ff_6__si);

  const Ip0ff_5_ = m.instance("Ip0ff_5_", dff_sModule, { SIZE: 1 });
  Ip0ff_5_.field("din").connect(Ip0ff_5__din);
  Ip0ff_5_.field("clk").connect(clk);
  Ip0ff_5__q.connect(Ip0ff_5_.field("q"));
  Ip0ff_5_.field("se").connect(se);
  Ip0ff_5_.field("si").connect(Ip0ff_5__si);

  const Ip0ff_4_ = m.instance("Ip0ff_4_", dff_sModule, { SIZE: 1 });
  Ip0ff_4_.field("din").connect(Ip0ff_4__din);
  Ip0ff_4_.field("clk").connect(clk);
  Ip0ff_4__q.connect(Ip0ff_4_.field("q"));
  Ip0ff_4_.field("se").connect(se);
  Ip0ff_4_.field("si").connect(Ip0ff_4__si);

  const Ip0ff_3_ = m.instance("Ip0ff_3_", dff_sModule, { SIZE: 1 });
  Ip0ff_3_.field("din").connect(Ip0ff_3__din);
  Ip0ff_3_.field("clk").connect(clk);
  Ip0ff_3__q.connect(Ip0ff_3_.field("q"));
  Ip0ff_3_.field("se").connect(se);
  Ip0ff_3_.field("si").connect(Ip0ff_3__si);

  const Ip0ff_2_ = m.instance("Ip0ff_2_", dff_sModule, { SIZE: 1 });
  Ip0ff_2_.field("din").connect(Ip0ff_2__din);
  Ip0ff_2_.field("clk").connect(clk);
  Ip0ff_2__q.connect(Ip0ff_2_.field("q"));
  Ip0ff_2_.field("se").connect(se);
  Ip0ff_2_.field("si").connect(Ip0ff_2__si);

  const Ip0ff_1_ = m.instance("Ip0ff_1_", dff_sModule, { SIZE: 1 });
  Ip0ff_1_.field("din").connect(Ip0ff_1__din);
  Ip0ff_1_.field("clk").connect(clk);
  Ip0ff_1__q.connect(Ip0ff_1_.field("q"));
  Ip0ff_1_.field("se").connect(se);
  Ip0ff_1_.field("si").connect(Ip0ff_1__si);

  const Ip0ff_0_ = m.instance("Ip0ff_0_", dff_sModule, { SIZE: 1 });
  Ip0ff_0_.field("din").connect(Ip0ff_0__din);
  Ip0ff_0_.field("clk").connect(clk);
  Ip0ff_0__q.connect(Ip0ff_0_.field("q"));
  Ip0ff_0_.field("se").connect(se);
  Ip0ff_0_.field("si").connect(Ip0ff_0__si);

  const Ip1ff_7_ = m.instance("Ip1ff_7_", dff_sModule, { SIZE: 1 });
  Ip1ff_7_.field("din").connect(Ip1ff_7__din);
  Ip1ff_7_.field("clk").connect(clk);
  Ip1ff_7__q.connect(Ip1ff_7_.field("q"));
  Ip1ff_7_.field("se").connect(se);
  Ip1ff_7_.field("si").connect(Ip1ff_7__si);

  const Ip1ff_6_ = m.instance("Ip1ff_6_", dff_sModule, { SIZE: 1 });
  Ip1ff_6_.field("din").connect(Ip1ff_6__din);
  Ip1ff_6_.field("clk").connect(clk);
  Ip1ff_6__q.connect(Ip1ff_6_.field("q"));
  Ip1ff_6_.field("se").connect(se);
  Ip1ff_6_.field("si").connect(Ip1ff_6__si);

  const Ip1ff_5_ = m.instance("Ip1ff_5_", dff_sModule, { SIZE: 1 });
  Ip1ff_5_.field("din").connect(Ip1ff_5__din);
  Ip1ff_5_.field("clk").connect(clk);
  Ip1ff_5__q.connect(Ip1ff_5_.field("q"));
  Ip1ff_5_.field("se").connect(se);
  Ip1ff_5_.field("si").connect(Ip1ff_5__si);

  const Ip1ff_4_ = m.instance("Ip1ff_4_", dff_sModule, { SIZE: 1 });
  Ip1ff_4_.field("din").connect(Ip1ff_4__din);
  Ip1ff_4_.field("clk").connect(clk);
  Ip1ff_4__q.connect(Ip1ff_4_.field("q"));
  Ip1ff_4_.field("se").connect(se);
  Ip1ff_4_.field("si").connect(Ip1ff_4__si);

  const Ip1ff_3_ = m.instance("Ip1ff_3_", dff_sModule, { SIZE: 1 });
  Ip1ff_3_.field("din").connect(Ip1ff_3__din);
  Ip1ff_3_.field("clk").connect(clk);
  Ip1ff_3__q.connect(Ip1ff_3_.field("q"));
  Ip1ff_3_.field("se").connect(se);
  Ip1ff_3_.field("si").connect(Ip1ff_3__si);

  const Ip1ff_2_ = m.instance("Ip1ff_2_", dff_sModule, { SIZE: 1 });
  Ip1ff_2_.field("din").connect(Ip1ff_2__din);
  Ip1ff_2_.field("clk").connect(clk);
  Ip1ff_2__q.connect(Ip1ff_2_.field("q"));
  Ip1ff_2_.field("se").connect(se);
  Ip1ff_2_.field("si").connect(Ip1ff_2__si);

  const Ip1ff_1_ = m.instance("Ip1ff_1_", dff_sModule, { SIZE: 1 });
  Ip1ff_1_.field("din").connect(Ip1ff_1__din);
  Ip1ff_1_.field("clk").connect(clk);
  Ip1ff_1__q.connect(Ip1ff_1_.field("q"));
  Ip1ff_1_.field("se").connect(se);
  Ip1ff_1_.field("si").connect(Ip1ff_1__si);

  const Ip1ff_0_ = m.instance("Ip1ff_0_", dff_sModule, { SIZE: 1 });
  Ip1ff_0_.field("din").connect(Ip1ff_0__din);
  Ip1ff_0_.field("clk").connect(clk);
  Ip1ff_0__q.connect(Ip1ff_0_.field("q"));
  Ip1ff_0_.field("se").connect(se);
  Ip1ff_0_.field("si").connect(Ip1ff_0__si);

  const Ip2ff_7_ = m.instance("Ip2ff_7_", dff_sModule, { SIZE: 1 });
  Ip2ff_7_.field("din").connect(Ip2ff_7__din);
  Ip2ff_7_.field("clk").connect(clk);
  Ip2ff_7__q.connect(Ip2ff_7_.field("q"));
  Ip2ff_7_.field("se").connect(se);
  Ip2ff_7_.field("si").connect(Ip2ff_7__si);

  const Ip2ff_6_ = m.instance("Ip2ff_6_", dff_sModule, { SIZE: 1 });
  Ip2ff_6_.field("din").connect(Ip2ff_6__din);
  Ip2ff_6_.field("clk").connect(clk);
  Ip2ff_6__q.connect(Ip2ff_6_.field("q"));
  Ip2ff_6_.field("se").connect(se);
  Ip2ff_6_.field("si").connect(Ip2ff_6__si);

  const Ip2ff_5_ = m.instance("Ip2ff_5_", dff_sModule, { SIZE: 1 });
  Ip2ff_5_.field("din").connect(Ip2ff_5__din);
  Ip2ff_5_.field("clk").connect(clk);
  Ip2ff_5__q.connect(Ip2ff_5_.field("q"));
  Ip2ff_5_.field("se").connect(se);
  Ip2ff_5_.field("si").connect(Ip2ff_5__si);

  const Ip2ff_4_ = m.instance("Ip2ff_4_", dff_sModule, { SIZE: 1 });
  Ip2ff_4_.field("din").connect(Ip2ff_4__din);
  Ip2ff_4_.field("clk").connect(clk);
  Ip2ff_4__q.connect(Ip2ff_4_.field("q"));
  Ip2ff_4_.field("se").connect(se);
  Ip2ff_4_.field("si").connect(Ip2ff_4__si);

  const Ip2ff_3_ = m.instance("Ip2ff_3_", dff_sModule, { SIZE: 1 });
  Ip2ff_3_.field("din").connect(Ip2ff_3__din);
  Ip2ff_3_.field("clk").connect(clk);
  Ip2ff_3__q.connect(Ip2ff_3_.field("q"));
  Ip2ff_3_.field("se").connect(se);
  Ip2ff_3_.field("si").connect(Ip2ff_3__si);

  const Ip2ff_2_ = m.instance("Ip2ff_2_", dff_sModule, { SIZE: 1 });
  Ip2ff_2_.field("din").connect(Ip2ff_2__din);
  Ip2ff_2_.field("clk").connect(clk);
  Ip2ff_2__q.connect(Ip2ff_2_.field("q"));
  Ip2ff_2_.field("se").connect(se);
  Ip2ff_2_.field("si").connect(Ip2ff_2__si);

  const Ip2ff_1_ = m.instance("Ip2ff_1_", dff_sModule, { SIZE: 1 });
  Ip2ff_1_.field("din").connect(Ip2ff_1__din);
  Ip2ff_1_.field("clk").connect(clk);
  Ip2ff_1__q.connect(Ip2ff_1_.field("q"));
  Ip2ff_1_.field("se").connect(se);
  Ip2ff_1_.field("si").connect(Ip2ff_1__si);

  const Ip2ff_0_ = m.instance("Ip2ff_0_", dff_sModule, { SIZE: 1 });
  Ip2ff_0_.field("din").connect(Ip2ff_0__din);
  Ip2ff_0_.field("clk").connect(clk);
  Ip2ff_0__q.connect(Ip2ff_0_.field("q"));
  Ip2ff_0_.field("se").connect(se);
  Ip2ff_0_.field("si").connect(Ip2ff_0__si);

  const Ip3ff_7_ = m.instance("Ip3ff_7_", dff_sModule, { SIZE: 1 });
  Ip3ff_7_.field("din").connect(Ip3ff_7__din);
  Ip3ff_7_.field("clk").connect(clk);
  Ip3ff_7__q.connect(Ip3ff_7_.field("q"));
  Ip3ff_7_.field("se").connect(se);
  Ip3ff_7_.field("si").connect(Ip3ff_7__si);

  const Ip3ff_6_ = m.instance("Ip3ff_6_", dff_sModule, { SIZE: 1 });
  Ip3ff_6_.field("din").connect(Ip3ff_6__din);
  Ip3ff_6_.field("clk").connect(clk);
  Ip3ff_6__q.connect(Ip3ff_6_.field("q"));
  Ip3ff_6_.field("se").connect(se);
  Ip3ff_6_.field("si").connect(Ip3ff_6__si);

  const Ip3ff_5_ = m.instance("Ip3ff_5_", dff_sModule, { SIZE: 1 });
  Ip3ff_5_.field("din").connect(Ip3ff_5__din);
  Ip3ff_5_.field("clk").connect(clk);
  Ip3ff_5__q.connect(Ip3ff_5_.field("q"));
  Ip3ff_5_.field("se").connect(se);
  Ip3ff_5_.field("si").connect(Ip3ff_5__si);

  const Ip3ff_4_ = m.instance("Ip3ff_4_", dff_sModule, { SIZE: 1 });
  Ip3ff_4_.field("din").connect(Ip3ff_4__din);
  Ip3ff_4_.field("clk").connect(clk);
  Ip3ff_4__q.connect(Ip3ff_4_.field("q"));
  Ip3ff_4_.field("se").connect(se);
  Ip3ff_4_.field("si").connect(Ip3ff_4__si);

  const Ip3ff_3_ = m.instance("Ip3ff_3_", dff_sModule, { SIZE: 1 });
  Ip3ff_3_.field("din").connect(Ip3ff_3__din);
  Ip3ff_3_.field("clk").connect(clk);
  Ip3ff_3__q.connect(Ip3ff_3_.field("q"));
  Ip3ff_3_.field("se").connect(se);
  Ip3ff_3_.field("si").connect(Ip3ff_3__si);

  const Ip3ff_2_ = m.instance("Ip3ff_2_", dff_sModule, { SIZE: 1 });
  Ip3ff_2_.field("din").connect(Ip3ff_2__din);
  Ip3ff_2_.field("clk").connect(clk);
  Ip3ff_2__q.connect(Ip3ff_2_.field("q"));
  Ip3ff_2_.field("se").connect(se);
  Ip3ff_2_.field("si").connect(Ip3ff_2__si);

  const Ip3ff_1_ = m.instance("Ip3ff_1_", dff_sModule, { SIZE: 1 });
  Ip3ff_1_.field("din").connect(Ip3ff_1__din);
  Ip3ff_1_.field("clk").connect(clk);
  Ip3ff_1__q.connect(Ip3ff_1_.field("q"));
  Ip3ff_1_.field("se").connect(se);
  Ip3ff_1_.field("si").connect(Ip3ff_1__si);

  const Ip3ff_0_ = m.instance("Ip3ff_0_", dff_sModule, { SIZE: 1 });
  Ip3ff_0_.field("din").connect(Ip3ff_0__din);
  Ip3ff_0_.field("clk").connect(clk);
  Ip3ff_0__q.connect(Ip3ff_0_.field("q"));
  Ip3ff_0_.field("se").connect(se);
  Ip3ff_0_.field("si").connect(Ip3ff_0__si);

  const Ip4ff_3_ = m.instance("Ip4ff_3_", dff_sModule, { SIZE: 1 });
  Ip4ff_3_.field("din").connect(Ip4ff_3__din);
  Ip4ff_3_.field("clk").connect(clk);
  Ip4ff_3__q.connect(Ip4ff_3_.field("q"));
  Ip4ff_3_.field("se").connect(se);
  Ip4ff_3_.field("si").connect(Ip4ff_3__si);

  const Ip4ff_2_ = m.instance("Ip4ff_2_", dff_sModule, { SIZE: 1 });
  Ip4ff_2_.field("din").connect(Ip4ff_2__din);
  Ip4ff_2_.field("clk").connect(clk);
  Ip4ff_2__q.connect(Ip4ff_2_.field("q"));
  Ip4ff_2_.field("se").connect(se);
  Ip4ff_2_.field("si").connect(Ip4ff_2__si);

  const Ip4ff_1_ = m.instance("Ip4ff_1_", dff_sModule, { SIZE: 1 });
  Ip4ff_1_.field("din").connect(Ip4ff_1__din);
  Ip4ff_1_.field("clk").connect(clk);
  Ip4ff_1__q.connect(Ip4ff_1_.field("q"));
  Ip4ff_1_.field("se").connect(se);
  Ip4ff_1_.field("si").connect(Ip4ff_1__si);

  const Ip4ff_0_ = m.instance("Ip4ff_0_", dff_sModule, { SIZE: 1 });
  Ip4ff_0_.field("din").connect(Ip4ff_0__din);
  Ip4ff_0_.field("clk").connect(clk);
  Ip4ff_0__q.connect(Ip4ff_0_.field("q"));
  Ip4ff_0_.field("se").connect(se);
  Ip4ff_0_.field("si").connect(Ip4ff_0__si);

  const Ip5ff_1_ = m.instance("Ip5ff_1_", dff_sModule, { SIZE: 1 });
  Ip5ff_1_.field("din").connect(Ip5ff_1__din);
  Ip5ff_1_.field("clk").connect(clk);
  Ip5ff_1__q.connect(Ip5ff_1_.field("q"));
  Ip5ff_1_.field("se").connect(se);
  Ip5ff_1_.field("si").connect(Ip5ff_1__si);

  const Ip5ff_0_ = m.instance("Ip5ff_0_", dff_sModule, { SIZE: 1 });
  Ip5ff_0_.field("din").connect(Ip5ff_0__din);
  Ip5ff_0_.field("clk").connect(clk);
  Ip5ff_0__q.connect(Ip5ff_0_.field("q"));
  Ip5ff_0_.field("se").connect(se);
  Ip5ff_0_.field("si").connect(Ip5ff_0__si);

  const Ip6ff_1_ = m.instance("Ip6ff_1_", dff_sModule, { SIZE: 1 });
  Ip6ff_1_.field("din").connect(Ip6ff_1__din);
  Ip6ff_1_.field("clk").connect(clk);
  Ip6ff_1__q.connect(Ip6ff_1_.field("q"));
  Ip6ff_1_.field("se").connect(se);
  Ip6ff_1_.field("si").connect(Ip6ff_1__si);

  const Ip6ff_0_ = m.instance("Ip6ff_0_", dff_sModule, { SIZE: 1 });
  Ip6ff_0_.field("din").connect(Ip6ff_0__din);
  Ip6ff_0_.field("clk").connect(clk);
  Ip6ff_0__q.connect(Ip6ff_0_.field("q"));
  Ip6ff_0_.field("se").connect(se);
  Ip6ff_0_.field("si").connect(Ip6ff_0__si);

  const Ip7ff_7_ = m.instance("Ip7ff_7_", dff_sModule, { SIZE: 1 });
  Ip7ff_7_.field("din").connect(Ip7ff_7__din);
  Ip7ff_7_.field("clk").connect(clk);
  Ip7ff_7__q.connect(Ip7ff_7_.field("q"));
  Ip7ff_7_.field("se").connect(se);
  Ip7ff_7_.field("si").connect(Ip7ff_7__si);

  const Ip7ff_6_ = m.instance("Ip7ff_6_", dff_sModule, { SIZE: 1 });
  Ip7ff_6_.field("din").connect(Ip7ff_6__din);
  Ip7ff_6_.field("clk").connect(clk);
  Ip7ff_6__q.connect(Ip7ff_6_.field("q"));
  Ip7ff_6_.field("se").connect(se);
  Ip7ff_6_.field("si").connect(Ip7ff_6__si);

  const Ip7ff_5_ = m.instance("Ip7ff_5_", dff_sModule, { SIZE: 1 });
  Ip7ff_5_.field("din").connect(Ip7ff_5__din);
  Ip7ff_5_.field("clk").connect(clk);
  Ip7ff_5__q.connect(Ip7ff_5_.field("q"));
  Ip7ff_5_.field("se").connect(se);
  Ip7ff_5_.field("si").connect(Ip7ff_5__si);

  const Ip7ff_4_ = m.instance("Ip7ff_4_", dff_sModule, { SIZE: 1 });
  Ip7ff_4_.field("din").connect(Ip7ff_4__din);
  Ip7ff_4_.field("clk").connect(clk);
  Ip7ff_4__q.connect(Ip7ff_4_.field("q"));
  Ip7ff_4_.field("se").connect(se);
  Ip7ff_4_.field("si").connect(Ip7ff_4__si);

  const Ip7ff_3_ = m.instance("Ip7ff_3_", dff_sModule, { SIZE: 1 });
  Ip7ff_3_.field("din").connect(Ip7ff_3__din);
  Ip7ff_3_.field("clk").connect(clk);
  Ip7ff_3__q.connect(Ip7ff_3_.field("q"));
  Ip7ff_3_.field("se").connect(se);
  Ip7ff_3_.field("si").connect(Ip7ff_3__si);

  const Ip7ff_2_ = m.instance("Ip7ff_2_", dff_sModule, { SIZE: 1 });
  Ip7ff_2_.field("din").connect(Ip7ff_2__din);
  Ip7ff_2_.field("clk").connect(clk);
  Ip7ff_2__q.connect(Ip7ff_2_.field("q"));
  Ip7ff_2_.field("se").connect(se);
  Ip7ff_2_.field("si").connect(Ip7ff_2__si);

  const Ip7ff_1_ = m.instance("Ip7ff_1_", dff_sModule, { SIZE: 1 });
  Ip7ff_1_.field("din").connect(Ip7ff_1__din);
  Ip7ff_1_.field("clk").connect(clk);
  Ip7ff_1__q.connect(Ip7ff_1_.field("q"));
  Ip7ff_1_.field("se").connect(se);
  Ip7ff_1_.field("si").connect(Ip7ff_1__si);

  const Ip7ff_0_ = m.instance("Ip7ff_0_", dff_sModule, { SIZE: 1 });
  Ip7ff_0_.field("din").connect(Ip7ff_0__din);
  Ip7ff_0_.field("clk").connect(clk);
  Ip7ff_0__q.connect(Ip7ff_0_.field("q"));
  Ip7ff_0_.field("se").connect(se);
  Ip7ff_0_.field("si").connect(Ip7ff_0__si);

  Imsk_5__din.connect(msk.bits(5));
  Imsk_5__si.connect(m.lit(0, 1));
  Imsk_4__din.connect(msk.bits(4));
  Imsk_4__si.connect(m.lit(0, 1));
  Ip0ff_7__din.connect(p0_g_7_7);
  Ip0ff_7__si.connect(m.lit(0, 1));
  Ip0ff_6__din.connect(p0_g_6_6);
  Ip0ff_6__si.connect(m.lit(0, 1));
  Ip0ff_5__din.connect(p0_g_5_5);
  Ip0ff_5__si.connect(m.lit(0, 1));
  Ip0ff_4__din.connect(p0_g_4_4);
  Ip0ff_4__si.connect(m.lit(0, 1));
  Ip0ff_3__din.connect(p0_g_3_3);
  Ip0ff_3__si.connect(m.lit(0, 1));
  Ip0ff_2__din.connect(p0_g_2_2);
  Ip0ff_2__si.connect(m.lit(0, 1));
  Ip0ff_1__din.connect(p0_g_1_1);
  Ip0ff_1__si.connect(m.lit(0, 1));
  Ip0ff_0__din.connect(p0_g_0_0);
  Ip0ff_0__si.connect(m.lit(0, 1));
  Ip1ff_7__din.connect(p1_g_7_7);
  Ip1ff_7__si.connect(m.lit(0, 1));
  Ip1ff_6__din.connect(p1_g_6_6);
  Ip1ff_6__si.connect(m.lit(0, 1));
  Ip1ff_5__din.connect(p1_g_5_5);
  Ip1ff_5__si.connect(m.lit(0, 1));
  Ip1ff_4__din.connect(p1_g_4_4);
  Ip1ff_4__si.connect(m.lit(0, 1));
  Ip1ff_3__din.connect(p1_g_3_3);
  Ip1ff_3__si.connect(m.lit(0, 1));
  Ip1ff_2__din.connect(p1_g_2_2);
  Ip1ff_2__si.connect(m.lit(0, 1));
  Ip1ff_1__din.connect(p1_g_1_1);
  Ip1ff_1__si.connect(m.lit(0, 1));
  Ip1ff_0__din.connect(p1_g_0_0);
  Ip1ff_0__si.connect(m.lit(0, 1));
  Ip2ff_7__din.connect(p2_g_7_7);
  Ip2ff_7__si.connect(m.lit(0, 1));
  Ip2ff_6__din.connect(p2_g_6_6);
  Ip2ff_6__si.connect(m.lit(0, 1));
  Ip2ff_5__din.connect(p2_g_5_5);
  Ip2ff_5__si.connect(m.lit(0, 1));
  Ip2ff_4__din.connect(p2_g_4_4);
  Ip2ff_4__si.connect(m.lit(0, 1));
  Ip2ff_3__din.connect(p2_g_3_3);
  Ip2ff_3__si.connect(m.lit(0, 1));
  Ip2ff_2__din.connect(p2_g_2_2);
  Ip2ff_2__si.connect(m.lit(0, 1));
  Ip2ff_1__din.connect(p2_g_1_1);
  Ip2ff_1__si.connect(m.lit(0, 1));
  Ip2ff_0__din.connect(p2_g_0_0);
  Ip2ff_0__si.connect(m.lit(0, 1));
  Ip3ff_7__din.connect(p3_g_7_7);
  Ip3ff_7__si.connect(m.lit(0, 1));
  Ip3ff_6__din.connect(p3_g_6_6);
  Ip3ff_6__si.connect(m.lit(0, 1));
  Ip3ff_5__din.connect(p3_g_5_5);
  Ip3ff_5__si.connect(m.lit(0, 1));
  Ip3ff_4__din.connect(p3_g_4_4);
  Ip3ff_4__si.connect(m.lit(0, 1));
  Ip3ff_3__din.connect(p3_g_3_3);
  Ip3ff_3__si.connect(m.lit(0, 1));
  Ip3ff_2__din.connect(p3_g_2_2);
  Ip3ff_2__si.connect(m.lit(0, 1));
  Ip3ff_1__din.connect(p3_g_1_1);
  Ip3ff_1__si.connect(m.lit(0, 1));
  Ip3ff_0__din.connect(p3_g_0_0);
  Ip3ff_0__si.connect(m.lit(0, 1));
  Ip4ff_3__din.connect(p4_g_3_3);
  Ip4ff_3__si.connect(m.lit(0, 1));
  Ip4ff_2__din.connect(p4_g_2_2);
  Ip4ff_2__si.connect(m.lit(0, 1));
  Ip4ff_1__din.connect(p4_g_1_1);
  Ip4ff_1__si.connect(m.lit(0, 1));
  Ip4ff_0__din.connect(p4_g_0_0);
  Ip4ff_0__si.connect(m.lit(0, 1));
  Ip5ff_1__din.connect(p5_g_1_1);
  Ip5ff_1__si.connect(m.lit(0, 1));
  Ip5ff_0__din.connect(p5_g_0_0);
  Ip5ff_0__si.connect(m.lit(0, 1));
  Ip6ff_1__din.connect(p6_g_1_1);
  Ip6ff_1__si.connect(m.lit(0, 1));
  Ip6ff_0__din.connect(p6_g_0_0);
  Ip6ff_0__si.connect(m.lit(0, 1));
  Ip7ff_7__din.connect(p7_g_7_7);
  Ip7ff_7__si.connect(m.lit(0, 1));
  Ip7ff_6__din.connect(p7_g_6_6);
  Ip7ff_6__si.connect(m.lit(0, 1));
  Ip7ff_5__din.connect(p7_g_5_5);
  Ip7ff_5__si.connect(m.lit(0, 1));
  Ip7ff_4__din.connect(p7_g_4_4);
  Ip7ff_4__si.connect(m.lit(0, 1));
  Ip7ff_3__din.connect(p7_g_3_3);
  Ip7ff_3__si.connect(m.lit(0, 1));
  Ip7ff_2__din.connect(p7_g_2_2);
  Ip7ff_2__si.connect(m.lit(0, 1));
  Ip7ff_1__din.connect(p7_g_1_1);
  Ip7ff_1__si.connect(m.lit(0, 1));
  Ip7ff_0__din.connect(p7_g_0_0);
  Ip7ff_0__si.connect(m.lit(0, 1));
  const p_0_0_part = Ip0ff_0__q.xor(Ip0ff_1__q).xor(Ip0ff_2__q).xor(Ip0ff_3__q).xor(Ip0ff_4__q);
  p_0_0.connect(p_0_0_part.xor(Ip0ff_5__q).xor(Ip0ff_6__q).xor(Ip0ff_7__q));
  const p_1_1_part = Ip1ff_0__q.xor(Ip1ff_1__q).xor(Ip1ff_2__q).xor(Ip1ff_3__q).xor(Ip1ff_4__q);
  p_1_1.connect(p_1_1_part.xor(Ip1ff_5__q).xor(Ip1ff_6__q).xor(Ip1ff_7__q));
  const p_2_2_part = Ip2ff_0__q.xor(Ip2ff_1__q).xor(Ip2ff_2__q).xor(Ip2ff_3__q).xor(Ip2ff_4__q);
  p_2_2.connect(p_2_2_part.xor(Ip2ff_5__q).xor(Ip2ff_6__q).xor(Ip2ff_7__q));
  const p_3_3_part = Ip3ff_0__q.xor(Ip3ff_1__q).xor(Ip3ff_2__q).xor(Ip3ff_3__q).xor(Ip3ff_4__q);
  p_3_3.connect(p_3_3_part.xor(Ip3ff_5__q).xor(Ip3ff_6__q).xor(Ip3ff_7__q));
  p_4_4.connect(Ip4ff_0__q.xor(Ip4ff_1__q).xor(Ip4ff_2__q).xor(Ip4ff_3__q).xor(msk_w4));
  p_5_5.connect(Ip5ff_0__q.xor(Ip5ff_1__q).xor(Ip4ff_2__q).xor(Ip4ff_3__q).xor(msk_w5));
  p_6_6.connect(Ip6ff_0__q.xor(Ip6ff_1__q));
  const p_7_7_part = Ip7ff_0__q.xor(Ip7ff_1__q).xor(Ip7ff_2__q).xor(Ip7ff_3__q).xor(Ip7ff_4__q);
  p_7_7.connect(p_7_7_part.xor(Ip7ff_5__q).xor(Ip7ff_6__q).xor(Ip7ff_7__q));
  m.at(source, 175, () => p_1.connect(m.cat(p_7_7, p_6_6, p_5_5, p_4_4, p_3_3, p_2_2, p_1_1, p_0_0)));
  const p0_g_0_0_part = d.bits(4);
  const p0_g_0_0_part_1 = d.bits(3);
  const p0_g_0_0_part_2 = d.bits(1);
  const p0_g_0_0_part_3 = d.bits(0);
  const p0_g_0_0_part_4 = p0_g_0_0_part_3.xor(p0_g_0_0_part_2);
  p0_g_0_0.connect(p0_g_0_0_part_4.xor(p0_g_0_0_part_1).xor(p0_g_0_0_part));
  const p0_g_1_1_part = d.bits(11);
  const p0_g_1_1_part_1 = d.bits(10);
  const p0_g_1_1_part_2 = d.bits(8);
  const p0_g_1_1_part_3 = d.bits(6);
  p0_g_1_1.connect(p0_g_1_1_part_3.xor(p0_g_1_1_part_2).xor(p0_g_1_1_part_1).xor(p0_g_1_1_part));
  const p0_g_2_2_part = d.bits(19);
  const p0_g_2_2_part_1 = d.bits(17);
  const p0_g_2_2_part_2 = d.bits(15);
  const p0_g_2_2_part_3 = d.bits(13);
  p0_g_2_2.connect(p0_g_2_2_part_3.xor(p0_g_2_2_part_2).xor(p0_g_2_2_part_1).xor(p0_g_2_2_part));
  const p0_g_3_3_part = d.bits(26);
  const p0_g_3_3_part_1 = d.bits(25);
  const p0_g_3_3_part_2 = d.bits(23);
  const p0_g_3_3_part_3 = d.bits(21);
  const p0_g_3_3_part_4 = p0_g_3_3_part_3.xor(p0_g_3_3_part_2);
  p0_g_3_3.connect(p0_g_3_3_part_4.xor(p0_g_3_3_part_1).xor(p0_g_3_3_part));
  const p0_g_4_4_part = d.bits(34);
  const p0_g_4_4_part_1 = d.bits(32);
  const p0_g_4_4_part_2 = d.bits(30);
  const p0_g_4_4_part_3 = d.bits(28);
  p0_g_4_4.connect(p0_g_4_4_part_3.xor(p0_g_4_4_part_2).xor(p0_g_4_4_part_1).xor(p0_g_4_4_part));
  const p0_g_5_5_part = d.bits(42);
  const p0_g_5_5_part_1 = d.bits(40);
  const p0_g_5_5_part_2 = d.bits(38);
  const p0_g_5_5_part_3 = d.bits(36);
  const p0_g_5_5_part_4 = p0_g_5_5_part_3.xor(p0_g_5_5_part_2);
  p0_g_5_5.connect(p0_g_5_5_part_4.xor(p0_g_5_5_part_1).xor(p0_g_5_5_part));
  const p0_g_6_6_part = d.bits(50);
  const p0_g_6_6_part_1 = d.bits(48);
  const p0_g_6_6_part_2 = d.bits(46);
  const p0_g_6_6_part_3 = d.bits(44);
  const p0_g_6_6_part_4 = p0_g_6_6_part_3.xor(p0_g_6_6_part_2);
  p0_g_6_6.connect(p0_g_6_6_part_4.xor(p0_g_6_6_part_1).xor(p0_g_6_6_part));
  const p0_g_7_7_part = d.bits(63);
  const p0_g_7_7_part_1 = d.bits(61);
  const p0_g_7_7_part_2 = d.bits(59);
  const p0_g_7_7_part_3 = d.bits(57);
  const p0_g_7_7_part_4 = d.bits(56);
  const p0_g_7_7_part_5 = d.bits(54);
  const p0_g_7_7_part_6 = d.bits(52);
  const p0_g_7_7_part_7 = p0_g_7_7_part_6.xor(p0_g_7_7_part_5).xor(p0_g_7_7_part_4).xor(p0_g_7_7_part_3);
  const p0_g_7_7_part_8 = p0_g_7_7_part_7.xor(p0_g_7_7_part_2).xor(p0_g_7_7_part_1).xor(p0_g_7_7_part);
  p0_g_7_7.connect(p0_g_7_7_part_8.xor(msk.bits(0)));
  m.at(source, 115, () => p0_g.connect(m.cat(p0_g_7_7, p0_g_6_6, p0_g_5_5, p0_g_4_4, p0_g_3_3, p0_g_2_2, p0_g_1_1, p0_g_0_0)));
  const p1_g_0_0_part = d.bits(5);
  const p1_g_0_0_part_1 = d.bits(2);
  p1_g_0_0.connect(p0_g_0_0_part_3.xor(p1_g_0_0_part_1).xor(p0_g_0_0_part_1).xor(p1_g_0_0_part));
  const p1_g_1_1_part = d.bits(12);
  const p1_g_1_1_part_1 = d.bits(9);
  p1_g_1_1.connect(p0_g_1_1_part_3.xor(p1_g_1_1_part_1).xor(p0_g_1_1_part_1).xor(p1_g_1_1_part));
  const p1_g_2_2_part = d.bits(20);
  const p1_g_2_2_part_1 = d.bits(16);
  p1_g_2_2.connect(p0_g_2_2_part_3.xor(p1_g_2_2_part_1).xor(p0_g_2_2_part_1).xor(p1_g_2_2_part));
  const p1_g_3_3_part = d.bits(27);
  const p1_g_3_3_part_1 = d.bits(24);
  p1_g_3_3.connect(p0_g_3_3_part_3.xor(p1_g_3_3_part_1).xor(p0_g_3_3_part_1).xor(p1_g_3_3_part));
  const p1_g_4_4_part = d.bits(35);
  const p1_g_4_4_part_1 = d.bits(31);
  p1_g_4_4.connect(p0_g_4_4_part_3.xor(p1_g_4_4_part_1).xor(p0_g_4_4_part_1).xor(p1_g_4_4_part));
  const p1_g_5_5_part = d.bits(43);
  const p1_g_5_5_part_1 = d.bits(39);
  p1_g_5_5.connect(p0_g_5_5_part_3.xor(p1_g_5_5_part_1).xor(p0_g_5_5_part_1).xor(p1_g_5_5_part));
  const p1_g_6_6_part = d.bits(51);
  const p1_g_6_6_part_1 = d.bits(47);
  p1_g_6_6.connect(p0_g_6_6_part_3.xor(p1_g_6_6_part_1).xor(p0_g_6_6_part_1).xor(p1_g_6_6_part));
  const p1_g_7_7_part = d.bits(62);
  const p1_g_7_7_part_1 = d.bits(58);
  const p1_g_7_7_part_2 = d.bits(55);
  const p1_g_7_7_part_3 = p0_g_7_7_part_6.xor(p1_g_7_7_part_2).xor(p0_g_7_7_part_4).xor(p1_g_7_7_part_1);
  const p1_g_7_7_part_4 = p1_g_7_7_part_3.xor(p0_g_7_7_part_2).xor(p1_g_7_7_part).xor(p0_g_7_7_part);
  p1_g_7_7.connect(p1_g_7_7_part_4.xor(msk.bits(1)));
  m.at(source, 126, () => p1_g.connect(m.cat(p1_g_7_7, p1_g_6_6, p1_g_5_5, p1_g_4_4, p1_g_3_3, p1_g_2_2, p1_g_1_1, p1_g_0_0)));
  const p2_g_0_0_part = d.bits(7);
  p2_g_0_0.connect(p0_g_0_0_part_2.xor(p1_g_0_0_part_1).xor(p0_g_0_0_part_1).xor(p2_g_0_0_part));
  const p2_g_1_1_part = d.bits(14);
  const p2_g_1_1_part_1 = p0_g_1_1_part_2.xor(p1_g_1_1_part_1).xor(p0_g_1_1_part_1);
  p2_g_1_1.connect(p2_g_1_1_part_1.xor(p2_g_1_1_part));
  const p2_g_2_2_part = d.bits(22);
  p2_g_2_2.connect(p0_g_2_2_part_2.xor(p1_g_2_2_part_1).xor(p0_g_2_2_part_1).xor(p2_g_2_2_part));
  const p2_g_3_3_part = d.bits(29);
  const p2_g_3_3_part_1 = p0_g_3_3_part_2.xor(p1_g_3_3_part_1).xor(p0_g_3_3_part_1);
  p2_g_3_3.connect(p2_g_3_3_part_1.xor(p2_g_3_3_part));
  const p2_g_4_4_part = d.bits(37);
  p2_g_4_4.connect(p0_g_4_4_part_2.xor(p1_g_4_4_part_1).xor(p0_g_4_4_part_1).xor(p2_g_4_4_part));
  const p2_g_5_5_part = d.bits(45);
  const p2_g_5_5_part_1 = p0_g_5_5_part_2.xor(p1_g_5_5_part_1).xor(p0_g_5_5_part_1);
  p2_g_5_5.connect(p2_g_5_5_part_1.xor(p2_g_5_5_part));
  const p2_g_6_6_part = d.bits(53);
  p2_g_6_6.connect(p0_g_6_6_part_2.xor(p1_g_6_6_part_1).xor(p0_g_6_6_part_1).xor(p2_g_6_6_part));
  const p2_g_7_7_part = d.bits(60);
  const p2_g_7_7_part_1 = p0_g_7_7_part_5.xor(p1_g_7_7_part_2).xor(p0_g_7_7_part_4);
  const p2_g_7_7_part_2 = p2_g_7_7_part_1.xor(p2_g_7_7_part).xor(p0_g_7_7_part_1).xor(p1_g_7_7_part);
  p2_g_7_7.connect(p2_g_7_7_part_2.xor(p0_g_7_7_part).xor(msk.bits(2)));
  m.at(source, 137, () => p2_g.connect(m.cat(p2_g_7_7, p2_g_6_6, p2_g_5_5, p2_g_4_4, p2_g_3_3, p2_g_2_2, p2_g_1_1, p2_g_0_0)));
  p3_g_0_0.connect(p0_g_0_0_part.xor(p1_g_0_0_part).xor(p0_g_1_1_part_3).xor(p2_g_0_0_part));
  const p3_g_1_1_part = d.bits(18);
  p3_g_1_1.connect(p2_g_1_1_part_1.xor(p3_g_1_1_part));
  p3_g_2_2.connect(p0_g_2_2_part.xor(p1_g_2_2_part).xor(p0_g_3_3_part_3).xor(p2_g_2_2_part));
  const p3_g_3_3_part = d.bits(33);
  p3_g_3_3.connect(p2_g_3_3_part_1.xor(p3_g_3_3_part));
  p3_g_4_4.connect(p0_g_4_4_part.xor(p1_g_4_4_part).xor(p0_g_5_5_part_3).xor(p2_g_4_4_part));
  const p3_g_5_5_part = d.bits(49);
  p3_g_5_5.connect(p2_g_5_5_part_1.xor(p3_g_5_5_part));
  p3_g_6_6.connect(p0_g_6_6_part.xor(p1_g_6_6_part).xor(p0_g_7_7_part_6).xor(p2_g_6_6_part));
  p3_g_7_7.connect(p2_g_7_7_part_1.xor(msk.bits(3)));
  m.at(source, 148, () => p3_g.connect(m.cat(p3_g_7_7, p3_g_6_6, p3_g_5_5, p3_g_4_4, p3_g_3_3, p3_g_2_2, p3_g_1_1, p3_g_0_0)));
  const p4_g_0_0_part = p0_g_1_1_part.xor(p1_g_1_1_part).xor(p0_g_2_2_part_3).xor(p2_g_1_1_part);
  const p4_g_0_0_part_1 = p4_g_0_0_part.xor(p0_g_2_2_part_2).xor(p1_g_2_2_part_1).xor(p0_g_2_2_part_1);
  p4_g_0_0.connect(p4_g_0_0_part_1.xor(p3_g_1_1_part));
  const p4_g_1_1_part = d.bits(41);
  const p4_g_1_1_part_1 = p0_g_2_2_part.xor(p1_g_2_2_part).xor(p0_g_3_3_part_3).xor(p2_g_2_2_part).xor(p0_g_3_3_part_2);
  p4_g_1_1.connect(p4_g_1_1_part_1.xor(p1_g_3_3_part_1).xor(p0_g_3_3_part_1).xor(p4_g_1_1_part));
  const p4_g_2_2_part = p0_g_5_5_part.xor(p1_g_5_5_part).xor(p0_g_6_6_part_3).xor(p2_g_5_5_part);
  const p4_g_2_2_part_1 = p4_g_2_2_part.xor(p0_g_6_6_part_2).xor(p1_g_6_6_part_1).xor(p0_g_6_6_part_1);
  p4_g_2_2.connect(p4_g_2_2_part_1.xor(p3_g_5_5_part));
  const p4_g_3_3_part = p0_g_6_6_part.xor(p1_g_6_6_part).xor(p0_g_7_7_part_6).xor(p2_g_6_6_part).xor(p0_g_7_7_part_5);
  p4_g_3_3.connect(p4_g_3_3_part.xor(p1_g_7_7_part_2).xor(p0_g_7_7_part_4));
  m.at(source, 156, () => p4_g.connect(m.cat(p4_g_3_3, p4_g_2_2, p4_g_1_1, p4_g_0_0)));
  const p5_g_0_0_part = p0_g_3_3_part.xor(p1_g_3_3_part).xor(p0_g_4_4_part_3).xor(p2_g_3_3_part);
  const p5_g_0_0_part_1 = p5_g_0_0_part.xor(p0_g_4_4_part_2).xor(p1_g_4_4_part_1).xor(p0_g_4_4_part_1);
  p5_g_0_0.connect(p5_g_0_0_part_1.xor(p3_g_3_3_part));
  const p5_g_1_1_part = p0_g_4_4_part.xor(p1_g_4_4_part).xor(p0_g_5_5_part_3).xor(p2_g_4_4_part).xor(p0_g_5_5_part_2);
  p5_g_1_1.connect(p5_g_1_1_part.xor(p1_g_5_5_part_1).xor(p0_g_5_5_part_1).xor(p4_g_1_1_part));
  m.at(source, 161, () => p5_g.connect(m.cat(p5_g_1_1, p5_g_0_0)));
  p6_g_0_0.connect(p0_g_7_7_part_3.xor(p1_g_7_7_part_1).xor(p0_g_7_7_part_2).xor(p2_g_7_7_part));
  p6_g_1_1.connect(p0_g_7_7_part_1.xor(p1_g_7_7_part).xor(p0_g_7_7_part).xor(msk.bits(6)));
  m.at(source, 172, () => p6_g.connect(m.cat(p6_g_1_1, p6_g_0_0)));
  p7_g_0_0.connect(p0_g_0_0_part_4.xor(p1_g_0_0_part_1).xor(p0_g_0_0_part));
  p7_g_1_1.connect(p1_g_0_0_part.xor(p2_g_0_0_part).xor(p0_g_1_1_part_1).xor(p0_g_1_1_part));
  p7_g_2_2.connect(p1_g_1_1_part.xor(p2_g_1_1_part).xor(p0_g_2_2_part_1).xor(p3_g_1_1_part));
  p7_g_3_3.connect(p0_g_3_3_part_4.xor(p1_g_3_3_part_1).xor(p0_g_3_3_part));
  p7_g_4_4.connect(p1_g_3_3_part.xor(p2_g_3_3_part).xor(p0_g_4_4_part_1).xor(p3_g_3_3_part));
  p7_g_5_5.connect(p0_g_5_5_part_4.xor(p1_g_5_5_part_1).xor(p4_g_1_1_part));
  p7_g_6_6.connect(p0_g_6_6_part_4.xor(p1_g_6_6_part_1).xor(p0_g_6_6_part));
  const p7_g_7_7_part = p1_g_6_6_part.xor(p2_g_6_6_part).xor(p0_g_7_7_part_4).xor(p0_g_7_7_part_3);
  const p7_g_7_7_part_1 = p7_g_7_7_part.xor(p1_g_7_7_part_1).xor(p2_g_7_7_part).xor(p0_g_7_7_part);
  p7_g_7_7.connect(p7_g_7_7_part_1.xor(msk.bits(7)));
  m.at(source, 183, () => p7_g.connect(m.cat(p7_g_7_7, p7_g_6_6, p7_g_5_5, p7_g_4_4, p7_g_3_3, p7_g_2_2, p7_g_1_1, p7_g_0_0)));
  m.at(source, 63, () => p0_w.connect(m.cat(
    Ip0ff_7__q, Ip0ff_6__q, Ip0ff_5__q, Ip0ff_4__q, Ip0ff_3__q, Ip0ff_2__q, Ip0ff_1__q,
    Ip0ff_0__q
  )));
  m.at(source, 71, () => p1_w.connect(m.cat(
    Ip1ff_7__q, Ip1ff_6__q, Ip1ff_5__q, Ip1ff_4__q, Ip1ff_3__q, Ip1ff_2__q, Ip1ff_1__q,
    Ip1ff_0__q
  )));
  m.at(source, 79, () => p2_w.connect(m.cat(
    Ip2ff_7__q, Ip2ff_6__q, Ip2ff_5__q, Ip2ff_4__q, Ip2ff_3__q, Ip2ff_2__q, Ip2ff_1__q,
    Ip2ff_0__q
  )));
  m.at(source, 87, () => p3_w.connect(m.cat(
    Ip3ff_7__q, Ip3ff_6__q, Ip3ff_5__q, Ip3ff_4__q, Ip3ff_3__q, Ip3ff_2__q, Ip3ff_1__q,
    Ip3ff_0__q
  )));
  m.at(source, 91, () => p4_w.connect(m.cat(Ip4ff_3__q, Ip4ff_2__q, Ip4ff_1__q, Ip4ff_0__q)));
  m.at(source, 93, () => p5_w.connect(m.cat(Ip5ff_1__q, Ip5ff_0__q)));
  m.at(source, 95, () => p6_w.connect(m.cat(Ip6ff_1__q, Ip6ff_0__q)));
  m.at(source, 103, () => p7_w.connect(m.cat(
    Ip7ff_7__q, Ip7ff_6__q, Ip7ff_5__q, Ip7ff_4__q, Ip7ff_3__q, Ip7ff_2__q, Ip7ff_1__q,
    Ip7ff_0__q
  )));
}));
