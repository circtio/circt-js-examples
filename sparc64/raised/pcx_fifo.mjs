// Modified 2027-01-02 by circtio. Translated from W1 RTL to JavaScript for two-state simulation.
// models/pcx_fifo.v:4 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "models/pcx_fifo.v";
export default defineModule("pcx_fifo", m => m.at(source, 4, () => {
  const aclr = m.input("aclr", 1);
  const clock = m.input("clock", 1);
  const data = m.input("data", 130);
  const rdreq = m.input("rdreq", 1);
  const wrreq = m.input("wrreq", 1);
  const empty = m.output("empty", 1);
  const q = m.output("q", 130);

  const rd_ptr = m.wire("rd_ptr", 5);
  const wr_ptr = m.wire("wr_ptr", 5);
  const count = m.wire("count", 6);
  const pop = m.wire("pop", 1);
  const push = m.wire("push", 1);
  const words_write_en = m.wire("words_write_en", 1);
  const words = m.memory("words", 130, { depth: 32 });

  m.at(source, 13, () => pop.connect(rdreq.and(empty.not())));
  m.at(source, 14, () => push.connect(wrreq.and(pop.or(count.lt(m.lit(32, 6))))));
  m.at(source, 16, () => empty.connect(count.resize(32).eq(m.lit(0, 32))));
  m.at(source, 17, () => q.connect(m.mux(empty, m.lit(0, 130), words.read(rd_ptr))));
  const words_write_en_part = aclr.not();
  words_write_en.connect(words_write_en_part.and(push));

  const clock_clock = clock.asClock();
  const rd_ptr_reg = m.reg("rd_ptr_reg", 5, { clock: clock_clock, reset: aclr.asAsyncReset(), init: 0 });
  m.dontTouch(rd_ptr_reg);
  rd_ptr.connect(rd_ptr_reg);
  m.at(source, 23, () => rd_ptr_reg.connect(m.mux(pop, rd_ptr.add(m.lit(1, 5)).resize(5), rd_ptr)));
  const wr_ptr_reg = m.reg("wr_ptr_reg", 5, { clock: clock_clock, reset: aclr.asAsyncReset(), init: 0 });
  m.dontTouch(wr_ptr_reg);
  wr_ptr.connect(wr_ptr_reg);
  m.at(source, 23, () => wr_ptr_reg.connect(m.mux(push, wr_ptr.add(m.lit(1, 5)).resize(5), wr_ptr)));
  const count_reg = m.reg("count_reg", 6, { clock: clock_clock, reset: aclr.asAsyncReset(), init: 0 });
  m.dontTouch(count_reg);
  count.connect(count_reg);
  const count_part = pop.not();
  const count_part_1 = push.and(count_part);
  const count_part_2 = push.not();
  const count_part_3 = count_part_2.and(pop);
  m.at(source, 23, () => count_reg.connect(m.mux(count_part_3, count.sub(m.lit(1, 6)).resize(6), m.mux(count_part_1, count.add(m.lit(1, 6)).resize(6), count))));

  words.write(wr_ptr, data, { clock: clock.asClock(), enable: words_write_en });
}));
