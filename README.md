# Clocked counter frontend

This JavaScript example emits an unsigned HW/Comb/Seq counter with a
synchronous reset. The runner imports `compileMLIR` and `simulate` from
[`@circt/circt`](https://github.com/circtio/circt-js/tree/main/circt).
The design's source locations refer to the expressions
in [counter.mjs](counter.mjs). The ARC testbench resets the counter,
drives a clock and emits one sample per rising edge.

## Run the example

Use Node.js 20.6 or later. Put the [firtool-1.162.0](https://github.com/llvm/circt/releases/tag/firtool-1.162.0)
distribution's `bin` directory on `PATH`. With the shared Linux distribution,
also add its `lib` directory to `LD_LIBRARY_PATH`. Check out the
[SDK](https://github.com/circtio/circt-js) and this project as siblings.

```sh
git clone https://github.com/circtio/circt-js.git
git clone https://github.com/circtio/circt-js-examples.git
cd circt-js-examples
npm ci --offline --ignore-scripts
npm test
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
