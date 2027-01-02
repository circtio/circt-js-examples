// Modified 2027-01-02 by circtio. Translated from W1 RTL to JavaScript for two-state simulation.
// models/cachedir.v:4 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "models/cachedir.v";
export default defineModule("cachedir", m => m.at(source, 4, () => {
  const clock = m.input("clock", 1);
  const enable = m.input("enable", 1);
  const wren_a = m.input("wren_a", 1);
  const address_a = m.input("address_a", 8);
  const data_a = m.input("data_a", 29);
  const q_a = m.output("q_a", 29);
  const wren_b = m.input("wren_b", 1);
  const address_b = m.input("address_b", 8);
  const data_b = m.input("data_b", 29);
  const q_b = m.output("q_b", 29);

  const tags_write_en = m.wire("tags_write_en", 1);
  const tags_write_en_2 = m.wire("tags_write_en_2", 1);
  const tags = m.memory("tags", 29, { depth: 256 });

  tags_write_en.connect(enable.and(wren_a));
  tags_write_en_2.connect(enable.and(wren_b));

  const clock_clock = clock.asClock();
  const q_a_reg = m.reg("q_a_reg", 29, { clock: clock_clock });
  m.dontTouch(q_a_reg);
  q_a.connect(q_a_reg);
  m.at(source, 10, () => q_a_reg.connect(m.mux(enable, tags.read(address_a), q_a)));
  const q_b_reg = m.reg("q_b_reg", 29, { clock: clock_clock });
  m.dontTouch(q_b_reg);
  q_b.connect(q_b_reg);
  m.at(source, 10, () => q_b_reg.connect(m.mux(enable, tags.read(address_b), q_b)));

  tags.write(address_a, data_a, { clock: clock.asClock(), enable: tags_write_en });
  tags.write(address_b, data_b, { clock: clock.asClock(), enable: tags_write_en_2 });
}));
