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
// common/simple_mult.v:27 (reusable configuration)
import { defineModule } from '@circt/circt';

const source = "common/simple_mult.v";
export default defineModule("simple_mult", { widtha: 33, widthb: 33, widthp: 66 }, (m, p) => m.at(source, 27, () => {
  const clk = m.input("clk", 1);
  const a = m.input("a", p.widtha);
  const b = m.input("b", p.widthb);
  const out = m.output("out", p.widthp);

  const a_reg = m.wire("a_reg", p.widtha);
  const b_reg = m.wire("b_reg", p.widthb);
  const out_1 = m.wire("out_1", p.widthp);
  const mult_out = m.wire("mult_out", p.widthp);

  m.at(source, 46, () => out.connect(out_1));
  const mult_out_part = b_reg.asSInt().resize(Math.max(p.widtha, p.widthb, p.widthp)).asUInt();
  const mult_out_part_1 = a_reg.asSInt().resize(Math.max(p.widtha, p.widthb, p.widthp)).asUInt();
  const mult_out_part_2 = mult_out_part_1.mul(mult_out_part).resize(Math.max(p.widtha, p.widthb, p.widthp));
  m.at(source, 49, () => mult_out.connect(mult_out_part_2.asSInt().resize(p.widthp).asUInt()));

  const clk_clock = clk.asClock();
  const a_reg_reg = m.reg("a_reg_reg", p.widtha, { clock: clk_clock });
  m.dontTouch(a_reg_reg);
  a_reg.connect(a_reg_reg);
  m.at(source, 51, () => a_reg_reg.connect(a));
  const b_reg_reg = m.reg("b_reg_reg", p.widthb, { clock: clk_clock });
  m.dontTouch(b_reg_reg);
  b_reg.connect(b_reg_reg);
  m.at(source, 51, () => b_reg_reg.connect(b));
  const out_1_reg = m.reg("out_1_reg", p.widthp, { clock: clk_clock });
  m.dontTouch(out_1_reg);
  out_1.connect(out_1_reg);
  m.at(source, 51, () => out_1_reg.connect(mult_out));
}));
