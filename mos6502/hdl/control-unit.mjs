// ControlUnit from circt-rb-examples, mos6502/hdl/control_unit.rb.

import { defineModule } from '@circt/circt';

export const ControlUnit = defineModule('mos6502_control_unit', (m) => {
  const clk = m.input('clk', 1);
  const rst = m.input('rst', 1);
  const rdy = m.input('rdy', 1);
  const addr_mode = m.input('addr_mode', 4);
  const instr_type = m.input('instr_type', 4);
  const branch_cond = m.input('branch_cond', 3);
  const is_read = m.input('is_read', 1);
  const is_write = m.input('is_write', 1);
  const is_rmw = m.input('is_rmw', 1);
  const writes_reg = m.input('writes_reg', 1);
  const is_status_op = m.input('is_status_op', 1);
  const flag_n = m.input('flag_n', 1);
  const flag_v = m.input('flag_v', 1);
  const flag_z = m.input('flag_z', 1);
  const flag_c = m.input('flag_c', 1);
  m.input('page_cross', 1);
  m.input('mem_ready', 1);
  const state = m.output('state', 8);
  const state_before = m.output('state_before', 8);
  const state_pre = m.output('state_pre', 8);
  const pc_inc = m.output('pc_inc', 1);
  const pc_load = m.output('pc_load', 1);
  const load_opcode = m.output('load_opcode', 1);
  const load_operand_lo = m.output('load_operand_lo', 1);
  const load_operand_hi = m.output('load_operand_hi', 1);
  const load_addr_lo = m.output('load_addr_lo', 1);
  const load_addr_hi = m.output('load_addr_hi', 1);
  const load_data = m.output('load_data', 1);
  const mem_read = m.output('mem_read', 1);
  const mem_write = m.output('mem_write', 1);
  const addr_sel = m.output('addr_sel', 3);
  const data_sel = m.output('data_sel', 3);
  const alu_enable = m.output('alu_enable', 1);
  const reg_write = m.output('reg_write', 1);
  const sp_inc = m.output('sp_inc', 1);
  const sp_dec = m.output('sp_dec', 1);
  const update_flags = m.output('update_flags', 1);
  const done = m.output('done', 1);
  const halted = m.output('halted', 1);
  const cycle_count = m.output('cycle_count', 32);
  const reset_step = m.output('reset_step', 8);
  const branch_taken_val_choice = branch_cond
    .eq(m.lit(5, 3))
    .mux(
      flag_c.eq(m.lit(1, 1)),
      branch_cond
        .eq(m.lit(6, 3))
        .mux(flag_z.eq(m.lit(0, 1)), branch_cond.eq(m.lit(7, 3)).mux(flag_z.eq(m.lit(1, 1)), m.lit(0, 1)))
    );
  const branch_taken_val_choice_2 = branch_cond
    .eq(m.lit(2, 2))
    .mux(
      flag_v.eq(m.lit(0, 1)),
      branch_cond
        .eq(m.lit(3, 2))
        .mux(
          flag_v.eq(m.lit(1, 1)),
          branch_cond.eq(m.lit(4, 3)).mux(flag_c.eq(m.lit(0, 1)), branch_taken_val_choice)
        )
    );
  const branch_taken_val_choice_3 = branch_cond
    .eq(m.lit(0, 1))
    .mux(
      flag_n.eq(m.lit(0, 1)),
      branch_cond.eq(m.lit(1, 1)).mux(flag_n.eq(m.lit(1, 1)), branch_taken_val_choice_2)
    );

  // Branch taken logic
  const branch_taken_val = m.node('branch_taken_val', branch_taken_val_choice_3);

  // Helper conditions
  const needs_read_val = m.node('needs_read_val', is_read.or(is_rmw));
  const is_implied_or_acc = m.node(
    'is_implied_or_acc',
    addr_mode
      .eq(m.lit(0, 4))
      .or(addr_mode.eq(m.lit(1, 4)))
      .asUInt()
  );
  const decode_alu_like_asUInt = instr_type
    .eq(m.lit(0, 4))
    .or(instr_type.eq(m.lit(1, 4)))
    .asUInt()
    .or(instr_type.eq(m.lit(2, 4)))
    .asUInt()
    .or(instr_type.eq(m.lit(4, 4)))
    .asUInt();

  // Next state after decode (complex logic)
  const decode_alu_like = m.node(
    'decode_alu_like',
    decode_alu_like_asUInt.or(instr_type.eq(m.lit(5, 4))).asUInt()
  );
  const decode_next_choice = instr_type
    .eq(m.lit(7, 4))
    .mux(
      addr_mode.eq(m.lit(0, 4)).mux(m.lit(0x10, 8), m.lit(3, 8)),
      instr_type
        .eq(m.lit(8, 4))
        .mux(
          is_write.mux(m.lit(0xa, 8), m.lit(0xb, 8)),
          instr_type.eq(m.lit(0xb, 4)).mux(m.lit(0x15, 8), m.lit(1, 8))
        )
    );
  const decode_next_choice_2 = instr_type
    .eq(m.lit(3, 4))
    .or(instr_type.eq(m.lit(9, 4)))
    .asUInt()
    .or(instr_type.eq(m.lit(0xa, 4)))
    .asUInt()
    .mux(m.lit(8, 8), instr_type.eq(m.lit(6, 4)).mux(m.lit(3, 8), decode_next_choice));
  const decode_next = m.node(
    'decode_next',
    decode_alu_like.mux(is_implied_or_acc.mux(m.lit(8, 8), m.lit(3, 8)), decode_next_choice_2)
  );

  // Next state after fetch_op1
  const is_zp_mode = m.node(
    'is_zp_mode',
    addr_mode
      .eq(m.lit(3, 4))
      .or(addr_mode.eq(m.lit(4, 4)))
      .asUInt()
      .or(addr_mode.eq(m.lit(5, 4)))
      .asUInt()
  );
  const is_indirect_mode = m.node(
    'is_indirect_mode',
    addr_mode
      .eq(m.lit(0xa, 4))
      .or(addr_mode.eq(m.lit(0xb, 4)))
      .asUInt()
  );
  const fetch_op1_next_choice = is_zp_mode.mux(
    needs_read_val.mux(m.lit(7, 8), is_write.mux(m.lit(9, 8), m.lit(8, 8))),
    addr_mode.eq(m.lit(0xc, 4)).mux(m.lit(0xc, 8), is_indirect_mode.mux(m.lit(5, 8), m.lit(4, 8)))
  );
  const fetch_op1_next = m.node(
    'fetch_op1_next',
    addr_mode.eq(m.lit(2, 4)).mux(m.lit(8, 8), fetch_op1_next_choice)
  );
  const fetch_op2_next_choice = instr_type
    .eq(m.lit(7, 4))
    .and(is_write)
    .asUInt()
    .mux(m.lit(0xe, 8), needs_read_val.mux(m.lit(7, 8), is_write.mux(m.lit(9, 8), m.lit(8, 8))));

  // Next state after fetch_op2
  const fetch_op2_next = m.node(
    'fetch_op2_next',
    addr_mode.eq(m.lit(9, 4)).mux(m.lit(5, 8), fetch_op2_next_choice)
  );

  // Next state after addr_hi
  const addr_hi_next = m.node(
    'addr_hi_next',
    addr_mode
      .eq(m.lit(9, 4))
      .mux(m.lit(8, 8), needs_read_val.mux(m.lit(7, 8), is_write.mux(m.lit(9, 8), m.lit(8, 8))))
  );
  const state_reset = rst.asUInt().asUInt().asAsyncReset();

  // Increment cycle count when ready
  const cycle_count_reg = m.dontTouch(
    m.reg('cycle_count_reg', 32, { clock: clk.asUInt().asClock(), reset: state_reset, init: m.lit(0, 32) })
  );

  // Reset step counter (for reset sequence)
  const reset_step_reg = m.dontTouch(
    m.reg('reset_step_reg', 8, { clock: clk.asUInt().asClock(), reset: state_reset, init: m.lit(0, 8) })
  );

  // State machine transitions
  const state_reg = m.dontTouch(
    m.reg('state_reg', 8, { clock: clk.asUInt().asClock(), reset: state_reset, init: m.lit(0, 8) })
  );

  cycle_count_reg.connect(rdy.eq(m.lit(1, 1)).mux(cycle_count.add(m.lit(1, 32)), cycle_count.pad(33)));
  reset_step_reg.connect(
    state
      .eq(m.lit(0, 8))
      .mux(rdy.eq(m.lit(1, 1)).mux(reset_step.add(m.lit(1, 8)).bits(7, 0), reset_step), m.lit(0, 8))
  );
  const state_reg_choice = state
    .eq(m.lit(0x18, 5))
    .mux(
      m.lit(0x19, 8),
      state.eq(m.lit(0x19, 5)).mux(m.lit(0xff, 8), state.eq(m.lit(0xff, 8)).mux(m.lit(0xff, 8), m.lit(1, 8)))
    );
  const state_reg_choice_2 = state
    .eq(m.lit(0x15, 5))
    .mux(
      m.lit(0x16, 8),
      state
        .eq(m.lit(0x16, 5))
        .mux(m.lit(0x17, 8), state.eq(m.lit(0x17, 5)).mux(m.lit(0x18, 8), state_reg_choice))
    );
  const state_reg_choice_3 = state
    .eq(m.lit(0x12, 5))
    .mux(
      m.lit(0x13, 8),
      state
        .eq(m.lit(0x13, 5))
        .mux(m.lit(0x14, 8), state.eq(m.lit(0x14, 5)).mux(m.lit(1, 8), state_reg_choice_2))
    );
  const state_reg_choice_4 = state
    .eq(m.lit(0xf, 4))
    .mux(
      m.lit(8, 8),
      state
        .eq(m.lit(0x10, 5))
        .mux(m.lit(0x11, 8), state.eq(m.lit(0x11, 5)).mux(m.lit(1, 8), state_reg_choice_3))
    );
  const state_reg_choice_5 = state
    .eq(m.lit(0xa, 4))
    .mux(
      m.lit(1, 8),
      state.eq(m.lit(0xb, 4)).mux(m.lit(8, 8), state.eq(m.lit(0xe, 4)).mux(m.lit(0xf, 8), state_reg_choice_4))
    );
  const state_reg_choice_6 = state
    .eq(m.lit(9, 4))
    .mux(
      m.lit(1, 8),
      state
        .eq(m.lit(0xc, 4))
        .mux(
          branch_taken_val.mux(m.lit(0xd, 8), m.lit(1, 8)),
          state.eq(m.lit(0xd, 4)).mux(m.lit(1, 8), state_reg_choice_5)
        )
    );
  const state_reg_choice_7 = state
    .eq(m.lit(6, 3))
    .mux(
      addr_hi_next,
      state
        .eq(m.lit(7, 3))
        .mux(m.lit(8, 8), state.eq(m.lit(8, 4)).mux(is_rmw.mux(m.lit(9, 8), m.lit(1, 8)), state_reg_choice_6))
    );
  const state_reg_choice_8 = state
    .eq(m.lit(3, 2))
    .mux(
      fetch_op1_next,
      state.eq(m.lit(4, 3)).mux(fetch_op2_next, state.eq(m.lit(5, 3)).mux(m.lit(6, 8), state_reg_choice_7))
    );
  const state_reg_choice_9 = state
    .eq(m.lit(0, 1))
    .mux(
      reset_step.geq(m.lit(5, 8)).mux(m.lit(1, 8), m.lit(0, 8)),
      state.eq(m.lit(1, 1)).mux(m.lit(2, 8), state.eq(m.lit(2, 2)).mux(decode_next, state_reg_choice_8))
    );
  state_reg.connect(rdy.eq(m.lit(1, 1)).mux(state_reg_choice_9, state));

  // state_before and state_pre are just the current state (for control signal alignment)
  state_before.connect(state);
  state_pre.connect(state);
  halted.connect(state.eq(m.lit(0xff, 8)));
  const mem_read_choice = state
    .eq(m.lit(0x13, 5))
    .mux(
      m.lit(1, 1),
      state
        .eq(m.lit(0x14, 5))
        .mux(
          m.lit(1, 1),
          state.eq(m.lit(0x18, 5)).mux(m.lit(1, 1), state.eq(m.lit(0x19, 5)).mux(m.lit(1, 1), m.lit(0, 1)))
        )
    );
  const mem_read_choice_2 = state
    .eq(m.lit(0x10, 5))
    .mux(
      m.lit(1, 1),
      state.eq(m.lit(0x11, 5)).mux(m.lit(1, 1), state.eq(m.lit(0x12, 5)).mux(m.lit(1, 1), mem_read_choice))
    );
  const mem_read_choice_3 = state
    .eq(m.lit(5, 3))
    .mux(
      m.lit(1, 1),
      state
        .eq(m.lit(6, 3))
        .mux(
          m.lit(1, 1),
          state.eq(m.lit(7, 3)).mux(m.lit(1, 1), state.eq(m.lit(0xb, 4)).mux(m.lit(1, 1), mem_read_choice_2))
        )
    );
  const mem_read_choice_4 = state
    .eq(m.lit(0, 1))
    .mux(
      m.lit(1, 1),
      state
        .eq(m.lit(1, 1))
        .mux(
          m.lit(1, 1),
          state.eq(m.lit(3, 2)).mux(m.lit(1, 1), state.eq(m.lit(4, 3)).mux(m.lit(1, 1), mem_read_choice_3))
        )
    );
  mem_read.connect(mem_read_choice_4);
  const mem_write_choice = state
    .eq(m.lit(0xf, 4))
    .mux(
      m.lit(1, 1),
      state
        .eq(m.lit(0x15, 5))
        .mux(
          m.lit(1, 1),
          state.eq(m.lit(0x16, 5)).mux(m.lit(1, 1), state.eq(m.lit(0x17, 5)).mux(m.lit(1, 1), m.lit(0, 1)))
        )
    );
  mem_write.connect(
    state
      .eq(m.lit(9, 4))
      .mux(
        m.lit(1, 1),
        state.eq(m.lit(0xa, 4)).mux(m.lit(1, 1), state.eq(m.lit(0xe, 4)).mux(m.lit(1, 1), mem_write_choice))
      )
  );
  const pc_inc_choice = state
    .eq(m.lit(1, 1))
    .mux(
      m.lit(1, 1),
      state
        .eq(m.lit(3, 2))
        .mux(
          m.lit(1, 1),
          state.eq(m.lit(4, 3)).mux(m.lit(1, 1), state.eq(m.lit(0x11, 5)).mux(m.lit(1, 1), m.lit(0, 1)))
        )
    );
  pc_inc.connect(pc_inc_choice);
  load_opcode.connect(state.eq(m.lit(1, 8)));
  load_operand_lo.connect(state.eq(m.lit(3, 8)));
  load_operand_hi.connect(state.eq(m.lit(4, 8)));
  const load_addr_lo_choice = state
    .eq(m.lit(5, 3))
    .mux(
      m.lit(1, 1),
      state
        .eq(m.lit(0x10, 5))
        .mux(
          m.lit(1, 1),
          state.eq(m.lit(0x13, 5)).mux(m.lit(1, 1), state.eq(m.lit(0x18, 5)).mux(m.lit(1, 1), m.lit(0, 1)))
        )
    );
  load_addr_lo.connect(load_addr_lo_choice);
  load_addr_hi.connect(state.eq(m.lit(6, 3)).mux(m.lit(1, 1), m.lit(0, 1)));
  load_data.connect(
    state.eq(m.lit(7, 3)).mux(m.lit(1, 1), state.eq(m.lit(0xb, 4)).mux(m.lit(1, 1), m.lit(0, 1)))
  );
  alu_enable.connect(state.eq(m.lit(8, 8)));
  const sp_inc_choice = state
    .eq(m.lit(0x11, 5))
    .mux(
      m.lit(1, 1),
      state
        .eq(m.lit(0x12, 5))
        .mux(
          m.lit(1, 1),
          state.eq(m.lit(0x13, 5)).mux(m.lit(1, 1), state.eq(m.lit(0x14, 5)).mux(m.lit(1, 1), m.lit(0, 1)))
        )
    );
  sp_inc.connect(
    state.eq(m.lit(0xb, 4)).mux(m.lit(1, 1), state.eq(m.lit(0x10, 5)).mux(m.lit(1, 1), sp_inc_choice))
  );
  const sp_dec_choice = state
    .eq(m.lit(0xf, 4))
    .mux(
      m.lit(1, 1),
      state
        .eq(m.lit(0x15, 5))
        .mux(
          m.lit(1, 1),
          state.eq(m.lit(0x16, 5)).mux(m.lit(1, 1), state.eq(m.lit(0x17, 5)).mux(m.lit(1, 1), m.lit(0, 1)))
        )
    );
  sp_dec.connect(
    state.eq(m.lit(0xa, 4)).mux(m.lit(1, 1), state.eq(m.lit(0xe, 4)).mux(m.lit(1, 1), sp_dec_choice))
  );
  const addr_sel_choice = state
    .eq(m.lit(0x16, 5))
    .mux(
      m.lit(5, 3),
      state
        .eq(m.lit(0x17, 5))
        .mux(
          m.lit(5, 3),
          state.eq(m.lit(0x18, 5)).mux(m.lit(7, 3), state.eq(m.lit(0x19, 5)).mux(m.lit(7, 3), m.lit(0, 3)))
        )
    );
  const addr_sel_choice_2 = state
    .eq(m.lit(0x13, 5))
    .mux(
      m.lit(6, 3),
      state.eq(m.lit(0x14, 5)).mux(m.lit(6, 3), state.eq(m.lit(0x15, 5)).mux(m.lit(5, 3), addr_sel_choice))
    );
  const addr_sel_choice_3 = state
    .eq(m.lit(0x10, 5))
    .mux(
      m.lit(6, 3),
      state.eq(m.lit(0x11, 5)).mux(m.lit(6, 3), state.eq(m.lit(0x12, 5)).mux(m.lit(6, 3), addr_sel_choice_2))
    );
  const addr_sel_choice_4 = state
    .eq(m.lit(0xb, 4))
    .mux(
      m.lit(6, 3),
      state.eq(m.lit(0xe, 4)).mux(m.lit(5, 3), state.eq(m.lit(0xf, 4)).mux(m.lit(5, 3), addr_sel_choice_3))
    );
  const addr_sel_choice_5 = state
    .eq(m.lit(6, 3))
    .mux(
      m.lit(3, 3),
      state
        .eq(m.lit(7, 3))
        .mux(
          m.lit(4, 3),
          state.eq(m.lit(9, 4)).mux(m.lit(4, 3), state.eq(m.lit(0xa, 4)).mux(m.lit(5, 3), addr_sel_choice_4))
        )
    );
  addr_sel.connect(
    state.eq(m.lit(0, 1)).mux(m.lit(1, 3), state.eq(m.lit(5, 3)).mux(m.lit(2, 3), addr_sel_choice_5))
  );
  const data_sel_choice = state
    .eq(m.lit(0xf, 4))
    .mux(
      m.lit(3, 3),
      state
        .eq(m.lit(0x15, 5))
        .mux(
          m.lit(2, 3),
          state.eq(m.lit(0x16, 5)).mux(m.lit(3, 3), state.eq(m.lit(0x17, 5)).mux(m.lit(4, 3), m.lit(0, 3)))
        )
    );
  const data_sel_choice_2 = state
    .eq(m.lit(9, 4))
    .mux(
      m.lit(1, 3),
      state
        .eq(m.lit(0xa, 4))
        .mux(
          is_status_op.mux(m.lit(4, 3), m.lit(0, 3)),
          state.eq(m.lit(0xe, 4)).mux(m.lit(2, 3), data_sel_choice)
        )
    );
  data_sel.connect(data_sel_choice_2);
  const update_flags_choice = state.eq(m.lit(2, 2)).mux(
    addr_mode
      .eq(m.lit(0, 4))
      .or(addr_mode.eq(m.lit(1, 4)))
      .asUInt()
      .mux(m.lit(1, 1), m.lit(0, 1)),
    state
      .eq(m.lit(3, 2))
      .mux(
        addr_mode.eq(m.lit(2, 4)).mux(m.lit(1, 1), m.lit(0, 1)),
        state.eq(m.lit(0x12, 5)).mux(m.lit(1, 1), m.lit(0, 1))
      )
  );
  update_flags.connect(
    state.eq(m.lit(7, 3)).mux(m.lit(1, 1), state.eq(m.lit(0xb, 4)).mux(m.lit(1, 1), update_flags_choice))
  );
  const reg_write_asUInt = instr_type
    .eq(m.lit(0, 4))
    .or(instr_type.eq(m.lit(4, 4)))
    .asUInt()
    .or(instr_type.eq(m.lit(5, 4)))
    .asUInt()
    .or(instr_type.eq(m.lit(3, 4)))
    .asUInt();
  const reg_write_enabled = state
    .eq(m.lit(2, 8))
    .and(reg_write_asUInt.or(instr_type.eq(m.lit(9, 4))).asUInt())
    .asUInt()
    .and(
      addr_mode
        .eq(m.lit(0, 4))
        .or(addr_mode.eq(m.lit(1, 4)))
        .asUInt()
    );
  const reg_write_match = state
    .eq(m.lit(7, 8))
    .or(state.eq(m.lit(0xb, 8)))
    .asUInt()
    .or(state.eq(m.lit(0xf, 8)))
    .asUInt()
    .or(reg_write_enabled.asUInt())
    .asUInt()
    .or(
      state
        .eq(m.lit(3, 8))
        .and(addr_mode.eq(m.lit(2, 4)))
        .asUInt()
    );
  reg_write.connect(reg_write_match.asUInt().mux(writes_reg, m.lit(0, 1)));
  done.connect(state.eq(m.lit(1, 8)));
  const pc_load_choice = state
    .eq(m.lit(0x14, 5))
    .mux(
      m.lit(1, 1),
      state
        .eq(m.lit(0x19, 5))
        .mux(
          m.lit(1, 1),
          state.eq(m.lit(8, 4)).mux(instr_type.eq(m.lit(7, 4)).mux(m.lit(1, 1), m.lit(0, 1)), m.lit(0, 1))
        )
    );
  pc_load.connect(
    state.eq(m.lit(0xd, 4)).mux(m.lit(1, 1), state.eq(m.lit(0x11, 5)).mux(m.lit(1, 1), pc_load_choice))
  );
  cycle_count.connect(cycle_count_reg);
  reset_step.connect(reset_step_reg);
  state.connect(state_reg);
});
