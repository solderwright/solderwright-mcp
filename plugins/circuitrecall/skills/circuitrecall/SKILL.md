---
name: circuitrecall
description: Use CircuitRecall MCP when the user wants to design, check, simulate, review or export a circuit or PCB with an AI agent, mentions CircuitRecall, circuit blocks, KiCad, Gerbers, or asks for a power supply, sensor interface, driver, amplifier or similar board section, or wants firmware simulation (nRF52840), autorouting or a 3D board view. Not for live prices or quotes.
---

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
