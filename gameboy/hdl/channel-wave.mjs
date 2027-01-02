// ChannelWave from circt-rb-examples, gameboy/hdl/apu/channel_wave.rb.

import { defineModule } from '@circt/circt';

export const ChannelWave = defineModule('game_boy_channel_wave', (m) => {
  const clk = m.input('clk', 1);
  const ce = m.input('ce', 1);
  const reset = m.input('reset', 1);
  const dac_enable = m.input('dac_enable', 8);
  m.input('length_reg', 8);
  const volume_reg = m.input('volume_reg', 8);
  const freq_lo = m.input('freq_lo', 8);
  const freq_hi = m.input('freq_hi', 8);
  const frame_seq = m.input('frame_seq', 3);
  const frame_tick = m.input('frame_tick', 1);
  const timer_tick = m.input('timer_tick', 1);
  const trigger = m.input('trigger', 1);
  const write_data = m.input('write_data', 8);
  const length_load = m.input('length_load', 1);
  const length_extra = m.input('length_extra', 1);
  const wave_ram_data = m.input('wave_ram_data', 4);
  const wave_ram_addr = m.output('wave_ram_addr', 5);
  const output = m.output('output', 4);
  const enabled = m.output('enabled', 1);

  const frequency = m.wire('frequency', 11);
  const timer = m.wire('timer', 11);
  const position = m.wire('position', 5);
  const length_counter = m.wire('length_counter', 9);
  const playing = m.wire('playing', 1);
  const sample_valid = m.wire('sample_valid', 1);
  const sample_valid_reset = reset.asUInt().asUInt().asAsyncReset();

  const length_counter_reg = m.dontTouch(
    m.reg('length_counter_reg', 9, {
      clock: clk.asUInt().asClock(),
      reset: sample_valid_reset,
      init: m.lit(0, 9),
    })
  );
  const playing_reg = m.dontTouch(
    m.reg('playing_reg', 1, { clock: clk.asUInt().asClock(), reset: sample_valid_reset, init: m.lit(0, 1) })
  );
  const timer_reg = m.dontTouch(
    m.reg('timer_reg', 11, { clock: clk.asUInt().asClock(), reset: sample_valid_reset, init: m.lit(0, 11) })
  );
  const position_reg = m.dontTouch(
    m.reg('position_reg', 5, { clock: clk.asUInt().asClock(), reset: sample_valid_reset, init: m.lit(0, 5) })
  );
  const sample_valid_reg = m.dontTouch(
    m.reg('sample_valid_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: sample_valid_reset,
      init: m.lit(0, 1),
    })
  );

  const after_tick = length_extra
    .or(frame_tick.and(frame_seq.bits(0).not().asUInt()).and(freq_hi.bits(6)))
    .and(length_counter.neq(m.lit(0, 9)))
    .mux(length_counter.subWrap(m.lit(1, 9)), length_counter);
  const playing_reg_choice = trigger.and(after_tick.eq(m.lit(0, 9))).mux(
    freq_hi
      .bits(6)
      .and(frame_seq.bits(0))
      .asUInt()
      .mux(m.lit(0x100, 9).subWrap(m.lit(1, 9)), m.lit(0x100, 9)),
    after_tick
  );
  const playing_reg_choice_2 = length_load.mux(
    m.lit(0x100, 9).subWrap(m.lit(0, 1).cat(write_data.bits(7, 0))),
    playing_reg_choice
  );
  length_counter_reg.connect(ce.mux(playing_reg_choice_2, length_counter));
  playing_reg.connect(
    ce.mux(
      dac_enable
        .bits(7)
        .and(trigger.or(playing.and(playing_reg_choice_2.neq(m.lit(0, 9)))))
        .asUInt(),
      playing
    )
  );
  const advance = playing.and(timer_tick).and(timer.eq(m.lit(0, 11)));
  timer_reg.connect(
    ce.mux(
      trigger.or(advance).mux(frequency.not(), playing.and(timer_tick).mux(timer.subWrap(m.lit(1, 11)), timer)),
      timer
    )
  );
  position_reg.connect(
    ce.mux(
      trigger.mux(m.lit(0, 5), advance.mux(position.add(m.lit(1, 5)), position.pad(6)).bits(4, 0)),
      position
    )
  );
  sample_valid_reg.connect(ce.mux(trigger.not().and(sample_valid.or(advance)), sample_valid));
  frequency.connect(freq_hi.bits(2, 0).cat(freq_lo));
  wave_ram_addr.connect(position);
  enabled.connect(dac_enable.bits(7).and(playing).asUInt());
  const level = volume_reg
    .bits(6, 5)
    .eq(m.lit(2, 2))
    .mux(
      wave_ram_data.shr(m.lit(1, 2)),
      volume_reg
        .bits(6, 5)
        .eq(m.lit(3, 2))
        .mux(wave_ram_data.shr(m.lit(2, 2)), m.lit(0, 4))
    );
  output.connect(
    playing
      .and(dac_enable.bits(7))
      .and(sample_valid)
      .mux(volume_reg.bits(6, 5).eq(m.lit(1, 1)).mux(wave_ram_data, level), m.lit(0, 4))
  );
  length_counter.connect(length_counter_reg);
  playing.connect(playing_reg);
  timer.connect(timer_reg);
  position.connect(position_reg);
  sample_valid.connect(sample_valid_reg);
});
