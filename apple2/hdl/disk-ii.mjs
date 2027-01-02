// DiskII from circt-rb-examples, apple2/hdl/disk_ii.rb.

import { defineModule } from '@circt/circt';
import { DiskIIROM } from './disk-iirom.mjs';

export const DiskII = defineModule('apple2_disk_ii', (m) => {
  const clk_14m = m.input('clk_14m', 1);
  const clk_2m = m.input('clk_2m', 1);
  const pre_phase_zero = m.input('pre_phase_zero', 1);
  const io_select = m.input('io_select', 1);
  const device_select = m.input('device_select', 1);
  const reset = m.input('reset', 1);
  const a = m.input('a', 16);
  m.input('d_in', 8);
  const d_out = m.output('d_out', 8);
  const track = m.output('track', 6);
  const track_addr = m.output('track_addr', 14);
  const d1_active = m.output('d1_active', 1);
  const d2_active = m.output('d2_active', 1);
  const ram_write_addr = m.input('ram_write_addr', 14);
  const ram_di = m.input('ram_di', 8);
  const ram_we = m.input('ram_we', 1);

  const rom_addr = m.wire('rom_addr', 8);
  const rom_dout = m.wire('rom_dout', 8);

  // Internal registers (declared as wires for sequential block)
  const motor_phase = m.wire('motor_phase', 4);
  const drive_on = m.wire('drive_on', 1);
  const drive2_select = m.wire('drive2_select', 1);
  const q6 = m.wire('q6', 1);
  const q7 = m.wire('q7', 1);
  const phase = m.wire('phase', 8);
  const prev_clk_2m = m.wire('prev_clk_2m', 1);
  const prev_pre_phase_zero = m.wire('prev_pre_phase_zero', 1);
  const prev_device_select = m.wire('prev_device_select', 1);
  const prev_a = m.wire('prev_a', 16);
  const track_byte_addr = m.wire('track_byte_addr', 15);
  const byte_delay = m.wire('byte_delay', 6);

  // Track RAM operations (separate clock domain)
  const track_mem_write_addr = m.wire('track_mem_write_addr', 21);
  const track_mem_addr = m.wire('track_mem_addr', 21);
  const ram_data = m.wire('ram_data', 8);

  const track_memory = m.memory('track_memory', 8, { depth: 232960 });

  // Disk II ROM sub-component
  const rom = m.instance('rom', DiskIIROM);
  const phase_reset = reset.asUInt().asUInt().asAsyncReset();

  const prev_clk_2m_reg = m.dontTouch(
    m.reg('prev_clk_2m_reg', 1, { clock: clk_14m.asUInt().asClock(), reset: phase_reset, init: m.lit(0, 1) })
  );
  const prev_pre_phase_zero_reg = m.dontTouch(
    m.reg('prev_pre_phase_zero_reg', 1, {
      clock: clk_14m.asUInt().asClock(),
      reset: phase_reset,
      init: m.lit(0, 1),
    })
  );
  const prev_device_select_reg = m.dontTouch(
    m.reg('prev_device_select_reg', 1, {
      clock: clk_14m.asUInt().asClock(),
      reset: phase_reset,
      init: m.lit(0, 1),
    })
  );
  const prev_a_reg = m.dontTouch(
    m.reg('prev_a_reg', 16, { clock: clk_14m.asUInt().asClock(), reset: phase_reset, init: m.lit(0, 16) })
  );
  const motor_phase_reg = m.dontTouch(
    m.reg('motor_phase_reg', 4, { clock: clk_14m.asUInt().asClock(), reset: phase_reset, init: m.lit(0, 4) })
  );
  const drive_on_reg = m.dontTouch(
    m.reg('drive_on_reg', 1, { clock: clk_14m.asUInt().asClock(), reset: phase_reset, init: m.lit(0, 1) })
  );
  const drive2_select_reg = m.dontTouch(
    m.reg('drive2_select_reg', 1, { clock: clk_14m.asUInt().asClock(), reset: phase_reset, init: m.lit(0, 1) })
  );
  const q6_reg = m.dontTouch(
    m.reg('q6_reg', 1, { clock: clk_14m.asUInt().asClock(), reset: phase_reset, init: m.lit(0, 1) })
  );
  const q7_reg = m.dontTouch(
    m.reg('q7_reg', 1, { clock: clk_14m.asUInt().asClock(), reset: phase_reset, init: m.lit(0, 1) })
  );
  const track_byte_addr_reg = m.dontTouch(
    m.reg('track_byte_addr_reg', 15, {
      clock: clk_14m.asUInt().asClock(),
      reset: phase_reset,
      init: m.lit(0, 15),
    })
  );
  const byte_delay_reg = m.dontTouch(
    m.reg('byte_delay_reg', 6, { clock: clk_14m.asUInt().asClock(), reset: phase_reset, init: m.lit(0, 6) })
  );
  const phase_reg = m.dontTouch(
    m.reg('phase_reg', 8, { clock: clk_14m.asUInt().asClock(), reset: phase_reset, init: m.lit(0x46, 8) })
  );
  const value_lt = track_mem_write_addr.lt(m.lit(0x38e00, 21));
  track_memory.write(value_lt.mux(track_mem_write_addr, m.lit(0, 1)).bits(17, 0), ram_di, {
    clock: clk_14m.asUInt().asClock(),
    enable: ram_we.bits(0).and(value_lt),
  });
  const ram_data_lt = track_mem_addr.lt(m.lit(0x38e00, 21));
  const track_memory_read = track_memory.read(ram_data_lt.mux(track_mem_addr, m.lit(0, 1)).bits(17, 0), {
    clock: clk_14m.asUInt().asClock(),
  });

  // Connect ROM
  rom.field('clk').connect(clk_14m);
  rom.field('addr').connect(rom_addr);
  rom_dout.connect(rom.field('dout'));
  prev_clk_2m_reg.connect(clk_2m);
  prev_pre_phase_zero_reg.connect(pre_phase_zero);
  prev_device_select_reg.connect(device_select);
  prev_a_reg.connect(a);
  const io_access = prev_clk_2m.not().and(clk_2m).and(prev_pre_phase_zero).and(prev_device_select);
  const motor_phase_reg_choice = io_access
    .and(prev_a.bits(3).not().asUInt())
    .mux(
      motor_phase
        .and(m.lit(1, 4).shlWrap(prev_a.bits(2, 1)).not())
        .or(prev_a.bits(0).mux(m.lit(1, 4), m.lit(0, 4)).shlWrap(prev_a.bits(2, 1))),
      motor_phase
    );
  motor_phase_reg.connect(motor_phase_reg_choice);
  drive_on_reg.connect(
    io_access
      .and(prev_a.bits(3))
      .and(prev_a.bits(2, 1).eq(m.lit(0, 2)))
      .mux(prev_a.bits(0), drive_on)
  );
  drive2_select_reg.connect(
    io_access
      .and(prev_a.bits(3))
      .and(prev_a.bits(2, 1).eq(m.lit(1, 2)))
      .mux(prev_a.bits(0), drive2_select)
  );
  q6_reg.connect(
    io_access
      .and(prev_a.bits(3))
      .and(prev_a.bits(2, 1).eq(m.lit(2, 2)))
      .mux(prev_a.bits(0), q6)
  );
  q7_reg.connect(
    io_access
      .and(prev_a.bits(3))
      .and(prev_a.bits(2, 1).eq(m.lit(3, 2)))
      .mux(prev_a.bits(0), q7)
  );
  const advance = prev_clk_2m
    .not()
    .and(clk_2m)
    .and(
      prev_device_select
        .and(prev_a.bits(3, 0).eq(m.lit(0xc, 4)))
        .and(prev_pre_phase_zero)
        .or(byte_delay.subWrap(m.lit(1, 6)).eq(m.lit(0, 6)))
    );
  track_byte_addr_reg.connect(
    advance.mux(
      track_byte_addr.eq(m.lit(0x33fe, 15)).mux(m.lit(0, 15), track_byte_addr.add(m.lit(1, 15)).bits(14, 0)),
      track_byte_addr
    )
  );
  byte_delay_reg.connect(
    advance.mux(
      m.lit(0, 6),
      prev_clk_2m
        .not()
        .and(clk_2m)
        .mux(byte_delay.subWrap(m.lit(1, 6)), byte_delay)
    )
  );
  const phase_reg_choice = phase
    .bits(2, 1)
    .eq(m.lit(1, 2))
    .mux(
      motor_phase.bits(2, 0).cat(motor_phase.bits(3).asUInt()),
      phase
        .bits(2, 1)
        .eq(m.lit(3, 2))
        .mux(motor_phase.bits(0).asUInt().cat(motor_phase.bits(3, 1)), motor_phase)
    );
  const phase_reg_choice_2 = phase
    .bits(2, 1)
    .eq(m.lit(0, 2))
    .mux(motor_phase.bits(1, 0).cat(motor_phase.bits(3, 2)), phase_reg_choice);
  const phase_m3 = phase.lt(m.lit(3, 8)).mux(m.lit(0, 8), phase.subWrap(m.lit(3, 8)));
  const phase_m1 = phase.eq(m.lit(0, 8)).mux(m.lit(0, 8), phase.subWrap(m.lit(1, 8)));
  const phase_m2 = phase.lt(m.lit(2, 8)).mux(m.lit(0, 8), phase.subWrap(m.lit(2, 8)));
  const phase_p1 = phase.eq(m.lit(0x8b, 8)).mux(m.lit(0x8b, 8), phase.add(m.lit(1, 8)).bits(7, 0));
  const phase_reg_choice_3 = phase_reg_choice_2
    .eq(m.lit(8, 4))
    .mux(
      phase.geq(m.lit(0x89, 8)).mux(m.lit(0x8b, 8), phase.add(m.lit(3, 8)).bits(7, 0)),
      phase_reg_choice_2
        .eq(m.lit(0xa, 4))
        .mux(phase_p1, phase_reg_choice_2.eq(m.lit(0xb, 4)).mux(phase_m3, phase))
    );
  const phase_reg_choice_4 = phase_reg_choice_2
    .eq(m.lit(4, 4))
    .mux(
      phase_p1,
      phase_reg_choice_2
        .eq(m.lit(5, 4))
        .mux(phase_m1, phase_reg_choice_2.eq(m.lit(7, 4)).mux(phase_m1, phase_reg_choice_3))
    );
  const phase_reg_choice_5 = phase_reg_choice_2
    .eq(m.lit(1, 4))
    .mux(
      phase_m3,
      phase_reg_choice_2
        .eq(m.lit(2, 4))
        .mux(phase_m1, phase_reg_choice_2.eq(m.lit(3, 4)).mux(phase_m2, phase_reg_choice_4))
    );
  const phase_p2 = phase.geq(m.lit(0x8a, 8)).mux(m.lit(0x8b, 8), phase.add(m.lit(2, 8)).bits(7, 0));
  const phase_reg_choice_6 = phase_reg_choice_2
    .eq(m.lit(9, 4))
    .mux(
      phase_p1,
      phase_reg_choice_2
        .eq(m.lit(0xa, 4))
        .mux(phase_p2, phase_reg_choice_2.eq(m.lit(0xb, 4)).mux(phase_m2, phase))
    );
  const phase_reg_choice_7 = phase_reg_choice_2
    .eq(m.lit(3, 4))
    .mux(
      phase_m1,
      phase_reg_choice_2
        .eq(m.lit(4, 4))
        .mux(phase_p2, phase_reg_choice_2.eq(m.lit(6, 4)).mux(phase_p1, phase_reg_choice_6))
    );
  phase_reg.connect(
    phase.bits(0).mux(phase_reg_choice_5, phase_reg_choice_2.eq(m.lit(1, 4)).mux(phase_m2, phase_reg_choice_7))
  );

  // Drive active signals
  d1_active.connect(drive_on.and(drive2_select.not()));
  d2_active.connect(drive_on.and(drive2_select));

  // Current track number output
  track.connect(phase.bits(7, 2));

  // Track address output (byte position within current track)
  track_addr.connect(track_byte_addr.bits(14, 1));

  // ROM address from low byte of address bus
  rom_addr.connect(a.bits(7, 0));
  const track_base = phase
    .bits(7, 2)
    .cat(m.lit(0, 12))
    .add(m.lit(0, 1).cat(phase.bits(7, 2)).cat(m.lit(0, 11)))
    .add(m.lit(0, 3).cat(phase.bits(7, 2)).cat(m.lit(0, 9)));

  // Write address for external track loader (writes to current track)
  track_mem_write_addr.connect(track_base.add(ram_write_addr));

  // Read from track memory with computed address (track_base + (track_byte_addr >> 1))
  track_mem_addr.connect(track_base.add(track_byte_addr.bits(14, 1)));
  const d_out_choice = io_select.mux(
    rom_dout,
    device_select
      .and(a.bits(3, 0).eq(m.lit(0xc, 4)))
      .and(track_byte_addr.bits(0).not().asUInt())
      .mux(ram_data, m.lit(0, 8))
  );

  // Data output mux - ROM data when accessing $C6xx (io_select) - Track data when reading disk and data-valid bit is 0 - Otherwise 0
  d_out.connect(d_out_choice);
  prev_clk_2m.connect(prev_clk_2m_reg);
  prev_pre_phase_zero.connect(prev_pre_phase_zero_reg);
  prev_device_select.connect(prev_device_select_reg);
  prev_a.connect(prev_a_reg);
  motor_phase.connect(motor_phase_reg);
  drive_on.connect(drive_on_reg);
  drive2_select.connect(drive2_select_reg);
  q6.connect(q6_reg);
  q7.connect(q7_reg);
  track_byte_addr.connect(track_byte_addr_reg);
  byte_delay.connect(byte_delay_reg);
  phase.connect(phase_reg);
  ram_data.connect(ram_data_lt.mux(track_memory_read, m.lit(0, 1)));
});
