// AudioPWM from circt-rb-examples, apple2/hdl/audio_pwm.rb.

import { defineModule } from '@circt/circt';

export const AudioPWM = defineModule('apple2_audio_pwm', (m) => {
  const clk = m.input('clk', 1);
  const audio = m.input('audio', 8);
  const aud_pwm = m.output('aud_pwm', 1);
  const aud_sd = m.output('aud_sd', 1);

  // Internal registers
  const counter = m.wire('counter', 8);
  const audio_latched = m.wire('audio_latched', 8);
  const aud_pwm_reg = m.wire('aud_pwm_reg', 1);

  // Latch audio sample at start of each PWM period (counter == 0)
  const audio_latched_reg = m.dontTouch(m.reg('audio_latched_reg', 8, { clock: clk.asUInt().asClock() }));
  const aud_pwm_reg_reg = m.dontTouch(m.reg('aud_pwm_reg_reg', 1, { clock: clk.asUInt().asClock() }));

  // Increment counter (wraps at 255)
  const counter_reg = m.dontTouch(m.reg('counter_reg', 8, { clock: clk.asUInt().asClock() }));

  audio_latched_reg.connect(counter.eq(m.lit(0, 8)).mux(audio, audio_latched));
  aud_pwm_reg_reg.connect(
    counter
      .lt(m.lit(1, 8))
      .or(
        counter
          .lt(audio_latched)
          .and(counter.lt(m.lit(0xff, 8)))
          .asUInt()
      )
      .asUInt()
  );
  counter_reg.connect(counter.add(m.lit(1, 8)));

  // Audio shutdown is always off (audio enabled)
  aud_sd.connect(m.lit(1, 1));
  aud_pwm.connect(aud_pwm_reg);
  audio_latched.connect(audio_latched_reg);
  aud_pwm_reg.connect(aud_pwm_reg_reg);
  counter.connect(counter_reg);
});
