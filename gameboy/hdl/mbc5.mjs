// MBC5 from circt-rb-examples, gameboy/hdl/mappers/mbc5.rb.

import { defineModule } from '@circt/circt';

export const MBC5 = defineModule('game_boy_mbc5', (m) => {
  const clk = m.input('clk', 1);
  const ce = m.input('ce', 1);
  const reset = m.input('reset', 1);
  const cpu_addr = m.input('cpu_addr', 16);
  const cpu_di = m.input('cpu_di', 8);
  const cpu_wr = m.input('cpu_wr', 1);
  const rom_mask = m.input('rom_mask', 9);
  const ram_mask = m.input('ram_mask', 4);
  const has_ram = m.input('has_ram', 1);
  const cart_mbc_type = m.input('cart_mbc_type', 8);
  const rom_bank = m.output('rom_bank', 9);
  const ram_bank = m.output('ram_bank', 4);
  const ram_enable = m.output('ram_enable', 1);
  const has_battery = m.output('has_battery', 1);
  const rumbling = m.output('rumbling', 1);

  // Internal registers
  const ram_en = m.wire('ram_en', 1);
  const rom_bank_reg = m.wire('rom_bank_reg', 9);
  const ram_bank_reg = m.wire('ram_bank_reg', 4);
  const ram_bank_reg_reset = reset.asUInt().asUInt().asAsyncReset();

  // Register writes RAM Enable (0x0000-0x1FFF)
  const ram_en_reg = m.dontTouch(
    m.reg('ram_en_reg', 1, { clock: clk.asUInt().asClock(), reset: ram_bank_reg_reset, init: m.lit(0, 1) })
  );

  // ROM Bank Low (0x2000-0x2FFF) and High (0x3000-0x3FFF) Combined into nested mux to avoid assignment conflicts
  const rom_bank_reg_reg = m.dontTouch(
    m.reg('rom_bank_reg_reg', 9, {
      clock: clk.asUInt().asClock(),
      reset: ram_bank_reg_reset,
      init: m.lit(1, 9),
    })
  );

  // RAM Bank Number (0x4000-0x5FFF)
  const ram_bank_reg_reg = m.dontTouch(
    m.reg('ram_bank_reg_reg', 4, {
      clock: clk.asUInt().asClock(),
      reset: ram_bank_reg_reset,
      init: m.lit(0, 4),
    })
  );

  ram_en_reg.connect(
    ce
      .and(cpu_wr)
      .and(cpu_addr.bits(15, 13).eq(m.lit(0, 3)))
      .mux(cpu_di.eq(m.lit(0xa, 8)), ram_en)
  );
  const rom_bank_reg_reg_choice = ce
    .and(cpu_wr)
    .and(cpu_addr.bits(15, 12).eq(m.lit(2, 4)))
    .mux(
      rom_bank_reg.bits(8).asUInt().cat(cpu_di),
      ce
        .and(cpu_wr)
        .and(cpu_addr.bits(15, 12).eq(m.lit(3, 4)))
        .mux(cpu_di.bits(0).asUInt().cat(rom_bank_reg.bits(7, 0)), rom_bank_reg)
    );
  rom_bank_reg_reg.connect(rom_bank_reg_reg_choice);
  ram_bank_reg_reg.connect(
    ce
      .and(cpu_wr)
      .and(cpu_addr.bits(15, 13).eq(m.lit(2, 3)))
      .mux(cpu_di.bits(3, 0), ram_bank_reg)
  );

  // RAM enable output (only when has RAM)
  ram_enable.connect(ram_en.and(has_ram));

  // ROM bank with mask (no bank 0->1 mapping in MBC5)
  rom_bank.connect(rom_bank_reg.and(rom_mask));

  // RAM bank with mask
  ram_bank.connect(ram_bank_reg.and(ram_mask));

  // Rumble from bit 3 of RAM bank register
  rumbling.connect(ram_bank_reg.bits(3));

  // Has battery if type 0x1B or 0x1E
  has_battery.connect(
    cart_mbc_type
      .eq(m.lit(0x1b, 8))
      .or(cart_mbc_type.eq(m.lit(0x1e, 8)))
      .asUInt()
  );
  ram_en.connect(ram_en_reg);
  rom_bank_reg.connect(rom_bank_reg_reg);
  ram_bank_reg.connect(ram_bank_reg_reg);
});
