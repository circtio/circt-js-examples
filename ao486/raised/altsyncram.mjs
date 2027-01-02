// Modified 2027-01-02 by circtio. Translated from ao486 RTL to JavaScript for two-state simulation.
// models/altsyncram.v:3 (fixed configuration)
// Specialized for subroutine at models/altsyncram.v:72.
import { defineModule } from '@circt/circt';

const source = "models/altsyncram.v";
export default defineModule("altsyncram", m => m.at(source, 3, () => {
  const BYTE_WIDTH_A = 8;

  const address_a = m.input("address_a", 10);
  const address_b = m.input("address_b", 10);
  const clock0 = m.input("clock0", 1);
  const clock1 = m.input("clock1", 1);
  const clocken0 = m.input("clocken0", 1);
  const clocken1 = m.input("clocken1", 1);
  const clocken2 = m.input("clocken2", 1);
  const clocken3 = m.input("clocken3", 1);
  const data_a = m.input("data_a", 32);
  const data_b = m.input("data_b", 32);
  const byteena_a = m.input("byteena_a", 4);
  const byteena_b = m.input("byteena_b", 1);
  const wren_a = m.input("wren_a", 1);
  const wren_b = m.input("wren_b", 1);
  const aclr0 = m.input("aclr0", 1);
  const aclr1 = m.input("aclr1", 1);
  const addressstall_a = m.input("addressstall_a", 1);
  const addressstall_b = m.input("addressstall_b", 1);
  const rden_a = m.input("rden_a", 1);
  const rden_b = m.input("rden_b", 1);
  const q_a = m.output("q_a", 32);
  const q_b = m.output("q_b", 32);
  const eccstatus = m.output("eccstatus", 1);

  const q_a_word = m.wire("q_a_word", 32);
  const q_b_word = m.wire("q_b_word", 32);
  const address_b_reg_clock0 = m.wire("address_b_reg_clock0", 10);
  const address_b_reg_clock1 = m.wire("address_b_reg_clock1", 10);
  const cleared = m.wire("cleared", 0x400);
  const write_a = m.wire("write_a", 1);
  const prior_word_a = m.wire("prior_word_a", 32);
  const next_word_a = m.wire("next_word_a", 32);
  const mem_write_en = m.wire("mem_write_en", 1);
  const mem = m.memory("mem", 32, { depth: 1024 });

  const write_a_part = addressstall_a.not();
  m.at(source, 112, () => write_a.connect(clocken0.and(write_a_part).and(wren_a)));
  m.at(source, 113, () => prior_word_a.connect(m.mux(cleared.shr(address_a).bits(0).eq(m.lit(1, 1)), m.lit(0, 32), mem.read(address_a))));
  const next_word_a_part = byteena_a.bits(0);
  const next_word_a_part_1 = m.mux(next_word_a_part, m.cat(prior_word_a.bits(31, 8), data_a.bits(7, 0)), prior_word_a);
  const next_word_a_part_2 = m.cat(next_word_a_part_1.bits(31, 16), data_a.bits(15, 8), next_word_a_part_1.bits(7, 0));
  const next_word_a_part_3 = byteena_a.bits(1);
  const next_word_a_part_4 = m.mux(next_word_a_part_3, next_word_a_part_2, next_word_a_part_1);
  const next_word_a_part_5 = m.cat(next_word_a_part_4.bits(31, 24), data_a.bits(23, 16), next_word_a_part_4.bits(15, 0));
  const next_word_a_part_6 = byteena_a.bits(2);
  const next_word_a_part_7 = m.mux(next_word_a_part_6, next_word_a_part_5, next_word_a_part_4);
  const next_word_a_part_8 = byteena_a.bits(3);
  m.at(source, 115, () => next_word_a.connect(m.mux(next_word_a_part_8, m.cat(data_a.bits(31, 24), next_word_a_part_7.bits(23, 0)), next_word_a_part_7)));
  mem_write_en.connect(aclr0.neq(m.lit(1, 1)).and(write_a));
  const q_a_word_part = clocken2.and(write_a_part).and(rden_a);
  m.at(source, 147, () => q_a_word.connect(m.mux(q_a_word_part, m.mux(write_a, next_word_a, prior_word_a), m.lit(0, 32))));
  const q_b_word_part = m.mux(cleared.shr(address_b_reg_clock0).bits(0).eq(m.lit(1, 1)), m.lit(0, 32), mem.read(address_b_reg_clock0));
  const q_b_word_part_1 = addressstall_b.not();
  const q_b_word_part_2 = clocken3.and(q_b_word_part_1).and(rden_b);
  m.at(source, 156, () => q_b_word.connect(m.mux(q_b_word_part_2, q_b_word_part, m.lit(0, 32))));
  m.at(source, 173, () => q_a.connect(q_a_word));
  m.at(source, 174, () => q_b.connect(q_b_word));
  m.at(source, 175, () => eccstatus.connect(m.lit(0, 1)));

  const clock0_clock = clock0.asClock();
  const cleared_reg = m.reg("cleared_reg", 0x400, { clock: clock0_clock, reset: aclr0.asAsyncReset(), init: 0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffn });
  m.dontTouch(cleared_reg);
  cleared.connect(cleared_reg);
  const cleared_part = cleared.and(m.lit(1, 0x400).shlWrap(address_a).not()).or(m.lit(0, 0x400).shlWrap(address_a));
  m.at(source, 122, () => cleared_reg.connect(m.mux(write_a, cleared_part, cleared)));
  const address_b_reg_clock0_reg = m.reg("address_b_reg_clock0_reg", 10, { clock: clock0_clock, reset: aclr0.asAsyncReset(), init: 0 });
  m.dontTouch(address_b_reg_clock0_reg);
  address_b_reg_clock0.connect(address_b_reg_clock0_reg);
  const address_b_reg_clock0_part = clocken0.and(q_b_word_part_1);
  m.at(source, 122, () => address_b_reg_clock0_reg.connect(m.mux(address_b_reg_clock0_part, address_b, address_b_reg_clock0)));

  const clock1_clock = clock1.asClock();
  const address_b_reg_clock1_reg = m.reg("address_b_reg_clock1_reg", 10, { clock: clock1_clock, reset: aclr1.asAsyncReset(), init: 0 });
  m.dontTouch(address_b_reg_clock1_reg);
  address_b_reg_clock1.connect(address_b_reg_clock1_reg);
  m.at(source, 137, () => address_b_reg_clock1_reg.connect(address_b_reg_clock1));

  mem.write(address_a, next_word_a, { clock: clock0.asClock(), enable: mem_write_en });
}));
