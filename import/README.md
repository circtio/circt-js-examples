# Reproduce the JavaScript RTL examples

Use these steps from `circt-js-examples`. The checked-in [ao486](../ao486)
and [SPARC64](../sparc64) modules are JavaScript generators. Edit a module
and elaborate it with `@circt/circt` directly. The example tests lower the
resulting graph through CIRCT and exercise hardware in the shared graph
interpreter. No Ruby interpreter, gems or previously raised source is required.

## Set up the native bridge

Use Node.js 20.6 or newer with Node-API headers, a C compiler, Rust and
sibling checkouts of `circt-js`, `circt-runtime` and `circt-host`. Install
the [firtool-1.162.0 distribution](https://github.com/llvm/circt/releases/tag/firtool-1.162.0)
on `PATH`. Build the host with ABI 2 and point `CIRCT_HOST_BIN` at the
directory containing `libcirctio` and `circt-worker`.

```sh
export CIRCT_ROOT="$(dirname "$(dirname "$(command -v circt-opt)")")"
(cd ../circt-host && cargo build --locked --release --workspace)
export CIRCT_HOST_BIN="$(cd ../circt-host/target/release && pwd)"
(cd ../circt-js && npm run build:graph)
npm ci --offline --ignore-scripts
node --test --test-concurrency=1 ao486/*.test.mjs sparc64/*.test.mjs
```

If the interpreter is already built, set `CIRCT_GRAPH_LIBRARY` to its
absolute shared library path before building the bridge. Run `npm ci`
again after changing the SDK. Plain `elaborate()` needs only Node.js and
the installed frontend.

## Import from Verilog

Install GNU `patch` and Python with Slang for source import. The compiler
uses Slang for source information and CIRCT Moore for elaborated RTL.

```sh
python3 -m venv /tmp/circt-js-slang
/tmp/circt-js-slang/bin/python -m pip install pyslang==10.0.0
export CIRCT_SLANG_PYTHON=/tmp/circt-js-slang/bin/python
node --test --test-concurrency=1 import/*.test.mjs
```

Follow the checkout commands for [ao486](../ao486/README.md) or
[SPARC64](../sparc64/README.md). In a CIRCT workspace with the reference
submodules initialized, both checks can reuse the local clones.

```sh
node import/index.mjs ao486 --source ../../examples/ao486/reference --check
node import/index.mjs sparc64 --source ../../examples/sparc64/reference --check
```

The importer checks each original file's SHA-256, applies the board's
patches in a temporary tree, and checks the staged source, local models and
translation unit. It passes the staged sources to `import.verilog` and emits
one JavaScript definition per imported module. Reusable configurations may
share a generator. The output manifest records each specialization, startup
unknowns and available signedness information. In W1 a pair of independent
buffers crosses lanes in packed vectors. Only direct wire paths are resolved
at the bit level. A real cycle in those lanes raises an error.

`--check` compares the complete generated tree, including the manifest,
byte for byte. Use `--out NEW_DIRECTORY` to generate a separate copy for
review. The importer refuses to overwrite an existing directory. Keep any
intentional manual edits separate from the clean regeneration comparison.

## Compare the imported CPUs with RTL

With the Node graph interpreter built, install GNU `patch`, a C++ compiler,
Make and Verilator 5.048. Use the same pinned checkouts as above. These
comparisons run without Ruby, Slang or the CIRCT compiler.

```sh
npm run test:rtl -- ao486 --source ../../examples/ao486/reference
npm run test:rtl -- sparc64 --source ../../examples/sparc64/reference
```

The test compiles the staged upstream RTL and simulation models with
Verilator. It replays the same inputs used to step the JS generators on
the Rust interpreter and checks every output after each clock transition.
The first x86 program writes a byte to port E9h. The second adds numbers
and performs two writes while the memory bus stalls. W1 clears four words
of DRAM, then fetches pairs of SPARC instructions over Wishbone. A mismatch
reports the pin and the half-cycle.
