# Solderwright for Grok Build

Adds the Solderwright MCP server and five skills for designing, checking, simulating and exporting circuits.

Unzip, then from the folder that contains `solderwright/`:

```
grok plugin install ./solderwright --trust
```

Or add the server alone to your `config.toml`:

```
[mcp_servers.solderwright]
url = "https://mcp.solderwright.com/mcp"
```

On grok.com, add a custom connector with `https://mcp.solderwright.com/mcp` and no authentication. Setup for other tools: https://solderwright.com/connect/

Solderwright is a tool. Results are only as good as the AI model you connect and your own review, and you are responsible for any design you build or use.
