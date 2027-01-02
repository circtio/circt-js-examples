// Reconstruct the examples from the pinned upstream checkout. The output
// modules depend only on each other and the public JS frontend.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

import { requestHost } from '@circt/circt';
import { emitModules } from './emit.mjs';
import { withSources } from './stage.mjs';

const examples = dirname(dirname(fileURLToPath(import.meta.url)));
const usage = 'node import/index.mjs <ao486|sparc64> --source CHECKOUT (--check | --out NEW_DIRECTORY)';

function report(unit, project) {
  const { frontend, dialect, slang, semantics } = unit.metadata;
  const modules = {};
  for (const [name, mod] of Object.entries(unit.modules)) {
    const { definition, configuration, template } = mod;
    const { source, line, parameters, declared_defaults, fixed_reason, startup_unknown, signed_ports } =
      unit.metadata.modules[name];
    modules[name] = {
      source, line, definition, configuration, template, parameters, declared_defaults, fixed_reason,
      startup_unknown, signed_ports
    };
  }
  const summary = { top: unit.top, revision: project.revision, frontend, dialect, slang, semantics, modules };
  // Wide parameter constants are exact decimal strings in the human report.
  // The actual generators carry the corresponding BigInt expressions.
  return JSON.stringify(summary, (_, x) => typeof x === 'bigint' ? String(x) : x, 2) + '\n';
}

function write(files, destination) {
  // Generated files are meant to be edited. Never replace an existing tree.
  mkdirSync(destination);
  try {
    for (const [name, text] of files) writeFileSync(join(destination, name), text, { flag: 'wx' });
  } catch (error) {
    rmSync(destination, { recursive: true, force: true });
    throw error;
  }
}

function check(files, destination) {
  const remaining = new Set(readdirSync(destination));
  for (const [name, expected] of files) {
    if (!remaining.delete(name) || readFileSync(join(destination, name), 'utf8') !== expected) {
      throw new Error('Missing or modified generated source ' + join(destination, name));
    }
  }
  if (remaining.size) throw new Error('Extra generated sources: ' + [...remaining].join(', '));
}

function run() {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: { source: { type: 'string' }, out: { type: 'string' }, check: { type: 'boolean' } }
  });
  const [board] = positionals;
  if (positionals.length !== 1 || !['ao486', 'sparc64'].includes(board) ||
      !values.source || !!values.out === !!values.check) throw new Error(usage);

  const profile = join(examples, board, 'rtl');
  const project = JSON.parse(readFileSync(join(profile, 'project.json'), 'utf8'));
  const checkout = resolve(values.source, board === 'ao486' ? 'rtl' : '.');
  const unit = withSources(profile, project, checkout, input => requestHost('import.verilog', input));
  if (unit.top !== project.top || unit.metadata.dialect !== 'moore' || unit.metadata.semantics !== 'two-state') {
    throw new Error('Unexpected import result for ' + board);
  }
  const files = emitModules(unit, project);
  files.set('manifest.json', report(unit, project));
  if (values.check) check(files, join(examples, board, 'raised'));
  else write(files, resolve(values.out));
  console.log(`${values.check ? 'Verified' : 'Wrote'} ${files.size - 1} JS modules for ${unit.top} (${project.revision})`);
}

try {
  run();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
