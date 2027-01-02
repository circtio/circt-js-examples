// CompressedDecoder from circt-rb-examples, riscv/hdl/compressed_decoder.rb.

import { defineModule } from '@circt/circt';

export const CompressedDecoder = defineModule('riscv_compressed_decoder', (m) => {
  const inst_word = m.input('inst_word', 32);
  const inst_out = m.output('inst_out', 32);
  const is_compressed = m.output('is_compressed', 1);
  const pc_step = m.output('pc_step', 32);

  const is_c = m.node('is_c', inst_word.bits(15, 0).bits(1, 0).neq(m.lit(3, 2)));
  const ciw_uimm12_part = m
    .lit(0, 2)
    .cat(inst_word.bits(15, 0).bits(10, 7))
    .cat(inst_word.bits(15, 0).bits(12, 11))
    .cat(inst_word.bits(15, 0).bits(5).asUInt())
    .cat(inst_word.bits(15, 0).bits(6).asUInt());
  const ciw_uimm12 = m.node('ciw_uimm12', ciw_uimm12_part.cat(m.lit(0, 2)));
  const ci_imm12_part = inst_word
    .bits(15, 0)
    .bits(12)
    .asUInt()
    .cat(inst_word.bits(15, 0).bits(12).asUInt())
    .cat(inst_word.bits(15, 0).bits(12).asUInt())
    .cat(inst_word.bits(15, 0).bits(12).asUInt());
  const ci_imm12_part_2 = ci_imm12_part
    .cat(inst_word.bits(15, 0).bits(12).asUInt())
    .cat(inst_word.bits(15, 0).bits(12).asUInt())
    .cat(inst_word.bits(15, 0).bits(12).asUInt());
  const ci_imm12 = m.node('ci_imm12', ci_imm12_part_2.cat(inst_word.bits(15, 0).bits(6, 2)));
  const addi16sp_imm12_part = inst_word
    .bits(15, 0)
    .bits(12)
    .asUInt()
    .cat(inst_word.bits(15, 0).bits(12).asUInt())
    .cat(inst_word.bits(15, 0).bits(12).asUInt())
    .cat(inst_word.bits(15, 0).bits(4, 3));
  const addi16sp_imm12_part_2 = addi16sp_imm12_part
    .cat(inst_word.bits(15, 0).bits(5).asUInt())
    .cat(inst_word.bits(15, 0).bits(2).asUInt())
    .cat(inst_word.bits(15, 0).bits(6).asUInt());
  const addi16sp_imm12 = m.node('addi16sp_imm12', addi16sp_imm12_part_2.cat(m.lit(0, 4)));
  const lwsp_uimm12_part = m
    .lit(0, 4)
    .cat(inst_word.bits(15, 0).bits(3, 2))
    .cat(inst_word.bits(15, 0).bits(12).asUInt())
    .cat(inst_word.bits(15, 0).bits(6, 4))
    .cat(m.lit(0, 2));
  const lwsp_uimm12 = m.node('lwsp_uimm12', lwsp_uimm12_part);
  const swsp_imm12 = m.node(
    'swsp_imm12',
    m.lit(0, 4).cat(inst_word.bits(15, 0).bits(8, 7)).cat(inst_word.bits(15, 0).bits(12, 9)).cat(m.lit(0, 2))
  );
  const lui_uimm20_part = inst_word
    .bits(15, 0)
    .bits(12)
    .asUInt()
    .cat(inst_word.bits(15, 0).bits(12).asUInt())
    .cat(inst_word.bits(15, 0).bits(12).asUInt())
    .cat(inst_word.bits(15, 0).bits(12).asUInt());
  const lui_uimm20_part_2 = lui_uimm20_part
    .cat(inst_word.bits(15, 0).bits(12).asUInt())
    .cat(inst_word.bits(15, 0).bits(12).asUInt())
    .cat(inst_word.bits(15, 0).bits(12).asUInt());
  const lui_uimm20_part_3 = lui_uimm20_part_2
    .cat(inst_word.bits(15, 0).bits(12).asUInt())
    .cat(inst_word.bits(15, 0).bits(12).asUInt())
    .cat(inst_word.bits(15, 0).bits(12).asUInt());
  const lui_uimm20_part_4 = lui_uimm20_part_3
    .cat(inst_word.bits(15, 0).bits(12).asUInt())
    .cat(inst_word.bits(15, 0).bits(12).asUInt())
    .cat(inst_word.bits(15, 0).bits(12).asUInt());
  const lui_uimm20_part_5 = lui_uimm20_part_4
    .cat(inst_word.bits(15, 0).bits(12).asUInt())
    .cat(inst_word.bits(15, 0).bits(12).asUInt())
    .cat(inst_word.bits(15, 0).bits(6, 2));
  const lui_uimm20 = m.node('lui_uimm20', lui_uimm20_part_5);
  const lw_uimm12_part = m
    .lit(0, 5)
    .cat(inst_word.bits(15, 0).bits(5).asUInt())
    .cat(inst_word.bits(15, 0).bits(12, 10))
    .cat(inst_word.bits(15, 0).bits(6).asUInt());
  const lw_uimm12 = m.node('lw_uimm12', lw_uimm12_part.cat(m.lit(0, 2)));
  const sw_imm12_part = m
    .lit(0, 5)
    .cat(inst_word.bits(15, 0).bits(5).asUInt())
    .cat(inst_word.bits(15, 0).bits(12, 10))
    .cat(inst_word.bits(15, 0).bits(6).asUInt());
  const sw_imm12 = m.node('sw_imm12', sw_imm12_part.cat(m.lit(0, 2)));
  const slli_imm12 = m.node('slli_imm12', m.lit(0, 7).cat(inst_word.bits(15, 0).bits(6, 2)));
  const srli_imm12 = m.node('srli_imm12', m.lit(0, 7).cat(inst_word.bits(15, 0).bits(6, 2)));
  const srai_imm12 = m.node('srai_imm12', m.lit(0x20, 7).cat(inst_word.bits(15, 0).bits(6, 2)));
  const j_imm12_part = inst_word
    .bits(15, 0)
    .bits(12)
    .asUInt()
    .cat(inst_word.bits(15, 0).bits(8).asUInt())
    .cat(inst_word.bits(15, 0).bits(10, 9))
    .cat(inst_word.bits(15, 0).bits(6).asUInt());
  const j_imm12_part_2 = j_imm12_part
    .cat(inst_word.bits(15, 0).bits(7).asUInt())
    .cat(inst_word.bits(15, 0).bits(2).asUInt())
    .cat(inst_word.bits(15, 0).bits(11).asUInt());
  const j_imm12 = m.node('j_imm12', j_imm12_part_2.cat(inst_word.bits(15, 0).bits(5, 3)).cat(m.lit(0, 1)));
  const j_imm21_2 = inst_word
    .bits(15, 0)
    .bits(12)
    .asUInt()
    .cat(inst_word.bits(15, 0).bits(12).asUInt())
    .cat(inst_word.bits(15, 0).bits(12).asUInt())
    .cat(inst_word.bits(15, 0).bits(12).asUInt());
  const j_imm21_3 = j_imm21_2
    .cat(inst_word.bits(15, 0).bits(12).asUInt())
    .cat(inst_word.bits(15, 0).bits(12).asUInt())
    .cat(inst_word.bits(15, 0).bits(12).asUInt());
  const j_imm21 = m.node(
    'j_imm21',
    j_imm21_3
      .cat(inst_word.bits(15, 0).bits(12).asUInt())
      .cat(inst_word.bits(15, 0).bits(12).asUInt())
      .cat(j_imm12)
  );
  const b_imm9_part = inst_word
    .bits(15, 0)
    .bits(12)
    .asUInt()
    .cat(inst_word.bits(15, 0).bits(6, 5))
    .cat(inst_word.bits(15, 0).bits(2).asUInt())
    .cat(inst_word.bits(15, 0).bits(11, 10));
  const b_imm9 = m.node('b_imm9', b_imm9_part.cat(inst_word.bits(15, 0).bits(4, 3)).cat(m.lit(0, 1)));
  const b_imm13_2 = inst_word
    .bits(15, 0)
    .bits(12)
    .asUInt()
    .cat(inst_word.bits(15, 0).bits(12).asUInt())
    .cat(inst_word.bits(15, 0).bits(12).asUInt())
    .cat(inst_word.bits(15, 0).bits(12).asUInt());
  const b_imm13 = m.node('b_imm13', b_imm13_2.cat(b_imm9));
  const rdp = m.lit(1, 2).cat(inst_word.bits(15, 0).bits(4, 2));
  const addi4spn_inst = m.node(
    'addi4spn_inst',
    ciw_uimm12.cat(m.lit(2, 5)).cat(m.lit(0, 3)).cat(rdp).cat(m.lit(0x13, 7))
  );
  const rd = inst_word.bits(15, 0).bits(11, 7);
  const addi_inst = m.node('addi_inst', ci_imm12.cat(rd).cat(m.lit(0, 3)).cat(rd).cat(m.lit(0x13, 7)));
  const addi16sp_inst = m.node(
    'addi16sp_inst',
    addi16sp_imm12.cat(m.lit(2, 5)).cat(m.lit(0, 3)).cat(m.lit(2, 5)).cat(m.lit(0x13, 7))
  );
  const li_inst = m.node('li_inst', ci_imm12.cat(m.lit(0, 5)).cat(m.lit(0, 3)).cat(rd).cat(m.lit(0x13, 7)));
  const lui_inst = m.node('lui_inst', lui_uimm20.cat(rd).cat(m.lit(0x37, 7)));
  const rs1p = m.lit(1, 2).cat(inst_word.bits(15, 0).bits(9, 7));
  const lw_inst = m.node('lw_inst', lw_uimm12.cat(rs1p).cat(m.lit(2, 3)).cat(rdp).cat(m.lit(3, 7)));
  const sw_inst = m.node(
    'sw_inst',
    sw_imm12.bits(11, 5).cat(rdp).cat(rs1p).cat(m.lit(2, 3)).cat(sw_imm12.bits(4, 0)).cat(m.lit(0x23, 7))
  );
  const slli_inst = m.node('slli_inst', slli_imm12.cat(rd).cat(m.lit(1, 3)).cat(rd).cat(m.lit(0x13, 7)));
  const srli_inst = m.node('srli_inst', srli_imm12.cat(rs1p).cat(m.lit(5, 3)).cat(rs1p).cat(m.lit(0x13, 7)));
  const srai_inst = m.node('srai_inst', srai_imm12.cat(rs1p).cat(m.lit(5, 3)).cat(rs1p).cat(m.lit(0x13, 7)));
  const andi_inst = m.node('andi_inst', ci_imm12.cat(rs1p).cat(m.lit(7, 3)).cat(rs1p).cat(m.lit(0x13, 7)));
  const sub_inst = m.node(
    'sub_inst',
    m.lit(0x20, 7).cat(rdp).cat(rs1p).cat(m.lit(0, 3)).cat(rs1p).cat(m.lit(0x33, 7))
  );
  const xor_inst = m.node(
    'xor_inst',
    m.lit(0, 7).cat(rdp).cat(rs1p).cat(m.lit(4, 3)).cat(rs1p).cat(m.lit(0x33, 7))
  );
  const or_inst = m.node(
    'or_inst',
    m.lit(0, 7).cat(rdp).cat(rs1p).cat(m.lit(6, 3)).cat(rs1p).cat(m.lit(0x33, 7))
  );
  const and_inst = m.node(
    'and_inst',
    m.lit(0, 7).cat(rdp).cat(rs1p).cat(m.lit(7, 3)).cat(rs1p).cat(m.lit(0x33, 7))
  );
  const j_inst_part = j_imm21
    .bits(20)
    .asUInt()
    .cat(j_imm21.bits(10, 1))
    .cat(j_imm21.bits(11).asUInt())
    .cat(j_imm21.bits(19, 12))
    .cat(m.lit(0, 5))
    .cat(m.lit(0x6f, 7));
  const j_inst = m.node('j_inst', j_inst_part);
  const jal_inst_part = j_imm21
    .bits(20)
    .asUInt()
    .cat(j_imm21.bits(10, 1))
    .cat(j_imm21.bits(11).asUInt())
    .cat(j_imm21.bits(19, 12))
    .cat(m.lit(1, 5))
    .cat(m.lit(0x6f, 7));
  const jal_inst = m.node('jal_inst', jal_inst_part);
  const beqz_inst_part = b_imm13
    .bits(12)
    .asUInt()
    .cat(b_imm13.bits(10, 5))
    .cat(m.lit(0, 5))
    .cat(rs1p)
    .cat(m.lit(0, 3))
    .cat(b_imm13.bits(4, 1))
    .cat(b_imm13.bits(11).asUInt());
  const beqz_inst = m.node('beqz_inst', beqz_inst_part.cat(m.lit(0x63, 7)));
  const bnez_inst_part = b_imm13
    .bits(12)
    .asUInt()
    .cat(b_imm13.bits(10, 5))
    .cat(m.lit(0, 5))
    .cat(rs1p)
    .cat(m.lit(1, 3))
    .cat(b_imm13.bits(4, 1))
    .cat(b_imm13.bits(11).asUInt());
  const bnez_inst = m.node('bnez_inst', bnez_inst_part.cat(m.lit(0x63, 7)));
  const mv_inst = m.node(
    'mv_inst',
    m
      .lit(0, 7)
      .cat(inst_word.bits(15, 0).bits(6, 2))
      .cat(m.lit(0, 5))
      .cat(m.lit(0, 3))
      .cat(rd)
      .cat(m.lit(0x33, 7))
  );
  const add_inst = m.node(
    'add_inst',
    m.lit(0, 7).cat(inst_word.bits(15, 0).bits(6, 2)).cat(rd).cat(m.lit(0, 3)).cat(rd).cat(m.lit(0x33, 7))
  );
  const lwsp_inst = m.node('lwsp_inst', lwsp_uimm12.cat(m.lit(2, 5)).cat(m.lit(2, 3)).cat(rd).cat(m.lit(3, 7)));
  const swsp_inst_part = swsp_imm12
    .bits(11, 5)
    .cat(inst_word.bits(15, 0).bits(6, 2))
    .cat(m.lit(2, 5))
    .cat(m.lit(2, 3))
    .cat(swsp_imm12.bits(4, 0))
    .cat(m.lit(0x23, 7));
  const swsp_inst = m.node('swsp_inst', swsp_inst_part);
  const jr_inst = m.node('jr_inst', m.lit(0, 12).cat(rd).cat(m.lit(0, 3)).cat(m.lit(0, 5)).cat(m.lit(0x67, 7)));
  const jalr_inst = m.node(
    'jalr_inst',
    m.lit(0, 12).cat(rd).cat(m.lit(0, 3)).cat(m.lit(1, 5)).cat(m.lit(0x67, 7))
  );
  const ebreak_inst = m.node(
    'ebreak_inst',
    m.lit(1, 12).cat(m.lit(0, 5)).cat(m.lit(0, 3)).cat(m.lit(0, 5)).cat(m.lit(0x73, 7))
  );
  m.node('nop_inst', m.lit(0, 12).cat(m.lit(0, 5)).cat(m.lit(0, 3)).cat(m.lit(0, 5)).cat(m.lit(0x13, 7)));
  const illegal_inst = m.node(
    'illegal_inst',
    m.lit(0x7ff, 12).cat(m.lit(0, 5)).cat(m.lit(0, 3)).cat(m.lit(0, 5)).cat(m.lit(0x73, 7))
  );
  const is_q0 = inst_word.bits(15, 0).bits(1, 0).eq(m.lit(0, 2));
  const funct3 = inst_word.bits(15, 0).bits(15, 13);
  const ciw_nzuimm_zero = inst_word.bits(15, 0).bits(12, 5).eq(m.lit(0, 8));
  const is_c_addi4spn = m.node(
    'is_c_addi4spn',
    is_q0
      .and(funct3.eq(m.lit(0, 3)))
      .asUInt()
      .and(ciw_nzuimm_zero.not().asUInt())
      .asUInt()
  );
  const is_c_addi4spn_illegal = m.node(
    'is_c_addi4spn_illegal',
    is_q0
      .and(funct3.eq(m.lit(0, 3)))
      .asUInt()
      .and(ciw_nzuimm_zero)
      .asUInt()
  );
  const is_q1 = inst_word.bits(15, 0).bits(1, 0).eq(m.lit(1, 2));
  const is_c_addi = m.node('is_c_addi', is_q1.and(funct3.eq(m.lit(0, 3))).asUInt());
  const is_c_li_illegal = m.node(
    'is_c_li_illegal',
    is_q1
      .and(funct3.eq(m.lit(2, 3)))
      .asUInt()
      .and(rd.eq(m.lit(0, 5)))
      .asUInt()
  );
  const is_c_li = m.node(
    'is_c_li',
    is_q1
      .and(funct3.eq(m.lit(2, 3)))
      .asUInt()
      .and(rd.eq(m.lit(0, 5)).not().asUInt())
      .asUInt()
  );
  const ci_nzimm_zero = inst_word.bits(15, 0).bits(12, 2).eq(m.lit(0, 11));
  const is_c_addi16sp = m.node(
    'is_c_addi16sp',
    is_q1
      .and(funct3.eq(m.lit(3, 3)))
      .asUInt()
      .and(rd.eq(m.lit(2, 5)))
      .asUInt()
      .and(ci_nzimm_zero.not().asUInt())
      .asUInt()
  );
  const is_c_addi16sp_illegal = m.node(
    'is_c_addi16sp_illegal',
    is_q1
      .and(funct3.eq(m.lit(3, 3)))
      .asUInt()
      .and(rd.eq(m.lit(2, 5)))
      .asUInt()
      .and(ci_nzimm_zero)
      .asUInt()
  );
  const is_c_lui_2 = is_q1
    .and(funct3.eq(m.lit(3, 3)))
    .asUInt()
    .and(rd.eq(m.lit(0, 5)).not().asUInt())
    .asUInt()
    .and(rd.eq(m.lit(2, 5)).not().asUInt())
    .asUInt();
  const is_c_lui = m.node('is_c_lui', is_c_lui_2.and(ci_nzimm_zero.not().asUInt()).asUInt());
  const is_c_lui_illegal_asUInt = rd
    .eq(m.lit(0, 5))
    .or(
      rd
        .eq(m.lit(0, 5))
        .not()
        .asUInt()
        .and(rd.eq(m.lit(2, 5)).not().asUInt())
        .asUInt()
        .and(ci_nzimm_zero)
        .asUInt()
    )
    .asUInt();
  const is_c_lui_illegal = m.node(
    'is_c_lui_illegal',
    is_q1
      .and(funct3.eq(m.lit(3, 3)))
      .asUInt()
      .and(is_c_lui_illegal_asUInt)
      .asUInt()
  );
  const is_c_srli_enabled = is_q1
    .and(funct3.eq(m.lit(4, 3)))
    .asUInt()
    .and(inst_word.bits(15, 0).bits(11, 10).eq(m.lit(0, 2)))
    .asUInt()
    .and(inst_word.bits(15, 0).bits(12).eq(m.lit(0, 1)));
  const is_c_srli = m.node('is_c_srli', is_c_srli_enabled.asUInt());
  const is_c_srai_enabled = is_q1
    .and(funct3.eq(m.lit(4, 3)))
    .asUInt()
    .and(inst_word.bits(15, 0).bits(11, 10).eq(m.lit(1, 2)))
    .asUInt()
    .and(inst_word.bits(15, 0).bits(12).eq(m.lit(0, 1)));
  const is_c_srai = m.node('is_c_srai', is_c_srai_enabled.asUInt());
  const is_c_andi = m.node(
    'is_c_andi',
    is_q1
      .and(funct3.eq(m.lit(4, 3)))
      .asUInt()
      .and(inst_word.bits(15, 0).bits(11, 10).eq(m.lit(2, 2)))
      .asUInt()
  );
  const is_c_sub_enabled = is_q1
    .and(funct3.eq(m.lit(4, 3)))
    .asUInt()
    .and(inst_word.bits(15, 0).bits(11, 10).eq(m.lit(3, 2)))
    .asUInt()
    .and(inst_word.bits(15, 0).bits(12).eq(m.lit(0, 1)));
  const is_c_sub = m.node(
    'is_c_sub',
    is_c_sub_enabled
      .asUInt()
      .and(inst_word.bits(15, 0).bits(6, 5).eq(m.lit(0, 2)))
      .asUInt()
  );
  const is_c_xor_enabled = is_q1
    .and(funct3.eq(m.lit(4, 3)))
    .asUInt()
    .and(inst_word.bits(15, 0).bits(11, 10).eq(m.lit(3, 2)))
    .asUInt()
    .and(inst_word.bits(15, 0).bits(12).eq(m.lit(0, 1)));
  const is_c_xor = m.node(
    'is_c_xor',
    is_c_xor_enabled
      .asUInt()
      .and(inst_word.bits(15, 0).bits(6, 5).eq(m.lit(1, 2)))
      .asUInt()
  );
  const is_c_or_enabled = is_q1
    .and(funct3.eq(m.lit(4, 3)))
    .asUInt()
    .and(inst_word.bits(15, 0).bits(11, 10).eq(m.lit(3, 2)))
    .asUInt()
    .and(inst_word.bits(15, 0).bits(12).eq(m.lit(0, 1)));
  const is_c_or = m.node(
    'is_c_or',
    is_c_or_enabled
      .asUInt()
      .and(inst_word.bits(15, 0).bits(6, 5).eq(m.lit(2, 2)))
      .asUInt()
  );
  const is_c_and_enabled = is_q1
    .and(funct3.eq(m.lit(4, 3)))
    .asUInt()
    .and(inst_word.bits(15, 0).bits(11, 10).eq(m.lit(3, 2)))
    .asUInt()
    .and(inst_word.bits(15, 0).bits(12).eq(m.lit(0, 1)));
  const is_c_and = m.node(
    'is_c_and',
    is_c_and_enabled
      .asUInt()
      .and(inst_word.bits(15, 0).bits(6, 5).eq(m.lit(3, 2)))
      .asUInt()
  );
  const is_c_shift_illegal_enabled = is_q1
    .and(funct3.eq(m.lit(4, 3)))
    .asUInt()
    .and(
      inst_word
        .bits(15, 0)
        .bits(11, 10)
        .eq(m.lit(0, 2))
        .or(inst_word.bits(15, 0).bits(11, 10).eq(m.lit(1, 2)))
        .asUInt()
    );
  const is_c_shift_illegal = m.node(
    'is_c_shift_illegal',
    is_c_shift_illegal_enabled
      .asUInt()
      .and(inst_word.bits(15, 0).bits(12).eq(m.lit(1, 1)))
      .asUInt()
  );
  const is_c_alu_rv64_illegal_enabled = is_q1
    .and(funct3.eq(m.lit(4, 3)))
    .asUInt()
    .and(inst_word.bits(15, 0).bits(11, 10).eq(m.lit(3, 2)))
    .asUInt()
    .and(inst_word.bits(15, 0).bits(12).eq(m.lit(1, 1)));
  const is_c_alu_rv64_illegal = m.node('is_c_alu_rv64_illegal', is_c_alu_rv64_illegal_enabled.asUInt());
  const is_c_lw = m.node('is_c_lw', is_q0.and(funct3.eq(m.lit(2, 3))).asUInt());
  const is_c_sw = m.node('is_c_sw', is_q0.and(funct3.eq(m.lit(6, 3))).asUInt());
  const is_c_j = m.node('is_c_j', is_q1.and(funct3.eq(m.lit(5, 3))).asUInt());
  const is_c_jal = m.node('is_c_jal', is_q1.and(funct3.eq(m.lit(1, 3))).asUInt());
  const is_c_beqz = m.node('is_c_beqz', is_q1.and(funct3.eq(m.lit(6, 3))).asUInt());
  const is_c_bnez = m.node('is_c_bnez', is_q1.and(funct3.eq(m.lit(7, 3))).asUInt());
  const is_q2 = inst_word.bits(15, 0).bits(1, 0).eq(m.lit(2, 2));
  const is_c_slli_2 = is_q2
    .and(funct3.eq(m.lit(0, 3)))
    .asUInt()
    .and(rd.eq(m.lit(0, 5)).not().asUInt())
    .asUInt()
    .and(inst_word.bits(15, 0).bits(12).eq(m.lit(0, 1)));
  const is_c_slli = m.node('is_c_slli', is_c_slli_2.asUInt());
  const is_c_slli_illegal = m.node(
    'is_c_slli_illegal',
    is_q2
      .and(funct3.eq(m.lit(0, 3)))
      .asUInt()
      .and(
        rd
          .eq(m.lit(0, 5))
          .or(inst_word.bits(15, 0).bits(12).eq(m.lit(1, 1)))
          .asUInt()
      )
      .asUInt()
  );
  const is_c_lwsp = m.node(
    'is_c_lwsp',
    is_q2
      .and(funct3.eq(m.lit(2, 3)))
      .asUInt()
      .and(rd.eq(m.lit(0, 5)).not().asUInt())
      .asUInt()
  );
  const is_c_lwsp_illegal = m.node(
    'is_c_lwsp_illegal',
    is_q2
      .and(funct3.eq(m.lit(2, 3)))
      .asUInt()
      .and(rd.eq(m.lit(0, 5)))
      .asUInt()
  );
  const rs2_zero = inst_word.bits(15, 0).bits(6, 2).eq(m.lit(0, 5));
  const is_c_jr_2 = is_q2
    .and(funct3.eq(m.lit(4, 3)))
    .asUInt()
    .and(inst_word.bits(15, 0).bits(12).eq(m.lit(0, 1)))
    .asUInt()
    .and(rs2_zero)
    .asUInt()
    .and(rd.eq(m.lit(0, 5)).not().asUInt());
  const is_c_jr = m.node('is_c_jr', is_c_jr_2.asUInt());
  const is_c_mv_2 = is_q2
    .and(funct3.eq(m.lit(4, 3)))
    .asUInt()
    .and(inst_word.bits(15, 0).bits(12).eq(m.lit(0, 1)))
    .asUInt()
    .and(rs2_zero.not().asUInt())
    .asUInt();
  const is_c_mv = m.node('is_c_mv', is_c_mv_2.and(rd.eq(m.lit(0, 5)).not().asUInt()).asUInt());
  const is_c_jalr_2 = is_q2
    .and(funct3.eq(m.lit(4, 3)))
    .asUInt()
    .and(inst_word.bits(15, 0).bits(12).eq(m.lit(1, 1)))
    .asUInt()
    .and(rs2_zero)
    .asUInt()
    .and(rd.eq(m.lit(0, 5)).not().asUInt());
  const is_c_jalr = m.node('is_c_jalr', is_c_jalr_2.asUInt());
  const is_c_add_2 = is_q2
    .and(funct3.eq(m.lit(4, 3)))
    .asUInt()
    .and(inst_word.bits(15, 0).bits(12).eq(m.lit(1, 1)))
    .asUInt()
    .and(rs2_zero.not().asUInt())
    .asUInt();
  const is_c_add = m.node('is_c_add', is_c_add_2.and(rd.eq(m.lit(0, 5)).not().asUInt()).asUInt());
  const is_c_ebreak_2 = is_q2
    .and(funct3.eq(m.lit(4, 3)))
    .asUInt()
    .and(inst_word.bits(15, 0).bits(12).eq(m.lit(1, 1)))
    .asUInt()
    .and(rs2_zero)
    .asUInt()
    .and(rd.eq(m.lit(0, 5)));
  const is_c_ebreak = m.node('is_c_ebreak', is_c_ebreak_2.asUInt());
  const is_c_swsp = m.node('is_c_swsp', is_q2.and(funct3.eq(m.lit(6, 3))).asUInt());
  const c_decompressed_expr = is_c_jalr.mux(
    jalr_inst,
    is_c_add.mux(
      add_inst,
      is_c_ebreak.mux(ebreak_inst, is_c_lwsp.mux(lwsp_inst, is_c_swsp.mux(swsp_inst, illegal_inst)))
    )
  );
  const c_decompressed_expr_2 = is_c_beqz.mux(
    beqz_inst,
    is_c_bnez.mux(
      bnez_inst,
      is_c_slli.mux(slli_inst, is_c_jr.mux(jr_inst, is_c_mv.mux(mv_inst, c_decompressed_expr)))
    )
  );
  const c_decompressed_expr_3 = is_c_xor.mux(
    xor_inst,
    is_c_or.mux(
      or_inst,
      is_c_and.mux(and_inst, is_c_j.mux(j_inst, is_c_jal.mux(jal_inst, c_decompressed_expr_2)))
    )
  );
  const c_decompressed_expr_4 = is_c_lui.mux(
    lui_inst,
    is_c_srli.mux(
      srli_inst,
      is_c_srai.mux(srai_inst, is_c_andi.mux(andi_inst, is_c_sub.mux(sub_inst, c_decompressed_expr_3)))
    )
  );
  const c_decompressed_expr_5 = is_c_addi.mux(
    addi_inst,
    is_c_li.mux(
      li_inst,
      is_c_lw.mux(lw_inst, is_c_sw.mux(sw_inst, is_c_addi16sp.mux(addi16sp_inst, c_decompressed_expr_4)))
    )
  );
  const c_decompressed_expr_6 = is_c_shift_illegal.mux(
    illegal_inst,
    is_c_lwsp_illegal.mux(
      illegal_inst,
      is_c_slli_illegal.mux(illegal_inst, is_c_addi4spn.mux(addi4spn_inst, c_decompressed_expr_5))
    )
  );
  const c_decompressed_expr_7 = is_c_addi16sp_illegal.mux(
    illegal_inst,
    is_c_lui_illegal.mux(illegal_inst, is_c_alu_rv64_illegal.mux(illegal_inst, c_decompressed_expr_6))
  );
  const c_decompressed = m.node(
    'c_decompressed',
    is_c_li_illegal.mux(illegal_inst, is_c_addi4spn_illegal.mux(illegal_inst, c_decompressed_expr_7))
  );

  inst_out.connect(is_c.mux(c_decompressed, inst_word));
  is_compressed.connect(is_c);
  pc_step.connect(is_c.mux(m.lit(2, 32), m.lit(4, 32)));
});
