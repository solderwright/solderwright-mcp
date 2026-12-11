#!/usr/bin/env node
// Stdio smoke test: start the bridge, initialize, list tools, call search_blocks against the public MCP.
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const bridge = join(root, "packages/npm/circuitrecall-mcp.js");
const url = process.env.CIRCUITRECALL_MCP_URL || process.env.SOLDERWRIGHT_MCP_URL || "https://mcp.circuitrecall.com/mcp";

const child = spawn(process.execPath, [bridge, "--url", url], {
  stdio: ["pipe", "pipe", "inherit"],
});

let buf = "";
const pending = new Map();
let nextId = 1;

function send(method, params) {
  const id = nextId++;
  child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id, method, params }) + "\n");
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error(`timeout waiting for ${method}`)), 30000);
    pending.set(id, (msg) => {
      clearTimeout(t);
      if (msg.error) reject(new Error(`${method}: ${JSON.stringify(msg.error)}`));
      else resolve(msg.result);
    });
  });
}

child.stdout.setEncoding("utf8");
child.stdout.on("data", (chunk) => {
  buf += chunk;
  for (;;) {
    const n = buf.indexOf("\n");
    if (n < 0) break;
    const line = buf.slice(0, n).trim();
    buf = buf.slice(n + 1);
    if (!line) continue;
    let msg;
    try { msg = JSON.parse(line); } catch { continue; }
    const fn = pending.get(msg.id);
    if (fn) {
      pending.delete(msg.id);
      fn(msg);
    }
  }
});

child.on("exit", (code) => {
  if (pending.size) {
    console.error(`bridge exited ${code} with pending requests`);
    process.exit(1);
  }
});

try {
  const init = await send("initialize", {
    protocolVersion: "2025-03-26",
    capabilities: {},
    clientInfo: { name: "circuitrecall-smoke", version: "0.1.0" },
  });
  const info = init.serverInfo || {};
  if (String(info.name).toLowerCase() !== "circuitrecall") throw new Error(`unexpected server name ${info.name}`);
  if (!info.version) throw new Error("missing serverInfo.version");
  child.stdin.write(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) + "\n");
  const listed = await send("tools/list", {});
  const names = (listed.tools || []).map((t) => t.name);
  if (!names.includes("search_blocks")) throw new Error(`search_blocks missing, got ${names.join(",")}`);
  const search = await send("tools/call", { name: "search_blocks", arguments: { query: "voltage divider" } });
  const text = JSON.stringify(search);
  if (search.isError || !/"hits"/.test(text)) throw new Error("search_blocks returned no hits");
  console.log(`ok: ${info.name} ${info.version}, ${names.length} tools, search_blocks answered`);
  child.stdin.end();
  child.kill();
  process.exit(0);
} catch (e) {
  console.error(String(e && e.message ? e.message : e));
  child.kill();
  process.exit(1);
}
