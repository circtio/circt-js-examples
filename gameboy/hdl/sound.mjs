// Sound from circt-rb-examples, gameboy/hdl/apu/sound.rb.

import { defineModule } from '@circt/circt';
import { AudioDac } from './audio-dac.mjs';
import { ChannelNoise } from './channel-noise.mjs';
import { ChannelSquare } from './channel-square.mjs';
import { ChannelWave } from './channel-wave.mjs';
import { WaveRam } from './wave-ram.mjs';

export const Sound = defineModule('game_boy_sound', (m) => {
  const clk = m.input('clk', 1);
  const ce = m.input('ce', 1);
  const reset = m.input('reset', 1);
  const is_gbc = m.input('is_gbc', 1);
  const remove_pops = m.input('remove_pops', 1);
  m.input('s1_read', 1);
  const s1_write = m.input('s1_write', 1);
  const s1_addr = m.input('s1_addr', 7);
  const s1_writedata = m.input('s1_writedata', 8);
  const s1_readdata = m.output('s1_readdata', 8);
  const snd_left = m.output('snd_left', 16);
  const snd_right = m.output('snd_right', 16);

  const nr10 = m.wire('nr10', 8);
  const nr11 = m.wire('nr11', 8);
  const nr12 = m.wire('nr12', 8);
  const nr13 = m.wire('nr13', 8);
  const nr14 = m.wire('nr14', 8);
  const nr21 = m.wire('nr21', 8);
  const nr22 = m.wire('nr22', 8);
  const nr23 = m.wire('nr23', 8);
  const nr24 = m.wire('nr24', 8);
  const nr30 = m.wire('nr30', 8);
  const nr31 = m.wire('nr31', 8);
  const nr32 = m.wire('nr32', 8);
  const nr33 = m.wire('nr33', 8);
  const nr34 = m.wire('nr34', 8);
  const nr41 = m.wire('nr41', 8);
  const nr42 = m.wire('nr42', 8);
  const nr43 = m.wire('nr43', 8);
  const nr44 = m.wire('nr44', 8);
  const nr50 = m.wire('nr50', 8);
  const nr51 = m.wire('nr51', 8);
  const powered = m.wire('powered', 1);
  const write_held = m.wire('write_held', 1);
  const write_pulse = m.wire('write_pulse', 1);
  const channel_reset = m.wire('channel_reset', 1);
  const phase = m.wire('phase', 1);
  const divider = m.wire('divider', 13);
  const tick_2mhz = m.wire('tick_2mhz', 1);
  const tick_1mhz = m.wire('tick_1mhz', 1);
  const frame_pending = m.wire('frame_pending', 1);
  const frame_tick = m.wire('frame_tick', 1);
  const frame_seq = m.wire('frame_seq', 3);
  const wave_write = m.wire('wave_write', 1);
  const wave_address = m.wire('wave_address', 4);
  const wave_position = m.wire('wave_position', 5);
  const playback_address = m.wire('playback_address', 4);
  const wave_byte = m.wire('wave_byte', 8);
  const wave_read = m.wire('wave_read', 8);
  const wave_sample = m.wire('wave_sample', 4);
  const no_sweep = m.wire('no_sweep', 8);
  const dac_on1 = m.wire('dac_on1', 1);
  const analog1 = m.wire('analog1', 9);
  const ch1_out = m.wire('ch1_out', 4);
  const ch1_on = m.wire('ch1_on', 1);
  const delay1 = m.wire('delay1', 3);
  const start1 = m.wire('start1', 1);
  const length_load1 = m.wire('length_load1', 1);
  const extra1 = m.wire('extra1', 1);
  const envelope_write1 = m.wire('envelope_write1', 1);
  const busy1 = m.wire('busy1', 1);
  const pitch_write1 = m.wire('pitch_write1', 1);
  const dac_on2 = m.wire('dac_on2', 1);
  const analog2 = m.wire('analog2', 9);
  const ch2_out = m.wire('ch2_out', 4);
  const ch2_on = m.wire('ch2_on', 1);
  const delay2 = m.wire('delay2', 3);
  const start2 = m.wire('start2', 1);
  const length_load2 = m.wire('length_load2', 1);
  const extra2 = m.wire('extra2', 1);
  const envelope_write2 = m.wire('envelope_write2', 1);
  const busy2 = m.wire('busy2', 1);
  const pitch_write2 = m.wire('pitch_write2', 1);
  const dac_on3 = m.wire('dac_on3', 1);
  const analog3 = m.wire('analog3', 9);
  const ch3_out = m.wire('ch3_out', 4);
  const ch3_on = m.wire('ch3_on', 1);
  const delay3 = m.wire('delay3', 3);
  const start3 = m.wire('start3', 1);
  const length_load3 = m.wire('length_load3', 1);
  const extra3 = m.wire('extra3', 1);
  const dac_on4 = m.wire('dac_on4', 1);
  const analog4 = m.wire('analog4', 9);
  const ch4_out = m.wire('ch4_out', 4);
  const ch4_on = m.wire('ch4_on', 1);
  const delay4 = m.wire('delay4', 3);
  const start4 = m.wire('start4', 1);
  const length_load4 = m.wire('length_load4', 1);
  const extra4 = m.wire('extra4', 1);
  const envelope_write4 = m.wire('envelope_write4', 1);

  const channel1 = m.instance('channel1', ChannelSquare, { has_sweep: true });
  const channel2 = m.instance('channel2', ChannelSquare, { has_sweep: false });
  const channel3 = m.instance('channel3', ChannelWave);
  const channel4 = m.instance('channel4', ChannelNoise);
  const wave_ram = m.instance('wave_ram', WaveRam);
  const dac1 = m.instance('dac1', AudioDac);
  const dac2 = m.instance('dac2', AudioDac);
  const dac3 = m.instance('dac3', AudioDac);
  const dac4 = m.instance('dac4', AudioDac);
  const extra4_reset = reset.asUInt().asUInt().asAsyncReset();

  const write_held_reg = m.dontTouch(
    m.reg('write_held_reg', 1, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 1) })
  );
  const powered_reg = m.dontTouch(
    m.reg('powered_reg', 1, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 1) })
  );
  const nr10_reg = m.dontTouch(
    m.reg('nr10_reg', 8, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 8) })
  );
  const nr11_reg = m.dontTouch(
    m.reg('nr11_reg', 8, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 8) })
  );
  const nr12_reg = m.dontTouch(
    m.reg('nr12_reg', 8, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 8) })
  );
  const nr13_reg = m.dontTouch(
    m.reg('nr13_reg', 8, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 8) })
  );
  const nr14_reg = m.dontTouch(
    m.reg('nr14_reg', 8, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 8) })
  );
  const nr21_reg = m.dontTouch(
    m.reg('nr21_reg', 8, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 8) })
  );
  const nr22_reg = m.dontTouch(
    m.reg('nr22_reg', 8, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 8) })
  );
  const nr23_reg = m.dontTouch(
    m.reg('nr23_reg', 8, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 8) })
  );
  const nr24_reg = m.dontTouch(
    m.reg('nr24_reg', 8, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 8) })
  );
  const nr30_reg = m.dontTouch(
    m.reg('nr30_reg', 8, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 8) })
  );
  const nr31_reg = m.dontTouch(
    m.reg('nr31_reg', 8, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 8) })
  );
  const nr32_reg = m.dontTouch(
    m.reg('nr32_reg', 8, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 8) })
  );
  const nr33_reg = m.dontTouch(
    m.reg('nr33_reg', 8, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 8) })
  );
  const nr34_reg = m.dontTouch(
    m.reg('nr34_reg', 8, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 8) })
  );
  const nr41_reg = m.dontTouch(
    m.reg('nr41_reg', 8, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 8) })
  );
  const nr42_reg = m.dontTouch(
    m.reg('nr42_reg', 8, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 8) })
  );
  const nr43_reg = m.dontTouch(
    m.reg('nr43_reg', 8, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 8) })
  );
  const nr44_reg = m.dontTouch(
    m.reg('nr44_reg', 8, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 8) })
  );
  const nr50_reg = m.dontTouch(
    m.reg('nr50_reg', 8, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 8) })
  );
  const nr51_reg = m.dontTouch(
    m.reg('nr51_reg', 8, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 8) })
  );

  // Divide the double-rate enable to 4 MHz. Carry from the 13-bit counter is latched before dispatching the frame sequencer step.
  const phase_reg = m.dontTouch(
    m.reg('phase_reg', 1, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 1) })
  );
  const divider_reg = m.dontTouch(
    m.reg('divider_reg', 13, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 13) })
  );
  const frame_pending_reg = m.dontTouch(
    m.reg('frame_pending_reg', 1, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 1) })
  );
  const frame_tick_reg = m.dontTouch(
    m.reg('frame_tick_reg', 1, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 1) })
  );
  const frame_seq_reg = m.dontTouch(
    m.reg('frame_seq_reg', 3, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 3) })
  );
  const delay1_reg = m.dontTouch(
    m.reg('delay1_reg', 3, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 3) })
  );
  const start1_reg = m.dontTouch(
    m.reg('start1_reg', 1, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 1) })
  );
  const extra1_reg = m.dontTouch(
    m.reg('extra1_reg', 1, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 1) })
  );
  const delay2_reg = m.dontTouch(
    m.reg('delay2_reg', 3, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 3) })
  );
  const start2_reg = m.dontTouch(
    m.reg('start2_reg', 1, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 1) })
  );
  const extra2_reg = m.dontTouch(
    m.reg('extra2_reg', 1, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 1) })
  );
  const delay3_reg = m.dontTouch(
    m.reg('delay3_reg', 3, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 3) })
  );
  const start3_reg = m.dontTouch(
    m.reg('start3_reg', 1, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 1) })
  );
  const extra3_reg = m.dontTouch(
    m.reg('extra3_reg', 1, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 1) })
  );
  const delay4_reg = m.dontTouch(
    m.reg('delay4_reg', 3, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 3) })
  );
  const start4_reg = m.dontTouch(
    m.reg('start4_reg', 1, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 1) })
  );
  const extra4_reg = m.dontTouch(
    m.reg('extra4_reg', 1, { clock: clk.asUInt().asClock(), reset: extra4_reset, init: m.lit(0, 1) })
  );

  channel1.field('clk').connect(clk);
  dac1.field('clk').connect(clk);
  channel1.field('ce').connect(ce);
  dac1.field('ce').connect(ce);
  channel1.field('reset').connect(channel_reset);
  channel1.field('frame_seq').connect(frame_seq);
  channel1.field('frame_tick').connect(frame_tick);
  channel1.field('write_data').connect(s1_writedata);
  channel1.field('trigger').connect(start1);
  channel1.field('length_load').connect(length_load1);
  channel1.field('length_extra').connect(extra1);
  channel1.field('timer_tick').connect(tick_1mhz);
  ch1_out.connect(channel1.field('output'));
  ch1_on.connect(channel1.field('enabled'));
  dac1.field('reset').connect(reset);
  dac1.field('remove_pops').connect(remove_pops);
  dac1.field('active').connect(dac_on1);
  dac1.field('sample').connect(ch1_out);
  analog1.connect(dac1.field('level'));
  channel1.field('envelope_write').connect(envelope_write1);
  channel1.field('envelope').connect(nr12);
  channel1.field('length_duty').connect(nr11);
  channel1.field('trigger_busy').connect(busy1);
  channel1.field('frequency_write').connect(pitch_write1);
  channel1.field('freq_lo').connect(nr13);
  channel1.field('freq_hi').connect(nr14);
  channel2.field('clk').connect(clk);
  dac2.field('clk').connect(clk);
  channel2.field('ce').connect(ce);
  dac2.field('ce').connect(ce);
  channel2.field('reset').connect(channel_reset);
  channel2.field('frame_seq').connect(frame_seq);
  channel2.field('frame_tick').connect(frame_tick);
  channel2.field('write_data').connect(s1_writedata);
  channel2.field('trigger').connect(start2);
  channel2.field('length_load').connect(length_load2);
  channel2.field('length_extra').connect(extra2);
  channel2.field('timer_tick').connect(tick_1mhz);
  ch2_out.connect(channel2.field('output'));
  ch2_on.connect(channel2.field('enabled'));
  dac2.field('reset').connect(reset);
  dac2.field('remove_pops').connect(remove_pops);
  dac2.field('active').connect(dac_on2);
  dac2.field('sample').connect(ch2_out);
  analog2.connect(dac2.field('level'));
  channel2.field('envelope_write').connect(envelope_write2);
  channel2.field('envelope').connect(nr22);
  channel2.field('length_duty').connect(nr21);
  channel2.field('trigger_busy').connect(busy2);
  channel2.field('frequency_write').connect(pitch_write2);
  channel2.field('freq_lo').connect(nr23);
  channel2.field('freq_hi').connect(nr24);
  channel3.field('clk').connect(clk);
  dac3.field('clk').connect(clk);
  channel3.field('ce').connect(ce);
  dac3.field('ce').connect(ce);
  channel3.field('reset').connect(channel_reset);
  channel3.field('frame_seq').connect(frame_seq);
  channel3.field('frame_tick').connect(frame_tick);
  channel3.field('write_data').connect(s1_writedata);
  channel3.field('trigger').connect(start3);
  channel3.field('length_load').connect(length_load3);
  channel3.field('length_extra').connect(extra3);
  channel3.field('timer_tick').connect(tick_2mhz);
  ch3_out.connect(channel3.field('output'));
  ch3_on.connect(channel3.field('enabled'));
  dac3.field('reset').connect(reset);
  dac3.field('remove_pops').connect(remove_pops);
  dac3.field('active').connect(dac_on3);
  dac3.field('sample').connect(ch3_out);
  analog3.connect(dac3.field('level'));
  channel3.field('length_reg').connect(nr31);
  channel3.field('freq_lo').connect(nr33);
  channel3.field('freq_hi').connect(nr34);
  channel4.field('clk').connect(clk);
  dac4.field('clk').connect(clk);
  channel4.field('ce').connect(ce);
  dac4.field('ce').connect(ce);
  channel4.field('reset').connect(channel_reset);
  channel4.field('frame_seq').connect(frame_seq);
  channel4.field('frame_tick').connect(frame_tick);
  channel4.field('write_data').connect(s1_writedata);
  channel4.field('trigger').connect(start4);
  channel4.field('length_load').connect(length_load4);
  channel4.field('length_extra').connect(extra4);
  channel4.field('timer_tick').connect(tick_1mhz);
  ch4_out.connect(channel4.field('output'));
  ch4_on.connect(channel4.field('enabled'));
  dac4.field('reset').connect(reset);
  dac4.field('remove_pops').connect(remove_pops);
  dac4.field('active').connect(dac_on4);
  dac4.field('sample').connect(ch4_out);
  analog4.connect(dac4.field('level'));
  channel4.field('envelope_write').connect(envelope_write4);
  channel4.field('envelope').connect(nr42);
  channel4.field('length_reg').connect(nr41);
  channel1.field('sweep_reg').connect(nr10);
  channel2.field('sweep_reg').connect(no_sweep);
  channel3.field('dac_enable').connect(nr30);
  channel3.field('volume_reg').connect(nr32);
  channel4.field('poly_reg').connect(nr43);
  channel4.field('control').connect(nr44);
  wave_ram.field('clk').connect(clk);
  wave_ram.field('write').connect(wave_write);
  wave_ram.field('address').connect(wave_address);
  wave_ram.field('data').connect(s1_writedata);
  wave_ram.field('playback_address').connect(playback_address);
  wave_read.connect(wave_ram.field('read_data'));
  wave_byte.connect(wave_ram.field('playback_data'));
  wave_position.connect(channel3.field('wave_ram_addr'));
  channel3.field('wave_ram_data').connect(wave_sample);
  write_held_reg.connect(ce.mux(s1_write, write_held));
  powered_reg.connect(write_pulse.and(s1_addr.eq(m.lit(0x16, 7))).mux(s1_writedata.bits(7), powered));
  const off = write_pulse.and(s1_addr.eq(m.lit(0x16, 7))).and(s1_writedata.bits(7).not().asUInt());
  nr10_reg.connect(
    off.mux(
      m.lit(0, 8),
      write_pulse
        .and(powered)
        .and(s1_addr.eq(m.lit(0, 7)))
        .mux(s1_writedata, nr10)
    )
  );
  nr11_reg.connect(
    off.mux(
      m.lit(0, 8),
      write_pulse
        .and(powered)
        .and(s1_addr.eq(m.lit(1, 7)))
        .mux(s1_writedata, nr11)
    )
  );
  nr12_reg.connect(
    off.mux(
      m.lit(0, 8),
      write_pulse
        .and(powered)
        .and(s1_addr.eq(m.lit(2, 7)))
        .mux(s1_writedata, nr12)
    )
  );
  nr13_reg.connect(
    off.mux(
      m.lit(0, 8),
      write_pulse
        .and(powered)
        .and(s1_addr.eq(m.lit(3, 7)))
        .mux(s1_writedata, nr13)
    )
  );
  nr14_reg.connect(
    off.mux(
      m.lit(0, 8),
      write_pulse
        .and(powered)
        .and(s1_addr.eq(m.lit(4, 7)))
        .mux(s1_writedata, nr14)
    )
  );
  nr21_reg.connect(
    off.mux(
      m.lit(0, 8),
      write_pulse
        .and(powered)
        .and(s1_addr.eq(m.lit(6, 7)))
        .mux(s1_writedata, nr21)
    )
  );
  nr22_reg.connect(
    off.mux(
      m.lit(0, 8),
      write_pulse
        .and(powered)
        .and(s1_addr.eq(m.lit(7, 7)))
        .mux(s1_writedata, nr22)
    )
  );
  nr23_reg.connect(
    off.mux(
      m.lit(0, 8),
      write_pulse
        .and(powered)
        .and(s1_addr.eq(m.lit(8, 7)))
        .mux(s1_writedata, nr23)
    )
  );
  nr24_reg.connect(
    off.mux(
      m.lit(0, 8),
      write_pulse
        .and(powered)
        .and(s1_addr.eq(m.lit(9, 7)))
        .mux(s1_writedata, nr24)
    )
  );
  nr30_reg.connect(
    off.mux(
      m.lit(0, 8),
      write_pulse
        .and(powered)
        .and(s1_addr.eq(m.lit(0xa, 7)))
        .mux(s1_writedata, nr30)
    )
  );
  nr31_reg.connect(
    off.mux(
      m.lit(0, 8),
      write_pulse
        .and(powered)
        .and(s1_addr.eq(m.lit(0xb, 7)))
        .mux(s1_writedata, nr31)
    )
  );
  nr32_reg.connect(
    off.mux(
      m.lit(0, 8),
      write_pulse
        .and(powered)
        .and(s1_addr.eq(m.lit(0xc, 7)))
        .mux(s1_writedata, nr32)
    )
  );
  nr33_reg.connect(
    off.mux(
      m.lit(0, 8),
      write_pulse
        .and(powered)
        .and(s1_addr.eq(m.lit(0xd, 7)))
        .mux(s1_writedata, nr33)
    )
  );
  nr34_reg.connect(
    off.mux(
      m.lit(0, 8),
      write_pulse
        .and(powered)
        .and(s1_addr.eq(m.lit(0xe, 7)))
        .mux(s1_writedata, nr34)
    )
  );
  nr41_reg.connect(
    off.mux(
      m.lit(0, 8),
      write_pulse
        .and(powered)
        .and(s1_addr.eq(m.lit(0x10, 7)))
        .mux(s1_writedata, nr41)
    )
  );
  nr42_reg.connect(
    off.mux(
      m.lit(0, 8),
      write_pulse
        .and(powered)
        .and(s1_addr.eq(m.lit(0x11, 7)))
        .mux(s1_writedata, nr42)
    )
  );
  nr43_reg.connect(
    off.mux(
      m.lit(0, 8),
      write_pulse
        .and(powered)
        .and(s1_addr.eq(m.lit(0x12, 7)))
        .mux(s1_writedata, nr43)
    )
  );
  nr44_reg.connect(
    off.mux(
      m.lit(0, 8),
      write_pulse
        .and(powered)
        .and(s1_addr.eq(m.lit(0x13, 7)))
        .mux(s1_writedata, nr44)
    )
  );
  nr50_reg.connect(
    off.mux(
      m.lit(0, 8),
      write_pulse
        .and(powered)
        .and(s1_addr.eq(m.lit(0x14, 7)))
        .mux(s1_writedata, nr50)
    )
  );
  nr51_reg.connect(
    off.mux(
      m.lit(0, 8),
      write_pulse
        .and(powered)
        .and(s1_addr.eq(m.lit(0x15, 7)))
        .mux(s1_writedata, nr51)
    )
  );
  phase_reg.connect(ce.mux(phase.not(), phase));
  divider_reg.connect(
    powered.mux(ce.and(phase).mux(divider.add(m.lit(1, 13)), divider.pad(14)), m.lit(0, 13).pad(14))
  );
  frame_pending_reg.connect(powered.and(ce.mux(phase.and(divider.eq(m.lit(0x1fff, 13))), frame_pending)));
  frame_tick_reg.connect(powered.and(ce.mux(frame_pending, frame_tick)));
  frame_seq_reg.connect(
    powered.mux(ce.and(frame_tick).mux(frame_seq.add(m.lit(1, 3)), frame_seq.pad(4)), m.lit(0, 3).pad(4))
  );
  const command = write_pulse.and(s1_addr.eq(m.lit(4, 7)));
  const next_count = command.mux(
    s1_writedata.bits(7).mux(ch1_on.mux(m.lit(3, 3), m.lit(5, 3)), m.lit(0, 3)),
    tick_2mhz.and(delay1.neq(m.lit(0, 3))).mux(delay1.subWrap(m.lit(1, 3)), delay1)
  );
  delay1_reg.connect(powered.mux(ce.mux(next_count, delay1), m.lit(0, 3)));
  start1_reg.connect(powered.and(ce.mux(tick_2mhz.and(delay1.eq(m.lit(1, 3))).and(command.not()), start1)));
  extra1_reg.connect(
    powered.mux(
      ce.mux(command.and(s1_writedata.bits(6)).and(nr14.bits(6).not().asUInt()).and(frame_seq.bits(0)), extra1),
      m.lit(0, 1)
    )
  );
  const command_2 = write_pulse.and(s1_addr.eq(m.lit(9, 7)));
  const next_count_2 = command_2.mux(
    s1_writedata.bits(7).mux(ch2_on.mux(m.lit(3, 3), m.lit(5, 3)), m.lit(0, 3)),
    tick_2mhz.and(delay2.neq(m.lit(0, 3))).mux(delay2.subWrap(m.lit(1, 3)), delay2)
  );
  delay2_reg.connect(powered.mux(ce.mux(next_count_2, delay2), m.lit(0, 3)));
  start2_reg.connect(powered.and(ce.mux(tick_2mhz.and(delay2.eq(m.lit(1, 3))).and(command_2.not()), start2)));
  extra2_reg.connect(
    powered.mux(
      ce.mux(
        command_2.and(s1_writedata.bits(6)).and(nr24.bits(6).not().asUInt()).and(frame_seq.bits(0)),
        extra2
      ),
      m.lit(0, 1)
    )
  );
  const command_3 = write_pulse.and(s1_addr.eq(m.lit(0xe, 7)));
  const next_count_3 = command_3.mux(
    s1_writedata.bits(7).mux(m.lit(3, 3), m.lit(0, 3)),
    tick_2mhz.and(delay3.neq(m.lit(0, 3))).mux(delay3.subWrap(m.lit(1, 3)), delay3)
  );
  delay3_reg.connect(powered.mux(ce.mux(next_count_3, delay3), m.lit(0, 3)));
  start3_reg.connect(powered.and(ce.mux(tick_2mhz.and(delay3.eq(m.lit(1, 3))).and(command_3.not()), start3)));
  extra3_reg.connect(
    powered.mux(
      ce.mux(
        command_3.and(s1_writedata.bits(6)).and(nr34.bits(6).not().asUInt()).and(frame_seq.bits(0)),
        extra3
      ),
      m.lit(0, 1)
    )
  );
  const command_4 = write_pulse.and(s1_addr.eq(m.lit(0x13, 7)));
  const next_count_4 = command_4.mux(
    s1_writedata.bits(7).mux(ch4_on.mux(m.lit(5, 3), m.lit(3, 3)), m.lit(0, 3)),
    tick_2mhz.and(delay4.neq(m.lit(0, 3))).mux(delay4.subWrap(m.lit(1, 3)), delay4)
  );
  delay4_reg.connect(powered.mux(ce.mux(next_count_4, delay4), m.lit(0, 3)));
  start4_reg.connect(powered.and(ce.mux(tick_2mhz.and(delay4.eq(m.lit(1, 3))).and(command_4.not()), start4)));
  extra4_reg.connect(
    powered.mux(
      ce.mux(
        command_4.and(s1_writedata.bits(6)).and(nr44.bits(6).not().asUInt()).and(frame_seq.bits(0)),
        extra4
      ),
      m.lit(0, 1)
    )
  );
  channel_reset.connect(reset.or(powered.not()));
  const write_pulse_enabled = ce.and(s1_write).and(write_held.not());
  write_pulse.connect(write_pulse_enabled);
  tick_2mhz.connect(phase.and(divider.bits(0)));
  tick_1mhz.connect(phase.and(divider.bits(1, 0).eq(m.lit(3, 2))));
  no_sweep.connect(m.lit(0, 8));
  length_load1.connect(write_pulse_enabled.and(s1_addr.eq(m.lit(1, 7))));
  dac_on1.connect(powered.and(nr12.bits(7, 3).neq(m.lit(0, 5))));
  envelope_write1.connect(write_pulse_enabled.and(s1_addr.eq(m.lit(2, 7))));
  busy1.connect(delay1.neq(m.lit(0, 3)));
  pitch_write1.connect(
    write_pulse_enabled.and(
      s1_addr
        .eq(m.lit(3, 7))
        .or(s1_addr.eq(m.lit(4, 7)))
        .asUInt()
    )
  );
  length_load2.connect(write_pulse_enabled.and(s1_addr.eq(m.lit(6, 7))));
  dac_on2.connect(powered.and(nr22.bits(7, 3).neq(m.lit(0, 5))));
  envelope_write2.connect(write_pulse_enabled.and(s1_addr.eq(m.lit(7, 7))));
  busy2.connect(delay2.neq(m.lit(0, 3)));
  pitch_write2.connect(
    write_pulse_enabled.and(
      s1_addr
        .eq(m.lit(8, 7))
        .or(s1_addr.eq(m.lit(9, 7)))
        .asUInt()
    )
  );
  length_load3.connect(write_pulse_enabled.and(s1_addr.eq(m.lit(0xb, 7))));
  dac_on3.connect(powered.and(nr30.bits(7)));
  length_load4.connect(write_pulse_enabled.and(s1_addr.eq(m.lit(0x10, 7))));
  dac_on4.connect(powered.and(nr42.bits(7, 3).neq(m.lit(0, 5))));
  envelope_write4.connect(write_pulse_enabled.and(s1_addr.eq(m.lit(0x11, 7))));
  const wave_region = s1_addr.bits(6, 4).eq(m.lit(2, 3));
  wave_write.connect(write_pulse_enabled.and(wave_region));
  playback_address.connect(wave_position.bits(4, 1));
  wave_address.connect(ch3_on.mux(wave_position.bits(4, 1), s1_addr.bits(3, 0)));
  wave_sample.connect(wave_position.bits(0).mux(wave_byte.bits(3, 0), wave_byte.bits(7, 4)));
  const s1_readdata_choice = s1_addr
    .eq(m.lit(0x66, 7))
    .mux(
      is_gbc.mux(ch2_out.cat(ch1_out), m.lit(0xff, 8)),
      s1_addr.eq(m.lit(0x67, 7)).mux(is_gbc.mux(ch4_out.cat(ch3_out), m.lit(0xff, 8)), m.lit(0xff, 8))
    );
  const s1_readdata_choice_2 = s1_addr
    .eq(m.lit(0x15, 5))
    .mux(
      nr51.or(m.lit(0, 8)),
      s1_addr
        .eq(m.lit(0x16, 5))
        .mux(powered.cat(m.lit(7, 3)).cat(ch4_on).cat(ch3_on).cat(ch2_on).cat(ch1_on), s1_readdata_choice)
    );
  const s1_readdata_choice_3 = s1_addr
    .eq(m.lit(0x12, 5))
    .mux(
      nr43.or(m.lit(0, 8)),
      s1_addr
        .eq(m.lit(0x13, 5))
        .mux(
          nr44.or(m.lit(0xbf, 8)),
          s1_addr.eq(m.lit(0x14, 5)).mux(nr50.or(m.lit(0, 8)), s1_readdata_choice_2)
        )
    );
  const s1_readdata_choice_4 = s1_addr
    .eq(m.lit(0xe, 4))
    .mux(
      nr34.or(m.lit(0xbf, 8)),
      s1_addr
        .eq(m.lit(0x10, 5))
        .mux(
          nr41.or(m.lit(0xff, 8)),
          s1_addr.eq(m.lit(0x11, 5)).mux(nr42.or(m.lit(0, 8)), s1_readdata_choice_3)
        )
    );
  const s1_readdata_choice_5 = s1_addr
    .eq(m.lit(0xb, 4))
    .mux(
      nr31.or(m.lit(0xff, 8)),
      s1_addr
        .eq(m.lit(0xc, 4))
        .mux(
          nr32.or(m.lit(0x9f, 8)),
          s1_addr.eq(m.lit(0xd, 4)).mux(nr33.or(m.lit(0xff, 8)), s1_readdata_choice_4)
        )
    );
  const s1_readdata_choice_6 = s1_addr
    .eq(m.lit(8, 4))
    .mux(
      nr23.or(m.lit(0xff, 8)),
      s1_addr
        .eq(m.lit(9, 4))
        .mux(
          nr24.or(m.lit(0xbf, 8)),
          s1_addr.eq(m.lit(0xa, 4)).mux(nr30.or(m.lit(0x7f, 8)), s1_readdata_choice_5)
        )
    );
  const s1_readdata_choice_7 = s1_addr
    .eq(m.lit(4, 3))
    .mux(
      nr14.or(m.lit(0xbf, 8)),
      s1_addr
        .eq(m.lit(6, 3))
        .mux(nr21.or(m.lit(0x3f, 8)), s1_addr.eq(m.lit(7, 3)).mux(nr22.or(m.lit(0, 8)), s1_readdata_choice_6))
    );
  const s1_readdata_choice_8 = s1_addr
    .eq(m.lit(1, 1))
    .mux(
      nr11.or(m.lit(0x3f, 8)),
      s1_addr
        .eq(m.lit(2, 2))
        .mux(nr12.or(m.lit(0, 8)), s1_addr.eq(m.lit(3, 2)).mux(nr13.or(m.lit(0xff, 8)), s1_readdata_choice_7))
    );
  s1_readdata.connect(
    wave_region.mux(wave_read, s1_addr.eq(m.lit(0, 1)).mux(nr10.or(m.lit(0x80, 8)), s1_readdata_choice_8))
  );
  const snd_left_part = analog1.bits(8).mux(m.lit(0x7f, 7), m.lit(0, 7)).cat(analog1);
  const snd_left_part_2 = analog2.bits(8).mux(m.lit(0x7f, 7), m.lit(0, 7)).cat(analog2);
  const snd_left_part_3 = analog3.bits(8).mux(m.lit(0x7f, 7), m.lit(0, 7)).cat(analog3);
  const snd_right_add = nr51
    .bits(0)
    .mux(snd_left_part, m.lit(0, 16))
    .add(nr51.bits(1).mux(snd_left_part_2, m.lit(0, 16)))
    .add(nr51.bits(2).mux(snd_left_part_3, m.lit(0, 16)));
  const snd_left_part_4 = analog4.bits(8).mux(m.lit(0x7f, 7), m.lit(0, 7)).cat(analog4);
  const volume = snd_right_add
    .add(nr51.bits(3).mux(snd_left_part_4, m.lit(0, 16)))
    .mul(m.lit(0, 1).cat(nr50.bits(2, 0)).add(m.lit(1, 4)));
  snd_right.connect(remove_pops.mux(volume.shlWrap(m.lit(1, 1)), volume));
  const snd_left_add = nr51
    .bits(4)
    .mux(snd_left_part, m.lit(0, 16))
    .add(nr51.bits(5).mux(snd_left_part_2, m.lit(0, 16)))
    .add(nr51.bits(6).mux(snd_left_part_3, m.lit(0, 16)));
  const volume_2 = snd_left_add
    .add(nr51.bits(7).mux(snd_left_part_4, m.lit(0, 16)))
    .mul(m.lit(0, 1).cat(nr50.bits(6, 4)).add(m.lit(1, 4)));
  snd_left.connect(remove_pops.mux(volume_2.shlWrap(m.lit(1, 1)), volume_2));
  write_held.connect(write_held_reg);
  powered.connect(powered_reg);
  nr10.connect(nr10_reg);
  nr11.connect(nr11_reg);
  nr12.connect(nr12_reg);
  nr13.connect(nr13_reg);
  nr14.connect(nr14_reg);
  nr21.connect(nr21_reg);
  nr22.connect(nr22_reg);
  nr23.connect(nr23_reg);
  nr24.connect(nr24_reg);
  nr30.connect(nr30_reg);
  nr31.connect(nr31_reg);
  nr32.connect(nr32_reg);
  nr33.connect(nr33_reg);
  nr34.connect(nr34_reg);
  nr41.connect(nr41_reg);
  nr42.connect(nr42_reg);
  nr43.connect(nr43_reg);
  nr44.connect(nr44_reg);
  nr50.connect(nr50_reg);
  nr51.connect(nr51_reg);
  phase.connect(phase_reg);
  divider.connect(divider_reg);
  frame_pending.connect(frame_pending_reg);
  frame_tick.connect(frame_tick_reg);
  frame_seq.connect(frame_seq_reg);
  delay1.connect(delay1_reg);
  start1.connect(start1_reg);
  extra1.connect(extra1_reg);
  delay2.connect(delay2_reg);
  start2.connect(start2_reg);
  extra2.connect(extra2_reg);
  delay3.connect(delay3_reg);
  start3.connect(start3_reg);
  extra3.connect(extra3_reg);
  delay4.connect(delay4_reg);
  start4.connect(start4_reg);
  extra4.connect(extra4_reg);
});
