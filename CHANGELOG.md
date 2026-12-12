# Changelog

## 0.3.0 — 2026-12-11

Fewer, clearer tools. The 41 tools are now 19, each named `verb_noun` and each with an output schema, so agents pick the right one more often.

- Related tools are merged: `manage_project` starts, branches, reverts and deletes projects; `get_project` shows state, revisions, a diff, or a list of your projects; `edit_design`, `check_design`, `query_layout`, `render_design`, `export_files`, `simulate_circuit`, `route_board` and the three bench tools cover the rest.
- New: list your projects, see every revision of a project, and delete a project you no longer need.
- The old tool names still work, so existing setups and prompts keep running.

## 0.2.0 — 2026-12-11

- SolderWright is now **CircuitRecall**. Same server, same tools, new name.
- New server address: `https://mcp.circuitrecall.com/mcp`. The old `https://mcp.solderwright.com/mcp` keeps answering for now, so existing setups don't break, but please switch.
- The npm bridge is now `circuitrecall-mcp` (`npx -y circuitrecall-mcp`). `solderwright-mcp` will be deprecated once the new package is live.
- Plugins, skills and bundles are renamed to `circuitrecall`. `dist/solderwright-mcp.js` stays as a copy of the new bridge so old links keep working.
- Registry name: `com.circuitrecall/circuitrecall`.

## 0.1.6 — 2026-12-08

The hosted catalog has 1,136 blocks, and the older custom lithium charger blocks were removed. FMEA can now check a routed layout: return paths, ESP32 antenna keepouts, the saved stackup, and SPICE fault injection. Routing adds constraints, coupled microstrip, zones, skew, and layer export. The bench can cross-probe schematic nets and measure the board. Placement is faster. The `solderwright-mcp` bridge is now on npm (`npx -y solderwright-mcp`) and is published from GitHub Actions with provenance.

## 0.1.5 — 2026-12-02

Search embeddings were rebuilt from the updated typical-use text so semantic ranking actually uses it. Queries like "fast control output", "fast 24 V sinking output", and "switch a load from a GPIO" now rank low-side MOSFET, load-switch, and SSR blocks first; "3.3 V regulator from USB 5 V" ranks the 3.3 V LDO first, and "buck 5 V to 3.3 V" ranks bucks first. The ten common-need spot checks and the MCU queries still hold.

Mains-net classification uses the block's port types and net roles, not name prefixes: `AC_LED` is not a mains net.

Autoroute is capped at about two minutes. If Freerouting cannot finish, the tool returns the partial board and a list of unrouted nets instead of hanging. Board outlines now have an 8 mm margin and wider channels between blocks so the router has room to work.

## 0.1.4 — 2026-12-02

Hotfix. Search ranks MCU modules first for Wi-Fi / ESP32 / Bluetooth queries, labels each hit exact / adaptable / reference, and states the gap on a near match. Compose accepts bare block ids, publishes a typed input schema, and returns field-level errors. Required ports (power, ground, control) that are left open are errors with a suggested connection; export warns loudly if they remain. Bench stand-in parts on mains / high-voltage blocks are flagged in get_block, compose, and the export BOM. Mains-class nets that sit near low-voltage nets with only the default 0.16 mm net class get a high-severity finding; clearance and creepage are not verified. Check results say whether they cover a catalog block, the assembled project at a revision, or a routed layout. get_state and export list missing deliverables so a single-block reference is not a finished design. FMEA advice and coverage text are honest: the tool reads blocks only and does not check layout traces.


## 0.1.3 — 2026-12-02

Hotfix. `search_blocks` uses real semantic search (BAAI bge-small-en-v1.5, MIT) with a lexical fallback. Work tools that can return a job id no longer open a UI preview; agents call `show_views`, `show_simulation`, or `show_3d` when the user should see the design. The official playbook is in server instructions, the `design_workflow` prompt, and `get_design_knowledge` topic `design-workflow`. FMEA is run twice: a design-phase pass after compose/simulate, and a layout pass after autoroute, each with a test-and-fix loop. Final answers must link our export files, not a document the agent wrote.

## 0.1.2 — 2026-12-02

Hotfix. `render_views` now returns the schematic SVG as well as the board, including larger composed sheets. Downloadable file URLs are included in the tool result.

## 0.1.1 — 2026-12-01

Hotfix. Search and other agent work tools no longer open a visual preview (that preview was timing out and the agent was left with no files). `render_views`, `simulate` and `render_3d` still show a view when the agent wants the user to see the design. `export` also shows a final view and, more importantly, always returns downloadable URLs for the KiCad project, BOM, netlist and (when ready) Gerbers. `get_job` waits for a running job instead of returning at once. Tool text includes the file URLs, so results are not only in the preview.

## 0.1.0 — 2026-12-01


- First public release of the plugins, skills and `solderwright-mcp` stdio bridge.
- Points at the hosted MCP at `https://mcp.solderwright.com/mcp`. No sign-in and no key.
