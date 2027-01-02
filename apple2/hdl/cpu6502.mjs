// CPU6502 from circt-rb-examples, apple2/hdl/cpu6502.rb.

import { defineModule } from '@circt/circt';

// prettier-ignore
const opcode_rom_image = [
  0x40201c480, 0x14080042511, 0x00, 0x00, 0x1400, 0x14080001511, 0x2880401710, 0x00, 0x400008000, 0x14080000511, 0x2804000311, 0x00, 0xc00, 0x14080000d11, 0x2880400f10, 0x00,
  0x20400, 0x14080082511, 0x00, 0x00, 0x41400, 0x14080041511, 0x2880441710, 0x00, 0x1200000200, 0x14080080d11, 0x00, 0x00, 0x40c00, 0x14080040d11, 0x2880440f10, 0x00,
  0x14400, 0x10080042511, 0x00, 0x00, 0x11480001530, 0x10080001511, 0x2c80401710, 0x00, 0x10801083f0, 0x10080000511, 0x2c04000311, 0x00, 0x11480000d30, 0x10080000d11, 0x2c80400f10, 0x00,
  0x20400, 0x10080082511, 0x00, 0x00, 0x41400, 0x10080041511, 0x2c80441710, 0x00, 0x1000000200, 0x10080080d11, 0x00, 0x00, 0x40c00, 0x10080040d11, 0x2c80440f10, 0x00,
  0x108111c3f0, 0x18080042511, 0x00, 0x00, 0x1400, 0x18080001511, 0x2080401710, 0x00, 0x4008000, 0x18080000511, 0x2004000311, 0x00, 0x10400, 0x18080000d11, 0x2080400f10, 0x00,
  0x20400, 0x18080082511, 0x00, 0x00, 0x41400, 0x18080041511, 0x2080441710, 0x00, 0x200000080, 0x18080080d11, 0x00, 0x00, 0x40c00, 0x18080040d11, 0x2080440f10, 0x00,
  0x914000, 0x8080042731, 0x00, 0x00, 0x1400, 0x8080001731, 0x2480401710, 0x00, 0x80108111, 0x8080000731, 0x2404000311, 0x00, 0x10c00, 0x8080000f31, 0x2480400f10, 0x00,
  0x20400, 0x8080082731, 0x00, 0x00, 0x41400, 0x8080041731, 0x2480441710, 0x00, 0x80, 0x8080080f31, 0x00, 0x00, 0x40c00, 0x8080040f31, 0x2480440f10, 0x00,
  0x400, 0x4242400, 0x400, 0x00, 0x20201400, 0x4201400, 0x10201400, 0x00, 0xc20000114, 0x400, 0x10000111, 0x00, 0x20200c00, 0x4200c00, 0x10200c00, 0x00,
  0x20400, 0x4282400, 0x00, 0x00, 0x20241400, 0x4241400, 0x10281400, 0x00, 0x20000111, 0x4280c00, 0x10000008, 0x00, 0x00, 0x4240c00, 0x00, 0x00,
  0x80000514, 0x80042511, 0x80000512, 0x00, 0x80001514, 0x80001511, 0x80001512, 0x00, 0x4000114, 0x80000511, 0x4000112, 0x00, 0x80000d14, 0x80000d11, 0x80000d12, 0x00,
  0x20400, 0x80082511, 0x00, 0x00, 0x80041514, 0x80041511, 0x80081512, 0x00, 0x1200000020, 0x80080d11, 0x40000112, 0x00, 0x80040d14, 0x80040d11, 0x80080d12, 0x00,
  0x84080000710, 0x24080042710, 0x400, 0x00, 0x84080001710, 0x24080001710, 0xc80401510, 0x00, 0x820000114, 0x24080000710, 0xc10000112, 0x00, 0x84080000f10, 0x24080000f10, 0xc80400d10, 0x00,
  0x20400, 0x24080082710, 0x00, 0x00, 0x41400, 0x24080041710, 0xc80441510, 0x00, 0x200000040, 0x24080080f10, 0x00, 0x00, 0x40c00, 0x24080040f10, 0xc80440d10, 0x00,
  0x44080000710, 0xc080042731, 0x400, 0x00, 0x44080001710, 0xc080001731, 0x880401510, 0x00, 0x810000112, 0xc080000731, 0x00, 0xc080000731, 0x44080000f10, 0xc080000f31, 0x880400d10, 0x00,
  0x20400, 0xc080082731, 0x00, 0x00, 0x41400, 0xc080041731, 0x880441510, 0x00, 0x40, 0xc080080f31, 0x00, 0x00, 0x40c00, 0xc080040f31, 0x880440d10, 0x00,
];

