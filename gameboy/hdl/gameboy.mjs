// Gameboy from circt-rb-examples, gameboy/hdl/gameboy.rb.

import { defineModule } from '@circt/circt';
import { GB } from './gb.mjs';
import { SpeedControl } from './speed-control.mjs';

export const Gameboy = defineModule('game_boy_gameboy', (m) => {
  const reset = m.input('reset', 1);
  const clk_sys = m.input('clk_sys', 1);
  const speedup = m.input('speedup', 1);
  const joystick = m.input('joystick', 8);
  const is_gbc = m.input('is_gbc', 1);
  const is_sgb = m.input('is_sgb', 1);
  const ext_bus_addr = m.output('ext_bus_addr', 15);
  const ext_bus_a15 = m.output('ext_bus_a15', 1);
  const cart_rd = m.output('cart_rd', 1);
  const cart_wr = m.output('cart_wr', 1);
  const cart_do = m.input('cart_do', 8);
  const cart_di = m.output('cart_di', 8);
  const lcd_ce = m.output('lcd_ce', 1);
  const lcd_clkena = m.output('lcd_clkena', 1);
  const lcd_data = m.output('lcd_data', 15);
  const lcd_data_gb = m.output('lcd_data_gb', 2);
  const lcd_mode = m.output('lcd_mode', 2);
  const lcd_on = m.output('lcd_on', 1);
  const lcd_vsync = m.output('lcd_vsync', 1);
  const audio_l = m.output('audio_l', 16);
  const audio_r = m.output('audio_r', 16);
  const debug_halt_n = m.output('debug_halt_n', 1);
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
  const boot_rom_do = m.input('boot_rom_do', 8);
  const boot_rom_addr = m.output('boot_rom_addr', 8);

  // Internal clock enable signals
  const ce = m.wire('ce', 1);
  const ce_n = m.wire('ce_n', 1);
  const ce_2x = m.wire('ce_2x', 1);
  const cart_act = m.wire('cart_act', 1);

  // Constant tie-offs
  const const_zero = m.wire('const_zero', 1);
  const const_one = m.wire('const_one', 1);
  const const_zero_4 = m.wire('const_zero_4', 4);
  const const_zero_8 = m.wire('const_zero_8', 8);
  const const_zero_16 = m.wire('const_zero_16', 16);
  const const_zero_25 = m.wire('const_zero_25', 25);
  const const_zero_129 = m.wire('const_zero_129', 129);
  const const_zero_2 = m.wire('const_zero_2', 2);

  // Joypad logic
  const joy_p54 = m.wire('joy_p54', 2);
  const joy_din_computed = m.wire('joy_din_computed', 4);

  // Sub-component instances
  const speed_ctrl = m.instance('speed_ctrl', SpeedControl);
  const gb_core = m.instance('gb_core', GB);

  // Clock to speed control
  speed_ctrl.field('clk_sys').connect(clk_sys);
  speed_ctrl.field('reset').connect(reset);
  speed_ctrl.field('pause').connect(const_zero);
  speed_ctrl.field('speedup').connect(speedup);
  speed_ctrl.field('cart_act').connect(cart_act);
  speed_ctrl.field('dma_on').connect(const_zero);

  // Speed control outputs
  ce.connect(speed_ctrl.field('ce'));
  ce_n.connect(speed_ctrl.field('ce_n'));
  ce_2x.connect(speed_ctrl.field('ce_2x'));

  // Clock to GB core
  gb_core.field('clk_sys').connect(clk_sys);
  gb_core.field('reset').connect(reset);
  gb_core.field('ce').connect(ce);
  gb_core.field('ce_n').connect(ce_n);
  gb_core.field('ce_2x').connect(ce_2x);

  // Configuration to GB
  gb_core.field('joystick').connect(joystick);
  gb_core.field('is_gbc').connect(is_gbc);
  gb_core.field('is_sgb').connect(is_sgb);
  gb_core.field('megaduck').connect(const_zero);
  gb_core.field('extra_spr_en').connect(const_zero);

  // Cartridge interface
  ext_bus_addr.connect(gb_core.field('ext_bus_addr'));
  ext_bus_a15.connect(gb_core.field('ext_bus_a15'));
  cart_rd.connect(gb_core.field('cart_rd'));
  cart_wr.connect(gb_core.field('cart_wr'));
  gb_core.field('cart_do').connect(cart_do);
  cart_di.connect(gb_core.field('cart_di'));
  gb_core.field('cart_oe').connect(const_one);

  // LCD outputs
  lcd_clkena.connect(gb_core.field('lcd_clkena'));
  lcd_data.connect(gb_core.field('lcd_data'));
  lcd_data_gb.connect(gb_core.field('lcd_data_gb'));
  lcd_mode.connect(gb_core.field('lcd_mode'));
  lcd_on.connect(gb_core.field('lcd_on'));
  lcd_vsync.connect(gb_core.field('lcd_vsync'));

  // Audio
  audio_l.connect(gb_core.field('audio_l'));
  audio_r.connect(gb_core.field('audio_r'));
  gb_core.field('audio_no_pops').connect(const_zero);

  // Debug outputs
  debug_halt_n.connect(gb_core.field('debug_halt_n'));
  debug_pc.connect(gb_core.field('debug_cpu_pc'));
  debug_acc.connect(gb_core.field('debug_cpu_acc'));
  debug_f.connect(gb_core.field('debug_f'));
  debug_b.connect(gb_core.field('debug_b'));
  debug_c.connect(gb_core.field('debug_c'));
  debug_d.connect(gb_core.field('debug_d'));
  debug_e.connect(gb_core.field('debug_e'));
  debug_h.connect(gb_core.field('debug_h'));
  debug_l.connect(gb_core.field('debug_l'));
  debug_sp.connect(gb_core.field('debug_sp'));
  debug_ir.connect(gb_core.field('debug_ir'));
  debug_save_alu.connect(gb_core.field('debug_save_alu'));
  debug_t_state.connect(gb_core.field('debug_t_state'));
  debug_m_cycle.connect(gb_core.field('debug_m_cycle'));
  debug_alu_flags.connect(gb_core.field('debug_alu_flags'));
  debug_clken.connect(gb_core.field('debug_clken'));
  debug_alu_op.connect(gb_core.field('debug_alu_op'));
  debug_bus_a.connect(gb_core.field('debug_bus_a'));
  debug_bus_b.connect(gb_core.field('debug_bus_b'));
  debug_alu_result.connect(gb_core.field('debug_alu_result'));
  debug_z_flag.connect(gb_core.field('debug_z_flag'));
  debug_bus_a_zero.connect(gb_core.field('debug_bus_a_zero'));
  debug_const_one.connect(gb_core.field('debug_const_one'));

  // Boot ROM interface
  gb_core.field('boot_rom_do').connect(boot_rom_do);
  boot_rom_addr.connect(gb_core.field('boot_rom_addr'));

  // Unused GB inputs - tie off to defaults
  gb_core.field('real_cgb_boot').connect(const_zero);
  gb_core.field('cgb_boot_download').connect(const_zero);
  gb_core.field('dmg_boot_download').connect(const_zero);
  gb_core.field('sgb_boot_download').connect(const_zero);
  gb_core.field('ioctl_wr').connect(const_zero);
  gb_core.field('ioctl_addr').connect(const_zero_25);
  gb_core.field('ioctl_dout').connect(const_zero_16);
  gb_core.field('boot_gba_en').connect(const_zero);
  gb_core.field('fast_boot_en').connect(const_zero);
  gb_core.field('joy_din').connect(joy_din_computed);
  joy_p54.connect(gb_core.field('joy_p54'));
  gb_core.field('gg_reset').connect(const_zero);
  gb_core.field('gg_en').connect(const_zero);
  gb_core.field('gg_code').connect(const_zero_129);
  gb_core.field('serial_clk_in').connect(const_zero);
  gb_core.field('serial_data_in').connect(const_one);
  gb_core.field('increaseSSHeaderCount').connect(const_zero);
  gb_core.field('cart_ram_size').connect(const_zero_8);
  gb_core.field('save_state').connect(const_zero);
  gb_core.field('load_state').connect(const_zero);
  gb_core.field('savestate_number').connect(const_zero_2);
  gb_core.field('save_state_ext_dout').connect(const_zero_8);
  gb_core.field('savestate_cram_read_data').connect(const_zero_8);
  gb_core.field('save_out_dout').connect(const_zero_8);
  gb_core.field('save_out_done').connect(const_one);
  gb_core.field('rewind_on').connect(const_zero);
  gb_core.field('rewind_active').connect(const_zero);

  // Constants
  const_zero.connect(m.lit(0, 1));
  const_one.connect(m.lit(1, 1));
  const_zero_2.connect(m.lit(0, 2));
  const_zero_4.connect(m.lit(0xf, 4));
  const_zero_8.connect(m.lit(0, 8));
  const_zero_16.connect(m.lit(0, 16));
  const_zero_25.connect(m.lit(0, 25));
  const_zero_129.connect(m.lit(0, 129));

  // Cart activity for speed control
  cart_act.connect(cart_rd.or(cart_wr));
  lcd_ce.connect(ce);
  const joy_dir_masked = joystick
    .bits(3, 0)
    .or(
      joy_p54
        .bits(0)
        .asUInt()
        .cat(joy_p54.bits(0).asUInt())
        .cat(joy_p54.bits(0).asUInt())
        .cat(joy_p54.bits(0).asUInt())
    );
  const joy_btn_masked = joystick
    .bits(7, 4)
    .or(
      joy_p54
        .bits(1)
        .asUInt()
        .cat(joy_p54.bits(1).asUInt())
        .cat(joy_p54.bits(1).asUInt())
        .cat(joy_p54.bits(1).asUInt())
    );

  // AND the results (both button sets can be read simultaneously)
  joy_din_computed.connect(joy_dir_masked.and(joy_btn_masked));
});
