# CircuitRecall instructions

Paste this into your assistant's custom instructions, or the start of a chat, if your client has no skills support.

# CircuitRecall MCP

CircuitRecall gives you a catalog of circuit blocks and checks to run on them. You choose the blocks and name the nets between them. CircuitRecall checks what it can and hands back files. The user reviews the result and decides what to build.

Server: `https://mcp.circuitrecall.com/mcp`. No sign-in, no key. Free, with per-caller limits. If a limit is hit, the answer says how long to wait. Do not retry in a loop.

## The loop

1. `search_blocks` for what the user actually needs, one need at a time, then `get_block` on the best one or two. Read the badge, the warnings and the ports.
2. `edit_design` the blocks and join nets. See the `design-a-circuit` skill.
3. `check_design`, `check_design kind=dfm` and `check_design kind=fmea` for findings. See `check-and-review-a-board`.
4. `simulate_circuit` for bench results. See `simulate-and-read-results`.
5. `render_design` to show the sheet and board.
6. `export_files` for a KiCad 10 project and fab files. See `export-for-fab`.
7. Optional, all beta: `route_board` to route copper for the user to review, `simulate_firmware` to watch firmware boot on a model of the board (nRF52840 only), `render_design view=3d` for a GLB of the board.

`get_design_knowledge` has short notes on heat, USB-C Rd, I2C pull-ups, traces, what SPICE leaves out, and on routing: return paths, plane splits, trace angles, stubs, via inductance, guard traces, length matching, creepage and clearance. Use it before you guess.

On a board, `query_layout` answers what copper is at a point or along a path. `edit_design` can add, move and delete tracks, vias, zones and keepouts, and set a net class. `set_stackup` then `query_layout kind=impedance` estimates a microstrip, stripline, coplanar waveguide, diff pair, trace current or via. `check_design kind=score` is a per-net heuristic plus hard rules for antenna keepouts, edge connectors and mains spacing. None of these mean the board works, is safe, or is ready to build.

## Rules for what you tell the user

- Never say a design works, is ready to build, is verified, or is safe. Say what each check found and what it did not check.
- Every block carries a badge for how far it has been tested. Quote it, with its limits. None of the blocks have been built and measured.
- A passing simulation met the limits written next to that bench. It is a model.
- Findings and warnings go to the user in plain words, not buried.
- End with a reminder: review every sheet, check values against the datasheets of the parts you buy, and test before building or using anything.
- You are working for the user, and the user is responsible for any design they build or use. CircuitRecall is a tool, and results are only as good as the model driving it and the user's review.

## In beta

Firmware simulation, autoroute and a 3D board view are available to try.

- `simulate_firmware` is for nRF52840 boards for now. A clean run does not prove the firmware will work on real hardware. Say that plainly.
- `route_board` returns a route for the user to review. The route is a starting point and still needs a human, especially on power and high-current paths.
- `render_design view=3d` returns a GLB model of the board.

## Prices, quotes and bench data

- You can't get live prices or a board quote from CircuitRecall. The BOM from `export_files` has distributor search links, and `lookup_offers` returns search links for each part number. Give the user those links and let them check price and stock.
- `check_design kind=dfm` gives manufacturability notes for a fab house, not a price.
- No block has been built and measured. Quote the badge each block carries; never describe a block as bench-proven.

## Limits and housekeeping

- `get_block` is a preview: ports and ratings, specs, warnings, how far it was tested. Parts, values and nets come with a block once you place it in a project with `edit_design` or `edit_design`; after that `get_block` with the `project_id` gives the full block. Place as many blocks as the design needs. Search for the user's need first and open only the blocks you are seriously considering.
- Export files are kept about two hours. Projects are kept about seven days. Tell the user to download what they want to keep.
- Heavy checks (`check_design`, `simulate_circuit`, `export_files`, `render_design`) can return a job id on a cold start. Poll `get_job` instead of calling again.
- Boards come out as KiCad files, so the user can open the project and carry on by hand.

# Design a circuit from a request

## 1. Pin down the request

Ask only for what you cannot assume: input source and voltage, output voltage and current, any logic level or bus the sections must talk over. Write the numbers down before you search.

## 2. Pick blocks

- `search_blocks` with a short query describing the real need and, when you know them, `filters` to remove near misses. Search returns a few short summaries. Look at two or three of them, not one.
- `get_block` on the candidates you are seriously considering, not on every hit. Read the ports (voltage, current, logic level, analog range, bus), the warnings, the badge, and the bench limits.
- Prefer the block whose ports match the request. A value variant is an option on a block, not a new block.
- Blocks are building blocks, not whole boards. Expect to join several.

## 3. Compose

