// CPU from circt-rb-examples, mos6502/hdl/cpu.rb.

import { defineModule } from '@circt/circt';
import { AddressGenerator } from './address-generator.mjs';
import { AddressLatch } from './address-latch.mjs';
import { ALU } from './alu.mjs';
import { ControlUnit } from './control-unit.mjs';
import { DataLatch } from './data-latch.mjs';
import { IndirectAddressCalc } from './indirect-address-calc.mjs';
import { InstructionDecoder } from './instruction-decoder.mjs';
import { InstructionRegister } from './instruction-register.mjs';
import { ProgramCounter } from './program-counter.mjs';
import { Registers } from './registers.mjs';
import { StackPointer } from './stack-pointer.mjs';
import { StatusRegister } from './status-register.mjs';

export const CPU = defineModule('mos6502_cpu', (m) => {
  const clk = m.input('clk', 1);
  const rst = m.input('rst', 1);
  const rdy = m.input('rdy', 1);
  m.input('irq', 1);
  m.input('nmi', 1);
  const data_in = m.input('data_in', 8);
  const data_out = m.output('data_out', 8);
  const addr = m.output('addr', 16);
  const rw = m.output('rw', 1);
  const sync = m.output('sync', 1);
  const ext_pc_load_data = m.input('ext_pc_load_data', 16);
  const ext_pc_load_en = m.input('ext_pc_load_en', 1);
  const ext_a_load_data = m.input('ext_a_load_data', 8);
  const ext_a_load_en = m.input('ext_a_load_en', 1);
  const ext_x_load_data = m.input('ext_x_load_data', 8);
  const ext_x_load_en = m.input('ext_x_load_en', 1);
  const ext_y_load_data = m.input('ext_y_load_data', 8);
  const ext_y_load_en = m.input('ext_y_load_en', 1);
  const ext_sp_load_data = m.input('ext_sp_load_data', 8);
  const ext_sp_load_en = m.input('ext_sp_load_en', 1);
  const reg_a = m.output('reg_a', 8);
  const reg_x = m.output('reg_x', 8);
  const reg_y = m.output('reg_y', 8);
  const reg_sp = m.output('reg_sp', 8);
  const reg_pc = m.output('reg_pc', 16);
  const reg_p = m.output('reg_p', 8);
  const opcode = m.output('opcode', 8);
  const state = m.output('state', 8);
  const halted = m.output('halted', 1);
  const cycle_count = m.output('cycle_count', 32);

  // Internal signals from subcomponents
  const ir_opcode = m.wire('ir_opcode', 8);
  const ir_operand_lo = m.wire('ir_operand_lo', 8);
  const ir_operand_hi = m.wire('ir_operand_hi', 8);
  const dec_addr_mode = m.wire('dec_addr_mode', 4);
  const dec_alu_op = m.wire('dec_alu_op', 4);
  const dec_instr_type = m.wire('dec_instr_type', 4);
  const dec_src_reg = m.wire('dec_src_reg', 2);
  const dec_dst_reg = m.wire('dec_dst_reg', 2);
  const dec_branch_cond = m.wire('dec_branch_cond', 3);
  const dec_is_read = m.wire('dec_is_read', 1);
  const dec_is_write = m.wire('dec_is_write', 1);
  const dec_is_rmw = m.wire('dec_is_rmw', 1);
  const dec_sets_nz = m.wire('dec_sets_nz', 1);
  const dec_sets_c = m.wire('dec_sets_c', 1);
  const dec_sets_v = m.wire('dec_sets_v', 1);
  const dec_writes_reg = m.wire('dec_writes_reg', 1);
  const dec_is_status_op = m.wire('dec_is_status_op', 1);
  const ctrl_state = m.wire('ctrl_state', 8);
  const ctrl_pc_inc = m.wire('ctrl_pc_inc', 1);
  const ctrl_pc_load = m.wire('ctrl_pc_load', 1);
  const ctrl_load_opcode = m.wire('ctrl_load_opcode', 1);
  const ctrl_load_operand_lo = m.wire('ctrl_load_operand_lo', 1);
  const ctrl_load_operand_hi = m.wire('ctrl_load_operand_hi', 1);
  const ctrl_load_addr_lo = m.wire('ctrl_load_addr_lo', 1);
  const ctrl_load_addr_hi = m.wire('ctrl_load_addr_hi', 1);
  const ctrl_load_data = m.wire('ctrl_load_data', 1);
  const ctrl_addr_sel = m.wire('ctrl_addr_sel', 3);
  const ctrl_data_sel = m.wire('ctrl_data_sel', 3);
  const ctrl_reg_write = m.wire('ctrl_reg_write', 1);
  const ctrl_sp_inc = m.wire('ctrl_sp_inc', 1);
  const ctrl_sp_dec = m.wire('ctrl_sp_dec', 1);
  const ctrl_update_flags = m.wire('ctrl_update_flags', 1);
  const ctrl_mem_write = m.wire('ctrl_mem_write', 1);
  const ctrl_halted = m.wire('ctrl_halted', 1);
  const ctrl_cycle_count = m.wire('ctrl_cycle_count', 32);
  const alu_result = m.wire('alu_result', 8);
  const alu_n = m.wire('alu_n', 1);
  const alu_z = m.wire('alu_z', 1);
  const alu_c = m.wire('alu_c', 1);
  const alu_v = m.wire('alu_v', 1);
  const regs_a = m.wire('regs_a', 8);
  const regs_x = m.wire('regs_x', 8);
  const regs_y = m.wire('regs_y', 8);
  const sr_p = m.wire('sr_p', 8);
  const sr_n = m.wire('sr_n', 1);
  const sr_v = m.wire('sr_v', 1);
  const sr_z = m.wire('sr_z', 1);
  const sr_c = m.wire('sr_c', 1);
  const sr_d = m.wire('sr_d', 1);
  const pc_val = m.wire('pc_val', 16);
  const sp_val = m.wire('sp_val', 8);
  const agen_eff_addr = m.wire('agen_eff_addr', 16);
  const agen_page_cross = m.wire('agen_page_cross', 1);
  const acalc_ptr_addr_lo = m.wire('acalc_ptr_addr_lo', 16);
  const acalc_ptr_addr_hi = m.wire('acalc_ptr_addr_hi', 16);
  const alatch_addr_lo = m.wire('alatch_addr_lo', 8);
  const alatch_addr_hi = m.wire('alatch_addr_hi', 8);
  const alatch_addr = m.wire('alatch_addr', 16);
  const dlatch_data = m.wire('dlatch_data', 8);
  const alu_result_latched = m.wire('alu_result_latched', 8);
  const latch_alu_result = m.wire('latch_alu_result', 1);

  // Computed control signals for subcomponents
  const actual_load_a = m.wire('actual_load_a', 1);
  const actual_load_x = m.wire('actual_load_x', 1);
  const actual_load_y = m.wire('actual_load_y', 1);
  const actual_reg_data = m.wire('actual_reg_data', 8);
  const actual_pc_load = m.wire('actual_pc_load', 1);
  const actual_pc_inc = m.wire('actual_pc_inc', 1);
  const actual_pc_addr = m.wire('actual_pc_addr', 16);
  const actual_sp_load = m.wire('actual_sp_load', 1);
  const actual_sp_data = m.wire('actual_sp_data', 8);
  const actual_load_n = m.wire('actual_load_n', 1);
  const actual_load_z = m.wire('actual_load_z', 1);
  const actual_load_c = m.wire('actual_load_c', 1);
  const actual_load_v = m.wire('actual_load_v', 1);
  const actual_load_i = m.wire('actual_load_i', 1);
  const actual_load_d = m.wire('actual_load_d', 1);
  const flag_n_in = m.wire('flag_n_in', 1);
  const flag_z_in = m.wire('flag_z_in', 1);
  const flag_c_in = m.wire('flag_c_in', 1);
  const flag_v_in = m.wire('flag_v_in', 1);
  const flag_i_in = m.wire('flag_i_in', 1);
  const flag_d_in = m.wire('flag_d_in', 1);
  const sr_load_flags = m.wire('sr_load_flags', 1);
  const sr_load_b = m.wire('sr_load_b', 1);
  const sr_b_in = m.wire('sr_b_in', 1);

  // Additional computed signals
  const stack_addr = m.wire('stack_addr', 16);
  const stack_addr_plus1 = m.wire('stack_addr_plus1', 16);
  const alu_a_sel = m.wire('alu_a_sel', 8);
  const alu_b_sel = m.wire('alu_b_sel', 8);
  const pc_hi_byte = m.wire('pc_hi_byte', 8);
  const pc_lo_byte = m.wire('pc_lo_byte', 8);
  const is_execute_state = m.wire('is_execute_state', 1);
  const load_from_imm = m.wire('load_from_imm', 1);
  const load_from_mem = m.wire('load_from_mem', 1);
  const is_load_instr = m.wire('is_load_instr', 1);
  const is_flag_instr = m.wire('is_flag_instr', 1);
  const is_transfer_instr = m.wire('is_transfer_instr', 1);
  const is_tsx_instr = m.wire('is_tsx_instr', 1);
  const is_txs_instr = m.wire('is_txs_instr', 1);
  const flag_set_value = m.wire('flag_set_value', 1);
  const flag_type = m.wire('flag_type', 2);
  const is_flag_c_instr = m.wire('is_flag_c_instr', 1);
  const is_flag_i_instr = m.wire('is_flag_i_instr', 1);
  const is_flag_v_instr = m.wire('is_flag_v_instr', 1);
  const is_flag_d_instr = m.wire('is_flag_d_instr', 1);
  const is_rmw_instr = m.wire('is_rmw_instr', 1);
  const is_write_mem_state = m.wire('is_write_mem_state', 1);
  const is_fetch_op1_state = m.wire('is_fetch_op1_state', 1);
  const is_read_mem_state = m.wire('is_read_mem_state', 1);
  const is_stack_instr = m.wire('is_stack_instr', 1);
  const is_stack_pull_reg = m.wire('is_stack_pull_reg', 1);
  const is_pull_state = m.wire('is_pull_state', 1);
  const actual_load_all = m.wire('actual_load_all', 1);
  const uses_reg_for_nz = m.wire('uses_reg_for_nz', 1);
  const reg_data_n = m.wire('reg_data_n', 1);
  const reg_data_z = m.wire('reg_data_z', 1);
  const is_decode_state = m.wire('is_decode_state', 1);
  const decode_to_execute = m.wire('decode_to_execute', 1);
  const sr_data_in = m.wire('sr_data_in', 8);
  const pc_minus_one = m.wire('pc_minus_one', 16);
  const pc_m1_hi = m.wire('pc_m1_hi', 8);
  const pc_m1_lo = m.wire('pc_m1_lo', 8);
  const is_rts_pull_hi = m.wire('is_rts_pull_hi', 1);
  const is_rti_pull_hi = m.wire('is_rti_pull_hi', 1);
  const is_brk_vec_hi = m.wire('is_brk_vec_hi', 1);
  const return_addr = m.wire('return_addr', 16);

  // Tie unused address latch inputs to 0 load_full is not used - we always load bytes individually via load_lo/load_hi
  const addr_latch_load_full_tied_low = m.wire('addr_latch_load_full_tied_low', 1);

  // Component instances
  const registers = m.instance('registers', Registers);
  const status_reg = m.instance('status_reg', StatusRegister);
  const pc = m.instance('pc', ProgramCounter);
  const sp = m.instance('sp', StackPointer);
  const ir = m.instance('ir', InstructionRegister);
  const addr_latch = m.instance('addr_latch', AddressLatch);
  const data_latch = m.instance('data_latch', DataLatch);
  const alu_latch = m.instance('alu_latch', DataLatch);
  const control = m.instance('control', ControlUnit);
  const alu = m.instance('alu', ALU);
  const decoder = m.instance('decoder', InstructionDecoder);
  const addr_gen = m.instance('addr_gen', AddressGenerator);
  const addr_calc = m.instance('addr_calc', IndirectAddressCalc);

  // Clock and reset to all sequential components
  registers.field('clk').connect(clk);
  status_reg.field('clk').connect(clk);
  pc.field('clk').connect(clk);
  sp.field('clk').connect(clk);
  ir.field('clk').connect(clk);
  addr_latch.field('clk').connect(clk);
  data_latch.field('clk').connect(clk);
  alu_latch.field('clk').connect(clk);
  control.field('clk').connect(clk);
  registers.field('rst').connect(rst);
  status_reg.field('rst').connect(rst);
  pc.field('rst').connect(rst);
  sp.field('rst').connect(rst);
  ir.field('rst').connect(rst);
  addr_latch.field('rst').connect(rst);
  data_latch.field('rst').connect(rst);
  alu_latch.field('rst').connect(rst);
  control.field('rst').connect(rst);

  // Control unit inputs
  control.field('rdy').connect(rdy);

  // IR connections
  ir.field('data_in').connect(data_in);
  ir_opcode.connect(ir.field('opcode'));
  ir_operand_lo.connect(ir.field('operand_lo'));
  ir_operand_hi.connect(ir.field('operand_hi'));
  ir.field('load_opcode').connect(ctrl_load_opcode);
  ir.field('load_operand_lo').connect(ctrl_load_operand_lo);
  ir.field('load_operand_hi').connect(ctrl_load_operand_hi);

  // Decoder connections
  decoder.field('opcode').connect(ir_opcode);
  dec_addr_mode.connect(decoder.field('addr_mode'));
  dec_alu_op.connect(decoder.field('alu_op'));
  dec_instr_type.connect(decoder.field('instr_type'));
  dec_src_reg.connect(decoder.field('src_reg'));
  dec_dst_reg.connect(decoder.field('dst_reg'));
  dec_branch_cond.connect(decoder.field('branch_cond'));
  dec_is_read.connect(decoder.field('is_read'));
  dec_is_write.connect(decoder.field('is_write'));
  dec_is_rmw.connect(decoder.field('is_rmw'));
  dec_sets_nz.connect(decoder.field('sets_nz'));
  dec_sets_c.connect(decoder.field('sets_c'));
  dec_sets_v.connect(decoder.field('sets_v'));
  dec_writes_reg.connect(decoder.field('writes_reg'));
  dec_is_status_op.connect(decoder.field('is_status_op'));

  // Control unit connections
  control.field('addr_mode').connect(dec_addr_mode);
  control.field('instr_type').connect(dec_instr_type);
  control.field('branch_cond').connect(dec_branch_cond);
  control.field('is_read').connect(dec_is_read);
  control.field('is_write').connect(dec_is_write);
  control.field('is_rmw').connect(dec_is_rmw);
  control.field('writes_reg').connect(dec_writes_reg);
  control.field('is_status_op').connect(dec_is_status_op);
  ctrl_state.connect(control.field('state'));
  ctrl_pc_inc.connect(control.field('pc_inc'));
  ctrl_pc_load.connect(control.field('pc_load'));
  ctrl_load_opcode.connect(control.field('load_opcode'));
  ctrl_load_operand_lo.connect(control.field('load_operand_lo'));
  ctrl_load_operand_hi.connect(control.field('load_operand_hi'));
  ctrl_load_addr_lo.connect(control.field('load_addr_lo'));
  ctrl_load_addr_hi.connect(control.field('load_addr_hi'));
  ctrl_load_data.connect(control.field('load_data'));
  ctrl_addr_sel.connect(control.field('addr_sel'));
  ctrl_data_sel.connect(control.field('data_sel'));
  ctrl_reg_write.connect(control.field('reg_write'));
  ctrl_sp_inc.connect(control.field('sp_inc'));
  ctrl_sp_dec.connect(control.field('sp_dec'));
  ctrl_update_flags.connect(control.field('update_flags'));
  ctrl_mem_write.connect(control.field('mem_write'));
  ctrl_halted.connect(control.field('halted'));
  ctrl_cycle_count.connect(control.field('cycle_count'));

  // Status register connections
  sr_n.connect(status_reg.field('n'));
  sr_v.connect(status_reg.field('v'));
  sr_z.connect(status_reg.field('z'));
  sr_c.connect(status_reg.field('c'));
  sr_d.connect(status_reg.field('d'));
  sr_p.connect(status_reg.field('p'));
  control.field('flag_n').connect(sr_n);
  control.field('flag_v').connect(sr_v);
  control.field('flag_z').connect(sr_z);
  control.field('flag_c').connect(sr_c);
  status_reg.field('load_n').connect(actual_load_n);
  status_reg.field('load_z').connect(actual_load_z);
  status_reg.field('load_c').connect(actual_load_c);
  status_reg.field('load_v').connect(actual_load_v);
  status_reg.field('load_i').connect(actual_load_i);
  status_reg.field('load_d').connect(actual_load_d);
  status_reg.field('n_in').connect(flag_n_in);
  status_reg.field('z_in').connect(flag_z_in);
  status_reg.field('c_in').connect(flag_c_in);
  status_reg.field('v_in').connect(flag_v_in);
  status_reg.field('i_in').connect(flag_i_in);
  status_reg.field('d_in').connect(flag_d_in);
  status_reg.field('load_all').connect(actual_load_all);
  status_reg.field('data_in').connect(sr_data_in);
  status_reg.field('load_flags').connect(sr_load_flags);
  status_reg.field('load_b').connect(sr_load_b);
  status_reg.field('b_in').connect(sr_b_in);

  // ALU connections
  alu_result.connect(alu.field('result'));
  alu_n.connect(alu.field('n'));
  alu_z.connect(alu.field('z'));
  alu_c.connect(alu.field('c'));
  alu_v.connect(alu.field('v'));
  alu.field('op').connect(dec_alu_op);
  alu.field('c_in').connect(sr_c);
  alu.field('d_flag').connect(sr_d);
  alu.field('a').connect(alu_a_sel);
  alu.field('b').connect(alu_b_sel);

  // Register connections (use computed signals)
  regs_a.connect(registers.field('a'));
  regs_x.connect(registers.field('x'));
  regs_y.connect(registers.field('y'));
  registers.field('load_a').connect(actual_load_a);
  registers.field('load_x').connect(actual_load_x);
  registers.field('load_y').connect(actual_load_y);
  registers.field('data_in').connect(actual_reg_data);

  // PC connections (use computed signals)
  pc_val.connect(pc.field('pc'));
  pc.field('load').connect(actual_pc_load);
  pc.field('addr_in').connect(actual_pc_addr);
  pc.field('inc').connect(actual_pc_inc);

  // SP connections (use computed signals)
  sp_val.connect(sp.field('sp'));
  sp.field('load').connect(actual_sp_load);
  sp.field('data_in').connect(actual_sp_data);
  sp.field('inc').connect(ctrl_sp_inc);
  sp.field('dec').connect(ctrl_sp_dec);

  // Address generator connections
  addr_gen.field('mode').connect(dec_addr_mode);
  addr_gen.field('operand_lo').connect(ir_operand_lo);
  addr_gen.field('operand_hi').connect(ir_operand_hi);
  addr_gen.field('x_reg').connect(regs_x);
  addr_gen.field('y_reg').connect(regs_y);
  addr_gen.field('pc').connect(pc_val);
  addr_gen.field('sp').connect(sp_val);
  agen_eff_addr.connect(addr_gen.field('eff_addr'));
  agen_page_cross.connect(addr_gen.field('page_cross'));
  control.field('page_cross').connect(agen_page_cross);

  // Indirect address calculator connections
  addr_calc.field('mode').connect(dec_addr_mode);
  addr_calc.field('operand_lo').connect(ir_operand_lo);
  addr_calc.field('operand_hi').connect(ir_operand_hi);
  addr_calc.field('x_reg').connect(regs_x);
  acalc_ptr_addr_lo.connect(addr_calc.field('ptr_addr_lo'));
  acalc_ptr_addr_hi.connect(addr_calc.field('ptr_addr_hi'));

  // Address latch connections
  alatch_addr_lo.connect(addr_latch.field('addr_lo'));
  alatch_addr_hi.connect(addr_latch.field('addr_hi'));
  alatch_addr.connect(addr_latch.field('addr'));
  addr_latch.field('data_in').connect(data_in);
  addr_latch.field('addr_in').connect(agen_eff_addr);
  addr_latch.field('load_lo').connect(ctrl_load_addr_lo);
  addr_latch.field('load_hi').connect(ctrl_load_addr_hi);
  addr_gen.field('indirect_lo').connect(alatch_addr_lo);
  addr_gen.field('indirect_hi').connect(alatch_addr_hi);
  addr_latch.field('load_full').connect(addr_latch_load_full_tied_low);

  // Data latch connections
  dlatch_data.connect(data_latch.field('data'));
  data_latch.field('data_in').connect(data_in);
  data_latch.field('load').connect(ctrl_load_data);

  // ALU result latch connections (for RMW write-back)
  alu_latch.field('data_in').connect(alu_result);
  alu_latch.field('load').connect(latch_alu_result);
  alu_result_latched.connect(alu_latch.field('data'));
  control.field('mem_ready').connect(m.lit(0, 1));

  // Tie unused inputs low
  addr_latch_load_full_tied_low.connect(m.lit(0, 1));

  // Stack address computation (0x0100 + SP forms stack address in page 1)
  stack_addr.connect(m.lit(1, 8).cat(sp_val));
  const stack_addr_plus1_part = m.lit(1, 8).cat(sp_val.add(m.lit(1, 8)).bits(7, 0));
  stack_addr_plus1.connect(stack_addr_plus1_part);

  // PC byte extraction
  pc_hi_byte.connect(pc_val.bits(15, 8));
  pc_lo_byte.connect(pc_val.bits(7, 0));

  // PC-1 for JSR (6502 pushes return address - 1)
  pc_minus_one.connect(pc_val.subWrap(m.lit(1, 16)));
  const pc_m1_hi_part = pc_val.subWrap(m.lit(1, 16)).bits(15, 8);
  pc_m1_hi.connect(pc_m1_hi_part);
  const pc_m1_lo_part = pc_val.subWrap(m.lit(1, 16)).bits(7, 0);
  pc_m1_lo.connect(pc_m1_lo_part);

  // State detection
  is_execute_state.connect(ctrl_state.eq(m.lit(8, 8)));
  is_write_mem_state.connect(ctrl_state.eq(m.lit(9, 8)));
  is_fetch_op1_state.connect(ctrl_state.eq(m.lit(3, 8)));
  is_read_mem_state.connect(ctrl_state.eq(m.lit(7, 8)));
  is_pull_state.connect(ctrl_state.eq(m.lit(0xb, 8)));
  is_decode_state.connect(ctrl_state.eq(m.lit(2, 8)));

  // RTS/RTI/BRK vector states - for loading PC from return address
  is_rts_pull_hi.connect(ctrl_state.eq(m.lit(0x11, 8)));
  is_rti_pull_hi.connect(ctrl_state.eq(m.lit(0x14, 8)));
  is_brk_vec_hi.connect(ctrl_state.eq(m.lit(0x19, 8)));
  return_addr.connect(data_in.cat(alatch_addr_lo));
  const decode_to_execute_enabled = ctrl_state.eq(m.lit(2, 8)).and(dec_addr_mode.eq(m.lit(0, 4)));

  // Implied mode instructions transition directly from DECODE to EXECUTE This is used for TXS timing since it doesn't set writes_reg
  decode_to_execute.connect(decode_to_execute_enabled);

  // Addressing mode detection
  load_from_imm.connect(dec_addr_mode.eq(m.lit(2, 4)));
  load_from_mem.connect(dec_addr_mode.eq(m.lit(2, 4)).not());

  // Instruction type detection (TYPE_LOAD = 1, TYPE_TRANSFER = 3, TYPE_STACK = 8, TYPE_FLAG = 9)
  is_load_instr.connect(dec_instr_type.eq(m.lit(1, 4)));
  is_transfer_instr.connect(dec_instr_type.eq(m.lit(3, 4)));
  is_flag_instr.connect(dec_instr_type.eq(m.lit(9, 4)));
  is_stack_instr.connect(dec_instr_type.eq(m.lit(8, 4)));
  const is_stack_pull_reg_enabled = dec_instr_type
    .eq(m.lit(8, 4))
    .and(dec_writes_reg)
    .and(dec_is_status_op.not());
  is_stack_pull_reg.connect(is_stack_pull_reg_enabled);
  is_tsx_instr.connect(ir_opcode.eq(m.lit(0xba, 8)));
  is_txs_instr.connect(ir_opcode.eq(m.lit(0x9a, 8)));

  // For flag instructions (SEC/CLC/SED/CLD/SEI/CLI/CLV), bit 5 of opcode = set(1)/clear(0)
  flag_set_value.connect(ir_opcode.bits(5));
  flag_type.connect(ir_opcode.bits(7, 6));
  const is_flag_c_instr_enabled = dec_instr_type.eq(m.lit(9, 4)).and(ir_opcode.bits(7, 6).eq(m.lit(0, 2)));
  is_flag_c_instr.connect(is_flag_c_instr_enabled);
  const is_flag_i_instr_enabled = dec_instr_type.eq(m.lit(9, 4)).and(ir_opcode.bits(7, 6).eq(m.lit(1, 2)));
  is_flag_i_instr.connect(is_flag_i_instr_enabled);
  const is_flag_v_instr_enabled = dec_instr_type.eq(m.lit(9, 4)).and(ir_opcode.bits(7, 6).eq(m.lit(2, 2)));
  is_flag_v_instr.connect(is_flag_v_instr_enabled);
  const is_flag_d_instr_enabled = dec_instr_type.eq(m.lit(9, 4)).and(ir_opcode.bits(7, 6).eq(m.lit(3, 2)));
  is_flag_d_instr.connect(is_flag_d_instr_enabled);

  // Status register unused inputs (tie to 0) load_flags is not used - we use individual load_n/z/c/v instead load_b and b_in are not used - B flag is rarely modified
  sr_load_flags.connect(m.lit(0, 1));
  sr_load_b.connect(m.lit(0, 1));
  sr_b_in.connect(m.lit(0, 1));

  // RMW instruction detection (INC/DEC memory, shifts on memory)
  is_rmw_instr.connect(dec_is_rmw);

  // Latch ALU result during EXECUTE state for RMW operations This captures the result before the carry flag gets updated
  latch_alu_result.connect(ctrl_state.eq(m.lit(8, 8)).and(dec_is_rmw));
  const alu_a_sel_choice = dec_is_rmw.mux(
    dlatch_data,
    dec_src_reg
      .bits(1)
      .mux(dec_src_reg.bits(0).mux(dlatch_data, regs_y), dec_src_reg.bits(0).mux(regs_x, regs_a))
  );
  alu_a_sel.connect(alu_a_sel_choice);
  const alu_b_sel_choice = dec_addr_mode
    .eq(m.lit(2, 4))
    .mux(
      ctrl_state.eq(m.lit(3, 8)).mux(data_in, ir_operand_lo),
      ctrl_state.eq(m.lit(7, 8)).mux(data_in, dlatch_data)
    );

  // ALU input B selection For immediate mode during FETCH_OP1, use data_in directly (operand not yet in IR) For memory mode during READ_MEM, use data_in directly (data not yet in latch)
  alu_b_sel.connect(alu_b_sel_choice);
  const actual_reg_data_choice = dec_addr_mode
    .eq(m.lit(2, 4))
    .mux(
      ctrl_state.eq(m.lit(3, 8)).mux(data_in, ir_operand_lo),
      ctrl_state.eq(m.lit(7, 8)).mux(data_in, dlatch_data)
    );
  const actual_reg_data_choice_2 = is_stack_pull_reg_enabled.mux(
    ctrl_state.eq(m.lit(0xb, 8)).mux(data_in, dlatch_data),
    dec_instr_type
      .eq(m.lit(1, 4))
      .mux(actual_reg_data_choice, dec_instr_type.eq(m.lit(3, 4)).mux(alu_a_sel_choice, alu_result))
  );
  const actual_reg_data_choice_3 = ext_a_load_en
    .or(ext_x_load_en)
    .or(ext_y_load_en)
    .mux(
      ext_a_load_en.mux(ext_a_load_data, ext_x_load_en.mux(ext_x_load_data, ext_y_load_data)),
      ir_opcode.eq(m.lit(0xba, 8)).mux(sp_val, actual_reg_data_choice_2)
    );
  actual_reg_data.connect(actual_reg_data_choice_3);
  actual_load_a.connect(ext_a_load_en.or(ctrl_reg_write.and(dec_dst_reg.eq(m.lit(0, 2)))));
  actual_load_x.connect(
    ext_x_load_en
      .or(ctrl_reg_write.and(dec_dst_reg.eq(m.lit(1, 2))))
      .or(ir_opcode.eq(m.lit(0xba, 8)).and(ctrl_reg_write))
  );
  actual_load_y.connect(ext_y_load_en.or(ctrl_reg_write.and(dec_dst_reg.eq(m.lit(2, 2)))));
  actual_pc_load.connect(ext_pc_load_en.or(ctrl_pc_load));
  actual_pc_inc.connect(ctrl_pc_inc);
  const actual_pc_addr_choice = ctrl_state
    .eq(m.lit(0x11, 8))
    .or(ctrl_state.eq(m.lit(0x14, 8)))
    .or(ctrl_state.eq(m.lit(0x19, 8)))
    .mux(data_in.cat(alatch_addr_lo), agen_eff_addr);
  actual_pc_addr.connect(ext_pc_load_en.mux(ext_pc_load_data, actual_pc_addr_choice));

  // SP control TXS (0x9A) transfers X to SP Use decode_to_execute for early timing (TXS doesn't set writes_reg, so ctrl_reg_write=0)
  actual_sp_load.connect(ext_sp_load_en.or(ir_opcode.eq(m.lit(0x9a, 8)).and(decode_to_execute_enabled)));
  actual_sp_data.connect(ir_opcode.eq(m.lit(0x9a, 8)).mux(regs_x, ext_sp_load_data));
  actual_load_n.connect(
    ctrl_update_flags
      .and(dec_sets_nz)
      .and(dec_is_rmw.not())
      .or(ctrl_state.eq(m.lit(9, 8)).and(dec_is_rmw).and(dec_sets_nz))
  );
  actual_load_z.connect(
    ctrl_update_flags
      .and(dec_sets_nz)
      .and(dec_is_rmw.not())
      .or(ctrl_state.eq(m.lit(9, 8)).and(dec_is_rmw).and(dec_sets_nz))
  );
  const actual_load_c_match = ctrl_update_flags
    .and(dec_sets_c)
    .and(dec_is_rmw.not())
    .or(ctrl_state.eq(m.lit(9, 8)).and(dec_is_rmw).and(dec_sets_c))
    .or(is_flag_c_instr_enabled.and(ctrl_update_flags));
  actual_load_c.connect(actual_load_c_match);
  actual_load_v.connect(ctrl_update_flags.and(dec_sets_v).or(is_flag_v_instr_enabled.and(ctrl_update_flags)));
  actual_load_i.connect(is_flag_i_instr_enabled.and(ctrl_update_flags));
  actual_load_d.connect(is_flag_d_instr_enabled.and(ctrl_update_flags));
  flag_n_in.connect(uses_reg_for_nz.mux(reg_data_n, alu_n));
  flag_z_in.connect(uses_reg_for_nz.mux(reg_data_z, alu_z));
  flag_c_in.connect(is_flag_c_instr_enabled.mux(ir_opcode.bits(5), alu_c));
  flag_v_in.connect(is_flag_v_instr_enabled.mux(m.lit(0, 1), alu_v));
  flag_i_in.connect(ir_opcode.bits(5));
  flag_d_in.connect(ir_opcode.bits(5));
  actual_load_all.connect(
    dec_instr_type.eq(m.lit(8, 4)).and(dec_is_status_op).and(dec_is_read).and(ctrl_update_flags)
  );

  // Status register data input During PULL state for PLP, use data_in directly (dlatch_data not captured yet) Otherwise use dlatch_data
  sr_data_in.connect(ctrl_state.eq(m.lit(0xb, 8)).mux(data_in, dlatch_data));

  // For load/transfer/PLA instructions, N/Z flags come from register data, not ALU This is because these instructions bypass the ALU (data goes directly to register)
  uses_reg_for_nz.connect(
    dec_instr_type
      .eq(m.lit(1, 4))
      .or(dec_instr_type.eq(m.lit(3, 4)))
      .or(is_stack_pull_reg_enabled)
  );

  // Compute N/Z from actual_reg_data for load/transfer/PLA
  reg_data_n.connect(actual_reg_data_choice_3.bits(7));
  reg_data_z.connect(actual_reg_data_choice_3.eq(m.lit(0, 8)));
  const addr_choice = ctrl_addr_sel
    .eq(m.lit(5, 3))
    .mux(
      m.lit(1, 8).cat(sp_val),
      ctrl_addr_sel
        .eq(m.lit(6, 3))
        .mux(stack_addr_plus1_part, ctrl_addr_sel.eq(m.lit(7, 3)).mux(m.lit(0xfffe, 16), pc_val))
    );
  const addr_choice_2 = ctrl_addr_sel
    .eq(m.lit(2, 2))
    .mux(
      acalc_ptr_addr_lo,
      ctrl_addr_sel
        .eq(m.lit(3, 2))
        .mux(acalc_ptr_addr_hi, ctrl_addr_sel.eq(m.lit(4, 3)).mux(agen_eff_addr, addr_choice))
    );
  addr.connect(
    ctrl_addr_sel
      .eq(m.lit(0, 1))
      .mux(pc_val, ctrl_addr_sel.eq(m.lit(1, 1)).mux(m.lit(0xfffc, 16), addr_choice_2))
  );
  const data_out_choice = ctrl_data_sel
    .bits(2)
    .mux(
      ctrl_data_sel
        .bits(1)
        .mux(
          ctrl_data_sel.bits(0).mux(regs_a, regs_y),
          ctrl_data_sel.bits(0).mux(regs_x, sr_p.or(m.lit(0x30, 8)))
        ),
      ctrl_data_sel
        .bits(1)
        .mux(
          ctrl_data_sel.bits(0).mux(pc_m1_lo_part, pc_m1_hi_part),
          ctrl_data_sel.bits(0).mux(alu_result, regs_a)
        )
    );

  // Data output mux (7-way based on ctrl_data_sel) For JSR (data_sel 2,3), use PC-1 since 6502 pushes return address minus 1
  data_out.connect(data_out_choice);

  // RW signal
  rw.connect(ctrl_mem_write.not());

  // Sync signal
  sync.connect(ctrl_state.eq(m.lit(1, 8)));

  // Debug outputs
  reg_a.connect(regs_a);
  reg_x.connect(regs_x);
  reg_y.connect(regs_y);
  reg_sp.connect(sp_val);
  reg_pc.connect(pc_val);
  reg_p.connect(sr_p);
  opcode.connect(ir_opcode);
  state.connect(ctrl_state);
  halted.connect(ctrl_halted);
  cycle_count.connect(ctrl_cycle_count);
});
