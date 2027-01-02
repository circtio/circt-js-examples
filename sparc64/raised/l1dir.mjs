// Modified 2027-01-02 by circtio. Translated from W1 RTL to JavaScript for two-state simulation.
// os2wb/l1dir.v:1 (fixed configuration)
import { defineModule } from '@circt/circt';
import l1ddirModule from './l1ddir.mjs';
import l1idirModule from './l1idir.mjs';
import st2Module from './st2.mjs';

const source = "os2wb/l1dir.v";
export default defineModule("l1dir", m => m.at(source, 1, () => {
  const clk = m.input("clk", 1);
  const reset = m.input("reset", 1);
  const cpu = m.input("cpu", 1);
  const strobe = m.input("strobe", 1);
  const way = m.input("way", 2);
  const address = m.input("address", 40);
  const load = m.input("load", 1);
  const ifill = m.input("ifill", 1);
  const store = m.input("store", 1);
  const cas = m.input("cas", 1);
  const swap = m.input("swap", 1);
  const strload = m.input("strload", 1);
  const strstore = m.input("strstore", 1);
  const cacheable = m.input("cacheable", 1);
  const prefetch = m.input("prefetch", 1);
  const invalidate = m.input("invalidate", 1);
  const blockstore = m.input("blockstore", 1);
  const inval_vect0 = m.output("inval_vect0", 112);
  const inval_vect1 = m.output("inval_vect1", 112);
  const othercachehit = m.output("othercachehit", 2);
  const othercpuhit = m.output("othercpuhit", 2);
  const wayval0 = m.output("wayval0", 2);
  const wayval1 = m.output("wayval1", 2);
  const ready = m.output("ready", 1);

  const rdy = m.wire("rdy", 4);
  const dquery0 = m.wire("dquery0", 1);
  const dquery1 = m.wire("dquery1", 1);
  const dalloc0 = m.wire("dalloc0", 1);
  const dalloc1 = m.wire("dalloc1", 1);
  const ddealloc0 = m.wire("ddealloc0", 1);
  const ddealloc1 = m.wire("ddealloc1", 1);
  const iquery0 = m.wire("iquery0", 1);
  const iquery1 = m.wire("iquery1", 1);
  const ialloc0 = m.wire("ialloc0", 1);
  const ialloc1 = m.wire("ialloc1", 1);
  const idealloc0 = m.wire("idealloc0", 1);
  const idealloc1 = m.wire("idealloc1", 1);
  const cpu0_dhit0 = m.wire("cpu0_dhit0", 3);
  const cpu0_dhit1 = m.wire("cpu0_dhit1", 3);
  const cpu1_dhit0 = m.wire("cpu1_dhit0", 3);
  const cpu1_dhit1 = m.wire("cpu1_dhit1", 3);
  const cpu0_ihit = m.wire("cpu0_ihit", 3);
  const cpu1_ihit = m.wire("cpu1_ihit", 3);
  const invalidate_d = m.wire("invalidate_d", 1);
  const invalidate_i = m.wire("invalidate_i", 1);
  const ifill_d = m.wire("ifill_d", 1);
  const load_d = m.wire("load_d", 1);
  const cacheable_d = m.wire("cacheable_d", 1);
  const cpu_d = m.wire("cpu_d", 1);
  const address_d = m.wire("address_d", 40);
  const strobe_d = m.wire("strobe_d", 1);
  const strobe_d1 = m.wire("strobe_d1", 1);
  const strobe_d2 = m.wire("strobe_d2", 1);
  const ILA_DATA = m.wire("ILA_DATA", 150);
  const cpu0_ddir_index = m.wire("cpu0_ddir_index", 7);
  const cpu0_ddir_tag = m.wire("cpu0_ddir_tag", 29);
  const cpu0_ddir_invalidate = m.wire("cpu0_ddir_invalidate", 1);
  const cpu0_ddir_ready = m.wire("cpu0_ddir_ready", 1);
  const cpu1_ddir_index = m.wire("cpu1_ddir_index", 7);
  const cpu1_ddir_tag = m.wire("cpu1_ddir_tag", 29);
  const cpu1_ddir_invalidate = m.wire("cpu1_ddir_invalidate", 1);
  const cpu1_ddir_ready = m.wire("cpu1_ddir_ready", 1);
  const cpu0_idir_index = m.wire("cpu0_idir_index", 7);
  const cpu0_idir_tag = m.wire("cpu0_idir_tag", 28);
  const cpu0_idir_invalidate = m.wire("cpu0_idir_invalidate", 1);
  const cpu0_idir_ready = m.wire("cpu0_idir_ready", 1);
  const cpu1_idir_index = m.wire("cpu1_idir_index", 7);
  const cpu1_idir_tag = m.wire("cpu1_idir_tag", 28);
  const cpu1_idir_invalidate = m.wire("cpu1_idir_invalidate", 1);
  const cpu1_idir_ready = m.wire("cpu1_idir_ready", 1);
  const st2_inst_storage_enable = m.wire("st2_inst_storage_enable", 1);
  const inval_vect0_3_0 = m.wire("inval_vect0_3_0", 4);
  const inval_vect0_7_4 = m.wire("inval_vect0_7_4", 4);
  const inval_vect0_34_32 = m.wire("inval_vect0_34_32", 3);
  const inval_vect0_37_35 = m.wire("inval_vect0_37_35", 3);
  const inval_vect0_59_56 = m.wire("inval_vect0_59_56", 4);
  const inval_vect0_63_60 = m.wire("inval_vect0_63_60", 4);
  const inval_vect0_90_88 = m.wire("inval_vect0_90_88", 3);
  const inval_vect0_93_91 = m.wire("inval_vect0_93_91", 3);
  const inval_vect1_34_32 = m.wire("inval_vect1_34_32", 3);
  const inval_vect1_37_35 = m.wire("inval_vect1_37_35", 3);
  const inval_vect1_90_88 = m.wire("inval_vect1_90_88", 3);
  const inval_vect1_93_91 = m.wire("inval_vect1_93_91", 3);
  const othercachehit_0_0 = m.wire("othercachehit_0_0", 1);
  const othercachehit_1_1 = m.wire("othercachehit_1_1", 1);
  const othercpuhit_0_0 = m.wire("othercpuhit_0_0", 1);
  const othercpuhit_1_1 = m.wire("othercpuhit_1_1", 1);
  const ILA_DATA_69_62 = m.wire("ILA_DATA_69_62", 8);
  const ILA_DATA_75_70 = m.wire("ILA_DATA_75_70", 6);
  const ILA_DATA_83_76 = m.wire("ILA_DATA_83_76", 8);
  const ILA_DATA_89_84 = m.wire("ILA_DATA_89_84", 6);
  const ILA_DATA_97_90 = m.wire("ILA_DATA_97_90", 8);
  const ILA_DATA_103_98 = m.wire("ILA_DATA_103_98", 6);
  const ILA_DATA_111_104 = m.wire("ILA_DATA_111_104", 8);
  const ILA_DATA_117_112 = m.wire("ILA_DATA_117_112", 6);

  const cpu0_ddir = m.instance("cpu0_ddir", l1ddirModule);
  cpu0_ddir.field("clk").connect(clk);
  cpu0_ddir.field("reset").connect(reset);
  cpu0_ddir.field("index").connect(cpu0_ddir_index);
  cpu0_ddir.field("way").connect(way);
  cpu0_ddir.field("tag").connect(cpu0_ddir_tag);
  cpu0_ddir.field("strobe").connect(strobe);
  cpu0_ddir.field("query").connect(dquery0);
  cpu0_ddir.field("allocate").connect(dalloc0);
  cpu0_ddir.field("deallocate").connect(ddealloc0);
  cpu0_ddir.field("dualdealloc").connect(ifill);
  cpu0_ddir.field("invalidate").connect(cpu0_ddir_invalidate);
  cpu0_dhit0.connect(cpu0_ddir.field("hit0"));
  cpu0_dhit1.connect(cpu0_ddir.field("hit1"));
  cpu0_ddir_ready.connect(cpu0_ddir.field("ready"));

  const cpu1_ddir = m.instance("cpu1_ddir", l1ddirModule);
  cpu1_ddir.field("clk").connect(clk);
  cpu1_ddir.field("reset").connect(reset);
  cpu1_ddir.field("index").connect(cpu1_ddir_index);
  cpu1_ddir.field("way").connect(way);
  cpu1_ddir.field("tag").connect(cpu1_ddir_tag);
  cpu1_ddir.field("strobe").connect(strobe);
  cpu1_ddir.field("query").connect(dquery1);
  cpu1_ddir.field("allocate").connect(dalloc1);
  cpu1_ddir.field("deallocate").connect(ddealloc1);
  cpu1_ddir.field("dualdealloc").connect(ifill);
  cpu1_ddir.field("invalidate").connect(cpu1_ddir_invalidate);
  cpu1_dhit0.connect(cpu1_ddir.field("hit0"));
  cpu1_dhit1.connect(cpu1_ddir.field("hit1"));
  cpu1_ddir_ready.connect(cpu1_ddir.field("ready"));

  const cpu0_idir = m.instance("cpu0_idir", l1idirModule);
  cpu0_idir.field("clk").connect(clk);
  cpu0_idir.field("reset").connect(reset);
  cpu0_idir.field("index").connect(cpu0_idir_index);
  cpu0_idir.field("way").connect(way);
  cpu0_idir.field("tag").connect(cpu0_idir_tag);
  cpu0_idir.field("strobe").connect(strobe);
  cpu0_idir.field("query").connect(iquery0);
  cpu0_idir.field("allocate").connect(ialloc0);
  cpu0_idir.field("deallocate").connect(idealloc0);
  cpu0_idir.field("invalidate").connect(cpu0_idir_invalidate);
  cpu0_ihit.connect(cpu0_idir.field("hit"));
  cpu0_idir_ready.connect(cpu0_idir.field("ready"));

  const cpu1_idir = m.instance("cpu1_idir", l1idirModule);
  cpu1_idir.field("clk").connect(clk);
  cpu1_idir.field("reset").connect(reset);
  cpu1_idir.field("index").connect(cpu1_idir_index);
  cpu1_idir.field("way").connect(way);
  cpu1_idir.field("tag").connect(cpu1_idir_tag);
  cpu1_idir.field("strobe").connect(strobe);
  cpu1_idir.field("query").connect(iquery1);
  cpu1_idir.field("allocate").connect(ialloc1);
  cpu1_idir.field("deallocate").connect(idealloc1);
  cpu1_idir.field("invalidate").connect(cpu1_idir_invalidate);
  cpu1_ihit.connect(cpu1_idir.field("hit"));
  cpu1_idir_ready.connect(cpu1_idir.field("ready"));

  const st2_inst = m.instance("st2_inst", st2Module);
  st2_inst.field("acq_clk").connect(clk);
  st2_inst.field("acq_data_in").connect(ILA_DATA);
  st2_inst.field("acq_trigger_in").connect(ILA_DATA);
  st2_inst.field("storage_enable").connect(st2_inst_storage_enable);

  const dquery0_part = blockstore.not();
  const dquery0_part_1 = cpu.not();
  m.at(source, 31, () => dquery0.connect(dquery0_part_1.and(store).and(dquery0_part)));
  m.at(source, 32, () => dquery1.connect(cpu.and(store).and(dquery0_part)));
  const dalloc0_part = prefetch.not();
  const dalloc0_part_1 = invalidate.not();
  const dalloc0_part_2 = dquery0_part_1.and(cacheable).and(dalloc0_part_1);
  m.at(source, 33, () => dalloc0.connect(dalloc0_part_2.and(load).and(dalloc0_part)));
  const dalloc1_part = cpu.and(cacheable).and(dalloc0_part_1);
  m.at(source, 34, () => dalloc1.connect(dalloc1_part.and(load).and(dalloc0_part)));
  const ddealloc0_part = ifill.and(dalloc0_part).and(dalloc0_part_1);
  const ddealloc0_part_1 = load.and(cacheable).and(dalloc0_part).and(dalloc0_part_1);
  const ddealloc0_part_2 = ddealloc0_part_1.or(ddealloc0_part).or(store).or(cas).or(swap).or(strload);
  const ddealloc0_part_3 = ddealloc0_part_2.or(strstore);
  const ddealloc0_part_4 = cpu.and(ddealloc0_part_3);
  const ddealloc0_part_5 = ddealloc0_part.or(cas).or(swap).or(strstore).or(store.and(blockstore));
  m.at(source, 35, () => ddealloc0.connect(dquery0_part_1.and(ddealloc0_part_5).or(ddealloc0_part_4)));
  const ddealloc1_part = dquery0_part_1.and(ddealloc0_part_3);
  m.at(source, 37, () => ddealloc1.connect(cpu.and(ddealloc0_part_5).or(ddealloc1_part)));
  m.at(source, 40, () => iquery0.connect(m.lit(0, 1)));
  m.at(source, 41, () => iquery1.connect(m.lit(0, 1)));
  m.at(source, 42, () => ialloc0.connect(dalloc0_part_2.and(ifill)));
  m.at(source, 43, () => ialloc1.connect(dalloc1_part.and(ifill)));
  const idealloc0_part = ddealloc0_part_1.or(store).or(cas).or(swap).or(strstore);
  m.at(source, 44, () => idealloc0.connect(dquery0_part_1.and(idealloc0_part).or(ddealloc0_part_4)));
  m.at(source, 46, () => idealloc1.connect(cpu.and(idealloc0_part).or(ddealloc1_part)));
  m.at(source, 56, () => invalidate_d.connect(invalidate.and(load)));
  m.at(source, 57, () => invalidate_i.connect(invalidate.and(ifill)));
  const ready_part = cpu0_ddir_ready.not().or(cpu1_ddir_ready.not()).or(cpu0_idir_ready.not());
  const ready_part_1 = m.mux(ready_part.or(cpu1_idir_ready.not()), m.lit(0, 32), m.lit(1, 32));
  m.at(source, 161, () => ready.connect(ready_part_1.resize(1)));
  const wayval0_part = cpu0_dhit0.bits(1, 0).or(cpu1_dhit0.bits(1, 0)).or(cpu0_ihit.bits(1, 0));
  m.at(source, 201, () => wayval0.connect(wayval0_part.or(cpu1_ihit.bits(1, 0))));
  m.at(source, 202, () => wayval1.connect(cpu0_dhit1.bits(1, 0).or(cpu1_dhit1.bits(1, 0))));
  cpu0_ddir_index.connect(address.bits(10, 4));
  cpu0_ddir_tag.connect(address.bits(39, 11));
  cpu0_ddir_invalidate.connect(invalidate_d.and(dquery0_part_1));
  cpu1_ddir_index.connect(address.bits(10, 4));
  cpu1_ddir_tag.connect(address.bits(39, 11));
  cpu1_ddir_invalidate.connect(invalidate_d.and(cpu));
  cpu0_idir_index.connect(address.bits(11, 5));
  cpu0_idir_tag.connect(address.bits(39, 12));
  cpu0_idir_invalidate.connect(invalidate_i.and(dquery0_part_1));
  cpu1_idir_index.connect(address.bits(11, 5));
  cpu1_idir_tag.connect(address.bits(39, 12));
  cpu1_idir_invalidate.connect(invalidate_i.and(cpu));
  st2_inst_storage_enable.connect(strobe.or(strobe_d).or(strobe_d1).or(strobe_d2));
  const inval_vect0_3_0_part = address_d.bits(5, 4);
  const inval_vect0_3_0_part_1 = inval_vect0_3_0_part.eq(m.lit(0, 2));
  const inval_vect0_3_0_part_2 = cpu0_dhit0.bits(2);
  const inval_vect0_3_0_part_3 = address_d.bits(5);
  const inval_vect0_3_0_part_4 = inval_vect0_3_0_part_3.not();
  const inval_vect0_3_0_part_5 = cpu0_ihit.bits(2);
  inval_vect0_3_0.connect(m.cat(
    wayval0, inval_vect0_3_0_part_5.and(inval_vect0_3_0_part_4),
    inval_vect0_3_0_part_2.and(inval_vect0_3_0_part_1)
  ));
  const inval_vect0_7_4_part = cpu1_dhit0.bits(2);
  const inval_vect0_7_4_part_1 = cpu1_ihit.bits(2);
  inval_vect0_7_4.connect(m.cat(
    wayval0, inval_vect0_7_4_part_1.and(inval_vect0_3_0_part_4),
    inval_vect0_7_4_part.and(inval_vect0_3_0_part_1)
  ));
  const inval_vect0_34_32_part = inval_vect0_3_0_part.eq(m.lit(1, 2));
  inval_vect0_34_32.connect(m.cat(wayval0, inval_vect0_3_0_part_2.and(inval_vect0_34_32_part)));
  inval_vect0_37_35.connect(m.cat(wayval0, inval_vect0_7_4_part.and(inval_vect0_34_32_part)));
  const inval_vect0_59_56_part = inval_vect0_3_0_part.eq(m.lit(2, 2));
  inval_vect0_59_56.connect(m.cat(
    wayval0, inval_vect0_3_0_part_5.and(inval_vect0_3_0_part_3),
    inval_vect0_3_0_part_2.and(inval_vect0_59_56_part)
  ));
  inval_vect0_63_60.connect(m.cat(
    wayval0, inval_vect0_7_4_part_1.and(inval_vect0_3_0_part_3),
    inval_vect0_7_4_part.and(inval_vect0_59_56_part)
  ));
  const inval_vect0_90_88_part = inval_vect0_3_0_part.eq(m.lit(3, 2));
  inval_vect0_90_88.connect(m.cat(wayval0, inval_vect0_3_0_part_2.and(inval_vect0_90_88_part)));
  inval_vect0_93_91.connect(m.cat(wayval0, inval_vect0_7_4_part.and(inval_vect0_90_88_part)));
  m.at(source, 173, () => inval_vect0.connect(m.cat(
    m.lit(0, 18), inval_vect0_93_91, inval_vect0_90_88, m.lit(0, 24), inval_vect0_63_60,
    inval_vect0_59_56, m.lit(0, 18), inval_vect0_37_35, inval_vect0_34_32, m.lit(0, 24),
    inval_vect0_7_4, inval_vect0_3_0
  )));
  const inval_vect1_34_32_part = inval_vect0_3_0_part_3.resize(32);
  const inval_vect1_34_32_part_1 = inval_vect1_34_32_part.eq(m.lit(0, 32));
  const inval_vect1_34_32_part_2 = cpu0_dhit1.bits(2);
  inval_vect1_34_32.connect(m.cat(wayval1, inval_vect1_34_32_part_2.and(inval_vect1_34_32_part_1)));
  const inval_vect1_37_35_part = cpu1_dhit1.bits(2);
  inval_vect1_37_35.connect(m.cat(wayval1, inval_vect1_37_35_part.and(inval_vect1_34_32_part_1)));
  const inval_vect1_90_88_part = inval_vect1_34_32_part.eq(m.lit(1, 32));
  inval_vect1_90_88.connect(m.cat(wayval1, inval_vect1_34_32_part_2.and(inval_vect1_90_88_part)));
  inval_vect1_93_91.connect(m.cat(wayval1, inval_vect1_37_35_part.and(inval_vect1_90_88_part)));
  m.at(source, 199, () => inval_vect1.connect(m.cat(
    m.lit(0, 18), inval_vect1_93_91, inval_vect1_90_88, m.lit(0, 24), m.lit(0, 4),
    m.lit(0, 4), m.lit(0, 18), inval_vect1_37_35, inval_vect1_34_32, m.lit(0, 24),
    m.lit(0, 4), m.lit(0, 4)
  )));
  const othercachehit_0_0_part = cpu_d.not();
  const othercachehit_0_0_part_1 = othercachehit_0_0_part.and(load_d).and(cacheable_d).and(inval_vect0_3_0_part_5);
  const othercachehit_0_0_part_2 = cpu_d.and(ifill_d);
  const othercachehit_0_0_part_3 = othercachehit_0_0_part.and(ifill_d);
  const othercachehit_0_0_part_4 = othercachehit_0_0_part_3.and(inval_vect0_3_0_part_2).or(othercachehit_0_0_part_2.and(inval_vect0_7_4_part));
  othercachehit_0_0.connect(othercachehit_0_0_part_4.or(othercachehit_0_0_part_1).or(cpu_d.and(load_d).and(cacheable_d).and(inval_vect0_7_4_part_1)));
  othercachehit_1_1.connect(othercachehit_0_0_part_3.and(inval_vect1_34_32_part_2).or(othercachehit_0_0_part_2.and(inval_vect1_37_35_part)));
  m.at(source, 207, () => othercachehit.connect(m.cat(othercachehit_1_1, othercachehit_0_0)));
  const othercpuhit_0_0_part = othercachehit_0_0_part.and(inval_vect0_7_4_part.or(inval_vect0_7_4_part_1));
  othercpuhit_0_0.connect(othercpuhit_0_0_part.or(cpu_d.and(inval_vect0_3_0_part_2.or(inval_vect0_3_0_part_5))));
  othercpuhit_1_1.connect(othercachehit_0_0_part_3.and(inval_vect1_37_35_part).or(othercachehit_0_0_part_2.and(inval_vect1_34_32_part_2)));
  m.at(source, 211, () => othercpuhit.connect(m.cat(othercpuhit_1_1, othercpuhit_0_0)));
  ILA_DATA_69_62.connect(m.cat(inval_vect0_7_4, inval_vect0_3_0));
  ILA_DATA_75_70.connect(m.cat(inval_vect0_37_35, inval_vect0_34_32));
  ILA_DATA_83_76.connect(m.cat(inval_vect0_63_60, inval_vect0_59_56));
  ILA_DATA_89_84.connect(m.cat(inval_vect0_93_91, inval_vect0_90_88));
  ILA_DATA_97_90.connect(m.lit(0, 8));
  ILA_DATA_103_98.connect(m.cat(inval_vect1_37_35, inval_vect1_34_32));
  ILA_DATA_111_104.connect(m.lit(0, 8));
  ILA_DATA_117_112.connect(m.cat(inval_vect1_93_91, inval_vect1_90_88));
  m.at(source, 260, () => ILA_DATA.connect(m.cat(
    m.lit(0, 20), idealloc1, idealloc0, ialloc1, ialloc0, iquery1, iquery0, ddealloc1,
    ddealloc0, dalloc1, dalloc0, dquery1, dquery0, ILA_DATA_117_112, ILA_DATA_111_104,
    ILA_DATA_103_98, ILA_DATA_97_90, ILA_DATA_89_84, ILA_DATA_83_76, ILA_DATA_75_70,
    ILA_DATA_69_62, wayval1, wayval0, othercpuhit, othercachehit, blockstore, invalidate,
    prefetch, cacheable, strstore, strload, swap, cas, store, ifill, load, strobe, way,
    address
  )));
  m.at(source, 158, () => rdy.connect(m.cat(cpu1_idir_ready, cpu0_idir_ready, cpu1_ddir_ready, cpu0_ddir_ready)));

  const clk_clock = clk.asClock();
  const strobe_d_reg = m.reg("strobe_d_reg", 1, { clock: clk_clock });
  m.dontTouch(strobe_d_reg);
  strobe_d.connect(strobe_d_reg);
  m.at(source, 68, () => strobe_d_reg.connect(strobe));
  const strobe_d1_reg = m.reg("strobe_d1_reg", 1, { clock: clk_clock });
  m.dontTouch(strobe_d1_reg);
  strobe_d1.connect(strobe_d1_reg);
  m.at(source, 68, () => strobe_d1_reg.connect(strobe_d));
  const strobe_d2_reg = m.reg("strobe_d2_reg", 1, { clock: clk_clock });
  m.dontTouch(strobe_d2_reg);
  strobe_d2.connect(strobe_d2_reg);
  m.at(source, 68, () => strobe_d2_reg.connect(strobe_d1));

  const clk_clock_1 = clk.asClock();
  const ifill_d_reg = m.reg("ifill_d_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(ifill_d_reg);
  ifill_d.connect(ifill_d_reg);
  m.at(source, 75, () => ifill_d_reg.connect(m.mux(strobe, ifill, ifill_d)));
  const load_d_reg = m.reg("load_d_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(load_d_reg);
  load_d.connect(load_d_reg);
  m.at(source, 75, () => load_d_reg.connect(m.mux(strobe, load, load_d)));
  const cacheable_d_reg = m.reg("cacheable_d_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(cacheable_d_reg);
  cacheable_d.connect(cacheable_d_reg);
  m.at(source, 75, () => cacheable_d_reg.connect(m.mux(strobe, cacheable, cacheable_d)));
  const cpu_d_reg = m.reg("cpu_d_reg", 1, { clock: clk_clock_1 });
  m.dontTouch(cpu_d_reg);
  cpu_d.connect(cpu_d_reg);
  m.at(source, 75, () => cpu_d_reg.connect(m.mux(strobe, cpu, cpu_d)));
  const address_d_reg = m.reg("address_d_reg", 40, { clock: clk_clock_1 });
  m.dontTouch(address_d_reg);
  address_d.connect(address_d_reg);
  m.at(source, 75, () => address_d_reg.connect(m.mux(strobe, address, address_d)));
}));
