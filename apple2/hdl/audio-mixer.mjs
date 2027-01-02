// AudioMixer from circt-rb-examples, apple2/hdl/audio_pwm.rb.

import { defineModule } from '@circt/circt';

export const AudioMixer = defineModule('apple2_audio_mixer', (m) => {
  const speaker = m.input('speaker', 1);
  m.input('cassette_in', 1);
  const audio_out = m.output('audio_out', 8);

  audio_out.connect(speaker.mux(m.lit(0xc0, 8), m.lit(0x40, 8)));
});
