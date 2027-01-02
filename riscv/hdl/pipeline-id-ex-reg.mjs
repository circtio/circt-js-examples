// ID_EX_Reg from circt-rb-examples, riscv/hdl/pipeline/id_ex_reg.rb.

import { defineModule } from '@circt/circt';

export const IDEXReg = defineModule('riscv_pipeline_id_ex_reg', (m) => {
  const clk = m.input('clk', 1);
  const rst = m.input('rst', 1);
  const flush = m.input('flush', 1);
  const pc_in = m.input('pc_in', 32);
  const pc_plus4_in = m.input('pc_plus4_in', 32);
  const rs1_data_in = m.input('rs1_data_in', 32);
  const rs2_data_in = m.input('rs2_data_in', 32);
  const rs2_hi_data_in = m.input('rs2_hi_data_in', 32);
  const rs3_data_in = m.input('rs3_data_in', 32);
  const rs3_hi_data_in = m.input('rs3_hi_data_in', 32);
  const rd_src_data_in = m.input('rd_src_data_in', 32);
  const imm_in = m.input('imm_in', 32);
  const rs1_addr_in = m.input('rs1_addr_in', 5);
  const rs2_addr_in = m.input('rs2_addr_in', 5);
  const rd_addr_in = m.input('rd_addr_in', 5);
  const funct3_in = m.input('funct3_in', 3);
  const funct7_in = m.input('funct7_in', 7);
  const opcode_in = m.input('opcode_in', 7);
  const inst_page_fault_in = m.input('inst_page_fault_in', 1);
  const alu_op_in = m.input('alu_op_in', 6);
  const alu_src_in = m.input('alu_src_in', 1);
  const reg_write_in = m.input('reg_write_in', 1);
  const mem_read_in = m.input('mem_read_in', 1);
  const mem_write_in = m.input('mem_write_in', 1);
  const mem_to_reg_in = m.input('mem_to_reg_in', 1);
  const branch_in = m.input('branch_in', 1);
  const jump_in = m.input('jump_in', 1);
  const jalr_in = m.input('jalr_in', 1);
  const pc_out = m.output('pc_out', 32);
  const pc_plus4_out = m.output('pc_plus4_out', 32);
  const rs1_data_out = m.output('rs1_data_out', 32);
  const rs2_data_out = m.output('rs2_data_out', 32);
  const rs2_hi_data_out = m.output('rs2_hi_data_out', 32);
  const rs3_data_out = m.output('rs3_data_out', 32);
  const rs3_hi_data_out = m.output('rs3_hi_data_out', 32);
  const rd_src_data_out = m.output('rd_src_data_out', 32);
  const imm_out = m.output('imm_out', 32);
  const rs1_addr_out = m.output('rs1_addr_out', 5);
  const rs2_addr_out = m.output('rs2_addr_out', 5);
  const rd_addr_out = m.output('rd_addr_out', 5);
  const funct3_out = m.output('funct3_out', 3);
  const funct7_out = m.output('funct7_out', 7);
  const opcode_out = m.output('opcode_out', 7);
  const inst_page_fault_out = m.output('inst_page_fault_out', 1);
  const alu_op_out = m.output('alu_op_out', 6);
  const alu_src_out = m.output('alu_src_out', 1);
  const reg_write_out = m.output('reg_write_out', 1);
  const mem_read_out = m.output('mem_read_out', 1);
  const mem_write_out = m.output('mem_write_out', 1);
  const mem_to_reg_out = m.output('mem_to_reg_out', 1);
  const branch_out = m.output('branch_out', 1);
  const jump_out = m.output('jump_out', 1);
  const jalr_out = m.output('jalr_out', 1);
  const jalr_out_reset = rst.asUInt().asUInt().asAsyncReset();

  // On flush, clear control signals to insert bubble
  const pc_out_reg = m.dontTouch(
    m.reg('pc_out_reg', 32, { clock: clk.asUInt().asClock(), reset: jalr_out_reset, init: m.lit(0, 32) })
  );
  const pc_plus4_out_reg = m.dontTouch(
    m.reg('pc_plus4_out_reg', 32, { clock: clk.asUInt().asClock(), reset: jalr_out_reset, init: m.lit(4, 32) })
  );
  const rs1_data_out_reg = m.dontTouch(
    m.reg('rs1_data_out_reg', 32, { clock: clk.asUInt().asClock(), reset: jalr_out_reset, init: m.lit(0, 32) })
  );
  const rs2_data_out_reg = m.dontTouch(
    m.reg('rs2_data_out_reg', 32, { clock: clk.asUInt().asClock(), reset: jalr_out_reset, init: m.lit(0, 32) })
  );
  const rs2_hi_data_out_reg = m.dontTouch(
    m.reg('rs2_hi_data_out_reg', 32, {
      clock: clk.asUInt().asClock(),
      reset: jalr_out_reset,
      init: m.lit(0, 32),
    })
  );
  const rs3_data_out_reg = m.dontTouch(
    m.reg('rs3_data_out_reg', 32, { clock: clk.asUInt().asClock(), reset: jalr_out_reset, init: m.lit(0, 32) })
  );
  const rs3_hi_data_out_reg = m.dontTouch(
    m.reg('rs3_hi_data_out_reg', 32, {
      clock: clk.asUInt().asClock(),
      reset: jalr_out_reset,
      init: m.lit(0, 32),
    })
  );
  const rd_src_data_out_reg = m.dontTouch(
    m.reg('rd_src_data_out_reg', 32, {
      clock: clk.asUInt().asClock(),
      reset: jalr_out_reset,
      init: m.lit(0, 32),
    })
  );
  const imm_out_reg = m.dontTouch(
    m.reg('imm_out_reg', 32, { clock: clk.asUInt().asClock(), reset: jalr_out_reset, init: m.lit(0, 32) })
  );
  const rs1_addr_out_reg = m.dontTouch(
    m.reg('rs1_addr_out_reg', 5, { clock: clk.asUInt().asClock(), reset: jalr_out_reset, init: m.lit(0, 5) })
  );
  const rs2_addr_out_reg = m.dontTouch(
    m.reg('rs2_addr_out_reg', 5, { clock: clk.asUInt().asClock(), reset: jalr_out_reset, init: m.lit(0, 5) })
  );
  const rd_addr_out_reg = m.dontTouch(
    m.reg('rd_addr_out_reg', 5, { clock: clk.asUInt().asClock(), reset: jalr_out_reset, init: m.lit(0, 5) })
  );
  const funct3_out_reg = m.dontTouch(
    m.reg('funct3_out_reg', 3, { clock: clk.asUInt().asClock(), reset: jalr_out_reset, init: m.lit(0, 3) })
  );
  const funct7_out_reg = m.dontTouch(
    m.reg('funct7_out_reg', 7, { clock: clk.asUInt().asClock(), reset: jalr_out_reset, init: m.lit(0, 7) })
  );
  const opcode_out_reg = m.dontTouch(
    m.reg('opcode_out_reg', 7, { clock: clk.asUInt().asClock(), reset: jalr_out_reset, init: m.lit(0, 7) })
  );
  const inst_page_fault_out_reg = m.dontTouch(
    m.reg('inst_page_fault_out_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: jalr_out_reset,
      init: m.lit(0, 1),
    })
  );

  // Control signals - all zero on flush (bubble)
  const alu_op_out_reg = m.dontTouch(
    m.reg('alu_op_out_reg', 6, { clock: clk.asUInt().asClock(), reset: jalr_out_reset, init: m.lit(0, 6) })
  );
  const alu_src_out_reg = m.dontTouch(
    m.reg('alu_src_out_reg', 1, { clock: clk.asUInt().asClock(), reset: jalr_out_reset, init: m.lit(0, 1) })
  );
  const reg_write_out_reg = m.dontTouch(
    m.reg('reg_write_out_reg', 1, { clock: clk.asUInt().asClock(), reset: jalr_out_reset, init: m.lit(0, 1) })
  );
  const mem_read_out_reg = m.dontTouch(
    m.reg('mem_read_out_reg', 1, { clock: clk.asUInt().asClock(), reset: jalr_out_reset, init: m.lit(0, 1) })
  );
  const mem_write_out_reg = m.dontTouch(
    m.reg('mem_write_out_reg', 1, { clock: clk.asUInt().asClock(), reset: jalr_out_reset, init: m.lit(0, 1) })
  );
  const mem_to_reg_out_reg = m.dontTouch(
    m.reg('mem_to_reg_out_reg', 1, { clock: clk.asUInt().asClock(), reset: jalr_out_reset, init: m.lit(0, 1) })
  );
  const branch_out_reg = m.dontTouch(
    m.reg('branch_out_reg', 1, { clock: clk.asUInt().asClock(), reset: jalr_out_reset, init: m.lit(0, 1) })
  );
  const jump_out_reg = m.dontTouch(
    m.reg('jump_out_reg', 1, { clock: clk.asUInt().asClock(), reset: jalr_out_reset, init: m.lit(0, 1) })
  );
  const jalr_out_reg = m.dontTouch(
    m.reg('jalr_out_reg', 1, { clock: clk.asUInt().asClock(), reset: jalr_out_reset, init: m.lit(0, 1) })
  );

  pc_out_reg.connect(flush.mux(m.lit(0, 32), pc_in));
  pc_plus4_out_reg.connect(flush.mux(m.lit(4, 32), pc_plus4_in));
  rs1_data_out_reg.connect(flush.mux(m.lit(0, 32), rs1_data_in));
  rs2_data_out_reg.connect(flush.mux(m.lit(0, 32), rs2_data_in));
  rs2_hi_data_out_reg.connect(flush.mux(m.lit(0, 32), rs2_hi_data_in));
  rs3_data_out_reg.connect(flush.mux(m.lit(0, 32), rs3_data_in));
  rs3_hi_data_out_reg.connect(flush.mux(m.lit(0, 32), rs3_hi_data_in));
  rd_src_data_out_reg.connect(flush.mux(m.lit(0, 32), rd_src_data_in));
  imm_out_reg.connect(flush.mux(m.lit(0, 32), imm_in));
  rs1_addr_out_reg.connect(flush.mux(m.lit(0, 5), rs1_addr_in));
  rs2_addr_out_reg.connect(flush.mux(m.lit(0, 5), rs2_addr_in));
  rd_addr_out_reg.connect(flush.mux(m.lit(0, 5), rd_addr_in));
  funct3_out_reg.connect(flush.mux(m.lit(0, 3), funct3_in));
  funct7_out_reg.connect(flush.mux(m.lit(0, 7), funct7_in));
  opcode_out_reg.connect(flush.mux(m.lit(0, 7), opcode_in));
  inst_page_fault_out_reg.connect(flush.mux(m.lit(0, 1), inst_page_fault_in));
  alu_op_out_reg.connect(flush.mux(m.lit(0, 6), alu_op_in));
  alu_src_out_reg.connect(flush.mux(m.lit(0, 1), alu_src_in));
  reg_write_out_reg.connect(flush.mux(m.lit(0, 1), reg_write_in));
  mem_read_out_reg.connect(flush.mux(m.lit(0, 1), mem_read_in));
  mem_write_out_reg.connect(flush.mux(m.lit(0, 1), mem_write_in));
  mem_to_reg_out_reg.connect(flush.mux(m.lit(0, 1), mem_to_reg_in));
  branch_out_reg.connect(flush.mux(m.lit(0, 1), branch_in));
  jump_out_reg.connect(flush.mux(m.lit(0, 1), jump_in));
  jalr_out_reg.connect(flush.mux(m.lit(0, 1), jalr_in));
  pc_out.connect(pc_out_reg);
  pc_plus4_out.connect(pc_plus4_out_reg);
  rs1_data_out.connect(rs1_data_out_reg);
  rs2_data_out.connect(rs2_data_out_reg);
  rs2_hi_data_out.connect(rs2_hi_data_out_reg);
  rs3_data_out.connect(rs3_data_out_reg);
  rs3_hi_data_out.connect(rs3_hi_data_out_reg);
  rd_src_data_out.connect(rd_src_data_out_reg);
  imm_out.connect(imm_out_reg);
  rs1_addr_out.connect(rs1_addr_out_reg);
  rs2_addr_out.connect(rs2_addr_out_reg);
  rd_addr_out.connect(rd_addr_out_reg);
  funct3_out.connect(funct3_out_reg);
  funct7_out.connect(funct7_out_reg);
  opcode_out.connect(opcode_out_reg);
  inst_page_fault_out.connect(inst_page_fault_out_reg);
  alu_op_out.connect(alu_op_out_reg);
  alu_src_out.connect(alu_src_out_reg);
  reg_write_out.connect(reg_write_out_reg);
  mem_read_out.connect(mem_read_out_reg);
  mem_write_out.connect(mem_write_out_reg);
  mem_to_reg_out.connect(mem_to_reg_out_reg);
  branch_out.connect(branch_out_reg);
  jump_out.connect(jump_out_reg);
  jalr_out.connect(jalr_out_reg);
});
