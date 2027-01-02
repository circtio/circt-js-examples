// MBC1 from circt-rb-examples, gameboy/hdl/mappers/mbc1.rb.

import { defineModule } from '@circt/circt';

export const MBC1 = defineModule('game_boy_mbc1', (m) => {
  const clk = m.input('clk', 1);
  const ce = m.input('ce', 1);
  const reset = m.input('reset', 1);
  const cpu_addr = m.input('cpu_addr', 16);
  const cpu_di = m.input('cpu_di', 8);
  const cpu_wr = m.input('cpu_wr', 1);
  const rom_mask = m.input('rom_mask', 7);
  const ram_mask = m.input('ram_mask', 2);
  const rom_bank = m.output('rom_bank', 7);
  const rom_bank_0 = m.output('rom_bank_0', 7);
  const ram_bank = m.output('ram_bank', 2);
  const ram_enable = m.output('ram_enable', 1);

  // Internal registers
  const ram_en = m.wire('ram_en', 1);
  const rom_bank_reg = m.wire('rom_bank_reg', 5);
  const ram_bank_reg = m.wire('ram_bank_reg', 2);
  const mode = m.wire('mode', 1);
  const mode_reset = reset.asUInt().asUInt().asAsyncReset();

  // Register writes (active on CPU write to ROM/RAM areas) RAM Enable (0x0000-0x1FFF)
  const ram_en_reg = m.dontTouch(
    m.reg('ram_en_reg', 1, { clock: clk.asUInt().asClock(), reset: mode_reset, init: m.lit(0, 1) })
  );

  // ROM Bank Number (0x2000-0x3FFF)
  const rom_bank_reg_reg = m.dontTouch(
    m.reg('rom_bank_reg_reg', 5, { clock: clk.asUInt().asClock(), reset: mode_reset, init: m.lit(1, 5) })
  );

  // RAM Bank Number / Upper ROM (0x4000-0x5FFF)
  const ram_bank_reg_reg = m.dontTouch(
    m.reg('ram_bank_reg_reg', 2, { clock: clk.asUInt().asClock(), reset: mode_reset, init: m.lit(0, 2) })
  );

  // Banking Mode (0x6000-0x7FFF)
  const mode_reg = m.dontTouch(
    m.reg('mode_reg', 1, { clock: clk.asUInt().asClock(), reset: mode_reset, init: m.lit(0, 1) })
  );

  ram_en_reg.connect(
    ce
      .and(cpu_wr)
      .and(cpu_addr.bits(15, 13).eq(m.lit(0, 3)))
      .mux(cpu_di.bits(3, 0).eq(m.lit(0xa, 4)), ram_en)
  );
  rom_bank_reg_reg.connect(
    ce
      .and(cpu_wr)
      .and(cpu_addr.bits(15, 13).eq(m.lit(1, 3)))
      .mux(cpu_di.bits(4, 0), rom_bank_reg)
  );
  ram_bank_reg_reg.connect(
    ce
      .and(cpu_wr)
      .and(cpu_addr.bits(15, 13).eq(m.lit(2, 3)))
      .mux(cpu_di.bits(1, 0), ram_bank_reg)
  );
  mode_reg.connect(
    ce
      .and(cpu_wr)
      .and(cpu_addr.bits(15, 13).eq(m.lit(3, 3)))
      .mux(cpu_di.bits(0), mode)
  );

  // RAM enable output
  ram_enable.connect(ram_en);

  // Apply ROM mask
  rom_bank.connect(ram_bank_reg.cat(rom_bank_reg.eq(m.lit(0, 5)).mux(m.lit(1, 5), rom_bank_reg)).and(rom_mask));

  // Bank 0 ROM bank (only affected in mode 1)
  rom_bank_0.connect(mode.mux(ram_bank_reg.cat(m.lit(0, 5)).and(rom_mask), m.lit(0, 7)));

  // RAM bank (only in mode 1, otherwise bank 0)
  ram_bank.connect(mode.mux(ram_bank_reg.and(ram_mask), m.lit(0, 2)));
  ram_en.connect(ram_en_reg);
  rom_bank_reg.connect(rom_bank_reg_reg);
  ram_bank_reg.connect(ram_bank_reg_reg);
  mode.connect(mode_reg);
});
