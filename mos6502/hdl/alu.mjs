// ALU from circt-rb-examples, mos6502/hdl/alu.rb.

import { defineModule } from '@circt/circt';

export const ALU = defineModule('mos6502_alu', (m) => {
  const a = m.input('a', 8);
  const b = m.input('b', 8);
  const c_in = m.input('c_in', 1);
  const d_flag = m.input('d_flag', 1);
  const op = m.input('op', 4);
  const result = m.output('result', 8);
  const n = m.output('n', 1);
  const z = m.output('z', 1);
  const c = m.output('c', 1);
  const v = m.output('v', 1);

  // Binary arithmetic - 9-bit for carry detection
  const bin_sum = m.node(
    'bin_sum',
    m.lit(0, 1).cat(a).add(m.lit(0, 1).cat(b)).add(m.lit(0, 8).cat(c_in)).bits(8, 0)
  );
  const b_inv = m.node('b_inv', b.not());
  const bin_diff = m.node(
    'bin_diff',
    m.lit(0, 1).cat(a).add(m.lit(0, 1).cat(b_inv)).add(m.lit(0, 8).cat(c_in)).bits(8, 0)
  );

  // BCD arithmetic - nibble extraction
  const al = m.node('al', a.bits(3, 0));
  const ah = m.node('ah', a.bits(7, 4));
  const bl = m.node('bl', b.bits(3, 0));
  const bh = m.node('bh', b.bits(7, 4));

  // BCD add - low nibble
  const sum_l_raw = m.node(
    'sum_l_raw',
    m.lit(0, 1).cat(al).add(m.lit(0, 1).cat(bl)).add(m.lit(0, 4).cat(c_in)).bits(4, 0)
  );
  const carry_l = m.node('carry_l', sum_l_raw.gt(m.lit(9, 5)));
  const adj_l = m.node('adj_l', carry_l.mux(sum_l_raw.add(m.lit(6, 5)).bits(3, 0), sum_l_raw.bits(3, 0)));

  // BCD add - high nibble
  const sum_h_raw = m.node(
    'sum_h_raw',
    m.lit(0, 1).cat(ah).add(m.lit(0, 1).cat(bh)).add(m.lit(0, 4).cat(carry_l.asUInt())).bits(4, 0)
  );
  const carry_h = m.node('carry_h', sum_h_raw.gt(m.lit(9, 5)));
  const adj_h = m.node('adj_h', carry_h.mux(sum_h_raw.add(m.lit(6, 5)).bits(3, 0), sum_h_raw.bits(3, 0)));

  // BCD subtract - low nibble
  const diff_l_raw = m.node(
    'diff_l_raw',
    m.lit(0, 1).cat(al).subWrap(m.lit(0, 1).cat(bl)).subWrap(m.lit(0, 4).cat(c_in.not()))
  );
  const borrow_l = m.node('borrow_l', diff_l_raw.bits(4));
  const sub_adj_l = m.node(
    'sub_adj_l',
    borrow_l.mux(diff_l_raw.add(m.lit(0xa, 5)).bits(3, 0), diff_l_raw.bits(3, 0))
  );

  // BCD subtract - high nibble
  const diff_h_raw = m.node(
    'diff_h_raw',
    m.lit(0, 1).cat(ah).subWrap(m.lit(0, 1).cat(bh)).subWrap(m.lit(0, 4).cat(borrow_l.asUInt()))
  );
  const borrow_h = m.node('borrow_h', diff_h_raw.bits(4));
  const sub_adj_h = m.node(
    'sub_adj_h',
    borrow_h.mux(diff_h_raw.add(m.lit(0xa, 5)).bits(3, 0), diff_h_raw.bits(3, 0))
  );

  // BCD results
  const bcd_add_result = m.node('bcd_add_result', adj_h.cat(adj_l));
  const bcd_sub_result = m.node('bcd_sub_result', sub_adj_h.cat(sub_adj_l));

  // Simple operation results
  const and_result = m.node('and_result', a.and(b));
  const ora_result = m.node('ora_result', a.or(b));
  const eor_result = m.node('eor_result', a.xor(b));
  const asl_result = m.node('asl_result', a.bits(6, 0).cat(m.lit(0, 1)));
  const lsr_result = m.node('lsr_result', m.lit(0, 1).cat(a.bits(7, 1)));
  const rol_result = m.node('rol_result', a.bits(6, 0).cat(c_in));
  const ror_result = m.node('ror_result', c_in.cat(a.bits(7, 1)));
  const inc_result = m.node('inc_result', a.add(m.lit(1, 8)).bits(7, 0));
  const dec_result = m.node('dec_result', a.subWrap(m.lit(1, 8)).bits(7, 0));
  const cmp_result = m.node('cmp_result', a.subWrap(b).bits(7, 0));

  // ADC/SBC final results
  const adc_result = m.node('adc_result', d_flag.mux(bcd_add_result, bin_sum.bits(7, 0)));
  const sbc_result = m.node('sbc_result', d_flag.mux(bcd_sub_result, bin_diff.bits(7, 0)));

  const result_choice = op
    .eq(m.lit(0xa, 4))
    .mux(
      dec_result,
      op
        .eq(m.lit(0xb, 4))
        .mux(
          cmp_result,
          op.eq(m.lit(0xc, 4)).mux(a, op.eq(m.lit(0xd, 4)).mux(b, op.eq(m.lit(0xf, 4)).mux(a, a)))
        )
    );
  const result_choice_2 = op
    .eq(m.lit(6, 3))
    .mux(
      lsr_result,
      op
        .eq(m.lit(7, 3))
        .mux(rol_result, op.eq(m.lit(8, 4)).mux(ror_result, op.eq(m.lit(9, 4)).mux(inc_result, result_choice)))
    );
  const result_choice_3 = op
    .eq(m.lit(2, 2))
    .mux(
      and_result,
      op
        .eq(m.lit(3, 2))
        .mux(
          ora_result,
          op.eq(m.lit(4, 3)).mux(eor_result, op.eq(m.lit(5, 3)).mux(asl_result, result_choice_2))
        )
    );

  // Result output - main case select
  result.connect(op.eq(m.lit(0, 1)).mux(adc_result, op.eq(m.lit(1, 1)).mux(sbc_result, result_choice_3)));
  const n_choice = op
    .eq(m.lit(0xa, 4))
    .mux(
      dec_result.bits(7),
      op
        .eq(m.lit(0xb, 4))
        .mux(
          cmp_result.bits(7),
          op.eq(m.lit(0xc, 4)).mux(b.bits(7), op.eq(m.lit(0xd, 4)).mux(b.bits(7), m.lit(0, 1)))
        )
    );
  const n_choice_2 = op
    .eq(m.lit(7, 3))
    .mux(
      rol_result.bits(7),
      op.eq(m.lit(8, 4)).mux(ror_result.bits(7), op.eq(m.lit(9, 4)).mux(inc_result.bits(7), n_choice))
    );
  const n_choice_3 = op
    .eq(m.lit(3, 2))
    .mux(
      ora_result.bits(7),
      op
        .eq(m.lit(4, 3))
        .mux(
          eor_result.bits(7),
          op.eq(m.lit(5, 3)).mux(asl_result.bits(7), op.eq(m.lit(6, 3)).mux(m.lit(0, 1), n_choice_2))
        )
    );
  const n_choice_4 = op
    .eq(m.lit(0, 1))
    .mux(
      adc_result.bits(7),
      op.eq(m.lit(1, 1)).mux(sbc_result.bits(7), op.eq(m.lit(2, 2)).mux(and_result.bits(7), n_choice_3))
    );

  // N flag (negative)
  n.connect(n_choice_4);
  const z_choice = op
    .eq(m.lit(0xb, 4))
    .mux(
      a.eq(b),
      op
        .eq(m.lit(0xc, 4))
        .mux(a.and(b).eq(m.lit(0, 8)), op.eq(m.lit(0xd, 4)).mux(b.eq(m.lit(0, 8)), m.lit(0, 1)))
    );
  const z_choice_2 = op
    .eq(m.lit(8, 4))
    .mux(
      ror_result.eq(m.lit(0, 8)),
      op
        .eq(m.lit(9, 4))
        .mux(inc_result.eq(m.lit(0, 8)), op.eq(m.lit(0xa, 4)).mux(dec_result.eq(m.lit(0, 8)), z_choice))
    );
  const z_choice_3 = op
    .eq(m.lit(5, 3))
    .mux(
      asl_result.eq(m.lit(0, 8)),
      op
        .eq(m.lit(6, 3))
        .mux(lsr_result.eq(m.lit(0, 8)), op.eq(m.lit(7, 3)).mux(rol_result.eq(m.lit(0, 8)), z_choice_2))
    );
  const z_choice_4 = op
    .eq(m.lit(2, 2))
    .mux(
      and_result.eq(m.lit(0, 8)),
      op
        .eq(m.lit(3, 2))
        .mux(ora_result.eq(m.lit(0, 8)), op.eq(m.lit(4, 3)).mux(eor_result.eq(m.lit(0, 8)), z_choice_3))
    );

  // Z flag (zero)
  z.connect(
    op
      .eq(m.lit(0, 1))
      .mux(adc_result.eq(m.lit(0, 8)), op.eq(m.lit(1, 1)).mux(sbc_result.eq(m.lit(0, 8)), z_choice_4))
  );
  const c_choice = op
    .eq(m.lit(7, 3))
    .mux(
      a.bits(7),
      op
        .eq(m.lit(8, 4))
        .mux(a.bits(0), op.eq(m.lit(0xb, 4)).mux(a.geq(b), op.eq(m.lit(0xf, 4)).mux(c_in, m.lit(0, 1))))
    );
  const c_choice_2 = op
    .eq(m.lit(1, 1))
    .mux(
      d_flag.mux(borrow_h.not().asUInt(), bin_diff.bits(8)),
      op.eq(m.lit(5, 3)).mux(a.bits(7), op.eq(m.lit(6, 3)).mux(a.bits(0), c_choice))
    );

  // C flag (carry)
  c.connect(op.eq(m.lit(0, 1)).mux(d_flag.mux(carry_h, bin_sum.bits(8)), c_choice_2));
  const v_choice = op.eq(m.lit(1, 1)).mux(
    a
      .bits(7)
      .neq(b.bits(7))
      .and(sbc_result.bits(7).neq(a.bits(7)))
      .asUInt(),
    op.eq(m.lit(0xc, 4)).mux(b.bits(6), m.lit(0, 1))
  );
  v.connect(
    op.eq(m.lit(0, 1)).mux(
      a
        .bits(7)
        .eq(b.bits(7))
        .and(adc_result.bits(7).neq(a.bits(7)))
        .asUInt(),
      v_choice
    )
  );
});
