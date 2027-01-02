// ControlUnit from circt-rb-examples, cpu8/hdl/cpu/control_unit.rb.

import { defineModule } from '@circt/circt';

export const ControlUnit = defineModule('cpu_control_unit', (m) => {
  const clk = m.input('clk', 1);
  const rst = m.input('rst', 1);
  const instr_length = m.input('instr_length', 2);
  const is_halt = m.input('is_halt', 1);
  const is_call = m.input('is_call', 1);
  const is_ret = m.input('is_ret', 1);
  const is_branch = m.input('is_branch', 1);
  const is_jump = m.input('is_jump', 1);
  m.input('is_lda', 1);
  const is_reg_write = m.input('is_reg_write', 1);
  const instruction = m.input('instruction', 8);
  const is_mem_write = m.input('is_mem_write', 1);
  const is_mem_read = m.input('is_mem_read', 1);
  const is_sta_indirect = m.input('is_sta_indirect', 1);
  const is_lda_indirect = m.input('is_lda_indirect', 1);
  m.input('pc_src', 2);
  const alu_src = m.input('alu_src', 1);
  const sp_empty = m.input('sp_empty', 1);
  const sp_full = m.input('sp_full', 1);
  const state = m.output('state', 8);
  const mem_addr_sel = m.output('mem_addr_sel', 4);
  const mem_read_en = m.output('mem_read_en', 1);
  const mem_write_en = m.output('mem_write_en', 1);
  const instr_latch_en = m.output('instr_latch_en', 1);
  const operand_lo_latch_en = m.output('operand_lo_latch_en', 1);
  const operand_hi_latch_en = m.output('operand_hi_latch_en', 1);
  const acc_load_en = m.output('acc_load_en', 1);
  const zero_flag_load_en = m.output('zero_flag_load_en', 1);
  const pc_load_en = m.output('pc_load_en', 1);
  const pc_inc_en = m.output('pc_inc_en', 1);
  const sp_push_en = m.output('sp_push_en', 1);
  const sp_pop_en = m.output('sp_pop_en', 1);
  const data_out_sel = m.output('data_out_sel', 2);
  const halted = m.output('halted', 1);
  const done = m.output('done', 1);
  const mem_data_latch_en = m.output('mem_data_latch_en', 1);
  const indirect_hi_latch_en = m.output('indirect_hi_latch_en', 1);
  const indirect_lo_latch_en = m.output('indirect_lo_latch_en', 1);
  const decode_next_choice = is_call.mux(
    sp_full.mux(m.lit(0xff, 8), m.lit(8, 8)),
    is_ret.mux(
      sp_empty.mux(m.lit(0xff, 8), m.lit(9, 8)),
      is_mem_read.mux(m.lit(5, 8), is_mem_write.mux(m.lit(7, 8), m.lit(6, 8)))
    )
  );

  // Decode next state
  const decode_next = m.node(
    'decode_next',
    is_halt.mux(m.lit(0xff, 8), instr_length.eq(m.lit(1, 2)).mux(decode_next_choice, m.lit(3, 8)))
  );
  const fetch_op1_next_choice = is_call.mux(
    sp_full.mux(m.lit(0xff, 8), m.lit(8, 8)),
    is_mem_read.mux(m.lit(5, 8), is_mem_write.mux(m.lit(7, 8), alu_src.mux(m.lit(6, 8), m.lit(5, 8))))
  );

  // Fetch operand 1 next state
  const fetch_op1_next = m.node(
    'fetch_op1_next',
    instr_length.eq(m.lit(3, 2)).mux(m.lit(4, 8), fetch_op1_next_choice)
  );
  const fetch_op2_next_choice = is_sta_indirect
    .or(is_lda_indirect)
    .mux(
      m.lit(0xa, 8),
      is_call.mux(sp_full.mux(m.lit(0xff, 8), m.lit(8, 8)), is_mem_write.mux(m.lit(7, 8), m.lit(6, 8)))
    );
  const fetch_op2_next = m.node('fetch_op2_next', fetch_op2_next_choice);

  // State transition
  const state_reg = m.dontTouch(
    m.reg('state_reg', 8, {
      clock: clk.asUInt().asClock(),
      reset: rst.asUInt().asUInt().asAsyncReset(),
      init: m.lit(0, 8),
    })
  );

  const state_reg_choice = state
    .eq(m.lit(0xb, 4))
    .mux(
      is_lda_indirect.mux(m.lit(0xd, 8), m.lit(0xc, 8)),
      state
        .eq(m.lit(0xc, 4))
        .mux(
          m.lit(1, 8),
          state.eq(m.lit(0xd, 4)).mux(m.lit(6, 8), state.eq(m.lit(0xff, 8)).mux(m.lit(0xff, 8), m.lit(1, 8)))
        )
    );
  const state_reg_choice_2 = state
    .eq(m.lit(7, 3))
    .mux(
      m.lit(1, 8),
      state
        .eq(m.lit(8, 4))
        .mux(
          m.lit(6, 8),
          state.eq(m.lit(9, 4)).mux(m.lit(6, 8), state.eq(m.lit(0xa, 4)).mux(m.lit(0xb, 8), state_reg_choice))
        )
    );
  const state_reg_choice_3 = state
    .eq(m.lit(4, 3))
    .mux(
      fetch_op2_next,
      state.eq(m.lit(5, 3)).mux(m.lit(6, 8), state.eq(m.lit(6, 3)).mux(m.lit(1, 8), state_reg_choice_2))
    );
  const state_reg_choice_4 = state
    .eq(m.lit(1, 1))
    .mux(
      m.lit(2, 8),
      state.eq(m.lit(2, 2)).mux(decode_next, state.eq(m.lit(3, 2)).mux(fetch_op1_next, state_reg_choice_3))
    );
  state_reg.connect(state.eq(m.lit(0, 1)).mux(m.lit(1, 8), state_reg_choice_4));
  const mem_addr_sel_choice = state
    .eq(m.lit(0xa, 4))
    .mux(
      m.lit(7, 4),
      state
        .eq(m.lit(0xb, 4))
        .mux(
          m.lit(8, 4),
          state.eq(m.lit(0xc, 4)).mux(m.lit(9, 4), state.eq(m.lit(0xd, 4)).mux(m.lit(9, 4), m.lit(0, 4)))
        )
    );
  const mem_addr_sel_choice_2 = state
    .eq(m.lit(5, 3))
    .mux(
      m.lit(3, 4),
      state
        .eq(m.lit(7, 3))
        .mux(
          m.lit(3, 4),
          state.eq(m.lit(8, 4)).mux(m.lit(5, 4), state.eq(m.lit(9, 4)).mux(m.lit(6, 4), mem_addr_sel_choice))
        )
    );
  const mem_addr_sel_choice_3 = state
    .eq(m.lit(1, 1))
    .mux(
      m.lit(0, 4),
      state.eq(m.lit(3, 2)).mux(m.lit(1, 4), state.eq(m.lit(4, 3)).mux(m.lit(2, 4), mem_addr_sel_choice_2))
    );
  mem_addr_sel.connect(mem_addr_sel_choice_3);
  const mem_read_en_choice = state
    .eq(m.lit(9, 4))
    .mux(
      m.lit(1, 1),
      state
        .eq(m.lit(0xa, 4))
        .mux(
          m.lit(1, 1),
          state.eq(m.lit(0xb, 4)).mux(m.lit(1, 1), state.eq(m.lit(0xd, 4)).mux(m.lit(1, 1), m.lit(0, 1)))
        )
    );
  const mem_read_en_choice_2 = state
    .eq(m.lit(1, 1))
    .mux(
      m.lit(1, 1),
      state
        .eq(m.lit(3, 2))
        .mux(
          m.lit(1, 1),
          state.eq(m.lit(4, 3)).mux(m.lit(1, 1), state.eq(m.lit(5, 3)).mux(m.lit(1, 1), mem_read_en_choice))
        )
    );
  mem_read_en.connect(mem_read_en_choice_2);
  mem_write_en.connect(
    state
      .eq(m.lit(7, 3))
      .mux(
        m.lit(1, 1),
        state.eq(m.lit(8, 4)).mux(m.lit(1, 1), state.eq(m.lit(0xc, 4)).mux(m.lit(1, 1), m.lit(0, 1)))
      )
  );
  instr_latch_en.connect(state.eq(m.lit(1, 8)));
  operand_lo_latch_en.connect(state.eq(m.lit(3, 8)));
  operand_hi_latch_en.connect(state.eq(m.lit(4, 8)));
  acc_load_en.connect(state.eq(m.lit(6, 8)).mux(is_reg_write, m.lit(0, 1)));
  zero_flag_load_en.connect(
    state.eq(m.lit(6, 8)).mux(is_reg_write.or(instruction.eq(m.lit(0xf3, 8))), m.lit(0, 1))
  );
  const no_inc = is_call.or(is_branch).or(is_jump).or(is_halt).or(is_ret.and(sp_empty));
  const pc_inc_en_choice = state
    .eq(m.lit(3, 2))
    .mux(
      instr_length.eq(m.lit(2, 2)).and(no_inc.not()).asUInt().mux(m.lit(1, 1), m.lit(0, 1)),
      state.eq(m.lit(4, 3)).mux(no_inc.not().mux(m.lit(1, 1), m.lit(0, 1)), m.lit(0, 1))
    );
  pc_inc_en.connect(
    state
      .eq(m.lit(2, 2))
      .mux(
        instr_length.eq(m.lit(1, 2)).and(no_inc.not()).asUInt().mux(m.lit(1, 1), m.lit(0, 1)),
        pc_inc_en_choice
      )
  );
  pc_load_en.connect(state.eq(m.lit(6, 8)).mux(is_branch.or(is_jump).or(is_call), m.lit(0, 1)));
  sp_push_en.connect(state.eq(m.lit(8, 8)));
  sp_pop_en.connect(state.eq(m.lit(9, 8)));
  data_out_sel.connect(state.eq(m.lit(8, 8)).mux(m.lit(1, 1), m.lit(0, 1)));
  halted.connect(state.eq(m.lit(0xff, 8)));
  done.connect(state.eq(m.lit(6, 3)).mux(m.lit(1, 1), state.eq(m.lit(7, 3)).mux(m.lit(1, 1), m.lit(0, 1))));
  mem_data_latch_en.connect(
    state
      .eq(m.lit(5, 8))
      .or(state.eq(m.lit(9, 8)))
      .asUInt()
      .or(state.eq(m.lit(0xd, 8)))
      .asUInt()
  );
  indirect_hi_latch_en.connect(state.eq(m.lit(0xa, 8)));
  indirect_lo_latch_en.connect(state.eq(m.lit(0xb, 8)));
  state.connect(state_reg);
});
