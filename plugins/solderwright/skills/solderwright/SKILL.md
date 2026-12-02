---
name: solderwright
description: Use Solderwright MCP when the user wants to design, check, simulate, review or export a circuit or PCB with an AI agent, mentions Solderwright, circuit blocks, KiCad, Gerbers, or asks for a power supply, sensor interface, driver, amplifier or similar board section. Not for firmware, autorouting, live prices or quotes.
---

# Solderwright MCP

Solderwright gives you a catalog of circuit blocks and checks to run on them. You choose the blocks and name the nets between them. Solderwright checks what it can and hands back files. The user reviews the result and decides what to build.

Server: `https://mcp.solderwright.com/mcp`. No sign-in, no key. Free, with per-caller limits. If a limit is hit, the answer says how long to wait. Do not retry in a loop.

## The loop

1. `search_blocks` for what the user needs, then `get_block` on the best hits. Read the badge, the warnings and the ports.
2. `compose` the blocks and join nets. See the `design-a-circuit` skill.
3. `run_check`, `dfm_review` and `fmea` for findings. See `check-and-review-a-board`.
4. `simulate` for bench results. See `simulate-and-read-results`.
5. `render_views` to show the sheet and board.
6. `export` for a KiCad 10 project and fab files. See `export-for-fab`.

`get_design_knowledge` has short notes on heat, USB-C Rd, I2C pull-ups, traces and what SPICE leaves out. Use it before you guess.

## Rules for what you tell the user

- Never say a design works, is ready to build, is verified, or is safe. Say what each check found and what it did not check.
- Every block carries a badge for how far it has been tested. Quote it, with its limits. None of the blocks have been built and measured.
- A passing simulation met the limits written next to that bench. It is a model.
- Findings and warnings go to the user in plain words, not buried.
- End with a reminder: review every sheet, check values against the datasheets of the parts you buy, and test before building or using anything.
- You are working for the user, and the user is responsible for any design they build or use. Solderwright is a tool, and results are only as good as the model driving it and the user's review.

## Not available yet

Firmware simulation, autoroute, live distributor prices, quotes, a 3D view, and blocks that were built and measured. If a tool for one of these answers that it is not available, tell the user plainly. Do not invent output.

## Limits and housekeeping

- Export files are kept about two hours. Projects are kept about seven days. Tell the user to download what they want to keep.
- Heavy checks (`run_check`, `simulate`, `export`, `render_views`) can return a job id on a cold start. Poll `get_job` instead of calling again.
- Boards come out as KiCad files, so the user can open the project and carry on by hand.
