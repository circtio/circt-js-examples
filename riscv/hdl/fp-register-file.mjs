// FPRegisterFile from circt-rb-examples, riscv/hdl/fp_register_file.rb.

import { defineModule } from '@circt/circt';

export const FPRegisterFile = defineModule('riscv_fp_register_file', (m) => {
  const clk = m.input('clk', 1);
  const rst = m.input('rst', 1);
  const rs1_addr = m.input('rs1_addr', 5);
  const rs2_addr = m.input('rs2_addr', 5);
  const rs3_addr = m.input('rs3_addr', 5);
  const rs1_data = m.output('rs1_data', 32);
  const rs2_data = m.output('rs2_data', 32);
  const rs3_data = m.output('rs3_data', 32);
  const rs1_data64 = m.output('rs1_data64', 64);
  const rs2_data64 = m.output('rs2_data64', 64);
  const rs3_data64 = m.output('rs3_data64', 64);
  const rd_addr = m.input('rd_addr', 5);
  const rd_data = m.input('rd_data', 32);
  const rd_we = m.input('rd_we', 1);
  const rd_data64 = m.input('rd_data64', 64);
  const rd_we64 = m.input('rd_we64', 1);

  const rf_write_en = m.wire('rf_write_en', 1);
  const rd_data_nanboxed = m.wire('rd_data_nanboxed', 64);
  const rd_data_write = m.wire('rd_data_write', 64);

  const regs = m.memory('regs', 64, { depth: 32 });
  const regs_read = regs.read(rs1_addr, { clock: clk.asUInt().asClock() });

  const rs1_word = m.node('rs1_word', regs_read);
  const regs_read_2 = regs.read(rs2_addr, { clock: clk.asUInt().asClock() });

  const rs2_word = m.node('rs2_word', regs_read_2);
  const regs_read_3 = regs.read(rs3_addr, { clock: clk.asUInt().asClock() });

  const rs3_word = m.node('rs3_word', regs_read_3);
  regs.write(rd_addr, rd_data_write, { clock: clk.asUInt().asClock(), enable: rf_write_en.bits(0) });

  rf_write_en.connect(rd_we.or(rd_we64).and(rst.not()));
  const rd_data_nanboxed_part = m.lit(0xffffffff, 32).cat(rd_data);
  rd_data_nanboxed.connect(rd_data_nanboxed_part);
  rd_data_write.connect(rd_we64.mux(rd_data64, rd_data_nanboxed_part));
  rs1_data.connect(rs1_word.bits(31, 0));
  rs2_data.connect(rs2_word.bits(31, 0));
  rs3_data.connect(rs3_word.bits(31, 0));
  rs1_data64.connect(rs1_word);
  rs2_data64.connect(rs2_word);
  rs3_data64.connect(rs3_word);
});
