import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

import { withSources } from './stage.mjs';

test('staging checks original and patched files and never edits the checkout', t => {
  const root = mkdtempSync(join(tmpdir(), 'stage-test-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const sha = text => createHash('sha256').update(text).digest('hex');
  const original = 'module test; endmodule\r\n';
  const replacement = 'module test(input clk); endmodule\n';
  const patch = '--- a/test.v\n+++ b/test.v\n@@ -1 +1 @@\n-module test; endmodule\n+' + replacement;
  const wrapper = '\u0060include "test.v"\n';
  writeFileSync(join(root, 'test.v'), original);
  writeFileSync(join(root, 'test.sv'), wrapper);
  writeFileSync(join(root, 'input.patch'), patch);
  const project = {
    top: 'test', translation_unit: 'test.sv', translation_sha256: sha(wrapper),
    files: { 'test.v': { source_sha256: sha(original), staged_sha256: sha(replacement) } },
    patches: { 'input.patch': sha(patch) }, models: {}, include_dirs: ['.']
  };
  const stage = fn => withSources(root, project, root, fn);
  let dir;
  stage(input => {
    dir = input.source_root;
    assert.notEqual(dir, root);
    assert.deepEqual(input.include_dirs, [dir]);
    assert.equal(readFileSync(join(dir, 'test.v'), 'utf8'), replacement);
    assert.equal(readFileSync(input.path, 'utf8'), wrapper);
  });
  assert.equal(existsSync(dir), false);
  assert.equal(readFileSync(join(root, 'test.v'), 'utf8'), original);
  writeFileSync(join(root, 'test.v'), replacement);
  assert.throws(() => stage(assert.fail), /digest.*test\.v/);
  writeFileSync(join(root, 'test.v'), original);
  project.files['test.v'].staged_sha256 = sha('unexpected');
  assert.throws(() => stage(assert.fail), /digest.*test\.v/);
  project.files = { '../test.v': project.files['test.v'] };
  assert.throws(() => stage(assert.fail), /unsafe/i);
});
