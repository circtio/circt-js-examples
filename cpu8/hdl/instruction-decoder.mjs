// InstructionDecoder from circt-rb-examples, cpu8/hdl/cpu/instruction_decoder.rb.

import { defineModule } from '@circt/circt';

export const InstructionDecoder = defineModule('cpu_instruction_decoder', (m) => {
  const instruction = m.input('instruction', 8);
  const zero_flag = m.input('zero_flag', 1);
  const alu_op = m.output('alu_op', 4);
  const alu_src = m.output('alu_src', 1);
  const reg_write = m.output('reg_write', 1);
  const mem_read = m.output('mem_read', 1);
  const mem_write = m.output('mem_write', 1);
  const branch = m.output('branch', 1);
  const jump = m.output('jump', 1);
  const pc_src = m.output('pc_src', 2);
  const halt = m.output('halt', 1);
  const call = m.output('call', 1);
  const ret = m.output('ret', 1);
  const instr_length = m.output('instr_length', 2);
  const is_lda = m.output('is_lda', 1);
  const sta_indirect = m.output('sta_indirect', 1);
  const lda_indirect = m.output('lda_indirect', 1);

  const alu_op_choice = instruction
    .eq(m.lit(0xf1, 8))
    .mux(
      m.lit(0xb, 4),
      instruction
        .eq(m.lit(0xf2, 8))
        .mux(m.lit(5, 4), instruction.eq(m.lit(0xf3, 8)).mux(m.lit(1, 4), m.lit(0, 4)))
    );
  const alu_op_choice_2 = instruction
    .bits(7, 4)
    .eq(m.lit(7, 3))
    .mux(
      m.lit(4, 4),
      instruction
        .bits(7, 4)
        .eq(m.lit(0xe, 4))
        .mux(m.lit(0xc, 4), instruction.bits(7, 4).eq(m.lit(0xf, 4)).mux(alu_op_choice, m.lit(0, 4)))
    );
  const alu_op_choice_3 = instruction
    .bits(7, 4)
    .eq(m.lit(4, 3))
    .mux(
      m.lit(1, 4),
      instruction
        .bits(7, 4)
        .eq(m.lit(5, 3))
        .mux(m.lit(2, 4), instruction.bits(7, 4).eq(m.lit(6, 3)).mux(m.lit(3, 4), alu_op_choice_2))
    );
  alu_op.connect(instruction.bits(7, 4).eq(m.lit(3, 2)).mux(m.lit(0, 4), alu_op_choice_3));
  alu_src.connect(instruction.bits(7, 4).eq(m.lit(0xa, 4)).mux(m.lit(1, 1), m.lit(0, 1)));
  const reg_write_choice = instruction
    .bits(7, 4)
    .eq(m.lit(0xf, 4))
    .mux(
      instruction
        .eq(m.lit(0xf1, 8))
        .or(instruction.eq(m.lit(0xf2, 8)))
        .asUInt()
        .mux(m.lit(1, 1), m.lit(0, 1)),
      m.lit(0, 1)
    );
  const reg_write_choice_2 = instruction
    .bits(7, 4)
    .eq(m.lit(7, 3))
    .mux(
      m.lit(1, 1),
      instruction
        .bits(7, 4)
        .eq(m.lit(0xa, 4))
        .mux(m.lit(1, 1), instruction.bits(7, 4).eq(m.lit(0xe, 4)).mux(m.lit(1, 1), reg_write_choice))
    );
  const reg_write_choice_3 = instruction
    .bits(7, 4)
    .eq(m.lit(4, 3))
    .mux(
      m.lit(1, 1),
      instruction
        .bits(7, 4)
        .eq(m.lit(5, 3))
        .mux(m.lit(1, 1), instruction.bits(7, 4).eq(m.lit(6, 3)).mux(m.lit(1, 1), reg_write_choice_2))
    );
  reg_write.connect(
    instruction
      .bits(7, 4)
      .eq(m.lit(1, 1))
      .mux(m.lit(1, 1), instruction.bits(7, 4).eq(m.lit(3, 2)).mux(m.lit(1, 1), reg_write_choice_3))
  );
  const mem_read_choice = instruction
    .bits(7, 4)
    .eq(m.lit(0xf, 4))
    .mux(
      instruction
        .eq(m.lit(0xf1, 8))
        .or(instruction.eq(m.lit(0xf3, 8)))
        .asUInt()
        .mux(m.lit(1, 1), m.lit(0, 1)),
      m.lit(0, 1)
    );
  const mem_read_choice_2 = instruction
    .bits(7, 4)
    .eq(m.lit(6, 3))
    .mux(
      m.lit(1, 1),
      instruction
        .bits(7, 4)
        .eq(m.lit(7, 3))
        .mux(m.lit(1, 1), instruction.bits(7, 4).eq(m.lit(0xe, 4)).mux(m.lit(1, 1), mem_read_choice))
    );
  const mem_read_choice_3 = instruction
    .bits(7, 4)
    .eq(m.lit(3, 2))
    .mux(
      m.lit(1, 1),
      instruction
        .bits(7, 4)
        .eq(m.lit(4, 3))
        .mux(m.lit(1, 1), instruction.bits(7, 4).eq(m.lit(5, 3)).mux(m.lit(1, 1), mem_read_choice_2))
    );
  mem_read.connect(instruction.bits(7, 4).eq(m.lit(1, 1)).mux(m.lit(1, 1), mem_read_choice_3));
  mem_write.connect(instruction.bits(7, 4).eq(m.lit(2, 2)).mux(m.lit(1, 1), m.lit(0, 1)));
  const branch_choice = instruction
    .bits(7, 4)
    .eq(m.lit(0xf, 4))
    .mux(
      instruction
        .eq(m.lit(0xf8, 8))
        .or(instruction.eq(m.lit(0xfa, 8)))
        .asUInt()
        .mux(m.lit(1, 1), m.lit(0, 1)),
      m.lit(0, 1)
    );
  branch.connect(
    instruction
      .bits(7, 4)
      .eq(m.lit(8, 4))
      .mux(m.lit(1, 1), instruction.bits(7, 4).eq(m.lit(9, 4)).mux(m.lit(1, 1), branch_choice))
  );
  const jump_choice = instruction
    .bits(7, 4)
    .eq(m.lit(0xb, 4))
    .mux(
      m.lit(1, 1),
      instruction
        .bits(7, 4)
        .eq(m.lit(0xf, 4))
        .mux(instruction.eq(m.lit(0xf9, 8)).mux(m.lit(1, 1), m.lit(0, 1)), m.lit(0, 1))
    );
  jump.connect(jump_choice);
  const pc_src_choice = instruction
    .eq(m.lit(0xf8, 8))
    .mux(
      zero_flag.mux(m.lit(2, 2), m.lit(0, 1)),
      instruction
        .eq(m.lit(0xf9, 8))
        .mux(
          m.lit(2, 2),
          instruction.eq(m.lit(0xfa, 8)).mux(zero_flag.mux(m.lit(0, 1), m.lit(2, 2)), m.lit(0, 2))
        )
    );
  const pc_src_choice_2 = instruction
    .bits(7, 4)
    .eq(m.lit(0xb, 4))
    .mux(
      m.lit(1, 2),
      instruction
        .bits(7, 4)
        .eq(m.lit(0xc, 4))
        .mux(m.lit(1, 2), instruction.bits(7, 4).eq(m.lit(0xf, 4)).mux(pc_src_choice, m.lit(0, 2)))
    );
  const pc_src_choice_3 = instruction
    .bits(7, 4)
    .eq(m.lit(8, 4))
    .mux(
      zero_flag.mux(m.lit(1, 1), m.lit(0, 1)).pad(2),
      instruction
        .bits(7, 4)
        .eq(m.lit(9, 4))
        .mux(zero_flag.mux(m.lit(0, 1), m.lit(1, 1)).pad(2), pc_src_choice_2)
    );
  pc_src.connect(pc_src_choice_3);
  halt.connect(instruction.eq(m.lit(0xf0, 8)).mux(m.lit(1, 1), m.lit(0, 1)));
  call.connect(instruction.bits(7, 4).eq(m.lit(0xc, 4)).mux(m.lit(1, 1), m.lit(0, 1)));
  ret.connect(instruction.bits(7, 4).eq(m.lit(0xd, 4)).mux(m.lit(1, 1), m.lit(0, 1)));
  is_lda.connect(
    instruction
      .bits(7, 4)
      .eq(m.lit(1, 1))
      .mux(m.lit(1, 1), instruction.bits(7, 4).eq(m.lit(0xa, 4)).mux(m.lit(1, 1), m.lit(0, 1)))
  );
  sta_indirect.connect(instruction.eq(m.lit(0x20, 6)).mux(m.lit(1, 1), m.lit(0, 1)));
  lda_indirect.connect(instruction.eq(m.lit(0x10, 5)).mux(m.lit(1, 1), m.lit(0, 1)));
  const instr_length_choice = instruction
    .eq(m.lit(0xf8, 8))
    .mux(
      m.lit(3, 2),
      instruction
        .eq(m.lit(0xf9, 8))
        .mux(m.lit(3, 2), instruction.eq(m.lit(0xfa, 8)).mux(m.lit(3, 2), m.lit(1, 2)))
    );
  const instr_length_choice_2 = instruction
    .bits(7, 4)
    .eq(m.lit(0xf, 4))
    .mux(
      instruction
        .eq(m.lit(0xf1, 8))
        .mux(m.lit(2, 2), instruction.eq(m.lit(0xf3, 8)).mux(m.lit(2, 2), instr_length_choice)),
      m.lit(1, 2)
    );
  const instr_length_choice_3 = instruction
    .bits(7, 4)
    .eq(m.lit(0xa, 4))
    .mux(
      m.lit(2, 2),
      instruction
        .bits(7, 4)
        .eq(m.lit(0xc, 4))
        .mux(instruction.eq(m.lit(0xc0, 8)).mux(m.lit(2, 2), m.lit(1, 2)), instr_length_choice_2)
    );
  const instr_length_choice_4 = instruction
    .bits(7, 4)
    .eq(m.lit(2, 2))
    .mux(
      instruction
        .eq(m.lit(0x20, 6))
        .mux(m.lit(3, 2), instruction.eq(m.lit(0x21, 6)).mux(m.lit(2, 2), m.lit(1, 2))),
      instr_length_choice_3
    );
  const instr_length_choice_5 = instruction
    .bits(7, 4)
    .eq(m.lit(1, 1))
    .mux(
      instruction
        .eq(m.lit(0x10, 5))
        .mux(m.lit(3, 2), instruction.eq(m.lit(0x11, 5)).mux(m.lit(2, 2), m.lit(1, 2))),
      instr_length_choice_4
    );
  instr_length.connect(instr_length_choice_5);
});
