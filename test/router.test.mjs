import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { elaborate, openGraph } from '@circt/circt';
import { PacketRouter } from '../packet-router/index.mjs';

function randomSource(seed) {
  return (limit) => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return Math.floor((seed / 2 ** 32) * limit);
  };
}

function checkRouter(inputs, outputs, depth, sync) {
  const rand = randomSource(2026);
  const graph = elaborate(PacketRouter, { inputs, outputs, depth, width: 12, sync });
  const device = openGraph(graph);
  const oracle = process.env.CIRCT_RUBY_ROUTER_DIR;
  let reference;
  const blocked = Array(outputs).fill(null);
  const pending = Array(inputs).fill(null);
  const received = Array(inputs).fill(0);
  const queues = Array.from({ length: inputs }, () => Array.from({ length: outputs }, () => []));
  let accepted = 0,
    delivered = 0;
  try {
    if (oracle) {
      const path = join(oracle, [inputs, outputs, depth].join('-') + '.json');
      reference = openGraph(JSON.parse(readFileSync(path, 'utf8')));
    }
    for (const dut of [device, reference].filter(Boolean)) dut.poke('reset', true).step().poke('reset', false);
    // The single-entry, single-source FIFO can accept at most every
    // other cycle. Run it longer to check the same number of transfers.
    const stop = inputs === 1 ? 360 : 220;
    for (let cycle = 0; cycle < stop + 60; ++cycle) {
      const drive = {};
      for (let i = 0; i < inputs; ++i) {
        if (cycle < stop && rand(4) > 0)
          pending[i] ??= { dst: cycle < 50 ? 0 : rand(outputs), data: cycle * inputs + i };
        drive['ingress.' + i + '.valid'] = !!pending[i];
        drive['ingress.' + i + '.bits.dst'] = pending[i]?.dst ?? 0;
        drive['ingress.' + i + '.bits.data'] = pending[i]?.data ?? 0;
      }
      const ready = Array.from({ length: outputs }, (_, j) => {
        const v = cycle >= stop || (cycle % 11 < 8 && rand(4) > 0);
        drive['egress.' + j + '.ready'] = v;
        return v;
      });
      const pins = device.run({ inputs: drive });
      if (reference) {
        const expected = reference.run({ inputs: drive });
        for (const [pin, value] of Object.entries(pins)) {
          // Payload bits of an idle channel are unspecified.
          if (pin.includes('.bits.') && !pins[pin.split('.bits.')[0] + '.valid']) continue;
          assert.equal(value, expected[pin], pin + ' at cycle ' + cycle);
        }
      }
      for (let i = 0; i < inputs; ++i) {
        if (!pending[i] || !pins['ingress.' + i + '.ready']) continue;
        const { data, dst } = pending[i];
        queues[i][dst].push(data);
        pending[i] = null;
        ++accepted;
      }
      for (let j = 0; j < outputs; ++j) {
        const valid = pins['egress.' + j + '.valid'];
        if (blocked[j]) assert.equal(valid, 1n);
        if (!valid) continue;
        const src = Number(pins['egress.' + j + '.bits.src']);
        const data = Number(pins['egress.' + j + '.bits.data']);
        if (blocked[j]) assert.deepEqual({ src, data }, blocked[j]);
        blocked[j] = ready[j] ? null : { src, data };
        if (ready[j]) {
          assert.equal(data, queues[src][j].shift(), 'input ' + src + ' -> output ' + j + ' at cycle ' + cycle);
          ++received[src];
          ++delivered;
        }
      }
      device.step();
      reference?.step();
    }
    assert.equal(accepted, delivered);
    assert.ok(delivered > 95 && received.every((n) => n > 0), 'received ' + received.join(', '));
    assert.ok(queues.flat().every((q) => q.length === 0));
    if (outputs === 3) {
      const invalid = device.run({
        inputs: { 'ingress.0.valid': 1, 'ingress.0.bits.dst': 3, 'ingress.0.bits.data': 22 },
      });
      assert.equal(invalid['bad_route.0'], 1n);
      assert.equal(invalid['ingress.0.ready'], 0n);
    }
  } finally {
    device.close();
    reference?.close();
  }
}

for (const [inputs, outputs, depth, sync] of [
  [3, 2, 3, false],
  [2, 3, 1, false],
  [2, 3, 4, true],
  [1, 1, 1, true],
]) {
  test(
    'packet router ' +
      inputs +
      'x' +
      outputs +
      ' depth ' +
      depth +
      ' with ' +
      (sync ? 'synchronous' : 'asynchronous') +
      ' RAM',
    () => checkRouter(inputs, outputs, depth, sync)
  );
}

test('router dimensions are elaboration parameters', () => {
  assert.throws(() => elaborate(PacketRouter, { depth: 0 }), /positive/);
  assert.throws(() => elaborate(PacketRouter, { inputs: 1.5 }), /integer/);
});
