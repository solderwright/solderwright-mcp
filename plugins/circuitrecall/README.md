# CircuitRecall plugin

Adds the CircuitRecall MCP server and five skills for designing, checking, simulating and exporting circuits.

Server: `https://mcp.circuitrecall.com/mcp`. No sign-in and no key. Setup for other tools: https://circuitrecall.com/connect/

CircuitRecall is a tool. Results are only as good as the AI model you connect and your own review, and you are responsible for any design you build or use.

## Claude Code

```
claude --plugin-dir ./plugins/circuitrecall
```

Or add only the server:

```
claude mcp add --transport http circuitrecall https://mcp.circuitrecall.com/mcp
```

## Grok Build

From the folder that contains `circuitrecall/`:

```
grok plugin install ./circuitrecall --trust
```

## Cursor

Install from the marketplace once listed, or add the server in `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "circuitrecall": {
      "url": "https://mcp.circuitrecall.com/mcp"
    }
  }
}
```
