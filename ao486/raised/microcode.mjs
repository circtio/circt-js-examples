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
// ao486/pipeline/microcode.v:29 (fixed configuration)
import { defineModule } from '@circt/circt';
import microcode_commandsModule from './microcode_commands.mjs';

const source = "ao486/pipeline/microcode.v";
export default defineModule("microcode", m => m.at(source, 29, () => {
  const clk = m.input("clk", 1);
  const rst_n = m.input("rst_n", 1);
  const micro_reset = m.input("micro_reset", 1);
  const exc_init = m.input("exc_init", 1);
  const exc_load = m.input("exc_load", 1);
  const exc_eip = m.input("exc_eip", 32);
  const task_eip = m.input("task_eip", 32);
  const real_mode = m.input("real_mode", 1);
  const v8086_mode = m.input("v8086_mode", 1);
  const protected_mode = m.input("protected_mode", 1);
  const io_allow_check_needed = m.input("io_allow_check_needed", 1);
  const exc_push_error = m.input("exc_push_error", 1);
  const cr0_pg = m.input("cr0_pg", 1);
  const oflag = m.input("oflag", 1);
  const ntflag = m.input("ntflag", 1);
  const cpl = m.input("cpl", 2);
  const glob_param_1 = m.input("glob_param_1", 32);
  const glob_param_3 = m.input("glob_param_3", 32);
  const glob_descriptor = m.input("glob_descriptor", 64);
  const micro_busy = m.output("micro_busy", 1);
  const dec_ready = m.input("dec_ready", 1);
  const decoder = m.input("decoder", 96);
  const dec_eip = m.input("dec_eip", 32);
  const dec_operand_32bit = m.input("dec_operand_32bit", 1);
  const dec_address_32bit = m.input("dec_address_32bit", 1);
  const dec_prefix_group_1_rep = m.input("dec_prefix_group_1_rep", 2);
  const dec_prefix_group_1_lock = m.input("dec_prefix_group_1_lock", 1);
  const dec_prefix_group_2_seg = m.input("dec_prefix_group_2_seg", 3);
  const dec_prefix_2byte = m.input("dec_prefix_2byte", 1);
  const dec_consumed = m.input("dec_consumed", 4);
  const dec_modregrm_len = m.input("dec_modregrm_len", 3);
  const dec_is_8bit = m.input("dec_is_8bit", 1);
  const dec_cmd = m.input("dec_cmd", 7);
  const dec_cmdex = m.input("dec_cmdex", 4);
  const dec_is_complex = m.input("dec_is_complex", 1);
  const rd_busy = m.input("rd_busy", 1);
  const micro_ready = m.output("micro_ready", 1);
  const micro_decoder = m.output("micro_decoder", 88);
  const micro_eip = m.output("micro_eip", 32);
  const micro_operand_32bit = m.output("micro_operand_32bit", 1);
  const micro_address_32bit = m.output("micro_address_32bit", 1);
  const micro_prefix_group_1_rep = m.output("micro_prefix_group_1_rep", 2);
  const micro_prefix_group_1_lock = m.output("micro_prefix_group_1_lock", 1);
  const micro_prefix_group_2_seg = m.output("micro_prefix_group_2_seg", 3);
  const micro_prefix_2byte = m.output("micro_prefix_2byte", 1);
  const micro_consumed = m.output("micro_consumed", 4);
  const micro_modregrm_len = m.output("micro_modregrm_len", 3);
  const micro_is_8bit = m.output("micro_is_8bit", 1);
  const micro_cmd = m.output("micro_cmd", 7);
  const micro_cmdex = m.output("micro_cmdex", 4);

  const task_start = m.wire("task_start", 1);
  const m_overlay = m.wire("m_overlay", 1);
  const m_load = m.wire("m_load", 1);
  const mc_operand_32bit = m.wire("mc_operand_32bit", 1);
  const mc_address_32bit = m.wire("mc_address_32bit", 1);
  const mc_prefix_group_1_rep = m.wire("mc_prefix_group_1_rep", 2);
  const mc_prefix_group_1_lock = m.wire("mc_prefix_group_1_lock", 1);
  const mc_prefix_group_2_seg = m.wire("mc_prefix_group_2_seg", 3);
  const mc_prefix_2byte = m.wire("mc_prefix_2byte", 1);
  const mc_decoder = m.wire("mc_decoder", 88);
  const mc_modregrm_len = m.wire("mc_modregrm_len", 3);
  const mc_is_8bit = m.wire("mc_is_8bit", 1);
  const mc_cmd = m.wire("mc_cmd", 7);
  const mc_cmdex = m.wire("mc_cmdex", 4);
  const mc_consumed = m.wire("mc_consumed", 4);
  const mc_eip = m.wire("mc_eip", 32);
  const mc_step = m.wire("mc_step", 6);
  const mc_cmdex_last = m.wire("mc_cmdex_last", 4);
  const mc_cmd_next = m.wire("mc_cmd_next", 7);
  const mc_cmd_current = m.wire("mc_cmd_current", 7);
  const mc_cmdex_current = m.wire("mc_cmdex_current", 4);
  const _unused_ok = m.wire("_unused_ok", 1);

  const microcode_commands_inst = m.instance("microcode_commands_inst", microcode_commandsModule);
  microcode_commands_inst.field("clk").connect(clk);
  microcode_commands_inst.field("rst_n").connect(rst_n);
  microcode_commands_inst.field("protected_mode").connect(protected_mode);
  microcode_commands_inst.field("real_mode").connect(real_mode);
  microcode_commands_inst.field("v8086_mode").connect(v8086_mode);
  microcode_commands_inst.field("io_allow_check_needed").connect(io_allow_check_needed);
  microcode_commands_inst.field("exc_push_error").connect(exc_push_error);
  microcode_commands_inst.field("cr0_pg").connect(cr0_pg);
  microcode_commands_inst.field("oflag").connect(oflag);
  microcode_commands_inst.field("ntflag").connect(ntflag);
  microcode_commands_inst.field("cpl").connect(cpl);
  microcode_commands_inst.field("glob_param_1").connect(glob_param_1);
  microcode_commands_inst.field("glob_param_3").connect(glob_param_3);
  microcode_commands_inst.field("glob_descriptor").connect(glob_descriptor);
  microcode_commands_inst.field("mc_operand_32bit").connect(mc_operand_32bit);
  microcode_commands_inst.field("mc_cmd").connect(mc_cmd);
  microcode_commands_inst.field("mc_decoder").connect(mc_decoder);
  microcode_commands_inst.field("mc_step").connect(mc_step);
  microcode_commands_inst.field("mc_cmdex_last").connect(mc_cmdex_last);
  mc_cmd_next.connect(microcode_commands_inst.field("mc_cmd_next"));
  mc_cmd_current.connect(microcode_commands_inst.field("mc_cmd_current"));
  mc_cmdex_current.connect(microcode_commands_inst.field("mc_cmdex_current"));

  m.at(source, 124, () => micro_busy.connect(rd_busy.or(m_overlay)));
  const micro_ready_part = micro_reset.not();
  m.at(source, 126, () => micro_ready.connect(micro_ready_part.and(m_overlay.not().and(dec_ready).or(m_overlay.and(rd_busy.not())))));
  m.at(source, 128, () => m_load.connect(dec_ready.and(dec_is_complex)));
  m.at(source, 130, () => m_overlay.connect(mc_cmd.neq(m.lit(0, 7))));
  m.at(source, 132, () => task_start.connect(micro_cmd.eq(m.lit(102, 7)).and(micro_cmdex.eq(m.lit(1, 4))).and(micro_ready)));
  m.at(source, 217, () => micro_operand_32bit.connect(m.mux(m_overlay, mc_operand_32bit, dec_operand_32bit)));
  m.at(source, 218, () => micro_address_32bit.connect(m.mux(m_overlay, mc_address_32bit, dec_address_32bit)));
  m.at(source, 219, () => micro_prefix_group_1_rep.connect(m.mux(m_overlay, mc_prefix_group_1_rep, dec_prefix_group_1_rep)));
  m.at(source, 220, () => micro_prefix_group_1_lock.connect(m.mux(m_overlay, mc_prefix_group_1_lock, dec_prefix_group_1_lock)));
  m.at(source, 221, () => micro_prefix_group_2_seg.connect(m.mux(m_overlay, mc_prefix_group_2_seg, dec_prefix_group_2_seg)));
  m.at(source, 222, () => micro_prefix_2byte.connect(m.mux(m_overlay, mc_prefix_2byte, dec_prefix_2byte)));
  const micro_decoder_part = decoder.bits(87, 0);
  m.at(source, 223, () => micro_decoder.connect(m.mux(m_overlay, mc_decoder, micro_decoder_part)));
  m.at(source, 224, () => micro_modregrm_len.connect(m.mux(m_overlay, mc_modregrm_len, dec_modregrm_len)));
  m.at(source, 225, () => micro_is_8bit.connect(m.mux(m_overlay, mc_is_8bit, dec_is_8bit)));
  m.at(source, 227, () => micro_cmd.connect(m.mux(exc_load, mc_cmd, m.mux(m_overlay, mc_cmd_current, dec_cmd))));
  m.at(source, 232, () => micro_cmdex.connect(m.mux(exc_load, mc_cmdex, m.mux(m_overlay, mc_cmdex_current, dec_cmdex))));
  const micro_consumed_part = m.mux(exc_load, m.lit(0, 4), m.mux(m_overlay, mc_consumed, dec_consumed));
  m.at(source, 237, () => micro_consumed.connect(m.mux(task_start, m.lit(0, 4), micro_consumed_part)));
  m.at(source, 243, () => micro_eip.connect(m.mux(task_start, task_eip, m.mux(exc_load, exc_eip, m.mux(m_overlay, mc_eip, dec_eip)))));
  m.at(source, 268, () => _unused_ok.connect(m.cat(m.lit(0, 1), decoder.bits(95, 88), m.lit(0, 1)).andR()));

  const clk_clock = clk.asClock();
  const mc_operand_32bit_reg = m.reg("mc_operand_32bit_reg", 1, { clock: clk_clock });
  m.dontTouch(mc_operand_32bit_reg);
  mc_operand_32bit.connect(mc_operand_32bit_reg);
  const mc_operand_32bit_part = m.mux(m_load, dec_operand_32bit, m.mux(exc_init, m.lit(0, 1), mc_operand_32bit));
  const mc_operand_32bit_part_1 = rst_n.eq(m.lit(0, 1));
  m.at(source, 177, () => mc_operand_32bit_reg.connect(m.mux(mc_operand_32bit_part_1, m.lit(0, 1), mc_operand_32bit_part)));

  const clk_clock_1 = clk.asClock();
  const mc_address_32bit_reg = m.reg("mc_address_32bit_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(mc_address_32bit_reg);
  mc_address_32bit.connect(mc_address_32bit_reg);
  const mc_address_32bit_part = m.mux(m_load, dec_address_32bit, m.mux(exc_init, m.lit(0, 1), mc_address_32bit));
  m.at(source, 178, () => mc_address_32bit_reg.connect(m.mux(mc_operand_32bit_part_1, m.lit(0, 1), mc_address_32bit_part)));

  const clk_clock_2 = clk.asClock();
  const mc_prefix_group_1_rep_reg = m.reg("mc_prefix_group_1_rep_reg", 2, { clock: clk_clock_2 });
  m.dontTouch(mc_prefix_group_1_rep_reg);
  mc_prefix_group_1_rep.connect(mc_prefix_group_1_rep_reg);
  const mc_prefix_group_1_rep_part = m.mux(m_load, dec_prefix_group_1_rep, m.mux(exc_init, m.lit(0, 2), mc_prefix_group_1_rep));
  m.at(source, 179, () => mc_prefix_group_1_rep_reg.connect(m.mux(mc_operand_32bit_part_1, m.lit(0, 2), mc_prefix_group_1_rep_part)));

  const clk_clock_3 = clk.asClock();
  const mc_prefix_group_1_lock_reg = m.reg("mc_prefix_group_1_lock_reg", 1, { clock: clk_clock_3 });
  m.dontTouch(mc_prefix_group_1_lock_reg);
  mc_prefix_group_1_lock.connect(mc_prefix_group_1_lock_reg);
  const mc_prefix_group_1_lock_part = m.mux(m_load, dec_prefix_group_1_lock, m.mux(exc_init, m.lit(0, 1), mc_prefix_group_1_lock));
  m.at(source, 180, () => mc_prefix_group_1_lock_reg.connect(m.mux(mc_operand_32bit_part_1, m.lit(0, 1), mc_prefix_group_1_lock_part)));

  const clk_clock_4 = clk.asClock();
  const mc_prefix_group_2_seg_reg = m.reg("mc_prefix_group_2_seg_reg", 3, { clock: clk_clock_4 });
  m.dontTouch(mc_prefix_group_2_seg_reg);
  mc_prefix_group_2_seg.connect(mc_prefix_group_2_seg_reg);
  const mc_prefix_group_2_seg_part = m.mux(m_load, dec_prefix_group_2_seg, m.mux(exc_init, m.lit(3, 3), mc_prefix_group_2_seg));
  m.at(source, 181, () => mc_prefix_group_2_seg_reg.connect(m.mux(mc_operand_32bit_part_1, m.lit(3, 3), mc_prefix_group_2_seg_part)));

  const clk_clock_5 = clk.asClock();
  const mc_prefix_2byte_reg = m.reg("mc_prefix_2byte_reg", 1, { clock: clk_clock_5 });
  m.dontTouch(mc_prefix_2byte_reg);
  mc_prefix_2byte.connect(mc_prefix_2byte_reg);
  const mc_prefix_2byte_part = m.mux(m_load, dec_prefix_2byte, m.mux(exc_init, m.lit(0, 1), mc_prefix_2byte));
  m.at(source, 182, () => mc_prefix_2byte_reg.connect(m.mux(mc_operand_32bit_part_1, m.lit(0, 1), mc_prefix_2byte_part)));

  const clk_clock_6 = clk.asClock();
  const mc_decoder_reg = m.reg("mc_decoder_reg", 88, { clock: clk_clock_6 });
  m.dontTouch(mc_decoder_reg);
  mc_decoder.connect(mc_decoder_reg);
  const mc_decoder_part = m.mux(m_load, micro_decoder_part, m.mux(exc_init, m.lit(0, 88), mc_decoder));
  m.at(source, 183, () => mc_decoder_reg.connect(m.mux(mc_operand_32bit_part_1, m.lit(0, 88), mc_decoder_part)));

  const clk_clock_7 = clk.asClock();
  const mc_modregrm_len_reg = m.reg("mc_modregrm_len_reg", 3, { clock: clk_clock_7 });
  m.dontTouch(mc_modregrm_len_reg);
  mc_modregrm_len.connect(mc_modregrm_len_reg);
  const mc_modregrm_len_part = m.mux(m_load, dec_modregrm_len, m.mux(exc_init, m.lit(0, 3), mc_modregrm_len));
  m.at(source, 184, () => mc_modregrm_len_reg.connect(m.mux(mc_operand_32bit_part_1, m.lit(0, 3), mc_modregrm_len_part)));

  const clk_clock_8 = clk.asClock();
  const mc_is_8bit_reg = m.reg("mc_is_8bit_reg", 1, { clock: clk_clock_8 });
  m.dontTouch(mc_is_8bit_reg);
  mc_is_8bit.connect(mc_is_8bit_reg);
  const mc_is_8bit_part = m.mux(m_load, dec_is_8bit, m.mux(exc_init, m.lit(0, 1), mc_is_8bit));
  m.at(source, 185, () => mc_is_8bit_reg.connect(m.mux(mc_operand_32bit_part_1, m.lit(0, 1), mc_is_8bit_part)));

  const clk_clock_9 = clk.asClock();
  const mc_cmd_reg = m.reg("mc_cmd_reg", 7, { clock: clk_clock_9 });
  m.dontTouch(mc_cmd_reg);
  mc_cmd.connect(mc_cmd_reg);
  const mc_cmd_part = m.mux(micro_reset, m.lit(0, 7), m.mux(m_load, dec_cmd, m.mux(micro_ready, mc_cmd_next, mc_cmd)));
  m.at(source, 187, () => mc_cmd_reg.connect(m.mux(mc_operand_32bit_part_1, m.lit(0, 7), m.mux(exc_init, m.lit(28, 7), mc_cmd_part))));

  const clk_clock_10 = clk.asClock();
  const mc_cmdex_reg = m.reg("mc_cmdex_reg", 4, { clock: clk_clock_10 });
  m.dontTouch(mc_cmdex_reg);
  mc_cmdex.connect(mc_cmdex_reg);
  const mc_cmdex_part = m.mux(m_load, dec_cmdex, m.mux(exc_init, m.lit(0, 4), mc_cmdex));
  m.at(source, 195, () => mc_cmdex_reg.connect(m.mux(mc_operand_32bit_part_1, m.lit(0, 4), mc_cmdex_part)));

  const clk_clock_11 = clk.asClock();
  const mc_consumed_reg = m.reg("mc_consumed_reg", 4, { clock: clk_clock_11 });
  m.dontTouch(mc_consumed_reg);
  mc_consumed.connect(mc_consumed_reg);
  const mc_consumed_part = m.mux(task_start, m.lit(0, 4), m.mux(exc_load, m.lit(0, 4), mc_consumed));
  m.at(source, 201, () => mc_consumed_reg.connect(m.mux(mc_operand_32bit_part_1, m.lit(0, 4), m.mux(m_load, dec_consumed, mc_consumed_part))));

  const clk_clock_12 = clk.asClock();
  const mc_eip_reg = m.reg("mc_eip_reg", 32, { clock: clk_clock_12 });
  m.dontTouch(mc_eip_reg);
  mc_eip.connect(mc_eip_reg);
  const mc_eip_part = m.mux(m_load, dec_eip, m.mux(task_start, task_eip, m.mux(exc_load, exc_eip, mc_eip)));
  m.at(source, 208, () => mc_eip_reg.connect(m.mux(mc_operand_32bit_part_1, m.lit(0, 32), mc_eip_part)));

  const clk_clock_13 = clk.asClock();
  const mc_step_reg = m.reg("mc_step_reg", 6, { clock: clk_clock_13 });
  m.dontTouch(mc_step_reg);
  mc_step.connect(mc_step_reg);
  const mc_step_part = m.mux(micro_ready, mc_step.add(m.lit(1, 6)).resize(6), m.mux(exc_init, m.lit(1, 6), mc_step));
  m.at(source, 251, () => mc_step_reg.connect(m.mux(mc_operand_32bit_part_1, m.lit(0, 6), m.mux(m_load, m.lit(1, 6), mc_step_part))));

  const clk_clock_14 = clk.asClock();
  const mc_cmdex_last_reg = m.reg("mc_cmdex_last_reg", 4, { clock: clk_clock_14 });
  m.dontTouch(mc_cmdex_last_reg);
  mc_cmdex_last.connect(mc_cmdex_last_reg);
  const mc_cmdex_last_part = m.mux(micro_ready, micro_cmdex, m.mux(exc_init, m.lit(0, 4), mc_cmdex_last));
  m.at(source, 259, () => mc_cmdex_last_reg.connect(m.mux(mc_operand_32bit_part_1, m.lit(0, 4), mc_cmdex_last_part)));
}));
