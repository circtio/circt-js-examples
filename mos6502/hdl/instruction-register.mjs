// InstructionRegister from circt-rb-examples, mos6502/hdl/registers/instruction_register.rb.

import { defineModule } from '@circt/circt';

export const InstructionRegister = defineModule('mos6502_instruction_register', (m) => {
  const clk = m.input('clk', 1);
  const rst = m.input('rst', 1);
  const load_opcode = m.input('load_opcode', 1);
  const load_operand_lo = m.input('load_operand_lo', 1);
  const load_operand_hi = m.input('load_operand_hi', 1);
  const data_in = m.input('data_in', 8);
  const opcode = m.output('opcode', 8);
  const operand_lo = m.output('operand_lo', 8);
  const operand_hi = m.output('operand_hi', 8);
  const operand = m.output('operand', 16);
  const operand_hi_reset = rst.asUInt().asUInt().asAsyncReset();

  const opcode_reg = m.dontTouch(
    m.reg('opcode_reg', 8, { clock: clk.asUInt().asClock(), reset: operand_hi_reset, init: m.lit(0, 8) })
  );
  const operand_lo_reg = m.dontTouch(
    m.reg('operand_lo_reg', 8, { clock: clk.asUInt().asClock(), reset: operand_hi_reset, init: m.lit(0, 8) })
  );
  const operand_hi_reg = m.dontTouch(
    m.reg('operand_hi_reg', 8, { clock: clk.asUInt().asClock(), reset: operand_hi_reset, init: m.lit(0, 8) })
  );

  opcode_reg.connect(load_opcode.mux(data_in, opcode));
  operand_lo_reg.connect(load_operand_lo.mux(data_in, operand_lo));
  operand_hi_reg.connect(load_operand_hi.mux(data_in, operand_hi));
  operand.connect(operand_hi.cat(operand_lo));
  opcode.connect(opcode_reg);
  operand_lo.connect(operand_lo_reg);
  operand_hi.connect(operand_hi_reg);
});
