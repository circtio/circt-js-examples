# CIRCT JavaScript examples

Build and step the same hardware as the Ruby board packages using
editable JavaScript generators. Node runs these designs directly on the
shared Rust graph interpreter. Ruby is only used in a separate comparison
test. The web simulator continues to use binaries generated from Ruby.

## Start with a processor

Use Node.js 20.6 or newer on Linux or macOS with the Node headers, a C
compiler and stable Rust. These sibling checkouts supply the frontend and
interpreter. The examples copy the local SDK at install time. Repeat the
last `npm ci` when you change the SDK or rebuild its native library.

```sh
git clone -b codex/portable-graph https://github.com/circtio/circt-runtime.git
git clone -b codex/portable-graph https://github.com/circtio/circt-js.git
git clone -b codex/portable-graph https://github.com/circtio/circt-js-examples.git
(cd circt-js && npm ci --offline --ignore-scripts && npm run build:graph)
cd circt-js-examples
npm ci --offline --ignore-scripts
node --test test/programs.test.mjs
```

Run `node`, enter the import and wait for the prompt. Try replacing the
immediate operand `42` and observing the accumulator after one instruction.

```js
const { Harness } = await import('./cpu8/index.mjs')
const board = new Harness({ memoryContents: [0xa0, 42, 0xf0] })
board.step()
console.log(board.acc) // 42
board.step()
console.log(board.halted) // true
board.close()
```

## Explore the designs

| Design | What the tests exercise |
| --- | --- |
| [CPU8](cpu8) | Immediate load, fetch, halt and reset |
| [MOS 6502](mos6502) | Two-pass assembly, memory, branching and CPU state |
| [Apple II](apple2) | Reset vector, 6502 instructions and writes to RAM |
| [Game Boy](gameboy) | Boot ROM handoff, cartridge fetch, HALT and LCD timing |
| [RISC-V](riscv) | Single-cycle and pipelined cores, forwarding, stalls and [peripherals](riscv/software) |
| [ao486](ao486) | x86 reset fetch, port I/O and multiplier startup |
| [SPARC64 W1](sparc64) | Two cores, Wishbone arbitration and boot transactions |
| [Packet router](packet-router) | Ready/valid traffic, backpressure and synchronous or asynchronous queues |

The first five directories expose parameterized generators under `hdl/`
and a `Harness` for running a program. The 6502 and RISC-V helpers include
assemblers. The system tests use small local programs and require no game
ROM. Edit the two imported designs under `raised/`. Their manifests
identify reusable generators and fixed elaborations. The [RTL import
guide](import/README.md) explains how to regenerate them from pinned sources.

## Test the catalog

* `npm run test:graph` runs the board, component, packet and peripheral
  tests without CIRCT or Ruby. Use `node --test test/systems.test.mjs`
  for the Apple II and Game Boy programs alone.
* `npm run test:compiler` additionally requires the [host and Slang
  setup](import/README.md). It lowers every generator, selected parameter
  variations and both imported systems, and exercises small RTL imports.
  `npm test` runs both groups. CI also checks complete RTL regeneration.
* [Compare both imports with Verilator](import/README.md#compare-the-imported-cpus-with-rtl)
  to check every output against the staged RTL on both clock phases.
* For an independent comparison, place the pinned `circt-rb` and
  `circt-rb-examples` checkouts next to this directory. The oracle
  enumerates Ruby generators and compares their types, ports, state,
  connections and expression dependencies with JavaScript. It checks
  every output against the pure Ruby interpreter during startup, reset
  and mixed input patterns on both clock phases. Four router configurations
  replay identical traffic on both graphs.

```sh
oracle="$(mktemp -d)"
ruby --disable-gems test/ruby_reference.rb "$oracle"
node test/reference.mjs "$oracle"
CIRCT_RUBY_ROUTER_DIR="$oracle/router" node --test test/router.test.mjs
```

The [board harnesses](lib/board.mjs) initialize class registers to the
Ruby simulation defaults. For example, the Apple II vertical counter
starts at `0xfa` even though it has no reset pin. These values apply to
the interactive session only. To study unknown startup values, use
`openGraph(elaborate(definition))` directly.

## Clocked counter frontend

This JavaScript example emits an unsigned HW/Comb/Seq counter with a
synchronous reset. The runner imports `compileMLIR` and `simulate` from
[`@circt/circt`](https://github.com/circtio/circt-js/tree/main/circt).
The design's source locations refer to the expressions
in [counter.mjs](counter.mjs). The ARC testbench resets the counter,
drives a clock and emits one sample per rising edge.

### Run the counter

Use Node.js 20.6 or later. Put the [firtool-1.162.0](https://github.com/llvm/circt/releases/tag/firtool-1.162.0)
distribution's `bin` directory on `PATH`. With the shared Linux distribution,
also add its `lib` directory to `LD_LIBRARY_PATH`. Check out the
[SDK](https://github.com/circtio/circt-js) and this project as siblings.

```sh
node --test counter.test.mjs
npm start -- 2 5
```

Expect `1, 2, 3, 0, 1`. The example runs the bytecode through the native
Arcilator JIT, so use trusted input only. The example declares just
`@circt/circt`. Local npm overrides resolve its compiler and simulator
from the sibling checkout so a fresh clone works offline. Repeat
`npm ci` to pick up SDK edits.

To emit just the design for another backend, run this inside the examples
checkout. The emitter needs only Node.js.

```sh
node --input-type=module -e "import { counter } from './counter.mjs'; process.stdout.write(counter(8))"
```

## Shared counter checks

From the examples directory, add the
[shared vectors](https://github.com/circtio/circt-conformance) beside the
two checkouts, then compare Arcilator output with their expected samples.

```sh
git clone https://github.com/circtio/circt-conformance.git ../circt-conformance
npm run test:conformance
```

The [workspace](https://github.com/circtio/circt-workspace) already provides
all three sibling directories under `packages/` at compatible revisions.
