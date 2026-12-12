---
name: simulate-and-read-results
description: Run CircuitRecall SPICE benches and explain the results: corner runs, margin and waveforms. Use when the user wants to see how a circuit behaves, asks for simulation, tolerance or temperature results, or wants to compare block choices.
---

# Simulate and read results

`simulate_circuit` runs each block's ngspice bench with `project_id` or `block_id`.

## What it runs

- Nominal values.
- Passive corners at plus and minus 1 percent.
- Four Monte Carlo samples.
- 0 °C and 85 °C when the bench has a transistor.

The title reads like `N of N corner runs passed. Worst margin 0.3.` It counts runs against the limits written for that bench.

## Reading it

- `margin` is the smallest fraction of a limit window still left. Positive means inside the window. Negative means outside it. A margin of 0.05 is thin. A margin of 0.4 is roomy. Say which.
- Each bench lists what was measured and the limit. Quote the measurement, not just pass or fail.
- `waveform_svg` is a trace for the chat. A DC bench shows a flat line, and that is correct. A transient bench should move.
- A failed corner is useful. Tell the user which corner failed and by how much.

## What to say, and not say

- These are models. Parts have tolerances, layout adds parasitics, and the bench leaves things out. `get_design_knowledge` with "what SPICE leaves out" explains the usual gaps.
- Do not say the circuit works because a simulation passed. Say the simulated bench met its limits.
- Every block's badge says how far it has been tested. Mention it when the model is marked limited.
- The simulation covers each block's own bench. It does not simulate the composed board end to end unless the result says it did.
- Rate limits are tight for this tool. If you are told to wait, wait. Do not loop.
- Firmware simulation is in beta, for nRF52840 boards for now. Use `simulate_firmware` when the user asks. A clean run does not prove the firmware will work on real hardware. Say that plainly.

Finish by reminding the user to check values against the datasheets and test a built board before relying on any result.
