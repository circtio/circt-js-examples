// SM83_ALU from circt-rb-examples, gameboy/hdl/cpu/alu.rb.

import { defineModule } from '@circt/circt';

export const SM83ALU = defineModule('game_boy_sm83_alu', (m) => {
  m.input('clk', 1);
  const a = m.input('a', 8);
  const b = m.input('b', 8);
  const op = m.input('op', 4);
  const f_in = m.input('f_in', 8);
  m.input('arith16', 1);
  m.input('z16', 1);
  const q = m.output('q', 8);
  const f_out = m.output('f_out', 8);

  // Internal signals
  const result = m.wire('result', 9);
  const half_result = m.wire('half_result', 5);
  const z_flag = m.wire('z_flag', 1);
  const n_flag = m.wire('n_flag', 1);
  const h_flag = m.wire('h_flag', 1);
  const c_flag = m.wire('c_flag', 1);

  const result_choice = op
    .eq(m.lit(0xd, 4))
    .mux(
      m.lit(0, 1).cat(a.not()).pad(11),
      op
        .eq(m.lit(0xe, 4))
        .mux(
          m.lit(0, 1).cat(a).pad(11),
          op.eq(m.lit(0xf, 4)).mux(m.lit(0, 1).cat(a).pad(11), m.lit(0, 1).cat(a).pad(11))
        )
    );
  const result_choice_2 = op
    .eq(m.lit(0xb, 4))
    .mux(
      a.bits(0).asUInt().cat(f_in.bits(4).asUInt()).cat(a.bits(7, 1)).pad(11),
      op.eq(m.lit(0xc, 4)).mux(m.lit(0, 1).cat(a).pad(11), result_choice)
    );
  const result_choice_3 = op
    .eq(m.lit(9, 4))
    .mux(
      a.bits(0).asUInt().cat(a.bits(0).asUInt()).cat(a.bits(7, 1)).pad(11),
      op
        .eq(m.lit(0xa, 4))
        .mux(a.bits(7).asUInt().cat(a.bits(6, 0)).cat(f_in.bits(4).asUInt()).pad(11), result_choice_2)
    );
  const result_choice_4 = op
    .eq(m.lit(7, 3))
    .mux(
      m.lit(0, 1).cat(a).subWrap(m.lit(0, 1).cat(b)).pad(11),
      op
        .eq(m.lit(8, 4))
        .mux(a.bits(7).asUInt().cat(a.bits(6, 0)).cat(a.bits(7).asUInt()).pad(11), result_choice_3)
    );
  const result_choice_5 = op
    .eq(m.lit(4, 3))
    .mux(
      m.lit(0, 1).cat(a.and(b)).pad(11),
      op
        .eq(m.lit(5, 3))
        .mux(
          m.lit(0, 1).cat(a.xor(b)).pad(11),
          op.eq(m.lit(6, 3)).mux(m.lit(0, 1).cat(a.or(b)).pad(11), result_choice_4)
        )
    );
  const result_choice_6 = op.eq(m.lit(3, 2)).mux(
    m
      .lit(0, 1)
      .cat(a)
      .subWrap(m.lit(0, 1).cat(b))
      .subWrap(m.lit(0, 8).cat(f_in.bits(4).asUInt()))
      .pad(11),
    result_choice_5
  );
  const result_choice_7 = op.eq(m.lit(1, 1)).mux(
    m
      .lit(0, 1)
      .cat(a)
      .add(m.lit(0, 1).cat(b))
      .add(m.lit(0, 8).cat(f_in.bits(4).asUInt())),
    op.eq(m.lit(2, 2)).mux(m.lit(0, 1).cat(a).subWrap(m.lit(0, 1).cat(b)).pad(11), result_choice_6)
  );
  const result_choice_8 = op
    .eq(m.lit(0, 1))
    .mux(m.lit(0, 1).cat(a).add(m.lit(0, 1).cat(b)).pad(11), result_choice_7);

  // ALU operations (combinational)
  result.connect(result_choice_8);
  const half_result_choice = op.eq(m.lit(3, 2)).mux(
    m
      .lit(0, 1)
      .cat(a.bits(3, 0))
      .subWrap(m.lit(0, 1).cat(b.bits(3, 0)))
      .subWrap(m.lit(0, 4).cat(f_in.bits(4).asUInt()))
      .pad(7),
    op.eq(m.lit(7, 3)).mux(
      m
        .lit(0, 1)
        .cat(a.bits(3, 0))
        .subWrap(m.lit(0, 1).cat(b.bits(3, 0)))
        .pad(7),
      m.lit(0, 5).pad(7)
    )
  );
  const half_result_choice_2 = op.eq(m.lit(1, 1)).mux(
    m
      .lit(0, 1)
      .cat(a.bits(3, 0))
      .add(m.lit(0, 1).cat(b.bits(3, 0)))
      .add(m.lit(0, 4).cat(f_in.bits(4).asUInt())),
    op.eq(m.lit(2, 2)).mux(
      m
        .lit(0, 1)
        .cat(a.bits(3, 0))
        .subWrap(m.lit(0, 1).cat(b.bits(3, 0)))
        .pad(7),
      half_result_choice
    )
  );
  const half_result_choice_3 = op.eq(m.lit(0, 1)).mux(
    m
      .lit(0, 1)
      .cat(a.bits(3, 0))
      .add(m.lit(0, 1).cat(b.bits(3, 0)))
      .pad(7),
    half_result_choice_2
  );

  // Half-carry calculation (for ADD/ADC/SUB/SBC)
  half_result.connect(half_result_choice_3);

  // Result output (low 8 bits)
  q.connect(result_choice_8.bits(8, 0).bits(7, 0));
  const z_flag_match = result_choice_8.bits(8, 0).bits(7, 0).eq(m.lit(0, 8));

  // Flag calculation for Game Boy (Mode=3) Z flag
  z_flag.connect(z_flag_match);
  const n_flag_choice = op
    .eq(m.lit(2, 2))
    .mux(
      m.lit(1, 1),
      op
        .eq(m.lit(3, 2))
        .mux(
          m.lit(1, 1),
          op.eq(m.lit(7, 3)).mux(m.lit(1, 1), op.eq(m.lit(0xd, 4)).mux(m.lit(1, 1), m.lit(0, 1)))
        )
    );

  // N flag (set for subtraction operations)
  n_flag.connect(n_flag_choice);
  const h_flag_choice = op
    .eq(m.lit(7, 3))
    .mux(
      half_result_choice_3.bits(4, 0).bits(4),
      op.eq(m.lit(4, 3)).mux(m.lit(1, 1), op.eq(m.lit(0xd, 4)).mux(m.lit(1, 1), m.lit(0, 1)))
    );
  const h_flag_choice_2 = op
    .eq(m.lit(2, 2))
    .mux(
      half_result_choice_3.bits(4, 0).bits(4),
      op.eq(m.lit(3, 2)).mux(half_result_choice_3.bits(4, 0).bits(4), h_flag_choice)
    );
  const h_flag_choice_3 = op
    .eq(m.lit(0, 1))
    .mux(
      half_result_choice_3.bits(4, 0).bits(4),
      op.eq(m.lit(1, 1)).mux(half_result_choice_3.bits(4, 0).bits(4), h_flag_choice_2)
    );

  // H flag
  h_flag.connect(h_flag_choice_3);
  const c_flag_choice = op
    .eq(m.lit(0xb, 4))
    .mux(
      result_choice_8.bits(8, 0).bits(8),
      op.eq(m.lit(0xe, 4)).mux(m.lit(1, 1), op.eq(m.lit(0xf, 4)).mux(f_in.bits(4).not().asUInt(), f_in.bits(4)))
    );
  const c_flag_choice_2 = op
    .eq(m.lit(8, 4))
    .mux(
      result_choice_8.bits(8, 0).bits(8),
      op
        .eq(m.lit(9, 4))
        .mux(
          result_choice_8.bits(8, 0).bits(8),
          op.eq(m.lit(0xa, 4)).mux(result_choice_8.bits(8, 0).bits(8), c_flag_choice)
        )
    );
  const c_flag_choice_3 = op
    .eq(m.lit(2, 2))
    .mux(
      result_choice_8.bits(8, 0).bits(8),
      op
        .eq(m.lit(3, 2))
        .mux(
          result_choice_8.bits(8, 0).bits(8),
          op.eq(m.lit(7, 3)).mux(result_choice_8.bits(8, 0).bits(8), c_flag_choice_2)
        )
    );
  const c_flag_choice_4 = op
    .eq(m.lit(0, 1))
    .mux(
      result_choice_8.bits(8, 0).bits(8),
      op.eq(m.lit(1, 1)).mux(result_choice_8.bits(8, 0).bits(8), c_flag_choice_3)
    );

  // C flag
  c_flag.connect(c_flag_choice_4);
  f_out.connect(z_flag_match.cat(n_flag_choice).cat(h_flag_choice_3).cat(c_flag_choice_4).cat(m.lit(0, 4)));
});
