// AddressGenerator from circt-rb-examples, mos6502/hdl/address_gen/address_generator.rb.

import { defineModule } from '@circt/circt';

export const AddressGenerator = defineModule('mos6502_address_generator', (m) => {
  const mode = m.input('mode', 4);
  const operand_lo = m.input('operand_lo', 8);
  const operand_hi = m.input('operand_hi', 8);
  const x_reg = m.input('x_reg', 8);
  const y_reg = m.input('y_reg', 8);
  const pc = m.input('pc', 16);
  const sp = m.input('sp', 8);
  const indirect_lo = m.input('indirect_lo', 8);
  const indirect_hi = m.input('indirect_hi', 8);
  const eff_addr = m.output('eff_addr', 16);
  const page_cross = m.output('page_cross', 1);
  const is_zero_page = m.output('is_zero_page', 1);

  // Calculate intermediate values
  const abs_addr = m.node('abs_addr', operand_hi.cat(operand_lo));
  const abs_x_addr = m.node('abs_x_addr', abs_addr.add(m.lit(0, 8).cat(x_reg)).bits(15, 0));
  const abs_y_addr = m.node('abs_y_addr', abs_addr.add(m.lit(0, 8).cat(y_reg)).bits(15, 0));
  const ind_addr = m.node('ind_addr', indirect_hi.cat(indirect_lo));
  const ind_y_addr = m.node('ind_y_addr', ind_addr.add(m.lit(0, 8).cat(y_reg)).bits(15, 0));

  // Relative address with sign extension rel_addr = pc + sign_extend(operand_lo)
  const rel_offset = m.node(
    'rel_offset',
    operand_lo.bits(7).mux(m.lit(0xff, 8).cat(operand_lo), m.lit(0, 8).cat(operand_lo))
  );
  const rel_addr = m.node('rel_addr', pc.add(rel_offset).bits(15, 0));
  const stack_addr = m.node('stack_addr', m.lit(1, 8).cat(sp));

  const eff_addr_choice = mode
    .eq(m.lit(0xa, 4))
    .mux(
      ind_addr,
      mode
        .eq(m.lit(0xb, 4))
        .mux(
          ind_y_addr,
          mode.eq(m.lit(0xc, 4)).mux(rel_addr, mode.eq(m.lit(0xd, 4)).mux(stack_addr, m.lit(0, 16)))
        )
    );
  const eff_addr_choice_2 = mode
    .eq(m.lit(6, 3))
    .mux(
      abs_addr,
      mode
        .eq(m.lit(7, 3))
        .mux(
          abs_x_addr,
          mode.eq(m.lit(8, 4)).mux(abs_y_addr, mode.eq(m.lit(9, 4)).mux(ind_addr, eff_addr_choice))
        )
    );
  const eff_addr_choice_3 = mode
    .eq(m.lit(4, 3))
    .mux(
      m.lit(0, 8).cat(operand_lo.add(x_reg).bits(7, 0)),
      mode.eq(m.lit(5, 3)).mux(m.lit(0, 8).cat(operand_lo.add(y_reg).bits(7, 0)), eff_addr_choice_2)
    );
  const eff_addr_choice_4 = mode
    .eq(m.lit(1, 1))
    .mux(
      m.lit(0, 16),
      mode
        .eq(m.lit(2, 2))
        .mux(m.lit(0, 16), mode.eq(m.lit(3, 2)).mux(m.lit(0, 8).cat(operand_lo), eff_addr_choice_3))
    );
  eff_addr.connect(mode.eq(m.lit(0, 1)).mux(m.lit(0, 16), eff_addr_choice_4));
  const page_cross_choice = mode
    .eq(m.lit(0xb, 4))
    .mux(
      ind_y_addr.bits(15, 8).neq(indirect_hi),
      mode.eq(m.lit(0xc, 4)).mux(rel_addr.bits(15, 8).neq(pc.bits(15, 8)), m.lit(0, 1))
    );
  const page_cross_choice_2 = mode
    .eq(m.lit(7, 3))
    .mux(
      abs_x_addr.bits(15, 8).neq(operand_hi),
      mode.eq(m.lit(8, 4)).mux(abs_y_addr.bits(15, 8).neq(operand_hi), page_cross_choice)
    );
  page_cross.connect(page_cross_choice_2);
  is_zero_page.connect(
    mode
      .eq(m.lit(3, 2))
      .mux(
        m.lit(1, 1),
        mode.eq(m.lit(4, 3)).mux(m.lit(1, 1), mode.eq(m.lit(5, 3)).mux(m.lit(1, 1), m.lit(0, 1)))
      )
  );
});
