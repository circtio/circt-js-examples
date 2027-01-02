// Registers from circt-rb-examples, mos6502/hdl/registers/registers.rb.

import { defineModule } from '@circt/circt';

export const Registers = defineModule('mos6502_registers', (m) => {
  const clk = m.input('clk', 1);
  const rst = m.input('rst', 1);
  const data_in = m.input('data_in', 8);
  const load_a = m.input('load_a', 1);
  const load_x = m.input('load_x', 1);
  const load_y = m.input('load_y', 1);
  const a = m.output('a', 8);
  const x = m.output('x', 8);
  const y = m.output('y', 8);
  const y_reset = rst.asUInt().asUInt().asAsyncReset();

  const a_reg = m.dontTouch(
    m.reg('a_reg', 8, { clock: clk.asUInt().asClock(), reset: y_reset, init: m.lit(0, 8) })
  );
  const x_reg = m.dontTouch(
    m.reg('x_reg', 8, { clock: clk.asUInt().asClock(), reset: y_reset, init: m.lit(0, 8) })
  );
  const y_reg = m.dontTouch(
    m.reg('y_reg', 8, { clock: clk.asUInt().asClock(), reset: y_reset, init: m.lit(0, 8) })
  );

  a_reg.connect(load_a.mux(data_in, a));
  x_reg.connect(load_x.mux(data_in, x));
  y_reg.connect(load_y.mux(data_in, y));
  a.connect(a_reg);
  x.connect(x_reg);
  y.connect(y_reg);
});
