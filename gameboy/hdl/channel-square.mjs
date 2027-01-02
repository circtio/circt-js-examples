// ChannelSquare from circt-rb-examples, gameboy/hdl/apu/channel_square.rb.

import { defineModule } from '@circt/circt';

export const ChannelSquare = defineModule(
  'game_boy_channel_square',
  { has_sweep: false },
  (m, { has_sweep }) => {
    const clk = m.input('clk', 1);
    const ce = m.input('ce', 1);
    const reset = m.input('reset', 1);
    const sweep_reg = m.input('sweep_reg', 8);
    const length_duty = m.input('length_duty', 8);
    const envelope = m.input('envelope', 8);
    const freq_lo = m.input('freq_lo', 8);
    const freq_hi = m.input('freq_hi', 8);
    const frame_seq = m.input('frame_seq', 3);
    const frame_tick = m.input('frame_tick', 1);
    const timer_tick = m.input('timer_tick', 1);
    const trigger = m.input('trigger', 1);
    const trigger_busy = m.input('trigger_busy', 1);
    const write_data = m.input('write_data', 8);
    const length_load = m.input('length_load', 1);
    const length_extra = m.input('length_extra', 1);
    const envelope_write = m.input('envelope_write', 1);
    const frequency_write = m.input('frequency_write', 1);
    const output = m.output('output', 4);
    const enabled = m.output('enabled', 1);

    const playing = m.wire('playing', 1);
    const dac_on = m.wire('dac_on', 1);
    const frequency = m.wire('frequency', 11);
    const timer = m.wire('timer', 11);
    const duty_pos = m.wire('duty_pos', 3);
    const duty_pattern = m.wire('duty_pattern', 8);
    const suppressed = m.wire('suppressed', 1);
    const volume = m.wire('volume', 4);
    const length_counter = m.wire('length_counter', 7);
    const envelope_timer = m.wire('envelope_timer', 3);
    const previous_envelope = m.wire('previous_envelope', 4);
    const apply_envelope = m.wire('apply_envelope', 1);
    const sweep_timer = m.wire('sweep_timer', 3);
    const sweep_enabled = m.wire('sweep_enabled', 1);
    const sweep_overflow = m.wire('sweep_overflow', 1);
    const sweep_freq = m.wire('sweep_freq', 11);
    const sweep_applied = m.wire('sweep_applied', 1);
    const sweep_applied_reset = reset.asUInt().asUInt().asAsyncReset();

    const previous_envelope_reg = m.dontTouch(
      m.reg('previous_envelope_reg', 4, {
        clock: clk.asUInt().asClock(),
        reset: sweep_applied_reset,
        init: m.lit(0, 4),
      })
    );
    const apply_envelope_reg = m.dontTouch(
      m.reg('apply_envelope_reg', 1, {
        clock: clk.asUInt().asClock(),
        reset: sweep_applied_reset,
        init: m.lit(0, 1),
      })
    );
    const length_counter_reg = m.dontTouch(
      m.reg('length_counter_reg', 7, {
        clock: clk.asUInt().asClock(),
        reset: sweep_applied_reset,
        init: m.lit(0, 7),
      })
    );
    const volume_reg = m.dontTouch(
      m.reg('volume_reg', 4, { clock: clk.asUInt().asClock(), reset: sweep_applied_reset, init: m.lit(0, 4) })
    );
    const envelope_timer_reg = m.dontTouch(
      m.reg('envelope_timer_reg', 3, {
        clock: clk.asUInt().asClock(),
        reset: sweep_applied_reset,
        init: m.lit(0, 3),
      })
    );
    const playing_reg = m.dontTouch(
      m.reg('playing_reg', 1, { clock: clk.asUInt().asClock(), reset: sweep_applied_reset, init: m.lit(0, 1) })
    );
    const timer_reg = m.dontTouch(
      m.reg('timer_reg', 11, { clock: clk.asUInt().asClock(), reset: sweep_applied_reset, init: m.lit(0, 11) })
    );
    const duty_pos_reg = m.dontTouch(
      m.reg('duty_pos_reg', 3, { clock: clk.asUInt().asClock(), reset: sweep_applied_reset, init: m.lit(0, 3) })
    );
    const suppressed_reg = m.dontTouch(
      m.reg('suppressed_reg', 1, {
        clock: clk.asUInt().asClock(),
        reset: sweep_applied_reset,
        init: m.lit(1, 1),
      })
    );
    const sweep_timer_reg = m.dontTouch(
      m.reg('sweep_timer_reg', 3, {
        clock: clk.asUInt().asClock(),
        reset: sweep_applied_reset,
        init: m.lit(0, 3),
      })
    );
    const sweep_overflow_reg = m.dontTouch(
      m.reg('sweep_overflow_reg', 1, {
        clock: clk.asUInt().asClock(),
        reset: sweep_applied_reset,
        init: m.lit(0, 1),
      })
    );
    const sweep_freq_reg = m.dontTouch(
      m.reg('sweep_freq_reg', 11, {
        clock: clk.asUInt().asClock(),
        reset: sweep_applied_reset,
        init: m.lit(0, 11),
      })
    );
    const sweep_applied_reg = m.dontTouch(
      m.reg('sweep_applied_reg', 1, {
        clock: clk.asUInt().asClock(),
        reset: sweep_applied_reset,
        init: m.lit(0, 1),
      })
    );

    previous_envelope_reg.connect(ce.and(envelope_write).mux(envelope.bits(3, 0), previous_envelope));
    apply_envelope_reg.connect(ce.mux(envelope_write, apply_envelope));
    const after_tick = length_extra
      .or(frame_tick.and(frame_seq.bits(0).not().asUInt()).and(freq_hi.bits(6)))
      .and(length_counter.neq(m.lit(0, 7)))
      .mux(length_counter.subWrap(m.lit(1, 7)), length_counter);
    const playing_reg_choice = trigger.and(after_tick.eq(m.lit(0, 7))).mux(
      freq_hi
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
      apply_envelope
        .and(playing)
        .mux(volume_reg_part, tick.and(envelope_timer.lt(m.lit(2, 3))).mux(step, volume))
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
      ce.mux(
        dac_on.and(trigger.or(playing.and(playing_reg_choice_2.neq(m.lit(0, 7))).and(sweep_overflow.not()))),
        playing
      )
    );
    const running = timer_tick.and(playing).and(trigger_busy.not());
    const advance = running.and(timer.eq(m.lit(0, 11)));
    const timer_reg_choice = trigger.mux(
      frequency.not(),
      running.mux(
        advance.mux(sweep_applied.mux(sweep_freq, frequency).not(), timer.subWrap(m.lit(1, 11))),
        timer
      )
    );
    timer_reg.connect(ce.mux(timer_reg_choice, timer));
    duty_pos_reg.connect(
      ce
        .and(advance)
        .and(trigger.not())
        .mux(duty_pos.add(m.lit(1, 3)), duty_pos.pad(4))
    );
    suppressed_reg.connect(ce.mux(trigger.mux(playing.not(), suppressed.and(advance.not())), suppressed));
    const sweep_applied_reg_enabled = playing
      .and(frame_tick)
      .and(frame_seq.bits(1, 0).eq(m.lit(2, 2)))
      .and(sweep_enabled)
      .and(sweep_reg.bits(6, 4).neq(m.lit(0, 3)));
    const sweep_timer_reg_choice = trigger.mux(
      sweep_reg.bits(6, 4),
      sweep_applied_reg_enabled.mux(
        sweep_timer.eq(m.lit(1, 3)).mux(sweep_reg.bits(6, 4), sweep_timer.subWrap(m.lit(1, 3))),
        sweep_timer
      )
    );
    sweep_timer_reg.connect(ce.mux(sweep_timer_reg_choice, sweep_timer));
    const original = m.lit(0, 1).cat(trigger.mux(frequency, sweep_freq));
    const delta = original.shr(sweep_reg.bits(2, 0));
    const candidate = sweep_reg.bits(3).mux(original.subWrap(delta), original.add(delta).bits(11, 0));
    const update = sweep_applied_reg_enabled.and(sweep_timer.eq(m.lit(1, 3)));
    const overflow = trigger
      .and(sweep_enabled)
      .and(candidate.bits(11))
      .or(
        update.and(
          candidate
            .bits(11)
            .or(candidate.add(candidate.shr(sweep_reg.bits(2, 0))).bits(11))
            .asUInt()
        )
      );
    sweep_overflow_reg.connect(ce.mux(sweep_reg.bits(3).not().asUInt().and(overflow).asUInt(), sweep_overflow));
    sweep_freq_reg.connect(
      ce.mux(trigger.mux(frequency, update.mux(candidate.bits(10, 0), sweep_freq)), sweep_freq)
    );
    sweep_applied_reg.connect(
      ce.mux(trigger.not().and(frequency_write.not()).and(sweep_applied.or(update)), sweep_applied)
    );
    const dac_on_neq = envelope.bits(7, 3).neq(m.lit(0, 5));
    dac_on.connect(dac_on_neq);
    frequency.connect(freq_hi.bits(2, 0).cat(freq_lo));
    sweep_enabled.connect(m.lit(has_sweep, 1).and(sweep_reg.bits(2, 0).neq(m.lit(0, 3))));
    const duty_pattern_choice = length_duty
      .bits(7, 6)
      .eq(m.lit(1, 1))
      .mux(
        m.lit(0x81, 8),
        length_duty
          .bits(7, 6)
          .eq(m.lit(2, 2))
          .mux(m.lit(0x87, 8), length_duty.bits(7, 6).eq(m.lit(3, 2)).mux(m.lit(0x7e, 8), m.lit(0, 8)))
      );
    const duty_pattern_choice_2 = length_duty.bits(7, 6).eq(m.lit(0, 1)).mux(m.lit(1, 8), duty_pattern_choice);

    // Phase 0 is the high bit of the reference duty pattern.
    duty_pattern.connect(duty_pattern_choice_2);
    enabled.connect(playing.and(dac_on_neq));
    output.connect(
      playing
        .and(dac_on_neq)
        .and(suppressed.not())
        .and(duty_pattern_choice_2.shr(duty_pos.not()).bits(0))
        .mux(volume, m.lit(0, 4))
    );
    previous_envelope.connect(previous_envelope_reg);
    apply_envelope.connect(apply_envelope_reg);
    length_counter.connect(length_counter_reg);
    volume.connect(volume_reg);
    envelope_timer.connect(envelope_timer_reg);
    playing.connect(playing_reg);
    timer.connect(timer_reg);
    duty_pos.connect(duty_pos_reg);
    suppressed.connect(suppressed_reg);
    sweep_timer.connect(sweep_timer_reg);
    sweep_overflow.connect(sweep_overflow_reg);
    sweep_freq.connect(sweep_freq_reg);
    sweep_applied.connect(sweep_applied_reg);
  }
);
