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
// ao486/pipeline/read_segment.v:29 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "ao486/pipeline/read_segment.v";
export default defineModule("read_segment", m => m.at(source, 29, () => {
  const es_cache = m.input("es_cache", 64);
  const cs_cache = m.input("cs_cache", 64);
  const ss_cache = m.input("ss_cache", 64);
  const ds_cache = m.input("ds_cache", 64);
  const fs_cache = m.input("fs_cache", 64);
  const gs_cache = m.input("gs_cache", 64);
  const tr_cache = m.input("tr_cache", 64);
  const ldtr_cache = m.input("ldtr_cache", 64);
  const es_cache_valid = m.input("es_cache_valid", 1);
  const cs_cache_valid = m.input("cs_cache_valid", 1);
  const ss_cache_valid = m.input("ss_cache_valid", 1);
  const ds_cache_valid = m.input("ds_cache_valid", 1);
  const fs_cache_valid = m.input("fs_cache_valid", 1);
  const gs_cache_valid = m.input("gs_cache_valid", 1);
  const address_stack_pop = m.input("address_stack_pop", 1);
  const address_stack_pop_next = m.input("address_stack_pop_next", 1);
  const address_enter_last = m.input("address_enter_last", 1);
  const address_enter = m.input("address_enter", 1);
  const address_leave = m.input("address_leave", 1);
  const address_edi = m.input("address_edi", 1);
  const read_virtual = m.input("read_virtual", 1);
  const read_rmw_virtual = m.input("read_rmw_virtual", 1);
  const write_virtual_check = m.input("write_virtual_check", 1);
  const rd_address_effective = m.input("rd_address_effective", 32);
  const rd_address_effective_ready = m.input("rd_address_effective_ready", 1);
  const read_length = m.input("read_length", 4);
  const rd_prefix_group_2_seg = m.input("rd_prefix_group_2_seg", 3);
  const tr_base = m.output("tr_base", 32);
  const ldtr_base = m.output("ldtr_base", 32);
  const tr_limit = m.output("tr_limit", 32);
  const ldtr_limit = m.output("ldtr_limit", 32);
  const rd_seg_gp_fault_init = m.output("rd_seg_gp_fault_init", 1);
  const rd_seg_ss_fault_init = m.output("rd_seg_ss_fault_init", 1);
  const rd_seg_linear = m.output("rd_seg_linear", 32);

  const es_limit = m.wire("es_limit", 32);
  const cs_limit = m.wire("cs_limit", 32);
  const ss_limit = m.wire("ss_limit", 32);
  const ds_limit = m.wire("ds_limit", 32);
  const fs_limit = m.wire("fs_limit", 32);
  const gs_limit = m.wire("gs_limit", 32);
  const es_base = m.wire("es_base", 32);
  const cs_base = m.wire("cs_base", 32);
  const ss_base = m.wire("ss_base", 32);
  const ds_base = m.wire("ds_base", 32);
  const fs_base = m.wire("fs_base", 32);
  const gs_base = m.wire("gs_base", 32);
  const es_left = m.wire("es_left", 32);
  const cs_left = m.wire("cs_left", 32);
  const ss_left = m.wire("ss_left", 32);
  const ds_left = m.wire("ds_left", 32);
  const fs_left = m.wire("fs_left", 32);
  const gs_left = m.wire("gs_left", 32);
  const seg_select = m.wire("seg_select", 3);
  const seg_read = m.wire("seg_read", 1);
  const seg_write = m.wire("seg_write", 1);
  const seg_limit_overflow = m.wire("seg_limit_overflow", 1);
  const seg_left = m.wire("seg_left", 5);
  const seg_invalid_read_access = m.wire("seg_invalid_read_access", 1);
  const seg_invalid_write_access = m.wire("seg_invalid_write_access", 1);
  const seg_valid = m.wire("seg_valid", 1);
  const seg_fault = m.wire("seg_fault", 1);
  const _unused_ok = m.wire("_unused_ok", 1);

  const es_limit_part = es_cache.bits(15, 0);
  const es_limit_part_1 = es_cache.bits(51, 48);
  m.at(source, 122, () => es_limit.connect(m.mux(es_cache.bits(55), m.cat(es_limit_part_1, es_limit_part, m.lit(0xfff, 12)), m.cat(m.lit(0, 12), es_limit_part_1, es_limit_part))));
  const cs_limit_part = cs_cache.bits(15, 0);
  const cs_limit_part_1 = cs_cache.bits(51, 48);
  m.at(source, 123, () => cs_limit.connect(m.mux(cs_cache.bits(55), m.cat(cs_limit_part_1, cs_limit_part, m.lit(0xfff, 12)), m.cat(m.lit(0, 12), cs_limit_part_1, cs_limit_part))));
  const ss_limit_part = ss_cache.bits(15, 0);
  const ss_limit_part_1 = ss_cache.bits(51, 48);
  m.at(source, 124, () => ss_limit.connect(m.mux(ss_cache.bits(55), m.cat(ss_limit_part_1, ss_limit_part, m.lit(0xfff, 12)), m.cat(m.lit(0, 12), ss_limit_part_1, ss_limit_part))));
  const ds_limit_part = ds_cache.bits(15, 0);
  const ds_limit_part_1 = ds_cache.bits(51, 48);
  m.at(source, 125, () => ds_limit.connect(m.mux(ds_cache.bits(55), m.cat(ds_limit_part_1, ds_limit_part, m.lit(0xfff, 12)), m.cat(m.lit(0, 12), ds_limit_part_1, ds_limit_part))));
  const fs_limit_part = fs_cache.bits(15, 0);
  const fs_limit_part_1 = fs_cache.bits(51, 48);
  m.at(source, 126, () => fs_limit.connect(m.mux(fs_cache.bits(55), m.cat(fs_limit_part_1, fs_limit_part, m.lit(0xfff, 12)), m.cat(m.lit(0, 12), fs_limit_part_1, fs_limit_part))));
  const gs_limit_part = gs_cache.bits(15, 0);
  const gs_limit_part_1 = gs_cache.bits(51, 48);
  m.at(source, 127, () => gs_limit.connect(m.mux(gs_cache.bits(55), m.cat(gs_limit_part_1, gs_limit_part, m.lit(0xfff, 12)), m.cat(m.lit(0, 12), gs_limit_part_1, gs_limit_part))));
  const tr_limit_part = tr_cache.bits(15, 0);
  const tr_limit_part_1 = tr_cache.bits(51, 48);
  m.at(source, 128, () => tr_limit.connect(m.mux(tr_cache.bits(55), m.cat(tr_limit_part_1, tr_limit_part, m.lit(0xfff, 12)), m.cat(m.lit(0, 12), tr_limit_part_1, tr_limit_part))));
  const ldtr_limit_part = ldtr_cache.bits(15, 0);
  const ldtr_limit_part_1 = ldtr_cache.bits(51, 48);
  m.at(source, 129, () => ldtr_limit.connect(m.mux(ldtr_cache.bits(55), m.cat(ldtr_limit_part_1, ldtr_limit_part, m.lit(0xfff, 12)), m.cat(m.lit(0, 12), ldtr_limit_part_1, ldtr_limit_part))));
  m.at(source, 131, () => es_base.connect(m.cat(es_cache.bits(63, 56), es_cache.bits(39, 16))));
  m.at(source, 132, () => cs_base.connect(m.cat(cs_cache.bits(63, 56), cs_cache.bits(39, 16))));
  m.at(source, 133, () => ss_base.connect(m.cat(ss_cache.bits(63, 56), ss_cache.bits(39, 16))));
  m.at(source, 134, () => ds_base.connect(m.cat(ds_cache.bits(63, 56), ds_cache.bits(39, 16))));
  m.at(source, 135, () => fs_base.connect(m.cat(fs_cache.bits(63, 56), fs_cache.bits(39, 16))));
  m.at(source, 136, () => gs_base.connect(m.cat(gs_cache.bits(63, 56), gs_cache.bits(39, 16))));
  m.at(source, 137, () => tr_base.connect(m.cat(tr_cache.bits(63, 56), tr_cache.bits(39, 16))));
  m.at(source, 138, () => ldtr_base.connect(m.cat(ldtr_cache.bits(63, 56), ldtr_cache.bits(39, 16))));
  const es_left_part = m.cat(m.cat(...Array(16).fill(es_cache.bits(54))), m.lit(0xffff, 16));
  const es_left_part_1 = es_cache.bits(42);
  const es_left_part_2 = es_cache.bits(43);
  const es_left_part_3 = es_left_part_2.or(es_left_part_1.not());
  m.at(source, 141, () => es_left.connect(m.mux(es_left_part_3, es_limit.sub(rd_address_effective).resize(32), es_left_part.sub(rd_address_effective).resize(32))));
  const cs_left_part = m.cat(m.cat(...Array(16).fill(cs_cache.bits(54))), m.lit(0xffff, 16));
  const cs_left_part_1 = cs_cache.bits(42);
  const cs_left_part_2 = cs_cache.bits(43);
  const cs_left_part_3 = cs_left_part_2.or(cs_left_part_1.not());
  m.at(source, 142, () => cs_left.connect(m.mux(cs_left_part_3, cs_limit.sub(rd_address_effective).resize(32), cs_left_part.sub(rd_address_effective).resize(32))));
  const ss_left_part = m.cat(m.cat(...Array(16).fill(ss_cache.bits(54))), m.lit(0xffff, 16));
  const ss_left_part_1 = ss_cache.bits(42);
  const ss_left_part_2 = ss_cache.bits(43);
  const ss_left_part_3 = ss_left_part_2.or(ss_left_part_1.not());
  m.at(source, 143, () => ss_left.connect(m.mux(ss_left_part_3, ss_limit.sub(rd_address_effective).resize(32), ss_left_part.sub(rd_address_effective).resize(32))));
  const ds_left_part = m.cat(m.cat(...Array(16).fill(ds_cache.bits(54))), m.lit(0xffff, 16));
  const ds_left_part_1 = ds_cache.bits(42);
  const ds_left_part_2 = ds_cache.bits(43);
  const ds_left_part_3 = ds_left_part_2.or(ds_left_part_1.not());
  m.at(source, 144, () => ds_left.connect(m.mux(ds_left_part_3, ds_limit.sub(rd_address_effective).resize(32), ds_left_part.sub(rd_address_effective).resize(32))));
  const fs_left_part = m.cat(m.cat(...Array(16).fill(fs_cache.bits(54))), m.lit(0xffff, 16));
  const fs_left_part_1 = fs_cache.bits(42);
  const fs_left_part_2 = fs_cache.bits(43);
  const fs_left_part_3 = fs_left_part_2.or(fs_left_part_1.not());
  m.at(source, 145, () => fs_left.connect(m.mux(fs_left_part_3, fs_limit.sub(rd_address_effective).resize(32), fs_left_part.sub(rd_address_effective).resize(32))));
  const gs_left_part = m.cat(m.cat(...Array(16).fill(gs_cache.bits(54))), m.lit(0xffff, 16));
  const gs_left_part_1 = gs_cache.bits(42);
  const gs_left_part_2 = gs_cache.bits(43);
  const gs_left_part_3 = gs_left_part_2.or(gs_left_part_1.not());
  m.at(source, 146, () => gs_left.connect(m.mux(gs_left_part_3, gs_limit.sub(rd_address_effective).resize(32), gs_left_part.sub(rd_address_effective).resize(32))));
  const seg_select_part = address_stack_pop.or(address_stack_pop_next).or(address_enter_last);
  m.at(source, 150, () => seg_select.connect(m.mux(seg_select_part.or(address_enter).or(address_leave), m.lit(2, 3), m.mux(address_edi, m.lit(0, 3), rd_prefix_group_2_seg))));
  m.at(source, 155, () => seg_read.connect(read_virtual.or(read_rmw_virtual)));
  m.at(source, 156, () => seg_write.connect(read_rmw_virtual.or(write_virtual_check)));
  const seg_limit_overflow_part = rd_address_effective.leq(gs_limit).or(rd_address_effective.gt(gs_left_part));
  const seg_limit_overflow_part_1 = gs_left_part_2.not().and(gs_left_part_1).and(seg_limit_overflow_part);
  const seg_limit_overflow_part_2 = gs_left_part_3.and(rd_address_effective.gt(gs_limit)).or(seg_limit_overflow_part_1);
  const seg_limit_overflow_part_3 = rd_address_effective.leq(fs_limit).or(rd_address_effective.gt(fs_left_part));
  const seg_limit_overflow_part_4 = fs_left_part_2.not().and(fs_left_part_1).and(seg_limit_overflow_part_3);
  const seg_limit_overflow_part_5 = fs_left_part_3.and(rd_address_effective.gt(fs_limit)).or(seg_limit_overflow_part_4);
  const seg_limit_overflow_part_6 = seg_select.eq(m.lit(4, 3));
  const seg_limit_overflow_part_7 = rd_address_effective.leq(ds_limit).or(rd_address_effective.gt(ds_left_part));
  const seg_limit_overflow_part_8 = ds_left_part_2.not().and(ds_left_part_1).and(seg_limit_overflow_part_7);
  const seg_limit_overflow_part_9 = ds_left_part_3.and(rd_address_effective.gt(ds_limit)).or(seg_limit_overflow_part_8);
  const seg_limit_overflow_part_10 = seg_select.eq(m.lit(3, 3));
  const seg_limit_overflow_part_11 = rd_address_effective.leq(ss_limit).or(rd_address_effective.gt(ss_left_part));
  const seg_limit_overflow_part_12 = ss_left_part_2.not().and(ss_left_part_1).and(seg_limit_overflow_part_11);
  const seg_limit_overflow_part_13 = ss_left_part_3.and(rd_address_effective.gt(ss_limit)).or(seg_limit_overflow_part_12);
  const seg_limit_overflow_part_14 = seg_select.eq(m.lit(2, 3));
  const seg_limit_overflow_part_15 = rd_address_effective.leq(cs_limit).or(rd_address_effective.gt(cs_left_part));
  const seg_limit_overflow_part_16 = cs_left_part_2.not().and(cs_left_part_1).and(seg_limit_overflow_part_15);
  const seg_limit_overflow_part_17 = cs_left_part_3.and(rd_address_effective.gt(cs_limit)).or(seg_limit_overflow_part_16);
  const seg_limit_overflow_part_18 = seg_select.eq(m.lit(1, 3));
  const seg_limit_overflow_part_19 = rd_address_effective.leq(es_limit).or(rd_address_effective.gt(es_left_part));
  const seg_limit_overflow_part_20 = es_left_part_2.not().and(es_left_part_1).and(seg_limit_overflow_part_19);
  const seg_limit_overflow_part_21 = es_left_part_3.and(rd_address_effective.gt(es_limit)).or(seg_limit_overflow_part_20);
  const seg_limit_overflow_part_22 = seg_select.eq(m.lit(0, 3));
  const seg_limit_overflow_part_23 = seg_limit_overflow_part_22.and(seg_limit_overflow_part_21).or(seg_limit_overflow_part_18.and(seg_limit_overflow_part_17));
  const seg_limit_overflow_part_24 = seg_limit_overflow_part_23.or(seg_limit_overflow_part_14.and(seg_limit_overflow_part_13));
  const seg_limit_overflow_part_25 = seg_limit_overflow_part_24.or(seg_limit_overflow_part_10.and(seg_limit_overflow_part_9));
  const seg_limit_overflow_part_26 = seg_limit_overflow_part_25.or(seg_limit_overflow_part_6.and(seg_limit_overflow_part_5));
  m.at(source, 158, () => seg_limit_overflow.connect(seg_limit_overflow_part_26.or(seg_select.eq(m.lit(5, 3)).and(seg_limit_overflow_part_2))));
  const seg_left_part = m.mux(gs_left.geq(m.lit(15, 32)), m.lit(16, 5), gs_left.bits(3, 0).resize(5).add(m.lit(1, 5)).resize(5));
  const seg_left_part_1 = m.mux(fs_left.geq(m.lit(15, 32)), m.lit(16, 5), fs_left.bits(3, 0).resize(5).add(m.lit(1, 5)).resize(5));
  const seg_left_part_2 = m.mux(seg_limit_overflow_part_6, seg_left_part_1, seg_left_part);
  const seg_left_part_3 = m.mux(ds_left.geq(m.lit(15, 32)), m.lit(16, 5), ds_left.bits(3, 0).resize(5).add(m.lit(1, 5)).resize(5));
  const seg_left_part_4 = m.mux(seg_limit_overflow_part_10, seg_left_part_3, seg_left_part_2);
  const seg_left_part_5 = m.mux(ss_left.geq(m.lit(15, 32)), m.lit(16, 5), ss_left.bits(3, 0).resize(5).add(m.lit(1, 5)).resize(5));
  const seg_left_part_6 = m.mux(seg_limit_overflow_part_14, seg_left_part_5, seg_left_part_4);
  const seg_left_part_7 = m.mux(cs_left.geq(m.lit(15, 32)), m.lit(16, 5), cs_left.bits(3, 0).resize(5).add(m.lit(1, 5)).resize(5));
  const seg_left_part_8 = m.mux(seg_limit_overflow_part_18, seg_left_part_7, seg_left_part_6);
  const seg_left_part_9 = m.mux(es_left.geq(m.lit(15, 32)), m.lit(16, 5), es_left.bits(3, 0).resize(5).add(m.lit(1, 5)).resize(5));
  m.at(source, 167, () => seg_left.connect(m.mux(seg_limit_overflow_part_22, seg_left_part_9, seg_left_part_8)));
  const seg_invalid_read_access_part = gs_cache.bits(41).not();
  const seg_invalid_read_access_part_1 = fs_cache.bits(41).not();
  const seg_invalid_read_access_part_2 = m.mux(seg_limit_overflow_part_6, fs_left_part_2.and(seg_invalid_read_access_part_1), gs_left_part_2.and(seg_invalid_read_access_part));
  const seg_invalid_read_access_part_3 = ds_cache.bits(41).not();
  const seg_invalid_read_access_part_4 = m.mux(seg_limit_overflow_part_10, ds_left_part_2.and(seg_invalid_read_access_part_3), seg_invalid_read_access_part_2);
  const seg_invalid_read_access_part_5 = ss_cache.bits(41).not();
  const seg_invalid_read_access_part_6 = m.mux(seg_limit_overflow_part_14, ss_left_part_2.and(seg_invalid_read_access_part_5), seg_invalid_read_access_part_4);
  const seg_invalid_read_access_part_7 = cs_cache.bits(41).not();
  const seg_invalid_read_access_part_8 = m.mux(seg_limit_overflow_part_18, cs_left_part_2.and(seg_invalid_read_access_part_7), seg_invalid_read_access_part_6);
  const seg_invalid_read_access_part_9 = es_cache.bits(41).not();
  m.at(source, 177, () => seg_invalid_read_access.connect(m.mux(seg_limit_overflow_part_22, es_left_part_2.and(seg_invalid_read_access_part_9), seg_invalid_read_access_part_8)));
  const seg_invalid_write_access_part = m.mux(seg_limit_overflow_part_6, fs_left_part_2.or(seg_invalid_read_access_part_1), gs_left_part_2.or(seg_invalid_read_access_part));
  const seg_invalid_write_access_part_1 = m.mux(seg_limit_overflow_part_10, ds_left_part_2.or(seg_invalid_read_access_part_3), seg_invalid_write_access_part);
  const seg_invalid_write_access_part_2 = m.mux(seg_limit_overflow_part_14, ss_left_part_2.or(seg_invalid_read_access_part_5), seg_invalid_write_access_part_1);
  const seg_invalid_write_access_part_3 = m.mux(seg_limit_overflow_part_18, cs_left_part_2.or(seg_invalid_read_access_part_7), seg_invalid_write_access_part_2);
  m.at(source, 185, () => seg_invalid_write_access.connect(m.mux(seg_limit_overflow_part_22, es_left_part_2.or(seg_invalid_read_access_part_9), seg_invalid_write_access_part_3)));
  const seg_valid_part = m.mux(seg_limit_overflow_part_6, fs_cache.bits(47).and(fs_cache_valid), gs_cache.bits(47).and(gs_cache_valid));
  const seg_valid_part_1 = m.mux(seg_limit_overflow_part_10, ds_cache.bits(47).and(ds_cache_valid), seg_valid_part);
  const seg_valid_part_2 = m.mux(seg_limit_overflow_part_14, ss_cache.bits(47).and(ss_cache_valid), seg_valid_part_1);
  const seg_valid_part_3 = m.mux(seg_limit_overflow_part_18, cs_cache.bits(47).and(cs_cache_valid), seg_valid_part_2);
  m.at(source, 192, () => seg_valid.connect(m.mux(seg_limit_overflow_part_22, es_cache.bits(47).and(es_cache_valid), seg_valid_part_3)));
  const seg_fault_part = seg_invalid_read_access.and(seg_read).or(seg_invalid_write_access.and(seg_write));
  const seg_fault_part_1 = seg_fault_part.or(seg_limit_overflow).or(seg_left.lt(m.cat(m.lit(0, 1), read_length)));
  m.at(source, 202, () => seg_fault.connect(rd_address_effective_ready.and(seg_read.or(seg_write)).and(seg_fault_part_1.or(seg_valid.not()))));
  m.at(source, 207, () => rd_seg_gp_fault_init.connect(seg_select.neq(m.lit(2, 3)).and(seg_fault)));
  m.at(source, 208, () => rd_seg_ss_fault_init.connect(seg_limit_overflow_part_14.and(seg_fault)));
  const rd_seg_linear_part = m.mux(seg_limit_overflow_part_6, fs_base.add(rd_address_effective).resize(32), gs_base.add(rd_address_effective).resize(32));
  const rd_seg_linear_part_1 = m.mux(seg_limit_overflow_part_10, ds_base.add(rd_address_effective).resize(32), rd_seg_linear_part);
  const rd_seg_linear_part_2 = m.mux(seg_limit_overflow_part_14, ss_base.add(rd_address_effective).resize(32), rd_seg_linear_part_1);
  const rd_seg_linear_part_3 = m.mux(seg_limit_overflow_part_18, cs_base.add(rd_address_effective).resize(32), rd_seg_linear_part_2);
  m.at(source, 212, () => rd_seg_linear.connect(m.mux(seg_limit_overflow_part_22, es_base.add(rd_address_effective).resize(32), rd_seg_linear_part_3)));
  const _unused_ok_part = m.cat(
    m.lit(0, 1), es_cache.bits(53, 52), es_cache.bits(46, 44), es_cache.bits(40),
    cs_cache.bits(53, 52), cs_cache.bits(46, 44), cs_cache.bits(40), ss_cache.bits(53, 52),
    ss_cache.bits(46, 44), ss_cache.bits(40), ds_cache.bits(53, 52), ds_cache.bits(46, 44),
    ds_cache.bits(40), fs_cache.bits(53, 52), fs_cache.bits(46, 44), fs_cache.bits(40),
    gs_cache.bits(53, 52), gs_cache.bits(46, 44), gs_cache.bits(40), tr_cache.bits(54, 52),
    tr_cache.bits(47, 40), ldtr_cache.bits(54, 52), ldtr_cache.bits(47, 40), m.lit(0, 1)
  );
  m.at(source, 223, () => _unused_ok.connect(_unused_ok_part.andR()));
}));
