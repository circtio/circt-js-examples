// SM83_MCode from circt-rb-examples, gameboy/hdl/cpu/mcode.rb.

import { defineModule } from '@circt/circt';

export const SM83MCode = defineModule('game_boy_sm83_m_code', (m) => {
  m.input('clk', 1);
  const ir = m.input('ir', 8);
  const i_set = m.input('i_set', 2);
  const m_cycle = m.input('m_cycle', 3);
  m.input('flags', 8);
  m.input('nmi_cycle', 1);
  m.input('int_cycle', 1);
  m.input('xy_state', 2);
  const m_cycles = m.output('m_cycles', 3);
  const t_states = m.output('t_states', 3);
  const prefix = m.output('prefix', 2);
  const inc_pc = m.output('inc_pc', 1);
  const inc_wz = m.output('inc_wz', 1);
  const inc_dec_16 = m.output('inc_dec_16', 4);
  const read_to_acc = m.output('read_to_acc', 1);
  const read_to_reg = m.output('read_to_reg', 1);
  const set_bus_b_to = m.output('set_bus_b_to', 4);
  const set_bus_a_to = m.output('set_bus_a_to', 4);
  const alu_op = m.output('alu_op', 4);
  const save_alu = m.output('save_alu', 1);
  const rot_akku = m.output('rot_akku', 1);
  const preserve_c = m.output('preserve_c', 1);
  const arith16 = m.output('arith16', 1);
  const set_addr_to = m.output('set_addr_to', 3);
  const iorq = m.output('iorq', 1);
  const jump = m.output('jump', 1);
  const jump_e = m.output('jump_e', 1);
  const jump_xy = m.output('jump_xy', 1);
  const call_out = m.output('call_out', 1);
  const rst_p = m.output('rst_p', 1);
  const ldz = m.output('ldz', 1);
  const ldw = m.output('ldw', 1);
  const ldsphl = m.output('ldsphl', 1);
  const ldhlsp = m.output('ldhlsp', 1);
  const addsp_dd = m.output('addsp_dd', 1);
  const special_ld = m.output('special_ld', 3);
  const exchange_dh = m.output('exchange_dh', 1);
  const exchange_rp = m.output('exchange_rp', 1);
  const exchange_af = m.output('exchange_af', 1);
  const exchange_rs = m.output('exchange_rs', 1);
  const i_djnz = m.output('i_djnz', 1);
  const i_cpl = m.output('i_cpl', 1);
  const i_ccf = m.output('i_ccf', 1);
  const i_scf = m.output('i_scf', 1);
  const i_retn = m.output('i_retn', 1);
  const i_bt = m.output('i_bt', 1);
  const i_bc = m.output('i_bc', 1);
  const i_btr = m.output('i_btr', 1);
  const i_rld = m.output('i_rld', 1);
  const i_rrd = m.output('i_rrd', 1);
  const i_inrc = m.output('i_inrc', 1);
  const set_di = m.output('set_di', 1);
  const set_ei = m.output('set_ei', 1);
  const i_mode = m.output('i_mode', 2);
  const halt_sig = m.output('halt_sig', 1);
  const no_read = m.output('no_read', 1);
  const write_sig = m.output('write_sig', 1);

  // Default values
  m_cycles.connect(m.lit(1, 3));

  // Basic instruction timing (simplified) Most instructions are 1-4 machine cycles Each machine cycle is 4 T-states on GB (not the 3-6 of Z80)
  t_states.connect(m.lit(4, 3));

  // CB prefix detection
  prefix.connect(ir.eq(m.lit(0xcb, 8)).mux(m.lit(1, 2), m.lit(0, 2)));

  // Increment pc for most instructions during fetch
  inc_pc.connect(m_cycle.eq(m.lit(1, 3)));
  inc_wz.connect(m.lit(0, 1));
  inc_dec_16.connect(m.lit(0, 4));
  read_to_acc.connect(m.lit(0, 1));
  read_to_reg.connect(m.lit(0, 1));
  set_bus_b_to.connect(m.lit(0, 4));
  set_bus_a_to.connect(m.lit(0, 4));
  alu_op.connect(m.lit(0, 4));
  save_alu.connect(m.lit(0, 1));
  rot_akku.connect(m.lit(0, 1));
  preserve_c.connect(m.lit(0, 1));
  arith16.connect(m.lit(0, 1));
  set_addr_to.connect(m.lit(0, 3));
  iorq.connect(m.lit(0, 1));
  jump.connect(m.lit(0, 1));
  jump_e.connect(m.lit(0, 1));
  jump_xy.connect(m.lit(0, 1));
  call_out.connect(m.lit(0, 1));
  rst_p.connect(m.lit(0, 1));
  ldz.connect(m.lit(0, 1));
  ldw.connect(m.lit(0, 1));

  // LD sp,hl (0xF9)
  ldsphl.connect(
    ir
      .eq(m.lit(0xf9, 8))
      .and(i_set.eq(m.lit(0, 2)))
      .asUInt()
  );

  // LD hl,sp+n (0xF8)
  ldhlsp.connect(
    ir
      .eq(m.lit(0xf8, 8))
      .and(i_set.eq(m.lit(0, 2)))
      .asUInt()
  );

  // ADD sp,dd (0xE8)
  addsp_dd.connect(
    ir
      .eq(m.lit(0xe8, 8))
      .and(i_set.eq(m.lit(0, 2)))
      .asUInt()
  );
  special_ld.connect(m.lit(0, 3));
  exchange_dh.connect(m.lit(0, 1));
  exchange_rp.connect(m.lit(0, 1));
  exchange_af.connect(m.lit(0, 1));
  exchange_rs.connect(m.lit(0, 1));

  // stop_out instruction (0x10) - shows as i_djnz in T80
  i_djnz.connect(
    ir
      .eq(m.lit(0x10, 8))
      .and(i_set.eq(m.lit(0, 2)))
      .asUInt()
  );

  // CPL instruction (0x2F)
  i_cpl.connect(
    ir
      .eq(m.lit(0x2f, 8))
      .and(i_set.eq(m.lit(0, 2)))
      .asUInt()
  );

  // CCF instruction (0x3F)
  i_ccf.connect(
    ir
      .eq(m.lit(0x3f, 8))
      .and(i_set.eq(m.lit(0, 2)))
      .asUInt()
  );

  // SCF instruction (0x37)
  i_scf.connect(
    ir
      .eq(m.lit(0x37, 8))
      .and(i_set.eq(m.lit(0, 2)))
      .asUInt()
  );
  i_retn.connect(
    ir
      .eq(m.lit(0xd9, 8))
      .and(i_set.eq(m.lit(0, 2)))
      .asUInt()
  );
  i_bt.connect(m.lit(0, 1));
  i_bc.connect(m.lit(0, 1));
  i_btr.connect(m.lit(0, 1));
  i_rld.connect(m.lit(0, 1));
  i_rrd.connect(m.lit(0, 1));
  i_inrc.connect(m.lit(0, 1));

  // data_in instruction (0xF3)
  set_di.connect(
    ir
      .eq(m.lit(0xf3, 8))
      .and(i_set.eq(m.lit(0, 2)))
      .asUInt()
  );

  // EI instruction (0xFB)
  set_ei.connect(
    ir
      .eq(m.lit(0xfb, 8))
      .and(i_set.eq(m.lit(0, 2)))
      .asUInt()
  );
  i_mode.connect(m.lit(0, 2));

  // HALT instruction (0x76)
  halt_sig.connect(
    ir
      .eq(m.lit(0x76, 8))
      .and(i_set.eq(m.lit(0, 2)))
      .asUInt()
  );

  // Read/write_sig control based on instruction type
  no_read.connect(m.lit(0, 1));
  write_sig.connect(m.lit(0, 1));
});
