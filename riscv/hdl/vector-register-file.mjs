// VectorRegisterFile from circt-rb-examples, riscv/hdl/vector_register_file.rb.

import { defineModule } from '@circt/circt';

export const VectorRegisterFile = defineModule('riscv_vector_register_file', (m) => {
  const clk = m.input('clk', 1);
  const rst = m.input('rst', 1);
  const rs1_addr = m.input('rs1_addr', 5);
  const rs2_addr = m.input('rs2_addr', 5);
  const rd_addr_read = m.input('rd_addr_read', 5);
  const rs1_lane0 = m.output('rs1_lane0', 32);
  const rs1_lane1 = m.output('rs1_lane1', 32);
  const rs1_lane2 = m.output('rs1_lane2', 32);
  const rs1_lane3 = m.output('rs1_lane3', 32);
  const rs2_lane0 = m.output('rs2_lane0', 32);
  const rs2_lane1 = m.output('rs2_lane1', 32);
  const rs2_lane2 = m.output('rs2_lane2', 32);
  const rs2_lane3 = m.output('rs2_lane3', 32);
  const rd_lane0 = m.output('rd_lane0', 32);
  const rd_lane1 = m.output('rd_lane1', 32);
  const rd_lane2 = m.output('rd_lane2', 32);
  const rd_lane3 = m.output('rd_lane3', 32);
  const rd_addr = m.input('rd_addr', 5);
  const rd_lane0_in = m.input('rd_lane0_in', 32);
  const rd_lane1_in = m.input('rd_lane1_in', 32);
  const rd_lane2_in = m.input('rd_lane2_in', 32);
  const rd_lane3_in = m.input('rd_lane3_in', 32);
  const rd_we = m.input('rd_we', 1);

  const write_en = m.wire('write_en', 1);
  const rd_addr_lane0 = m.wire('rd_addr_lane0', 7);
  const rd_addr_lane1 = m.wire('rd_addr_lane1', 7);
  const rd_addr_lane2 = m.wire('rd_addr_lane2', 7);
  const rd_addr_lane3 = m.wire('rd_addr_lane3', 7);

  const regs = m.memory('regs', 32, { depth: 128 });
  const regs_read = regs.read(rs1_addr.cat(m.lit(0, 2)), { clock: clk.asUInt().asClock() });
  const regs_read_2 = regs.read(rs1_addr.cat(m.lit(1, 2)), { clock: clk.asUInt().asClock() });
  const regs_read_3 = regs.read(rs1_addr.cat(m.lit(2, 2)), { clock: clk.asUInt().asClock() });
  const regs_read_4 = regs.read(rs1_addr.cat(m.lit(3, 2)), { clock: clk.asUInt().asClock() });
  const regs_read_5 = regs.read(rs2_addr.cat(m.lit(0, 2)), { clock: clk.asUInt().asClock() });
  const regs_read_6 = regs.read(rs2_addr.cat(m.lit(1, 2)), { clock: clk.asUInt().asClock() });
  const regs_read_7 = regs.read(rs2_addr.cat(m.lit(2, 2)), { clock: clk.asUInt().asClock() });
  const regs_read_8 = regs.read(rs2_addr.cat(m.lit(3, 2)), { clock: clk.asUInt().asClock() });
  const regs_read_9 = regs.read(rd_addr_read.cat(m.lit(0, 2)), { clock: clk.asUInt().asClock() });
  const regs_read_10 = regs.read(rd_addr_read.cat(m.lit(1, 2)), { clock: clk.asUInt().asClock() });
  const regs_read_11 = regs.read(rd_addr_read.cat(m.lit(2, 2)), { clock: clk.asUInt().asClock() });
  const regs_read_12 = regs.read(rd_addr_read.cat(m.lit(3, 2)), { clock: clk.asUInt().asClock() });
  regs.write(rd_addr_lane0, rd_lane0_in, { clock: clk.asUInt().asClock(), enable: write_en.bits(0) });
  regs.write(rd_addr_lane1, rd_lane1_in, { clock: clk.asUInt().asClock(), enable: write_en.bits(0) });
  regs.write(rd_addr_lane2, rd_lane2_in, { clock: clk.asUInt().asClock(), enable: write_en.bits(0) });
  regs.write(rd_addr_lane3, rd_lane3_in, { clock: clk.asUInt().asClock(), enable: write_en.bits(0) });

  write_en.connect(rd_we.and(rst.not()));
  rd_addr_lane0.connect(rd_addr.cat(m.lit(0, 2)));
  rd_addr_lane1.connect(rd_addr.cat(m.lit(1, 2)));
  rd_addr_lane2.connect(rd_addr.cat(m.lit(2, 2)));
  rd_addr_lane3.connect(rd_addr.cat(m.lit(3, 2)));
  rs1_lane0.connect(regs_read);
  rs1_lane1.connect(regs_read_2);
  rs1_lane2.connect(regs_read_3);
  rs1_lane3.connect(regs_read_4);
  rs2_lane0.connect(regs_read_5);
  rs2_lane1.connect(regs_read_6);
  rs2_lane2.connect(regs_read_7);
  rs2_lane3.connect(regs_read_8);
  rd_lane0.connect(regs_read_9);
  rd_lane1.connect(regs_read_10);
  rd_lane2.connect(regs_read_11);
  rd_lane3.connect(regs_read_12);
});
