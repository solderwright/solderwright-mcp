#!/usr/bin/env node
// CircuitRecall MCP stdio bridge. MIT License.
// Forwards JSON-RPC between a local MCP client (stdio) and the CircuitRecall server over HTTP.
// It holds no design logic and no secrets. Use it for clients that can only start a local command.
// Newline-delimited JSON is the MCP stdio transport. Content-Length framing is also understood.
import { stdin, stdout, stderr } from "node:process";

const VERSION = "0.1.0";
const DEFAULT_URL = "https://mcp.circuitrecall.com/mcp";

function targetUrl() {
  const i = process.argv.indexOf("--url");
  if (i >= 0 && process.argv[i + 1]) return process.argv[i + 1];
  return process.env.CIRCUITRECALL_MCP_URL || process.env.SOLDERWRIGHT_MCP_URL || DEFAULT_URL;
}

const url = targetUrl();
let sessionId = null;
let framing = "line";

function send(message) {
  const json = JSON.stringify(message);
  if (framing === "line") {
    stdout.write(json + "\n");
    return;
  }
  const body = Buffer.from(json, "utf8");
  stdout.write(`Content-Length: ${body.length}\r\n\r\n`);
  stdout.write(body);
}

function fromReply(text, contentType) {
  if (contentType.includes("text/event-stream")) {
    const out = [];
    for (const block of text.split(/\n\n/)) {
      const data = block.split("\n").filter((l) => l.startsWith("data:")).map((l) => l.slice(5).trimStart()).join("\n");
      if (!data) continue;
      try { out.push(JSON.parse(data)); } catch { /* keepalive */ }
    }
    return out;
  }
  const parsed = JSON.parse(text);
  return Array.isArray(parsed) ? parsed : [parsed];
}

async function forward(message) {
  const headers = {
    "content-type": "application/json",
    accept: "application/json, text/event-stream",
    "user-agent": `circuitrecall-mcp-bridge/${VERSION}`,
  };
  if (sessionId) headers["mcp-session-id"] = sessionId;
  const res = await fetch(url, { method: "POST", headers, body: JSON.stringify(message) });
  const sid = res.headers.get("mcp-session-id");
  if (sid) sessionId = sid;
  const text = await res.text();
  const isRequest = message && message.id !== undefined;
  if (!isRequest) return [];
  if (!text.trim()) return [{ jsonrpc: "2.0", id: message.id, error: { code: -32000, message: `empty reply from ${url} (HTTP ${res.status})` } }];
  try {
    return fromReply(text, res.headers.get("content-type") || "");
  } catch (e) {
    return [{ jsonrpc: "2.0", id: message.id, error: { code: -32000, message: `bad reply from ${url} (HTTP ${res.status})` } }];
  }
}

async function handle(message) {
  try {
    for (const reply of await forward(message)) send(reply);
  } catch (e) {
    if (message && message.id !== undefined) {
      send({ jsonrpc: "2.0", id: message.id, error: { code: -32000, message: String((e && e.message) || e).slice(0, 300) } });
    } else {
      stderr.write(`circuitrecall-mcp: ${String((e && e.message) || e)}\n`);
    }
  }
}

function parseLine(text) {
  let message;
  try { message = JSON.parse(text); } catch {
    send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "parse error" } });
    return;
  }
  handle(message);
}

let buf = Buffer.alloc(0);
stdin.on("data", (chunk) => {
  buf = Buffer.concat([buf, chunk]);
  for (;;) {
    const head = buf.subarray(0, 32).toString("utf8").replace(/^\s+/, "");
    if (/^content-length\s*:/i.test(head)) {
      framing = "header";
      const crlf = buf.indexOf("\r\n\r\n");
      const lf = buf.indexOf("\n\n");
      const end = crlf >= 0 ? crlf : lf;
      const sep = crlf >= 0 ? 4 : 2;
      if (end < 0) break;
      const m = /content-length:\s*(\d+)/i.exec(buf.subarray(0, end).toString("utf8"));
      const start = end + sep;
      if (!m) { buf = buf.subarray(start); continue; }
      const len = Number(m[1]);
      if (buf.length < start + len) break;
      const json = buf.subarray(start, start + len).toString("utf8");
      buf = buf.subarray(start + len);
      parseLine(json);
      continue;
    }
    const nl = buf.indexOf("\n");
    if (nl < 0) break;
    const line = buf.subarray(0, nl).toString("utf8").replace(/\r$/, "");
    buf = buf.subarray(nl + 1);
    if (line.trim()) { framing = "line"; parseLine(line); }
  }
});
stdin.on("end", () => process.exit(0));
stdin.resume();
