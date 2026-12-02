# Solderwright for Claude Code

Adds the Solderwright MCP server and five skills for designing, checking, simulating and exporting circuits.

Try it for one session from the unzipped folder:

```
claude --plugin-dir ./solderwright
```

Or add only the server:

```
claude mcp add --transport http solderwright https://mcp.solderwright.com/mcp
```

No sign-in and no key. Setup for other tools: https://solderwright.com/connect/

Solderwright is a tool. Results are only as good as the AI model you connect and your own review, and you are responsible for any design you build or use.
