// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: cpx_spc_buf.v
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
// T1-CPU/rtl/cpx_spc_buf.v:25 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "T1-CPU/rtl/cpx_spc_buf.v";
export default defineModule("cpx_spc_buf", m => m.at(source, 25, () => {
  const cpx_spc_data_cx2_buf = m.output("cpx_spc_data_cx2_buf", 145);
  const cpx_spc_data_rdy_cx2_buf = m.output("cpx_spc_data_rdy_cx2_buf", 1);
  const cpx_spc_data_cx2 = m.input("cpx_spc_data_cx2", 145);
  const cpx_spc_data_rdy_cx2 = m.input("cpx_spc_data_rdy_cx2", 1);

  m.at(source, 39, () => cpx_spc_data_rdy_cx2_buf.connect(cpx_spc_data_rdy_cx2));
  m.at(source, 40, () => cpx_spc_data_cx2_buf.connect(cpx_spc_data_cx2));
}));
