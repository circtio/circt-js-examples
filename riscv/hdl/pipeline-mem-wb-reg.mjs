// MEM_WB_Reg from circt-rb-examples, riscv/hdl/pipeline/mem_wb_reg.rb.

import { defineModule } from '@circt/circt';

export const MEMWBReg = defineModule('riscv_pipeline_mem_wb_reg', (m) => {
  const clk = m.input('clk', 1);
  const rst = m.input('rst', 1);
  const alu_result_in = m.input('alu_result_in', 32);
  const mem_data_in = m.input('mem_data_in', 32);
  const rd_addr_in = m.input('rd_addr_in', 5);
  const pc_plus4_in = m.input('pc_plus4_in', 32);
  const reg_write_in = m.input('reg_write_in', 1);
  const mem_to_reg_in = m.input('mem_to_reg_in', 1);
  const jump_in = m.input('jump_in', 1);
  const alu_result_out = m.output('alu_result_out', 32);
  const mem_data_out = m.output('mem_data_out', 32);
  const rd_addr_out = m.output('rd_addr_out', 5);
  const pc_plus4_out = m.output('pc_plus4_out', 32);
  const wb_data_out = m.output('wb_data_out', 32);
  const reg_write_out = m.output('reg_write_out', 1);
  const mem_to_reg_out = m.output('mem_to_reg_out', 1);
  const jump_out = m.output('jump_out', 1);
  const wb_data_out_reset = rst.asUInt().asUInt().asAsyncReset();

  const alu_result_out_reg = m.dontTouch(
    m.reg('alu_result_out_reg', 32, {
      clock: clk.asUInt().asClock(),
      reset: wb_data_out_reset,
      init: m.lit(0, 32),
    })
  );
  const mem_data_out_reg = m.dontTouch(
    m.reg('mem_data_out_reg', 32, {
      clock: clk.asUInt().asClock(),
      reset: wb_data_out_reset,
      init: m.lit(0, 32),
    })
  );
  const rd_addr_out_reg = m.dontTouch(
    m.reg('rd_addr_out_reg', 5, { clock: clk.asUInt().asClock(), reset: wb_data_out_reset, init: m.lit(0, 5) })
  );
  const pc_plus4_out_reg = m.dontTouch(
    m.reg('pc_plus4_out_reg', 32, {
      clock: clk.asUInt().asClock(),
      reset: wb_data_out_reset,
      init: m.lit(4, 32),
    })
  );
  const reg_write_out_reg = m.dontTouch(
    m.reg('reg_write_out_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: wb_data_out_reset,
      init: m.lit(0, 1),
    })
  );
  const mem_to_reg_out_reg = m.dontTouch(
    m.reg('mem_to_reg_out_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: wb_data_out_reset,
      init: m.lit(0, 1),
    })
  );
  const jump_out_reg = m.dontTouch(
    m.reg('jump_out_reg', 1, { clock: clk.asUInt().asClock(), reset: wb_data_out_reset, init: m.lit(0, 1) })
  );

  // Pre-compute write-back data selection inside the register This ensures wb_data is available as soon as the register propagates
  const wb_data_out_reg = m.dontTouch(
    m.reg('wb_data_out_reg', 32, {
      clock: clk.asUInt().asClock(),
      reset: wb_data_out_reset,
      init: m.lit(0, 32),
    })
  );

  alu_result_out_reg.connect(alu_result_in);
  mem_data_out_reg.connect(mem_data_in);
  rd_addr_out_reg.connect(rd_addr_in);
  pc_plus4_out_reg.connect(pc_plus4_in);
  reg_write_out_reg.connect(reg_write_in);
  mem_to_reg_out_reg.connect(mem_to_reg_in);
  jump_out_reg.connect(jump_in);
  wb_data_out_reg.connect(jump_in.mux(pc_plus4_in, mem_to_reg_in.mux(mem_data_in, alu_result_in)));
  alu_result_out.connect(alu_result_out_reg);
  mem_data_out.connect(mem_data_out_reg);
  rd_addr_out.connect(rd_addr_out_reg);
  pc_plus4_out.connect(pc_plus4_out_reg);
  reg_write_out.connect(reg_write_out_reg);
  mem_to_reg_out.connect(mem_to_reg_out_reg);
  jump_out.connect(jump_out_reg);
  wb_data_out.connect(wb_data_out_reg);
});
