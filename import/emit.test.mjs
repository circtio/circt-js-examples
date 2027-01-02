import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { elaborate, exportGraph, requestHost } from '@circt/circt';
import { emitModules } from './emit.mjs';

function workdir(t) {
  const path = mkdtempSync(join(dirname(fileURLToPath(import.meta.url)), '.test-'));
  t.after(() => rmSync(path, { recursive: true, force: true }));
  return path;
}

test('Slang and Moore recover generators, wide constants, state and child wiring', async t => {
  const dir = workdir(t);
  const path = join(dir, 'smoke.sv');
  writeFileSync(path, `
module increment #(parameter WIDTH = 8) (input [WIDTH-1:0] value, output [WIDTH-1:0] result);
  assign result = value + 1'b1;
endmodule
module top (input clk, rst, input [7:0] a, output reg [7:0] q, output [79:0] k);
  wire [7:0] d;
  wire unused_clock;
  increment u(a,d);
  always @(posedge clk) if (rst) q <= 0; else q <= d;
  assign k = 80'h9012_3456_789a_bcde_f012;
endmodule
`);
  const unit = requestHost('import.verilog', { path, top: 'top', source_root: dir });
  const files = emitModules(unit);
  for (const [name, text] of files) writeFileSync(join(dir, name), text);
  const load = name => import(pathToFileURL(join(dir, name + '.mjs'))).then(m => m.default);
  const inc = await load('increment');
  const design = elaborate(await load('top'));
  assert.deepEqual(design.modules.map(m => m.name), ['increment', 'top']);
  assert.match(files.get('increment.mjs'), /reusable/);
  assert.match(files.get('top.mjs'), /fixed/);
  assert.match(files.get('top.mjs'), /0x90123456789abcdef012n/);
  assert.match(files.get('top.mjs'), /\.reg\(/);
  assert.match(files.get('top.mjs'), /\.instance\(/);
  assert.doesNotMatch(files.get('top.mjs'), /m\.wire\("unused_clock"/);
  assert.ok(design.modules[0].body.some(op => op.loc?.[0] === 'smoke.sv'));
  assert.equal(exportGraph(design, 'hw_mlir').top, 'top');
  for (const width of [4, 8, 31]) {
    const graph = elaborate(inc, { WIDTH: width });
    const ports = graph.modules[0].items.filter(item => ['input', 'output'].includes(item.op));
    assert.deepEqual(ports.map(item => item.type.width), [width, width]);
    assert.match(exportGraph(graph, 'firrtl').text, /module increment/);
  }
  const broken = structuredClone(unit);
  broken.modules.increment.nodes.at(-1)[0] = 'missing_op';
  assert.throws(() => emitModules(broken), /increment.*missing_op/);
  const invalid = structuredClone(unit);
  invalid.modules.top.position.line = '0); execute(';
  assert.throws(() => emitModules(invalid), /source line/);
  const undriven = structuredClone(unit);
  const use = undriven.modules.top;
  use.behavior.k = use.nodes.push(['signal', 1, 'unused_clock']) - 1;
  assert.throws(() => emitModules(undriven), /Unresolved reference.*unused_clock/);
  // W1 reconstructs some split signals with slices discovered after
  // the original assignment. Source record indices need not be sorted.
  const split = structuredClone(unit);
  const mod = split.modules.increment;
  mod.behavior.result = 0;
  mod.nodes = [['~', 'WIDTH', 1], ['signal', 'WIDTH', 'value']];
  assert.match(emitModules(split).get('increment.mjs'), /value\.not\(\)/);
  mod.nodes[1] = ['~', 'WIDTH', 0];
  assert.throws(() => emitModules(split), /cyclic/i);
});

test('aliases reuse a generator and identifiers cannot become JavaScript code', async t => {
  const dir = workdir(t);
  const path = join(dir, 'child.sv');
  writeFileSync(path, `
module child #(parameter SIZE = 4) (input [SIZE-1:0] m, output [SIZE-1:0] p);
  assign p = ~m;
endmodule
module parent (input [3:0] x, input [6:0] y, output [3:0] a, output [6:0] b);
  child #(.SIZE(4)) first(x,a);
  child #(.SIZE(7)) second(y,b);
endmodule
`);
  const unit = requestHost('import.verilog', { path, top: 'parent', source_root: dir });
  const files = emitModules(unit);
  for (const [name, text] of files) writeFileSync(join(dir, name), text);
  const { default: top } = await import(pathToFileURL(join(dir, 'parent.mjs')));
  const graph = elaborate(top);
  assert.equal(graph.modules.length, 3);
  assert.equal(exportGraph(graph, 'hw_mlir').top, 'parent');
  assert.ok([...files.values()].some(code => code.includes('.generate')));
  unit.modules.parent.name = '../../escape';
  assert.throws(() => emitModules(unit), /module name/);
});

test('crossed lanes through transparent buffers keep the hierarchy without a false word cycle', async t => {
  const dir = workdir(t);
  const path = join(dir, 'lanes.sv');
  writeFileSync(path, `
module buffer2 (input [1:0] d, output [1:0] q);
  assign q = d;
endmodule
module crossed (input a, b, output x, y);
  wire [1:0] lhs, rhs;
  buffer2 left({y,a},lhs);
  buffer2 right({x,b},rhs);
  assign x = lhs[0];
  assign y = rhs[0];
endmodule
`);
  const unit = requestHost('import.verilog', { path, top: 'crossed', source_root: dir });
  const files = emitModules(unit);
  for (const [name, text] of files) writeFileSync(join(dir, name), text);
  const { default: top } = await import(pathToFileURL(join(dir, 'crossed.mjs')));
  const graph = elaborate(top);
  assert.equal(graph.modules.at(-1).items.filter(op => op.op === 'instance').length, 2);
  assert.equal(exportGraph(graph, 'hw_mlir').top, 'crossed');
  assert.match(files.get('crossed.mjs'), /x\.connect\(a\)/);
  assert.match(files.get('crossed.mjs'), /y\.connect\(b\)/);
  writeFileSync(path, readFileSync(path, 'utf8').replace('rhs[0]', 'rhs[1]').replace('lhs[0]', 'lhs[1]'));
  const cyclic = requestHost('import.verilog', { path, top: 'crossed', source_root: dir });
  assert.throws(() => emitModules(cyclic), /[Cc]ombinational cycle/);
});
