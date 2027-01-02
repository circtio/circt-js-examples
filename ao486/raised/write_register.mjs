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
// ao486/pipeline/write_register.v:29 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "ao486/pipeline/write_register.v";
export default defineModule("write_register", m => m.at(source, 29, () => {
  const clk = m.input("clk", 1);
  const rst_n = m.input("rst_n", 1);
  const glob_descriptor = m.input("glob_descriptor", 64);
  const glob_param_1 = m.input("glob_param_1", 32);
  const wr_is_8bit = m.input("wr_is_8bit", 1);
  const wr_operand_32bit = m.input("wr_operand_32bit", 1);
  const wr_decoder = m.input("wr_decoder", 16);
  const wr_modregrm_reg = m.input("wr_modregrm_reg", 3);
  const wr_modregrm_rm = m.input("wr_modregrm_rm", 3);
  const wr_clear_rflag = m.input("wr_clear_rflag", 1);
  const wr_seg_sel = m.input("wr_seg_sel", 16);
  const wr_seg_rpl = m.input("wr_seg_rpl", 2);
  const wr_seg_cache_valid = m.input("wr_seg_cache_valid", 1);
  const write_seg_sel = m.input("write_seg_sel", 1);
  const write_seg_rpl = m.input("write_seg_rpl", 1);
  const write_seg_cache = m.input("write_seg_cache", 1);
  const write_seg_cache_valid = m.input("write_seg_cache_valid", 1);
  const wr_seg_cache_mask = m.input("wr_seg_cache_mask", 64);
  const wr_validate_seg_regs = m.input("wr_validate_seg_regs", 1);
  const write_system_touch = m.input("write_system_touch", 1);
  const write_system_busy_tss = m.input("write_system_busy_tss", 1);
  const dr6_bd_set = m.input("dr6_bd_set", 1);
  const exc_set_rflag = m.input("exc_set_rflag", 1);
  const exc_debug_start = m.input("exc_debug_start", 1);
  const exc_pf_read = m.input("exc_pf_read", 1);
  const exc_pf_write = m.input("exc_pf_write", 1);
  const exc_pf_code = m.input("exc_pf_code", 1);
  const exc_pf_check = m.input("exc_pf_check", 1);
  const exc_restore_esp = m.input("exc_restore_esp", 1);
  const wr_esp_prev = m.input("wr_esp_prev", 32);
  const tlb_code_pf_cr2 = m.input("tlb_code_pf_cr2", 32);
  const tlb_write_pf_cr2 = m.input("tlb_write_pf_cr2", 32);
  const tlb_read_pf_cr2 = m.input("tlb_read_pf_cr2", 32);
  const tlb_check_pf_cr2 = m.input("tlb_check_pf_cr2", 32);
  const wr_debug_code_reg = m.input("wr_debug_code_reg", 4);
  const wr_debug_write_reg = m.input("wr_debug_write_reg", 4);
  const wr_debug_read_reg = m.input("wr_debug_read_reg", 4);
  const wr_debug_step_reg = m.input("wr_debug_step_reg", 1);
  const wr_debug_task_reg = m.input("wr_debug_task_reg", 1);
  const write_eax = m.input("write_eax", 1);
  const write_regrm = m.input("write_regrm", 1);
  const wr_dst_is_rm = m.input("wr_dst_is_rm", 1);
  const wr_dst_is_reg = m.input("wr_dst_is_reg", 1);
  const wr_dst_is_implicit_reg = m.input("wr_dst_is_implicit_reg", 1);
  const wr_regrm_word = m.input("wr_regrm_word", 1);
  const wr_regrm_dword = m.input("wr_regrm_dword", 1);
  const result = m.input("result", 32);
  const cpl = m.output("cpl", 2);
  const protected_mode = m.output("protected_mode", 1);
  const v8086_mode = m.output("v8086_mode", 1);
  const real_mode = m.output("real_mode", 1);
  const io_allow_check_needed = m.output("io_allow_check_needed", 1);
  const debug_len0 = m.output("debug_len0", 3);
  const debug_len1 = m.output("debug_len1", 3);
  const debug_len2 = m.output("debug_len2", 3);
  const debug_len3 = m.output("debug_len3", 3);
  const eax_to_reg = m.input("eax_to_reg", 32);
  const ebx_to_reg = m.input("ebx_to_reg", 32);
  const ecx_to_reg = m.input("ecx_to_reg", 32);
  const edx_to_reg = m.input("edx_to_reg", 32);
  const esi_to_reg = m.input("esi_to_reg", 32);
  const edi_to_reg = m.input("edi_to_reg", 32);
  const ebp_to_reg = m.input("ebp_to_reg", 32);
  const esp_to_reg = m.input("esp_to_reg", 32);
  const cr0_pe_to_reg = m.input("cr0_pe_to_reg", 1);
  const cr0_mp_to_reg = m.input("cr0_mp_to_reg", 1);
  const cr0_em_to_reg = m.input("cr0_em_to_reg", 1);
  const cr0_ts_to_reg = m.input("cr0_ts_to_reg", 1);
  const cr0_ne_to_reg = m.input("cr0_ne_to_reg", 1);
  const cr0_wp_to_reg = m.input("cr0_wp_to_reg", 1);
  const cr0_am_to_reg = m.input("cr0_am_to_reg", 1);
  const cr0_nw_to_reg = m.input("cr0_nw_to_reg", 1);
  const cr0_cd_to_reg = m.input("cr0_cd_to_reg", 1);
  const cr0_pg_to_reg = m.input("cr0_pg_to_reg", 1);
  const cr2_to_reg = m.input("cr2_to_reg", 32);
  const cr3_to_reg = m.input("cr3_to_reg", 32);
  const cflag_to_reg = m.input("cflag_to_reg", 1);
  const pflag_to_reg = m.input("pflag_to_reg", 1);
  const aflag_to_reg = m.input("aflag_to_reg", 1);
  const zflag_to_reg = m.input("zflag_to_reg", 1);
  const sflag_to_reg = m.input("sflag_to_reg", 1);
  const oflag_to_reg = m.input("oflag_to_reg", 1);
  const tflag_to_reg = m.input("tflag_to_reg", 1);
  const iflag_to_reg = m.input("iflag_to_reg", 1);
  const dflag_to_reg = m.input("dflag_to_reg", 1);
  const iopl_to_reg = m.input("iopl_to_reg", 2);
  const ntflag_to_reg = m.input("ntflag_to_reg", 1);
  const rflag_to_reg = m.input("rflag_to_reg", 1);
  const vmflag_to_reg = m.input("vmflag_to_reg", 1);
  const acflag_to_reg = m.input("acflag_to_reg", 1);
  const idflag_to_reg = m.input("idflag_to_reg", 1);
  const gdtr_base_to_reg = m.input("gdtr_base_to_reg", 32);
  const gdtr_limit_to_reg = m.input("gdtr_limit_to_reg", 16);
  const idtr_base_to_reg = m.input("idtr_base_to_reg", 32);
  const idtr_limit_to_reg = m.input("idtr_limit_to_reg", 16);
  const dr0_to_reg = m.input("dr0_to_reg", 32);
  const dr1_to_reg = m.input("dr1_to_reg", 32);
  const dr2_to_reg = m.input("dr2_to_reg", 32);
  const dr3_to_reg = m.input("dr3_to_reg", 32);
  const dr6_breakpoints_to_reg = m.input("dr6_breakpoints_to_reg", 4);
  const dr6_b12_to_reg = m.input("dr6_b12_to_reg", 1);
  const dr6_bd_to_reg = m.input("dr6_bd_to_reg", 1);
  const dr6_bs_to_reg = m.input("dr6_bs_to_reg", 1);
  const dr6_bt_to_reg = m.input("dr6_bt_to_reg", 1);
  const dr7_to_reg = m.input("dr7_to_reg", 32);
  const es_to_reg = m.input("es_to_reg", 16);
  const ds_to_reg = m.input("ds_to_reg", 16);
  const ss_to_reg = m.input("ss_to_reg", 16);
  const fs_to_reg = m.input("fs_to_reg", 16);
  const gs_to_reg = m.input("gs_to_reg", 16);
  const cs_to_reg = m.input("cs_to_reg", 16);
  const ldtr_to_reg = m.input("ldtr_to_reg", 16);
  const tr_to_reg = m.input("tr_to_reg", 16);
  const es_cache_to_reg = m.input("es_cache_to_reg", 64);
  const ds_cache_to_reg = m.input("ds_cache_to_reg", 64);
  const ss_cache_to_reg = m.input("ss_cache_to_reg", 64);
  const fs_cache_to_reg = m.input("fs_cache_to_reg", 64);
  const gs_cache_to_reg = m.input("gs_cache_to_reg", 64);
  const cs_cache_to_reg = m.input("cs_cache_to_reg", 64);
  const ldtr_cache_to_reg = m.input("ldtr_cache_to_reg", 64);
  const tr_cache_to_reg = m.input("tr_cache_to_reg", 64);
  const es_cache_valid_to_reg = m.input("es_cache_valid_to_reg", 1);
  const ds_cache_valid_to_reg = m.input("ds_cache_valid_to_reg", 1);
  const ss_cache_valid_to_reg = m.input("ss_cache_valid_to_reg", 1);
  const fs_cache_valid_to_reg = m.input("fs_cache_valid_to_reg", 1);
  const gs_cache_valid_to_reg = m.input("gs_cache_valid_to_reg", 1);
  const cs_cache_valid_to_reg = m.input("cs_cache_valid_to_reg", 1);
  const ldtr_cache_valid_to_reg = m.input("ldtr_cache_valid_to_reg", 1);
  const es_rpl_to_reg = m.input("es_rpl_to_reg", 2);
  const ds_rpl_to_reg = m.input("ds_rpl_to_reg", 2);
  const ss_rpl_to_reg = m.input("ss_rpl_to_reg", 2);
  const fs_rpl_to_reg = m.input("fs_rpl_to_reg", 2);
  const gs_rpl_to_reg = m.input("gs_rpl_to_reg", 2);
  const cs_rpl_to_reg = m.input("cs_rpl_to_reg", 2);
  const ldtr_rpl_to_reg = m.input("ldtr_rpl_to_reg", 2);
  const tr_rpl_to_reg = m.input("tr_rpl_to_reg", 2);
  const eax = m.output("eax", 32);
  const ebx = m.output("ebx", 32);
  const ecx = m.output("ecx", 32);
  const edx = m.output("edx", 32);
  const esi = m.output("esi", 32);
  const edi = m.output("edi", 32);
  const ebp = m.output("ebp", 32);
  const esp = m.output("esp", 32);
  const cr0_pe = m.output("cr0_pe", 1);
  const cr0_mp = m.output("cr0_mp", 1);
  const cr0_em = m.output("cr0_em", 1);
  const cr0_ts = m.output("cr0_ts", 1);
  const cr0_ne = m.output("cr0_ne", 1);
  const cr0_wp = m.output("cr0_wp", 1);
  const cr0_am = m.output("cr0_am", 1);
  const cr0_nw = m.output("cr0_nw", 1);
  const cr0_cd = m.output("cr0_cd", 1);
  const cr0_pg = m.output("cr0_pg", 1);
  const cr2 = m.output("cr2", 32);
  const cr3 = m.output("cr3", 32);
  const cflag = m.output("cflag", 1);
  const pflag = m.output("pflag", 1);
  const aflag = m.output("aflag", 1);
  const zflag = m.output("zflag", 1);
  const sflag = m.output("sflag", 1);
  const oflag = m.output("oflag", 1);
  const tflag = m.output("tflag", 1);
  const iflag = m.output("iflag", 1);
  const dflag = m.output("dflag", 1);
  const iopl = m.output("iopl", 2);
  const ntflag = m.output("ntflag", 1);
  const rflag = m.output("rflag", 1);
  const vmflag = m.output("vmflag", 1);
  const acflag = m.output("acflag", 1);
  const idflag = m.output("idflag", 1);
  const gdtr_base = m.output("gdtr_base", 32);
  const gdtr_limit = m.output("gdtr_limit", 16);
  const idtr_base = m.output("idtr_base", 32);
  const idtr_limit = m.output("idtr_limit", 16);
  const dr0 = m.output("dr0", 32);
  const dr1 = m.output("dr1", 32);
  const dr2 = m.output("dr2", 32);
  const dr3 = m.output("dr3", 32);
  const dr6_breakpoints = m.output("dr6_breakpoints", 4);
  const dr6_b12 = m.output("dr6_b12", 1);
  const dr6_bd = m.output("dr6_bd", 1);
  const dr6_bs = m.output("dr6_bs", 1);
  const dr6_bt = m.output("dr6_bt", 1);
  const dr7 = m.output("dr7", 32);
  const es = m.output("es", 16);
  const ds = m.output("ds", 16);
  const ss = m.output("ss", 16);
  const fs = m.output("fs", 16);
  const gs = m.output("gs", 16);
  const cs = m.output("cs", 16);
  const ldtr = m.output("ldtr", 16);
  const tr = m.output("tr", 16);
  const es_cache = m.output("es_cache", 64);
  const ds_cache = m.output("ds_cache", 64);
  const ss_cache = m.output("ss_cache", 64);
  const fs_cache = m.output("fs_cache", 64);
  const gs_cache = m.output("gs_cache", 64);
  const cs_cache = m.output("cs_cache", 64);
  const ldtr_cache = m.output("ldtr_cache", 64);
  const tr_cache = m.output("tr_cache", 64);
  const es_cache_valid = m.output("es_cache_valid", 1);
  const ds_cache_valid = m.output("ds_cache_valid", 1);
  const ss_cache_valid = m.output("ss_cache_valid", 1);
  const fs_cache_valid = m.output("fs_cache_valid", 1);
  const gs_cache_valid = m.output("gs_cache_valid", 1);
  const cs_cache_valid = m.output("cs_cache_valid", 1);
  const ldtr_cache_valid = m.output("ldtr_cache_valid", 1);
  const tr_cache_valid = m.output("tr_cache_valid", 1);
  const es_rpl = m.output("es_rpl", 2);
  const ds_rpl = m.output("ds_rpl", 2);
  const ss_rpl = m.output("ss_rpl", 2);
  const fs_rpl = m.output("fs_rpl", 2);
  const gs_rpl = m.output("gs_rpl", 2);
  const cs_rpl = m.output("cs_rpl", 2);
  const ldtr_rpl = m.output("ldtr_rpl", 2);
  const tr_rpl = m.output("tr_rpl", 2);

  const w_index = m.wire("w_index", 3);
  const w_write_regrm = m.wire("w_write_regrm", 1);
  const w_operand_32bit = m.wire("w_operand_32bit", 1);
  const w_operand_16bit = m.wire("w_operand_16bit", 1);
  const eax_value = m.wire("eax_value", 32);
  const ebx_value = m.wire("ebx_value", 32);
  const ecx_value = m.wire("ecx_value", 32);
  const edx_value = m.wire("edx_value", 32);
  const ebp_value = m.wire("ebp_value", 32);
  const esp_value = m.wire("esp_value", 32);
  const esi_value = m.wire("esi_value", 32);
  const edi_value = m.wire("edi_value", 32);
  const w_seg_cache = m.wire("w_seg_cache", 64);
  const wr_seg_index = m.wire("wr_seg_index", 3);
  const ds_invalidate = m.wire("ds_invalidate", 1);
  const es_invalidate = m.wire("es_invalidate", 1);
  const fs_invalidate = m.wire("fs_invalidate", 1);
  const gs_invalidate = m.wire("gs_invalidate", 1);
  const _unused_ok = m.wire("_unused_ok", 1);

  m.at(source, 308, () => cpl.connect(cs_rpl));
  m.at(source, 310, () => protected_mode.connect(cr0_pe.and(vmflag.not())));
  m.at(source, 311, () => v8086_mode.connect(cr0_pe.and(vmflag)));
  m.at(source, 312, () => real_mode.connect(cr0_pe.not()));
  const debug_len0_part = dr7.bits(19, 18);
  const debug_len0_part_1 = m.mux(debug_len0_part.eq(m.lit(2, 2)), m.lit(0, 3), m.lit(4, 3));
  const debug_len0_part_2 = m.mux(debug_len0_part.eq(m.lit(1, 2)), m.lit(6, 3), debug_len0_part_1);
  m.at(source, 314, () => debug_len0.connect(m.mux(debug_len0_part.eq(m.lit(0, 2)), m.lit(7, 3), debug_len0_part_2)));
  const debug_len1_part = dr7.bits(23, 22);
  const debug_len1_part_1 = m.mux(debug_len1_part.eq(m.lit(2, 2)), m.lit(0, 3), m.lit(4, 3));
  const debug_len1_part_2 = m.mux(debug_len1_part.eq(m.lit(1, 2)), m.lit(6, 3), debug_len1_part_1);
  m.at(source, 319, () => debug_len1.connect(m.mux(debug_len1_part.eq(m.lit(0, 2)), m.lit(7, 3), debug_len1_part_2)));
  const debug_len2_part = dr7.bits(27, 26);
  const debug_len2_part_1 = m.mux(debug_len2_part.eq(m.lit(2, 2)), m.lit(0, 3), m.lit(4, 3));
  const debug_len2_part_2 = m.mux(debug_len2_part.eq(m.lit(1, 2)), m.lit(6, 3), debug_len2_part_1);
  m.at(source, 324, () => debug_len2.connect(m.mux(debug_len2_part.eq(m.lit(0, 2)), m.lit(7, 3), debug_len2_part_2)));
  const debug_len3_part = dr7.bits(31, 30);
  const debug_len3_part_1 = m.mux(debug_len3_part.eq(m.lit(2, 2)), m.lit(0, 3), m.lit(4, 3));
  const debug_len3_part_2 = m.mux(debug_len3_part.eq(m.lit(1, 2)), m.lit(6, 3), debug_len3_part_1);
  m.at(source, 329, () => debug_len3.connect(m.mux(debug_len3_part.eq(m.lit(0, 2)), m.lit(7, 3), debug_len3_part_2)));
  m.at(source, 335, () => io_allow_check_needed.connect(cr0_pe.and(vmflag.or(cpl.gt(iopl)))));
  const w_index_part = m.mux(wr_dst_is_implicit_reg, wr_decoder.bits(2, 0), m.lit(0, 3));
  m.at(source, 353, () => w_index.connect(m.mux(wr_dst_is_rm, wr_modregrm_rm, m.mux(wr_dst_is_reg, wr_modregrm_reg, w_index_part))));
  const w_write_regrm_part = write_regrm.and(wr_dst_is_rm.or(wr_dst_is_reg).or(wr_dst_is_implicit_reg));
  m.at(source, 358, () => w_write_regrm.connect(write_eax.or(w_write_regrm_part)));
  m.at(source, 360, () => w_operand_32bit.connect(m.mux(wr_regrm_word, m.lit(0, 1), m.mux(wr_regrm_dword, m.lit(1, 1), wr_operand_32bit))));
  m.at(source, 364, () => w_operand_16bit.connect(w_operand_32bit.not()));
  const eax_value_part = w_index.eq(m.lit(0, 3));
  const eax_value_part_1 = result.bits(15, 0);
  const eax_value_part_2 = eax.bits(31, 16);
  const eax_value_part_3 = m.mux(w_operand_16bit.and(eax_value_part), m.cat(eax_value_part_2, eax_value_part_1), m.mux(w_operand_32bit.and(eax_value_part), result, eax_to_reg));
  const eax_value_part_4 = result.bits(7, 0);
  const eax_value_part_5 = w_index.eq(m.lit(4, 3));
  const eax_value_part_6 = m.mux(wr_is_8bit.and(eax_value_part_5), m.cat(eax_value_part_2, eax_value_part_4, eax.bits(7, 0)), eax_value_part_3);
  m.at(source, 367, () => eax_value.connect(m.mux(wr_is_8bit.and(eax_value_part), m.cat(eax.bits(31, 8), eax_value_part_4), eax_value_part_6)));
  const ebx_value_part = w_index.eq(m.lit(3, 3));
  const ebx_value_part_1 = ebx.bits(31, 16);
  const ebx_value_part_2 = m.mux(w_operand_16bit.and(ebx_value_part), m.cat(ebx_value_part_1, eax_value_part_1), m.mux(w_operand_32bit.and(ebx_value_part), result, ebx_to_reg));
  const ebx_value_part_3 = w_index.eq(m.lit(7, 3));
  const ebx_value_part_4 = m.mux(wr_is_8bit.and(ebx_value_part_3), m.cat(ebx_value_part_1, eax_value_part_4, ebx.bits(7, 0)), ebx_value_part_2);
  m.at(source, 374, () => ebx_value.connect(m.mux(wr_is_8bit.and(ebx_value_part), m.cat(ebx.bits(31, 8), eax_value_part_4), ebx_value_part_4)));
  const ecx_value_part = w_index.eq(m.lit(1, 3));
  const ecx_value_part_1 = ecx.bits(31, 16);
  const ecx_value_part_2 = m.mux(w_operand_16bit.and(ecx_value_part), m.cat(ecx_value_part_1, eax_value_part_1), m.mux(w_operand_32bit.and(ecx_value_part), result, ecx_to_reg));
  const ecx_value_part_3 = w_index.eq(m.lit(5, 3));
  const ecx_value_part_4 = m.mux(wr_is_8bit.and(ecx_value_part_3), m.cat(ecx_value_part_1, eax_value_part_4, ecx.bits(7, 0)), ecx_value_part_2);
  m.at(source, 380, () => ecx_value.connect(m.mux(wr_is_8bit.and(ecx_value_part), m.cat(ecx.bits(31, 8), eax_value_part_4), ecx_value_part_4)));
  const edx_value_part = w_index.eq(m.lit(2, 3));
  const edx_value_part_1 = edx.bits(31, 16);
  const edx_value_part_2 = m.mux(w_operand_16bit.and(edx_value_part), m.cat(edx_value_part_1, eax_value_part_1), m.mux(w_operand_32bit.and(edx_value_part), result, edx_to_reg));
  const edx_value_part_3 = w_index.eq(m.lit(6, 3));
  const edx_value_part_4 = m.mux(wr_is_8bit.and(edx_value_part_3), m.cat(edx_value_part_1, eax_value_part_4, edx.bits(7, 0)), edx_value_part_2);
  m.at(source, 386, () => edx_value.connect(m.mux(wr_is_8bit.and(edx_value_part), m.cat(edx.bits(31, 8), eax_value_part_4), edx_value_part_4)));
  const esi_value_part = wr_is_8bit.not();
  const esi_value_part_1 = esi_value_part.and(w_operand_32bit);
  const esi_value_part_2 = m.mux(esi_value_part_1.and(edx_value_part_3), result, esi_to_reg);
  const esi_value_part_3 = esi_value_part.and(w_operand_16bit);
  m.at(source, 392, () => esi_value.connect(m.mux(esi_value_part_3.and(edx_value_part_3), m.cat(esi.bits(31, 16), eax_value_part_1), esi_value_part_2)));
  const edi_value_part = m.mux(esi_value_part_1.and(ebx_value_part_3), result, edi_to_reg);
  m.at(source, 396, () => edi_value.connect(m.mux(esi_value_part_3.and(ebx_value_part_3), m.cat(edi.bits(31, 16), eax_value_part_1), edi_value_part)));
  const ebp_value_part = m.mux(esi_value_part_1.and(ecx_value_part_3), result, ebp_to_reg);
  m.at(source, 400, () => ebp_value.connect(m.mux(esi_value_part_3.and(ecx_value_part_3), m.cat(ebp.bits(31, 16), eax_value_part_1), ebp_value_part)));
  const esp_value_part = m.mux(esi_value_part_1.and(eax_value_part_5), result, esp_to_reg);
  m.at(source, 404, () => esp_value.connect(m.mux(esi_value_part_3.and(eax_value_part_5), m.cat(esp_to_reg.bits(31, 16), eax_value_part_1), esp_value_part)));
  m.at(source, 510, () => wr_seg_index.connect(glob_param_1.bits(18, 16)));
  const w_seg_cache_part = m.mux(write_system_busy_tss, glob_descriptor.or(m.lit(0x20000000000, 64)), glob_descriptor);
  m.at(source, 512, () => w_seg_cache.connect(m.mux(write_system_touch, glob_descriptor.or(m.lit(0x10000000000, 64)), w_seg_cache_part)));
  const ds_invalidate_part = ds_cache.bits(43);
  const ds_invalidate_part_1 = ds_cache_valid.eq(m.lit(0, 1)).or(ds_cache.bits(44).eq(m.lit(0, 1)));
  const ds_invalidate_part_2 = ds_invalidate_part_1.or(ds_invalidate_part.not()).or(ds_invalidate_part.and(ds_cache.bits(42).not()));
  m.at(source, 516, () => ds_invalidate.connect(wr_validate_seg_regs.and(ds_cache.bits(46, 45).lt(cpl)).and(ds_invalidate_part_2)));
  const es_invalidate_part = es_cache.bits(43);
  const es_invalidate_part_1 = es_cache_valid.eq(m.lit(0, 1)).or(es_cache.bits(44).eq(m.lit(0, 1)));
  const es_invalidate_part_2 = es_invalidate_part_1.or(es_invalidate_part.not()).or(es_invalidate_part.and(es_cache.bits(42).not()));
  m.at(source, 517, () => es_invalidate.connect(wr_validate_seg_regs.and(es_cache.bits(46, 45).lt(cpl)).and(es_invalidate_part_2)));
  const fs_invalidate_part = fs_cache.bits(43);
  const fs_invalidate_part_1 = fs_cache_valid.eq(m.lit(0, 1)).or(fs_cache.bits(44).eq(m.lit(0, 1)));
  const fs_invalidate_part_2 = fs_invalidate_part_1.or(fs_invalidate_part.not()).or(fs_invalidate_part.and(fs_cache.bits(42).not()));
  m.at(source, 518, () => fs_invalidate.connect(wr_validate_seg_regs.and(fs_cache.bits(46, 45).lt(cpl)).and(fs_invalidate_part_2)));
  const gs_invalidate_part = gs_cache.bits(43);
  const gs_invalidate_part_1 = gs_cache_valid.eq(m.lit(0, 1)).or(gs_cache.bits(44).eq(m.lit(0, 1)));
  const gs_invalidate_part_2 = gs_invalidate_part_1.or(gs_invalidate_part.not()).or(gs_invalidate_part.and(gs_cache.bits(42).not()));
  m.at(source, 519, () => gs_invalidate.connect(wr_validate_seg_regs.and(gs_cache.bits(46, 45).lt(cpl)).and(gs_invalidate_part_2)));
  const _unused_ok_part = m.cat(
    m.lit(0, 1), glob_param_1.bits(31, 19), glob_param_1.bits(15, 0),
    wr_decoder.bits(15, 3), m.lit(0, 1)
  );
  m.at(source, 571, () => _unused_ok.connect(_unused_ok_part.andR()));

  const clk_clock = clk.asClock();
  const eax_reg = m.reg("eax_reg", 32, { clock: clk_clock });
  m.dontTouch(eax_reg);
  eax.connect(eax_reg);
  const eax_part = rst_n.eq(m.lit(0, 1));
  m.at(source, 412, () => eax_reg.connect(m.mux(eax_part, m.lit(0, 32), m.mux(w_write_regrm, eax_value, eax_to_reg))));

  const clk_clock_1 = clk.asClock();
  const ebx_reg = m.reg("ebx_reg", 32, { clock: clk_clock_1 });
  m.dontTouch(ebx_reg);
  ebx.connect(ebx_reg);
  m.at(source, 413, () => ebx_reg.connect(m.mux(eax_part, m.lit(0, 32), m.mux(w_write_regrm, ebx_value, ebx_to_reg))));

  const clk_clock_2 = clk.asClock();
  const ecx_reg = m.reg("ecx_reg", 32, { clock: clk_clock_2 });
  m.dontTouch(ecx_reg);
  ecx.connect(ecx_reg);
  m.at(source, 414, () => ecx_reg.connect(m.mux(eax_part, m.lit(0, 32), m.mux(w_write_regrm, ecx_value, ecx_to_reg))));

  const clk_clock_3 = clk.asClock();
  const edx_reg = m.reg("edx_reg", 32, { clock: clk_clock_3 });
  m.dontTouch(edx_reg);
  edx.connect(edx_reg);
  m.at(source, 415, () => edx_reg.connect(m.mux(eax_part, m.lit(0x45b, 32), m.mux(w_write_regrm, edx_value, edx_to_reg))));

  const clk_clock_4 = clk.asClock();
  const esi_reg = m.reg("esi_reg", 32, { clock: clk_clock_4 });
  m.dontTouch(esi_reg);
  esi.connect(esi_reg);
  m.at(source, 416, () => esi_reg.connect(m.mux(eax_part, m.lit(0, 32), m.mux(w_write_regrm, esi_value, esi_to_reg))));

  const clk_clock_5 = clk.asClock();
  const edi_reg = m.reg("edi_reg", 32, { clock: clk_clock_5 });
  m.dontTouch(edi_reg);
  edi.connect(edi_reg);
  m.at(source, 417, () => edi_reg.connect(m.mux(eax_part, m.lit(0, 32), m.mux(w_write_regrm, edi_value, edi_to_reg))));

  const clk_clock_6 = clk.asClock();
  const ebp_reg = m.reg("ebp_reg", 32, { clock: clk_clock_6 });
  m.dontTouch(ebp_reg);
  ebp.connect(ebp_reg);
  m.at(source, 418, () => ebp_reg.connect(m.mux(eax_part, m.lit(0, 32), m.mux(w_write_regrm, ebp_value, ebp_to_reg))));

  const clk_clock_7 = clk.asClock();
  const esp_reg = m.reg("esp_reg", 32, { clock: clk_clock_7 });
  m.dontTouch(esp_reg);
  esp.connect(esp_reg);
  const esp_part = m.mux(w_write_regrm, esp_value, m.mux(exc_restore_esp, wr_esp_prev, esp_to_reg));
  m.at(source, 419, () => esp_reg.connect(m.mux(eax_part, m.lit(0, 32), esp_part)));

  const clk_clock_8 = clk.asClock();
  const cr0_pe_reg = m.reg("cr0_pe_reg", 1, { clock: clk_clock_8 });
  m.dontTouch(cr0_pe_reg);
  cr0_pe.connect(cr0_pe_reg);
  m.at(source, 423, () => cr0_pe_reg.connect(m.mux(eax_part, m.lit(0, 1), cr0_pe_to_reg)));

  const clk_clock_9 = clk.asClock();
  const cr0_mp_reg = m.reg("cr0_mp_reg", 1, { clock: clk_clock_9 });
  m.dontTouch(cr0_mp_reg);
  cr0_mp.connect(cr0_mp_reg);
  m.at(source, 424, () => cr0_mp_reg.connect(m.mux(eax_part, m.lit(0, 1), cr0_mp_to_reg)));

  const clk_clock_10 = clk.asClock();
  const cr0_em_reg = m.reg("cr0_em_reg", 1, { clock: clk_clock_10 });
  m.dontTouch(cr0_em_reg);
  cr0_em.connect(cr0_em_reg);
  m.at(source, 425, () => cr0_em_reg.connect(m.mux(eax_part, m.lit(0, 1), cr0_em_to_reg)));

  const clk_clock_11 = clk.asClock();
  const cr0_ts_reg = m.reg("cr0_ts_reg", 1, { clock: clk_clock_11 });
  m.dontTouch(cr0_ts_reg);
  cr0_ts.connect(cr0_ts_reg);
  m.at(source, 426, () => cr0_ts_reg.connect(m.mux(eax_part, m.lit(0, 1), cr0_ts_to_reg)));

  const clk_clock_12 = clk.asClock();
  const cr0_ne_reg = m.reg("cr0_ne_reg", 1, { clock: clk_clock_12 });
  m.dontTouch(cr0_ne_reg);
  cr0_ne.connect(cr0_ne_reg);
  m.at(source, 427, () => cr0_ne_reg.connect(m.mux(eax_part, m.lit(0, 1), cr0_ne_to_reg)));

  const clk_clock_13 = clk.asClock();
  const cr0_wp_reg = m.reg("cr0_wp_reg", 1, { clock: clk_clock_13 });
  m.dontTouch(cr0_wp_reg);
  cr0_wp.connect(cr0_wp_reg);
  m.at(source, 428, () => cr0_wp_reg.connect(m.mux(eax_part, m.lit(0, 1), cr0_wp_to_reg)));

  const clk_clock_14 = clk.asClock();
  const cr0_am_reg = m.reg("cr0_am_reg", 1, { clock: clk_clock_14 });
  m.dontTouch(cr0_am_reg);
  cr0_am.connect(cr0_am_reg);
  m.at(source, 429, () => cr0_am_reg.connect(m.mux(eax_part, m.lit(0, 1), cr0_am_to_reg)));

  const clk_clock_15 = clk.asClock();
  const cr0_nw_reg = m.reg("cr0_nw_reg", 1, { clock: clk_clock_15 });
  m.dontTouch(cr0_nw_reg);
  cr0_nw.connect(cr0_nw_reg);
  m.at(source, 430, () => cr0_nw_reg.connect(m.mux(eax_part, m.lit(1, 1), cr0_nw_to_reg)));

  const clk_clock_16 = clk.asClock();
  const cr0_cd_reg = m.reg("cr0_cd_reg", 1, { clock: clk_clock_16 });
  m.dontTouch(cr0_cd_reg);
  cr0_cd.connect(cr0_cd_reg);
  m.at(source, 431, () => cr0_cd_reg.connect(m.mux(eax_part, m.lit(1, 1), cr0_cd_to_reg)));

  const clk_clock_17 = clk.asClock();
  const cr0_pg_reg = m.reg("cr0_pg_reg", 1, { clock: clk_clock_17 });
  m.dontTouch(cr0_pg_reg);
  cr0_pg.connect(cr0_pg_reg);
  m.at(source, 432, () => cr0_pg_reg.connect(m.mux(eax_part, m.lit(0, 1), cr0_pg_to_reg)));

  const clk_clock_18 = clk.asClock();
  const cr3_reg = m.reg("cr3_reg", 32, { clock: clk_clock_18 });
  m.dontTouch(cr3_reg);
  cr3.connect(cr3_reg);
  m.at(source, 434, () => cr3_reg.connect(m.mux(eax_part, m.lit(0, 32), cr3_to_reg)));

  const clk_clock_19 = clk.asClock();
  const cr2_reg = m.reg("cr2_reg", 32, { clock: clk_clock_19 });
  m.dontTouch(cr2_reg);
  cr2.connect(cr2_reg);
  const cr2_part = m.mux(exc_pf_read, tlb_read_pf_cr2, m.mux(exc_pf_code, tlb_code_pf_cr2, cr2_to_reg));
  const cr2_part_1 = m.mux(exc_pf_write, tlb_write_pf_cr2, m.mux(exc_pf_check, tlb_check_pf_cr2, cr2_part));
  m.at(source, 436, () => cr2_reg.connect(m.mux(eax_part, m.lit(0, 32), cr2_part_1)));

  const clk_clock_20 = clk.asClock();
  const cflag_reg = m.reg("cflag_reg", 1, { clock: clk_clock_20 });
  m.dontTouch(cflag_reg);
  cflag.connect(cflag_reg);
  m.at(source, 447, () => cflag_reg.connect(m.mux(eax_part, m.lit(0, 1), cflag_to_reg)));

  const clk_clock_21 = clk.asClock();
  const pflag_reg = m.reg("pflag_reg", 1, { clock: clk_clock_21 });
  m.dontTouch(pflag_reg);
  pflag.connect(pflag_reg);
  m.at(source, 448, () => pflag_reg.connect(m.mux(eax_part, m.lit(0, 1), pflag_to_reg)));

  const clk_clock_22 = clk.asClock();
  const aflag_reg = m.reg("aflag_reg", 1, { clock: clk_clock_22 });
  m.dontTouch(aflag_reg);
  aflag.connect(aflag_reg);
  m.at(source, 449, () => aflag_reg.connect(m.mux(eax_part, m.lit(0, 1), aflag_to_reg)));

  const clk_clock_23 = clk.asClock();
  const zflag_reg = m.reg("zflag_reg", 1, { clock: clk_clock_23 });
  m.dontTouch(zflag_reg);
  zflag.connect(zflag_reg);
  m.at(source, 450, () => zflag_reg.connect(m.mux(eax_part, m.lit(0, 1), zflag_to_reg)));

  const clk_clock_24 = clk.asClock();
  const sflag_reg = m.reg("sflag_reg", 1, { clock: clk_clock_24 });
  m.dontTouch(sflag_reg);
  sflag.connect(sflag_reg);
  m.at(source, 451, () => sflag_reg.connect(m.mux(eax_part, m.lit(0, 1), sflag_to_reg)));

  const clk_clock_25 = clk.asClock();
  const oflag_reg = m.reg("oflag_reg", 1, { clock: clk_clock_25 });
  m.dontTouch(oflag_reg);
  oflag.connect(oflag_reg);
  m.at(source, 452, () => oflag_reg.connect(m.mux(eax_part, m.lit(0, 1), oflag_to_reg)));

  const clk_clock_26 = clk.asClock();
  const tflag_reg = m.reg("tflag_reg", 1, { clock: clk_clock_26 });
  m.dontTouch(tflag_reg);
  tflag.connect(tflag_reg);
  m.at(source, 453, () => tflag_reg.connect(m.mux(eax_part, m.lit(0, 1), tflag_to_reg)));

  const clk_clock_27 = clk.asClock();
  const iflag_reg = m.reg("iflag_reg", 1, { clock: clk_clock_27 });
  m.dontTouch(iflag_reg);
  iflag.connect(iflag_reg);
  m.at(source, 454, () => iflag_reg.connect(m.mux(eax_part, m.lit(0, 1), iflag_to_reg)));

  const clk_clock_28 = clk.asClock();
  const dflag_reg = m.reg("dflag_reg", 1, { clock: clk_clock_28 });
  m.dontTouch(dflag_reg);
  dflag.connect(dflag_reg);
  m.at(source, 455, () => dflag_reg.connect(m.mux(eax_part, m.lit(0, 1), dflag_to_reg)));

  const clk_clock_29 = clk.asClock();
  const iopl_reg = m.reg("iopl_reg", 2, { clock: clk_clock_29 });
  m.dontTouch(iopl_reg);
  iopl.connect(iopl_reg);
  m.at(source, 456, () => iopl_reg.connect(m.mux(eax_part, m.lit(0, 2), iopl_to_reg)));

  const clk_clock_30 = clk.asClock();
  const ntflag_reg = m.reg("ntflag_reg", 1, { clock: clk_clock_30 });
  m.dontTouch(ntflag_reg);
  ntflag.connect(ntflag_reg);
  m.at(source, 457, () => ntflag_reg.connect(m.mux(eax_part, m.lit(0, 1), ntflag_to_reg)));

  const clk_clock_31 = clk.asClock();
  const vmflag_reg = m.reg("vmflag_reg", 1, { clock: clk_clock_31 });
  m.dontTouch(vmflag_reg);
  vmflag.connect(vmflag_reg);
  m.at(source, 458, () => vmflag_reg.connect(m.mux(eax_part, m.lit(0, 1), vmflag_to_reg)));

  const clk_clock_32 = clk.asClock();
  const acflag_reg = m.reg("acflag_reg", 1, { clock: clk_clock_32 });
  m.dontTouch(acflag_reg);
  acflag.connect(acflag_reg);
  m.at(source, 459, () => acflag_reg.connect(m.mux(eax_part, m.lit(0, 1), acflag_to_reg)));

  const clk_clock_33 = clk.asClock();
  const idflag_reg = m.reg("idflag_reg", 1, { clock: clk_clock_33 });
  m.dontTouch(idflag_reg);
  idflag.connect(idflag_reg);
  m.at(source, 460, () => idflag_reg.connect(m.mux(eax_part, m.lit(0, 1), idflag_to_reg)));

  const clk_clock_34 = clk.asClock();
  const rflag_reg = m.reg("rflag_reg", 1, { clock: clk_clock_34 });
  m.dontTouch(rflag_reg);
  rflag.connect(rflag_reg);
  const rflag_part = m.mux(wr_clear_rflag, m.lit(0, 1), m.mux(exc_set_rflag, m.lit(1, 1), rflag_to_reg));
  m.at(source, 462, () => rflag_reg.connect(m.mux(eax_part, m.lit(0, 1), rflag_part)));

  const clk_clock_35 = clk.asClock();
  const gdtr_base_reg = m.reg("gdtr_base_reg", 32, { clock: clk_clock_35 });
  m.dontTouch(gdtr_base_reg);
  gdtr_base.connect(gdtr_base_reg);
  m.at(source, 471, () => gdtr_base_reg.connect(m.mux(eax_part, m.lit(0, 32), gdtr_base_to_reg)));

  const clk_clock_36 = clk.asClock();
  const gdtr_limit_reg = m.reg("gdtr_limit_reg", 16, { clock: clk_clock_36 });
  m.dontTouch(gdtr_limit_reg);
  gdtr_limit.connect(gdtr_limit_reg);
  m.at(source, 472, () => gdtr_limit_reg.connect(m.mux(eax_part, m.lit(0xffff, 16), gdtr_limit_to_reg)));

  const clk_clock_37 = clk.asClock();
  const idtr_base_reg = m.reg("idtr_base_reg", 32, { clock: clk_clock_37 });
  m.dontTouch(idtr_base_reg);
  idtr_base.connect(idtr_base_reg);
  m.at(source, 474, () => idtr_base_reg.connect(m.mux(eax_part, m.lit(0, 32), idtr_base_to_reg)));

  const clk_clock_38 = clk.asClock();
  const idtr_limit_reg = m.reg("idtr_limit_reg", 16, { clock: clk_clock_38 });
  m.dontTouch(idtr_limit_reg);
  idtr_limit.connect(idtr_limit_reg);
  m.at(source, 475, () => idtr_limit_reg.connect(m.mux(eax_part, m.lit(0xffff, 16), idtr_limit_to_reg)));

  const clk_clock_39 = clk.asClock();
  const dr0_reg = m.reg("dr0_reg", 32, { clock: clk_clock_39 });
  m.dontTouch(dr0_reg);
  dr0.connect(dr0_reg);
  m.at(source, 482, () => dr0_reg.connect(m.mux(eax_part, m.lit(0, 32), dr0_to_reg)));

  const clk_clock_40 = clk.asClock();
  const dr1_reg = m.reg("dr1_reg", 32, { clock: clk_clock_40 });
  m.dontTouch(dr1_reg);
  dr1.connect(dr1_reg);
  m.at(source, 483, () => dr1_reg.connect(m.mux(eax_part, m.lit(0, 32), dr1_to_reg)));

  const clk_clock_41 = clk.asClock();
  const dr2_reg = m.reg("dr2_reg", 32, { clock: clk_clock_41 });
  m.dontTouch(dr2_reg);
  dr2.connect(dr2_reg);
  m.at(source, 484, () => dr2_reg.connect(m.mux(eax_part, m.lit(0, 32), dr2_to_reg)));

  const clk_clock_42 = clk.asClock();
  const dr3_reg = m.reg("dr3_reg", 32, { clock: clk_clock_42 });
  m.dontTouch(dr3_reg);
  dr3.connect(dr3_reg);
  m.at(source, 485, () => dr3_reg.connect(m.mux(eax_part, m.lit(0, 32), dr3_to_reg)));

  const clk_clock_43 = clk.asClock();
  const dr6_breakpoints_reg = m.reg("dr6_breakpoints_reg", 4, { clock: clk_clock_43 });
  m.dontTouch(dr6_breakpoints_reg);
  dr6_breakpoints.connect(dr6_breakpoints_reg);
  const dr6_breakpoints_part = m.mux(exc_debug_start, wr_debug_read_reg.or(wr_debug_write_reg).or(wr_debug_code_reg), dr6_breakpoints_to_reg);
  m.at(source, 487, () => dr6_breakpoints_reg.connect(m.mux(eax_part, m.lit(0, 4), dr6_breakpoints_part)));

  const clk_clock_44 = clk.asClock();
  const dr6_b12_reg = m.reg("dr6_b12_reg", 1, { clock: clk_clock_44 });
  m.dontTouch(dr6_b12_reg);
  dr6_b12.connect(dr6_b12_reg);
  m.at(source, 493, () => dr6_b12_reg.connect(m.mux(eax_part, m.lit(1, 1), m.mux(exc_debug_start, m.lit(0, 1), dr6_b12_to_reg))));

  const clk_clock_45 = clk.asClock();
  const dr6_bd_reg = m.reg("dr6_bd_reg", 1, { clock: clk_clock_45 });
  m.dontTouch(dr6_bd_reg);
  dr6_bd.connect(dr6_bd_reg);
  m.at(source, 494, () => dr6_bd_reg.connect(m.mux(eax_part, m.lit(0, 1), m.mux(dr6_bd_set, m.lit(1, 1), dr6_bd_to_reg))));

  const clk_clock_46 = clk.asClock();
  const dr6_bs_reg = m.reg("dr6_bs_reg", 1, { clock: clk_clock_46 });
  m.dontTouch(dr6_bs_reg);
  dr6_bs.connect(dr6_bs_reg);
  m.at(source, 495, () => dr6_bs_reg.connect(m.mux(eax_part, m.lit(0, 1), m.mux(exc_debug_start, wr_debug_step_reg, dr6_bs_to_reg))));

  const clk_clock_47 = clk.asClock();
  const dr6_bt_reg = m.reg("dr6_bt_reg", 1, { clock: clk_clock_47 });
  m.dontTouch(dr6_bt_reg);
  dr6_bt.connect(dr6_bt_reg);
  m.at(source, 496, () => dr6_bt_reg.connect(m.mux(eax_part, m.lit(0, 1), m.mux(exc_debug_start, wr_debug_task_reg, dr6_bt_to_reg))));

  const clk_clock_48 = clk.asClock();
  const dr7_reg = m.reg("dr7_reg", 32, { clock: clk_clock_48 });
  m.dontTouch(dr7_reg);
  dr7.connect(dr7_reg);
  const dr7_part = m.mux(exc_debug_start, m.cat(dr7.bits(31, 14), m.lit(0, 1), dr7.bits(12, 0)), dr7_to_reg);
  m.at(source, 497, () => dr7_reg.connect(m.mux(eax_part, m.lit(0x400, 32), dr7_part)));

  const clk_clock_49 = clk.asClock();
  const es_reg = m.reg("es_reg", 16, { clock: clk_clock_49 });
  m.dontTouch(es_reg);
  es.connect(es_reg);
  const es_part = wr_seg_index.eq(m.lit(0, 3));
  const es_part_1 = write_seg_sel.and(es_part);
  const es_part_2 = m.mux(es_invalidate, m.lit(0, 16), m.mux(es_part_1, wr_seg_sel, es_to_reg));
  m.at(source, 521, () => es_reg.connect(m.mux(eax_part, m.lit(0, 16), es_part_2)));

  const clk_clock_50 = clk.asClock();
  const ds_reg = m.reg("ds_reg", 16, { clock: clk_clock_50 });
  m.dontTouch(ds_reg);
  ds.connect(ds_reg);
  const ds_part = wr_seg_index.eq(m.lit(3, 3));
  const ds_part_1 = write_seg_sel.and(ds_part);
  const ds_part_2 = m.mux(ds_invalidate, m.lit(0, 16), m.mux(ds_part_1, wr_seg_sel, ds_to_reg));
  m.at(source, 522, () => ds_reg.connect(m.mux(eax_part, m.lit(0, 16), ds_part_2)));

  const clk_clock_51 = clk.asClock();
  const ss_reg = m.reg("ss_reg", 16, { clock: clk_clock_51 });
  m.dontTouch(ss_reg);
  ss.connect(ss_reg);
  const ss_part = wr_seg_index.eq(m.lit(2, 3));
  const ss_part_1 = write_seg_sel.and(ss_part);
  m.at(source, 523, () => ss_reg.connect(m.mux(eax_part, m.lit(0, 16), m.mux(ss_part_1, wr_seg_sel, ss_to_reg))));

  const clk_clock_52 = clk.asClock();
  const fs_reg = m.reg("fs_reg", 16, { clock: clk_clock_52 });
  m.dontTouch(fs_reg);
  fs.connect(fs_reg);
  const fs_part = wr_seg_index.eq(m.lit(4, 3));
  const fs_part_1 = write_seg_sel.and(fs_part);
  const fs_part_2 = m.mux(fs_invalidate, m.lit(0, 16), m.mux(fs_part_1, wr_seg_sel, fs_to_reg));
  m.at(source, 524, () => fs_reg.connect(m.mux(eax_part, m.lit(0, 16), fs_part_2)));

  const clk_clock_53 = clk.asClock();
  const gs_reg = m.reg("gs_reg", 16, { clock: clk_clock_53 });
  m.dontTouch(gs_reg);
  gs.connect(gs_reg);
  const gs_part = wr_seg_index.eq(m.lit(5, 3));
  const gs_part_1 = write_seg_sel.and(gs_part);
  const gs_part_2 = m.mux(gs_invalidate, m.lit(0, 16), m.mux(gs_part_1, wr_seg_sel, gs_to_reg));
  m.at(source, 525, () => gs_reg.connect(m.mux(eax_part, m.lit(0, 16), gs_part_2)));

  const clk_clock_54 = clk.asClock();
  const cs_reg = m.reg("cs_reg", 16, { clock: clk_clock_54 });
  m.dontTouch(cs_reg);
  cs.connect(cs_reg);
  const cs_part = wr_seg_index.eq(m.lit(1, 3));
  const cs_part_1 = write_seg_sel.and(cs_part);
  m.at(source, 526, () => cs_reg.connect(m.mux(eax_part, m.lit(0xf000, 16), m.mux(cs_part_1, wr_seg_sel, cs_to_reg))));

  const clk_clock_55 = clk.asClock();
  const ldtr_reg = m.reg("ldtr_reg", 16, { clock: clk_clock_55 });
  m.dontTouch(ldtr_reg);
  ldtr.connect(ldtr_reg);
  const ldtr_part = wr_seg_index.eq(m.lit(6, 3));
  const ldtr_part_1 = write_seg_sel.and(ldtr_part);
  m.at(source, 527, () => ldtr_reg.connect(m.mux(eax_part, m.lit(0, 16), m.mux(ldtr_part_1, wr_seg_sel, ldtr_to_reg))));

  const clk_clock_56 = clk.asClock();
  const tr_reg = m.reg("tr_reg", 16, { clock: clk_clock_56 });
  m.dontTouch(tr_reg);
  tr.connect(tr_reg);
  const tr_part = wr_seg_index.eq(m.lit(7, 3));
  const tr_part_1 = write_seg_sel.and(tr_part);
  m.at(source, 528, () => tr_reg.connect(m.mux(eax_part, m.lit(0, 16), m.mux(tr_part_1, wr_seg_sel, tr_to_reg))));

  const clk_clock_57 = clk.asClock();
  const es_rpl_reg = m.reg("es_rpl_reg", 2, { clock: clk_clock_57 });
  m.dontTouch(es_rpl_reg);
  es_rpl.connect(es_rpl_reg);
  const es_rpl_part = write_seg_rpl.and(es_part);
  m.at(source, 530, () => es_rpl_reg.connect(m.mux(eax_part, m.lit(0, 2), m.mux(es_rpl_part, wr_seg_rpl, es_rpl_to_reg))));

  const clk_clock_58 = clk.asClock();
  const ds_rpl_reg = m.reg("ds_rpl_reg", 2, { clock: clk_clock_58 });
  m.dontTouch(ds_rpl_reg);
  ds_rpl.connect(ds_rpl_reg);
  const ds_rpl_part = write_seg_rpl.and(ds_part);
  m.at(source, 531, () => ds_rpl_reg.connect(m.mux(eax_part, m.lit(0, 2), m.mux(ds_rpl_part, wr_seg_rpl, ds_rpl_to_reg))));

  const clk_clock_59 = clk.asClock();
  const ss_rpl_reg = m.reg("ss_rpl_reg", 2, { clock: clk_clock_59 });
  m.dontTouch(ss_rpl_reg);
  ss_rpl.connect(ss_rpl_reg);
  const ss_rpl_part = write_seg_rpl.and(ss_part);
  m.at(source, 532, () => ss_rpl_reg.connect(m.mux(eax_part, m.lit(0, 2), m.mux(ss_rpl_part, wr_seg_rpl, ss_rpl_to_reg))));

  const clk_clock_60 = clk.asClock();
  const fs_rpl_reg = m.reg("fs_rpl_reg", 2, { clock: clk_clock_60 });
  m.dontTouch(fs_rpl_reg);
  fs_rpl.connect(fs_rpl_reg);
  const fs_rpl_part = write_seg_rpl.and(fs_part);
  m.at(source, 533, () => fs_rpl_reg.connect(m.mux(eax_part, m.lit(0, 2), m.mux(fs_rpl_part, wr_seg_rpl, fs_rpl_to_reg))));

  const clk_clock_61 = clk.asClock();
  const gs_rpl_reg = m.reg("gs_rpl_reg", 2, { clock: clk_clock_61 });
  m.dontTouch(gs_rpl_reg);
  gs_rpl.connect(gs_rpl_reg);
  const gs_rpl_part = write_seg_rpl.and(gs_part);
  m.at(source, 534, () => gs_rpl_reg.connect(m.mux(eax_part, m.lit(0, 2), m.mux(gs_rpl_part, wr_seg_rpl, gs_rpl_to_reg))));

  const clk_clock_62 = clk.asClock();
  const cs_rpl_reg = m.reg("cs_rpl_reg", 2, { clock: clk_clock_62 });
  m.dontTouch(cs_rpl_reg);
  cs_rpl.connect(cs_rpl_reg);
  const cs_rpl_part = write_seg_rpl.and(cs_part);
  m.at(source, 535, () => cs_rpl_reg.connect(m.mux(eax_part, m.lit(0, 2), m.mux(cs_rpl_part, wr_seg_rpl, cs_rpl_to_reg))));

  const clk_clock_63 = clk.asClock();
  const ldtr_rpl_reg = m.reg("ldtr_rpl_reg", 2, { clock: clk_clock_63 });
  m.dontTouch(ldtr_rpl_reg);
  ldtr_rpl.connect(ldtr_rpl_reg);
  const ldtr_rpl_part = w_seg_cache.bits(47);
  const ldtr_rpl_part_1 = write_seg_rpl.and(ldtr_part).and(ldtr_rpl_part);
  m.at(source, 536, () => ldtr_rpl_reg.connect(m.mux(eax_part, m.lit(0, 2), m.mux(ldtr_rpl_part_1, wr_seg_rpl, ldtr_rpl_to_reg))));

  const clk_clock_64 = clk.asClock();
  const tr_rpl_reg = m.reg("tr_rpl_reg", 2, { clock: clk_clock_64 });
  m.dontTouch(tr_rpl_reg);
  tr_rpl.connect(tr_rpl_reg);
  const tr_rpl_part = write_seg_rpl.and(tr_part);
  m.at(source, 537, () => tr_rpl_reg.connect(m.mux(eax_part, m.lit(0, 2), m.mux(tr_rpl_part, wr_seg_rpl, tr_rpl_to_reg))));

  const clk_clock_65 = clk.asClock();
  const es_cache_reg = m.reg("es_cache_reg", 64, { clock: clk_clock_65 });
  m.dontTouch(es_cache_reg);
  es_cache.connect(es_cache_reg);
  const es_cache_part = write_seg_cache.and(es_part);
  const es_cache_part_1 = m.mux(es_cache_part, es_cache.and(wr_seg_cache_mask).or(w_seg_cache), es_cache_to_reg);
  m.at(source, 550, () => es_cache_reg.connect(m.mux(eax_part, m.lit(0x93000000ffff, 64), es_cache_part_1)));

  const clk_clock_66 = clk.asClock();
  const ds_cache_reg = m.reg("ds_cache_reg", 64, { clock: clk_clock_66 });
  m.dontTouch(ds_cache_reg);
  ds_cache.connect(ds_cache_reg);
  const ds_cache_part = write_seg_cache.and(ds_part);
  const ds_cache_part_1 = m.mux(ds_cache_part, ds_cache.and(wr_seg_cache_mask).or(w_seg_cache), ds_cache_to_reg);
  m.at(source, 551, () => ds_cache_reg.connect(m.mux(eax_part, m.lit(0x93000000ffff, 64), ds_cache_part_1)));

  const clk_clock_67 = clk.asClock();
  const ss_cache_reg = m.reg("ss_cache_reg", 64, { clock: clk_clock_67 });
  m.dontTouch(ss_cache_reg);
  ss_cache.connect(ss_cache_reg);
  const ss_cache_part = write_seg_cache.and(ss_part);
  const ss_cache_part_1 = m.mux(ss_cache_part, ss_cache.and(wr_seg_cache_mask).or(w_seg_cache), ss_cache_to_reg);
  m.at(source, 552, () => ss_cache_reg.connect(m.mux(eax_part, m.lit(0x93000000ffff, 64), ss_cache_part_1)));

  const clk_clock_68 = clk.asClock();
  const fs_cache_reg = m.reg("fs_cache_reg", 64, { clock: clk_clock_68 });
  m.dontTouch(fs_cache_reg);
  fs_cache.connect(fs_cache_reg);
  const fs_cache_part = write_seg_cache.and(fs_part);
  const fs_cache_part_1 = m.mux(fs_cache_part, fs_cache.and(wr_seg_cache_mask).or(w_seg_cache), fs_cache_to_reg);
  m.at(source, 553, () => fs_cache_reg.connect(m.mux(eax_part, m.lit(0x93000000ffff, 64), fs_cache_part_1)));

  const clk_clock_69 = clk.asClock();
  const gs_cache_reg = m.reg("gs_cache_reg", 64, { clock: clk_clock_69 });
  m.dontTouch(gs_cache_reg);
  gs_cache.connect(gs_cache_reg);
  const gs_cache_part = write_seg_cache.and(gs_part);
  const gs_cache_part_1 = m.mux(gs_cache_part, gs_cache.and(wr_seg_cache_mask).or(w_seg_cache), gs_cache_to_reg);
  m.at(source, 554, () => gs_cache_reg.connect(m.mux(eax_part, m.lit(0x93000000ffff, 64), gs_cache_part_1)));

  const clk_clock_70 = clk.asClock();
  const cs_cache_reg = m.reg("cs_cache_reg", 64, { clock: clk_clock_70 });
  m.dontTouch(cs_cache_reg);
  cs_cache.connect(cs_cache_reg);
  const cs_cache_part = write_seg_cache.and(cs_part);
  const cs_cache_part_1 = m.mux(cs_cache_part, cs_cache.and(wr_seg_cache_mask).or(w_seg_cache), cs_cache_to_reg);
  m.at(source, 555, () => cs_cache_reg.connect(m.mux(eax_part, m.lit(0xff0093ff0000ffffn, 64), cs_cache_part_1)));

  const clk_clock_71 = clk.asClock();
  const ldtr_cache_reg = m.reg("ldtr_cache_reg", 64, { clock: clk_clock_71 });
  m.dontTouch(ldtr_cache_reg);
  ldtr_cache.connect(ldtr_cache_reg);
  const ldtr_cache_part = write_seg_cache.and(ldtr_part).and(ldtr_rpl_part);
  const ldtr_cache_part_1 = m.mux(ldtr_cache_part, ldtr_cache.and(wr_seg_cache_mask).or(w_seg_cache), ldtr_cache_to_reg);
  m.at(source, 556, () => ldtr_cache_reg.connect(m.mux(eax_part, m.lit(0x82000000ffff, 64), ldtr_cache_part_1)));

  const clk_clock_72 = clk.asClock();
  const tr_cache_reg = m.reg("tr_cache_reg", 64, { clock: clk_clock_72 });
  m.dontTouch(tr_cache_reg);
  tr_cache.connect(tr_cache_reg);
  const tr_cache_part = write_seg_cache.and(tr_part);
  const tr_cache_part_1 = m.mux(tr_cache_part, tr_cache.and(wr_seg_cache_mask).or(w_seg_cache), tr_cache_to_reg);
  m.at(source, 557, () => tr_cache_reg.connect(m.mux(eax_part, m.lit(0x8b000000ffff, 64), tr_cache_part_1)));

  const clk_clock_73 = clk.asClock();
  const es_cache_valid_reg = m.reg("es_cache_valid_reg", 1, { clock: clk_clock_73 });
  m.dontTouch(es_cache_valid_reg);
  es_cache_valid.connect(es_cache_valid_reg);
  const es_cache_valid_part = write_seg_cache_valid.and(es_part);
  const es_cache_valid_part_1 = m.mux(es_cache_valid_part, wr_seg_cache_valid, es_cache_valid_to_reg);
  m.at(source, 559, () => es_cache_valid_reg.connect(m.mux(eax_part, m.lit(1, 1), m.mux(es_invalidate, m.lit(0, 1), es_cache_valid_part_1))));

  const clk_clock_74 = clk.asClock();
  const ds_cache_valid_reg = m.reg("ds_cache_valid_reg", 1, { clock: clk_clock_74 });
  m.dontTouch(ds_cache_valid_reg);
  ds_cache_valid.connect(ds_cache_valid_reg);
  const ds_cache_valid_part = write_seg_cache_valid.and(ds_part);
  const ds_cache_valid_part_1 = m.mux(ds_cache_valid_part, wr_seg_cache_valid, ds_cache_valid_to_reg);
  m.at(source, 560, () => ds_cache_valid_reg.connect(m.mux(eax_part, m.lit(1, 1), m.mux(ds_invalidate, m.lit(0, 1), ds_cache_valid_part_1))));

  const clk_clock_75 = clk.asClock();
  const ss_cache_valid_reg = m.reg("ss_cache_valid_reg", 1, { clock: clk_clock_75 });
  m.dontTouch(ss_cache_valid_reg);
  ss_cache_valid.connect(ss_cache_valid_reg);
  const ss_cache_valid_part = write_seg_cache_valid.and(ss_part);
  const ss_cache_valid_part_1 = m.mux(ss_cache_valid_part, wr_seg_cache_valid, ss_cache_valid_to_reg);
  m.at(source, 561, () => ss_cache_valid_reg.connect(m.mux(eax_part, m.lit(1, 1), ss_cache_valid_part_1)));

  const clk_clock_76 = clk.asClock();
  const fs_cache_valid_reg = m.reg("fs_cache_valid_reg", 1, { clock: clk_clock_76 });
  m.dontTouch(fs_cache_valid_reg);
  fs_cache_valid.connect(fs_cache_valid_reg);
  const fs_cache_valid_part = write_seg_cache_valid.and(fs_part);
  const fs_cache_valid_part_1 = m.mux(fs_cache_valid_part, wr_seg_cache_valid, fs_cache_valid_to_reg);
  m.at(source, 562, () => fs_cache_valid_reg.connect(m.mux(eax_part, m.lit(1, 1), m.mux(fs_invalidate, m.lit(0, 1), fs_cache_valid_part_1))));

  const clk_clock_77 = clk.asClock();
  const gs_cache_valid_reg = m.reg("gs_cache_valid_reg", 1, { clock: clk_clock_77 });
  m.dontTouch(gs_cache_valid_reg);
  gs_cache_valid.connect(gs_cache_valid_reg);
  const gs_cache_valid_part = write_seg_cache_valid.and(gs_part);
  const gs_cache_valid_part_1 = m.mux(gs_cache_valid_part, wr_seg_cache_valid, gs_cache_valid_to_reg);
  m.at(source, 563, () => gs_cache_valid_reg.connect(m.mux(eax_part, m.lit(1, 1), m.mux(gs_invalidate, m.lit(0, 1), gs_cache_valid_part_1))));

  const clk_clock_78 = clk.asClock();
  const cs_cache_valid_reg = m.reg("cs_cache_valid_reg", 1, { clock: clk_clock_78 });
  m.dontTouch(cs_cache_valid_reg);
  cs_cache_valid.connect(cs_cache_valid_reg);
  const cs_cache_valid_part = write_seg_cache_valid.and(cs_part);
  const cs_cache_valid_part_1 = m.mux(cs_cache_valid_part, wr_seg_cache_valid, cs_cache_valid_to_reg);
  m.at(source, 564, () => cs_cache_valid_reg.connect(m.mux(eax_part, m.lit(1, 1), cs_cache_valid_part_1)));

  const clk_clock_79 = clk.asClock();
  const ldtr_cache_valid_reg = m.reg("ldtr_cache_valid_reg", 1, { clock: clk_clock_79 });
  m.dontTouch(ldtr_cache_valid_reg);
  ldtr_cache_valid.connect(ldtr_cache_valid_reg);
  const ldtr_cache_valid_part = write_seg_cache_valid.and(ldtr_part);
  const ldtr_cache_valid_part_1 = m.mux(ldtr_cache_valid_part, wr_seg_cache_valid, ldtr_cache_valid_to_reg);
  m.at(source, 565, () => ldtr_cache_valid_reg.connect(m.mux(eax_part, m.lit(1, 1), ldtr_cache_valid_part_1)));

  const clk_clock_80 = clk.asClock();
  const tr_cache_valid_reg = m.reg("tr_cache_valid_reg", 1, { clock: clk_clock_80 });
  m.dontTouch(tr_cache_valid_reg);
  tr_cache_valid.connect(tr_cache_valid_reg);
  const tr_cache_valid_part = write_seg_cache_valid.and(tr_part);
  m.at(source, 566, () => tr_cache_valid_reg.connect(m.mux(eax_part, m.lit(1, 1), m.mux(tr_cache_valid_part, wr_seg_cache_valid, tr_cache_valid))));
}));
