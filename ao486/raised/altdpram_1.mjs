// Modified 2027-01-02 by circtio. Translated from ao486 RTL to JavaScript for two-state simulation.
// models/altdpram.v:3 (fixed configuration)
// Specialized for subroutine at models/altdpram.v:67.
import { defineModule } from '@circt/circt';

const source = "models/altdpram.v";
export default defineModule("altdpram_1", m => m.at(source, 3, () => {
  const inclock = m.input("inclock", 1);
  const outclock = m.input("outclock", 1);
  const data = m.input("data", 20);
  const rdaddress = m.input("rdaddress", 7);
  const wraddress = m.input("wraddress", 7);
  const wren = m.input("wren", 1);
  const q = m.output("q", 20);
  const aclr = m.input("aclr", 1);
  const byteena = m.input("byteena", 1);
  const inclocken = m.input("inclocken", 1);
  const outclocken = m.input("outclocken", 1);
  const rdaddressstall = m.input("rdaddressstall", 1);
  const rden = m.input("rden", 1);
  const sclr = m.input("sclr", 1);
  const wraddressstall = m.input("wraddressstall", 1);

  const read_word = m.wire("read_word", 20);
  const write_data_reg = m.wire("write_data_reg", 20);
  const write_address_reg = m.wire("write_address_reg", 7);
  const write_enable_reg = m.wire("write_enable_reg", 1);
  const write_byteena_reg = m.wire("write_byteena_reg", 1);
  const cleared = m.wire("cleared", 128);
  const effective_aclr = m.wire("effective_aclr", 1);
  const effective_sclr = m.wire("effective_sclr", 1);
  const effective_inclocken = m.wire("effective_inclocken", 1);
  const effective_outclocken = m.wire("effective_outclocken", 1);
  const effective_rdaddressstall = m.wire("effective_rdaddressstall", 1);
  const effective_wraddressstall = m.wire("effective_wraddressstall", 1);
  const effective_rden = m.wire("effective_rden", 1);
  const effective_byteena = m.wire("effective_byteena", 1);
  const effective_write_address = m.wire("effective_write_address", 7);
  const advance = m.wire("advance", 1);
  const commit_write = m.wire("commit_write", 1);
  const prior_word = m.wire("prior_word", 20);
  const next_word = m.wire("next_word", 20);
  const mem_write_en = m.wire("mem_write_en", 1);
  const mem = m.memory("mem", 20, { depth: 128 });

  m.at(source, 57, () => effective_aclr.connect(aclr.eq(m.lit(1, 1))));
  m.at(source, 58, () => effective_sclr.connect(sclr.eq(m.lit(1, 1))));
  m.at(source, 59, () => effective_inclocken.connect(inclocken.eq(m.lit(0, 1)).not()));
  m.at(source, 60, () => effective_outclocken.connect(outclocken.eq(m.lit(0, 1)).not()));
  m.at(source, 61, () => effective_rdaddressstall.connect(rdaddressstall.eq(m.lit(1, 1))));
  m.at(source, 62, () => effective_wraddressstall.connect(wraddressstall.eq(m.lit(1, 1))));
  m.at(source, 63, () => effective_rden.connect(rden.eq(m.lit(0, 1)).not()));
  m.at(source, 65, () => effective_write_address.connect(write_address_reg));
  m.at(source, 97, () => effective_byteena.connect(byteena.eq(m.lit(0, 1)).not()));
  m.at(source, 99, () => advance.connect(effective_inclocken.and(effective_wraddressstall.not())));
  m.at(source, 100, () => commit_write.connect(advance.and(write_enable_reg)));
  m.at(source, 101, () => prior_word.connect(m.mux(cleared.shr(effective_write_address).bits(0).eq(m.lit(1, 1)), m.lit(0, 20), mem.read(effective_write_address))));
  m.at(source, 103, () => next_word.connect(write_data_reg));
  const mem_write_en_part = effective_sclr.not();
  mem_write_en.connect(effective_aclr.not().and(mem_write_en_part).and(commit_write));
  const read_word_part = m.mux(cleared.shr(rdaddress).bits(0).eq(m.lit(1, 1)), m.lit(0, 20), mem.read(rdaddress));
  const read_word_part_1 = commit_write.and(rdaddress.eq(effective_write_address));
  const read_word_part_2 = effective_outclocken.and(effective_rdaddressstall.not()).and(effective_rden);
  m.at(source, 133, () => read_word.connect(m.mux(read_word_part_2, m.mux(read_word_part_1, next_word, read_word_part), m.lit(0, 20))));
  m.at(source, 142, () => q.connect(read_word));

  const inclock_clock = inclock.asClock();
  const cleared_reg = m.reg("cleared_reg", 128, { clock: inclock_clock, reset: aclr.asAsyncReset(), init: 0xffffffffffffffffffffffffffffffffn });
  m.dontTouch(cleared_reg);
  cleared.connect(cleared_reg);
  const cleared_part = cleared.and(m.lit(1, 128).shlWrap(effective_write_address).not());
  const cleared_part_1 = m.mux(write_enable_reg, cleared_part.or(m.lit(0, 128).shlWrap(effective_write_address)), cleared);
  m.at(source, 110, () => cleared_reg.connect(m.mux(effective_sclr, m.lit(0xffffffffffffffffffffffffffffffffn, 128), m.mux(advance, cleared_part_1, cleared))));
  const write_data_reg_reg = m.reg("write_data_reg_reg", 20, { clock: inclock_clock, reset: aclr.asAsyncReset(), init: 0 });
  m.dontTouch(write_data_reg_reg);
  write_data_reg.connect(write_data_reg_reg);
  m.at(source, 110, () => write_data_reg_reg.connect(m.mux(effective_sclr, m.lit(0, 20), m.mux(advance, data, write_data_reg))));
  const write_address_reg_reg = m.reg("write_address_reg_reg", 7, { clock: inclock_clock, reset: aclr.asAsyncReset(), init: 0 });
  m.dontTouch(write_address_reg_reg);
  write_address_reg.connect(write_address_reg_reg);
  m.at(source, 110, () => write_address_reg_reg.connect(m.mux(effective_sclr, m.lit(0, 7), m.mux(advance, wraddress, write_address_reg))));
  const write_enable_reg_reg = m.reg("write_enable_reg_reg", 1, { clock: inclock_clock, reset: aclr.asAsyncReset(), init: 0 });
  m.dontTouch(write_enable_reg_reg);
  write_enable_reg.connect(write_enable_reg_reg);
  m.at(source, 110, () => write_enable_reg_reg.connect(m.mux(effective_sclr, m.lit(0, 1), m.mux(advance, wren, write_enable_reg))));
  const write_byteena_reg_reg = m.reg("write_byteena_reg_reg", 1, { clock: inclock_clock, reset: aclr.asAsyncReset(), init: 1 });
  m.dontTouch(write_byteena_reg_reg);
  write_byteena_reg.connect(write_byteena_reg_reg);
  m.at(source, 110, () => write_byteena_reg_reg.connect(m.mux(effective_sclr, m.lit(1, 1), m.mux(advance, effective_byteena, write_byteena_reg))));

  mem.write(effective_write_address, next_word, { clock: inclock.asClock(), enable: mem_write_en });
}));
