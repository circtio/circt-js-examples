// VectorCSRFile from circt-rb-examples, riscv/hdl/vector_csr_file.rb.

import { defineModule } from '@circt/circt';

export const VectorCSRFile = defineModule('riscv_vector_csr_file', (m) => {
  const clk = m.input('clk', 1);
  const rst = m.input('rst', 1);
  const vl_write_data = m.input('vl_write_data', 32);
  const vl_write_we = m.input('vl_write_we', 1);
  const vtype_write_data = m.input('vtype_write_data', 32);
  const vtype_write_we = m.input('vtype_write_we', 1);
  const vl = m.output('vl', 32);
  const vtype = m.output('vtype', 32);
  const vtype_reset = rst.asUInt().asUInt().asAsyncReset();

  const vl_reg = m.dontTouch(
    m.reg('vl_reg', 32, { clock: clk.asUInt().asClock(), reset: vtype_reset, init: m.lit(0, 32) })
  );
  const vtype_reg = m.dontTouch(
    m.reg('vtype_reg', 32, { clock: clk.asUInt().asClock(), reset: vtype_reset, init: m.lit(0, 32) })
  );

  vl_reg.connect(vl_write_we.mux(vl_write_data, vl));
  vtype_reg.connect(vtype_write_we.mux(vtype_write_data, vtype));
  vl.connect(vl_reg);
  vtype.connect(vtype_reg);
});
