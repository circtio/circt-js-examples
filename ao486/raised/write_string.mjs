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
// ao486/pipeline/write_string.v:29 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "ao486/pipeline/write_string.v";
export default defineModule("write_string", m => m.at(source, 29, () => {
  const wr_is_8bit = m.input("wr_is_8bit", 1);
  const wr_operand_16bit = m.input("wr_operand_16bit", 1);
  const wr_address_16bit = m.input("wr_address_16bit", 1);
  const wr_address_32bit = m.input("wr_address_32bit", 1);
  const wr_prefix_group_1_rep = m.input("wr_prefix_group_1_rep", 2);
  const wr_string_gp_fault_check = m.input("wr_string_gp_fault_check", 1);
  const dflag = m.input("dflag", 1);
  const wr_zflag_result = m.input("wr_zflag_result", 1);
  const ecx = m.input("ecx", 32);
  const esi = m.input("esi", 32);
  const edi = m.input("edi", 32);
  const es_cache = m.input("es_cache", 64);
  const es_cache_valid = m.input("es_cache_valid", 1);
  const es_base = m.input("es_base", 32);
  const es_limit = m.input("es_limit", 32);
  const wr_esi_final = m.output("wr_esi_final", 32);
  const wr_edi_final = m.output("wr_edi_final", 32);
  const wr_ecx_final = m.output("wr_ecx_final", 32);
  const wr_string_ignore = m.output("wr_string_ignore", 1);
  const wr_string_finish = m.output("wr_string_finish", 1);
  const wr_string_zf_finish = m.output("wr_string_zf_finish", 1);
  const wr_string_es_linear = m.output("wr_string_es_linear", 32);
  const wr_string_es_fault = m.output("wr_string_es_fault", 1);

  const w_string_size = m.wire("w_string_size", 32);
  const w_esi = m.wire("w_esi", 32);
  const w_edi = m.wire("w_edi", 32);
  const w_ecx = m.wire("w_ecx", 32);
  const w_edi_offset = m.wire("w_edi_offset", 32);
  const wr_string_es_length = m.wire("wr_string_es_length", 3);
  const wr_string_es_length_minus_1 = m.wire("wr_string_es_length_minus_1", 3);
  const w_string_es_upper_limit = m.wire("w_string_es_upper_limit", 32);
  const w_string_es_not_fit = m.wire("w_string_es_not_fit", 1);
  const w_string_es_limit_overflow = m.wire("w_string_es_limit_overflow", 1);
  const w_string_es_no_write = m.wire("w_string_es_no_write", 1);
  const _unused_ok = m.wire("_unused_ok", 1);

  m.at(source, 73, () => w_string_size.connect(m.mux(wr_is_8bit, m.lit(1, 32), m.mux(wr_operand_16bit, m.lit(2, 32), m.lit(4, 32)))));
  m.at(source, 75, () => w_esi.connect(m.mux(dflag, esi.sub(w_string_size).resize(32), esi.add(w_string_size).resize(32))));
  m.at(source, 76, () => w_edi.connect(m.mux(dflag, edi.sub(w_string_size).resize(32), edi.add(w_string_size).resize(32))));
  m.at(source, 77, () => w_ecx.connect(ecx.sub(m.lit(1, 32)).resize(32)));
  m.at(source, 79, () => wr_esi_final.connect(m.mux(wr_address_16bit, m.cat(esi.bits(31, 16), w_esi.bits(15, 0)), w_esi)));
  m.at(source, 80, () => wr_edi_final.connect(m.mux(wr_address_16bit, m.cat(edi.bits(31, 16), w_edi.bits(15, 0)), w_edi)));
  m.at(source, 81, () => wr_ecx_final.connect(m.mux(wr_address_16bit, m.cat(ecx.bits(31, 16), w_ecx.bits(15, 0)), w_ecx)));
  const wr_string_ignore_part = ecx.bits(15, 0);
  const wr_string_ignore_part_1 = wr_address_16bit.and(wr_string_ignore_part.eq(m.lit(0, 16))).or(wr_address_32bit.and(ecx.eq(m.lit(0, 32))));
  const wr_string_ignore_part_2 = wr_prefix_group_1_rep.neq(m.lit(0, 2));
  m.at(source, 83, () => wr_string_ignore.connect(wr_string_ignore_part_2.and(wr_string_ignore_part_1)));
  const wr_string_finish_part = wr_address_16bit.and(wr_string_ignore_part.eq(m.lit(1, 16))).or(wr_address_32bit.and(ecx.eq(m.lit(1, 32))));
  m.at(source, 86, () => wr_string_finish.connect(wr_string_ignore_part_2.and(wr_string_finish_part)));
  const wr_string_zf_finish_part = wr_prefix_group_1_rep.eq(m.lit(2, 2)).and(wr_zflag_result.not());
  const wr_string_zf_finish_part_1 = wr_string_finish.or(wr_prefix_group_1_rep.eq(m.lit(1, 2)).and(wr_zflag_result));
  m.at(source, 89, () => wr_string_zf_finish.connect(wr_string_zf_finish_part_1.or(wr_string_zf_finish_part)));
  m.at(source, 105, () => w_edi_offset.connect(m.mux(wr_address_16bit, m.cat(m.lit(0, 16), edi.bits(15, 0)), edi)));
  m.at(source, 107, () => wr_string_es_linear.connect(es_base.add(w_edi_offset).resize(32)));
  m.at(source, 109, () => wr_string_es_length.connect(m.mux(wr_is_8bit, m.lit(1, 3), m.mux(wr_operand_16bit, m.lit(2, 3), m.lit(4, 3)))));
  m.at(source, 110, () => wr_string_es_length_minus_1.connect(wr_string_es_length.sub(m.lit(1, 3)).resize(3)));
  m.at(source, 112, () => w_string_es_upper_limit.connect(m.mux(es_cache.bits(54), m.lit(0xffffffff, 32), m.lit(0xffff, 32))));
  const w_string_es_not_fit_part = m.cat(m.lit(0, 29), wr_string_es_length_minus_1);
  const w_string_es_not_fit_part_1 = w_string_es_upper_limit.sub(w_edi_offset).resize(32).lt(w_string_es_not_fit_part);
  const w_string_es_not_fit_part_2 = es_limit.sub(w_edi_offset).resize(32).lt(w_string_es_not_fit_part);
  const w_string_es_not_fit_part_3 = es_cache.bits(42);
  const w_string_es_not_fit_part_4 = es_cache.bits(43);
  const w_string_es_not_fit_part_5 = w_string_es_not_fit_part_4.or(w_string_es_not_fit_part_3.not());
  m.at(source, 115, () => w_string_es_not_fit.connect(m.mux(w_string_es_not_fit_part_5, w_string_es_not_fit_part_2, w_string_es_not_fit_part_1)));
  const w_string_es_limit_overflow_part = w_edi_offset.leq(es_limit).or(w_edi_offset.gt(w_string_es_upper_limit));
  const w_string_es_limit_overflow_part_1 = w_string_es_not_fit_part_4.not().and(w_string_es_not_fit_part_3);
  const w_string_es_limit_overflow_part_2 = w_string_es_limit_overflow_part_1.and(w_string_es_limit_overflow_part);
  m.at(source, 119, () => w_string_es_limit_overflow.connect(w_string_es_not_fit_part_5.and(w_edi_offset.gt(es_limit)).or(w_string_es_limit_overflow_part_2)));
  m.at(source, 124, () => w_string_es_no_write.connect(w_string_es_not_fit_part_4.or(es_cache.bits(41).not())));
  const wr_string_es_fault_part = w_string_es_not_fit.or(w_string_es_limit_overflow).or(es_cache_valid.not());
  m.at(source, 126, () => wr_string_es_fault.connect(wr_string_ignore.not().and(wr_string_gp_fault_check).and(wr_string_es_fault_part.or(w_string_es_no_write))));
  const _unused_ok_part = m.cat(
    m.lit(0, 1), es_cache.bits(63, 55), es_cache.bits(53, 44), es_cache.bits(40, 0),
    m.lit(0, 1)
  );
  m.at(source, 132, () => _unused_ok.connect(_unused_ok_part.andR()));
}));
