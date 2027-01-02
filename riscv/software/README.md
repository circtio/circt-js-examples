# RV32 host devices and assembler

These modules run directly in Node.js 20+ or a browser. Import them alongside
the hardware harness, or drive the pins by hand. They have no build step.

```js
import { Memory, assemble, Uart } from './riscv/software/index.mjs';

const words = assemble(`
  li t0, 4
  loop: addi t0, t0, -1
  bnez t0, loop
  ret
`);
const ram = new Memory().loadProgram(words);
console.log(ram.readWord(0).toString(16)); // 400293

const uart = new Uart();
uart.run({ clk: 0, addr: Uart.BASE_ADDR, mem_write: 1, funct3: 0, write_data: 65 });
const pins = uart.run({ clk: 1 });
if (pins.tx_valid) console.log(String.fromCharCode(pins.tx_data)); // A
```

## Drive a device

Each device supports `run(inputs)` and `poke(name, value).propagate().peek(name)`.
Use the hardware pin names `clk`, `rst`, `addr`, `write_data`, `mem_read`,
`mem_write`, and `funct3`. Inputs accept integers and BigInt. Outputs such as
`read_data` are unsigned numbers. Inputs start at zero and retain their last
values until changed. Writes sample a low-to-high clock transition. Assert
`rst` to clear device state while preserving RAM and disk contents.

| Device | Address | Behavior |
| --- | --- | --- |
| `Memory` | Configurable | Little-endian asynchronous reads and rising-edge writes. Concurrent reads see the old value. |
| `Clint` | `0x02000000` | 64-bit timer and compare registers, `irq_timer`, and `irq_software`. |
| `Plic` | `0x0c000000` | Inputs `source1` and `source10`, priority, claim/complete and `irq_external`. |
| `Uart` | `0x10000000` | One-byte receiver with `rx_data`, `rx_valid`, `rx_accept`, `tx_data`, `tx_valid` and `irq`. |
| `VirtioBlk` | `0x10001000` | Queue 0, modern or legacy split rings, sector reads/writes and `irq`. |

The caller selects the device and supplies the full address. Advance timers and
interrupt sources on every cycle, including cycles without a bus access. After
a block queue notification, call `disk.serviceQueues(ram)` to run DMA. Use
`disk.loadDiskBytes(bytes, offset)` and `disk.readDiskByte(offset)` for disk I/O.

## Load programs

`Memory` defaults to 64 KiB. Pass a power-of-two byte size, such as
`new Memory({ size: 2 ** 32 })` for the entire address space. Sizes over 1 MiB
use sparse storage by default. Byte addresses wrap at the end of memory.
`loadProgram(words, startAddr = 0)` returns the memory. Use `readValue(addr, funct3)`
and `writeValue(addr, data, funct3)` for RV32 byte, halfword and word bus
accesses, or `readByte`, `readWord`, `writeByte` and `writeWord` for host access.

`assemble(source, { origin: 0 })` emits 32-bit words for RV32I, the M
extension, numeric CSR operations and common pseudo-instructions. Labels
resolve in bytes, including across a two-word `li`. Use `#` for comments.
The same encoders support direct calls such as `Assembler.addi(5, 0, 4)`,
`Assembler.lw(6, 2, 8)` and `Assembler.sw(6, 2, 12)`. `Assembler.li`
returns a word or an array of two words. This test assembler accepts
integer registers and ABI names. It does not implement floating-point,
compressed or vector encodings.

## Run the five-stage pipeline

The JS hardware models cover the two legacy Ruby software wrappers. Use
`Harness({ pipeline: true })` for a complete `PipelinedCPU` with separate
instruction and data RAM. For `PipelinedDatapath` with an external memory
bus, elaborate `PipelineCPU` and drive its `inst_*` and `data_*` pins directly.
[The pipeline tests](pipeline.test.mjs) show both approaches and check
the legacy cycle traces, including forwarding, load stalls and branch flushes.

```js
import { Harness } from './riscv/index.mjs';

const cpu = new Harness({ pipeline: true });
try {
  cpu.loadProgram('li x1, 42\nsw x1, 128(zero)\nstop: j stop\nnop\nnop').run(10);
  console.log(cpu.data.readWord(128)); // 42
} finally {
  cpu.close();
}
```

The assembler and host devices work on their own. Pipeline simulation uses
`@circt/circt` and its native graph interpreter. With the SDK installed, run
`node --test riscv/software/*.test.mjs` from the repository root.
