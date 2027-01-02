/////////////////////////////////////////////////////////////////////
////                                                             ////
////  General Round Robin Arbiter                                ////
////                                                             ////
////                                                             ////
////  Author: Rudolf Usselmann                                   ////
////          rudi@asics.ws                                      ////
////                                                             ////
////                                                             ////
////  Downloaded from: http://www.opencores.org/cores/wb_conmax/ ////
////                                                             ////
/////////////////////////////////////////////////////////////////////
////                                                             ////
//// Copyright (C) 2000-2002 Rudolf Usselmann                    ////
////                         www.asics.ws                        ////
////                         rudi@asics.ws                       ////
////                                                             ////
//// This source file may be used and distributed without        ////
//// restriction provided that this copyright statement is not   ////
//// removed from the file and that any derivative work contains ////
//// the original copyright notice and the associated disclaimer.////
////                                                             ////
////     THIS SOFTWARE IS PROVIDED ``AS IS'' AND WITHOUT ANY     ////
//// EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED   ////
//// TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS   ////
//// FOR A PARTICULAR PURPOSE. IN NO EVENT SHALL THE AUTHOR      ////
//// OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT,         ////
//// INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES    ////
//// (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE   ////
//// GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR        ////
//// BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF  ////
//// LIABILITY, WHETHER IN  CONTRACT, STRICT LIABILITY, OR TORT  ////
//// (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT  ////
//// OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE         ////
//// POSSIBILITY OF SUCH DAMAGE.                                 ////
////                                                             ////
/////////////////////////////////////////////////////////////////////
//
//
//
//	copy from wb_conmax
//
//
//
//
//

// Modified 2027-01-02 by circtio. Translated from W1 RTL to JavaScript for two-state simulation.
// WB/wb_conbus_arb.v:50 (fixed configuration)
// Specialized for nondecimal_default at WB/wb_conbus_arb.v:65.
import { defineModule } from '@circt/circt';

