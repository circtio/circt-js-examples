// IndirectAddressCalc from circt-rb-examples, mos6502/hdl/address_gen/indirect_address_calc.rb.

import { defineModule } from '@circt/circt';

export const IndirectAddressCalc = defineModule('mos6502_indirect_address_calc', (m) => {
  const mode = m.input('mode', 4);
  const operand_lo = m.input('operand_lo', 8);
  const operand_hi = m.input('operand_hi', 8);
  const x_reg = m.input('x_reg', 8);
  const ptr_addr_lo = m.output('ptr_addr_lo', 16);
  const ptr_addr_hi = m.output('ptr_addr_hi', 16);

  // Helper calculations
  const abs_addr = m.node('abs_addr', operand_hi.cat(operand_lo));
  const zp_addr_x = m.node('zp_addr_x', operand_lo.add(x_reg).bits(7, 0));
  const ind_hi_normal = m.node('ind_hi_normal', abs_addr.add(m.lit(1, 16)).bits(15, 0));
  const ind_hi_buggy = m.node('ind_hi_buggy', operand_hi.cat(m.lit(0, 8)));

  const ptr_addr_lo_choice = mode
    .eq(m.lit(9, 4))
    .mux(
      abs_addr,
      mode
        .eq(m.lit(0xa, 4))
        .mux(m.lit(0, 8).cat(zp_addr_x), mode.eq(m.lit(0xb, 4)).mux(m.lit(0, 8).cat(operand_lo), m.lit(0, 16)))
    );
  ptr_addr_lo.connect(ptr_addr_lo_choice);
  const ptr_addr_hi_choice = mode
    .eq(m.lit(0xa, 4))
    .mux(
      m.lit(0, 8).cat(zp_addr_x.add(m.lit(1, 8)).bits(7, 0)),
      mode.eq(m.lit(0xb, 4)).mux(m.lit(0, 8).cat(operand_lo.add(m.lit(1, 8)).bits(7, 0)), m.lit(0, 16))
    );
  ptr_addr_hi.connect(
    mode.eq(m.lit(9, 4)).mux(operand_lo.eq(m.lit(0xff, 8)).mux(ind_hi_buggy, ind_hi_normal), ptr_addr_hi_choice)
  );
});
