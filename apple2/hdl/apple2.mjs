// Apple2 from circt-rb-examples, apple2/hdl/apple2.rb.

import { defineModule } from '@circt/circt';
import { CharacterROM } from './character-rom.mjs';
import { CPU6502 } from './cpu6502.mjs';
import { DiskII } from './disk-ii.mjs';
import { Keyboard } from './keyboard.mjs';
import { SpeakerToggle } from './speaker-toggle.mjs';
import { TimingGenerator } from './timing-generator.mjs';
import { VideoGenerator } from './video-generator.mjs';

export const Apple2 = defineModule('apple2_apple2', (m) => {
  const clk_14m = m.input('clk_14m', 1);
  const flash_clk = m.input('flash_clk', 1);
  const reset = m.input('reset', 1);
  const ram_addr = m.output('ram_addr', 16);
  const ram_we = m.output('ram_we', 1);
  const d = m.output('d', 8);
  const ram_do = m.input('ram_do', 8);
  const pd = m.input('pd', 8);
  const video = m.output('video', 1);
  const color_line = m.output('color_line', 1);
  const hbl = m.output('hbl', 1);
  const vbl = m.output('vbl', 1);
  const ps2_clk = m.input('ps2_clk', 1);
  const ps2_data = m.input('ps2_data', 1);
  const read_key = m.output('read_key', 1);

  // Internal keyboard data wire (from Keyboard component)
  const k = m.wire('k', 8);
  const speaker = m.output('speaker', 1);
  const gameport = m.input('gameport', 8);
  const pdl_strobe = m.output('pdl_strobe', 1);
  const stb = m.output('stb', 1);
  const io_select = m.output('io_select', 8);
  const device_select = m.output('device_select', 8);
  const an = m.output('an', 4);
  const clk_2m = m.output('clk_2m', 1);
  const pre_phase_zero = m.output('pre_phase_zero', 1);
  const pc_debug = m.output('pc_debug', 16);
  const opcode_debug = m.output('opcode_debug', 8);
  const a_debug = m.output('a_debug', 8);
  const x_debug = m.output('x_debug', 8);
  const y_debug = m.output('y_debug', 8);
  const s_debug = m.output('s_debug', 8);
  const p_debug = m.output('p_debug', 8);
  const cycle2_debug = m.output('cycle2_debug', 1);
  const pause = m.input('pause', 1);

  // Internal wires for clocks
  const clk_7m = m.wire('clk_7m', 1);
  const q3 = m.wire('q3', 1);
  const ras_n = m.wire('ras_n', 1);
  const cas_n = m.wire('cas_n', 1);
  const ax = m.wire('ax', 1);
  const phi0 = m.wire('phi0', 1);
  const pre_phi0 = m.wire('pre_phi0', 1);
  const color_ref = m.wire('color_ref', 1);

  // Internal wires for video
  const video_address = m.wire('video_address', 16);
  const h0 = m.wire('h0', 1);
  const va = m.wire('va', 1);
  const vb = m.wire('vb', 1);
  const vc = m.wire('vc', 1);
  const v2 = m.wire('v2', 1);
  const v4 = m.wire('v4', 1);
  const blank = m.wire('blank', 1);
  const ldps_n = m.wire('ldps_n', 1);
  const ld194_i = m.wire('ld194_i', 1);
  const hires = m.wire('hires', 1);

  // Sequential state registers
  const soft_switches = m.wire('soft_switches', 8);
  const speaker_select_latch = m.wire('speaker_select_latch', 1);
  const dl = m.wire('dl', 8);

  // Decoded soft switch signals
  const text_mode = m.wire('text_mode', 1);
  const mixed_mode = m.wire('mixed_mode', 1);
  const page2 = m.wire('page2', 1);
  const hires_mode = m.wire('hires_mode', 1);

  // CPU interface wires (internal)
  const cpu_addr = m.wire('cpu_addr', 16);
  const cpu_we = m.wire('cpu_we', 1);
  const cpu_dout = m.wire('cpu_dout', 8);
  const cpu_din = m.wire('cpu_din', 8);
  const cpu_enable = m.wire('cpu_enable', 1);

  // Interrupt signals (active low)
  const nmi_n = m.wire('nmi_n', 1);
  const irq_n = m.wire('irq_n', 1);
  const so_n = m.wire('so_n', 1);

  // Disk II interface wires
  const disk_io_select = m.wire('disk_io_select', 1);
  const disk_device_select = m.wire('disk_device_select', 1);
  const disk_dout = m.wire('disk_dout', 8);

  const main_rom = m.memory('main_rom', 8, { depth: 12288 });

  // Sub-components
  const timing = m.instance('timing', TimingGenerator);
  const video_gen = m.instance('video_gen', VideoGenerator);
  const char_rom = m.instance('char_rom', CharacterROM);
  const speaker_toggle = m.instance('speaker_toggle', SpeakerToggle);
  const cpu = m.instance('cpu', CPU6502);
  const disk = m.instance('disk', DiskII);
  const keyboard = m.instance('keyboard', Keyboard);
  const rom_addr_mapped = cpu_addr
    .bits(13)
    .and(cpu_addr.bits(12))
    .asUInt()
    .asUInt()
    .cat(cpu_addr.bits(12).not().asUInt().asUInt())
    .cat(cpu_addr.bits(11, 0));
  const rom_out = rom_addr_mapped.lt(m.lit(0x3000, 14));
  const main_rom_read = main_rom.read(rom_out.mux(rom_addr_mapped, m.lit(0, 1)), {
    clock: m.lit(false).asUInt().asClock(),
  });
  const speaker_select_latch_reset = reset.asUInt().asUInt().asAsyncReset();

  // RAM data latch (on rising edge of AX when CAS and RAS are low)
  const dl_reg = m.dontTouch(
    m.reg('dl_reg', 8, { clock: q3.asUInt().asClock(), reset: speaker_select_latch_reset, init: m.lit(0, 8) })
  );
  const soft_switches_reg = m.dontTouch(
    m.reg('soft_switches_reg', 8, {
      clock: q3.asUInt().asClock(),
      reset: speaker_select_latch_reset,
      init: m.lit(0, 8),
    })
  );
  const speaker_select_latch_reg = m.dontTouch(
    m.reg('speaker_select_latch_reg', 1, {
      clock: q3.asUInt().asClock(),
      reset: speaker_select_latch_reset,
      init: m.lit(0, 1),
    })
  );

  // Connect timing generator
  timing.field('clk_14m').connect(clk_14m);
  clk_7m.connect(timing.field('clk_7m'));
  q3.connect(timing.field('q3'));
  ras_n.connect(timing.field('ras_n'));
  cas_n.connect(timing.field('cas_n'));
  ax.connect(timing.field('ax'));
  phi0.connect(timing.field('phi0'));
  pre_phi0.connect(timing.field('pre_phi0'));
  color_ref.connect(timing.field('color_ref'));
  video_address.connect(timing.field('video_address'));
  h0.connect(timing.field('h0'));
  va.connect(timing.field('va'));
  vb.connect(timing.field('vb'));
  vc.connect(timing.field('vc'));
  v2.connect(timing.field('v2'));
  v4.connect(timing.field('v4'));
  hbl.connect(timing.field('hbl'));
  vbl.connect(timing.field('vbl'));
  blank.connect(timing.field('blank'));
  ldps_n.connect(timing.field('ldps_n'));
  ld194_i.connect(timing.field('ld194'));
  timing.field('text_mode').connect(text_mode);
  timing.field('page2').connect(page2);
  timing.field('hires').connect(hires);

  // Connect video generator
  video_gen.field('clk_14m').connect(clk_14m);
  video_gen.field('clk_7m').connect(clk_7m);
  video_gen.field('ax').connect(ax);
  video_gen.field('cas_n').connect(cas_n);
  video_gen.field('h0').connect(h0);
  video_gen.field('va').connect(va);
  video_gen.field('vb').connect(vb);
  video_gen.field('vc').connect(vc);
  video_gen.field('v2').connect(v2);
  video_gen.field('v4').connect(v4);
  video_gen.field('blank').connect(blank);
  video_gen.field('ldps_n').connect(ldps_n);
  video_gen.field('ld194').connect(ld194_i);
  video_gen.field('flash_clk').connect(flash_clk);
  video_gen.field('text_mode').connect(text_mode);
  video_gen.field('page2').connect(page2);
  video_gen.field('hires_mode').connect(hires_mode);
  video_gen.field('mixed_mode').connect(mixed_mode);
  video_gen.field('dl').connect(dl);
  hires.connect(video_gen.field('hires'));
  video.connect(video_gen.field('video'));
  color_line.connect(video_gen.field('color_line'));

  // Connect character ROM
  char_rom.field('clk').connect(clk_14m);

  // Connect speaker toggle
  speaker_toggle.field('clk').connect(q3);
  speaker_toggle.field('toggle').connect(speaker_select_latch);
  speaker.connect(speaker_toggle.field('speaker'));

  // Connect CPU
  cpu.field('clk').connect(q3);
  cpu.field('enable').connect(cpu_enable);
  cpu.field('reset').connect(reset);
  cpu.field('di').connect(cpu_din);
  cpu.field('nmi_n').connect(nmi_n);
  cpu.field('irq_n').connect(irq_n);
  cpu.field('so_n').connect(so_n);

  // CPU outputs
  cpu_addr.connect(cpu.field('addr'));
  cpu_we.connect(cpu.field('we'));
  cpu_dout.connect(cpu.field('do_out'));
  cycle2_debug.connect(cpu.field('debug_cycle2'));
  pc_debug.connect(cpu.field('debug_pc'));
  opcode_debug.connect(cpu.field('debug_opcode'));
  a_debug.connect(cpu.field('debug_a'));
  x_debug.connect(cpu.field('debug_x'));
  y_debug.connect(cpu.field('debug_y'));
  s_debug.connect(cpu.field('debug_s'));
  p_debug.connect(cpu.field('debug_p'));

  // Connect Disk II controller (slot 6)
  disk.field('clk_14m').connect(clk_14m);
  disk.field('clk_2m').connect(clk_2m);
  disk.field('pre_phase_zero').connect(pre_phi0);
  disk.field('io_select').connect(disk_io_select);
  disk.field('device_select').connect(disk_device_select);
  disk.field('reset').connect(reset);
  disk.field('a').connect(cpu_addr);
  disk.field('d_in').connect(cpu_dout);
  disk_dout.connect(disk.field('d_out'));

  // Connect Keyboard controller (PS/2 to ASCII)
  keyboard.field('clk_14m').connect(clk_14m);
  keyboard.field('reset').connect(reset);
  keyboard.field('ps2_clk').connect(ps2_clk);
  keyboard.field('ps2_data').connect(ps2_data);
  keyboard.field('read').connect(read_key);
  k.connect(keyboard.field('k'));
  char_rom.field('addr').connect(m.lit(0, 1));
  disk.field('ram_write_addr').connect(m.lit(0, 1));
  disk.field('ram_di').connect(m.lit(0, 1));
  disk.field('ram_we').connect(m.lit(0, 1));
  dl_reg.connect(ax.and(cas_n.not()).and(ras_n.not()).mux(ram_do, dl));
  const soft_switches_reg_asUInt = cpu_addr
    .bits(15, 12)
    .eq(m.lit(0xc, 4))
    .and(cpu_addr.bits(11, 8).eq(m.lit(0, 4)))
    .asUInt()
    .and(cpu_addr.bits(7, 4).eq(m.lit(5, 4)))
    .asUInt();
  const soft_switches_reg_match = soft_switches
    .and(m.lit(1, 8).shlWrap(cpu_addr.bits(3, 1)).not())
    .or(cpu_addr.bits(0).mux(m.lit(1, 8), m.lit(0, 8)).shlWrap(cpu_addr.bits(3, 1)));
  soft_switches_reg.connect(pre_phi0.and(soft_switches_reg_asUInt).mux(soft_switches_reg_match, soft_switches));
  const speaker_select_latch_reg_asUInt = cpu_addr
    .bits(15, 12)
    .eq(m.lit(0xc, 4))
    .and(cpu_addr.bits(11, 8).eq(m.lit(0, 4)))
    .asUInt()
    .and(cpu_addr.bits(7, 4).eq(m.lit(3, 4)))
    .asUInt();
  speaker_select_latch_reg.connect(pre_phi0.and(speaker_select_latch_reg_asUInt));
  cpu_enable.connect(pause.not().and(pre_phi0.not()));

  // Tie off interrupt inputs (active low, so 1 = inactive)
  nmi_n.connect(m.lit(1, 1));
  irq_n.connect(m.lit(1, 1));
  so_n.connect(m.lit(1, 1));

  // RAM address mux (CPU or video)
  ram_addr.connect(phi0.mux(cpu_addr, video_address));

  // RAM write enable
  ram_we.connect(cpu_we.and(ras_n.not()).and(phi0));

  // Soft switch decoding
  text_mode.connect(soft_switches.bits(0));
  mixed_mode.connect(soft_switches.bits(1));
  page2.connect(soft_switches.bits(2));
  hires_mode.connect(soft_switches.bits(3));
  an.connect(soft_switches.bits(7, 4));

  // Timing outputs
  clk_2m.connect(q3);
  pre_phase_zero.connect(pre_phi0);
  const read_key_asUInt = cpu_addr
    .bits(15, 12)
    .eq(m.lit(0xc, 4))
    .and(cpu_addr.bits(11, 8).eq(m.lit(0, 4)))
    .asUInt()
    .and(cpu_addr.bits(7, 4).eq(m.lit(1, 4)))
    .asUInt();
  read_key.connect(read_key_asUInt);
  const pdl_strobe_asUInt = cpu_addr
    .bits(15, 12)
    .eq(m.lit(0xc, 4))
    .and(cpu_addr.bits(11, 8).eq(m.lit(0, 4)))
    .asUInt()
    .and(cpu_addr.bits(7, 4).eq(m.lit(7, 4)))
    .asUInt();
  pdl_strobe.connect(pdl_strobe_asUInt);
  const stb_asUInt = cpu_addr
    .bits(15, 12)
    .eq(m.lit(0xc, 4))
    .and(cpu_addr.bits(11, 8).eq(m.lit(0, 4)))
    .asUInt()
    .and(cpu_addr.bits(7, 4).eq(m.lit(4, 4)))
    .asUInt();
  stb.connect(stb_asUInt);
  const disk_device_select_asUInt = cpu_addr
    .bits(15, 12)
    .eq(m.lit(0xc, 4))
    .and(cpu_addr.bits(11, 8).eq(m.lit(0, 4)))
    .asUInt()
    .and(cpu_addr.bits(7).eq(m.lit(1, 1)))
    .asUInt();
  device_select.connect(disk_device_select_asUInt.mux(m.lit(1, 8).shlWrap(cpu_addr.bits(6, 4)), m.lit(0, 8)));
  const disk_io_select_enabled = cpu_addr
    .bits(15, 12)
    .eq(m.lit(0xc, 4))
    .and(cpu_addr.bits(11, 8).bits(3).eq(m.lit(0, 1)))
    .asUInt()
    .and(cpu_addr.bits(11, 8).neq(m.lit(0, 4)));
  io_select.connect(
    disk_io_select_enabled.asUInt().mux(m.lit(1, 8).shlWrap(cpu_addr.bits(10, 8)), m.lit(0, 8))
  );
  const disk_device_select_asUInt_2 = disk_device_select_asUInt
    .and(cpu_addr.bits(6, 4).eq(m.lit(6, 3)))
    .asUInt();
  disk_device_select.connect(disk_device_select_asUInt_2);
  const disk_io_select_asUInt = disk_io_select_enabled
    .asUInt()
    .and(cpu_addr.bits(10, 8).eq(m.lit(6, 3)))
    .asUInt();
  disk_io_select.connect(disk_io_select_asUInt);
  const cpu_din_asUInt = cpu_addr
    .bits(15, 12)
    .eq(m.lit(0xd, 4))
    .or(cpu_addr.bits(15, 12).eq(m.lit(0xe, 4)))
    .asUInt()
    .or(cpu_addr.bits(15, 12).eq(m.lit(0xf, 4)))
    .asUInt();
  const cpu_din_asUInt_2 = cpu_addr
    .bits(15, 12)
    .eq(m.lit(0xc, 4))
    .and(cpu_addr.bits(11, 8).eq(m.lit(0, 4)))
    .asUInt()
    .and(cpu_addr.bits(7, 4).eq(m.lit(0, 4)))
    .asUInt();
  const cpu_din_asUInt_3 = cpu_addr
    .bits(15, 12)
    .eq(m.lit(0xc, 4))
    .and(cpu_addr.bits(11, 8).eq(m.lit(0, 4)))
    .asUInt()
    .and(cpu_addr.bits(7, 4).eq(m.lit(6, 4)))
    .asUInt();
  const cpu_din_choice = cpu_addr
    .bits(15)
    .not()
    .asUInt()
    .or(cpu_addr.bits(14).not().asUInt())
    .asUInt()
    .or(cpu_din_asUInt)
    .asUInt()
    .mux(
      ram_do,
      cpu_din_asUInt_2.mux(
        k,
        cpu_din_asUInt_3.mux(gameport.shr(cpu_addr.bits(2, 0)).bits(0).asUInt().cat(m.lit(0, 7)), pd)
      )
    );
  cpu_din.connect(disk_device_select_asUInt_2.or(disk_io_select_asUInt).mux(disk_dout, cpu_din_choice));

  // CPU data output
  d.connect(cpu_dout);
  dl.connect(dl_reg);
  soft_switches.connect(soft_switches_reg);
  speaker_select_latch.connect(speaker_select_latch_reg);
});
