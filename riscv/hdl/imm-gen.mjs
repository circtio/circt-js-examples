// ImmGen from circt-rb-examples, riscv/hdl/imm_gen.rb.

import { defineModule } from '@circt/circt';

export const ImmGen = defineModule('riscv_imm_gen', (m) => {
  const inst = m.input('inst', 32);
  const imm = m.output('imm', 32);
  const i_imm_part = inst
    .bits(31)
    .asUInt()
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt());
  const i_imm_part_2 = i_imm_part
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt());
  const i_imm_part_3 = i_imm_part_2
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt());
  const i_imm_part_4 = i_imm_part_3
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31, 20));

  const i_imm = m.node('i_imm', i_imm_part_4);
  const s_imm_part = inst
    .bits(31)
    .asUInt()
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt());
  const s_imm_part_2 = s_imm_part
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt());
  const s_imm_part_3 = s_imm_part_2
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt());
  const s_imm_part_4 = s_imm_part_3
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31, 25).cat(inst.bits(11, 7)));
  const s_imm = m.node('s_imm', s_imm_part_4);
  const b_imm_part = inst
    .bits(31)
    .asUInt()
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt());
  const b_imm_part_2 = b_imm_part
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt());
  const b_imm_part_3 = b_imm_part_2
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt());
  const b_imm_part_4 = b_imm_part_3
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(
      inst
        .bits(31)
        .asUInt()
        .cat(inst.bits(7).asUInt())
        .cat(inst.bits(30, 25))
        .cat(inst.bits(11, 8))
        .cat(m.lit(0, 1))
    );
  const b_imm = m.node('b_imm', b_imm_part_4);
  const u_imm = m.node('u_imm', inst.bits(31, 12).cat(m.lit(0, 12)));
  const j_imm_part = inst
    .bits(31)
    .asUInt()
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt());
  const j_imm_part_2 = j_imm_part
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt())
    .cat(inst.bits(31).asUInt());
  const j_imm = m.node(
    'j_imm',
    j_imm_part_2.cat(
      inst
        .bits(31)
        .asUInt()
        .cat(inst.bits(19, 12))
        .cat(inst.bits(20).asUInt())
        .cat(inst.bits(30, 21))
        .cat(m.lit(0, 1))
    )
  );

  const imm_choice = inst
    .bits(6, 0)
    .eq(m.lit(0x6f, 7))
    .mux(
      j_imm,
      inst
        .bits(6, 0)
        .eq(m.lit(0x73, 7))
        .mux(i_imm, inst.bits(6, 0).eq(m.lit(0xf, 4)).mux(i_imm, m.lit(0, 32)))
    );
  const imm_choice_2 = inst
    .bits(6, 0)
    .eq(m.lit(0x63, 7))
    .mux(
      b_imm,
      inst
        .bits(6, 0)
        .eq(m.lit(0x37, 6))
        .mux(u_imm, inst.bits(6, 0).eq(m.lit(0x17, 5)).mux(u_imm, imm_choice))
    );
  const imm_choice_3 = inst
    .bits(6, 0)
    .eq(m.lit(0x13, 5))
    .mux(
      i_imm,
      inst
        .bits(6, 0)
        .eq(m.lit(0x23, 6))
        .mux(s_imm, inst.bits(6, 0).eq(m.lit(0x27, 6)).mux(s_imm, imm_choice_2))
    );
  const imm_choice_4 = inst
    .bits(6, 0)
    .eq(m.lit(0x67, 7))
    .mux(
      i_imm,
      inst
        .bits(6, 0)
        .eq(m.lit(3, 2))
        .mux(i_imm, inst.bits(6, 0).eq(m.lit(7, 3)).mux(i_imm, imm_choice_3))
    );

  // Select immediate based on opcode
  imm.connect(imm_choice_4);
});
