// RegisterFile from circt-rb-examples, riscv/hdl/register_file.rb.

import { defineModule } from '@circt/circt';
export const RegisterFile = defineModule('riscv_register_file', { forwarding: false }, (m, { forwarding }) => {
  const clk = m.input('clk', 1);
  const rst = m.input('rst', 1);
  const rs1_addr = m.input('rs1_addr', 5);
  const rs2_addr = m.input('rs2_addr', 5);
  const rs3_addr = m.input('rs3_addr', 5);
  const rs1_data = m.output('rs1_data', 32);
  const rs2_data = m.output('rs2_data', 32);
  const rs3_data = m.output('rs3_data', 32);
  const rd_addr = m.input('rd_addr', 5);
  const rd_data = m.input('rd_data', 32);
  const rd_we = m.input('rd_we', 1);
  const forwarding_en = m.input('forwarding_en', 1);
  const debug_x1 = m.output('debug_x1', 32);
  const debug_x2 = m.output('debug_x2', 32);
  const debug_x10 = m.output('debug_x10', 32);
  const debug_x11 = m.output('debug_x11', 32);
  const debug_raddr = m.input('debug_raddr', 5);
  const debug_rdata = m.output('debug_rdata', 32);
  const rd_nonzero = m.wire('rd_nonzero', 1);
  const rf_write_en = m.wire('rf_write_en', 1);

  const regs = m.memory('regs', 32, { depth: 32, clock: clk.asUInt().asClock() });
  const nonzero = rd_addr.neq(m.lit(0, 5));
  rd_nonzero.connect(nonzero);
  rf_write_en.connect(rd_we.and(nonzero).and(rst.not()));

  const reads = [rs1_addr, rs2_addr, rs3_addr];
  const outputs = [rs1_data, rs2_data, rs3_data];
  const raw = reads.map((address, i) => m.node('rs' + (i + 1) + '_raw', regs.read(address)));
  const debug = m.node('debug_raw', regs.read(debug_raddr));
  const bypass = forwarding ? m.node('bypass', forwarding_en.and(rd_we).and(nonzero)) : null;
  function zeroRegister(address, data) {
    return address.eq(m.lit(0, 5)).mux(m.lit(0, 32), data);
  }
  // x0 never forwards a write, even on a same-cycle read.
  for (const [index, address] of reads.entries()) {
    const data = bypass ? bypass.and(address.eq(rd_addr)).mux(rd_data, raw[index]) : raw[index];
    outputs[index].connect(zeroRegister(address, data));
  }
  debug_rdata.connect(zeroRegister(debug_raddr, debug));
  debug_x1.connect(regs.read(1));
  debug_x2.connect(regs.read(2));
  debug_x10.connect(regs.read(10));
  debug_x11.connect(regs.read(11));
  regs.write(rd_addr, rd_data, { enable: rf_write_en.bits(0) });
});
