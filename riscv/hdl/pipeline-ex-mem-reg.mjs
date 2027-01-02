// EX_MEM_Reg from circt-rb-examples, riscv/hdl/pipeline/ex_mem_reg.rb.

import { defineModule } from '@circt/circt';

export const EXMEMReg = defineModule('riscv_pipeline_ex_mem_reg', (m) => {
  const clk = m.input('clk', 1);
  const rst = m.input('rst', 1);
  const alu_result_in = m.input('alu_result_in', 32);
  const rs2_data_in = m.input('rs2_data_in', 32);
  const rd_src_data_in = m.input('rd_src_data_in', 32);
  const rd_addr_in = m.input('rd_addr_in', 5);
  const pc_plus4_in = m.input('pc_plus4_in', 32);
  const funct3_in = m.input('funct3_in', 3);
  const funct7_in = m.input('funct7_in', 7);
  const opcode_in = m.input('opcode_in', 7);
  const rs2_addr_in = m.input('rs2_addr_in', 5);
  const reg_write_in = m.input('reg_write_in', 1);
  const mem_read_in = m.input('mem_read_in', 1);
  const mem_write_in = m.input('mem_write_in', 1);
  const mem_to_reg_in = m.input('mem_to_reg_in', 1);
  const jump_in = m.input('jump_in', 1);
  const alu_result_out = m.output('alu_result_out', 32);
  const rs2_data_out = m.output('rs2_data_out', 32);
  const rd_src_data_out = m.output('rd_src_data_out', 32);
  const rd_addr_out = m.output('rd_addr_out', 5);
  const pc_plus4_out = m.output('pc_plus4_out', 32);
  const funct3_out = m.output('funct3_out', 3);
  const funct7_out = m.output('funct7_out', 7);
  const opcode_out = m.output('opcode_out', 7);
  const rs2_addr_out = m.output('rs2_addr_out', 5);
  const reg_write_out = m.output('reg_write_out', 1);
  const mem_read_out = m.output('mem_read_out', 1);
  const mem_write_out = m.output('mem_write_out', 1);
  const mem_to_reg_out = m.output('mem_to_reg_out', 1);
  const jump_out = m.output('jump_out', 1);
  const jump_out_reset = rst.asUInt().asUInt().asAsyncReset();

  const alu_result_out_reg = m.dontTouch(
    m.reg('alu_result_out_reg', 32, {
      clock: clk.asUInt().asClock(),
      reset: jump_out_reset,
      init: m.lit(0, 32),
    })
  );
  const rs2_data_out_reg = m.dontTouch(
    m.reg('rs2_data_out_reg', 32, { clock: clk.asUInt().asClock(), reset: jump_out_reset, init: m.lit(0, 32) })
  );
  const rd_src_data_out_reg = m.dontTouch(
    m.reg('rd_src_data_out_reg', 32, {
      clock: clk.asUInt().asClock(),
      reset: jump_out_reset,
      init: m.lit(0, 32),
    })
  );
  const rd_addr_out_reg = m.dontTouch(
    m.reg('rd_addr_out_reg', 5, { clock: clk.asUInt().asClock(), reset: jump_out_reset, init: m.lit(0, 5) })
  );
  const pc_plus4_out_reg = m.dontTouch(
    m.reg('pc_plus4_out_reg', 32, { clock: clk.asUInt().asClock(), reset: jump_out_reset, init: m.lit(4, 32) })
  );
  const funct3_out_reg = m.dontTouch(
    m.reg('funct3_out_reg', 3, { clock: clk.asUInt().asClock(), reset: jump_out_reset, init: m.lit(0, 3) })
  );
  const funct7_out_reg = m.dontTouch(
    m.reg('funct7_out_reg', 7, { clock: clk.asUInt().asClock(), reset: jump_out_reset, init: m.lit(0, 7) })
  );
  const opcode_out_reg = m.dontTouch(
    m.reg('opcode_out_reg', 7, { clock: clk.asUInt().asClock(), reset: jump_out_reset, init: m.lit(0, 7) })
  );
  const rs2_addr_out_reg = m.dontTouch(
    m.reg('rs2_addr_out_reg', 5, { clock: clk.asUInt().asClock(), reset: jump_out_reset, init: m.lit(0, 5) })
  );
  const reg_write_out_reg = m.dontTouch(
    m.reg('reg_write_out_reg', 1, { clock: clk.asUInt().asClock(), reset: jump_out_reset, init: m.lit(0, 1) })
  );
  const mem_read_out_reg = m.dontTouch(
    m.reg('mem_read_out_reg', 1, { clock: clk.asUInt().asClock(), reset: jump_out_reset, init: m.lit(0, 1) })
  );
  const mem_write_out_reg = m.dontTouch(
    m.reg('mem_write_out_reg', 1, { clock: clk.asUInt().asClock(), reset: jump_out_reset, init: m.lit(0, 1) })
  );
  const mem_to_reg_out_reg = m.dontTouch(
    m.reg('mem_to_reg_out_reg', 1, { clock: clk.asUInt().asClock(), reset: jump_out_reset, init: m.lit(0, 1) })
  );
  const jump_out_reg = m.dontTouch(
    m.reg('jump_out_reg', 1, { clock: clk.asUInt().asClock(), reset: jump_out_reset, init: m.lit(0, 1) })
  );

  alu_result_out_reg.connect(alu_result_in);
  rs2_data_out_reg.connect(rs2_data_in);
  rd_src_data_out_reg.connect(rd_src_data_in);
  rd_addr_out_reg.connect(rd_addr_in);
  pc_plus4_out_reg.connect(pc_plus4_in);
  funct3_out_reg.connect(funct3_in);
  funct7_out_reg.connect(funct7_in);
  opcode_out_reg.connect(opcode_in);
  rs2_addr_out_reg.connect(rs2_addr_in);
  reg_write_out_reg.connect(reg_write_in);
  mem_read_out_reg.connect(mem_read_in);
  mem_write_out_reg.connect(mem_write_in);
  mem_to_reg_out_reg.connect(mem_to_reg_in);
  jump_out_reg.connect(jump_in);
  alu_result_out.connect(alu_result_out_reg);
  rs2_data_out.connect(rs2_data_out_reg);
  rd_src_data_out.connect(rd_src_data_out_reg);
  rd_addr_out.connect(rd_addr_out_reg);
  pc_plus4_out.connect(pc_plus4_out_reg);
  funct3_out.connect(funct3_out_reg);
  funct7_out.connect(funct7_out_reg);
  opcode_out.connect(opcode_out_reg);
  rs2_addr_out.connect(rs2_addr_out_reg);
  reg_write_out.connect(reg_write_out_reg);
  mem_read_out.connect(mem_read_out_reg);
  mem_write_out.connect(mem_write_out_reg);
  mem_to_reg_out.connect(mem_to_reg_out_reg);
  jump_out.connect(jump_out_reg);
});
