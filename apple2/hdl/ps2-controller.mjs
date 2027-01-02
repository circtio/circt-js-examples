// PS2Controller from circt-rb-examples, apple2/hdl/keyboard.rb.

import { defineModule } from '@circt/circt';

export const PS2Controller = defineModule('apple2_ps2_controller', (m) => {
  const clk = m.input('clk', 1);
  const reset = m.input('reset', 1);
  const ps2_clk = m.input('ps2_clk', 1);
  const ps2_data = m.input('ps2_data', 1);
  const scan_code = m.output('scan_code', 8);
  const scan_dav = m.output('scan_dav', 1);

  // Internal registers
  const ps2_clk_sync = m.wire('ps2_clk_sync', 2);
  const ps2_data_sync = m.wire('ps2_data_sync', 1);
  const bit_count = m.wire('bit_count', 4);
  const shift_reg = m.wire('shift_reg', 11);
  const scan_code_reg = m.wire('scan_code_reg', 8);
  const scan_dav_reg = m.wire('scan_dav_reg', 1);
  const scan_dav_reg_reset = reset.asUInt().asUInt().asAsyncReset();

  // Synchronize PS/2 signals to system clock
  const ps2_clk_sync_reg = m.dontTouch(
    m.reg('ps2_clk_sync_reg', 2, {
      clock: clk.asUInt().asClock(),
      reset: scan_dav_reg_reset,
      init: m.lit(3, 2),
    })
  );
  const ps2_data_sync_reg = m.dontTouch(
    m.reg('ps2_data_sync_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: scan_dav_reg_reset,
      init: m.lit(1, 1),
    })
  );
  const shift_reg_reg = m.dontTouch(
    m.reg('shift_reg_reg', 11, { clock: clk.asUInt().asClock(), reset: scan_dav_reg_reset, init: m.lit(0, 11) })
  );
  const bit_count_reg = m.dontTouch(
    m.reg('bit_count_reg', 4, { clock: clk.asUInt().asClock(), reset: scan_dav_reg_reset, init: m.lit(0, 4) })
  );
  const scan_code_reg_reg = m.dontTouch(
    m.reg('scan_code_reg_reg', 8, {
      clock: clk.asUInt().asClock(),
      reset: scan_dav_reg_reset,
      init: m.lit(0, 8),
    })
  );

  // scan_dav stays high until next falling edge starts a new reception
  const scan_dav_reg_reg = m.dontTouch(
    m.reg('scan_dav_reg_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: scan_dav_reg_reset,
      init: m.lit(0, 1),
    })
  );

  ps2_clk_sync_reg.connect(ps2_clk_sync.bits(0).asUInt().cat(ps2_clk));
  ps2_data_sync_reg.connect(ps2_data);
  const falling_edge = ps2_clk_sync.bits(1).and(ps2_clk_sync.bits(0).not().asUInt()).asUInt();
  const shift_reg_next = falling_edge.mux(ps2_data_sync.cat(shift_reg.bits(10, 1)), shift_reg);
  shift_reg_reg.connect(shift_reg_next);
  bit_count_reg.connect(
    falling_edge.mux(
      bit_count.eq(m.lit(0xa, 4)).mux(m.lit(0, 4), bit_count.add(m.lit(1, 4)).bits(3, 0)),
      bit_count
    )
  );
  const complete = falling_edge.and(bit_count.eq(m.lit(0xa, 4))).asUInt();
  scan_code_reg_reg.connect(complete.mux(shift_reg_next.bits(8, 1), scan_code_reg));
  scan_dav_reg_reg.connect(complete.mux(m.lit(1, 1), falling_edge.mux(m.lit(0, 1), scan_dav_reg)));
  scan_code.connect(scan_code_reg);
  scan_dav.connect(scan_dav_reg);
  ps2_clk_sync.connect(ps2_clk_sync_reg);
  ps2_data_sync.connect(ps2_data_sync_reg);
  shift_reg.connect(shift_reg_reg);
  bit_count.connect(bit_count_reg);
  scan_code_reg.connect(scan_code_reg_reg);
  scan_dav_reg.connect(scan_dav_reg_reg);
});
