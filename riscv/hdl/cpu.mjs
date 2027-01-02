// CPU from circt-rb-examples, riscv/hdl/cpu.rb.

import { defineModule } from '@circt/circt';
import { ALU } from './alu.mjs';
import { AtomicReservation } from './atomic-reservation.mjs';
import { BranchCond } from './branch-cond.mjs';
import { CompressedDecoder } from './compressed-decoder.mjs';
import { CSRFile } from './csr-file.mjs';
import { Decoder } from './decoder.mjs';
import { FPRegisterFile } from './fp-register-file.mjs';
import { ImmGen } from './imm-gen.mjs';
import { PrivModeReg } from './priv-mode-reg.mjs';
import { ProgramCounter } from './program-counter.mjs';
import { RegisterFile } from './register-file.mjs';
import { Sv32Tlb } from './sv32-tlb.mjs';
import { VectorCSRFile } from './vector-csr-file.mjs';
import { VectorRegisterFile } from './vector-register-file.mjs';

export const CPU = defineModule('riscv_cpu', (m) => {
  const clk = m.input('clk', 1);
  const rst = m.input('rst', 1);
  const irq_software = m.input('irq_software', 1);
  const irq_timer = m.input('irq_timer', 1);
  const irq_external = m.input('irq_external', 1);
  const inst_addr = m.output('inst_addr', 32);
  const inst_data = m.input('inst_data', 32);
  const inst_ptw_addr1 = m.output('inst_ptw_addr1', 32);
  const inst_ptw_addr0 = m.output('inst_ptw_addr0', 32);
  const inst_ptw_pte1 = m.input('inst_ptw_pte1', 32);
  const inst_ptw_pte0 = m.input('inst_ptw_pte0', 32);
  const data_addr = m.output('data_addr', 32);
  const data_wdata = m.output('data_wdata', 32);
  const data_rdata = m.input('data_rdata', 32);
  const data_we = m.output('data_we', 1);
  const data_re = m.output('data_re', 1);
  const data_funct3 = m.output('data_funct3', 3);
  const data_ptw_addr1 = m.output('data_ptw_addr1', 32);
  const data_ptw_addr0 = m.output('data_ptw_addr0', 32);
  const data_ptw_pte1 = m.input('data_ptw_pte1', 32);
  const data_ptw_pte0 = m.input('data_ptw_pte0', 32);
  const debug_pc = m.output('debug_pc', 32);
  const debug_inst = m.output('debug_inst', 32);
  const debug_x1 = m.output('debug_x1', 32);
  const debug_x2 = m.output('debug_x2', 32);
  const debug_x10 = m.output('debug_x10', 32);
  const debug_x11 = m.output('debug_x11', 32);
  const debug_reg_addr = m.input('debug_reg_addr', 5);
  const debug_reg_data = m.output('debug_reg_data', 32);

  // Internal signals - from sub-components
  const pc = m.wire('pc', 32);
  const pc_next = m.wire('pc_next', 32);
  const inst_exec = m.wire('inst_exec', 32);
  const inst_pc_step = m.wire('inst_pc_step', 32);
  const imm = m.wire('imm', 32);
  const rs1_data = m.wire('rs1_data', 32);
  const rs2_data = m.wire('rs2_data', 32);
  const rd_lookup_data = m.wire('rd_lookup_data', 32);
  const fp_rs1_data = m.wire('fp_rs1_data', 32);
  const fp_rs2_data = m.wire('fp_rs2_data', 32);
  const fp_rs3_data = m.wire('fp_rs3_data', 32);
  const fp_rs1_data64 = m.wire('fp_rs1_data64', 64);
  const fp_rs2_data64 = m.wire('fp_rs2_data64', 64);
  const fp_rs3_data64 = m.wire('fp_rs3_data64', 64);
  const fp_rs3_addr = m.wire('fp_rs3_addr', 5);
  const v_rs1_lane0 = m.wire('v_rs1_lane0', 32);
  const v_rs1_lane1 = m.wire('v_rs1_lane1', 32);
  const v_rs1_lane2 = m.wire('v_rs1_lane2', 32);
  const v_rs1_lane3 = m.wire('v_rs1_lane3', 32);
  const v_rs2_lane0 = m.wire('v_rs2_lane0', 32);
  const v_rs2_lane1 = m.wire('v_rs2_lane1', 32);
  const v_rs2_lane2 = m.wire('v_rs2_lane2', 32);
  const v_rs2_lane3 = m.wire('v_rs2_lane3', 32);
  const v_rd_lane0 = m.wire('v_rd_lane0', 32);
  const v_rd_lane1 = m.wire('v_rd_lane1', 32);
  const v_rd_lane2 = m.wire('v_rd_lane2', 32);
  const v_rd_lane3 = m.wire('v_rd_lane3', 32);
  const alu_result = m.wire('alu_result', 32);
  const alu_zero = m.wire('alu_zero', 1);
  const branch_taken = m.wire('branch_taken', 1);

  // Decoded control signals from decoder
  const opcode = m.wire('opcode', 7);
  const rd = m.wire('rd', 5);
  const funct3 = m.wire('funct3', 3);
  const rs1 = m.wire('rs1', 5);
  const rs2 = m.wire('rs2', 5);
  const funct7 = m.wire('funct7', 7);
  const reg_write = m.wire('reg_write', 1);
  const mem_read = m.wire('mem_read', 1);
  const mem_write = m.wire('mem_write', 1);
  const mem_to_reg = m.wire('mem_to_reg', 1);
  const alu_src = m.wire('alu_src', 1);
  const branch = m.wire('branch', 1);
  const jump = m.wire('jump', 1);
  const jalr = m.wire('jalr', 1);
  const reg_write_final = m.wire('reg_write_final', 1);
  const mem_read_final = m.wire('mem_read_final', 1);
  const mem_write_final = m.wire('mem_write_final', 1);
  const alu_op = m.wire('alu_op', 6);

  // Internal signals - computed by behavior block
  const alu_a = m.wire('alu_a', 32);
  const alu_b = m.wire('alu_b', 32);
  const rd_data = m.wire('rd_data', 32);
  const fp_rd_data = m.wire('fp_rd_data', 32);
  const fp_rd_data64 = m.wire('fp_rd_data64', 64);
  const regfile_forwarding_en = m.wire('regfile_forwarding_en', 1);
  const fp_reg_write = m.wire('fp_reg_write', 1);
  const fp_reg_write64 = m.wire('fp_reg_write64', 1);
  const v_rd_lane0_in = m.wire('v_rd_lane0_in', 32);
  const v_rd_lane1_in = m.wire('v_rd_lane1_in', 32);
  const v_rd_lane2_in = m.wire('v_rd_lane2_in', 32);
  const v_rd_lane3_in = m.wire('v_rd_lane3_in', 32);
  const v_rd_we = m.wire('v_rd_we', 1);
  const vec_vl = m.wire('vec_vl', 32);
  const vec_vtype = m.wire('vec_vtype', 32);
  const vec_vl_write_data = m.wire('vec_vl_write_data', 32);
  const vec_vtype_write_data = m.wire('vec_vtype_write_data', 32);
  const vec_vl_write_we = m.wire('vec_vl_write_we', 1);
  const vec_vtype_write_we = m.wire('vec_vtype_write_we', 1);
  const pc_plus4 = m.wire('pc_plus4', 32);
  const branch_target = m.wire('branch_target', 32);
  const jalr_target = m.wire('jalr_target', 32);
  const pc_we = m.wire('pc_we', 1);
  const csr_addr = m.wire('csr_addr', 12);
  const csr_addr2 = m.wire('csr_addr2', 12);
  const csr_addr3 = m.wire('csr_addr3', 12);
  const csr_addr4 = m.wire('csr_addr4', 12);
  const csr_addr5 = m.wire('csr_addr5', 12);
  const csr_addr6 = m.wire('csr_addr6', 12);
  const csr_addr7 = m.wire('csr_addr7', 12);
  const csr_addr8 = m.wire('csr_addr8', 12);
  const csr_addr9 = m.wire('csr_addr9', 12);
  const csr_addr10 = m.wire('csr_addr10', 12);
  const csr_addr11 = m.wire('csr_addr11', 12);
  const csr_addr12 = m.wire('csr_addr12', 12);
  const csr_addr13 = m.wire('csr_addr13', 12);
  const csr_write_addr = m.wire('csr_write_addr', 12);
  const csr_read_data = m.wire('csr_read_data', 32);
  const csr_read_data2 = m.wire('csr_read_data2', 32);
  const csr_read_data3 = m.wire('csr_read_data3', 32);
  const csr_read_data4 = m.wire('csr_read_data4', 32);
  const csr_read_data5 = m.wire('csr_read_data5', 32);
  const csr_read_data6 = m.wire('csr_read_data6', 32);
  const csr_read_data7 = m.wire('csr_read_data7', 32);
  const csr_read_data8 = m.wire('csr_read_data8', 32);
  const csr_read_data9 = m.wire('csr_read_data9', 32);
  const csr_read_data10 = m.wire('csr_read_data10', 32);
  const csr_read_data11 = m.wire('csr_read_data11', 32);
  const csr_read_data12 = m.wire('csr_read_data12', 32);
  const csr_read_data13 = m.wire('csr_read_data13', 32);
  const csr_write_data = m.wire('csr_write_data', 32);
  const csr_write_we = m.wire('csr_write_we', 1);
  const csr_write_addr2 = m.wire('csr_write_addr2', 12);
  const csr_write_data2 = m.wire('csr_write_data2', 32);
  const csr_write_we2 = m.wire('csr_write_we2', 1);
  const csr_write_addr3 = m.wire('csr_write_addr3', 12);
  const csr_write_data3 = m.wire('csr_write_data3', 32);
  const csr_write_we3 = m.wire('csr_write_we3', 1);
  const csr_write_addr4 = m.wire('csr_write_addr4', 12);
  const csr_write_data4 = m.wire('csr_write_data4', 32);
  const csr_write_we4 = m.wire('csr_write_we4', 1);
  const reservation_set = m.wire('reservation_set', 1);
  const reservation_clear = m.wire('reservation_clear', 1);
  const reservation_set_addr = m.wire('reservation_set_addr', 32);
  const reservation_valid = m.wire('reservation_valid', 1);
  const reservation_addr = m.wire('reservation_addr', 32);
  const priv_mode_next = m.wire('priv_mode_next', 2);
  const priv_mode_we = m.wire('priv_mode_we', 1);
  const priv_mode = m.wire('priv_mode', 2);
  const tlb_flush_all = m.wire('tlb_flush_all', 1);
  const inst_tlb_lookup_en = m.wire('inst_tlb_lookup_en', 1);
  const inst_tlb_lookup_vpn = m.wire('inst_tlb_lookup_vpn', 20);
  const inst_tlb_lookup_root = m.wire('inst_tlb_lookup_root', 20);
  const inst_tlb_hit = m.wire('inst_tlb_hit', 1);
  const inst_tlb_ppn = m.wire('inst_tlb_ppn', 20);
  const inst_tlb_perm_r = m.wire('inst_tlb_perm_r', 1);
  const inst_tlb_perm_w = m.wire('inst_tlb_perm_w', 1);
  const inst_tlb_perm_x = m.wire('inst_tlb_perm_x', 1);
  const inst_tlb_perm_u = m.wire('inst_tlb_perm_u', 1);
  const inst_tlb_fill_en = m.wire('inst_tlb_fill_en', 1);
  const inst_tlb_fill_vpn = m.wire('inst_tlb_fill_vpn', 20);
  const inst_tlb_fill_root = m.wire('inst_tlb_fill_root', 20);
  const inst_tlb_fill_ppn = m.wire('inst_tlb_fill_ppn', 20);
  const inst_tlb_fill_perm_r = m.wire('inst_tlb_fill_perm_r', 1);
  const inst_tlb_fill_perm_w = m.wire('inst_tlb_fill_perm_w', 1);
  const inst_tlb_fill_perm_x = m.wire('inst_tlb_fill_perm_x', 1);
  const inst_tlb_fill_perm_u = m.wire('inst_tlb_fill_perm_u', 1);
  const data_tlb_lookup_en = m.wire('data_tlb_lookup_en', 1);
  const data_tlb_lookup_vpn = m.wire('data_tlb_lookup_vpn', 20);
  const data_tlb_lookup_root = m.wire('data_tlb_lookup_root', 20);
  const data_tlb_hit = m.wire('data_tlb_hit', 1);
  const data_tlb_ppn = m.wire('data_tlb_ppn', 20);
  const data_tlb_perm_r = m.wire('data_tlb_perm_r', 1);
  const data_tlb_perm_w = m.wire('data_tlb_perm_w', 1);
  const data_tlb_perm_x = m.wire('data_tlb_perm_x', 1);
  const data_tlb_perm_u = m.wire('data_tlb_perm_u', 1);
  const data_tlb_fill_en = m.wire('data_tlb_fill_en', 1);
  const data_tlb_fill_vpn = m.wire('data_tlb_fill_vpn', 20);
  const data_tlb_fill_root = m.wire('data_tlb_fill_root', 20);
  const data_tlb_fill_ppn = m.wire('data_tlb_fill_ppn', 20);
  const data_tlb_fill_perm_r = m.wire('data_tlb_fill_perm_r', 1);
  const data_tlb_fill_perm_w = m.wire('data_tlb_fill_perm_w', 1);
  const data_tlb_fill_perm_x = m.wire('data_tlb_fill_perm_x', 1);
  const data_tlb_fill_perm_u = m.wire('data_tlb_fill_perm_u', 1);

  // Component instances
  const pc_reg = m.instance('pc_reg', ProgramCounter);
  const regfile = m.instance('regfile', RegisterFile, { forwarding: false });
  const fp_regfile = m.instance('fp_regfile', FPRegisterFile);
  const vregfile = m.instance('vregfile', VectorRegisterFile);
  const vec_csrfile = m.instance('vec_csrfile', VectorCSRFile);
  const csrfile = m.instance('csrfile', CSRFile);
  const reservation = m.instance('reservation', AtomicReservation);
  const priv_mode_reg = m.instance('priv_mode_reg', PrivModeReg);
  const itlb = m.instance('itlb', Sv32Tlb);
  const dtlb = m.instance('dtlb', Sv32Tlb);
  const c_decoder = m.instance('c_decoder', CompressedDecoder);
  const decoder = m.instance('decoder', Decoder);
  const imm_gen = m.instance('imm_gen', ImmGen);
  const alu = m.instance('alu', ALU);
  const branch_cond = m.instance('branch_cond', BranchCond);

  const is_fp_load = m.node(
    'is_fp_load',
    opcode
      .eq(m.lit(7, 7))
      .and(
        funct3
          .eq(m.lit(2, 3))
          .or(funct3.eq(m.lit(3, 3)))
          .asUInt()
      )
      .asUInt()
  );
  const is_fp_store = m.node(
    'is_fp_store',
    opcode
      .eq(m.lit(0x27, 7))
      .and(
        funct3
          .eq(m.lit(2, 3))
          .or(funct3.eq(m.lit(3, 3)))
          .asUInt()
      )
      .asUInt()
  );
  const is_fmv_x_w = m.node(
    'is_fmv_x_w',
    opcode
      .eq(m.lit(0x53, 7))
      .and(funct7.eq(m.lit(0x70, 7)))
      .asUInt()
      .and(funct3.eq(m.lit(0, 3)))
      .asUInt()
      .and(rs2.eq(m.lit(0, 5)))
      .asUInt()
  );
  const is_fmv_w_x = m.node(
    'is_fmv_w_x',
    opcode
      .eq(m.lit(0x53, 7))
      .and(funct7.eq(m.lit(0x78, 7)))
      .asUInt()
      .and(funct3.eq(m.lit(0, 3)))
      .asUInt()
      .and(rs2.eq(m.lit(0, 5)))
      .asUInt()
  );
  const is_fsgnj_s = m.node(
    'is_fsgnj_s',
    opcode
      .eq(m.lit(0x53, 7))
      .and(funct7.eq(m.lit(0x10, 7)))
      .asUInt()
  );
  const is_fsgnj_d = m.node(
    'is_fsgnj_d',
    opcode
      .eq(m.lit(0x53, 7))
      .and(funct7.eq(m.lit(0x11, 7)))
      .asUInt()
  );
  const is_fminmax_s = m.node(
    'is_fminmax_s',
    opcode
      .eq(m.lit(0x53, 7))
      .and(funct7.eq(m.lit(0x14, 7)))
      .asUInt()
  );
  const is_fminmax_d = m.node(
    'is_fminmax_d',
    opcode
      .eq(m.lit(0x53, 7))
      .and(funct7.eq(m.lit(0x15, 7)))
      .asUInt()
  );
  const is_fcmp_s = m.node(
    'is_fcmp_s',
    opcode
      .eq(m.lit(0x53, 7))
      .and(funct7.eq(m.lit(0x50, 7)))
      .asUInt()
  );
  const is_fcmp_d = m.node(
    'is_fcmp_d',
    opcode
      .eq(m.lit(0x53, 7))
      .and(funct7.eq(m.lit(0x51, 7)))
      .asUInt()
  );
  const is_fadd_d = m.node(
    'is_fadd_d',
    opcode
      .eq(m.lit(0x53, 7))
      .and(funct7.eq(m.lit(1, 7)))
      .asUInt()
  );
  const is_fsub_d = m.node(
    'is_fsub_d',
    opcode
      .eq(m.lit(0x53, 7))
      .and(funct7.eq(m.lit(5, 7)))
      .asUInt()
  );
  const is_fmul_d = m.node(
    'is_fmul_d',
    opcode
      .eq(m.lit(0x53, 7))
      .and(funct7.eq(m.lit(9, 7)))
      .asUInt()
  );
  const is_fdiv_d = m.node(
    'is_fdiv_d',
    opcode
      .eq(m.lit(0x53, 7))
      .and(funct7.eq(m.lit(0xd, 7)))
      .asUInt()
  );
  const is_fsqrt_d = m.node(
    'is_fsqrt_d',
    opcode
      .eq(m.lit(0x53, 7))
      .and(funct7.eq(m.lit(0x2d, 7)))
      .asUInt()
      .and(rs2.eq(m.lit(0, 5)))
      .asUInt()
  );
  const is_fmadd_d = m.node(
    'is_fmadd_d',
    opcode
      .eq(m.lit(0x43, 7))
      .and(inst_exec.bits(26, 25).eq(m.lit(1, 2)))
      .asUInt()
  );
  const is_fmsub_d = m.node(
    'is_fmsub_d',
    opcode
      .eq(m.lit(0x47, 7))
      .and(inst_exec.bits(26, 25).eq(m.lit(1, 2)))
      .asUInt()
  );
  const is_fnmsub_d = m.node(
    'is_fnmsub_d',
    opcode
      .eq(m.lit(0x4b, 7))
      .and(inst_exec.bits(26, 25).eq(m.lit(1, 2)))
      .asUInt()
  );
  const is_fnmadd_d = m.node(
    'is_fnmadd_d',
    opcode
      .eq(m.lit(0x4f, 7))
      .and(inst_exec.bits(26, 25).eq(m.lit(1, 2)))
      .asUInt()
  );
  const is_d_arith_match = is_fadd_d
    .or(is_fsub_d)
    .asUInt()
    .or(is_fmul_d)
    .asUInt()
    .or(is_fdiv_d)
    .asUInt()
    .or(is_fsqrt_d)
    .asUInt()
    .or(is_fmadd_d)
    .asUInt()
    .or(is_fmsub_d);
  const is_d_arith = m.node(
    'is_d_arith',
    is_d_arith_match.asUInt().or(is_fnmsub_d).asUInt().or(is_fnmadd_d).asUInt()
  );
  const is_fclass_s = m.node(
    'is_fclass_s',
    opcode
      .eq(m.lit(0x53, 7))
      .and(funct7.eq(m.lit(0x70, 7)))
      .asUInt()
      .and(funct3.eq(m.lit(1, 3)))
      .asUInt()
      .and(rs2.eq(m.lit(0, 5)))
      .asUInt()
  );
  const is_fclass_d = m.node(
    'is_fclass_d',
    opcode
      .eq(m.lit(0x53, 7))
      .and(funct7.eq(m.lit(0x71, 7)))
      .asUInt()
      .and(funct3.eq(m.lit(1, 3)))
      .asUInt()
      .and(rs2.eq(m.lit(0, 5)))
      .asUInt()
  );
  const is_fcvt_w_s = m.node(
    'is_fcvt_w_s',
    opcode
      .eq(m.lit(0x53, 7))
      .and(funct7.eq(m.lit(0x60, 7)))
      .asUInt()
      .and(rs2.eq(m.lit(0, 5)))
      .asUInt()
  );
  const is_fcvt_wu_s = m.node(
    'is_fcvt_wu_s',
    opcode
      .eq(m.lit(0x53, 7))
      .and(funct7.eq(m.lit(0x60, 7)))
      .asUInt()
      .and(rs2.eq(m.lit(1, 5)))
      .asUInt()
  );
  const is_fcvt_w_d = m.node(
    'is_fcvt_w_d',
    opcode
      .eq(m.lit(0x53, 7))
      .and(funct7.eq(m.lit(0x61, 7)))
      .asUInt()
      .and(rs2.eq(m.lit(0, 5)))
      .asUInt()
  );
  const is_fcvt_wu_d = m.node(
    'is_fcvt_wu_d',
    opcode
      .eq(m.lit(0x53, 7))
      .and(funct7.eq(m.lit(0x61, 7)))
      .asUInt()
      .and(rs2.eq(m.lit(1, 5)))
      .asUInt()
  );
  const is_fcvt_s_w = m.node(
    'is_fcvt_s_w',
    opcode
      .eq(m.lit(0x53, 7))
      .and(funct7.eq(m.lit(0x68, 7)))
      .asUInt()
      .and(rs2.eq(m.lit(0, 5)))
      .asUInt()
  );
  const is_fcvt_s_wu = m.node(
    'is_fcvt_s_wu',
    opcode
      .eq(m.lit(0x53, 7))
      .and(funct7.eq(m.lit(0x68, 7)))
      .asUInt()
      .and(rs2.eq(m.lit(1, 5)))
      .asUInt()
  );
  const is_fcvt_s_d = m.node(
    'is_fcvt_s_d',
    opcode
      .eq(m.lit(0x53, 7))
      .and(funct7.eq(m.lit(0x20, 7)))
      .asUInt()
      .and(rs2.eq(m.lit(1, 5)))
      .asUInt()
  );
  const is_fcvt_d_s = m.node(
    'is_fcvt_d_s',
    opcode
      .eq(m.lit(0x53, 7))
      .and(funct7.eq(m.lit(0x21, 7)))
      .asUInt()
      .and(rs2.eq(m.lit(0, 5)))
      .asUInt()
  );
  const is_fcvt_d_w = m.node(
    'is_fcvt_d_w',
    opcode
      .eq(m.lit(0x53, 7))
      .and(funct7.eq(m.lit(0x69, 7)))
      .asUInt()
      .and(rs2.eq(m.lit(0, 5)))
      .asUInt()
  );
  const is_fcvt_d_wu = m.node(
    'is_fcvt_d_wu',
    opcode
      .eq(m.lit(0x53, 7))
      .and(funct7.eq(m.lit(0x69, 7)))
      .asUInt()
      .and(rs2.eq(m.lit(1, 5)))
      .asUInt()
  );
  const is_fp_int_write_match = is_fmv_x_w
    .or(is_fcmp_s)
    .asUInt()
    .or(is_fcmp_d)
    .asUInt()
    .or(is_fclass_s)
    .asUInt()
    .or(is_fclass_d)
    .asUInt()
    .or(is_fcvt_w_s)
    .asUInt()
    .or(is_fcvt_wu_s);
  const is_fp_int_write = m.node(
    'is_fp_int_write',
    is_fp_int_write_match.asUInt().or(is_fcvt_w_d).asUInt().or(is_fcvt_wu_d).asUInt()
  );
  const is_fp_reg_write_op_match = is_fp_load
    .or(is_fmv_w_x)
    .asUInt()
    .or(is_fsgnj_s)
    .asUInt()
    .or(is_fsgnj_d)
    .asUInt()
    .or(is_fminmax_s)
    .asUInt()
    .or(is_fminmax_d)
    .asUInt()
    .or(is_fcvt_s_w);
  const is_fp_reg_write_op = m.node(
    'is_fp_reg_write_op',
    is_fp_reg_write_op_match.asUInt().or(is_fcvt_s_wu).asUInt().or(is_fcvt_s_d).asUInt().or(is_d_arith).asUInt()
  );
  const is_fp_reg_write64_op_asUInt = is_fcvt_d_s
    .or(is_fcvt_d_w)
    .asUInt()
    .or(is_fcvt_d_wu)
    .asUInt()
    .or(is_fsgnj_d)
    .asUInt()
    .or(is_fminmax_d)
    .asUInt()
    .or(is_d_arith)
    .asUInt();
  const is_fp_reg_write64_op = m.node('is_fp_reg_write64_op', is_fp_reg_write64_op_asUInt);
  const fp_rs1_is_zero = m.node(
    'fp_rs1_is_zero',
    fp_rs1_data
      .bits(30, 23)
      .eq(m.lit(0, 8))
      .and(fp_rs1_data.bits(22, 0).eq(m.lit(0, 23)))
      .asUInt()
  );
  const fp_rs2_is_zero = m.node(
    'fp_rs2_is_zero',
    fp_rs2_data
      .bits(30, 23)
      .eq(m.lit(0, 8))
      .and(fp_rs2_data.bits(22, 0).eq(m.lit(0, 23)))
      .asUInt()
  );
  const fp_both_zero = m.node('fp_both_zero', fp_rs1_is_zero.and(fp_rs2_is_zero).asUInt());
  const fp_rs1_is_nan = m.node(
    'fp_rs1_is_nan',
    fp_rs1_data
      .bits(30, 23)
      .eq(m.lit(0xff, 8))
      .and(fp_rs1_data.bits(22, 0).neq(m.lit(0, 23)))
      .asUInt()
  );
  const fp_rs2_is_nan = m.node(
    'fp_rs2_is_nan',
    fp_rs2_data
      .bits(30, 23)
      .eq(m.lit(0xff, 8))
      .and(fp_rs2_data.bits(22, 0).neq(m.lit(0, 23)))
      .asUInt()
  );
  const fp_any_nan = m.node('fp_any_nan', fp_rs1_is_nan.or(fp_rs2_is_nan).asUInt());
  const fp_both_nan = m.node('fp_both_nan', fp_rs1_is_nan.and(fp_rs2_is_nan).asUInt());
  const fp_ordered_lt_choice = fp_rs1_data
    .bits(31)
    .neq(fp_rs2_data.bits(31))
    .mux(
      fp_rs1_data.bits(31),
      fp_rs1_data.bits(31).eq(m.lit(0, 1)).mux(fp_rs1_data.lt(fp_rs2_data), fp_rs1_data.gt(fp_rs2_data))
    );
  const fp_ordered_lt = m.node('fp_ordered_lt', fp_both_zero.mux(m.lit(0, 1), fp_ordered_lt_choice));
  const fp_ordered_eq = m.node('fp_ordered_eq', fp_rs1_data.eq(fp_rs2_data).or(fp_both_zero).asUInt());
  const fp_lt = m.node('fp_lt', fp_any_nan.mux(m.lit(0, 1), fp_ordered_lt));
  const fp_eq = m.node('fp_eq', fp_any_nan.mux(m.lit(0, 1), fp_ordered_eq));
  const fp_le = m.node('fp_le', fp_lt.or(fp_eq));
  const fsgnj_sign_choice = funct3
    .eq(m.lit(1, 1))
    .mux(
      fp_rs2_data.bits(31).not().asUInt(),
      funct3.eq(m.lit(2, 2)).mux(fp_rs1_data.bits(31).xor(fp_rs2_data.bits(31)).asUInt(), fp_rs2_data.bits(31))
    );
  const fsgnj_sign = m.node('fsgnj_sign', funct3.eq(m.lit(0, 1)).mux(fp_rs2_data.bits(31), fsgnj_sign_choice));
  const fsgnj_result = m.node('fsgnj_result', fsgnj_sign.asUInt().cat(fp_rs1_data.bits(30, 0)));
  const fp_canonical_nan = m.node('fp_canonical_nan', m.lit(0x7fc00000, 32));
  const fp_min_zero = m.node(
    'fp_min_zero',
    fp_rs1_data.bits(31).or(fp_rs2_data.bits(31)).asUInt().mux(m.lit(0x80000000, 32), m.lit(0, 32))
  );
  const fp_max_zero = m.node(
    'fp_max_zero',
    fp_rs1_data.bits(31).and(fp_rs2_data.bits(31)).asUInt().mux(m.lit(0x80000000, 32), m.lit(0, 32))
  );
  const fp_min_result_choice = fp_both_nan.mux(
    fp_canonical_nan,
    fp_rs1_is_nan.mux(
      fp_rs2_data,
      fp_rs2_is_nan.mux(fp_rs1_data, fp_both_zero.mux(fp_min_zero, fp_lt.mux(fp_rs1_data, fp_rs2_data)))
    )
  );
  const fp_min_result = m.node('fp_min_result', fp_min_result_choice);
  const fp_max_result_choice = fp_both_nan.mux(
    fp_canonical_nan,
    fp_rs1_is_nan.mux(
      fp_rs2_data,
      fp_rs2_is_nan.mux(fp_rs1_data, fp_both_zero.mux(fp_max_zero, fp_lt.mux(fp_rs2_data, fp_rs1_data)))
    )
  );
  const fp_max_result = m.node('fp_max_result', fp_max_result_choice);
  const fp_minmax_result = m.node('fp_minmax_result', funct3.eq(m.lit(0, 3)).mux(fp_min_result, fp_max_result));
  const fp_is_inf = m.node(
    'fp_is_inf',
    fp_rs1_data
      .bits(30, 23)
      .eq(m.lit(0xff, 8))
      .and(fp_rs1_data.bits(22, 0).eq(m.lit(0, 23)))
      .asUInt()
  );
  const fp_is_subnormal = m.node(
    'fp_is_subnormal',
    fp_rs1_data
      .bits(30, 23)
      .eq(m.lit(0, 8))
      .and(fp_rs1_data.bits(22, 0).neq(m.lit(0, 23)))
      .asUInt()
  );
  const fp_is_normal = m.node(
    'fp_is_normal',
    fp_rs1_data
      .bits(30, 23)
      .neq(m.lit(0, 8))
      .and(fp_rs1_data.bits(30, 23).neq(m.lit(0xff, 8)))
      .asUInt()
  );
  const fp_is_snan = m.node(
    'fp_is_snan',
    fp_rs1_is_nan.and(fp_rs1_data.bits(22, 0).bits(22).eq(m.lit(0, 1))).asUInt()
  );
  const fp_is_qnan = m.node(
    'fp_is_qnan',
    fp_rs1_is_nan.and(fp_rs1_data.bits(22, 0).bits(22).eq(m.lit(1, 1))).asUInt()
  );
  const fp_class_result_choice = fp_is_inf
    .and(fp_rs1_data.bits(31).not().asUInt())
    .asUInt()
    .mux(m.lit(0x80, 32), fp_is_snan.mux(m.lit(0x100, 32), fp_is_qnan.mux(m.lit(0x200, 32), m.lit(0, 32))));
  const fp_class_result_choice_2 = fp_is_subnormal
    .and(fp_rs1_data.bits(31).not().asUInt())
    .asUInt()
    .mux(
      m.lit(0x20, 32),
      fp_is_normal
        .and(fp_rs1_data.bits(31).not().asUInt())
        .asUInt()
        .mux(m.lit(0x40, 32), fp_class_result_choice)
    );
  const fp_class_result_choice_3 = fp_rs1_is_zero
    .and(fp_rs1_data.bits(31))
    .asUInt()
    .mux(
      m.lit(8, 32),
      fp_rs1_is_zero
        .and(fp_rs1_data.bits(31).not().asUInt())
        .asUInt()
        .mux(m.lit(0x10, 32), fp_class_result_choice_2)
    );
  const fp_class_result_choice_4 = fp_is_normal
    .and(fp_rs1_data.bits(31))
    .asUInt()
    .mux(
      m.lit(2, 32),
      fp_is_subnormal.and(fp_rs1_data.bits(31)).asUInt().mux(m.lit(4, 32), fp_class_result_choice_3)
    );
  const fp_class_result = m.node(
    'fp_class_result',
    fp_is_inf.and(fp_rs1_data.bits(31)).asUInt().mux(m.lit(1, 32), fp_class_result_choice_4)
  );
  const fp_cmp_result_choice = funct3
    .eq(m.lit(2, 2))
    .mux(
      m.lit(0, 31).cat(fp_eq),
      funct3
        .eq(m.lit(1, 1))
        .mux(m.lit(0, 31).cat(fp_lt), funct3.eq(m.lit(0, 1)).mux(m.lit(0, 31).cat(fp_le), m.lit(0, 32)))
    );
  const fp_cmp_result = m.node('fp_cmp_result', fp_cmp_result_choice);
  const fp64_rs1_is_zero = m.node(
    'fp64_rs1_is_zero',
    fp_rs1_data64
      .bits(62, 52)
      .eq(m.lit(0, 11))
      .and(fp_rs1_data64.bits(51, 0).eq(m.lit(0, 52)))
      .asUInt()
  );
  const fp64_rs1_is_inf = m.node(
    'fp64_rs1_is_inf',
    fp_rs1_data64
      .bits(62, 52)
      .eq(m.lit(0x7ff, 11))
      .and(fp_rs1_data64.bits(51, 0).eq(m.lit(0, 52)))
      .asUInt()
  );
  const fp64_rs1_is_nan = m.node(
    'fp64_rs1_is_nan',
    fp_rs1_data64
      .bits(62, 52)
      .eq(m.lit(0x7ff, 11))
      .and(fp_rs1_data64.bits(51, 0).neq(m.lit(0, 52)))
      .asUInt()
  );
  const fp64_rs1_is_subnormal = m.node(
    'fp64_rs1_is_subnormal',
    fp_rs1_data64
      .bits(62, 52)
      .eq(m.lit(0, 11))
      .and(fp_rs1_data64.bits(51, 0).neq(m.lit(0, 52)))
      .asUInt()
  );
  const fp64_rs1_is_normal = m.node(
    'fp64_rs1_is_normal',
    fp_rs1_data64
      .bits(62, 52)
      .neq(m.lit(0, 11))
      .and(fp_rs1_data64.bits(62, 52).neq(m.lit(0x7ff, 11)))
      .asUInt()
  );
  const fp64_rs1_is_snan = m.node(
    'fp64_rs1_is_snan',
    fp64_rs1_is_nan.and(fp_rs1_data64.bits(51, 0).bits(51).eq(m.lit(0, 1))).asUInt()
  );
  const fp64_rs1_is_qnan = m.node(
    'fp64_rs1_is_qnan',
    fp64_rs1_is_nan.and(fp_rs1_data64.bits(51, 0).bits(51).eq(m.lit(1, 1))).asUInt()
  );
  const fp64_rs2_is_zero = m.node(
    'fp64_rs2_is_zero',
    fp_rs2_data64
      .bits(62, 52)
      .eq(m.lit(0, 11))
      .and(fp_rs2_data64.bits(51, 0).eq(m.lit(0, 52)))
      .asUInt()
  );
  const fp64_rs2_is_nan = m.node(
    'fp64_rs2_is_nan',
    fp_rs2_data64
      .bits(62, 52)
      .eq(m.lit(0x7ff, 11))
      .and(fp_rs2_data64.bits(51, 0).neq(m.lit(0, 52)))
      .asUInt()
  );
  const fp64_rs3_is_nan = m.node(
    'fp64_rs3_is_nan',
    fp_rs3_data64
      .bits(62, 52)
      .eq(m.lit(0x7ff, 11))
      .and(fp_rs3_data64.bits(51, 0).neq(m.lit(0, 52)))
      .asUInt()
  );
  const fp64_both_zero = m.node('fp64_both_zero', fp64_rs1_is_zero.and(fp64_rs2_is_zero).asUInt());
  const fp64_any_nan = m.node('fp64_any_nan', fp64_rs1_is_nan.or(fp64_rs2_is_nan).asUInt());
  const fp64_both_nan = m.node('fp64_both_nan', fp64_rs1_is_nan.and(fp64_rs2_is_nan).asUInt());
  const fp64_ordered_lt_choice = fp_rs1_data64
    .bits(63)
    .neq(fp_rs2_data64.bits(63))
    .mux(
      fp_rs1_data64.bits(63),
      fp_rs1_data64
        .bits(63)
        .eq(m.lit(0, 1))
        .mux(fp_rs1_data64.lt(fp_rs2_data64), fp_rs1_data64.gt(fp_rs2_data64))
    );
  const fp64_ordered_lt = m.node('fp64_ordered_lt', fp64_both_zero.mux(m.lit(0, 1), fp64_ordered_lt_choice));
  const fp64_ordered_eq = m.node(
    'fp64_ordered_eq',
    fp_rs1_data64.eq(fp_rs2_data64).or(fp64_both_zero).asUInt()
  );
  const fp64_lt = m.node('fp64_lt', fp64_any_nan.mux(m.lit(0, 1), fp64_ordered_lt));
  const fp64_eq = m.node('fp64_eq', fp64_any_nan.mux(m.lit(0, 1), fp64_ordered_eq));
  const fp64_le = m.node('fp64_le', fp64_lt.or(fp64_eq));
  const fsgnj_d_sign_choice = funct3
    .eq(m.lit(1, 1))
    .mux(
      fp_rs2_data64.bits(63).not().asUInt(),
      funct3
        .eq(m.lit(2, 2))
        .mux(fp_rs1_data64.bits(63).xor(fp_rs2_data64.bits(63)).asUInt(), fp_rs2_data64.bits(63))
    );
  const fsgnj_d_sign = m.node(
    'fsgnj_d_sign',
    funct3.eq(m.lit(0, 1)).mux(fp_rs2_data64.bits(63), fsgnj_d_sign_choice)
  );
  const fsgnj_d_result64 = m.node('fsgnj_d_result64', fsgnj_d_sign.asUInt().cat(fp_rs1_data64.bits(62, 0)));
  const fp64_canonical_nan = m.node('fp64_canonical_nan', m.lit(0x7ff8000000000000n, 64));
  const fp64_min_zero = m.node(
    'fp64_min_zero',
    fp_rs1_data64
      .bits(63)
      .or(fp_rs2_data64.bits(63))
      .asUInt()
      .mux(m.lit(1, 1).cat(m.lit(0, 63)), m.lit(0, 64))
  );
  const fp64_max_zero = m.node(
    'fp64_max_zero',
    fp_rs1_data64
      .bits(63)
      .and(fp_rs2_data64.bits(63))
      .asUInt()
      .mux(m.lit(1, 1).cat(m.lit(0, 63)), m.lit(0, 64))
  );
  const fp64_min_result_choice = fp64_rs1_is_nan.mux(
    fp_rs2_data64,
    fp64_rs2_is_nan.mux(
      fp_rs1_data64,
      fp64_both_zero.mux(fp64_min_zero, fp64_lt.mux(fp_rs1_data64, fp_rs2_data64))
    )
  );
  const fp64_min_result = m.node(
    'fp64_min_result',
    fp64_both_nan.mux(fp64_canonical_nan, fp64_min_result_choice)
  );
  const fp64_max_result_choice = fp64_rs1_is_nan.mux(
    fp_rs2_data64,
    fp64_rs2_is_nan.mux(
      fp_rs1_data64,
      fp64_both_zero.mux(fp64_max_zero, fp64_lt.mux(fp_rs2_data64, fp_rs1_data64))
    )
  );
  const fp64_max_result = m.node(
    'fp64_max_result',
    fp64_both_nan.mux(fp64_canonical_nan, fp64_max_result_choice)
  );
  const fp64_minmax_result = m.node(
    'fp64_minmax_result',
    funct3.eq(m.lit(0, 3)).mux(fp64_min_result, fp64_max_result)
  );
  const fp_cmp_d_result_choice = funct3
    .eq(m.lit(2, 2))
    .mux(
      m.lit(0, 31).cat(fp64_eq),
      funct3
        .eq(m.lit(1, 1))
        .mux(m.lit(0, 31).cat(fp64_lt), funct3.eq(m.lit(0, 1)).mux(m.lit(0, 31).cat(fp64_le), m.lit(0, 32)))
    );
  const fp_cmp_d_result = m.node('fp_cmp_d_result', fp_cmp_d_result_choice);
  const fp_exp_ge_127 = m.node('fp_exp_ge_127', fp_rs1_data.bits(30, 23).geq(m.lit(0x7f, 8)));
  const fp_exp_gt_157 = m.node('fp_exp_gt_157', fp_rs1_data.bits(30, 23).gt(m.lit(0x9d, 8)));
  const fp_exp_ge_150 = m.node('fp_exp_ge_150', fp_rs1_data.bits(30, 23).geq(m.lit(0x96, 8)));
  const fp_shift_left_amt = m.node('fp_shift_left_amt', fp_rs1_data.bits(30, 23).subWrap(m.lit(0x96, 8)));
  const fp_shift_right_amt = m.node('fp_shift_right_amt', m.lit(0x96, 8).subWrap(fp_rs1_data.bits(30, 23)));
  const fp_mantissa = m.node('fp_mantissa', m.lit(1, 1).cat(fp_rs1_data.bits(22, 0)));
  const fp_abs_int_from_float = m.node(
    'fp_abs_int_from_float',
    fp_exp_ge_150.mux(
      m.lit(0, 8).cat(fp_mantissa).shlWrap(fp_shift_left_amt),
      m.lit(0, 8).cat(fp_mantissa).shr(fp_shift_right_amt)
    )
  );
  const fp_signed_int_from_float = m.node(
    'fp_signed_int_from_float',
    fp_rs1_data
      .bits(31)
      .mux(fp_abs_int_from_float.not().add(m.lit(1, 32)), fp_abs_int_from_float)
      .bits(31, 0)
  );
  const fcvt_w_s_result_choice = fp_rs1_is_nan
    .or(fp_exp_gt_157)
    .asUInt()
    .mux(m.lit(0x80000000, 32), fp_exp_ge_127.not().asUInt().mux(m.lit(0, 32), fp_signed_int_from_float));
  const fcvt_w_s_result = m.node('fcvt_w_s_result', fcvt_w_s_result_choice);
  const fcvt_wu_s_result_choice = fp_rs1_is_nan
    .or(fp_exp_gt_157)
    .asUInt()
    .or(fp_rs1_data.bits(31))
    .asUInt()
    .mux(m.lit(0xffffffff, 32), fp_exp_ge_127.not().asUInt().mux(m.lit(0, 32), fp_abs_int_from_float));
  const fcvt_wu_s_result = m.node('fcvt_wu_s_result', fcvt_wu_s_result_choice);
  const fcvt_sw_sign = m.node('fcvt_sw_sign', is_fcvt_s_w.mux(rs1_data.bits(31), m.lit(0, 1)));
  const fcvt_sw_abs = m.node(
    'fcvt_sw_abs',
    is_fcvt_s_w
      .and(rs1_data.bits(31))
      .asUInt()
      .mux(rs1_data.not().add(m.lit(1, 32)), rs1_data)
      .bits(31, 0)
  );
  const fcvt_sw_msb_seed = m.node('fcvt_sw_msb_seed', m.lit(0, 6));
  const fcvt_sw_msb_stage_0 = m.node(
    'fcvt_sw_msb_stage_0',
    fcvt_sw_abs.bits(0).mux(m.lit(0, 6), fcvt_sw_msb_seed)
  );
  const fcvt_sw_msb_stage_1 = m.node(
    'fcvt_sw_msb_stage_1',
    fcvt_sw_abs.bits(1).mux(m.lit(1, 6), fcvt_sw_msb_stage_0)
  );
  const fcvt_sw_msb_stage_2 = m.node(
    'fcvt_sw_msb_stage_2',
    fcvt_sw_abs.bits(2).mux(m.lit(2, 6), fcvt_sw_msb_stage_1)
  );
  const fcvt_sw_msb_stage_3 = m.node(
    'fcvt_sw_msb_stage_3',
    fcvt_sw_abs.bits(3).mux(m.lit(3, 6), fcvt_sw_msb_stage_2)
  );
  const fcvt_sw_msb_stage_4 = m.node(
    'fcvt_sw_msb_stage_4',
    fcvt_sw_abs.bits(4).mux(m.lit(4, 6), fcvt_sw_msb_stage_3)
  );
  const fcvt_sw_msb_stage_5 = m.node(
    'fcvt_sw_msb_stage_5',
    fcvt_sw_abs.bits(5).mux(m.lit(5, 6), fcvt_sw_msb_stage_4)
  );
  const fcvt_sw_msb_stage_6 = m.node(
    'fcvt_sw_msb_stage_6',
    fcvt_sw_abs.bits(6).mux(m.lit(6, 6), fcvt_sw_msb_stage_5)
  );
  const fcvt_sw_msb_stage_7 = m.node(
    'fcvt_sw_msb_stage_7',
    fcvt_sw_abs.bits(7).mux(m.lit(7, 6), fcvt_sw_msb_stage_6)
  );
  const fcvt_sw_msb_stage_8 = m.node(
    'fcvt_sw_msb_stage_8',
    fcvt_sw_abs.bits(8).mux(m.lit(8, 6), fcvt_sw_msb_stage_7)
  );
  const fcvt_sw_msb_stage_9 = m.node(
    'fcvt_sw_msb_stage_9',
    fcvt_sw_abs.bits(9).mux(m.lit(9, 6), fcvt_sw_msb_stage_8)
  );
  const fcvt_sw_msb_stage_10 = m.node(
    'fcvt_sw_msb_stage_10',
    fcvt_sw_abs.bits(10).mux(m.lit(0xa, 6), fcvt_sw_msb_stage_9)
  );
  const fcvt_sw_msb_stage_11 = m.node(
    'fcvt_sw_msb_stage_11',
    fcvt_sw_abs.bits(11).mux(m.lit(0xb, 6), fcvt_sw_msb_stage_10)
  );
  const fcvt_sw_msb_stage_12 = m.node(
    'fcvt_sw_msb_stage_12',
    fcvt_sw_abs.bits(12).mux(m.lit(0xc, 6), fcvt_sw_msb_stage_11)
  );
  const fcvt_sw_msb_stage_13 = m.node(
    'fcvt_sw_msb_stage_13',
    fcvt_sw_abs.bits(13).mux(m.lit(0xd, 6), fcvt_sw_msb_stage_12)
  );
  const fcvt_sw_msb_stage_14 = m.node(
    'fcvt_sw_msb_stage_14',
    fcvt_sw_abs.bits(14).mux(m.lit(0xe, 6), fcvt_sw_msb_stage_13)
  );
  const fcvt_sw_msb_stage_15 = m.node(
    'fcvt_sw_msb_stage_15',
    fcvt_sw_abs.bits(15).mux(m.lit(0xf, 6), fcvt_sw_msb_stage_14)
  );
  const fcvt_sw_msb_stage_16 = m.node(
    'fcvt_sw_msb_stage_16',
    fcvt_sw_abs.bits(16).mux(m.lit(0x10, 6), fcvt_sw_msb_stage_15)
  );
  const fcvt_sw_msb_stage_17 = m.node(
    'fcvt_sw_msb_stage_17',
    fcvt_sw_abs.bits(17).mux(m.lit(0x11, 6), fcvt_sw_msb_stage_16)
  );
  const fcvt_sw_msb_stage_18 = m.node(
    'fcvt_sw_msb_stage_18',
    fcvt_sw_abs.bits(18).mux(m.lit(0x12, 6), fcvt_sw_msb_stage_17)
  );
  const fcvt_sw_msb_stage_19 = m.node(
    'fcvt_sw_msb_stage_19',
    fcvt_sw_abs.bits(19).mux(m.lit(0x13, 6), fcvt_sw_msb_stage_18)
  );
  const fcvt_sw_msb_stage_20 = m.node(
    'fcvt_sw_msb_stage_20',
    fcvt_sw_abs.bits(20).mux(m.lit(0x14, 6), fcvt_sw_msb_stage_19)
  );
  const fcvt_sw_msb_stage_21 = m.node(
    'fcvt_sw_msb_stage_21',
    fcvt_sw_abs.bits(21).mux(m.lit(0x15, 6), fcvt_sw_msb_stage_20)
  );
  const fcvt_sw_msb_stage_22 = m.node(
    'fcvt_sw_msb_stage_22',
    fcvt_sw_abs.bits(22).mux(m.lit(0x16, 6), fcvt_sw_msb_stage_21)
  );
  const fcvt_sw_msb_stage_23 = m.node(
    'fcvt_sw_msb_stage_23',
    fcvt_sw_abs.bits(23).mux(m.lit(0x17, 6), fcvt_sw_msb_stage_22)
  );
  const fcvt_sw_msb_stage_24 = m.node(
    'fcvt_sw_msb_stage_24',
    fcvt_sw_abs.bits(24).mux(m.lit(0x18, 6), fcvt_sw_msb_stage_23)
  );
  const fcvt_sw_msb_stage_25 = m.node(
    'fcvt_sw_msb_stage_25',
    fcvt_sw_abs.bits(25).mux(m.lit(0x19, 6), fcvt_sw_msb_stage_24)
  );
  const fcvt_sw_msb_stage_26 = m.node(
    'fcvt_sw_msb_stage_26',
    fcvt_sw_abs.bits(26).mux(m.lit(0x1a, 6), fcvt_sw_msb_stage_25)
  );
  const fcvt_sw_msb_stage_27 = m.node(
    'fcvt_sw_msb_stage_27',
    fcvt_sw_abs.bits(27).mux(m.lit(0x1b, 6), fcvt_sw_msb_stage_26)
  );
  const fcvt_sw_msb_stage_28 = m.node(
    'fcvt_sw_msb_stage_28',
    fcvt_sw_abs.bits(28).mux(m.lit(0x1c, 6), fcvt_sw_msb_stage_27)
  );
  const fcvt_sw_msb_stage_29 = m.node(
    'fcvt_sw_msb_stage_29',
    fcvt_sw_abs.bits(29).mux(m.lit(0x1d, 6), fcvt_sw_msb_stage_28)
  );
  const fcvt_sw_msb_stage_30 = m.node(
    'fcvt_sw_msb_stage_30',
    fcvt_sw_abs.bits(30).mux(m.lit(0x1e, 6), fcvt_sw_msb_stage_29)
  );
  const fcvt_sw_msb_stage_31 = m.node(
    'fcvt_sw_msb_stage_31',
    fcvt_sw_abs.bits(31).mux(m.lit(0x1f, 6), fcvt_sw_msb_stage_30)
  );
  const fcvt_sw_msb = m.node('fcvt_sw_msb', fcvt_sw_msb_stage_31);
  const fcvt_sw_nonzero = m.node('fcvt_sw_nonzero', fcvt_sw_abs.neq(m.lit(0, 32)));
  const fcvt_sw_shift_left_amt = m.node('fcvt_sw_shift_left_amt', m.lit(0x17, 6).subWrap(fcvt_sw_msb));
  const fcvt_sw_shift_right_amt = m.node('fcvt_sw_shift_right_amt', fcvt_sw_msb.subWrap(m.lit(0x17, 6)));
  const fcvt_sw_norm = m.node(
    'fcvt_sw_norm',
    fcvt_sw_msb
      .gt(m.lit(0x17, 6))
      .mux(fcvt_sw_abs.shr(fcvt_sw_shift_right_amt), fcvt_sw_abs.shlWrap(fcvt_sw_shift_left_amt))
  );
  const fcvt_sw_exp = m.node('fcvt_sw_exp', m.lit(0, 2).cat(fcvt_sw_msb).add(m.lit(0x7f, 8)).bits(7, 0));
  const fcvt_s_w_result = m.node(
    'fcvt_s_w_result',
    fcvt_sw_nonzero.mux(fcvt_sw_sign.cat(fcvt_sw_exp).cat(fcvt_sw_norm.bits(22, 0)), m.lit(0, 32))
  );
  const fp64_class_result_choice = fp64_rs1_is_inf
    .and(fp_rs1_data64.bits(63).not().asUInt())
    .asUInt()
    .mux(
      m.lit(0x80, 32),
      fp64_rs1_is_snan.mux(m.lit(0x100, 32), fp64_rs1_is_qnan.mux(m.lit(0x200, 32), m.lit(0, 32)))
    );
  const fp64_class_result_choice_2 = fp64_rs1_is_subnormal
    .and(fp_rs1_data64.bits(63).not().asUInt())
    .asUInt()
    .mux(
      m.lit(0x20, 32),
      fp64_rs1_is_normal
        .and(fp_rs1_data64.bits(63).not().asUInt())
        .asUInt()
        .mux(m.lit(0x40, 32), fp64_class_result_choice)
    );
  const fp64_class_result_choice_3 = fp64_rs1_is_zero
    .and(fp_rs1_data64.bits(63))
    .asUInt()
    .mux(
      m.lit(8, 32),
      fp64_rs1_is_zero
        .and(fp_rs1_data64.bits(63).not().asUInt())
        .asUInt()
        .mux(m.lit(0x10, 32), fp64_class_result_choice_2)
    );
  const fp64_class_result_choice_4 = fp64_rs1_is_normal
    .and(fp_rs1_data64.bits(63))
    .asUInt()
    .mux(
      m.lit(2, 32),
      fp64_rs1_is_subnormal.and(fp_rs1_data64.bits(63)).asUInt().mux(m.lit(4, 32), fp64_class_result_choice_3)
    );
  const fp64_class_result = m.node(
    'fp64_class_result',
    fp64_rs1_is_inf.and(fp_rs1_data64.bits(63)).asUInt().mux(m.lit(1, 32), fp64_class_result_choice_4)
  );
  const fp64_rs1_exp_le_896 = m.node('fp64_rs1_exp_le_896', fp_rs1_data64.bits(62, 52).leq(m.lit(0x380, 11)));
  const fp64_rs1_exp_gt_1150 = m.node('fp64_rs1_exp_gt_1150', fp_rs1_data64.bits(62, 52).gt(m.lit(0x47e, 11)));
  const fcvt_sd_exp11 = m.node('fcvt_sd_exp11', fp_rs1_data64.bits(62, 52).subWrap(m.lit(0x380, 11)));
  const fcvt_s_d_zero = m.node('fcvt_s_d_zero', fp_rs1_data64.bits(63).asUInt().cat(m.lit(0, 31)));
  const fcvt_s_d_inf = m.node(
    'fcvt_s_d_inf',
    fp_rs1_data64.bits(63).asUInt().cat(m.lit(0xff, 8)).cat(m.lit(0, 23))
  );
  const fcvt_s_d_norm = m.node(
    'fcvt_s_d_norm',
    fp_rs1_data64.bits(63).asUInt().cat(fcvt_sd_exp11.bits(7, 0)).cat(fp_rs1_data64.bits(51, 0).bits(51, 29))
  );
  const fcvt_s_d_result_choice = fp64_rs1_is_nan.mux(
    m.lit(0x7fc00000, 32),
    fp64_rs1_is_inf.mux(
      fcvt_s_d_inf,
      fp64_rs1_exp_le_896.mux(fcvt_s_d_zero, fp64_rs1_exp_gt_1150.mux(fcvt_s_d_inf, fcvt_s_d_norm))
    )
  );
  const fcvt_s_d_result = m.node(
    'fcvt_s_d_result',
    fp64_rs1_is_zero.mux(fcvt_s_d_zero, fcvt_s_d_result_choice)
  );
  const fp64_exp_ge_1023 = m.node('fp64_exp_ge_1023', fp_rs1_data64.bits(62, 52).geq(m.lit(0x3ff, 11)));
  const fp64_exp_gt_1053 = m.node('fp64_exp_gt_1053', fp_rs1_data64.bits(62, 52).gt(m.lit(0x41d, 11)));
  const fp64_exp_ge_1075 = m.node('fp64_exp_ge_1075', fp_rs1_data64.bits(62, 52).geq(m.lit(0x433, 11)));
  const fp64_shift_left_amt = m.node(
    'fp64_shift_left_amt',
    fp_rs1_data64.bits(62, 52).subWrap(m.lit(0x433, 11))
  );
  const fp64_shift_right_amt = m.node(
    'fp64_shift_right_amt',
    m.lit(0x433, 11).subWrap(fp_rs1_data64.bits(62, 52))
  );
  const fp64_mantissa = m.node('fp64_mantissa', m.lit(1, 1).cat(fp_rs1_data64.bits(51, 0)));
  const fp64_abs_int_from_double_choice = fp64_exp_ge_1075.mux(
    m.lit(0, 11).cat(fp64_mantissa).shlWrap(fp64_shift_left_amt),
    m.lit(0, 11).cat(fp64_mantissa).shr(fp64_shift_right_amt)
  );
  const fp64_abs_int_from_double = m.node('fp64_abs_int_from_double', fp64_abs_int_from_double_choice);
  const fp64_signed_int_from_double = m.node(
    'fp64_signed_int_from_double',
    fp_rs1_data64
      .bits(63)
      .mux(fp64_abs_int_from_double.not().add(m.lit(1, 64)), fp64_abs_int_from_double)
      .bits(63, 0)
  );
  const fcvt_w_d_result_choice = fp64_rs1_is_nan
    .or(fp64_exp_gt_1053)
    .asUInt()
    .mux(
      m.lit(0x80000000, 32),
      fp64_exp_ge_1023.not().asUInt().mux(m.lit(0, 32), fp64_signed_int_from_double.bits(31, 0))
    );
  const fcvt_w_d_result = m.node('fcvt_w_d_result', fcvt_w_d_result_choice);
  const fcvt_wu_d_result_choice = fp64_rs1_is_nan
    .or(fp64_exp_gt_1053)
    .asUInt()
    .or(fp_rs1_data64.bits(63))
    .asUInt()
    .mux(
      m.lit(0xffffffff, 32),
      fp64_exp_ge_1023.not().asUInt().mux(m.lit(0, 32), fp64_abs_int_from_double.bits(31, 0))
    );
  const fcvt_wu_d_result = m.node('fcvt_wu_d_result', fcvt_wu_d_result_choice);
  const fp64_rs2_exp_ge_1023 = m.node('fp64_rs2_exp_ge_1023', fp_rs2_data64.bits(62, 52).geq(m.lit(0x3ff, 11)));
  const fp64_rs2_exp_gt_1053 = m.node('fp64_rs2_exp_gt_1053', fp_rs2_data64.bits(62, 52).gt(m.lit(0x41d, 11)));
  const fp64_rs2_exp_ge_1075 = m.node('fp64_rs2_exp_ge_1075', fp_rs2_data64.bits(62, 52).geq(m.lit(0x433, 11)));
  const fp64_rs2_shift_left_amt = m.node(
    'fp64_rs2_shift_left_amt',
    fp_rs2_data64.bits(62, 52).subWrap(m.lit(0x433, 11))
  );
  const fp64_rs2_shift_right_amt = m.node(
    'fp64_rs2_shift_right_amt',
    m.lit(0x433, 11).subWrap(fp_rs2_data64.bits(62, 52))
  );
  const fp64_rs2_mantissa = m.node('fp64_rs2_mantissa', m.lit(1, 1).cat(fp_rs2_data64.bits(51, 0)));
  const fp64_rs2_abs_int_from_double_choice = fp64_rs2_exp_ge_1075.mux(
    m.lit(0, 11).cat(fp64_rs2_mantissa).shlWrap(fp64_rs2_shift_left_amt),
    m.lit(0, 11).cat(fp64_rs2_mantissa).shr(fp64_rs2_shift_right_amt)
  );
  const fp64_rs2_abs_int_from_double = m.node(
    'fp64_rs2_abs_int_from_double',
    fp64_rs2_abs_int_from_double_choice
  );
  const fp64_rs2_signed_int_from_double = m.node(
    'fp64_rs2_signed_int_from_double',
    fp_rs2_data64
      .bits(63)
      .mux(fp64_rs2_abs_int_from_double.not().add(m.lit(1, 64)), fp64_rs2_abs_int_from_double)
      .bits(63, 0)
  );
  const fcvt_w_d_rs2_result_choice = fp64_rs2_is_nan
    .or(fp64_rs2_exp_gt_1053)
    .asUInt()
    .mux(
      m.lit(0x80000000, 32),
      fp64_rs2_exp_ge_1023.not().asUInt().mux(m.lit(0, 32), fp64_rs2_signed_int_from_double.bits(31, 0))
    );
  const fcvt_w_d_rs2_result = m.node('fcvt_w_d_rs2_result', fcvt_w_d_rs2_result_choice);
  const fp64_rs3_exp_ge_1023 = m.node('fp64_rs3_exp_ge_1023', fp_rs3_data64.bits(62, 52).geq(m.lit(0x3ff, 11)));
  const fp64_rs3_exp_gt_1053 = m.node('fp64_rs3_exp_gt_1053', fp_rs3_data64.bits(62, 52).gt(m.lit(0x41d, 11)));
  const fp64_rs3_exp_ge_1075 = m.node('fp64_rs3_exp_ge_1075', fp_rs3_data64.bits(62, 52).geq(m.lit(0x433, 11)));
  const fp64_rs3_shift_left_amt = m.node(
    'fp64_rs3_shift_left_amt',
    fp_rs3_data64.bits(62, 52).subWrap(m.lit(0x433, 11))
  );
  const fp64_rs3_shift_right_amt = m.node(
    'fp64_rs3_shift_right_amt',
    m.lit(0x433, 11).subWrap(fp_rs3_data64.bits(62, 52))
  );
  const fp64_rs3_mantissa = m.node('fp64_rs3_mantissa', m.lit(1, 1).cat(fp_rs3_data64.bits(51, 0)));
  const fp64_rs3_abs_int_from_double_choice = fp64_rs3_exp_ge_1075.mux(
    m.lit(0, 11).cat(fp64_rs3_mantissa).shlWrap(fp64_rs3_shift_left_amt),
    m.lit(0, 11).cat(fp64_rs3_mantissa).shr(fp64_rs3_shift_right_amt)
  );
  const fp64_rs3_abs_int_from_double = m.node(
    'fp64_rs3_abs_int_from_double',
    fp64_rs3_abs_int_from_double_choice
  );
  const fp64_rs3_signed_int_from_double = m.node(
    'fp64_rs3_signed_int_from_double',
    fp_rs3_data64
      .bits(63)
      .mux(fp64_rs3_abs_int_from_double.not().add(m.lit(1, 64)), fp64_rs3_abs_int_from_double)
      .bits(63, 0)
  );
  const fcvt_w_d_rs3_result_choice = fp64_rs3_is_nan
    .or(fp64_rs3_exp_gt_1053)
    .asUInt()
    .mux(
      m.lit(0x80000000, 32),
      fp64_rs3_exp_ge_1023.not().asUInt().mux(m.lit(0, 32), fp64_rs3_signed_int_from_double.bits(31, 0))
    );
  const fcvt_w_d_rs3_result = m.node('fcvt_w_d_rs3_result', fcvt_w_d_rs3_result_choice);
  const d_add_i32 = m.node('d_add_i32', fcvt_w_d_result.add(fcvt_w_d_rs2_result).bits(31, 0));
  const d_sub_i32 = m.node('d_sub_i32', fcvt_w_d_result.subWrap(fcvt_w_d_rs2_result));
  const d_mul_a_abs = m.node(
    'd_mul_a_abs',
    fcvt_w_d_result
      .bits(31)
      .mux(fcvt_w_d_result.not().add(m.lit(1, 32)), fcvt_w_d_result)
      .bits(31, 0)
  );
  const d_mul_b_abs = m.node(
    'd_mul_b_abs',
    fcvt_w_d_rs2_result
      .bits(31)
      .mux(fcvt_w_d_rs2_result.not().add(m.lit(1, 32)), fcvt_w_d_rs2_result)
      .bits(31, 0)
  );
  const d_mul_abs64 = m.node(
    'd_mul_abs64',
    m.lit(0, 32).cat(d_mul_a_abs).mul(m.lit(0, 32).cat(d_mul_b_abs)).bits(63, 0)
  );
  const d_mul_neg = m.node('d_mul_neg', fcvt_w_d_result.bits(31).xor(fcvt_w_d_rs2_result.bits(31)).asUInt());
  const d_mul_i64 = m.node(
    'd_mul_i64',
    d_mul_neg.mux(d_mul_abs64.not().add(m.lit(1, 64)), d_mul_abs64).bits(63, 0)
  );
  const d_fmadd_i32 = m.node('d_fmadd_i32', d_mul_i64.bits(31, 0).add(fcvt_w_d_rs3_result).bits(31, 0));
  const d_fmsub_i32 = m.node('d_fmsub_i32', d_mul_i64.bits(31, 0).subWrap(fcvt_w_d_rs3_result));
  const d_fnmsub_i32 = m.node(
    'd_fnmsub_i32',
    d_mul_i64.bits(31, 0).not().add(m.lit(1, 32)).add(fcvt_w_d_rs3_result).bits(31, 0)
  );
  const d_fnmadd_i32 = m.node(
    'd_fnmadd_i32',
    d_mul_i64.bits(31, 0).not().add(m.lit(1, 32)).subWrap(fcvt_w_d_rs3_result).bits(31, 0)
  );
  const d_div_a_abs = m.node(
    'd_div_a_abs',
    fcvt_w_d_result
      .bits(31)
      .mux(fcvt_w_d_result.not().add(m.lit(1, 32)), fcvt_w_d_result)
      .bits(31, 0)
  );
  const d_div_b_abs = m.node(
    'd_div_b_abs',
    fcvt_w_d_rs2_result
      .bits(31)
      .mux(fcvt_w_d_rs2_result.not().add(m.lit(1, 32)), fcvt_w_d_rs2_result)
      .bits(31, 0)
  );
  const d_div_abs = m.node(
    'd_div_abs',
    d_div_b_abs
      .eq(m.lit(0, 32))
      .mux(m.lit(0, 32), d_div_a_abs.div(d_div_b_abs))
  );
  const d_div_neg = m.node('d_div_neg', fcvt_w_d_result.bits(31).xor(fcvt_w_d_rs2_result.bits(31)).asUInt());
  const d_div_i32 = m.node(
    'd_div_i32',
    d_div_neg.mux(d_div_abs.not().add(m.lit(1, 32)), d_div_abs).bits(31, 0)
  );
  const d_sqrt_input_abs = m.node(
    'd_sqrt_input_abs',
    fcvt_w_d_result
      .bits(31)
      .mux(fcvt_w_d_result.not().add(m.lit(1, 32)), fcvt_w_d_result)
      .bits(31, 0)
  );
  const d_sqrt_result_seed = m.node('d_sqrt_result_seed', m.lit(0, 32));
  const d_sqrt_trial_15 = m.node('d_sqrt_trial_15', d_sqrt_result_seed.or(m.lit(0x8000, 32)));
  const d_sqrt_trial_sq_15 = m.node(
    'd_sqrt_trial_sq_15',
    m.lit(0, 32).cat(d_sqrt_trial_15).mul(m.lit(0, 32).cat(d_sqrt_trial_15)).bits(63, 0)
  );
  const d_sqrt_result_stage_15 = m.node(
    'd_sqrt_result_stage_15',
    d_sqrt_trial_sq_15.leq(m.lit(0, 32).cat(d_sqrt_input_abs)).mux(d_sqrt_trial_15, d_sqrt_result_seed)
  );
  const d_sqrt_trial_14 = m.node('d_sqrt_trial_14', d_sqrt_result_stage_15.or(m.lit(0x4000, 32)));
  const d_sqrt_trial_sq_14 = m.node(
    'd_sqrt_trial_sq_14',
    m.lit(0, 32).cat(d_sqrt_trial_14).mul(m.lit(0, 32).cat(d_sqrt_trial_14)).bits(63, 0)
  );
  const d_sqrt_result_stage_14 = m.node(
    'd_sqrt_result_stage_14',
    d_sqrt_trial_sq_14.leq(m.lit(0, 32).cat(d_sqrt_input_abs)).mux(d_sqrt_trial_14, d_sqrt_result_stage_15)
  );
  const d_sqrt_trial_13 = m.node('d_sqrt_trial_13', d_sqrt_result_stage_14.or(m.lit(0x2000, 32)));
  const d_sqrt_trial_sq_13 = m.node(
    'd_sqrt_trial_sq_13',
    m.lit(0, 32).cat(d_sqrt_trial_13).mul(m.lit(0, 32).cat(d_sqrt_trial_13)).bits(63, 0)
  );
  const d_sqrt_result_stage_13 = m.node(
    'd_sqrt_result_stage_13',
    d_sqrt_trial_sq_13.leq(m.lit(0, 32).cat(d_sqrt_input_abs)).mux(d_sqrt_trial_13, d_sqrt_result_stage_14)
  );
  const d_sqrt_trial_12 = m.node('d_sqrt_trial_12', d_sqrt_result_stage_13.or(m.lit(0x1000, 32)));
  const d_sqrt_trial_sq_12 = m.node(
    'd_sqrt_trial_sq_12',
    m.lit(0, 32).cat(d_sqrt_trial_12).mul(m.lit(0, 32).cat(d_sqrt_trial_12)).bits(63, 0)
  );
  const d_sqrt_result_stage_12 = m.node(
    'd_sqrt_result_stage_12',
    d_sqrt_trial_sq_12.leq(m.lit(0, 32).cat(d_sqrt_input_abs)).mux(d_sqrt_trial_12, d_sqrt_result_stage_13)
  );
  const d_sqrt_trial_11 = m.node('d_sqrt_trial_11', d_sqrt_result_stage_12.or(m.lit(0x800, 32)));
  const d_sqrt_trial_sq_11 = m.node(
    'd_sqrt_trial_sq_11',
    m.lit(0, 32).cat(d_sqrt_trial_11).mul(m.lit(0, 32).cat(d_sqrt_trial_11)).bits(63, 0)
  );
  const d_sqrt_result_stage_11 = m.node(
    'd_sqrt_result_stage_11',
    d_sqrt_trial_sq_11.leq(m.lit(0, 32).cat(d_sqrt_input_abs)).mux(d_sqrt_trial_11, d_sqrt_result_stage_12)
  );
  const d_sqrt_trial_10 = m.node('d_sqrt_trial_10', d_sqrt_result_stage_11.or(m.lit(0x400, 32)));
  const d_sqrt_trial_sq_10 = m.node(
    'd_sqrt_trial_sq_10',
    m.lit(0, 32).cat(d_sqrt_trial_10).mul(m.lit(0, 32).cat(d_sqrt_trial_10)).bits(63, 0)
  );
  const d_sqrt_result_stage_10 = m.node(
    'd_sqrt_result_stage_10',
    d_sqrt_trial_sq_10.leq(m.lit(0, 32).cat(d_sqrt_input_abs)).mux(d_sqrt_trial_10, d_sqrt_result_stage_11)
  );
  const d_sqrt_trial_9 = m.node('d_sqrt_trial_9', d_sqrt_result_stage_10.or(m.lit(0x200, 32)));
  const d_sqrt_trial_sq_9 = m.node(
    'd_sqrt_trial_sq_9',
    m.lit(0, 32).cat(d_sqrt_trial_9).mul(m.lit(0, 32).cat(d_sqrt_trial_9)).bits(63, 0)
  );
  const d_sqrt_result_stage_9 = m.node(
    'd_sqrt_result_stage_9',
    d_sqrt_trial_sq_9.leq(m.lit(0, 32).cat(d_sqrt_input_abs)).mux(d_sqrt_trial_9, d_sqrt_result_stage_10)
  );
  const d_sqrt_trial_8 = m.node('d_sqrt_trial_8', d_sqrt_result_stage_9.or(m.lit(0x100, 32)));
  const d_sqrt_trial_sq_8 = m.node(
    'd_sqrt_trial_sq_8',
    m.lit(0, 32).cat(d_sqrt_trial_8).mul(m.lit(0, 32).cat(d_sqrt_trial_8)).bits(63, 0)
  );
  const d_sqrt_result_stage_8 = m.node(
    'd_sqrt_result_stage_8',
    d_sqrt_trial_sq_8.leq(m.lit(0, 32).cat(d_sqrt_input_abs)).mux(d_sqrt_trial_8, d_sqrt_result_stage_9)
  );
  const d_sqrt_trial_7 = m.node('d_sqrt_trial_7', d_sqrt_result_stage_8.or(m.lit(0x80, 32)));
  const d_sqrt_trial_sq_7 = m.node(
    'd_sqrt_trial_sq_7',
    m.lit(0, 32).cat(d_sqrt_trial_7).mul(m.lit(0, 32).cat(d_sqrt_trial_7)).bits(63, 0)
  );
  const d_sqrt_result_stage_7 = m.node(
    'd_sqrt_result_stage_7',
    d_sqrt_trial_sq_7.leq(m.lit(0, 32).cat(d_sqrt_input_abs)).mux(d_sqrt_trial_7, d_sqrt_result_stage_8)
  );
  const d_sqrt_trial_6 = m.node('d_sqrt_trial_6', d_sqrt_result_stage_7.or(m.lit(0x40, 32)));
  const d_sqrt_trial_sq_6 = m.node(
    'd_sqrt_trial_sq_6',
    m.lit(0, 32).cat(d_sqrt_trial_6).mul(m.lit(0, 32).cat(d_sqrt_trial_6)).bits(63, 0)
  );
  const d_sqrt_result_stage_6 = m.node(
    'd_sqrt_result_stage_6',
    d_sqrt_trial_sq_6.leq(m.lit(0, 32).cat(d_sqrt_input_abs)).mux(d_sqrt_trial_6, d_sqrt_result_stage_7)
  );
  const d_sqrt_trial_5 = m.node('d_sqrt_trial_5', d_sqrt_result_stage_6.or(m.lit(0x20, 32)));
  const d_sqrt_trial_sq_5 = m.node(
    'd_sqrt_trial_sq_5',
    m.lit(0, 32).cat(d_sqrt_trial_5).mul(m.lit(0, 32).cat(d_sqrt_trial_5)).bits(63, 0)
  );
  const d_sqrt_result_stage_5 = m.node(
    'd_sqrt_result_stage_5',
    d_sqrt_trial_sq_5.leq(m.lit(0, 32).cat(d_sqrt_input_abs)).mux(d_sqrt_trial_5, d_sqrt_result_stage_6)
  );
  const d_sqrt_trial_4 = m.node('d_sqrt_trial_4', d_sqrt_result_stage_5.or(m.lit(0x10, 32)));
  const d_sqrt_trial_sq_4 = m.node(
    'd_sqrt_trial_sq_4',
    m.lit(0, 32).cat(d_sqrt_trial_4).mul(m.lit(0, 32).cat(d_sqrt_trial_4)).bits(63, 0)
  );
  const d_sqrt_result_stage_4 = m.node(
    'd_sqrt_result_stage_4',
    d_sqrt_trial_sq_4.leq(m.lit(0, 32).cat(d_sqrt_input_abs)).mux(d_sqrt_trial_4, d_sqrt_result_stage_5)
  );
  const d_sqrt_trial_3 = m.node('d_sqrt_trial_3', d_sqrt_result_stage_4.or(m.lit(8, 32)));
  const d_sqrt_trial_sq_3 = m.node(
    'd_sqrt_trial_sq_3',
    m.lit(0, 32).cat(d_sqrt_trial_3).mul(m.lit(0, 32).cat(d_sqrt_trial_3)).bits(63, 0)
  );
  const d_sqrt_result_stage_3 = m.node(
    'd_sqrt_result_stage_3',
    d_sqrt_trial_sq_3.leq(m.lit(0, 32).cat(d_sqrt_input_abs)).mux(d_sqrt_trial_3, d_sqrt_result_stage_4)
  );
  const d_sqrt_trial_2 = m.node('d_sqrt_trial_2', d_sqrt_result_stage_3.or(m.lit(4, 32)));
  const d_sqrt_trial_sq_2 = m.node(
    'd_sqrt_trial_sq_2',
    m.lit(0, 32).cat(d_sqrt_trial_2).mul(m.lit(0, 32).cat(d_sqrt_trial_2)).bits(63, 0)
  );
  const d_sqrt_result_stage_2 = m.node(
    'd_sqrt_result_stage_2',
    d_sqrt_trial_sq_2.leq(m.lit(0, 32).cat(d_sqrt_input_abs)).mux(d_sqrt_trial_2, d_sqrt_result_stage_3)
  );
  const d_sqrt_trial_1 = m.node('d_sqrt_trial_1', d_sqrt_result_stage_2.or(m.lit(2, 32)));
  const d_sqrt_trial_sq_1 = m.node(
    'd_sqrt_trial_sq_1',
    m.lit(0, 32).cat(d_sqrt_trial_1).mul(m.lit(0, 32).cat(d_sqrt_trial_1)).bits(63, 0)
  );
  const d_sqrt_result_stage_1 = m.node(
    'd_sqrt_result_stage_1',
    d_sqrt_trial_sq_1.leq(m.lit(0, 32).cat(d_sqrt_input_abs)).mux(d_sqrt_trial_1, d_sqrt_result_stage_2)
  );
  const d_sqrt_trial_0 = m.node('d_sqrt_trial_0', d_sqrt_result_stage_1.or(m.lit(1, 32)));
  const d_sqrt_trial_sq_0 = m.node(
    'd_sqrt_trial_sq_0',
    m.lit(0, 32).cat(d_sqrt_trial_0).mul(m.lit(0, 32).cat(d_sqrt_trial_0)).bits(63, 0)
  );
  const d_sqrt_result_stage_0 = m.node(
    'd_sqrt_result_stage_0',
    d_sqrt_trial_sq_0.leq(m.lit(0, 32).cat(d_sqrt_input_abs)).mux(d_sqrt_trial_0, d_sqrt_result_stage_1)
  );
  const d_sqrt_i32 = m.node('d_sqrt_i32', fcvt_w_d_result.bits(31).mux(m.lit(0, 32), d_sqrt_result_stage_0));
  const d_alu_i32_choice = is_fmsub_d.mux(
    d_fmsub_i32,
    is_fnmsub_d.mux(
      d_fnmsub_i32,
      is_fnmadd_d.mux(d_fnmadd_i32, is_fdiv_d.mux(d_div_i32, is_fsqrt_d.mux(d_sqrt_i32, m.lit(0, 32))))
    )
  );
  const d_alu_i32_choice_2 = is_fadd_d.mux(
    d_add_i32,
    is_fsub_d.mux(
      d_sub_i32,
      is_fmul_d.mux(d_mul_i64.bits(31, 0), is_fmadd_d.mux(d_fmadd_i32, d_alu_i32_choice))
    )
  );
  const d_alu_i32 = m.node('d_alu_i32', d_alu_i32_choice_2);
  const d_alu_abs = m.node(
    'd_alu_abs',
    d_alu_i32
      .bits(31)
      .mux(d_alu_i32.not().add(m.lit(1, 32)), d_alu_i32)
      .bits(31, 0)
  );
  const d_alu_msb_seed = m.node('d_alu_msb_seed', m.lit(0, 6));
  const d_alu_msb_stage_0 = m.node('d_alu_msb_stage_0', d_alu_abs.bits(0).mux(m.lit(0, 6), d_alu_msb_seed));
  const d_alu_msb_stage_1 = m.node('d_alu_msb_stage_1', d_alu_abs.bits(1).mux(m.lit(1, 6), d_alu_msb_stage_0));
  const d_alu_msb_stage_2 = m.node('d_alu_msb_stage_2', d_alu_abs.bits(2).mux(m.lit(2, 6), d_alu_msb_stage_1));
  const d_alu_msb_stage_3 = m.node('d_alu_msb_stage_3', d_alu_abs.bits(3).mux(m.lit(3, 6), d_alu_msb_stage_2));
  const d_alu_msb_stage_4 = m.node('d_alu_msb_stage_4', d_alu_abs.bits(4).mux(m.lit(4, 6), d_alu_msb_stage_3));
  const d_alu_msb_stage_5 = m.node('d_alu_msb_stage_5', d_alu_abs.bits(5).mux(m.lit(5, 6), d_alu_msb_stage_4));
  const d_alu_msb_stage_6 = m.node('d_alu_msb_stage_6', d_alu_abs.bits(6).mux(m.lit(6, 6), d_alu_msb_stage_5));
  const d_alu_msb_stage_7 = m.node('d_alu_msb_stage_7', d_alu_abs.bits(7).mux(m.lit(7, 6), d_alu_msb_stage_6));
  const d_alu_msb_stage_8 = m.node('d_alu_msb_stage_8', d_alu_abs.bits(8).mux(m.lit(8, 6), d_alu_msb_stage_7));
  const d_alu_msb_stage_9 = m.node('d_alu_msb_stage_9', d_alu_abs.bits(9).mux(m.lit(9, 6), d_alu_msb_stage_8));
  const d_alu_msb_stage_10 = m.node(
    'd_alu_msb_stage_10',
    d_alu_abs.bits(10).mux(m.lit(0xa, 6), d_alu_msb_stage_9)
  );
  const d_alu_msb_stage_11 = m.node(
    'd_alu_msb_stage_11',
    d_alu_abs.bits(11).mux(m.lit(0xb, 6), d_alu_msb_stage_10)
  );
  const d_alu_msb_stage_12 = m.node(
    'd_alu_msb_stage_12',
    d_alu_abs.bits(12).mux(m.lit(0xc, 6), d_alu_msb_stage_11)
  );
  const d_alu_msb_stage_13 = m.node(
    'd_alu_msb_stage_13',
    d_alu_abs.bits(13).mux(m.lit(0xd, 6), d_alu_msb_stage_12)
  );
  const d_alu_msb_stage_14 = m.node(
    'd_alu_msb_stage_14',
    d_alu_abs.bits(14).mux(m.lit(0xe, 6), d_alu_msb_stage_13)
  );
  const d_alu_msb_stage_15 = m.node(
    'd_alu_msb_stage_15',
    d_alu_abs.bits(15).mux(m.lit(0xf, 6), d_alu_msb_stage_14)
  );
  const d_alu_msb_stage_16 = m.node(
    'd_alu_msb_stage_16',
    d_alu_abs.bits(16).mux(m.lit(0x10, 6), d_alu_msb_stage_15)
  );
  const d_alu_msb_stage_17 = m.node(
    'd_alu_msb_stage_17',
    d_alu_abs.bits(17).mux(m.lit(0x11, 6), d_alu_msb_stage_16)
  );
  const d_alu_msb_stage_18 = m.node(
    'd_alu_msb_stage_18',
    d_alu_abs.bits(18).mux(m.lit(0x12, 6), d_alu_msb_stage_17)
  );
  const d_alu_msb_stage_19 = m.node(
    'd_alu_msb_stage_19',
    d_alu_abs.bits(19).mux(m.lit(0x13, 6), d_alu_msb_stage_18)
  );
  const d_alu_msb_stage_20 = m.node(
    'd_alu_msb_stage_20',
    d_alu_abs.bits(20).mux(m.lit(0x14, 6), d_alu_msb_stage_19)
  );
  const d_alu_msb_stage_21 = m.node(
    'd_alu_msb_stage_21',
    d_alu_abs.bits(21).mux(m.lit(0x15, 6), d_alu_msb_stage_20)
  );
  const d_alu_msb_stage_22 = m.node(
    'd_alu_msb_stage_22',
    d_alu_abs.bits(22).mux(m.lit(0x16, 6), d_alu_msb_stage_21)
  );
  const d_alu_msb_stage_23 = m.node(
    'd_alu_msb_stage_23',
    d_alu_abs.bits(23).mux(m.lit(0x17, 6), d_alu_msb_stage_22)
  );
  const d_alu_msb_stage_24 = m.node(
    'd_alu_msb_stage_24',
    d_alu_abs.bits(24).mux(m.lit(0x18, 6), d_alu_msb_stage_23)
  );
  const d_alu_msb_stage_25 = m.node(
    'd_alu_msb_stage_25',
    d_alu_abs.bits(25).mux(m.lit(0x19, 6), d_alu_msb_stage_24)
  );
  const d_alu_msb_stage_26 = m.node(
    'd_alu_msb_stage_26',
    d_alu_abs.bits(26).mux(m.lit(0x1a, 6), d_alu_msb_stage_25)
  );
  const d_alu_msb_stage_27 = m.node(
    'd_alu_msb_stage_27',
    d_alu_abs.bits(27).mux(m.lit(0x1b, 6), d_alu_msb_stage_26)
  );
  const d_alu_msb_stage_28 = m.node(
    'd_alu_msb_stage_28',
    d_alu_abs.bits(28).mux(m.lit(0x1c, 6), d_alu_msb_stage_27)
  );
  const d_alu_msb_stage_29 = m.node(
    'd_alu_msb_stage_29',
    d_alu_abs.bits(29).mux(m.lit(0x1d, 6), d_alu_msb_stage_28)
  );
  const d_alu_msb_stage_30 = m.node(
    'd_alu_msb_stage_30',
    d_alu_abs.bits(30).mux(m.lit(0x1e, 6), d_alu_msb_stage_29)
  );
  const d_alu_msb_stage_31 = m.node(
    'd_alu_msb_stage_31',
    d_alu_abs.bits(31).mux(m.lit(0x1f, 6), d_alu_msb_stage_30)
  );
  const d_alu_msb = m.node('d_alu_msb', d_alu_msb_stage_31);
  const d_alu_nonzero = m.node('d_alu_nonzero', d_alu_abs.neq(m.lit(0, 32)));
  const d_alu_shift_left_amt = m.node('d_alu_shift_left_amt', m.lit(0x34, 6).subWrap(d_alu_msb));
  const d_alu_norm = m.node('d_alu_norm', m.lit(0, 32).cat(d_alu_abs).shlWrap(d_alu_shift_left_amt));
  const d_alu_exp11 = m.node('d_alu_exp11', m.lit(0, 5).cat(d_alu_msb).add(m.lit(0x3ff, 11)).bits(10, 0));
  const d_alu_result64 = m.node(
    'd_alu_result64',
    d_alu_nonzero.mux(d_alu_i32.bits(31).asUInt().cat(d_alu_exp11).cat(d_alu_norm.bits(51, 0)), m.lit(0, 64))
  );
  const fcvt_ds_exp11 = m.node(
    'fcvt_ds_exp11',
    m.lit(0, 3).cat(fp_rs1_data.bits(30, 23)).add(m.lit(0x380, 11)).bits(10, 0)
  );
  const fcvt_ds_frac52 = m.node('fcvt_ds_frac52', fp_rs1_data.bits(22, 0).cat(m.lit(0, 29)));
  const fcvt_d_s_zero = m.node(
    'fcvt_d_s_zero',
    fp_rs1_data.bits(31).asUInt().cat(m.lit(0, 11)).cat(m.lit(0, 52))
  );
  const fcvt_d_s_inf = m.node(
    'fcvt_d_s_inf',
    fp_rs1_data.bits(31).asUInt().cat(m.lit(0x7ff, 11)).cat(m.lit(0, 52))
  );
  const fcvt_d_s_nan = m.node(
    'fcvt_d_s_nan',
    fp_rs1_data
      .bits(31)
      .asUInt()
      .cat(m.lit(0x7ff, 11))
      .cat(fp_rs1_data.bits(22, 0).cat(m.lit(0, 29)))
  );
  const fcvt_d_s_norm = m.node(
    'fcvt_d_s_norm',
    fp_rs1_data.bits(31).asUInt().cat(fcvt_ds_exp11).cat(fcvt_ds_frac52)
  );
  const fcvt_d_s_result64_choice = fp_rs1_is_zero
    .or(fp_is_subnormal)
    .asUInt()
    .mux(fcvt_d_s_zero, fp_rs1_is_nan.mux(fcvt_d_s_nan, fp_is_inf.mux(fcvt_d_s_inf, fcvt_d_s_norm)));
  const fcvt_d_s_result64 = m.node('fcvt_d_s_result64', fcvt_d_s_result64_choice);
  const fcvt_dw_sign = m.node('fcvt_dw_sign', is_fcvt_d_w.mux(rs1_data.bits(31), m.lit(0, 1)));
  const fcvt_dw_abs = m.node(
    'fcvt_dw_abs',
    is_fcvt_d_w
      .and(rs1_data.bits(31))
      .asUInt()
      .mux(rs1_data.not().add(m.lit(1, 32)), rs1_data)
      .bits(31, 0)
  );
  const fcvt_dw_msb_seed = m.node('fcvt_dw_msb_seed', m.lit(0, 6));
  const fcvt_dw_msb_stage_0 = m.node(
    'fcvt_dw_msb_stage_0',
    fcvt_dw_abs.bits(0).mux(m.lit(0, 6), fcvt_dw_msb_seed)
  );
  const fcvt_dw_msb_stage_1 = m.node(
    'fcvt_dw_msb_stage_1',
    fcvt_dw_abs.bits(1).mux(m.lit(1, 6), fcvt_dw_msb_stage_0)
  );
  const fcvt_dw_msb_stage_2 = m.node(
    'fcvt_dw_msb_stage_2',
    fcvt_dw_abs.bits(2).mux(m.lit(2, 6), fcvt_dw_msb_stage_1)
  );
  const fcvt_dw_msb_stage_3 = m.node(
    'fcvt_dw_msb_stage_3',
    fcvt_dw_abs.bits(3).mux(m.lit(3, 6), fcvt_dw_msb_stage_2)
  );
  const fcvt_dw_msb_stage_4 = m.node(
    'fcvt_dw_msb_stage_4',
    fcvt_dw_abs.bits(4).mux(m.lit(4, 6), fcvt_dw_msb_stage_3)
  );
  const fcvt_dw_msb_stage_5 = m.node(
    'fcvt_dw_msb_stage_5',
    fcvt_dw_abs.bits(5).mux(m.lit(5, 6), fcvt_dw_msb_stage_4)
  );
  const fcvt_dw_msb_stage_6 = m.node(
    'fcvt_dw_msb_stage_6',
    fcvt_dw_abs.bits(6).mux(m.lit(6, 6), fcvt_dw_msb_stage_5)
  );
  const fcvt_dw_msb_stage_7 = m.node(
    'fcvt_dw_msb_stage_7',
    fcvt_dw_abs.bits(7).mux(m.lit(7, 6), fcvt_dw_msb_stage_6)
  );
  const fcvt_dw_msb_stage_8 = m.node(
    'fcvt_dw_msb_stage_8',
    fcvt_dw_abs.bits(8).mux(m.lit(8, 6), fcvt_dw_msb_stage_7)
  );
  const fcvt_dw_msb_stage_9 = m.node(
    'fcvt_dw_msb_stage_9',
    fcvt_dw_abs.bits(9).mux(m.lit(9, 6), fcvt_dw_msb_stage_8)
  );
  const fcvt_dw_msb_stage_10 = m.node(
    'fcvt_dw_msb_stage_10',
    fcvt_dw_abs.bits(10).mux(m.lit(0xa, 6), fcvt_dw_msb_stage_9)
  );
  const fcvt_dw_msb_stage_11 = m.node(
    'fcvt_dw_msb_stage_11',
    fcvt_dw_abs.bits(11).mux(m.lit(0xb, 6), fcvt_dw_msb_stage_10)
  );
  const fcvt_dw_msb_stage_12 = m.node(
    'fcvt_dw_msb_stage_12',
    fcvt_dw_abs.bits(12).mux(m.lit(0xc, 6), fcvt_dw_msb_stage_11)
  );
  const fcvt_dw_msb_stage_13 = m.node(
    'fcvt_dw_msb_stage_13',
    fcvt_dw_abs.bits(13).mux(m.lit(0xd, 6), fcvt_dw_msb_stage_12)
  );
  const fcvt_dw_msb_stage_14 = m.node(
    'fcvt_dw_msb_stage_14',
    fcvt_dw_abs.bits(14).mux(m.lit(0xe, 6), fcvt_dw_msb_stage_13)
  );
  const fcvt_dw_msb_stage_15 = m.node(
    'fcvt_dw_msb_stage_15',
    fcvt_dw_abs.bits(15).mux(m.lit(0xf, 6), fcvt_dw_msb_stage_14)
  );
  const fcvt_dw_msb_stage_16 = m.node(
    'fcvt_dw_msb_stage_16',
    fcvt_dw_abs.bits(16).mux(m.lit(0x10, 6), fcvt_dw_msb_stage_15)
  );
  const fcvt_dw_msb_stage_17 = m.node(
    'fcvt_dw_msb_stage_17',
    fcvt_dw_abs.bits(17).mux(m.lit(0x11, 6), fcvt_dw_msb_stage_16)
  );
  const fcvt_dw_msb_stage_18 = m.node(
    'fcvt_dw_msb_stage_18',
    fcvt_dw_abs.bits(18).mux(m.lit(0x12, 6), fcvt_dw_msb_stage_17)
  );
  const fcvt_dw_msb_stage_19 = m.node(
    'fcvt_dw_msb_stage_19',
    fcvt_dw_abs.bits(19).mux(m.lit(0x13, 6), fcvt_dw_msb_stage_18)
  );
  const fcvt_dw_msb_stage_20 = m.node(
    'fcvt_dw_msb_stage_20',
    fcvt_dw_abs.bits(20).mux(m.lit(0x14, 6), fcvt_dw_msb_stage_19)
  );
  const fcvt_dw_msb_stage_21 = m.node(
    'fcvt_dw_msb_stage_21',
    fcvt_dw_abs.bits(21).mux(m.lit(0x15, 6), fcvt_dw_msb_stage_20)
  );
  const fcvt_dw_msb_stage_22 = m.node(
    'fcvt_dw_msb_stage_22',
    fcvt_dw_abs.bits(22).mux(m.lit(0x16, 6), fcvt_dw_msb_stage_21)
  );
  const fcvt_dw_msb_stage_23 = m.node(
    'fcvt_dw_msb_stage_23',
    fcvt_dw_abs.bits(23).mux(m.lit(0x17, 6), fcvt_dw_msb_stage_22)
  );
  const fcvt_dw_msb_stage_24 = m.node(
    'fcvt_dw_msb_stage_24',
    fcvt_dw_abs.bits(24).mux(m.lit(0x18, 6), fcvt_dw_msb_stage_23)
  );
  const fcvt_dw_msb_stage_25 = m.node(
    'fcvt_dw_msb_stage_25',
    fcvt_dw_abs.bits(25).mux(m.lit(0x19, 6), fcvt_dw_msb_stage_24)
  );
  const fcvt_dw_msb_stage_26 = m.node(
    'fcvt_dw_msb_stage_26',
    fcvt_dw_abs.bits(26).mux(m.lit(0x1a, 6), fcvt_dw_msb_stage_25)
  );
  const fcvt_dw_msb_stage_27 = m.node(
    'fcvt_dw_msb_stage_27',
    fcvt_dw_abs.bits(27).mux(m.lit(0x1b, 6), fcvt_dw_msb_stage_26)
  );
  const fcvt_dw_msb_stage_28 = m.node(
    'fcvt_dw_msb_stage_28',
    fcvt_dw_abs.bits(28).mux(m.lit(0x1c, 6), fcvt_dw_msb_stage_27)
  );
  const fcvt_dw_msb_stage_29 = m.node(
    'fcvt_dw_msb_stage_29',
    fcvt_dw_abs.bits(29).mux(m.lit(0x1d, 6), fcvt_dw_msb_stage_28)
  );
  const fcvt_dw_msb_stage_30 = m.node(
    'fcvt_dw_msb_stage_30',
    fcvt_dw_abs.bits(30).mux(m.lit(0x1e, 6), fcvt_dw_msb_stage_29)
  );
  const fcvt_dw_msb_stage_31 = m.node(
    'fcvt_dw_msb_stage_31',
    fcvt_dw_abs.bits(31).mux(m.lit(0x1f, 6), fcvt_dw_msb_stage_30)
  );
  const fcvt_dw_msb = m.node('fcvt_dw_msb', fcvt_dw_msb_stage_31);
  const fcvt_dw_nonzero = m.node('fcvt_dw_nonzero', fcvt_dw_abs.neq(m.lit(0, 32)));
  const fcvt_dw_shift_left_amt = m.node('fcvt_dw_shift_left_amt', m.lit(0x34, 6).subWrap(fcvt_dw_msb));
  const fcvt_dw_norm = m.node('fcvt_dw_norm', m.lit(0, 32).cat(fcvt_dw_abs).shlWrap(fcvt_dw_shift_left_amt));
  const fcvt_dw_exp11 = m.node('fcvt_dw_exp11', m.lit(0, 5).cat(fcvt_dw_msb).add(m.lit(0x3ff, 11)).bits(10, 0));
  const fcvt_d_w_result64 = m.node(
    'fcvt_d_w_result64',
    fcvt_dw_nonzero.mux(fcvt_dw_sign.cat(fcvt_dw_exp11).cat(fcvt_dw_norm.bits(51, 0)), m.lit(0, 64))
  );
  const is_op_v = m.node('is_op_v', opcode.eq(m.lit(0x57, 7)));
  const is_vsetvli = m.node(
    'is_vsetvli',
    is_op_v
      .and(funct3.eq(m.lit(7, 3)))
      .asUInt()
      .and(inst_exec.bits(31).eq(m.lit(0, 1)))
      .asUInt()
  );
  const is_vadd_vv = m.node(
    'is_vadd_vv',
    is_op_v
      .and(funct3.eq(m.lit(0, 3)))
      .asUInt()
      .and(inst_exec.bits(31, 26).eq(m.lit(0, 6)))
      .asUInt()
      .and(inst_exec.bits(25))
      .asUInt()
  );
  const is_vadd_vx = m.node(
    'is_vadd_vx',
    is_op_v
      .and(funct3.eq(m.lit(4, 3)))
      .asUInt()
      .and(inst_exec.bits(31, 26).eq(m.lit(0, 6)))
      .asUInt()
      .and(inst_exec.bits(25))
      .asUInt()
  );
  const is_vmv_v_x_enabled = is_op_v
    .and(funct3.eq(m.lit(4, 3)))
    .asUInt()
    .and(inst_exec.bits(31, 26).eq(m.lit(0x17, 6)))
    .asUInt()
    .and(inst_exec.bits(25))
    .asUInt()
    .and(rs2.eq(m.lit(0, 5)));
  const is_vmv_v_x = m.node('is_vmv_v_x', is_vmv_v_x_enabled.asUInt());
  const is_vmv_x_s_enabled = is_op_v
    .and(funct3.eq(m.lit(2, 3)))
    .asUInt()
    .and(inst_exec.bits(31, 26).eq(m.lit(0x10, 6)))
    .asUInt()
    .and(inst_exec.bits(25))
    .asUInt()
    .and(rs1.eq(m.lit(0, 5)));
  const is_vmv_x_s = m.node('is_vmv_x_s', is_vmv_x_s_enabled.asUInt());
  const is_vmv_s_x_enabled = is_op_v
    .and(funct3.eq(m.lit(6, 3)))
    .asUInt()
    .and(inst_exec.bits(31, 26).eq(m.lit(0x10, 6)))
    .asUInt()
    .and(inst_exec.bits(25))
    .asUInt()
    .and(rs2.eq(m.lit(0, 5)));
  const is_vmv_s_x = m.node('is_vmv_s_x', is_vmv_s_x_enabled.asUInt());
  const vsetvli_avl = m.node('vsetvli_avl', rs1.eq(m.lit(0, 5)).mux(m.lit(4, 32), rs1_data));
  const vsetvli_new_vl = m.node('vsetvli_new_vl', vsetvli_avl.gt(m.lit(4, 32)).mux(m.lit(4, 32), vsetvli_avl));
  const vsetvli_new_vtype = m.node('vsetvli_new_vtype', m.lit(0, 21).cat(inst_exec.bits(30, 20)));
  const v_lane0_active = m.node('v_lane0_active', vec_vl.gt(m.lit(0, 32)));
  const v_lane1_active = m.node('v_lane1_active', vec_vl.gt(m.lit(1, 32)));
  const v_lane2_active = m.node('v_lane2_active', vec_vl.gt(m.lit(2, 32)));
  const v_lane3_active = m.node('v_lane3_active', vec_vl.gt(m.lit(3, 32)));
  const v_lane0_vadd_vv = m.node('v_lane0_vadd_vv', v_rs2_lane0.add(v_rs1_lane0).bits(31, 0));
  const v_lane1_vadd_vv = m.node('v_lane1_vadd_vv', v_rs2_lane1.add(v_rs1_lane1).bits(31, 0));
  const v_lane2_vadd_vv = m.node('v_lane2_vadd_vv', v_rs2_lane2.add(v_rs1_lane2).bits(31, 0));
  const v_lane3_vadd_vv = m.node('v_lane3_vadd_vv', v_rs2_lane3.add(v_rs1_lane3).bits(31, 0));
  const v_lane0_vadd_vx = m.node('v_lane0_vadd_vx', v_rs2_lane0.add(rs1_data).bits(31, 0));
  const v_lane1_vadd_vx = m.node('v_lane1_vadd_vx', v_rs2_lane1.add(rs1_data).bits(31, 0));
  const v_lane2_vadd_vx = m.node('v_lane2_vadd_vx', v_rs2_lane2.add(rs1_data).bits(31, 0));
  const v_lane3_vadd_vx = m.node('v_lane3_vadd_vx', v_rs2_lane3.add(rs1_data).bits(31, 0));
  const v_all_lane_write = m.node(
    'v_all_lane_write',
    is_vmv_v_x.or(is_vadd_vv).asUInt().or(is_vadd_vx).asUInt()
  );
  const v_lane0_all_next = m.node(
    'v_lane0_all_next',
    is_vmv_v_x.mux(rs1_data, is_vadd_vv.mux(v_lane0_vadd_vv, is_vadd_vx.mux(v_lane0_vadd_vx, v_rd_lane0)))
  );
  const v_lane1_all_next = m.node(
    'v_lane1_all_next',
    is_vmv_v_x.mux(rs1_data, is_vadd_vv.mux(v_lane1_vadd_vv, is_vadd_vx.mux(v_lane1_vadd_vx, v_rd_lane1)))
  );
  const v_lane2_all_next = m.node(
    'v_lane2_all_next',
    is_vmv_v_x.mux(rs1_data, is_vadd_vv.mux(v_lane2_vadd_vv, is_vadd_vx.mux(v_lane2_vadd_vx, v_rd_lane2)))
  );
  const v_lane3_all_next = m.node(
    'v_lane3_all_next',
    is_vmv_v_x.mux(rs1_data, is_vadd_vv.mux(v_lane3_vadd_vv, is_vadd_vx.mux(v_lane3_vadd_vx, v_rd_lane3)))
  );
  const v_scalar_result = m.node('v_scalar_result', is_vsetvli.mux(vsetvli_new_vl, v_rs2_lane0));

  // Atomic (RV32A) decode/data path
  const is_amo_word = m.node(
    'is_amo_word',
    opcode
      .eq(m.lit(0x2f, 7))
      .and(funct3.eq(m.lit(2, 3)))
      .asUInt()
  );
  const is_lr = m.node(
    'is_lr',
    is_amo_word
      .and(inst_exec.bits(31, 27).eq(m.lit(2, 5)))
      .asUInt()
      .and(rs2.eq(m.lit(0, 5)))
      .asUInt()
  );
  const is_sc = m.node('is_sc', is_amo_word.and(inst_exec.bits(31, 27).eq(m.lit(3, 5))).asUInt());
  const is_amocas = m.node('is_amocas', is_amo_word.and(inst_exec.bits(31, 27).eq(m.lit(5, 5))).asUInt());
  const is_amo_rmw_asUInt = inst_exec
    .bits(31, 27)
    .eq(m.lit(0, 5))
    .or(inst_exec.bits(31, 27).eq(m.lit(1, 5)))
    .asUInt()
    .or(inst_exec.bits(31, 27).eq(m.lit(5, 5)))
    .asUInt();
  const is_amo_rmw_match = is_amo_rmw_asUInt
    .or(inst_exec.bits(31, 27).eq(m.lit(4, 5)))
    .asUInt()
    .or(inst_exec.bits(31, 27).eq(m.lit(8, 5)))
    .asUInt()
    .or(inst_exec.bits(31, 27).eq(m.lit(0xc, 5)));
  const is_amo_rmw_match_2 = is_amo_rmw_match
    .asUInt()
    .or(inst_exec.bits(31, 27).eq(m.lit(0x10, 5)))
    .asUInt()
    .or(inst_exec.bits(31, 27).eq(m.lit(0x14, 5)))
    .asUInt()
    .or(inst_exec.bits(31, 27).eq(m.lit(0x18, 5)));
  const is_amo_rmw = m.node(
    'is_amo_rmw',
    is_amo_word
      .and(
        is_amo_rmw_match_2
          .asUInt()
          .or(inst_exec.bits(31, 27).eq(m.lit(0x1c, 5)))
          .asUInt()
      )
      .asUInt()
  );
  const is_amo = m.node('is_amo', is_lr.or(is_sc).asUInt().or(is_amo_rmw).asUInt());
  const amo_old = m.node('amo_old', data_rdata);
  const amo_old_lt_signed = m.node(
    'amo_old_lt_signed',
    amo_old.bits(31).neq(rs2_data.bits(31)).mux(amo_old.bits(31), amo_old.lt(rs2_data))
  );
  const amo_min_signed = m.node('amo_min_signed', amo_old_lt_signed.mux(amo_old, rs2_data));
  const amo_max_signed = m.node('amo_max_signed', amo_old_lt_signed.mux(rs2_data, amo_old));
  const amo_min_unsigned = m.node('amo_min_unsigned', amo_old.lt(rs2_data).mux(amo_old, rs2_data));
  const amo_max_unsigned = m.node('amo_max_unsigned', amo_old.lt(rs2_data).mux(rs2_data, amo_old));
  const amo_new_data_2 = inst_exec
    .bits(31, 27)
    .eq(m.lit(0x18, 5))
    .mux(
      amo_min_unsigned.pad(33),
      inst_exec.bits(31, 27).eq(m.lit(0x1c, 5)).mux(amo_max_unsigned.pad(33), rs2_data.pad(33))
    );
  const amo_new_data_3 = inst_exec
    .bits(31, 27)
    .eq(m.lit(0x10, 5))
    .mux(
      amo_min_signed.pad(33),
      inst_exec.bits(31, 27).eq(m.lit(0x14, 5)).mux(amo_max_signed.pad(33), amo_new_data_2)
    );
  const amo_new_data_4 = inst_exec
    .bits(31, 27)
    .eq(m.lit(8, 4))
    .mux(
      amo_old.or(rs2_data).pad(33),
      inst_exec.bits(31, 27).eq(m.lit(0xc, 4)).mux(amo_old.and(rs2_data).pad(33), amo_new_data_3)
    );
  const amo_new_data_5 = inst_exec
    .bits(31, 27)
    .eq(m.lit(5, 3))
    .mux(
      rs2_data.pad(33),
      inst_exec.bits(31, 27).eq(m.lit(4, 3)).mux(amo_old.xor(rs2_data).pad(33), amo_new_data_4)
    );
  const amo_new_data_6 = inst_exec
    .bits(31, 27)
    .eq(m.lit(0, 1))
    .mux(amo_old.add(rs2_data), inst_exec.bits(31, 27).eq(m.lit(1, 1)).mux(rs2_data.pad(33), amo_new_data_5));
  const amo_new_data = m.node('amo_new_data', amo_new_data_6.bits(31, 0));
  const amo_expected = m.node('amo_expected', rd_lookup_data);
  const amo_cas_success = m.node('amo_cas_success', amo_old.eq(amo_expected));
  const amo_sc_success = m.node('amo_sc_success', reservation_valid.and(reservation_addr.eq(rs1_data)));
  const amo_mem_read = m.node('amo_mem_read', is_lr.or(is_amo_rmw).asUInt());
  const amo_mem_write = m.node(
    'amo_mem_write',
    is_sc
      .and(amo_sc_success)
      .asUInt()
      .or(is_amo_rmw.and(is_amocas.not().asUInt().or(amo_cas_success).asUInt()).asUInt())
      .asUInt()
  );
  const amo_rd_data = m.node('amo_rd_data', is_sc.mux(amo_sc_success.mux(m.lit(0, 32), m.lit(1, 32)), amo_old));
  const data_vaddr = m.node('data_vaddr', is_amo.mux(rs1_data, alu_result));
  const data_access_req = m.node('data_access_req', mem_read.or(mem_write).or(is_amo));
  const data_store_access = m.node('data_store_access', mem_write.or(is_sc).or(is_amo_rmw));

  // Sv32 translation context.
  const satp_mode_sv32 = m.node('satp_mode_sv32', csr_read_data8.bits(31));
  const satp_root_base = m.node('satp_root_base', csr_read_data8.bits(19, 0).cat(m.lit(0, 12)));
  const priv_is_u = m.node('priv_is_u', priv_mode.eq(m.lit(0, 2)));
  const priv_is_s = m.node('priv_is_s', priv_mode.eq(m.lit(1, 2)));
  const priv_is_m = m.node('priv_is_m', priv_mode.eq(m.lit(3, 2)));
  const satp_translate = m.node('satp_translate', satp_mode_sv32.and(priv_is_m.not().asUInt()).asUInt());
  const sum_enabled = m.node(
    'sum_enabled',
    csr_read_data2.or(csr_read_data4).and(m.lit(0x40000, 32)).neq(m.lit(0, 32))
  );
  const mxr_enabled = m.node(
    'mxr_enabled',
    csr_read_data2.or(csr_read_data4).and(m.lit(0x80000, 32)).neq(m.lit(0, 32))
  );

  // Sv32 instruction translation (for instruction fetch at PC).
  const inst_vaddr = m.node('inst_vaddr', pc);
  const inst_ptw_addr1_calc = m.node(
    'inst_ptw_addr1_calc',
    satp_root_base.add(m.lit(0, 20).cat(inst_vaddr.bits(31, 22)).cat(m.lit(0, 2))).bits(31, 0)
  );
  const inst_l0_base = m.node('inst_l0_base', inst_ptw_pte1.bits(29, 10).cat(m.lit(0, 12)));
  const inst_ptw_addr0_calc = m.node(
    'inst_ptw_addr0_calc',
    inst_l0_base.add(m.lit(0, 20).cat(inst_vaddr.bits(21, 12)).cat(m.lit(0, 2))).bits(31, 0)
  );
  const inst_pte1_leaf = m.node(
    'inst_pte1_leaf',
    inst_ptw_pte1
      .bits(0)
      .and(inst_ptw_pte1.bits(1).or(inst_ptw_pte1.bits(3)).asUInt())
      .asUInt()
  );
  const inst_pte1_next = m.node(
    'inst_pte1_next',
    inst_ptw_pte1
      .bits(0)
      .and(inst_ptw_pte1.bits(1).or(inst_ptw_pte1.bits(3)).asUInt().not().asUInt())
      .asUInt()
  );
  const inst_pte0_leaf = m.node(
    'inst_pte0_leaf',
    inst_pte1_next
      .and(inst_ptw_pte0.bits(0))
      .asUInt()
      .and(inst_ptw_pte0.bits(1).or(inst_ptw_pte0.bits(3)).asUInt())
      .asUInt()
  );
  const inst_walk_ok = m.node('inst_walk_ok', inst_pte1_leaf.or(inst_pte0_leaf).asUInt());
  const inst_walk_pte = m.node('inst_walk_pte', inst_pte1_leaf.mux(inst_ptw_pte1, inst_ptw_pte0));
  const inst_walk_ppn = m.node(
    'inst_walk_ppn',
    inst_pte1_leaf.mux(inst_ptw_pte1.bits(29, 20).cat(inst_vaddr.bits(21, 12)), inst_ptw_pte0.bits(29, 10))
  );
  const inst_translated = m.node('inst_translated', inst_tlb_hit.or(inst_walk_ok));
  const inst_eff_ppn = m.node('inst_eff_ppn', inst_tlb_hit.mux(inst_tlb_ppn, inst_walk_ppn));
  const inst_eff_perm_x = m.node('inst_eff_perm_x', inst_tlb_hit.mux(inst_tlb_perm_x, inst_walk_pte.bits(3)));
  const inst_eff_perm_u = m.node('inst_eff_perm_u', inst_tlb_hit.mux(inst_tlb_perm_u, inst_walk_pte.bits(4)));
  const inst_u_ok = m.node(
    'inst_u_ok',
    priv_is_u.mux(inst_eff_perm_u, priv_is_s.mux(inst_eff_perm_u.not(), m.lit(1, 1)))
  );
  const inst_perm_ok = m.node('inst_perm_ok', inst_translated.and(inst_eff_perm_x).and(inst_u_ok));
  const inst_paddr = m.node('inst_paddr', inst_eff_ppn.cat(inst_vaddr.bits(11, 0)));
  const inst_page_fault = m.node('inst_page_fault', satp_translate.and(inst_perm_ok.not()).asUInt());
  const data_ptw_addr1_calc = m.node(
    'data_ptw_addr1_calc',
    satp_root_base.add(m.lit(0, 20).cat(data_vaddr.bits(31, 22)).cat(m.lit(0, 2))).bits(31, 0)
  );
  const data_l0_base = m.node('data_l0_base', data_ptw_pte1.bits(29, 10).cat(m.lit(0, 12)));
  const data_ptw_addr0_calc = m.node(
    'data_ptw_addr0_calc',
    data_l0_base.add(m.lit(0, 20).cat(data_vaddr.bits(21, 12)).cat(m.lit(0, 2))).bits(31, 0)
  );
  const data_pte1_leaf = m.node(
    'data_pte1_leaf',
    data_ptw_pte1
      .bits(0)
      .and(data_ptw_pte1.bits(1).or(data_ptw_pte1.bits(3)).asUInt())
      .asUInt()
  );
  const data_pte1_next = m.node(
    'data_pte1_next',
    data_ptw_pte1
      .bits(0)
      .and(data_ptw_pte1.bits(1).or(data_ptw_pte1.bits(3)).asUInt().not().asUInt())
      .asUInt()
  );
  const data_pte0_leaf = m.node(
    'data_pte0_leaf',
    data_pte1_next
      .and(data_ptw_pte0.bits(0))
      .asUInt()
      .and(data_ptw_pte0.bits(1).or(data_ptw_pte0.bits(3)).asUInt())
      .asUInt()
  );
  const data_walk_ok = m.node('data_walk_ok', data_pte1_leaf.or(data_pte0_leaf).asUInt());
  const data_walk_pte = m.node('data_walk_pte', data_pte1_leaf.mux(data_ptw_pte1, data_ptw_pte0));
  const data_walk_ppn = m.node(
    'data_walk_ppn',
    data_pte1_leaf.mux(data_ptw_pte1.bits(29, 20).cat(data_vaddr.bits(21, 12)), data_ptw_pte0.bits(29, 10))
  );
  const data_translated = m.node('data_translated', data_tlb_hit.or(data_walk_ok));
  const data_eff_ppn = m.node('data_eff_ppn', data_tlb_hit.mux(data_tlb_ppn, data_walk_ppn));
  const data_eff_perm_r = m.node('data_eff_perm_r', data_tlb_hit.mux(data_tlb_perm_r, data_walk_pte.bits(1)));
  const data_eff_perm_w = m.node('data_eff_perm_w', data_tlb_hit.mux(data_tlb_perm_w, data_walk_pte.bits(2)));
  const data_eff_perm_x = m.node('data_eff_perm_x', data_tlb_hit.mux(data_tlb_perm_x, data_walk_pte.bits(3)));
  const data_eff_perm_u = m.node('data_eff_perm_u', data_tlb_hit.mux(data_tlb_perm_u, data_walk_pte.bits(4)));
  const data_need_read = m.node('data_need_read', mem_read.or(is_lr).or(is_amo_rmw));
  const data_need_write = m.node('data_need_write', mem_write.or(is_sc).or(is_amo_rmw));
  const data_read_ok = m.node('data_read_ok', data_eff_perm_r.or(mxr_enabled.and(data_eff_perm_x).asUInt()));
  const data_write_ok = m.node('data_write_ok', data_eff_perm_w);
  const data_rw_ok = m.node(
    'data_rw_ok',
    data_need_read.not().or(data_read_ok).and(data_need_write.not().or(data_write_ok))
  );
  const data_u_ok = m.node(
    'data_u_ok',
    priv_is_u.mux(data_eff_perm_u, priv_is_s.mux(data_eff_perm_u.mux(sum_enabled, m.lit(1, 1)), m.lit(1, 1)))
  );
  const data_perm_ok = m.node('data_perm_ok', data_translated.and(data_rw_ok).and(data_u_ok));
  const data_paddr = m.node('data_paddr', data_eff_ppn.cat(data_vaddr.bits(11, 0)));
  const data_page_fault = m.node(
    'data_page_fault',
    satp_translate.and(data_access_req).asUInt().and(data_perm_ok.not()).asUInt()
  );
  const data_page_fault_cause = m.node(
    'data_page_fault_cause',
    data_store_access.mux(m.lit(0xf, 32), m.lit(0xd, 32))
  );

  // CSR and SYSTEM decode
  const is_csr_instr = m.node(
    'is_csr_instr',
    opcode
      .eq(m.lit(0x73, 7))
      .and(funct3.neq(m.lit(0, 3)))
      .asUInt()
  );
  const is_system_plain = m.node(
    'is_system_plain',
    opcode
      .eq(m.lit(0x73, 7))
      .and(funct3.eq(m.lit(0, 3)))
      .asUInt()
  );
  const is_ecall = m.node('is_ecall', is_system_plain.and(inst_exec.bits(31, 20).eq(m.lit(0, 12))).asUInt());
  const is_ebreak = m.node('is_ebreak', is_system_plain.and(inst_exec.bits(31, 20).eq(m.lit(1, 12))).asUInt());
  const is_sret = m.node('is_sret', is_system_plain.and(inst_exec.bits(31, 20).eq(m.lit(0x102, 12))).asUInt());
  const is_mret = m.node('is_mret', is_system_plain.and(inst_exec.bits(31, 20).eq(m.lit(0x302, 12))).asUInt());
  const is_wfi = m.node('is_wfi', is_system_plain.and(inst_exec.bits(31, 20).eq(m.lit(0x105, 12))).asUInt());
  const is_wrs_nto = m.node(
    'is_wrs_nto',
    is_system_plain.and(inst_exec.bits(31, 20).eq(m.lit(0xd, 12))).asUInt()
  );
  const is_wrs_sto = m.node(
    'is_wrs_sto',
    is_system_plain.and(inst_exec.bits(31, 20).eq(m.lit(0x1d, 12))).asUInt()
  );
  const is_sfence_vma = m.node(
    'is_sfence_vma',
    is_system_plain
      .and(inst_exec.bits(31, 25).eq(m.lit(9, 7)))
      .asUInt()
      .and(rd.eq(m.lit(0, 5)))
      .asUInt()
  );
  const is_illegal_system_asUInt = is_ecall
    .or(is_ebreak)
    .asUInt()
    .or(is_mret)
    .asUInt()
    .or(is_sret)
    .asUInt()
    .or(is_wfi)
    .asUInt()
    .or(is_wrs_nto)
    .asUInt()
    .or(is_wrs_sto)
    .asUInt();
  const is_illegal_system = m.node(
    'is_illegal_system',
    is_system_plain.and(is_illegal_system_asUInt.or(is_sfence_vma).asUInt().not().asUInt()).asUInt()
  );
  const irq_pending_bits_match = csr_read_data13
    .and(m.lit(2, 32))
    .or(irq_software.mux(m.lit(8, 32), m.lit(0, 32)))
    .or(irq_timer.mux(m.lit(0xa0, 32), m.lit(0, 32)))
    .or(irq_external.mux(m.lit(0x200, 32), m.lit(0, 32)));
  const irq_pending_bits = m.node('irq_pending_bits', irq_pending_bits_match);
  const csr_src = m.node('csr_src', funct3.bits(2).mux(m.lit(0, 27).cat(rs1), rs1_data));
  const csr_rs1_nonzero = m.node('csr_rs1_nonzero', rs1.neq(m.lit(0, 5)));
  const effective_mideleg = m.node('effective_mideleg', csr_read_data7.and(m.lit(0xfffff777, 32)));
  const machine_irq_masked = m.node('machine_irq_masked', irq_pending_bits.and(effective_mideleg.not()));
  const super_irq_masked = m.node('super_irq_masked', irq_pending_bits.and(effective_mideleg));
  const super_sie_machine_alias_match = csr_read_data5
    .and(m.lit(2, 32))
    .neq(m.lit(0, 32))
    .mux(m.lit(8, 32), m.lit(0, 32))
    .or(csr_read_data5.and(m.lit(0x20, 32)).neq(m.lit(0, 32)).mux(m.lit(0x80, 32), m.lit(0, 32)));
  const super_sie_machine_alias = m.node(
    'super_sie_machine_alias',
    super_sie_machine_alias_match.or(
      csr_read_data5.and(m.lit(0x200, 32)).neq(m.lit(0, 32)).mux(m.lit(0x800, 32), m.lit(0, 32))
    )
  );
  const super_sie_effective = m.node('super_sie_effective', csr_read_data5.or(super_sie_machine_alias));
  const machine_enabled_interrupts = m.node(
    'machine_enabled_interrupts',
    machine_irq_masked.and(csr_read_data3)
  );
  const super_enabled_interrupts = m.node(
    'super_enabled_interrupts',
    super_irq_masked.and(super_sie_effective)
  );
  const global_mie_enabled = m.node('global_mie_enabled', csr_read_data2.and(m.lit(8, 32)).neq(m.lit(0, 32)));
  const global_sie_enabled = m.node('global_sie_enabled', csr_read_data4.and(m.lit(2, 32)).neq(m.lit(0, 32)));
  const machine_globally_enabled = m.node(
    'machine_globally_enabled',
    priv_is_m.not().asUInt().or(global_mie_enabled).asUInt()
  );
  const super_globally_enabled = m.node(
    'super_globally_enabled',
    priv_is_u.or(priv_is_s.and(global_sie_enabled).asUInt()).asUInt()
  );
  const machine_interrupt_pending = m.node(
    'machine_interrupt_pending',
    machine_globally_enabled.and(machine_enabled_interrupts.neq(m.lit(0, 32))).asUInt()
  );
  const super_interrupt_pending = m.node(
    'super_interrupt_pending',
    super_globally_enabled.and(super_enabled_interrupts.neq(m.lit(0, 32))).asUInt()
  );
  const interrupt_pending = m.node(
    'interrupt_pending',
    machine_interrupt_pending.or(super_interrupt_pending).asUInt()
  );
  const interrupt_from_supervisor = m.node(
    'interrupt_from_supervisor',
    super_interrupt_pending.and(machine_interrupt_pending.not().asUInt()).asUInt()
  );
  const selected_interrupts = m.node(
    'selected_interrupts',
    machine_interrupt_pending.mux(machine_enabled_interrupts, super_enabled_interrupts)
  );
  const sync_trap_taken = m.node(
    'sync_trap_taken',
    is_ecall
      .or(is_ebreak)
      .asUInt()
      .or(is_illegal_system)
      .asUInt()
      .or(inst_page_fault)
      .asUInt()
      .or(data_page_fault)
      .asUInt()
  );
  const ecall_cause = m.node(
    'ecall_cause',
    priv_is_u.mux(m.lit(8, 32), priv_is_s.mux(m.lit(9, 32), m.lit(0xb, 32)))
  );
  const ecall_deleg_mask = m.node(
    'ecall_deleg_mask',
    priv_is_u.mux(m.lit(0x100, 32), priv_is_s.mux(m.lit(0x200, 32), m.lit(0x800, 32)))
  );
  const ecall_delegated = m.node('ecall_delegated', csr_read_data6.and(ecall_deleg_mask).neq(m.lit(0, 32)));
  const ebreak_delegated = m.node('ebreak_delegated', csr_read_data6.and(m.lit(8, 32)).neq(m.lit(0, 32)));
  const illegal_delegated = m.node('illegal_delegated', csr_read_data6.and(m.lit(4, 32)).neq(m.lit(0, 32)));
  const inst_page_fault_delegated = m.node(
    'inst_page_fault_delegated',
    csr_read_data6.and(m.lit(0x1000, 32)).neq(m.lit(0, 32))
  );
  const load_page_fault_delegated = m.node(
    'load_page_fault_delegated',
    csr_read_data6.and(m.lit(0x2000, 32)).neq(m.lit(0, 32))
  );
  const store_page_fault_delegated = m.node(
    'store_page_fault_delegated',
    csr_read_data6.and(m.lit(0x8000, 32)).neq(m.lit(0, 32))
  );
  const data_page_fault_delegated = m.node(
    'data_page_fault_delegated',
    data_store_access.mux(store_page_fault_delegated, load_page_fault_delegated)
  );
  const sync_trap_delegated_choice = inst_page_fault.mux(
    inst_page_fault_delegated,
    data_page_fault.mux(
      data_page_fault_delegated,
      is_ecall.mux(ecall_delegated, is_ebreak.mux(ebreak_delegated, illegal_delegated))
    )
  );
  const sync_trap_delegated = m.node('sync_trap_delegated', sync_trap_delegated_choice);
  const trap_to_supervisor = m.node(
    'trap_to_supervisor',
    sync_trap_taken.and(sync_trap_delegated).asUInt().or(interrupt_from_supervisor).asUInt()
  );
  const trap_taken = m.node('trap_taken', sync_trap_taken.or(interrupt_pending).asUInt());
  const interrupt_cause_choice = selected_interrupts
    .and(m.lit(0x20, 32))
    .neq(m.lit(0, 32))
    .mux(
      m.lit(0x80000005, 32),
      selected_interrupts.and(m.lit(8, 32)).neq(m.lit(0, 32)).mux(m.lit(0x80000003, 32), m.lit(0x80000001, 32))
    );
  const interrupt_cause_choice_2 = selected_interrupts
    .and(m.lit(0x200, 32))
    .neq(m.lit(0, 32))
    .mux(
      m.lit(0x80000009, 32),
      selected_interrupts
        .and(m.lit(0x80, 32))
        .neq(m.lit(0, 32))
        .mux(m.lit(0x80000007, 32), interrupt_cause_choice)
    );
  const interrupt_cause = m.node(
    'interrupt_cause',
    selected_interrupts
      .and(m.lit(0x800, 32))
      .neq(m.lit(0, 32))
      .mux(m.lit(0x8000000b, 32), interrupt_cause_choice_2)
  );
  const csr_write_data2_choice = inst_page_fault.mux(
    m.lit(0xc, 32),
    data_page_fault.mux(
      data_page_fault_cause,
      is_illegal_system.mux(m.lit(2, 32), is_ebreak.mux(m.lit(3, 32), ecall_cause))
    )
  );
  const trap_cause = m.node('trap_cause', interrupt_pending.mux(interrupt_cause, csr_write_data2_choice));
  const trap_tval = m.node(
    'trap_tval',
    inst_page_fault.mux(
      inst_vaddr,
      data_page_fault.mux(data_vaddr, is_illegal_system.mux(inst_exec, m.lit(0, 32)))
    )
  );
  const csr_addr_choice = trap_taken.mux(
    trap_to_supervisor.mux(m.lit(0x105, 12), m.lit(0x305, 12)),
    is_mret.mux(m.lit(0x341, 12), is_sret.mux(m.lit(0x141, 12), inst_exec.bits(31, 20)))
  );
  const csr_read_selected_choice = csr_addr_choice
    .eq(m.lit(0x344, 12))
    .mux(
      irq_pending_bits,
      csr_addr_choice.eq(m.lit(0x144, 12)).mux(irq_pending_bits.and(effective_mideleg), csr_read_data)
    );
  const csr_read_selected = m.node(
    'csr_read_selected',
    csr_addr_choice
      .eq(m.lit(0xc20, 12))
      .mux(vec_vl, csr_addr_choice.eq(m.lit(0xc21, 12)).mux(vec_vtype, csr_read_selected_choice))
  );
  const csr_instr_write_data_2 = funct3
    .eq(m.lit(6, 3))
    .mux(
      csr_read_selected.or(csr_src),
      funct3.eq(m.lit(7, 3)).mux(csr_read_selected.and(csr_src.not()), csr_read_selected)
    );
  const csr_instr_write_data_3 = funct3
    .eq(m.lit(2, 2))
    .mux(
      csr_read_selected.or(csr_src),
      funct3
        .eq(m.lit(3, 2))
        .mux(csr_read_selected.and(csr_src.not()), funct3.eq(m.lit(5, 3)).mux(csr_src, csr_instr_write_data_2))
    );
  const csr_instr_write_data = m.node(
    'csr_instr_write_data',
    funct3.eq(m.lit(1, 1)).mux(csr_src, csr_instr_write_data_3)
  );
  const csr_instr_write_we_2 = funct3
    .eq(m.lit(5, 3))
    .mux(
      m.lit(1, 1),
      funct3.eq(m.lit(6, 3)).mux(csr_rs1_nonzero, funct3.eq(m.lit(7, 3)).mux(csr_rs1_nonzero, m.lit(0, 1)))
    );
  const csr_instr_write_we_3 = funct3
    .eq(m.lit(1, 1))
    .mux(
      m.lit(1, 1),
      funct3
        .eq(m.lit(2, 2))
        .mux(csr_rs1_nonzero, funct3.eq(m.lit(3, 2)).mux(csr_rs1_nonzero, csr_instr_write_we_2))
    );
  const csr_instr_write_we = m.node('csr_instr_write_we', is_csr_instr.and(csr_instr_write_we_3).asUInt());
  const is_vl_csr_instr = m.node(
    'is_vl_csr_instr',
    is_csr_instr.and(inst_exec.bits(31, 20).eq(m.lit(0xc20, 12))).asUInt()
  );
  const is_vtype_csr_instr = m.node(
    'is_vtype_csr_instr',
    is_csr_instr.and(inst_exec.bits(31, 20).eq(m.lit(0xc21, 12))).asUInt()
  );
  const is_vector_csr_instr = m.node('is_vector_csr_instr', is_vl_csr_instr.or(is_vtype_csr_instr).asUInt());
  const satp_write = m.node(
    'satp_write',
    is_csr_instr
      .and(csr_instr_write_we)
      .asUInt()
      .and(inst_exec.bits(31, 20).eq(m.lit(0x180, 12)))
      .asUInt()
  );
  const old_mie_to_mpie = m.node(
    'old_mie_to_mpie',
    csr_read_data2.and(m.lit(8, 32)).eq(m.lit(0, 32)).mux(m.lit(0, 32), m.lit(0x80, 32))
  );
  const old_mpie_to_mie = m.node(
    'old_mpie_to_mie',
    csr_read_data2.and(m.lit(0x80, 32)).eq(m.lit(0, 32)).mux(m.lit(0, 32), m.lit(8, 32))
  );
  const trap_mpp = m.node(
    'trap_mpp',
    priv_mode
      .eq(m.lit(3, 2))
      .mux(m.lit(0x1800, 32), priv_mode.eq(m.lit(1, 2)).mux(m.lit(0x800, 32), m.lit(0, 32)))
  );
  const trap_mstatus = m.node(
    'trap_mstatus',
    csr_read_data2.and(m.lit(0xffffe777, 32)).or(old_mie_to_mpie).or(trap_mpp)
  );
  const mret_mstatus = m.node(
    'mret_mstatus',
    csr_read_data2.and(m.lit(0xffffe777, 32)).or(old_mpie_to_mie).or(m.lit(0x80, 32))
  );
  const old_sie_to_spie = m.node(
    'old_sie_to_spie',
    csr_read_data4.and(m.lit(2, 32)).eq(m.lit(0, 32)).mux(m.lit(0, 32), m.lit(0x20, 32))
  );
  const old_spie_to_sie = m.node(
    'old_spie_to_sie',
    csr_read_data4.and(m.lit(0x20, 32)).eq(m.lit(0, 32)).mux(m.lit(0, 32), m.lit(2, 32))
  );
  const trap_spp = m.node('trap_spp', priv_mode.eq(m.lit(0, 2)).mux(m.lit(0, 32), m.lit(0x100, 32)));
  const trap_sstatus = m.node(
    'trap_sstatus',
    csr_read_data4.and(m.lit(0xfffffedd, 32)).or(old_sie_to_spie).or(trap_spp)
  );
  const sret_sstatus = m.node(
    'sret_sstatus',
    csr_read_data4.and(m.lit(0xfffffedd, 32)).or(old_spie_to_sie).or(m.lit(0x20, 32))
  );
  const mret_target_mode = m.node('mret_target_mode', csr_read_data2.bits(12, 11));
  const sret_target_mode = m.node(
    'sret_target_mode',
    csr_read_data4.and(m.lit(0x100, 32)).eq(m.lit(0, 32)).mux(m.lit(0, 2), m.lit(1, 2))
  );
  const trap_target_mode = m.node('trap_target_mode', trap_to_supervisor.mux(m.lit(1, 2), m.lit(3, 2)));
  const ret_target_mode = m.node('ret_target_mode', is_mret.mux(mret_target_mode, sret_target_mode));
  const trap_or_ret = m.node('trap_or_ret', trap_taken.or(is_mret).asUInt().or(is_sret).asUInt());
  const jal_target = m.node('jal_target', pc.add(imm).bits(31, 0));
  const trap_vector = m.node('trap_vector', trap_to_supervisor.mux(csr_read_data10, csr_read_data9));
  const ret_vector = m.node('ret_vector', is_mret.mux(csr_read_data11, csr_read_data12));
  const trap_target = m.node('trap_target', trap_vector.and(m.lit(0xfffffffc, 32)));

  // Clock and reset to sequential components
  pc_reg.field('clk').connect(clk);
  regfile.field('clk').connect(clk);
  fp_regfile.field('clk').connect(clk);
  vregfile.field('clk').connect(clk);
  vec_csrfile.field('clk').connect(clk);
  csrfile.field('clk').connect(clk);
  reservation.field('clk').connect(clk);
  priv_mode_reg.field('clk').connect(clk);
  itlb.field('clk').connect(clk);
  dtlb.field('clk').connect(clk);
  pc_reg.field('rst').connect(rst);
  regfile.field('rst').connect(rst);
  fp_regfile.field('rst').connect(rst);
  vregfile.field('rst').connect(rst);
  vec_csrfile.field('rst').connect(rst);
  csrfile.field('rst').connect(rst);
  reservation.field('rst').connect(rst);
  priv_mode_reg.field('rst').connect(rst);
  itlb.field('rst').connect(rst);
  dtlb.field('rst').connect(rst);

  // PC connections
  pc_reg.field('pc_next').connect(pc_next);
  pc.connect(pc_reg.field('pc'));

  // Instruction to decoder and immediate generator
  c_decoder.field('inst_word').connect(inst_data);
  inst_exec.connect(c_decoder.field('inst_out'));
  inst_pc_step.connect(c_decoder.field('pc_step'));
  decoder.field('inst').connect(inst_exec);
  imm_gen.field('inst').connect(inst_exec);

  // Decoder outputs to internal wires
  opcode.connect(decoder.field('opcode'));
  rd.connect(decoder.field('rd'));
  funct3.connect(decoder.field('funct3'));
  rs1.connect(decoder.field('rs1'));
  rs2.connect(decoder.field('rs2'));
  funct7.connect(decoder.field('funct7'));
  reg_write.connect(decoder.field('reg_write'));
  mem_read.connect(decoder.field('mem_read'));
  mem_write.connect(decoder.field('mem_write'));
  mem_to_reg.connect(decoder.field('mem_to_reg'));
  alu_src.connect(decoder.field('alu_src'));
  branch.connect(decoder.field('branch'));
  jump.connect(decoder.field('jump'));
  jalr.connect(decoder.field('jalr'));
  alu_op.connect(decoder.field('alu_op'));

  // Immediate generator output
  imm.connect(imm_gen.field('imm'));

  // Register file connections
  regfile.field('rs1_addr').connect(rs1);
  regfile.field('rs2_addr').connect(rs2);
  regfile.field('rs3_addr').connect(rd);
  regfile.field('rd_addr').connect(rd);
  regfile.field('rd_data').connect(rd_data);
  regfile.field('rd_we').connect(reg_write_final);
  regfile.field('forwarding_en').connect(regfile_forwarding_en);
  regfile.field('debug_raddr').connect(debug_reg_addr);
  rs1_data.connect(regfile.field('rs1_data'));
  rs2_data.connect(regfile.field('rs2_data'));
  rd_lookup_data.connect(regfile.field('rs3_data'));
  debug_reg_data.connect(regfile.field('debug_rdata'));

  // FP register file connections
  fp_regfile.field('rs1_addr').connect(rs1);
  fp_regfile.field('rs2_addr').connect(rs2);
  fp_regfile.field('rs3_addr').connect(fp_rs3_addr);
  fp_regfile.field('rd_addr').connect(rd);
  fp_regfile.field('rd_data').connect(fp_rd_data);
  fp_regfile.field('rd_we').connect(fp_reg_write);
  fp_regfile.field('rd_data64').connect(fp_rd_data64);
  fp_regfile.field('rd_we64').connect(fp_reg_write64);
  fp_rs1_data.connect(fp_regfile.field('rs1_data'));
  fp_rs2_data.connect(fp_regfile.field('rs2_data'));
  fp_rs3_data.connect(fp_regfile.field('rs3_data'));
  fp_rs1_data64.connect(fp_regfile.field('rs1_data64'));
  fp_rs2_data64.connect(fp_regfile.field('rs2_data64'));
  fp_rs3_data64.connect(fp_regfile.field('rs3_data64'));

  // Vector register file connections
  vregfile.field('rs1_addr').connect(rs1);
  vregfile.field('rs2_addr').connect(rs2);
  vregfile.field('rd_addr_read').connect(rd);
  vregfile.field('rd_addr').connect(rd);
  vregfile.field('rd_lane0_in').connect(v_rd_lane0_in);
  vregfile.field('rd_lane1_in').connect(v_rd_lane1_in);
  vregfile.field('rd_lane2_in').connect(v_rd_lane2_in);
  vregfile.field('rd_lane3_in').connect(v_rd_lane3_in);
  vregfile.field('rd_we').connect(v_rd_we);
  v_rs1_lane0.connect(vregfile.field('rs1_lane0'));
  v_rs1_lane1.connect(vregfile.field('rs1_lane1'));
  v_rs1_lane2.connect(vregfile.field('rs1_lane2'));
  v_rs1_lane3.connect(vregfile.field('rs1_lane3'));
  v_rs2_lane0.connect(vregfile.field('rs2_lane0'));
  v_rs2_lane1.connect(vregfile.field('rs2_lane1'));
  v_rs2_lane2.connect(vregfile.field('rs2_lane2'));
  v_rs2_lane3.connect(vregfile.field('rs2_lane3'));
  v_rd_lane0.connect(vregfile.field('rd_lane0'));
  v_rd_lane1.connect(vregfile.field('rd_lane1'));
  v_rd_lane2.connect(vregfile.field('rd_lane2'));
  v_rd_lane3.connect(vregfile.field('rd_lane3'));

  // Vector control CSR state
  vec_csrfile.field('vl_write_data').connect(vec_vl_write_data);
  vec_csrfile.field('vl_write_we').connect(vec_vl_write_we);
  vec_csrfile.field('vtype_write_data').connect(vec_vtype_write_data);
  vec_csrfile.field('vtype_write_we').connect(vec_vtype_write_we);
  vec_vl.connect(vec_csrfile.field('vl'));
  vec_vtype.connect(vec_csrfile.field('vtype'));

  // CSR file connections
  csrfile.field('read_addr').connect(csr_addr);
  csrfile.field('read_addr2').connect(csr_addr2);
  csrfile.field('read_addr3').connect(csr_addr3);
  csrfile.field('read_addr4').connect(csr_addr4);
  csrfile.field('read_addr5').connect(csr_addr5);
  csrfile.field('read_addr6').connect(csr_addr6);
  csrfile.field('read_addr7').connect(csr_addr7);
  csrfile.field('read_addr8').connect(csr_addr8);
  csrfile.field('read_addr9').connect(csr_addr9);
  csrfile.field('read_addr10').connect(csr_addr10);
  csrfile.field('read_addr11').connect(csr_addr11);
  csrfile.field('read_addr12').connect(csr_addr12);
  csrfile.field('read_addr13').connect(csr_addr13);
  csr_read_data.connect(csrfile.field('read_data'));
  csr_read_data2.connect(csrfile.field('read_data2'));
  csr_read_data3.connect(csrfile.field('read_data3'));
  csr_read_data4.connect(csrfile.field('read_data4'));
  csr_read_data5.connect(csrfile.field('read_data5'));
  csr_read_data6.connect(csrfile.field('read_data6'));
  csr_read_data7.connect(csrfile.field('read_data7'));
  csr_read_data8.connect(csrfile.field('read_data8'));
  csr_read_data9.connect(csrfile.field('read_data9'));
  csr_read_data10.connect(csrfile.field('read_data10'));
  csr_read_data11.connect(csrfile.field('read_data11'));
  csr_read_data12.connect(csrfile.field('read_data12'));
  csr_read_data13.connect(csrfile.field('read_data13'));
  csrfile.field('write_addr').connect(csr_write_addr);
  csrfile.field('write_data').connect(csr_write_data);
  csrfile.field('write_we').connect(csr_write_we);
  csrfile.field('write_addr2').connect(csr_write_addr2);
  csrfile.field('write_data2').connect(csr_write_data2);
  csrfile.field('write_we2').connect(csr_write_we2);
  csrfile.field('write_addr3').connect(csr_write_addr3);
  csrfile.field('write_data3').connect(csr_write_data3);
  csrfile.field('write_we3').connect(csr_write_we3);
  csrfile.field('write_addr4').connect(csr_write_addr4);
  csrfile.field('write_data4').connect(csr_write_data4);
  csrfile.field('write_we4').connect(csr_write_we4);

  // Atomic reservation state
  reservation.field('set').connect(reservation_set);
  reservation.field('clear').connect(reservation_clear);
  reservation.field('set_addr').connect(reservation_set_addr);
  reservation_valid.connect(reservation.field('valid'));
  reservation_addr.connect(reservation.field('addr'));
  priv_mode_reg.field('mode_next').connect(priv_mode_next);
  priv_mode_reg.field('mode_we').connect(priv_mode_we);
  priv_mode.connect(priv_mode_reg.field('mode'));

  // Sv32 TLBs
  itlb.field('lookup_en').connect(inst_tlb_lookup_en);
  itlb.field('lookup_vpn').connect(inst_tlb_lookup_vpn);
  itlb.field('lookup_root_ppn').connect(inst_tlb_lookup_root);
  itlb.field('fill_en').connect(inst_tlb_fill_en);
  itlb.field('fill_vpn').connect(inst_tlb_fill_vpn);
  itlb.field('fill_root_ppn').connect(inst_tlb_fill_root);
  itlb.field('fill_ppn').connect(inst_tlb_fill_ppn);
  itlb.field('fill_perm_r').connect(inst_tlb_fill_perm_r);
  itlb.field('fill_perm_w').connect(inst_tlb_fill_perm_w);
  itlb.field('fill_perm_x').connect(inst_tlb_fill_perm_x);
  itlb.field('fill_perm_u').connect(inst_tlb_fill_perm_u);
  itlb.field('flush').connect(tlb_flush_all);
  inst_tlb_hit.connect(itlb.field('hit'));
  inst_tlb_ppn.connect(itlb.field('ppn'));
  inst_tlb_perm_r.connect(itlb.field('perm_r'));
  inst_tlb_perm_w.connect(itlb.field('perm_w'));
  inst_tlb_perm_x.connect(itlb.field('perm_x'));
  inst_tlb_perm_u.connect(itlb.field('perm_u'));
  dtlb.field('lookup_en').connect(data_tlb_lookup_en);
  dtlb.field('lookup_vpn').connect(data_tlb_lookup_vpn);
  dtlb.field('lookup_root_ppn').connect(data_tlb_lookup_root);
  dtlb.field('fill_en').connect(data_tlb_fill_en);
  dtlb.field('fill_vpn').connect(data_tlb_fill_vpn);
  dtlb.field('fill_root_ppn').connect(data_tlb_fill_root);
  dtlb.field('fill_ppn').connect(data_tlb_fill_ppn);
  dtlb.field('fill_perm_r').connect(data_tlb_fill_perm_r);
  dtlb.field('fill_perm_w').connect(data_tlb_fill_perm_w);
  dtlb.field('fill_perm_x').connect(data_tlb_fill_perm_x);
  dtlb.field('fill_perm_u').connect(data_tlb_fill_perm_u);
  dtlb.field('flush').connect(tlb_flush_all);
  data_tlb_hit.connect(dtlb.field('hit'));
  data_tlb_ppn.connect(dtlb.field('ppn'));
  data_tlb_perm_r.connect(dtlb.field('perm_r'));
  data_tlb_perm_w.connect(dtlb.field('perm_w'));
  data_tlb_perm_x.connect(dtlb.field('perm_x'));
  data_tlb_perm_u.connect(dtlb.field('perm_u'));

  // ALU connections
  alu.field('a').connect(alu_a);
  alu.field('b').connect(alu_b);
  alu.field('op').connect(alu_op);
  alu_result.connect(alu.field('result'));
  alu_zero.connect(alu.field('zero'));

  // Branch condition connections
  branch_cond.field('rs1_data').connect(rs1_data);
  branch_cond.field('rs2_data').connect(rs2_data);
  branch_cond.field('funct3').connect(funct3);
  branch_taken.connect(branch_cond.field('branch_taken'));

  // Debug outputs from register file
  debug_x1.connect(regfile.field('debug_x1'));
  debug_x2.connect(regfile.field('debug_x2'));
  debug_x10.connect(regfile.field('debug_x10'));
  debug_x11.connect(regfile.field('debug_x11'));

  // PC write enable connection
  pc_reg.field('pc_we').connect(pc_we);

  // PC write enable - always 1 for single-cycle CPU
  pc_we.connect(m.lit(1, 1));
  regfile_forwarding_en.connect(m.lit(0, 1));

  // PC + 4 for sequential execution and return address
  pc_plus4.connect(pc.add(inst_pc_step));

  // Branch target = PC + immediate
  branch_target.connect(pc.add(imm));
  const jalr_target_enabled = rs1_data.add(imm).and(m.lit(0xfffffffe, 32));

  // JALR target = rs1 + immediate with LSB cleared
  jalr_target.connect(jalr_target_enabled);
  alu_a.connect(opcode.eq(m.lit(0x17, 7)).mux(pc, rs1_data));
  alu_b.connect(alu_src.mux(imm, rs2_data));

  // RV32F subset decode
  fp_rs3_addr.connect(inst_exec.bits(31, 27));
  inst_tlb_lookup_en.connect(satp_translate);
  inst_tlb_lookup_vpn.connect(inst_vaddr.bits(31, 12));
  inst_tlb_lookup_root.connect(csr_read_data8.bits(19, 0));
  inst_tlb_fill_en.connect(satp_translate.and(inst_tlb_hit.not()).asUInt().and(inst_walk_ok).asUInt());
  inst_tlb_fill_vpn.connect(inst_vaddr.bits(31, 12));
  inst_tlb_fill_root.connect(csr_read_data8.bits(19, 0));
  inst_tlb_fill_ppn.connect(inst_walk_ppn);
  inst_tlb_fill_perm_r.connect(inst_walk_pte.bits(1));
  inst_tlb_fill_perm_w.connect(inst_walk_pte.bits(2));
  inst_tlb_fill_perm_x.connect(inst_walk_pte.bits(3));
  inst_tlb_fill_perm_u.connect(inst_walk_pte.bits(4));
  data_tlb_lookup_en.connect(satp_translate.and(data_access_req).asUInt());
  data_tlb_lookup_vpn.connect(data_vaddr.bits(31, 12));
  data_tlb_lookup_root.connect(csr_read_data8.bits(19, 0));
  data_tlb_fill_en.connect(
    satp_translate.and(data_access_req).asUInt().and(data_tlb_hit.not()).asUInt().and(data_walk_ok).asUInt()
  );
  data_tlb_fill_vpn.connect(data_vaddr.bits(31, 12));
  data_tlb_fill_root.connect(csr_read_data8.bits(19, 0));
  data_tlb_fill_ppn.connect(data_walk_ppn);
  data_tlb_fill_perm_r.connect(data_walk_pte.bits(1));
  data_tlb_fill_perm_w.connect(data_walk_pte.bits(2));
  data_tlb_fill_perm_x.connect(data_walk_pte.bits(3));
  data_tlb_fill_perm_u.connect(data_walk_pte.bits(4));
  csr_addr.connect(csr_addr_choice);
  csr_addr2.connect(m.lit(0x300, 12));
  csr_addr3.connect(m.lit(0x304, 12));
  csr_addr4.connect(m.lit(0x100, 12));
  csr_addr5.connect(m.lit(0x104, 12));
  csr_addr6.connect(m.lit(0x302, 12));
  csr_addr7.connect(m.lit(0x303, 12));
  csr_addr8.connect(m.lit(0x180, 12));
  csr_addr9.connect(m.lit(0x305, 12));
  csr_addr10.connect(m.lit(0x105, 12));
  csr_addr11.connect(m.lit(0x341, 12));
  csr_addr12.connect(m.lit(0x141, 12));
  csr_addr13.connect(m.lit(0x144, 12));
  tlb_flush_all.connect(is_sfence_vma.or(satp_write).asUInt());
  const csr_write_addr_choice = trap_taken.mux(
    trap_to_supervisor.mux(m.lit(0x141, 12), m.lit(0x341, 12)),
    is_mret.mux(m.lit(0x300, 12), is_sret.mux(m.lit(0x100, 12), inst_exec.bits(31, 20)))
  );
  csr_write_addr.connect(csr_write_addr_choice);
  csr_write_data.connect(
    trap_taken.mux(pc, is_mret.mux(mret_mstatus, is_sret.mux(sret_sstatus, csr_instr_write_data)))
  );
  csr_write_we.connect(
    trap_or_ret.mux(m.lit(1, 1), csr_instr_write_we.and(is_vector_csr_instr.not().asUInt()).asUInt())
  );
  csr_write_addr2.connect(trap_to_supervisor.mux(m.lit(0x142, 12), m.lit(0x342, 12)));
  csr_write_data2.connect(trap_cause);
  csr_write_we2.connect(trap_taken);
  csr_write_addr3.connect(trap_to_supervisor.mux(m.lit(0x100, 12), m.lit(0x300, 12)));
  csr_write_data3.connect(trap_to_supervisor.mux(trap_sstatus, trap_mstatus));
  csr_write_we3.connect(trap_taken);
  csr_write_addr4.connect(trap_to_supervisor.mux(m.lit(0x143, 12), m.lit(0x343, 12)));
  csr_write_data4.connect(trap_tval);
  csr_write_we4.connect(trap_taken);
  vec_vl_write_data.connect(is_vsetvli.mux(vsetvli_new_vl, csr_instr_write_data));
  vec_vtype_write_data.connect(is_vsetvli.mux(vsetvli_new_vtype, csr_instr_write_data));
  vec_vl_write_we.connect(
    is_vsetvli
      .or(is_vl_csr_instr.and(csr_instr_write_we).asUInt())
      .asUInt()
      .and(trap_taken.not().asUInt())
      .asUInt()
  );
  vec_vtype_write_we.connect(
    is_vsetvli
      .or(is_vtype_csr_instr.and(csr_instr_write_we).asUInt())
      .asUInt()
      .and(trap_taken.not().asUInt())
      .asUInt()
  );
  priv_mode_we.connect(trap_taken.or(is_mret).asUInt().or(is_sret).asUInt());
  priv_mode_next.connect(trap_taken.mux(trap_target_mode, ret_target_mode));
  const pc_next_choice = jump.mux(
    jalr.mux(jalr_target_enabled.bits(31, 0), jal_target),
    branch.and(branch_taken).mux(pc.add(imm).bits(31, 0), pc.add(inst_pc_step).bits(31, 0))
  );
  pc_next.connect(trap_taken.mux(trap_target, is_mret.or(is_sret).asUInt().mux(ret_vector, pc_next_choice)));
  const rd_data_choice = is_fcvt_w_d.mux(
    fcvt_w_d_result,
    is_fcvt_wu_d.mux(
      fcvt_wu_d_result,
      mem_to_reg.mux(data_rdata, jump.mux(pc.add(inst_pc_step).bits(31, 0), alu_result))
    )
  );
  const rd_data_choice_2 = is_fclass_s.mux(
    fp_class_result,
    is_fclass_d.mux(
      fp64_class_result,
      is_fcvt_w_s.mux(fcvt_w_s_result, is_fcvt_wu_s.mux(fcvt_wu_s_result, rd_data_choice))
    )
  );
  const rd_data_choice_3 = is_csr_instr.mux(
    csr_read_selected,
    is_fmv_x_w.mux(fp_rs1_data, is_fcmp_s.mux(fp_cmp_result, is_fcmp_d.mux(fp_cmp_d_result, rd_data_choice_2)))
  );
  rd_data.connect(
    is_amo.mux(amo_rd_data, is_vsetvli.or(is_vmv_x_s).asUInt().mux(v_scalar_result, rd_data_choice_3))
  );
  const fp_rd_data_choice = is_d_arith.mux(
    d_alu_result64.bits(31, 0),
    is_fcvt_s_d.mux(fcvt_s_d_result, is_fcvt_s_w.or(is_fcvt_s_wu).asUInt().mux(fcvt_s_w_result, rs1_data))
  );
  const fp_rd_data_choice_2 = is_fminmax_s.mux(
    fp_minmax_result,
    is_fsgnj_d.mux(
      fsgnj_d_result64.bits(31, 0),
      is_fminmax_d.mux(fp64_minmax_result.bits(31, 0), fp_rd_data_choice)
    )
  );
  const fp_rd_data_choice_3 = is_fp_load.mux(data_rdata, is_fsgnj_s.mux(fsgnj_result, fp_rd_data_choice_2));
  fp_rd_data.connect(fp_rd_data_choice_3);
  const fp_rd_data64_choice = is_fsgnj_d.mux(
    fsgnj_d_result64,
    is_fminmax_d.mux(
      fp64_minmax_result,
      is_d_arith.mux(d_alu_result64, m.lit(0xffffffff, 32).cat(fp_rd_data_choice_3))
    )
  );
  fp_rd_data64.connect(
    is_fcvt_d_s.mux(
      fcvt_d_s_result64,
      is_fcvt_d_w.or(is_fcvt_d_wu).asUInt().mux(fcvt_d_w_result64, fp_rd_data64_choice)
    )
  );
  v_rd_lane0_in.connect(
    is_vmv_s_x.mux(rs1_data, v_all_lane_write.and(v_lane0_active).asUInt().mux(v_lane0_all_next, v_rd_lane0))
  );
  v_rd_lane1_in.connect(v_all_lane_write.and(v_lane1_active).asUInt().mux(v_lane1_all_next, v_rd_lane1));
  v_rd_lane2_in.connect(v_all_lane_write.and(v_lane2_active).asUInt().mux(v_lane2_all_next, v_rd_lane2));
  v_rd_lane3_in.connect(v_all_lane_write.and(v_lane3_active).asUInt().mux(v_lane3_all_next, v_rd_lane3));
  v_rd_we.connect(v_all_lane_write.or(is_vmv_s_x).asUInt().and(trap_taken.not().asUInt()).asUInt());
  fp_reg_write.connect(is_fp_reg_write_op.and(trap_taken.not().asUInt()).asUInt());
  fp_reg_write64.connect(is_fp_reg_write64_op.and(trap_taken.not().asUInt()).asUInt());
  reg_write_final.connect(
    reg_write.or(is_amo).or(is_vsetvli).or(is_vmv_x_s).or(is_fp_int_write).and(trap_taken.not().asUInt())
  );
  const mem_read_final_enabled = mem_read.and(trap_taken.not().asUInt());
  mem_read_final.connect(mem_read_final_enabled);
  const mem_write_final_enabled = mem_write.and(trap_taken.not().asUInt());
  mem_write_final.connect(mem_write_final_enabled);
  reservation_set.connect(is_lr.and(trap_taken.not().asUInt()).asUInt());
  reservation_clear.connect(
    is_sc.or(is_amo_rmw).asUInt().or(mem_write_final_enabled).asUInt().and(trap_taken.not().asUInt()).asUInt()
  );
  reservation_set_addr.connect(rs1_data);

  // Output connections
  inst_addr.connect(satp_translate.mux(inst_paddr, pc));
  inst_ptw_addr1.connect(inst_ptw_addr1_calc);
  inst_ptw_addr0.connect(inst_ptw_addr0_calc);
  data_addr.connect(satp_translate.and(data_access_req).asUInt().mux(data_paddr, data_vaddr));
  data_ptw_addr1.connect(data_ptw_addr1_calc);
  data_ptw_addr0.connect(data_ptw_addr0_calc);
  data_wdata.connect(is_amo_rmw.mux(amo_new_data, is_fp_store.mux(fp_rs2_data, rs2_data)));
  const data_we_choice = is_amo.mux(
    amo_mem_write.and(trap_taken.not().asUInt()).asUInt().and(data_page_fault.not().asUInt()).asUInt(),
    mem_write_final_enabled.and(data_page_fault.not().asUInt())
  );
  data_we.connect(data_we_choice);
  const data_re_choice = is_amo.mux(
    amo_mem_read.and(trap_taken.not().asUInt()).asUInt().and(data_page_fault.not().asUInt()).asUInt(),
    mem_read_final_enabled.and(data_page_fault.not().asUInt())
  );
  data_re.connect(data_re_choice);
  data_funct3.connect(is_amo.mux(m.lit(2, 3), funct3));
  debug_pc.connect(pc);
  debug_inst.connect(inst_exec);
});
