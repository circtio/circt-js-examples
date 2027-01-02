// HazardUnit from circt-rb-examples, riscv/hdl/pipeline/hazard_unit.rb.

import { defineModule } from '@circt/circt';

export const HazardUnit = defineModule('riscv_pipeline_hazard_unit', (m) => {
  const id_rs1_addr = m.input('id_rs1_addr', 5);
  const id_rs2_addr = m.input('id_rs2_addr', 5);
  const ex_rd_addr = m.input('ex_rd_addr', 5);
  const ex_mem_read = m.input('ex_mem_read', 1);
  m.input('mem_rd_addr', 5);
  m.input('mem_mem_read', 1);
  const branch_taken = m.input('branch_taken', 1);
  const jump = m.input('jump', 1);
  const stall = m.output('stall', 1);
  const flush_if_id = m.output('flush_if_id', 1);
  const flush_id_ex = m.output('flush_id_ex', 1);

  const flush_id_ex_match = id_rs1_addr
    .neq(m.lit(0, 5))
    .and(ex_rd_addr.eq(id_rs1_addr))
    .asUInt()
    .or(id_rs2_addr.neq(m.lit(0, 5)).and(ex_rd_addr.eq(id_rs2_addr)).asUInt());
  const load_use_hazard = ex_mem_read.and(flush_id_ex_match.asUInt());
  stall.connect(load_use_hazard.and(branch_taken.or(jump).not()));
  flush_if_id.connect(branch_taken.or(jump));

  // Flush ID/EX on branch taken, jump, or load-use stall (Insert bubble in EX when stalling)
  flush_id_ex.connect(branch_taken.or(jump).or(load_use_hazard));
});
