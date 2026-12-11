#!/usr/bin/env node
import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const files = [
  "server.json",
  "packages/npm/package.json",
  "packages/mcpb/manifest.json",
  "packages/mcpb/package.json",
  "packages/chatgpt/plugin.json",
  "packages/chatgpt/mcp.json",
  "packages/claude-code/.claude-plugin/plugin.json",
  "packages/claude-code/.mcp.json",
  "packages/grok/.grok-plugin/plugin.json",
  "packages/grok/.mcp.json",
  "plugins/circuitrecall/plugin.json",
  "plugins/circuitrecall/mcp.json",
  "plugins/circuitrecall/.claude-plugin/plugin.json",
  "plugins/circuitrecall/.cursor-plugin/plugin.json",
  "plugins/circuitrecall/.grok-plugin/plugin.json",
  ".cursor-plugin/marketplace.json",
  "clients/cursor/mcp.json",
  "clients/vscode/mcp.json",
  "clients/windsurf/mcp.json",
];

let failed = 0;
for (const rel of files) {
  const p = join(root, rel);
  if (!existsSync(p)) {
    console.error(`missing ${rel}`);
    failed++;
    continue;
  }
  try {
    const obj = JSON.parse(readFileSync(p, "utf8"));
    if (rel.endsWith("server.json")) {
      if (obj.name !== "com.circuitrecall/circuitrecall") throw new Error("bad registry name");
      if (typeof obj.description === "string" && obj.description.length > 100) throw new Error("description > 100");
    }
    if (rel.endsWith("package.json") && rel.includes("npm")) {
      if (obj.name !== "circuitrecall-mcp") throw new Error("npm name");
    }
    if (rel.endsWith("manifest.json")) {
      if (obj.server?.entry_point !== "server/circuitrecall-mcp.js") throw new Error("mcpb entry_point");
    }
    const blob = JSON.stringify(obj);
    if (/JOB_SECRET|KEY_SALT|BEGIN [A-Z ]*PRIVATE KEY|mail\.grokbot/i.test(blob)) {
      throw new Error("forbidden string in manifest");
    }
    console.log(`ok ${rel}`);
  } catch (e) {
    console.error(`fail ${rel}: ${e.message || e}`);
    failed++;
  }
}
if (failed) process.exit(1);
console.log(`validated ${files.length} manifests`);
