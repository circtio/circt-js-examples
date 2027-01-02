// CPU from circt-rb-examples, riscv/hdl/pipeline/cpu.rb.

import { defineModule } from '@circt/circt';
import { ALU } from './alu.mjs';
import { AtomicReservation } from './atomic-reservation.mjs';
import { CompressedDecoder } from './compressed-decoder.mjs';
import { CSRFile } from './csr-file.mjs';
import { Decoder } from './decoder.mjs';
import { FPRegisterFile } from './fp-register-file.mjs';
import { ImmGen } from './imm-gen.mjs';
import { EXMEMReg } from './pipeline-ex-mem-reg.mjs';
import { ForwardingUnit } from './pipeline-forwarding-unit.mjs';
import { HazardUnit } from './pipeline-hazard-unit.mjs';
import { IDEXReg } from './pipeline-id-ex-reg.mjs';
import { IFIDReg } from './pipeline-if-id-reg.mjs';
import { MEMWBReg } from './pipeline-mem-wb-reg.mjs';
import { PrivModeReg } from './priv-mode-reg.mjs';
import { ProgramCounter } from './program-counter.mjs';
import { RegisterFile } from './register-file.mjs';
import { Sv32Tlb } from './sv32-tlb.mjs';
import { VectorCSRFile } from './vector-csr-file.mjs';
import { VectorRegisterFile } from './vector-register-file.mjs';

