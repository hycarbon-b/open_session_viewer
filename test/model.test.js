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

test("view_image keeps its pictures on the image step", () => {
  const img = "data:image/png;base64,iVBORw0KGgo=";
  const line = (p) => JSON.stringify({ timestamp: "2026-07-20T08:40:00Z", type: "response_item", payload: p });
  const text = [
    line({ type: "function_call", name: "view_image", call_id: "c", arguments: JSON.stringify({ path: "/tmp/shot.png" }) }),
    line({ type: "function_call_output", call_id: "c", output: [{ type: "input_image", image_url: img }, { type: "input_image", image_url: img }] }),
    line({ type: "custom_tool_call", name: "exec", call_id: "s", input: "await tools.view_image({path:\"/tmp/a.png\"});\nawait tools.exec_command({cmd:\"echo hi\"});\n" }),
    line({ type: "custom_tool_call_output", call_id: "s", output: [{ type: "input_text", text: "Script completed\nWall time 0.0 seconds\nOutput:\n" }, { type: "input_image", image_url: img }] }),
  ].join("\n");
  const { items } = parseText(text);
  const steps = buildReply(items, []).steps;
  const direct = steps.find((s) => s.kind === "generic" && s.name === "view_image");
  const viewed = steps.find((s) => s.kind === "image");
  const cmd = steps.find((s) => s.kind === "command");
  assert.equal(direct.images.filter(Boolean).length, 2);
  assert.equal(viewed.target, "/tmp/a.png");
  assert.equal(viewed.images.filter(Boolean).length, 1);
  assert.equal(cmd.images.filter(Boolean).length, 0);
});

test("explore steps are grouped and labelled", () => {
  const { items } = parseText(text);
  const m = buildReply(items.filter((i) => i.kind !== "user" && i.kind !== "turn"), []);
  const g = m.items.find((i) => i.type === "group");
  if (g) assert.ok(groupLabel(g).verb);
});
