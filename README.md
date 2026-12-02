# Solderwright

Tell your AI the circuit you need. Solderwright gives it a catalog of circuit blocks, then checks, simulation and KiCad files for you to review.

**Website:** [solderwright.com](https://solderwright.com/) · **Connect / install:** [solderwright.com/connect](https://solderwright.com/connect/)

**Server:** `https://mcp.solderwright.com/mcp` — no sign-in, no API key. Free, with per-caller rate limits.

Solderwright is a tool. It does not say a design works, is ready to build, or is safe to use. Results are only as good as the model you connect and your own review. You remain responsible for any design you build or use. Open the files in KiCad, check values against the datasheets of the parts you buy, and test before building or using anything.

This repository is the **public plugins, skills and stdio bridge** only. The hosted design server stays private.

> The GitHub account and repository names `solderwright/solderwright-mcp` are the intended public home. They are placeholders until that account exists and this repo is pushed.

## Install Solderwright

Solderwright is a hosted MCP server. There is no sign-in and no API key.

**Server address:** `https://mcp.solderwright.com/mcp`

Connect it to your AI app, describe the circuit you need, then review the checks, simulation and files it returns.

### Cursor

[Add to Cursor](cursor://anysphere.cursor-deeplink/mcp/install?name=solderwright&config=eyJ1cmwiOiJodHRwczovL21jcC5zb2xkZXJ3cmlnaHQuY29tL21jcCJ9), or add this to `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "solderwright": {
      "url": "https://mcp.solderwright.com/mcp"
    }
  }
}
```

A Cursor plugin (skills + server) lives in [`plugins/solderwright/`](plugins/solderwright/).

### VS Code and GitHub Copilot

Add this to `.vscode/mcp.json`:

```json
{
  "servers": {
    "solderwright": {
      "type": "http",
      "url": "https://mcp.solderwright.com/mcp"
    }
  }
}
```

### Claude Code

```bash
claude mcp add --transport http solderwright https://mcp.solderwright.com/mcp
```

A plugin zip with skills is in [`dist/solderwright-claude-code.zip`](dist/solderwright-claude-code.zip). Or:

```bash
claude --plugin-dir ./plugins/solderwright
```

### Claude Desktop and claude.ai

Add a custom connector with the server address above and no authentication. Or install the [Claude Desktop extension (`.mcpb`)](dist/solderwright.mcpb). The extension needs Node.js 18 or later.

### ChatGPT and Codex

Where your plan allows custom connectors, add one with the server address and no authentication. A sideload zip for Codex is in [`dist/solderwright-chatgpt.zip`](dist/solderwright-chatgpt.zip).

### Grok

On grok.com, add a custom connector with the server address and no authentication. In Grok Build, use the [plugin zip](dist/solderwright-grok.zip) or:

```toml
[mcp_servers.solderwright]
url = "https://mcp.solderwright.com/mcp"
```

Unzip, then run `grok plugin install ./solderwright --trust`.

### Gemini CLI

```bash
gemini mcp add --transport http solderwright https://mcp.solderwright.com/mcp
```

### Windsurf

```json
{
  "mcpServers": {
    "solderwright": {
      "serverUrl": "https://mcp.solderwright.com/mcp"
    }
  }
}
```

### Cline

Open MCP Servers, then Configure MCP Servers, and add a remote server with `https://mcp.solderwright.com/mcp`.

### Clients that only start a local command

```bash
npx -y solderwright-mcp
```

```json
{
  "mcpServers": {
    "solderwright": {
      "command": "npx",
      "args": ["-y", "solderwright-mcp"]
    }
  }
}
```

Until the package is on npm, download [`dist/solderwright-mcp.js`](dist/solderwright-mcp.js) and run `node solderwright-mcp.js` (Node.js 18 or later).

### Skills pack

[`dist/solderwright-skills.zip`](dist/solderwright-skills.zip) — five skills for clients that read `SKILL.md` files. SHA-256 checksums are in [`dist/SHA256SUMS`](dist/SHA256SUMS).

The service is free, with per-caller rate limits. If a limit is hit, wait the stated time; do not retry in a loop.

## What's in this repo

| Path | What it is |
|---|---|
| `packages/npm/` | Source of the `solderwright-mcp` stdio bridge (the npm package) |
| `packages/bridge/` | Same bridge, used inside the `.mcpb` |
| `packages/mcpb/` | Claude Desktop extension manifest |
| `packages/claude-code/` | Claude Code plugin manifest |
| `packages/chatgpt/` | ChatGPT / Codex sideload plugin |
| `packages/grok/` | Grok Build plugin |
| `packages/skills/` | The five skills |
| `plugins/solderwright/` | Combined plugin (skills + MCP pointer) for Cursor, Claude and Grok |
| `clients/` | Copy-paste configs for Cursor, VS Code, Windsurf and Gemini CLI |
| `dist/` | Built `.mcpb`, plugin zips, the bridge script and checksums |
| `server.json` | Official MCP Registry manifest for `com.solderwright/solderwright` |

Rebuild the zips with `python3 scripts/build-packages.py`.

## License

MIT. See [LICENSE](LICENSE). Security reports: [SECURITY.md](SECURITY.md) or info@solderwright.com.

Docs: [solderwright.com/docs](https://solderwright.com/docs/) · Privacy: [solderwright.com/privacy](https://solderwright.com/privacy/) · Terms: [solderwright.com/terms](https://solderwright.com/terms/)
