// Decoder from circt-rb-examples, riscv/hdl/decoder.rb.

import { defineModule } from '@circt/circt';

export const Decoder = defineModule('riscv_decoder', (m) => {
  const inst = m.input('inst', 32);
  const opcode = m.output('opcode', 7);
  const rd = m.output('rd', 5);
  const funct3 = m.output('funct3', 3);
  const rs1 = m.output('rs1', 5);
  const rs2 = m.output('rs2', 5);
  const funct7 = m.output('funct7', 7);
  const reg_write = m.output('reg_write', 1);
  const mem_read = m.output('mem_read', 1);
  const mem_write = m.output('mem_write', 1);
  const mem_to_reg = m.output('mem_to_reg', 1);
  const alu_src = m.output('alu_src', 1);
  const branch = m.output('branch', 1);
  const jump = m.output('jump', 1);
  const jalr = m.output('jalr', 1);
  const alu_op = m.output('alu_op', 6);
  const inst_type = m.output('inst_type', 3);

  // Extract instruction fields (always present regardless of format)
  opcode.connect(inst.bits(6, 0));
  rd.connect(inst.bits(11, 7));
  funct3.connect(inst.bits(14, 12));
  rs1.connect(inst.bits(19, 15));
  rs2.connect(inst.bits(24, 20));
  funct7.connect(inst.bits(31, 25));
  const reg_write_enabled = inst
    .bits(6, 0)
    .eq(m.lit(0x53, 7))
    .and(inst.bits(31, 25).eq(m.lit(0x70, 7)))
    .asUInt()
    .and(inst.bits(24, 20).eq(m.lit(0, 5)))
    .asUInt()
    .and(inst.bits(14, 12).eq(m.lit(0, 3)));
  const reg_write_enabled_2 = inst
    .bits(6, 0)
    .eq(m.lit(0x53, 7))
    .and(inst.bits(31, 25).eq(m.lit(0x70, 7)))
    .asUInt()
    .and(inst.bits(24, 20).eq(m.lit(0, 5)))
    .asUInt()
    .and(inst.bits(14, 12).eq(m.lit(1, 3)));
  const reg_write_match = reg_write_enabled
    .asUInt()
    .or(
      inst
        .bits(6, 0)
        .eq(m.lit(0x53, 7))
        .and(inst.bits(31, 25).eq(m.lit(0x50, 7)))
        .asUInt()
    )
    .asUInt()
    .or(reg_write_enabled_2.asUInt());
  const is_amo_word = inst
    .bits(6, 0)
    .eq(m.lit(0x2f, 7))
    .and(inst.bits(14, 12).eq(m.lit(2, 3)))
    .asUInt();
  const reg_write_choice = inst
    .bits(6, 0)
    .eq(m.lit(0x2f, 6))
    .mux(
      is_amo_word,
      inst
        .bits(6, 0)
        .eq(m.lit(0x73, 7))
        .mux(
          inst
            .bits(6, 0)
            .eq(m.lit(0x73, 7))
            .and(inst.bits(14, 12).neq(m.lit(0, 3)))
            .asUInt(),
          m.lit(0, 1)
        )
    );
  const reg_write_choice_2 = inst
    .bits(6, 0)
    .eq(m.lit(0x13, 5))
    .mux(
      m.lit(1, 1),
      inst
        .bits(6, 0)
        .eq(m.lit(0x33, 6))
        .mux(m.lit(1, 1), inst.bits(6, 0).eq(m.lit(0x53, 7)).mux(reg_write_match.asUInt(), reg_write_choice))
    );
  const reg_write_choice_3 = inst
    .bits(6, 0)
    .eq(m.lit(0x6f, 7))
    .mux(
      m.lit(1, 1),
      inst
        .bits(6, 0)
        .eq(m.lit(0x67, 7))
        .mux(m.lit(1, 1), inst.bits(6, 0).eq(m.lit(3, 2)).mux(m.lit(1, 1), reg_write_choice_2))
    );
  reg_write.connect(
    inst
      .bits(6, 0)
      .eq(m.lit(0x37, 6))
      .mux(m.lit(1, 1), inst.bits(6, 0).eq(m.lit(0x17, 5)).mux(m.lit(1, 1), reg_write_choice_3))
  );
  const is_fp_mem = inst
    .bits(14, 12)
    .eq(m.lit(2, 3))
    .or(inst.bits(14, 12).eq(m.lit(3, 3)))
    .asUInt();
  const is_sc = is_amo_word.and(inst.bits(31, 25).bits(6, 2).eq(m.lit(3, 5))).asUInt();
  const mem_read_choice = inst
    .bits(6, 0)
    .eq(m.lit(7, 3))
    .mux(
      is_fp_mem,
      inst.bits(6, 0).eq(m.lit(0x2f, 6)).mux(is_amo_word.and(is_sc.not().asUInt()).asUInt(), m.lit(0, 1))
    );
  mem_read.connect(inst.bits(6, 0).eq(m.lit(3, 2)).mux(m.lit(1, 1), mem_read_choice));
  const is_amo_rmw = is_amo_word.and(
    is_amo_word
      .and(inst.bits(31, 25).bits(6, 2).eq(m.lit(2, 5)))
      .asUInt()
      .and(inst.bits(24, 20).eq(m.lit(0, 5)))
      .asUInt()
      .not()
      .asUInt()
  );
  const mem_write_choice = inst
    .bits(6, 0)
    .eq(m.lit(0x27, 6))
    .mux(
      is_fp_mem,
      inst
        .bits(6, 0)
        .eq(m.lit(0x2f, 6))
        .mux(is_amo_rmw.asUInt().and(is_sc.not().asUInt()).asUInt(), m.lit(0, 1))
    );
  mem_write.connect(inst.bits(6, 0).eq(m.lit(0x23, 6)).mux(m.lit(1, 1), mem_write_choice));
  const mem_to_reg_choice = inst
    .bits(6, 0)
    .eq(m.lit(3, 2))
    .mux(
      m.lit(1, 1),
      inst.bits(6, 0).eq(m.lit(0x2f, 6)).mux(is_amo_word.and(is_sc.not().asUInt()).asUInt(), m.lit(0, 1))
    );
  mem_to_reg.connect(mem_to_reg_choice);
  const alu_src_choice = inst
    .bits(6, 0)
    .eq(m.lit(0x33, 6))
    .mux(
      m.lit(0, 1),
      inst
        .bits(6, 0)
        .eq(m.lit(0x63, 7))
        .mux(m.lit(0, 1), inst.bits(6, 0).eq(m.lit(0x2f, 6)).mux(m.lit(0, 1), m.lit(1, 1)))
    );
  alu_src.connect(alu_src_choice);
  branch.connect(inst.bits(6, 0).eq(m.lit(0x63, 7)).mux(m.lit(1, 1), m.lit(0, 1)));
  jump.connect(
    inst
      .bits(6, 0)
      .eq(m.lit(0x6f, 7))
      .mux(m.lit(1, 1), inst.bits(6, 0).eq(m.lit(0x67, 7)).mux(m.lit(1, 1), m.lit(0, 1)))
  );
  jalr.connect(inst.bits(6, 0).eq(m.lit(0x67, 7)).mux(m.lit(1, 1), m.lit(0, 1)));
  const is_zba_ext = inst.bits(31, 25).eq(m.lit(0x10, 7));
  const alu_op_choice = inst
    .bits(31, 25)
    .eq(m.lit(1, 7))
    .mux(
      m.lit(0xe, 6),
      is_zba_ext.mux(m.lit(0x14, 6), inst.bits(31, 25).eq(m.lit(5, 7)).mux(m.lit(0x22, 6), m.lit(3, 6)))
    );
  const is_zbb_logic_alt = inst.bits(31, 25).eq(m.lit(0x20, 7));
  const alu_op_choice_2 = inst
    .bits(31, 25)
    .eq(m.lit(4, 7))
    .mux(
      m.lit(0x1e, 6),
      is_zbb_logic_alt.mux(m.lit(0x19, 6), inst.bits(31, 25).eq(m.lit(5, 7)).mux(m.lit(0x1a, 6), m.lit(5, 6)))
    );
  const alu_op_choice_3 = inst
    .bits(31, 25)
    .eq(m.lit(1, 7))
    .mux(
      m.lit(0x11, 6),
      inst
        .bits(31, 25)
        .eq(m.lit(5, 7))
        .mux(m.lit(0x1c, 6), inst.bits(31, 25).bits(5).mux(m.lit(7, 6), m.lit(6, 6)))
    );
  const alu_op_choice_4 = inst
    .bits(31, 25)
    .eq(m.lit(1, 7))
    .mux(
      m.lit(0x12, 6),
      is_zba_ext.mux(
        m.lit(0x16, 6),
        is_zbb_logic_alt.mux(m.lit(0x18, 6), inst.bits(31, 25).eq(m.lit(5, 7)).mux(m.lit(0x1b, 6), m.lit(8, 6)))
      )
    );
  const alu_op_choice_5 = inst
    .bits(31, 25)
    .eq(m.lit(4, 7))
    .mux(
      m.lit(0x1f, 6),
      is_zbb_logic_alt.mux(m.lit(0x17, 6), inst.bits(31, 25).eq(m.lit(5, 7)).mux(m.lit(0x1d, 6), m.lit(9, 6)))
    );
  const base_alu_op = inst
    .bits(14, 12)
    .eq(m.lit(6, 3))
    .mux(
      alu_op_choice_4,
      inst
        .bits(14, 12)
        .eq(m.lit(7, 3))
        .mux(inst.bits(31, 25).eq(m.lit(1, 7)).mux(m.lit(0x13, 6), alu_op_choice_5), m.lit(0, 6))
    );
  const base_alu_op_2 = inst
    .bits(14, 12)
    .eq(m.lit(4, 3))
    .mux(
      inst
        .bits(31, 25)
        .eq(m.lit(1, 7))
        .mux(m.lit(0x10, 6), is_zba_ext.mux(m.lit(0x15, 6), alu_op_choice_2)),
      inst.bits(14, 12).eq(m.lit(5, 3)).mux(alu_op_choice_3, base_alu_op)
    );
  const base_alu_op_3 = inst
    .bits(14, 12)
    .eq(m.lit(3, 2))
    .mux(
      inst
        .bits(31, 25)
        .eq(m.lit(1, 7))
        .mux(m.lit(0xf, 6), inst.bits(31, 25).eq(m.lit(5, 7)).mux(m.lit(0x21, 6), m.lit(4, 6))),
      base_alu_op_2
    );
  const base_alu_op_4 = inst
    .bits(14, 12)
    .eq(m.lit(1, 1))
    .mux(
      inst
        .bits(31, 25)
        .eq(m.lit(1, 7))
        .mux(m.lit(0xd, 6), inst.bits(31, 25).eq(m.lit(5, 7)).mux(m.lit(0x20, 6), m.lit(2, 6))),
      inst.bits(14, 12).eq(m.lit(2, 2)).mux(alu_op_choice, base_alu_op_3)
    );
  const base_alu_op_5 = inst
    .bits(14, 12)
    .eq(m.lit(0, 1))
    .mux(
      inst
        .bits(31, 25)
        .eq(m.lit(1, 7))
        .mux(m.lit(0xc, 6), inst.bits(31, 25).bits(5).mux(m.lit(1, 6), m.lit(0, 6))),
      base_alu_op_4
    );
  const imm_alu_op = inst
    .bits(14, 12)
    .eq(m.lit(5, 3))
    .mux(
      inst.bits(31, 25).bits(5).mux(m.lit(7, 6), m.lit(6, 6)),
      inst
        .bits(14, 12)
        .eq(m.lit(6, 3))
        .mux(m.lit(8, 6), inst.bits(14, 12).eq(m.lit(7, 3)).mux(m.lit(9, 6), m.lit(0, 6)))
    );
  const imm_alu_op_2 = inst
    .bits(14, 12)
    .eq(m.lit(2, 2))
    .mux(
      m.lit(3, 6),
      inst
        .bits(14, 12)
        .eq(m.lit(3, 2))
        .mux(m.lit(4, 6), inst.bits(14, 12).eq(m.lit(4, 3)).mux(m.lit(5, 6), imm_alu_op))
    );
  const alu_op_choice_6 = inst
    .bits(6, 0)
    .eq(m.lit(0x23, 6))
    .mux(
      m.lit(0, 6),
      inst
        .bits(6, 0)
        .eq(m.lit(7, 3))
        .mux(m.lit(0, 6), inst.bits(6, 0).eq(m.lit(0x27, 6)).mux(m.lit(0, 6), m.lit(0, 6)))
    );
  const alu_op_choice_7 = inst
    .bits(6, 0)
    .eq(m.lit(0x67, 7))
    .mux(
      m.lit(0, 6),
      inst
        .bits(6, 0)
        .eq(m.lit(0x63, 7))
        .mux(m.lit(1, 6), inst.bits(6, 0).eq(m.lit(3, 2)).mux(m.lit(0, 6), alu_op_choice_6))
    );
  const alu_op_choice_8 = inst
    .bits(6, 0)
    .eq(m.lit(0x37, 6))
    .mux(
      m.lit(0xb, 6),
      inst
        .bits(6, 0)
        .eq(m.lit(0x17, 5))
        .mux(m.lit(0, 6), inst.bits(6, 0).eq(m.lit(0x6f, 7)).mux(m.lit(0, 6), alu_op_choice_7))
    );
  const alu_op_choice_9 = inst
    .bits(6, 0)
    .eq(m.lit(0x13, 5))
    .mux(
      inst
        .bits(14, 12)
        .eq(m.lit(0, 1))
        .mux(m.lit(0, 6), inst.bits(14, 12).eq(m.lit(1, 1)).mux(m.lit(2, 6), imm_alu_op_2)),
      alu_op_choice_8
    );
  alu_op.connect(inst.bits(6, 0).eq(m.lit(0x33, 6)).mux(base_alu_op_5, alu_op_choice_9));
  const inst_type_choice = inst
    .bits(6, 0)
    .eq(m.lit(0x37, 6))
    .mux(
      m.lit(4, 3),
      inst
        .bits(6, 0)
        .eq(m.lit(0x17, 5))
        .mux(m.lit(4, 3), inst.bits(6, 0).eq(m.lit(0x6f, 7)).mux(m.lit(5, 3), m.lit(0, 3)))
    );
  const inst_type_choice_2 = inst
    .bits(6, 0)
    .eq(m.lit(0x27, 6))
    .mux(
      m.lit(2, 3),
      inst
        .bits(6, 0)
        .eq(m.lit(0x53, 7))
        .mux(m.lit(0, 3), inst.bits(6, 0).eq(m.lit(0x63, 7)).mux(m.lit(3, 3), inst_type_choice))
    );
  const inst_type_choice_3 = inst
    .bits(6, 0)
    .eq(m.lit(7, 3))
    .mux(
      m.lit(1, 3),
      inst
        .bits(6, 0)
        .eq(m.lit(0x67, 7))
        .mux(m.lit(1, 3), inst.bits(6, 0).eq(m.lit(0x23, 6)).mux(m.lit(2, 3), inst_type_choice_2))
    );
  const inst_type_choice_4 = inst
    .bits(6, 0)
    .eq(m.lit(0x33, 6))
    .mux(
      m.lit(0, 3),
      inst
        .bits(6, 0)
        .eq(m.lit(0x13, 5))
        .mux(m.lit(1, 3), inst.bits(6, 0).eq(m.lit(3, 2)).mux(m.lit(1, 3), inst_type_choice_3))
    );

  // Instruction type for debugging
  inst_type.connect(inst_type_choice_4);
});