const source = "WB/wb_conbus_arb.v";
export default defineModule("wb_conbus_arb", m => m.at(source, 50, () => {
  const clk = m.input("clk", 1);
  const rst = m.input("rst", 1);
  const req = m.input("req", 8);
  const gnt = m.output("gnt", 3);

  const state = m.wire("state", 3);
  const next_state = m.wire("next_state", 3);

  m.at(source, 86, () => gnt.connect(state));
  const next_state_part = req.bits(6);
  const next_state_part_1 = req.bits(5);
  const next_state_part_2 = m.mux(next_state_part_1, m.lit(5, 3), m.mux(next_state_part, m.lit(6, 3), state));
  const next_state_part_3 = req.bits(4);
  const next_state_part_4 = req.bits(3);
  const next_state_part_5 = m.mux(next_state_part_4, m.lit(3, 3), m.mux(next_state_part_3, m.lit(4, 3), next_state_part_2));
  const next_state_part_6 = req.bits(2);
  const next_state_part_7 = req.bits(1);
  const next_state_part_8 = m.mux(next_state_part_7, m.lit(1, 3), m.mux(next_state_part_6, m.lit(2, 3), next_state_part_5));
  const next_state_part_9 = req.bits(0);
  const next_state_part_10 = req.bits(7);
  const next_state_part_11 = next_state_part_10.not();
  const next_state_part_12 = m.mux(next_state_part_11, m.mux(next_state_part_9, m.lit(0, 3), next_state_part_8), state);
  const next_state_part_13 = m.mux(next_state_part_3, m.lit(4, 3), m.mux(next_state_part_1, m.lit(5, 3), state));
  const next_state_part_14 = m.mux(next_state_part_6, m.lit(2, 3), m.mux(next_state_part_4, m.lit(3, 3), next_state_part_13));
  const next_state_part_15 = m.mux(next_state_part_9, m.lit(0, 3), m.mux(next_state_part_7, m.lit(1, 3), next_state_part_14));
  const next_state_part_16 = next_state_part.not();
  const next_state_part_17 = m.mux(next_state_part_16, m.mux(next_state_part_10, m.lit(7, 3), next_state_part_15), state);
  const next_state_part_18 = state.eq(m.lit(6, 3));
  const next_state_part_19 = m.mux(next_state_part_18, next_state_part_17, next_state_part_12);
  const next_state_part_20 = m.mux(next_state_part_4, m.lit(3, 3), m.mux(next_state_part_3, m.lit(4, 3), state));
  const next_state_part_21 = m.mux(next_state_part_7, m.lit(1, 3), m.mux(next_state_part_6, m.lit(2, 3), next_state_part_20));
  const next_state_part_22 = m.mux(next_state_part_10, m.lit(7, 3), m.mux(next_state_part_9, m.lit(0, 3), next_state_part_21));
  const next_state_part_23 = next_state_part_1.not();
  const next_state_part_24 = m.mux(next_state_part_23, m.mux(next_state_part, m.lit(6, 3), next_state_part_22), state);
  const next_state_part_25 = state.eq(m.lit(5, 3));
  const next_state_part_26 = m.mux(next_state_part_25, next_state_part_24, next_state_part_19);
  const next_state_part_27 = m.mux(next_state_part_6, m.lit(2, 3), m.mux(next_state_part_4, m.lit(3, 3), state));
  const next_state_part_28 = m.mux(next_state_part_9, m.lit(0, 3), m.mux(next_state_part_7, m.lit(1, 3), next_state_part_27));
  const next_state_part_29 = m.mux(next_state_part, m.lit(6, 3), m.mux(next_state_part_10, m.lit(7, 3), next_state_part_28));
  const next_state_part_30 = next_state_part_3.not();
  const next_state_part_31 = m.mux(next_state_part_30, m.mux(next_state_part_1, m.lit(5, 3), next_state_part_29), state);
  const next_state_part_32 = state.eq(m.lit(4, 3));
  const next_state_part_33 = m.mux(next_state_part_32, next_state_part_31, next_state_part_26);
  const next_state_part_34 = m.mux(next_state_part_7, m.lit(1, 3), m.mux(next_state_part_6, m.lit(2, 3), state));
  const next_state_part_35 = m.mux(next_state_part_10, m.lit(7, 3), m.mux(next_state_part_9, m.lit(0, 3), next_state_part_34));
  const next_state_part_36 = m.mux(next_state_part_1, m.lit(5, 3), m.mux(next_state_part, m.lit(6, 3), next_state_part_35));
  const next_state_part_37 = next_state_part_4.not();
  const next_state_part_38 = m.mux(next_state_part_37, m.mux(next_state_part_3, m.lit(4, 3), next_state_part_36), state);
  const next_state_part_39 = state.eq(m.lit(3, 3));
  const next_state_part_40 = m.mux(next_state_part_39, next_state_part_38, next_state_part_33);
  const next_state_part_41 = m.mux(next_state_part_9, m.lit(0, 3), m.mux(next_state_part_7, m.lit(1, 3), state));
  const next_state_part_42 = m.mux(next_state_part, m.lit(6, 3), m.mux(next_state_part_10, m.lit(7, 3), next_state_part_41));
  const next_state_part_43 = m.mux(next_state_part_3, m.lit(4, 3), m.mux(next_state_part_1, m.lit(5, 3), next_state_part_42));
  const next_state_part_44 = next_state_part_6.not();
  const next_state_part_45 = m.mux(next_state_part_44, m.mux(next_state_part_4, m.lit(3, 3), next_state_part_43), state);
  const next_state_part_46 = state.eq(m.lit(2, 3));
  const next_state_part_47 = m.mux(next_state_part_46, next_state_part_45, next_state_part_40);
  const next_state_part_48 = m.mux(next_state_part_10, m.lit(7, 3), m.mux(next_state_part_9, m.lit(0, 3), state));
  const next_state_part_49 = m.mux(next_state_part_1, m.lit(5, 3), m.mux(next_state_part, m.lit(6, 3), next_state_part_48));
  const next_state_part_50 = m.mux(next_state_part_4, m.lit(3, 3), m.mux(next_state_part_3, m.lit(4, 3), next_state_part_49));
  const next_state_part_51 = next_state_part_7.not();
  const next_state_part_52 = m.mux(next_state_part_51, m.mux(next_state_part_6, m.lit(2, 3), next_state_part_50), state);
  const next_state_part_53 = state.eq(m.lit(1, 3));
  const next_state_part_54 = m.mux(next_state_part_53, next_state_part_52, next_state_part_47);
  const next_state_part_55 = m.mux(next_state_part, m.lit(6, 3), m.mux(next_state_part_10, m.lit(7, 3), state));
  const next_state_part_56 = m.mux(next_state_part_3, m.lit(4, 3), m.mux(next_state_part_1, m.lit(5, 3), next_state_part_55));
  const next_state_part_57 = m.mux(next_state_part_6, m.lit(2, 3), m.mux(next_state_part_4, m.lit(3, 3), next_state_part_56));
  const next_state_part_58 = next_state_part_9.not();
  const next_state_part_59 = m.mux(next_state_part_58, m.mux(next_state_part_7, m.lit(1, 3), next_state_part_57), state);
  const next_state_part_60 = state.eq(m.lit(0, 3));
  m.at(source, 100, () => next_state.connect(m.mux(next_state_part_60, next_state_part_59, next_state_part_54)));

  const clk_clock = clk.asClock();
  const state_reg = m.reg("state_reg", 3, { clock: clk_clock, reset: rst.asAsyncReset(), init: 0 });
  m.dontTouch(state_reg);
  state.connect(state_reg);
  m.at(source, 88, () => state_reg.connect(next_state));
}));
