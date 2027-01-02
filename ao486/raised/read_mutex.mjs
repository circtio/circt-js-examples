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
// ao486/pipeline/read_mutex.v:29 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "ao486/pipeline/read_mutex.v";
export default defineModule("read_mutex", m => m.at(source, 29, () => {
  const rd_req_memory = m.input("rd_req_memory", 1);
  const rd_req_eflags = m.input("rd_req_eflags", 1);
  const rd_req_all = m.input("rd_req_all", 1);
  const rd_req_reg = m.input("rd_req_reg", 1);
  const rd_req_rm = m.input("rd_req_rm", 1);
  const rd_req_implicit_reg = m.input("rd_req_implicit_reg", 1);
  const rd_req_reg_not_8bit = m.input("rd_req_reg_not_8bit", 1);
  const rd_req_edi = m.input("rd_req_edi", 1);
  const rd_req_esi = m.input("rd_req_esi", 1);
  const rd_req_ebp = m.input("rd_req_ebp", 1);
  const rd_req_esp = m.input("rd_req_esp", 1);
  const rd_req_ebx = m.input("rd_req_ebx", 1);
  const rd_req_edx_eax = m.input("rd_req_edx_eax", 1);
  const rd_req_edx = m.input("rd_req_edx", 1);
  const rd_req_ecx = m.input("rd_req_ecx", 1);
  const rd_req_eax = m.input("rd_req_eax", 1);
  const rd_decoder = m.input("rd_decoder", 88);
  const rd_is_8bit = m.input("rd_is_8bit", 1);
  const rd_modregrm_mod = m.input("rd_modregrm_mod", 2);
  const rd_modregrm_reg = m.input("rd_modregrm_reg", 3);
  const rd_modregrm_rm = m.input("rd_modregrm_rm", 3);
  const rd_address_16bit = m.input("rd_address_16bit", 1);
  const rd_address_32bit = m.input("rd_address_32bit", 1);
  const rd_sib = m.input("rd_sib", 8);
  const exe_mutex = m.input("exe_mutex", 11);
  const wr_mutex = m.input("wr_mutex", 11);
  const address_bits_transform = m.input("address_bits_transform", 1);
  const address_xlat_transform = m.input("address_xlat_transform", 1);
  const address_stack_pop = m.input("address_stack_pop", 1);
  const address_stack_pop_next = m.input("address_stack_pop_next", 1);
  const address_enter = m.input("address_enter", 1);
  const address_enter_last = m.input("address_enter_last", 1);
  const address_leave = m.input("address_leave", 1);
  const address_esi = m.input("address_esi", 1);
  const address_edi = m.input("address_edi", 1);
  const rd_mutex_next = m.output("rd_mutex_next", 11);
  const rd_mutex_busy_active = m.output("rd_mutex_busy_active", 1);
  const rd_mutex_busy_memory = m.output("rd_mutex_busy_memory", 1);
  const rd_mutex_busy_eflags = m.output("rd_mutex_busy_eflags", 1);
  const rd_mutex_busy_ebp = m.output("rd_mutex_busy_ebp", 1);
  const rd_mutex_busy_esp = m.output("rd_mutex_busy_esp", 1);
  const rd_mutex_busy_edx = m.output("rd_mutex_busy_edx", 1);
  const rd_mutex_busy_ecx = m.output("rd_mutex_busy_ecx", 1);
  const rd_mutex_busy_eax = m.output("rd_mutex_busy_eax", 1);
  const rd_mutex_busy_modregrm_reg = m.output("rd_mutex_busy_modregrm_reg", 1);
  const rd_mutex_busy_modregrm_rm = m.output("rd_mutex_busy_modregrm_rm", 1);
  const rd_mutex_busy_implicit_reg = m.output("rd_mutex_busy_implicit_reg", 1);
  const rd_address_waiting = m.output("rd_address_waiting", 1);

  const rd_mutex_current = m.wire("rd_mutex_current", 11);
  const address_waiting_16bit = m.wire("address_waiting_16bit", 1);
  const address_waiting_32bit_sib = m.wire("address_waiting_32bit_sib", 1);
  const address_waiting_32bit = m.wire("address_waiting_32bit", 1);
  const address_waiting_bits_transform = m.wire("address_waiting_bits_transform", 1);
  const _unused_ok = m.wire("_unused_ok", 1);

  const rd_mutex_next_part = rd_modregrm_reg.eq(m.lit(0, 3));
  const rd_mutex_next_part_1 = rd_decoder.bits(2, 0);
  const rd_mutex_next_part_2 = rd_mutex_next_part_1.eq(m.lit(4, 3));
  const rd_mutex_next_part_3 = rd_mutex_next_part_1.eq(m.lit(0, 3));
  const rd_mutex_next_part_4 = rd_req_implicit_reg.and(rd_mutex_next_part_3.or(rd_mutex_next_part_2.and(rd_is_8bit)));
  const rd_mutex_next_part_5 = rd_modregrm_rm.eq(m.lit(4, 3));
  const rd_mutex_next_part_6 = rd_modregrm_rm.eq(m.lit(0, 3));
  const rd_mutex_next_part_7 = rd_req_rm.and(rd_mutex_next_part_6.or(rd_mutex_next_part_5.and(rd_is_8bit)));
  const rd_mutex_next_part_8 = rd_modregrm_reg.eq(m.lit(4, 3));
  const rd_mutex_next_part_9 = rd_req_reg.and(rd_mutex_next_part.or(rd_mutex_next_part_8.and(rd_is_8bit)));
  const rd_mutex_next_part_10 = rd_mutex_next_part_9.or(rd_mutex_next_part_7).or(rd_req_eax).or(rd_req_edx_eax);
  const rd_mutex_next_part_11 = rd_mutex_next_part_10.or(rd_mutex_next_part_4).or(rd_req_all).or(rd_req_reg_not_8bit.and(rd_mutex_next_part));
  const rd_mutex_next_part_12 = rd_modregrm_reg.eq(m.lit(1, 3));
  const rd_mutex_next_part_13 = rd_mutex_next_part_1.eq(m.lit(5, 3));
  const rd_mutex_next_part_14 = rd_mutex_next_part_1.eq(m.lit(1, 3));
  const rd_mutex_next_part_15 = rd_req_implicit_reg.and(rd_mutex_next_part_14.or(rd_mutex_next_part_13.and(rd_is_8bit)));
  const rd_mutex_next_part_16 = rd_modregrm_rm.eq(m.lit(5, 3));
  const rd_mutex_next_part_17 = rd_modregrm_rm.eq(m.lit(1, 3));
  const rd_mutex_next_part_18 = rd_req_rm.and(rd_mutex_next_part_17.or(rd_mutex_next_part_16.and(rd_is_8bit)));
  const rd_mutex_next_part_19 = rd_modregrm_reg.eq(m.lit(5, 3));
  const rd_mutex_next_part_20 = rd_req_reg.and(rd_mutex_next_part_12.or(rd_mutex_next_part_19.and(rd_is_8bit)));
  const rd_mutex_next_part_21 = rd_mutex_next_part_20.or(rd_mutex_next_part_18).or(rd_mutex_next_part_15);
  const rd_mutex_next_part_22 = rd_mutex_next_part_21.or(rd_req_ecx).or(rd_req_all).or(rd_req_reg_not_8bit.and(rd_mutex_next_part_12));
  const rd_mutex_next_part_23 = rd_modregrm_reg.eq(m.lit(2, 3));
  const rd_mutex_next_part_24 = rd_mutex_next_part_1.eq(m.lit(6, 3));
  const rd_mutex_next_part_25 = rd_mutex_next_part_1.eq(m.lit(2, 3));
  const rd_mutex_next_part_26 = rd_req_implicit_reg.and(rd_mutex_next_part_25.or(rd_mutex_next_part_24.and(rd_is_8bit)));
  const rd_mutex_next_part_27 = rd_modregrm_rm.eq(m.lit(6, 3));
  const rd_mutex_next_part_28 = rd_modregrm_rm.eq(m.lit(2, 3));
  const rd_mutex_next_part_29 = rd_req_rm.and(rd_mutex_next_part_28.or(rd_mutex_next_part_27.and(rd_is_8bit)));
  const rd_mutex_next_part_30 = rd_modregrm_reg.eq(m.lit(6, 3));
  const rd_mutex_next_part_31 = rd_req_reg.and(rd_mutex_next_part_23.or(rd_mutex_next_part_30.and(rd_is_8bit)));
  const rd_mutex_next_part_32 = rd_mutex_next_part_31.or(rd_mutex_next_part_29).or(rd_req_edx).or(rd_req_edx_eax);
  const rd_mutex_next_part_33 = rd_mutex_next_part_32.or(rd_mutex_next_part_26).or(rd_req_all).or(rd_req_reg_not_8bit.and(rd_mutex_next_part_23));
  const rd_mutex_next_part_34 = rd_modregrm_reg.eq(m.lit(3, 3));
  const rd_mutex_next_part_35 = rd_mutex_next_part_1.eq(m.lit(7, 3));
  const rd_mutex_next_part_36 = rd_mutex_next_part_1.eq(m.lit(3, 3));
  const rd_mutex_next_part_37 = rd_req_implicit_reg.and(rd_mutex_next_part_36.or(rd_mutex_next_part_35.and(rd_is_8bit)));
  const rd_mutex_next_part_38 = rd_modregrm_rm.eq(m.lit(7, 3));
  const rd_mutex_next_part_39 = rd_modregrm_rm.eq(m.lit(3, 3));
  const rd_mutex_next_part_40 = rd_req_rm.and(rd_mutex_next_part_39.or(rd_mutex_next_part_38.and(rd_is_8bit)));
  const rd_mutex_next_part_41 = rd_modregrm_reg.eq(m.lit(7, 3));
  const rd_mutex_next_part_42 = rd_req_reg.and(rd_mutex_next_part_34.or(rd_mutex_next_part_41.and(rd_is_8bit)));
  const rd_mutex_next_part_43 = rd_mutex_next_part_42.or(rd_mutex_next_part_40).or(rd_mutex_next_part_37);
  const rd_mutex_next_part_44 = rd_mutex_next_part_43.or(rd_req_ebx).or(rd_req_all).or(rd_req_reg_not_8bit.and(rd_mutex_next_part_34));
  const rd_mutex_next_part_45 = rd_is_8bit.not();
  const rd_mutex_next_part_46 = rd_req_implicit_reg.and(rd_mutex_next_part_2).and(rd_mutex_next_part_45);
  const rd_mutex_next_part_47 = rd_req_reg.and(rd_mutex_next_part_8.and(rd_mutex_next_part_45)).or(rd_req_rm.and(rd_mutex_next_part_5.and(rd_mutex_next_part_45)));
  const rd_mutex_next_part_48 = rd_mutex_next_part_47.or(rd_mutex_next_part_46).or(rd_req_esp).or(rd_req_all);
  const rd_mutex_next_part_49 = rd_mutex_next_part_48.or(rd_req_reg_not_8bit.and(rd_mutex_next_part_8));
  const rd_mutex_next_part_50 = rd_req_implicit_reg.and(rd_mutex_next_part_13).and(rd_mutex_next_part_45);
  const rd_mutex_next_part_51 = rd_req_reg.and(rd_mutex_next_part_19.and(rd_mutex_next_part_45));
  const rd_mutex_next_part_52 = rd_mutex_next_part_51.or(rd_req_rm.and(rd_mutex_next_part_16.and(rd_mutex_next_part_45)));
  const rd_mutex_next_part_53 = rd_mutex_next_part_52.or(rd_mutex_next_part_50).or(rd_req_all).or(rd_req_ebp);
  const rd_mutex_next_part_54 = rd_mutex_next_part_53.or(rd_req_reg_not_8bit.and(rd_mutex_next_part_19));
  const rd_mutex_next_part_55 = rd_req_implicit_reg.and(rd_mutex_next_part_24).and(rd_mutex_next_part_45);
  const rd_mutex_next_part_56 = rd_req_reg.and(rd_mutex_next_part_30.and(rd_mutex_next_part_45));
  const rd_mutex_next_part_57 = rd_mutex_next_part_56.or(rd_req_rm.and(rd_mutex_next_part_27.and(rd_mutex_next_part_45)));
  const rd_mutex_next_part_58 = rd_mutex_next_part_57.or(rd_mutex_next_part_55).or(rd_req_all).or(rd_req_esi);
  const rd_mutex_next_part_59 = rd_mutex_next_part_58.or(rd_req_reg_not_8bit.and(rd_mutex_next_part_30));
  const rd_mutex_next_part_60 = rd_req_implicit_reg.and(rd_mutex_next_part_35).and(rd_mutex_next_part_45);
  const rd_mutex_next_part_61 = rd_req_reg.and(rd_mutex_next_part_41.and(rd_mutex_next_part_45));
  const rd_mutex_next_part_62 = rd_mutex_next_part_61.or(rd_req_rm.and(rd_mutex_next_part_38.and(rd_mutex_next_part_45)));
  const rd_mutex_next_part_63 = rd_mutex_next_part_62.or(rd_mutex_next_part_60).or(rd_req_all).or(rd_req_edi);
  const rd_mutex_next_part_64 = rd_mutex_next_part_63.or(rd_req_reg_not_8bit.and(rd_mutex_next_part_41));
  m.at(source, 95, () => rd_mutex_next.connect(m.cat(
    m.lit(1, 1), rd_req_memory, rd_req_eflags, rd_mutex_next_part_64,
    rd_mutex_next_part_59, rd_mutex_next_part_54, rd_mutex_next_part_49,
    rd_mutex_next_part_44, rd_mutex_next_part_33, rd_mutex_next_part_22,
    rd_mutex_next_part_11
  )));
  m.at(source, 141, () => rd_mutex_current.connect(exe_mutex.or(wr_mutex)));
  m.at(source, 143, () => rd_mutex_busy_active.connect(rd_mutex_current.bits(10)));
  m.at(source, 144, () => rd_mutex_busy_memory.connect(rd_mutex_current.bits(9)));
  m.at(source, 145, () => rd_mutex_busy_eflags.connect(rd_mutex_current.bits(8)));
  const rd_mutex_busy_ebp_part = rd_mutex_current.bits(5);
  m.at(source, 146, () => rd_mutex_busy_ebp.connect(rd_mutex_busy_ebp_part));
  const rd_mutex_busy_esp_part = rd_mutex_current.bits(4);
  m.at(source, 147, () => rd_mutex_busy_esp.connect(rd_mutex_busy_esp_part));
  const rd_mutex_busy_edx_part = rd_mutex_current.bits(2);
  m.at(source, 148, () => rd_mutex_busy_edx.connect(rd_mutex_busy_edx_part));
  const rd_mutex_busy_ecx_part = rd_mutex_current.bits(1);
  m.at(source, 149, () => rd_mutex_busy_ecx.connect(rd_mutex_busy_ecx_part));
  const rd_mutex_busy_eax_part = rd_mutex_current.bits(0);
  m.at(source, 150, () => rd_mutex_busy_eax.connect(rd_mutex_busy_eax_part));
  const rd_mutex_busy_modregrm_reg_part = rd_mutex_current.bits(3);
  const rd_mutex_busy_modregrm_reg_part_1 = rd_mutex_next_part_41.and(rd_mutex_busy_modregrm_reg_part).and(rd_is_8bit);
  const rd_mutex_busy_modregrm_reg_part_2 = rd_mutex_next_part_30.and(rd_mutex_busy_edx_part).and(rd_is_8bit);
  const rd_mutex_busy_modregrm_reg_part_3 = rd_mutex_next_part_19.and(rd_mutex_busy_ecx_part).and(rd_is_8bit);
  const rd_mutex_busy_modregrm_reg_part_4 = rd_mutex_next_part_8.and(rd_mutex_busy_eax_part).and(rd_is_8bit);
  const rd_mutex_busy_modregrm_reg_part_5 = rd_mutex_current.bits(7);
  const rd_mutex_busy_modregrm_reg_part_6 = rd_mutex_next_part_41.and(rd_mutex_busy_modregrm_reg_part_5);
  const rd_mutex_busy_modregrm_reg_part_7 = rd_mutex_current.bits(6);
  const rd_mutex_busy_modregrm_reg_part_8 = rd_mutex_next_part_30.and(rd_mutex_busy_modregrm_reg_part_7);
  const rd_mutex_busy_modregrm_reg_part_9 = rd_mutex_next_part_19.and(rd_mutex_busy_ebp_part);
  const rd_mutex_busy_modregrm_reg_part_10 = rd_mutex_next_part_8.and(rd_mutex_busy_esp_part);
  const rd_mutex_busy_modregrm_reg_part_11 = rd_mutex_next_part.and(rd_mutex_busy_eax_part).or(rd_mutex_next_part_12.and(rd_mutex_busy_ecx_part));
  const rd_mutex_busy_modregrm_reg_part_12 = rd_mutex_busy_modregrm_reg_part_11.or(rd_mutex_next_part_23.and(rd_mutex_busy_edx_part));
  const rd_mutex_busy_modregrm_reg_part_13 = rd_mutex_busy_modregrm_reg_part_12.or(rd_mutex_next_part_34.and(rd_mutex_busy_modregrm_reg_part));
  const rd_mutex_busy_modregrm_reg_part_14 = rd_mutex_busy_modregrm_reg_part_13.or(rd_mutex_busy_modregrm_reg_part_10.and(rd_mutex_next_part_45));
  const rd_mutex_busy_modregrm_reg_part_15 = rd_mutex_busy_modregrm_reg_part_14.or(rd_mutex_busy_modregrm_reg_part_9.and(rd_mutex_next_part_45));
  const rd_mutex_busy_modregrm_reg_part_16 = rd_mutex_busy_modregrm_reg_part_15.or(rd_mutex_busy_modregrm_reg_part_8.and(rd_mutex_next_part_45));
  const rd_mutex_busy_modregrm_reg_part_17 = rd_mutex_busy_modregrm_reg_part_16.or(rd_mutex_busy_modregrm_reg_part_6.and(rd_mutex_next_part_45));
  const rd_mutex_busy_modregrm_reg_part_18 = rd_mutex_busy_modregrm_reg_part_17.or(rd_mutex_busy_modregrm_reg_part_4);
  const rd_mutex_busy_modregrm_reg_part_19 = rd_mutex_busy_modregrm_reg_part_18.or(rd_mutex_busy_modregrm_reg_part_3);
  const rd_mutex_busy_modregrm_reg_part_20 = rd_mutex_busy_modregrm_reg_part_19.or(rd_mutex_busy_modregrm_reg_part_2);
  m.at(source, 152, () => rd_mutex_busy_modregrm_reg.connect(rd_mutex_busy_modregrm_reg_part_20.or(rd_mutex_busy_modregrm_reg_part_1)));
  const rd_mutex_busy_modregrm_rm_part = rd_mutex_next_part_38.and(rd_mutex_busy_modregrm_reg_part);
  const rd_mutex_busy_modregrm_rm_part_1 = rd_mutex_next_part_27.and(rd_mutex_busy_edx_part).and(rd_is_8bit);
  const rd_mutex_busy_modregrm_rm_part_2 = rd_mutex_next_part_16.and(rd_mutex_busy_ecx_part).and(rd_is_8bit);
  const rd_mutex_busy_modregrm_rm_part_3 = rd_mutex_next_part_5.and(rd_mutex_busy_eax_part).and(rd_is_8bit);
  const rd_mutex_busy_modregrm_rm_part_4 = rd_mutex_next_part_38.and(rd_mutex_busy_modregrm_reg_part_5);
  const rd_mutex_busy_modregrm_rm_part_5 = rd_mutex_next_part_27.and(rd_mutex_busy_modregrm_reg_part_7);
  const rd_mutex_busy_modregrm_rm_part_6 = rd_mutex_next_part_16.and(rd_mutex_busy_ebp_part);
  const rd_mutex_busy_modregrm_rm_part_7 = rd_mutex_next_part_5.and(rd_mutex_busy_esp_part).and(rd_mutex_next_part_45);
  const rd_mutex_busy_modregrm_rm_part_8 = rd_mutex_next_part_6.and(rd_mutex_busy_eax_part).or(rd_mutex_next_part_17.and(rd_mutex_busy_ecx_part));
  const rd_mutex_busy_modregrm_rm_part_9 = rd_mutex_busy_modregrm_rm_part_8.or(rd_mutex_next_part_28.and(rd_mutex_busy_edx_part));
  const rd_mutex_busy_modregrm_rm_part_10 = rd_mutex_busy_modregrm_rm_part_9.or(rd_mutex_next_part_39.and(rd_mutex_busy_modregrm_reg_part));
  const rd_mutex_busy_modregrm_rm_part_11 = rd_mutex_busy_modregrm_rm_part_10.or(rd_mutex_busy_modregrm_rm_part_7);
  const rd_mutex_busy_modregrm_rm_part_12 = rd_mutex_busy_modregrm_rm_part_11.or(rd_mutex_busy_modregrm_rm_part_6.and(rd_mutex_next_part_45));
  const rd_mutex_busy_modregrm_rm_part_13 = rd_mutex_busy_modregrm_rm_part_12.or(rd_mutex_busy_modregrm_rm_part_5.and(rd_mutex_next_part_45));
  const rd_mutex_busy_modregrm_rm_part_14 = rd_mutex_busy_modregrm_rm_part_13.or(rd_mutex_busy_modregrm_rm_part_4.and(rd_mutex_next_part_45));
  const rd_mutex_busy_modregrm_rm_part_15 = rd_mutex_busy_modregrm_rm_part_14.or(rd_mutex_busy_modregrm_rm_part_3);
  const rd_mutex_busy_modregrm_rm_part_16 = rd_mutex_busy_modregrm_rm_part_15.or(rd_mutex_busy_modregrm_rm_part_2);
  const rd_mutex_busy_modregrm_rm_part_17 = rd_mutex_busy_modregrm_rm_part_16.or(rd_mutex_busy_modregrm_rm_part_1);
  m.at(source, 166, () => rd_mutex_busy_modregrm_rm.connect(rd_mutex_busy_modregrm_rm_part_17.or(rd_mutex_busy_modregrm_rm_part.and(rd_is_8bit))));
  const rd_mutex_busy_implicit_reg_part = rd_mutex_next_part_3.and(rd_mutex_busy_eax_part).or(rd_mutex_next_part_14.and(rd_mutex_busy_ecx_part));
  const rd_mutex_busy_implicit_reg_part_1 = rd_mutex_busy_implicit_reg_part.or(rd_mutex_next_part_25.and(rd_mutex_busy_edx_part));
  const rd_mutex_busy_implicit_reg_part_2 = rd_mutex_busy_implicit_reg_part_1.or(rd_mutex_next_part_36.and(rd_mutex_busy_modregrm_reg_part));
  const rd_mutex_busy_implicit_reg_part_3 = rd_mutex_busy_implicit_reg_part_2.or(rd_mutex_next_part_2.and(rd_mutex_busy_esp_part));
  const rd_mutex_busy_implicit_reg_part_4 = rd_mutex_busy_implicit_reg_part_3.or(rd_mutex_next_part_13.and(rd_mutex_busy_ebp_part));
  const rd_mutex_busy_implicit_reg_part_5 = rd_mutex_busy_implicit_reg_part_4.or(rd_mutex_next_part_24.and(rd_mutex_busy_modregrm_reg_part_7));
  m.at(source, 180, () => rd_mutex_busy_implicit_reg.connect(rd_mutex_busy_implicit_reg_part_5.or(rd_mutex_next_part_35.and(rd_mutex_busy_modregrm_reg_part_5))));
  const address_waiting_16bit_part = rd_mutex_next_part_39.and(rd_mutex_busy_ebp_part.or(rd_mutex_busy_modregrm_reg_part_5));
  const address_waiting_16bit_part_1 = rd_mutex_next_part_28.and(rd_mutex_busy_ebp_part.or(rd_mutex_busy_modregrm_reg_part_7));
  const address_waiting_16bit_part_2 = rd_mutex_busy_modregrm_reg_part.or(rd_mutex_busy_modregrm_reg_part_5);
  const address_waiting_16bit_part_3 = rd_mutex_busy_modregrm_reg_part.or(rd_mutex_busy_modregrm_reg_part_7);
  const address_waiting_16bit_part_4 = rd_mutex_next_part_6.and(address_waiting_16bit_part_3).or(rd_mutex_next_part_17.and(address_waiting_16bit_part_2));
  const address_waiting_16bit_part_5 = address_waiting_16bit_part_4.or(address_waiting_16bit_part_1).or(address_waiting_16bit_part);
  const address_waiting_16bit_part_6 = address_waiting_16bit_part_5.or(rd_mutex_next_part_5.and(rd_mutex_busy_modregrm_reg_part_7));
  const address_waiting_16bit_part_7 = address_waiting_16bit_part_6.or(rd_mutex_next_part_16.and(rd_mutex_busy_modregrm_reg_part_5));
  const address_waiting_16bit_part_8 = address_waiting_16bit_part_7.or(rd_mutex_next_part_27.and(rd_mutex_busy_ebp_part));
  m.at(source, 196, () => address_waiting_16bit.connect(address_waiting_16bit_part_8.or(rd_mutex_busy_modregrm_rm_part)));
  const address_waiting_32bit_sib_part = rd_sib.bits(2, 0);
  const address_waiting_32bit_sib_part_1 = rd_sib.bits(5, 3);
  const address_waiting_32bit_sib_part_2 = address_waiting_32bit_sib_part_1.eq(m.lit(7, 3)).or(address_waiting_32bit_sib_part.eq(m.lit(7, 3)));
  const address_waiting_32bit_sib_part_3 = address_waiting_32bit_sib_part_2.and(rd_mutex_busy_modregrm_reg_part_5);
  const address_waiting_32bit_sib_part_4 = address_waiting_32bit_sib_part_1.eq(m.lit(6, 3)).or(address_waiting_32bit_sib_part.eq(m.lit(6, 3)));
  const address_waiting_32bit_sib_part_5 = address_waiting_32bit_sib_part_4.and(rd_mutex_busy_modregrm_reg_part_7);
  const address_waiting_32bit_sib_part_6 = address_waiting_32bit_sib_part.eq(m.lit(5, 3)).and(rd_modregrm_mod.neq(m.lit(0, 2)));
  const address_waiting_32bit_sib_part_7 = address_waiting_32bit_sib_part_1.eq(m.lit(5, 3)).or(address_waiting_32bit_sib_part_6);
  const address_waiting_32bit_sib_part_8 = address_waiting_32bit_sib_part.eq(m.lit(4, 3)).and(rd_mutex_busy_esp_part);
  const address_waiting_32bit_sib_part_9 = address_waiting_32bit_sib_part_1.eq(m.lit(3, 3)).or(address_waiting_32bit_sib_part.eq(m.lit(3, 3)));
  const address_waiting_32bit_sib_part_10 = address_waiting_32bit_sib_part_9.and(rd_mutex_busy_modregrm_reg_part);
  const address_waiting_32bit_sib_part_11 = address_waiting_32bit_sib_part_1.eq(m.lit(2, 3)).or(address_waiting_32bit_sib_part.eq(m.lit(2, 3)));
  const address_waiting_32bit_sib_part_12 = address_waiting_32bit_sib_part_1.eq(m.lit(1, 3)).or(address_waiting_32bit_sib_part.eq(m.lit(1, 3)));
  const address_waiting_32bit_sib_part_13 = address_waiting_32bit_sib_part_1.eq(m.lit(0, 3)).or(address_waiting_32bit_sib_part.eq(m.lit(0, 3)));
  const address_waiting_32bit_sib_part_14 = address_waiting_32bit_sib_part_13.and(rd_mutex_busy_eax_part).or(address_waiting_32bit_sib_part_12.and(rd_mutex_busy_ecx_part));
  const address_waiting_32bit_sib_part_15 = address_waiting_32bit_sib_part_14.or(address_waiting_32bit_sib_part_11.and(rd_mutex_busy_edx_part));
  const address_waiting_32bit_sib_part_16 = address_waiting_32bit_sib_part_15.or(address_waiting_32bit_sib_part_10);
  const address_waiting_32bit_sib_part_17 = address_waiting_32bit_sib_part_16.or(address_waiting_32bit_sib_part_8);
  const address_waiting_32bit_sib_part_18 = address_waiting_32bit_sib_part_17.or(address_waiting_32bit_sib_part_7.and(rd_mutex_busy_ebp_part));
  const address_waiting_32bit_sib_part_19 = address_waiting_32bit_sib_part_18.or(address_waiting_32bit_sib_part_5);
  m.at(source, 206, () => address_waiting_32bit_sib.connect(address_waiting_32bit_sib_part_19.or(address_waiting_32bit_sib_part_3)));
  const address_waiting_32bit_part = rd_mutex_busy_modregrm_rm_part_10.or(rd_mutex_next_part_5.and(address_waiting_32bit_sib));
  const address_waiting_32bit_part_1 = address_waiting_32bit_part.or(rd_mutex_busy_modregrm_rm_part_6).or(rd_mutex_busy_modregrm_rm_part_5);
  m.at(source, 216, () => address_waiting_32bit.connect(address_waiting_32bit_part_1.or(rd_mutex_busy_modregrm_rm_part_4)));
  const address_waiting_bits_transform_part = rd_mutex_busy_modregrm_reg_part_13.or(rd_mutex_busy_modregrm_reg_part_10);
  const address_waiting_bits_transform_part_1 = address_waiting_bits_transform_part.or(rd_mutex_busy_modregrm_reg_part_9);
  const address_waiting_bits_transform_part_2 = address_waiting_bits_transform_part_1.or(rd_mutex_busy_modregrm_reg_part_8);
  m.at(source, 226, () => address_waiting_bits_transform.connect(address_waiting_bits_transform_part_2.or(rd_mutex_busy_modregrm_reg_part_6)));
  const rd_address_waiting_part = rd_modregrm_mod.eq(m.lit(0, 2));
  const rd_address_waiting_part_1 = rd_address_32bit.and(rd_address_waiting_part.and(rd_mutex_next_part_16).not());
  const rd_address_waiting_part_2 = rd_address_16bit.and(rd_address_waiting_part.and(rd_mutex_next_part_27).not());
  const rd_address_waiting_part_3 = address_xlat_transform.and(rd_mutex_busy_eax_part.or(rd_mutex_busy_modregrm_reg_part));
  const rd_address_waiting_part_4 = address_bits_transform.and(address_waiting_bits_transform).or(rd_address_waiting_part_3);
  const rd_address_waiting_part_5 = rd_address_waiting_part_4.or(address_stack_pop.and(rd_mutex_busy_esp_part));
  const rd_address_waiting_part_6 = rd_address_waiting_part_5.or(address_stack_pop_next.and(rd_mutex_busy_esp_part));
  const rd_address_waiting_part_7 = rd_address_waiting_part_6.or(address_enter_last.and(rd_mutex_busy_esp_part));
  const rd_address_waiting_part_8 = rd_address_waiting_part_7.or(address_enter.and(rd_mutex_busy_ebp_part));
  const rd_address_waiting_part_9 = rd_address_waiting_part_8.or(address_leave.and(rd_mutex_busy_ebp_part));
  const rd_address_waiting_part_10 = rd_address_waiting_part_9.or(address_esi.and(rd_mutex_busy_modregrm_reg_part_7));
  const rd_address_waiting_part_11 = rd_address_waiting_part_10.or(address_edi.and(rd_mutex_busy_modregrm_reg_part_5));
  const rd_address_waiting_part_12 = rd_address_waiting_part_11.or(rd_address_waiting_part_2.and(address_waiting_16bit));
  m.at(source, 236, () => rd_address_waiting.connect(rd_address_waiting_part_12.or(rd_address_waiting_part_1.and(address_waiting_32bit))));
  const _unused_ok_part = m.cat(m.lit(0, 1), rd_decoder.bits(87, 3), rd_sib.bits(7, 6), m.lit(0, 1));
  m.at(source, 252, () => _unused_ok.connect(_unused_ok_part.andR()));
}));
