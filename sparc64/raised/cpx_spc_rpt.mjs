// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: cpx_spc_rpt.v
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
// T1-CPU/rtl/cpx_spc_rpt.v:26 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-CPU/rtl/cpx_spc_rpt.v";
export default defineModule("cpx_spc_rpt", m => m.at(source, 26, () => {
  const so = m.output("so", 1);
  const cpx_spc_data_cx3 = m.output("cpx_spc_data_cx3", 145);
  const cpx_spc_data_rdy_cx3 = m.output("cpx_spc_data_rdy_cx3", 1);
  const cpx_spc_data_cx3_b144to140 = m.output("cpx_spc_data_cx3_b144to140", 5);
  const cpx_spc_data_cx3_b120to118 = m.output("cpx_spc_data_cx3_b120to118", 3);
  const cpx_spc_data_cx3_b0 = m.output("cpx_spc_data_cx3_b0", 1);
  const cpx_spc_data_cx3_b4 = m.output("cpx_spc_data_cx3_b4", 1);
  const cpx_spc_data_cx3_b8 = m.output("cpx_spc_data_cx3_b8", 1);
  const cpx_spc_data_cx3_b12 = m.output("cpx_spc_data_cx3_b12", 1);
  const cpx_spc_data_cx3_b16 = m.output("cpx_spc_data_cx3_b16", 1);
  const cpx_spc_data_cx3_b20 = m.output("cpx_spc_data_cx3_b20", 1);
  const cpx_spc_data_cx3_b24 = m.output("cpx_spc_data_cx3_b24", 1);
  const cpx_spc_data_cx3_b28 = m.output("cpx_spc_data_cx3_b28", 1);
  const cpx_spc_data_cx3_b32 = m.output("cpx_spc_data_cx3_b32", 1);
  const cpx_spc_data_cx3_b35 = m.output("cpx_spc_data_cx3_b35", 1);
  const cpx_spc_data_cx3_b38 = m.output("cpx_spc_data_cx3_b38", 1);
  const cpx_spc_data_cx3_b41 = m.output("cpx_spc_data_cx3_b41", 1);
  const cpx_spc_data_cx3_b44 = m.output("cpx_spc_data_cx3_b44", 1);
  const cpx_spc_data_cx3_b47 = m.output("cpx_spc_data_cx3_b47", 1);
  const cpx_spc_data_cx3_b50 = m.output("cpx_spc_data_cx3_b50", 1);
  const cpx_spc_data_cx3_b53 = m.output("cpx_spc_data_cx3_b53", 1);
  const cpx_spc_data_cx3_b56 = m.output("cpx_spc_data_cx3_b56", 1);
  const cpx_spc_data_cx3_b60 = m.output("cpx_spc_data_cx3_b60", 1);
  const cpx_spc_data_cx3_b64 = m.output("cpx_spc_data_cx3_b64", 1);
  const cpx_spc_data_cx3_b68 = m.output("cpx_spc_data_cx3_b68", 1);
  const cpx_spc_data_cx3_b72 = m.output("cpx_spc_data_cx3_b72", 1);
  const cpx_spc_data_cx3_b76 = m.output("cpx_spc_data_cx3_b76", 1);
  const cpx_spc_data_cx3_b80 = m.output("cpx_spc_data_cx3_b80", 1);
  const cpx_spc_data_cx3_b84 = m.output("cpx_spc_data_cx3_b84", 1);
  const cpx_spc_data_cx3_b88 = m.output("cpx_spc_data_cx3_b88", 1);
  const cpx_spc_data_cx3_b91 = m.output("cpx_spc_data_cx3_b91", 1);
  const cpx_spc_data_cx3_b94 = m.output("cpx_spc_data_cx3_b94", 1);
  const cpx_spc_data_cx3_b97 = m.output("cpx_spc_data_cx3_b97", 1);
  const cpx_spc_data_cx3_b100 = m.output("cpx_spc_data_cx3_b100", 1);
  const cpx_spc_data_cx3_b103 = m.output("cpx_spc_data_cx3_b103", 1);
  const cpx_spc_data_cx3_b106 = m.output("cpx_spc_data_cx3_b106", 1);
  const cpx_spc_data_cx3_b109 = m.output("cpx_spc_data_cx3_b109", 1);
  const rclk = m.input("rclk", 1);
  const si = m.input("si", 1);
  const se = m.input("se", 1);
  const cpx_spc_data_cx2 = m.input("cpx_spc_data_cx2", 145);
  const cpx_spc_data_rdy_cx2 = m.input("cpx_spc_data_rdy_cx2", 1);

  m.at(source, 106, () => cpx_spc_data_cx3_b144to140.connect(cpx_spc_data_cx3.bits(144, 140)));
  m.at(source, 107, () => cpx_spc_data_cx3_b120to118.connect(cpx_spc_data_cx3.bits(120, 118)));
  m.at(source, 109, () => cpx_spc_data_cx3_b0.connect(cpx_spc_data_cx3.bits(0)));
  m.at(source, 110, () => cpx_spc_data_cx3_b4.connect(cpx_spc_data_cx3.bits(4)));
  m.at(source, 111, () => cpx_spc_data_cx3_b8.connect(cpx_spc_data_cx3.bits(8)));
  m.at(source, 112, () => cpx_spc_data_cx3_b12.connect(cpx_spc_data_cx3.bits(12)));
  m.at(source, 113, () => cpx_spc_data_cx3_b16.connect(cpx_spc_data_cx3.bits(16)));
  m.at(source, 114, () => cpx_spc_data_cx3_b20.connect(cpx_spc_data_cx3.bits(20)));
  m.at(source, 115, () => cpx_spc_data_cx3_b24.connect(cpx_spc_data_cx3.bits(24)));
  m.at(source, 116, () => cpx_spc_data_cx3_b28.connect(cpx_spc_data_cx3.bits(28)));
  m.at(source, 118, () => cpx_spc_data_cx3_b32.connect(cpx_spc_data_cx3.bits(32)));
  m.at(source, 119, () => cpx_spc_data_cx3_b35.connect(cpx_spc_data_cx3.bits(35)));
  m.at(source, 120, () => cpx_spc_data_cx3_b38.connect(cpx_spc_data_cx3.bits(38)));
  m.at(source, 121, () => cpx_spc_data_cx3_b41.connect(cpx_spc_data_cx3.bits(41)));
  m.at(source, 122, () => cpx_spc_data_cx3_b44.connect(cpx_spc_data_cx3.bits(44)));
  m.at(source, 123, () => cpx_spc_data_cx3_b47.connect(cpx_spc_data_cx3.bits(47)));
  m.at(source, 124, () => cpx_spc_data_cx3_b50.connect(cpx_spc_data_cx3.bits(50)));
  m.at(source, 125, () => cpx_spc_data_cx3_b53.connect(cpx_spc_data_cx3.bits(53)));
  m.at(source, 127, () => cpx_spc_data_cx3_b56.connect(cpx_spc_data_cx3.bits(56)));
  m.at(source, 128, () => cpx_spc_data_cx3_b60.connect(cpx_spc_data_cx3.bits(60)));
  m.at(source, 129, () => cpx_spc_data_cx3_b64.connect(cpx_spc_data_cx3.bits(64)));
  m.at(source, 130, () => cpx_spc_data_cx3_b68.connect(cpx_spc_data_cx3.bits(68)));
  m.at(source, 131, () => cpx_spc_data_cx3_b72.connect(cpx_spc_data_cx3.bits(72)));
  m.at(source, 132, () => cpx_spc_data_cx3_b76.connect(cpx_spc_data_cx3.bits(76)));
  m.at(source, 133, () => cpx_spc_data_cx3_b80.connect(cpx_spc_data_cx3.bits(80)));
  m.at(source, 134, () => cpx_spc_data_cx3_b84.connect(cpx_spc_data_cx3.bits(84)));
  m.at(source, 136, () => cpx_spc_data_cx3_b88.connect(cpx_spc_data_cx3.bits(88)));
  m.at(source, 137, () => cpx_spc_data_cx3_b91.connect(cpx_spc_data_cx3.bits(91)));
  m.at(source, 138, () => cpx_spc_data_cx3_b94.connect(cpx_spc_data_cx3.bits(94)));
  m.at(source, 139, () => cpx_spc_data_cx3_b97.connect(cpx_spc_data_cx3.bits(97)));
  m.at(source, 140, () => cpx_spc_data_cx3_b100.connect(cpx_spc_data_cx3.bits(100)));
  m.at(source, 141, () => cpx_spc_data_cx3_b103.connect(cpx_spc_data_cx3.bits(103)));
  m.at(source, 142, () => cpx_spc_data_cx3_b106.connect(cpx_spc_data_cx3.bits(106)));
  m.at(source, 143, () => cpx_spc_data_cx3_b109.connect(cpx_spc_data_cx3.bits(109)));
  so.connect(m.lit(0, 1));

  const rclk_clock = rclk.asClock();
  const cpx_spc_data_cx3_reg = m.reg("cpx_spc_data_cx3_reg", 145, { clock: rclk_clock });
  m.dontTouch(cpx_spc_data_cx3_reg);
  cpx_spc_data_cx3.connect(cpx_spc_data_cx3_reg);
  m.at(source, 100, () => cpx_spc_data_cx3_reg.connect(cpx_spc_data_cx2));
  const cpx_spc_data_rdy_cx3_reg = m.reg("cpx_spc_data_rdy_cx3_reg", 1, { clock: rclk_clock });
  m.dontTouch(cpx_spc_data_rdy_cx3_reg);
  cpx_spc_data_rdy_cx3.connect(cpx_spc_data_rdy_cx3_reg);
  m.at(source, 100, () => cpx_spc_data_rdy_cx3_reg.connect(cpx_spc_data_rdy_cx2));
}));
