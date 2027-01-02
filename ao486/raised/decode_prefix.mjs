// /*
//  * Copyright (c) 2014, Aleksander Osman
//  * All rights reserved.
//  *
//  * Redistribution and use in source and binary forms, with or without
//  * modification, are permitted provided that the following conditions are met:
//  *
//  * * Redistributions of source code must retain the above copyright notice, this
//  *   list of conditions and the following disclaimer.
//  *
//  * * Redistributions in binary form must reproduce the above copyright notice,
//  *   this list of conditions and the following disclaimer in the documentation
//  *   and/or other materials provided with the distribution.
//  *
//  * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
//  * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
//  * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
//  * DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
//  * FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
//  * DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
//  * SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
//  * CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
//  * OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
//  * OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
//  */

// Modified 2027-01-02 by circtio. Translated from ao486 RTL to JavaScript for two-state simulation.
// ao486/pipeline/decode_prefix.v:27 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "ao486/pipeline/decode_prefix.v";
export default defineModule("decode_prefix", m => m.at(source, 27, () => {
  const clk = m.input("clk", 1);
  const rst_n = m.input("rst_n", 1);
  const cs_cache = m.input("cs_cache", 64);
  const dec_is_modregrm = m.input("dec_is_modregrm", 1);
  const decoder = m.input("decoder", 96);
  const instr_prefix = m.input("instr_prefix", 1);
  const instr_finished = m.input("instr_finished", 1);
  const dec_operand_32bit = m.output("dec_operand_32bit", 1);
  const dec_address_32bit = m.output("dec_address_32bit", 1);
  const dec_prefix_group_1_rep = m.output("dec_prefix_group_1_rep", 2);
  const dec_prefix_group_1_lock = m.output("dec_prefix_group_1_lock", 1);
  const dec_prefix_group_2_seg = m.output("dec_prefix_group_2_seg", 3);
  const dec_prefix_2byte = m.output("dec_prefix_2byte", 1);
  const dec_modregrm_len = m.output("dec_modregrm_len", 3);
  const prefix_count = m.output("prefix_count", 4);
  const is_prefix = m.output("is_prefix", 1);
  const prefix_group_1_lock = m.output("prefix_group_1_lock", 1);

  const prefix_group_2 = m.wire("prefix_group_2", 3);
  const prefix_group_3 = m.wire("prefix_group_3", 1);
  const prefix_group_4 = m.wire("prefix_group_4", 1);
  const modregrm_ss_selected = m.wire("modregrm_ss_selected", 1);
  const CRx_DRx_condition = m.wire("CRx_DRx_condition", 1);
  const dec_address_16bit = m.wire("dec_address_16bit", 1);
  const _unused_ok = m.wire("_unused_ok", 1);

  const dec_operand_32bit_part = cs_cache.bits(54);
  m.at(source, 94, () => dec_operand_32bit.connect(dec_operand_32bit_part.xor(prefix_group_3)));
  m.at(source, 96, () => dec_address_32bit.connect(dec_operand_32bit_part.xor(prefix_group_4)));
  m.at(source, 97, () => dec_address_16bit.connect(dec_address_32bit.not()));
  const dec_modregrm_len_part = decoder.bits(15, 14);
  const dec_modregrm_len_part_1 = dec_modregrm_len_part.eq(m.lit(2, 2));
  const dec_modregrm_len_part_2 = dec_address_32bit.and(dec_modregrm_len_part_1);
  const dec_modregrm_len_part_3 = decoder.bits(10, 8);
  const dec_modregrm_len_part_4 = dec_modregrm_len_part_3.eq(m.lit(4, 3));
  const dec_modregrm_len_part_5 = m.mux(dec_modregrm_len_part_2.and(dec_modregrm_len_part_4), m.lit(7, 3), m.mux(dec_modregrm_len_part_2, m.lit(6, 3), m.lit(2, 3)));
  const dec_modregrm_len_part_6 = dec_modregrm_len_part.eq(m.lit(1, 2));
  const dec_modregrm_len_part_7 = dec_address_32bit.and(dec_modregrm_len_part_6);
  const dec_modregrm_len_part_8 = m.mux(dec_modregrm_len_part_7, m.lit(3, 3), dec_modregrm_len_part_5);
  const dec_modregrm_len_part_9 = m.mux(dec_modregrm_len_part_7.and(dec_modregrm_len_part_4), m.lit(4, 3), dec_modregrm_len_part_8);
  const dec_modregrm_len_part_10 = dec_modregrm_len_part.eq(m.lit(0, 2));
  const dec_modregrm_len_part_11 = dec_address_32bit.and(dec_modregrm_len_part_10);
  const dec_modregrm_len_part_12 = dec_modregrm_len_part_11.and(dec_modregrm_len_part_4);
  const dec_modregrm_len_part_13 = m.mux(dec_modregrm_len_part_12, m.lit(3, 3), dec_modregrm_len_part_9);
  const dec_modregrm_len_part_14 = decoder.bits(18, 16);
  const dec_modregrm_len_part_15 = dec_modregrm_len_part_14.eq(m.lit(5, 3));
  const dec_modregrm_len_part_16 = m.mux(dec_modregrm_len_part_12.and(dec_modregrm_len_part_15), m.lit(7, 3), dec_modregrm_len_part_13);
  const dec_modregrm_len_part_17 = dec_modregrm_len_part_3.eq(m.lit(5, 3));
  const dec_modregrm_len_part_18 = m.mux(dec_modregrm_len_part_11.and(dec_modregrm_len_part_17), m.lit(6, 3), dec_modregrm_len_part_16);
  const dec_modregrm_len_part_19 = m.mux(dec_address_16bit.and(dec_modregrm_len_part_1), m.lit(4, 3), m.mux(dec_address_16bit, m.lit(2, 3), dec_modregrm_len_part_18));
  const dec_modregrm_len_part_20 = m.mux(dec_address_16bit.and(dec_modregrm_len_part_6), m.lit(3, 3), dec_modregrm_len_part_19);
  const dec_modregrm_len_part_21 = dec_modregrm_len_part_3.eq(m.lit(6, 3));
  const dec_modregrm_len_part_22 = dec_address_16bit.and(dec_modregrm_len_part_10);
  const dec_modregrm_len_part_23 = m.mux(dec_modregrm_len_part_22.and(dec_modregrm_len_part_21), m.lit(4, 3), dec_modregrm_len_part_20);
  m.at(source, 99, () => dec_modregrm_len.connect(m.mux(CRx_DRx_condition, m.lit(2, 3), dec_modregrm_len_part_23)));
  const is_prefix_part = decoder.bits(7, 0);
  const is_prefix_part_1 = is_prefix_part.eq(m.lit(15, 8));
  const is_prefix_part_2 = is_prefix_part.eq(m.lit(103, 8));
  const is_prefix_part_3 = is_prefix_part.eq(m.lit(102, 8));
  const is_prefix_part_4 = is_prefix_part.eq(m.lit(101, 8));
  const is_prefix_part_5 = is_prefix_part.eq(m.lit(100, 8));
  const is_prefix_part_6 = is_prefix_part.eq(m.lit(62, 8));
  const is_prefix_part_7 = is_prefix_part.eq(m.lit(54, 8));
  const is_prefix_part_8 = is_prefix_part.eq(m.lit(46, 8));
  const is_prefix_part_9 = is_prefix_part.eq(m.lit(38, 8));
  const is_prefix_part_10 = is_prefix_part.eq(m.lit(240, 8));
  const is_prefix_part_11 = is_prefix_part.eq(m.lit(243, 8));
  const is_prefix_part_12 = is_prefix_part.eq(m.lit(242, 8));
  const is_prefix_part_13 = is_prefix_part_12.or(is_prefix_part_11).or(is_prefix_part_10).or(is_prefix_part_9);
  const is_prefix_part_14 = is_prefix_part_13.or(is_prefix_part_8).or(is_prefix_part_7).or(is_prefix_part_6);
  const is_prefix_part_15 = is_prefix_part_14.or(is_prefix_part_5).or(is_prefix_part_4).or(is_prefix_part_3);
  m.at(source, 115, () => is_prefix.connect(is_prefix_part_15.or(is_prefix_part_2).or(is_prefix_part_1)));
  const dec_prefix_group_1_lock_part = dec_modregrm_len_part.neq(m.lit(3, 2));
  const dec_prefix_group_1_lock_part_1 = dec_prefix_2byte.not().and(m.cat(decoder.bits(7, 1), m.lit(0, 1)).eq(m.lit(134, 8)));
  const dec_prefix_group_1_lock_part_2 = dec_prefix_group_1_lock_part_1.and(dec_prefix_group_1_lock_part);
  m.at(source, 175, () => dec_prefix_group_1_lock.connect(prefix_group_1_lock.or(dec_prefix_group_1_lock_part_2)));
  m.at(source, 180, () => CRx_DRx_condition.connect(dec_prefix_2byte.and(m.cat(decoder.bits(7, 2), m.lit(0, 2)).eq(m.lit(32, 8)))));
  const modregrm_ss_selected_part = decoder.bits(10, 9).eq(m.lit(1, 2));
  const modregrm_ss_selected_part_1 = dec_modregrm_len_part_6.or(dec_modregrm_len_part_1);
  const modregrm_ss_selected_part_2 = dec_address_16bit.and(modregrm_ss_selected_part_1).and(modregrm_ss_selected_part.or(dec_modregrm_len_part_21));
  const modregrm_ss_selected_part_3 = dec_address_32bit.and(modregrm_ss_selected_part_1);
  const modregrm_ss_selected_part_4 = modregrm_ss_selected_part_3.and(dec_modregrm_len_part_4).and(dec_modregrm_len_part_15);
  const modregrm_ss_selected_part_5 = dec_address_32bit.and(dec_prefix_group_1_lock_part).and(dec_modregrm_len_part_4);
  const modregrm_ss_selected_part_6 = modregrm_ss_selected_part_5.and(dec_modregrm_len_part_14.eq(m.lit(4, 3)));
  const modregrm_ss_selected_part_7 = modregrm_ss_selected_part_3.and(dec_modregrm_len_part_17).or(modregrm_ss_selected_part_6);
  const modregrm_ss_selected_part_8 = modregrm_ss_selected_part_7.or(modregrm_ss_selected_part_4).or(dec_modregrm_len_part_22.and(modregrm_ss_selected_part));
  m.at(source, 183, () => modregrm_ss_selected.connect(dec_is_modregrm.and(CRx_DRx_condition.not()).and(modregrm_ss_selected_part_8.or(modregrm_ss_selected_part_2))));
  const dec_prefix_group_2_seg_part = prefix_group_2.eq(m.lit(7, 3));
  m.at(source, 191, () => dec_prefix_group_2_seg.connect(m.mux(dec_prefix_group_2_seg_part.and(modregrm_ss_selected), m.lit(2, 3), m.mux(dec_prefix_group_2_seg_part, m.lit(3, 3), prefix_group_2))));
  const _unused_ok_part = m.cat(
    m.lit(0, 1), cs_cache.bits(63, 55), cs_cache.bits(53, 0), decoder.bits(95, 19),
    decoder.bits(13, 11), m.lit(0, 1)
  );
  m.at(source, 199, () => _unused_ok.connect(_unused_ok_part.andR()));

  const clk_clock = clk.asClock();
  const dec_prefix_group_1_rep_reg = m.reg("dec_prefix_group_1_rep_reg", 2, { clock: clk_clock });
  m.dontTouch(dec_prefix_group_1_rep_reg);
  dec_prefix_group_1_rep.connect(dec_prefix_group_1_rep_reg);
  const dec_prefix_group_1_rep_part = instr_prefix.and(is_prefix_part_11);
  const dec_prefix_group_1_rep_part_1 = m.mux(dec_prefix_group_1_rep_part, m.lit(2, 2), dec_prefix_group_1_rep);
  const dec_prefix_group_1_rep_part_2 = instr_prefix.and(is_prefix_part_12);
  const dec_prefix_group_1_rep_part_3 = m.mux(dec_prefix_group_1_rep_part_2, m.lit(1, 2), dec_prefix_group_1_rep_part_1);
  const dec_prefix_group_1_rep_part_4 = m.mux(instr_finished, m.lit(0, 2), dec_prefix_group_1_rep_part_3);
  const dec_prefix_group_1_rep_part_5 = rst_n.eq(m.lit(0, 1));
  m.at(source, 123, () => dec_prefix_group_1_rep_reg.connect(m.mux(dec_prefix_group_1_rep_part_5, m.lit(0, 2), dec_prefix_group_1_rep_part_4)));

  const clk_clock_1 = clk.asClock();
  const prefix_group_1_lock_reg = m.reg("prefix_group_1_lock_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(prefix_group_1_lock_reg);
  prefix_group_1_lock.connect(prefix_group_1_lock_reg);
  const prefix_group_1_lock_part = instr_prefix.and(is_prefix_part_10);
  const prefix_group_1_lock_part_1 = m.mux(prefix_group_1_lock_part, m.lit(1, 1), prefix_group_1_lock);
  m.at(source, 130, () => prefix_group_1_lock_reg.connect(m.mux(dec_prefix_group_1_rep_part_5, m.lit(0, 1), m.mux(instr_finished, m.lit(0, 1), prefix_group_1_lock_part_1))));

  const clk_clock_2 = clk.asClock();
  const prefix_group_2_reg = m.reg("prefix_group_2_reg", 3, { clock: clk_clock_2 });
  m.dontTouch(prefix_group_2_reg);
  prefix_group_2.connect(prefix_group_2_reg);
  const prefix_group_2_part = instr_prefix.and(is_prefix_part_4);
  const prefix_group_2_part_1 = instr_prefix.and(is_prefix_part_5);
  const prefix_group_2_part_2 = m.mux(prefix_group_2_part_1, m.lit(4, 3), m.mux(prefix_group_2_part, m.lit(5, 3), prefix_group_2));
  const prefix_group_2_part_3 = instr_prefix.and(is_prefix_part_6);
  const prefix_group_2_part_4 = m.mux(prefix_group_2_part_3, m.lit(3, 3), prefix_group_2_part_2);
  const prefix_group_2_part_5 = instr_prefix.and(is_prefix_part_7);
  const prefix_group_2_part_6 = m.mux(prefix_group_2_part_5, m.lit(2, 3), prefix_group_2_part_4);
  const prefix_group_2_part_7 = instr_prefix.and(is_prefix_part_8);
  const prefix_group_2_part_8 = m.mux(prefix_group_2_part_7, m.lit(1, 3), prefix_group_2_part_6);
  const prefix_group_2_part_9 = instr_prefix.and(is_prefix_part_9);
  const prefix_group_2_part_10 = m.mux(prefix_group_2_part_9, m.lit(0, 3), prefix_group_2_part_8);
  m.at(source, 137, () => prefix_group_2_reg.connect(m.mux(dec_prefix_group_1_rep_part_5, m.lit(7, 3), m.mux(instr_finished, m.lit(7, 3), prefix_group_2_part_10))));

  const clk_clock_3 = clk.asClock();
  const prefix_group_3_reg = m.reg("prefix_group_3_reg", 1, { clock: clk_clock_3 });
  m.dontTouch(prefix_group_3_reg);
  prefix_group_3.connect(prefix_group_3_reg);
  const prefix_group_3_part = instr_prefix.and(is_prefix_part_3);
  const prefix_group_3_part_1 = m.mux(instr_finished, m.lit(0, 1), m.mux(prefix_group_3_part, m.lit(1, 1), prefix_group_3));
  m.at(source, 148, () => prefix_group_3_reg.connect(m.mux(dec_prefix_group_1_rep_part_5, m.lit(0, 1), prefix_group_3_part_1)));

  const clk_clock_4 = clk.asClock();
  const prefix_group_4_reg = m.reg("prefix_group_4_reg", 1, { clock: clk_clock_4 });
  m.dontTouch(prefix_group_4_reg);
  prefix_group_4.connect(prefix_group_4_reg);
  const prefix_group_4_part = instr_prefix.and(is_prefix_part_2);
  const prefix_group_4_part_1 = m.mux(instr_finished, m.lit(0, 1), m.mux(prefix_group_4_part, m.lit(1, 1), prefix_group_4));
  m.at(source, 154, () => prefix_group_4_reg.connect(m.mux(dec_prefix_group_1_rep_part_5, m.lit(0, 1), prefix_group_4_part_1)));

  const clk_clock_5 = clk.asClock();
  const dec_prefix_2byte_reg = m.reg("dec_prefix_2byte_reg", 1, { clock: clk_clock_5 });
  m.dontTouch(dec_prefix_2byte_reg);
  dec_prefix_2byte.connect(dec_prefix_2byte_reg);
  const dec_prefix_2byte_part = instr_prefix.and(is_prefix_part_1);
  const dec_prefix_2byte_part_1 = m.mux(instr_finished, m.lit(0, 1), m.mux(dec_prefix_2byte_part, m.lit(1, 1), dec_prefix_2byte));
  m.at(source, 160, () => dec_prefix_2byte_reg.connect(m.mux(dec_prefix_group_1_rep_part_5, m.lit(0, 1), dec_prefix_2byte_part_1)));

  const clk_clock_6 = clk.asClock();
  const prefix_count_reg = m.reg("prefix_count_reg", 4, { clock: clk_clock_6 });
  m.dontTouch(prefix_count_reg);
  prefix_count.connect(prefix_count_reg);
  const prefix_count_part = m.mux(instr_prefix, prefix_count.add(m.lit(1, 4)).resize(4), prefix_count);
  m.at(source, 166, () => prefix_count_reg.connect(m.mux(dec_prefix_group_1_rep_part_5, m.lit(0, 4), m.mux(instr_finished, m.lit(0, 4), prefix_count_part))));
}));
