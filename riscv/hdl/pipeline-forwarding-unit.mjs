// ForwardingUnit from circt-rb-examples, riscv/hdl/pipeline/forwarding_unit.rb.

import { defineModule } from '@circt/circt';

export const ForwardingUnit = defineModule('riscv_pipeline_forwarding_unit', (m) => {
  const ex_rs1_addr = m.input('ex_rs1_addr', 5);
  const ex_rs2_addr = m.input('ex_rs2_addr', 5);
  const mem_rd_addr = m.input('mem_rd_addr', 5);
  const mem_reg_write = m.input('mem_reg_write', 1);
  const wb_rd_addr = m.input('wb_rd_addr', 5);
  const wb_reg_write = m.input('wb_reg_write', 1);
  const forward_a = m.output('forward_a', 2);
  const forward_b = m.output('forward_b', 2);

  const forward_a_enabled = mem_reg_write.and(mem_rd_addr.neq(m.lit(0, 5))).and(mem_rd_addr.eq(ex_rs1_addr));
  const forward_a_choice = forward_a_enabled.mux(
    m.lit(1, 2),
    wb_reg_write
      .and(wb_rd_addr.neq(m.lit(0, 5)))
      .and(wb_rd_addr.eq(ex_rs1_addr))
      .and(forward_a_enabled.not())
      .mux(m.lit(2, 2), m.lit(0, 2))
  );
  forward_a.connect(forward_a_choice);
  const forward_b_enabled = mem_reg_write.and(mem_rd_addr.neq(m.lit(0, 5))).and(mem_rd_addr.eq(ex_rs2_addr));
  const forward_b_choice = forward_b_enabled.mux(
    m.lit(1, 2),
    wb_reg_write
      .and(wb_rd_addr.neq(m.lit(0, 5)))
      .and(wb_rd_addr.eq(ex_rs2_addr))
      .and(forward_b_enabled.not())
      .mux(m.lit(2, 2), m.lit(0, 2))
  );
  forward_b.connect(forward_b_choice);
});
