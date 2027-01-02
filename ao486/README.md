# ao486 in JavaScript

The [CPU](raised/ao486.mjs) has 54 editable modules. It includes the x86
pipeline, cache, memory interface and instruction decoder. Its top-level
pins expose an Avalon memory bus and host I/O. The example uses two-state
simulation with RAM model defaults and CPU trace outputs documented in the
[import profile](rtl/project.json).

From `circt-js-examples`, [build the interpreter](../README.md#start-with-a-processor)
and run the CPU tests.

```sh
node --test ao486/design.test.mjs
```

The full CPU test starts with zero-filled storage where no preset or
initial image was supplied, releases reset and serves a cache line at
`0xfffe0`. At reset vector `0xffff0` the processor executes `MOV AL,42h`
and `OUT E9h,AL`. The test checks the byte written on the I/O bus.

The [multiplier](raised/simple_mult.mjs) is parameterized. The remaining
53 definitions describe the selected CPU configuration. The
[manifest](raised/manifest.json) records source lines, parameter defaults
and startup unknowns. This example can be run from the examples directory.

```js
import { elaborate, openGraph } from '@circt/circt';
import { simpleMult } from './ao486/index.mjs';

const sim = openGraph(elaborate(simpleMult, { widtha: 4, widthb: 4, widthp: 8 }));
try {
  sim.poke('a', 13).poke('b', 5);
  console.log(sim.peek('out'));                         // null during startup
  console.log(sim.step(2, 'clk').peek('out'));          // 241n, signed −15
} finally {
  sim.close();
}
```

## Re-import the CPU

After [installing Slang](../import/README.md#import-from-verilog), use
the complete MiSTer checkout, including its `rtl` directory.

```sh
git clone https://github.com/MiSTer-devel/ao486_MiSTer.git ../ao486_MiSTer
git -C ../ao486_MiSTer checkout --detach 7429fac61c51356d88a1caed49d079f7ce439479
node import/index.mjs ao486 --source ../ao486_MiSTer --check
node import/index.mjs ao486 --source ../ao486_MiSTer --out ../ao486-generated
```

The recipe reads 59 pinned upstream files and two local RAM models. The
upstream CPU's BSD terms and notices are in [LICENSE.rtl](LICENSE.rtl)
and the generated modules.
