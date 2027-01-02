// HDMA from circt-rb-examples, gameboy/hdl/dma/hdma.rb.

import { defineModule } from '@circt/circt';

export const HDMA = defineModule('game_boy_hdma', (m) => {
  const reset = m.input('reset', 1);
  const clk = m.input('clk', 1);
  const ce = m.input('ce', 1);
  m.input('speed', 1);
  const sel_reg = m.input('sel_reg', 1);
  const addr = m.input('addr', 4);
  const wr = m.input('wr', 1);
  const dout = m.output('dout', 8);
  const din = m.input('din', 8);
  const lcd_mode = m.input('lcd_mode', 2);
  const hdma_rd = m.output('hdma_rd', 1);
  const hdma_active = m.output('hdma_active', 1);
  const hdma_source_addr = m.output('hdma_source_addr', 16);
  const hdma_target_addr = m.output('hdma_target_addr', 16);

  // Internal registers
  const source_hi = m.wire('source_hi', 8);
  const source_lo = m.wire('source_lo', 8);
  const dest_hi = m.wire('dest_hi', 8);
  const dest_lo = m.wire('dest_lo', 8);
  const hdma5 = m.wire('hdma5', 8);

  // DMA state
  const dma_active = m.wire('dma_active', 1);
  const hdma_mode = m.wire('hdma_mode', 1);
  const remaining = m.wire('remaining', 7);
  const byte_counter = m.wire('byte_counter', 4);
  const hblank_transfer = m.wire('hblank_transfer', 1);

  // Source and destination addresses
  const source = m.wire('source', 16);
  const dest = m.wire('dest', 16);
  const hblank_transfer_reg_reset = reset.asUInt().asUInt().asAsyncReset();

  // Register writes
  const source_hi_reg = m.dontTouch(
    m.reg('source_hi_reg', 8, {
      clock: clk.asUInt().asClock(),
      reset: hblank_transfer_reg_reset,
      init: m.lit(0, 8),
    })
  );
  const source_lo_reg = m.dontTouch(
    m.reg('source_lo_reg', 8, {
      clock: clk.asUInt().asClock(),
      reset: hblank_transfer_reg_reset,
      init: m.lit(0, 8),
    })
  );
  const dest_hi_reg = m.dontTouch(
    m.reg('dest_hi_reg', 8, {
      clock: clk.asUInt().asClock(),
      reset: hblank_transfer_reg_reset,
      init: m.lit(0, 8),
    })
  );
  const dest_lo_reg = m.dontTouch(
    m.reg('dest_lo_reg', 8, {
      clock: clk.asUInt().asClock(),
      reset: hblank_transfer_reg_reset,
      init: m.lit(0, 8),
    })
  );

  // FF55 write starts or stops DMA
  const hdma5_reg = m.dontTouch(
    m.reg('hdma5_reg', 8, {
      clock: clk.asUInt().asClock(),
      reset: hblank_transfer_reg_reset,
      init: m.lit(0xff, 8),
    })
  );

  // Start DMA on FF55 write
  const dma_active_reg = m.dontTouch(
    m.reg('dma_active_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: hblank_transfer_reg_reset,
      init: m.lit(0, 1),
    })
  );
  const hdma_mode_reg = m.dontTouch(
    m.reg('hdma_mode_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: hblank_transfer_reg_reset,
      init: m.lit(0, 1),
    })
  );
  const remaining_reg = m.dontTouch(
    m.reg('remaining_reg', 7, {
      clock: clk.asUInt().asClock(),
      reset: hblank_transfer_reg_reset,
      init: m.lit(0, 7),
    })
  );

  // DMA progress
  const byte_counter_reg = m.dontTouch(
    m.reg('byte_counter_reg', 4, {
      clock: clk.asUInt().asClock(),
      reset: hblank_transfer_reg_reset,
      init: m.lit(0, 4),
    })
  );
  const hblank_transfer_reg = m.dontTouch(
    m.reg('hblank_transfer_reg', 1, {
      clock: clk.asUInt().asClock(),
      reset: hblank_transfer_reg_reset,
      init: m.lit(0, 1),
    })
  );

  source_hi_reg.connect(
    ce
      .and(sel_reg)
      .and(wr)
      .and(addr.eq(m.lit(1, 4)))
      .mux(din, source_hi)
  );
  source_lo_reg.connect(
    ce
      .and(sel_reg)
      .and(wr)
      .and(addr.eq(m.lit(2, 4)))
      .mux(din, source_lo)
  );
  dest_hi_reg.connect(
    ce
      .and(sel_reg)
      .and(wr)
      .and(addr.eq(m.lit(3, 4)))
      .mux(din, dest_hi)
  );
  dest_lo_reg.connect(
    ce
      .and(sel_reg)
      .and(wr)
      .and(addr.eq(m.lit(4, 4)))
      .mux(din, dest_lo)
  );
  hdma5_reg.connect(
    ce
      .and(sel_reg)
      .and(wr)
      .and(addr.eq(m.lit(5, 4)))
      .mux(din, hdma5)
  );
  const dma_active_reg_choice = ce
    .and(sel_reg)
    .and(wr)
    .and(addr.eq(m.lit(5, 4)))
    .and(dma_active.not())
    .mux(
      m.lit(1, 1),
      remaining
        .eq(m.lit(0, 7))
        .and(byte_counter.eq(m.lit(0xf, 4)))
        .asUInt()
        .mux(m.lit(0, 1), dma_active)
    );
  dma_active_reg.connect(dma_active_reg_choice);
  hdma_mode_reg.connect(
    ce
      .and(sel_reg)
      .and(wr)
      .and(addr.eq(m.lit(5, 4)))
      .and(dma_active.not())
      .mux(din.bits(7), hdma_mode)
  );
  remaining_reg.connect(
    ce
      .and(sel_reg)
      .and(wr)
      .and(addr.eq(m.lit(5, 4)))
      .and(dma_active.not())
      .mux(din.bits(6, 0), remaining)
  );
  const dma_active_reg_choice_2 = ce
    .and(sel_reg)
    .and(wr)
    .and(addr.eq(m.lit(5, 4)))
    .and(dma_active)
    .and(hdma_mode)
    .and(din.bits(7).not().asUInt())
    .mux(m.lit(0, 1), dma_active);

  // Cancel HDMA by writing 0 to bit 7 while active
  dma_active_reg.connect(dma_active_reg_choice_2);
  byte_counter_reg.connect(ce.and(hdma_active).mux(byte_counter.add(m.lit(1, 4)), byte_counter.pad(5)));

  // Block complete
  remaining_reg.connect(
    ce
      .and(hdma_active)
      .and(byte_counter.eq(m.lit(0xf, 4)))
      .mux(remaining.subWrap(m.lit(1, 7)), remaining)
  );
  byte_counter_reg.connect(
    ce
      .and(hdma_active)
      .and(byte_counter.eq(m.lit(0xf, 4)))
      .mux(m.lit(0, 4), byte_counter)
  );
  const source_part = source_hi.cat(source_lo.bits(7, 4)).cat(m.lit(0, 4));

  // Assemble addresses
  source.connect(source_part);
  const dest_part = m.lit(1, 1).cat(dest_hi.bits(4, 0)).cat(dest_lo.bits(7, 4)).cat(m.lit(0, 4));
  dest.connect(dest_part);

  // Current addresses (source + transferred bytes, dest in VRAM)
  hdma_source_addr.connect(source_part.add(remaining.cat(byte_counter)));
  hdma_target_addr.connect(dest_part.pad(16).add(remaining.cat(byte_counter)));
  const hdma_rd_enabled = dma_active.and(hdma_mode.not().or(lcd_mode.eq(m.lit(0, 2))));

  // Active when DMA in progress and (GDMA or in H-Blank)
  hdma_active.connect(hdma_rd_enabled);
  hdma_rd.connect(hdma_rd_enabled);
  const dout_choice = addr
    .eq(m.lit(3, 2))
    .mux(
      dest_hi,
      addr
        .eq(m.lit(4, 3))
        .mux(dest_lo, addr.eq(m.lit(5, 3)).mux(dma_active.not().cat(remaining), m.lit(0xff, 8)))
    );

  // CPU read data
  dout.connect(addr.eq(m.lit(1, 1)).mux(source_hi, addr.eq(m.lit(2, 2)).mux(source_lo, dout_choice)));
  source_hi.connect(source_hi_reg);
  source_lo.connect(source_lo_reg);
  dest_hi.connect(dest_hi_reg);
  dest_lo.connect(dest_lo_reg);
  hdma5.connect(hdma5_reg);
  dma_active.connect(dma_active_reg);
  hdma_mode.connect(hdma_mode_reg);
  remaining.connect(remaining_reg);
  byte_counter.connect(byte_counter_reg);
  hblank_transfer.connect(hblank_transfer_reg);
  hblank_transfer_reg.connect(hblank_transfer_reg);
});
