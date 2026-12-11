# CircuitRecall for Grok Build

Adds the CircuitRecall MCP server and five skills for designing, checking, simulating and exporting circuits.

Unzip, then from the folder that contains `circuitrecall/`:

```
grok plugin install ./circuitrecall --trust
```

Or add the server alone to your `config.toml`:

```
[mcp_servers.circuitrecall]
url = "https://mcp.circuitrecall.com/mcp"
```

On grok.com, add a custom connector with `https://mcp.circuitrecall.com/mcp` and no authentication. Setup for other tools: https://circuitrecall.com/connect/

CircuitRecall is a tool. Results are only as good as the AI model you connect and your own review, and you are responsible for any design you build or use.
