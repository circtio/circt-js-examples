// GB from circt-rb-examples, gameboy/hdl/gb.rb.

import { defineModule } from '@circt/circt';
import { DPRAM } from './dpram.mjs';
import { HDMA } from './hdma.mjs';
import { Link } from './link.mjs';
import { SM83 } from './sm83.mjs';
import { Sound } from './sound.mjs';
import { Timer } from './timer.mjs';
import { Video } from './video.mjs';

export const GB = defineModule('game_boy_gb', (m) => {
  const reset = m.input('reset', 1);
  const clk_sys = m.input('clk_sys', 1);
  const ce = m.input('ce', 1);
  const ce_n = m.input('ce_n', 1);
  const ce_2x = m.input('ce_2x', 1);
  m.input('joystick', 8);
  const is_gbc = m.input('is_gbc', 1);
  m.input('real_cgb_boot', 1);
  m.input('is_sgb', 1);
  const extra_spr_en = m.input('extra_spr_en', 1);
  const ext_bus_addr = m.output('ext_bus_addr', 15);
  const ext_bus_a15 = m.output('ext_bus_a15', 1);
  const cart_rd = m.output('cart_rd', 1);
  const cart_wr = m.output('cart_wr', 1);
  const cart_do = m.input('cart_do', 8);
  const cart_di = m.output('cart_di', 8);
  m.input('cart_oe', 1);
  const nCS = m.output('nCS', 1);
  m.input('cgb_boot_download', 1);
  m.input('dmg_boot_download', 1);
  m.input('sgb_boot_download', 1);
  m.input('ioctl_wr', 1);
  m.input('ioctl_addr', 25);
  m.input('ioctl_dout', 16);
  const boot_gba_en = m.input('boot_gba_en', 1);
  const fast_boot_en = m.input('fast_boot_en', 1);
  const boot_rom_do = m.input('boot_rom_do', 8);
  const audio_l = m.output('audio_l', 16);
  const audio_r = m.output('audio_r', 16);
  const audio_no_pops = m.input('audio_no_pops', 1);
  const megaduck = m.input('megaduck', 1);
  const lcd_clkena = m.output('lcd_clkena', 1);
  const lcd_data = m.output('lcd_data', 15);
  const lcd_data_gb = m.output('lcd_data_gb', 2);
  const lcd_mode = m.output('lcd_mode', 2);
  const lcd_on = m.output('lcd_on', 1);
  const lcd_vsync = m.output('lcd_vsync', 1);
  const joy_p54 = m.output('joy_p54', 2);
  const joy_din = m.input('joy_din', 4);
  const speed = m.output('speed', 1);
  const dma_on = m.output('dma_on', 1);
  m.input('gg_reset', 1);
  m.input('gg_en', 1);
  m.input('gg_code', 129);
  const gg_available = m.output('gg_available', 1);
  const sc_int_clock2 = m.output('sc_int_clock2', 1);
  const serial_clk_in = m.input('serial_clk_in', 1);
  const serial_clk_out = m.output('serial_clk_out', 1);
  const serial_data_in = m.input('serial_data_in', 1);
  const serial_data_out = m.output('serial_data_out', 1);
  m.input('increaseSSHeaderCount', 1);
  m.input('cart_ram_size', 8);
  m.input('save_state', 1);
  m.input('load_state', 1);
  m.input('savestate_number', 2);
  const sleep_savestate = m.output('sleep_savestate', 1);
  const save_state_ext_din = m.output('save_state_ext_din', 64);
  const save_state_ext_adr = m.output('save_state_ext_adr', 10);
  const save_state_ext_wren = m.output('save_state_ext_wren', 1);
  const save_state_ext_rst = m.output('save_state_ext_rst', 1);
  m.input('save_state_ext_dout', 64);
  const save_state_ext_load = m.output('save_state_ext_load', 1);
  const savestate_cram_addr = m.output('savestate_cram_addr', 20);
  const savestate_cram_wren = m.output('savestate_cram_wren', 1);
  const savestate_cram_write_data = m.output('savestate_cram_write_data', 8);
  m.input('savestate_cram_read_data', 8);
  const save_out_din = m.output('save_out_din', 64);
  m.input('save_out_dout', 64);
  const save_out_adr = m.output('save_out_adr', 26);
  const save_out_rnw = m.output('save_out_rnw', 1);
  const save_out_ena = m.output('save_out_ena', 1);
  const save_out_be = m.output('save_out_be', 8);
  m.input('save_out_done', 1);
  m.input('rewind_on', 1);
  m.input('rewind_active', 1);
  const debug_halt_n = m.output('debug_halt_n', 1);
  const debug_cpu_pc = m.output('debug_cpu_pc', 16);
  const debug_cpu_acc = m.output('debug_cpu_acc', 8);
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
  const boot_rom_addr = m.output('boot_rom_addr', 8);

  // Internal signals
  const cpu_addr = m.wire('cpu_addr', 16);
  const cpu_do = m.wire('cpu_do', 8);
  const cpu_di = m.wire('cpu_di', 8);
  const cpu_wr_n = m.wire('cpu_wr_n', 1);
  const cpu_rd_n = m.wire('cpu_rd_n', 1);
  const cpu_iorq_n = m.wire('cpu_iorq_n', 1);
  const cpu_m1_n = m.wire('cpu_m1_n', 1);
  const cpu_mreq_n = m.wire('cpu_mreq_n', 1);
  const cpu_clken = m.wire('cpu_clken', 1);

  // Memory select signals
  const sel_timer = m.wire('sel_timer', 1);
  const sel_video_reg = m.wire('sel_video_reg', 1);
  const sel_video_oam = m.wire('sel_video_oam', 1);
  const video_wr = m.wire('video_wr', 1);
  const video_addr = m.wire('video_addr', 8);
  const timer_wr = m.wire('timer_wr', 1);
  const timer_addr = m.wire('timer_addr', 2);
  const sel_joy = m.wire('sel_joy', 1);
  const sel_sb = m.wire('sel_sb', 1);
  const sel_sc = m.wire('sel_sc', 1);
  const sel_rom = m.wire('sel_rom', 1);
  const sel_cram = m.wire('sel_cram', 1);
  const sel_vram = m.wire('sel_vram', 1);
  const sel_ie = m.wire('sel_ie', 1);
  const sel_if = m.wire('sel_if', 1);
  const sel_wram = m.wire('sel_wram', 1);
  const sel_zpram = m.wire('sel_zpram', 1);
  const sel_audio = m.wire('sel_audio', 1);
  const sel_ext_bus = m.wire('sel_ext_bus', 1);
  const sel_boot_rom = m.wire('sel_boot_rom', 1);
  const sel_ff50 = m.wire('sel_ff50', 1);

  // Register file
  const boot_rom_enabled = m.wire('boot_rom_enabled', 1);
  const wram_bank = m.wire('wram_bank', 3);
  const vram_bank = m.wire('vram_bank', 1);
  const if_r = m.wire('if_r', 5);
  const ie_r = m.wire('ie_r', 8);
  const cpu_speed = m.wire('cpu_speed', 1);
  const ce_cpu = m.wire('ce_cpu', 1);
  const cpu_stop = m.wire('cpu_stop', 1);
  const stopped = m.wire('stopped', 1);
  const sel_key1 = m.wire('sel_key1', 1);
  const prepare_switch = m.wire('prepare_switch', 1);

  // Interrupt signals
  const irq_n = m.wire('irq_n', 1);
  const irq_ack = m.wire('irq_ack', 1);
  const previous_ack = m.wire('previous_ack', 1);
  const previous_irqs = m.wire('previous_irqs', 4);
  const irq_vec = m.wire('irq_vec', 8);
  const video_irq = m.wire('video_irq', 1);
  const vblank_irq = m.wire('vblank_irq', 1);
  const timer_irq = m.wire('timer_irq', 1);
  const serial_irq = m.wire('serial_irq', 1);
  const joypad_irq = m.wire('joypad_irq', 1);
  const joy_din_sampled = m.wire('joy_din_sampled', 4);
  const joy_din_prev = m.wire('joy_din_prev', 4);

  // Data outputs from subsystems
  const joy_do = m.wire('joy_do', 8);
  const sb_o = m.wire('sb_o', 8);
  const sc_o = m.wire('sc_o', 8);
  const sc_start_o = m.wire('sc_start_o', 1);
  const sc_int_clock_o = m.wire('sc_int_clock_o', 1);
  const sc_start_in = m.wire('sc_start_in', 1);
  const sc_int_clock_in = m.wire('sc_int_clock_in', 1);
  const timer_do = m.wire('timer_do', 8);
  const video_do = m.wire('video_do', 8);
  const audio_address = m.wire('audio_address', 7);
  const audio_read = m.wire('audio_read', 1);
  const audio_write = m.wire('audio_write', 1);
  const audio_do = m.wire('audio_do', 8);
  const boot_do = m.wire('boot_do', 8);
  const vram_do = m.wire('vram_do', 8);
  const vram1_do = m.wire('vram1_do', 8);
  const vram1_wren_cpu = m.wire('vram1_wren_cpu', 1);
  const vram1_data_ppu = m.wire('vram1_data_ppu', 8);
  const sel_vbk = m.wire('sel_vbk', 1);
  const dma_data = m.wire('dma_data', 8);
  const dma_wram_addr = m.wire('dma_wram_addr', 15);
  const dma_wram_data = m.wire('dma_wram_data', 8);
  const zpram_do = m.wire('zpram_do', 8);
  const zpram_addr = m.wire('zpram_addr', 7);
  const zpram_wren = m.wire('zpram_wren', 1);
  const wram_do = m.wire('wram_do', 8);
  const wram_addr = m.wire('wram_addr', 15);
  const wram_wren = m.wire('wram_wren', 1);
  const hdma_do = m.wire('hdma_do', 8);

  // OAM/VRAM access control
  const oam_cpu_allow = m.wire('oam_cpu_allow', 1);
  const vram_cpu_allow = m.wire('vram_cpu_allow', 1);

  // DMA signals
  const dma_addr = m.wire('dma_addr', 16);
  const dma_rd = m.wire('dma_rd', 1);
  const hdma_rd = m.wire('hdma_rd', 1);
  const hdma_active = m.wire('hdma_active', 1);
  const hdma_source_addr = m.wire('hdma_source_addr', 16);
  const hdma_target_addr = m.wire('hdma_target_addr', 16);

  // External bus signals
  const ext_bus_di = m.wire('ext_bus_di', 8);
  const ext_bus_rd = m.wire('ext_bus_rd', 1);
  const ext_bus_wr = m.wire('ext_bus_wr', 1);
  const ext_bus_wram_sel = m.wire('ext_bus_wram_sel', 1);
  const ext_bus_cram_sel = m.wire('ext_bus_cram_sel', 1);
  const ext_bus_rom_sel = m.wire('ext_bus_rom_sel', 1);

  // VRAM interface signals
  const vram_addr_cpu = m.wire('vram_addr_cpu', 13);
  const vram_wren_cpu = m.wire('vram_wren_cpu', 1);
  const vram_addr_ppu = m.wire('vram_addr_ppu', 13);
  const vram_data_ppu = m.wire('vram_data_ppu', 8);

  // Reset signal (active-low for CPU)
  const reset_n = m.wire('reset_n', 1);

  // Sub-component instances
  const cpu = m.instance('cpu', SM83);
  const timer_unit = m.instance('timer_unit', Timer);
  const video_unit = m.instance('video_unit', Video, { reset_lcdc: 0 });
  const audio_unit = m.instance('audio_unit', Sound);
  const hdma_unit = m.instance('hdma_unit', HDMA);
  const link_unit = m.instance('link_unit', Link);

  // Memory instances
  const vram0 = m.instance('vram0', DPRAM, { addr_width: 0xd });
  const vram1 = m.instance('vram1', DPRAM, { addr_width: 0xd });
  const wram = m.instance('wram', DPRAM, { addr_width: 0xf });
  const zpram = m.instance('zpram', DPRAM, { addr_width: 7 });
  const joy_din_sampled_reset = reset.asUInt().asUInt().asAsyncReset();

  const cpu_speed_reg = m.dontTouch(
    m.reg('cpu_speed_reg', 1, {
      clock: clk_sys.asUInt().asClock(),
      reset: joy_din_sampled_reset,
      init: m.lit(0, 1),
    })
  );
  const prepare_switch_reg = m.dontTouch(
    m.reg('prepare_switch_reg', 1, {
      clock: clk_sys.asUInt().asClock(),
      reset: joy_din_sampled_reset,
      init: m.lit(0, 1),
    })
  );
  const stopped_reg = m.dontTouch(
    m.reg('stopped_reg', 1, {
      clock: clk_sys.asUInt().asClock(),
      reset: joy_din_sampled_reset,
      init: m.lit(0, 1),
    })
  );
  const joy_p54_reg = m.dontTouch(
    m.reg('joy_p54_reg', 2, {
      clock: clk_sys.asUInt().asClock(),
      reset: joy_din_sampled_reset,
      init: m.lit(0, 2),
    })
  );
  const vram_bank_reg = m.dontTouch(
    m.reg('vram_bank_reg', 1, {
      clock: clk_sys.asUInt().asClock(),
      reset: joy_din_sampled_reset,
      init: m.lit(0, 1),
    })
  );

  // Boot ROM enable (disabled by writing to FF50) Disable boot ROM on any write to FF50 (MiSTer boot ROM writes 0, original writes non-zero)
  const boot_rom_enabled_reg = m.dontTouch(
    m.reg('boot_rom_enabled_reg', 1, {
      clock: clk_sys.asUInt().asClock(),
      reset: joy_din_sampled_reset,
      init: m.lit(1, 1),
    })
  );
  const ie_r_reg = m.dontTouch(
    m.reg('ie_r_reg', 8, { clock: clk_sys.asUInt().asClock(), reset: joy_din_sampled_reset, init: m.lit(0, 8) })
  );
  const previous_irqs_reg = m.dontTouch(
    m.reg('previous_irqs_reg', 4, {
      clock: clk_sys.asUInt().asClock(),
      reset: joy_din_sampled_reset,
      init: m.lit(0, 4),
    })
  );
  const previous_ack_reg = m.dontTouch(
    m.reg('previous_ack_reg', 1, {
      clock: clk_sys.asUInt().asClock(),
      reset: joy_din_sampled_reset,
      init: m.lit(0, 1),
    })
  );
  const if_r_reg = m.dontTouch(
    m.reg('if_r_reg', 5, { clock: clk_sys.asUInt().asClock(), reset: joy_din_sampled_reset, init: m.lit(0, 5) })
  );
  const joy_din_prev_reg = m.dontTouch(
    m.reg('joy_din_prev_reg', 4, {
      clock: clk_sys.asUInt().asClock(),
      reset: joy_din_sampled_reset,
      init: m.lit(0xf, 4),
    })
  );
  const joy_din_sampled_reg = m.dontTouch(
    m.reg('joy_din_sampled_reg', 4, {
      clock: clk_sys.asUInt().asClock(),
      reset: joy_din_sampled_reset,
      init: m.lit(0xf, 4),
    })
  );

  // Clock distribution
  cpu.field('clk').connect(clk_sys);
  timer_unit.field('clk_sys').connect(clk_sys);
  video_unit.field('clk').connect(clk_sys);
  audio_unit.field('clk').connect(clk_sys);
  hdma_unit.field('clk').connect(clk_sys);
  link_unit.field('clk_sys').connect(clk_sys);
  vram0.field('clock_a').connect(clk_sys);
  vram0.field('clock_b').connect(clk_sys);
  vram1.field('clock_a').connect(clk_sys);
  vram1.field('clock_b').connect(clk_sys);
  wram.field('clock_a').connect(clk_sys);
  wram.field('clock_b').connect(clk_sys);
  zpram.field('clock_a').connect(clk_sys);
  zpram.field('clock_b').connect(clk_sys);

  // Reset distribution
  timer_unit.field('reset').connect(reset);

  // VRAM0 Port A (CPU side - read/write)
  vram0.field('address_a').connect(vram_addr_cpu);
  vram0.field('wren_a').connect(vram_wren_cpu);
  vram0.field('data_a').connect(cpu_do);
  vram_do.connect(vram0.field('q_a'));

  // VRAM0 Port B (PPU side - read only)
  vram0.field('address_b').connect(vram_addr_ppu);
  vram_data_ppu.connect(vram0.field('q_b'));

  // GBC attributes and tile data are fetched in parallel with bank 0.
  vram1.field('address_a').connect(vram_addr_cpu);
  vram1.field('wren_a').connect(vram1_wren_cpu);
  vram1.field('data_a').connect(cpu_do);
  vram1_do.connect(vram1.field('q_a'));
  vram1.field('address_b').connect(vram_addr_ppu);
  vram1_data_ppu.connect(vram1.field('q_b'));

  // ZPRAM (High RAM $FF80-$FFFE) - CPU read/write
  zpram.field('address_a').connect(zpram_addr);
  zpram.field('wren_a').connect(zpram_wren);
  zpram.field('data_a').connect(cpu_do);
  zpram_do.connect(zpram.field('q_a'));
  wram.field('address_a').connect(wram_addr);
  wram.field('wren_a').connect(wram_wren);
  wram.field('data_a').connect(cpu_do);
  wram_do.connect(wram.field('q_a'));
  wram.field('address_b').connect(dma_wram_addr);
  dma_wram_data.connect(wram.field('q_b'));

  // CPU connections
  cpu_addr.connect(cpu.field('addr_bus'));
  cpu_do.connect(cpu.field('data_out'));
  cpu.field('data_in').connect(cpu_di);
  cpu_wr_n.connect(cpu.field('wr_n'));
  cpu_rd_n.connect(cpu.field('rd_n'));
  cpu_iorq_n.connect(cpu.field('iorq_n'));
  cpu_m1_n.connect(cpu.field('m1_n'));
  cpu_mreq_n.connect(cpu.field('mreq_n'));
  cpu.field('clken').connect(cpu_clken);
  cpu.field('int_n').connect(irq_n);
  cpu.field('is_gbc').connect(is_gbc);
  cpu.field('reset_n').connect(reset_n);
  debug_halt_n.connect(cpu.field('halt_n'));
  cpu_stop.connect(cpu.field('stop_out'));
  debug_cpu_pc.connect(cpu.field('debug_pc'));
  debug_cpu_acc.connect(cpu.field('debug_acc'));
  debug_f.connect(cpu.field('debug_f'));
  debug_b.connect(cpu.field('debug_b'));
  debug_c.connect(cpu.field('debug_c'));
  debug_d.connect(cpu.field('debug_d'));
  debug_e.connect(cpu.field('debug_e'));
  debug_h.connect(cpu.field('debug_h'));
  debug_l.connect(cpu.field('debug_l'));
  debug_sp.connect(cpu.field('debug_sp'));
  debug_ir.connect(cpu.field('debug_ir'));
  debug_save_alu.connect(cpu.field('debug_save_alu'));
  debug_t_state.connect(cpu.field('debug_t_state'));
  debug_m_cycle.connect(cpu.field('debug_m_cycle'));
  debug_alu_flags.connect(cpu.field('debug_alu_flags'));
  debug_clken.connect(cpu.field('debug_clken'));
  debug_alu_op.connect(cpu.field('debug_alu_op'));
  debug_bus_a.connect(cpu.field('debug_bus_a'));
  debug_bus_b.connect(cpu.field('debug_bus_b'));
  debug_alu_result.connect(cpu.field('debug_alu_result'));
  debug_z_flag.connect(cpu.field('debug_z_flag'));
  debug_bus_a_zero.connect(cpu.field('debug_bus_a_zero'));
  debug_const_one.connect(cpu.field('debug_const_one'));

  // Timer connections
  timer_unit.field('ce').connect(ce_cpu);
  timer_unit.field('cpu_sel').connect(sel_timer);
  timer_unit.field('cpu_addr').connect(timer_addr);
  timer_unit.field('cpu_wr').connect(timer_wr);
  timer_unit.field('cpu_di').connect(cpu_do);
  timer_irq.connect(timer_unit.field('irq'));
  timer_do.connect(timer_unit.field('cpu_do'));

  // Video clock enables
  video_unit.field('ce').connect(ce);
  video_unit.field('ce_n').connect(ce_n);
  video_unit.field('ce_cpu').connect(ce_cpu);
  video_unit.field('is_gbc').connect(is_gbc);
  video_unit.field('isGBC_mode').connect(is_gbc);
  video_unit.field('reset').connect(reset);
  video_unit.field('megaduck').connect(megaduck);
  video_unit.field('boot_rom_en').connect(boot_rom_enabled);
  video_unit.field('extra_spr_en').connect(extra_spr_en);

  // Video CPU interface
  video_unit.field('cpu_sel_oam').connect(sel_video_oam);
  video_unit.field('cpu_sel_reg').connect(sel_video_reg);
  video_unit.field('cpu_addr').connect(video_addr);
  video_unit.field('cpu_wr').connect(video_wr);
  video_unit.field('cpu_di').connect(cpu_do);

  // Video VRAM interface (PPU reads tiles from VRAM)
  vram_addr_ppu.connect(video_unit.field('vram_addr'));
  video_unit.field('vram_data').connect(vram_data_ppu);
  video_unit.field('vram1_data').connect(vram1_data_ppu);
  video_unit.field('dma_data').connect(dma_data);

  // Video connections
  video_irq.connect(video_unit.field('irq'));
  vblank_irq.connect(video_unit.field('vblank_irq'));
  video_do.connect(video_unit.field('cpu_do'));
  lcd_on.connect(video_unit.field('lcd_on'));
  lcd_clkena.connect(video_unit.field('lcd_clkena'));
  lcd_data.connect(video_unit.field('lcd_data'));
  lcd_data_gb.connect(video_unit.field('lcd_data_gb'));
  lcd_mode.connect(video_unit.field('mode'));
  lcd_vsync.connect(video_unit.field('lcd_vsync'));
  oam_cpu_allow.connect(video_unit.field('oam_cpu_allow'));
  vram_cpu_allow.connect(video_unit.field('vram_cpu_allow'));
  dma_rd.connect(video_unit.field('dma_rd'));
  dma_addr.connect(video_unit.field('dma_addr'));

  // Audio connections
  audio_unit.field('ce').connect(ce_2x);
  audio_unit.field('reset').connect(reset);
  audio_unit.field('is_gbc').connect(is_gbc);
  audio_unit.field('remove_pops').connect(audio_no_pops);
  audio_unit.field('s1_read').connect(audio_read);
  audio_unit.field('s1_write').connect(audio_write);
  audio_unit.field('s1_addr').connect(audio_address);
  audio_unit.field('s1_writedata').connect(cpu_do);
  audio_l.connect(audio_unit.field('snd_left'));
  audio_r.connect(audio_unit.field('snd_right'));
  audio_do.connect(audio_unit.field('s1_readdata'));

  // HDMA connections (GBC)
  hdma_rd.connect(hdma_unit.field('hdma_rd'));
  hdma_active.connect(hdma_unit.field('hdma_active'));
  hdma_source_addr.connect(hdma_unit.field('hdma_source_addr'));
  hdma_target_addr.connect(hdma_unit.field('hdma_target_addr'));
  hdma_do.connect(hdma_unit.field('dout'));

  // Link port connections
  sb_o.connect(link_unit.field('sb'));
  sc_start_o.connect(link_unit.field('sc_start'));
  sc_int_clock_o.connect(link_unit.field('sc_int_clock'));
  serial_irq.connect(link_unit.field('serial_irq'));
  serial_clk_out.connect(link_unit.field('serial_clk_out'));
  serial_data_out.connect(link_unit.field('serial_data_out'));
  link_unit.field('ce').connect(ce_cpu);
  link_unit.field('rst').connect(reset);
  link_unit.field('sel_sb').connect(sel_sb);
  link_unit.field('sel_sc').connect(sel_sc);
  link_unit.field('cpu_wr_n').connect(cpu_wr_n);
  link_unit.field('sb_in').connect(cpu_do);
  link_unit.field('sc_start_in').connect(sc_start_in);
  link_unit.field('sc_int_clock_in').connect(sc_int_clock_in);
  link_unit.field('serial_clk_in').connect(serial_clk_in);
  link_unit.field('serial_data_in').connect(serial_data_in);
  cpu.field('wait_n').connect(m.lit(0, 1));
  cpu.field('nmi_n').connect(m.lit(1, 1));
  cpu.field('busrq_n').connect(m.lit(1, 1));
  video_unit.field('extra_wait').connect(m.lit(0, 1));
  video_unit.field('savestate_oamram_addr').connect(m.lit(0, 1));
  video_unit.field('savestate_oamram_wren').connect(m.lit(0, 1));
  video_unit.field('savestate_oamram_write_data').connect(m.lit(0, 1));
  hdma_unit.field('reset').connect(m.lit(0, 1));
  hdma_unit.field('ce').connect(m.lit(0, 1));
  hdma_unit.field('speed').connect(m.lit(0, 1));
  hdma_unit.field('sel_reg').connect(m.lit(0, 1));
  hdma_unit.field('addr').connect(m.lit(0, 1));
  hdma_unit.field('wr').connect(m.lit(0, 1));
  hdma_unit.field('din').connect(m.lit(0, 1));
  hdma_unit.field('lcd_mode').connect(m.lit(0, 1));
  vram0.field('wren_b').connect(m.lit(0, 1));
  vram0.field('data_b').connect(m.lit(0, 1));
  vram1.field('wren_b').connect(m.lit(0, 1));
  vram1.field('data_b').connect(m.lit(0, 1));
  wram.field('wren_b').connect(m.lit(0, 1));
  wram.field('data_b').connect(m.lit(0, 1));
  zpram.field('address_b').connect(m.lit(0, 1));
  zpram.field('wren_b').connect(m.lit(0, 1));
  zpram.field('data_b').connect(m.lit(0, 1));
  const switch_signal = cpu_clken.and(cpu_stop).and(is_gbc).and(prepare_switch);
  cpu_speed_reg.connect(cpu_speed.xor(switch_signal));
  const write = ce_cpu.and(cpu_mreq_n.not()).and(cpu_wr_n.not());
  prepare_switch_reg.connect(
    switch_signal.mux(m.lit(0, 1), write.and(sel_key1).mux(cpu_do.bits(0), prepare_switch))
  );
  stopped_reg.connect(
    cpu_clken
      .and(cpu_stop)
      .mux(switch_signal.not(), ce.and(joy_din.neq(m.lit(0xf, 4))).mux(m.lit(0, 1), stopped))
  );
  joy_p54_reg.connect(write.and(sel_joy).mux(cpu_do.bits(5, 4), joy_p54));
  vram_bank_reg.connect(write.and(sel_vbk).mux(cpu_do.bits(0), vram_bank));
  boot_rom_enabled_reg.connect(
    ce_cpu
      .and(cpu_addr.eq(m.lit(0xff50, 16)))
      .and(cpu_wr_n.not())
      .mux(m.lit(0, 1), boot_rom_enabled)
  );
  ie_r_reg.connect(ce_cpu.and(sel_ie).and(cpu_wr_n.not()).mux(cpu_do, ie_r));
  const irqs = serial_irq.cat(timer_irq).cat(video_irq).cat(vblank_irq);
  previous_irqs_reg.connect(ce_cpu.mux(irqs, previous_irqs));
  previous_ack_reg.connect(ce_cpu.mux(irq_ack, previous_ack));
  const if_r_reg_choice = if_r
    .bits(2)
    .and(ie_r.bits(2))
    .asUInt()
    .mux(
      m.lit(4, 5),
      if_r
        .bits(3)
        .and(ie_r.bits(3))
        .asUInt()
        .mux(m.lit(8, 5), if_r.bits(4).and(ie_r.bits(4)).asUInt().mux(m.lit(0x10, 5), m.lit(0, 5)))
    );
  const clear = previous_ack.and(irq_ack.not()).mux(
    if_r
      .bits(0)
      .and(ie_r.bits(0))
      .asUInt()
      .mux(m.lit(1, 5), if_r.bits(1).and(ie_r.bits(1)).asUInt().mux(m.lit(2, 5), if_r_reg_choice)),
    m.lit(0, 5)
  );
  if_r_reg.connect(
    write
      .and(sel_if)
      .mux(
        cpu_do.bits(4, 0),
        ce_cpu.mux(if_r.or(joypad_irq.cat(irqs.and(previous_irqs.not()))).and(clear.not()), if_r)
      )
  );
  joy_din_prev_reg.connect(ce.mux(joy_din_sampled, joy_din_prev));
  joy_din_sampled_reg.connect(ce.mux(joy_din, joy_din_sampled));

  // Invert reset for CPU (active-low reset_n from active-high reset input)
  reset_n.connect(reset.not());
  const sel_timer_asUInt = cpu_addr
    .bits(15, 4)
    .eq(m.lit(0xff0, 12))
    .and(cpu_addr.bits(3, 2).eq(m.lit(1, 2)))
    .asUInt();

  // Memory select signals (directly from gb.v lines 156-172)
  sel_timer.connect(sel_timer_asUInt);
  const sel_video_reg_enabled = is_gbc
    .and(cpu_addr.bits(15, 4).eq(m.lit(0xff6, 12)))
    .and(cpu_addr.bits(3, 0).geq(m.lit(8, 4)))
    .and(cpu_addr.bits(3, 0).leq(m.lit(0xc, 4)));
  const sel_video_reg_asUInt = cpu_addr.bits(15, 4).eq(m.lit(0xff4, 12)).or(sel_video_reg_enabled).asUInt();
  sel_video_reg.connect(sel_video_reg_asUInt);
  const sel_video_oam_asUInt = cpu_addr
    .bits(15, 8)
    .eq(m.lit(0xfe, 8))
    .and(cpu_addr.bits(7, 0).lt(m.lit(0xa0, 8)))
    .asUInt();
  sel_video_oam.connect(sel_video_oam_asUInt);
  const sel_key1_enabled = is_gbc.and(cpu_addr.eq(m.lit(0xff4d, 16)));
  sel_key1.connect(sel_key1_enabled);
  const sel_vbk_enabled = is_gbc.and(cpu_addr.eq(m.lit(0xff4f, 16)));
  sel_vbk.connect(sel_vbk_enabled);

  // Video write interface - PPU needs low byte of address and write enable
  video_addr.connect(cpu_addr.bits(7, 0));
  video_wr.connect(
    sel_video_reg_asUInt.or(sel_video_oam_asUInt.and(oam_cpu_allow)).and(cpu_mreq_n.not()).and(cpu_wr_n.not())
  );

  // Timer write interface - Timer needs 2-bit address and write enable
  timer_addr.connect(cpu_addr.bits(1, 0));
  timer_wr.connect(cpu_wr_n.not());
  sel_joy.connect(cpu_addr.eq(m.lit(0xff00, 16)));
  sel_sb.connect(cpu_addr.eq(m.lit(0xff01, 16)));
  sel_sc.connect(cpu_addr.eq(m.lit(0xff02, 16)));
  sc_start_in.connect(cpu_do.bits(7));
  sc_int_clock_in.connect(cpu_do.bits(0));
  const sc_o_part = sc_start_o.cat(m.lit(0x3f, 6)).cat(sc_int_clock_o);
  sc_o.connect(sc_o_part);
  sel_rom.connect(cpu_addr.bits(15).not().asUInt());
  const sel_cram_match = cpu_addr.bits(15, 13).eq(m.lit(5, 3));
  sel_cram.connect(sel_cram_match);
  const sel_vram_match = cpu_addr.bits(15, 13).eq(m.lit(4, 3));
  sel_vram.connect(sel_vram_match);
  sel_ie.connect(cpu_addr.eq(m.lit(0xffff, 16)));
  sel_if.connect(cpu_addr.eq(m.lit(0xff0f, 16)));
  const sel_wram_asUInt = cpu_addr
    .bits(15, 14)
    .eq(m.lit(3, 2))
    .and(cpu_addr.bits(13, 9).eq(m.lit(0x1f, 5)).not().asUInt())
    .asUInt();
  sel_wram.connect(sel_wram_asUInt);
  const sel_zpram_asUInt = cpu_addr
    .bits(15, 7)
    .eq(m.lit(0x1ff, 9))
    .and(cpu_addr.neq(m.lit(0xffff, 16)))
    .asUInt();
  sel_zpram.connect(sel_zpram_asUInt);
  const sel_audio_match = cpu_addr
    .bits(7, 5)
    .eq(m.lit(1, 3))
    .or(cpu_addr.bits(7, 4).eq(m.lit(1, 4)))
    .asUInt()
    .or(cpu_addr.bits(7, 0).eq(m.lit(0x76, 8)))
    .asUInt()
    .or(cpu_addr.bits(7, 0).eq(m.lit(0x77, 8)));
  const sel_audio_asUInt = cpu_addr.bits(15, 8).eq(m.lit(0xff, 8)).and(sel_audio_match.asUInt()).asUInt();
  sel_audio.connect(sel_audio_asUInt);

  // Sound exposes offsets from FF10, including CGB PCM at 66/67.
  audio_address.connect(cpu_addr.bits(6, 0).subWrap(m.lit(0x10, 7)));
  audio_read.connect(sel_audio_asUInt.and(cpu_mreq_n.not()).and(cpu_rd_n.not()));
  audio_write.connect(sel_audio_asUInt.and(cpu_mreq_n.not()).and(cpu_wr_n.not()));
  const sel_ext_bus_match = cpu_addr.bits(15).not().asUInt().or(sel_cram_match).or(sel_wram_asUInt);
  sel_ext_bus.connect(sel_ext_bus_match);
  const sel_ff50_enabled = boot_rom_enabled.and(cpu_addr.eq(m.lit(0xff50, 16)));

  // MiSTer exposes the boot options only while the firmware is mapped.
  sel_ff50.connect(sel_ff50_enabled);
  const sel_boot_rom_enabled = boot_rom_enabled.and(cpu_addr.bits(15, 8).eq(m.lit(0, 8))).and(megaduck.not());
  sel_boot_rom.connect(sel_boot_rom_enabled);

  // Boot ROM address (lower 8 bits for DMG 256-byte boot ROM)
  boot_rom_addr.connect(cpu_addr.bits(7, 0));

  // Boot ROM data comes from external input (Verilator provides this)
  boot_do.connect(boot_rom_do);
  const ce_cpu_enabled = cpu_speed.mux(ce_2x, ce).and(stopped.not());

  // KEY1 switches the CPU, timer, serial and DMA clock domains. The PPU continues to count 456 display dots at the normal rate.
  ce_cpu.connect(ce_cpu_enabled);
  cpu_clken.connect(is_gbc.and(hdma_active).and(cpu_rd_n).and(cpu_wr_n).not().and(ce_cpu_enabled));
  const irq_ack_enabled = cpu_iorq_n.not().and(cpu_m1_n.not());

  // IRQ acknowledge
  irq_ack.connect(irq_ack_enabled);
  const irq_vec_choice = if_r
    .bits(2)
    .and(ie_r.bits(2))
    .asUInt()
    .mux(
      m.lit(0x50, 8),
      if_r
        .bits(3)
        .and(ie_r.bits(3))
        .asUInt()
        .mux(m.lit(0x58, 8), if_r.bits(4).and(ie_r.bits(4)).asUInt().mux(m.lit(0x60, 8), m.lit(0, 8)))
    );
  const irq_vec_choice_2 = if_r
    .bits(0)
    .and(ie_r.bits(0))
    .asUInt()
    .mux(m.lit(0x40, 8), if_r.bits(1).and(ie_r.bits(1)).asUInt().mux(m.lit(0x48, 8), irq_vec_choice));

  // IRQ vector priority
  irq_vec.connect(irq_vec_choice_2);

  // IRQ active when any enabled interrupt is pending
  irq_n.connect(ie_r.bits(4, 0).and(if_r).orR().not().asUInt());
  const cpu_di_choice = sel_zpram_asUInt.mux(
    zpram_do,
    cpu_addr
      .eq(m.lit(0xffff, 16))
      .mux(ie_r, sel_ff50_enabled.mux(m.lit(0, 6).cat(fast_boot_en).cat(boot_gba_en), m.lit(0xff, 8)))
  );
  const cpu_di_choice_2 = sel_wram_asUInt.mux(
    wram_do,
    sel_ext_bus_match.mux(
      ext_bus_di,
      sel_vram_match.and(vram_cpu_allow).mux(is_gbc.and(vram_bank).mux(vram1_do, vram_do), cpu_di_choice)
    )
  );
  const cpu_di_choice_3 = sel_video_oam_asUInt
    .and(oam_cpu_allow)
    .mux(video_do, sel_audio_asUInt.mux(audio_do, sel_boot_rom_enabled.mux(boot_rom_do, cpu_di_choice_2)));
  const cpu_di_choice_4 = sel_key1_enabled.mux(
    cpu_speed.cat(m.lit(0x3f, 6)).cat(prepare_switch),
    sel_vbk_enabled.mux(m.lit(0x7f, 7).cat(vram_bank), sel_video_reg_asUInt.mux(video_do, cpu_di_choice_3))
  );
  const cpu_di_choice_5 = cpu_addr
    .eq(m.lit(0xff00, 16))
    .mux(
      joy_do,
      cpu_addr
        .eq(m.lit(0xff01, 16))
        .mux(
          sb_o,
          cpu_addr.eq(m.lit(0xff02, 16)).mux(sc_o_part, sel_timer_asUInt.mux(timer_do, cpu_di_choice_4))
        )
    );

  // CPU data input mux (priority-encoded)
  cpu_di.connect(
    irq_ack_enabled.mux(
      irq_vec_choice_2,
      cpu_addr.eq(m.lit(0xff0f, 16)).mux(m.lit(7, 3).cat(if_r), cpu_di_choice_5)
    )
  );

  // Joypad output
  joy_do.connect(m.lit(3, 2).cat(joy_p54).cat(joy_din));
  joypad_irq.connect(joy_din_prev.and(joy_din_sampled.not()).orR());

  // Speed output (GBC)
  speed.connect(cpu_speed);
  const dma_cart = dma_rd.and(
    dma_addr
      .bits(15)
      .not()
      .asUInt()
      .or(dma_addr.bits(15, 13).eq(m.lit(5, 3)))
      .asUInt()
  );
  dma_on.connect(dma_cart);
  ext_bus_addr.connect(dma_cart.mux(dma_addr.bits(14, 0), cpu_addr.bits(14, 0)));
  ext_bus_a15.connect(dma_cart.mux(dma_addr.bits(15), cpu_addr.bits(15)));
  const cpu_cart = cpu_addr.bits(15).not().asUInt().or(sel_cram_match).and(cpu_mreq_n.not());
  cart_rd.connect(dma_cart.or(cpu_cart.and(cpu_rd_n.not())));
  cart_wr.connect(dma_cart.not().and(cpu_cart).and(cpu_wr_n.not()));
  cart_di.connect(cpu_do);
  ext_bus_di.connect(cart_do);
  const dma_vram = dma_rd.and(dma_addr.bits(15, 13).eq(m.lit(4, 3)));
  vram_addr_cpu.connect(dma_vram.mux(dma_addr.bits(12, 0), cpu_addr.bits(12, 0)));
  const vram_write = sel_vram_match
    .and(cpu_mreq_n.not())
    .and(cpu_wr_n.not())
    .and(vram_cpu_allow)
    .and(ce_cpu_enabled)
    .and(dma_vram.not());
  vram_wren_cpu.connect(vram_write.and(is_gbc.and(vram_bank).not()));
  vram1_wren_cpu.connect(vram_write.and(is_gbc.and(vram_bank)));
  dma_data.connect(
    dma_cart.mux(cart_do, dma_vram.mux(is_gbc.and(vram_bank).mux(vram1_do, vram_do), dma_wram_data))
  );

  // ZPRAM CPU interface CPU addresses 0xFF80-0xFFFE map to ZPRAM addresses 0x00-0x7E (127 bytes)
  zpram_addr.connect(cpu_addr.bits(6, 0));
  zpram_wren.connect(sel_zpram_asUInt.and(cpu_wr_n.not()).and(cpu_mreq_n.not()).and(ce_cpu_enabled));
  const wram_bank_eff = wram_bank.eq(m.lit(0, 3)).mux(m.lit(1, 3), wram_bank);
  wram_addr.connect(
    cpu_addr.bits(12).mux(wram_bank_eff.cat(cpu_addr.bits(11, 0)), m.lit(0, 3).cat(cpu_addr.bits(11, 0)))
  );
  dma_wram_addr.connect(dma_addr.bits(12).mux(wram_bank_eff, m.lit(0, 3)).cat(dma_addr.bits(11, 0)));

  // WRAM write enable (when sel_wram active and CPU writes)
  wram_wren.connect(sel_wram_asUInt.and(cpu_wr_n.not()).and(cpu_mreq_n.not()).and(ce_cpu_enabled));
  cpu_speed.connect(cpu_speed_reg);
  prepare_switch.connect(prepare_switch_reg);
  stopped.connect(stopped_reg);
  joy_p54.connect(joy_p54_reg);
  vram_bank.connect(vram_bank_reg);
  boot_rom_enabled.connect(boot_rom_enabled_reg);
  ie_r.connect(ie_r_reg);
  previous_irqs.connect(previous_irqs_reg);
  previous_ack.connect(previous_ack_reg);
  if_r.connect(if_r_reg);
  joy_din_prev.connect(joy_din_prev_reg);
  joy_din_sampled.connect(joy_din_sampled_reg);

  // WRAM/Cart RAM chip select
  nCS.connect(m.lit(0, 1));
  gg_available.connect(m.lit(0, 1));

  // Serial port
  sc_int_clock2.connect(m.lit(0, 1));
  sleep_savestate.connect(m.lit(0, 1));

  // External savestate interface
  save_state_ext_din.connect(m.lit(0, 1));
  save_state_ext_adr.connect(m.lit(0, 1));
  save_state_ext_wren.connect(m.lit(0, 1));
  save_state_ext_rst.connect(m.lit(0, 1));
  save_state_ext_load.connect(m.lit(0, 1));

  // Cart RAM savestate interface
  savestate_cram_addr.connect(m.lit(0, 1));
  savestate_cram_wren.connect(m.lit(0, 1));
  savestate_cram_write_data.connect(m.lit(0, 1));

  // Save out interface
  save_out_din.connect(m.lit(0, 1));
  save_out_adr.connect(m.lit(0, 1));
  save_out_rnw.connect(m.lit(0, 1));
  save_out_ena.connect(m.lit(0, 1));
  save_out_be.connect(m.lit(0, 1));
  wram_bank.connect(m.lit(0, 1));
  ext_bus_rd.connect(m.lit(0, 1));
  ext_bus_wr.connect(m.lit(0, 1));
  ext_bus_wram_sel.connect(m.lit(0, 1));
  ext_bus_cram_sel.connect(m.lit(0, 1));
  ext_bus_rom_sel.connect(m.lit(0, 1));
});
