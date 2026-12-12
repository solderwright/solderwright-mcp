---
name: check-and-review-a-board
description: Run and explain CircuitRecall checks on a composed project, a single block, or an imported board: ERC and DRC, fab rules for JLCPCB, PCBWay and OSH Park, DFM notes and failure-mode notes. Use when the user asks to check, review, audit or sanity-check a design or board.
---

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
