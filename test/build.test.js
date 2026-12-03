import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "../scripts/build.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const html = build();

test("dist/viewer.html is up to date with src/", () => {
  const dist = readFileSync(join(root, "dist", "viewer.html"), "utf8").replace(/\r\n/g, "\n");
  assert.equal(dist, html, "run `npm run build` and commit dist/");
});

test("bundle is a single small file with valid scripts", () => {
  assert.ok(Buffer.byteLength(html) < 140 * 1024, "bundle should stay lightweight");
  for (const m of html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)) new Function(m[1]);
  assert.ok(!/<link[^>]+href=|<script[^>]+src=/.test(html), "no external resources");
});

test("library build exports openSession", async () => {
  const js = readFileSync(join(root, "dist", "osv.js"), "utf8");
  assert.ok(Buffer.byteLength(js) < 160 * 1024);
  assert.match(js, /export function openSession/);
  const mod = await import("../dist/osv.js");
  assert.equal(typeof mod.openSession, "function");
});
