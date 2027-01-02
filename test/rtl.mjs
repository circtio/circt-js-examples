// Compare every top-level output on both clock phases against the pinned
// source RTL. Verilator compiles the staged upstream files independently.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { elaborate } from '@circt/circt';
import { ao486 } from '../ao486/index.mjs';
import { W1 } from '../sparc64/index.mjs';
import { openColdGraph } from '../lib/board.mjs';
import { withSources } from '../import/stage.mjs';

const examples = dirname(dirname(fileURLToPath(import.meta.url)));
const { positionals, values } = parseArgs({ allowPositionals: true, options: { source: { type: 'string' } } });
const [board] = positionals;
if (positionals.length !== 1 || !['ao486', 'sparc64'].includes(board) || !values.source) {
  throw new Error('Usage: node test/rtl.mjs <ao486|sparc64> --source CHECKOUT');
}

function x86(sample, stalled) {
  // MOV AL,42h / OUT E9h,AL / HLT, or MOV AX,42h / ADD AX,3 / OUT /
  // MOV BL,7 / ADD AL,BL / OUT / HLT. The reset vector has 16 bytes.
  const rom = Buffer.alloc(16, 0xf4);
  rom.write(stalled ? 'b84200050300e6e9b30700d8e6e9f4' : 'b042e6e9f4', 'hex');
  const queue = [],
    writes = [];
  let done = false,
    low;
  for (let cycle = 0; cycle < 330; cycle++) {
    const wait = stalled && [0, 1, 5].includes(cycle % 7);
    const valid = queue.length > 0 && (!stalled || ![0, 2].includes(cycle % 5));
    const inputs = {
      a20_enable: 1,
      cache_disable: 1,
      rst_n: Number(cycle >= 3),
      avm_waitrequest: Number(wait),
      avm_readdatavalid: Number(valid),
      avm_readdata: valid ? queue.shift() : 0,
      io_write_done: Number(done),
    };
    low = sample({ ...inputs, clk: 0 });
    sample({ ...inputs, clk: 1 });
    if (low.avm_read && !wait) {
      const start = Number(low.avm_address) * 4;
      for (let i = 0; i < Number(low.avm_burstcount); i++) {
        const offset = start + 4 * i - 0xffff0;
        queue.push(offset >= 0 && offset < 16 ? rom.readUInt32LE(offset) : 0xf4f4f4f4);
      }
    }
    if (low.io_write_do && !done) {
      assert.equal(low.io_write_address, 0xe9n);
      assert.equal(low.io_write_length, 1n);
      writes.push(low.io_write_data & 0xffn);
    }
    done = Boolean(low.io_write_do);
  }
  assert.deepEqual(writes, stalled ? [0x45n, 0x4cn] : [0x42n]);
  assert.equal(low.trace_wr_hlt_in_progress, 1n);
}

function sparc(sample) {
  const nopPair = 0x0100000001000000n;
  let dram = 0n,
    rom = 0n;
  const transfers = [];
  for (let cycle = 0; cycle < 332; cycle++) {
    const inputs = {
      wb_rst_i: Number(cycle < 4),
      s0_dat_i: nopPair,
      s1_dat_i: nopPair,
      s0_ack_i: dram,
      s1_ack_i: rom,
    };
    sample({ ...inputs, wb_clk_i: 0 });
    const high = sample({ ...inputs, wb_clk_i: 1 });
    dram = high.s0_stb_o;
    rom = high.s1_stb_o;
    if (dram || rom) transfers.push([cycle, dram ? high.s0_adr_o : high.s1_adr_o]);
  }
  assert.deepEqual(transfers.slice(0, 4), [
    [132, 0n],
    [134, 8n],
    [136, 16n],
    [138, 24n],
  ]);
  assert.deepEqual(transfers[4], [166, 0x800000fff0000020n]);
}

// Generate only pin accessors. All hardware comes from the staged RTL.
function compile(source, inputs, outputs) {
  for (const pin of [...inputs, ...outputs]) assert.match(pin, /^[a-zA-Z][a-zA-Z0-9_]*$/);
  const bench = [
    '#include "VBoard.h"',
    '#include <cstdint>',
    '#include <iostream>',
    'int main() {',
    '  Verilated::randReset(0); VBoard dut; uint64_t word;',
    '  while (true) {',
    ...inputs.map((pin) => '    if (!(std::cin >> word)) return 0;\n    dut.' + pin + ' = word;'),
    '    dut.eval();',
    ...outputs.map((pin) => '    std::cout << uint64_t(dut.' + pin + ') << " ";'),
    '    std::cout << std::endl;',
    '  }',
    '}',
  ];
  writeFileSync(join(source.source_root, 'check.cpp'), bench.join('\n'));
  execFileSync(
    'verilator',
    [
      '--cc',
      '--exe',
      '--build',
      '-j',
      '2',
      '--top-module',
      source.top,
      '--prefix',
      'VBoard',
      '--no-timing',
      '-Wno-fatal',
      '--x-initial',
      '0',
      '--x-assign',
      '0',
      '-MAKEFLAGS',
      'OPT_FAST=-O0 OPT_SLOW=-O0',
      ...source.include_dirs.map((dir) => '-I' + dir),
      ...Object.entries(source.defines).map(([k, v]) => '-D' + k + '=' + v),
      source.path,
      'check.cpp',
    ],
    { cwd: source.source_root, stdio: 'pipe', maxBuffer: 16 * 1024 * 1024 }
  );
  return join(source.source_root, 'obj_dir', 'VBoard');
}

const profile = join(examples, board, 'rtl');
const project = JSON.parse(readFileSync(join(profile, 'project.json'), 'utf8'));
const checkout = resolve(values.source, board === 'ao486' ? 'rtl' : '.');
const graph = elaborate(board === 'ao486' ? ao486 : W1);
withSources(profile, project, checkout, (source) => {
  let binary;
  for (const stalled of board === 'ao486' ? [false, true] : [false]) {
    const sim = openColdGraph(graph);
    const vectors = [],
      results = [];
    let inputs, outputs;
    try {
      const { signals } = sim.describe();
      const ports = (direction) =>
        signals
          .filter((s) => s.direction === direction)
          .map((s) => {
            assert.ok(s.width <= 64, 'Driver needs a wide accessor for ' + s.name);
            return s.name;
          });
      inputs = ports('input');
      outputs = ports('output');
      assert.deepEqual([inputs.length, outputs.length], board === 'ao486' ? [17, 46] : [28, 38]);
      const idle = Object.fromEntries(inputs.map((pin) => [pin, 0]));
      function sample(values) {
        const drive = { ...idle, ...values };
        vectors.push(inputs.map((pin) => drive[pin]).join(' '));
        const result = sim.run({ inputs: drive, outputs, commit: true });
        results.push(result);
        return result;
      }
      if (board === 'ao486') x86(sample, stalled);
      else sparc(sample);
    } finally {
      sim.close();
    }
    binary ??= compile(source, inputs, outputs);
    const reference = execFileSync(binary, [], { input: vectors.join('\n') + '\n', encoding: 'utf8' })
      .trim()
      .split(/\s+/);
    assert.equal(reference.length, results.length * outputs.length);
    let i = 0;
    for (const [phase, result] of results.entries()) {
      for (const pin of outputs) {
        assert.equal(result[pin], BigInt(reference[i++]), board + ' ' + pin + ' at half-cycle ' + phase);
      }
    }
    console.log(
      board,
      stalled ? 'with stalls' : 'without stalls',
      'matched Verilator on',
      i,
      'output samples.'
    );
  }
});
