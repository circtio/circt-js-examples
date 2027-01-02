import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

function inside(root, relative) {
  if (relative === '.') return root;
  if (relative.split('/').some(piece => !/^[A-Za-z0-9_-][A-Za-z0-9_.-]*$/.test(piece))) {
    throw new Error('Unsafe RTL path ' + relative);
  }
  return join(root, relative);
}

function read(root, name, digest) {
  const bytes = readFileSync(inside(root, name));
  if (digest !== createHash('sha256').update(bytes).digest('hex')) {
    throw new Error(`Unexpected SHA-256 digest for ${name}. Check the source revision and line endings.`);
  }
  return bytes;
}

// A checkout and an archive of the same revision are equally useful. Pin
// every file consumed by either reader, including nested Verilog headers.
// No upstream Tcl, makefile or generator is executed.
export function withSources(profileDir, project, checkout, callback) {
  const root = mkdtempSync(join(tmpdir(), 'circt-js-rtl-'));
  try {
    const copy = (name, bytes) => {
      const path = inside(root, name);
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, bytes, { flag: 'wx' });
      return path;
    };
    for (const [file, item] of Object.entries(project.files)) {
      const raw = read(checkout, file, item.source_sha256);
      const bytes = item.staged_sha256
        ? Buffer.from(raw.toString('latin1').replaceAll('\r\n', '\n'), 'latin1') : raw;
      copy(file, bytes);
    }
    for (const [file, sha] of Object.entries(project.patches)) {
      const patch = read(profileDir, file, sha);
      execFileSync('patch', ['--batch', '--forward', '--fuzz=0', '-p1'], { cwd: root, input: patch });
    }
    for (const [file, item] of Object.entries(project.files)) {
      read(root, file, item.staged_sha256 ?? item.source_sha256);
    }
    for (const [file, sha] of Object.entries(project.models)) copy(file, read(profileDir, file, sha));
    const path = copy(project.translation_unit, read(profileDir, project.translation_unit, project.translation_sha256));
    return callback({
      path, top: project.top, source_root: root,
      include_dirs: project.include_dirs.map(dir => inside(root, dir)),
      defines: project.defines ?? {}, bindings: project.bindings ?? {}
    });
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}