export const CPU6502 = defineModule('apple2_cpu6502', (m) => {
  const clk = m.input('clk', 1);
  const enable = m.input('enable', 1);
  const reset = m.input('reset', 1);
  const nmi_n = m.input('nmi_n', 1);
  const irq_n = m.input('irq_n', 1);
  const so_n = m.input('so_n', 1);
  const di = m.input('di', 8);
  const do_out = m.output('do_out', 8);
  const addr = m.output('addr', 16);
  const we = m.output('we', 1);
  const debug_opcode = m.output('debug_opcode', 8);
  const debug_pc = m.output('debug_pc', 16);
  const debug_a = m.output('debug_a', 8);
  const debug_x = m.output('debug_x', 8);
  const debug_y = m.output('debug_y', 8);
  const debug_s = m.output('debug_s', 8);
  const debug_p = m.output('debug_p', 8);
  const debug_second_byte = m.output('debug_second_byte', 1);
  const debug_cycle2 = m.output('debug_cycle2', 1);
  const debug_addr_c2 = m.output('debug_addr_c2', 16);
  const debug_opc_info = m.output('debug_opc_info', 48);

  // Internal state registers
  const cpu_state = m.wire('cpu_state', 5);
  const next_state = m.wire('next_state', 5);
  const opcode = m.wire('opcode', 8);
  const opc_info = m.wire('opc_info', 48);
  const t_reg = m.wire('t_reg', 8);
  const pc_reg = m.wire('pc_reg', 16);
  const addr_reg = m.wire('addr_reg', 16);
  const a_reg = m.wire('a_reg', 8);
  const x_reg = m.wire('x_reg', 8);
  const y_reg = m.wire('y_reg', 8);
  const s_reg = m.wire('s_reg', 8);
  const flag_c = m.wire('flag_c', 1);
  const flag_z = m.wire('flag_z', 1);
  const flag_i = m.wire('flag_i', 1);
  const flag_d = m.wire('flag_d', 1);
  const flag_v = m.wire('flag_v', 1);
  const flag_n = m.wire('flag_n', 1);
  const irq_active = m.wire('irq_active', 1);
  const nmi_reg = m.wire('nmi_reg', 1);
  const nmi_edge = m.wire('nmi_edge', 1);
  const irq_reg = m.wire('irq_reg', 1);
  const so_reg = m.wire('so_reg', 1);
  const process_irq = m.wire('process_irq', 1);
  const we_reg = m.wire('we_reg', 1);
  const do_reg = m.wire('do_reg', 8);
  const index_out = m.wire('index_out', 9);
  const update_regs = m.wire('update_regs', 1);

  // ALU signals
  const alu_input = m.wire('alu_input', 8);
  const alu_cmp_input = m.wire('alu_cmp_input', 8);
  const alu_rmw_out = m.wire('alu_rmw_out', 8);
  const alu_reg_out = m.wire('alu_reg_out', 8);
  const alu_c = m.wire('alu_c', 1);
  const alu_z = m.wire('alu_z', 1);
  const alu_v = m.wire('alu_v', 1);
  const alu_n = m.wire('alu_n', 1);

  // Opcode decode ROM
  const opcode_rom = m.memory('opcode_rom', 48, { depth: 256, initial: opcode_rom_image });
  const opcode_rom_read = opcode_rom.read(process_irq.mux(m.lit(0, 8), di), {
    clock: m.lit(false).asUInt().asClock(),
  });
  const addr_reg_reset = reset.asUInt().asUInt().asAsyncReset();

  // State machine advance
  const cpu_state_reg = m.dontTouch(
    m.reg('cpu_state_reg', 5, { clock: clk.asUInt().asClock(), reset: addr_reg_reset, init: m.lit(1, 5) })
  );
  const opcode_reg = m.dontTouch(
    m.reg('opcode_reg', 8, { clock: clk.asUInt().asClock(), reset: addr_reg_reset, init: m.lit(0x4c, 8) })
  );

  // Latch opcode info
  const opc_info_reg = m.dontTouch(
    m.reg('opc_info_reg', 48, {
      clock: clk.asUInt().asClock(),
      reset: addr_reg_reset,
      init: m.lit(0x10400, 48),
    })
  );
  const irq_reg_reg = m.dontTouch(
    m.reg('irq_reg_reg', 1, { clock: clk.asUInt().asClock(), reset: addr_reg_reset, init: m.lit(1, 1) })
  );
  const nmi_edge_reg = m.dontTouch(
    m.reg('nmi_edge_reg', 1, { clock: clk.asUInt().asClock(), reset: addr_reg_reset, init: m.lit(1, 1) })
  );
  const nmi_reg_reg = m.dontTouch(
    m.reg('nmi_reg_reg', 1, { clock: clk.asUInt().asClock(), reset: addr_reg_reset, init: m.lit(1, 1) })
  );
  const process_irq_reg = m.dontTouch(
    m.reg('process_irq_reg', 1, { clock: clk.asUInt().asClock(), reset: addr_reg_reset, init: m.lit(0, 1) })
  );
  const irq_active_reg = m.dontTouch(
    m.reg('irq_active_reg', 1, { clock: clk.asUInt().asClock(), reset: addr_reg_reset, init: m.lit(0, 1) })
  );
  const t_reg_reg = m.dontTouch(
    m.reg('t_reg_reg', 8, { clock: clk.asUInt().asClock(), reset: addr_reg_reset, init: m.lit(0, 8) })
  );
  const update_regs_reg = m.dontTouch(m.reg('update_regs_reg', 1, { clock: clk.asUInt().asClock() }));
  const a_reg_reg = m.dontTouch(
    m.reg('a_reg_reg', 8, { clock: clk.asUInt().asClock(), reset: addr_reg_reset, init: m.lit(0, 8) })
  );
  const x_reg_reg = m.dontTouch(
    m.reg('x_reg_reg', 8, { clock: clk.asUInt().asClock(), reset: addr_reg_reset, init: m.lit(0, 8) })
  );
  const y_reg_reg = m.dontTouch(
    m.reg('y_reg_reg', 8, { clock: clk.asUInt().asClock(), reset: addr_reg_reset, init: m.lit(0, 8) })
  );
  const s_reg_reg = m.dontTouch(
    m.reg('s_reg_reg', 8, { clock: clk.asUInt().asClock(), reset: addr_reg_reset, init: m.lit(0xfd, 8) })
  );
  const flag_c_reg = m.dontTouch(
    m.reg('flag_c_reg', 1, { clock: clk.asUInt().asClock(), reset: addr_reg_reset, init: m.lit(0, 1) })
  );
  const flag_z_reg = m.dontTouch(
    m.reg('flag_z_reg', 1, { clock: clk.asUInt().asClock(), reset: addr_reg_reset, init: m.lit(0, 1) })
  );
  const flag_i_reg = m.dontTouch(
    m.reg('flag_i_reg', 1, { clock: clk.asUInt().asClock(), reset: addr_reg_reset, init: m.lit(1, 1) })
  );
  const flag_d_reg = m.dontTouch(
    m.reg('flag_d_reg', 1, { clock: clk.asUInt().asClock(), reset: addr_reg_reset, init: m.lit(0, 1) })
  );
  const flag_v_reg = m.dontTouch(
    m.reg('flag_v_reg', 1, { clock: clk.asUInt().asClock(), reset: addr_reg_reset, init: m.lit(0, 1) })
  );
  const so_reg_reg = m.dontTouch(
    m.reg('so_reg_reg', 1, { clock: clk.asUInt().asClock(), reset: addr_reg_reset, init: m.lit(1, 1) })
  );
  const flag_n_reg = m.dontTouch(
    m.reg('flag_n_reg', 1, { clock: clk.asUInt().asClock(), reset: addr_reg_reset, init: m.lit(0, 1) })
  );
  const pc_reg_reg = m.dontTouch(
    m.reg('pc_reg_reg', 16, { clock: clk.asUInt().asClock(), reset: addr_reg_reset, init: m.lit(0, 16) })
  );
  const we_reg_reg = m.dontTouch(
    m.reg('we_reg_reg', 1, { clock: clk.asUInt().asClock(), reset: addr_reg_reset, init: m.lit(0, 1) })
  );
  const do_reg_reg = m.dontTouch(
    m.reg('do_reg_reg', 8, { clock: clk.asUInt().asClock(), reset: addr_reg_reset, init: m.lit(0, 8) })
  );
  const index_out_reg = m.dontTouch(m.reg('index_out_reg', 9, { clock: clk.asUInt().asClock() }));
  const addr_reg_reg = m.dontTouch(
    m.reg('addr_reg_reg', 16, { clock: clk.asUInt().asClock(), reset: addr_reg_reset, init: m.lit(0xfffc, 16) })
  );

  cpu_state_reg.connect(enable.mux(next_state, cpu_state));
  opcode_reg.connect(enable.and(cpu_state.eq(m.lit(0, 5))).mux(process_irq.mux(m.lit(0, 8), di), opcode));
  opc_info_reg.connect(enable.and(cpu_state.eq(m.lit(0, 5))).mux(opcode_rom_read, opc_info));
  const in_branch_or_fetch = next_state
    .eq(m.lit(5, 5))
    .or(next_state.eq(m.lit(0, 5)))
    .asUInt();
  irq_reg_reg.connect(enable.and(in_branch_or_fetch.not().asUInt()).mux(irq_n, irq_reg));
  nmi_edge_reg.connect(enable.and(in_branch_or_fetch.not().asUInt()).mux(nmi_n, nmi_edge));
  const nmi_reg_reg_choice = enable
    .and(cpu_state.eq(m.lit(0x10, 5)))
    .mux(
      m.lit(1, 1),
      enable.and(in_branch_or_fetch.not().asUInt()).and(nmi_edge.and(nmi_n.not())).mux(m.lit(0, 1), nmi_reg)
    );
  nmi_reg_reg.connect(nmi_reg_reg_choice);
  process_irq_reg.connect(enable.mux(nmi_reg.and(irq_reg.or(flag_i)).or(opc_info.bits(25)).not(), process_irq));
  irq_active_reg.connect(
    enable.and(cpu_state.eq(m.lit(0, 5))).mux(process_irq.mux(m.lit(1, 1), m.lit(0, 1)), irq_active)
  );
  const t_latch = cpu_state
    .eq(m.lit(1, 5))
    .or(
      cpu_state
        .eq(m.lit(0xd, 5))
        .or(cpu_state.eq(m.lit(0xe, 5)))
        .asUInt()
        .and(opc_info.bits(20))
        .asUInt()
    )
    .asUInt();
  const t_reg_reg_choice = enable
    .and(
      t_latch
        .or(cpu_state.eq(m.lit(4, 5)))
        .asUInt()
        .or(cpu_state.eq(m.lit(8, 5)))
        .asUInt()
        .or(cpu_state.eq(m.lit(9, 5)))
        .asUInt()
    )
    .mux(di, t_reg);
  t_reg_reg.connect(t_reg_reg_choice);
  update_regs_reg.connect(
    reset
      .asUInt()
      .mux(update_regs_reg, opc_info.bits(24).mux(cpu_state.eq(m.lit(8, 5)), next_state.eq(m.lit(0, 5))))
  );
  a_reg_reg.connect(opc_info.bits(0).and(update_regs).asUInt().and(enable).asUInt().mux(alu_reg_out, a_reg));
  x_reg_reg.connect(opc_info.bits(1).and(update_regs).asUInt().and(enable).asUInt().mux(alu_reg_out, x_reg));
  y_reg_reg.connect(opc_info.bits(2).and(update_regs).asUInt().and(enable).asUInt().mux(alu_reg_out, y_reg));
  const s_stack_update = next_state
    .eq(m.lit(0xd, 5))
    .and(opc_info.bits(20).or(opc_info.bits(15)).asUInt())
    .asUInt()
    .or(next_state.eq(m.lit(0xe, 5)))
    .asUInt()
    .or(next_state.eq(m.lit(0xf, 5)));
  const s_reg_reg_asUInt = s_stack_update
    .asUInt()
    .or(next_state.eq(m.lit(0x10, 5)))
    .asUInt()
    .or(next_state.eq(m.lit(8, 5)).and(opc_info.bits(24)).asUInt())
    .asUInt();
  const s_reg_reg_choice = enable
    .and(s_reg_reg_asUInt.or(next_state.eq(m.lit(0xc, 5)).and(opc_info.bits(15)).asUInt()).asUInt())
    .mux(
      opc_info.bits(20).mux(s_reg.add(m.lit(1, 8)).bits(7, 0), s_reg.subWrap(m.lit(1, 8)).bits(7, 0)),
      s_reg
    );
  s_reg_reg.connect(
    opc_info.bits(3).and(update_regs).asUInt().and(enable).asUInt().mux(alu_reg_out, s_reg_reg_choice)
  );
  flag_c_reg.connect(opc_info.bits(9).and(update_regs).asUInt().and(enable).asUInt().mux(alu_c, flag_c));
  flag_z_reg.connect(opc_info.bits(8).and(update_regs).asUInt().and(enable).asUInt().mux(alu_z, flag_z));
  flag_i_reg.connect(
    opc_info.bits(7).and(update_regs).asUInt().and(enable).asUInt().mux(alu_input.bits(2), flag_i)
  );
  flag_d_reg.connect(
    opc_info.bits(6).and(update_regs).asUInt().and(enable).asUInt().mux(alu_input.bits(3), flag_d)
  );
  flag_v_reg.connect(
    opc_info
      .bits(5)
      .and(update_regs)
      .asUInt()
      .and(enable)
      .asUInt()
      .mux(alu_v, enable.and(so_reg.and(so_n.not())).mux(m.lit(1, 1), flag_v))
  );
  so_reg_reg.connect(enable.mux(so_n, so_reg));
  flag_n_reg.connect(opc_info.bits(4).and(update_regs).asUInt().and(enable).asUInt().mux(alu_n, flag_n));
  const pc_incr = addr_reg.add(m.lit(1, 16)).bits(15, 0);
  const pc_reg_reg_choice = cpu_state
    .eq(m.lit(1, 5))
    .and(irq_active.not())
    .asUInt()
    .and(opc_info.bits(10).not().asUInt())
    .asUInt()
    .mux(addr_reg, cpu_state.eq(m.lit(2, 5)).and(opc_info.bits(11)).asUInt().mux(pc_incr, pc_reg));
  const pc_reg_reg_choice_2 = cpu_state
    .eq(m.lit(0, 5))
    .mux(
      addr_reg,
      cpu_state
        .eq(m.lit(1, 5))
        .and(irq_active.not())
        .asUInt()
        .and(opc_info.bits(10))
        .asUInt()
        .mux(pc_incr, pc_reg_reg_choice)
    );
  pc_reg_reg.connect(enable.mux(pc_reg_reg_choice_2, pc_reg));
  const we_reg_reg_enabled = next_state
    .eq(m.lit(0xd, 5))
    .and(opc_info.bits(20).not().asUInt())
    .asUInt()
    .and(opc_info.bits(14).not().asUInt().or(opc_info.bits(15)).asUInt());
  const we_reg_reg_enabled_2 = next_state
    .eq(m.lit(0xe, 5))
    .or(next_state.eq(m.lit(0xf, 5)))
    .asUInt()
    .or(next_state.eq(m.lit(0x10, 5)))
    .asUInt()
    .and(opc_info.bits(20).not().asUInt());
  const we_reg_reg_match = we_reg_reg_enabled
    .asUInt()
    .or(we_reg_reg_enabled_2.asUInt())
    .asUInt()
    .or(next_state.eq(m.lit(0xa, 5)))
    .asUInt()
    .or(next_state.eq(m.lit(0xc, 5)));
  we_reg_reg.connect(enable.mux(we_reg_reg_match.asUInt(), we_reg));
  const do_reg_reg_choice = next_state
    .eq(m.lit(0xa, 5))
    .mux(
      di,
      opc_info.bits(32).mux(alu_rmw_out.and(addr_reg.bits(15, 8).add(m.lit(1, 8)).bits(7, 0)), alu_rmw_out)
    );
  const do_reg_reg_choice_2 = next_state
    .eq(m.lit(0xe, 5))
    .mux(
      opc_info.bits(25).and(irq_active.not()).asUInt().mux(pc_incr.bits(15, 8), pc_reg.bits(15, 8)),
      next_state.eq(m.lit(0xf, 5)).mux(pc_reg.bits(7, 0), do_reg_reg_choice)
    );
  do_reg_reg.connect(enable.mux(do_reg_reg_choice_2, do_reg));
  const idx_val = opc_info.bits(18).mux(x_reg, opc_info.bits(19).mux(y_reg, m.lit(0, 8)));
  const index_out_reg_choice = opc_info.bits(17).mux(
    m
      .lit(0, 1)
      .cat(t_reg)
      .add(m.lit(0, 1).cat(pc_reg.bits(7, 0)))
      .bits(8, 0),
    m.lit(0, 1).cat(t_reg).add(m.lit(0, 1).cat(idx_val)).bits(8, 0)
  );
  index_out_reg.connect(reset.asUInt().mux(index_out_reg, index_out_reg_choice));
  const addr_incr = addr_reg.add(m.lit(1, 16)).bits(15, 0);
  const addr_reg_reg_choice = opc_info
    .bits(11)
    .mux(
      addr_incr,
      opc_info
        .bits(12)
        .or(opc_info.bits(13))
        .asUInt()
        .mux(m.lit(0, 8).cat(di), opc_info.bits(10).mux(addr_incr, addr_reg))
    );
  const addr_c3 = opc_info
    .bits(13)
    .and(opc_info.bits(18))
    .asUInt()
    .mux(
      di.cat(t_reg),
      opc_info
        .bits(18)
        .or(opc_info.bits(19))
        .asUInt()
        .mux(di.cat(t_reg.add(idx_val).bits(7, 0)), di.cat(t_reg))
    );
  const addr_incr_l = addr_reg.bits(15, 8).cat(addr_reg.bits(7, 0).add(m.lit(1, 8)).bits(7, 0));
  const addr_branch = pc_reg
    .add(t_reg.bits(7).mux(m.lit(0xff, 8).cat(t_reg), m.lit(0, 8).cat(t_reg)))
    .bits(15, 0);
  const addr_branch_page = t_reg
    .bits(7)
    .mux(
      pc_reg.bits(15, 8).subWrap(m.lit(1, 8)).bits(7, 0).cat(addr_branch.bits(7, 0)),
      pc_reg.bits(15, 8).add(m.lit(1, 8)).bits(7, 0).cat(addr_branch.bits(7, 0))
    );
  const zp_indexed_addr = m
    .lit(0, 8)
    .cat(t_reg.add(opc_info.bits(18).mux(x_reg, opc_info.bits(19).mux(y_reg, m.lit(0, 8)))).bits(7, 0));
  const addr_reg_reg_choice_2 = index_out
    .bits(8)
    .mux(
      addr_reg.bits(15, 8).add(m.lit(1, 8)).bits(7, 0).cat(addr_reg.bits(7, 0)),
      opc_info.bits(22).mux(addr_reg, pc_reg)
    );
  const addr_reg_reg_choice_3 = opc_info
    .bits(12)
    .mux(
      zp_indexed_addr,
      index_out.bits(8).mux(addr_reg.bits(15, 8).add(m.lit(1, 8)).bits(7, 0).cat(addr_reg.bits(7, 0)), addr_reg)
    );
  const addr_reg_reg_choice_4 = cpu_state
    .eq(m.lit(0x10, 5))
    .mux(
      nmi_reg.mux(m.lit(0xfffe, 16), m.lit(0xfffa, 16)),
      cpu_state.eq(m.lit(0x11, 5)).mux(di.cat(t_reg), addr_incr)
    );
  const addr_reg_reg_choice_5 = cpu_state
    .eq(m.lit(0xd, 5))
    .or(cpu_state.eq(m.lit(0xe, 5)))
    .asUInt()
    .mux(
      m.lit(1, 8).cat(s_reg),
      cpu_state
        .eq(m.lit(0xf, 5))
        .mux(opc_info.bits(16).mux(pc_reg, m.lit(1, 8).cat(s_reg)), addr_reg_reg_choice_4)
    );
  const addr_reg_reg_choice_6 = cpu_state
    .eq(m.lit(0xa, 5))
    .mux(
      addr_reg,
      cpu_state
        .eq(m.lit(0xb, 5))
        .mux(addr_reg_reg_choice_3, cpu_state.eq(m.lit(0xc, 5)).mux(pc_reg, addr_reg_reg_choice_5))
    );
  const addr_reg_reg_choice_7 = cpu_state
    .eq(m.lit(8, 5))
    .mux(
      opc_info.bits(16).mux(addr_incr_l, addr_reg_reg_choice_2),
      cpu_state.eq(m.lit(9, 5)).mux(opc_info.bits(22).mux(addr_reg, pc_reg), addr_reg_reg_choice_6)
    );
  const addr_reg_reg_choice_8 = cpu_state
    .eq(m.lit(5, 5))
    .mux(
      addr_branch,
      cpu_state
        .eq(m.lit(6, 5))
        .mux(addr_branch_page, cpu_state.eq(m.lit(7, 5)).mux(zp_indexed_addr, addr_reg_reg_choice_7))
    );
  const addr_reg_reg_choice_9 = cpu_state
    .eq(m.lit(2, 5))
    .mux(
      addr_c3,
      cpu_state
        .eq(m.lit(3, 5))
        .mux(
          m.lit(0, 8).cat(index_out.bits(7, 0)),
          cpu_state.eq(m.lit(4, 5)).mux(addr_incr_l, addr_reg_reg_choice_8)
        )
    );
  const addr_reg_reg_choice_10 = cpu_state
    .eq(m.lit(1, 5))
    .mux(
      opc_info.bits(14).or(opc_info.bits(15)).asUInt().mux(m.lit(1, 8).cat(s_reg), addr_reg_reg_choice),
      addr_reg_reg_choice_9
    );
  addr_reg_reg.connect(enable.mux(addr_reg_reg_choice_10, addr_reg));

  // Output assignments
  addr.connect(addr_reg);
  we.connect(we_reg);
  do_out.connect(do_reg);
  debug_opcode.connect(opcode);
  debug_pc.connect(pc_reg);
  debug_a.connect(a_reg);
  debug_x.connect(x_reg);
  debug_y.connect(y_reg);
  debug_s.connect(s_reg);
  debug_cycle2.connect(cpu_state.eq(m.lit(1, 5)));
  debug_second_byte.connect(opc_info.bits(10));
  debug_addr_c2.connect(opc_info.bits(10).mux(addr_reg.add(m.lit(1, 16)).bits(15, 0), addr_reg));
  debug_opc_info.connect(opc_info);
  const alu_tmp = opc_info.bits(26).mux(m.lit(0xff, 8).and(a_reg), m.lit(0xff, 8));
  const alu_tmp_2 = opc_info.bits(27).mux(alu_tmp.and(a_reg.or(m.lit(0xee, 8))), alu_tmp);
  const alu_tmp_3 = opc_info.bits(28).mux(alu_tmp_2.and(x_reg), alu_tmp_2);
  const alu_tmp_4 = opc_info.bits(29).mux(alu_tmp_3.and(y_reg), alu_tmp_3);
  const alu_tmp_5 = opc_info.bits(30).mux(alu_tmp_4.and(s_reg), alu_tmp_4);
  const b_t_latch = cpu_state
    .eq(m.lit(1, 5))
    .or(
      cpu_state
        .eq(m.lit(0xd, 5))
        .or(cpu_state.eq(m.lit(0xe, 5)))
        .asUInt()
        .and(opc_info.bits(20))
        .asUInt()
    )
    .asUInt();
  const t_val = enable.and(
    b_t_latch
      .or(cpu_state.eq(m.lit(4, 5)))
      .asUInt()
      .or(cpu_state.eq(m.lit(8, 5)))
      .asUInt()
      .or(cpu_state.eq(m.lit(9, 5)))
      .asUInt()
  );
  const alu_tmp_6 = opc_info
    .bits(33)
    .mux(m.lit(0, 8), opc_info.bits(31).mux(alu_tmp_5.and(t_val.mux(di, t_reg)), alu_tmp_5));
  alu_input.connect(alu_tmp_6);
  const cmp_tmp = opc_info.bits(41).mux(m.lit(0xff, 8).and(a_reg), m.lit(0xff, 8));
  const cmp_tmp_2 = opc_info.bits(42).mux(cmp_tmp.and(x_reg), cmp_tmp);
  const cmp_tmp_3 = opc_info.bits(43).mux(cmp_tmp_2.and(y_reg), cmp_tmp_2);
  alu_cmp_input.connect(cmp_tmp_3);
  debug_p.connect(
    flag_n.cat(flag_v).cat(m.lit(1, 1)).cat(m.lit(0, 1)).cat(flag_d).cat(flag_i).cat(flag_z).cat(flag_c)
  );
  const alu_rmw_out_choice = opc_info
    .bits(37, 34)
    .eq(m.lit(0xa, 4))
    .mux(
      alu_tmp_6.bits(6, 0).cat(m.lit(0, 1)),
      opc_info.bits(37, 34).eq(m.lit(0xb, 4)).mux(alu_tmp_6.bits(6, 0).cat(flag_c), alu_tmp_6)
    );
  const alu_rmw_out_choice_2 = opc_info
    .bits(37, 34)
    .eq(m.lit(8, 4))
    .mux(
      m.lit(0, 1).cat(alu_tmp_6.bits(7, 1)),
      opc_info
        .bits(37, 34)
        .eq(m.lit(9, 4))
        .mux(flag_c.cat(alu_tmp_6.bits(7, 1)), alu_rmw_out_choice)
    );
  const alu_rmw_out_choice_3 = opc_info
    .bits(37, 34)
    .eq(m.lit(3, 4))
    .mux(
      alu_tmp_6.subWrap(m.lit(1, 8)).bits(7, 0),
      opc_info
        .bits(37, 34)
        .eq(m.lit(4, 4))
        .mux(alu_tmp_6, opc_info.bits(37, 34).eq(m.lit(5, 4)).mux(alu_tmp_6, alu_rmw_out_choice_2))
    );
  const alu_rmw_out_choice_4 = opc_info
    .bits(37, 34)
    .eq(m.lit(1, 4))
    .mux(
      flag_n.cat(flag_v).cat(m.lit(1, 1)).cat(irq_active.not()).cat(flag_d).cat(flag_i).cat(flag_z).cat(flag_c),
      opc_info
        .bits(37, 34)
        .eq(m.lit(2, 4))
        .mux(alu_tmp_6.add(m.lit(1, 8)).bits(7, 0), alu_rmw_out_choice_3)
    );
  const rmw_out = opc_info.bits(37, 34).eq(m.lit(0, 4)).mux(alu_tmp_6, alu_rmw_out_choice_4);
  alu_rmw_out.connect(rmw_out);
  const alu_c_asUInt = opc_info
    .bits(37, 34)
    .eq(m.lit(4, 4))
    .or(opc_info.bits(37, 34).eq(m.lit(8, 4)))
    .asUInt()
    .or(opc_info.bits(37, 34).eq(m.lit(9, 4)))
    .asUInt();
  const alu_c_choice = opc_info
    .bits(37, 34)
    .eq(m.lit(0xb, 4))
    .mux(
      alu_tmp_6.bits(7),
      opc_info
        .bits(37, 34)
        .eq(m.lit(0xf, 4))
        .mux(alu_tmp_6.bits(7).and(a_reg.bits(7)).asUInt(), flag_c)
    );
  const alu_c_choice_2 = opc_info
    .bits(37, 34)
    .eq(m.lit(9, 4))
    .mux(alu_tmp_6.bits(0), opc_info.bits(37, 34).eq(m.lit(0xa, 4)).mux(alu_tmp_6.bits(7), alu_c_choice));
  const rmw_c_out = opc_info
    .bits(37, 34)
    .eq(m.lit(4, 4))
    .mux(alu_tmp_6.bits(0), opc_info.bits(37, 34).eq(m.lit(8, 4)).mux(alu_tmp_6.bits(0), alu_c_choice_2));
  const arith_c_in = alu_c_asUInt
    .or(opc_info.bits(37, 34).eq(m.lit(0xa, 4)))
    .asUInt()
    .or(opc_info.bits(37, 34).eq(m.lit(0xb, 4)))
    .asUInt()
    .mux(rmw_c_out, flag_c);
  const add_result = m.lit(0, 1).cat(a_reg).add(m.lit(0, 1).cat(rmw_out)).add(m.lit(0, 8).cat(arith_c_in));
  const sub_result = m
    .lit(0, 1)
    .cat(a_reg)
    .add(m.lit(0, 1).cat(rmw_out.not()))
    .add(m.lit(0, 8).cat(arith_c_in));
  const cmp_result = m.lit(0, 1).cat(cmp_tmp_3).add(m.lit(0, 1).cat(rmw_out.not())).add(m.lit(1, 9));
  const alu_reg_out_choice = opc_info
    .bits(40, 38)
    .eq(m.lit(4, 3))
    .mux(
      a_reg.and(rmw_out),
      opc_info
        .bits(40, 38)
        .eq(m.lit(5, 3))
        .mux(a_reg.or(rmw_out), opc_info.bits(40, 38).eq(m.lit(6, 3)).mux(a_reg.xor(rmw_out), rmw_out))
    );
  const alu_reg_out_choice_2 = opc_info
    .bits(40, 38)
    .eq(m.lit(3, 3))
    .mux(
      sub_result.bits(7, 0),
      opc_info.bits(40, 38).eq(m.lit(1, 3)).mux(cmp_result.bits(7, 0), alu_reg_out_choice)
    );
  const arith_out = opc_info.bits(40, 38).eq(m.lit(2, 3)).mux(add_result.bits(7, 0), alu_reg_out_choice_2);
  alu_reg_out.connect(arith_out);

  // Flag calculations
  alu_z.connect(
    opc_info
      .bits(37, 34)
      .eq(m.lit(4, 4))
      .mux(rmw_out.bits(1), arith_out.eq(m.lit(0, 8)).mux(m.lit(1, 1), m.lit(0, 1)))
  );
  alu_n.connect(
    opc_info
      .bits(37, 34)
      .eq(m.lit(5, 4))
      .or(opc_info.bits(37, 34).eq(m.lit(4, 4)))
      .asUInt()
      .mux(rmw_out.bits(7), arith_out.bits(7))
  );
  const alu_c_choice_3 = opc_info
    .bits(40, 38)
    .eq(m.lit(2, 3))
    .mux(
      add_result.bits(8),
      opc_info
        .bits(40, 38)
        .eq(m.lit(3, 3))
        .mux(sub_result.bits(8), opc_info.bits(40, 38).eq(m.lit(1, 3)).mux(cmp_result.bits(8), rmw_c_out))
    );
  alu_c.connect(alu_c_choice_3);
  const alu_v_choice = opc_info
    .bits(40, 38)
    .eq(m.lit(3, 3))
    .mux(
      a_reg
        .bits(7)
        .xor(arith_out.bits(7))
        .asUInt()
        .and(rmw_out.bits(7).not().asUInt().xor(arith_out.bits(7)).asUInt())
        .asUInt(),
      opc_info.bits(37, 34).eq(m.lit(5, 4)).mux(rmw_out.bits(6), alu_tmp_6.bits(6))
    );
  const alu_v_choice_2 = opc_info
    .bits(40, 38)
    .eq(m.lit(2, 3))
    .mux(
      a_reg
        .bits(7)
        .xor(arith_out.bits(7))
        .asUInt()
        .and(rmw_out.bits(7).xor(arith_out.bits(7)).asUInt())
        .asUInt(),
      alu_v_choice
    );
  alu_v.connect(alu_v_choice_2);
  const page_cross = opc_info.bits(17).mux(
    m
      .lit(0, 1)
      .cat(t_reg)
      .add(m.lit(0, 1).cat(pc_reg.bits(7, 0)))
      .bits(8, 0)
      .bits(8)
      .xor(t_reg.bits(7))
      .asUInt(),
    m
      .lit(0, 1)
      .cat(t_reg)
      .add(m.lit(0, 1).cat(opc_info.bits(18).mux(x_reg, opc_info.bits(19).mux(y_reg, m.lit(0, 8)))))
      .bits(8, 0)
      .bits(8)
  );
  const next_state_choice = page_cross.mux(
    m.lit(9, 5),
    opc_info
      .bits(22)
      .mux(opc_info.bits(18).or(opc_info.bits(19)).asUInt().mux(m.lit(9, 5), m.lit(0xa, 5)), m.lit(0, 5))
  );
  const c3_ind_x = opc_info.bits(13).and(opc_info.bits(18)).asUInt();
  const c3_indexed = opc_info.bits(18).or(opc_info.bits(19)).asUInt();
  const next_state_choice_2 = opc_info
    .bits(21)
    .and(c3_indexed)
    .asUInt()
    .mux(
      m.lit(0xb, 5),
      opc_info.bits(21).and(c3_indexed.not().asUInt()).asUInt().mux(m.lit(0xc, 5), m.lit(8, 5))
    );
  const c3_ns = c3_ind_x
    .and(opc_info.bits(21))
    .asUInt()
    .mux(
      m.lit(0xc, 5),
      c3_ind_x.and(opc_info.bits(21).not().asUInt()).asUInt().mux(m.lit(9, 5), next_state_choice_2)
    );
  const next_state_choice_3 = opcode
    .bits(7, 6)
    .eq(m.lit(1, 2))
    .mux(
      flag_v.eq(opcode.bits(5)),
      opcode
        .bits(7, 6)
        .eq(m.lit(2, 2))
        .mux(flag_c.eq(opcode.bits(5)), flag_z.eq(opcode.bits(5)))
    );
  const c2_zp_write = opc_info.bits(12).and(opc_info.bits(21)).asUInt();
  const c2_zp_indexed = opc_info.bits(18).or(opc_info.bits(19)).asUInt();
  const c2_zp_read = opc_info.bits(12).and(opc_info.bits(21).not().asUInt()).asUInt();
  const next_state_choice_4 = c2_zp_read
    .and(c2_zp_indexed)
    .asUInt()
    .mux(
      m.lit(7, 5),
      c2_zp_read
        .and(c2_zp_indexed.not().asUInt())
        .asUInt()
        .mux(m.lit(9, 5), opc_info.bits(16).mux(m.lit(0x11, 5), m.lit(0, 5)))
    );
  const next_state_choice_5 = c2_zp_write
    .and(c2_zp_indexed)
    .asUInt()
    .mux(
      m.lit(0xb, 5),
      c2_zp_write.and(c2_zp_indexed.not().asUInt()).asUInt().mux(m.lit(0xc, 5), next_state_choice_4)
    );
  const next_state_choice_6 = opc_info
    .bits(13)
    .and(opc_info.bits(18))
    .asUInt()
    .mux(
      m.lit(3, 5),
      opc_info.bits(13).and(opc_info.bits(18).not().asUInt()).asUInt().mux(m.lit(4, 5), next_state_choice_5)
    );
  const next_state_choice_7 = opc_info
    .bits(14)
    .not()
    .asUInt()
    .and(opc_info.bits(15))
    .asUInt()
    .mux(m.lit(0xc, 5), opc_info.bits(11).mux(m.lit(2, 5), next_state_choice_6));
  const next_state_choice_8 = opc_info
    .bits(14)
    .and(opc_info.bits(15))
    .asUInt()
    .mux(
      m.lit(0xe, 5),
      opc_info.bits(14).and(opc_info.bits(15).not().asUInt()).asUInt().mux(m.lit(0xd, 5), next_state_choice_7)
    );
  const c2_ns = opc_info
    .bits(17)
    .and(
      opcode
        .bits(7, 6)
        .eq(m.lit(0, 2))
        .mux(flag_n.eq(opcode.bits(5)), next_state_choice_3)
    )
    .asUInt()
    .mux(m.lit(5, 5), opc_info.bits(20).mux(m.lit(0xd, 5), next_state_choice_8));
  const ns = cpu_state
    .eq(m.lit(3, 5))
    .mux(
      m.lit(4, 5),
      cpu_state
        .eq(m.lit(2, 5))
        .mux(
          c3_ns,
          cpu_state.eq(m.lit(1, 5)).mux(c2_ns, cpu_state.eq(m.lit(0, 5)).mux(m.lit(1, 5), m.lit(0, 5)))
        )
    );
  const ns_2 = cpu_state
    .eq(m.lit(6, 5))
    .mux(
      m.lit(0, 5),
      cpu_state
        .eq(m.lit(5, 5))
        .mux(page_cross.mux(m.lit(6, 5), m.lit(0, 5)), cpu_state.eq(m.lit(4, 5)).mux(m.lit(2, 5), ns))
    );
  const ns_3 = cpu_state
    .eq(m.lit(8, 5))
    .mux(
      opc_info.bits(16).mux(m.lit(0x11, 5), next_state_choice),
      cpu_state.eq(m.lit(7, 5)).mux(opc_info.bits(12).mux(m.lit(9, 5), m.lit(0, 5)), ns_2)
    );
  const ns_4 = cpu_state
    .eq(m.lit(0xb, 5))
    .mux(
      m.lit(0xc, 5),
      cpu_state
        .eq(m.lit(0xa, 5))
        .mux(
          m.lit(0xc, 5),
          cpu_state.eq(m.lit(9, 5)).mux(opc_info.bits(22).mux(m.lit(0xa, 5), m.lit(0, 5)), ns_3)
        )
    );
  const ns_5 = cpu_state
    .eq(m.lit(0xe, 5))
    .mux(
      opc_info
        .bits(24)
        .mux(
          m.lit(8, 5),
          opc_info.bits(15).not().asUInt().and(opc_info.bits(20)).asUInt().mux(m.lit(0x11, 5), m.lit(0xf, 5))
        ),
      cpu_state
        .eq(m.lit(0xd, 5))
        .mux(
          opc_info.bits(14).mux(m.lit(0xe, 5), m.lit(8, 5)),
          cpu_state.eq(m.lit(0xc, 5)).mux(m.lit(0, 5), ns_4)
        )
    );
  const ns_6 = cpu_state.eq(m.lit(0xf, 5)).mux(
    opc_info
      .bits(15)
      .not()
      .asUInt()
      .or(opc_info.bits(20))
      .asUInt()
      .mux(m.lit(0x11, 5), opc_info.bits(14).mux(m.lit(0x10, 5), m.lit(8, 5))),
    ns_5
  );
  const ns_7 = cpu_state
    .eq(m.lit(0x12, 5))
    .mux(
      m.lit(0, 5),
      cpu_state
        .eq(m.lit(0x11, 5))
        .mux(
          opc_info.bits(23).mux(m.lit(0x12, 5), m.lit(0, 5)),
          cpu_state.eq(m.lit(0x10, 5)).mux(m.lit(8, 5), ns_6)
        )
    );
  next_state.connect(ns_7);
  cpu_state.connect(cpu_state_reg);
  opcode.connect(opcode_reg);
  opc_info.connect(opc_info_reg);
  irq_reg.connect(irq_reg_reg);
  nmi_edge.connect(nmi_edge_reg);
  nmi_reg.connect(nmi_reg_reg);
  process_irq.connect(process_irq_reg);
  irq_active.connect(irq_active_reg);
  t_reg.connect(t_reg_reg);
  update_regs.connect(update_regs_reg);
  a_reg.connect(a_reg_reg);
  x_reg.connect(x_reg_reg);
  y_reg.connect(y_reg_reg);
  s_reg.connect(s_reg_reg);
  flag_c.connect(flag_c_reg);
  flag_z.connect(flag_z_reg);
  flag_i.connect(flag_i_reg);
  flag_d.connect(flag_d_reg);
  flag_v.connect(flag_v_reg);
  so_reg.connect(so_reg_reg);
  flag_n.connect(flag_n_reg);
  pc_reg.connect(pc_reg_reg);
  we_reg.connect(we_reg_reg);
  do_reg.connect(do_reg_reg);
  index_out.connect(index_out_reg);
  addr_reg.connect(addr_reg_reg);
});
