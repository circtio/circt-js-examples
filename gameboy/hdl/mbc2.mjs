// MBC2 from circt-rb-examples, gameboy/hdl/mappers/mbc2.rb.

import { defineModule } from '@circt/circt';

export const MBC2 = defineModule('game_boy_mbc2', (m) => {
  const clk = m.input('clk', 1);
  const ce = m.input('ce', 1);
  const reset = m.input('reset', 1);
  const cpu_addr = m.input('cpu_addr', 16);
  const cpu_di = m.input('cpu_di', 8);
  const cpu_wr = m.input('cpu_wr', 1);
  const rom_mask = m.input('rom_mask', 4);
  const cart_mbc_type = m.input('cart_mbc_type', 8);
  const rom_bank = m.output('rom_bank', 4);
  const ram_addr = m.output('ram_addr', 9);
  const ram_enable = m.output('ram_enable', 1);
  const has_battery = m.output('has_battery', 1);

  // Internal registers
  const ram_en = m.wire('ram_en', 1);
  const rom_bank_reg = m.wire('rom_bank_reg', 4);
  const rom_bank_reg_reset = reset.asUInt().asUInt().asAsyncReset();

  // RAM Enable (0x0000-0x1FFF, A8=0)
  const ram_en_reg = m.dontTouch(
    m.reg('ram_en_reg', 1, { clock: clk.asUInt().asClock(), reset: rom_bank_reg_reset, init: m.lit(0, 1) })
  );
  const rom_bank_reg_reg = m.dontTouch(
    m.reg('rom_bank_reg_reg', 4, {
      clock: clk.asUInt().asClock(),
      reset: rom_bank_reg_reset,
      init: m.lit(1, 4),
    })
  );

  const ram_en_reg_choice = ce
    .and(cpu_wr)
    .and(cpu_addr.bits(15).not().asUInt())
    .and(cpu_addr.bits(14).not().asUInt())
    .and(cpu_addr.bits(8).not().asUInt())
    .mux(cpu_di.bits(3, 0).eq(m.lit(0xa, 4)), ram_en);
  ram_en_reg.connect(ram_en_reg_choice);
  const rom_bank_reg_reg_choice = ce
    .and(cpu_wr)
    .and(cpu_addr.bits(15).not().asUInt())
    .and(cpu_addr.bits(14).not().asUInt())
    .and(cpu_addr.bits(8))
    .mux(cpu_di.bits(3, 0).eq(m.lit(0, 4)).mux(m.lit(1, 4), cpu_di.bits(3, 0)), rom_bank_reg);
  rom_bank_reg_reg.connect(rom_bank_reg_reg_choice);

  // RAM enable output
  ram_enable.connect(ram_en);

  // Apply ROM mask
  rom_bank.connect(rom_bank_reg.eq(m.lit(0, 4)).mux(m.lit(1, 4), rom_bank_reg).and(rom_mask));

  // RAM address - only 512 bytes (9 bits), mapped at 0xA000-0xA1FF
  ram_addr.connect(cpu_addr.bits(8, 0));

  // Has battery if type 0x06
  has_battery.connect(cart_mbc_type.eq(m.lit(6, 8)));
  ram_en.connect(ram_en_reg);
  rom_bank_reg.connect(rom_bank_reg_reg);
});
