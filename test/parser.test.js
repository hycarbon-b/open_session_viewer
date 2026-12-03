import test from "node:test";
import assert from "node:assert/strict";
import { parseText, createParser, summarizeHead } from "../src/parser.js";
import { text, lines } from "./fixture.js";

test("parses messages, reasoning, calls and turn info", () => {
  const { items, meta, turnInfo } = parseText(text);
  assert.equal(meta.id, "sess-1");
  assert.equal(meta.cwd, "/w");
  assert.equal(meta.badLines, 1);
  const kinds = items.map((i) => i.kind);
  assert.deepEqual(kinds, ["turn", "user", "reasoning", "call", "call", "call", "call", "assistant"]);
  const user = items.find((i) => i.kind === "user");
  assert.equal(user.text, "fix the failing test");
  const calls = items.filter((i) => i.kind === "call");
  assert.equal(calls[0].command, "rg foo src");
  assert.equal(calls[0].output.exit, 1);
  assert.deepEqual(calls[2].files.map((f) => f.path), ["a.txt"]);
  assert.equal(turnInfo[1].end, "complete");
  assert.equal(turnInfo[1].dur, 12000);
});

test("dedupes the same message arriving through both channels", () => {
  const ev = JSON.stringify({ type: "event_msg", payload: { type: "agent_message", message: "Fixed it." } });
  const { items } = parseText(text + ev + "\n");
  assert.equal(items.filter((i) => i.kind === "assistant").length, 1);
});

test("settled() holds back items that an open call may still mutate", () => {
  const p = createParser();
  for (const l of lines.slice(0, 5)) p.feed(l); // c1 is still open
  const open = p.items.find((i) => i.kind === "call");
  assert.equal(p.settled(), open.i);
  p.feed(lines[5]);
  assert.equal(p.settled(), p.items.length);
});

test("oversized fields are truncated", () => {
  const big = "x".repeat(70000);
  const l = JSON.stringify({ type: "response_item", payload: { type: "message", role: "assistant", content: [{ type: "output_text", text: big }] } });
  const { items } = parseText(l);
  assert.ok(items[0].text.length < 61000);
  assert.match(items[0].text, /truncated/);
});

test("summarizeHead finds id, cwd and the first real user prompt", () => {
  const info = summarizeHead(text);
  assert.equal(info.id, "sess-1");
  assert.equal(info.cwd, "/w");
  assert.equal(info.title, "fix the failing test");
});

test("summarizeHead skips injected context messages", () => {
  const inj = JSON.stringify({ type: "response_item", payload: { type: "message", role: "user", content: [{ type: "input_text", text: "<environment_context>x</environment_context>" }] } });
  assert.equal(summarizeHead(inj + "\n" + text).title, "fix the failing test");
});
