import assert from 'node:assert/strict';
import test from 'node:test';
import { Memory, VirtioBlk } from './index.mjs';

function fixture() {
  const disk = new VirtioBlk({ diskSize: 4096, queueNumMax: 8 });
  const ram = new Memory();
  function write(offset, write_data, funct3 = 2) {
    disk.run({ clk: 0, addr: VirtioBlk.BASE_ADDR + offset, write_data, mem_write: 1, mem_read: 0, funct3 });
    disk.run({ clk: 1 });
  }
  function read(offset, funct3 = 2) {
    return disk.run({
      clk: 0, addr: VirtioBlk.BASE_ADDR + offset, mem_write: 0, mem_read: 1, funct3,
    }).read_data;
  }
  return { disk, ram, read, write };
}

test('VirtIO exposes xv6 identity, capacity, feature banks, queue and status registers', () => {
  const { disk, ram, read, write } = fixture();
  assert.deepEqual([0, 4, 8, 12].map(offset => read(offset)), [0x74726976, 2, 2, 0x554d4551]);
  assert.equal(read(0, 1), 0);
  assert.equal(read(0x100), 8);
  write(0x20, 0xcafe);
  write(0x24, 1);
  write(0x20, 0xbeef);
  assert.equal(read(0x20), 0xbeef);
  write(0x24, 0);
  assert.equal(read(0x20), 0xcafe);
  write(0x30, 2);
  assert.equal(read(0x34), 0);
  write(0x30, 0);
  write(0x38, 65);
  assert.equal(read(0x38), 8);
  write(0x70, 7, 0);
  assert.equal(read(0x70), 0);
  write(0x50, 0);
  assert.equal(disk.serviceQueues(ram), false);
  write(0x70, 7);
  write(0x44, 1);
  assert.equal(read(0x44), 1);
  write(0x70, 0);
  assert.equal(read(0x44), 0);
  assert.equal(read(0x38), 0);
});

for (const legacy of [false, true]) {
  test('VirtIO queue DMA reads, writes, reports errors and acknowledges IRQ, legacy=' + legacy, () => {
    const { disk, ram, read, write } = fixture();
    const desc = 0x2000, available = legacy ? 0x2080 : 0x3000, used = legacy ? 0x3000 : 0x4000;
    const header = 0x5000, data = 0x6000, status = 0x7000;
    write(0x38, 8);
    if (legacy) {
      write(0x28, 4096);
      write(0x3c, 4096);
      write(0x40, 2);
    } else {
      write(0x80, desc);
      write(0x90, available);
      write(0xa0, used);
      write(0x44, 1);
    }
    write(0x70, 7);
    // Three 16-byte descriptors for the request header, buffer and status.
    ram.loadProgram([
      header, 0, 16, (1 << 16) | 1,
      data, 0, 16, (2 << 16) | 3,
      status, 0, 1, 2,
    ], desc);
    const complete = (index, type, sector, error = 0) => {
      ram.loadProgram([type, 0, sector, sector >> 32n], header);
      ram.writeByte(status, 0xff);
      ram.writeValue(available + 2, index, 1);
      ram.writeValue(available + 4 + (index - 1) * 2, 0, 1);
      assert.equal(disk.serviceQueues(ram), false);
      write(0x50, 0);
      assert.equal(disk.serviceQueues(ram), true);
      assert.equal(disk.serviceQueues(ram), false);
      assert.equal(ram.readByte(status), error);
      assert.equal(ram.readValue(used + 2, 5), index);
      assert.equal(ram.readWord(used + 4 + (index - 1) * 8), 0);
      assert.equal(ram.readWord(used + 8 + (index - 1) * 8), error ? 0 : 16);
      assert.equal(disk.peek('irq'), 1);
      assert.equal(read(0x60), 1);
      write(0x64, 1);
      assert.equal(disk.peek('irq'), 0);
    };
    disk.loadDiskBytes(Uint8Array.from({ length: 16 }, (_, i) => i), 512);
    complete(1, 0, 1n);
    assert.equal(ram.readWord(data), 0x03020100);
    assert.equal(ram.readByte(data + 15), 15);
    ram.writeWord(data, 0x31323334);
    ram.writeValue(desc + 28, 1, 1);
    complete(2, 1, 2n);
    assert.equal(disk.readDiskByte(1024), 0x34);
    assert.equal(disk.readDiskByte(1039), 15);
    complete(3, 1, 0x100000002n, 1);
    complete(4, 3, 1n, 1);
    disk.run({ rst: 1 });
    assert.equal(disk.readDiskByte(1024), 0x34);
  });
}
