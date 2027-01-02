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
// ao486/exception.v:31 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "ao486/exception.v";
export default defineModule("exception", m => m.at(source, 31, () => {
  const clk = m.input("clk", 1);
  const rst_n = m.input("rst_n", 1);
  const dec_gp_fault = m.input("dec_gp_fault", 1);
  const dec_ud_fault = m.input("dec_ud_fault", 1);
  const dec_pf_fault = m.input("dec_pf_fault", 1);
  const rd_seg_gp_fault = m.input("rd_seg_gp_fault", 1);
  const rd_descriptor_gp_fault = m.input("rd_descriptor_gp_fault", 1);
  const rd_seg_ss_fault = m.input("rd_seg_ss_fault", 1);
  const rd_io_allow_fault = m.input("rd_io_allow_fault", 1);
  const rd_ss_esp_from_tss_fault = m.input("rd_ss_esp_from_tss_fault", 1);
  const exe_div_exception = m.input("exe_div_exception", 1);
  const exe_trigger_gp_fault = m.input("exe_trigger_gp_fault", 1);
  const exe_trigger_ts_fault = m.input("exe_trigger_ts_fault", 1);
  const exe_trigger_ss_fault = m.input("exe_trigger_ss_fault", 1);
  const exe_trigger_np_fault = m.input("exe_trigger_np_fault", 1);
  const exe_trigger_nm_fault = m.input("exe_trigger_nm_fault", 1);
  const exe_trigger_db_fault = m.input("exe_trigger_db_fault", 1);
  const exe_trigger_pf_fault = m.input("exe_trigger_pf_fault", 1);
  const exe_bound_fault = m.input("exe_bound_fault", 1);
  const exe_load_seg_gp_fault = m.input("exe_load_seg_gp_fault", 1);
  const exe_load_seg_ss_fault = m.input("exe_load_seg_ss_fault", 1);
  const exe_load_seg_np_fault = m.input("exe_load_seg_np_fault", 1);
  const wr_debug_init = m.input("wr_debug_init", 1);
  const wr_new_push_ss_fault = m.input("wr_new_push_ss_fault", 1);
  const wr_string_es_fault = m.input("wr_string_es_fault", 1);
  const wr_push_ss_fault = m.input("wr_push_ss_fault", 1);
  const read_ac_fault = m.input("read_ac_fault", 1);
  const read_page_fault = m.input("read_page_fault", 1);
  const write_ac_fault = m.input("write_ac_fault", 1);
  const write_page_fault = m.input("write_page_fault", 1);
  const tlb_code_pf_error_code = m.input("tlb_code_pf_error_code", 16);
  const tlb_check_pf_error_code = m.input("tlb_check_pf_error_code", 16);
  const tlb_write_pf_error_code = m.input("tlb_write_pf_error_code", 16);
  const tlb_read_pf_error_code = m.input("tlb_read_pf_error_code", 16);
  const wr_int = m.input("wr_int", 1);
  const wr_int_soft_int = m.input("wr_int_soft_int", 1);
  const wr_int_soft_int_ib = m.input("wr_int_soft_int_ib", 1);
  const wr_int_vector = m.input("wr_int_vector", 8);
  const wr_exception_external_set = m.input("wr_exception_external_set", 1);
  const wr_exception_finished = m.input("wr_exception_finished", 1);
  const eip = m.input("eip", 32);
  const dec_eip = m.input("dec_eip", 32);
  const rd_eip = m.input("rd_eip", 32);
  const exe_eip = m.input("exe_eip", 32);
  const wr_eip = m.input("wr_eip", 32);
  const rd_consumed = m.input("rd_consumed", 4);
  const exe_consumed = m.input("exe_consumed", 4);
  const wr_consumed = m.input("wr_consumed", 4);
  const rd_dec_is_front = m.input("rd_dec_is_front", 1);
  const rd_is_front = m.input("rd_is_front", 1);
  const exe_is_front = m.input("exe_is_front", 1);
  const wr_is_front = m.input("wr_is_front", 1);
  const interrupt_vector = m.input("interrupt_vector", 8);
  const interrupt_done = m.output("interrupt_done", 1);
  const wr_interrupt_possible = m.input("wr_interrupt_possible", 1);
  const wr_string_in_progress_final = m.input("wr_string_in_progress_final", 1);
  const wr_is_esp_speculative = m.input("wr_is_esp_speculative", 1);
  const real_mode = m.input("real_mode", 1);
  const rd_error_code = m.input("rd_error_code", 16);
  const exe_error_code = m.input("exe_error_code", 16);
  const wr_error_code = m.input("wr_error_code", 16);
  const exc_dec_reset = m.output("exc_dec_reset", 1);
  const exc_micro_reset = m.output("exc_micro_reset", 1);
  const exc_rd_reset = m.output("exc_rd_reset", 1);
  const exc_exe_reset = m.output("exc_exe_reset", 1);
  const exc_wr_reset = m.output("exc_wr_reset", 1);
  const exc_restore_esp = m.output("exc_restore_esp", 1);
  const exc_set_rflag = m.output("exc_set_rflag", 1);
  const exc_debug_start = m.output("exc_debug_start", 1);
  const exc_init = m.output("exc_init", 1);
  const exc_load = m.output("exc_load", 1);
  const exc_eip = m.output("exc_eip", 32);
  const exc_vector = m.output("exc_vector", 8);
  const exc_error_code = m.output("exc_error_code", 16);
  const exc_push_error = m.output("exc_push_error", 1);
  const exc_soft_int = m.output("exc_soft_int", 1);
  const exc_soft_int_ib = m.output("exc_soft_int_ib", 1);
  const exc_pf_read = m.output("exc_pf_read", 1);
  const exc_pf_write = m.output("exc_pf_write", 1);
  const exc_pf_code = m.output("exc_pf_code", 1);
  const exc_pf_check = m.output("exc_pf_check", 1);

  const exception_init = m.wire("exception_init", 1);
  const exception_start = m.wire("exception_start", 1);
  const active_dec = m.wire("active_dec", 1);
  const active_rd = m.wire("active_rd", 1);
  const active_exe = m.wire("active_exe", 1);
  const active_wr = m.wire("active_wr", 1);
  const exception_eip_from_wr = m.wire("exception_eip_from_wr", 32);
  const external = m.wire("external", 1);
  const count = m.wire("count", 2);
  const last_type = m.wire("last_type", 2);
  const trap_eip = m.wire("trap_eip", 32);
  const shutdown = m.wire("shutdown", 1);
  const interrupt_load = m.wire("interrupt_load", 1);
  const interrupt_string_in_progress = m.wire("interrupt_string_in_progress", 1);
  const exc_vector_full = m.wire("exc_vector_full", 9);
  const vector = m.wire("vector", 8);
  const error_code = m.wire("error_code", 16);
  const push_error = m.wire("push_error", 1);
  const class_trap = m.wire("class_trap", 1);
  const class_abort = m.wire("class_abort", 1);
  const exception_type = m.wire("exception_type", 2);
  const shutdown_start = m.wire("shutdown_start", 1);
  const exc_vector_full_to_reg = m.wire("exc_vector_full_to_reg", 9);
  const exc_error_code_to_reg = m.wire("exc_error_code_to_reg", 16);
  const exc_push_error_to_reg = m.wire("exc_push_error_to_reg", 1);
  const exc_soft_int_ib_to_reg = m.wire("exc_soft_int_ib_to_reg", 1);
  const exc_soft_int_to_reg = m.wire("exc_soft_int_to_reg", 1);
  const external_to_reg = m.wire("external_to_reg", 1);
  const count_to_reg = m.wire("count_to_reg", 2);
  const last_type_to_reg = m.wire("last_type_to_reg", 2);
  const exc_eip_to_reg = m.wire("exc_eip_to_reg", 32);
  const shutdown_to_reg = m.wire("shutdown_to_reg", 1);
  const cond_0 = m.wire("cond_0", 1);
  const cond_1 = m.wire("cond_1", 1);
  const cond_2 = m.wire("cond_2", 1);
  const cond_3 = m.wire("cond_3", 1);
  const cond_4 = m.wire("cond_4", 1);
  const cond_5 = m.wire("cond_5", 1);
  const cond_6 = m.wire("cond_6", 1);
  const cond_7 = m.wire("cond_7", 1);
  const cond_8 = m.wire("cond_8", 1);
  const cond_9 = m.wire("cond_9", 1);
  const cond_10 = m.wire("cond_10", 1);
  const cond_11 = m.wire("cond_11", 1);

  m.at(source, 200, () => exc_vector.connect(exc_vector_full.bits(7, 0)));
  m.at(source, 204, () => exception_init.connect(exc_vector_full.bits(8)));
  m.at(source, 206, () => exc_init.connect(exception_init.or(wr_interrupt_possible).or(interrupt_done).or(wr_debug_init)));
  const active_dec_part = exc_init.not();
  const active_dec_part_1 = dec_gp_fault.or(dec_ud_fault).or(dec_pf_fault).and(rd_dec_is_front);
  m.at(source, 208, () => active_dec.connect(active_dec_part_1.and(active_dec_part)));
  const active_rd_part = rd_seg_gp_fault.or(rd_descriptor_gp_fault).or(rd_seg_ss_fault).or(rd_io_allow_fault);
  const active_rd_part_1 = active_rd_part.or(rd_ss_esp_from_tss_fault).or(read_ac_fault).or(read_page_fault);
  m.at(source, 210, () => active_rd.connect(active_rd_part_1.and(rd_is_front).and(active_dec_part)));
  const active_exe_part = exe_div_exception.or(exe_trigger_gp_fault).or(exe_trigger_ts_fault);
  const active_exe_part_1 = active_exe_part.or(exe_trigger_ss_fault).or(exe_trigger_np_fault);
  const active_exe_part_2 = active_exe_part_1.or(exe_trigger_nm_fault).or(exe_trigger_db_fault);
  const active_exe_part_3 = active_exe_part_2.or(exe_trigger_pf_fault).or(exe_bound_fault).or(exe_load_seg_gp_fault);
  const active_exe_part_4 = active_exe_part_3.or(exe_load_seg_ss_fault).or(exe_load_seg_np_fault);
  m.at(source, 213, () => active_exe.connect(active_exe_part_4.and(exe_is_front).and(active_dec_part)));
  const active_wr_part = wr_new_push_ss_fault.or(wr_string_es_fault).or(wr_push_ss_fault);
  const active_wr_part_1 = active_wr_part.or(write_ac_fault).or(write_page_fault).or(wr_int);
  m.at(source, 217, () => active_wr.connect(active_wr_part_1.and(wr_is_front).and(active_dec_part)));
  const exc_pf_read_part = active_rd.and(read_page_fault);
  m.at(source, 221, () => exc_pf_read.connect(exc_pf_read_part));
  const exc_pf_write_part = active_wr.and(write_page_fault);
  m.at(source, 222, () => exc_pf_write.connect(exc_pf_write_part));
  const exc_pf_code_part = active_dec.and(dec_pf_fault);
  m.at(source, 223, () => exc_pf_code.connect(exc_pf_code_part));
  const exc_pf_check_part = active_exe.and(exe_trigger_pf_fault);
  m.at(source, 224, () => exc_pf_check.connect(exc_pf_check_part));
  m.at(source, 332, () => exception_eip_from_wr.connect(wr_eip.sub(m.cat(m.lit(0, 28), wr_consumed)).resize(32)));
  m.at(source, 358, () => vector.connect(m.mux(wr_debug_init, m.lit(1, 8), exc_vector_full.bits(7, 0))));
  const error_code_part = m.mux(vector.neq(m.lit(14, 8)).and(vector.neq(m.lit(8, 8))), m.cat(exc_error_code.bits(15, 1), external), exc_error_code);
  m.at(source, 360, () => error_code.connect(m.mux(real_mode, m.lit(0, 16), error_code_part)));
  const push_error_part = vector.eq(m.lit(14, 8));
  const push_error_part_1 = vector.eq(m.lit(8, 8));
  const push_error_part_2 = push_error_part_1.or(vector.eq(m.lit(10, 8))).or(vector.eq(m.lit(11, 8)));
  const push_error_part_3 = push_error_part_2.or(vector.eq(m.lit(12, 8))).or(vector.eq(m.lit(13, 8)));
  const push_error_part_4 = push_error_part_3.or(push_error_part).or(vector.eq(m.lit(17, 8)));
  m.at(source, 365, () => push_error.connect(real_mode.not().and(push_error_part_4)));
  m.at(source, 371, () => class_trap.connect(vector.eq(m.lit(3, 8)).or(vector.eq(m.lit(4, 8)))));
  m.at(source, 373, () => class_abort.connect(vector.eq(m.lit(18, 8))));
  const exception_type_part = m.mux(push_error_part_1, m.lit(3, 2), m.mux(push_error_part, m.lit(2, 2), m.lit(0, 2)));
  const exception_type_part_1 = vector.eq(m.lit(0, 8)).or(vector.geq(m.lit(10, 8)).and(vector.leq(m.lit(13, 8))));
  m.at(source, 380, () => exception_type.connect(m.mux(exception_type_part_1, m.lit(1, 2), exception_type_part)));
  const shutdown_start_part = count.gt(m.lit(0, 2));
  m.at(source, 386, () => shutdown_start.connect(count.gt(m.lit(2, 2)).or(shutdown_start_part.and(last_type.eq(m.lit(3, 2))))));
  m.at(source, 409, () => exc_debug_start.connect(exc_load.and(vector.eq(m.lit(1, 8))).and(interrupt_load.eq(m.lit(0, 1)))));
  m.at("ao486/autogen/exception.v", 2, () => cond_0.connect(exception_init.or(wr_debug_init)));
  m.at("ao486/autogen/exception.v", 3, () => cond_1.connect(class_trap.not().and(class_abort.not())));
  m.at("ao486/autogen/exception.v", 4, () => cond_2.connect(wr_is_esp_speculative));
  m.at("ao486/autogen/exception.v", 5, () => cond_3.connect(vector.neq(m.lit(1, 8))));
  m.at("ao486/autogen/exception.v", 6, () => cond_4.connect(vector.eq(m.lit(1, 8))));
  m.at("ao486/autogen/exception.v", 7, () => cond_5.connect(wr_debug_init.and(wr_string_in_progress_final.not())));
  m.at("ao486/autogen/exception.v", 8, () => cond_6.connect(wr_debug_init.and(wr_string_in_progress_final)));
  const cond_7_part = last_type.eq(m.lit(2, 2));
  const cond_7_part_1 = exception_type.eq(m.lit(1, 2));
  const cond_7_part_2 = last_type.eq(m.lit(1, 2)).and(cond_7_part_1).or(cond_7_part.and(cond_7_part_1));
  const cond_7_part_3 = cond_7_part_2.or(cond_7_part.and(exception_type.eq(m.lit(2, 2))));
  const cond_7_part_4 = shutdown_start.eq(m.lit(0, 1)).and(shutdown_start_part).and(exception_type.neq(m.lit(3, 2)));
  m.at("ao486/autogen/exception.v", 9, () => cond_7.connect(cond_7_part_4.and(cond_7_part_3)));
  m.at("ao486/autogen/exception.v", 13, () => cond_8.connect(shutdown_start.eq(m.lit(0, 1))));
  m.at("ao486/autogen/exception.v", 14, () => cond_9.connect(shutdown_start));
  m.at("ao486/autogen/exception.v", 15, () => cond_10.connect(shutdown));
  m.at("ao486/autogen/exception.v", 16, () => cond_11.connect(interrupt_done));
  const exc_soft_int_to_reg_part = cond_0.and(cond_7.not()).and(cond_8);
  m.at("ao486/autogen/exception.v", 18, () => exc_soft_int_to_reg.connect(m.mux(exc_soft_int_to_reg_part, m.lit(0, 1), m.mux(cond_11, m.lit(0, 1), exc_soft_int))));
  m.at("ao486/autogen/exception.v", 22, () => exc_push_error_to_reg.connect(m.mux(exc_soft_int_to_reg_part, push_error, m.mux(cond_11, m.lit(0, 1), exc_push_error))));
  m.at("ao486/autogen/exception.v", 26, () => count_to_reg.connect(m.mux(exc_soft_int_to_reg_part, count.add(m.lit(1, 2)).resize(2), count)));
  const exc_eip_to_reg_part = m.mux(interrupt_string_in_progress, exception_eip_from_wr, wr_eip);
  const exc_eip_to_reg_part_1 = cond_0.and(cond_4);
  const exc_eip_to_reg_part_2 = m.mux(exc_eip_to_reg_part_1.and(cond_6), exception_eip_from_wr, m.mux(cond_11, exc_eip_to_reg_part, exc_eip));
  const exc_eip_to_reg_part_3 = m.mux(exc_eip_to_reg_part_1.and(cond_5), wr_eip, exc_eip_to_reg_part_2);
  m.at("ao486/autogen/exception.v", 29, () => exc_eip_to_reg.connect(m.mux(cond_0.and(cond_1.not()), trap_eip, exc_eip_to_reg_part_3)));
  m.at("ao486/autogen/exception.v", 35, () => external_to_reg.connect(m.mux(cond_0, m.lit(1, 1), m.mux(cond_11, m.lit(1, 1), external))));
  m.at("ao486/autogen/exception.v", 39, () => last_type_to_reg.connect(m.mux(exc_soft_int_to_reg_part, exception_type, last_type)));
  const exc_vector_full_to_reg_part = m.mux(cond_11, m.cat(m.lit(0, 1), interrupt_vector), exc_vector_full);
  const exc_vector_full_to_reg_part_1 = m.cat(m.lit(0, 1), vector);
  const exc_vector_full_to_reg_part_2 = cond_0.and(cond_9);
  const exc_vector_full_to_reg_part_3 = m.mux(exc_vector_full_to_reg_part_2, exc_vector_full_to_reg_part_1, exc_vector_full_to_reg_part);
  const exc_vector_full_to_reg_part_4 = m.mux(exc_soft_int_to_reg_part, exc_vector_full_to_reg_part_1, exc_vector_full_to_reg_part_3);
  const exc_vector_full_to_reg_part_5 = cond_0.and(cond_7);
  m.at("ao486/autogen/exception.v", 42, () => exc_vector_full_to_reg.connect(m.mux(exc_vector_full_to_reg_part_5, m.lit(0x108, 9), exc_vector_full_to_reg_part_4)));
  const exc_error_code_to_reg_part = m.mux(exc_soft_int_to_reg_part, error_code, m.mux(cond_11, m.lit(0, 16), exc_error_code));
  m.at("ao486/autogen/exception.v", 48, () => exc_error_code_to_reg.connect(m.mux(exc_vector_full_to_reg_part_5, m.lit(0, 16), exc_error_code_to_reg_part)));
  m.at("ao486/autogen/exception.v", 53, () => exc_soft_int_ib_to_reg.connect(m.mux(exc_soft_int_to_reg_part, m.lit(0, 1), m.mux(cond_11, m.lit(0, 1), exc_soft_int_ib))));
  m.at("ao486/autogen/exception.v", 57, () => shutdown_to_reg.connect(m.mux(exc_vector_full_to_reg_part_2, m.lit(1, 1), shutdown)));
  const exc_set_rflag_part = cond_0.and(cond_1);
  m.at("ao486/autogen/exception.v", 62, () => exc_set_rflag.connect(exc_set_rflag_part.and(cond_3)));
  m.at("ao486/autogen/exception.v", 65, () => exc_dec_reset.connect(m.mux(cond_0, m.lit(1, 1), m.mux(cond_10, m.lit(1, 1), cond_11))));
  m.at("ao486/autogen/exception.v", 70, () => exc_restore_esp.connect(exc_set_rflag_part.and(cond_2)));
  m.at("ao486/autogen/exception.v", 73, () => exc_micro_reset.connect(m.mux(cond_0, m.lit(1, 1), m.mux(cond_10, m.lit(1, 1), cond_11))));
  m.at("ao486/autogen/exception.v", 78, () => exc_wr_reset.connect(m.mux(cond_0, m.lit(1, 1), m.mux(cond_10, m.lit(1, 1), cond_11))));
  m.at("ao486/autogen/exception.v", 83, () => exc_rd_reset.connect(m.mux(cond_0, m.lit(1, 1), m.mux(cond_10, m.lit(1, 1), cond_11))));
  m.at("ao486/autogen/exception.v", 88, () => exc_exe_reset.connect(m.mux(cond_0, m.lit(1, 1), m.mux(cond_10, m.lit(1, 1), cond_11))));
  m.at("ao486/autogen/exception.v", 93, () => exception_start.connect(exc_soft_int_to_reg_part));

  const clk_clock = clk.asClock();
  const exc_vector_full_reg = m.reg("exc_vector_full_reg", 9, { clock: clk_clock });
  m.dontTouch(exc_vector_full_reg);
  exc_vector_full.connect(exc_vector_full_reg);
  const exc_vector_full_part = m.mux(exc_pf_code_part, m.lit(0x10e, 9), exc_vector_full_to_reg);
  const exc_vector_full_part_1 = active_dec.and(dec_ud_fault);
  const exc_vector_full_part_2 = m.mux(exc_vector_full_part_1, m.lit(0x106, 9), exc_vector_full_part);
  const exc_vector_full_part_3 = active_dec.and(dec_gp_fault);
  const exc_vector_full_part_4 = m.mux(exc_vector_full_part_3, m.lit(0x10d, 9), exc_vector_full_part_2);
  const exc_vector_full_part_5 = m.mux(exc_pf_read_part, m.lit(0x10e, 9), exc_vector_full_part_4);
  const exc_vector_full_part_6 = active_rd.and(read_ac_fault);
  const exc_vector_full_part_7 = m.mux(exc_vector_full_part_6, m.lit(0x111, 9), exc_vector_full_part_5);
  const exc_vector_full_part_8 = active_rd.and(rd_ss_esp_from_tss_fault);
  const exc_vector_full_part_9 = m.mux(exc_vector_full_part_8, m.lit(0x10a, 9), exc_vector_full_part_7);
  const exc_vector_full_part_10 = active_rd.and(rd_io_allow_fault);
  const exc_vector_full_part_11 = m.mux(exc_vector_full_part_10, m.lit(0x10d, 9), exc_vector_full_part_9);
  const exc_vector_full_part_12 = active_rd.and(rd_seg_ss_fault);
  const exc_vector_full_part_13 = m.mux(exc_vector_full_part_12, m.lit(0x10c, 9), exc_vector_full_part_11);
  const exc_vector_full_part_14 = active_rd.and(rd_descriptor_gp_fault);
  const exc_vector_full_part_15 = m.mux(exc_vector_full_part_14, m.lit(0x10d, 9), exc_vector_full_part_13);
  const exc_vector_full_part_16 = active_rd.and(rd_seg_gp_fault);
  const exc_vector_full_part_17 = m.mux(exc_vector_full_part_16, m.lit(0x10d, 9), exc_vector_full_part_15);
  const exc_vector_full_part_18 = active_exe.and(exe_load_seg_np_fault);
  const exc_vector_full_part_19 = m.mux(exc_vector_full_part_18, m.lit(0x10b, 9), exc_vector_full_part_17);
  const exc_vector_full_part_20 = active_exe.and(exe_load_seg_ss_fault);
  const exc_vector_full_part_21 = m.mux(exc_vector_full_part_20, m.lit(0x10c, 9), exc_vector_full_part_19);
  const exc_vector_full_part_22 = active_exe.and(exe_load_seg_gp_fault);
  const exc_vector_full_part_23 = m.mux(exc_vector_full_part_22, m.lit(0x10d, 9), exc_vector_full_part_21);
  const exc_vector_full_part_24 = active_exe.and(exe_bound_fault);
  const exc_vector_full_part_25 = m.mux(exc_vector_full_part_24, m.lit(0x105, 9), exc_vector_full_part_23);
  const exc_vector_full_part_26 = m.mux(exc_pf_check_part, m.lit(0x10e, 9), exc_vector_full_part_25);
  const exc_vector_full_part_27 = active_exe.and(exe_trigger_db_fault);
  const exc_vector_full_part_28 = m.mux(exc_vector_full_part_27, m.lit(0x101, 9), exc_vector_full_part_26);
  const exc_vector_full_part_29 = active_exe.and(exe_trigger_nm_fault);
  const exc_vector_full_part_30 = m.mux(exc_vector_full_part_29, m.lit(0x107, 9), exc_vector_full_part_28);
  const exc_vector_full_part_31 = active_exe.and(exe_trigger_np_fault);
  const exc_vector_full_part_32 = m.mux(exc_vector_full_part_31, m.lit(0x10b, 9), exc_vector_full_part_30);
  const exc_vector_full_part_33 = active_exe.and(exe_trigger_ss_fault);
  const exc_vector_full_part_34 = m.mux(exc_vector_full_part_33, m.lit(0x10c, 9), exc_vector_full_part_32);
  const exc_vector_full_part_35 = active_exe.and(exe_trigger_ts_fault);
  const exc_vector_full_part_36 = m.mux(exc_vector_full_part_35, m.lit(0x10a, 9), exc_vector_full_part_34);
  const exc_vector_full_part_37 = active_exe.and(exe_trigger_gp_fault);
  const exc_vector_full_part_38 = m.mux(exc_vector_full_part_37, m.lit(0x10d, 9), exc_vector_full_part_36);
  const exc_vector_full_part_39 = active_exe.and(exe_div_exception);
  const exc_vector_full_part_40 = m.mux(exc_vector_full_part_39, m.lit(0x100, 9), exc_vector_full_part_38);
  const exc_vector_full_part_41 = active_wr.and(wr_int);
  const exc_vector_full_part_42 = m.mux(exc_vector_full_part_41, m.cat(m.lit(0, 1), wr_int_vector), exc_vector_full_part_40);
  const exc_vector_full_part_43 = m.mux(exc_pf_write_part, m.lit(0x10e, 9), exc_vector_full_part_42);
  const exc_vector_full_part_44 = active_wr.and(write_ac_fault);
  const exc_vector_full_part_45 = m.mux(exc_vector_full_part_44, m.lit(0x111, 9), exc_vector_full_part_43);
  const exc_vector_full_part_46 = active_wr.and(wr_push_ss_fault);
  const exc_vector_full_part_47 = m.mux(exc_vector_full_part_46, m.lit(0x10c, 9), exc_vector_full_part_45);
  const exc_vector_full_part_48 = active_wr.and(wr_string_es_fault);
  const exc_vector_full_part_49 = m.mux(exc_vector_full_part_48, m.lit(0x10d, 9), exc_vector_full_part_47);
  const exc_vector_full_part_50 = active_wr.and(wr_new_push_ss_fault);
  const exc_vector_full_part_51 = m.mux(exc_vector_full_part_50, m.lit(0x10c, 9), exc_vector_full_part_49);
  const exc_vector_full_part_52 = rst_n.eq(m.lit(0, 1));
  m.at(source, 228, () => exc_vector_full_reg.connect(m.mux(exc_vector_full_part_52, m.lit(0, 9), exc_vector_full_part_51)));

  const clk_clock_1 = clk.asClock();
  const exc_error_code_reg = m.reg("exc_error_code_reg", 16, { clock: clk_clock_1 });
  m.dontTouch(exc_error_code_reg);
  exc_error_code.connect(exc_error_code_reg);
  const exc_error_code_part = m.mux(exc_pf_code_part, tlb_code_pf_error_code, m.mux(active_dec, m.lit(0, 16), exc_error_code_to_reg));
  const exc_error_code_part_1 = m.mux(exc_pf_read_part, tlb_read_pf_error_code, m.mux(active_rd, rd_error_code, exc_error_code_part));
  const exc_error_code_part_2 = m.mux(exc_vector_full_part_6, m.lit(0, 16), exc_error_code_part_1);
  const exc_error_code_part_3 = m.mux(exc_pf_check_part, tlb_check_pf_error_code, m.mux(active_exe, exe_error_code, exc_error_code_part_2));
  const exc_error_code_part_4 = m.mux(exc_pf_write_part, tlb_write_pf_error_code, m.mux(active_wr, wr_error_code, exc_error_code_part_3));
  const exc_error_code_part_5 = m.mux(exc_vector_full_part_44, m.lit(0, 16), exc_error_code_part_4);
  m.at(source, 267, () => exc_error_code_reg.connect(m.mux(exc_vector_full_part_52, m.lit(0, 16), exc_error_code_part_5)));

  const clk_clock_2 = clk.asClock();
  const exc_push_error_reg = m.reg("exc_push_error_reg", 1, { clock: clk_clock_2 });
  m.dontTouch(exc_push_error_reg);
  exc_push_error.connect(exc_push_error_reg);
  const exc_push_error_part = m.mux(exc_vector_full_part_41, m.lit(0, 1), exc_push_error_to_reg);
  m.at(source, 287, () => exc_push_error_reg.connect(m.mux(exc_vector_full_part_52, m.lit(0, 1), exc_push_error_part)));

  const clk_clock_3 = clk.asClock();
  const exc_soft_int_reg = m.reg("exc_soft_int_reg", 1, { clock: clk_clock_3 });
  m.dontTouch(exc_soft_int_reg);
  exc_soft_int.connect(exc_soft_int_reg);
  const exc_soft_int_part = m.mux(exc_vector_full_part_41, wr_int_soft_int, exc_soft_int_to_reg);
  m.at(source, 293, () => exc_soft_int_reg.connect(m.mux(exc_vector_full_part_52, m.lit(0, 1), exc_soft_int_part)));

  const clk_clock_4 = clk.asClock();
  const exc_soft_int_ib_reg = m.reg("exc_soft_int_ib_reg", 1, { clock: clk_clock_4 });
  m.dontTouch(exc_soft_int_ib_reg);
  exc_soft_int_ib.connect(exc_soft_int_ib_reg);
  const exc_soft_int_ib_part = m.mux(exc_vector_full_part_41, wr_int_soft_int_ib, exc_soft_int_ib_to_reg);
  m.at(source, 299, () => exc_soft_int_ib_reg.connect(m.mux(exc_vector_full_part_52, m.lit(0, 1), exc_soft_int_ib_part)));

  const clk_clock_5 = clk.asClock();
  const exc_load_reg = m.reg("exc_load_reg", 1, { clock: clk_clock_5 });
  m.dontTouch(exc_load_reg);
  exc_load.connect(exc_load_reg);
  m.at(source, 305, () => exc_load_reg.connect(m.mux(exc_vector_full_part_52, m.lit(0, 1), exception_start.or(interrupt_done))));

  const clk_clock_6 = clk.asClock();
  const external_reg = m.reg("external_reg", 1, { clock: clk_clock_6 });
  m.dontTouch(external_reg);
  external.connect(external_reg);
  const external_part = m.mux(wr_exception_external_set, m.lit(1, 1), m.mux(wr_exception_finished, m.lit(0, 1), external_to_reg));
  m.at(source, 314, () => external_reg.connect(m.mux(exc_vector_full_part_52, m.lit(0, 1), external_part)));

  const clk_clock_7 = clk.asClock();
  const count_reg = m.reg("count_reg", 2, { clock: clk_clock_7 });
  m.dontTouch(count_reg);
  count.connect(count_reg);
  m.at(source, 321, () => count_reg.connect(m.mux(exc_vector_full_part_52, m.lit(0, 2), m.mux(wr_exception_finished, m.lit(0, 2), count_to_reg))));

  const clk_clock_8 = clk.asClock();
  const last_type_reg = m.reg("last_type_reg", 2, { clock: clk_clock_8 });
  m.dontTouch(last_type_reg);
  last_type.connect(last_type_reg);
  m.at(source, 327, () => last_type_reg.connect(m.mux(exc_vector_full_part_52, m.lit(0, 2), last_type_to_reg)));

  const clk_clock_9 = clk.asClock();
  const exc_eip_reg = m.reg("exc_eip_reg", 32, { clock: clk_clock_9 });
  m.dontTouch(exc_eip_reg);
  exc_eip.connect(exc_eip_reg);
  const exc_eip_part = m.mux(active_rd, rd_eip.sub(m.cat(m.lit(0, 28), rd_consumed)).resize(32), m.mux(active_dec, eip, exc_eip_to_reg));
  const exc_eip_part_1 = m.mux(active_exe, exe_eip.sub(m.cat(m.lit(0, 28), exe_consumed)).resize(32), exc_eip_part);
  m.at(source, 334, () => exc_eip_reg.connect(m.mux(exc_vector_full_part_52, m.lit(0, 32), m.mux(active_wr, exception_eip_from_wr, exc_eip_part_1))));

  const clk_clock_10 = clk.asClock();
  const trap_eip_reg = m.reg("trap_eip_reg", 32, { clock: clk_clock_10 });
  m.dontTouch(trap_eip_reg);
  trap_eip.connect(trap_eip_reg);
  const trap_eip_part = m.mux(active_exe, exe_eip, m.mux(active_rd, rd_eip, m.mux(active_dec, dec_eip, trap_eip)));
  m.at(source, 343, () => trap_eip_reg.connect(m.mux(exc_vector_full_part_52, m.lit(0, 32), m.mux(active_wr, wr_eip, trap_eip_part))));

  const clk_clock_11 = clk.asClock();
  const shutdown_reg = m.reg("shutdown_reg", 1, { clock: clk_clock_11 });
  m.dontTouch(shutdown_reg);
  shutdown.connect(shutdown_reg);
  m.at(source, 351, () => shutdown_reg.connect(m.mux(exc_vector_full_part_52, m.lit(0, 1), shutdown_to_reg)));

  const clk_clock_12 = clk.asClock();
  const interrupt_done_reg = m.reg("interrupt_done_reg", 1, { clock: clk_clock_12 });
  m.dontTouch(interrupt_done_reg);
  interrupt_done.connect(interrupt_done_reg);
  m.at(source, 392, () => interrupt_done_reg.connect(m.mux(exc_vector_full_part_52, m.lit(0, 1), wr_interrupt_possible)));

  const clk_clock_13 = clk.asClock();
  const interrupt_load_reg = m.reg("interrupt_load_reg", 1, { clock: clk_clock_13 });
  m.dontTouch(interrupt_load_reg);
  interrupt_load.connect(interrupt_load_reg);
  m.at(source, 398, () => interrupt_load_reg.connect(m.mux(exc_vector_full_part_52, m.lit(0, 1), interrupt_done)));

  const clk_clock_14 = clk.asClock();
  const interrupt_string_in_progress_reg = m.reg("interrupt_string_in_progress_reg", 1, { clock: clk_clock_14 });
  m.dontTouch(interrupt_string_in_progress_reg);
  interrupt_string_in_progress.connect(interrupt_string_in_progress_reg);
  const interrupt_string_in_progress_part = m.mux(wr_interrupt_possible, m.lit(0, 1), interrupt_string_in_progress);
  const interrupt_string_in_progress_part_1 = wr_interrupt_possible.and(wr_string_in_progress_final);
  const interrupt_string_in_progress_part_2 = m.mux(interrupt_string_in_progress_part_1, m.lit(1, 1), interrupt_string_in_progress_part);
  m.at(source, 403, () => interrupt_string_in_progress_reg.connect(m.mux(exc_vector_full_part_52, m.lit(0, 1), interrupt_string_in_progress_part_2)));
}));
