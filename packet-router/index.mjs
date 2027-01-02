import { bool, bundle, decoupled, defineModule, uint, vec } from '@circt/circt';

const bits = (n) => Math.max(1, Math.ceil(Math.log2(n)));
function positive(...sizes) {
  if (!sizes.every((n) => Number.isSafeInteger(n) && n > 0))
    throw new RangeError('expected positive router dimensions');
}

function channel(port) {
  return { valid: port.field('valid'), ready: port.field('ready'), data: port.field('bits') };
}

function link(input, output) {
  input.valid.connect(output.valid);
  input.data.connect(output.data);
  output.ready.connect(input.ready);
}

function child(m, domain, name, generator, params) {
  const device = m.instance(name, generator, params);
  device.field('clock').connect(domain.clock);
  device.field('reset').connect(domain.reset);
  return device;
}

/** The input and output queues share the same depth-independent FIFO.
 * A piped output queue accepts a replacement on the same edge as a pop. */
export const Queue = defineModule(
  'circt_ip_queue',
  { type: uint(8), entries: 2, pipe: false, sync: false },
  (m, { type, entries, pipe, sync }) => {
    positive(entries);
    const domain = m.clocked();
    const enq = channel(m.input('enq', decoupled(type)));
    const deq = channel(m.output('deq', decoupled(type)));
    const count = m.output('count', bits(entries + 1));
    const head = m.reg('head', bits(entries), { ...domain, init: 0 });
    const tail = m.reg('tail', bits(entries), { ...domain, init: 0 });
    const used = m.reg('occupancy', count.type, { ...domain, init: 0 });
    const full = used.eq(entries);
    enq.ready.connect(pipe ? full.not().or(deq.ready) : full.not());
    deq.valid.connect(used.neq(0));
    count.connect(used);
    const push = enq.ready.and(enq.valid);
    const pop = deq.ready.and(deq.valid);
    const advance = (pointer) => pointer.eq(entries - 1).mux(0, pointer.addWrap(1));
    const nextHead = advance(head);
    const ram = m.memory('ram', type, {
      clock: domain.clock,
      depth: entries,
      sync,
      readUnderWrite: sync ? 'new' : 'undefined',
    });
    ram.write(tail, enq.data, { enable: push });
    deq.data.connect(ram.read(sync ? pop.mux(nextHead, head) : head));
    m.when(push, () => tail.connect(advance(tail)));
    m.when(pop, () => head.connect(nextHead));
    m.when(push.neq(pop), () => used.connect(push.mux(used.addWrap(1), used.subWrap(1))));
  }
);

/** Prioritize valid requests after the previous grant, then wrap to port
 * zero. The grant changes only when the receiving queue accepts a packet. */
export const RRArbiter = defineModule(
  'circt_ip_rr_arbiter',
  { type: uint(8), ports: 2 },
  (m, { type, ports }) => {
    positive(ports);
    const domain = m.clocked();
    const requests = m.input('requests', vec(ports, decoupled(type)));
    const out = channel(m.output('out', decoupled(type)));
    const width = Math.ceil(Math.log2(ports));
    const chosen = m.output('chosen', width);
    if (ports === 1) {
      chosen.connect(0);
      link(out, channel(requests.at(0)));
      return;
    }
    const last = m.reg('last_grant', width, { ...domain, init: 0 });
    const all = Array.from({ length: ports }, (_, index) => ({
      request: channel(requests.at(index)),
      id: m.lit(index, width),
      after: last.lt(index),
    }));
    const preferred = all.map(({ request, id, after }) => [request.valid.and(after), id]);
    const order = [...preferred, ...all.map(({ request, id }) => [request.valid, id])];
    let available = m.lit(true);
    const grants = order.map(([valid]) => {
      const open = available;
      available = available.and(valid.not());
      return open;
    });
    const winner = order.slice(0, -1).reduceRight((rest, [valid, id]) => valid.mux(id, rest), order.at(-1)[1]);
    chosen.connect(winner);
    const selected = channel(requests.at(winner));
    out.valid.connect(selected.valid);
    out.data.connect(selected.data);
    for (const [i, { request, after }] of all.entries()) {
      request.ready.connect(
        grants[i]
          .and(after)
          .or(grants[i + ports])
          .and(out.ready)
      );
    }
    m.when(out.valid.and(out.ready), () => last.connect(winner));
  }
);

/** A reusable M by N packet router with backpressure and stable outputs. */
export const PacketRouter = defineModule(
  'packet_router',
  { inputs: 3, outputs: 2, depth: 2, width: 16, sync: false },
  (m, { inputs, outputs, depth, width, sync }) => {
    positive(inputs, outputs, depth, width);
    const domain = m.clocked();
    const packet = bundle({ dst: uint(bits(outputs)), data: uint(width) });
    const result = bundle({ src: uint(bits(inputs)), data: uint(width) });
    const ingress = m.input('ingress', vec(inputs, decoupled(packet)));
    const egress = m.output('egress', vec(outputs, decoupled(result)));
    const errors = m.output('bad_route', vec(inputs, bool()));

    const heads = Array.from({ length: inputs }, (_, i) => {
      const fifo = child(m, domain, 'input_' + i, Queue, { entries: depth, type: packet, sync });
      const port = channel(ingress.at(i));
      const enq = channel(fifo.field('enq'));
      const legal = port.data.field('dst').lt(outputs);
      errors.at(i).connect(port.valid.and(legal.not()));
      enq.data.connect(port.data);
      enq.valid.connect(port.valid.and(legal));
      port.ready.connect(enq.ready.and(legal));
      return channel(fifo.field('deq'));
    });

    const ready = Array.from({ length: outputs }, (_, j) => {
      const arb = child(m, domain, 'select_' + j, RRArbiter, { ports: inputs, type: result });
      const grants = heads.map((head, i) => {
        const request = channel(arb.field('requests').at(i));
        const routed = head.data.field('dst').eq(j);
        request.valid.connect(head.valid.and(routed));
        request.data.field('data').connect(head.data.field('data'));
        request.data.field('src').connect(i);
        return routed.and(request.ready);
      });
      const slot = child(m, domain, 'output_' + j, Queue, { entries: 1, type: result, pipe: true });
      link(channel(slot.field('enq')), channel(arb.field('out')));
      link(channel(egress.at(j)), channel(slot.field('deq')));
      return grants;
    });
    heads.forEach((head, i) => head.ready.connect(ready.map((rs) => rs[i]).reduce((a, b) => a.or(b))));
  }
);
