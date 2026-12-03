import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import http from "node:http";
import { createServer } from "../bin/osv.mjs";
import { text } from "./fixture.js";

const get = (port, path, host) =>
  new Promise((res, rej) => {
    http.get({ host: "127.0.0.1", port, path, headers: host ? { host } : {} }, (r) => {
      let b = "";
      r.on("data", (d) => (b += d));
      r.on("end", () => res({ status: r.statusCode, body: b }));
    }).on("error", rej);
  });

test("server lists and serves sessions, and refuses everything else", async (t) => {
  const root = mkdtempSync(join(tmpdir(), "osv-root-"));
  mkdirSync(join(root, "2026"), { recursive: true });
  writeFileSync(join(root, "2026", "a.jsonl"), text);
  writeFileSync(join(root, "2026", "secret.txt"), "nope");
  writeFileSync(join(tmpdir(), "osv-outside.jsonl"), "{}");
  const server = createServer(root);
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  t.after(() => server.close());
  const port = server.address().port;

  const list = JSON.parse((await get(port, "/api/sessions")).body);
  assert.equal(list.length, 1);
  assert.equal(list[0].title, "fix the failing test");

  assert.equal((await get(port, "/api/session?id=" + encodeURIComponent(list[0].id))).status, 200);
  assert.equal((await get(port, "/api/session?id=" + encodeURIComponent("../osv-outside.jsonl"))).status, 403);
  assert.equal((await get(port, "/api/session?id=" + encodeURIComponent("2026/secret.txt"))).status, 403);
  assert.equal((await get(port, "/", "evil.example.com")).status, 403, "DNS-rebinding guard");
  assert.equal((await get(port, "/")).status, 200);
});

test("a folder argument lists only the jsonl files in that directory", async (t) => {
  const root = mkdtempSync(join(tmpdir(), "osv-shallow-"));
  mkdirSync(join(root, "nested"));
  writeFileSync(join(root, "top.jsonl"), text);
  writeFileSync(join(root, "notes.txt"), "skip");
  writeFileSync(join(root, "nested", "inner.jsonl"), text);
  const server = createServer(root, { shallow: true });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  t.after(() => server.close());
  const port = server.address().port;

  const list = JSON.parse((await get(port, "/api/sessions")).body);
  assert.deepEqual(list.map((s) => s.id), ["top.jsonl"]);
  assert.equal((await get(port, "/api/session?id=top.jsonl")).status, 200);
});
