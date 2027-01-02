// InstructionDecoder from circt-rb-examples, mos6502/hdl/instruction_decoder.rb.

import { defineModule } from '@circt/circt';
import { instructions, controlWidths, invalid, defaultWidths } from '../instructions.mjs';

export const InstructionDecoder = defineModule('mos6502_instruction_decoder', (m) => {
  const opcode = m.input('opcode', 8);
  for (const [index, [name, width]] of Object.entries(controlWidths).entries()) {
    const pin = m.output(name, width);
    const fallback = m.lit(invalid[index], defaultWidths[index]);
    const select = instructions.reduceRight(
      (otherwise, [code, , , , ...fields]) => opcode.eq(code).mux(m.lit(fields[index], width), otherwise),
      fallback
    );
    pin.connect(select);
  }
});
