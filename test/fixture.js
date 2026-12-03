// A small synthetic Codex rollout that exercises the main shapes (no real data).
const T = (n) => new Date(Date.UTC(2026, 0, 1, 0, 0, n)).toISOString();
const line = (n, type, payload) => JSON.stringify({ timestamp: T(n), type, payload });
const rp = (n, payload) => line(n, "response_item", payload);

export const failingNpm = JSON.stringify({ cmd: "npm test", workdir: "/w" });

export const lines = [
  line(0, "session_meta", { id: "sess-1", cwd: "/w", cli_version: "0.0.0" }),
  line(1, "event_msg", { type: "task_started", started_at: 1 }),
  rp(2, { type: "message", role: "user", content: [{ type: "input_text", text: "fix the failing test" }] }),
  rp(3, { type: "reasoning", id: "r1", summary: [{ text: "**Inspecting the repo**\n\nlooking around first" }] }),
  rp(4, { type: "function_call", name: "exec_command", call_id: "c1", arguments: JSON.stringify({ cmd: "rg foo src", workdir: "/w" }) }),
  rp(5, { type: "function_call_output", call_id: "c1", output: JSON.stringify({ output: "", metadata: { exit_code: 1, duration_seconds: 0.1 } }) }),
  rp(6, { type: "function_call", name: "exec_command", call_id: "c2", arguments: failingNpm }),
  rp(7, { type: "function_call_output", call_id: "c2", output: JSON.stringify({ output: "1 failing", metadata: { exit_code: 1, duration_seconds: 2 } }) }),
  rp(8, { type: "custom_tool_call", name: "apply_patch", call_id: "c3", input: "*** Begin Patch\n*** Update File: a.txt\n@@\n-a\n+b\n*** End Patch" }),
  rp(9, { type: "custom_tool_call_output", call_id: "c3", output: "Success" }),
  rp(10, { type: "function_call", name: "exec_command", call_id: "c4", arguments: failingNpm }),
  rp(11, { type: "function_call_output", call_id: "c4", output: JSON.stringify({ output: "ok", metadata: { exit_code: 0, duration_seconds: 2 } }) }),
  rp(12, { type: "message", role: "assistant", phase: "final_answer", content: [{ type: "output_text", text: "Fixed it." }] }),
  line(13, "event_msg", { type: "task_complete", duration_ms: 12000 }),
  "this is not json",
];

export const text = lines.join("\n") + "\n";