export const PipelineCPU = defineModule('riscv_pipelined_cpu', (m) => {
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

  const current_pc = m.wire('current_pc', 32);
  const next_pc = m.wire('next_pc', 32);
  const pc_we = m.wire('pc_we', 1);
  const if_inst_decoded = m.wire('if_inst_decoded', 32);
  const if_inst_pc_step = m.wire('if_inst_pc_step', 32);
  const if_id_inst_in = m.wire('if_id_inst_in', 32);
  const id_pc = m.wire('id_pc', 32);
  const id_inst = m.wire('id_inst', 32);
  const id_pc_plus4 = m.wire('id_pc_plus4', 32);
  const id_inst_page_fault = m.wire('id_inst_page_fault', 1);
  const id_rs1_addr = m.wire('id_rs1_addr', 5);
  const id_rs2_addr = m.wire('id_rs2_addr', 5);
  const id_rs3_addr = m.wire('id_rs3_addr', 5);
  const id_rd_addr = m.wire('id_rd_addr', 5);
  const id_opcode = m.wire('id_opcode', 7);
  const id_funct3 = m.wire('id_funct3', 3);
  const id_funct7 = m.wire('id_funct7', 7);
  const id_alu_op = m.wire('id_alu_op', 6);
  const id_alu_src = m.wire('id_alu_src', 1);
  const id_reg_write = m.wire('id_reg_write', 1);
  const id_mem_read = m.wire('id_mem_read', 1);
  const id_mem_write = m.wire('id_mem_write', 1);
  const id_mem_to_reg = m.wire('id_mem_to_reg', 1);
  const id_branch = m.wire('id_branch', 1);
  const id_jump = m.wire('id_jump', 1);
  const id_jalr = m.wire('id_jalr', 1);
  const id_imm = m.wire('id_imm', 32);
  const id_rs1_data = m.wire('id_rs1_data', 32);
  const id_rs2_data = m.wire('id_rs2_data', 32);
  const id_rs3_data = m.wire('id_rs3_data', 32);
  const id_fp_rs1_data = m.wire('id_fp_rs1_data', 32);
  const id_fp_rs2_data = m.wire('id_fp_rs2_data', 32);
  const id_fp_rs3_data = m.wire('id_fp_rs3_data', 32);
  const id_fp_rs1_data64 = m.wire('id_fp_rs1_data64', 64);
  const id_fp_rs2_data64 = m.wire('id_fp_rs2_data64', 64);
  const id_fp_rs3_data64 = m.wire('id_fp_rs3_data64', 64);
  const regfile_forwarding_en = m.wire('regfile_forwarding_en', 1);
  const stall = m.wire('stall', 1);
  const flush_if_id = m.wire('flush_if_id', 1);
  const flush_id_ex = m.wire('flush_id_ex', 1);
  const id_ex_pc_in = m.wire('id_ex_pc_in', 32);
  const id_ex_pc_plus4_in = m.wire('id_ex_pc_plus4_in', 32);
  const id_ex_rs1_data_in = m.wire('id_ex_rs1_data_in', 32);
  const id_ex_rs2_data_in = m.wire('id_ex_rs2_data_in', 32);
  const id_ex_rs2_hi_data_in = m.wire('id_ex_rs2_hi_data_in', 32);
  const id_ex_rs3_data_in = m.wire('id_ex_rs3_data_in', 32);
  const id_ex_rs3_hi_data_in = m.wire('id_ex_rs3_hi_data_in', 32);
  const id_ex_rd_src_data_in = m.wire('id_ex_rd_src_data_in', 32);
  const id_ex_imm_in = m.wire('id_ex_imm_in', 32);
  const id_ex_rs1_addr_in = m.wire('id_ex_rs1_addr_in', 5);
  const id_ex_rs2_addr_in = m.wire('id_ex_rs2_addr_in', 5);
  const id_ex_rd_addr_in = m.wire('id_ex_rd_addr_in', 5);
  const id_ex_opcode_in = m.wire('id_ex_opcode_in', 7);
  const id_ex_funct3_in = m.wire('id_ex_funct3_in', 3);
  const id_ex_funct7_in = m.wire('id_ex_funct7_in', 7);
  const id_ex_alu_op_in = m.wire('id_ex_alu_op_in', 6);
  const id_ex_alu_src_in = m.wire('id_ex_alu_src_in', 1);
  const id_ex_reg_write_in = m.wire('id_ex_reg_write_in', 1);
  const id_ex_mem_read_in = m.wire('id_ex_mem_read_in', 1);
  const id_ex_mem_write_in = m.wire('id_ex_mem_write_in', 1);
  const id_ex_mem_to_reg_in = m.wire('id_ex_mem_to_reg_in', 1);
  const id_ex_branch_in = m.wire('id_ex_branch_in', 1);
  const id_ex_jump_in = m.wire('id_ex_jump_in', 1);
  const id_ex_jalr_in = m.wire('id_ex_jalr_in', 1);
  const id_ex_inst_page_fault_in = m.wire('id_ex_inst_page_fault_in', 1);
  const ex_pc = m.wire('ex_pc', 32);
  const ex_pc_plus4 = m.wire('ex_pc_plus4', 32);
  const ex_rs1_data = m.wire('ex_rs1_data', 32);
  const ex_rs2_data = m.wire('ex_rs2_data', 32);
  const ex_rs2_hi_data = m.wire('ex_rs2_hi_data', 32);
  const ex_rs3_data = m.wire('ex_rs3_data', 32);
  const ex_rs3_hi_data = m.wire('ex_rs3_hi_data', 32);
  const ex_rd_src_data = m.wire('ex_rd_src_data', 32);
  const ex_imm = m.wire('ex_imm', 32);
  const ex_rs1_addr = m.wire('ex_rs1_addr', 5);
  const ex_rs2_addr = m.wire('ex_rs2_addr', 5);
  const ex_rd_addr = m.wire('ex_rd_addr', 5);
  const ex_opcode = m.wire('ex_opcode', 7);
  const ex_funct3 = m.wire('ex_funct3', 3);
  const ex_funct7 = m.wire('ex_funct7', 7);
  const ex_alu_op = m.wire('ex_alu_op', 6);
  const ex_alu_src = m.wire('ex_alu_src', 1);
  const ex_reg_write = m.wire('ex_reg_write', 1);
  const ex_mem_read = m.wire('ex_mem_read', 1);
  const ex_mem_write = m.wire('ex_mem_write', 1);
  const ex_mem_to_reg = m.wire('ex_mem_to_reg', 1);
  const ex_branch = m.wire('ex_branch', 1);
  const ex_jump = m.wire('ex_jump', 1);
  const ex_jalr = m.wire('ex_jalr', 1);
  const ex_inst_page_fault = m.wire('ex_inst_page_fault', 1);
  const ex_v_rs1_lane0 = m.wire('ex_v_rs1_lane0', 32);
  const ex_v_rs1_lane1 = m.wire('ex_v_rs1_lane1', 32);
  const ex_v_rs1_lane2 = m.wire('ex_v_rs1_lane2', 32);
  const ex_v_rs1_lane3 = m.wire('ex_v_rs1_lane3', 32);
  const ex_v_rs2_lane0 = m.wire('ex_v_rs2_lane0', 32);
  const ex_v_rs2_lane1 = m.wire('ex_v_rs2_lane1', 32);
  const ex_v_rs2_lane2 = m.wire('ex_v_rs2_lane2', 32);
  const ex_v_rs2_lane3 = m.wire('ex_v_rs2_lane3', 32);
  const ex_v_rd_lane0 = m.wire('ex_v_rd_lane0', 32);
  const ex_v_rd_lane1 = m.wire('ex_v_rd_lane1', 32);
  const ex_v_rd_lane2 = m.wire('ex_v_rd_lane2', 32);
  const ex_v_rd_lane3 = m.wire('ex_v_rd_lane3', 32);
  const ex_v_rd_lane0_in = m.wire('ex_v_rd_lane0_in', 32);
  const ex_v_rd_lane1_in = m.wire('ex_v_rd_lane1_in', 32);
  const ex_v_rd_lane2_in = m.wire('ex_v_rd_lane2_in', 32);
  const ex_v_rd_lane3_in = m.wire('ex_v_rd_lane3_in', 32);
  const ex_v_rd_we = m.wire('ex_v_rd_we', 1);
  const vec_vl = m.wire('vec_vl', 32);
  const vec_vtype = m.wire('vec_vtype', 32);
  const vec_vl_write_data = m.wire('vec_vl_write_data', 32);
  const vec_vtype_write_data = m.wire('vec_vtype_write_data', 32);
  const vec_vl_write_we = m.wire('vec_vl_write_we', 1);
  const vec_vtype_write_we = m.wire('vec_vtype_write_we', 1);
  const forward_a = m.wire('forward_a', 2);
  const forward_b = m.wire('forward_b', 2);
  const forwarded_rs1 = m.wire('forwarded_rs1', 32);
  const alu_a = m.wire('alu_a', 32);
  const alu_b = m.wire('alu_b', 32);
  const forwarded_rs2 = m.wire('forwarded_rs2', 32);
  const forwarded_rd_src = m.wire('forwarded_rd_src', 32);
  const alu_result = m.wire('alu_result', 32);
  const ex_result = m.wire('ex_result', 32);
  const alu_zero = m.wire('alu_zero', 1);
  const branch_cond_taken = m.wire('branch_cond_taken', 1);
  const branch_target = m.wire('branch_target', 32);
  const jalr_target = m.wire('jalr_target', 32);
  const jump_target = m.wire('jump_target', 32);
  const trap_target = m.wire('trap_target', 32);
  const mret_target = m.wire('mret_target', 32);
  const control_target = m.wire('control_target', 32);
  const take_branch = m.wire('take_branch', 1);
  const csr_read_addr = m.wire('csr_read_addr', 12);
  const csr_read_addr2 = m.wire('csr_read_addr2', 12);
  const csr_read_addr3 = m.wire('csr_read_addr3', 12);
  const csr_read_addr4 = m.wire('csr_read_addr4', 12);
  const csr_read_addr5 = m.wire('csr_read_addr5', 12);
  const csr_read_addr6 = m.wire('csr_read_addr6', 12);
  const csr_read_addr7 = m.wire('csr_read_addr7', 12);
  const csr_read_addr8 = m.wire('csr_read_addr8', 12);
  const csr_read_addr9 = m.wire('csr_read_addr9', 12);
  const csr_read_addr10 = m.wire('csr_read_addr10', 12);
  const csr_read_addr11 = m.wire('csr_read_addr11', 12);
  const csr_read_addr12 = m.wire('csr_read_addr12', 12);
  const csr_read_addr13 = m.wire('csr_read_addr13', 12);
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
  const ex_mem_alu_result_in = m.wire('ex_mem_alu_result_in', 32);
  const ex_mem_rs2_data_in = m.wire('ex_mem_rs2_data_in', 32);
  const ex_mem_rd_src_data_in = m.wire('ex_mem_rd_src_data_in', 32);
  const ex_mem_rd_addr_in = m.wire('ex_mem_rd_addr_in', 5);
  const ex_mem_pc_plus4_in = m.wire('ex_mem_pc_plus4_in', 32);
  const ex_mem_funct3_in = m.wire('ex_mem_funct3_in', 3);
  const ex_mem_funct7_in = m.wire('ex_mem_funct7_in', 7);
  const ex_mem_opcode_in = m.wire('ex_mem_opcode_in', 7);
  const ex_mem_rs2_addr_in = m.wire('ex_mem_rs2_addr_in', 5);
  const ex_mem_reg_write_in = m.wire('ex_mem_reg_write_in', 1);
  const ex_mem_mem_read_in = m.wire('ex_mem_mem_read_in', 1);
  const ex_mem_mem_write_in = m.wire('ex_mem_mem_write_in', 1);
  const ex_mem_mem_to_reg_in = m.wire('ex_mem_mem_to_reg_in', 1);
  const ex_mem_jump_in = m.wire('ex_mem_jump_in', 1);
  const mem_alu_result = m.wire('mem_alu_result', 32);
  const mem_rs2_data = m.wire('mem_rs2_data', 32);
  const mem_rd_src_data = m.wire('mem_rd_src_data', 32);
  const mem_rd_addr = m.wire('mem_rd_addr', 5);
  const mem_funct3 = m.wire('mem_funct3', 3);
  const mem_funct7 = m.wire('mem_funct7', 7);
  const mem_opcode = m.wire('mem_opcode', 7);
  const mem_rs2_addr = m.wire('mem_rs2_addr', 5);
  const mem_reg_write = m.wire('mem_reg_write', 1);
  const mem_mem_read = m.wire('mem_mem_read', 1);
  const mem_mem_write = m.wire('mem_mem_write', 1);
  const mem_mem_to_reg = m.wire('mem_mem_to_reg', 1);
  const mem_jump = m.wire('mem_jump', 1);
  const mem_pc_plus4 = m.wire('mem_pc_plus4', 32);
  const mem_forward_data = m.wire('mem_forward_data', 32);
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
  const mem_wb_alu_result_in = m.wire('mem_wb_alu_result_in', 32);
  const mem_wb_mem_data_in = m.wire('mem_wb_mem_data_in', 32);
  const mem_wb_rd_addr_in = m.wire('mem_wb_rd_addr_in', 5);
  const mem_wb_pc_plus4_in = m.wire('mem_wb_pc_plus4_in', 32);
  const mem_wb_reg_write_in = m.wire('mem_wb_reg_write_in', 1);
  const mem_wb_mem_to_reg_in = m.wire('mem_wb_mem_to_reg_in', 1);
  const mem_wb_jump_in = m.wire('mem_wb_jump_in', 1);
  const wb_alu_result = m.wire('wb_alu_result', 32);
  const wb_mem_data = m.wire('wb_mem_data', 32);
  const wb_rd_addr = m.wire('wb_rd_addr', 5);
  const wb_pc_plus4 = m.wire('wb_pc_plus4', 32);
  const wb_reg_write = m.wire('wb_reg_write', 1);
  const wb_mem_to_reg = m.wire('wb_mem_to_reg', 1);
  const wb_jump = m.wire('wb_jump', 1);
  const wb_data = m.wire('wb_data', 32);
  const fp_rd_data = m.wire('fp_rd_data', 32);
  const fp_rd_data64 = m.wire('fp_rd_data64', 64);
  const fp_reg_write = m.wire('fp_reg_write', 1);
  const fp_reg_write64 = m.wire('fp_reg_write64', 1);

  // pc_plus4_in is set via behavior block through if_id_pc_plus4_in wire
  const if_id_pc_plus4_in = m.wire('if_id_pc_plus4_in', 32);
  const if_id_inst_page_fault_in = m.wire('if_id_inst_page_fault_in', 1);

  const pc_reg = m.instance('pc_reg', ProgramCounter);
  const if_id = m.instance('if_id', IFIDReg);
  const id_ex = m.instance('id_ex', IDEXReg);
  const ex_mem = m.instance('ex_mem', EXMEMReg);
  const mem_wb = m.instance('mem_wb', MEMWBReg);

  // Combinational components (depend on pipeline register outputs)
  const c_decoder = m.instance('c_decoder', CompressedDecoder);
  const decoder = m.instance('decoder', Decoder);
  const imm_gen = m.instance('imm_gen', ImmGen);
  const regfile = m.instance('regfile', RegisterFile, { forwarding: true });
  const fp_regfile = m.instance('fp_regfile', FPRegisterFile);
  const vregfile = m.instance('vregfile', VectorRegisterFile);
  const vec_csrfile = m.instance('vec_csrfile', VectorCSRFile);
  const csrfile = m.instance('csrfile', CSRFile);
  const reservation = m.instance('reservation', AtomicReservation);
  const priv_mode_reg = m.instance('priv_mode_reg', PrivModeReg);
  const itlb = m.instance('itlb', Sv32Tlb);
  const dtlb = m.instance('dtlb', Sv32Tlb);
  const alu = m.instance('alu', ALU);
  const hazard_unit = m.instance('hazard_unit', HazardUnit);
  const forward_unit = m.instance('forward_unit', ForwardingUnit);

  const pc_plus4_if = m.node('pc_plus4_if', current_pc.add(if_inst_pc_step).bits(31, 0));

  // Sv32 instruction translation for IF fetch address.
  const if_satp_mode_sv32 = m.node('if_satp_mode_sv32', csr_read_data8.bits(31));
  const if_priv_is_u = m.node('if_priv_is_u', priv_mode.eq(m.lit(0, 2)));
  const if_priv_is_s = m.node('if_priv_is_s', priv_mode.eq(m.lit(1, 2)));
  const if_priv_is_m = m.node('if_priv_is_m', priv_mode.eq(m.lit(3, 2)));
  const if_satp_translate = m.node(
    'if_satp_translate',
    if_satp_mode_sv32.and(if_priv_is_m.not().asUInt()).asUInt()
  );
  const if_satp_root_base = m.node('if_satp_root_base', csr_read_data8.bits(19, 0).cat(m.lit(0, 12)));
  const if_ptw_addr1_calc = m.node(
    'if_ptw_addr1_calc',
    if_satp_root_base.add(m.lit(0, 20).cat(current_pc.bits(31, 22)).cat(m.lit(0, 2))).bits(31, 0)
  );
  const if_l0_base = m.node('if_l0_base', inst_ptw_pte1.bits(29, 10).cat(m.lit(0, 12)));
  const if_ptw_addr0_calc = m.node(
    'if_ptw_addr0_calc',
    if_l0_base.add(m.lit(0, 20).cat(current_pc.bits(21, 12)).cat(m.lit(0, 2))).bits(31, 0)
  );
  const if_pte1_leaf = m.node(
    'if_pte1_leaf',
    inst_ptw_pte1
      .bits(0)
      .and(inst_ptw_pte1.bits(1).or(inst_ptw_pte1.bits(3)).asUInt())
      .asUInt()
  );
  const if_pte1_next = m.node(
    'if_pte1_next',
    inst_ptw_pte1
      .bits(0)
      .and(inst_ptw_pte1.bits(1).or(inst_ptw_pte1.bits(3)).asUInt().not().asUInt())
      .asUInt()
  );
  const if_pte0_leaf = m.node(
    'if_pte0_leaf',
    if_pte1_next
      .and(inst_ptw_pte0.bits(0))
      .asUInt()
      .and(inst_ptw_pte0.bits(1).or(inst_ptw_pte0.bits(3)).asUInt())
      .asUInt()
  );
  const if_walk_ok = m.node('if_walk_ok', if_pte1_leaf.or(if_pte0_leaf).asUInt());
  const if_walk_pte = m.node('if_walk_pte', if_pte1_leaf.mux(inst_ptw_pte1, inst_ptw_pte0));
  const if_walk_ppn = m.node(
    'if_walk_ppn',
    if_pte1_leaf.mux(inst_ptw_pte1.bits(29, 20).cat(current_pc.bits(21, 12)), inst_ptw_pte0.bits(29, 10))
  );
  const if_translated = m.node('if_translated', inst_tlb_hit.or(if_walk_ok));
  const if_eff_ppn = m.node('if_eff_ppn', inst_tlb_hit.mux(inst_tlb_ppn, if_walk_ppn));
  const if_eff_perm_x = m.node('if_eff_perm_x', inst_tlb_hit.mux(inst_tlb_perm_x, if_walk_pte.bits(3)));
  const if_eff_perm_u = m.node('if_eff_perm_u', inst_tlb_hit.mux(inst_tlb_perm_u, if_walk_pte.bits(4)));
  const if_u_ok = m.node(
    'if_u_ok',
    if_priv_is_u.mux(if_eff_perm_u, if_priv_is_s.mux(if_eff_perm_u.not(), m.lit(1, 1)))
  );
  const if_perm_ok = m.node('if_perm_ok', if_translated.and(if_eff_perm_x).and(if_u_ok));
  const if_paddr = m.node('if_paddr', if_eff_ppn.cat(current_pc.bits(11, 0)));
  const if_inst_page_fault = m.node('if_inst_page_fault', if_satp_translate.and(if_perm_ok.not()).asUInt());
  const id_is_fp_store = m.node(
    'id_is_fp_store',
    id_opcode
      .eq(m.lit(0x27, 7))
      .and(
        id_funct3
          .eq(m.lit(2, 3))
          .or(id_funct3.eq(m.lit(3, 3)))
          .asUInt()
      )
      .asUInt()
  );
  const id_is_fmv_w_x_enabled = id_opcode
    .eq(m.lit(0x53, 7))
    .and(id_funct7.eq(m.lit(0x78, 7)))
    .asUInt()
    .and(id_funct3.eq(m.lit(0, 3)))
    .asUInt()
    .and(id_rs2_addr.eq(m.lit(0, 5)));
  const id_is_fmv_w_x = m.node('id_is_fmv_w_x', id_is_fmv_w_x_enabled.asUInt());
  const id_is_fsgnj_d = m.node(
    'id_is_fsgnj_d',
    id_opcode
      .eq(m.lit(0x53, 7))
      .and(id_funct7.eq(m.lit(0x11, 7)))
      .asUInt()
  );
  const id_is_fminmax_d = m.node(
    'id_is_fminmax_d',
    id_opcode
      .eq(m.lit(0x53, 7))
      .and(id_funct7.eq(m.lit(0x15, 7)))
      .asUInt()
  );
  const id_is_fcmp_d = m.node(
    'id_is_fcmp_d',
    id_opcode
      .eq(m.lit(0x53, 7))
      .and(id_funct7.eq(m.lit(0x51, 7)))
      .asUInt()
  );
  const id_is_fadd_d = m.node(
    'id_is_fadd_d',
    id_opcode
      .eq(m.lit(0x53, 7))
      .and(id_funct7.eq(m.lit(1, 7)))
      .asUInt()
  );
  const id_is_fsub_d = m.node(
    'id_is_fsub_d',
    id_opcode
      .eq(m.lit(0x53, 7))
      .and(id_funct7.eq(m.lit(5, 7)))
      .asUInt()
  );
  const id_is_fmul_d = m.node(
    'id_is_fmul_d',
    id_opcode
      .eq(m.lit(0x53, 7))
      .and(id_funct7.eq(m.lit(9, 7)))
      .asUInt()
  );
  const id_is_fdiv_d = m.node(
    'id_is_fdiv_d',
    id_opcode
      .eq(m.lit(0x53, 7))
      .and(id_funct7.eq(m.lit(0xd, 7)))
      .asUInt()
  );
  const id_is_fsqrt_d = m.node(
    'id_is_fsqrt_d',
    id_opcode
      .eq(m.lit(0x53, 7))
      .and(id_funct7.eq(m.lit(0x2d, 7)))
      .asUInt()
      .and(id_rs2_addr.eq(m.lit(0, 5)))
      .asUInt()
  );
  const id_is_fmadd_d = m.node(
    'id_is_fmadd_d',
    id_opcode
      .eq(m.lit(0x43, 7))
      .and(id_inst.bits(26, 25).eq(m.lit(1, 2)))
      .asUInt()
  );
  const id_is_fmsub_d = m.node(
    'id_is_fmsub_d',
    id_opcode
      .eq(m.lit(0x47, 7))
      .and(id_inst.bits(26, 25).eq(m.lit(1, 2)))
      .asUInt()
  );
  const id_is_fnmsub_d = m.node(
    'id_is_fnmsub_d',
    id_opcode
      .eq(m.lit(0x4b, 7))
      .and(id_inst.bits(26, 25).eq(m.lit(1, 2)))
      .asUInt()
  );
  const id_is_fnmadd_d = m.node(
    'id_is_fnmadd_d',
    id_opcode
      .eq(m.lit(0x4f, 7))
      .and(id_inst.bits(26, 25).eq(m.lit(1, 2)))
      .asUInt()
  );
  const id_is_d_arith_match = id_is_fadd_d
    .or(id_is_fsub_d)
    .asUInt()
    .or(id_is_fmul_d)
    .asUInt()
    .or(id_is_fdiv_d)
    .asUInt()
    .or(id_is_fsqrt_d)
    .asUInt()
    .or(id_is_fmadd_d);
  const id_is_d_arith = m.node(
    'id_is_d_arith',
    id_is_d_arith_match
      .asUInt()
      .or(id_is_fmsub_d)
      .asUInt()
      .or(id_is_fnmsub_d)
      .asUInt()
      .or(id_is_fnmadd_d)
      .asUInt()
  );
  const id_is_fcvt_s_w = m.node(
    'id_is_fcvt_s_w',
    id_opcode
      .eq(m.lit(0x53, 7))
      .and(id_funct7.eq(m.lit(0x68, 7)))
      .asUInt()
      .and(id_rs2_addr.eq(m.lit(0, 5)))
      .asUInt()
  );
  const id_is_fcvt_s_wu = m.node(
    'id_is_fcvt_s_wu',
    id_opcode
      .eq(m.lit(0x53, 7))
      .and(id_funct7.eq(m.lit(0x68, 7)))
      .asUInt()
      .and(id_rs2_addr.eq(m.lit(1, 5)))
      .asUInt()
  );
  const id_is_fcvt_w_d = m.node(
    'id_is_fcvt_w_d',
    id_opcode
      .eq(m.lit(0x53, 7))
      .and(id_funct7.eq(m.lit(0x61, 7)))
      .asUInt()
      .and(id_rs2_addr.eq(m.lit(0, 5)))
      .asUInt()
  );
  const id_is_fcvt_wu_d = m.node(
    'id_is_fcvt_wu_d',
    id_opcode
      .eq(m.lit(0x53, 7))
      .and(id_funct7.eq(m.lit(0x61, 7)))
      .asUInt()
      .and(id_rs2_addr.eq(m.lit(1, 5)))
      .asUInt()
  );
  const id_is_fcvt_s_d = m.node(
    'id_is_fcvt_s_d',
    id_opcode
      .eq(m.lit(0x53, 7))
      .and(id_funct7.eq(m.lit(0x20, 7)))
      .asUInt()
      .and(id_rs2_addr.eq(m.lit(1, 5)))
      .asUInt()
  );
  const id_is_fcvt_d_w = m.node(
    'id_is_fcvt_d_w',
    id_opcode
      .eq(m.lit(0x53, 7))
      .and(id_funct7.eq(m.lit(0x69, 7)))
      .asUInt()
      .and(id_rs2_addr.eq(m.lit(0, 5)))
      .asUInt()
  );
  const id_is_fcvt_d_wu = m.node(
    'id_is_fcvt_d_wu',
    id_opcode
      .eq(m.lit(0x53, 7))
      .and(id_funct7.eq(m.lit(0x69, 7)))
      .asUInt()
      .and(id_rs2_addr.eq(m.lit(1, 5)))
      .asUInt()
  );
  const id_is_fp_op_from_fpreg_asUInt = id_is_fmv_w_x
    .or(id_is_fcvt_s_w)
    .asUInt()
    .or(id_is_fcvt_s_wu)
    .asUInt()
    .or(id_is_fcvt_d_w)
    .asUInt()
    .or(id_is_fcvt_d_wu)
    .asUInt()
    .not()
    .asUInt();
  const id_is_fp_op_from_fpreg_match = id_opcode
    .eq(m.lit(0x53, 7))
    .and(id_is_fp_op_from_fpreg_asUInt)
    .asUInt()
    .or(id_is_fmadd_d)
    .asUInt()
    .or(id_is_fmsub_d)
    .asUInt()
    .or(id_is_fnmsub_d);
  const id_is_fp_op_from_fpreg = m.node(
    'id_is_fp_op_from_fpreg',
    id_is_fp_op_from_fpreg_match.asUInt().or(id_is_fnmadd_d).asUInt()
  );
  const id_is_fmv_x_w_enabled = id_opcode
    .eq(m.lit(0x53, 7))
    .and(id_funct7.eq(m.lit(0x70, 7)))
    .asUInt()
    .and(id_funct3.eq(m.lit(0, 3)))
    .asUInt()
    .and(id_rs2_addr.eq(m.lit(0, 5)));
  m.node('id_is_fmv_x_w', id_is_fmv_x_w_enabled.asUInt());
  const id_is_fclass_d_enabled = id_opcode
    .eq(m.lit(0x53, 7))
    .and(id_funct7.eq(m.lit(0x71, 7)))
    .asUInt()
    .and(id_funct3.eq(m.lit(1, 3)))
    .asUInt()
    .and(id_rs2_addr.eq(m.lit(0, 5)));
  const id_is_fclass_d = m.node('id_is_fclass_d', id_is_fclass_d_enabled.asUInt());
  const ex_is_fp_store = m.node(
    'ex_is_fp_store',
    ex_opcode
      .eq(m.lit(0x27, 7))
      .and(
        ex_funct3
          .eq(m.lit(2, 3))
          .or(ex_funct3.eq(m.lit(3, 3)))
          .asUInt()
      )
      .asUInt()
  );
  const ex_is_fmv_x_w_enabled = ex_opcode
    .eq(m.lit(0x53, 7))
    .and(ex_funct7.eq(m.lit(0x70, 7)))
    .asUInt()
    .and(ex_funct3.eq(m.lit(0, 3)))
    .asUInt()
    .and(ex_rs2_addr.eq(m.lit(0, 5)));
  const ex_is_fmv_x_w = m.node('ex_is_fmv_x_w', ex_is_fmv_x_w_enabled.asUInt());
  const ex_is_fmv_w_x_enabled = ex_opcode
    .eq(m.lit(0x53, 7))
    .and(ex_funct7.eq(m.lit(0x78, 7)))
    .asUInt()
    .and(ex_funct3.eq(m.lit(0, 3)))
    .asUInt()
    .and(ex_rs2_addr.eq(m.lit(0, 5)));
  const ex_is_fmv_w_x = m.node('ex_is_fmv_w_x', ex_is_fmv_w_x_enabled.asUInt());
  const ex_is_fsgnj_s = m.node(
    'ex_is_fsgnj_s',
    ex_opcode
      .eq(m.lit(0x53, 7))
      .and(ex_funct7.eq(m.lit(0x10, 7)))
      .asUInt()
  );
  const ex_is_fsgnj_d = m.node(
    'ex_is_fsgnj_d',
    ex_opcode
      .eq(m.lit(0x53, 7))
      .and(ex_funct7.eq(m.lit(0x11, 7)))
      .asUInt()
  );
  const ex_is_fminmax_s = m.node(
    'ex_is_fminmax_s',
    ex_opcode
      .eq(m.lit(0x53, 7))
      .and(ex_funct7.eq(m.lit(0x14, 7)))
      .asUInt()
  );
  const ex_is_fminmax_d = m.node(
    'ex_is_fminmax_d',
    ex_opcode
      .eq(m.lit(0x53, 7))
      .and(ex_funct7.eq(m.lit(0x15, 7)))
      .asUInt()
  );
  const ex_is_fcmp_s = m.node(
    'ex_is_fcmp_s',
    ex_opcode
      .eq(m.lit(0x53, 7))
      .and(ex_funct7.eq(m.lit(0x50, 7)))
      .asUInt()
  );
  const ex_is_fcmp_d = m.node(
    'ex_is_fcmp_d',
    ex_opcode
      .eq(m.lit(0x53, 7))
      .and(ex_funct7.eq(m.lit(0x51, 7)))
      .asUInt()
  );
  const ex_is_fadd_d = m.node(
    'ex_is_fadd_d',
    ex_opcode
      .eq(m.lit(0x53, 7))
      .and(ex_funct7.eq(m.lit(1, 7)))
      .asUInt()
  );
  const ex_is_fsub_d = m.node(
    'ex_is_fsub_d',
    ex_opcode
      .eq(m.lit(0x53, 7))
      .and(ex_funct7.eq(m.lit(5, 7)))
      .asUInt()
  );
  const ex_is_fmul_d = m.node(
    'ex_is_fmul_d',
    ex_opcode
      .eq(m.lit(0x53, 7))
      .and(ex_funct7.eq(m.lit(9, 7)))
      .asUInt()
  );
  const ex_is_fdiv_d = m.node(
    'ex_is_fdiv_d',
    ex_opcode
      .eq(m.lit(0x53, 7))
      .and(ex_funct7.eq(m.lit(0xd, 7)))
      .asUInt()
  );
  const ex_is_fsqrt_d = m.node(
    'ex_is_fsqrt_d',
    ex_opcode
      .eq(m.lit(0x53, 7))
      .and(ex_funct7.eq(m.lit(0x2d, 7)))
      .asUInt()
      .and(ex_rs2_addr.eq(m.lit(0, 5)))
      .asUInt()
  );
  const ex_is_fmadd_d = m.node(
    'ex_is_fmadd_d',
    ex_opcode
      .eq(m.lit(0x43, 7))
      .and(ex_funct7.bits(1, 0).eq(m.lit(1, 2)))
      .asUInt()
  );
  const ex_is_fmsub_d = m.node(
    'ex_is_fmsub_d',
    ex_opcode
      .eq(m.lit(0x47, 7))
      .and(ex_funct7.bits(1, 0).eq(m.lit(1, 2)))
      .asUInt()
  );
  const ex_is_fnmsub_d = m.node(
    'ex_is_fnmsub_d',
    ex_opcode
      .eq(m.lit(0x4b, 7))
      .and(ex_funct7.bits(1, 0).eq(m.lit(1, 2)))
      .asUInt()
  );
  const ex_is_fnmadd_d = m.node(
    'ex_is_fnmadd_d',
    ex_opcode
      .eq(m.lit(0x4f, 7))
      .and(ex_funct7.bits(1, 0).eq(m.lit(1, 2)))
      .asUInt()
  );
  const ex_is_d_arith_match = ex_is_fadd_d
    .or(ex_is_fsub_d)
    .asUInt()
    .or(ex_is_fmul_d)
    .asUInt()
    .or(ex_is_fdiv_d)
    .asUInt()
    .or(ex_is_fsqrt_d)
    .asUInt()
    .or(ex_is_fmadd_d);
  const ex_is_d_arith = m.node(
    'ex_is_d_arith',
    ex_is_d_arith_match
      .asUInt()
      .or(ex_is_fmsub_d)
      .asUInt()
      .or(ex_is_fnmsub_d)
      .asUInt()
      .or(ex_is_fnmadd_d)
      .asUInt()
  );
  const ex_is_fclass_s_enabled = ex_opcode
    .eq(m.lit(0x53, 7))
    .and(ex_funct7.eq(m.lit(0x70, 7)))
    .asUInt()
    .and(ex_funct3.eq(m.lit(1, 3)))
    .asUInt()
    .and(ex_rs2_addr.eq(m.lit(0, 5)));
  const ex_is_fclass_s = m.node('ex_is_fclass_s', ex_is_fclass_s_enabled.asUInt());
  const ex_is_fclass_d_enabled = ex_opcode
    .eq(m.lit(0x53, 7))
    .and(ex_funct7.eq(m.lit(0x71, 7)))
    .asUInt()
    .and(ex_funct3.eq(m.lit(1, 3)))
    .asUInt()
    .and(ex_rs2_addr.eq(m.lit(0, 5)));
  const ex_is_fclass_d = m.node('ex_is_fclass_d', ex_is_fclass_d_enabled.asUInt());
  const ex_is_fcvt_w_s = m.node(
    'ex_is_fcvt_w_s',
    ex_opcode
      .eq(m.lit(0x53, 7))
      .and(ex_funct7.eq(m.lit(0x60, 7)))
      .asUInt()
      .and(ex_rs2_addr.eq(m.lit(0, 5)))
      .asUInt()
  );
  const ex_is_fcvt_wu_s = m.node(
    'ex_is_fcvt_wu_s',
    ex_opcode
      .eq(m.lit(0x53, 7))
      .and(ex_funct7.eq(m.lit(0x60, 7)))
      .asUInt()
      .and(ex_rs2_addr.eq(m.lit(1, 5)))
      .asUInt()
  );
  const ex_is_fcvt_w_d = m.node(
    'ex_is_fcvt_w_d',
    ex_opcode
      .eq(m.lit(0x53, 7))
      .and(ex_funct7.eq(m.lit(0x61, 7)))
      .asUInt()
      .and(ex_rs2_addr.eq(m.lit(0, 5)))
      .asUInt()
  );
  const ex_is_fcvt_wu_d = m.node(
    'ex_is_fcvt_wu_d',
    ex_opcode
      .eq(m.lit(0x53, 7))
      .and(ex_funct7.eq(m.lit(0x61, 7)))
      .asUInt()
      .and(ex_rs2_addr.eq(m.lit(1, 5)))
      .asUInt()
  );
  const ex_is_fcvt_s_w = m.node(
    'ex_is_fcvt_s_w',
    ex_opcode
      .eq(m.lit(0x53, 7))
      .and(ex_funct7.eq(m.lit(0x68, 7)))
      .asUInt()
      .and(ex_rs2_addr.eq(m.lit(0, 5)))
      .asUInt()
  );
  const ex_is_fcvt_s_wu = m.node(
    'ex_is_fcvt_s_wu',
    ex_opcode
      .eq(m.lit(0x53, 7))
      .and(ex_funct7.eq(m.lit(0x68, 7)))
      .asUInt()
      .and(ex_rs2_addr.eq(m.lit(1, 5)))
      .asUInt()
  );
  const ex_is_fcvt_s_d = m.node(
    'ex_is_fcvt_s_d',
    ex_opcode
      .eq(m.lit(0x53, 7))
      .and(ex_funct7.eq(m.lit(0x20, 7)))
      .asUInt()
      .and(ex_rs2_addr.eq(m.lit(1, 5)))
      .asUInt()
  );
  const ex_is_fcvt_d_s = m.node(
    'ex_is_fcvt_d_s',
    ex_opcode
      .eq(m.lit(0x53, 7))
      .and(ex_funct7.eq(m.lit(0x21, 7)))
      .asUInt()
      .and(ex_rs2_addr.eq(m.lit(0, 5)))
      .asUInt()
  );
  const ex_is_fcvt_d_w = m.node(
    'ex_is_fcvt_d_w',
    ex_opcode
      .eq(m.lit(0x53, 7))
      .and(ex_funct7.eq(m.lit(0x69, 7)))
      .asUInt()
      .and(ex_rs2_addr.eq(m.lit(0, 5)))
      .asUInt()
  );
  const ex_is_fcvt_d_wu = m.node(
    'ex_is_fcvt_d_wu',
    ex_opcode
      .eq(m.lit(0x53, 7))
      .and(ex_funct7.eq(m.lit(0x69, 7)))
      .asUInt()
      .and(ex_rs2_addr.eq(m.lit(1, 5)))
      .asUInt()
  );
  const ex_is_fp_op_from_fpreg_asUInt = ex_is_fmv_w_x
    .or(ex_is_fcvt_s_w)
    .asUInt()
    .or(ex_is_fcvt_s_wu)
    .asUInt()
    .or(ex_is_fcvt_d_w)
    .asUInt()
    .or(ex_is_fcvt_d_wu)
    .asUInt()
    .not()
    .asUInt();
  const ex_is_fp_op_from_fpreg_match = ex_opcode
    .eq(m.lit(0x53, 7))
    .and(ex_is_fp_op_from_fpreg_asUInt)
    .asUInt()
    .or(ex_is_fmadd_d)
    .asUInt()
    .or(ex_is_fmsub_d)
    .asUInt()
    .or(ex_is_fnmsub_d);
  const ex_is_fp_op_from_fpreg = m.node(
    'ex_is_fp_op_from_fpreg',
    ex_is_fp_op_from_fpreg_match.asUInt().or(ex_is_fnmadd_d).asUInt()
  );
  const ex_is_vsetvli = m.node(
    'ex_is_vsetvli',
    ex_opcode
      .eq(m.lit(0x57, 7))
      .and(ex_funct3.eq(m.lit(7, 3)))
      .asUInt()
      .and(ex_funct7.bits(6).eq(m.lit(0, 1)))
      .asUInt()
  );
  const ex_is_vadd_vv_enabled = ex_opcode
    .eq(m.lit(0x57, 7))
    .and(ex_funct3.eq(m.lit(0, 3)))
    .asUInt()
    .and(ex_funct7.bits(6, 1).eq(m.lit(0, 6)))
    .asUInt()
    .and(ex_funct7.bits(0));
  const ex_is_vadd_vv = m.node('ex_is_vadd_vv', ex_is_vadd_vv_enabled.asUInt());
  const ex_is_vadd_vx_enabled = ex_opcode
    .eq(m.lit(0x57, 7))
    .and(ex_funct3.eq(m.lit(4, 3)))
    .asUInt()
    .and(ex_funct7.bits(6, 1).eq(m.lit(0, 6)))
    .asUInt()
    .and(ex_funct7.bits(0));
  const ex_is_vadd_vx = m.node('ex_is_vadd_vx', ex_is_vadd_vx_enabled.asUInt());
  const ex_is_vmv_v_x_enabled = ex_opcode
    .eq(m.lit(0x57, 7))
    .and(ex_funct3.eq(m.lit(4, 3)))
    .asUInt()
    .and(ex_funct7.bits(6, 1).eq(m.lit(0x17, 6)))
    .asUInt()
    .and(ex_funct7.bits(0));
  const ex_is_vmv_v_x = m.node(
    'ex_is_vmv_v_x',
    ex_is_vmv_v_x_enabled
      .asUInt()
      .and(ex_rs2_addr.eq(m.lit(0, 5)))
      .asUInt()
  );
  const ex_is_vmv_x_s_enabled = ex_opcode
    .eq(m.lit(0x57, 7))
    .and(ex_funct3.eq(m.lit(2, 3)))
    .asUInt()
    .and(ex_funct7.bits(6, 1).eq(m.lit(0x10, 6)))
    .asUInt()
    .and(ex_funct7.bits(0));
  const ex_is_vmv_x_s = m.node(
    'ex_is_vmv_x_s',
    ex_is_vmv_x_s_enabled
      .asUInt()
      .and(ex_rs1_addr.eq(m.lit(0, 5)))
      .asUInt()
  );
  const ex_is_vmv_s_x_enabled = ex_opcode
    .eq(m.lit(0x57, 7))
    .and(ex_funct3.eq(m.lit(6, 3)))
    .asUInt()
    .and(ex_funct7.bits(6, 1).eq(m.lit(0x10, 6)))
    .asUInt()
    .and(ex_funct7.bits(0));
  const ex_is_vmv_s_x = m.node(
    'ex_is_vmv_s_x',
    ex_is_vmv_s_x_enabled
      .asUInt()
      .and(ex_rs2_addr.eq(m.lit(0, 5)))
      .asUInt()
  );
  const ex_vsetvli_avl = m.node('ex_vsetvli_avl', ex_rs1_addr.eq(m.lit(0, 5)).mux(m.lit(4, 32), forwarded_rs1));
  const ex_vsetvli_new_vl = m.node(
    'ex_vsetvli_new_vl',
    ex_vsetvli_avl.gt(m.lit(4, 32)).mux(m.lit(4, 32), ex_vsetvli_avl)
  );
  const ex_vsetvli_new_vtype = m.node(
    'ex_vsetvli_new_vtype',
    m.lit(0, 21).cat(ex_funct7.bits(5, 0)).cat(ex_rs2_addr)
  );
  const forwarded_rs1_choice = ex_is_fp_op_from_fpreg.mux(
    ex_rs1_data,
    forward_a.eq(m.lit(1, 2)).mux(mem_forward_data, forward_a.eq(m.lit(2, 2)).mux(wb_data, ex_rs1_data))
  );
  const forwarded_rs1_choice_bit30 = forwarded_rs1_choice.bits(30, 23);
  const ex_fp_rs1_is_zero = m.node(
    'ex_fp_rs1_is_zero',
    forwarded_rs1_choice_bit30
      .eq(m.lit(0, 8))
      .and(forwarded_rs1_choice.bits(22, 0).eq(m.lit(0, 23)))
      .asUInt()
  );
  const ex_mem_rs2_data_in_choice = ex_is_fp_store
    .or(ex_is_fp_op_from_fpreg)
    .asUInt()
    .mux(
      ex_rs2_data,
      forward_b.eq(m.lit(1, 2)).mux(mem_forward_data, forward_b.eq(m.lit(2, 2)).mux(wb_data, ex_rs2_data))
    );
  const ex_mem_rs2_data_in_choice_bit30 = ex_mem_rs2_data_in_choice.bits(30, 23);
  const ex_mem_rs2_data_in_choice_bit22 = ex_mem_rs2_data_in_choice.bits(22, 0);
  const ex_fp_rs2_is_zero = m.node(
    'ex_fp_rs2_is_zero',
    ex_mem_rs2_data_in_choice_bit30
      .eq(m.lit(0, 8))
      .and(ex_mem_rs2_data_in_choice_bit22.eq(m.lit(0, 23)))
      .asUInt()
  );
  const ex_fp_both_zero = m.node('ex_fp_both_zero', ex_fp_rs1_is_zero.and(ex_fp_rs2_is_zero).asUInt());
  const ex_fp_rs1_is_nan = m.node(
    'ex_fp_rs1_is_nan',
    forwarded_rs1_choice_bit30
      .eq(m.lit(0xff, 8))
      .and(forwarded_rs1_choice.bits(22, 0).neq(m.lit(0, 23)))
      .asUInt()
  );
  const ex_fp_rs2_is_nan = m.node(
    'ex_fp_rs2_is_nan',
    ex_mem_rs2_data_in_choice_bit30
      .eq(m.lit(0xff, 8))
      .and(ex_mem_rs2_data_in_choice_bit22.neq(m.lit(0, 23)))
      .asUInt()
  );
  const ex_fp_any_nan = m.node('ex_fp_any_nan', ex_fp_rs1_is_nan.or(ex_fp_rs2_is_nan).asUInt());
  const ex_fp_both_nan = m.node('ex_fp_both_nan', ex_fp_rs1_is_nan.and(ex_fp_rs2_is_nan).asUInt());
  const ex_mem_rs2_data_in_choice_bit31 = ex_mem_rs2_data_in_choice.bits(31);
  const ex_fp_ordered_lt_choice = forwarded_rs1_choice
    .bits(31)
    .eq(m.lit(0, 1))
    .mux(
      forwarded_rs1_choice.lt(ex_mem_rs2_data_in_choice),
      forwarded_rs1_choice.gt(ex_mem_rs2_data_in_choice)
    );
  const ex_fp_ordered_lt_choice_2 = ex_fp_both_zero.mux(
    m.lit(0, 1),
    forwarded_rs1_choice
      .bits(31)
      .neq(ex_mem_rs2_data_in_choice_bit31)
      .mux(forwarded_rs1_choice.bits(31), ex_fp_ordered_lt_choice)
  );
  const ex_fp_ordered_lt = m.node('ex_fp_ordered_lt', ex_fp_ordered_lt_choice_2);
  const ex_fp_ordered_eq = m.node(
    'ex_fp_ordered_eq',
    forwarded_rs1_choice.eq(ex_mem_rs2_data_in_choice).or(ex_fp_both_zero).asUInt()
  );
  const ex_fp_lt = m.node('ex_fp_lt', ex_fp_any_nan.mux(m.lit(0, 1), ex_fp_ordered_lt));
  const ex_fp_eq = m.node('ex_fp_eq', ex_fp_any_nan.mux(m.lit(0, 1), ex_fp_ordered_eq));
  const ex_fp_le = m.node('ex_fp_le', ex_fp_lt.or(ex_fp_eq));
  const ex_fsgnj_sign_choice = ex_funct3
    .eq(m.lit(2, 2))
    .mux(
      forwarded_rs1_choice.bits(31).xor(ex_mem_rs2_data_in_choice_bit31).asUInt(),
      ex_mem_rs2_data_in_choice_bit31
    );
  const ex_fsgnj_sign_choice_2 = ex_funct3
    .eq(m.lit(0, 1))
    .mux(
      ex_mem_rs2_data_in_choice_bit31,
      ex_funct3.eq(m.lit(1, 1)).mux(ex_mem_rs2_data_in_choice_bit31.not().asUInt(), ex_fsgnj_sign_choice)
    );
  const ex_fsgnj_sign = m.node('ex_fsgnj_sign', ex_fsgnj_sign_choice_2);
  const ex_fsgnj_result = m.node(
    'ex_fsgnj_result',
    ex_fsgnj_sign.asUInt().cat(forwarded_rs1_choice.bits(30, 0))
  );
  const ex_fp_canonical_nan = m.node('ex_fp_canonical_nan', m.lit(0x7fc00000, 32));
  const ex_fp_min_zero = m.node(
    'ex_fp_min_zero',
    forwarded_rs1_choice
      .bits(31)
      .or(ex_mem_rs2_data_in_choice_bit31)
      .asUInt()
      .mux(m.lit(0x80000000, 32), m.lit(0, 32))
  );
  const ex_fp_max_zero = m.node(
    'ex_fp_max_zero',
    forwarded_rs1_choice
      .bits(31)
      .and(ex_mem_rs2_data_in_choice_bit31)
      .asUInt()
      .mux(m.lit(0x80000000, 32), m.lit(0, 32))
  );
  const ex_fp_min_result_choice = ex_fp_rs2_is_nan.mux(
    forwarded_rs1_choice,
    ex_fp_both_zero.mux(ex_fp_min_zero, ex_fp_lt.mux(forwarded_rs1_choice, ex_mem_rs2_data_in_choice))
  );
  const ex_fp_min_result = m.node(
    'ex_fp_min_result',
    ex_fp_both_nan.mux(
      ex_fp_canonical_nan,
      ex_fp_rs1_is_nan.mux(ex_mem_rs2_data_in_choice, ex_fp_min_result_choice)
    )
  );
  const ex_fp_max_result_choice = ex_fp_rs2_is_nan.mux(
    forwarded_rs1_choice,
    ex_fp_both_zero.mux(ex_fp_max_zero, ex_fp_lt.mux(ex_mem_rs2_data_in_choice, forwarded_rs1_choice))
  );
  const ex_fp_max_result = m.node(
    'ex_fp_max_result',
    ex_fp_both_nan.mux(
      ex_fp_canonical_nan,
      ex_fp_rs1_is_nan.mux(ex_mem_rs2_data_in_choice, ex_fp_max_result_choice)
    )
  );
  const ex_fp_minmax_result = m.node(
    'ex_fp_minmax_result',
    ex_funct3.eq(m.lit(0, 3)).mux(ex_fp_min_result, ex_fp_max_result)
  );
  const ex_fp_is_inf = m.node(
    'ex_fp_is_inf',
    forwarded_rs1_choice_bit30
      .eq(m.lit(0xff, 8))
      .and(forwarded_rs1_choice.bits(22, 0).eq(m.lit(0, 23)))
      .asUInt()
  );
  const ex_fp_is_subnormal = m.node(
    'ex_fp_is_subnormal',
    forwarded_rs1_choice_bit30
      .eq(m.lit(0, 8))
      .and(forwarded_rs1_choice.bits(22, 0).neq(m.lit(0, 23)))
      .asUInt()
  );
  const ex_fp_is_normal = m.node(
    'ex_fp_is_normal',
    forwarded_rs1_choice_bit30
      .neq(m.lit(0, 8))
      .and(forwarded_rs1_choice_bit30.neq(m.lit(0xff, 8)))
      .asUInt()
  );
  const ex_fp_is_snan = m.node(
    'ex_fp_is_snan',
    ex_fp_rs1_is_nan.and(forwarded_rs1_choice.bits(22, 0).bits(22).eq(m.lit(0, 1))).asUInt()
  );
  const ex_fp_is_qnan = m.node(
    'ex_fp_is_qnan',
    ex_fp_rs1_is_nan.and(forwarded_rs1_choice.bits(22, 0).bits(22).eq(m.lit(1, 1))).asUInt()
  );
  const ex_fp_class_result_choice = ex_fp_is_inf
    .and(forwarded_rs1_choice.bits(31).not().asUInt())
    .asUInt()
    .mux(
      m.lit(0x80, 32),
      ex_fp_is_snan.mux(m.lit(0x100, 32), ex_fp_is_qnan.mux(m.lit(0x200, 32), m.lit(0, 32)))
    );
  const ex_fp_class_result_choice_2 = ex_fp_is_subnormal
    .and(forwarded_rs1_choice.bits(31).not().asUInt())
    .asUInt()
    .mux(
      m.lit(0x20, 32),
      ex_fp_is_normal
        .and(forwarded_rs1_choice.bits(31).not().asUInt())
        .asUInt()
        .mux(m.lit(0x40, 32), ex_fp_class_result_choice)
    );
  const ex_fp_class_result_choice_3 = ex_fp_rs1_is_zero
    .and(forwarded_rs1_choice.bits(31))
    .asUInt()
    .mux(
      m.lit(8, 32),
      ex_fp_rs1_is_zero
        .and(forwarded_rs1_choice.bits(31).not().asUInt())
        .asUInt()
        .mux(m.lit(0x10, 32), ex_fp_class_result_choice_2)
    );
  const ex_fp_class_result_choice_4 = ex_fp_is_normal
    .and(forwarded_rs1_choice.bits(31))
    .asUInt()
    .mux(
      m.lit(2, 32),
      ex_fp_is_subnormal
        .and(forwarded_rs1_choice.bits(31))
        .asUInt()
        .mux(m.lit(4, 32), ex_fp_class_result_choice_3)
    );
  const ex_fp_class_result = m.node(
    'ex_fp_class_result',
    ex_fp_is_inf.and(forwarded_rs1_choice.bits(31)).asUInt().mux(m.lit(1, 32), ex_fp_class_result_choice_4)
  );
  const ex_fp_cmp_result_choice = ex_funct3
    .eq(m.lit(2, 2))
    .mux(
      m.lit(0, 31).cat(ex_fp_eq),
      ex_funct3
        .eq(m.lit(1, 1))
        .mux(
          m.lit(0, 31).cat(ex_fp_lt),
          ex_funct3.eq(m.lit(0, 1)).mux(m.lit(0, 31).cat(ex_fp_le), m.lit(0, 32))
        )
    );
  const ex_fp_cmp_result = m.node('ex_fp_cmp_result', ex_fp_cmp_result_choice);
  const ex_fp_exp_ge_127 = m.node('ex_fp_exp_ge_127', forwarded_rs1_choice_bit30.geq(m.lit(0x7f, 8)));
  const ex_fp_exp_gt_157 = m.node('ex_fp_exp_gt_157', forwarded_rs1_choice_bit30.gt(m.lit(0x9d, 8)));
  const ex_fp_exp_ge_150 = m.node('ex_fp_exp_ge_150', forwarded_rs1_choice_bit30.geq(m.lit(0x96, 8)));
  const ex_fp_shift_left_amt = m.node(
    'ex_fp_shift_left_amt',
    forwarded_rs1_choice_bit30.subWrap(m.lit(0x96, 8))
  );
  const ex_fp_shift_right_amt = m.node(
    'ex_fp_shift_right_amt',
    m.lit(0x96, 8).subWrap(forwarded_rs1_choice_bit30)
  );
  const ex_fp_mantissa = m.node('ex_fp_mantissa', m.lit(1, 1).cat(forwarded_rs1_choice.bits(22, 0)));
  const ex_fp_abs_int_from_float_choice = ex_fp_exp_ge_150.mux(
    m.lit(0, 8).cat(ex_fp_mantissa).shlWrap(ex_fp_shift_left_amt),
    m.lit(0, 8).cat(ex_fp_mantissa).shr(ex_fp_shift_right_amt)
  );
  const ex_fp_abs_int_from_float = m.node('ex_fp_abs_int_from_float', ex_fp_abs_int_from_float_choice);
  const ex_fp_signed_int_from_float = m.node(
    'ex_fp_signed_int_from_float',
    forwarded_rs1_choice
      .bits(31)
      .mux(ex_fp_abs_int_from_float.not().add(m.lit(1, 32)), ex_fp_abs_int_from_float)
      .bits(31, 0)
  );
  const ex_fcvt_w_s_result_choice = ex_fp_rs1_is_nan
    .or(ex_fp_exp_gt_157)
    .asUInt()
    .mux(m.lit(0x80000000, 32), ex_fp_exp_ge_127.not().asUInt().mux(m.lit(0, 32), ex_fp_signed_int_from_float));
  const ex_fcvt_w_s_result = m.node('ex_fcvt_w_s_result', ex_fcvt_w_s_result_choice);
  const ex_fcvt_wu_s_result_choice = ex_fp_rs1_is_nan
    .or(ex_fp_exp_gt_157)
    .asUInt()
    .or(forwarded_rs1_choice.bits(31))
    .asUInt()
    .mux(m.lit(0xffffffff, 32), ex_fp_exp_ge_127.not().asUInt().mux(m.lit(0, 32), ex_fp_abs_int_from_float));
  const ex_fcvt_wu_s_result = m.node('ex_fcvt_wu_s_result', ex_fcvt_wu_s_result_choice);
  const ex_fcvt_sw_sign = m.node(
    'ex_fcvt_sw_sign',
    ex_is_fcvt_s_w.mux(forwarded_rs1_choice.bits(31), m.lit(0, 1))
  );
  const ex_fcvt_sw_abs_2 = ex_is_fcvt_s_w
    .and(forwarded_rs1_choice.bits(31))
    .asUInt()
    .mux(forwarded_rs1_choice.not().add(m.lit(1, 32)), forwarded_rs1_choice)
    .bits(31, 0);
  const ex_fcvt_sw_abs = m.node('ex_fcvt_sw_abs', ex_fcvt_sw_abs_2);
  const ex_fcvt_sw_msb_seed = m.node('ex_fcvt_sw_msb_seed', m.lit(0, 6));
  const ex_fcvt_sw_msb_stage_0 = m.node(
    'ex_fcvt_sw_msb_stage_0',
    ex_fcvt_sw_abs.bits(0).mux(m.lit(0, 6), ex_fcvt_sw_msb_seed)
  );
  const ex_fcvt_sw_msb_stage_1 = m.node(
    'ex_fcvt_sw_msb_stage_1',
    ex_fcvt_sw_abs.bits(1).mux(m.lit(1, 6), ex_fcvt_sw_msb_stage_0)
  );
  const ex_fcvt_sw_msb_stage_2 = m.node(
    'ex_fcvt_sw_msb_stage_2',
    ex_fcvt_sw_abs.bits(2).mux(m.lit(2, 6), ex_fcvt_sw_msb_stage_1)
  );
  const ex_fcvt_sw_msb_stage_3 = m.node(
    'ex_fcvt_sw_msb_stage_3',
    ex_fcvt_sw_abs.bits(3).mux(m.lit(3, 6), ex_fcvt_sw_msb_stage_2)
  );
  const ex_fcvt_sw_msb_stage_4 = m.node(
    'ex_fcvt_sw_msb_stage_4',
    ex_fcvt_sw_abs.bits(4).mux(m.lit(4, 6), ex_fcvt_sw_msb_stage_3)
  );
  const ex_fcvt_sw_msb_stage_5 = m.node(
    'ex_fcvt_sw_msb_stage_5',
    ex_fcvt_sw_abs.bits(5).mux(m.lit(5, 6), ex_fcvt_sw_msb_stage_4)
  );
  const ex_fcvt_sw_msb_stage_6 = m.node(
    'ex_fcvt_sw_msb_stage_6',
    ex_fcvt_sw_abs.bits(6).mux(m.lit(6, 6), ex_fcvt_sw_msb_stage_5)
  );
  const ex_fcvt_sw_msb_stage_7 = m.node(
    'ex_fcvt_sw_msb_stage_7',
    ex_fcvt_sw_abs.bits(7).mux(m.lit(7, 6), ex_fcvt_sw_msb_stage_6)
  );
  const ex_fcvt_sw_msb_stage_8 = m.node(
    'ex_fcvt_sw_msb_stage_8',
    ex_fcvt_sw_abs.bits(8).mux(m.lit(8, 6), ex_fcvt_sw_msb_stage_7)
  );
  const ex_fcvt_sw_msb_stage_9 = m.node(
    'ex_fcvt_sw_msb_stage_9',
    ex_fcvt_sw_abs.bits(9).mux(m.lit(9, 6), ex_fcvt_sw_msb_stage_8)
  );
  const ex_fcvt_sw_msb_stage_10 = m.node(
    'ex_fcvt_sw_msb_stage_10',
    ex_fcvt_sw_abs.bits(10).mux(m.lit(0xa, 6), ex_fcvt_sw_msb_stage_9)
  );
  const ex_fcvt_sw_msb_stage_11 = m.node(
    'ex_fcvt_sw_msb_stage_11',
    ex_fcvt_sw_abs.bits(11).mux(m.lit(0xb, 6), ex_fcvt_sw_msb_stage_10)
  );
  const ex_fcvt_sw_msb_stage_12 = m.node(
    'ex_fcvt_sw_msb_stage_12',
    ex_fcvt_sw_abs.bits(12).mux(m.lit(0xc, 6), ex_fcvt_sw_msb_stage_11)
  );
  const ex_fcvt_sw_msb_stage_13 = m.node(
    'ex_fcvt_sw_msb_stage_13',
    ex_fcvt_sw_abs.bits(13).mux(m.lit(0xd, 6), ex_fcvt_sw_msb_stage_12)
  );
  const ex_fcvt_sw_msb_stage_14 = m.node(
    'ex_fcvt_sw_msb_stage_14',
    ex_fcvt_sw_abs.bits(14).mux(m.lit(0xe, 6), ex_fcvt_sw_msb_stage_13)
  );
  const ex_fcvt_sw_msb_stage_15 = m.node(
    'ex_fcvt_sw_msb_stage_15',
    ex_fcvt_sw_abs.bits(15).mux(m.lit(0xf, 6), ex_fcvt_sw_msb_stage_14)
  );
  const ex_fcvt_sw_msb_stage_16 = m.node(
    'ex_fcvt_sw_msb_stage_16',
    ex_fcvt_sw_abs.bits(16).mux(m.lit(0x10, 6), ex_fcvt_sw_msb_stage_15)
  );
  const ex_fcvt_sw_msb_stage_17 = m.node(
    'ex_fcvt_sw_msb_stage_17',
    ex_fcvt_sw_abs.bits(17).mux(m.lit(0x11, 6), ex_fcvt_sw_msb_stage_16)
  );
  const ex_fcvt_sw_msb_stage_18 = m.node(
    'ex_fcvt_sw_msb_stage_18',
    ex_fcvt_sw_abs.bits(18).mux(m.lit(0x12, 6), ex_fcvt_sw_msb_stage_17)
  );
  const ex_fcvt_sw_msb_stage_19 = m.node(
    'ex_fcvt_sw_msb_stage_19',
    ex_fcvt_sw_abs.bits(19).mux(m.lit(0x13, 6), ex_fcvt_sw_msb_stage_18)
  );
  const ex_fcvt_sw_msb_stage_20 = m.node(
    'ex_fcvt_sw_msb_stage_20',
    ex_fcvt_sw_abs.bits(20).mux(m.lit(0x14, 6), ex_fcvt_sw_msb_stage_19)
  );
  const ex_fcvt_sw_msb_stage_21 = m.node(
    'ex_fcvt_sw_msb_stage_21',
    ex_fcvt_sw_abs.bits(21).mux(m.lit(0x15, 6), ex_fcvt_sw_msb_stage_20)
  );
  const ex_fcvt_sw_msb_stage_22 = m.node(
    'ex_fcvt_sw_msb_stage_22',
    ex_fcvt_sw_abs.bits(22).mux(m.lit(0x16, 6), ex_fcvt_sw_msb_stage_21)
  );
  const ex_fcvt_sw_msb_stage_23 = m.node(
    'ex_fcvt_sw_msb_stage_23',
    ex_fcvt_sw_abs.bits(23).mux(m.lit(0x17, 6), ex_fcvt_sw_msb_stage_22)
  );
  const ex_fcvt_sw_msb_stage_24 = m.node(
    'ex_fcvt_sw_msb_stage_24',
    ex_fcvt_sw_abs.bits(24).mux(m.lit(0x18, 6), ex_fcvt_sw_msb_stage_23)
  );
  const ex_fcvt_sw_msb_stage_25 = m.node(
    'ex_fcvt_sw_msb_stage_25',
    ex_fcvt_sw_abs.bits(25).mux(m.lit(0x19, 6), ex_fcvt_sw_msb_stage_24)
  );
  const ex_fcvt_sw_msb_stage_26 = m.node(
    'ex_fcvt_sw_msb_stage_26',
    ex_fcvt_sw_abs.bits(26).mux(m.lit(0x1a, 6), ex_fcvt_sw_msb_stage_25)
  );
  const ex_fcvt_sw_msb_stage_27 = m.node(
    'ex_fcvt_sw_msb_stage_27',
    ex_fcvt_sw_abs.bits(27).mux(m.lit(0x1b, 6), ex_fcvt_sw_msb_stage_26)
  );
  const ex_fcvt_sw_msb_stage_28 = m.node(
    'ex_fcvt_sw_msb_stage_28',
    ex_fcvt_sw_abs.bits(28).mux(m.lit(0x1c, 6), ex_fcvt_sw_msb_stage_27)
  );
  const ex_fcvt_sw_msb_stage_29 = m.node(
    'ex_fcvt_sw_msb_stage_29',
    ex_fcvt_sw_abs.bits(29).mux(m.lit(0x1d, 6), ex_fcvt_sw_msb_stage_28)
  );
  const ex_fcvt_sw_msb_stage_30 = m.node(
    'ex_fcvt_sw_msb_stage_30',
    ex_fcvt_sw_abs.bits(30).mux(m.lit(0x1e, 6), ex_fcvt_sw_msb_stage_29)
  );
  const ex_fcvt_sw_msb_stage_31 = m.node(
    'ex_fcvt_sw_msb_stage_31',
    ex_fcvt_sw_abs.bits(31).mux(m.lit(0x1f, 6), ex_fcvt_sw_msb_stage_30)
  );
  const ex_fcvt_sw_msb = m.node('ex_fcvt_sw_msb', ex_fcvt_sw_msb_stage_31);
  const ex_fcvt_sw_nonzero = m.node('ex_fcvt_sw_nonzero', ex_fcvt_sw_abs.neq(m.lit(0, 32)));
  const ex_fcvt_sw_shift_left_amt = m.node('ex_fcvt_sw_shift_left_amt', m.lit(0x17, 6).subWrap(ex_fcvt_sw_msb));
  const ex_fcvt_sw_shift_right_amt = m.node(
    'ex_fcvt_sw_shift_right_amt',
    ex_fcvt_sw_msb.subWrap(m.lit(0x17, 6))
  );
  const ex_fcvt_sw_norm_choice = ex_fcvt_sw_msb
    .gt(m.lit(0x17, 6))
    .mux(ex_fcvt_sw_abs.shr(ex_fcvt_sw_shift_right_amt), ex_fcvt_sw_abs.shlWrap(ex_fcvt_sw_shift_left_amt));
  const ex_fcvt_sw_norm = m.node('ex_fcvt_sw_norm', ex_fcvt_sw_norm_choice);
  const ex_fcvt_sw_exp = m.node(
    'ex_fcvt_sw_exp',
    m.lit(0, 2).cat(ex_fcvt_sw_msb).add(m.lit(0x7f, 8)).bits(7, 0)
  );
  const ex_fcvt_s_w_result = m.node(
    'ex_fcvt_s_w_result',
    ex_fcvt_sw_nonzero.mux(ex_fcvt_sw_sign.cat(ex_fcvt_sw_exp).cat(ex_fcvt_sw_norm.bits(22, 0)), m.lit(0, 32))
  );
  const ex_fp_rs1_data64 = m.node('ex_fp_rs1_data64', ex_rd_src_data.cat(forwarded_rs1_choice));
  const ex_fp_rs2_data64 = m.node('ex_fp_rs2_data64', ex_rs2_hi_data.cat(ex_mem_rs2_data_in_choice));
  const ex_fp_rs3_data64 = m.node('ex_fp_rs3_data64', ex_rs3_hi_data.cat(ex_rs3_data));
  const ex_fp64_rs1_is_zero = m.node(
    'ex_fp64_rs1_is_zero',
    ex_fp_rs1_data64
      .bits(62, 52)
      .eq(m.lit(0, 11))
      .and(ex_fp_rs1_data64.bits(51, 0).eq(m.lit(0, 52)))
      .asUInt()
  );
  const ex_fp64_rs2_is_zero = m.node(
    'ex_fp64_rs2_is_zero',
    ex_fp_rs2_data64
      .bits(62, 52)
      .eq(m.lit(0, 11))
      .and(ex_fp_rs2_data64.bits(51, 0).eq(m.lit(0, 52)))
      .asUInt()
  );
  const ex_fp64_rs1_is_inf = m.node(
    'ex_fp64_rs1_is_inf',
    ex_fp_rs1_data64
      .bits(62, 52)
      .eq(m.lit(0x7ff, 11))
      .and(ex_fp_rs1_data64.bits(51, 0).eq(m.lit(0, 52)))
      .asUInt()
  );
  const ex_fp64_rs1_is_nan = m.node(
    'ex_fp64_rs1_is_nan',
    ex_fp_rs1_data64
      .bits(62, 52)
      .eq(m.lit(0x7ff, 11))
      .and(ex_fp_rs1_data64.bits(51, 0).neq(m.lit(0, 52)))
      .asUInt()
  );
  const ex_fp64_rs2_is_nan = m.node(
    'ex_fp64_rs2_is_nan',
    ex_fp_rs2_data64
      .bits(62, 52)
      .eq(m.lit(0x7ff, 11))
      .and(ex_fp_rs2_data64.bits(51, 0).neq(m.lit(0, 52)))
      .asUInt()
  );
  const ex_fp64_rs3_is_nan = m.node(
    'ex_fp64_rs3_is_nan',
    ex_fp_rs3_data64
      .bits(62, 52)
      .eq(m.lit(0x7ff, 11))
      .and(ex_fp_rs3_data64.bits(51, 0).neq(m.lit(0, 52)))
      .asUInt()
  );
  const ex_fp64_both_zero = m.node('ex_fp64_both_zero', ex_fp64_rs1_is_zero.and(ex_fp64_rs2_is_zero).asUInt());
  const ex_fp64_any_nan = m.node('ex_fp64_any_nan', ex_fp64_rs1_is_nan.or(ex_fp64_rs2_is_nan).asUInt());
  const ex_fp64_both_nan = m.node('ex_fp64_both_nan', ex_fp64_rs1_is_nan.and(ex_fp64_rs2_is_nan).asUInt());
  const ex_fp64_ordered_lt_choice = ex_fp_rs1_data64
    .bits(63)
    .neq(ex_fp_rs2_data64.bits(63))
    .mux(
      ex_fp_rs1_data64.bits(63),
      ex_fp_rs1_data64
        .bits(63)
        .eq(m.lit(0, 1))
        .mux(ex_fp_rs1_data64.lt(ex_fp_rs2_data64), ex_fp_rs1_data64.gt(ex_fp_rs2_data64))
    );
  const ex_fp64_ordered_lt = m.node(
    'ex_fp64_ordered_lt',
    ex_fp64_both_zero.mux(m.lit(0, 1), ex_fp64_ordered_lt_choice)
  );
  const ex_fp64_ordered_eq = m.node(
    'ex_fp64_ordered_eq',
    ex_fp_rs1_data64.eq(ex_fp_rs2_data64).or(ex_fp64_both_zero).asUInt()
  );
  const ex_fp64_lt = m.node('ex_fp64_lt', ex_fp64_any_nan.mux(m.lit(0, 1), ex_fp64_ordered_lt));
  const ex_fp64_eq = m.node('ex_fp64_eq', ex_fp64_any_nan.mux(m.lit(0, 1), ex_fp64_ordered_eq));
  const ex_fp64_le = m.node('ex_fp64_le', ex_fp64_lt.or(ex_fp64_eq));
  const ex_fsgnj_d_sign_choice = ex_funct3
    .eq(m.lit(1, 1))
    .mux(
      ex_fp_rs2_data64.bits(63).not().asUInt(),
      ex_funct3
        .eq(m.lit(2, 2))
        .mux(ex_fp_rs1_data64.bits(63).xor(ex_fp_rs2_data64.bits(63)).asUInt(), ex_fp_rs2_data64.bits(63))
    );
  const ex_fsgnj_d_sign = m.node(
    'ex_fsgnj_d_sign',
    ex_funct3.eq(m.lit(0, 1)).mux(ex_fp_rs2_data64.bits(63), ex_fsgnj_d_sign_choice)
  );
  const ex_fsgnj_d_result64 = m.node(
    'ex_fsgnj_d_result64',
    ex_fsgnj_d_sign.asUInt().cat(ex_fp_rs1_data64.bits(62, 0))
  );
  const ex_fp64_canonical_nan = m.node('ex_fp64_canonical_nan', m.lit(0x7ff8000000000000n, 64));
  const ex_fp64_min_zero = m.node(
    'ex_fp64_min_zero',
    ex_fp_rs1_data64
      .bits(63)
      .or(ex_fp_rs2_data64.bits(63))
      .asUInt()
      .mux(m.lit(1, 1).cat(m.lit(0, 63)), m.lit(0, 64))
  );
  const ex_fp64_max_zero = m.node(
    'ex_fp64_max_zero',
    ex_fp_rs1_data64
      .bits(63)
      .and(ex_fp_rs2_data64.bits(63))
      .asUInt()
      .mux(m.lit(1, 1).cat(m.lit(0, 63)), m.lit(0, 64))
  );
  const ex_fp64_min_result_choice = ex_fp64_rs1_is_nan.mux(
    ex_fp_rs2_data64,
    ex_fp64_rs2_is_nan.mux(
      ex_fp_rs1_data64,
      ex_fp64_both_zero.mux(ex_fp64_min_zero, ex_fp64_lt.mux(ex_fp_rs1_data64, ex_fp_rs2_data64))
    )
  );
  const ex_fp64_min_result = m.node(
    'ex_fp64_min_result',
    ex_fp64_both_nan.mux(ex_fp64_canonical_nan, ex_fp64_min_result_choice)
  );
  const ex_fp64_max_result_choice = ex_fp64_rs1_is_nan.mux(
    ex_fp_rs2_data64,
    ex_fp64_rs2_is_nan.mux(
      ex_fp_rs1_data64,
      ex_fp64_both_zero.mux(ex_fp64_max_zero, ex_fp64_lt.mux(ex_fp_rs2_data64, ex_fp_rs1_data64))
    )
  );
  const ex_fp64_max_result = m.node(
    'ex_fp64_max_result',
    ex_fp64_both_nan.mux(ex_fp64_canonical_nan, ex_fp64_max_result_choice)
  );
  const ex_fp64_minmax_result = m.node(
    'ex_fp64_minmax_result',
    ex_funct3.eq(m.lit(0, 3)).mux(ex_fp64_min_result, ex_fp64_max_result)
  );
  const ex_fp_cmp_d_result_choice = ex_funct3
    .eq(m.lit(2, 2))
    .mux(
      m.lit(0, 31).cat(ex_fp64_eq),
      ex_funct3
        .eq(m.lit(1, 1))
        .mux(
          m.lit(0, 31).cat(ex_fp64_lt),
          ex_funct3.eq(m.lit(0, 1)).mux(m.lit(0, 31).cat(ex_fp64_le), m.lit(0, 32))
        )
    );
  const ex_fp_cmp_d_result = m.node('ex_fp_cmp_d_result', ex_fp_cmp_d_result_choice);
  const ex_fp64_rs1_is_subnormal = m.node(
    'ex_fp64_rs1_is_subnormal',
    ex_fp_rs1_data64
      .bits(62, 52)
      .eq(m.lit(0, 11))
      .and(ex_fp_rs1_data64.bits(51, 0).neq(m.lit(0, 52)))
      .asUInt()
  );
  const ex_fp64_rs1_is_normal = m.node(
    'ex_fp64_rs1_is_normal',
    ex_fp_rs1_data64
      .bits(62, 52)
      .neq(m.lit(0, 11))
      .and(ex_fp_rs1_data64.bits(62, 52).neq(m.lit(0x7ff, 11)))
      .asUInt()
  );
  const ex_fp64_rs1_is_snan = m.node(
    'ex_fp64_rs1_is_snan',
    ex_fp64_rs1_is_nan.and(ex_fp_rs1_data64.bits(51, 0).bits(51).eq(m.lit(0, 1))).asUInt()
  );
  const ex_fp64_rs1_is_qnan = m.node(
    'ex_fp64_rs1_is_qnan',
    ex_fp64_rs1_is_nan.and(ex_fp_rs1_data64.bits(51, 0).bits(51).eq(m.lit(1, 1))).asUInt()
  );
  const ex_fp64_class_result_choice = ex_fp64_rs1_is_inf
    .and(ex_fp_rs1_data64.bits(63).not().asUInt())
    .asUInt()
    .mux(
      m.lit(0x80, 32),
      ex_fp64_rs1_is_snan.mux(m.lit(0x100, 32), ex_fp64_rs1_is_qnan.mux(m.lit(0x200, 32), m.lit(0, 32)))
    );
  const ex_fp64_class_result_choice_2 = ex_fp64_rs1_is_subnormal
    .and(ex_fp_rs1_data64.bits(63).not().asUInt())
    .asUInt()
    .mux(
      m.lit(0x20, 32),
      ex_fp64_rs1_is_normal
        .and(ex_fp_rs1_data64.bits(63).not().asUInt())
        .asUInt()
        .mux(m.lit(0x40, 32), ex_fp64_class_result_choice)
    );
  const ex_fp64_class_result_choice_3 = ex_fp64_rs1_is_zero
    .and(ex_fp_rs1_data64.bits(63))
    .asUInt()
    .mux(
      m.lit(8, 32),
      ex_fp64_rs1_is_zero
        .and(ex_fp_rs1_data64.bits(63).not().asUInt())
        .asUInt()
        .mux(m.lit(0x10, 32), ex_fp64_class_result_choice_2)
    );
  const ex_fp64_class_result_choice_4 = ex_fp64_rs1_is_normal
    .and(ex_fp_rs1_data64.bits(63))
    .asUInt()
    .mux(
      m.lit(2, 32),
      ex_fp64_rs1_is_subnormal
        .and(ex_fp_rs1_data64.bits(63))
        .asUInt()
        .mux(m.lit(4, 32), ex_fp64_class_result_choice_3)
    );
  const ex_fp64_class_result = m.node(
    'ex_fp64_class_result',
    ex_fp64_rs1_is_inf.and(ex_fp_rs1_data64.bits(63)).asUInt().mux(m.lit(1, 32), ex_fp64_class_result_choice_4)
  );
  const ex_fp64_rs1_exp_le_896 = m.node(
    'ex_fp64_rs1_exp_le_896',
    ex_fp_rs1_data64.bits(62, 52).leq(m.lit(0x380, 11))
  );
  const ex_fp64_rs1_exp_gt_1150 = m.node(
    'ex_fp64_rs1_exp_gt_1150',
    ex_fp_rs1_data64.bits(62, 52).gt(m.lit(0x47e, 11))
  );
  const ex_fcvt_sd_exp11 = m.node('ex_fcvt_sd_exp11', ex_fp_rs1_data64.bits(62, 52).subWrap(m.lit(0x380, 11)));
  const ex_fcvt_s_d_zero = m.node('ex_fcvt_s_d_zero', ex_fp_rs1_data64.bits(63).asUInt().cat(m.lit(0, 31)));
  const ex_fcvt_s_d_inf = m.node(
    'ex_fcvt_s_d_inf',
    ex_fp_rs1_data64.bits(63).asUInt().cat(m.lit(0xff, 8)).cat(m.lit(0, 23))
  );
  const ex_fcvt_s_d_norm = m.node(
    'ex_fcvt_s_d_norm',
    ex_fp_rs1_data64
      .bits(63)
      .asUInt()
      .cat(ex_fcvt_sd_exp11.bits(7, 0))
      .cat(ex_fp_rs1_data64.bits(51, 0).bits(51, 29))
  );
  const ex_fcvt_s_d_result_choice = ex_fp64_rs1_is_inf.mux(
    ex_fcvt_s_d_inf,
    ex_fp64_rs1_exp_le_896.mux(ex_fcvt_s_d_zero, ex_fp64_rs1_exp_gt_1150.mux(ex_fcvt_s_d_inf, ex_fcvt_s_d_norm))
  );
  const ex_fcvt_s_d_result = m.node(
    'ex_fcvt_s_d_result',
    ex_fp64_rs1_is_zero.mux(
      ex_fcvt_s_d_zero,
      ex_fp64_rs1_is_nan.mux(m.lit(0x7fc00000, 32), ex_fcvt_s_d_result_choice)
    )
  );
  const ex_fp64_exp_ge_1023 = m.node(
    'ex_fp64_exp_ge_1023',
    ex_fp_rs1_data64.bits(62, 52).geq(m.lit(0x3ff, 11))
  );
  const ex_fp64_exp_gt_1053 = m.node('ex_fp64_exp_gt_1053', ex_fp_rs1_data64.bits(62, 52).gt(m.lit(0x41d, 11)));
  const ex_fp64_exp_ge_1075 = m.node(
    'ex_fp64_exp_ge_1075',
    ex_fp_rs1_data64.bits(62, 52).geq(m.lit(0x433, 11))
  );
  const ex_fp64_shift_left_amt = m.node(
    'ex_fp64_shift_left_amt',
    ex_fp_rs1_data64.bits(62, 52).subWrap(m.lit(0x433, 11))
  );
  const ex_fp64_shift_right_amt = m.node(
    'ex_fp64_shift_right_amt',
    m.lit(0x433, 11).subWrap(ex_fp_rs1_data64.bits(62, 52))
  );
  const ex_fp64_mantissa = m.node('ex_fp64_mantissa', m.lit(1, 1).cat(ex_fp_rs1_data64.bits(51, 0)));
  const ex_fp64_abs_int_from_double_choice = ex_fp64_exp_ge_1075.mux(
    m.lit(0, 11).cat(ex_fp64_mantissa).shlWrap(ex_fp64_shift_left_amt),
    m.lit(0, 11).cat(ex_fp64_mantissa).shr(ex_fp64_shift_right_amt)
  );
  const ex_fp64_abs_int_from_double = m.node('ex_fp64_abs_int_from_double', ex_fp64_abs_int_from_double_choice);
  const ex_fp64_signed_int_from_double = m.node(
    'ex_fp64_signed_int_from_double',
    ex_fp_rs1_data64
      .bits(63)
      .mux(ex_fp64_abs_int_from_double.not().add(m.lit(1, 64)), ex_fp64_abs_int_from_double)
      .bits(63, 0)
  );
  const ex_fcvt_w_d_result_choice = ex_fp64_rs1_is_nan
    .or(ex_fp64_exp_gt_1053)
    .asUInt()
    .mux(
      m.lit(0x80000000, 32),
      ex_fp64_exp_ge_1023.not().asUInt().mux(m.lit(0, 32), ex_fp64_signed_int_from_double.bits(31, 0))
    );
  const ex_fcvt_w_d_result = m.node('ex_fcvt_w_d_result', ex_fcvt_w_d_result_choice);
  const ex_fcvt_wu_d_result_choice = ex_fp64_rs1_is_nan
    .or(ex_fp64_exp_gt_1053)
    .asUInt()
    .or(ex_fp_rs1_data64.bits(63))
    .asUInt()
    .mux(
      m.lit(0xffffffff, 32),
      ex_fp64_exp_ge_1023.not().asUInt().mux(m.lit(0, 32), ex_fp64_abs_int_from_double.bits(31, 0))
    );
  const ex_fcvt_wu_d_result = m.node('ex_fcvt_wu_d_result', ex_fcvt_wu_d_result_choice);
  const ex_fp64_rs2_exp_ge_1023 = m.node(
    'ex_fp64_rs2_exp_ge_1023',
    ex_fp_rs2_data64.bits(62, 52).geq(m.lit(0x3ff, 11))
  );
  const ex_fp64_rs2_exp_gt_1053 = m.node(
    'ex_fp64_rs2_exp_gt_1053',
    ex_fp_rs2_data64.bits(62, 52).gt(m.lit(0x41d, 11))
  );
  const ex_fp64_rs2_exp_ge_1075 = m.node(
    'ex_fp64_rs2_exp_ge_1075',
    ex_fp_rs2_data64.bits(62, 52).geq(m.lit(0x433, 11))
  );
  const ex_fp64_rs2_shift_left_amt = m.node(
    'ex_fp64_rs2_shift_left_amt',
    ex_fp_rs2_data64.bits(62, 52).subWrap(m.lit(0x433, 11))
  );
  const ex_fp64_rs2_shift_right_amt = m.node(
    'ex_fp64_rs2_shift_right_amt',
    m.lit(0x433, 11).subWrap(ex_fp_rs2_data64.bits(62, 52))
  );
  const ex_fp64_rs2_mantissa = m.node('ex_fp64_rs2_mantissa', m.lit(1, 1).cat(ex_fp_rs2_data64.bits(51, 0)));
  const ex_fp64_rs2_abs_int_from_double_choice = ex_fp64_rs2_exp_ge_1075.mux(
    m.lit(0, 11).cat(ex_fp64_rs2_mantissa).shlWrap(ex_fp64_rs2_shift_left_amt),
    m.lit(0, 11).cat(ex_fp64_rs2_mantissa).shr(ex_fp64_rs2_shift_right_amt)
  );
  const ex_fp64_rs2_abs_int_from_double = m.node(
    'ex_fp64_rs2_abs_int_from_double',
    ex_fp64_rs2_abs_int_from_double_choice
  );
  const ex_fp64_rs2_signed_int_from_double = m.node(
    'ex_fp64_rs2_signed_int_from_double',
    ex_fp_rs2_data64
      .bits(63)
      .mux(ex_fp64_rs2_abs_int_from_double.not().add(m.lit(1, 64)), ex_fp64_rs2_abs_int_from_double)
      .bits(63, 0)
  );
  const ex_fcvt_w_d_rs2_result_choice = ex_fp64_rs2_is_nan
    .or(ex_fp64_rs2_exp_gt_1053)
    .asUInt()
    .mux(
      m.lit(0x80000000, 32),
      ex_fp64_rs2_exp_ge_1023.not().asUInt().mux(m.lit(0, 32), ex_fp64_rs2_signed_int_from_double.bits(31, 0))
    );
  const ex_fcvt_w_d_rs2_result = m.node('ex_fcvt_w_d_rs2_result', ex_fcvt_w_d_rs2_result_choice);
  const ex_fp64_rs3_exp_ge_1023 = m.node(
    'ex_fp64_rs3_exp_ge_1023',
    ex_fp_rs3_data64.bits(62, 52).geq(m.lit(0x3ff, 11))
  );
  const ex_fp64_rs3_exp_gt_1053 = m.node(
    'ex_fp64_rs3_exp_gt_1053',
    ex_fp_rs3_data64.bits(62, 52).gt(m.lit(0x41d, 11))
  );
  const ex_fp64_rs3_exp_ge_1075 = m.node(
    'ex_fp64_rs3_exp_ge_1075',
    ex_fp_rs3_data64.bits(62, 52).geq(m.lit(0x433, 11))
  );
  const ex_fp64_rs3_shift_left_amt = m.node(
    'ex_fp64_rs3_shift_left_amt',
    ex_fp_rs3_data64.bits(62, 52).subWrap(m.lit(0x433, 11))
  );
  const ex_fp64_rs3_shift_right_amt = m.node(
    'ex_fp64_rs3_shift_right_amt',
    m.lit(0x433, 11).subWrap(ex_fp_rs3_data64.bits(62, 52))
  );
  const ex_fp64_rs3_mantissa = m.node('ex_fp64_rs3_mantissa', m.lit(1, 1).cat(ex_fp_rs3_data64.bits(51, 0)));
  const ex_fp64_rs3_abs_int_from_double_choice = ex_fp64_rs3_exp_ge_1075.mux(
    m.lit(0, 11).cat(ex_fp64_rs3_mantissa).shlWrap(ex_fp64_rs3_shift_left_amt),
    m.lit(0, 11).cat(ex_fp64_rs3_mantissa).shr(ex_fp64_rs3_shift_right_amt)
  );
  const ex_fp64_rs3_abs_int_from_double = m.node(
    'ex_fp64_rs3_abs_int_from_double',
    ex_fp64_rs3_abs_int_from_double_choice
  );
  const ex_fp64_rs3_signed_int_from_double = m.node(
    'ex_fp64_rs3_signed_int_from_double',
    ex_fp_rs3_data64
      .bits(63)
      .mux(ex_fp64_rs3_abs_int_from_double.not().add(m.lit(1, 64)), ex_fp64_rs3_abs_int_from_double)
      .bits(63, 0)
  );
  const ex_fcvt_w_d_rs3_result_choice = ex_fp64_rs3_is_nan
    .or(ex_fp64_rs3_exp_gt_1053)
    .asUInt()
    .mux(
      m.lit(0x80000000, 32),
      ex_fp64_rs3_exp_ge_1023.not().asUInt().mux(m.lit(0, 32), ex_fp64_rs3_signed_int_from_double.bits(31, 0))
    );
  const ex_fcvt_w_d_rs3_result = m.node('ex_fcvt_w_d_rs3_result', ex_fcvt_w_d_rs3_result_choice);
  const ex_d_add_i32 = m.node('ex_d_add_i32', ex_fcvt_w_d_result.add(ex_fcvt_w_d_rs2_result).bits(31, 0));
  const ex_d_sub_i32 = m.node('ex_d_sub_i32', ex_fcvt_w_d_result.subWrap(ex_fcvt_w_d_rs2_result));
  const ex_d_mul_a_abs = m.node(
    'ex_d_mul_a_abs',
    ex_fcvt_w_d_result
      .bits(31)
      .mux(ex_fcvt_w_d_result.not().add(m.lit(1, 32)), ex_fcvt_w_d_result)
      .bits(31, 0)
  );
  const ex_d_mul_b_abs = m.node(
    'ex_d_mul_b_abs',
    ex_fcvt_w_d_rs2_result
      .bits(31)
      .mux(ex_fcvt_w_d_rs2_result.not().add(m.lit(1, 32)), ex_fcvt_w_d_rs2_result)
      .bits(31, 0)
  );
  const ex_d_mul_abs64 = m.node(
    'ex_d_mul_abs64',
    m.lit(0, 32).cat(ex_d_mul_a_abs).mul(m.lit(0, 32).cat(ex_d_mul_b_abs)).bits(63, 0)
  );
  const ex_d_mul_neg = m.node(
    'ex_d_mul_neg',
    ex_fcvt_w_d_result.bits(31).xor(ex_fcvt_w_d_rs2_result.bits(31)).asUInt()
  );
  const ex_d_mul_i64 = m.node(
    'ex_d_mul_i64',
    ex_d_mul_neg.mux(ex_d_mul_abs64.not().add(m.lit(1, 64)), ex_d_mul_abs64).bits(63, 0)
  );
  const ex_d_fmadd_i32 = m.node(
    'ex_d_fmadd_i32',
    ex_d_mul_i64.bits(31, 0).add(ex_fcvt_w_d_rs3_result).bits(31, 0)
  );
  const ex_d_fmsub_i32 = m.node('ex_d_fmsub_i32', ex_d_mul_i64.bits(31, 0).subWrap(ex_fcvt_w_d_rs3_result));
  const ex_d_fnmsub_i32 = m.node(
    'ex_d_fnmsub_i32',
    ex_d_mul_i64.bits(31, 0).not().add(m.lit(1, 32)).add(ex_fcvt_w_d_rs3_result).bits(31, 0)
  );
  const ex_d_fnmadd_i32 = m.node(
    'ex_d_fnmadd_i32',
    ex_d_mul_i64.bits(31, 0).not().add(m.lit(1, 32)).subWrap(ex_fcvt_w_d_rs3_result).bits(31, 0)
  );
  const ex_d_div_a_abs = m.node(
    'ex_d_div_a_abs',
    ex_fcvt_w_d_result
      .bits(31)
      .mux(ex_fcvt_w_d_result.not().add(m.lit(1, 32)), ex_fcvt_w_d_result)
      .bits(31, 0)
  );
  const ex_d_div_b_abs = m.node(
    'ex_d_div_b_abs',
    ex_fcvt_w_d_rs2_result
      .bits(31)
      .mux(ex_fcvt_w_d_rs2_result.not().add(m.lit(1, 32)), ex_fcvt_w_d_rs2_result)
      .bits(31, 0)
  );
  const ex_d_div_abs = m.node(
    'ex_d_div_abs',
    ex_d_div_b_abs
      .eq(m.lit(0, 32))
      .mux(m.lit(0, 32), ex_d_div_a_abs.div(ex_d_div_b_abs))
  );
  const ex_d_div_neg = m.node(
    'ex_d_div_neg',
    ex_fcvt_w_d_result.bits(31).xor(ex_fcvt_w_d_rs2_result.bits(31)).asUInt()
  );
  const ex_d_div_i32 = m.node(
    'ex_d_div_i32',
    ex_d_div_neg.mux(ex_d_div_abs.not().add(m.lit(1, 32)), ex_d_div_abs).bits(31, 0)
  );
  const ex_d_sqrt_input_abs = m.node(
    'ex_d_sqrt_input_abs',
    ex_fcvt_w_d_result
      .bits(31)
      .mux(ex_fcvt_w_d_result.not().add(m.lit(1, 32)), ex_fcvt_w_d_result)
      .bits(31, 0)
  );
  const ex_d_sqrt_result_seed = m.node('ex_d_sqrt_result_seed', m.lit(0, 32));
  const ex_d_sqrt_trial_15 = m.node('ex_d_sqrt_trial_15', ex_d_sqrt_result_seed.or(m.lit(0x8000, 32)));
  const ex_d_sqrt_trial_sq_15 = m.node(
    'ex_d_sqrt_trial_sq_15',
    m.lit(0, 32).cat(ex_d_sqrt_trial_15).mul(m.lit(0, 32).cat(ex_d_sqrt_trial_15)).bits(63, 0)
  );
  const ex_d_sqrt_result_stage_15 = m.node(
    'ex_d_sqrt_result_stage_15',
    ex_d_sqrt_trial_sq_15
      .leq(m.lit(0, 32).cat(ex_d_sqrt_input_abs))
      .mux(ex_d_sqrt_trial_15, ex_d_sqrt_result_seed)
  );
  const ex_d_sqrt_trial_14 = m.node('ex_d_sqrt_trial_14', ex_d_sqrt_result_stage_15.or(m.lit(0x4000, 32)));
  const ex_d_sqrt_trial_sq_14 = m.node(
    'ex_d_sqrt_trial_sq_14',
    m.lit(0, 32).cat(ex_d_sqrt_trial_14).mul(m.lit(0, 32).cat(ex_d_sqrt_trial_14)).bits(63, 0)
  );
  const ex_d_sqrt_result_stage_14 = m.node(
    'ex_d_sqrt_result_stage_14',
    ex_d_sqrt_trial_sq_14
      .leq(m.lit(0, 32).cat(ex_d_sqrt_input_abs))
      .mux(ex_d_sqrt_trial_14, ex_d_sqrt_result_stage_15)
  );
  const ex_d_sqrt_trial_13 = m.node('ex_d_sqrt_trial_13', ex_d_sqrt_result_stage_14.or(m.lit(0x2000, 32)));
  const ex_d_sqrt_trial_sq_13 = m.node(
    'ex_d_sqrt_trial_sq_13',
    m.lit(0, 32).cat(ex_d_sqrt_trial_13).mul(m.lit(0, 32).cat(ex_d_sqrt_trial_13)).bits(63, 0)
  );
  const ex_d_sqrt_result_stage_13 = m.node(
    'ex_d_sqrt_result_stage_13',
    ex_d_sqrt_trial_sq_13
      .leq(m.lit(0, 32).cat(ex_d_sqrt_input_abs))
      .mux(ex_d_sqrt_trial_13, ex_d_sqrt_result_stage_14)
  );
  const ex_d_sqrt_trial_12 = m.node('ex_d_sqrt_trial_12', ex_d_sqrt_result_stage_13.or(m.lit(0x1000, 32)));
  const ex_d_sqrt_trial_sq_12 = m.node(
    'ex_d_sqrt_trial_sq_12',
    m.lit(0, 32).cat(ex_d_sqrt_trial_12).mul(m.lit(0, 32).cat(ex_d_sqrt_trial_12)).bits(63, 0)
  );
  const ex_d_sqrt_result_stage_12 = m.node(
    'ex_d_sqrt_result_stage_12',
    ex_d_sqrt_trial_sq_12
      .leq(m.lit(0, 32).cat(ex_d_sqrt_input_abs))
      .mux(ex_d_sqrt_trial_12, ex_d_sqrt_result_stage_13)
  );
  const ex_d_sqrt_trial_11 = m.node('ex_d_sqrt_trial_11', ex_d_sqrt_result_stage_12.or(m.lit(0x800, 32)));
  const ex_d_sqrt_trial_sq_11 = m.node(
    'ex_d_sqrt_trial_sq_11',
    m.lit(0, 32).cat(ex_d_sqrt_trial_11).mul(m.lit(0, 32).cat(ex_d_sqrt_trial_11)).bits(63, 0)
  );
  const ex_d_sqrt_result_stage_11 = m.node(
    'ex_d_sqrt_result_stage_11',
    ex_d_sqrt_trial_sq_11
      .leq(m.lit(0, 32).cat(ex_d_sqrt_input_abs))
      .mux(ex_d_sqrt_trial_11, ex_d_sqrt_result_stage_12)
  );
  const ex_d_sqrt_trial_10 = m.node('ex_d_sqrt_trial_10', ex_d_sqrt_result_stage_11.or(m.lit(0x400, 32)));
  const ex_d_sqrt_trial_sq_10 = m.node(
    'ex_d_sqrt_trial_sq_10',
    m.lit(0, 32).cat(ex_d_sqrt_trial_10).mul(m.lit(0, 32).cat(ex_d_sqrt_trial_10)).bits(63, 0)
  );
  const ex_d_sqrt_result_stage_10 = m.node(
    'ex_d_sqrt_result_stage_10',
    ex_d_sqrt_trial_sq_10
      .leq(m.lit(0, 32).cat(ex_d_sqrt_input_abs))
      .mux(ex_d_sqrt_trial_10, ex_d_sqrt_result_stage_11)
  );
  const ex_d_sqrt_trial_9 = m.node('ex_d_sqrt_trial_9', ex_d_sqrt_result_stage_10.or(m.lit(0x200, 32)));
  const ex_d_sqrt_trial_sq_9 = m.node(
    'ex_d_sqrt_trial_sq_9',
    m.lit(0, 32).cat(ex_d_sqrt_trial_9).mul(m.lit(0, 32).cat(ex_d_sqrt_trial_9)).bits(63, 0)
  );
  const ex_d_sqrt_result_stage_9 = m.node(
    'ex_d_sqrt_result_stage_9',
    ex_d_sqrt_trial_sq_9
      .leq(m.lit(0, 32).cat(ex_d_sqrt_input_abs))
      .mux(ex_d_sqrt_trial_9, ex_d_sqrt_result_stage_10)
  );
  const ex_d_sqrt_trial_8 = m.node('ex_d_sqrt_trial_8', ex_d_sqrt_result_stage_9.or(m.lit(0x100, 32)));
  const ex_d_sqrt_trial_sq_8 = m.node(
    'ex_d_sqrt_trial_sq_8',
    m.lit(0, 32).cat(ex_d_sqrt_trial_8).mul(m.lit(0, 32).cat(ex_d_sqrt_trial_8)).bits(63, 0)
  );
  const ex_d_sqrt_result_stage_8 = m.node(
    'ex_d_sqrt_result_stage_8',
    ex_d_sqrt_trial_sq_8
      .leq(m.lit(0, 32).cat(ex_d_sqrt_input_abs))
      .mux(ex_d_sqrt_trial_8, ex_d_sqrt_result_stage_9)
  );
  const ex_d_sqrt_trial_7 = m.node('ex_d_sqrt_trial_7', ex_d_sqrt_result_stage_8.or(m.lit(0x80, 32)));
  const ex_d_sqrt_trial_sq_7 = m.node(
    'ex_d_sqrt_trial_sq_7',
    m.lit(0, 32).cat(ex_d_sqrt_trial_7).mul(m.lit(0, 32).cat(ex_d_sqrt_trial_7)).bits(63, 0)
  );
  const ex_d_sqrt_result_stage_7 = m.node(
    'ex_d_sqrt_result_stage_7',
    ex_d_sqrt_trial_sq_7
      .leq(m.lit(0, 32).cat(ex_d_sqrt_input_abs))
      .mux(ex_d_sqrt_trial_7, ex_d_sqrt_result_stage_8)
  );
  const ex_d_sqrt_trial_6 = m.node('ex_d_sqrt_trial_6', ex_d_sqrt_result_stage_7.or(m.lit(0x40, 32)));
  const ex_d_sqrt_trial_sq_6 = m.node(
    'ex_d_sqrt_trial_sq_6',
    m.lit(0, 32).cat(ex_d_sqrt_trial_6).mul(m.lit(0, 32).cat(ex_d_sqrt_trial_6)).bits(63, 0)
  );
  const ex_d_sqrt_result_stage_6 = m.node(
    'ex_d_sqrt_result_stage_6',
    ex_d_sqrt_trial_sq_6
      .leq(m.lit(0, 32).cat(ex_d_sqrt_input_abs))
      .mux(ex_d_sqrt_trial_6, ex_d_sqrt_result_stage_7)
  );
  const ex_d_sqrt_trial_5 = m.node('ex_d_sqrt_trial_5', ex_d_sqrt_result_stage_6.or(m.lit(0x20, 32)));
  const ex_d_sqrt_trial_sq_5 = m.node(
    'ex_d_sqrt_trial_sq_5',
    m.lit(0, 32).cat(ex_d_sqrt_trial_5).mul(m.lit(0, 32).cat(ex_d_sqrt_trial_5)).bits(63, 0)
  );
  const ex_d_sqrt_result_stage_5 = m.node(
    'ex_d_sqrt_result_stage_5',
    ex_d_sqrt_trial_sq_5
      .leq(m.lit(0, 32).cat(ex_d_sqrt_input_abs))
      .mux(ex_d_sqrt_trial_5, ex_d_sqrt_result_stage_6)
  );
  const ex_d_sqrt_trial_4 = m.node('ex_d_sqrt_trial_4', ex_d_sqrt_result_stage_5.or(m.lit(0x10, 32)));
  const ex_d_sqrt_trial_sq_4 = m.node(
    'ex_d_sqrt_trial_sq_4',
    m.lit(0, 32).cat(ex_d_sqrt_trial_4).mul(m.lit(0, 32).cat(ex_d_sqrt_trial_4)).bits(63, 0)
  );
  const ex_d_sqrt_result_stage_4 = m.node(
    'ex_d_sqrt_result_stage_4',
    ex_d_sqrt_trial_sq_4
      .leq(m.lit(0, 32).cat(ex_d_sqrt_input_abs))
      .mux(ex_d_sqrt_trial_4, ex_d_sqrt_result_stage_5)
  );
  const ex_d_sqrt_trial_3 = m.node('ex_d_sqrt_trial_3', ex_d_sqrt_result_stage_4.or(m.lit(8, 32)));
  const ex_d_sqrt_trial_sq_3 = m.node(
    'ex_d_sqrt_trial_sq_3',
    m.lit(0, 32).cat(ex_d_sqrt_trial_3).mul(m.lit(0, 32).cat(ex_d_sqrt_trial_3)).bits(63, 0)
  );
  const ex_d_sqrt_result_stage_3 = m.node(
    'ex_d_sqrt_result_stage_3',
    ex_d_sqrt_trial_sq_3
      .leq(m.lit(0, 32).cat(ex_d_sqrt_input_abs))
      .mux(ex_d_sqrt_trial_3, ex_d_sqrt_result_stage_4)
  );
  const ex_d_sqrt_trial_2 = m.node('ex_d_sqrt_trial_2', ex_d_sqrt_result_stage_3.or(m.lit(4, 32)));
  const ex_d_sqrt_trial_sq_2 = m.node(
    'ex_d_sqrt_trial_sq_2',
    m.lit(0, 32).cat(ex_d_sqrt_trial_2).mul(m.lit(0, 32).cat(ex_d_sqrt_trial_2)).bits(63, 0)
  );
  const ex_d_sqrt_result_stage_2 = m.node(
    'ex_d_sqrt_result_stage_2',
    ex_d_sqrt_trial_sq_2
      .leq(m.lit(0, 32).cat(ex_d_sqrt_input_abs))
      .mux(ex_d_sqrt_trial_2, ex_d_sqrt_result_stage_3)
  );
  const ex_d_sqrt_trial_1 = m.node('ex_d_sqrt_trial_1', ex_d_sqrt_result_stage_2.or(m.lit(2, 32)));
  const ex_d_sqrt_trial_sq_1 = m.node(
    'ex_d_sqrt_trial_sq_1',
    m.lit(0, 32).cat(ex_d_sqrt_trial_1).mul(m.lit(0, 32).cat(ex_d_sqrt_trial_1)).bits(63, 0)
  );
  const ex_d_sqrt_result_stage_1 = m.node(
    'ex_d_sqrt_result_stage_1',
    ex_d_sqrt_trial_sq_1
      .leq(m.lit(0, 32).cat(ex_d_sqrt_input_abs))
      .mux(ex_d_sqrt_trial_1, ex_d_sqrt_result_stage_2)
  );
  const ex_d_sqrt_trial_0 = m.node('ex_d_sqrt_trial_0', ex_d_sqrt_result_stage_1.or(m.lit(1, 32)));
  const ex_d_sqrt_trial_sq_0 = m.node(
    'ex_d_sqrt_trial_sq_0',
    m.lit(0, 32).cat(ex_d_sqrt_trial_0).mul(m.lit(0, 32).cat(ex_d_sqrt_trial_0)).bits(63, 0)
  );
  const ex_d_sqrt_result_stage_0 = m.node(
    'ex_d_sqrt_result_stage_0',
    ex_d_sqrt_trial_sq_0
      .leq(m.lit(0, 32).cat(ex_d_sqrt_input_abs))
      .mux(ex_d_sqrt_trial_0, ex_d_sqrt_result_stage_1)
  );
  const ex_d_sqrt_i32 = m.node(
    'ex_d_sqrt_i32',
    ex_fcvt_w_d_result.bits(31).mux(m.lit(0, 32), ex_d_sqrt_result_stage_0)
  );
  const ex_d_alu_i32_choice = ex_is_fnmsub_d.mux(
    ex_d_fnmsub_i32,
    ex_is_fnmadd_d.mux(
      ex_d_fnmadd_i32,
      ex_is_fdiv_d.mux(ex_d_div_i32, ex_is_fsqrt_d.mux(ex_d_sqrt_i32, m.lit(0, 32)))
    )
  );
  const ex_d_alu_i32_choice_2 = ex_is_fsub_d.mux(
    ex_d_sub_i32,
    ex_is_fmul_d.mux(
      ex_d_mul_i64.bits(31, 0),
      ex_is_fmadd_d.mux(ex_d_fmadd_i32, ex_is_fmsub_d.mux(ex_d_fmsub_i32, ex_d_alu_i32_choice))
    )
  );
  const ex_d_alu_i32 = m.node('ex_d_alu_i32', ex_is_fadd_d.mux(ex_d_add_i32, ex_d_alu_i32_choice_2));
  const ex_d_alu_abs = m.node(
    'ex_d_alu_abs',
    ex_d_alu_i32
      .bits(31)
      .mux(ex_d_alu_i32.not().add(m.lit(1, 32)), ex_d_alu_i32)
      .bits(31, 0)
  );
  const ex_d_alu_msb_seed = m.node('ex_d_alu_msb_seed', m.lit(0, 6));
  const ex_d_alu_msb_stage_0 = m.node(
    'ex_d_alu_msb_stage_0',
    ex_d_alu_abs.bits(0).mux(m.lit(0, 6), ex_d_alu_msb_seed)
  );
  const ex_d_alu_msb_stage_1 = m.node(
    'ex_d_alu_msb_stage_1',
    ex_d_alu_abs.bits(1).mux(m.lit(1, 6), ex_d_alu_msb_stage_0)
  );
  const ex_d_alu_msb_stage_2 = m.node(
    'ex_d_alu_msb_stage_2',
    ex_d_alu_abs.bits(2).mux(m.lit(2, 6), ex_d_alu_msb_stage_1)
  );
  const ex_d_alu_msb_stage_3 = m.node(
    'ex_d_alu_msb_stage_3',
    ex_d_alu_abs.bits(3).mux(m.lit(3, 6), ex_d_alu_msb_stage_2)
  );
  const ex_d_alu_msb_stage_4 = m.node(
    'ex_d_alu_msb_stage_4',
    ex_d_alu_abs.bits(4).mux(m.lit(4, 6), ex_d_alu_msb_stage_3)
  );
  const ex_d_alu_msb_stage_5 = m.node(
    'ex_d_alu_msb_stage_5',
    ex_d_alu_abs.bits(5).mux(m.lit(5, 6), ex_d_alu_msb_stage_4)
  );
  const ex_d_alu_msb_stage_6 = m.node(
    'ex_d_alu_msb_stage_6',
    ex_d_alu_abs.bits(6).mux(m.lit(6, 6), ex_d_alu_msb_stage_5)
  );
  const ex_d_alu_msb_stage_7 = m.node(
    'ex_d_alu_msb_stage_7',
    ex_d_alu_abs.bits(7).mux(m.lit(7, 6), ex_d_alu_msb_stage_6)
  );
  const ex_d_alu_msb_stage_8 = m.node(
    'ex_d_alu_msb_stage_8',
    ex_d_alu_abs.bits(8).mux(m.lit(8, 6), ex_d_alu_msb_stage_7)
  );
  const ex_d_alu_msb_stage_9 = m.node(
    'ex_d_alu_msb_stage_9',
    ex_d_alu_abs.bits(9).mux(m.lit(9, 6), ex_d_alu_msb_stage_8)
  );
  const ex_d_alu_msb_stage_10 = m.node(
    'ex_d_alu_msb_stage_10',
    ex_d_alu_abs.bits(10).mux(m.lit(0xa, 6), ex_d_alu_msb_stage_9)
  );
  const ex_d_alu_msb_stage_11 = m.node(
    'ex_d_alu_msb_stage_11',
    ex_d_alu_abs.bits(11).mux(m.lit(0xb, 6), ex_d_alu_msb_stage_10)
  );
  const ex_d_alu_msb_stage_12 = m.node(
    'ex_d_alu_msb_stage_12',
    ex_d_alu_abs.bits(12).mux(m.lit(0xc, 6), ex_d_alu_msb_stage_11)
  );
  const ex_d_alu_msb_stage_13 = m.node(
    'ex_d_alu_msb_stage_13',
    ex_d_alu_abs.bits(13).mux(m.lit(0xd, 6), ex_d_alu_msb_stage_12)
  );
  const ex_d_alu_msb_stage_14 = m.node(
    'ex_d_alu_msb_stage_14',
    ex_d_alu_abs.bits(14).mux(m.lit(0xe, 6), ex_d_alu_msb_stage_13)
  );
  const ex_d_alu_msb_stage_15 = m.node(
    'ex_d_alu_msb_stage_15',
    ex_d_alu_abs.bits(15).mux(m.lit(0xf, 6), ex_d_alu_msb_stage_14)
  );
  const ex_d_alu_msb_stage_16 = m.node(
    'ex_d_alu_msb_stage_16',
    ex_d_alu_abs.bits(16).mux(m.lit(0x10, 6), ex_d_alu_msb_stage_15)
  );
  const ex_d_alu_msb_stage_17 = m.node(
    'ex_d_alu_msb_stage_17',
    ex_d_alu_abs.bits(17).mux(m.lit(0x11, 6), ex_d_alu_msb_stage_16)
  );
  const ex_d_alu_msb_stage_18 = m.node(
    'ex_d_alu_msb_stage_18',
    ex_d_alu_abs.bits(18).mux(m.lit(0x12, 6), ex_d_alu_msb_stage_17)
  );
  const ex_d_alu_msb_stage_19 = m.node(
    'ex_d_alu_msb_stage_19',
    ex_d_alu_abs.bits(19).mux(m.lit(0x13, 6), ex_d_alu_msb_stage_18)
  );
  const ex_d_alu_msb_stage_20 = m.node(
    'ex_d_alu_msb_stage_20',
    ex_d_alu_abs.bits(20).mux(m.lit(0x14, 6), ex_d_alu_msb_stage_19)
  );
  const ex_d_alu_msb_stage_21 = m.node(
    'ex_d_alu_msb_stage_21',
    ex_d_alu_abs.bits(21).mux(m.lit(0x15, 6), ex_d_alu_msb_stage_20)
  );
  const ex_d_alu_msb_stage_22 = m.node(
    'ex_d_alu_msb_stage_22',
    ex_d_alu_abs.bits(22).mux(m.lit(0x16, 6), ex_d_alu_msb_stage_21)
  );
  const ex_d_alu_msb_stage_23 = m.node(
    'ex_d_alu_msb_stage_23',
    ex_d_alu_abs.bits(23).mux(m.lit(0x17, 6), ex_d_alu_msb_stage_22)
  );
  const ex_d_alu_msb_stage_24 = m.node(
    'ex_d_alu_msb_stage_24',
    ex_d_alu_abs.bits(24).mux(m.lit(0x18, 6), ex_d_alu_msb_stage_23)
  );
  const ex_d_alu_msb_stage_25 = m.node(
    'ex_d_alu_msb_stage_25',
    ex_d_alu_abs.bits(25).mux(m.lit(0x19, 6), ex_d_alu_msb_stage_24)
  );
  const ex_d_alu_msb_stage_26 = m.node(
    'ex_d_alu_msb_stage_26',
    ex_d_alu_abs.bits(26).mux(m.lit(0x1a, 6), ex_d_alu_msb_stage_25)
  );
  const ex_d_alu_msb_stage_27 = m.node(
    'ex_d_alu_msb_stage_27',
    ex_d_alu_abs.bits(27).mux(m.lit(0x1b, 6), ex_d_alu_msb_stage_26)
  );
  const ex_d_alu_msb_stage_28 = m.node(
    'ex_d_alu_msb_stage_28',
    ex_d_alu_abs.bits(28).mux(m.lit(0x1c, 6), ex_d_alu_msb_stage_27)
  );
  const ex_d_alu_msb_stage_29 = m.node(
    'ex_d_alu_msb_stage_29',
    ex_d_alu_abs.bits(29).mux(m.lit(0x1d, 6), ex_d_alu_msb_stage_28)
  );
  const ex_d_alu_msb_stage_30 = m.node(
    'ex_d_alu_msb_stage_30',
    ex_d_alu_abs.bits(30).mux(m.lit(0x1e, 6), ex_d_alu_msb_stage_29)
  );
  const ex_d_alu_msb_stage_31 = m.node(
    'ex_d_alu_msb_stage_31',
    ex_d_alu_abs.bits(31).mux(m.lit(0x1f, 6), ex_d_alu_msb_stage_30)
  );
  const ex_d_alu_msb = m.node('ex_d_alu_msb', ex_d_alu_msb_stage_31);
  const ex_d_alu_nonzero = m.node('ex_d_alu_nonzero', ex_d_alu_abs.neq(m.lit(0, 32)));
  const ex_d_alu_shift_left_amt = m.node('ex_d_alu_shift_left_amt', m.lit(0x34, 6).subWrap(ex_d_alu_msb));
  const ex_d_alu_norm = m.node(
    'ex_d_alu_norm',
    m.lit(0, 32).cat(ex_d_alu_abs).shlWrap(ex_d_alu_shift_left_amt)
  );
  const ex_d_alu_exp11 = m.node(
    'ex_d_alu_exp11',
    m.lit(0, 5).cat(ex_d_alu_msb).add(m.lit(0x3ff, 11)).bits(10, 0)
  );
  const ex_d_alu_result64 = m.node(
    'ex_d_alu_result64',
    ex_d_alu_nonzero.mux(
      ex_d_alu_i32.bits(31).asUInt().cat(ex_d_alu_exp11).cat(ex_d_alu_norm.bits(51, 0)),
      m.lit(0, 64)
    )
  );
  const ex_fp_int_result_choice = ex_is_fcvt_wu_s.mux(
    ex_fcvt_wu_s_result,
    ex_is_fcvt_w_d.mux(ex_fcvt_w_d_result, ex_is_fcvt_wu_d.mux(ex_fcvt_wu_d_result, forwarded_rs1_choice))
  );
  const ex_fp_int_result_choice_2 = ex_is_fclass_d.mux(
    ex_fp64_class_result,
    ex_is_fcmp_d.mux(ex_fp_cmp_d_result, ex_is_fcvt_w_s.mux(ex_fcvt_w_s_result, ex_fp_int_result_choice))
  );
  const ex_fp_int_result = m.node(
    'ex_fp_int_result',
    ex_is_fcmp_s.mux(ex_fp_cmp_result, ex_is_fclass_s.mux(ex_fp_class_result, ex_fp_int_result_choice_2))
  );
  const ex_fp_result_choice = ex_is_fcvt_d_w
    .or(ex_is_fcvt_d_wu)
    .asUInt()
    .mux(
      forwarded_rs1_choice,
      ex_is_fcvt_s_w.or(ex_is_fcvt_s_wu).asUInt().mux(ex_fcvt_s_w_result, forwarded_rs1_choice)
    );
  const ex_fp_result_choice_2 = ex_is_fminmax_d.mux(
    ex_fp64_minmax_result.bits(31, 0),
    ex_is_d_arith.mux(
      ex_d_alu_result64.bits(31, 0),
      ex_is_fcvt_s_d.mux(ex_fcvt_s_d_result, ex_fp_result_choice)
    )
  );
  const ex_fp_result_choice_3 = ex_is_fsgnj_s.mux(
    ex_fsgnj_result,
    ex_is_fminmax_s.mux(
      ex_fp_minmax_result,
      ex_is_fsgnj_d.mux(ex_fsgnj_d_result64.bits(31, 0), ex_fp_result_choice_2)
    )
  );
  const ex_fp_result = m.node('ex_fp_result', ex_fp_result_choice_3);
  const ex_fp_result_hi_choice = ex_is_fsgnj_d.mux(
    ex_fsgnj_d_result64.bits(63, 32),
    ex_is_fminmax_d.mux(
      ex_fp64_minmax_result.bits(63, 32),
      ex_is_d_arith.mux(ex_d_alu_result64.bits(63, 32), ex_rd_src_data)
    )
  );
  const ex_fp_result_hi = m.node('ex_fp_result_hi', ex_fp_result_hi_choice);
  const ex_is_fp_int_write_match = ex_is_fmv_x_w
    .or(ex_is_fcmp_s)
    .asUInt()
    .or(ex_is_fcmp_d)
    .asUInt()
    .or(ex_is_fclass_s)
    .asUInt()
    .or(ex_is_fclass_d)
    .asUInt()
    .or(ex_is_fcvt_w_s);
  const ex_is_fp_int_write = m.node(
    'ex_is_fp_int_write',
    ex_is_fp_int_write_match
      .asUInt()
      .or(ex_is_fcvt_wu_s)
      .asUInt()
      .or(ex_is_fcvt_w_d)
      .asUInt()
      .or(ex_is_fcvt_wu_d)
      .asUInt()
  );
  const ex_is_fp_reg_write_op_match = ex_is_fmv_w_x
    .or(ex_is_fsgnj_s)
    .asUInt()
    .or(ex_is_fminmax_s)
    .asUInt()
    .or(ex_is_fsgnj_d)
    .asUInt()
    .or(ex_is_fminmax_d)
    .asUInt()
    .or(ex_is_fcvt_s_w);
  const ex_is_fp_reg_write_op_match_2 = ex_is_fp_reg_write_op_match
    .asUInt()
    .or(ex_is_fcvt_s_wu)
    .asUInt()
    .or(ex_is_fcvt_s_d)
    .asUInt()
    .or(ex_is_fcvt_d_s)
    .asUInt()
    .or(ex_is_fcvt_d_w);
  const ex_is_fp_reg_write_op = m.node(
    'ex_is_fp_reg_write_op',
    ex_is_fp_reg_write_op_match_2.asUInt().or(ex_is_fcvt_d_wu).asUInt().or(ex_is_d_arith).asUInt()
  );
  const ex_v_lane0_active = m.node('ex_v_lane0_active', vec_vl.gt(m.lit(0, 32)));
  const ex_v_lane1_active = m.node('ex_v_lane1_active', vec_vl.gt(m.lit(1, 32)));
  const ex_v_lane2_active = m.node('ex_v_lane2_active', vec_vl.gt(m.lit(2, 32)));
  const ex_v_lane3_active = m.node('ex_v_lane3_active', vec_vl.gt(m.lit(3, 32)));
  const ex_v_lane0_vadd_vv = m.node('ex_v_lane0_vadd_vv', ex_v_rs2_lane0.add(ex_v_rs1_lane0).bits(31, 0));
  const ex_v_lane1_vadd_vv = m.node('ex_v_lane1_vadd_vv', ex_v_rs2_lane1.add(ex_v_rs1_lane1).bits(31, 0));
  const ex_v_lane2_vadd_vv = m.node('ex_v_lane2_vadd_vv', ex_v_rs2_lane2.add(ex_v_rs1_lane2).bits(31, 0));
  const ex_v_lane3_vadd_vv = m.node('ex_v_lane3_vadd_vv', ex_v_rs2_lane3.add(ex_v_rs1_lane3).bits(31, 0));
  const ex_v_lane0_vadd_vx = m.node('ex_v_lane0_vadd_vx', ex_v_rs2_lane0.add(forwarded_rs1_choice).bits(31, 0));
  const ex_v_lane1_vadd_vx = m.node('ex_v_lane1_vadd_vx', ex_v_rs2_lane1.add(forwarded_rs1_choice).bits(31, 0));
  const ex_v_lane2_vadd_vx = m.node('ex_v_lane2_vadd_vx', ex_v_rs2_lane2.add(forwarded_rs1_choice).bits(31, 0));
  const ex_v_lane3_vadd_vx = m.node('ex_v_lane3_vadd_vx', ex_v_rs2_lane3.add(forwarded_rs1_choice).bits(31, 0));
  const ex_v_all_lane_write = m.node(
    'ex_v_all_lane_write',
    ex_is_vmv_v_x.or(ex_is_vadd_vv).asUInt().or(ex_is_vadd_vx).asUInt()
  );
  const ex_v_lane0_all_next = m.node(
    'ex_v_lane0_all_next',
    ex_is_vmv_v_x.mux(
      forwarded_rs1_choice,
      ex_is_vadd_vv.mux(ex_v_lane0_vadd_vv, ex_is_vadd_vx.mux(ex_v_lane0_vadd_vx, ex_v_rd_lane0))
    )
  );
  const ex_v_lane1_all_next = m.node(
    'ex_v_lane1_all_next',
    ex_is_vmv_v_x.mux(
      forwarded_rs1_choice,
      ex_is_vadd_vv.mux(ex_v_lane1_vadd_vv, ex_is_vadd_vx.mux(ex_v_lane1_vadd_vx, ex_v_rd_lane1))
    )
  );
  const ex_v_lane2_all_next = m.node(
    'ex_v_lane2_all_next',
    ex_is_vmv_v_x.mux(
      forwarded_rs1_choice,
      ex_is_vadd_vv.mux(ex_v_lane2_vadd_vv, ex_is_vadd_vx.mux(ex_v_lane2_vadd_vx, ex_v_rd_lane2))
    )
  );
  const ex_v_lane3_all_next = m.node(
    'ex_v_lane3_all_next',
    ex_is_vmv_v_x.mux(
      forwarded_rs1_choice,
      ex_is_vadd_vv.mux(ex_v_lane3_vadd_vv, ex_is_vadd_vx.mux(ex_v_lane3_vadd_vx, ex_v_rd_lane3))
    )
  );
  const ex_v_scalar_result = m.node('ex_v_scalar_result', ex_is_vsetvli.mux(ex_vsetvli_new_vl, ex_v_rs2_lane0));
  const ex_is_csr_instr = m.node(
    'ex_is_csr_instr',
    ex_opcode
      .eq(m.lit(0x73, 7))
      .and(ex_funct3.neq(m.lit(0, 3)))
      .asUInt()
  );
  const ex_is_system_plain = m.node(
    'ex_is_system_plain',
    ex_opcode
      .eq(m.lit(0x73, 7))
      .and(ex_funct3.eq(m.lit(0, 3)))
      .asUInt()
  );
  const ex_is_ecall = m.node(
    'ex_is_ecall',
    ex_is_system_plain.and(ex_imm.bits(11, 0).eq(m.lit(0, 12))).asUInt()
  );
  const ex_is_ebreak = m.node(
    'ex_is_ebreak',
    ex_is_system_plain.and(ex_imm.bits(11, 0).eq(m.lit(1, 12))).asUInt()
  );
  const ex_is_sret = m.node(
    'ex_is_sret',
    ex_is_system_plain.and(ex_imm.bits(11, 0).eq(m.lit(0x102, 12))).asUInt()
  );
  const ex_is_mret = m.node(
    'ex_is_mret',
    ex_is_system_plain.and(ex_imm.bits(11, 0).eq(m.lit(0x302, 12))).asUInt()
  );
  const ex_is_amo_word = m.node(
    'ex_is_amo_word',
    ex_opcode
      .eq(m.lit(0x2f, 7))
      .and(ex_funct3.eq(m.lit(2, 3)))
      .asUInt()
  );
  const ex_is_lr = m.node(
    'ex_is_lr',
    ex_is_amo_word
      .and(ex_funct7.bits(6, 2).eq(m.lit(2, 5)))
      .asUInt()
      .and(ex_rs2_addr.eq(m.lit(0, 5)))
      .asUInt()
  );
  const ex_is_sc = m.node('ex_is_sc', ex_is_amo_word.and(ex_funct7.bits(6, 2).eq(m.lit(3, 5))).asUInt());
  m.node('ex_is_amocas', ex_is_amo_word.and(ex_funct7.bits(6, 2).eq(m.lit(5, 5))).asUInt());
  const ex_is_amo_rmw_match = ex_funct7
    .bits(6, 2)
    .eq(m.lit(0, 5))
    .or(ex_funct7.bits(6, 2).eq(m.lit(1, 5)))
    .asUInt()
    .or(ex_funct7.bits(6, 2).eq(m.lit(5, 5)))
    .asUInt()
    .or(ex_funct7.bits(6, 2).eq(m.lit(4, 5)));
  const ex_is_amo_rmw_match_2 = ex_is_amo_rmw_match
    .asUInt()
    .or(ex_funct7.bits(6, 2).eq(m.lit(8, 5)))
    .asUInt()
    .or(ex_funct7.bits(6, 2).eq(m.lit(0xc, 5)))
    .asUInt()
    .or(ex_funct7.bits(6, 2).eq(m.lit(0x10, 5)));
  const ex_is_amo_rmw_match_3 = ex_is_amo_rmw_match_2
    .asUInt()
    .or(ex_funct7.bits(6, 2).eq(m.lit(0x14, 5)))
    .asUInt()
    .or(ex_funct7.bits(6, 2).eq(m.lit(0x18, 5)))
    .asUInt()
    .or(ex_funct7.bits(6, 2).eq(m.lit(0x1c, 5)));
  const ex_is_amo_rmw = m.node('ex_is_amo_rmw', ex_is_amo_word.and(ex_is_amo_rmw_match_3.asUInt()).asUInt());
  const ex_is_amo = m.node('ex_is_amo', ex_is_lr.or(ex_is_sc).asUInt().or(ex_is_amo_rmw).asUInt());
  const ex_is_wfi = m.node(
    'ex_is_wfi',
    ex_is_system_plain.and(ex_imm.bits(11, 0).eq(m.lit(0x105, 12))).asUInt()
  );
  const ex_is_wrs_nto = m.node(
    'ex_is_wrs_nto',
    ex_is_system_plain.and(ex_imm.bits(11, 0).eq(m.lit(0xd, 12))).asUInt()
  );
  const ex_is_wrs_sto = m.node(
    'ex_is_wrs_sto',
    ex_is_system_plain.and(ex_imm.bits(11, 0).eq(m.lit(0x1d, 12))).asUInt()
  );
  const ex_is_sfence_vma = m.node(
    'ex_is_sfence_vma',
    ex_is_system_plain
      .and(ex_funct7.eq(m.lit(9, 7)))
      .asUInt()
      .and(ex_rd_addr.eq(m.lit(0, 5)))
      .asUInt()
  );
  const ex_is_illegal_system_asUInt = ex_is_ecall
    .or(ex_is_ebreak)
    .asUInt()
    .or(ex_is_mret)
    .asUInt()
    .or(ex_is_sret)
    .asUInt()
    .or(ex_is_wfi)
    .asUInt()
    .or(ex_is_wrs_nto)
    .asUInt();
  const ex_is_illegal_system = m.node(
    'ex_is_illegal_system',
    ex_is_system_plain
      .and(ex_is_illegal_system_asUInt.or(ex_is_wrs_sto).asUInt().or(ex_is_sfence_vma).asUInt().not().asUInt())
      .asUInt()
  );
  const ex_irq_pending_bits_match = csr_read_data13
    .and(m.lit(2, 32))
    .or(irq_software.mux(m.lit(8, 32), m.lit(0, 32)))
    .or(irq_timer.mux(m.lit(0xa0, 32), m.lit(0, 32)))
    .or(irq_external.mux(m.lit(0x200, 32), m.lit(0, 32)));
  const ex_irq_pending_bits = m.node('ex_irq_pending_bits', ex_irq_pending_bits_match);
  const ex_csr_src = m.node(
    'ex_csr_src',
    ex_funct3.bits(2).mux(m.lit(0, 27).cat(ex_rs1_addr), forwarded_rs1_choice)
  );
  const ex_csr_rs1_nonzero = m.node('ex_csr_rs1_nonzero', ex_rs1_addr.neq(m.lit(0, 5)));
  const ex_data_vaddr = m.node('ex_data_vaddr', ex_is_amo.mux(forwarded_rs1_choice, alu_result));
  const ex_data_access_req = m.node('ex_data_access_req', ex_mem_read.or(ex_mem_write).or(ex_is_amo));
  const ex_data_store_access = m.node('ex_data_store_access', ex_mem_write.or(ex_is_sc).or(ex_is_amo_rmw));

  // Sv32 data translation (page-table entries are supplied through dedicated inputs).
  const ex_satp_mode_sv32 = m.node('ex_satp_mode_sv32', csr_read_data8.bits(31));
  const ex_priv_is_u = m.node('ex_priv_is_u', priv_mode.eq(m.lit(0, 2)));
  const ex_priv_is_s = m.node('ex_priv_is_s', priv_mode.eq(m.lit(1, 2)));
  const ex_priv_is_m = m.node('ex_priv_is_m', priv_mode.eq(m.lit(3, 2)));
  const ex_delegate_allowed = m.node('ex_delegate_allowed', m.lit(1, 1));
  const ex_satp_translate = m.node(
    'ex_satp_translate',
    ex_satp_mode_sv32.and(ex_priv_is_m.not().asUInt()).asUInt()
  );
  const ex_sum_enabled = m.node(
    'ex_sum_enabled',
    csr_read_data2.or(csr_read_data4).and(m.lit(0x40000, 32)).neq(m.lit(0, 32))
  );
  const ex_mxr_enabled = m.node(
    'ex_mxr_enabled',
    csr_read_data2.or(csr_read_data4).and(m.lit(0x80000, 32)).neq(m.lit(0, 32))
  );
  const ex_satp_root_base = m.node('ex_satp_root_base', csr_read_data8.bits(19, 0).cat(m.lit(0, 12)));
  const ex_data_ptw_addr1_calc = m.node(
    'ex_data_ptw_addr1_calc',
    ex_satp_root_base.add(m.lit(0, 20).cat(ex_data_vaddr.bits(31, 22)).cat(m.lit(0, 2))).bits(31, 0)
  );
  const ex_data_l0_base = m.node('ex_data_l0_base', data_ptw_pte1.bits(29, 10).cat(m.lit(0, 12)));
  const ex_data_ptw_addr0_calc = m.node(
    'ex_data_ptw_addr0_calc',
    ex_data_l0_base.add(m.lit(0, 20).cat(ex_data_vaddr.bits(21, 12)).cat(m.lit(0, 2))).bits(31, 0)
  );
  const ex_data_pte1_leaf = m.node(
    'ex_data_pte1_leaf',
    data_ptw_pte1
      .bits(0)
      .and(data_ptw_pte1.bits(1).or(data_ptw_pte1.bits(3)).asUInt())
      .asUInt()
  );
  const ex_data_pte1_next = m.node(
    'ex_data_pte1_next',
    data_ptw_pte1
      .bits(0)
      .and(data_ptw_pte1.bits(1).or(data_ptw_pte1.bits(3)).asUInt().not().asUInt())
      .asUInt()
  );
  const ex_data_pte0_leaf = m.node(
    'ex_data_pte0_leaf',
    ex_data_pte1_next
      .and(data_ptw_pte0.bits(0))
      .asUInt()
      .and(data_ptw_pte0.bits(1).or(data_ptw_pte0.bits(3)).asUInt())
      .asUInt()
  );
  const ex_data_walk_ok = m.node('ex_data_walk_ok', ex_data_pte1_leaf.or(ex_data_pte0_leaf).asUInt());
  const ex_data_walk_pte = m.node('ex_data_walk_pte', ex_data_pte1_leaf.mux(data_ptw_pte1, data_ptw_pte0));
  const ex_data_walk_ppn = m.node(
    'ex_data_walk_ppn',
    ex_data_pte1_leaf.mux(
      data_ptw_pte1.bits(29, 20).cat(ex_data_vaddr.bits(21, 12)),
      data_ptw_pte0.bits(29, 10)
    )
  );
  const ex_data_translated = m.node('ex_data_translated', data_tlb_hit.or(ex_data_walk_ok));
  const ex_data_eff_ppn = m.node('ex_data_eff_ppn', data_tlb_hit.mux(data_tlb_ppn, ex_data_walk_ppn));
  const ex_data_eff_perm_r = m.node(
    'ex_data_eff_perm_r',
    data_tlb_hit.mux(data_tlb_perm_r, ex_data_walk_pte.bits(1))
  );
  const ex_data_eff_perm_w = m.node(
    'ex_data_eff_perm_w',
    data_tlb_hit.mux(data_tlb_perm_w, ex_data_walk_pte.bits(2))
  );
  const ex_data_eff_perm_x = m.node(
    'ex_data_eff_perm_x',
    data_tlb_hit.mux(data_tlb_perm_x, ex_data_walk_pte.bits(3))
  );
  const ex_data_eff_perm_u = m.node(
    'ex_data_eff_perm_u',
    data_tlb_hit.mux(data_tlb_perm_u, ex_data_walk_pte.bits(4))
  );
  const ex_data_need_read = m.node('ex_data_need_read', ex_mem_read.or(ex_is_lr).or(ex_is_amo_rmw));
  const ex_data_need_write = m.node('ex_data_need_write', ex_mem_write.or(ex_is_sc).or(ex_is_amo_rmw));
  const ex_data_read_ok = m.node(
    'ex_data_read_ok',
    ex_data_eff_perm_r.or(ex_mxr_enabled.and(ex_data_eff_perm_x).asUInt())
  );
  const ex_data_write_ok = m.node('ex_data_write_ok', ex_data_eff_perm_w);
  const ex_data_rw_ok = m.node(
    'ex_data_rw_ok',
    ex_data_need_read.not().or(ex_data_read_ok).and(ex_data_need_write.not().or(ex_data_write_ok))
  );
  const ex_data_u_ok = m.node(
    'ex_data_u_ok',
    ex_priv_is_u.mux(
      ex_data_eff_perm_u,
      ex_priv_is_s.mux(ex_data_eff_perm_u.mux(ex_sum_enabled, m.lit(1, 1)), m.lit(1, 1))
    )
  );
  const ex_data_perm_ok = m.node('ex_data_perm_ok', ex_data_translated.and(ex_data_rw_ok).and(ex_data_u_ok));
  const ex_data_paddr = m.node('ex_data_paddr', ex_data_eff_ppn.cat(ex_data_vaddr.bits(11, 0)));
  const ex_data_page_fault = m.node(
    'ex_data_page_fault',
    ex_satp_translate.and(ex_data_access_req).asUInt().and(ex_data_perm_ok.not()).asUInt()
  );
  const ex_data_page_fault_cause = m.node(
    'ex_data_page_fault_cause',
    ex_data_store_access.mux(m.lit(0xf, 32), m.lit(0xd, 32))
  );

  // Per RISC-V spec, machine-level interrupt bits (MSIP=3, MTIP=7, MEIP=11) are not delegable to S-mode. Mask them out of mideleg (csr_read_data7).
  const ex_effective_mideleg = m.node('ex_effective_mideleg', csr_read_data7.and(m.lit(0xfffff777, 32)));
  const ex_machine_irq_masked = m.node(
    'ex_machine_irq_masked',
    ex_irq_pending_bits.and(ex_effective_mideleg.not())
  );
  const ex_super_irq_masked = m.node('ex_super_irq_masked', ex_irq_pending_bits.and(ex_effective_mideleg));
  const ex_super_sie_machine_alias_match = csr_read_data5
    .and(m.lit(2, 32))
    .neq(m.lit(0, 32))
    .mux(m.lit(8, 32), m.lit(0, 32))
    .or(csr_read_data5.and(m.lit(0x20, 32)).neq(m.lit(0, 32)).mux(m.lit(0x80, 32), m.lit(0, 32)));
  const ex_super_sie_machine_alias = m.node(
    'ex_super_sie_machine_alias',
    ex_super_sie_machine_alias_match.or(
      csr_read_data5.and(m.lit(0x200, 32)).neq(m.lit(0, 32)).mux(m.lit(0x800, 32), m.lit(0, 32))
    )
  );
  const ex_super_sie_effective = m.node(
    'ex_super_sie_effective',
    csr_read_data5.or(ex_super_sie_machine_alias)
  );
  const ex_machine_enabled_interrupts = m.node(
    'ex_machine_enabled_interrupts',
    ex_machine_irq_masked.and(csr_read_data3)
  );
  const ex_super_enabled_interrupts = m.node(
    'ex_super_enabled_interrupts',
    ex_super_irq_masked.and(ex_super_sie_effective)
  );
  const ex_global_mie_enabled = m.node(
    'ex_global_mie_enabled',
    csr_read_data2.and(m.lit(8, 32)).neq(m.lit(0, 32))
  );
  const ex_global_sie_enabled = m.node(
    'ex_global_sie_enabled',
    csr_read_data4.and(m.lit(2, 32)).neq(m.lit(0, 32))
  );
  const ex_machine_globally_enabled = m.node(
    'ex_machine_globally_enabled',
    ex_priv_is_m.not().asUInt().or(ex_global_mie_enabled).asUInt()
  );
  const ex_super_globally_enabled = m.node(
    'ex_super_globally_enabled',
    ex_priv_is_u.or(ex_priv_is_s.and(ex_global_sie_enabled).asUInt()).asUInt()
  );
  const ex_machine_interrupt_pending = m.node(
    'ex_machine_interrupt_pending',
    ex_machine_globally_enabled.and(ex_machine_enabled_interrupts.neq(m.lit(0, 32))).asUInt()
  );
  const ex_super_interrupt_pending = m.node(
    'ex_super_interrupt_pending',
    ex_delegate_allowed.and(ex_super_globally_enabled).and(ex_super_enabled_interrupts.neq(m.lit(0, 32)))
  );
  const ex_is_bubble = m.node('ex_is_bubble', ex_opcode.eq(m.lit(0, 7)));
  const ex_interrupt_pending = m.node(
    'ex_interrupt_pending',
    ex_machine_interrupt_pending
      .or(ex_super_interrupt_pending)
      .asUInt()
      .and(ex_is_bubble.not().asUInt())
      .asUInt()
  );
  const ex_interrupt_from_supervisor = m.node(
    'ex_interrupt_from_supervisor',
    ex_delegate_allowed.and(ex_super_interrupt_pending).and(ex_machine_interrupt_pending.not().asUInt())
  );
  const ex_selected_interrupts = m.node(
    'ex_selected_interrupts',
    ex_machine_interrupt_pending.mux(ex_machine_enabled_interrupts, ex_super_enabled_interrupts)
  );
  const ex_sync_trap_taken_asUInt = ex_is_ecall
    .or(ex_is_ebreak)
    .asUInt()
    .or(ex_is_illegal_system)
    .asUInt()
    .or(ex_inst_page_fault)
    .asUInt()
    .or(ex_data_page_fault)
    .asUInt();
  const ex_sync_trap_taken = m.node('ex_sync_trap_taken', ex_sync_trap_taken_asUInt);
  const ex_ecall_cause = m.node(
    'ex_ecall_cause',
    ex_priv_is_u.mux(m.lit(8, 32), ex_priv_is_s.mux(m.lit(9, 32), m.lit(0xb, 32)))
  );
  const ex_ecall_deleg_mask = m.node(
    'ex_ecall_deleg_mask',
    ex_priv_is_u.mux(m.lit(0x100, 32), ex_priv_is_s.mux(m.lit(0x200, 32), m.lit(0x800, 32)))
  );
  const ex_ecall_delegated = m.node(
    'ex_ecall_delegated',
    csr_read_data6.and(ex_ecall_deleg_mask).neq(m.lit(0, 32))
  );
  const ex_ebreak_delegated = m.node('ex_ebreak_delegated', csr_read_data6.and(m.lit(8, 32)).neq(m.lit(0, 32)));
  const ex_illegal_delegated = m.node(
    'ex_illegal_delegated',
    csr_read_data6.and(m.lit(4, 32)).neq(m.lit(0, 32))
  );
  const ex_inst_page_fault_delegated = m.node(
    'ex_inst_page_fault_delegated',
    csr_read_data6.and(m.lit(0x1000, 32)).neq(m.lit(0, 32))
  );
  const ex_load_page_fault_delegated = m.node(
    'ex_load_page_fault_delegated',
    csr_read_data6.and(m.lit(0x2000, 32)).neq(m.lit(0, 32))
  );
  const ex_store_page_fault_delegated = m.node(
    'ex_store_page_fault_delegated',
    csr_read_data6.and(m.lit(0x8000, 32)).neq(m.lit(0, 32))
  );
  const ex_data_page_fault_delegated = m.node(
    'ex_data_page_fault_delegated',
    ex_data_store_access.mux(ex_store_page_fault_delegated, ex_load_page_fault_delegated)
  );
  const ex_sync_trap_delegated_choice = ex_data_page_fault.mux(
    ex_data_page_fault_delegated,
    ex_is_ecall.mux(ex_ecall_delegated, ex_is_ebreak.mux(ex_ebreak_delegated, ex_illegal_delegated))
  );
  const ex_sync_trap_delegated = m.node(
    'ex_sync_trap_delegated',
    ex_delegate_allowed.and(ex_inst_page_fault.mux(ex_inst_page_fault_delegated, ex_sync_trap_delegated_choice))
  );
  const ex_trap_to_supervisor = m.node(
    'ex_trap_to_supervisor',
    ex_sync_trap_taken.and(ex_sync_trap_delegated).asUInt().or(ex_interrupt_from_supervisor).asUInt()
  );
  const ex_trap_taken = m.node('ex_trap_taken', ex_sync_trap_taken.or(ex_interrupt_pending).asUInt());
  const ex_interrupt_cause_choice = ex_selected_interrupts
    .and(m.lit(0x20, 32))
    .neq(m.lit(0, 32))
    .mux(
      m.lit(0x80000005, 32),
      ex_selected_interrupts
        .and(m.lit(8, 32))
        .neq(m.lit(0, 32))
        .mux(m.lit(0x80000003, 32), m.lit(0x80000001, 32))
    );
  const ex_interrupt_cause_choice_2 = ex_selected_interrupts
    .and(m.lit(0x200, 32))
    .neq(m.lit(0, 32))
    .mux(
      m.lit(0x80000009, 32),
      ex_selected_interrupts
        .and(m.lit(0x80, 32))
        .neq(m.lit(0, 32))
        .mux(m.lit(0x80000007, 32), ex_interrupt_cause_choice)
    );
  const ex_interrupt_cause = m.node(
    'ex_interrupt_cause',
    ex_selected_interrupts
      .and(m.lit(0x800, 32))
      .neq(m.lit(0, 32))
      .mux(m.lit(0x8000000b, 32), ex_interrupt_cause_choice_2)
  );
  const csr_write_data2_choice = ex_inst_page_fault.mux(
    m.lit(0xc, 32),
    ex_data_page_fault.mux(
      ex_data_page_fault_cause,
      ex_is_illegal_system.mux(m.lit(2, 32), ex_is_ebreak.mux(m.lit(3, 32), ex_ecall_cause))
    )
  );
  const ex_trap_cause = m.node(
    'ex_trap_cause',
    ex_interrupt_pending.mux(ex_interrupt_cause, csr_write_data2_choice)
  );
  const ex_trap_epc = m.node('ex_trap_epc', ex_pc);
  const ex_inst_word = m.node(
    'ex_inst_word',
    ex_funct7.cat(ex_rs2_addr).cat(ex_rs1_addr).cat(ex_funct3).cat(ex_rd_addr).cat(ex_opcode)
  );
  const ex_trap_tval = m.node(
    'ex_trap_tval',
    ex_inst_page_fault.mux(
      ex_pc,
      ex_data_page_fault.mux(ex_data_vaddr, ex_is_illegal_system.mux(ex_inst_word, m.lit(0, 32)))
    )
  );
  const ex_old_mie_to_mpie = m.node(
    'ex_old_mie_to_mpie',
    csr_read_data2.and(m.lit(8, 32)).eq(m.lit(0, 32)).mux(m.lit(0, 32), m.lit(0x80, 32))
  );
  const ex_old_mpie_to_mie = m.node(
    'ex_old_mpie_to_mie',
    csr_read_data2.and(m.lit(0x80, 32)).eq(m.lit(0, 32)).mux(m.lit(0, 32), m.lit(8, 32))
  );
  const ex_trap_mpp = m.node(
    'ex_trap_mpp',
    priv_mode
      .eq(m.lit(3, 2))
      .mux(m.lit(0x1800, 32), priv_mode.eq(m.lit(1, 2)).mux(m.lit(0x800, 32), m.lit(0, 32)))
  );
  const ex_trap_mstatus = m.node(
    'ex_trap_mstatus',
    csr_read_data2.and(m.lit(0xffffe777, 32)).or(ex_old_mie_to_mpie).or(ex_trap_mpp)
  );
  const ex_mret_mstatus = m.node(
    'ex_mret_mstatus',
    csr_read_data2.and(m.lit(0xffffe777, 32)).or(ex_old_mpie_to_mie).or(m.lit(0x80, 32))
  );
  const ex_old_sie_to_spie = m.node(
    'ex_old_sie_to_spie',
    csr_read_data4.and(m.lit(2, 32)).eq(m.lit(0, 32)).mux(m.lit(0, 32), m.lit(0x20, 32))
  );
  const ex_old_spie_to_sie = m.node(
    'ex_old_spie_to_sie',
    csr_read_data4.and(m.lit(0x20, 32)).eq(m.lit(0, 32)).mux(m.lit(0, 32), m.lit(2, 32))
  );
  const ex_trap_spp = m.node('ex_trap_spp', priv_mode.eq(m.lit(0, 2)).mux(m.lit(0, 32), m.lit(0x100, 32)));
  const ex_trap_sstatus = m.node(
    'ex_trap_sstatus',
    csr_read_data4.and(m.lit(0xfffffedd, 32)).or(ex_old_sie_to_spie).or(ex_trap_spp)
  );
  const ex_sret_sstatus = m.node(
    'ex_sret_sstatus',
    csr_read_data4.and(m.lit(0xfffffedd, 32)).or(ex_old_spie_to_sie).or(m.lit(0x20, 32))
  );
  const ex_mret_target_mode = m.node('ex_mret_target_mode', csr_read_data2.bits(12, 11));
  const ex_sret_target_mode = m.node(
    'ex_sret_target_mode',
    csr_read_data4.and(m.lit(0x100, 32)).eq(m.lit(0, 32)).mux(m.lit(0, 2), m.lit(1, 2))
  );
  const ex_trap_target_mode = m.node(
    'ex_trap_target_mode',
    ex_trap_to_supervisor.mux(m.lit(1, 2), m.lit(3, 2))
  );
  const ex_ret_target_mode = m.node(
    'ex_ret_target_mode',
    ex_is_mret.mux(ex_mret_target_mode, ex_sret_target_mode)
  );
  const ex_trap_or_ret = m.node(
    'ex_trap_or_ret',
    ex_trap_taken.or(ex_is_mret).asUInt().or(ex_is_sret).asUInt()
  );
  const ex_reg_write_effective = m.node(
    'ex_reg_write_effective',
    ex_reg_write
      .or(ex_is_amo)
      .or(ex_is_vsetvli)
      .or(ex_is_vmv_x_s)
      .or(ex_is_fp_int_write)
      .and(ex_trap_taken.not().asUInt())
  );
  const ex_mem_read_effective = m.node(
    'ex_mem_read_effective',
    ex_mem_read.or(ex_is_lr).or(ex_is_amo_rmw).and(ex_trap_taken.not().asUInt())
  );
  const ex_mem_write_effective = m.node(
    'ex_mem_write_effective',
    ex_mem_write.and(ex_trap_taken.not().asUInt())
  );
  const csr_read_addr_choice = ex_trap_taken.mux(
    ex_trap_to_supervisor.mux(m.lit(0x105, 12), m.lit(0x305, 12)),
    ex_is_mret.mux(m.lit(0x341, 12), ex_is_sret.mux(m.lit(0x141, 12), ex_imm.bits(11, 0)))
  );
  const ex_csr_read_selected_choice = csr_read_addr_choice
    .eq(m.lit(0x344, 12))
    .mux(
      ex_irq_pending_bits,
      csr_read_addr_choice
        .eq(m.lit(0x144, 12))
        .mux(ex_irq_pending_bits.and(ex_effective_mideleg), csr_read_data)
    );
  const ex_csr_read_selected_choice_2 = csr_read_addr_choice
    .eq(m.lit(0xc20, 12))
    .mux(vec_vl, csr_read_addr_choice.eq(m.lit(0xc21, 12)).mux(vec_vtype, ex_csr_read_selected_choice));
  const ex_csr_read_selected = m.node('ex_csr_read_selected', ex_csr_read_selected_choice_2);
  const ex_csr_write_data_2 = ex_funct3
    .eq(m.lit(6, 3))
    .mux(
      ex_csr_read_selected.or(ex_csr_src),
      ex_funct3.eq(m.lit(7, 3)).mux(ex_csr_read_selected.and(ex_csr_src.not()), ex_csr_read_selected)
    );
  const ex_csr_write_data_3 = ex_funct3
    .eq(m.lit(3, 2))
    .mux(
      ex_csr_read_selected.and(ex_csr_src.not()),
      ex_funct3.eq(m.lit(5, 3)).mux(ex_csr_src, ex_csr_write_data_2)
    );
  const ex_csr_write_data = m.node(
    'ex_csr_write_data',
    ex_funct3
      .eq(m.lit(1, 1))
      .mux(ex_csr_src, ex_funct3.eq(m.lit(2, 2)).mux(ex_csr_read_selected.or(ex_csr_src), ex_csr_write_data_3))
  );
  const ex_csr_write_we_2 = ex_funct3
    .eq(m.lit(5, 3))
    .mux(
      m.lit(1, 1),
      ex_funct3
        .eq(m.lit(6, 3))
        .mux(ex_csr_rs1_nonzero, ex_funct3.eq(m.lit(7, 3)).mux(ex_csr_rs1_nonzero, m.lit(0, 1)))
    );
  const ex_csr_write_we_3 = ex_funct3
    .eq(m.lit(1, 1))
    .mux(
      m.lit(1, 1),
      ex_funct3
        .eq(m.lit(2, 2))
        .mux(ex_csr_rs1_nonzero, ex_funct3.eq(m.lit(3, 2)).mux(ex_csr_rs1_nonzero, ex_csr_write_we_2))
    );
  const ex_csr_write_we = m.node('ex_csr_write_we', ex_is_csr_instr.and(ex_csr_write_we_3).asUInt());
  const ex_is_vl_csr_instr = m.node(
    'ex_is_vl_csr_instr',
    ex_is_csr_instr.and(ex_imm.bits(11, 0).eq(m.lit(0xc20, 12))).asUInt()
  );
  const ex_is_vtype_csr_instr = m.node(
    'ex_is_vtype_csr_instr',
    ex_is_csr_instr.and(ex_imm.bits(11, 0).eq(m.lit(0xc21, 12))).asUInt()
  );
  const ex_is_vector_csr_instr = m.node(
    'ex_is_vector_csr_instr',
    ex_is_vl_csr_instr.or(ex_is_vtype_csr_instr).asUInt()
  );
  const ex_satp_write = m.node(
    'ex_satp_write',
    ex_is_csr_instr
      .and(ex_csr_write_we)
      .asUInt()
      .and(ex_imm.bits(11, 0).eq(m.lit(0x180, 12)))
      .asUInt()
  );
  const ex_mem_addr = m.node(
    'ex_mem_addr',
    ex_satp_translate.and(ex_data_access_req).asUInt().mux(ex_data_paddr, alu_result)
  );
  const ex_amo_addr = m.node(
    'ex_amo_addr',
    ex_satp_translate.and(ex_data_access_req).asUInt().mux(ex_data_paddr, forwarded_rs1_choice)
  );
  const alu_a_choice = ex_opcode.eq(m.lit(0x17, 7)).mux(ex_pc, forwarded_rs1_choice);
  const branch_slt = m.node(
    'branch_slt',
    alu_a_choice
      .bits(31)
      .neq(ex_mem_rs2_data_in_choice.bits(31))
      .mux(alu_a_choice.bits(31), alu_a_choice.lt(ex_mem_rs2_data_in_choice))
  );
  const ex_trap_vector = m.node('ex_trap_vector', ex_trap_to_supervisor.mux(csr_read_data10, csr_read_data9));
  const ex_ret_vector = m.node('ex_ret_vector', ex_is_mret.mux(csr_read_data11, csr_read_data12));
  const mem_is_amo_word = m.node(
    'mem_is_amo_word',
    mem_opcode
      .eq(m.lit(0x2f, 7))
      .and(mem_funct3.eq(m.lit(2, 3)))
      .asUInt()
  );
  const mem_is_lr = m.node(
    'mem_is_lr',
    mem_is_amo_word
      .and(mem_funct7.bits(6, 2).eq(m.lit(2, 5)))
      .asUInt()
      .and(mem_rs2_addr.eq(m.lit(0, 5)))
      .asUInt()
  );
  const mem_is_sc = m.node('mem_is_sc', mem_is_amo_word.and(mem_funct7.bits(6, 2).eq(m.lit(3, 5))).asUInt());
  const mem_is_amocas = m.node(
    'mem_is_amocas',
    mem_is_amo_word.and(mem_funct7.bits(6, 2).eq(m.lit(5, 5))).asUInt()
  );
  const mem_is_amo_rmw_asUInt = mem_funct7
    .bits(6, 2)
    .eq(m.lit(0, 5))
    .or(mem_funct7.bits(6, 2).eq(m.lit(1, 5)))
    .asUInt()
    .or(mem_funct7.bits(6, 2).eq(m.lit(5, 5)))
    .asUInt();
  const mem_is_amo_rmw_match = mem_is_amo_rmw_asUInt
    .or(mem_funct7.bits(6, 2).eq(m.lit(4, 5)))
    .asUInt()
    .or(mem_funct7.bits(6, 2).eq(m.lit(8, 5)))
    .asUInt()
    .or(mem_funct7.bits(6, 2).eq(m.lit(0xc, 5)));
  const mem_is_amo_rmw_asUInt_2 = mem_is_amo_rmw_match
    .asUInt()
    .or(mem_funct7.bits(6, 2).eq(m.lit(0x10, 5)))
    .asUInt()
    .or(mem_funct7.bits(6, 2).eq(m.lit(0x14, 5)))
    .asUInt();
  const mem_is_amo_rmw_enabled = mem_is_amo_word.and(
    mem_is_amo_rmw_asUInt_2
      .or(mem_funct7.bits(6, 2).eq(m.lit(0x18, 5)))
      .asUInt()
      .or(mem_funct7.bits(6, 2).eq(m.lit(0x1c, 5)))
      .asUInt()
  );
  const mem_is_amo_rmw = m.node('mem_is_amo_rmw', mem_is_amo_rmw_enabled.asUInt());
  const mem_is_amo = m.node('mem_is_amo', mem_is_lr.or(mem_is_sc).asUInt().or(mem_is_amo_rmw).asUInt());
  const mem_is_fp_load = m.node(
    'mem_is_fp_load',
    mem_opcode
      .eq(m.lit(7, 7))
      .and(
        mem_funct3
          .eq(m.lit(2, 3))
          .or(mem_funct3.eq(m.lit(3, 3)))
          .asUInt()
      )
      .asUInt()
  );
  const mem_is_fmv_w_x_enabled = mem_opcode
    .eq(m.lit(0x53, 7))
    .and(mem_funct7.eq(m.lit(0x78, 7)))
    .asUInt()
    .and(mem_funct3.eq(m.lit(0, 3)))
    .asUInt()
    .and(mem_rs2_addr.eq(m.lit(0, 5)));
  const mem_is_fmv_w_x = m.node('mem_is_fmv_w_x', mem_is_fmv_w_x_enabled.asUInt());
  const mem_is_fsgnj_s = m.node(
    'mem_is_fsgnj_s',
    mem_opcode
      .eq(m.lit(0x53, 7))
      .and(mem_funct7.eq(m.lit(0x10, 7)))
      .asUInt()
  );
  const mem_is_fsgnj_d = m.node(
    'mem_is_fsgnj_d',
    mem_opcode
      .eq(m.lit(0x53, 7))
      .and(mem_funct7.eq(m.lit(0x11, 7)))
      .asUInt()
  );
  const mem_is_fminmax_s = m.node(
    'mem_is_fminmax_s',
    mem_opcode
      .eq(m.lit(0x53, 7))
      .and(mem_funct7.eq(m.lit(0x14, 7)))
      .asUInt()
  );
  const mem_is_fminmax_d = m.node(
    'mem_is_fminmax_d',
    mem_opcode
      .eq(m.lit(0x53, 7))
      .and(mem_funct7.eq(m.lit(0x15, 7)))
      .asUInt()
  );
  const mem_is_fadd_d = m.node(
    'mem_is_fadd_d',
    mem_opcode
      .eq(m.lit(0x53, 7))
      .and(mem_funct7.eq(m.lit(1, 7)))
      .asUInt()
  );
  const mem_is_fsub_d = m.node(
    'mem_is_fsub_d',
    mem_opcode
      .eq(m.lit(0x53, 7))
      .and(mem_funct7.eq(m.lit(5, 7)))
      .asUInt()
  );
  const mem_is_fmul_d = m.node(
    'mem_is_fmul_d',
    mem_opcode
      .eq(m.lit(0x53, 7))
      .and(mem_funct7.eq(m.lit(9, 7)))
      .asUInt()
  );
  const mem_is_fdiv_d = m.node(
    'mem_is_fdiv_d',
    mem_opcode
      .eq(m.lit(0x53, 7))
      .and(mem_funct7.eq(m.lit(0xd, 7)))
      .asUInt()
  );
  const mem_is_fsqrt_d = m.node(
    'mem_is_fsqrt_d',
    mem_opcode
      .eq(m.lit(0x53, 7))
      .and(mem_funct7.eq(m.lit(0x2d, 7)))
      .asUInt()
      .and(mem_rs2_addr.eq(m.lit(0, 5)))
      .asUInt()
  );
  const mem_is_fmadd_d = m.node(
    'mem_is_fmadd_d',
    mem_opcode
      .eq(m.lit(0x43, 7))
      .and(mem_funct7.bits(1, 0).eq(m.lit(1, 2)))
      .asUInt()
  );
  const mem_is_fmsub_d = m.node(
    'mem_is_fmsub_d',
    mem_opcode
      .eq(m.lit(0x47, 7))
      .and(mem_funct7.bits(1, 0).eq(m.lit(1, 2)))
      .asUInt()
  );
  const mem_is_fnmsub_d = m.node(
    'mem_is_fnmsub_d',
    mem_opcode
      .eq(m.lit(0x4b, 7))
      .and(mem_funct7.bits(1, 0).eq(m.lit(1, 2)))
      .asUInt()
  );
  const mem_is_fnmadd_d = m.node(
    'mem_is_fnmadd_d',
    mem_opcode
      .eq(m.lit(0x4f, 7))
      .and(mem_funct7.bits(1, 0).eq(m.lit(1, 2)))
      .asUInt()
  );
  const mem_is_d_arith_match = mem_is_fadd_d
    .or(mem_is_fsub_d)
    .asUInt()
    .or(mem_is_fmul_d)
    .asUInt()
    .or(mem_is_fdiv_d)
    .asUInt()
    .or(mem_is_fsqrt_d)
    .asUInt()
    .or(mem_is_fmadd_d);
  const mem_is_d_arith = m.node(
    'mem_is_d_arith',
    mem_is_d_arith_match
      .asUInt()
      .or(mem_is_fmsub_d)
      .asUInt()
      .or(mem_is_fnmsub_d)
      .asUInt()
      .or(mem_is_fnmadd_d)
      .asUInt()
  );
  const mem_is_fcvt_s_d = m.node(
    'mem_is_fcvt_s_d',
    mem_opcode
      .eq(m.lit(0x53, 7))
      .and(mem_funct7.eq(m.lit(0x20, 7)))
      .asUInt()
      .and(mem_rs2_addr.eq(m.lit(1, 5)))
      .asUInt()
  );
  const mem_is_fcvt_s_w = m.node(
    'mem_is_fcvt_s_w',
    mem_opcode
      .eq(m.lit(0x53, 7))
      .and(mem_funct7.eq(m.lit(0x68, 7)))
      .asUInt()
      .and(mem_rs2_addr.eq(m.lit(0, 5)))
      .asUInt()
  );
  const mem_is_fcvt_s_wu = m.node(
    'mem_is_fcvt_s_wu',
    mem_opcode
      .eq(m.lit(0x53, 7))
      .and(mem_funct7.eq(m.lit(0x68, 7)))
      .asUInt()
      .and(mem_rs2_addr.eq(m.lit(1, 5)))
      .asUInt()
  );
  const mem_is_fcvt_d_s = m.node(
    'mem_is_fcvt_d_s',
    mem_opcode
      .eq(m.lit(0x53, 7))
      .and(mem_funct7.eq(m.lit(0x21, 7)))
      .asUInt()
      .and(mem_rs2_addr.eq(m.lit(0, 5)))
      .asUInt()
  );
  const mem_is_fcvt_d_w = m.node(
    'mem_is_fcvt_d_w',
    mem_opcode
      .eq(m.lit(0x53, 7))
      .and(mem_funct7.eq(m.lit(0x69, 7)))
      .asUInt()
      .and(mem_rs2_addr.eq(m.lit(0, 5)))
      .asUInt()
  );
  const mem_is_fcvt_d_wu = m.node(
    'mem_is_fcvt_d_wu',
    mem_opcode
      .eq(m.lit(0x53, 7))
      .and(mem_funct7.eq(m.lit(0x69, 7)))
      .asUInt()
      .and(mem_rs2_addr.eq(m.lit(1, 5)))
      .asUInt()
  );
  const mem_is_fp_reg_write_op_match = mem_is_fmv_w_x
    .or(mem_is_fsgnj_s)
    .asUInt()
    .or(mem_is_fminmax_s)
    .asUInt()
    .or(mem_is_fsgnj_d)
    .asUInt()
    .or(mem_is_fminmax_d)
    .asUInt()
    .or(mem_is_fcvt_s_d);
  const mem_is_fp_reg_write_op = m.node(
    'mem_is_fp_reg_write_op',
    mem_is_fp_reg_write_op_match
      .asUInt()
      .or(mem_is_fcvt_s_w)
      .asUInt()
      .or(mem_is_fcvt_s_wu)
      .asUInt()
      .or(mem_is_d_arith)
      .asUInt()
  );
  const mem_amo_active = m.node(
    'mem_amo_active',
    mem_is_amo.and(mem_reg_write.or(mem_mem_read).or(mem_mem_write)).asUInt()
  );
  const mem_amo_old = m.node('mem_amo_old', data_rdata);
  const mem_amo_old_lt_signed = m.node(
    'mem_amo_old_lt_signed',
    mem_amo_old.bits(31).neq(mem_rs2_data.bits(31)).mux(mem_amo_old.bits(31), mem_amo_old.lt(mem_rs2_data))
  );
  const mem_amo_min_signed = m.node('mem_amo_min_signed', mem_amo_old_lt_signed.mux(mem_amo_old, mem_rs2_data));
  const mem_amo_max_signed = m.node('mem_amo_max_signed', mem_amo_old_lt_signed.mux(mem_rs2_data, mem_amo_old));
  const mem_amo_min_unsigned = m.node(
    'mem_amo_min_unsigned',
    mem_amo_old.lt(mem_rs2_data).mux(mem_amo_old, mem_rs2_data)
  );
  const mem_amo_max_unsigned = m.node(
    'mem_amo_max_unsigned',
    mem_amo_old.lt(mem_rs2_data).mux(mem_rs2_data, mem_amo_old)
  );
  const mem_amo_expected = m.node('mem_amo_expected', mem_rd_src_data);
  const mem_amo_cas_success = m.node('mem_amo_cas_success', mem_amo_old.eq(mem_amo_expected));
  const mem_amo_new_data_2 = mem_funct7
    .bits(6, 2)
    .eq(m.lit(0x18, 5))
    .mux(
      mem_amo_min_unsigned.pad(33),
      mem_funct7.bits(6, 2).eq(m.lit(0x1c, 5)).mux(mem_amo_max_unsigned.pad(33), mem_rs2_data.pad(33))
    );
  const mem_amo_new_data_3 = mem_funct7
    .bits(6, 2)
    .eq(m.lit(0x10, 5))
    .mux(
      mem_amo_min_signed.pad(33),
      mem_funct7.bits(6, 2).eq(m.lit(0x14, 5)).mux(mem_amo_max_signed.pad(33), mem_amo_new_data_2)
    );
  const mem_amo_new_data_4 = mem_funct7
    .bits(6, 2)
    .eq(m.lit(8, 4))
    .mux(
      mem_amo_old.or(mem_rs2_data).pad(33),
      mem_funct7.bits(6, 2).eq(m.lit(0xc, 4)).mux(mem_amo_old.and(mem_rs2_data).pad(33), mem_amo_new_data_3)
    );
  const mem_amo_new_data_5 = mem_funct7
    .bits(6, 2)
    .eq(m.lit(5, 3))
    .mux(
      mem_rs2_data.pad(33),
      mem_funct7.bits(6, 2).eq(m.lit(4, 3)).mux(mem_amo_old.xor(mem_rs2_data).pad(33), mem_amo_new_data_4)
    );
  const mem_amo_new_data_6 = mem_funct7
    .bits(6, 2)
    .eq(m.lit(0, 1))
    .mux(
      mem_amo_old.add(mem_rs2_data),
      mem_funct7.bits(6, 2).eq(m.lit(1, 1)).mux(mem_rs2_data.pad(33), mem_amo_new_data_5)
    );
  const mem_amo_new_data = m.node('mem_amo_new_data', mem_amo_new_data_6.bits(31, 0));
  const mem_sc_success = m.node('mem_sc_success', reservation_valid.and(reservation_addr.eq(mem_alu_result)));
  const mem_amo_read = m.node('mem_amo_read', mem_is_lr.or(mem_is_amo_rmw).asUInt());
  const mem_amo_write_asUInt = mem_is_sc
    .and(mem_sc_success)
    .asUInt()
    .or(mem_is_amo_rmw.and(mem_is_amocas.not().asUInt().or(mem_amo_cas_success).asUInt()).asUInt())
    .asUInt();
  const mem_amo_write = m.node('mem_amo_write', mem_amo_write_asUInt);
  const mem_sc_result = m.node('mem_sc_result', mem_sc_success.mux(m.lit(0, 32), m.lit(1, 32)));
  const mem_fp_src_is_zero = m.node(
    'mem_fp_src_is_zero',
    mem_alu_result
      .bits(30, 23)
      .eq(m.lit(0, 8))
      .and(mem_alu_result.bits(22, 0).eq(m.lit(0, 23)))
      .asUInt()
  );
  const mem_fp_src_is_subnormal = m.node(
    'mem_fp_src_is_subnormal',
    mem_alu_result
      .bits(30, 23)
      .eq(m.lit(0, 8))
      .and(mem_alu_result.bits(22, 0).neq(m.lit(0, 23)))
      .asUInt()
  );
  const mem_fp_src_is_inf = m.node(
    'mem_fp_src_is_inf',
    mem_alu_result
      .bits(30, 23)
      .eq(m.lit(0xff, 8))
      .and(mem_alu_result.bits(22, 0).eq(m.lit(0, 23)))
      .asUInt()
  );
  const mem_fp_src_is_nan = m.node(
    'mem_fp_src_is_nan',
    mem_alu_result
      .bits(30, 23)
      .eq(m.lit(0xff, 8))
      .and(mem_alu_result.bits(22, 0).neq(m.lit(0, 23)))
      .asUInt()
  );
  const mem_fcvt_ds_exp11 = m.node(
    'mem_fcvt_ds_exp11',
    m.lit(0, 3).cat(mem_alu_result.bits(30, 23)).add(m.lit(0x380, 11)).bits(10, 0)
  );
  const mem_fcvt_ds_frac52 = m.node('mem_fcvt_ds_frac52', mem_alu_result.bits(22, 0).cat(m.lit(0, 29)));
  const mem_fcvt_d_s_zero = m.node(
    'mem_fcvt_d_s_zero',
    mem_alu_result.bits(31).asUInt().cat(m.lit(0, 11)).cat(m.lit(0, 52))
  );
  const mem_fcvt_d_s_inf = m.node(
    'mem_fcvt_d_s_inf',
    mem_alu_result.bits(31).asUInt().cat(m.lit(0x7ff, 11)).cat(m.lit(0, 52))
  );
  const mem_fcvt_d_s_nan = m.node(
    'mem_fcvt_d_s_nan',
    mem_alu_result
      .bits(31)
      .asUInt()
      .cat(m.lit(0x7ff, 11))
      .cat(mem_alu_result.bits(22, 0).cat(m.lit(0, 29)))
  );
  const mem_fcvt_d_s_norm = m.node(
    'mem_fcvt_d_s_norm',
    mem_alu_result.bits(31).asUInt().cat(mem_fcvt_ds_exp11).cat(mem_fcvt_ds_frac52)
  );
  const mem_fcvt_d_s_result64_choice = mem_fp_src_is_zero
    .or(mem_fp_src_is_subnormal)
    .asUInt()
    .mux(
      mem_fcvt_d_s_zero,
      mem_fp_src_is_nan.mux(mem_fcvt_d_s_nan, mem_fp_src_is_inf.mux(mem_fcvt_d_s_inf, mem_fcvt_d_s_norm))
    );
  const mem_fcvt_d_s_result64 = m.node('mem_fcvt_d_s_result64', mem_fcvt_d_s_result64_choice);
  const mem_fcvt_dw_sign = m.node(
    'mem_fcvt_dw_sign',
    mem_is_fcvt_d_w.mux(mem_alu_result.bits(31), m.lit(0, 1))
  );
  const mem_fcvt_dw_abs = m.node(
    'mem_fcvt_dw_abs',
    mem_is_fcvt_d_w
      .and(mem_alu_result.bits(31))
      .asUInt()
      .mux(mem_alu_result.not().add(m.lit(1, 32)), mem_alu_result)
      .bits(31, 0)
  );
  const mem_fcvt_dw_msb_seed = m.node('mem_fcvt_dw_msb_seed', m.lit(0, 6));
  const mem_fcvt_dw_msb_stage_0 = m.node(
    'mem_fcvt_dw_msb_stage_0',
    mem_fcvt_dw_abs.bits(0).mux(m.lit(0, 6), mem_fcvt_dw_msb_seed)
  );
  const mem_fcvt_dw_msb_stage_1 = m.node(
    'mem_fcvt_dw_msb_stage_1',
    mem_fcvt_dw_abs.bits(1).mux(m.lit(1, 6), mem_fcvt_dw_msb_stage_0)
  );
  const mem_fcvt_dw_msb_stage_2 = m.node(
    'mem_fcvt_dw_msb_stage_2',
    mem_fcvt_dw_abs.bits(2).mux(m.lit(2, 6), mem_fcvt_dw_msb_stage_1)
  );
  const mem_fcvt_dw_msb_stage_3 = m.node(
    'mem_fcvt_dw_msb_stage_3',
    mem_fcvt_dw_abs.bits(3).mux(m.lit(3, 6), mem_fcvt_dw_msb_stage_2)
  );
  const mem_fcvt_dw_msb_stage_4 = m.node(
    'mem_fcvt_dw_msb_stage_4',
    mem_fcvt_dw_abs.bits(4).mux(m.lit(4, 6), mem_fcvt_dw_msb_stage_3)
  );
  const mem_fcvt_dw_msb_stage_5 = m.node(
    'mem_fcvt_dw_msb_stage_5',
    mem_fcvt_dw_abs.bits(5).mux(m.lit(5, 6), mem_fcvt_dw_msb_stage_4)
  );
  const mem_fcvt_dw_msb_stage_6 = m.node(
    'mem_fcvt_dw_msb_stage_6',
    mem_fcvt_dw_abs.bits(6).mux(m.lit(6, 6), mem_fcvt_dw_msb_stage_5)
  );
  const mem_fcvt_dw_msb_stage_7 = m.node(
    'mem_fcvt_dw_msb_stage_7',
    mem_fcvt_dw_abs.bits(7).mux(m.lit(7, 6), mem_fcvt_dw_msb_stage_6)
  );
  const mem_fcvt_dw_msb_stage_8 = m.node(
    'mem_fcvt_dw_msb_stage_8',
    mem_fcvt_dw_abs.bits(8).mux(m.lit(8, 6), mem_fcvt_dw_msb_stage_7)
  );
  const mem_fcvt_dw_msb_stage_9 = m.node(
    'mem_fcvt_dw_msb_stage_9',
    mem_fcvt_dw_abs.bits(9).mux(m.lit(9, 6), mem_fcvt_dw_msb_stage_8)
  );
  const mem_fcvt_dw_msb_stage_10 = m.node(
    'mem_fcvt_dw_msb_stage_10',
    mem_fcvt_dw_abs.bits(10).mux(m.lit(0xa, 6), mem_fcvt_dw_msb_stage_9)
  );
  const mem_fcvt_dw_msb_stage_11 = m.node(
    'mem_fcvt_dw_msb_stage_11',
    mem_fcvt_dw_abs.bits(11).mux(m.lit(0xb, 6), mem_fcvt_dw_msb_stage_10)
  );
  const mem_fcvt_dw_msb_stage_12 = m.node(
    'mem_fcvt_dw_msb_stage_12',
    mem_fcvt_dw_abs.bits(12).mux(m.lit(0xc, 6), mem_fcvt_dw_msb_stage_11)
  );
  const mem_fcvt_dw_msb_stage_13 = m.node(
    'mem_fcvt_dw_msb_stage_13',
    mem_fcvt_dw_abs.bits(13).mux(m.lit(0xd, 6), mem_fcvt_dw_msb_stage_12)
  );
  const mem_fcvt_dw_msb_stage_14 = m.node(
    'mem_fcvt_dw_msb_stage_14',
    mem_fcvt_dw_abs.bits(14).mux(m.lit(0xe, 6), mem_fcvt_dw_msb_stage_13)
  );
  const mem_fcvt_dw_msb_stage_15 = m.node(
    'mem_fcvt_dw_msb_stage_15',
    mem_fcvt_dw_abs.bits(15).mux(m.lit(0xf, 6), mem_fcvt_dw_msb_stage_14)
  );
  const mem_fcvt_dw_msb_stage_16 = m.node(
    'mem_fcvt_dw_msb_stage_16',
    mem_fcvt_dw_abs.bits(16).mux(m.lit(0x10, 6), mem_fcvt_dw_msb_stage_15)
  );
  const mem_fcvt_dw_msb_stage_17 = m.node(
    'mem_fcvt_dw_msb_stage_17',
    mem_fcvt_dw_abs.bits(17).mux(m.lit(0x11, 6), mem_fcvt_dw_msb_stage_16)
  );
  const mem_fcvt_dw_msb_stage_18 = m.node(
    'mem_fcvt_dw_msb_stage_18',
    mem_fcvt_dw_abs.bits(18).mux(m.lit(0x12, 6), mem_fcvt_dw_msb_stage_17)
  );
  const mem_fcvt_dw_msb_stage_19 = m.node(
    'mem_fcvt_dw_msb_stage_19',
    mem_fcvt_dw_abs.bits(19).mux(m.lit(0x13, 6), mem_fcvt_dw_msb_stage_18)
  );
  const mem_fcvt_dw_msb_stage_20 = m.node(
    'mem_fcvt_dw_msb_stage_20',
    mem_fcvt_dw_abs.bits(20).mux(m.lit(0x14, 6), mem_fcvt_dw_msb_stage_19)
  );
  const mem_fcvt_dw_msb_stage_21 = m.node(
    'mem_fcvt_dw_msb_stage_21',
    mem_fcvt_dw_abs.bits(21).mux(m.lit(0x15, 6), mem_fcvt_dw_msb_stage_20)
  );
  const mem_fcvt_dw_msb_stage_22 = m.node(
    'mem_fcvt_dw_msb_stage_22',
    mem_fcvt_dw_abs.bits(22).mux(m.lit(0x16, 6), mem_fcvt_dw_msb_stage_21)
  );
  const mem_fcvt_dw_msb_stage_23 = m.node(
    'mem_fcvt_dw_msb_stage_23',
    mem_fcvt_dw_abs.bits(23).mux(m.lit(0x17, 6), mem_fcvt_dw_msb_stage_22)
  );
  const mem_fcvt_dw_msb_stage_24 = m.node(
    'mem_fcvt_dw_msb_stage_24',
    mem_fcvt_dw_abs.bits(24).mux(m.lit(0x18, 6), mem_fcvt_dw_msb_stage_23)
  );
  const mem_fcvt_dw_msb_stage_25 = m.node(
    'mem_fcvt_dw_msb_stage_25',
    mem_fcvt_dw_abs.bits(25).mux(m.lit(0x19, 6), mem_fcvt_dw_msb_stage_24)
  );
  const mem_fcvt_dw_msb_stage_26 = m.node(
    'mem_fcvt_dw_msb_stage_26',
    mem_fcvt_dw_abs.bits(26).mux(m.lit(0x1a, 6), mem_fcvt_dw_msb_stage_25)
  );
  const mem_fcvt_dw_msb_stage_27 = m.node(
    'mem_fcvt_dw_msb_stage_27',
    mem_fcvt_dw_abs.bits(27).mux(m.lit(0x1b, 6), mem_fcvt_dw_msb_stage_26)
  );
  const mem_fcvt_dw_msb_stage_28 = m.node(
    'mem_fcvt_dw_msb_stage_28',
    mem_fcvt_dw_abs.bits(28).mux(m.lit(0x1c, 6), mem_fcvt_dw_msb_stage_27)
  );
  const mem_fcvt_dw_msb_stage_29 = m.node(
    'mem_fcvt_dw_msb_stage_29',
    mem_fcvt_dw_abs.bits(29).mux(m.lit(0x1d, 6), mem_fcvt_dw_msb_stage_28)
  );
  const mem_fcvt_dw_msb_stage_30 = m.node(
    'mem_fcvt_dw_msb_stage_30',
    mem_fcvt_dw_abs.bits(30).mux(m.lit(0x1e, 6), mem_fcvt_dw_msb_stage_29)
  );
  const mem_fcvt_dw_msb_stage_31 = m.node(
    'mem_fcvt_dw_msb_stage_31',
    mem_fcvt_dw_abs.bits(31).mux(m.lit(0x1f, 6), mem_fcvt_dw_msb_stage_30)
  );
  const mem_fcvt_dw_msb = m.node('mem_fcvt_dw_msb', mem_fcvt_dw_msb_stage_31);
  const mem_fcvt_dw_nonzero = m.node('mem_fcvt_dw_nonzero', mem_fcvt_dw_abs.neq(m.lit(0, 32)));
  const mem_fcvt_dw_shift_left_amt = m.node(
    'mem_fcvt_dw_shift_left_amt',
    m.lit(0x34, 6).subWrap(mem_fcvt_dw_msb)
  );
  const mem_fcvt_dw_norm = m.node(
    'mem_fcvt_dw_norm',
    m.lit(0, 32).cat(mem_fcvt_dw_abs).shlWrap(mem_fcvt_dw_shift_left_amt)
  );
  const mem_fcvt_dw_exp11 = m.node(
    'mem_fcvt_dw_exp11',
    m.lit(0, 5).cat(mem_fcvt_dw_msb).add(m.lit(0x3ff, 11)).bits(10, 0)
  );
  const mem_fcvt_d_w_result64 = m.node(
    'mem_fcvt_d_w_result64',
    mem_fcvt_dw_nonzero.mux(
      mem_fcvt_dw_sign.cat(mem_fcvt_dw_exp11).cat(mem_fcvt_dw_norm.bits(51, 0)),
      m.lit(0, 64)
    )
  );
  const mem_is_ex_d_result64 = m.node(
    'mem_is_ex_d_result64',
    mem_is_fsgnj_d.or(mem_is_fminmax_d).asUInt().or(mem_is_d_arith).asUInt()
  );

  pc_reg.field('clk').connect(clk);
  regfile.field('clk').connect(clk);
  fp_regfile.field('clk').connect(clk);
  vregfile.field('clk').connect(clk);
  vec_csrfile.field('clk').connect(clk);
  csrfile.field('clk').connect(clk);
  if_id.field('clk').connect(clk);
  id_ex.field('clk').connect(clk);
  ex_mem.field('clk').connect(clk);
  mem_wb.field('clk').connect(clk);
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
  if_id.field('rst').connect(rst);
  id_ex.field('rst').connect(rst);
  ex_mem.field('rst').connect(rst);
  mem_wb.field('rst').connect(rst);
  reservation.field('rst').connect(rst);
  priv_mode_reg.field('rst').connect(rst);
  itlb.field('rst').connect(rst);
  dtlb.field('rst').connect(rst);
  pc_reg.field('pc_next').connect(next_pc);
  pc_reg.field('pc_we').connect(pc_we);
  current_pc.connect(pc_reg.field('pc'));
  if_id.field('stall').connect(stall);
  if_id.field('flush').connect(flush_if_id);
  if_id.field('pc_in').connect(current_pc);
  if_id.field('inst_in').connect(if_id_inst_in);
  if_id.field('pc_plus4_in').connect(if_id_pc_plus4_in);
  if_id.field('inst_page_fault_in').connect(if_id_inst_page_fault_in);
  id_pc.connect(if_id.field('pc_out'));
  id_inst.connect(if_id.field('inst_out'));
  id_pc_plus4.connect(if_id.field('pc_plus4_out'));
  id_inst_page_fault.connect(if_id.field('inst_page_fault_out'));
  c_decoder.field('inst_word').connect(inst_data);
  if_inst_decoded.connect(c_decoder.field('inst_out'));
  if_inst_pc_step.connect(c_decoder.field('pc_step'));
  decoder.field('inst').connect(id_inst);
  id_rs1_addr.connect(decoder.field('rs1'));
  id_rs2_addr.connect(decoder.field('rs2'));
  id_rd_addr.connect(decoder.field('rd'));
  id_opcode.connect(decoder.field('opcode'));
  id_funct3.connect(decoder.field('funct3'));
  id_funct7.connect(decoder.field('funct7'));
  id_alu_op.connect(decoder.field('alu_op'));
  id_alu_src.connect(decoder.field('alu_src'));
  id_reg_write.connect(decoder.field('reg_write'));
  id_mem_read.connect(decoder.field('mem_read'));
  id_mem_write.connect(decoder.field('mem_write'));
  id_mem_to_reg.connect(decoder.field('mem_to_reg'));
  id_branch.connect(decoder.field('branch'));
  id_jump.connect(decoder.field('jump'));
  id_jalr.connect(decoder.field('jalr'));
  imm_gen.field('inst').connect(id_inst);
  id_imm.connect(imm_gen.field('imm'));
  regfile.field('rs1_addr').connect(id_rs1_addr);
  regfile.field('rs2_addr').connect(id_rs2_addr);
  regfile.field('rs3_addr').connect(id_rd_addr);
  regfile.field('rd_addr').connect(wb_rd_addr);
  regfile.field('rd_data').connect(wb_data);
  regfile.field('rd_we').connect(wb_reg_write);
  regfile.field('forwarding_en').connect(regfile_forwarding_en);
  regfile.field('debug_raddr').connect(debug_reg_addr);
  id_rs1_data.connect(regfile.field('rs1_data'));
  id_rs2_data.connect(regfile.field('rs2_data'));
  id_rs3_data.connect(regfile.field('rs3_data'));
  debug_x1.connect(regfile.field('debug_x1'));
  debug_x2.connect(regfile.field('debug_x2'));
  debug_x10.connect(regfile.field('debug_x10'));
  debug_x11.connect(regfile.field('debug_x11'));
  debug_reg_data.connect(regfile.field('debug_rdata'));
  fp_regfile.field('rs1_addr').connect(id_rs1_addr);
  fp_regfile.field('rs2_addr').connect(id_rs2_addr);
  fp_regfile.field('rs3_addr').connect(id_rs3_addr);
  fp_regfile.field('rd_addr').connect(mem_rd_addr);
  fp_regfile.field('rd_data').connect(fp_rd_data);
  fp_regfile.field('rd_we').connect(fp_reg_write);
  fp_regfile.field('rd_data64').connect(fp_rd_data64);
  fp_regfile.field('rd_we64').connect(fp_reg_write64);
  id_fp_rs1_data.connect(fp_regfile.field('rs1_data'));
  id_fp_rs2_data.connect(fp_regfile.field('rs2_data'));
  id_fp_rs3_data.connect(fp_regfile.field('rs3_data'));
  id_fp_rs1_data64.connect(fp_regfile.field('rs1_data64'));
  id_fp_rs2_data64.connect(fp_regfile.field('rs2_data64'));
  id_fp_rs3_data64.connect(fp_regfile.field('rs3_data64'));
  vregfile.field('rs1_addr').connect(ex_rs1_addr);
  vregfile.field('rs2_addr').connect(ex_rs2_addr);
  vregfile.field('rd_addr_read').connect(ex_rd_addr);
  vregfile.field('rd_addr').connect(ex_rd_addr);
  vregfile.field('rd_lane0_in').connect(ex_v_rd_lane0_in);
  vregfile.field('rd_lane1_in').connect(ex_v_rd_lane1_in);
  vregfile.field('rd_lane2_in').connect(ex_v_rd_lane2_in);
  vregfile.field('rd_lane3_in').connect(ex_v_rd_lane3_in);
  vregfile.field('rd_we').connect(ex_v_rd_we);
  ex_v_rs1_lane0.connect(vregfile.field('rs1_lane0'));
  ex_v_rs1_lane1.connect(vregfile.field('rs1_lane1'));
  ex_v_rs1_lane2.connect(vregfile.field('rs1_lane2'));
  ex_v_rs1_lane3.connect(vregfile.field('rs1_lane3'));
  ex_v_rs2_lane0.connect(vregfile.field('rs2_lane0'));
  ex_v_rs2_lane1.connect(vregfile.field('rs2_lane1'));
  ex_v_rs2_lane2.connect(vregfile.field('rs2_lane2'));
  ex_v_rs2_lane3.connect(vregfile.field('rs2_lane3'));
  ex_v_rd_lane0.connect(vregfile.field('rd_lane0'));
  ex_v_rd_lane1.connect(vregfile.field('rd_lane1'));
  ex_v_rd_lane2.connect(vregfile.field('rd_lane2'));
  ex_v_rd_lane3.connect(vregfile.field('rd_lane3'));
  vec_csrfile.field('vl_write_data').connect(vec_vl_write_data);
  vec_csrfile.field('vl_write_we').connect(vec_vl_write_we);
  vec_csrfile.field('vtype_write_data').connect(vec_vtype_write_data);
  vec_csrfile.field('vtype_write_we').connect(vec_vtype_write_we);
  vec_vl.connect(vec_csrfile.field('vl'));
  vec_vtype.connect(vec_csrfile.field('vtype'));
  csrfile.field('read_addr').connect(csr_read_addr);
  csrfile.field('read_addr2').connect(csr_read_addr2);
  csrfile.field('read_addr3').connect(csr_read_addr3);
  csrfile.field('read_addr4').connect(csr_read_addr4);
  csrfile.field('read_addr5').connect(csr_read_addr5);
  csrfile.field('read_addr6').connect(csr_read_addr6);
  csrfile.field('read_addr7').connect(csr_read_addr7);
  csrfile.field('read_addr8').connect(csr_read_addr8);
  csrfile.field('read_addr9').connect(csr_read_addr9);
  csrfile.field('read_addr10').connect(csr_read_addr10);
  csrfile.field('read_addr11').connect(csr_read_addr11);
  csrfile.field('read_addr12').connect(csr_read_addr12);
  csrfile.field('read_addr13').connect(csr_read_addr13);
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
  hazard_unit.field('id_rs1_addr').connect(id_rs1_addr);
  hazard_unit.field('id_rs2_addr').connect(id_rs2_addr);
  hazard_unit.field('ex_rd_addr').connect(ex_rd_addr);
  hazard_unit.field('ex_mem_read').connect(ex_mem_read);
  hazard_unit.field('mem_rd_addr').connect(mem_rd_addr);
  hazard_unit.field('mem_mem_read').connect(mem_mem_read);
  hazard_unit.field('branch_taken').connect(take_branch);
  hazard_unit.field('jump').connect(ex_jump);
  stall.connect(hazard_unit.field('stall'));
  flush_if_id.connect(hazard_unit.field('flush_if_id'));
  flush_id_ex.connect(hazard_unit.field('flush_id_ex'));
  id_ex.field('flush').connect(flush_id_ex);
  id_ex.field('pc_in').connect(id_ex_pc_in);
  id_ex.field('pc_plus4_in').connect(id_ex_pc_plus4_in);
  id_ex.field('rs1_data_in').connect(id_ex_rs1_data_in);
  id_ex.field('rs2_data_in').connect(id_ex_rs2_data_in);
  id_ex.field('rs2_hi_data_in').connect(id_ex_rs2_hi_data_in);
  id_ex.field('rs3_data_in').connect(id_ex_rs3_data_in);
  id_ex.field('rs3_hi_data_in').connect(id_ex_rs3_hi_data_in);
  id_ex.field('rd_src_data_in').connect(id_ex_rd_src_data_in);
  id_ex.field('imm_in').connect(id_ex_imm_in);
  id_ex.field('rs1_addr_in').connect(id_ex_rs1_addr_in);
  id_ex.field('rs2_addr_in').connect(id_ex_rs2_addr_in);
  id_ex.field('rd_addr_in').connect(id_ex_rd_addr_in);
  id_ex.field('opcode_in').connect(id_ex_opcode_in);
  id_ex.field('inst_page_fault_in').connect(id_ex_inst_page_fault_in);
  id_ex.field('funct3_in').connect(id_ex_funct3_in);
  id_ex.field('funct7_in').connect(id_ex_funct7_in);
  id_ex.field('alu_op_in').connect(id_ex_alu_op_in);
  id_ex.field('alu_src_in').connect(id_ex_alu_src_in);
  id_ex.field('reg_write_in').connect(id_ex_reg_write_in);
  id_ex.field('mem_read_in').connect(id_ex_mem_read_in);
  id_ex.field('mem_write_in').connect(id_ex_mem_write_in);
  id_ex.field('mem_to_reg_in').connect(id_ex_mem_to_reg_in);
  id_ex.field('branch_in').connect(id_ex_branch_in);
  id_ex.field('jump_in').connect(id_ex_jump_in);
  id_ex.field('jalr_in').connect(id_ex_jalr_in);

  // Outputs go to stage wires
  ex_pc.connect(id_ex.field('pc_out'));
  ex_pc_plus4.connect(id_ex.field('pc_plus4_out'));
  ex_rs1_data.connect(id_ex.field('rs1_data_out'));
  ex_rs2_data.connect(id_ex.field('rs2_data_out'));
  ex_rs2_hi_data.connect(id_ex.field('rs2_hi_data_out'));
  ex_rs3_data.connect(id_ex.field('rs3_data_out'));
  ex_rs3_hi_data.connect(id_ex.field('rs3_hi_data_out'));
  ex_rd_src_data.connect(id_ex.field('rd_src_data_out'));
  ex_imm.connect(id_ex.field('imm_out'));
  ex_rs1_addr.connect(id_ex.field('rs1_addr_out'));
  ex_rs2_addr.connect(id_ex.field('rs2_addr_out'));
  ex_rd_addr.connect(id_ex.field('rd_addr_out'));
  ex_opcode.connect(id_ex.field('opcode_out'));
  ex_inst_page_fault.connect(id_ex.field('inst_page_fault_out'));
  ex_funct3.connect(id_ex.field('funct3_out'));
  ex_funct7.connect(id_ex.field('funct7_out'));
  ex_alu_op.connect(id_ex.field('alu_op_out'));
  ex_alu_src.connect(id_ex.field('alu_src_out'));
  ex_reg_write.connect(id_ex.field('reg_write_out'));
  ex_mem_read.connect(id_ex.field('mem_read_out'));
  ex_mem_write.connect(id_ex.field('mem_write_out'));
  ex_mem_to_reg.connect(id_ex.field('mem_to_reg_out'));
  ex_branch.connect(id_ex.field('branch_out'));
  ex_jump.connect(id_ex.field('jump_out'));
  ex_jalr.connect(id_ex.field('jalr_out'));
  forward_unit.field('ex_rs1_addr').connect(ex_rs1_addr);
  forward_unit.field('ex_rs2_addr').connect(ex_rs2_addr);
  forward_unit.field('mem_rd_addr').connect(mem_rd_addr);
  forward_unit.field('mem_reg_write').connect(mem_reg_write);
  forward_unit.field('wb_rd_addr').connect(wb_rd_addr);
  forward_unit.field('wb_reg_write').connect(wb_reg_write);
  forward_a.connect(forward_unit.field('forward_a'));
  forward_b.connect(forward_unit.field('forward_b'));
  alu.field('a').connect(alu_a);
  alu.field('b').connect(alu_b);
  alu.field('op').connect(ex_alu_op);
  alu_result.connect(alu.field('result'));
  alu_zero.connect(alu.field('zero'));
  ex_mem.field('alu_result_in').connect(ex_mem_alu_result_in);
  ex_mem.field('rs2_data_in').connect(ex_mem_rs2_data_in);
  ex_mem.field('rd_src_data_in').connect(ex_mem_rd_src_data_in);
  ex_mem.field('rd_addr_in').connect(ex_mem_rd_addr_in);
  ex_mem.field('pc_plus4_in').connect(ex_mem_pc_plus4_in);
  ex_mem.field('funct3_in').connect(ex_mem_funct3_in);
  ex_mem.field('funct7_in').connect(ex_mem_funct7_in);
  ex_mem.field('opcode_in').connect(ex_mem_opcode_in);
  ex_mem.field('rs2_addr_in').connect(ex_mem_rs2_addr_in);
  ex_mem.field('reg_write_in').connect(ex_mem_reg_write_in);
  ex_mem.field('mem_read_in').connect(ex_mem_mem_read_in);
  ex_mem.field('mem_write_in').connect(ex_mem_mem_write_in);
  ex_mem.field('mem_to_reg_in').connect(ex_mem_mem_to_reg_in);
  ex_mem.field('jump_in').connect(ex_mem_jump_in);

  // Outputs
  mem_alu_result.connect(ex_mem.field('alu_result_out'));
  mem_rs2_data.connect(ex_mem.field('rs2_data_out'));
  mem_rd_src_data.connect(ex_mem.field('rd_src_data_out'));
  mem_rd_addr.connect(ex_mem.field('rd_addr_out'));
  mem_funct3.connect(ex_mem.field('funct3_out'));
  mem_funct7.connect(ex_mem.field('funct7_out'));
  mem_opcode.connect(ex_mem.field('opcode_out'));
  mem_rs2_addr.connect(ex_mem.field('rs2_addr_out'));
  mem_reg_write.connect(ex_mem.field('reg_write_out'));
  mem_mem_read.connect(ex_mem.field('mem_read_out'));
  mem_mem_write.connect(ex_mem.field('mem_write_out'));
  mem_mem_to_reg.connect(ex_mem.field('mem_to_reg_out'));
  mem_jump.connect(ex_mem.field('jump_out'));
  mem_pc_plus4.connect(ex_mem.field('pc_plus4_out'));
  mem_wb.field('alu_result_in').connect(mem_wb_alu_result_in);
  mem_wb.field('mem_data_in').connect(mem_wb_mem_data_in);
  mem_wb.field('rd_addr_in').connect(mem_wb_rd_addr_in);
  mem_wb.field('pc_plus4_in').connect(mem_wb_pc_plus4_in);
  mem_wb.field('reg_write_in').connect(mem_wb_reg_write_in);
  mem_wb.field('mem_to_reg_in').connect(mem_wb_mem_to_reg_in);
  mem_wb.field('jump_in').connect(mem_wb_jump_in);
  wb_alu_result.connect(mem_wb.field('alu_result_out'));
  wb_mem_data.connect(mem_wb.field('mem_data_out'));
  wb_rd_addr.connect(mem_wb.field('rd_addr_out'));
  wb_pc_plus4.connect(mem_wb.field('pc_plus4_out'));
  wb_reg_write.connect(mem_wb.field('reg_write_out'));
  wb_mem_to_reg.connect(mem_wb.field('mem_to_reg_out'));
  wb_jump.connect(mem_wb.field('jump_out'));
  wb_data.connect(mem_wb.field('wb_data_out'));
  regfile_forwarding_en.connect(m.lit(1, 1));
  if_id_inst_in.connect(if_inst_decoded);
  if_id_pc_plus4_in.connect(pc_plus4_if);
  inst_tlb_lookup_en.connect(if_satp_translate);
  inst_tlb_lookup_vpn.connect(current_pc.bits(31, 12));
  inst_tlb_lookup_root.connect(csr_read_data8.bits(19, 0));
  inst_tlb_fill_en.connect(if_satp_translate.and(inst_tlb_hit.not()).asUInt().and(if_walk_ok).asUInt());
  inst_tlb_fill_vpn.connect(current_pc.bits(31, 12));
  inst_tlb_fill_root.connect(csr_read_data8.bits(19, 0));
  inst_tlb_fill_ppn.connect(if_walk_ppn);
  inst_tlb_fill_perm_r.connect(if_walk_pte.bits(1));
  inst_tlb_fill_perm_w.connect(if_walk_pte.bits(2));
  inst_tlb_fill_perm_x.connect(if_walk_pte.bits(3));
  inst_tlb_fill_perm_u.connect(if_walk_pte.bits(4));
  inst_ptw_addr1.connect(if_ptw_addr1_calc);
  inst_ptw_addr0.connect(if_ptw_addr0_calc);
  if_id_inst_page_fault_in.connect(if_inst_page_fault);
  next_pc.connect(take_branch.mux(control_target, stall.mux(current_pc, pc_plus4_if)));
  pc_we.connect(stall.not());
  id_ex_pc_in.connect(id_pc);
  id_ex_pc_plus4_in.connect(id_pc_plus4);
  id_rs3_addr.connect(id_inst.bits(31, 27));
  id_ex_rs1_data_in.connect(id_is_fp_op_from_fpreg.mux(id_fp_rs1_data, id_rs1_data));
  id_ex_rs2_data_in.connect(
    id_is_fp_store.or(id_is_fp_op_from_fpreg).asUInt().mux(id_fp_rs2_data, id_rs2_data)
  );
  id_ex_rs2_hi_data_in.connect(
    id_is_fp_store.or(id_is_fp_op_from_fpreg).asUInt().mux(id_fp_rs2_data64.bits(63, 32), m.lit(0, 32))
  );
  id_ex_rs3_data_in.connect(
    id_is_fmadd_d
      .or(id_is_fmsub_d)
      .asUInt()
      .or(id_is_fnmsub_d)
      .asUInt()
      .or(id_is_fnmadd_d)
      .asUInt()
      .mux(id_fp_rs3_data, m.lit(0, 32))
  );
  const id_ex_rs3_hi_data_in_choice = id_is_fmadd_d
    .or(id_is_fmsub_d)
    .asUInt()
    .or(id_is_fnmsub_d)
    .asUInt()
    .or(id_is_fnmadd_d)
    .asUInt()
    .mux(id_fp_rs3_data64.bits(63, 32), m.lit(0, 32));
  id_ex_rs3_hi_data_in.connect(id_ex_rs3_hi_data_in_choice);
  const id_ex_rd_src_data_in_match = id_is_fcvt_s_d
    .or(id_is_fcvt_w_d)
    .asUInt()
    .or(id_is_fcvt_wu_d)
    .asUInt()
    .or(id_is_fclass_d)
    .asUInt()
    .or(id_is_fsgnj_d)
    .asUInt()
    .or(id_is_fminmax_d);
  const id_ex_rd_src_data_in_choice = id_ex_rd_src_data_in_match
    .asUInt()
    .or(id_is_fcmp_d)
    .asUInt()
    .mux(id_fp_rs1_data64.bits(63, 32), id_is_d_arith.mux(id_fp_rs1_data64.bits(63, 32), id_rs3_data));
  id_ex_rd_src_data_in.connect(id_ex_rd_src_data_in_choice);
  id_ex_imm_in.connect(id_imm);
  id_ex_rs1_addr_in.connect(id_rs1_addr);
  id_ex_rs2_addr_in.connect(id_rs2_addr);
  id_ex_rd_addr_in.connect(id_rd_addr);
  id_ex_opcode_in.connect(id_opcode);
  id_ex_funct3_in.connect(id_funct3);
  id_ex_funct7_in.connect(id_funct7);
  id_ex_alu_op_in.connect(id_alu_op);
  id_ex_alu_src_in.connect(id_alu_src);
  id_ex_reg_write_in.connect(id_reg_write);
  id_ex_mem_read_in.connect(id_mem_read);
  id_ex_mem_write_in.connect(id_mem_write);
  id_ex_mem_to_reg_in.connect(id_mem_to_reg);
  id_ex_branch_in.connect(id_branch);
  id_ex_jump_in.connect(id_jump);
  id_ex_jalr_in.connect(id_jalr);
  id_ex_inst_page_fault_in.connect(id_inst_page_fault);
  forwarded_rs1.connect(forwarded_rs1_choice);

  // AUIPC uses PC as ALU A operand (not rs1)
  alu_a.connect(alu_a_choice);

  // Forward B (rs2) for store and branch comparison
  forwarded_rs2.connect(ex_mem_rs2_data_in_choice);
  alu_b.connect(ex_alu_src.mux(ex_imm, ex_mem_rs2_data_in_choice));
  const forwarded_rd_src_choice = mem_reg_write
    .and(mem_rd_addr.neq(m.lit(0, 5)))
    .and(mem_rd_addr.eq(ex_rd_addr))
    .mux(
      mem_forward_data,
      wb_reg_write
        .and(wb_rd_addr.neq(m.lit(0, 5)))
        .and(wb_rd_addr.eq(ex_rd_addr))
        .mux(wb_data, ex_rd_src_data)
    );

  // Forward rd source (used by AMOCAS expected-value semantics)
  forwarded_rd_src.connect(forwarded_rd_src_choice);
  data_tlb_lookup_en.connect(ex_satp_translate.and(ex_data_access_req).asUInt());
  data_tlb_lookup_vpn.connect(ex_data_vaddr.bits(31, 12));
  data_tlb_lookup_root.connect(csr_read_data8.bits(19, 0));
  data_tlb_fill_en.connect(
    ex_satp_translate
      .and(ex_data_access_req)
      .asUInt()
      .and(data_tlb_hit.not())
      .asUInt()
      .and(ex_data_walk_ok)
      .asUInt()
  );
  data_tlb_fill_vpn.connect(ex_data_vaddr.bits(31, 12));
  data_tlb_fill_root.connect(csr_read_data8.bits(19, 0));
  data_tlb_fill_ppn.connect(ex_data_walk_ppn);
  data_tlb_fill_perm_r.connect(ex_data_walk_pte.bits(1));
  data_tlb_fill_perm_w.connect(ex_data_walk_pte.bits(2));
  data_tlb_fill_perm_x.connect(ex_data_walk_pte.bits(3));
  data_tlb_fill_perm_u.connect(ex_data_walk_pte.bits(4));
  csr_read_addr.connect(csr_read_addr_choice);
  csr_read_addr2.connect(m.lit(0x300, 12));
  csr_read_addr3.connect(m.lit(0x304, 12));
  csr_read_addr4.connect(m.lit(0x100, 12));
  csr_read_addr5.connect(m.lit(0x104, 12));
  csr_read_addr6.connect(m.lit(0x302, 12));
  csr_read_addr7.connect(m.lit(0x303, 12));
  csr_read_addr8.connect(m.lit(0x180, 12));
  csr_read_addr9.connect(m.lit(0x305, 12));
  csr_read_addr10.connect(m.lit(0x105, 12));
  csr_read_addr11.connect(m.lit(0x341, 12));
  csr_read_addr12.connect(m.lit(0x141, 12));
  csr_read_addr13.connect(m.lit(0x144, 12));
  tlb_flush_all.connect(ex_is_sfence_vma.or(ex_satp_write).asUInt());
  const csr_write_addr_choice = ex_trap_taken.mux(
    ex_trap_to_supervisor.mux(m.lit(0x141, 12), m.lit(0x341, 12)),
    ex_is_mret.mux(m.lit(0x300, 12), ex_is_sret.mux(m.lit(0x100, 12), ex_imm.bits(11, 0)))
  );
  csr_write_addr.connect(csr_write_addr_choice);
  csr_write_data.connect(
    ex_trap_taken.mux(
      ex_trap_epc,
      ex_is_mret.mux(ex_mret_mstatus, ex_is_sret.mux(ex_sret_sstatus, ex_csr_write_data))
    )
  );
  csr_write_we.connect(
    ex_trap_or_ret.mux(m.lit(1, 1), ex_csr_write_we.and(ex_is_vector_csr_instr.not().asUInt()).asUInt())
  );
  csr_write_addr2.connect(ex_trap_to_supervisor.mux(m.lit(0x142, 12), m.lit(0x342, 12)));
  csr_write_data2.connect(ex_trap_cause);
  csr_write_we2.connect(ex_trap_taken);
  csr_write_addr3.connect(ex_trap_to_supervisor.mux(m.lit(0x100, 12), m.lit(0x300, 12)));
  csr_write_data3.connect(ex_trap_to_supervisor.mux(ex_trap_sstatus, ex_trap_mstatus));
  csr_write_we3.connect(ex_trap_taken);
  csr_write_addr4.connect(ex_trap_to_supervisor.mux(m.lit(0x143, 12), m.lit(0x343, 12)));
  csr_write_data4.connect(ex_trap_tval);
  csr_write_we4.connect(ex_trap_taken);
  vec_vl_write_data.connect(ex_is_vsetvli.mux(ex_vsetvli_new_vl, ex_csr_write_data));
  vec_vtype_write_data.connect(ex_is_vsetvli.mux(ex_vsetvli_new_vtype, ex_csr_write_data));
  vec_vl_write_we.connect(
    ex_is_vsetvli
      .or(ex_is_vl_csr_instr.and(ex_csr_write_we).asUInt())
      .asUInt()
      .and(ex_trap_taken.not().asUInt())
      .asUInt()
  );
  vec_vtype_write_we.connect(
    ex_is_vsetvli
      .or(ex_is_vtype_csr_instr.and(ex_csr_write_we).asUInt())
      .asUInt()
      .and(ex_trap_taken.not().asUInt())
      .asUInt()
  );
  priv_mode_we.connect(ex_trap_taken.or(ex_is_mret).asUInt().or(ex_is_sret).asUInt());
  priv_mode_next.connect(ex_trap_taken.mux(ex_trap_target_mode, ex_ret_target_mode));
  data_ptw_addr1.connect(ex_data_ptw_addr1_calc);
  data_ptw_addr0.connect(ex_data_ptw_addr0_calc);
  ex_v_rd_lane0_in.connect(
    ex_is_vmv_s_x.mux(
      forwarded_rs1_choice,
      ex_v_all_lane_write.and(ex_v_lane0_active).asUInt().mux(ex_v_lane0_all_next, ex_v_rd_lane0)
    )
  );
  ex_v_rd_lane1_in.connect(
    ex_v_all_lane_write.and(ex_v_lane1_active).asUInt().mux(ex_v_lane1_all_next, ex_v_rd_lane1)
  );
  ex_v_rd_lane2_in.connect(
    ex_v_all_lane_write.and(ex_v_lane2_active).asUInt().mux(ex_v_lane2_all_next, ex_v_rd_lane2)
  );
  ex_v_rd_lane3_in.connect(
    ex_v_all_lane_write.and(ex_v_lane3_active).asUInt().mux(ex_v_lane3_all_next, ex_v_rd_lane3)
  );
  ex_v_rd_we.connect(ex_v_all_lane_write.or(ex_is_vmv_s_x).asUInt().and(ex_trap_taken.not().asUInt()).asUInt());
  const ex_mem_alu_result_in_choice = ex_is_csr_instr.mux(
    ex_csr_read_selected,
    ex_is_fp_int_write.mux(ex_fp_int_result, ex_is_fp_reg_write_op.mux(ex_fp_result, ex_mem_addr))
  );
  const ex_mem_alu_result_in_choice_2 = ex_is_amo.mux(
    ex_amo_addr,
    ex_is_vsetvli.or(ex_is_vmv_x_s).asUInt().mux(ex_v_scalar_result, ex_mem_alu_result_in_choice)
  );
  ex_result.connect(ex_mem_alu_result_in_choice_2);
  const branch_eq = alu_a_choice.eq(ex_mem_rs2_data_in_choice);
  const branch_ult = alu_a_choice.lt(ex_mem_rs2_data_in_choice);
  const branch_cond_taken_choice = ex_funct3
    .eq(m.lit(5, 3))
    .mux(
      branch_slt.not().asUInt(),
      ex_funct3
        .eq(m.lit(6, 3))
        .mux(branch_ult, ex_funct3.eq(m.lit(7, 3)).mux(branch_ult.not().asUInt(), m.lit(0, 1)))
    );
  const branch_cond_taken_choice_2 = ex_funct3
    .eq(m.lit(0, 1))
    .mux(
      branch_eq,
      ex_funct3
        .eq(m.lit(1, 1))
        .mux(branch_eq.not().asUInt(), ex_funct3.eq(m.lit(4, 3)).mux(branch_slt, branch_cond_taken_choice))
    );

  // Branch condition based on funct3 BEQ=0, BNE=1, BLT=4, BGE=5, BLTU=6, BGEU=7
  branch_cond_taken.connect(branch_cond_taken_choice_2);
  branch_target.connect(ex_pc.add(ex_imm));
  const jalr_target_enabled = alu_a_choice.add(ex_imm).and(m.lit(0xfffffffe, 32));
  jalr_target.connect(jalr_target_enabled);
  const jump_target_choice = ex_jalr.mux(jalr_target_enabled.bits(31, 0), ex_pc.add(ex_imm).bits(31, 0));
  jump_target.connect(jump_target_choice);
  const trap_target_enabled = ex_trap_vector.and(m.lit(0xfffffffc, 32));
  trap_target.connect(trap_target_enabled);
  mret_target.connect(ex_ret_vector);
  control_target.connect(
    ex_trap_taken.mux(
      trap_target_enabled,
      ex_is_mret.or(ex_is_sret).asUInt().mux(ex_ret_vector, jump_target_choice)
    )
  );

  // Branch taken = branch instruction AND condition met
  take_branch.connect(
    branch_cond_taken_choice_2.and(ex_branch).or(ex_jump).or(ex_trap_taken).or(ex_is_mret).or(ex_is_sret)
  );
  ex_mem_alu_result_in.connect(ex_mem_alu_result_in_choice_2);
  ex_mem_rs2_data_in.connect(ex_mem_rs2_data_in_choice);
  ex_mem_rd_src_data_in.connect(
    ex_is_fsgnj_d
      .or(ex_is_fminmax_d)
      .asUInt()
      .or(ex_is_d_arith)
      .asUInt()
      .mux(ex_fp_result_hi, forwarded_rd_src_choice)
  );
  ex_mem_rd_addr_in.connect(ex_rd_addr);
  ex_mem_pc_plus4_in.connect(ex_pc_plus4);
  ex_mem_funct3_in.connect(ex_funct3);
  ex_mem_funct7_in.connect(ex_funct7);
  ex_mem_opcode_in.connect(ex_opcode);
  ex_mem_rs2_addr_in.connect(ex_rs2_addr);
  ex_mem_reg_write_in.connect(ex_reg_write_effective);
  ex_mem_mem_read_in.connect(ex_mem_read_effective);
  ex_mem_mem_write_in.connect(ex_mem_write_effective);
  ex_mem_mem_to_reg_in.connect(ex_mem_to_reg);
  ex_mem_jump_in.connect(ex_jump);
  mem_forward_data.connect(
    mem_jump.mux(
      mem_pc_plus4,
      mem_amo_active.and(mem_is_sc).asUInt().mux(mem_sc_result, mem_mem_to_reg.mux(data_rdata, mem_alu_result))
    )
  );
  data_addr.connect(mem_alu_result);
  data_wdata.connect(mem_amo_active.and(mem_is_amo_rmw).asUInt().mux(mem_amo_new_data, mem_rs2_data));
  data_we.connect(mem_amo_active.mux(mem_amo_write, mem_mem_write));
  data_re.connect(mem_amo_active.mux(mem_amo_read, mem_mem_read));
  data_funct3.connect(mem_amo_active.mux(m.lit(2, 3), mem_funct3));
  reservation_set.connect(mem_amo_active.and(mem_is_lr).asUInt());
  reservation_clear.connect(
    mem_amo_active.and(mem_is_sc.or(mem_is_amo_rmw).asUInt()).asUInt().or(mem_mem_write).asUInt()
  );
  reservation_set_addr.connect(mem_alu_result);
  const fp_rd_data_choice = mem_is_fp_load.mux(data_rdata, mem_alu_result);
  fp_rd_data.connect(fp_rd_data_choice);
  const fp_rd_data64_choice = mem_is_fcvt_d_w
    .or(mem_is_fcvt_d_wu)
    .asUInt()
    .mux(
      mem_fcvt_d_w_result64,
      mem_is_ex_d_result64.mux(
        mem_rd_src_data.cat(mem_alu_result),
        m.lit(0xffffffff, 32).cat(fp_rd_data_choice)
      )
    );
  fp_rd_data64.connect(mem_is_fcvt_d_s.mux(mem_fcvt_d_s_result64, fp_rd_data64_choice));
  fp_reg_write.connect(mem_is_fp_load.and(mem_mem_read).asUInt().or(mem_is_fp_reg_write_op).asUInt());
  fp_reg_write64.connect(
    mem_is_fcvt_d_s.or(mem_is_fcvt_d_w).asUInt().or(mem_is_fcvt_d_wu).asUInt().or(mem_is_ex_d_result64).asUInt()
  );
  mem_wb_alu_result_in.connect(mem_amo_active.and(mem_is_sc).asUInt().mux(mem_sc_result, mem_alu_result));
  mem_wb_mem_data_in.connect(data_rdata);
  mem_wb_rd_addr_in.connect(mem_rd_addr);
  mem_wb_pc_plus4_in.connect(mem_pc_plus4);
  mem_wb_reg_write_in.connect(mem_reg_write);
  mem_wb_mem_to_reg_in.connect(mem_amo_active.and(mem_is_sc).asUInt().mux(m.lit(0, 1), mem_mem_to_reg));
  mem_wb_jump_in.connect(mem_jump);
  inst_addr.connect(if_satp_translate.mux(if_paddr, current_pc));
  debug_pc.connect(current_pc);
  debug_inst.connect(id_inst);
});
