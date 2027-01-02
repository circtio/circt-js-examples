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
// ao486/pipeline/decode.v:29 (fixed configuration)
import { defineModule } from '@circt/circt';
import decode_readyModule from './decode_ready.mjs';
import decode_prefixModule from './decode_prefix.mjs';
import decode_regsModule from './decode_regs.mjs';
import decode_commandsModule from './decode_commands.mjs';

const source = "ao486/pipeline/decode.v";
export default defineModule("decode", m => m.at(source, 29, () => {
  const clk = m.input("clk", 1);
  const rst_n = m.input("rst_n", 1);
  const dec_reset = m.input("dec_reset", 1);
  const cs_cache = m.input("cs_cache", 64);
  const protected_mode = m.input("protected_mode", 1);
  const pr_reset = m.input("pr_reset", 1);
  const prefetch_eip = m.input("prefetch_eip", 32);
  const eip = m.output("eip", 32);
  const fetch_valid = m.input("fetch_valid", 4);
  const fetch = m.input("fetch", 64);
  const fetch_limit = m.input("fetch_limit", 1);
  const fetch_page_fault = m.input("fetch_page_fault", 1);
  const dec_acceptable = m.output("dec_acceptable", 4);
  const dec_gp_fault = m.output("dec_gp_fault", 1);
  const dec_ud_fault = m.output("dec_ud_fault", 1);
  const dec_pf_fault = m.output("dec_pf_fault", 1);
  const micro_busy = m.input("micro_busy", 1);
  const dec_ready = m.output("dec_ready", 1);
  const decoder = m.output("decoder", 96);
  const dec_eip = m.output("dec_eip", 32);
  const dec_operand_32bit = m.output("dec_operand_32bit", 1);
  const dec_address_32bit = m.output("dec_address_32bit", 1);
  const dec_prefix_group_1_rep = m.output("dec_prefix_group_1_rep", 2);
  const dec_prefix_group_1_lock = m.output("dec_prefix_group_1_lock", 1);
  const dec_prefix_group_2_seg = m.output("dec_prefix_group_2_seg", 3);
  const dec_prefix_2byte = m.output("dec_prefix_2byte", 1);
  const dec_consumed = m.output("dec_consumed", 4);
  const dec_modregrm_len = m.output("dec_modregrm_len", 3);
  const dec_is_8bit = m.output("dec_is_8bit", 1);
  const dec_cmd = m.output("dec_cmd", 7);
  const dec_cmdex = m.output("dec_cmdex", 4);
  const dec_is_complex = m.output("dec_is_complex", 1);

  const enable = m.wire("enable", 1);
  const instr_prefix = m.wire("instr_prefix", 1);
  const instr_finished = m.wire("instr_finished", 1);
  const stop = m.wire("stop", 1);
  const consume_count = m.wire("consume_count", 4);
  const gp_fault = m.wire("gp_fault", 1);
  const pf_fault = m.wire("pf_fault", 1);
  const is_prefix = m.wire("is_prefix", 1);
  const decoder_count = m.wire("decoder_count", 4);
  const consume_one = m.wire("consume_one", 1);
  const consume_one_one = m.wire("consume_one_one", 1);
  const consume_one_two = m.wire("consume_one_two", 1);
  const consume_one_three = m.wire("consume_one_three", 1);
  const consume_call_jmp_imm = m.wire("consume_call_jmp_imm", 1);
  const consume_modregrm_one = m.wire("consume_modregrm_one", 1);
  const consume_one_imm = m.wire("consume_one_imm", 1);
  const consume_modregrm_imm = m.wire("consume_modregrm_imm", 1);
  const consume_mem_offset = m.wire("consume_mem_offset", 1);
  const gp_fault_last = m.wire("gp_fault_last", 1);
  const pf_fault_last = m.wire("pf_fault_last", 1);
  const dec_ready_one = m.wire("dec_ready_one", 1);
  const dec_ready_one_one = m.wire("dec_ready_one_one", 1);
  const dec_ready_one_two = m.wire("dec_ready_one_two", 1);
  const dec_ready_one_three = m.wire("dec_ready_one_three", 1);
  const dec_ready_2byte_one = m.wire("dec_ready_2byte_one", 1);
  const dec_ready_modregrm_one = m.wire("dec_ready_modregrm_one", 1);
  const dec_ready_2byte_modregrm = m.wire("dec_ready_2byte_modregrm", 1);
  const dec_ready_call_jmp_imm = m.wire("dec_ready_call_jmp_imm", 1);
  const dec_ready_one_imm = m.wire("dec_ready_one_imm", 1);
  const dec_ready_2byte_imm = m.wire("dec_ready_2byte_imm", 1);
  const dec_ready_mem_offset = m.wire("dec_ready_mem_offset", 1);
  const dec_ready_modregrm_imm = m.wire("dec_ready_modregrm_imm", 1);
  const dec_ready_2byte_modregrm_imm = m.wire("dec_ready_2byte_modregrm_imm", 1);
  const consume_count_local = m.wire("consume_count_local", 4);
  const dec_is_modregrm = m.wire("dec_is_modregrm", 1);
  const prefix_count = m.wire("prefix_count", 4);
  const prefix_group_1_lock = m.wire("prefix_group_1_lock", 1);
  const dec_exception_ud = m.wire("dec_exception_ud", 1);

  const decode_ready_inst = m.instance("decode_ready_inst", decode_readyModule);
  decode_ready_inst.field("enable").connect(enable);
  decode_ready_inst.field("is_prefix").connect(is_prefix);
  decode_ready_inst.field("decoder_count").connect(decoder_count);
  decode_ready_inst.field("decoder").connect(decoder);
  decode_ready_inst.field("dec_operand_32bit").connect(dec_operand_32bit);
  decode_ready_inst.field("dec_address_32bit").connect(dec_address_32bit);
  decode_ready_inst.field("dec_prefix_2byte").connect(dec_prefix_2byte);
  decode_ready_inst.field("dec_modregrm_len").connect(dec_modregrm_len);
  dec_ready_one.connect(decode_ready_inst.field("dec_ready_one"));
  dec_ready_one_one.connect(decode_ready_inst.field("dec_ready_one_one"));
  dec_ready_one_two.connect(decode_ready_inst.field("dec_ready_one_two"));
  dec_ready_one_three.connect(decode_ready_inst.field("dec_ready_one_three"));
  dec_ready_2byte_one.connect(decode_ready_inst.field("dec_ready_2byte_one"));
  dec_ready_modregrm_one.connect(decode_ready_inst.field("dec_ready_modregrm_one"));
  dec_ready_2byte_modregrm.connect(decode_ready_inst.field("dec_ready_2byte_modregrm"));
  dec_ready_call_jmp_imm.connect(decode_ready_inst.field("dec_ready_call_jmp_imm"));
  dec_ready_one_imm.connect(decode_ready_inst.field("dec_ready_one_imm"));
  dec_ready_2byte_imm.connect(decode_ready_inst.field("dec_ready_2byte_imm"));
  dec_ready_mem_offset.connect(decode_ready_inst.field("dec_ready_mem_offset"));
  dec_ready_modregrm_imm.connect(decode_ready_inst.field("dec_ready_modregrm_imm"));
  dec_ready_2byte_modregrm_imm.connect(decode_ready_inst.field("dec_ready_2byte_modregrm_imm"));
  decode_ready_inst.field("consume_one").connect(consume_one);
  decode_ready_inst.field("consume_one_one").connect(consume_one_one);
  decode_ready_inst.field("consume_one_two").connect(consume_one_two);
  decode_ready_inst.field("consume_one_three").connect(consume_one_three);
  decode_ready_inst.field("consume_call_jmp_imm").connect(consume_call_jmp_imm);
  decode_ready_inst.field("consume_modregrm_one").connect(consume_modregrm_one);
  decode_ready_inst.field("consume_one_imm").connect(consume_one_imm);
  decode_ready_inst.field("consume_modregrm_imm").connect(consume_modregrm_imm);
  decode_ready_inst.field("consume_mem_offset").connect(consume_mem_offset);
  consume_count_local.connect(decode_ready_inst.field("consume_count_local"));
  dec_is_modregrm.connect(decode_ready_inst.field("dec_is_modregrm"));

  const decode_prefix_inst = m.instance("decode_prefix_inst", decode_prefixModule);
  decode_prefix_inst.field("clk").connect(clk);
  decode_prefix_inst.field("rst_n").connect(rst_n);
  decode_prefix_inst.field("cs_cache").connect(cs_cache);
  decode_prefix_inst.field("dec_is_modregrm").connect(dec_is_modregrm);
  decode_prefix_inst.field("decoder").connect(decoder);
  decode_prefix_inst.field("instr_prefix").connect(instr_prefix);
  decode_prefix_inst.field("instr_finished").connect(instr_finished);
  dec_operand_32bit.connect(decode_prefix_inst.field("dec_operand_32bit"));
  dec_address_32bit.connect(decode_prefix_inst.field("dec_address_32bit"));
  dec_prefix_group_1_rep.connect(decode_prefix_inst.field("dec_prefix_group_1_rep"));
  dec_prefix_group_1_lock.connect(decode_prefix_inst.field("dec_prefix_group_1_lock"));
  dec_prefix_group_2_seg.connect(decode_prefix_inst.field("dec_prefix_group_2_seg"));
  dec_prefix_2byte.connect(decode_prefix_inst.field("dec_prefix_2byte"));
  dec_modregrm_len.connect(decode_prefix_inst.field("dec_modregrm_len"));
  prefix_count.connect(decode_prefix_inst.field("prefix_count"));
  is_prefix.connect(decode_prefix_inst.field("is_prefix"));
  prefix_group_1_lock.connect(decode_prefix_inst.field("prefix_group_1_lock"));

  const decode_regs_inst = m.instance("decode_regs_inst", decode_regsModule);
  decode_regs_inst.field("clk").connect(clk);
  decode_regs_inst.field("rst_n").connect(rst_n);
  decode_regs_inst.field("dec_reset").connect(dec_reset);
  decode_regs_inst.field("fetch_valid").connect(fetch_valid);
  decode_regs_inst.field("fetch").connect(fetch);
  decode_regs_inst.field("prefix_count").connect(prefix_count);
  decode_regs_inst.field("consume_count").connect(consume_count);
  dec_acceptable.connect(decode_regs_inst.field("dec_acceptable"));
  decoder.connect(decode_regs_inst.field("decoder"));
  decoder_count.connect(decode_regs_inst.field("decoder_count"));

  const decode_commands_inst = m.instance("decode_commands_inst", decode_commandsModule);
  decode_commands_inst.field("protected_mode").connect(protected_mode);
  decode_commands_inst.field("dec_ready_one").connect(dec_ready_one);
  decode_commands_inst.field("dec_ready_one_one").connect(dec_ready_one_one);
  decode_commands_inst.field("dec_ready_one_two").connect(dec_ready_one_two);
  decode_commands_inst.field("dec_ready_one_three").connect(dec_ready_one_three);
  decode_commands_inst.field("dec_ready_2byte_one").connect(dec_ready_2byte_one);
  decode_commands_inst.field("dec_ready_modregrm_one").connect(dec_ready_modregrm_one);
  decode_commands_inst.field("dec_ready_2byte_modregrm").connect(dec_ready_2byte_modregrm);
  decode_commands_inst.field("dec_ready_call_jmp_imm").connect(dec_ready_call_jmp_imm);
  decode_commands_inst.field("dec_ready_one_imm").connect(dec_ready_one_imm);
  decode_commands_inst.field("dec_ready_2byte_imm").connect(dec_ready_2byte_imm);
  decode_commands_inst.field("dec_ready_mem_offset").connect(dec_ready_mem_offset);
  decode_commands_inst.field("dec_ready_modregrm_imm").connect(dec_ready_modregrm_imm);
  decode_commands_inst.field("dec_ready_2byte_modregrm_imm").connect(dec_ready_2byte_modregrm_imm);
  decode_commands_inst.field("decoder").connect(decoder);
  decode_commands_inst.field("prefix_group_1_lock").connect(prefix_group_1_lock);
  decode_commands_inst.field("dec_prefix_group_1_rep").connect(dec_prefix_group_1_rep);
  decode_commands_inst.field("dec_prefix_2byte").connect(dec_prefix_2byte);
  consume_one.connect(decode_commands_inst.field("consume_one"));
  consume_one_one.connect(decode_commands_inst.field("consume_one_one"));
  consume_one_two.connect(decode_commands_inst.field("consume_one_two"));
  consume_one_three.connect(decode_commands_inst.field("consume_one_three"));
  consume_call_jmp_imm.connect(decode_commands_inst.field("consume_call_jmp_imm"));
  consume_modregrm_one.connect(decode_commands_inst.field("consume_modregrm_one"));
  consume_one_imm.connect(decode_commands_inst.field("consume_one_imm"));
  consume_modregrm_imm.connect(decode_commands_inst.field("consume_modregrm_imm"));
  consume_mem_offset.connect(decode_commands_inst.field("consume_mem_offset"));
  dec_exception_ud.connect(decode_commands_inst.field("dec_exception_ud"));
  dec_is_8bit.connect(decode_commands_inst.field("dec_is_8bit"));
  dec_cmd.connect(decode_commands_inst.field("dec_cmd"));
  dec_cmdex.connect(decode_commands_inst.field("dec_cmdex"));
  dec_is_complex.connect(decode_commands_inst.field("dec_is_complex"));

  m.at(source, 275, () => enable.connect(stop.not()));
  m.at(source, 277, () => instr_prefix.connect(enable.and(dec_prefix_2byte.not()).and(is_prefix).and(decoder_count.gt(m.lit(0, 4)))));
  const dec_ready_part = instr_prefix.not();
  const dec_ready_part_1 = dec_reset.not();
  const dec_ready_part_2 = dec_ready_part_1.and(enable).and(dec_ready_part).and(consume_count_local.gt(m.lit(0, 4)));
  m.at(source, 279, () => dec_ready.connect(dec_ready_part_2.and(micro_busy.not())));
  m.at(source, 281, () => instr_finished.connect(dec_ready.or(dec_reset)));
  m.at(source, 283, () => stop.connect(dec_ud_fault.or(dec_gp_fault).or(dec_pf_fault)));
  const consume_count_part = m.mux(dec_reset, m.lit(0, 4), m.mux(micro_busy, m.lit(0, 4), consume_count_local));
  m.at(source, 285, () => consume_count.connect(m.mux(instr_prefix, m.lit(1, 4), consume_count_part)));
  m.at(source, 291, () => dec_consumed.connect(m.mux(dec_ready, consume_count_local.add(prefix_count).resize(4), m.lit(0, 4))));
  const gp_fault_part = fetch_valid.eq(m.lit(0, 4));
  const gp_fault_part_1 = gp_fault_part.and(fetch_limit).or(dec_acceptable.eq(m.lit(0, 4)));
  const gp_fault_part_2 = enable.and(dec_ready_part).and(consume_count_local.eq(m.lit(0, 4)));
  m.at(source, 299, () => gp_fault.connect(gp_fault_part_2.and(gp_fault_part_1)));
  m.at(source, 326, () => pf_fault.connect(gp_fault_part_2.and(gp_fault_part.and(fetch_page_fault))));
  m.at(source, 343, () => dec_eip.connect(eip.add(m.cat(m.lit(0, 28), dec_consumed)).resize(32)));

  const clk_clock = clk.asClock();
  const gp_fault_last_reg = m.reg("gp_fault_last_reg", 1, { clock: clk_clock });
  m.dontTouch(gp_fault_last_reg);
  gp_fault_last.connect(gp_fault_last_reg);
  const gp_fault_last_part = rst_n.eq(m.lit(0, 1));
  m.at(source, 304, () => gp_fault_last_reg.connect(m.mux(gp_fault_last_part, m.lit(0, 1), gp_fault)));

  const clk_clock_1 = clk.asClock();
  const dec_gp_fault_reg = m.reg("dec_gp_fault_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(dec_gp_fault_reg);
  dec_gp_fault.connect(dec_gp_fault_reg);
  const dec_gp_fault_part = gp_fault.and(gp_fault_last);
  const dec_gp_fault_part_1 = m.mux(dec_reset, m.lit(0, 1), m.mux(dec_gp_fault_part, m.lit(1, 1), dec_gp_fault));
  m.at(source, 309, () => dec_gp_fault_reg.connect(m.mux(gp_fault_last_part, m.lit(0, 1), dec_gp_fault_part_1)));

  const clk_clock_2 = clk.asClock();
  const dec_ud_fault_reg = m.reg("dec_ud_fault_reg", 1, { clock: clk_clock_2 });
  m.dontTouch(dec_ud_fault_reg);
  dec_ud_fault.connect(dec_ud_fault_reg);
  const dec_ud_fault_part = m.mux(dec_reset, m.lit(0, 1), m.mux(dec_exception_ud, m.lit(1, 1), dec_ud_fault));
  m.at(source, 318, () => dec_ud_fault_reg.connect(m.mux(gp_fault_last_part, m.lit(0, 1), dec_ud_fault_part)));

  const clk_clock_3 = clk.asClock();
  const pf_fault_last_reg = m.reg("pf_fault_last_reg", 1, { clock: clk_clock_3 });
  m.dontTouch(pf_fault_last_reg);
  pf_fault_last.connect(pf_fault_last_reg);
  m.at(source, 330, () => pf_fault_last_reg.connect(m.mux(gp_fault_last_part, m.lit(0, 1), pf_fault)));

  const clk_clock_4 = clk.asClock();
  const dec_pf_fault_reg = m.reg("dec_pf_fault_reg", 1, { clock: clk_clock_4 });
  m.dontTouch(dec_pf_fault_reg);
  dec_pf_fault.connect(dec_pf_fault_reg);
  const dec_pf_fault_part = pf_fault.and(pf_fault_last);
  const dec_pf_fault_part_1 = m.mux(dec_reset, m.lit(0, 1), m.mux(dec_pf_fault_part, m.lit(1, 1), dec_pf_fault));
  m.at(source, 335, () => dec_pf_fault_reg.connect(m.mux(gp_fault_last_part, m.lit(0, 1), dec_pf_fault_part_1)));

  const clk_clock_5 = clk.asClock();
  const eip_reg = m.reg("eip_reg", 32, { clock: clk_clock_5 });
  m.dontTouch(eip_reg);
  eip.connect(eip_reg);
  m.at(source, 345, () => eip_reg.connect(m.mux(gp_fault_last_part, m.lit(0xfff0, 32), m.mux(pr_reset, prefetch_eip, m.mux(dec_ready, dec_eip, eip)))));
}));
