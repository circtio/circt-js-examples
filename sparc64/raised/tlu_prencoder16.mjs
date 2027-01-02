// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: tlu_prencoder16.v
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
// T1-CPU/tlu/tlu_prencoder16.v:39 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-CPU/tlu/tlu_prencoder16.v";
export default defineModule("tlu_prencoder16", m => m.at(source, 39, () => {
  const din = m.input("din", 15);
  const dout = m.output("dout", 4);

  const onehot = m.wire("onehot", 15);
  const onehot_0_0 = m.wire("onehot_0_0", 1);
  const onehot_1_1 = m.wire("onehot_1_1", 1);
  const onehot_2_2 = m.wire("onehot_2_2", 1);
  const onehot_3_3 = m.wire("onehot_3_3", 1);
  const onehot_4_4 = m.wire("onehot_4_4", 1);
  const onehot_5_5 = m.wire("onehot_5_5", 1);
  const onehot_6_6 = m.wire("onehot_6_6", 1);
  const onehot_7_7 = m.wire("onehot_7_7", 1);
  const onehot_8_8 = m.wire("onehot_8_8", 1);
  const onehot_9_9 = m.wire("onehot_9_9", 1);
  const onehot_10_10 = m.wire("onehot_10_10", 1);
  const onehot_11_11 = m.wire("onehot_11_11", 1);
  const onehot_12_12 = m.wire("onehot_12_12", 1);
  const onehot_13_13 = m.wire("onehot_13_13", 1);
  const onehot_14_14 = m.wire("onehot_14_14", 1);
  const dout_0_0 = m.wire("dout_0_0", 1);
  const dout_1_1 = m.wire("dout_1_1", 1);
  const dout_2_2 = m.wire("dout_2_2", 1);
  const dout_3_3 = m.wire("dout_3_3", 1);

  onehot_0_0.connect(din.bits(0).and(din.bits(14, 1).orR().not()));
  onehot_1_1.connect(din.bits(1).and(din.bits(14, 2).orR().not()));
  onehot_2_2.connect(din.bits(2).and(din.bits(14, 3).orR().not()));
  onehot_3_3.connect(din.bits(3).and(din.bits(14, 4).orR().not()));
  onehot_4_4.connect(din.bits(4).and(din.bits(14, 5).orR().not()));
  onehot_5_5.connect(din.bits(5).and(din.bits(14, 6).orR().not()));
  onehot_6_6.connect(din.bits(6).and(din.bits(14, 7).orR().not()));
  onehot_7_7.connect(din.bits(7).and(din.bits(14, 8).orR().not()));
  onehot_8_8.connect(din.bits(8).and(din.bits(14, 9).orR().not()));
  onehot_9_9.connect(din.bits(9).and(din.bits(14, 10).orR().not()));
  onehot_10_10.connect(din.bits(10).and(din.bits(14, 11).orR().not()));
  onehot_11_11.connect(din.bits(11).and(din.bits(14, 12).orR().not()));
  onehot_12_12.connect(din.bits(12).and(din.bits(14, 13).orR().not()));
  onehot_13_13.connect(din.bits(13).and(din.bits(14).not()));
  onehot_14_14.connect(din.bits(14));
  m.at(source, 60, () => onehot.connect(m.cat(
    onehot_14_14, onehot_13_13, onehot_12_12, onehot_11_11, onehot_10_10, onehot_9_9,
    onehot_8_8, onehot_7_7, onehot_6_6, onehot_5_5, onehot_4_4, onehot_3_3, onehot_2_2,
    onehot_1_1, onehot_0_0
  )));
  const dout_0_0_part = onehot_0_0.or(onehot_2_2).or(onehot_4_4).or(onehot_6_6).or(onehot_8_8);
  dout_0_0.connect(dout_0_0_part.or(onehot_10_10).or(onehot_12_12).or(onehot_14_14));
  const dout_1_1_part = m.cat(onehot_2_2, onehot_1_1).orR().or(m.cat(onehot_6_6, onehot_5_5).orR());
  dout_1_1.connect(dout_1_1_part.or(m.cat(onehot_10_10, onehot_9_9).orR()).or(m.cat(onehot_14_14, onehot_13_13).orR()));
  const dout_2_2_part = m.cat(onehot_14_14, onehot_13_13, onehot_12_12, onehot_11_11).orR();
  dout_2_2.connect(m.cat(onehot_6_6, onehot_5_5, onehot_4_4, onehot_3_3).orR().or(dout_2_2_part));
  const dout_3_3_part = m.cat(
    onehot_14_14, onehot_13_13, onehot_12_12, onehot_11_11, onehot_10_10, onehot_9_9,
    onehot_8_8, onehot_7_7
  );
  dout_3_3.connect(dout_3_3_part.orR());
  m.at(source, 67, () => dout.connect(m.cat(dout_3_3, dout_2_2, dout_1_1, dout_0_0)));
}));
