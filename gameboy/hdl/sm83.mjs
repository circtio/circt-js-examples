// SM83 from circt-rb-examples, gameboy/hdl/cpu/sm83.rb.

import { defineModule } from '@circt/circt';

export const SM83 = defineModule('game_boy_sm83', (m) => {
  const reset_n = m.input('reset_n', 1);
  const clk = m.input('clk', 1);
  const clken = m.input('clken', 1);
  m.input('wait_n', 1);
  const int_n = m.input('int_n', 1);
  m.input('nmi_n', 1);
  m.input('busrq_n', 1);
  const m1_n = m.output('m1_n', 1);
  const mreq_n = m.output('mreq_n', 1);
  const iorq_n = m.output('iorq_n', 1);
  const rd_n = m.output('rd_n', 1);
  const wr_n = m.output('wr_n', 1);
  const rfsh_n = m.output('rfsh_n', 1);
  const halt_n = m.output('halt_n', 1);
  const busak_n = m.output('busak_n', 1);
  const addr_bus = m.output('addr_bus', 16);
  const data_in = m.input('data_in', 8);
  const data_out = m.output('data_out', 8);
  const stop_out = m.output('stop_out', 1);
  m.input('is_gbc', 1);
  const debug_pc = m.output('debug_pc', 16);
  const debug_acc = m.output('debug_acc', 8);
  const debug_f = m.output('debug_f', 8);
  const debug_b = m.output('debug_b', 8);
  const debug_c = m.output('debug_c', 8);
  const debug_d = m.output('debug_d', 8);
  const debug_e = m.output('debug_e', 8);
  const debug_h = m.output('debug_h', 8);
  const debug_l = m.output('debug_l', 8);
  const debug_sp = m.output('debug_sp', 16);
  const debug_ir = m.output('debug_ir', 8);
  const debug_save_alu = m.output('debug_save_alu', 1);
  const debug_t_state = m.output('debug_t_state', 3);
  const debug_m_cycle = m.output('debug_m_cycle', 3);
  const debug_alu_flags = m.output('debug_alu_flags', 8);
  const debug_clken = m.output('debug_clken', 1);
  const debug_alu_op = m.output('debug_alu_op', 4);
  const debug_bus_a = m.output('debug_bus_a', 8);
  const debug_bus_b = m.output('debug_bus_b', 8);
  const debug_alu_result = m.output('debug_alu_result', 8);
  const debug_z_flag = m.output('debug_z_flag', 1);
  const debug_bus_a_zero = m.output('debug_bus_a_zero', 1);
  const debug_const_one = m.output('debug_const_one', 1);

  // Main registers
  const acc = m.wire('acc', 8);
  const f_reg = m.wire('f_reg', 8);
  const b_reg = m.wire('b_reg', 8);
  const c_reg = m.wire('c_reg', 8);
  const d_reg = m.wire('d_reg', 8);
  const e_reg = m.wire('e_reg', 8);
  const h_reg = m.wire('h_reg', 8);
  const l_reg = m.wire('l_reg', 8);
  const sp = m.wire('sp', 16);
  const pc = m.wire('pc', 16);

  // Composed register pairs
  const bc = m.wire('bc', 16);
  const de = m.wire('de', 16);
  const hl = m.wire('hl', 16);

  // Help registers
  const ir = m.wire('ir', 8);
  const wz = m.wire('wz', 16);
  const incdec_result = m.wire('incdec_result', 8);
  const di_reg = m.wire('di_reg', 8);
  const di_hold = m.wire('di_hold', 8);

  // State machine
  const m_cycle = m.wire('m_cycle', 3);
  const t_state = m.wire('t_state', 3);
  const m_cycles = m.wire('m_cycles', 3);

  // Control flags
  const int_e_ff1 = m.wire('int_e_ff1', 1);
  const int_e_ff2 = m.wire('int_e_ff2', 1);
  const halt_ff = m.wire('halt_ff', 1);
  const halt_bug = m.wire('halt_bug', 1);
  const illegal = m.wire('illegal', 1);
  const locked = m.wire('locked', 1);
  const int_cycle = m.wire('int_cycle', 1);
  const prefix = m.wire('prefix', 2);
  const cb_prefix = m.wire('cb_prefix', 1);
  const cb_ir = m.wire('cb_ir', 8);
  const inc_pc = m.wire('inc_pc', 1);
  const read_to_acc = m.wire('read_to_acc', 1);
  const set_bus_a_to = m.wire('set_bus_a_to', 4);
  const set_bus_b_to = m.wire('set_bus_b_to', 4);
  const alu_op = m.wire('alu_op', 4);
  const save_alu = m.wire('save_alu', 1);
  const set_addr_to = m.wire('set_addr_to', 3);
  const no_read = m.wire('no_read', 1);
  const write_sig = m.wire('write_sig', 1);
  const ldz = m.wire('ldz', 1);
  const ldw = m.wire('ldw', 1);
  const jump = m.wire('jump', 1);
  const jump_hl = m.wire('jump_hl', 1);
  const jump_e = m.wire('jump_e', 1);
  const call = m.wire('call', 1);
  const ret = m.wire('ret', 1);
  const halt = m.wire('halt', 1);
  const set_di = m.wire('set_di', 1);
  const set_ei = m.wire('set_ei', 1);
  const is_stop = m.wire('is_stop', 1);
  const load_sp_wz = m.wire('load_sp_wz', 1);
  const load_bc_wz = m.wire('load_bc_wz', 1);
  const load_de_wz = m.wire('load_de_wz', 1);
  const load_hl_wz = m.wire('load_hl_wz', 1);
  const inc_hl = m.wire('inc_hl', 1);
  const dec_hl = m.wire('dec_hl', 1);
  const write_hl = m.wire('write_hl', 1);
  const cond_true = m.wire('cond_true', 1);
  const is_cond_jr = m.wire('is_cond_jr', 1);
  const is_cond_jp = m.wire('is_cond_jp', 1);
  const cb_bit = m.wire('cb_bit', 1);
  const cb_bit_flags = m.wire('cb_bit_flags', 8);
  const cb_src = m.wire('cb_src', 8);
  const bit_mask = m.wire('bit_mask', 8);

  // Additional control signals for full instruction set
  const read_to_reg = m.wire('read_to_reg', 1);
  const write_reg = m.wire('write_reg', 3);
  const incdec_16 = m.wire('incdec_16', 4);
  const rot_akku = m.wire('rot_akku', 1);
  const ld_sp_hl = m.wire('ld_sp_hl', 1);
  const rst_p = m.wire('rst_p', 1);
  const rst_addr = m.wire('rst_addr', 8);
  const push_op = m.wire('push_op', 1);
  const pop_op = m.wire('pop_op', 1);
  const reti_op = m.wire('reti_op', 1);
  const cpl_op = m.wire('cpl_op', 1);
  const ccf_op = m.wire('ccf_op', 1);
  const scf_op = m.wire('scf_op', 1);
  const daa_op = m.wire('daa_op', 1);
  const cb_rot_op = m.wire('cb_rot_op', 1);
  const cb_set_op = m.wire('cb_set_op', 1);
  const cb_res_op = m.wire('cb_res_op', 1);
  const cb_memory_data = m.wire('cb_memory_data', 8);
  const cb_result = m.wire('cb_result', 8);
  const cb_rot_flags = m.wire('cb_rot_flags', 8);

  // Cycle count condition wires (for m_cycles calculation)
  const is_6_cycles = m.wire('is_6_cycles', 1);
  const is_5_cycles = m.wire('is_5_cycles', 1);
  const is_4_cycles = m.wire('is_4_cycles', 1);
  const is_3_cycles = m.wire('is_3_cycles', 1);
  const is_2_cycles = m.wire('is_2_cycles', 1);

  // Instruction pattern detection wires (shared between behavior and sequential)
  const is_ld_rr = m.wire('is_ld_rr', 1);
  const is_ld_r_n = m.wire('is_ld_r_n', 1);
  const is_ld_r_hl = m.wire('is_ld_r_hl', 1);
  const is_ld_hl_r = m.wire('is_ld_hl_r', 1);
  const is_inc_r = m.wire('is_inc_r', 1);
  const is_dec_r = m.wire('is_dec_r', 1);
  const is_alu_imm = m.wire('is_alu_imm', 1);
  const is_rst = m.wire('is_rst', 1);
  const is_push = m.wire('is_push', 1);

  // ALU signals
  const bus_a = m.wire('bus_a', 8);
  const bus_b = m.wire('bus_b', 8);
  const alu_result = m.wire('alu_result', 8);
  const alu_flags = m.wire('alu_flags', 8);
  const acc_reset = reset_n.asUInt().asUInt().not().asUInt().asAsyncReset();

  // T-state counter (1-4 on Game Boy)
  const t_state_reg = m.dontTouch(
    m.reg('t_state_reg', 3, { clock: clk.asUInt().asClock(), reset: acc_reset, init: m.lit(1, 3) })
  );

  // Machine cycle state machine
  const m_cycle_reg = m.dontTouch(
    m.reg('m_cycle_reg', 3, { clock: clk.asUInt().asClock(), reset: acc_reset, init: m.lit(1, 3) })
  );
  const m1_n_reg = m.dontTouch(
    m.reg('m1_n_reg', 1, { clock: clk.asUInt().asClock(), reset: acc_reset, init: m.lit(1, 1) })
  );
  const mreq_n_reg = m.dontTouch(
    m.reg('mreq_n_reg', 1, { clock: clk.asUInt().asClock(), reset: acc_reset, init: m.lit(1, 1) })
  );

  // Read strobe (active during T1-T3 when reading)
  const rd_n_reg = m.dontTouch(
    m.reg('rd_n_reg', 1, { clock: clk.asUInt().asClock(), reset: acc_reset, init: m.lit(1, 1) })
  );
  const wr_n_reg = m.dontTouch(
    m.reg('wr_n_reg', 1, { clock: clk.asUInt().asClock(), reset: acc_reset, init: m.lit(1, 1) })
  );

  // Preserve the operand sampled on T3 across the next fetch.
  const di_hold_reg = m.dontTouch(
    m.reg('di_hold_reg', 8, { clock: clk.asUInt().asClock(), reset: acc_reset, init: m.lit(0, 8) })
  );

  // Latch instruction during M1, T2 (data will be stable, latch before T3)
  const ir_reg = m.dontTouch(
    m.reg('ir_reg', 8, { clock: clk.asUInt().asClock(), reset: acc_reset, init: m.lit(0, 8) })
  );
  const pc_reg = m.dontTouch(
    m.reg('pc_reg', 16, { clock: clk.asUInt().asClock(), reset: acc_reset, init: m.lit(0, 16) })
  );
  const wz_reg = m.dontTouch(
    m.reg('wz_reg', 16, { clock: clk.asUInt().asClock(), reset: acc_reset, init: m.lit(0, 16) })
  );

  // Preserve the M3 result through the M4 write, including the original carry used by RL/RR before the flags register changes.
  const cb_memory_data_reg = m.dontTouch(
    m.reg('cb_memory_data_reg', 8, { clock: clk.asUInt().asClock(), reset: acc_reset, init: m.lit(0, 8) })
  );
  const incdec_result_reg = m.dontTouch(
    m.reg('incdec_result_reg', 8, { clock: clk.asUInt().asClock(), reset: acc_reset, init: m.lit(0, 8) })
  );

  // Combined f_reg update - all conditions in priority order POP AF loads F from memory at M2 (low byte, with lower 4 bits masked to 0)
  const f_reg_reg = m.dontTouch(
    m.reg('f_reg_reg', 8, { clock: clk.asUInt().asClock(), reset: acc_reset, init: m.lit(0, 8) })
  );
  const b_reg_reg = m.dontTouch(
    m.reg('b_reg_reg', 8, { clock: clk.asUInt().asClock(), reset: acc_reset, init: m.lit(0, 8) })
  );
  const c_reg_reg = m.dontTouch(
    m.reg('c_reg_reg', 8, { clock: clk.asUInt().asClock(), reset: acc_reset, init: m.lit(0, 8) })
  );
  const d_reg_reg = m.dontTouch(
    m.reg('d_reg_reg', 8, { clock: clk.asUInt().asClock(), reset: acc_reset, init: m.lit(0, 8) })
  );
  const e_reg_reg = m.dontTouch(
    m.reg('e_reg_reg', 8, { clock: clk.asUInt().asClock(), reset: acc_reset, init: m.lit(0, 8) })
  );
  const h_reg_reg = m.dontTouch(
    m.reg('h_reg_reg', 8, { clock: clk.asUInt().asClock(), reset: acc_reset, init: m.lit(0, 8) })
  );
  const l_reg_reg = m.dontTouch(
    m.reg('l_reg_reg', 8, { clock: clk.asUInt().asClock(), reset: acc_reset, init: m.lit(0, 8) })
  );
  const sp_reg = m.dontTouch(
    m.reg('sp_reg', 16, { clock: clk.asUInt().asClock(), reset: acc_reset, init: m.lit(0, 16) })
  );
  const cb_prefix_reg = m.dontTouch(
    m.reg('cb_prefix_reg', 1, { clock: clk.asUInt().asClock(), reset: acc_reset, init: m.lit(0, 1) })
  );

  // Latch CB opcode from data_in during M2/T2
  const cb_ir_reg = m.dontTouch(
    m.reg('cb_ir_reg', 8, { clock: clk.asUInt().asClock(), reset: acc_reset, init: m.lit(0, 8) })
  );
  const int_cycle_reg = m.dontTouch(
    m.reg('int_cycle_reg', 1, { clock: clk.asUInt().asClock(), reset: acc_reset, init: m.lit(0, 1) })
  );
  const int_e_ff1_reg = m.dontTouch(
    m.reg('int_e_ff1_reg', 1, { clock: clk.asUInt().asClock(), reset: acc_reset, init: m.lit(0, 1) })
  );
  const int_e_ff2_reg = m.dontTouch(
    m.reg('int_e_ff2_reg', 1, { clock: clk.asUInt().asClock(), reset: acc_reset, init: m.lit(0, 1) })
  );
  const halt_ff_reg = m.dontTouch(
    m.reg('halt_ff_reg', 1, { clock: clk.asUInt().asClock(), reset: acc_reset, init: m.lit(0, 1) })
  );
  const halt_bug_reg = m.dontTouch(
    m.reg('halt_bug_reg', 1, { clock: clk.asUInt().asClock(), reset: acc_reset, init: m.lit(0, 1) })
  );
  const locked_reg = m.dontTouch(
    m.reg('locked_reg', 1, { clock: clk.asUInt().asClock(), reset: acc_reset, init: m.lit(0, 1) })
  );
  const acc_reg = m.dontTouch(
    m.reg('acc_reg', 8, { clock: clk.asUInt().asClock(), reset: acc_reset, init: m.lit(0, 8) })
  );

  t_state_reg.connect(
    clken.mux(t_state.eq(m.lit(4, 3)).mux(m.lit(1, 3), t_state.add(m.lit(1, 3)).bits(2, 0)), t_state)
  );
  m_cycle_reg.connect(
    clken
      .and(t_state.eq(m.lit(4, 3)))
      .mux(m_cycle.eq(m_cycles).mux(m.lit(1, 3), m_cycle.add(m.lit(1, 3)).bits(2, 0)), m_cycle)
  );
  const m1_n_reg_choice = m_cycle
    .eq(m.lit(1, 3))
    .or(
      int_cycle.and(
        m_cycle
          .eq(m.lit(4, 3))
          .or(m_cycle.eq(m.lit(5, 3)))
          .asUInt()
      )
    )
    .asUInt()
    .mux(m.lit(0, 1), m.lit(1, 1));
  m1_n_reg.connect(clken.mux(m1_n_reg_choice, m1_n));
  const mreq_n_reg_choice = clken.mux(
    t_state
      .geq(m.lit(1, 3))
      .and(t_state.lt(m.lit(4, 3)))
      .asUInt()
      .and(no_read.not().or(write_sig))
      .asUInt()
      .mux(m.lit(0, 1), m.lit(1, 1)),
    mreq_n
  );
  mreq_n_reg.connect(mreq_n_reg_choice);
  const rd_n_reg_choice = t_state
    .geq(m.lit(1, 3))
    .and(t_state.lt(m.lit(4, 3)))
    .asUInt()
    .and(no_read.not())
    .asUInt()
    .and(write_sig.not())
    .asUInt()
    .mux(m.lit(0, 1), m.lit(1, 1));
  rd_n_reg.connect(clken.mux(rd_n_reg_choice, rd_n));
  wr_n_reg.connect(
    clken.mux(
      t_state
        .geq(m.lit(1, 3))
        .and(t_state.lt(m.lit(3, 3)))
        .asUInt()
        .and(write_sig)
        .asUInt()
        .mux(m.lit(0, 1), m.lit(1, 1)),
      wr_n
    )
  );
  di_hold_reg.connect(clken.and(t_state.eq(m.lit(3, 3))).mux(data_in, di_hold));
  ir_reg.connect(
    clken
      .and(m_cycle.eq(m.lit(1, 3)))
      .and(t_state.eq(m.lit(2, 3)))
      .mux(halt_ff.or(locked).or(int_cycle).mux(m.lit(0, 8), data_in), ir)
  );
  const pc_reg_choice = clken
    .and(ret)
    .and(m_cycle.eq(m_cycles))
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      wz,
      clken
        .and(is_rst)
        .and(m_cycle.eq(m.lit(4, 3)))
        .and(t_state.eq(m.lit(3, 3)))
        .mux(m.lit(0, 8).cat(rst_addr), pc)
    );
  const pc_reg_choice_2 = clken
    .and(jump_e)
    .and(m_cycle.eq(m_cycles))
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      pc.add(wz.bits(7).mux(m.lit(0xff, 8), m.lit(0, 8)).cat(wz.bits(7, 0))),
      clken
        .and(call)
        .and(m_cycle.eq(m_cycles))
        .and(t_state.eq(m.lit(3, 3)))
        .mux(wz, pc_reg_choice)
        .pad(17)
    );
  const pc_reg_choice_3 = clken
    .and(int_cycle)
    .and(m_cycle.eq(m.lit(5, 3)))
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      m.lit(0, 8).cat(wz.bits(7, 0)),
      clken
        .and(jump)
        .and(m_cycle.eq(m_cycles))
        .and(t_state.eq(m.lit(3, 3)))
        .mux(jump_hl.mux(hl, wz), pc_reg_choice_2.bits(15, 0))
    );
  pc_reg.connect(
    clken
      .and(t_state.eq(m.lit(3, 3)))
      .and(inc_pc)
      .mux(pc.add(m.lit(1, 16)), pc_reg_choice_3.pad(17))
  );
  const wz_reg_choice = clken
    .and(ldz)
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      wz.bits(15, 8).cat(di_reg),
      clken
        .and(ldw)
        .and(t_state.eq(m.lit(3, 3)))
        .mux(di_reg.cat(wz.bits(7, 0)), wz)
    );
  const wz_reg_choice_2 = clken
    .and(int_cycle)
    .and(m_cycle.eq(m.lit(4, 3)))
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      wz.bits(15, 8).cat(di_reg),
      clken
        .and(int_cycle)
        .and(m_cycle.eq(m.lit(5, 3)))
        .and(t_state.eq(m.lit(3, 3)))
        .mux(m.lit(0, 8).cat(wz.bits(7, 0)), wz_reg_choice)
    );
  wz_reg.connect(wz_reg_choice_2);
  const is_cb_rot_seq = cb_prefix.and(cb_ir.bits(7, 6).eq(m.lit(0, 2)));
  const is_cb_write_seq = is_cb_rot_seq
    .or(cb_prefix.and(cb_ir.bits(7, 6).eq(m.lit(3, 2))))
    .or(cb_prefix.and(cb_ir.bits(7, 6).eq(m.lit(2, 2))));
  const cb_memory_result = is_cb_write_seq.and(cb_ir.bits(2, 0).eq(m.lit(6, 3))).and(m_cycle.eq(m.lit(3, 3)));
  cb_memory_data_reg.connect(
    clken
      .and(cb_memory_result)
      .and(t_state.eq(m.lit(3, 3)))
      .mux(cb_result, cb_memory_data)
  );
  const incdec_result_reg_choice = clken
    .and(is_inc_r.or(is_dec_r).and(ir.bits(5, 3).eq(m.lit(6, 3))))
    .and(m_cycle.eq(m.lit(2, 3)))
    .and(t_state.eq(m.lit(3, 3)))
    .mux(alu_result, incdec_result);
  incdec_result_reg.connect(incdec_result_reg_choice);
  const is_pop_af_seq = pop_op.and(ir.bits(5, 4).eq(m.lit(3, 2)));
  const is_pop_m2_seq = pop_op.and(m_cycle.eq(m.lit(2, 3)));
  const is_cb_bit = cb_prefix.and(cb_ir.bits(7, 6).eq(m.lit(1, 2)));
  const is_cb_bit_update = is_cb_bit
    .and(cb_ir.bits(2, 0).neq(m.lit(6, 3)))
    .and(m_cycle.eq(m.lit(2, 3)))
    .or(is_cb_bit.and(cb_ir.bits(2, 0).eq(m.lit(6, 3))).and(m_cycle.eq(m.lit(3, 3))));
  const rot_carry_local = ir
    .eq(m.lit(7, 8))
    .mux(
      acc.bits(7),
      ir
        .eq(m.lit(0x17, 8))
        .mux(
          acc.bits(7),
          ir.eq(m.lit(0xf, 8)).mux(acc.bits(0), ir.eq(m.lit(0x1f, 8)).mux(acc.bits(0), f_reg.bits(4)))
        )
    );
  const daa_carry = f_reg
    .bits(4)
    .or(
      f_reg
        .bits(6)
        .not()
        .asUInt()
        .and(acc.gt(m.lit(0x99, 8)))
        .asUInt()
    )
    .asUInt();
  const daa_correction = daa_carry.mux(m.lit(6, 4), m.lit(0, 4)).cat(
    f_reg
      .bits(5)
      .or(
        f_reg
          .bits(6)
          .not()
          .asUInt()
          .and(acc.bits(3, 0).gt(m.lit(9, 4)))
          .asUInt()
      )
      .asUInt()
      .mux(m.lit(6, 4), m.lit(0, 4))
  );
  const daa_result_local = f_reg
    .bits(6)
    .mux(acc.subWrap(daa_correction), acc.add(daa_correction).bits(7, 0))
    .bits(7, 0);
  const ld_hl_sp_n_flags = m
    .lit(0, 1)
    .cat(m.lit(0, 1))
    .cat(
      m
        .lit(0, 1)
        .cat(sp.bits(3, 0))
        .add(m.lit(0, 1).cat(wz.bits(7, 0).bits(3, 0)))
        .bits(4)
        .asUInt()
    )
    .cat(
      m
        .lit(0, 1)
        .cat(sp.bits(7, 0))
        .add(m.lit(0, 1).cat(wz.bits(7, 0)))
        .bits(8)
        .asUInt()
    );
  const is_cb_write_m2_seq = is_cb_write_seq
    .and(cb_ir.bits(2, 0).eq(m.lit(6, 3)).not().asUInt())
    .and(m_cycle.eq(m.lit(2, 3)));
  const is_add_hl_rr_seq = ir
    .bits(3, 0)
    .eq(m.lit(9, 4))
    .and(ir.bits(7, 6).eq(m.lit(0, 2)))
    .asUInt();
  const add_hl_src = ir
    .bits(5, 4)
    .eq(m.lit(0, 2))
    .mux(
      b_reg.cat(c_reg),
      ir
        .bits(5, 4)
        .eq(m.lit(1, 2))
        .mux(d_reg.cat(e_reg), ir.bits(5, 4).eq(m.lit(2, 2)).mux(h_reg.cat(l_reg), sp))
    );
  const add_hl_result = m.lit(0, 1).cat(h_reg.cat(l_reg)).add(m.lit(0, 1).cat(add_hl_src));
  const add_hl_flags = f_reg
    .bits(7)
    .asUInt()
    .cat(m.lit(0, 1))
    .cat(
      h_reg.cat(l_reg).bits(12).xor(add_hl_src.bits(12)).asUInt().xor(add_hl_result.bits(12)).asUInt().asUInt()
    );
  const f_reg_reg_choice = clken
    .and(is_add_hl_rr_seq)
    .and(m_cycle.eq(m.lit(2, 3)))
    .and(t_state.eq(m.lit(3, 3)))
    .mux(add_hl_flags.cat(add_hl_result.bits(16).asUInt()).cat(m.lit(0, 4)), f_reg);
  const f_reg_reg_choice_2 = clken
    .and(ir.eq(m.lit(0xe8, 8)))
    .and(m_cycle.eq(m.lit(4, 3)))
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      ld_hl_sp_n_flags.cat(m.lit(0, 4)),
      clken
        .and(is_cb_rot_seq)
        .and(is_cb_write_m2_seq.or(cb_memory_result))
        .and(t_state.eq(m.lit(3, 3)))
        .mux(cb_rot_flags, f_reg_reg_choice)
    );
  const f_reg_reg_choice_3 = clken
    .and(ir.eq(m.lit(0xf8, 8)))
    .and(m_cycle.eq(m.lit(3, 3)))
    .and(t_state.eq(m.lit(3, 3)))
    .mux(ld_hl_sp_n_flags.cat(m.lit(0, 4)), f_reg_reg_choice_2);
  const f_reg_reg_choice_4 = clken
    .and(daa_op)
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      daa_result_local
        .eq(m.lit(0, 8))
        .asUInt()
        .cat(f_reg.bits(6).asUInt())
        .cat(m.lit(0, 1))
        .cat(daa_carry.asUInt())
        .cat(m.lit(0, 4)),
      f_reg_reg_choice_3
    );
  const f_reg_reg_choice_5 = clken
    .and(scf_op)
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      f_reg.bits(7).asUInt().cat(m.lit(0, 1)).cat(m.lit(0, 1)).cat(m.lit(1, 1)).cat(m.lit(0, 4)),
      f_reg_reg_choice_4
    );
  const f_reg_reg_choice_6 = clken
    .and(ccf_op)
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      f_reg.bits(7).asUInt().cat(m.lit(0, 2)).cat(f_reg.bits(4).not().asUInt().asUInt()).cat(m.lit(0, 4)),
      f_reg_reg_choice_5
    );
  const f_reg_reg_choice_7 = clken
    .and(cpl_op)
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      f_reg.bits(7).asUInt().cat(m.lit(1, 1)).cat(m.lit(1, 1)).cat(f_reg.bits(4).asUInt()).cat(m.lit(0, 4)),
      f_reg_reg_choice_6
    );
  const f_reg_reg_choice_8 = clken
    .and(is_cb_bit_update)
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      cb_bit_flags,
      clken
        .and(rot_akku)
        .and(t_state.eq(m.lit(3, 3)))
        .mux(m.lit(0, 3).cat(rot_carry_local.asUInt()).cat(m.lit(0, 4)), f_reg_reg_choice_7)
    );
  const f_reg_reg_choice_9 = clken
    .and(is_pop_af_seq)
    .and(is_pop_m2_seq)
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      di_reg.and(m.lit(0xf0, 8)),
      clken
        .and(save_alu)
        .and(t_state.eq(m.lit(3, 3)))
        .mux(alu_flags, f_reg_reg_choice_8)
    );
  f_reg_reg.connect(f_reg_reg_choice_9);
  const is_pop_bc_seq = pop_op.and(ir.bits(5, 4).eq(m.lit(0, 2)));
  const is_pop_m3_seq = pop_op.and(m_cycle.eq(m.lit(3, 3)));
  const is_incdec_bc = incdec_16
    .bits(1, 0)
    .eq(m.lit(0, 2))
    .and(incdec_16.neq(m.lit(0, 4)))
    .asUInt();
  const bc_16_new = incdec_16
    .bits(3)
    .mux(b_reg.cat(c_reg).subWrap(m.lit(1, 16)), b_reg.cat(c_reg).add(m.lit(1, 16)).bits(15, 0));
  const reg_write_data = is_ld_r_n.or(is_ld_r_hl).mux(di_reg, bus_b);
  const b_reg_reg_choice = clken
    .and(read_to_reg)
    .and(write_reg.eq(m.lit(0, 3)))
    .and(t_state.eq(m.lit(3, 3)))
    .mux(is_inc_r.or(is_dec_r).mux(alu_result, reg_write_data), b_reg);
  const b_reg_reg_choice_2 = clken
    .and(is_cb_write_m2_seq)
    .and(cb_ir.bits(2, 0).eq(m.lit(0, 3)))
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      cb_result,
      clken
        .and(is_incdec_bc)
        .and(t_state.eq(m.lit(3, 3)))
        .mux(bc_16_new.bits(15, 8), b_reg_reg_choice)
    );
  const b_reg_reg_choice_3 = clken
    .and(load_bc_wz)
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      di_reg,
      clken
        .and(is_pop_bc_seq)
        .and(is_pop_m3_seq)
        .and(t_state.eq(m.lit(3, 3)))
        .mux(di_reg, b_reg_reg_choice_2)
    );
  b_reg_reg.connect(b_reg_reg_choice_3);
  const c_reg_reg_choice = clken
    .and(read_to_reg)
    .and(write_reg.eq(m.lit(1, 3)))
    .and(t_state.eq(m.lit(3, 3)))
    .mux(is_inc_r.or(is_dec_r).mux(alu_result, reg_write_data), c_reg);
  const c_reg_reg_choice_2 = clken
    .and(is_cb_write_m2_seq)
    .and(cb_ir.bits(2, 0).eq(m.lit(1, 3)))
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      cb_result,
      clken
        .and(is_incdec_bc)
        .and(t_state.eq(m.lit(3, 3)))
        .mux(bc_16_new.bits(7, 0), c_reg_reg_choice)
    );
  const c_reg_reg_choice_3 = clken
    .and(load_bc_wz)
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      wz.bits(7, 0),
      clken
        .and(is_pop_bc_seq)
        .and(is_pop_m2_seq)
        .and(t_state.eq(m.lit(3, 3)))
        .mux(di_reg, c_reg_reg_choice_2)
    );
  c_reg_reg.connect(c_reg_reg_choice_3);
  const is_pop_de_seq = pop_op.and(ir.bits(5, 4).eq(m.lit(1, 2)));
  const is_incdec_de = incdec_16
    .bits(1, 0)
    .eq(m.lit(1, 2))
    .and(incdec_16.neq(m.lit(0, 4)))
    .asUInt();
  const de_16_new = incdec_16
    .bits(3)
    .mux(d_reg.cat(e_reg).subWrap(m.lit(1, 16)), d_reg.cat(e_reg).add(m.lit(1, 16)).bits(15, 0));
  const d_reg_reg_choice = clken
    .and(read_to_reg)
    .and(write_reg.eq(m.lit(2, 3)))
    .and(t_state.eq(m.lit(3, 3)))
    .mux(is_inc_r.or(is_dec_r).mux(alu_result, reg_write_data), d_reg);
  const d_reg_reg_choice_2 = clken
    .and(is_cb_write_m2_seq)
    .and(cb_ir.bits(2, 0).eq(m.lit(2, 3)))
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      cb_result,
      clken
        .and(is_incdec_de)
        .and(t_state.eq(m.lit(3, 3)))
        .mux(de_16_new.bits(15, 8), d_reg_reg_choice)
    );
  const d_reg_reg_choice_3 = clken
    .and(load_de_wz)
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      di_reg,
      clken
        .and(is_pop_de_seq)
        .and(is_pop_m3_seq)
        .and(t_state.eq(m.lit(3, 3)))
        .mux(di_reg, d_reg_reg_choice_2)
    );
  d_reg_reg.connect(d_reg_reg_choice_3);
  const e_reg_reg_choice = clken
    .and(read_to_reg)
    .and(write_reg.eq(m.lit(3, 3)))
    .and(t_state.eq(m.lit(3, 3)))
    .mux(is_inc_r.or(is_dec_r).mux(alu_result, reg_write_data), e_reg);
  const e_reg_reg_choice_2 = clken
    .and(is_cb_write_m2_seq)
    .and(cb_ir.bits(2, 0).eq(m.lit(3, 3)))
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      cb_result,
      clken
        .and(is_incdec_de)
        .and(t_state.eq(m.lit(3, 3)))
        .mux(de_16_new.bits(7, 0), e_reg_reg_choice)
    );
  const e_reg_reg_choice_3 = clken
    .and(load_de_wz)
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      wz.bits(7, 0),
      clken
        .and(is_pop_de_seq)
        .and(is_pop_m2_seq)
        .and(t_state.eq(m.lit(3, 3)))
        .mux(di_reg, e_reg_reg_choice_2)
    );
  e_reg_reg.connect(e_reg_reg_choice_3);
  const is_pop_hl_seq = pop_op.and(ir.bits(5, 4).eq(m.lit(2, 2)));
  const hl_inc = h_reg.cat(l_reg).add(m.lit(1, 16));
  const hl_dec = h_reg.cat(l_reg).subWrap(m.lit(1, 16));
  const is_incdec_hl = incdec_16
    .bits(1, 0)
    .eq(m.lit(2, 2))
    .and(incdec_16.neq(m.lit(0, 4)))
    .asUInt();
  const hl_16_new = incdec_16
    .bits(3)
    .mux(h_reg.cat(l_reg).subWrap(m.lit(1, 16)), h_reg.cat(l_reg).add(m.lit(1, 16)).bits(15, 0));
  const ld_hl_sp_n_result = sp.add(wz.bits(7, 0).bits(7).mux(m.lit(0xff, 8), m.lit(0, 8)).cat(wz.bits(7, 0)));
  const h_reg_reg_choice = clken
    .and(read_to_reg)
    .and(write_reg.eq(m.lit(4, 3)))
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      is_inc_r.or(is_dec_r).mux(alu_result, reg_write_data),
      clken
        .and(ir.eq(m.lit(0xf8, 8)))
        .and(m_cycle.eq(m.lit(3, 3)))
        .and(t_state.eq(m.lit(3, 3)))
        .mux(ld_hl_sp_n_result.bits(15, 8), h_reg)
    );
  const h_reg_reg_choice_2 = clken
    .and(dec_hl)
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      hl_dec.bits(15, 8),
      clken
        .and(is_incdec_hl)
        .and(t_state.eq(m.lit(3, 3)))
        .mux(hl_16_new.bits(15, 8), h_reg_reg_choice)
    );
  const h_reg_reg_choice_3 = clken
    .and(is_add_hl_rr_seq)
    .and(m_cycle.eq(m.lit(2, 3)))
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      add_hl_result.bits(15, 8),
      clken
        .and(inc_hl)
        .and(t_state.eq(m.lit(3, 3)))
        .mux(hl_inc.bits(15, 8), h_reg_reg_choice_2)
    );
  const h_reg_reg_choice_4 = clken
    .and(is_pop_hl_seq)
    .and(is_pop_m3_seq)
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      di_reg,
      clken
        .and(is_cb_write_m2_seq)
        .and(cb_ir.bits(2, 0).eq(m.lit(4, 3)))
        .and(t_state.eq(m.lit(3, 3)))
        .mux(cb_result, h_reg_reg_choice_3)
    );
  h_reg_reg.connect(
    clken
      .and(load_hl_wz)
      .and(t_state.eq(m.lit(3, 3)))
      .mux(di_reg, h_reg_reg_choice_4)
  );
  const l_reg_reg_choice = clken
    .and(read_to_reg)
    .and(write_reg.eq(m.lit(5, 3)))
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      is_inc_r.or(is_dec_r).mux(alu_result, reg_write_data),
      clken
        .and(ir.eq(m.lit(0xf8, 8)))
        .and(m_cycle.eq(m.lit(3, 3)))
        .and(t_state.eq(m.lit(3, 3)))
        .mux(ld_hl_sp_n_result.bits(7, 0), l_reg)
    );
  const l_reg_reg_choice_2 = clken
    .and(dec_hl)
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      hl_dec.bits(7, 0),
      clken
        .and(is_incdec_hl)
        .and(t_state.eq(m.lit(3, 3)))
        .mux(hl_16_new.bits(7, 0), l_reg_reg_choice)
    );
  const l_reg_reg_choice_3 = clken
    .and(is_add_hl_rr_seq)
    .and(m_cycle.eq(m.lit(2, 3)))
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      add_hl_result.bits(7, 0),
      clken
        .and(inc_hl)
        .and(t_state.eq(m.lit(3, 3)))
        .mux(hl_inc.bits(7, 0), l_reg_reg_choice_2)
    );
  const l_reg_reg_choice_4 = clken
    .and(is_pop_hl_seq)
    .and(is_pop_m2_seq)
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      di_reg,
      clken
        .and(is_cb_write_m2_seq)
        .and(cb_ir.bits(2, 0).eq(m.lit(5, 3)))
        .and(t_state.eq(m.lit(3, 3)))
        .mux(cb_result, l_reg_reg_choice_3)
    );
  l_reg_reg.connect(
    clken
      .and(load_hl_wz)
      .and(t_state.eq(m.lit(3, 3)))
      .mux(wz.bits(7, 0), l_reg_reg_choice_4)
  );
  const sp_reg_choice = clken
    .and(pop_op)
    .and(m_cycle.eq(m.lit(3, 3)))
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      sp.add(m.lit(2, 16)),
      clken
        .and(ir.eq(m.lit(0xe8, 8)))
        .and(m_cycle.eq(m.lit(4, 3)))
        .and(t_state.eq(m.lit(3, 3)))
        .mux(ld_hl_sp_n_result, sp.pad(17))
    );
  const sp_reg_pad = clken
    .and(push_op)
    .and(m_cycle.eq(m.lit(4, 3)))
    .and(t_state.eq(m.lit(3, 3)))
    .mux(sp.subWrap(m.lit(2, 16)), sp_reg_choice.bits(15, 0))
    .pad(17);
  const sp_reg_choice_2 = clken
    .and(call)
    .and(m_cycle.eq(m_cycles))
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      sp.subWrap(m.lit(2, 16)),
      clken
        .and(ret)
        .and(m_cycle.eq(m_cycles))
        .and(t_state.eq(m.lit(3, 3)))
        .mux(sp.add(m.lit(2, 16)), sp_reg_pad)
        .bits(15, 0)
    );
  const sp_reg_choice_3 = clken
    .and(
      incdec_16
        .bits(1, 0)
        .eq(m.lit(3, 2))
        .and(incdec_16.neq(m.lit(0, 4)))
        .asUInt()
    )
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      incdec_16.bits(3).mux(sp.subWrap(m.lit(1, 16)), sp.add(m.lit(1, 16)).bits(15, 0)),
      clken
        .and(is_rst)
        .and(m_cycle.eq(m.lit(4, 3)))
        .and(t_state.eq(m.lit(3, 3)))
        .mux(sp.subWrap(m.lit(2, 16)), sp_reg_choice_2)
    );
  const sp_reg_choice_4 = clken
    .and(load_sp_wz)
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      di_reg.cat(wz.bits(7, 0)),
      clken
        .and(ld_sp_hl)
        .and(m_cycle.eq(m.lit(2, 3)))
        .and(t_state.eq(m.lit(3, 3)))
        .mux(h_reg.cat(l_reg), sp_reg_choice_3)
    );
  sp_reg.connect(
    clken
      .and(int_cycle)
      .and(m_cycle.eq(m.lit(3, 3)))
      .and(t_state.eq(m.lit(3, 3)))
      .mux(sp.subWrap(m.lit(2, 16)), sp_reg_choice_4)
  );
  const cb_prefix_reg_match = cb_prefix
    .and(m_cycle.eq(m.lit(2, 3)))
    .and(cb_ir.bits(2, 0).eq(m.lit(6, 3)).not().asUInt())
    .or(
      cb_prefix
        .and(m_cycle.eq(m.lit(3, 3)))
        .and(cb_ir.bits(2, 0).eq(m.lit(6, 3)))
        .and(cb_ir.bits(7, 6).eq(m.lit(1, 2)))
    );
  const cb_prefix_reg_match_2 = cb_prefix_reg_match.or(
    cb_prefix
      .and(m_cycle.eq(m.lit(4, 3)))
      .and(cb_ir.bits(2, 0).eq(m.lit(6, 3)))
      .and(cb_ir.bits(7, 6).eq(m.lit(1, 2)).not().asUInt())
  );
  const cb_prefix_reg_choice = clken
    .and(ir.eq(m.lit(0xcb, 8)))
    .and(m_cycle.eq(m.lit(1, 3)))
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      m.lit(1, 1),
      clken
        .and(cb_prefix_reg_match_2)
        .and(t_state.eq(m.lit(3, 3)))
        .mux(m.lit(0, 1), cb_prefix)
    );
  cb_prefix_reg.connect(cb_prefix_reg_choice);
  cb_ir_reg.connect(
    clken
      .and(ir.eq(m.lit(0xcb, 8)))
      .and(m_cycle.eq(m.lit(2, 3)))
      .and(t_state.eq(m.lit(2, 3)))
      .mux(data_in, cb_ir)
  );
  const at_fetch = clken.and(t_state.eq(m.lit(1, 3))).and(m_cycle.eq(m.lit(1, 3)));
  const late_request = at_fetch.and(int_e_ff1).and(int_n.not()).and(locked.not()).and(int_cycle.not());
  const boundary = clken.and(m_cycle.eq(m_cycles)).and(t_state.eq(m.lit(4, 3)));
  const enable = int_e_ff1.or(int_e_ff2).or(reti_op).and(set_di.not());
  const enter_interrupt = boundary
    .and(int_cycle.not())
    .and(enable)
    .and(int_n.not())
    .and(locked.not())
    .and(illegal.not());
  int_cycle_reg.connect(late_request.or(boundary.mux(enter_interrupt, int_cycle)));
  int_e_ff1_reg.connect(
    late_request.not().and(boundary.and(int_cycle.not()).mux(enable.and(enter_interrupt.not()), int_e_ff1))
  );
  int_e_ff2_reg.connect(
    late_request.not().and(boundary.and(int_cycle.not()).mux(set_ei.and(enter_interrupt.not()), int_e_ff2))
  );
  const wake = at_fetch.and(int_n.not()).and(halt_ff);
  halt_ff_reg.connect(wake.not().and(boundary.and(int_cycle.not()).mux(halt.or(halt_ff).and(int_n), halt_ff)));
  halt_bug_reg.connect(
    wake
      .and(halt)
      .and(int_e_ff1.not())
      .or(boundary.and(int_cycle.not()).mux(halt.and(int_n.not()).and(enable.not()), halt_bug))
  );
  locked_reg.connect(locked.or(boundary.and(int_cycle.not()).and(illegal)));
  const acc_reg_choice = ir
    .eq(m.lit(0xf, 8))
    .mux(
      acc.bits(0).asUInt().cat(acc.bits(7, 1)),
      ir.eq(m.lit(0x1f, 8)).mux(f_reg.bits(4).asUInt().cat(acc.bits(7, 1)), acc)
    );
  const rot_result = ir
    .eq(m.lit(7, 8))
    .mux(
      acc.bits(6, 0).cat(acc.bits(7).asUInt()),
      ir.eq(m.lit(0x17, 8)).mux(acc.bits(6, 0).cat(f_reg.bits(4).asUInt()), acc_reg_choice)
    );
  const acc_reg_choice_2 = clken
    .and(rot_akku)
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      rot_result,
      clken
        .and(cpl_op)
        .and(t_state.eq(m.lit(3, 3)))
        .mux(
          acc.not(),
          clken
            .and(daa_op)
            .and(t_state.eq(m.lit(3, 3)))
            .mux(daa_result_local, acc)
        )
    );
  const acc_reg_choice_3 = clken
    .and(read_to_reg)
    .and(write_reg.eq(m.lit(7, 3)))
    .and(t_state.eq(m.lit(3, 3)))
    .mux(is_inc_r.or(is_dec_r).mux(alu_result, reg_write_data), acc_reg_choice_2);
  const acc_reg_choice_4 = clken
    .and(
      save_alu
        .and(is_inc_r.not())
        .and(is_dec_r.not())
        .and(alu_op.neq(m.lit(7, 4)))
    )
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      alu_result,
      clken
        .and(read_to_acc)
        .and(t_state.eq(m.lit(3, 3)))
        .mux(di_reg, acc_reg_choice_3)
    );
  const acc_reg_choice_5 = clken
    .and(is_pop_af_seq)
    .and(is_pop_m3_seq)
    .and(t_state.eq(m.lit(3, 3)))
    .mux(
      di_reg,
      clken
        .and(is_cb_write_m2_seq)
        .and(cb_ir.bits(2, 0).eq(m.lit(7, 3)))
        .and(t_state.eq(m.lit(3, 3)))
        .mux(cb_result, acc_reg_choice_4)
    );
  acc_reg.connect(acc_reg_choice_5);
  bc.connect(b_reg.cat(c_reg));
  de.connect(d_reg.cat(e_reg));
  hl.connect(h_reg.cat(l_reg));
  debug_pc.connect(pc);
  debug_acc.connect(acc);
  debug_f.connect(f_reg);
  debug_b.connect(b_reg);
  debug_c.connect(c_reg);
  debug_d.connect(d_reg);
  debug_e.connect(e_reg);
  debug_h.connect(h_reg);
  debug_l.connect(l_reg);
  debug_sp.connect(sp);
  debug_ir.connect(ir);
  debug_save_alu.connect(save_alu);
  debug_t_state.connect(t_state);
  debug_m_cycle.connect(m_cycle);
  const di_reg_choice = t_state.eq(m.lit(3, 3)).mux(data_in, di_hold);

  // GBse samples operands at T3. An I/O register such as LY can change between T2 and T3. Use the live byte on that edge and retain it for instructions that consume it in a later cycle.
  di_reg.connect(di_reg_choice);
  debug_alu_flags.connect(alu_flags);
  debug_clken.connect(clken);
  debug_alu_op.connect(alu_op);
  debug_bus_a.connect(bus_a);
  debug_bus_b.connect(bus_b);
  debug_alu_result.connect(alu_result);
  debug_z_flag.connect(alu_result.eq(m.lit(0, 8)));
  debug_bus_a_zero.connect(bus_a.eq(m.lit(0, 8)));
  debug_const_one.connect(m.lit(1, 1));
  const is_ld_r_imm = ir
    .bits(2, 0)
    .eq(m.lit(6, 3))
    .and(ir.bits(7, 6).eq(m.lit(0, 2)))
    .asUInt();
  const read_to_acc_choice = ir
    .eq(m.lit(0xa, 8))
    .or(ir.eq(m.lit(0x1a, 8)))
    .asUInt()
    .and(m_cycle.eq(m.lit(2, 3)))
    .asUInt()
    .mux(
      m.lit(1, 1),
      ir
        .eq(m.lit(0x3e, 8))
        .and(m_cycle.eq(m.lit(2, 3)))
        .asUInt()
        .mux(m.lit(1, 1), m.lit(0, 1))
    );
  const read_to_acc_choice_2 = is_ld_r_imm
    .and(ir.bits(5, 3).eq(m.lit(7, 3)))
    .asUInt()
    .and(m_cycle.eq(m.lit(2, 3)))
    .asUInt()
    .mux(
      m.lit(1, 1),
      ir
        .eq(m.lit(0xf0, 8))
        .and(m_cycle.eq(m.lit(3, 3)))
        .asUInt()
        .mux(m.lit(1, 1), read_to_acc_choice)
    );
  const read_to_acc_choice_3 = ir
    .eq(m.lit(0x3a, 8))
    .or(ir.eq(m.lit(0x2a, 8)))
    .asUInt()
    .and(m_cycle.eq(m.lit(2, 3)))
    .asUInt()
    .mux(
      m.lit(1, 1),
      ir
        .eq(m.lit(0x7e, 8))
        .and(m_cycle.eq(m.lit(2, 3)))
        .asUInt()
        .mux(m.lit(1, 1), read_to_acc_choice_2)
    );
  const read_to_acc_choice_4 = ir
    .eq(m.lit(0xfa, 8))
    .and(m_cycle.eq(m.lit(4, 3)))
    .asUInt()
    .mux(
      m.lit(1, 1),
      ir
        .eq(m.lit(0xf2, 8))
        .and(m_cycle.eq(m.lit(2, 3)))
        .asUInt()
        .mux(m.lit(1, 1), read_to_acc_choice_3)
    );
  read_to_acc.connect(read_to_acc_choice_4);
  const is_inc_r_asUInt = ir
    .bits(2, 0)
    .eq(m.lit(4, 3))
    .and(ir.bits(7, 6).eq(m.lit(0, 2)))
    .asUInt();
  const is_dec_r_asUInt = ir
    .bits(2, 0)
    .eq(m.lit(5, 3))
    .and(ir.bits(7, 6).eq(m.lit(0, 2)))
    .asUInt();
  const is_alu_imm_2 = ir
    .bits(7, 6)
    .eq(m.lit(3, 2))
    .and(ir.bits(2, 0).eq(m.lit(6, 3)))
    .asUInt();
  const is_alu_hl_local = ir
    .bits(7, 6)
    .eq(m.lit(2, 2))
    .and(ir.bits(2, 0).eq(m.lit(6, 3)))
    .asUInt();
  const is_alu_r_not_hl = ir
    .bits(7, 6)
    .eq(m.lit(2, 2))
    .and(ir.bits(2, 0).neq(m.lit(6, 3)))
    .asUInt();
  const set_bus_a_to_choice = is_alu_imm_2
    .and(m_cycle.eq(m.lit(2, 3)))
    .asUInt()
    .mux(
      m.lit(7, 4),
      is_alu_hl_local
        .and(m_cycle.eq(m.lit(2, 3)))
        .asUInt()
        .mux(m.lit(7, 4), is_alu_r_not_hl.mux(m.lit(7, 4), m.lit(7, 4)))
    );
  const set_bus_a_to_choice_2 = ir
    .eq(m.lit(0x34, 8))
    .or(ir.eq(m.lit(0x35, 8)))
    .asUInt()
    .and(m_cycle.eq(m.lit(2, 3)))
    .asUInt()
    .mux(
      m.lit(6, 4),
      is_inc_r_asUInt
        .or(is_dec_r_asUInt)
        .and(ir.bits(5, 3).neq(m.lit(6, 3)))
        .mux(m.lit(0, 1).cat(ir.bits(5, 3)), set_bus_a_to_choice)
    );
  set_bus_a_to.connect(set_bus_a_to_choice_2);
  const is_ld_hl_r_asUInt = ir
    .bits(7, 6)
    .eq(m.lit(1, 2))
    .and(ir.bits(5, 3).eq(m.lit(6, 3)))
    .asUInt()
    .and(ir.neq(m.lit(0x76, 8)))
    .asUInt();
  const is_ld_rr_enabled = ir
    .bits(7, 6)
    .eq(m.lit(1, 2))
    .and(ir.neq(m.lit(0x76, 8)))
    .asUInt()
    .and(ir.bits(2, 0).neq(m.lit(6, 3)))
    .asUInt()
    .and(ir.bits(5, 3).neq(m.lit(6, 3)));
  const set_bus_b_to_choice = is_alu_imm_2
    .and(m_cycle.eq(m.lit(2, 3)))
    .asUInt()
    .mux(
      m.lit(6, 4),
      is_alu_hl_local
        .and(m_cycle.eq(m.lit(2, 3)))
        .asUInt()
        .mux(m.lit(6, 4), is_alu_r_not_hl.mux(m.lit(0, 1).cat(ir.bits(2, 0)), m.lit(7, 4)))
    );
  const set_bus_b_to_choice_2 = is_ld_hl_r_asUInt.mux(
    m.lit(0, 1).cat(ir.bits(2, 0)),
    is_ld_rr_enabled.asUInt().mux(m.lit(0, 1).cat(ir.bits(2, 0)), set_bus_b_to_choice)
  );
  const set_bus_b_to_choice_3 = ir
    .eq(m.lit(0x34, 8))
    .or(ir.eq(m.lit(0x35, 8)))
    .asUInt()
    .and(m_cycle.eq(m.lit(2, 3)))
    .asUInt()
    .mux(
      m.lit(0xa, 4),
      is_inc_r_asUInt
        .or(is_dec_r_asUInt)
        .and(ir.bits(5, 3).neq(m.lit(6, 3)))
        .mux(m.lit(0xa, 4), set_bus_b_to_choice_2)
    );
  set_bus_b_to.connect(set_bus_b_to_choice_3);
  const alu_op_choice = is_alu_imm_2
    .and(m_cycle.eq(m.lit(2, 3)))
    .asUInt()
    .mux(
      ir.bits(5, 3),
      is_alu_hl_local
        .and(m_cycle.eq(m.lit(2, 3)))
        .asUInt()
        .mux(ir.bits(5, 3), is_alu_r_not_hl.mux(ir.bits(5, 3), m.lit(0, 4)))
    );
  const alu_op_choice_2 = is_dec_r_asUInt
    .and(ir.bits(5, 3).neq(m.lit(6, 3)))
    .mux(m.lit(2, 4), is_inc_r_asUInt.and(ir.bits(5, 3).neq(m.lit(6, 3))).mux(m.lit(0, 4), alu_op_choice));
  const alu_op_choice_3 = ir
    .eq(m.lit(0x35, 8))
    .and(m_cycle.eq(m.lit(2, 3)))
    .asUInt()
    .mux(
      m.lit(2, 4),
      ir
        .eq(m.lit(0x34, 8))
        .and(m_cycle.eq(m.lit(2, 3)))
        .asUInt()
        .mux(m.lit(0, 4), alu_op_choice_2)
    );
  alu_op.connect(alu_op_choice_3);
  const save_alu_choice = is_alu_imm_2
    .and(m_cycle.eq(m.lit(2, 3)))
    .asUInt()
    .mux(
      m.lit(1, 1),
      is_alu_hl_local
        .and(m_cycle.eq(m.lit(2, 3)))
        .asUInt()
        .mux(m.lit(1, 1), is_alu_r_not_hl.mux(m.lit(1, 1), m.lit(0, 1)))
    );
  const save_alu_choice_2 = ir
    .eq(m.lit(0x34, 8))
    .or(ir.eq(m.lit(0x35, 8)))
    .asUInt()
    .and(m_cycle.eq(m.lit(2, 3)))
    .asUInt()
    .mux(
      m.lit(1, 1),
      is_inc_r_asUInt
        .or(is_dec_r_asUInt)
        .and(ir.bits(5, 3).neq(m.lit(6, 3)))
        .mux(m.lit(1, 1), save_alu_choice)
    );
  save_alu.connect(save_alu_choice_2);
  const is_cb_hl = ir
    .eq(m.lit(0xcb, 8))
    .and(cb_ir.bits(2, 0).eq(m.lit(6, 3)))
    .asUInt();
  const is_cb_rw_hl = is_cb_hl.and(cb_ir.bits(7, 6).neq(m.lit(1, 2))).asUInt();
  const cb_memory_write = is_cb_rw_hl.and(m_cycle.eq(m.lit(4, 3))).asUInt();
  const is_ld_r_hl_asUInt = ir
    .bits(7, 6)
    .eq(m.lit(1, 2))
    .and(ir.bits(2, 0).eq(m.lit(6, 3)))
    .asUInt()
    .and(ir.neq(m.lit(0x76, 8)))
    .asUInt();
  const set_addr_to_choice = ir
    .eq(m.lit(2, 8))
    .or(ir.eq(m.lit(0xa, 8)))
    .asUInt()
    .mux(
      m.lit(4, 3),
      ir
        .eq(m.lit(0x12, 8))
        .or(ir.eq(m.lit(0x1a, 8)))
        .asUInt()
        .mux(m.lit(3, 3), m.lit(0, 3))
    );
  const set_addr_to_choice_2 = ir
    .eq(m.lit(0xf0, 8))
    .and(m_cycle.eq(m.lit(3, 3)))
    .asUInt()
    .mux(
      m.lit(6, 3),
      ir
        .eq(m.lit(0xe0, 8))
        .and(m_cycle.eq(m.lit(3, 3)))
        .asUInt()
        .mux(m.lit(6, 3), is_alu_hl_local.mux(m.lit(2, 3), set_addr_to_choice))
    );
  const set_addr_to_choice_3 = ir
    .eq(m.lit(0x22, 8))
    .and(m_cycle.eq(m.lit(2, 3)))
    .asUInt()
    .mux(
      m.lit(2, 3),
      ir
        .eq(m.lit(0x32, 8))
        .and(m_cycle.eq(m.lit(2, 3)))
        .asUInt()
        .mux(m.lit(2, 3), set_addr_to_choice_2)
    );
  const set_addr_to_choice_4 = ir
    .eq(m.lit(0x36, 8))
    .and(m_cycle.eq(m.lit(3, 3)))
    .asUInt()
    .mux(
      m.lit(2, 3),
      is_ld_hl_r_asUInt.mux(m.lit(2, 3), is_ld_r_hl_asUInt.mux(m.lit(2, 3), set_addr_to_choice_3))
    );
  const set_addr_to_choice_5 = ir
    .eq(m.lit(0x34, 8))
    .or(ir.eq(m.lit(0x35, 8)))
    .asUInt()
    .mux(
      m.lit(2, 3),
      ir
        .eq(m.lit(0x3a, 8))
        .or(ir.eq(m.lit(0x2a, 8)))
        .asUInt()
        .mux(m.lit(2, 3), set_addr_to_choice_4)
    );
  const set_addr_to_choice_6 = ir
    .eq(m.lit(0xea, 8))
    .or(ir.eq(m.lit(0xfa, 8)))
    .asUInt()
    .and(m_cycle.eq(m.lit(4, 3)))
    .asUInt()
    .mux(
      m.lit(5, 3),
      ir
        .eq(m.lit(0xe2, 8))
        .or(ir.eq(m.lit(0xf2, 8)))
        .asUInt()
        .mux(m.lit(7, 3), set_addr_to_choice_5)
    );
  const set_addr_to_choice_7 = ir
    .eq(m.lit(8, 8))
    .and(m_cycle.eq(m.lit(5, 3)))
    .asUInt()
    .mux(
      m.lit(5, 3),
      ir
        .eq(m.lit(8, 8))
        .and(m_cycle.eq(m.lit(4, 3)))
        .asUInt()
        .mux(m.lit(5, 3), set_addr_to_choice_6)
    );
  const set_addr_to_choice_8 = is_cb_hl
    .and(m_cycle.eq(m.lit(3, 3)))
    .asUInt()
    .or(cb_memory_write)
    .asUInt()
    .mux(m.lit(2, 3), set_addr_to_choice_7);
  set_addr_to.connect(set_addr_to_choice_8);
  const is_rst_asUInt = ir
    .bits(2, 0)
    .eq(m.lit(7, 3))
    .and(ir.bits(7, 6).eq(m.lit(3, 2)))
    .asUInt();
  const is_push_asUInt = ir
    .bits(3, 0)
    .eq(m.lit(5, 4))
    .and(ir.bits(7, 6).eq(m.lit(3, 2)))
    .asUInt();
  const conditional_call = ir
    .bits(7, 5)
    .eq(m.lit(6, 3))
    .and(ir.bits(2, 0).eq(m.lit(4, 3)))
    .asUInt();
  const cond_true_choice = ir
    .bits(4, 3)
    .eq(m.lit(1, 2))
    .mux(
      f_reg.bits(7),
      ir
        .bits(4, 3)
        .eq(m.lit(2, 2))
        .mux(f_reg.bits(4).not().asUInt(), ir.bits(4, 3).eq(m.lit(3, 2)).mux(f_reg.bits(4), m.lit(0, 1)))
    );
  const cond_true_choice_2 = ir.bits(4, 3).eq(m.lit(0, 2)).mux(f_reg.bits(7).not().asUInt(), cond_true_choice);
  const is_6_cycles_asUInt = ir
    .eq(m.lit(0xcd, 8))
    .or(conditional_call.and(cond_true_choice_2).asUInt())
    .asUInt();
  const no_read_match = ir
    .eq(m.lit(2, 8))
    .or(ir.eq(m.lit(0x12, 8)))
    .asUInt()
    .and(m_cycle.eq(m.lit(2, 3)))
    .asUInt()
    .mux(m.lit(1, 1), m.lit(0, 1))
    .or(is_6_cycles_asUInt.and(m_cycle.geq(m.lit(4, 3))));
  const conditional_ret = ir
    .bits(7, 5)
    .eq(m.lit(6, 3))
    .and(ir.bits(2, 0).eq(m.lit(0, 3)))
    .asUInt();
  const ret_asUInt = ir
    .eq(m.lit(0xc9, 8))
    .or(ir.eq(m.lit(0xd9, 8)))
    .asUInt()
    .or(conditional_ret.and(cond_true_choice_2).asUInt())
    .asUInt();
  const is_5_cycles_asUInt = ir.eq(m.lit(8, 8)).or(conditional_ret.and(cond_true_choice_2).asUInt()).asUInt();
  const is_4_cycles_match = is_push_asUInt
    .or(is_rst_asUInt)
    .or(ir.eq(m.lit(0xc9, 8)))
    .or(ir.eq(m.lit(0xd9, 8)))
    .or(ir.eq(m.lit(0xc3, 8)))
    .or(ir.eq(m.lit(0xfa, 8)))
    .or(ir.eq(m.lit(0xea, 8)));
  const is_cond_jp_asUInt = ir
    .eq(m.lit(0xc2, 8))
    .or(ir.eq(m.lit(0xca, 8)))
    .asUInt()
    .or(ir.eq(m.lit(0xd2, 8)))
    .asUInt()
    .or(ir.eq(m.lit(0xda, 8)))
    .asUInt();
  const is_4_cycles_match_2 = is_4_cycles_match
    .or(ir.eq(m.lit(0xe8, 8)))
    .or(is_cb_rw_hl)
    .or(is_cond_jp_asUInt.and(cond_true_choice_2));
  const is_3_cycles_asUInt = ir
    .eq(m.lit(0xe0, 8))
    .or(ir.eq(m.lit(0xf0, 8)))
    .asUInt()
    .or(
      ir
        .bits(3, 0)
        .eq(m.lit(1, 4))
        .and(ir.bits(7, 6).eq(m.lit(0, 2)))
        .asUInt()
    )
    .asUInt();
  const is_pop = ir
    .bits(3, 0)
    .eq(m.lit(1, 4))
    .and(ir.bits(7, 6).eq(m.lit(3, 2)))
    .asUInt();
  const is_3_cycles_asUInt_2 = is_3_cycles_asUInt
    .or(is_pop)
    .asUInt()
    .or(ir.eq(m.lit(0x34, 8)))
    .asUInt()
    .or(ir.eq(m.lit(0x35, 8)))
    .asUInt()
    .or(ir.eq(m.lit(0x36, 8)))
    .asUInt();
  const is_cond_jr_asUInt = ir
    .eq(m.lit(0x20, 8))
    .or(ir.eq(m.lit(0x28, 8)))
    .asUInt()
    .or(ir.eq(m.lit(0x30, 8)))
    .asUInt()
    .or(ir.eq(m.lit(0x38, 8)))
    .asUInt();
  const is_3_cycles_asUInt_3 = is_3_cycles_asUInt_2
    .or(ir.eq(m.lit(0x18, 8)))
    .asUInt()
    .or(ir.eq(m.lit(0xf8, 8)))
    .asUInt()
    .or(is_cond_jr_asUInt.and(cond_true_choice_2))
    .asUInt();
  const is_3_cycles_match = is_3_cycles_asUInt_3
    .or(conditional_call.and(cond_true_choice_2.not()).asUInt())
    .asUInt()
    .or(is_cond_jp_asUInt.and(cond_true_choice_2.not()));
  const is_3_cycles_asUInt_4 = is_3_cycles_match
    .asUInt()
    .or(is_cb_hl.and(cb_ir.bits(7, 6).eq(m.lit(1, 2))).asUInt())
    .asUInt();
  const is_2_cycles_match = ir
    .eq(m.lit(0x10, 8))
    .or(ir.eq(m.lit(2, 8)))
    .or(ir.eq(m.lit(0x12, 8)))
    .or(ir.eq(m.lit(0xa, 8)))
    .or(ir.eq(m.lit(0x1a, 8)))
    .or(ir.eq(m.lit(0x32, 8)));
  const is_2_cycles_match_2 = is_2_cycles_match
    .or(ir.eq(m.lit(0x22, 8)))
    .or(ir.eq(m.lit(0x3a, 8)))
    .or(ir.eq(m.lit(0x2a, 8)))
    .or(is_ld_r_hl_asUInt)
    .or(is_ld_hl_r_asUInt);
  const is_2_cycles_match_3 = is_2_cycles_match_2
    .or(ir.eq(m.lit(0xcb, 8)).and(is_cb_hl.not().asUInt()).asUInt())
    .or(conditional_ret.and(cond_true_choice_2.not()).asUInt());
  const is_alu_imm_asUInt = ir
    .bits(7, 6)
    .eq(m.lit(3, 2))
    .and(ir.bits(2, 0).eq(m.lit(6, 3)))
    .asUInt();
  const is_2_cycles_match_4 = is_2_cycles_match_3
    .or(is_cond_jr_asUInt.and(cond_true_choice_2.not()))
    .or(is_alu_imm_asUInt)
    .or(
      ir
        .bits(7, 6)
        .eq(m.lit(2, 2))
        .and(ir.bits(2, 0).eq(m.lit(6, 3)))
        .asUInt()
    );
  const is_ld_r_n_asUInt = ir
    .bits(2, 0)
    .eq(m.lit(6, 3))
    .and(ir.bits(7, 6).eq(m.lit(0, 2)))
    .asUInt()
    .and(ir.bits(5, 3).neq(m.lit(6, 3)))
    .asUInt();
  const is_inc_rr = ir
    .bits(3, 0)
    .eq(m.lit(3, 4))
    .and(ir.bits(7, 6).eq(m.lit(0, 2)))
    .asUInt();
  const is_dec_rr = ir
    .bits(3, 0)
    .eq(m.lit(0xb, 4))
    .and(ir.bits(7, 6).eq(m.lit(0, 2)))
    .asUInt();
  const is_2_cycles_match_5 = is_2_cycles_match_4
    .or(is_ld_r_n_asUInt)
    .or(is_inc_rr)
    .or(is_dec_rr)
    .or(
      ir
        .bits(3, 0)
        .eq(m.lit(9, 4))
        .and(ir.bits(7, 6).eq(m.lit(0, 2)))
        .asUInt()
    );
  const is_2_cycles_match_6 = is_2_cycles_match_5
    .or(ir.eq(m.lit(0xf9, 8)))
    .or(ir.eq(m.lit(0xe2, 8)))
    .or(ir.eq(m.lit(0xf2, 8)));
  const m_cycles_choice = is_5_cycles_asUInt.mux(
    m.lit(5, 3),
    is_4_cycles_match_2.mux(
      m.lit(4, 3),
      is_3_cycles_asUInt_4.mux(m.lit(3, 3), is_2_cycles_match_6.mux(m.lit(2, 3), m.lit(1, 3)))
    )
  );
  const m_cycles_choice_2 = int_cycle.mux(m.lit(5, 3), is_6_cycles_asUInt.mux(m.lit(6, 3), m_cycles_choice));
  const absolute_jp = ir.eq(m.lit(0xc3, 8)).or(is_cond_jp_asUInt).asUInt();
  const no_read_match_2 = no_read_match
    .or(conditional_ret.and(m_cycle.eq(m.lit(2, 3))).asUInt())
    .or(ret_asUInt.and(m_cycle.eq(m_cycles_choice_2)))
    .or(absolute_jp.and(m_cycle.eq(m.lit(4, 3))).asUInt());
  const no_read_choice = ir
    .eq(m.lit(0x32, 8))
    .and(m_cycle.eq(m.lit(2, 3)))
    .asUInt()
    .mux(
      m.lit(1, 1),
      ir
        .eq(m.lit(0xe0, 8))
        .and(m_cycle.eq(m.lit(3, 3)))
        .asUInt()
        .mux(m.lit(1, 1), no_read_match_2)
    );
  const no_read_choice_2 = is_ld_hl_r_asUInt.and(m_cycle.eq(m.lit(2, 3))).mux(
    m.lit(1, 1),
    ir
      .eq(m.lit(0x22, 8))
      .and(m_cycle.eq(m.lit(2, 3)))
      .asUInt()
      .mux(m.lit(1, 1), no_read_choice)
  );
  const no_read_choice_3 = is_push_asUInt
    .and(
      m_cycle
        .eq(m.lit(3, 3))
        .or(m_cycle.eq(m.lit(4, 3)))
        .asUInt()
    )
    .mux(
      m.lit(1, 1),
      ir
        .eq(m.lit(0x36, 8))
        .and(m_cycle.eq(m.lit(3, 3)))
        .asUInt()
        .mux(m.lit(1, 1), no_read_choice_2)
    );
  const no_read_choice_4 = ir
    .eq(m.lit(0xe2, 8))
    .and(m_cycle.eq(m.lit(2, 3)))
    .asUInt()
    .mux(m.lit(1, 1), is_rst_asUInt.and(m_cycle.neq(m.lit(1, 3))).mux(m.lit(1, 1), no_read_choice_3));
  const no_read_choice_5 = ir
    .eq(m.lit(8, 8))
    .and(m_cycle.eq(m.lit(4, 3)))
    .asUInt()
    .mux(
      m.lit(1, 1),
      ir
        .eq(m.lit(0xea, 8))
        .and(m_cycle.eq(m.lit(4, 3)))
        .asUInt()
        .mux(m.lit(1, 1), no_read_choice_4)
    );
  const no_read_match_3 = int_cycle
    .mux(
      m.lit(1, 1),
      ir
        .eq(m.lit(8, 8))
        .and(m_cycle.eq(m.lit(5, 3)))
        .asUInt()
        .mux(m.lit(1, 1), no_read_choice_5)
    )
    .or(halt_ff.and(int_n.or(int_e_ff1)));

  // An IME-clear wake fetches the next opcode on the same M1.
  no_read.connect(no_read_match_3.or(locked));
  const call_high = is_6_cycles_asUInt.and(m_cycle.eq(m.lit(5, 3)));
  const call_low = is_6_cycles_asUInt.and(m_cycle.eq(m.lit(6, 3)));
  const write_sig_match = ir
    .eq(m.lit(2, 8))
    .or(ir.eq(m.lit(0x12, 8)))
    .asUInt()
    .and(m_cycle.eq(m.lit(2, 3)))
    .asUInt()
    .mux(m.lit(1, 1), m.lit(0, 1))
    .or(call_high)
    .or(call_low);
  const write_sig_choice = ir
    .eq(m.lit(0x32, 8))
    .and(m_cycle.eq(m.lit(2, 3)))
    .asUInt()
    .mux(
      m.lit(1, 1),
      ir
        .eq(m.lit(0xe0, 8))
        .and(m_cycle.eq(m.lit(3, 3)))
        .asUInt()
        .mux(m.lit(1, 1), write_sig_match)
    );
  const write_sig_choice_2 = is_ld_hl_r_asUInt.and(m_cycle.eq(m.lit(2, 3))).mux(
    m.lit(1, 1),
    ir
      .eq(m.lit(0x22, 8))
      .and(m_cycle.eq(m.lit(2, 3)))
      .asUInt()
      .mux(m.lit(1, 1), write_sig_choice)
  );
  const write_sig_choice_3 = ir
    .eq(m.lit(0x34, 8))
    .or(ir.eq(m.lit(0x35, 8)))
    .asUInt()
    .and(m_cycle.eq(m.lit(3, 3)))
    .asUInt()
    .mux(
      m.lit(1, 1),
      ir
        .eq(m.lit(0x36, 8))
        .and(m_cycle.eq(m.lit(3, 3)))
        .asUInt()
        .mux(m.lit(1, 1), write_sig_choice_2)
    );
  const write_sig_choice_4 = is_rst_asUInt
    .and(
      m_cycle
        .eq(m.lit(3, 3))
        .or(m_cycle.eq(m.lit(4, 3)))
        .asUInt()
    )
    .mux(
      m.lit(1, 1),
      is_push_asUInt
        .and(
          m_cycle
            .eq(m.lit(3, 3))
            .or(m_cycle.eq(m.lit(4, 3)))
            .asUInt()
        )
        .mux(m.lit(1, 1), write_sig_choice_3)
    );
  const write_sig_choice_5 = ir
    .eq(m.lit(0xea, 8))
    .and(m_cycle.eq(m.lit(4, 3)))
    .asUInt()
    .mux(
      m.lit(1, 1),
      ir
        .eq(m.lit(0xe2, 8))
        .and(m_cycle.eq(m.lit(2, 3)))
        .asUInt()
        .mux(m.lit(1, 1), write_sig_choice_4)
    );
  const write_sig_choice_6 = ir
    .eq(m.lit(8, 8))
    .and(m_cycle.eq(m.lit(5, 3)))
    .asUInt()
    .mux(
      m.lit(1, 1),
      ir
        .eq(m.lit(8, 8))
        .and(m_cycle.eq(m.lit(4, 3)))
        .asUInt()
        .mux(m.lit(1, 1), write_sig_choice_5)
    );
  write_sig.connect(
    int_cycle
      .and(
        m_cycle
          .eq(m.lit(2, 3))
          .or(m_cycle.eq(m.lit(3, 3)))
          .asUInt()
      )
      .mux(m.lit(1, 1), write_sig_choice_6)
      .or(cb_memory_write)
  );

  // Conditional JR detection (needed for cycle count) JR NZ/Z/NC/C - 0x20/0x28/0x30/0x38 2 cycles if condition false, 3 cycles if condition true
  is_cond_jr.connect(is_cond_jr_asUInt);

  // Conditional JP detection - JP NZ/Z/NC/C,nn (0xC2/0xCA/0xD2/0xDA) 4 cycles if condition true (jump taken), 3 cycles if condition false
  is_cond_jp.connect(is_cond_jp_asUInt);
  cond_true.connect(cond_true_choice_2);
  call.connect(is_6_cycles_asUInt);
  ret.connect(ret_asUInt);
  const ldz_match = ir
    .bits(3, 0)
    .eq(m.lit(1, 4))
    .and(ir.bits(7, 6).eq(m.lit(0, 2)))
    .asUInt()
    .and(m_cycle.eq(m.lit(2, 3)))
    .asUInt()
    .or(
      ir
        .eq(m.lit(0x18, 8))
        .and(m_cycle.eq(m.lit(2, 3)))
        .asUInt()
    );
  const ret_low = ret_asUInt.and(m_cycle.eq(conditional_ret.mux(m.lit(3, 3), m.lit(2, 3))));
  const call_operand = ir.eq(m.lit(0xcd, 8)).or(conditional_call).asUInt();
  const ldz_match_2 = ldz_match
    .asUInt()
    .or(ret_low)
    .asUInt()
    .or(absolute_jp.and(m_cycle.eq(m.lit(2, 3))).asUInt())
    .asUInt()
    .or(call_operand.and(m_cycle.eq(m.lit(2, 3))).asUInt());
  const ldz_match_3 = ldz_match_2
    .asUInt()
    .or(
      ir
        .eq(m.lit(0xe0, 8))
        .and(m_cycle.eq(m.lit(2, 3)))
        .asUInt()
    )
    .asUInt()
    .or(
      ir
        .eq(m.lit(0xf0, 8))
        .and(m_cycle.eq(m.lit(2, 3)))
        .asUInt()
    );
  const ldz_match_4 = ldz_match_3
    .asUInt()
    .or(is_cond_jr_asUInt.and(m_cycle.eq(m.lit(2, 3))))
    .asUInt()
    .or(
      ir
        .eq(m.lit(0x36, 8))
        .and(m_cycle.eq(m.lit(2, 3)))
        .asUInt()
    );
  const ldz_match_5 = ldz_match_4
    .asUInt()
    .or(
      ir
        .eq(m.lit(0xea, 8))
        .or(ir.eq(m.lit(0xfa, 8)))
        .asUInt()
        .and(m_cycle.eq(m.lit(2, 3)))
        .asUInt()
    )
    .asUInt()
    .or(
      ir
        .eq(m.lit(8, 8))
        .and(m_cycle.eq(m.lit(2, 3)))
        .asUInt()
    );
  const ldz_match_6 = ldz_match_5
    .asUInt()
    .or(
      ir
        .eq(m.lit(0xf8, 8))
        .and(m_cycle.eq(m.lit(2, 3)))
        .asUInt()
    )
    .asUInt()
    .or(
      ir
        .eq(m.lit(0xe8, 8))
        .and(m_cycle.eq(m.lit(2, 3)))
        .asUInt()
    );

  // ldz - Load WZ low byte (consolidated from all instruction handlers)
  ldz.connect(ldz_match_6.asUInt());
  const ret_high = ret_asUInt.and(m_cycle.eq(conditional_ret.mux(m.lit(4, 3), m.lit(3, 3))));
  const ldw_match = ir
    .bits(3, 0)
    .eq(m.lit(1, 4))
    .and(ir.bits(7, 6).eq(m.lit(0, 2)))
    .asUInt()
    .and(m_cycle.eq(m.lit(3, 3)))
    .asUInt()
    .or(ret_high)
    .asUInt()
    .or(absolute_jp.and(m_cycle.eq(m.lit(3, 3))).asUInt());
  const ldw_match_2 = ldw_match
    .asUInt()
    .or(call_operand.and(m_cycle.eq(m.lit(3, 3))).asUInt())
    .asUInt()
    .or(
      ir
        .eq(m.lit(0xea, 8))
        .or(ir.eq(m.lit(0xfa, 8)))
        .asUInt()
        .and(m_cycle.eq(m.lit(3, 3)))
        .asUInt()
    );

  // ldw - Load WZ high byte (consolidated from all instruction handlers)
  ldw.connect(
    ldw_match_2
      .asUInt()
      .or(
        ir
          .eq(m.lit(8, 8))
          .and(m_cycle.eq(m.lit(3, 3)))
          .asUInt()
      )
      .asUInt()
  );
  jump_hl.connect(ir.eq(m.lit(0xe9, 8)));
  jump.connect(
    ir
      .eq(m.lit(0xc3, 8))
      .or(is_cond_jp_asUInt.and(cond_true_choice_2))
      .asUInt()
      .or(ir.eq(m.lit(0xe9, 8)))
      .asUInt()
  );

  // jump_e - Relative jump (consolidated from JR e and conditional JR)
  jump_e.connect(ir.eq(m.lit(0x18, 8)).or(is_cond_jr_asUInt.and(cond_true_choice_2)).asUInt());

  // HALT
  halt.connect(ir.eq(m.lit(0x76, 8)));

  // DI - disable interrupts
  set_di.connect(ir.eq(m.lit(0xf3, 8)));

  // EI - enable interrupts
  set_ei.connect(ir.eq(m.lit(0xfb, 8)));
  is_stop.connect(ir.eq(m.lit(0x10, 8)));
  const illegal_match = ir
    .eq(m.lit(0xd3, 8))
    .or(ir.eq(m.lit(0xdb, 8)))
    .asUInt()
    .or(ir.eq(m.lit(0xdd, 8)))
    .asUInt()
    .or(ir.eq(m.lit(0xe3, 8)))
    .asUInt()
    .or(ir.eq(m.lit(0xe4, 8)));
  const illegal_match_2 = illegal_match
    .asUInt()
    .or(ir.eq(m.lit(0xeb, 8)))
    .asUInt()
    .or(ir.eq(m.lit(0xec, 8)))
    .asUInt()
    .or(ir.eq(m.lit(0xed, 8)))
    .asUInt()
    .or(ir.eq(m.lit(0xf4, 8)));
  illegal.connect(
    illegal_match_2
      .asUInt()
      .or(ir.eq(m.lit(0xfc, 8)))
      .asUInt()
      .or(ir.eq(m.lit(0xfd, 8)))
      .asUInt()
  );

  // CB prefix
  prefix.connect(ir.eq(m.lit(0xcb, 8)).mux(m.lit(1, 2), m.lit(0, 2)));
  load_sp_wz.connect(
    ir
      .eq(m.lit(0x31, 8))
      .and(m_cycle.eq(m.lit(3, 3)))
      .asUInt()
  );
  load_bc_wz.connect(
    ir
      .eq(m.lit(1, 8))
      .and(m_cycle.eq(m.lit(3, 3)))
      .asUInt()
  );
  load_de_wz.connect(
    ir
      .eq(m.lit(0x11, 8))
      .and(m_cycle.eq(m.lit(3, 3)))
      .asUInt()
  );
  load_hl_wz.connect(
    ir
      .eq(m.lit(0x21, 8))
      .and(m_cycle.eq(m.lit(3, 3)))
      .asUInt()
  );
  inc_hl.connect(
    ir
      .eq(m.lit(0x2a, 8))
      .and(m_cycle.eq(m.lit(2, 3)))
      .asUInt()
      .mux(
        m.lit(1, 1),
        ir
          .eq(m.lit(0x22, 8))
          .and(m_cycle.eq(m.lit(2, 3)))
          .asUInt()
      )
  );
  dec_hl.connect(
    ir
      .eq(m.lit(0x3a, 8))
      .and(m_cycle.eq(m.lit(2, 3)))
      .asUInt()
      .mux(
        m.lit(1, 1),
        ir
          .eq(m.lit(0x32, 8))
          .and(m_cycle.eq(m.lit(2, 3)))
          .asUInt()
      )
  );
  write_hl.connect(m.lit(0, 1));
  cb_bit.connect(cb_prefix.and(cb_ir.bits(7, 6).eq(m.lit(1, 2))));
  const read_to_reg_choice = is_ld_r_imm
    .and(ir.bits(5, 3).neq(m.lit(6, 3)))
    .asUInt()
    .and(m_cycle.eq(m.lit(2, 3)))
    .asUInt()
    .mux(m.lit(1, 1), is_ld_rr_enabled.asUInt().mux(m.lit(1, 1), m.lit(0, 1)));
  const read_to_reg_choice_2 = is_inc_r_asUInt
    .or(is_dec_r_asUInt)
    .and(ir.bits(5, 3).neq(m.lit(6, 3)))
    .mux(m.lit(1, 1), is_ld_r_hl_asUInt.and(m_cycle.eq(m.lit(2, 3))).mux(m.lit(1, 1), read_to_reg_choice));
  read_to_reg.connect(read_to_reg_choice_2);
  const write_reg_choice = is_ld_r_hl_asUInt.and(m_cycle.eq(m.lit(2, 3))).mux(
    ir.bits(5, 3),
    is_ld_r_imm
      .and(m_cycle.eq(m.lit(2, 3)))
      .asUInt()
      .mux(ir.bits(5, 3), is_ld_rr_enabled.asUInt().mux(ir.bits(5, 3), m.lit(0, 3)))
  );
  write_reg.connect(is_inc_r_asUInt.or(is_dec_r_asUInt).mux(ir.bits(5, 3), write_reg_choice));
  const incdec_16_choice = is_inc_rr
    .and(m_cycle.eq(m.lit(2, 3)))
    .asUInt()
    .mux(
      m.lit(1, 2).cat(ir.bits(5, 4)),
      is_dec_rr
        .and(m_cycle.eq(m.lit(2, 3)))
        .asUInt()
        .mux(m.lit(2, 2).cat(ir.bits(5, 4)), m.lit(0, 4))
    );
  incdec_16.connect(incdec_16_choice);
  rot_akku.connect(
    ir
      .eq(m.lit(7, 8))
      .or(ir.eq(m.lit(0x17, 8)))
      .asUInt()
      .or(ir.eq(m.lit(0xf, 8)))
      .asUInt()
      .or(ir.eq(m.lit(0x1f, 8)))
      .asUInt()
  );
  ld_sp_hl.connect(ir.eq(m.lit(0xf9, 8)));
  rst_p.connect(is_rst_asUInt);
  rst_addr.connect(m.lit(0, 2).cat(ir.bits(5, 3)).cat(m.lit(0, 3)));
  push_op.connect(is_push_asUInt);
  pop_op.connect(is_pop);
  reti_op.connect(ir.eq(m.lit(0xd9, 8)));
  cpl_op.connect(ir.eq(m.lit(0x2f, 8)));
  ccf_op.connect(ir.eq(m.lit(0x3f, 8)));
  scf_op.connect(ir.eq(m.lit(0x37, 8)));
  daa_op.connect(ir.eq(m.lit(0x27, 8)));
  cb_rot_op.connect(m.lit(0, 1));
  cb_set_op.connect(m.lit(0, 1));
  cb_res_op.connect(m.lit(0, 1));
  const cb_src_choice = cb_ir
    .bits(2, 0)
    .eq(m.lit(5, 3))
    .mux(
      l_reg,
      cb_ir
        .bits(2, 0)
        .eq(m.lit(6, 3))
        .mux(di_reg_choice, cb_ir.bits(2, 0).eq(m.lit(7, 3)).mux(acc, acc))
    );
  const cb_src_choice_2 = cb_ir
    .bits(2, 0)
    .eq(m.lit(2, 3))
    .mux(
      d_reg,
      cb_ir
        .bits(2, 0)
        .eq(m.lit(3, 3))
        .mux(e_reg, cb_ir.bits(2, 0).eq(m.lit(4, 3)).mux(h_reg, cb_src_choice))
    );
  const cb_src_choice_3 = cb_ir
    .bits(2, 0)
    .eq(m.lit(0, 3))
    .mux(b_reg, cb_ir.bits(2, 0).eq(m.lit(1, 3)).mux(c_reg, cb_src_choice_2));
  const cb_result_choice = cb_ir
    .bits(5, 3)
    .eq(m.lit(6, 3))
    .mux(
      cb_src_choice_3.bits(3, 0).cat(cb_src_choice_3.bits(7, 4)),
      m.lit(0, 1).cat(cb_src_choice_3.bits(7, 1))
    );
  const cb_result_choice_2 = cb_ir
    .bits(5, 3)
    .eq(m.lit(4, 3))
    .mux(
      cb_src_choice_3.bits(6, 0).cat(m.lit(0, 1)),
      cb_ir
        .bits(5, 3)
        .eq(m.lit(5, 3))
        .mux(cb_src_choice_3.bits(7).asUInt().cat(cb_src_choice_3.bits(7, 1)), cb_result_choice)
    );
  const cb_result_choice_3 = cb_ir
    .bits(5, 3)
    .eq(m.lit(2, 3))
    .mux(
      cb_src_choice_3.bits(6, 0).cat(f_reg.bits(4).asUInt()),
      cb_ir
        .bits(5, 3)
        .eq(m.lit(3, 3))
        .mux(f_reg.bits(4).asUInt().cat(cb_src_choice_3.bits(7, 1)), cb_result_choice_2)
    );
  const cb_rot_result_val = cb_ir
    .bits(5, 3)
    .eq(m.lit(0, 3))
    .mux(
      cb_src_choice_3.bits(6, 0).cat(cb_src_choice_3.bits(7).asUInt()),
      cb_ir
        .bits(5, 3)
        .eq(m.lit(1, 3))
        .mux(cb_src_choice_3.bits(0).asUInt().cat(cb_src_choice_3.bits(7, 1)), cb_result_choice_3)
    );
  const bit_mask_choice = cb_ir
    .bits(5, 3)
    .eq(m.lit(5, 3))
    .mux(
      m.lit(0x20, 8),
      cb_ir
        .bits(5, 3)
        .eq(m.lit(6, 3))
        .mux(m.lit(0x40, 8), cb_ir.bits(5, 3).eq(m.lit(7, 3)).mux(m.lit(0x80, 8), m.lit(1, 8)))
    );
  const bit_mask_choice_2 = cb_ir
    .bits(5, 3)
    .eq(m.lit(2, 3))
    .mux(
      m.lit(4, 8),
      cb_ir
        .bits(5, 3)
        .eq(m.lit(3, 3))
        .mux(m.lit(8, 8), cb_ir.bits(5, 3).eq(m.lit(4, 3)).mux(m.lit(0x10, 8), bit_mask_choice))
    );
  const bit_mask_choice_3 = cb_ir
    .bits(5, 3)
    .eq(m.lit(0, 3))
    .mux(m.lit(1, 8), cb_ir.bits(5, 3).eq(m.lit(1, 3)).mux(m.lit(2, 8), bit_mask_choice_2));
  const cb_result_choice_4 = cb_ir
    .bits(7, 6)
    .eq(m.lit(2, 2))
    .mux(
      cb_src_choice_3.and(bit_mask_choice_3.not()),
      cb_ir.bits(7, 6).eq(m.lit(3, 2)).mux(cb_src_choice_3.or(bit_mask_choice_3), cb_src_choice_3)
    );
  const cb_result_choice_5 = cb_ir.bits(7, 6).eq(m.lit(0, 2)).mux(cb_rot_result_val, cb_result_choice_4);
  cb_result.connect(cb_result_choice_5);
  is_6_cycles.connect(is_6_cycles_asUInt);
  is_5_cycles.connect(is_5_cycles_asUInt);
  is_push.connect(is_push_asUInt);
  is_rst.connect(is_rst_asUInt);
  is_4_cycles.connect(is_4_cycles_match_2);
  is_3_cycles.connect(is_3_cycles_asUInt_4);
  is_ld_r_hl.connect(is_ld_r_hl_asUInt);
  is_ld_hl_r.connect(is_ld_hl_r_asUInt);
  is_ld_r_n.connect(is_ld_r_n_asUInt);
  is_alu_imm.connect(is_alu_imm_asUInt);

  // 2-cycle instructions including CB prefix with register operands
  is_2_cycles.connect(is_2_cycles_match_6);
  m_cycles.connect(m_cycles_choice_2);
  is_ld_rr.connect(is_ld_rr_enabled.asUInt());
  is_inc_r.connect(is_inc_r_asUInt);
  is_dec_r.connect(is_dec_r_asUInt);
  const inc_pc_enabled = m_cycle
    .eq(m.lit(1, 3))
    .and(halt_ff.not())
    .asUInt()
    .and(locked.not())
    .asUInt()
    .and(halt_bug.not())
    .asUInt()
    .and(ir.eq(m.lit(0xe9, 8)).not());
  const inc_pc_asUInt = inc_pc_enabled
    .asUInt()
    .or(ir.eq(m.lit(0x10, 8)).and(m_cycle.eq(m.lit(2, 3))))
    .asUInt()
    .or(is_ld_r_n_asUInt.and(m_cycle.eq(m.lit(2, 3))))
    .asUInt();
  const inc_pc_match = inc_pc_asUInt
    .or(
      ir
        .eq(m.lit(0x36, 8))
        .and(m_cycle.eq(m.lit(2, 3)))
        .asUInt()
    )
    .asUInt()
    .or(
      ir
        .eq(m.lit(0xe0, 8))
        .and(m_cycle.eq(m.lit(2, 3)))
        .asUInt()
    );
  const inc_pc_match_2 = inc_pc_match
    .asUInt()
    .or(
      ir
        .eq(m.lit(0xf0, 8))
        .and(m_cycle.eq(m.lit(2, 3)))
        .asUInt()
    )
    .asUInt()
    .or(
      ir
        .bits(3, 0)
        .eq(m.lit(1, 4))
        .and(ir.bits(7, 6).eq(m.lit(0, 2)))
        .asUInt()
        .and(m_cycle.geq(m.lit(2, 3)))
        .asUInt()
    );
  const inc_pc_match_3 = inc_pc_match_2
    .asUInt()
    .or(
      absolute_jp
        .and(
          m_cycle
            .eq(m.lit(2, 3))
            .or(m_cycle.eq(m.lit(3, 3)))
            .asUInt()
        )
        .asUInt()
    )
    .asUInt()
    .or(
      call_operand
        .and(
          m_cycle
            .eq(m.lit(2, 3))
            .or(m_cycle.eq(m.lit(3, 3)))
            .asUInt()
        )
        .asUInt()
    );
  const inc_pc_match_4 = inc_pc_match_3.asUInt().or(
    ir
      .eq(m.lit(0xea, 8))
      .or(ir.eq(m.lit(0xfa, 8)))
      .asUInt()
      .and(
        m_cycle
          .eq(m.lit(2, 3))
          .or(m_cycle.eq(m.lit(3, 3)))
          .asUInt()
      )
      .asUInt()
  );
  const inc_pc_match_5 = inc_pc_match_4
    .asUInt()
    .or(
      ir
        .eq(m.lit(0x18, 8))
        .and(m_cycle.eq(m.lit(2, 3)))
        .asUInt()
    )
    .asUInt()
    .or(is_cond_jr_asUInt.and(m_cycle.eq(m.lit(2, 3))));
  const inc_pc_match_6 = inc_pc_match_5
    .asUInt()
    .or(
      ir
        .eq(m.lit(0xcb, 8))
        .and(m_cycle.eq(m.lit(2, 3)))
        .asUInt()
    )
    .asUInt()
    .or(is_alu_imm_2.and(m_cycle.eq(m.lit(2, 3))).asUInt());
  const inc_pc_match_7 = inc_pc_match_6
    .asUInt()
    .or(
      ir
        .eq(m.lit(8, 8))
        .and(
          m_cycle
            .eq(m.lit(2, 3))
            .or(m_cycle.eq(m.lit(3, 3)))
            .asUInt()
        )
        .asUInt()
    )
    .asUInt()
    .or(
      ir
        .eq(m.lit(0xf8, 8))
        .and(m_cycle.eq(m.lit(2, 3)))
        .asUInt()
    );
  inc_pc.connect(
    int_cycle.not().and(
      inc_pc_match_7
        .asUInt()
        .or(
          ir
            .eq(m.lit(0xe8, 8))
            .and(m_cycle.eq(m.lit(2, 3)))
            .asUInt()
        )
        .asUInt()
    )
  );
  const alu_result_choice = alu_op_choice_3
    .eq(m.lit(5, 4))
    .mux(
      bus_a.xor(bus_b),
      alu_op_choice_3
        .eq(m.lit(6, 4))
        .mux(bus_a.or(bus_b), alu_op_choice_3.eq(m.lit(7, 4)).mux(bus_a.subWrap(bus_b).bits(7, 0), bus_a))
    );
  const alu_result_choice_2 = alu_op_choice_3
    .eq(m.lit(3, 4))
    .mux(
      bus_a.subWrap(bus_b).subWrap(f_reg.bits(4)).bits(7, 0),
      alu_op_choice_3.eq(m.lit(4, 4)).mux(bus_a.and(bus_b), alu_result_choice)
    );
  const alu_result_choice_3 = alu_op_choice_3
    .eq(m.lit(1, 4))
    .mux(
      bus_a.add(bus_b).add(f_reg.bits(4)).bits(7, 0),
      alu_op_choice_3.eq(m.lit(2, 4)).mux(bus_a.subWrap(bus_b).bits(7, 0), alu_result_choice_2)
    );
  const alu_result_choice_4 = alu_op_choice_3
    .eq(m.lit(0, 4))
    .mux(bus_a.add(bus_b).bits(7, 0), alu_result_choice_3);

  // Result computation
  alu_result.connect(alu_result_choice_4);
  const n_bit = alu_op_choice_3
    .eq(m.lit(2, 4))
    .or(alu_op_choice_3.eq(m.lit(3, 4)))
    .asUInt()
    .or(alu_op_choice_3.eq(m.lit(7, 4)))
    .asUInt()
    .mux(m.lit(0x40, 8), m.lit(0, 8));
  const add_op = alu_op_choice_3
    .eq(m.lit(0, 4))
    .or(alu_op_choice_3.eq(m.lit(1, 4)))
    .asUInt();
  const sub_op = alu_op_choice_3
    .eq(m.lit(2, 4))
    .or(alu_op_choice_3.eq(m.lit(3, 4)))
    .asUInt()
    .or(alu_op_choice_3.eq(m.lit(7, 4)))
    .asUInt();
  const h_bit = add_op
    .or(sub_op)
    .asUInt()
    .and(bus_a.xor(bus_b).xor(alu_result_choice_4).bits(4))
    .asUInt()
    .or(alu_op_choice_3.eq(m.lit(4, 4)))
    .asUInt()
    .mux(m.lit(0x20, 8), m.lit(0, 8));
  const rhs = m
    .lit(0, 1)
    .cat(bus_b)
    .add(
      alu_op_choice_3
        .eq(m.lit(1, 4))
        .or(alu_op_choice_3.eq(m.lit(3, 4)))
        .asUInt()
        .and(f_reg.bits(4))
        .asUInt()
    );
  const c_bit = is_inc_r_asUInt.or(is_dec_r_asUInt).mux(
    f_reg.and(m.lit(0x10, 8)),
    add_op
      .and(bus_a.add(rhs).bits(8))
      .asUInt()
      .or(sub_op.and(rhs.gt(bus_a)).asUInt())
      .asUInt()
      .mux(m.lit(0x10, 8), m.lit(0, 8))
  );
  alu_flags.connect(
    alu_result_choice_4.eq(m.lit(0, 8)).mux(m.lit(0x80, 8), m.lit(0, 8)).or(n_bit).or(h_bit).or(c_bit)
  );
  const bus_a_choice = set_bus_a_to_choice_2
    .eq(m.lit(5, 4))
    .mux(
      l_reg,
      set_bus_a_to_choice_2
        .eq(m.lit(6, 4))
        .mux(di_reg_choice, set_bus_a_to_choice_2.eq(m.lit(7, 4)).mux(acc, acc))
    );
  const bus_a_choice_2 = set_bus_a_to_choice_2
    .eq(m.lit(2, 4))
    .mux(
      d_reg,
      set_bus_a_to_choice_2
        .eq(m.lit(3, 4))
        .mux(e_reg, set_bus_a_to_choice_2.eq(m.lit(4, 4)).mux(h_reg, bus_a_choice))
    );

  // Bus A mux (ALU operand A)
  bus_a.connect(
    set_bus_a_to_choice_2
      .eq(m.lit(0, 4))
      .mux(b_reg, set_bus_a_to_choice_2.eq(m.lit(1, 4)).mux(c_reg, bus_a_choice_2))
  );
  const bus_b_choice = set_bus_b_to_choice_3
    .eq(m.lit(9, 4))
    .mux(
      sp.bits(15, 8),
      set_bus_b_to_choice_3
        .eq(m.lit(0xa, 4))
        .mux(m.lit(1, 8), set_bus_b_to_choice_3.eq(m.lit(0xb, 4)).mux(f_reg, acc))
    );
  const bus_b_choice_2 = set_bus_b_to_choice_3
    .eq(m.lit(6, 4))
    .mux(
      di_reg_choice,
      set_bus_b_to_choice_3
        .eq(m.lit(7, 4))
        .mux(acc, set_bus_b_to_choice_3.eq(m.lit(8, 4)).mux(sp.bits(7, 0), bus_b_choice))
    );
  const bus_b_choice_3 = set_bus_b_to_choice_3
    .eq(m.lit(3, 4))
    .mux(
      e_reg,
      set_bus_b_to_choice_3
        .eq(m.lit(4, 4))
        .mux(h_reg, set_bus_b_to_choice_3.eq(m.lit(5, 4)).mux(l_reg, bus_b_choice_2))
    );
  const bus_b_choice_4 = set_bus_b_to_choice_3
    .eq(m.lit(0, 4))
    .mux(
      b_reg,
      set_bus_b_to_choice_3
        .eq(m.lit(1, 4))
        .mux(c_reg, set_bus_b_to_choice_3.eq(m.lit(2, 4)).mux(d_reg, bus_b_choice_3))
    );
  bus_b.connect(bus_b_choice_4);

  // The board either suspends the CPU clock or consumes a prepared CGB speed switch when the second byte of STOP retires.
  stop_out.connect(
    ir
      .eq(m.lit(0x10, 8))
      .and(m_cycle.eq(m.lit(2, 3)))
      .and(t_state.eq(m.lit(4, 3)))
  );

  // Bus acknowledge (always ready in this implementation)
  busak_n.connect(m.lit(1, 1));

  // Refresh (not used in GB, always high)
  rfsh_n.connect(m.lit(1, 1));

  // Halt output
  halt_n.connect(halt_ff.not());

  // I/O request (always inactive for now) I/O request for interrupt acknowledge (active low with M1 during int cycle M4/M5) This tells the GB to put the interrupt vector on the data bus
  iorq_n.connect(
    int_cycle
      .and(
        m_cycle
          .eq(m.lit(4, 3))
          .or(m_cycle.eq(m.lit(5, 3)))
          .asUInt()
      )
      .mux(m.lit(0, 1), m.lit(1, 1))
  );
  const is_int_m2 = int_cycle.and(m_cycle.eq(m.lit(2, 3)));
  const is_int_m3 = int_cycle.and(m_cycle.eq(m.lit(3, 3)));
  const is_rst_m3 = is_rst_asUInt.and(m_cycle.eq(m.lit(3, 3)));
  const is_rst_m4 = is_rst_asUInt.and(m_cycle.eq(m.lit(4, 3)));
  const is_push_m3 = is_push_asUInt.and(m_cycle.eq(m.lit(3, 3)));
  const is_push_m4 = is_push_asUInt.and(m_cycle.eq(m.lit(4, 3)));
  const is_ld_nn_sp_m4 = ir
    .eq(m.lit(8, 8))
    .and(m_cycle.eq(m.lit(4, 3)))
    .asUInt();
  const is_ld_nn_sp_m5 = ir
    .eq(m.lit(8, 8))
    .and(m_cycle.eq(m.lit(5, 3)))
    .asUInt();
  const addr_bus_choice = set_addr_to_choice_8
    .eq(m.lit(6, 3))
    .mux(
      m.lit(0xff, 8).cat(wz.bits(7, 0)),
      set_addr_to_choice_8.eq(m.lit(7, 3)).mux(m.lit(0xff, 8).cat(c_reg), pc)
    );
  const addr_bus_choice_2 = set_addr_to_choice_8
    .eq(m.lit(3, 3))
    .mux(
      d_reg.cat(e_reg),
      set_addr_to_choice_8
        .eq(m.lit(4, 3))
        .mux(b_reg.cat(c_reg), set_addr_to_choice_8.eq(m.lit(5, 3)).mux(wz, addr_bus_choice))
    );
  const addr_bus_choice_3 = set_addr_to_choice_8
    .eq(m.lit(0, 3))
    .mux(
      pc,
      set_addr_to_choice_8
        .eq(m.lit(1, 3))
        .mux(sp, set_addr_to_choice_8.eq(m.lit(2, 3)).mux(h_reg.cat(l_reg), addr_bus_choice_2))
    );
  const addr_bus_choice_4 = is_pop
    .and(m_cycle.eq(m.lit(3, 3)))
    .mux(
      sp.add(m.lit(1, 16)),
      is_ld_nn_sp_m4.mux(wz, is_ld_nn_sp_m5.mux(wz.add(m.lit(1, 16)), addr_bus_choice_3))
    );
  const addr_bus_choice_5 = is_push_m3.mux(
    sp.subWrap(m.lit(1, 16)),
    is_push_m4.mux(sp.subWrap(m.lit(2, 16)), is_pop.and(m_cycle.eq(m.lit(2, 3))).mux(sp, addr_bus_choice_4))
  );
  const addr_bus_choice_6 = call_high.mux(
    sp.subWrap(m.lit(1, 16)),
    call_low.mux(
      sp.subWrap(m.lit(2, 16)),
      ret_low.mux(sp, ret_high.mux(sp.add(m.lit(1, 16)), addr_bus_choice_5))
    )
  );
  const addr_bus_choice_7 = ir
    .eq(m.lit(0xe0, 8))
    .and(m_cycle.eq(m.lit(3, 3)))
    .asUInt()
    .or(
      ir
        .eq(m.lit(0xf0, 8))
        .and(m_cycle.eq(m.lit(3, 3)))
        .asUInt()
    )
    .asUInt()
    .mux(
      m.lit(0xff, 8).cat(wz.bits(7, 0)),
      is_rst_m3.mux(sp.subWrap(m.lit(1, 16)), is_rst_m4.mux(sp.subWrap(m.lit(2, 16)), addr_bus_choice_6))
    );
  const addr_bus_choice_8 = int_cycle
    .and(m_cycle.eq(m.lit(1, 3)))
    .mux(
      pc,
      is_int_m2.mux(
        sp.subWrap(m.lit(1, 16)),
        is_int_m3.mux(sp.subWrap(m.lit(2, 16)), m_cycle.eq(m.lit(1, 3)).mux(pc, addr_bus_choice_7))
      )
    );
  addr_bus.connect(addr_bus_choice_8);
  const data_out_choice = ir
    .eq(m.lit(0x34, 8))
    .or(ir.eq(m.lit(0x35, 8)))
    .asUInt()
    .and(m_cycle.eq(m.lit(3, 3)))
    .asUInt()
    .mux(
      incdec_result,
      is_ld_nn_sp_m4.mux(
        sp.bits(7, 0),
        is_ld_nn_sp_m5.mux(sp.bits(15, 8), cb_memory_write.mux(cb_memory_data, acc))
      )
    );
  const data_out_choice_2 = is_push_m4.mux(
    ir
      .bits(5, 4)
      .eq(m.lit(0, 2))
      .mux(
        c_reg,
        ir
          .bits(5, 4)
          .eq(m.lit(1, 2))
          .mux(e_reg, ir.bits(5, 4).eq(m.lit(2, 2)).mux(l_reg, f_reg))
      ),
    is_ld_hl_r_asUInt.mux(
      bus_b_choice_4,
      ir
        .eq(m.lit(0x36, 8))
        .and(m_cycle.eq(m.lit(3, 3)))
        .asUInt()
        .mux(wz.bits(7, 0), data_out_choice)
    )
  );
  const data_out_choice_3 = is_push_m3.mux(
    ir
      .bits(5, 4)
      .eq(m.lit(0, 2))
      .mux(
        b_reg,
        ir
          .bits(5, 4)
          .eq(m.lit(1, 2))
          .mux(d_reg, ir.bits(5, 4).eq(m.lit(2, 2)).mux(h_reg, acc))
      ),
    data_out_choice_2
  );
  const data_out_choice_4 = is_rst_m3.mux(
    pc.bits(15, 8),
    is_rst_m4.mux(pc.bits(7, 0), call_high.mux(pc.bits(15, 8), call_low.mux(pc.bits(7, 0), data_out_choice_3)))
  );
  data_out.connect(is_int_m2.mux(pc.bits(15, 8), is_int_m3.mux(pc.bits(7, 0), data_out_choice_4)));

  // Get the source register value for CB operations
  cb_src.connect(cb_src_choice_3);

  // Compute the bit mask based on bit number
  bit_mask.connect(bit_mask_choice_3);
  const cb_bit_flags_part = cb_src_choice_3
    .and(bit_mask_choice_3)
    .eq(m.lit(0, 8))
    .asUInt()
    .cat(m.lit(0, 1))
    .cat(m.lit(1, 1))
    .cat(f_reg.bits(4).asUInt())
    .cat(m.lit(0, 4));
  cb_bit_flags.connect(cb_bit_flags_part);
  const cb_rot_flags_choice = cb_ir
    .bits(5, 3)
    .eq(m.lit(4, 3))
    .mux(
      cb_src_choice_3.bits(7),
      cb_ir
        .bits(5, 3)
        .eq(m.lit(5, 3))
        .mux(
          cb_src_choice_3.bits(0),
          cb_ir.bits(5, 3).eq(m.lit(6, 3)).mux(m.lit(0, 1), cb_src_choice_3.bits(0))
        )
    );
  const cb_rot_flags_choice_2 = cb_ir
    .bits(5, 3)
    .eq(m.lit(2, 3))
    .mux(
      cb_src_choice_3.bits(7),
      cb_ir.bits(5, 3).eq(m.lit(3, 3)).mux(cb_src_choice_3.bits(0), cb_rot_flags_choice)
    );
  const cb_rot_carry_val = cb_ir
    .bits(5, 3)
    .eq(m.lit(0, 3))
    .mux(
      cb_src_choice_3.bits(7),
      cb_ir.bits(5, 3).eq(m.lit(1, 3)).mux(cb_src_choice_3.bits(0), cb_rot_flags_choice_2)
    );
  cb_rot_flags.connect(
    cb_result_choice_5
      .eq(m.lit(0, 8))
      .asUInt()
      .cat(m.lit(0, 1))
      .cat(m.lit(0, 1))
      .cat(cb_rot_carry_val)
      .cat(m.lit(0, 4))
  );
  t_state.connect(t_state_reg);
  m_cycle.connect(m_cycle_reg);
  m1_n.connect(m1_n_reg);
  mreq_n.connect(mreq_n_reg);
  rd_n.connect(rd_n_reg);
  wr_n.connect(wr_n_reg);
  di_hold.connect(di_hold_reg);
  ir.connect(ir_reg);
  pc.connect(pc_reg);
  wz.connect(wz_reg);
  cb_memory_data.connect(cb_memory_data_reg);
  incdec_result.connect(incdec_result_reg);
  f_reg.connect(f_reg_reg);
  b_reg.connect(b_reg_reg);
  c_reg.connect(c_reg_reg);
  d_reg.connect(d_reg_reg);
  e_reg.connect(e_reg_reg);
  h_reg.connect(h_reg_reg);
  l_reg.connect(l_reg_reg);
  sp.connect(sp_reg);
  cb_prefix.connect(cb_prefix_reg);
  cb_ir.connect(cb_ir_reg);
  int_cycle.connect(int_cycle_reg);
  int_e_ff1.connect(int_e_ff1_reg);
  int_e_ff2.connect(int_e_ff2_reg);
  halt_ff.connect(halt_ff_reg);
  halt_bug.connect(halt_bug_reg);
  locked.connect(locked_reg);
  acc.connect(acc_reg);
});
