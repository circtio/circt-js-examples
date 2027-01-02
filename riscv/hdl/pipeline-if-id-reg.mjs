// IF_ID_Reg from circt-rb-examples, riscv/hdl/pipeline/if_id_reg.rb.

import { defineModule } from '@circt/circt';

export const IFIDReg = defineModule('riscv_pipeline_if_id_reg', (m) => {
  const clk = m.input('clk', 1);
  const rst = m.input('rst', 1);
  const stall = m.input('stall', 1);
  const flush = m.input('flush', 1);
  const pc_in = m.input('pc_in', 32);
  const inst_in = m.input('inst_in', 32);
  const pc_plus4_in = m.input('pc_plus4_in', 32);
  const inst_page_fault_in = m.input('inst_page_fault_in', 1);
  const pc_out = m.output('pc_out', 32);
  const inst_out = m.output('inst_out', 32);
  const pc_plus4_out = m.output('pc_plus4_out', 32);
  const inst_page_fault_out = m.output('inst_page_fault_out', 1);
  const inst_page_fault_out_reset = rst.asUInt().asUInt().asAsyncReset();

  const pc_out_reg = m.dontTouch(
    m.reg('pc_out_reg', 32, {
      clock: clk.asUInt().asClock(),
      reset: inst_page_fault_out_reset,
      init: m.lit(0, 32),
    })
  );
  const inst_out_reg = m.dontTouch(
    m.reg('inst_out_reg', 32, {
      clock: clk.asUInt().asClock(),
      reset: inst_page_fault_out_reset,
      init: m.lit(0, 32),
    })
  );
  const pc_plus4_out_reg = m.dontTouch(
    m.reg('pc_plus4_out_reg', 32, {
      clock: clk.asUInt().asClock(),
      reset: inst_page_fault_out_reset,
      init: m.lit(4, 32),
    })
  );
  const inst_page_fault_out_reg = m.dontTouch(
    m.reg('inst_page_fault_out_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: inst_page_fault_out_reset,
      init: m.lit(0, 1),
    })
  );

  pc_out_reg.connect(flush.mux(m.lit(0, 32), stall.mux(pc_out, pc_in)));
  inst_out_reg.connect(flush.mux(m.lit(0, 32), stall.mux(inst_out, inst_in)));
  pc_plus4_out_reg.connect(flush.mux(m.lit(4, 32), stall.mux(pc_plus4_out, pc_plus4_in)));
  inst_page_fault_out_reg.connect(flush.mux(m.lit(0, 1), stall.mux(inst_page_fault_out, inst_page_fault_in)));
  pc_out.connect(pc_out_reg);
  inst_out.connect(inst_out_reg);
  pc_plus4_out.connect(pc_plus4_out_reg);
  inst_page_fault_out.connect(inst_page_fault_out_reg);
});
