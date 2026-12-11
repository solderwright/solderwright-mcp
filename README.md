# CircuitRecall

Tell your AI the circuit you need. CircuitRecall gives it a catalog of circuit blocks, then checks, simulation and KiCad files for you to review.

**Website:** [circuitrecall.com](https://circuitrecall.com/) · **Connect / install:** [circuitrecall.com/connect](https://circuitrecall.com/connect/)

**Server:** `https://mcp.circuitrecall.com/mcp` — no sign-in, no API key. Free, with per-caller rate limits.

CircuitRecall is a tool. It does not say a design works, is ready to build, or is safe to use. Results are only as good as the model you connect and your own review. You remain responsible for any design you build or use. Open the files in KiCad, check values against the datasheets of the parts you buy, and test before building or using anything.

This repository is the **public plugins, skills and stdio bridge** only. The hosted design server stays private.

**Formerly SolderWright.** If you set it up under the old name, swap `https://mcp.solderwright.com/mcp` for `https://mcp.circuitrecall.com/mcp` and `solderwright-mcp` for `circuitrecall-mcp`. The old address still works for now.


## Install CircuitRecall

CircuitRecall is a hosted MCP server. There is no sign-in and no API key.

**Server address:** `https://mcp.circuitrecall.com/mcp`

Connect it to your AI app, describe the circuit you need, then review the checks, simulation and files it returns.

### Cursor

[Add to Cursor](cursor://anysphere.cursor-deeplink/mcp/install?name=circuitrecall&config=eyJ1cmwiOiJodHRwczovL21jcC5zb2xkZXJ3cmlnaHQuY29tL21jcCJ9), or add this to `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "circuitrecall": {
      "url": "https://mcp.circuitrecall.com/mcp"
    }
  }
}
```

A Cursor plugin (skills + server) lives in [`plugins/circuitrecall/`](plugins/circuitrecall/).

### VS Code and GitHub Copilot

Add this to `.vscode/mcp.json`:

```json
{
  "servers": {
    "circuitrecall": {
      "type": "http",
      "url": "https://mcp.circuitrecall.com/mcp"
    }
  }
}
```

### Claude Code

```bash
claude mcp add --transport http circuitrecall https://mcp.circuitrecall.com/mcp
```

A plugin zip with skills is in [`dist/circuitrecall-claude-code.zip`](dist/circuitrecall-claude-code.zip). Or:

```bash
claude --plugin-dir ./plugins/circuitrecall
```

### Claude Desktop and claude.ai

Add a custom connector with the server address above and no authentication. Or install the [Claude Desktop extension (`.mcpb`)](dist/circuitrecall.mcpb). The extension needs Node.js 18 or later.

### ChatGPT and Codex

Where your plan allows custom connectors, add one with the server address and no authentication. A sideload zip for Codex is in [`dist/circuitrecall-chatgpt.zip`](dist/circuitrecall-chatgpt.zip).

### Grok

On grok.com, add a custom connector with the server address and no authentication. In Grok Build, use the [plugin zip](dist/circuitrecall-grok.zip) or:

```toml
[mcp_servers.circuitrecall]
url = "https://mcp.circuitrecall.com/mcp"
```

Unzip, then run `grok plugin install ./circuitrecall --trust`.

### Gemini CLI

```bash
gemini mcp add --transport http circuitrecall https://mcp.circuitrecall.com/mcp
```

### Windsurf

```json
{
  "mcpServers": {
    "circuitrecall": {
      "serverUrl": "https://mcp.circuitrecall.com/mcp"
    }
  }
}
```

### Cline

Open MCP Servers, then Configure MCP Servers, and add a remote server with `https://mcp.circuitrecall.com/mcp`.

### Clients that only start a local command

```bash
npx -y circuitrecall-mcp
```

```json
{
  "mcpServers": {
    "circuitrecall": {
      "command": "npx",
      "args": ["-y", "circuitrecall-mcp"]
    }
  }
}
```

Until the package is on npm, download [`dist/circuitrecall-mcp.js`](dist/circuitrecall-mcp.js) and run `node circuitrecall-mcp.js` (Node.js 18 or later).

### Skills pack

[`dist/circuitrecall-skills.zip`](dist/circuitrecall-skills.zip) — five skills for clients that read `SKILL.md` files. SHA-256 checksums are in [`dist/SHA256SUMS`](dist/SHA256SUMS).

The service is free, with per-caller rate limits. If a limit is hit, wait the stated time; do not retry in a loop.

## What's in this repo

| Path | What it is |
|---|---|
| `packages/npm/` | Source of the `circuitrecall-mcp` stdio bridge (the npm package) |
| `packages/bridge/` | Same bridge, used inside the `.mcpb` |
| `packages/mcpb/` | Claude Desktop extension manifest |
| `packages/claude-code/` | Claude Code plugin manifest |
| `packages/chatgpt/` | ChatGPT / Codex sideload plugin |
| `packages/grok/` | Grok Build plugin |
| `packages/skills/` | The five skills |
| `plugins/circuitrecall/` | Combined plugin (skills + MCP pointer) for Cursor, Claude and Grok |
| `clients/` | Copy-paste configs for Cursor, VS Code, Windsurf and Gemini CLI |
| `dist/` | Built `.mcpb`, plugin zips, the bridge script and checksums |
| `server.json` | Official MCP Registry manifest for `com.circuitrecall/circuitrecall` |

Rebuild the zips with `python3 scripts/build-packages.py`.

## License

MIT. See [LICENSE](LICENSE). Security reports: [SECURITY.md](SECURITY.md) or info@circuitrecall.com.

Docs: [circuitrecall.com/docs](https://circuitrecall.com/docs/) · Privacy: [circuitrecall.com/privacy](https://circuitrecall.com/privacy/) · Terms: [circuitrecall.com/terms](https://circuitrecall.com/terms/)
