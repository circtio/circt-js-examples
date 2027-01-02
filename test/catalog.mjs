import * as cpu8 from '../cpu8/index.mjs';
import * as mos6502 from '../mos6502/index.mjs';
import * as gameboy from '../gameboy/index.mjs';
import * as apple2 from '../apple2/index.mjs';
import * as riscv from '../riscv/index.mjs';
import { PacketRouter } from '../packet-router/index.mjs';

export const catalog = { cpu8, mos6502, gameboy, apple2, riscv };
export const definitions = Object.values(catalog).flatMap((board) =>
  Object.values(board).filter((definition) => typeof definition?.generate === 'function')
);
export const variants = [
  [cpu8.Accumulator, { width: 5 }],
  [apple2.RAM, { addr_width: 10, data_width: 4, depth: 1024 }],
  [apple2.DualPortRAM, { addr_width: 10, data_width: 4, depth: 1024 }],
  [gameboy.ChannelSquare, { has_sweep: true }],
  [gameboy.Video, { reset_lcdc: 0 }],
  [riscv.RegisterFile, { forwarding: true }],
  [PacketRouter, { inputs: 3, outputs: 2, width: 12, depth: 3 }],
  [PacketRouter, { inputs: 2, outputs: 3, width: 12, depth: 1 }],
  [PacketRouter, { inputs: 2, outputs: 3, width: 12, depth: 4, sync: true }],
  [PacketRouter, { inputs: 1, outputs: 1, width: 12, depth: 1, sync: true }],
];
