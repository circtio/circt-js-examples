// CPU from circt-rb-examples, cpu8/hdl/cpu/cpu.rb.

import { defineModule } from '@circt/circt';
import { ALU } from './alu.mjs';
import { ControlUnit } from './control-unit.mjs';
import { InstructionDecoder } from './instruction-decoder.mjs';
import { DFlipFlop } from './d-flip-flop.mjs';
import { Mux2 } from './mux2.mjs';
import { ProgramCounter } from './program-counter.mjs';
import { Register } from './register.mjs';
import { StackPointer } from './stack-pointer.mjs';

export const CPU = defineModule('cpu_cpu', (m) => {
  const clk = m.input('clk', 1);
  const rst = m.input('rst', 1);
  const mem_data_in = m.input('mem_data_in', 8);
  const mem_data_out = m.output('mem_data_out', 8);
  const mem_addr = m.output('mem_addr', 16);
  const mem_write_en = m.output('mem_write_en', 1);
  const mem_read_en = m.output('mem_read_en', 1);
  const pc_out = m.output('pc_out', 16);
  const acc_out = m.output('acc_out', 8);
  const sp_out = m.output('sp_out', 8);
  const halted = m.output('halted', 1);
  const state_out = m.output('state_out', 8);
  const zero_flag_out = m.output('zero_flag_out', 1);

  // Internal wires
  const instruction_reg = m.wire('instruction_reg', 8);
  const operand_nibble = m.wire('operand_nibble', 4);
  const operand_lo = m.wire('operand_lo', 8);
  const operand_hi = m.wire('operand_hi', 8);
  const operand_16 = m.wire('operand_16', 16);
  const effective_operand = m.wire('effective_operand', 8);
  const mem_data_latched = m.wire('mem_data_latched', 8);
  const indirect_hi = m.wire('indirect_hi', 8);
  const indirect_lo = m.wire('indirect_lo', 8);
  const indirect_addr = m.wire('indirect_addr', 16);
  const alu_result = m.wire('alu_result', 8);
  const alu_zero = m.wire('alu_zero', 1);
  const alu_b_input = m.wire('alu_b_input', 8);
  const zero_flag_reg_out = m.wire('zero_flag_reg_out', 1);
  const zero_flag_next = m.wire('zero_flag_next', 1);
  const acc_result = m.wire('acc_result', 8);

  // Decoder outputs
  const dec_alu_op = m.wire('dec_alu_op', 4);
  const dec_alu_src = m.wire('dec_alu_src', 1);
  const dec_reg_write = m.wire('dec_reg_write', 1);
  const dec_mem_read = m.wire('dec_mem_read', 1);
  const dec_mem_write = m.wire('dec_mem_write', 1);
  const dec_branch = m.wire('dec_branch', 1);
  const dec_jump = m.wire('dec_jump', 1);
  const dec_pc_src = m.wire('dec_pc_src', 2);
  const dec_halt = m.wire('dec_halt', 1);
  const dec_call = m.wire('dec_call', 1);
  const dec_ret = m.wire('dec_ret', 1);
  const dec_instr_length = m.wire('dec_instr_length', 2);
  const dec_is_lda = m.wire('dec_is_lda', 1);
  const dec_sta_indirect = m.wire('dec_sta_indirect', 1);
  const dec_lda_indirect = m.wire('dec_lda_indirect', 1);

  // Control unit outputs
  const ctrl_state = m.wire('ctrl_state', 8);
  const ctrl_mem_addr_sel = m.wire('ctrl_mem_addr_sel', 4);
  const ctrl_mem_read_en = m.wire('ctrl_mem_read_en', 1);
  const ctrl_mem_write_en = m.wire('ctrl_mem_write_en', 1);
  const ctrl_instr_latch_en = m.wire('ctrl_instr_latch_en', 1);
  const ctrl_operand_lo_latch_en = m.wire('ctrl_operand_lo_latch_en', 1);
  const ctrl_operand_hi_latch_en = m.wire('ctrl_operand_hi_latch_en', 1);
  const ctrl_acc_load_en = m.wire('ctrl_acc_load_en', 1);
  const ctrl_zero_flag_load_en = m.wire('ctrl_zero_flag_load_en', 1);
  const ctrl_pc_load_en = m.wire('ctrl_pc_load_en', 1);
  const ctrl_pc_inc_en = m.wire('ctrl_pc_inc_en', 1);
  const ctrl_sp_push_en = m.wire('ctrl_sp_push_en', 1);
  const ctrl_sp_pop_en = m.wire('ctrl_sp_pop_en', 1);
  const ctrl_data_out_sel = m.wire('ctrl_data_out_sel', 2);
  const ctrl_halted = m.wire('ctrl_halted', 1);
  const ctrl_done = m.wire('ctrl_done', 1);
  const ctrl_mem_data_latch_en = m.wire('ctrl_mem_data_latch_en', 1);
  const ctrl_indirect_hi_latch_en = m.wire('ctrl_indirect_hi_latch_en', 1);
  const ctrl_indirect_lo_latch_en = m.wire('ctrl_indirect_lo_latch_en', 1);

  // PC control wires
  const pc_next = m.wire('pc_next', 16);
  const pc_current = m.wire('pc_current', 16);
  const return_addr = m.wire('return_addr', 8);
  const acc_data_in = m.wire('acc_data_in', 8);

  // Program counter Load on either explicit load (branch/jump) or increment
  const pc_update_en = m.wire('pc_update_en', 1);

  // Sub-components
  const decoder = m.instance('decoder', InstructionDecoder);
  const ctrl = m.instance('ctrl', ControlUnit);
  const alu = m.instance('alu', ALU, { width: 8 });
  const pc_reg = m.instance('pc_reg', ProgramCounter, { width: 0x10 });
  const acc = m.instance('acc', Register, { width: 8 });
  const sp = m.instance('sp', StackPointer, { width: 8, initial_rhdl: 0xff });
  const zero_flag_reg = m.instance('zero_flag_reg', DFlipFlop);
  const acc_mux = m.instance('acc_mux', Mux2, { width: 8 });

  // Instruction register (latch instruction from memory)
  const instr_reg = m.instance('instr_reg', Register, { width: 8 });
  const op_lo_reg = m.instance('op_lo_reg', Register, { width: 8 });
  const op_hi_reg = m.instance('op_hi_reg', Register, { width: 8 });
  const mem_data_reg = m.instance('mem_data_reg', Register, { width: 8 });
  const indirect_hi_reg = m.instance('indirect_hi_reg', Register, { width: 8 });
  const indirect_lo_reg = m.instance('indirect_lo_reg', Register, { width: 8 });

  // Decoder connections
  decoder.field('instruction').connect(instruction_reg);
  decoder.field('zero_flag').connect(zero_flag_reg_out);
  dec_alu_op.connect(decoder.field('alu_op'));
  dec_alu_src.connect(decoder.field('alu_src'));
  dec_reg_write.connect(decoder.field('reg_write'));
  dec_mem_read.connect(decoder.field('mem_read'));
  dec_mem_write.connect(decoder.field('mem_write'));
  dec_branch.connect(decoder.field('branch'));
  dec_jump.connect(decoder.field('jump'));
  dec_pc_src.connect(decoder.field('pc_src'));
  dec_halt.connect(decoder.field('halt'));
  dec_call.connect(decoder.field('call'));
  dec_ret.connect(decoder.field('ret'));
  dec_instr_length.connect(decoder.field('instr_length'));
  dec_is_lda.connect(decoder.field('is_lda'));
  dec_sta_indirect.connect(decoder.field('sta_indirect'));
  dec_lda_indirect.connect(decoder.field('lda_indirect'));

  // Control unit connections
  ctrl.field('clk').connect(clk);
  ctrl.field('rst').connect(rst);
  ctrl.field('instr_length').connect(dec_instr_length);
  ctrl.field('is_halt').connect(dec_halt);
  ctrl.field('is_call').connect(dec_call);
  ctrl.field('is_ret').connect(dec_ret);
  ctrl.field('is_branch').connect(dec_branch);
  ctrl.field('is_jump').connect(dec_jump);
  ctrl.field('is_lda').connect(dec_is_lda);
  ctrl.field('is_reg_write').connect(dec_reg_write);
  ctrl.field('instruction').connect(instruction_reg);
  ctrl.field('is_mem_write').connect(dec_mem_write);
  ctrl.field('is_mem_read').connect(dec_mem_read);
  ctrl.field('is_sta_indirect').connect(dec_sta_indirect);
  ctrl.field('is_lda_indirect').connect(dec_lda_indirect);
  ctrl.field('pc_src').connect(dec_pc_src);
  ctrl.field('alu_src').connect(dec_alu_src);
  ctrl.field('sp_empty').connect(sp.field('empty'));
  ctrl.field('sp_full').connect(sp.field('full'));
  ctrl_state.connect(ctrl.field('state'));
  ctrl_mem_addr_sel.connect(ctrl.field('mem_addr_sel'));
  ctrl_mem_read_en.connect(ctrl.field('mem_read_en'));
  ctrl_mem_write_en.connect(ctrl.field('mem_write_en'));
  ctrl_instr_latch_en.connect(ctrl.field('instr_latch_en'));
  ctrl_operand_lo_latch_en.connect(ctrl.field('operand_lo_latch_en'));
  ctrl_operand_hi_latch_en.connect(ctrl.field('operand_hi_latch_en'));
  ctrl_acc_load_en.connect(ctrl.field('acc_load_en'));
  ctrl_zero_flag_load_en.connect(ctrl.field('zero_flag_load_en'));
  ctrl_pc_load_en.connect(ctrl.field('pc_load_en'));
  ctrl_pc_inc_en.connect(ctrl.field('pc_inc_en'));
  ctrl_sp_push_en.connect(ctrl.field('sp_push_en'));
  ctrl_sp_pop_en.connect(ctrl.field('sp_pop_en'));
  ctrl_data_out_sel.connect(ctrl.field('data_out_sel'));
  ctrl_halted.connect(ctrl.field('halted'));
  ctrl_mem_data_latch_en.connect(ctrl.field('mem_data_latch_en'));
  ctrl_indirect_hi_latch_en.connect(ctrl.field('indirect_hi_latch_en'));
  ctrl_indirect_lo_latch_en.connect(ctrl.field('indirect_lo_latch_en'));

  // Instruction register
  instr_reg.field('clk').connect(clk);
  instr_reg.field('rst').connect(rst);
  instr_reg.field('d').connect(mem_data_in);
  instr_reg.field('en').connect(ctrl_instr_latch_en);
  instruction_reg.connect(instr_reg.field('q'));

  // Operand low register
  op_lo_reg.field('clk').connect(clk);
  op_lo_reg.field('rst').connect(rst);
  op_lo_reg.field('d').connect(mem_data_in);
  op_lo_reg.field('en').connect(ctrl_operand_lo_latch_en);
  operand_lo.connect(op_lo_reg.field('q'));

  // Operand high register
  op_hi_reg.field('clk').connect(clk);
  op_hi_reg.field('rst').connect(rst);
  op_hi_reg.field('d').connect(mem_data_in);
  op_hi_reg.field('en').connect(ctrl_operand_hi_latch_en);
  operand_hi.connect(op_hi_reg.field('q'));

  // Memory data latch (for ALU operand read during S_READ_MEM)
  mem_data_reg.field('clk').connect(clk);
  mem_data_reg.field('rst').connect(rst);
  mem_data_reg.field('d').connect(mem_data_in);
  mem_data_reg.field('en').connect(ctrl_mem_data_latch_en);
  mem_data_latched.connect(mem_data_reg.field('q'));

  // Indirect high byte register
  indirect_hi_reg.field('clk').connect(clk);
  indirect_hi_reg.field('rst').connect(rst);
  indirect_hi_reg.field('d').connect(mem_data_in);
  indirect_hi_reg.field('en').connect(ctrl_indirect_hi_latch_en);
  indirect_hi.connect(indirect_hi_reg.field('q'));

  // Indirect low byte register
  indirect_lo_reg.field('clk').connect(clk);
  indirect_lo_reg.field('rst').connect(rst);
  indirect_lo_reg.field('d').connect(mem_data_in);
  indirect_lo_reg.field('en').connect(ctrl_indirect_lo_latch_en);
  indirect_lo.connect(indirect_lo_reg.field('q'));

  // Zero flag register
  zero_flag_reg.field('clk').connect(clk);
  zero_flag_reg.field('rst').connect(rst);
  zero_flag_reg.field('en').connect(ctrl_zero_flag_load_en);
  zero_flag_reg.field('d').connect(zero_flag_next);
  zero_flag_reg_out.connect(zero_flag_reg.field('q'));
  acc_mux.field('a').connect(alu_result);
  acc_mux.field('b').connect(acc_data_in);
  acc_mux.field('sel').connect(dec_is_lda);
  acc_result.connect(acc_mux.field('y'));

  // ALU connections B input uses latched memory data (read during S_READ_MEM)
  alu.field('a').connect(acc_out);
  alu.field('b').connect(alu_b_input);
  alu.field('op').connect(dec_alu_op);
  alu_result.connect(alu.field('result'));
  alu_zero.connect(alu.field('zero'));
  pc_reg.field('clk').connect(clk);
  pc_reg.field('rst').connect(rst);
  pc_reg.field('d').connect(pc_next);
  pc_reg.field('load').connect(pc_update_en);
  pc_current.connect(pc_reg.field('q'));

  // Accumulator
  acc.field('clk').connect(clk);
  acc.field('rst').connect(rst);
  acc.field('d').connect(acc_result);
  acc.field('en').connect(ctrl_acc_load_en);
  acc_out.connect(acc.field('q'));

  // Stack pointer
  sp.field('clk').connect(clk);
  sp.field('rst').connect(rst);
  sp.field('push').connect(ctrl_sp_push_en);
  sp.field('pop').connect(ctrl_sp_pop_en);
  sp_out.connect(sp.field('q'));

  // Outputs
  pc_out.connect(pc_current);
  halted.connect(ctrl_halted);
  state_out.connect(ctrl_state);
  mem_read_en.connect(ctrl_mem_read_en);
  mem_write_en.connect(ctrl_mem_write_en);
  zero_flag_out.connect(zero_flag_reg_out);
  alu.field('cin').connect(m.lit(0, 1));
  pc_reg.field('en').connect(m.lit(0, 1));
  pc_reg.field('inc').connect(m.lit(1, 1));

  // Extract embedded operand from instruction low nibble
  operand_nibble.connect(instruction_reg.bits(3, 0));
  const effective_operand_choice = dec_instr_length.eq(m.lit(1, 2)).mux(instruction_reg.bits(3, 0), operand_lo);
  effective_operand.connect(effective_operand_choice);
  alu_b_input.connect(mem_data_latched);

  // The first fetched byte (operand_lo) holds the high byte of three-byte addresses. Indirect reads latch each named byte.
  operand_16.connect(operand_lo.cat(operand_hi));
  indirect_addr.connect(indirect_hi.cat(indirect_lo));
  const acc_data_in_choice = dec_alu_src.mux(operand_lo, mem_data_latched);

  // ACC data input - for LDI use latched operand, for LDA use latched memory data
  acc_data_in.connect(acc_data_in_choice);
  pc_update_en.connect(ctrl_pc_inc_en.or(ctrl_pc_load_en).or(ctrl_state.eq(m.lit(6, 8)).and(dec_ret).asUInt()));

  // Zero flag next value - for LDI check if operand is zero
  zero_flag_next.connect(
    dec_is_lda.mux(acc_data_in_choice.eq(m.lit(0, 8)).mux(m.lit(1, 1), m.lit(0, 1)), alu_zero)
  );
  const mem_addr_choice = ctrl_mem_addr_sel
    .eq(m.lit(8, 4))
    .mux(
      operand_hi.pad(17),
      ctrl_mem_addr_sel.eq(m.lit(9, 4)).mux(indirect_hi.cat(indirect_lo).pad(17), pc_current.pad(17))
    );
  const mem_addr_choice_2 = ctrl_mem_addr_sel
    .eq(m.lit(6, 3))
    .mux(
      sp_out.add(m.lit(1, 8)).pad(17),
      ctrl_mem_addr_sel.eq(m.lit(7, 3)).mux(operand_lo.pad(17), mem_addr_choice)
    );
  const mem_addr_choice_3 = ctrl_mem_addr_sel
    .eq(m.lit(4, 3))
    .mux(
      operand_lo.cat(operand_hi).pad(17),
      ctrl_mem_addr_sel.eq(m.lit(5, 3)).mux(sp_out.pad(17), mem_addr_choice_2)
    );
  const mem_addr_choice_4 = ctrl_mem_addr_sel
    .eq(m.lit(2, 2))
    .mux(
      pc_current.add(m.lit(2, 16)),
      ctrl_mem_addr_sel.eq(m.lit(3, 2)).mux(effective_operand_choice.pad(17), mem_addr_choice_3)
    );
  const mem_addr_choice_5 = ctrl_mem_addr_sel
    .eq(m.lit(0, 1))
    .mux(
      pc_current.pad(17),
      ctrl_mem_addr_sel.eq(m.lit(1, 1)).mux(pc_current.add(m.lit(1, 16)), mem_addr_choice_4)
    );

  // Memory address select
  mem_addr.connect(mem_addr_choice_5);

  // Memory data out (for writes)
  mem_data_out.connect(ctrl_data_out_sel.eq(m.lit(0, 2)).mux(acc_out, return_addr));

  // Return address for CALL (PC + instruction length)
  return_addr.connect(pc_current.add(dec_instr_length).bits(7, 0));
  const pc_next_choice = dec_pc_src
    .eq(m.lit(1, 1))
    .mux(
      effective_operand_choice.pad(17),
      dec_pc_src.eq(m.lit(2, 2)).mux(operand_lo.cat(operand_hi).pad(17), pc_current.pad(17))
    );
  const pc_next_choice_2 = ctrl_pc_load_en.mux(
    dec_pc_src.eq(m.lit(0, 1)).mux(pc_current.add(dec_instr_length), pc_next_choice),
    dec_ret.mux(mem_data_latched, pc_current)
  );

  // PC next value
  pc_next.connect(ctrl_pc_inc_en.mux(pc_current.add(dec_instr_length), pc_next_choice_2));
  ctrl_done.connect(m.lit(0, 1));
});
