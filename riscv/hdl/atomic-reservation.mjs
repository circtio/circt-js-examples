// AtomicReservation from circt-rb-examples, riscv/hdl/atomic_reservation.rb.

import { defineModule } from '@circt/circt';

export const AtomicReservation = defineModule('riscv_atomic_reservation', (m) => {
  const clk = m.input('clk', 1);
  const rst = m.input('rst', 1);
  const set_signal = m.input('set', 1);
  const clear = m.input('clear', 1);
  const set_addr = m.input('set_addr', 32);
  const valid = m.output('valid', 1);
  const addr = m.output('addr', 32);
  const addr_reset = rst.asUInt().asUInt().asAsyncReset();

  const valid_reg = m.dontTouch(
    m.reg('valid_reg', 1, { clock: clk.asUInt().asClock(), reset: addr_reset, init: m.lit(0, 1) })
  );
  const addr_reg = m.dontTouch(
    m.reg('addr_reg', 32, { clock: clk.asUInt().asClock(), reset: addr_reset, init: m.lit(0, 32) })
  );

  valid_reg.connect(clear.mux(m.lit(0, 1), set_signal.mux(m.lit(1, 1), valid)));
  addr_reg.connect(set_signal.mux(set_addr, addr));
  valid.connect(valid_reg);
  addr.connect(addr_reg);
});
