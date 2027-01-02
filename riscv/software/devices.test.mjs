import assert from 'node:assert/strict';
import test from 'node:test';
import { Clint, Plic, Uart } from './index.mjs';

function pulse(device, pins = {}) {
  device.run({ clk: 0, mem_read: 0, mem_write: 0, ...pins });
  return device.run({ clk: 1 });
}

function write(device, addr, write_data, funct3 = 2) {
  return pulse(device, { mem_write: 1, addr, write_data, funct3 });
}

function read(device, addr, funct3 = 2) {
  return device.run({ addr, mem_read: 1, mem_write: 0, funct3 }).read_data;
}

test('CLINT counts rising edges, handles 64-bit compare, carry and wraparound', () => {
  const timer = new Clint();
  const base = Clint.BASE_ADDR;
  assert.equal(read(timer, base + 0x4000), 0xffffffff);
  write(timer, base + 0x4004, 0);
  assert.equal(write(timer, base + 0x4000, 3).irq_timer, 0);
  assert.equal(pulse(timer).irq_timer, 1);
  assert.equal(read(timer, base + 0xbff8), 3);
  assert.equal(read(timer, base + 0xbff8), 3);
  write(timer, base + 0xbff8, 0xffffffff);
  assert.equal(pulse(timer).irq_timer, 1);
  assert.equal(read(timer, base + 0xbffc), 1);
  assert.equal(read(timer, base + 0xbff8), 0);
  write(timer, base + 0xbffc, 0xffffffff);
  write(timer, base + 0xbff8, 0xffffffff);
  assert.equal(pulse(timer).irq_timer, 0);
  assert.equal(read(timer, base + 0xbffc), 0);
  assert.equal(write(timer, base, 1, 0).irq_software, 0);
  assert.equal(write(timer, base, 3).irq_software, 1);
  assert.deepEqual(timer.run({ rst: 1 }), { read_data: 0, irq_software: 0, irq_timer: 0 });
});

test('PLIC latches sources, breaks ties by ID and serializes claim/complete', () => {
  const plic = new Plic();
  const base = Plic.BASE_ADDR;
  const both = (1 << 1) | (1 << 10);
  pulse(plic, { source1: 1, source10: 1 });
  plic.run({ source1: 0, source10: 0 });
  assert.equal(read(plic, base + 0x1000), both);
  write(plic, base + 4, 3);
  write(plic, base + 0x28, 3);
  write(plic, base + 0x200000, 3);
  assert.equal(write(plic, base + 0x2080, 0xffff).irq_external, 0);
  assert.equal(read(plic, base + 0x2000), both);
  assert.equal(write(plic, base + 0x201000, 1).irq_external, 1);
  const claim = () => pulse(plic, { addr: base + 0x200004, mem_read: 1 }).read_data;
  assert.equal(claim(), 1);
  assert.equal(read(plic, base + 0x1000), 1 << 10);
  assert.equal(claim(), 0);
  assert.equal(write(plic, base + 0x201004, 10).irq_external, 0);
  assert.equal(write(plic, base + 0x201004, 1).irq_external, 1);
  assert.equal(claim(), 10);
  assert.equal(write(plic, base + 0x200004, 10).irq_external, 0);
  write(plic, base + 0x28, 4);
  pulse(plic, { source1: 1, source10: 1 });
  assert.equal(claim(), 10);
  assert.equal(plic.run({ rst: 1 }).irq_external, 0);
  assert.equal(plic.run({ rst: 0, addr: base + 0x1000 }).read_data, 0);
});

test('UART receives once, pops on a rising read and acknowledges TX interrupts', () => {
  const uart = new Uart();
  const base = Uart.BASE_ADDR;
  assert.equal(read(uart, base + 5), 0x60);
  assert.equal(write(uart, base + 1, 3, 0).irq, 1);
  assert.equal(pulse(uart, { rx_valid: 1, rx_data: 0xffn }).rx_accept, 1);
  assert.equal(pulse(uart, { rx_data: 0x41 }).rx_accept, 0);
  assert.equal(read(uart, base + 5), 0x61);
  assert.equal(read(uart, base + 2), 4);
  assert.equal(read(uart, base, 4), 0xff);
  assert.equal(pulse(uart, { rx_valid: 0, mem_read: 1, addr: base, funct3: 0 }).read_data, 0xffffffff);
  assert.equal(read(uart, base + 5), 0x60);
  assert.equal(read(uart, base + 2), 2);
  assert.equal(read(uart, base + 2), 1);
  assert.equal(uart.peek('irq'), 0);
  assert.deepEqual(write(uart, base, 0x141), {
    read_data: 0, tx_valid: 1, tx_data: 0x41, rx_accept: 0, irq: 1,
  });
  assert.equal(uart.run().tx_valid, 0);
  assert.equal(write(uart, base, 0x42, 1).tx_valid, 0);
});

test('UART divisor latch, scratch and FIFO clear respect byte and word access', () => {
  const uart = new Uart();
  const base = Uart.BASE_ADDR;
  write(uart, base + 3, 0x80);
  assert.equal(write(uart, base, 0x34).tx_valid, 0);
  write(uart, base + 1, 0x12);
  assert.equal(read(uart, base), 0x34);
  assert.equal(read(uart, base + 1), 0x12);
  write(uart, base + 3, 3);
  assert.equal(read(uart, base + 1), 0);
  write(uart, base + 7, 0x99, 0);
  assert.equal(read(uart, base + 7, 0), 0xffffff99);
  pulse(uart, { rx_valid: 1, rx_data: 3 });
  write(uart, base + 2, 2);
  assert.equal(read(uart, base + 5), 0x60);
  assert.equal(uart.run({ rst: 1 }).tx_data, 0);
  assert.equal(uart.run({ rst: 0, addr: base + 7 }).read_data, 0);
});
