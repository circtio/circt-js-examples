// SpeakerToggle from circt-rb-examples, apple2/hdl/audio_pwm.rb.

import { defineModule } from '@circt/circt';

export const SpeakerToggle = defineModule('apple2_speaker_toggle', (m) => {
  const clk = m.input('clk', 1);
  const toggle = m.input('toggle', 1);
  const speaker = m.output('speaker', 1);

  // Internal register
  const speaker_state = m.wire('speaker_state', 1);

  // Toggle speaker state when toggle signal is high
  const speaker_state_reg = m.dontTouch(m.reg('speaker_state_reg', 1, { clock: clk.asUInt().asClock() }));

  speaker_state_reg.connect(toggle.mux(speaker_state.not(), speaker_state));
  speaker.connect(speaker_state);
  speaker_state.connect(speaker_state_reg);
});
