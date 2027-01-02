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
// ao486/global_regs.v:29 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "ao486/global_regs.v";
export default defineModule("global_regs", m => m.at(source, 29, () => {
  const clk = m.input("clk", 1);
  const rst_n = m.input("rst_n", 1);
  const glob_param_1_set = m.input("glob_param_1_set", 1);
  const glob_param_1_value = m.input("glob_param_1_value", 32);
  const glob_param_2_set = m.input("glob_param_2_set", 1);
  const glob_param_2_value = m.input("glob_param_2_value", 32);
  const glob_param_3_set = m.input("glob_param_3_set", 1);
  const glob_param_3_value = m.input("glob_param_3_value", 32);
  const glob_param_4_set = m.input("glob_param_4_set", 1);
  const glob_param_4_value = m.input("glob_param_4_value", 32);
  const glob_param_5_set = m.input("glob_param_5_set", 1);
  const glob_param_5_value = m.input("glob_param_5_value", 32);
  const glob_descriptor_set = m.input("glob_descriptor_set", 1);
  const glob_descriptor_value = m.input("glob_descriptor_value", 64);
  const glob_descriptor_2_set = m.input("glob_descriptor_2_set", 1);
  const glob_descriptor_2_value = m.input("glob_descriptor_2_value", 64);
  const glob_param_1 = m.output("glob_param_1", 32);
  const glob_param_2 = m.output("glob_param_2", 32);
  const glob_param_3 = m.output("glob_param_3", 32);
  const glob_param_4 = m.output("glob_param_4", 32);
  const glob_param_5 = m.output("glob_param_5", 32);
  const glob_descriptor = m.output("glob_descriptor", 64);
  const glob_descriptor_2 = m.output("glob_descriptor_2", 64);
  const glob_desc_base = m.output("glob_desc_base", 32);
  const glob_desc_limit = m.output("glob_desc_limit", 32);
  const glob_desc_2_limit = m.output("glob_desc_2_limit", 32);

  const glob_desc_limit_part = glob_descriptor.bits(15, 0);
  const glob_desc_limit_part_1 = glob_descriptor.bits(51, 48);
  const glob_desc_limit_part_2 = m.cat(m.lit(0, 12), glob_desc_limit_part_1, glob_desc_limit_part);
  const glob_desc_limit_part_3 = m.cat(glob_desc_limit_part_1, glob_desc_limit_part, m.lit(0xfff, 12));
  m.at(source, 71, () => glob_desc_limit.connect(m.mux(glob_descriptor.bits(55), glob_desc_limit_part_3, glob_desc_limit_part_2)));
  m.at(source, 72, () => glob_desc_base.connect(m.cat(glob_descriptor.bits(63, 56), glob_descriptor.bits(39, 16))));
  const glob_desc_2_limit_part = glob_descriptor_2.bits(15, 0);
  const glob_desc_2_limit_part_1 = glob_descriptor_2.bits(51, 48);
  const glob_desc_2_limit_part_2 = m.cat(m.lit(0, 12), glob_desc_2_limit_part_1, glob_desc_2_limit_part);
  const glob_desc_2_limit_part_3 = m.cat(glob_desc_2_limit_part_1, glob_desc_2_limit_part, m.lit(0xfff, 12));
  m.at(source, 74, () => glob_desc_2_limit.connect(m.mux(glob_descriptor_2.bits(55), glob_desc_2_limit_part_3, glob_desc_2_limit_part_2)));

  const clk_clock = clk.asClock();
  const glob_param_1_reg = m.reg("glob_param_1_reg", 32, { clock: clk_clock });
  m.dontTouch(glob_param_1_reg);
  glob_param_1.connect(glob_param_1_reg);
  const glob_param_1_part = rst_n.eq(m.lit(0, 1));
  m.at(source, 79, () => glob_param_1_reg.connect(m.mux(glob_param_1_part, m.lit(0, 32), m.mux(glob_param_1_set, glob_param_1_value, glob_param_1))));

  const clk_clock_1 = clk.asClock();
  const glob_param_2_reg = m.reg("glob_param_2_reg", 32, { clock: clk_clock_1 });
  m.dontTouch(glob_param_2_reg);
  glob_param_2.connect(glob_param_2_reg);
  m.at(source, 84, () => glob_param_2_reg.connect(m.mux(glob_param_1_part, m.lit(0, 32), m.mux(glob_param_2_set, glob_param_2_value, glob_param_2))));

  const clk_clock_2 = clk.asClock();
  const glob_param_3_reg = m.reg("glob_param_3_reg", 32, { clock: clk_clock_2 });
  m.dontTouch(glob_param_3_reg);
  glob_param_3.connect(glob_param_3_reg);
  m.at(source, 89, () => glob_param_3_reg.connect(m.mux(glob_param_1_part, m.lit(0, 32), m.mux(glob_param_3_set, glob_param_3_value, glob_param_3))));

  const clk_clock_3 = clk.asClock();
  const glob_param_4_reg = m.reg("glob_param_4_reg", 32, { clock: clk_clock_3 });
  m.dontTouch(glob_param_4_reg);
  glob_param_4.connect(glob_param_4_reg);
  m.at(source, 94, () => glob_param_4_reg.connect(m.mux(glob_param_1_part, m.lit(0, 32), m.mux(glob_param_4_set, glob_param_4_value, glob_param_4))));

  const clk_clock_4 = clk.asClock();
  const glob_param_5_reg = m.reg("glob_param_5_reg", 32, { clock: clk_clock_4 });
  m.dontTouch(glob_param_5_reg);
  glob_param_5.connect(glob_param_5_reg);
  m.at(source, 99, () => glob_param_5_reg.connect(m.mux(glob_param_1_part, m.lit(0, 32), m.mux(glob_param_5_set, glob_param_5_value, glob_param_5))));

  const clk_clock_5 = clk.asClock();
  const glob_descriptor_reg = m.reg("glob_descriptor_reg", 64, { clock: clk_clock_5 });
  m.dontTouch(glob_descriptor_reg);
  glob_descriptor.connect(glob_descriptor_reg);
  const glob_descriptor_part = m.mux(glob_descriptor_set, glob_descriptor_value, glob_descriptor);
  m.at(source, 104, () => glob_descriptor_reg.connect(m.mux(glob_param_1_part, m.lit(0, 64), glob_descriptor_part)));

  const clk_clock_6 = clk.asClock();
  const glob_descriptor_2_reg = m.reg("glob_descriptor_2_reg", 64, { clock: clk_clock_6 });
  m.dontTouch(glob_descriptor_2_reg);
  glob_descriptor_2.connect(glob_descriptor_2_reg);
  const glob_descriptor_2_part = m.mux(glob_descriptor_2_set, glob_descriptor_2_value, glob_descriptor_2);
  m.at(source, 109, () => glob_descriptor_2_reg.connect(m.mux(glob_param_1_part, m.lit(0, 64), glob_descriptor_2_part)));
}));
