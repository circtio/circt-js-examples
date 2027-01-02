// AddressLatch from circt-rb-examples, mos6502/hdl/registers/address_latch.rb.

import { defineModule } from '@circt/circt';

export const AddressLatch = defineModule('mos6502_address_latch', (m) => {
  const clk = m.input('clk', 1);
  const rst = m.input('rst', 1);
  const load_lo = m.input('load_lo', 1);
  const load_hi = m.input('load_hi', 1);
  const load_full = m.input('load_full', 1);
  const data_in = m.input('data_in', 8);
  const addr_in = m.input('addr_in', 16);
  const addr_lo = m.output('addr_lo', 8);
  const addr_hi = m.output('addr_hi', 8);
  const addr = m.output('addr', 16);
  const addr_hi_reset = rst.asUInt().asUInt().asAsyncReset();

  const addr_lo_reg = m.dontTouch(
    m.reg('addr_lo_reg', 8, { clock: clk.asUInt().asClock(), reset: addr_hi_reset, init: m.lit(0, 8) })
  );
  const addr_hi_reg = m.dontTouch(
    m.reg('addr_hi_reg', 8, { clock: clk.asUInt().asClock(), reset: addr_hi_reset, init: m.lit(0, 8) })
  );

  addr_lo_reg.connect(load_full.mux(addr_in.bits(7, 0), load_lo.mux(data_in, addr_lo)));
  addr_hi_reg.connect(load_full.mux(addr_in.bits(15, 8), load_hi.mux(data_in, addr_hi)));
  addr.connect(addr_hi.cat(addr_lo));
  addr_lo.connect(addr_lo_reg);
  addr_hi.connect(addr_hi_reg);
});
