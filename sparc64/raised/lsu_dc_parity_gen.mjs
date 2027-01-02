// ========== Copyright Header Begin ==========================================
//
// OpenSPARC T1 Processor File: lsu_dc_parity_gen.v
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
// T1-CPU/lsu/lsu_dc_parity_gen.v:26 (fixed configuration)
// Specialized for derived_dimension at T1-CPU/lsu/lsu_dc_parity_gen.v:32.
import { defineModule } from '@circt/circt';

const source = "T1-CPU/lsu/lsu_dc_parity_gen.v";
export default defineModule("lsu_dc_parity_gen", m => m.at(source, 26, () => {
  const parity_out = m.output("parity_out", 8);
  const data_in = m.input("data_in", 64);

  const parity = m.wire("parity", 8);

  const parity_part = m.cat(m.lit(0, 7), m.lit(0, 1).xor(data_in.bits(0)));
  const parity_part_1 = m.cat(parity_part.bits(7, 1), parity_part.bits(0).xor(data_in.bits(1)));
  const parity_part_2 = m.cat(parity_part_1.bits(7, 1), parity_part_1.bits(0).xor(data_in.bits(2)));
  const parity_part_3 = m.cat(parity_part_2.bits(7, 1), parity_part_2.bits(0).xor(data_in.bits(3)));
  const parity_part_4 = m.cat(parity_part_3.bits(7, 1), parity_part_3.bits(0).xor(data_in.bits(4)));
  const parity_part_5 = m.cat(parity_part_4.bits(7, 1), parity_part_4.bits(0).xor(data_in.bits(5)));
  const parity_part_6 = m.cat(parity_part_5.bits(7, 1), parity_part_5.bits(0).xor(data_in.bits(6)));
  const parity_part_7 = m.cat(parity_part_6.bits(7, 1), parity_part_6.bits(0).xor(data_in.bits(7)));
  const parity_part_8 = m.cat(parity_part_7.bits(7, 2), m.lit(0, 1), parity_part_7.bits(0));
  const parity_part_9 = m.cat(
    parity_part_8.bits(7, 2), parity_part_8.bits(1).xor(data_in.bits(8)),
    parity_part_8.bits(0)
  );
  const parity_part_10 = m.cat(
    parity_part_9.bits(7, 2), parity_part_9.bits(1).xor(data_in.bits(9)),
    parity_part_9.bits(0)
  );
  const parity_part_11 = m.cat(
    parity_part_10.bits(7, 2), parity_part_10.bits(1).xor(data_in.bits(10)),
    parity_part_10.bits(0)
  );
  const parity_part_12 = m.cat(
    parity_part_11.bits(7, 2), parity_part_11.bits(1).xor(data_in.bits(11)),
    parity_part_11.bits(0)
  );
  const parity_part_13 = m.cat(
    parity_part_12.bits(7, 2), parity_part_12.bits(1).xor(data_in.bits(12)),
    parity_part_12.bits(0)
  );
  const parity_part_14 = m.cat(
    parity_part_13.bits(7, 2), parity_part_13.bits(1).xor(data_in.bits(13)),
    parity_part_13.bits(0)
  );
  const parity_part_15 = m.cat(
    parity_part_14.bits(7, 2), parity_part_14.bits(1).xor(data_in.bits(14)),
    parity_part_14.bits(0)
  );
  const parity_part_16 = m.cat(
    parity_part_15.bits(7, 2), parity_part_15.bits(1).xor(data_in.bits(15)),
    parity_part_15.bits(0)
  );
  const parity_part_17 = m.cat(parity_part_16.bits(7, 3), m.lit(0, 1), parity_part_16.bits(1, 0));
  const parity_part_18 = m.cat(
    parity_part_17.bits(7, 3), parity_part_17.bits(2).xor(data_in.bits(16)),
    parity_part_17.bits(1, 0)
  );
  const parity_part_19 = m.cat(
    parity_part_18.bits(7, 3), parity_part_18.bits(2).xor(data_in.bits(17)),
    parity_part_18.bits(1, 0)
  );
  const parity_part_20 = m.cat(
    parity_part_19.bits(7, 3), parity_part_19.bits(2).xor(data_in.bits(18)),
    parity_part_19.bits(1, 0)
  );
  const parity_part_21 = m.cat(
    parity_part_20.bits(7, 3), parity_part_20.bits(2).xor(data_in.bits(19)),
    parity_part_20.bits(1, 0)
  );
  const parity_part_22 = m.cat(
    parity_part_21.bits(7, 3), parity_part_21.bits(2).xor(data_in.bits(20)),
    parity_part_21.bits(1, 0)
  );
  const parity_part_23 = m.cat(
    parity_part_22.bits(7, 3), parity_part_22.bits(2).xor(data_in.bits(21)),
    parity_part_22.bits(1, 0)
  );
  const parity_part_24 = m.cat(
    parity_part_23.bits(7, 3), parity_part_23.bits(2).xor(data_in.bits(22)),
    parity_part_23.bits(1, 0)
  );
  const parity_part_25 = m.cat(
    parity_part_24.bits(7, 3), parity_part_24.bits(2).xor(data_in.bits(23)),
    parity_part_24.bits(1, 0)
  );
  const parity_part_26 = m.cat(parity_part_25.bits(7, 4), m.lit(0, 1), parity_part_25.bits(2, 0));
  const parity_part_27 = m.cat(
    parity_part_26.bits(7, 4), parity_part_26.bits(3).xor(data_in.bits(24)),
    parity_part_26.bits(2, 0)
  );
  const parity_part_28 = m.cat(
    parity_part_27.bits(7, 4), parity_part_27.bits(3).xor(data_in.bits(25)),
    parity_part_27.bits(2, 0)
  );
  const parity_part_29 = m.cat(
    parity_part_28.bits(7, 4), parity_part_28.bits(3).xor(data_in.bits(26)),
    parity_part_28.bits(2, 0)
  );
  const parity_part_30 = m.cat(
    parity_part_29.bits(7, 4), parity_part_29.bits(3).xor(data_in.bits(27)),
    parity_part_29.bits(2, 0)
  );
  const parity_part_31 = m.cat(
    parity_part_30.bits(7, 4), parity_part_30.bits(3).xor(data_in.bits(28)),
    parity_part_30.bits(2, 0)
  );
  const parity_part_32 = m.cat(
    parity_part_31.bits(7, 4), parity_part_31.bits(3).xor(data_in.bits(29)),
    parity_part_31.bits(2, 0)
  );
  const parity_part_33 = m.cat(
    parity_part_32.bits(7, 4), parity_part_32.bits(3).xor(data_in.bits(30)),
    parity_part_32.bits(2, 0)
  );
  const parity_part_34 = m.cat(
    parity_part_33.bits(7, 4), parity_part_33.bits(3).xor(data_in.bits(31)),
    parity_part_33.bits(2, 0)
  );
  const parity_part_35 = m.cat(parity_part_34.bits(7, 5), m.lit(0, 1), parity_part_34.bits(3, 0));
  const parity_part_36 = m.cat(
    parity_part_35.bits(7, 5), parity_part_35.bits(4).xor(data_in.bits(32)),
    parity_part_35.bits(3, 0)
  );
  const parity_part_37 = m.cat(
    parity_part_36.bits(7, 5), parity_part_36.bits(4).xor(data_in.bits(33)),
    parity_part_36.bits(3, 0)
  );
  const parity_part_38 = m.cat(
    parity_part_37.bits(7, 5), parity_part_37.bits(4).xor(data_in.bits(34)),
    parity_part_37.bits(3, 0)
  );
  const parity_part_39 = m.cat(
    parity_part_38.bits(7, 5), parity_part_38.bits(4).xor(data_in.bits(35)),
    parity_part_38.bits(3, 0)
  );
  const parity_part_40 = m.cat(
    parity_part_39.bits(7, 5), parity_part_39.bits(4).xor(data_in.bits(36)),
    parity_part_39.bits(3, 0)
  );
  const parity_part_41 = m.cat(
    parity_part_40.bits(7, 5), parity_part_40.bits(4).xor(data_in.bits(37)),
    parity_part_40.bits(3, 0)
  );
  const parity_part_42 = m.cat(
    parity_part_41.bits(7, 5), parity_part_41.bits(4).xor(data_in.bits(38)),
    parity_part_41.bits(3, 0)
  );
  const parity_part_43 = m.cat(
    parity_part_42.bits(7, 5), parity_part_42.bits(4).xor(data_in.bits(39)),
    parity_part_42.bits(3, 0)
  );
  const parity_part_44 = m.cat(parity_part_43.bits(7, 6), m.lit(0, 1), parity_part_43.bits(4, 0));
  const parity_part_45 = m.cat(
    parity_part_44.bits(7, 6), parity_part_44.bits(5).xor(data_in.bits(40)),
    parity_part_44.bits(4, 0)
  );
  const parity_part_46 = m.cat(
    parity_part_45.bits(7, 6), parity_part_45.bits(5).xor(data_in.bits(41)),
    parity_part_45.bits(4, 0)
  );
  const parity_part_47 = m.cat(
    parity_part_46.bits(7, 6), parity_part_46.bits(5).xor(data_in.bits(42)),
    parity_part_46.bits(4, 0)
  );
  const parity_part_48 = m.cat(
    parity_part_47.bits(7, 6), parity_part_47.bits(5).xor(data_in.bits(43)),
    parity_part_47.bits(4, 0)
  );
  const parity_part_49 = m.cat(
    parity_part_48.bits(7, 6), parity_part_48.bits(5).xor(data_in.bits(44)),
    parity_part_48.bits(4, 0)
  );
  const parity_part_50 = m.cat(
    parity_part_49.bits(7, 6), parity_part_49.bits(5).xor(data_in.bits(45)),
    parity_part_49.bits(4, 0)
  );
  const parity_part_51 = m.cat(
    parity_part_50.bits(7, 6), parity_part_50.bits(5).xor(data_in.bits(46)),
    parity_part_50.bits(4, 0)
  );
  const parity_part_52 = m.cat(
    parity_part_51.bits(7, 6), parity_part_51.bits(5).xor(data_in.bits(47)),
    parity_part_51.bits(4, 0)
  );
  const parity_part_53 = m.cat(parity_part_52.bits(7), m.lit(0, 1), parity_part_52.bits(5, 0));
  const parity_part_54 = m.cat(
    parity_part_53.bits(7), parity_part_53.bits(6).xor(data_in.bits(48)),
    parity_part_53.bits(5, 0)
  );
  const parity_part_55 = m.cat(
    parity_part_54.bits(7), parity_part_54.bits(6).xor(data_in.bits(49)),
    parity_part_54.bits(5, 0)
  );
  const parity_part_56 = m.cat(
    parity_part_55.bits(7), parity_part_55.bits(6).xor(data_in.bits(50)),
    parity_part_55.bits(5, 0)
  );
  const parity_part_57 = m.cat(
    parity_part_56.bits(7), parity_part_56.bits(6).xor(data_in.bits(51)),
    parity_part_56.bits(5, 0)
  );
  const parity_part_58 = m.cat(
    parity_part_57.bits(7), parity_part_57.bits(6).xor(data_in.bits(52)),
    parity_part_57.bits(5, 0)
  );
  const parity_part_59 = m.cat(
    parity_part_58.bits(7), parity_part_58.bits(6).xor(data_in.bits(53)),
    parity_part_58.bits(5, 0)
  );
  const parity_part_60 = m.cat(
    parity_part_59.bits(7), parity_part_59.bits(6).xor(data_in.bits(54)),
    parity_part_59.bits(5, 0)
  );
  const parity_part_61 = m.cat(
    parity_part_60.bits(7), parity_part_60.bits(6).xor(data_in.bits(55)),
    parity_part_60.bits(5, 0)
  );
  const parity_part_62 = m.cat(m.lit(0, 1), parity_part_61.bits(6, 0));
  const parity_part_63 = m.cat(parity_part_62.bits(7).xor(data_in.bits(56)), parity_part_62.bits(6, 0));
  const parity_part_64 = m.cat(parity_part_63.bits(7).xor(data_in.bits(57)), parity_part_63.bits(6, 0));
  const parity_part_65 = m.cat(parity_part_64.bits(7).xor(data_in.bits(58)), parity_part_64.bits(6, 0));
  const parity_part_66 = m.cat(parity_part_65.bits(7).xor(data_in.bits(59)), parity_part_65.bits(6, 0));
  const parity_part_67 = m.cat(parity_part_66.bits(7).xor(data_in.bits(60)), parity_part_66.bits(6, 0));
  const parity_part_68 = m.cat(parity_part_67.bits(7).xor(data_in.bits(61)), parity_part_67.bits(6, 0));
  const parity_part_69 = m.cat(parity_part_68.bits(7).xor(data_in.bits(62)), parity_part_68.bits(6, 0));
  m.at(source, 40, () => parity.connect(m.cat(parity_part_69.bits(7).xor(data_in.bits(63)), parity_part_69.bits(6, 0))));
  m.at(source, 48, () => parity_out.connect(parity));
}));
