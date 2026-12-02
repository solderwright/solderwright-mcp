---
name: check-and-review-a-board
description: Run and explain Solderwright checks on a composed project, a single block, or an imported board: ERC and DRC, fab rules for JLCPCB, PCBWay and OSH Park, DFM notes and failure-mode notes. Use when the user asks to check, review, audit or sanity-check a design or board.
---

# Check and review a board

Pass either `project_id` (a composed project) or `block_id` (one block) to every tool below.

## Checks

- `run_check` runs KiCad ERC and DRC, then scores the JLCPCB, PCBWay and OSH Park profiles. Titles read `no ERC/DRC errors found` or `N ERC/DRC errors found`. That describes the check, not the design. Inter-block airwires are reported and are not finished routing. On a cold start it returns a job id: poll `get_job`.
- `dfm_review` gives manufacturability notes for one fab (`fab`: `jlcpcb-standard-2l`, `pcbway-standard-2l`, `oshpark-2l`). Some findings map to an `apply_changes` patch. Geometry notes are not patches. It is not a quote.
- `fmea` lists open, short, wrong-value, overvoltage and missing-capacitor failure modes for the blocks chosen. Coverage is partial and the result says so. It is not a safety analysis.
- `render_views` returns SVGs of the schematic and the board for the chat. It is a picture of this sheet.

## Reviewing a board the user already has

- `import_board` takes a KiCad board as is, and Altium, Eagle, CADSTAR, PADS, FabMaster, PCAD and SolidWorks through KiCad's importer. The result lists what KiCad reported dropping. Pass `text` or `base64`. EasyEDA and schematic import are not available.
- Then run the checks above on what came in.

## How to report

1. Lead with what was found, in plain words. Counts first, then the findings that matter most.
2. For each finding: what it is, where, and the smallest change that would address it.
3. Say what was not checked: behavior, thermal limits, EMC, mechanical fit, anything outside the listed profiles.
4. Never write "passes", "clean design", "good to go" or "ready". "No ERC/DRC errors found" is the strongest claim the check supports.
5. Close by reminding the user to review the design and test before building or using it.