```json
{
  "blocks": [{ "id": "<block id from search>", "prefix": "IN" }, { "id": "<block id from search>", "prefix": "REG" }],
  "connections": [{ "name": "V5", "members": ["IN.<PORT>", "REG.<PORT>"] }],
  "common_gnd": true
}
```

- `prefix` gives each block its own reference namespace. Members are `PREFIX.PORT`.
- Typed ports on a joined net are checked: rail voltage and current, logic level, analog range, bus type. Mismatches come back as findings with a code such as `COMPAT.rail_voltage`.
- Copper between blocks is not routed. Say so when you show the result.
- The result carries a `project_id`. Keep it. Use `edit_design` (`add_block`, `remove_block`, `connect`, `disconnect`, `ack`) to edit it, `get_project` and `get_project view=diff` to look, `manage_project action=branch` and `manage_project action=revert` to try alternatives.

## 4. Read the findings

- Report every finding to the user. Do not hide a warning to make the answer tidy.
- A mismatch is a question, not always an error. Read the block with `get_block` before you decide a connection is wrong, and tell the user what you found.
- Fix the design with `edit_design`, then compose or check again. Do not argue with a finding.

## 5. Hand over

Summarize: the blocks, the nets, the findings, what was not checked. Then remind the user to review the sheet before building anything. Do not say the design works or is ready.

# Check and review a board

Pass either `project_id` (a composed project) or `block_id` (one block) to every tool below.

## Checks

- `check_design` runs KiCad ERC and DRC, then scores the JLCPCB, PCBWay and OSH Park profiles. Titles read `no ERC/DRC errors found` or `N ERC/DRC errors found`. That describes the check, not the design. Inter-block airwires are reported and are not finished routing. On a cold start it returns a job id: poll `get_job`.
- `check_design kind=dfm` gives manufacturability notes for one fab (`fab`: `jlcpcb-standard-2l`, `pcbway-standard-2l`, `oshpark-2l`). Some findings map to an `edit_design` patch. Geometry notes are not patches. It is not a quote.
- `check_design kind=fmea` has two stages. `stage` `design` reads the schematic. `stage` `layout` reads the board: current, spacing, return path, placement, assembly. Coverage is partial and the result says so. It is not a safety analysis.
- `query_layout` reports copper at a point or along a path, the nearest copper, overlaps, and pairs inside the clearance, with geometry you can move.
- `check_design kind=score` is a per-net heuristic. The number is not a pass. Hard rules cover antenna keepouts, edge connectors, and mains spacing. A qualified person still reviews mains.
- `query_layout kind=impedance` is a closed-form estimate after `set_stackup`. It is not a measurement.
- `render_design` returns SVGs of the schematic and the board for the chat. It is a picture of this sheet.

## Reviewing a board the user already has

- `import_board` takes a KiCad board as is, and Altium, Eagle, CADSTAR, PADS, FabMaster, PCAD and SolidWorks through KiCad's importer. The result lists what KiCad reported dropping. Pass `text` or `base64`. EasyEDA and schematic import are not available.
- Then run the checks above on what came in.

## How to report

1. Lead with what was found, in plain words. Counts first, then the findings that matter most.
2. For each finding: what it is, where, and the smallest change that would address it.
3. Say what was not checked: behavior, thermal limits, EMC, mechanical fit, anything outside the listed profiles.
4. Never write "passes", "clean design", "good to go" or "ready". "No ERC/DRC errors found" is the strongest claim the check supports.
5. Close by reminding the user to review the design and test before building or using it.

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

# Export for fab

## Before you export

1. Run `check_design` and `check_design kind=dfm` for the fab you will export for. Show the user what they found.
2. `export_files` refuses until high-level warnings are acknowledged. Show each one to the user and get their agreement. Then pass the categories in `ack`, or use an `edit_design` `ack` op. Never acknowledge a warning the user has not seen.

## Export

`export_files` with `project_id` or `block_id`, and `fab` set to `jlcpcb-standard-2l`, `pcbway-standard-2l` or `oshpark-2l` (default `oshpark-2l`).

You get a KiCad 10 project, Gerbers, drill files, pick-and-place, IPC-2581 and ODB++, a BOM (with a backup column when one was stored), distributor search links, upload CSVs and `fab-package.zip`. A cold start can return a job id: poll `get_job`.

## What to tell the user

- The BOM has part numbers. It has no prices and no stock. Live prices are not available yet. The search links only open a search.
- Copper between blocks is not routed by export. `route_board` (beta) can route it for the user to review. The route is a starting point and still needs a human, especially on power and high-current paths.
- The files are not a quote and the board has not been built.
- Files are kept about two hours. Tell the user to download them now.
- The project opens in KiCad 10, so they can keep editing by hand.

## Close

Remind the user to open the sheet, review every value against the datasheets, run their own checks in KiCad, and test before building or using anything. You are not saying the design is ready.
