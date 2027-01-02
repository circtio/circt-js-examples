// WaveRam from circt-rb-examples, gameboy/hdl/apu/sound.rb.

import { defineModule } from '@circt/circt';

// prettier-ignore
const samples_image = [
  0x84, 0x40, 0x43, 0xaa, 0x2d, 0x78, 0x92, 0x3c, 0x60, 0x59, 0x59, 0xb0, 0x34, 0xb8, 0x2e, 0xda,
];

export const WaveRam = defineModule('game_boy_wave_ram', (m) => {
  const clk = m.input('clk', 1);
  const write = m.input('write', 1);
  const address = m.input('address', 4);
  const data = m.input('data', 8);
  const playback_address = m.input('playback_address', 4);
  const read_data = m.output('read_data', 8);
  const playback_data = m.output('playback_data', 8);

  const samples = m.memory('samples', 8, { depth: 16, initial: samples_image });
  samples.write(address, data, { clock: clk.asUInt().asClock(), enable: write.bits(0) });
  const samples_read = samples.read(address, { clock: clk.asUInt().asClock() });
  const samples_read_2 = samples.read(playback_address, { clock: clk.asUInt().asClock() });

  read_data.connect(samples_read);
  playback_data.connect(samples_read_2);
});
