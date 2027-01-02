// ALU from circt-rb, rhdl/hdl/arithmetic/alu.rb.

import { defineModule } from '@circt/circt';

export const ALU = defineModule('alu', { width: 8 }, (m, { width }) => {
  const a = m.input('a', width);
  const b = m.input('b', width);
  const op = m.input('op', 4);
  const cin = m.input('cin', 1);
  const result = m.output('result', width);
  const cout = m.output('cout', 1);
  const zero = m.output('zero', 1);
  const negative = m.output('negative', 1);
  const overflow = m.output('overflow', 1);

  const add_result = a
    .add(b)
    .add(cin)
    .bits(width - 1, 0);
  const sub_result = a
    .subWrap(b)
    .subWrap(cin)
    .bits(width - 1, 0);
  const sar_result = a.asSInt().shr(b.bits(2, 0)).asUInt();
  const reverse_amt = m.lit(8, width).subWrap(b.bits(2, 0));
  const rol_result = a.shlWrap(b.bits(2, 0)).or(a.shr(reverse_amt));
  const ror_result = a.shr(b.bits(2, 0)).or(a.shlWrap(reverse_amt));
  const div_result = b.eq(m.lit(0, width)).mux(m.lit(0, width), a.div(b));
  const mod_result = b.eq(m.lit(0, width)).mux(m.lit(0, width), a.rem(b));
  const inc_result = a.add(m.lit(1, width)).bits(width - 1, 0);
  const dec_result = a.subWrap(m.lit(1, width)).bits(width - 1, 0);
  const result_choice = op
    .eq(m.lit(0xc, 4))
    .mux(
      div_result,
      op
        .eq(m.lit(0xd, 4))
        .mux(mod_result, op.eq(m.lit(0xe, 4)).mux(inc_result, op.eq(m.lit(0xf, 4)).mux(dec_result, add_result)))
    );
  const result_choice_2 = op
    .eq(m.lit(9, 4))
    .mux(
      rol_result,
      op.eq(m.lit(0xa, 4)).mux(ror_result, op.eq(m.lit(0xb, 4)).mux(a.mul(b).bits(width - 1, 0), result_choice))
    );
  const result_choice_3 = op
    .eq(m.lit(6, 4))
    .mux(
      a.shlWrap(b.bits(2, 0)),
      op.eq(m.lit(7, 4)).mux(a.shr(b.bits(2, 0)), op.eq(m.lit(8, 4)).mux(sar_result, result_choice_2))
    );
  const result_choice_4 = op
    .eq(m.lit(2, 4))
    .mux(
      a.and(b),
      op
        .eq(m.lit(3, 4))
        .mux(a.or(b), op.eq(m.lit(4, 4)).mux(a.xor(b), op.eq(m.lit(5, 4)).mux(a.not(), result_choice_3)))
    );
  const result_choice_5 = op
    .eq(m.lit(0, 4))
    .mux(add_result, op.eq(m.lit(1, 4)).mux(sub_result, result_choice_4));
  result.connect(result_choice_5);
  const cout_choice = op
    .eq(m.lit(0xe, 4))
    .mux(
      a.add(m.lit(1, width)).bits(width),
      op.eq(m.lit(0xf, 4)).mux(a.eq(m.lit(0, width)), a.add(b).add(cin).bits(width))
    );
  const cout_choice_2 = op.eq(m.lit(0xb, 4)).mux(
    a
      .mul(b)
      .bits(2 * width - 1, width)
      .neq(m.lit(0, width)),
    op
      .eq(m.lit(0xc, 4))
      .mux(b.eq(m.lit(0, width)), op.eq(m.lit(0xd, 4)).mux(b.eq(m.lit(0, width)), cout_choice))
  );
  const cout_choice_3 = op
    .eq(m.lit(7, 4))
    .mux(
      a.bits(0),
      op
        .eq(m.lit(8, 4))
        .mux(
          a.bits(0),
          op.eq(m.lit(9, 4)).mux(a.bits(width - 1), op.eq(m.lit(0xa, 4)).mux(a.bits(0), cout_choice_2))
        )
    );
  const cout_choice_4 = op
    .eq(m.lit(3, 4))
    .mux(
      m.lit(0, 1),
      op
        .eq(m.lit(4, 4))
        .mux(
          m.lit(0, 1),
          op.eq(m.lit(5, 4)).mux(m.lit(0, 1), op.eq(m.lit(6, 4)).mux(a.bits(width - 1), cout_choice_3))
        )
    );
  const cout_choice_5 = op
    .eq(m.lit(0, 4))
    .mux(
      a.add(b).add(cin).bits(width),
      op.eq(m.lit(1, 4)).mux(a.lt(b.add(cin)), op.eq(m.lit(2, 4)).mux(m.lit(0, 1), cout_choice_4))
    );

  // Select cout based on opcode
  cout.connect(cout_choice_5);
  const add_overflow = a
    .bits(width - 1)
    .eq(b.bits(width - 1))
    .and(add_result.bits(width - 1).neq(a.bits(width - 1)))
    .asUInt();
  const overflow_choice = op
    .eq(m.lit(0xd, 4))
    .mux(
      m.lit(0, 1),
      op
        .eq(m.lit(0xe, 4))
        .mux(a.eq(m.lit(0x7f, width)), op.eq(m.lit(0xf, 4)).mux(a.eq(m.lit(0x80, width)), add_overflow))
    );
  const overflow_choice_2 = op
    .eq(m.lit(9, 4))
    .mux(
      m.lit(0, 1),
      op
        .eq(m.lit(0xa, 4))
        .mux(
          m.lit(0, 1),
          op.eq(m.lit(0xb, 4)).mux(m.lit(0, 1), op.eq(m.lit(0xc, 4)).mux(m.lit(0, 1), overflow_choice))
        )
    );
  const overflow_choice_3 = op
    .eq(m.lit(5, 4))
    .mux(
      m.lit(0, 1),
      op
        .eq(m.lit(6, 4))
        .mux(
          m.lit(0, 1),
          op.eq(m.lit(7, 4)).mux(m.lit(0, 1), op.eq(m.lit(8, 4)).mux(m.lit(0, 1), overflow_choice_2))
        )
    );
  const overflow_choice_4 = op.eq(m.lit(1, 4)).mux(
    a
      .bits(width - 1)
      .neq(b.bits(width - 1))
      .and(sub_result.bits(width - 1).neq(a.bits(width - 1)))
      .asUInt(),
    op
      .eq(m.lit(2, 4))
      .mux(
        m.lit(0, 1),
        op.eq(m.lit(3, 4)).mux(m.lit(0, 1), op.eq(m.lit(4, 4)).mux(m.lit(0, 1), overflow_choice_3))
      )
  );

  // Select overflow based on opcode
  overflow.connect(op.eq(m.lit(0, 4)).mux(add_overflow, overflow_choice_4));

  // Zero and negative flags depend on result
  zero.connect(result_choice_5.eq(m.lit(0, width)).mux(m.lit(1, 1), m.lit(0, 1)));
  const negative_choice = op
    .eq(m.lit(0xd, 4))
    .mux(
      mod_result.bits(width - 1),
      op
        .eq(m.lit(0xe, 4))
        .mux(
          inc_result.bits(width - 1),
          op.eq(m.lit(0xf, 4)).mux(dec_result.bits(width - 1), add_result.bits(width - 1))
        )
    );
  const negative_choice_2 = op.eq(m.lit(0xa, 4)).mux(
    ror_result.bits(width - 1),
    op.eq(m.lit(0xb, 4)).mux(
      a
        .mul(b)
        .bits(width - 1, 0)
        .bits(width - 1),
      op.eq(m.lit(0xc, 4)).mux(div_result.bits(width - 1), negative_choice)
    )
  );
  const negative_choice_3 = op
    .eq(m.lit(7, 4))
    .mux(
      a.shr(b.bits(2, 0)).bits(width - 1),
      op
        .eq(m.lit(8, 4))
        .mux(sar_result.bits(width - 1), op.eq(m.lit(9, 4)).mux(rol_result.bits(width - 1), negative_choice_2))
    );
  const negative_choice_4 = op
    .eq(m.lit(4, 4))
    .mux(
      a.xor(b).bits(width - 1),
      op
        .eq(m.lit(5, 4))
        .mux(
          a.not().bits(width - 1),
          op.eq(m.lit(6, 4)).mux(a.shlWrap(b.bits(2, 0)).bits(width - 1), negative_choice_3)
        )
    );
  const negative_choice_5 = op
    .eq(m.lit(1, 4))
    .mux(
      sub_result.bits(width - 1),
      op
        .eq(m.lit(2, 4))
        .mux(a.and(b).bits(width - 1), op.eq(m.lit(3, 4)).mux(a.or(b).bits(width - 1), negative_choice_4))
    );
  negative.connect(op.eq(m.lit(0, 4)).mux(add_result.bits(width - 1), negative_choice_5));
});
