// CSRFile from circt-rb-examples, riscv/hdl/csr_file.rb.

import { defineModule } from '@circt/circt';

export const CSRFile = defineModule('riscv_csr_file', (m) => {
  const clk = m.input('clk', 1);
  const rst = m.input('rst', 1);
  const read_addr = m.input('read_addr', 12);
  const read_data = m.output('read_data', 32);
  const read_addr2 = m.input('read_addr2', 12);
  const read_data2 = m.output('read_data2', 32);
  const read_addr3 = m.input('read_addr3', 12);
  const read_data3 = m.output('read_data3', 32);
  const read_addr4 = m.input('read_addr4', 12);
  const read_data4 = m.output('read_data4', 32);
  const read_addr5 = m.input('read_addr5', 12);
  const read_data5 = m.output('read_data5', 32);
  const read_addr6 = m.input('read_addr6', 12);
  const read_data6 = m.output('read_data6', 32);
  const read_addr7 = m.input('read_addr7', 12);
  const read_data7 = m.output('read_data7', 32);
  const read_addr8 = m.input('read_addr8', 12);
  const read_data8 = m.output('read_data8', 32);
  const read_addr9 = m.input('read_addr9', 12);
  const read_data9 = m.output('read_data9', 32);
  const read_addr10 = m.input('read_addr10', 12);
  const read_data10 = m.output('read_data10', 32);
  const read_addr11 = m.input('read_addr11', 12);
  const read_data11 = m.output('read_data11', 32);
  const read_addr12 = m.input('read_addr12', 12);
  const read_data12 = m.output('read_data12', 32);
  const read_addr13 = m.input('read_addr13', 12);
  const read_data13 = m.output('read_data13', 32);
  const write_addr = m.input('write_addr', 12);
  const write_data = m.input('write_data', 32);
  const write_we = m.input('write_we', 1);
  const write_addr2 = m.input('write_addr2', 12);
  const write_data2 = m.input('write_data2', 32);
  const write_we2 = m.input('write_we2', 1);
  const write_addr3 = m.input('write_addr3', 12);
  const write_data3 = m.input('write_data3', 32);
  const write_we3 = m.input('write_we3', 1);
  const write_addr4 = m.input('write_addr4', 12);
  const write_data4 = m.input('write_data4', 32);
  const write_we4 = m.input('write_we4', 1);

  const csr_write_en1 = m.wire('csr_write_en1', 1);
  const csr_write_en2 = m.wire('csr_write_en2', 1);
  const csr_write_en3 = m.wire('csr_write_en3', 1);
  const csr_write_en4 = m.wire('csr_write_en4', 1);
  const counter_write_en_cycle = m.wire('counter_write_en_cycle', 1);
  const counter_write_en_cycleh = m.wire('counter_write_en_cycleh', 1);
  const counter_write_en_time = m.wire('counter_write_en_time', 1);
  const counter_write_en_timeh = m.wire('counter_write_en_timeh', 1);
  const counter_write_addr_cycle = m.wire('counter_write_addr_cycle', 12);
  const counter_write_addr_cycleh = m.wire('counter_write_addr_cycleh', 12);
  const counter_write_addr_time = m.wire('counter_write_addr_time', 12);
  const counter_write_addr_timeh = m.wire('counter_write_addr_timeh', 12);
  const counter_write_data_cycle = m.wire('counter_write_data_cycle', 32);
  const counter_write_data_cycleh = m.wire('counter_write_data_cycleh', 32);
  const counter_write_data_time = m.wire('counter_write_data_time', 32);
  const counter_write_data_timeh = m.wire('counter_write_data_timeh', 32);

  const csrs = m.memory('csrs', 32, { depth: 4096 });
  const csrs_read = csrs.read(m.lit(0xc00, 12), { clock: clk.asUInt().asClock() });

  const cycle_low = m.node('cycle_low', csrs_read);
  const csrs_read_2 = csrs.read(m.lit(0xc80, 12), { clock: clk.asUInt().asClock() });

  const cycle_high = m.node('cycle_high', csrs_read_2);
  const cycle_low_next = m.node('cycle_low_next', cycle_low.add(m.lit(1, 32)).bits(31, 0));
  const cycle_carry = m.node('cycle_carry', cycle_low_next.lt(cycle_low));
  const cycle_high_next = m.node(
    'cycle_high_next',
    cycle_high.add(cycle_carry.mux(m.lit(1, 32), m.lit(0, 32))).bits(31, 0)
  );
  const csrs_read_3 = csrs.read(m.lit(0xc01, 12), { clock: clk.asUInt().asClock() });

  const time_low = m.node('time_low', csrs_read_3);
  const csrs_read_4 = csrs.read(m.lit(0xc81, 12), { clock: clk.asUInt().asClock() });

  const time_high = m.node('time_high', csrs_read_4);
  const time_low_next = m.node('time_low_next', time_low.add(m.lit(1, 32)).bits(31, 0));
  const time_carry = m.node('time_carry', time_low_next.lt(time_low));
  const time_high_next = m.node(
    'time_high_next',
    time_high.add(time_carry.mux(m.lit(1, 32), m.lit(0, 32))).bits(31, 0)
  );
  const writable1_enabled = write_addr
    .neq(m.lit(0x301, 12))
    .and(write_addr.neq(m.lit(0xf11, 12)))
    .asUInt()
    .and(write_addr.neq(m.lit(0xf12, 12)))
    .asUInt()
    .and(write_addr.neq(m.lit(0xf13, 12)));
  const writable1_enabled_2 = writable1_enabled
    .asUInt()
    .and(write_addr.neq(m.lit(0xf14, 12)))
    .asUInt()
    .and(write_addr.neq(m.lit(0xc00, 12)))
    .asUInt()
    .and(write_addr.neq(m.lit(0xc01, 12)));
  const writable1 = m.node(
    'writable1',
    writable1_enabled_2
      .asUInt()
      .and(write_addr.neq(m.lit(0xc80, 12)))
      .asUInt()
      .and(write_addr.neq(m.lit(0xc81, 12)))
      .asUInt()
  );
  const writable2_enabled = write_addr2
    .neq(m.lit(0x301, 12))
    .and(write_addr2.neq(m.lit(0xf11, 12)))
    .asUInt()
    .and(write_addr2.neq(m.lit(0xf12, 12)))
    .asUInt()
    .and(write_addr2.neq(m.lit(0xf13, 12)));
  const writable2_enabled_2 = writable2_enabled
    .asUInt()
    .and(write_addr2.neq(m.lit(0xf14, 12)))
    .asUInt()
    .and(write_addr2.neq(m.lit(0xc00, 12)))
    .asUInt()
    .and(write_addr2.neq(m.lit(0xc01, 12)));
  const writable2 = m.node(
    'writable2',
    writable2_enabled_2
      .asUInt()
      .and(write_addr2.neq(m.lit(0xc80, 12)))
      .asUInt()
      .and(write_addr2.neq(m.lit(0xc81, 12)))
      .asUInt()
  );
  const writable3_enabled = write_addr3
    .neq(m.lit(0x301, 12))
    .and(write_addr3.neq(m.lit(0xf11, 12)))
    .asUInt()
    .and(write_addr3.neq(m.lit(0xf12, 12)))
    .asUInt()
    .and(write_addr3.neq(m.lit(0xf13, 12)));
  const writable3_enabled_2 = writable3_enabled
    .asUInt()
    .and(write_addr3.neq(m.lit(0xf14, 12)))
    .asUInt()
    .and(write_addr3.neq(m.lit(0xc00, 12)))
    .asUInt()
    .and(write_addr3.neq(m.lit(0xc01, 12)));
  const writable3 = m.node(
    'writable3',
    writable3_enabled_2
      .asUInt()
      .and(write_addr3.neq(m.lit(0xc80, 12)))
      .asUInt()
      .and(write_addr3.neq(m.lit(0xc81, 12)))
      .asUInt()
  );
  const writable4_enabled = write_addr4
    .neq(m.lit(0x301, 12))
    .and(write_addr4.neq(m.lit(0xf11, 12)))
    .asUInt()
    .and(write_addr4.neq(m.lit(0xf12, 12)))
    .asUInt()
    .and(write_addr4.neq(m.lit(0xf13, 12)));
  const writable4_enabled_2 = writable4_enabled
    .asUInt()
    .and(write_addr4.neq(m.lit(0xf14, 12)))
    .asUInt()
    .and(write_addr4.neq(m.lit(0xc00, 12)))
    .asUInt()
    .and(write_addr4.neq(m.lit(0xc01, 12)));
  const writable4 = m.node(
    'writable4',
    writable4_enabled_2
      .asUInt()
      .and(write_addr4.neq(m.lit(0xc80, 12)))
      .asUInt()
      .and(write_addr4.neq(m.lit(0xc81, 12)))
      .asUInt()
  );
  const csrs_read_5 = csrs.read(read_addr, { clock: clk.asUInt().asClock() });
  const csrs_read_6 = csrs.read(read_addr2, { clock: clk.asUInt().asClock() });
  const csrs_read_7 = csrs.read(read_addr3, { clock: clk.asUInt().asClock() });
  const csrs_read_8 = csrs.read(read_addr4, { clock: clk.asUInt().asClock() });
  const csrs_read_9 = csrs.read(read_addr5, { clock: clk.asUInt().asClock() });
  const csrs_read_10 = csrs.read(read_addr6, { clock: clk.asUInt().asClock() });
  const csrs_read_11 = csrs.read(read_addr7, { clock: clk.asUInt().asClock() });
  const csrs_read_12 = csrs.read(read_addr8, { clock: clk.asUInt().asClock() });
  const csrs_read_13 = csrs.read(read_addr9, { clock: clk.asUInt().asClock() });
  const csrs_read_14 = csrs.read(read_addr10, { clock: clk.asUInt().asClock() });
  const csrs_read_15 = csrs.read(read_addr11, { clock: clk.asUInt().asClock() });
  const csrs_read_16 = csrs.read(read_addr12, { clock: clk.asUInt().asClock() });
  const csrs_read_17 = csrs.read(read_addr13, { clock: clk.asUInt().asClock() });
  csrs.write(write_addr, write_data, { clock: clk.asUInt().asClock(), enable: csr_write_en1.bits(0) });
  csrs.write(write_addr2, write_data2, { clock: clk.asUInt().asClock(), enable: csr_write_en2.bits(0) });
  csrs.write(write_addr3, write_data3, { clock: clk.asUInt().asClock(), enable: csr_write_en3.bits(0) });
  csrs.write(write_addr4, write_data4, { clock: clk.asUInt().asClock(), enable: csr_write_en4.bits(0) });
  csrs.write(counter_write_addr_cycle, counter_write_data_cycle, {
    clock: clk.asUInt().asClock(),
    enable: counter_write_en_cycle.bits(0),
  });
  csrs.write(counter_write_addr_cycleh, counter_write_data_cycleh, {
    clock: clk.asUInt().asClock(),
    enable: counter_write_en_cycleh.bits(0),
  });
  csrs.write(counter_write_addr_time, counter_write_data_time, {
    clock: clk.asUInt().asClock(),
    enable: counter_write_en_time.bits(0),
  });
  csrs.write(counter_write_addr_timeh, counter_write_data_timeh, {
    clock: clk.asUInt().asClock(),
    enable: counter_write_en_timeh.bits(0),
  });

  counter_write_en_cycle.connect(rst.not());
  counter_write_en_cycleh.connect(rst.not());
  counter_write_en_time.connect(rst.not());
  counter_write_en_timeh.connect(rst.not());
  counter_write_addr_cycle.connect(m.lit(0xc00, 12));
  counter_write_addr_cycleh.connect(m.lit(0xc80, 12));
  counter_write_addr_time.connect(m.lit(0xc01, 12));
  counter_write_addr_timeh.connect(m.lit(0xc81, 12));
  counter_write_data_cycle.connect(cycle_low_next);
  counter_write_data_cycleh.connect(cycle_high_next);
  counter_write_data_time.connect(time_low_next);
  counter_write_data_timeh.connect(time_high_next);
  csr_write_en1.connect(write_we.and(rst.not()).and(writable1));
  csr_write_en2.connect(write_we2.and(rst.not()).and(writable2));
  csr_write_en3.connect(write_we3.and(rst.not()).and(writable3));
  csr_write_en4.connect(write_we4.and(rst.not()).and(writable4));
  const read_data_choice = read_addr
    .eq(m.lit(0xf12, 12))
    .mux(
      m.lit(0, 32),
      read_addr
        .eq(m.lit(0xf13, 12))
        .mux(m.lit(0, 32), read_addr.eq(m.lit(0xf14, 12)).mux(m.lit(0, 32), csrs_read_5))
    );
  read_data.connect(
    read_addr
      .eq(m.lit(0x301, 10))
      .mux(m.lit(0x40341125, 32), read_addr.eq(m.lit(0xf11, 12)).mux(m.lit(0, 32), read_data_choice))
  );
  const read_data2_choice = read_addr2
    .eq(m.lit(0xf12, 12))
    .mux(
      m.lit(0, 32),
      read_addr2
        .eq(m.lit(0xf13, 12))
        .mux(m.lit(0, 32), read_addr2.eq(m.lit(0xf14, 12)).mux(m.lit(0, 32), csrs_read_6))
    );
  read_data2.connect(
    read_addr2
      .eq(m.lit(0x301, 10))
      .mux(m.lit(0x40341125, 32), read_addr2.eq(m.lit(0xf11, 12)).mux(m.lit(0, 32), read_data2_choice))
  );
  const read_data3_choice = read_addr3
    .eq(m.lit(0xf12, 12))
    .mux(
      m.lit(0, 32),
      read_addr3
        .eq(m.lit(0xf13, 12))
        .mux(m.lit(0, 32), read_addr3.eq(m.lit(0xf14, 12)).mux(m.lit(0, 32), csrs_read_7))
    );
  read_data3.connect(
    read_addr3
      .eq(m.lit(0x301, 10))
      .mux(m.lit(0x40341125, 32), read_addr3.eq(m.lit(0xf11, 12)).mux(m.lit(0, 32), read_data3_choice))
  );
  const read_data4_choice = read_addr4
    .eq(m.lit(0xf12, 12))
    .mux(
      m.lit(0, 32),
      read_addr4
        .eq(m.lit(0xf13, 12))
        .mux(m.lit(0, 32), read_addr4.eq(m.lit(0xf14, 12)).mux(m.lit(0, 32), csrs_read_8))
    );
  read_data4.connect(
    read_addr4
      .eq(m.lit(0x301, 10))
      .mux(m.lit(0x40341125, 32), read_addr4.eq(m.lit(0xf11, 12)).mux(m.lit(0, 32), read_data4_choice))
  );
  const read_data5_choice = read_addr5
    .eq(m.lit(0xf12, 12))
    .mux(
      m.lit(0, 32),
      read_addr5
        .eq(m.lit(0xf13, 12))
        .mux(m.lit(0, 32), read_addr5.eq(m.lit(0xf14, 12)).mux(m.lit(0, 32), csrs_read_9))
    );
  read_data5.connect(
    read_addr5
      .eq(m.lit(0x301, 10))
      .mux(m.lit(0x40341125, 32), read_addr5.eq(m.lit(0xf11, 12)).mux(m.lit(0, 32), read_data5_choice))
  );
  const read_data6_choice = read_addr6
    .eq(m.lit(0xf12, 12))
    .mux(
      m.lit(0, 32),
      read_addr6
        .eq(m.lit(0xf13, 12))
        .mux(m.lit(0, 32), read_addr6.eq(m.lit(0xf14, 12)).mux(m.lit(0, 32), csrs_read_10))
    );
  read_data6.connect(
    read_addr6
      .eq(m.lit(0x301, 10))
      .mux(m.lit(0x40341125, 32), read_addr6.eq(m.lit(0xf11, 12)).mux(m.lit(0, 32), read_data6_choice))
  );
  const read_data7_choice = read_addr7
    .eq(m.lit(0xf12, 12))
    .mux(
      m.lit(0, 32),
      read_addr7
        .eq(m.lit(0xf13, 12))
        .mux(m.lit(0, 32), read_addr7.eq(m.lit(0xf14, 12)).mux(m.lit(0, 32), csrs_read_11))
    );
  read_data7.connect(
    read_addr7
      .eq(m.lit(0x301, 10))
      .mux(m.lit(0x40341125, 32), read_addr7.eq(m.lit(0xf11, 12)).mux(m.lit(0, 32), read_data7_choice))
  );
  const read_data8_choice = read_addr8
    .eq(m.lit(0xf12, 12))
    .mux(
      m.lit(0, 32),
      read_addr8
        .eq(m.lit(0xf13, 12))
        .mux(m.lit(0, 32), read_addr8.eq(m.lit(0xf14, 12)).mux(m.lit(0, 32), csrs_read_12))
    );
  read_data8.connect(
    read_addr8
      .eq(m.lit(0x301, 10))
      .mux(m.lit(0x40341125, 32), read_addr8.eq(m.lit(0xf11, 12)).mux(m.lit(0, 32), read_data8_choice))
  );
  const read_data9_choice = read_addr9
    .eq(m.lit(0xf12, 12))
    .mux(
      m.lit(0, 32),
      read_addr9
        .eq(m.lit(0xf13, 12))
        .mux(m.lit(0, 32), read_addr9.eq(m.lit(0xf14, 12)).mux(m.lit(0, 32), csrs_read_13))
    );
  read_data9.connect(
    read_addr9
      .eq(m.lit(0x301, 10))
      .mux(m.lit(0x40341125, 32), read_addr9.eq(m.lit(0xf11, 12)).mux(m.lit(0, 32), read_data9_choice))
  );
  const read_data10_choice = read_addr10
    .eq(m.lit(0xf12, 12))
    .mux(
      m.lit(0, 32),
      read_addr10
        .eq(m.lit(0xf13, 12))
        .mux(m.lit(0, 32), read_addr10.eq(m.lit(0xf14, 12)).mux(m.lit(0, 32), csrs_read_14))
    );
  read_data10.connect(
    read_addr10
      .eq(m.lit(0x301, 10))
      .mux(m.lit(0x40341125, 32), read_addr10.eq(m.lit(0xf11, 12)).mux(m.lit(0, 32), read_data10_choice))
  );
  const read_data11_choice = read_addr11
    .eq(m.lit(0xf12, 12))
    .mux(
      m.lit(0, 32),
      read_addr11
        .eq(m.lit(0xf13, 12))
        .mux(m.lit(0, 32), read_addr11.eq(m.lit(0xf14, 12)).mux(m.lit(0, 32), csrs_read_15))
    );
  read_data11.connect(
    read_addr11
      .eq(m.lit(0x301, 10))
      .mux(m.lit(0x40341125, 32), read_addr11.eq(m.lit(0xf11, 12)).mux(m.lit(0, 32), read_data11_choice))
  );
  const read_data12_choice = read_addr12
    .eq(m.lit(0xf12, 12))
    .mux(
      m.lit(0, 32),
      read_addr12
        .eq(m.lit(0xf13, 12))
        .mux(m.lit(0, 32), read_addr12.eq(m.lit(0xf14, 12)).mux(m.lit(0, 32), csrs_read_16))
    );
  read_data12.connect(
    read_addr12
      .eq(m.lit(0x301, 10))
      .mux(m.lit(0x40341125, 32), read_addr12.eq(m.lit(0xf11, 12)).mux(m.lit(0, 32), read_data12_choice))
  );
  const read_data13_choice = read_addr13
    .eq(m.lit(0xf12, 12))
    .mux(
      m.lit(0, 32),
      read_addr13
        .eq(m.lit(0xf13, 12))
        .mux(m.lit(0, 32), read_addr13.eq(m.lit(0xf14, 12)).mux(m.lit(0, 32), csrs_read_17))
    );
  read_data13.connect(
    read_addr13
      .eq(m.lit(0x301, 10))
      .mux(m.lit(0x40341125, 32), read_addr13.eq(m.lit(0xf11, 12)).mux(m.lit(0, 32), read_data13_choice))
  );
});
