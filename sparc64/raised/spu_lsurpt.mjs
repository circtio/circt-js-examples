// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: spu_lsurpt.v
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
// T1-CPU/spu/spu_lsurpt.v:23 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-CPU/spu/spu_lsurpt.v";
export default defineModule("spu_lsurpt", m => m.at(source, 23, () => {
  const spu_lsurpt_ldxa_data_out = m.output("spu_lsurpt_ldxa_data_out", 64);
  const spu_lsurpt_ldst_pckt_out = m.output("spu_lsurpt_ldst_pckt_out", 123);
  const spu_lsurpt_cpx_data_out = m.output("spu_lsurpt_cpx_data_out", 135);
  const spu_lsurpt_ldxa_data_in = m.input("spu_lsurpt_ldxa_data_in", 64);
  const spu_lsurpt_ldst_pckt_in = m.input("spu_lsurpt_ldst_pckt_in", 123);
  const spu_lsurpt_cpx_data_in = m.input("spu_lsurpt_cpx_data_in", 135);

  m.at(source, 55, () => spu_lsurpt_ldxa_data_out.connect(spu_lsurpt_ldxa_data_in));
  m.at(source, 61, () => spu_lsurpt_ldst_pckt_out.connect(spu_lsurpt_ldst_pckt_in));
  m.at(source, 67, () => spu_lsurpt_cpx_data_out.connect(spu_lsurpt_cpx_data_in));
}));
