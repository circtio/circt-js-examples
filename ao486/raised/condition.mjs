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
// ao486/pipeline/condition.v:27 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "ao486/pipeline/condition.v";
export default defineModule("condition", m => m.at(source, 27, () => {
  const oflag = m.input("oflag", 1);
  const cflag = m.input("cflag", 1);
  const sflag = m.input("sflag", 1);
  const zflag = m.input("zflag", 1);
  const pflag = m.input("pflag", 1);
  const index = m.input("index", 4);
  const condition = m.output("condition", 1);

  const condition_part = sflag.xor(oflag);
  const condition_part_1 = condition_part.or(zflag);
  const condition_part_2 = m.mux(index.eq(m.lit(14, 4)), condition_part_1, condition_part_1.not());
  const condition_part_3 = m.mux(index.eq(m.lit(13, 4)), condition_part.not(), condition_part_2);
  const condition_part_4 = m.mux(index.eq(m.lit(11, 4)), pflag.not(), m.mux(index.eq(m.lit(12, 4)), condition_part, condition_part_3));
  const condition_part_5 = m.mux(index.eq(m.lit(9, 4)), sflag.not(), m.mux(index.eq(m.lit(10, 4)), pflag, condition_part_4));
  const condition_part_6 = cflag.or(zflag);
  const condition_part_7 = m.mux(index.eq(m.lit(7, 4)), condition_part_6.not(), m.mux(index.eq(m.lit(8, 4)), sflag, condition_part_5));
  const condition_part_8 = m.mux(index.eq(m.lit(6, 4)), condition_part_6, condition_part_7);
  const condition_part_9 = m.mux(index.eq(m.lit(4, 4)), zflag, m.mux(index.eq(m.lit(5, 4)), zflag.not(), condition_part_8));
  const condition_part_10 = m.mux(index.eq(m.lit(2, 4)), cflag, m.mux(index.eq(m.lit(3, 4)), cflag.not(), condition_part_9));
  m.at(source, 41, () => condition.connect(m.mux(index.eq(m.lit(0, 4)), oflag, m.mux(index.eq(m.lit(1, 4)), oflag.not(), condition_part_10))));
}));
