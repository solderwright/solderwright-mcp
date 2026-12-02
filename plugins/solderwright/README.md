# Solderwright plugin

Adds the Solderwright MCP server and five skills for designing, checking, simulating and exporting circuits.

Server: `https://mcp.solderwright.com/mcp`. No sign-in and no key. Setup for other tools: https://solderwright.com/connect/

Solderwright is a tool. Results are only as good as the AI model you connect and your own review, and you are responsible for any design you build or use.

## Claude Code

```
claude --plugin-dir ./plugins/solderwright
```

Or add only the server:

```
claude mcp add --transport http solderwright https://mcp.solderwright.com/mcp
```

## Grok Build

From the folder that contains `solderwright/`:

```
grok plugin install ./solderwright --trust
```

## Cursor

Install from the marketplace once listed, or add the server in `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "solderwright": {
      "url": "https://mcp.solderwright.com/mcp"
    }
  }
}
```
