# SPARC64 W1 in JavaScript

The [W1 system](raised/W1.mjs) wraps a [two-core subsystem](raised/s1_top.mjs)
with Sun OpenSPARC T1 processors, a shared floating-point unit, a PCX
bridge and the Wishbone interconnect. This is the W1 fast-boot configuration.
The full Sun OpenSPARC T1 SoC has a different interconnect and eight cores.

The 493 editable definitions include 264 reusable configurations and 229
fixed ones. The [manifest](raised/manifest.json) identifies shared generators,
original RTL lines, fixed configurations and startup unknowns. The
[import profile](rtl/project.json) lists the external peripherals, behavioral
memory models, explicit two-state bindings, timing assumptions and patch
digests. Memory and device responses are external inputs.

From `circt-js-examples`, [build the interpreter](../README.md#start-with-a-processor)
and run the tests.

```sh
node --test sparc64/design.test.mjs
```

The tests check that the hierarchy contains both cores and simulate
216 clocks of W1. A separate `npm run test:compiler` check lowers the
whole system through CIRCT. The testbench starts
uninitialized storage at zero, holds reset for four clocks, acknowledges
DRAM and ROM strobes one clock later and supplies SPARC NOPs. It checks
the initial four DRAM writes and the first four ROM fetches, including
both halves of each 64-bit word, against the staged Verilator trace.

The smaller tests exercise the Wishbone arbiter and an enabled register
with multiple word sizes. For example, the same [register
generator](raised/dffe_s.mjs) can hold a 71-bit value.

```js
import { elaborate, openGraph } from '@circt/circt';
import { dffe } from './sparc64/index.mjs';

const sim = openGraph(elaborate(dffe, { SIZE: 71 }));
try {
  sim.poke('se', 0).poke('si', 0).poke('en', 1).poke('din', 1n << 70n);
  sim.step(1, 'clk');
  sim.poke('en', 0).poke('din', 0).step(1, 'clk');
  console.log(sim.peek('q')); // 1180591620717411303424n
} finally {
  sim.close();
}
```

## Re-import W1

After [installing Slang](../import/README.md#import-from-verilog), check
out the upstream revision and use the following commands.

```sh
git clone https://github.com/freecores/sparc64soc.git ../sparc64soc
git -C ../sparc64soc checkout --detach 9ed5e6cd18839fc5f2c234d99d6696d4813aee1e
node import/index.mjs sparc64 --source ../sparc64soc --check
node import/index.mjs sparc64 --source ../sparc64soc --out ../sparc64-generated
```

The recipe reads 199 pinned upstream files and three local models. See
[NOTICE](NOTICE), [COPYING](COPYING) and [COPYING.LESSER](COPYING.LESSER)
for authors, modifications and licenses.
