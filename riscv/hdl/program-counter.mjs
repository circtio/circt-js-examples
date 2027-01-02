// ProgramCounter from circt-rb-examples, riscv/hdl/program_counter.rb.

import { defineModule } from '@circt/circt';

export const ProgramCounter = defineModule('riscv_program_counter', (m) => {
  const clk = m.input('clk', 1);
  const rst = m.input('rst', 1);
  const pc_next = m.input('pc_next', 32);
  const pc_we = m.input('pc_we', 1);
  const pc = m.output('pc', 32);

  const pc_reg = m.dontTouch(
    m.reg('pc_reg', 32, {
      clock: clk.asUInt().asClock(),
      reset: rst.asUInt().asUInt().asAsyncReset(),
      init: m.lit(0, 32),
    })
  );

  pc_reg.connect(pc_we.mux(pc_next, pc));
  pc.connect(pc_reg);
});
