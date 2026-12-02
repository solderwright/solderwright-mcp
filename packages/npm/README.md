# solderwright-mcp

A small stdio bridge to the hosted Solderwright MCP server. Most clients can connect to `https://mcp.solderwright.com/mcp` directly. Use this only when a client can start a local command and nothing else.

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

Set `SOLDERWRIGHT_MCP_URL` or pass `--url` to point at another server. Requires Node.js 18 or later. No sign-in and no key.

Solderwright is a tool. Results are only as good as the AI model you connect and your own review, and you are responsible for any design you build or use.

Site: https://solderwright.com/ · Source: https://github.com/solderwright/solderwright-mcp
