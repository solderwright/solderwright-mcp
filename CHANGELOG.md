# Changelog

## 0.1.2 — 2026-12-02

Hotfix. `render_views` now returns the schematic SVG as well as the board, including larger composed sheets. Downloadable file URLs are included in the tool result.

## 0.1.1 — 2026-12-01

Hotfix. Search and other agent work tools no longer open a visual preview (that preview was timing out and the agent was left with no files). `render_views`, `simulate` and `render_3d` still show a view when the agent wants the user to see the design. `export` also shows a final view and, more importantly, always returns downloadable URLs for the KiCad project, BOM, netlist and (when ready) Gerbers. `get_job` waits for a running job instead of returning at once. Tool text includes the file URLs, so results are not only in the preview.

## 0.1.0 — 2026-12-01


- First public release of the plugins, skills and `solderwright-mcp` stdio bridge.
- Points at the hosted MCP at `https://mcp.solderwright.com/mcp`. No sign-in and no key.
