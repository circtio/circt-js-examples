// ALU from circt-rb-examples, riscv/hdl/alu.rb.

import { defineModule } from '@circt/circt';

export const ALU = defineModule('riscv_alu', (m) => {
  const a = m.input('a', 32);
  const b = m.input('b', 32);
  const op = m.input('op', 6);
  const result = m.output('result', 32);
  const zero = m.output('zero', 1);

  // Compute all possible results
  const add_result = m.node('add_result', a.add(b).bits(31, 0));
  const sub_result = m.node('sub_result', a.subWrap(b));
  const xor_result = m.node('xor_result', a.xor(b));
  const or_result = m.node('or_result', a.or(b));
  const and_result = m.node('and_result', a.and(b));

  // Shift amount is lower 5 bits of b
  const shamt = m.node('shamt', b.bits(4, 0));

  // Shift left
  const sll_result = m.node('sll_result', a.shlWrap(shamt));

  // Shift right logical
  const srl_result = m.node('srl_result', a.shr(shamt));

  // Create mask for sign extension If sign is 1, we need to fill upper bits with 1s after shift This creates a mask of 1s in the upper positions that were shifted
  const sra_result = m.node(
    'sra_result',
    a.bits(31).mux(a.shr(shamt).or(m.lit(0xffffffff, 32).shr(shamt).not()), a.shr(shamt))
  );

  // Zba shifted-add address generation
  const sh1add_result = m.node('sh1add_result', a.add(b.shlWrap(m.lit(1, 5))).bits(31, 0));
  const sh2add_result = m.node('sh2add_result', a.add(b.shlWrap(m.lit(2, 5))).bits(31, 0));
  const sh3add_result = m.node('sh3add_result', a.add(b.shlWrap(m.lit(3, 5))).bits(31, 0));

  // Zbb subset operations
  const andn_result = m.node('andn_result', a.and(b.not()));
  const orn_result = m.node('orn_result', a.or(b.not()));
  const xnor_result = m.node('xnor_result', a.xor(b).not());
  const slt_result = m.node(
    'slt_result',
    m.lit(0, 31).cat(a.bits(31).neq(b.bits(31)).mux(a.bits(31), sub_result.bits(31)).asUInt())
  );

  // Set less than unsigned
  const sltu_result = m.node('sltu_result', m.lit(0, 31).cat(a.lt(b).asUInt()));
  const min_result = m.node('min_result', slt_result.bits(0).mux(a, b));
  const max_result = m.node('max_result', slt_result.bits(0).mux(b, a));
  const minu_result = m.node('minu_result', sltu_result.bits(0).mux(a, b));
  const maxu_result = m.node('maxu_result', sltu_result.bits(0).mux(b, a));
  const pack_result = m.node(
    'pack_result',
    a.and(m.lit(0xffff, 32)).or(b.and(m.lit(0xffff, 32)).shlWrap(m.lit(0x10, 5)))
  );
  const packh_result = m.node(
    'packh_result',
    a.and(m.lit(0xff, 32)).or(b.and(m.lit(0xff, 32)).shlWrap(m.lit(8, 5)))
  );
  const clmul_a64 = m.node('clmul_a64', m.lit(0, 32).cat(a));
  const clmul_full_expr = m
    .lit(0, 64)
    .xor(b.bits(0).mux(clmul_a64.shlWrap(m.lit(0, 6)), m.lit(0, 64)))
    .xor(b.bits(1).mux(clmul_a64.shlWrap(m.lit(1, 6)), m.lit(0, 64)));
  const clmul_full_expr_2 = clmul_full_expr
    .xor(b.bits(2).mux(clmul_a64.shlWrap(m.lit(2, 6)), m.lit(0, 64)))
    .xor(b.bits(3).mux(clmul_a64.shlWrap(m.lit(3, 6)), m.lit(0, 64)));
  const clmul_full_expr_3 = clmul_full_expr_2
    .xor(b.bits(4).mux(clmul_a64.shlWrap(m.lit(4, 6)), m.lit(0, 64)))
    .xor(b.bits(5).mux(clmul_a64.shlWrap(m.lit(5, 6)), m.lit(0, 64)));
  const clmul_full_expr_4 = clmul_full_expr_3
    .xor(b.bits(6).mux(clmul_a64.shlWrap(m.lit(6, 6)), m.lit(0, 64)))
    .xor(b.bits(7).mux(clmul_a64.shlWrap(m.lit(7, 6)), m.lit(0, 64)));
  const clmul_full_expr_5 = clmul_full_expr_4
    .xor(b.bits(8).mux(clmul_a64.shlWrap(m.lit(8, 6)), m.lit(0, 64)))
    .xor(b.bits(9).mux(clmul_a64.shlWrap(m.lit(9, 6)), m.lit(0, 64)));
  const clmul_full_expr_6 = clmul_full_expr_5
    .xor(b.bits(10).mux(clmul_a64.shlWrap(m.lit(0xa, 6)), m.lit(0, 64)))
    .xor(b.bits(11).mux(clmul_a64.shlWrap(m.lit(0xb, 6)), m.lit(0, 64)));
  const clmul_full_expr_7 = clmul_full_expr_6
    .xor(b.bits(12).mux(clmul_a64.shlWrap(m.lit(0xc, 6)), m.lit(0, 64)))
    .xor(b.bits(13).mux(clmul_a64.shlWrap(m.lit(0xd, 6)), m.lit(0, 64)));
  const clmul_full_expr_8 = clmul_full_expr_7
    .xor(b.bits(14).mux(clmul_a64.shlWrap(m.lit(0xe, 6)), m.lit(0, 64)))
    .xor(b.bits(15).mux(clmul_a64.shlWrap(m.lit(0xf, 6)), m.lit(0, 64)));
  const clmul_full_expr_9 = clmul_full_expr_8
    .xor(b.bits(16).mux(clmul_a64.shlWrap(m.lit(0x10, 6)), m.lit(0, 64)))
    .xor(b.bits(17).mux(clmul_a64.shlWrap(m.lit(0x11, 6)), m.lit(0, 64)));
  const clmul_full_expr_10 = clmul_full_expr_9
    .xor(b.bits(18).mux(clmul_a64.shlWrap(m.lit(0x12, 6)), m.lit(0, 64)))
    .xor(b.bits(19).mux(clmul_a64.shlWrap(m.lit(0x13, 6)), m.lit(0, 64)));
  const clmul_full_expr_11 = clmul_full_expr_10
    .xor(b.bits(20).mux(clmul_a64.shlWrap(m.lit(0x14, 6)), m.lit(0, 64)))
    .xor(b.bits(21).mux(clmul_a64.shlWrap(m.lit(0x15, 6)), m.lit(0, 64)));
  const clmul_full_expr_12 = clmul_full_expr_11
    .xor(b.bits(22).mux(clmul_a64.shlWrap(m.lit(0x16, 6)), m.lit(0, 64)))
    .xor(b.bits(23).mux(clmul_a64.shlWrap(m.lit(0x17, 6)), m.lit(0, 64)));
  const clmul_full_expr_13 = clmul_full_expr_12
    .xor(b.bits(24).mux(clmul_a64.shlWrap(m.lit(0x18, 6)), m.lit(0, 64)))
    .xor(b.bits(25).mux(clmul_a64.shlWrap(m.lit(0x19, 6)), m.lit(0, 64)));
  const clmul_full_expr_14 = clmul_full_expr_13
    .xor(b.bits(26).mux(clmul_a64.shlWrap(m.lit(0x1a, 6)), m.lit(0, 64)))
    .xor(b.bits(27).mux(clmul_a64.shlWrap(m.lit(0x1b, 6)), m.lit(0, 64)));
  const clmul_full_expr_15 = clmul_full_expr_14
    .xor(b.bits(28).mux(clmul_a64.shlWrap(m.lit(0x1c, 6)), m.lit(0, 64)))
    .xor(b.bits(29).mux(clmul_a64.shlWrap(m.lit(0x1d, 6)), m.lit(0, 64)));
  const clmul_full_expr_16 = clmul_full_expr_15
    .xor(b.bits(30).mux(clmul_a64.shlWrap(m.lit(0x1e, 6)), m.lit(0, 64)))
    .xor(b.bits(31).mux(clmul_a64.shlWrap(m.lit(0x1f, 6)), m.lit(0, 64)));
  const clmul_full = m.node('clmul_full', clmul_full_expr_16);
  const clmul_result = m.node('clmul_result', clmul_full.bits(31, 0));
  const clmulh_result = m.node('clmulh_result', clmul_full.bits(63, 32));
  const clmulr_result = m.node('clmulr_result', clmul_full.bits(62, 31));
  const a_signed_64 = m.node('a_signed_64', a.bits(31).mux(m.lit(0xffffffff, 32), m.lit(0, 32)).cat(a));
  const b_signed_64 = m.node('b_signed_64', b.bits(31).mux(m.lit(0xffffffff, 32), m.lit(0, 32)).cat(b));
  const a_unsigned_64 = m.node('a_unsigned_64', m.lit(0, 32).cat(a));
  const b_unsigned_64 = m.node('b_unsigned_64', m.lit(0, 32).cat(b));
  const mul_ss_full = m.node('mul_ss_full', a_signed_64.mul(b_signed_64).bits(63, 0));
  const mul_su_full = m.node('mul_su_full', a_signed_64.mul(b_unsigned_64).bits(63, 0));
  const mul_uu_full = m.node('mul_uu_full', a_unsigned_64.mul(b_unsigned_64).bits(63, 0));
  const mul_result = m.node('mul_result', mul_uu_full.bits(31, 0));
  const mulh_result = m.node('mulh_result', mul_ss_full.bits(63, 32));
  const mulhsu_result = m.node('mulhsu_result', mul_su_full.bits(63, 32));
  const mulhu_result = m.node('mulhu_result', mul_uu_full.bits(63, 32));
  const a_abs = m.node(
    'a_abs',
    a
      .bits(31)
      .mux(a.not().add(m.lit(1, 32)), a)
      .bits(31, 0)
  );
  const b_abs = m.node(
    'b_abs',
    b
      .bits(31)
      .mux(b.not().add(m.lit(1, 32)), b)
      .bits(31, 0)
  );
  const abs_q = m.node('abs_q', a_abs.div(b_abs));
  const abs_r = m.node('abs_r', a_abs.rem(b_abs));
  const q_neg = m.node('q_neg', abs_q.not().add(m.lit(1, 32)).bits(31, 0));
  const r_neg = m.node('r_neg', abs_r.not().add(m.lit(1, 32)).bits(31, 0));
  const signed_q = m.node('signed_q', a.bits(31).xor(b.bits(31)).asUInt().mux(q_neg, abs_q));
  const signed_r = m.node('signed_r', a.bits(31).mux(r_neg, abs_r));
  const div_overflow = a
    .eq(m.lit(0x80000000, 32))
    .and(b.eq(m.lit(0xffffffff, 32)))
    .asUInt();
  const div_result = m.node(
    'div_result',
    b.eq(m.lit(0, 32)).mux(m.lit(0xffffffff, 32), div_overflow.mux(m.lit(0x80000000, 32), signed_q))
  );
  const rem_result = m.node('rem_result', b.eq(m.lit(0, 32)).mux(a, div_overflow.mux(m.lit(0, 32), signed_r)));
  const divu_q = m.node('divu_q', a.div(b));
  const divu_r = m.node('divu_r', a.rem(b));
  const divu_result = m.node('divu_result', b.eq(m.lit(0, 32)).mux(m.lit(0xffffffff, 32), divu_q));
  const remu_result = m.node('remu_result', b.eq(m.lit(0, 32)).mux(a, divu_r));

  const result_choice = op
    .eq(m.lit(0x1f, 5))
    .mux(
      packh_result,
      op
        .eq(m.lit(0x20, 6))
        .mux(
          clmul_result,
          op.eq(m.lit(0x21, 6)).mux(clmulh_result, op.eq(m.lit(0x22, 6)).mux(clmulr_result, add_result))
        )
    );
  const result_choice_2 = op
    .eq(m.lit(0x1b, 5))
    .mux(
      max_result,
      op
        .eq(m.lit(0x1c, 5))
        .mux(
          minu_result,
          op.eq(m.lit(0x1d, 5)).mux(maxu_result, op.eq(m.lit(0x1e, 5)).mux(pack_result, result_choice))
        )
    );
  const result_choice_3 = op
    .eq(m.lit(0x17, 5))
    .mux(
      andn_result,
      op
        .eq(m.lit(0x18, 5))
        .mux(
          orn_result,
          op.eq(m.lit(0x19, 5)).mux(xnor_result, op.eq(m.lit(0x1a, 5)).mux(min_result, result_choice_2))
        )
    );
  const result_choice_4 = op
    .eq(m.lit(0x14, 5))
    .mux(
      sh1add_result,
      op.eq(m.lit(0x15, 5)).mux(sh2add_result, op.eq(m.lit(0x16, 5)).mux(sh3add_result, result_choice_3))
    );
  const result_choice_5 = op
    .eq(m.lit(0x10, 5))
    .mux(
      div_result,
      op
        .eq(m.lit(0x11, 5))
        .mux(
          divu_result,
          op.eq(m.lit(0x12, 5)).mux(rem_result, op.eq(m.lit(0x13, 5)).mux(remu_result, result_choice_4))
        )
    );
  const result_choice_6 = op
    .eq(m.lit(0xc, 4))
    .mux(
      mul_result,
      op
        .eq(m.lit(0xd, 4))
        .mux(
          mulh_result,
          op.eq(m.lit(0xe, 4)).mux(mulhsu_result, op.eq(m.lit(0xf, 4)).mux(mulhu_result, result_choice_5))
        )
    );
  const result_choice_7 = op
    .eq(m.lit(8, 4))
    .mux(
      or_result,
      op
        .eq(m.lit(9, 4))
        .mux(and_result, op.eq(m.lit(0xa, 4)).mux(a, op.eq(m.lit(0xb, 4)).mux(b, result_choice_6)))
    );
  const result_choice_8 = op
    .eq(m.lit(4, 3))
    .mux(
      sltu_result,
      op
        .eq(m.lit(5, 3))
        .mux(
          xor_result,
          op.eq(m.lit(6, 3)).mux(srl_result, op.eq(m.lit(7, 3)).mux(sra_result, result_choice_7))
        )
    );
  const result_choice_9 = op
    .eq(m.lit(0, 1))
    .mux(
      add_result,
      op
        .eq(m.lit(1, 1))
        .mux(
          sub_result,
          op.eq(m.lit(2, 2)).mux(sll_result, op.eq(m.lit(3, 2)).mux(slt_result, result_choice_8))
        )
    );

  // Result multiplexer
  result.connect(result_choice_9);
  const alu_result = op
    .eq(m.lit(0x1f, 5))
    .mux(
      packh_result,
      op
        .eq(m.lit(0x20, 6))
        .mux(
          clmul_result,
          op.eq(m.lit(0x21, 6)).mux(clmulh_result, op.eq(m.lit(0x22, 6)).mux(clmulr_result, add_result))
        )
    );
  const alu_result_2 = op
    .eq(m.lit(0x1b, 5))
    .mux(
      max_result,
      op
        .eq(m.lit(0x1c, 5))
        .mux(
          minu_result,
          op.eq(m.lit(0x1d, 5)).mux(maxu_result, op.eq(m.lit(0x1e, 5)).mux(pack_result, alu_result))
        )
    );
  const alu_result_3 = op
    .eq(m.lit(0x17, 5))
    .mux(
      andn_result,
      op
        .eq(m.lit(0x18, 5))
        .mux(
          orn_result,
          op.eq(m.lit(0x19, 5)).mux(xnor_result, op.eq(m.lit(0x1a, 5)).mux(min_result, alu_result_2))
        )
    );
  const alu_result_4 = op
    .eq(m.lit(0x14, 5))
    .mux(
      sh1add_result,
      op.eq(m.lit(0x15, 5)).mux(sh2add_result, op.eq(m.lit(0x16, 5)).mux(sh3add_result, alu_result_3))
    );
  const alu_result_5 = op
    .eq(m.lit(0x10, 5))
    .mux(
      div_result,
      op
        .eq(m.lit(0x11, 5))
        .mux(
          divu_result,
          op.eq(m.lit(0x12, 5)).mux(rem_result, op.eq(m.lit(0x13, 5)).mux(remu_result, alu_result_4))
        )
    );
  const alu_result_6 = op
    .eq(m.lit(0xc, 4))
    .mux(
      mul_result,
      op
        .eq(m.lit(0xd, 4))
        .mux(
          mulh_result,
          op.eq(m.lit(0xe, 4)).mux(mulhsu_result, op.eq(m.lit(0xf, 4)).mux(mulhu_result, alu_result_5))
        )
    );
  const alu_result_7 = op
    .eq(m.lit(8, 4))
    .mux(
      or_result,
      op.eq(m.lit(9, 4)).mux(and_result, op.eq(m.lit(0xa, 4)).mux(a, op.eq(m.lit(0xb, 4)).mux(b, alu_result_6)))
    );
  const alu_result_8 = op
    .eq(m.lit(4, 3))
    .mux(
      sltu_result,
      op
        .eq(m.lit(5, 3))
        .mux(xor_result, op.eq(m.lit(6, 3)).mux(srl_result, op.eq(m.lit(7, 3)).mux(sra_result, alu_result_7)))
    );
  const alu_result_9 = op
    .eq(m.lit(0, 1))
    .mux(
      add_result,
      op
        .eq(m.lit(1, 1))
        .mux(sub_result, op.eq(m.lit(2, 2)).mux(sll_result, op.eq(m.lit(3, 2)).mux(slt_result, alu_result_8)))
    );
  zero.connect(alu_result_9);
});
