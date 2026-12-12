---
name: export-for-fab
description: Export a CircuitRecall project as a KiCad 10 project and the files a board house asks for: Gerbers, drill, pick-and-place, BOM, IPC-2581, ODB++ and a fab zip. Use when the user wants files to open in KiCad or send to JLCPCB, PCBWay or OSH Park.
---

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
