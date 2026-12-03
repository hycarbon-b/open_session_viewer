import test from "node:test";
import assert from "node:assert/strict";
import { parseText } from "../src/parser.js";
import { classifyCommand, thoughtTitle, parseScript, buildReply, groupLabel } from "../src/model.js";
import { text } from "./fixture.js";

const reply = () => {
  const { items, turnInfo } = parseText(text);
  return buildReply(items.filter((i) => i.kind !== "user" && i.kind !== "turn"), turnInfo);
};

test("classifyCommand recognises read / search / list", () => {
  assert.equal(classifyCommand("cat src/a.js").kind, "read");
  assert.equal(classifyCommand("rg foo src").kind, "search");
  assert.equal(classifyCommand("ls -la").kind, "list");
  assert.equal(classifyCommand("npm test").kind, "command");
  assert.equal(classifyCommand("git status && rm -rf x").kind, "command");
});

test("thoughtTitle prefers the bold heading", () => {
  assert.equal(thoughtTitle("**Inspecting the repo**\n\nlooking around"), "Inspecting the repo");
  assert.ok(!thoughtTitle(""));
});

test("parseScript extracts literal tool calls from code-mode scripts", () => {
  const r = parseScript('const r = await tools.exec_command({cmd: "git status", workdir: "/w"});\ntext(r)');
  assert.ok(r, "script should be decomposed");
  assert.equal(r.length, 1);
  assert.equal(r[0].name, "exec_command");
  assert.equal(r[0].args.cmd, "git status");
});

test("buildReply: steps, answer, foldability, failure recovery", () => {
  const m = reply();
  assert.equal(m.answer.length, 1);
  assert.equal(m.answer[0].text, "Fixed it.");
  assert.equal(m.foldable, true);
  const kinds = m.steps.map((s) => s.kind);
  assert.ok(kinds.includes("thought") && kinds.includes("search") && kinds.includes("edit"));
  assert.equal(m.summary.failed, 1, "rg exiting 1 is an answer, npm test exiting 1 is a failure");
  assert.equal(m.summary.unrecovered, 0, "the same command later succeeded");
  assert.equal(m.elapsed, 12000);
});

test("explore steps are grouped and labelled", () => {
  const { items } = parseText(text);
  const m = buildReply(items.filter((i) => i.kind !== "user" && i.kind !== "turn"), []);
  const g = m.items.find((i) => i.type === "group");
  if (g) assert.ok(groupLabel(g).verb);
});
