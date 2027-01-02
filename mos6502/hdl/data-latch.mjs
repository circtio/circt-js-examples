// DataLatch from circt-rb-examples, mos6502/hdl/registers/data_latch.rb.

import { defineModule } from '@circt/circt';

export const DataLatch = defineModule('mos6502_data_latch', (m) => {
  const clk = m.input('clk', 1);
  const rst = m.input('rst', 1);
  const load = m.input('load', 1);
  const data_in = m.input('data_in', 8);
  const data = m.output('data', 8);

  const data_reg = m.dontTouch(
    m.reg('data_reg', 8, {
      clock: clk.asUInt().asClock(),
      reset: rst.asUInt().asUInt().asAsyncReset(),
      init: m.lit(0, 8),
    })
  );

  data_reg.connect(load.mux(data_in, data));
  data.connect(data_reg);
});
