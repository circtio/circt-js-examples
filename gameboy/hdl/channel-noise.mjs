// ChannelNoise from circt-rb-examples, gameboy/hdl/apu/channel_noise.rb.

import { defineModule } from '@circt/circt';

export const ChannelNoise = defineModule('game_boy_channel_noise', (m) => {
  const clk = m.input('clk', 1);
  const ce = m.input('ce', 1);
  const reset = m.input('reset', 1);
  m.input('length_reg', 8);
  const envelope = m.input('envelope', 8);
  const poly_reg = m.input('poly_reg', 8);
  const control = m.input('control', 8);
  const frame_seq = m.input('frame_seq', 3);
  const frame_tick = m.input('frame_tick', 1);
  const timer_tick = m.input('timer_tick', 1);
  const trigger = m.input('trigger', 1);
  const write_data = m.input('write_data', 8);
  const length_load = m.input('length_load', 1);
  const length_extra = m.input('length_extra', 1);
  const envelope_write = m.input('envelope_write', 1);
  const output = m.output('output', 4);
  const enabled = m.output('enabled', 1);

  const timer = m.wire('timer', 20);
  const period = m.wire('period', 20);
  const lfsr = m.wire('lfsr', 15);
  const noise_bit = m.wire('noise_bit', 1);
  const volume = m.wire('volume', 4);
  const length_counter = m.wire('length_counter', 7);
  const envelope_timer = m.wire('envelope_timer', 3);
  const previous_envelope = m.wire('previous_envelope', 4);
  const apply_envelope = m.wire('apply_envelope', 1);
  const playing = m.wire('playing', 1);
  const dac_on = m.wire('dac_on', 1);
  const noise_bit_reset = reset.asUInt().asUInt().asAsyncReset();

  const previous_envelope_reg = m.dontTouch(
    m.reg('previous_envelope_reg', 4, {
      clock: clk.asUInt().asClock(),
      reset: noise_bit_reset,
      init: m.lit(0, 4),
    })
  );
  const apply_envelope_reg = m.dontTouch(
    m.reg('apply_envelope_reg', 1, { clock: clk.asUInt().asClock(), reset: noise_bit_reset, init: m.lit(0, 1) })
  );
  const length_counter_reg = m.dontTouch(
    m.reg('length_counter_reg', 7, { clock: clk.asUInt().asClock(), reset: noise_bit_reset, init: m.lit(0, 7) })
  );
  const volume_reg = m.dontTouch(
    m.reg('volume_reg', 4, { clock: clk.asUInt().asClock(), reset: noise_bit_reset, init: m.lit(0, 4) })
  );
  const envelope_timer_reg = m.dontTouch(
    m.reg('envelope_timer_reg', 3, { clock: clk.asUInt().asClock(), reset: noise_bit_reset, init: m.lit(0, 3) })
  );
  const playing_reg = m.dontTouch(
    m.reg('playing_reg', 1, { clock: clk.asUInt().asClock(), reset: noise_bit_reset, init: m.lit(0, 1) })
  );
  const timer_reg = m.dontTouch(
    m.reg('timer_reg', 20, { clock: clk.asUInt().asClock(), reset: noise_bit_reset, init: m.lit(0, 20) })
  );
  const lfsr_reg = m.dontTouch(
    m.reg('lfsr_reg', 15, { clock: clk.asUInt().asClock(), reset: noise_bit_reset, init: m.lit(0, 15) })
  );
  const noise_bit_reg = m.dontTouch(
    m.reg('noise_bit_reg', 1, { clock: clk.asUInt().asClock(), reset: noise_bit_reset, init: m.lit(0, 1) })
  );

  previous_envelope_reg.connect(ce.and(envelope_write).mux(envelope.bits(3, 0), previous_envelope));
  apply_envelope_reg.connect(ce.mux(envelope_write, apply_envelope));
  const after_tick = length_extra
    .or(frame_tick.and(frame_seq.bits(0).not().asUInt()).and(control.bits(6)))
    .and(length_counter.neq(m.lit(0, 7)))
    .mux(length_counter.subWrap(m.lit(1, 7)), length_counter);
  const playing_reg_choice = trigger.and(after_tick.eq(m.lit(0, 7))).mux(
    control
      .bits(6)
      .and(frame_seq.bits(0))
      .asUInt()
      .mux(m.lit(0x40, 7).subWrap(m.lit(1, 7)), m.lit(0x40, 7)),
    after_tick
  );
  const playing_reg_choice_2 = length_load.mux(
    m.lit(0x40, 7).subWrap(m.lit(0, 1).cat(write_data.bits(5, 0))),
    playing_reg_choice
  );
  length_counter_reg.connect(ce.mux(playing_reg_choice_2, length_counter));
  const old_zero = previous_envelope.bits(2, 0).eq(m.lit(0, 3));
  const adjusted = m
    .lit(0, 1)
    .cat(volume)
    .add(m.lit(0, 4).cat(envelope.bits(3).asUInt()));
  const flipped = previous_envelope
    .bits(3)
    .xor(envelope.bits(3))
    .asUInt()
    .mux(m.lit(0x10, 5).subWrap(adjusted), adjusted);
  const decrease = envelope
    .bits(2, 0)
    .eq(m.lit(0, 3))
    .not()
    .asUInt()
    .and(old_zero)
    .asUInt()
    .and(envelope.bits(3).not().asUInt())
    .asUInt()
    .and(flipped.neq(m.lit(0, 5)));
  const volume_reg_part = decrease
    .asUInt()
    .or(old_zero.not().asUInt().and(envelope.bits(3)).asUInt())
    .asUInt()
    .mux(flipped.subWrap(m.lit(1, 5)), flipped)
    .bits(3, 0);
  const tick = frame_tick
    .and(frame_seq.eq(m.lit(7, 3)))
    .and(playing)
    .and(envelope.bits(2, 0).neq(m.lit(0, 3)));
  const step = envelope
    .bits(3)
    .mux(
      volume.eq(m.lit(0xf, 4)).mux(volume, volume.add(m.lit(1, 4)).bits(3, 0)),
      volume.eq(m.lit(0, 4)).mux(volume, volume.subWrap(m.lit(1, 4)))
    );
  const volume_reg_choice = trigger.mux(
    envelope.bits(7, 4),
    apply_envelope.and(playing).mux(volume_reg_part, tick.and(envelope_timer.lt(m.lit(2, 3))).mux(step, volume))
  );
  volume_reg.connect(ce.mux(volume_reg_choice, volume));
  const timer_2 = trigger.mux(
    envelope.bits(2, 0),
    tick.mux(
      envelope_timer.lt(m.lit(2, 3)).mux(envelope.bits(2, 0), envelope_timer.subWrap(m.lit(1, 3))),
      envelope_timer
    )
  );
  envelope_timer_reg.connect(ce.mux(timer_2, envelope_timer));
  playing_reg.connect(
    ce.mux(dac_on.and(trigger.or(playing.and(playing_reg_choice_2.neq(m.lit(0, 7))))), playing)
  );
  const advance = playing.and(timer_tick).and(timer.eq(m.lit(1, 20)));
  timer_reg.connect(
    ce.mux(
      trigger.or(advance).mux(period, playing.and(timer_tick).mux(timer.subWrap(m.lit(1, 20)), timer)),
      timer
    )
  );
  const feedback = lfsr.bits(0).xor(lfsr.bits(1)).asUInt().not().asUInt();
  const lfsr_reg_choice = advance.mux(
    feedback
      .asUInt()
      .cat(lfsr.bits(14, 8))
      .cat(poly_reg.bits(3).mux(feedback, lfsr.bits(7)).asUInt())
      .cat(lfsr.bits(6, 1)),
    lfsr
  );
  lfsr_reg.connect(ce.mux(trigger.mux(m.lit(0, 15), lfsr_reg_choice), lfsr));
  noise_bit_reg.connect(ce.and(advance).mux(lfsr.bits(1), noise_bit));
  period.connect(
    poly_reg
      .bits(2, 0)
      .eq(m.lit(0, 3))
      .mux(m.lit(2, 20), m.lit(0, 15).cat(poly_reg.bits(2, 0)).cat(m.lit(0, 2)))
      .shlWrap(poly_reg.bits(7, 4))
  );
  const dac_on_neq = envelope.bits(7, 3).neq(m.lit(0, 5));
  dac_on.connect(dac_on_neq);
  enabled.connect(playing.and(dac_on_neq));
  output.connect(playing.and(dac_on_neq).and(noise_bit).mux(volume, m.lit(0, 4)));
  previous_envelope.connect(previous_envelope_reg);
  apply_envelope.connect(apply_envelope_reg);
  length_counter.connect(length_counter_reg);
  volume.connect(volume_reg);
  envelope_timer.connect(envelope_timer_reg);
  playing.connect(playing_reg);
  timer.connect(timer_reg);
  lfsr.connect(lfsr_reg);
  noise_bit.connect(noise_bit_reg);
});
