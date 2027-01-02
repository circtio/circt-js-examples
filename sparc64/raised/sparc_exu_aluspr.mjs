// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: sparc_exu_aluspr.v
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
// T1-CPU/exu/sparc_exu_aluspr.v:29 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-CPU/exu/sparc_exu_aluspr.v";
export default defineModule("sparc_exu_aluspr", m => m.at(source, 29, () => {
  const spr_out = m.output("spr_out", 64);
  const rs1_data = m.input("rs1_data", 64);
  const rs2_data = m.input("rs2_data", 64);
  const cin = m.input("cin", 1);

  const rs1_data_xor_rs2_data = m.wire("rs1_data_xor_rs2_data", 64);
  const rs1_data_or_rs2_data = m.wire("rs1_data_or_rs2_data", 63);
  const shift_or = m.wire("shift_or", 64);

  m.at(source, 45, () => rs1_data_xor_rs2_data.connect(rs1_data.xor(rs2_data)));
  m.at(source, 46, () => rs1_data_or_rs2_data.connect(rs1_data.bits(62, 0).or(rs2_data.bits(62, 0))));
  m.at(source, 47, () => shift_or.connect(m.cat(rs1_data_or_rs2_data, cin)));
  m.at(source, 49, () => spr_out.connect(rs1_data_xor_rs2_data.xor(shift_or)));
}));
