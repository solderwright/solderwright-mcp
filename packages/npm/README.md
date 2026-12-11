# circuitrecall-mcp

A small stdio bridge to the public CircuitRecall MCP server. Most clients can connect to `https://mcp.circuitrecall.com/mcp` directly. Use this only when a client can start a local command and nothing else.

Not published to npm yet. Until then, download `circuitrecall-mcp.js` from https://circuitrecall.com/connect/ and run `node circuitrecall-mcp.js`.

```json
{ "mcpServers": { "circuitrecall": { "command": "node", "args": ["/path/to/circuitrecall-mcp.js"] } } }
```

Set `CIRCUITRECALL_MCP_URL` or pass `--url` to point at another server. Requires Node.js 18 or later. No sign-in and no key.

CircuitRecall is a tool. Results are only as good as the AI model you connect and your own review, and you are responsible for any design you build or use.
