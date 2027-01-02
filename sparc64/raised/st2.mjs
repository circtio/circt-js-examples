// Modified 2027-01-02 by circtio. Translated from W1 RTL to JavaScript for two-state simulation.
// models/st2.v:2 (fixed configuration)
import { defineModule } from '@circt/circt';

const source = "models/st2.v";
export default defineModule("st2", m => m.at(source, 2, () => {
  const acq_clk = m.input("acq_clk", 1);
  const acq_data_in = m.input("acq_data_in", 150);
  const acq_trigger_in = m.input("acq_trigger_in", 150);
  const storage_enable = m.input("storage_enable", 1);
}));
