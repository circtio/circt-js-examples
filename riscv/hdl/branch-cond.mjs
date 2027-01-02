// BranchCond from circt-rb-examples, riscv/hdl/branch_cond.rb.

import { defineModule } from '@circt/circt';

export const BranchCond = defineModule('riscv_branch_cond', (m) => {
  const rs1_data = m.input('rs1_data', 32);
  const rs2_data = m.input('rs2_data', 32);
  const funct3 = m.input('funct3', 3);
  const branch_taken = m.output('branch_taken', 1);

  const signed_lt = m.node(
    'signed_lt',
    rs1_data.bits(31).neq(rs2_data.bits(31)).mux(rs1_data.bits(31), rs1_data.lt(rs2_data))
  );

  const branch_taken_choice = funct3
    .eq(m.lit(5, 3))
    .mux(
      signed_lt.not().asUInt(),
      funct3
        .eq(m.lit(6, 3))
        .mux(
          rs1_data.lt(rs2_data),
          funct3.eq(m.lit(7, 3)).mux(rs1_data.lt(rs2_data).not().asUInt(), m.lit(0, 1))
        )
    );
  const branch_taken_choice_2 = funct3
    .eq(m.lit(0, 1))
    .mux(
      rs1_data.eq(rs2_data),
      funct3
        .eq(m.lit(1, 1))
        .mux(rs1_data.eq(rs2_data).not().asUInt(), funct3.eq(m.lit(4, 3)).mux(signed_lt, branch_taken_choice))
    );

  // Branch condition evaluation
  branch_taken.connect(branch_taken_choice_2);
});
