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
// ao486/memory/tlb_memtype.v:29 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "ao486/memory/tlb_memtype.v";
export default defineModule("tlb_memtype", m => m.at(source, 29, () => {
  const physical = m.input("physical", 32);
  const cache_disable = m.output("cache_disable", 1);
  const write_transparent = m.output("write_transparent", 1);

  const _unused_ok = m.wire("_unused_ok", 1);

  const cache_disable_part = physical.bits(31, 4);
  m.at(source, 38, () => cache_disable.connect(cache_disable_part.geq(m.lit(0xa000, 28)).and(cache_disable_part.lt(m.lit(0xc000, 28)))));
  m.at(source, 40, () => write_transparent.connect(cache_disable_part.geq(m.lit(0xa000, 28)).and(cache_disable_part.lt(m.lit(0xc000, 28)))));
  m.at(source, 45, () => _unused_ok.connect(m.cat(m.lit(0, 1), physical.bits(3, 0), m.lit(0, 1)).andR()));
}));
