// AudioDac from circt-rb-examples, gameboy/hdl/apu/dac.rb.

import { defineModule } from '@circt/circt';

export const AudioDac = defineModule('game_boy_audio_dac', (m) => {
  const clk = m.input('clk', 1);
  const ce = m.input('ce', 1);
  const reset = m.input('reset', 1);
  const active = m.input('active', 1);
  const remove_pops = m.input('remove_pops', 1);
  const sample = m.input('sample', 4);
  const level = m.output('level', 9);

  const decay = m.wire('decay', 7);
  const level_reset = reset.asUInt().asUInt().asAsyncReset();

  const decay_reg = m.dontTouch(
    m.reg('decay_reg', 7, { clock: clk.asUInt().asClock(), reset: level_reset, init: m.lit(0, 7) })
  );
  const level_reg = m.dontTouch(
    m.reg('level_reg', 9, { clock: clk.asUInt().asClock(), reset: level_reset, init: m.lit(0, 9) })
  );

  decay_reg.connect(
    ce.mux(active.or(decay.eq(m.lit(0, 7))).mux(m.lit(0x64, 7), decay.subWrap(m.lit(1, 7))), decay)
  );
  const released = decay
    .eq(m.lit(0, 7))
    .and(level.neq(m.lit(0, 9)))
    .asUInt()
    .mux(level.bits(8).mux(level.add(m.lit(1, 9)), level.subWrap(m.lit(1, 9)).pad(10)), level.pad(10));
  const level_reg_choice = ce.mux(
    active.mux(
      remove_pops.mux(m.lit(0, 1).cat(sample).cat(m.lit(0, 4)), sample.xor(m.lit(7, 4)).cat(m.lit(0, 5))),
      released.bits(8, 0)
    ),
    level
  );
  level_reg.connect(level_reg_choice);
  decay.connect(decay_reg);
  level.connect(level_reg);
});
