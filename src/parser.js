// Codex rollout (JSONL) -> flat list of display items. Pure ESM, zero deps,
// runs in Node and inside a Web Worker.
//
// Codex writes the same event through two channels (`response_item` and
// `event_msg.item_completed`). `response_item` is the spine; typed
// `item_completed` records are used for rich detail (commands, patches, images,
// MCP) and are attached to the innermost still-open tool call instead of being
// shown twice. Ideas follow codeg's codex parser (call_id pairing, dedupe,
// code-mode nesting); only the pieces a viewer needs are kept.

export const MAX_FIELD = 60000; // chars kept per text field
const MAX_IMAGE = 3_000_000; // chars kept per inline image data-url

const SHELL_TOOLS = new Set(["shell", "exec_command", "shell_command", "container.exec", "local_shell"]);
const INJECTED = /^\s*(<environment_context>|<user_instructions>|<user_shell_command>|<turn_aborted>|<permissions instructions>|<collaboration_mode>|<skills_instructions>|# AGENTS\.md instructions|<INSTRUCTIONS>|<subagent_notification>)/;

const clip = (s) => {
  if (typeof s !== "string") return s == null ? "" : String(s);
  return s.length > MAX_FIELD ? s.slice(0, MAX_FIELD) + `\n… [truncated ${s.length - MAX_FIELD} chars]` : s;
};

const parseJson = (s) => {
  if (typeof s !== "string") return s;
  try { return JSON.parse(s); } catch { return null; }
};

// content: [{type:input_text|output_text|text|Text, text}, {type:input_image,image_url}]
function contentParts(content) {
  const out = { text: "", images: [] };
  if (typeof content === "string") { out.text = content; return out; }
  if (!Array.isArray(content)) return out;
  const texts = [];
  for (const p of content) {
    if (!p) continue;
    if (typeof p.text === "string") texts.push(p.text);
    else if (p.type === "input_image" || p.type === "image" || p.image_url) {
      const u = typeof p.image_url === "string" ? p.image_url : p.image_url?.url;
      if (u && u.length <= MAX_IMAGE) out.images.push(u);
      else if (u) out.images.push("");
    }
  }
  out.text = texts.join("\n");
  return out;
}

// "Script completed\nWall time 0.8 seconds\nOutput:\n..." -> {status, wall, text}
const ENVELOPE = /^([^\n]{0,120})\r?\nWall time:? ([\d.]+) seconds?\r?\nOutput:\r?\n?/;
function splitEnvelope(text) {
  const m = ENVELOPE.exec(text);
  if (!m) return { text };
  return { status: m[1].trim(), wall: parseFloat(m[2]), text: text.slice(m[0].length) };
}

// legacy shell output: {"output":"...","metadata":{"exit_code":0,"duration_seconds":0.1}}
function normalizeOutput(raw) {
  let text = "", images = [], exit, wall, status;
  if (Array.isArray(raw)) {
    const c = contentParts(raw);
    text = c.text; images = c.images;
  } else if (typeof raw === "string") {
    text = raw;
    if (text.startsWith('{"output"')) {
      const j = parseJson(text);
      if (j && typeof j.output === "string") {
        text = j.output;
        exit = j.metadata?.exit_code;
        wall = j.metadata?.duration_seconds;
      }
    }
  } else if (raw && typeof raw === "object") {
    text = JSON.stringify(raw, null, 2);
  }
  const env = splitEnvelope(text);
  if (env.status) { status = env.status; wall = env.wall; text = env.text; }
  return { text: clip(text), images, exit, wall, status };
}

// "Script completed" / "Script failed" / "Script running with cell ID x"
const failedStatus = (s) => /fail|error|timed out/i.test(s || "");

function shellCommand(args) {
  if (!args) return null;
  let c = args.command ?? args.cmd;
  if (Array.isArray(c)) {
    // ["bash","-lc","script"] / ["pwsh","-Command","script"] -> script
    const i = c.findIndex((x) => /^-(l?c|command)$/i.test(x));
    c = i >= 0 && c[i + 1] != null ? c[i + 1] : c.join(" ");
  }
  return typeof c === "string" ? c : null;
}

function patchFilesFromText(text) {
  const files = [];
  const re = /^\*\*\* (Add|Update|Delete) File: (.+)$/gm;
  let m;
  while ((m = re.exec(text))) files.push({ type: m[1].toLowerCase(), path: m[2].trim() });
  return files;
}

const secs = (d) => (d && typeof d === "object" ? (d.secs || 0) + (d.nanos || 0) / 1e9 : typeof d === "number" ? d : undefined);
const fileUrlToPath = (p) => (typeof p === "string" ? decodeURI(p.replace(/^file:\/\/\/?/, (m) => (/^file:\/\/\/[A-Za-z]:/.test(p) ? "" : "/"))) : p);

export function createParser() {
  const items = [];
  const meta = { id: null, cwd: null, model: null, originator: null, cliVersion: null, startedAt: null, endedAt: null, turns: 0, tokens: null, lines: 0, badLines: 0 };
  const calls = new Map(); // call_id -> item (open or closed)
  const open = []; // stack of open calls (most recent last)
  const seenReasoning = new Set();
  const recentMsgs = []; // fingerprints for cross-channel message dedupe
  const turnInfo = []; // by turn number; kept out of items so streamed items stay immutable
  let turn = 0;
  let ts = null;

  const push = (it) => { it.i = items.length; it.turn = turn; it.ts = ts; items.push(it); return it; };
  const fp = (role, text) => role + "\u0000" + text.trim().slice(0, 400);
  const seenMsg = (role, text) => {
    const k = fp(role, text);
    if (recentMsgs.includes(k)) return true;
    recentMsgs.push(k);
    if (recentMsgs.length > 12) recentMsgs.shift();
    return false;
  };

  function addMessage(role, content, extra) {
    const c = contentParts(content);
    if (!c.text.trim() && !c.images.length) return;
    if (role === "user" || role === "assistant") {
      if (seenMsg(role, c.text) && !c.images.length) return;
    }
    if (role === "developer" || (role === "user" && INJECTED.test(c.text))) {
      const label = (/^\s*<([a-z_ ]+)>/i.exec(c.text)?.[1] || (c.text.startsWith("# AGENTS") ? "AGENTS.md" : role)).replace(/_/g, " ");
      push({ kind: "system", label, text: clip(c.text) });
    } else if (role === "user") {
      push({ kind: "user", text: clip(c.text), images: c.images });
    } else {
      push({ kind: "assistant", text: clip(c.text), phase: extra?.phase || null });
    }
  }

  function openCall(it, id) {
    it.children = [];
    it.done = false;
    if (id) calls.set(id, it);
    open.push(it);
  }

  function addCall(p, custom) {
    const name = p.name || "tool";
    const it = { kind: "call", name, ns: p.namespace || null, custom, status: null, output: null, children: [], id: p.call_id };
    if (custom) {
      it.input = clip(typeof p.input === "string" ? p.input : JSON.stringify(p.input ?? ""));
      if (name === "apply_patch") { it.patch = it.input; it.files = patchFilesFromText(it.input); }
    } else {
      const args = parseJson(p.arguments);
      const sh = SHELL_TOOLS.has(name) ? shellCommand(args) : null;
      if (sh != null) { it.command = clip(sh); it.cwd = args?.workdir || args?.cwd || null; }
      else it.input = clip(typeof p.arguments === "string" ? (args ? JSON.stringify(args, null, 2) : p.arguments) : JSON.stringify(p.arguments ?? "", null, 2));
    }
    if (p.status && p.status !== "completed") it.status = p.status;
    push(it);
    openCall(it, p.call_id);
  }

  function closeCall(p) {
    const it = calls.get(p.call_id);
    const out = normalizeOutput(p.output);
    if (!it) { // orphan output
      push({ kind: "call", name: p.name || "output", ns: p.namespace || null, orphan: true, output: out, children: [], done: true });
      return;
    }
    it.output = out;
    it.done = true;
    if (out.exit != null && out.exit !== 0) it.error = true;
    if (failedStatus(out.status)) it.error = true;
    const k = open.lastIndexOf(it);
    if (k >= 0) open.splice(k, 1);
  }

  // typed item_completed -> child of innermost open call, or standalone
  function addDetail(item) {
    const parent = open[open.length - 1];
    const attach = (child) => {
      if (parent) parent.children.push(child); else push(child);
    };
    switch (item.type) {
      case "CommandExecution": {
        const cmd = shellCommand({ command: item.command });
        attach({
          kind: "command", command: clip(cmd || ""), cwd: fileUrlToPath(item.cwd), status: item.status,
          exit: item.exit_code, dur: secs(item.duration), output: clip(item.aggregated_output || ""),
          error: item.exit_code != null && item.exit_code !== 0,
        });
        break;
      }
      case "FileChange": {
        const files = Object.entries(item.changes || {}).map(([path, c]) => ({
          path, type: c.type, text: clip(c.type === "update" ? c.unified_diff || c.diff || "" : c.content || ""),
          to: c.move_path || null,
        }));
        attach({ kind: "patch", files, status: item.status, error: item.status && item.status !== "completed" });
        break;
      }
      case "ImageView":
        attach({ kind: "image", path: fileUrlToPath(item.path) });
        break;
      case "McpToolCall": {
        const res = item.result;
        const c = contentParts(res?.content);
        attach({
          kind: "mcp", server: item.server, tool: item.tool, status: item.status,
          args: clip(JSON.stringify(item.arguments ?? {}, null, 2)),
          output: normalizeOutput(c.text || (res ? JSON.stringify(res) : item.error ? JSON.stringify(item.error) : "")),
          images: c.images, dur: secs(item.duration), error: !!(res?.isError || item.error),
        });
        break;
      }
      case "WebSearch":
      case "Extension": {
        if (item.kind === "clock.sleep") break;
        const qs = item.action?.queries?.length ? item.action.queries : [item.query].filter(Boolean);
        if (item.kind && item.kind !== "web.search") break;
        if (!(parent && parent.name === "web_search")) attach({ kind: "web", queries: qs });
        break;
      }
      case "Reasoning": {
        if (item.id) seenReasoning.add(item.id);
        const text = [...(item.summary_text || []), ...(item.raw_content || [])].map((x) => (typeof x === "string" ? x : x?.text || "")).join("\n\n").trim();
        if (text) push({ kind: "reasoning", text: clip(text) });
        break;
      }
      case "UserMessage": addMessage("user", item.content); break;
      case "AgentMessage": addMessage("assistant", item.content, { phase: item.phase }); break;
      case "Plan": push({ kind: "plan", text: clip(item.text) }); break;
      case "ContextCompaction": break; // the `compacted` record marks it
      case "SubAgentActivity":
        push({ kind: "sub", event: item.kind, path: item.agent_path, model: item.model, effort: item.reasoning_effort });
        break;
      case "CollabAgentToolCall":
        push({ kind: "sub", event: item.tool, status: item.status });
        break;
      default: break; // FunctionCallOutput etc. already covered by response_item
    }
  }

  function onResponseItem(p) {
    switch (p.type) {
      case "message": addMessage(p.role, p.content, { phase: p.phase }); break;
      case "reasoning": {
        if (p.id && seenReasoning.has(p.id)) break;
        const text = (p.summary || []).map((x) => x?.text || "").join("\n\n").trim();
        if (p.id) seenReasoning.add(p.id);
        if (text) push({ kind: "reasoning", text: clip(text) });
        break;
      }
      case "function_call": addCall(p, false); break;
      case "custom_tool_call": addCall(p, true); break;
      case "function_call_output":
      case "custom_tool_call_output": closeCall(p); break;
      case "local_shell_call": {
        const it = { kind: "call", name: "shell", command: clip(shellCommand(p.action) || ""), children: [], id: p.call_id };
        push(it); openCall(it, p.call_id); break;
      }
      case "web_search_call": {
        const qs = p.action?.queries?.length ? p.action.queries : [p.action?.query].filter(Boolean);
        const last = items[items.length - 1];
        if (!(last && last.kind === "web" && last.queries.join() === qs.join())) push({ kind: "web", queries: qs });
        break;
      }
      case "agent_message": push({ kind: "sub", event: "message", text: clip(p.content ? contentParts(p.content).text : "") }); break;
      default: break; // additional_tools, configuration_update ...
    }
  }

  function onEvent(p) {
    switch (p.type) {
      case "task_started":
        turn++; meta.turns = turn;
        push({ kind: "turn", n: turn, at: p.started_at ? p.started_at * 1000 : null, ctx: p.model_context_window, mode: p.collaboration_mode_kind });
        break;
      case "task_complete":
        turnInfo[turn] = { dur: p.duration_ms, end: "complete", ttft: p.time_to_first_token_ms, error: p.error ? String(p.error?.message || p.error) : null };
        break;
      case "turn_aborted":
        turnInfo[turn] = { dur: p.duration_ms, end: "aborted", reason: p.reason };
        break;
      case "item_completed": if (p.item) addDetail(p.item); break;
      // older rollouts only have these; newer ones duplicate response_item (deduped)
      case "user_message": addMessage("user", p.message); break;
      case "agent_message": addMessage("assistant", p.message); break;
      case "agent_reasoning": if (p.text) push({ kind: "reasoning", text: clip(p.text) }); break;
      case "token_count":
        if (p.info?.total_token_usage) meta.tokens = { ...p.info.total_token_usage, window: p.info.model_context_window };
        break;
      case "thread_goal_updated": push({ kind: "note", text: "Goal: " + (p.goal?.objective || JSON.stringify(p.goal || {})).slice(0, 2000) }); break;
      case "error": push({ kind: "note", text: "Error: " + clip(p.message || JSON.stringify(p)), error: true }); break;
      default: break;
    }
  }

  function feed(line) {
    if (!line) return;
    meta.lines++;
    let o;
    try { o = JSON.parse(line); } catch { meta.badLines++; return; }
    ts = o.timestamp ? Date.parse(o.timestamp) || ts : ts;
    if (ts) { if (!meta.startedAt) meta.startedAt = ts; meta.endedAt = ts; }
    const p = o.payload;
    switch (o.type) {
      case "session_meta":
        if (!meta.id && p) {
          meta.id = p.id || p.session_id; meta.cwd = p.cwd; meta.originator = p.originator;
          meta.cliVersion = p.cli_version; meta.source = typeof p.source === "string" ? p.source : null;
          meta.model = meta.model || p.model || null;
        }
        break;
      case "turn_context": if (p?.model) meta.model = p.model; if (p?.cwd && !meta.cwd) meta.cwd = p.cwd; break;
      case "response_item": if (p) onResponseItem(p); break;
      case "event_msg": if (p) onEvent(p); break;
      case "compacted": push({ kind: "compaction", text: clip(typeof p?.message === "string" ? p.message : "") }); break;
      default: break; // world_state, token_usage_record, retained_context ...
    }
  }

  // items before this index will never change again (no open call before them)
  const settled = () => (open.length ? open[0].i : items.length);
  return { feed, items, meta, turnInfo, settled };
}

// convenience for tests / small inputs
export function parseText(text) {
  const p = createParser();
  let s = 0;
  for (let e; (e = text.indexOf("\n", s)) !== -1; s = e + 1) p.feed(text.slice(s, e).trim());
  p.feed(text.slice(s).trim());
  return { items: p.items, meta: p.meta, turnInfo: p.turnInfo };
}

// cheap listing info from the head of a file (the server reads the first few hundred KB)
export function summarizeHead(text) {
  const info = { id: null, cwd: null, title: "", model: null, startedAt: null };
  let n = 0;
  for (const line of text.split("\n")) {
    if (!line) continue;
    if (++n > 1500) break;
    let o; try { o = JSON.parse(line); } catch { continue; }
    const p = o.payload || {};
    if (o.type === "session_meta" && !info.id) { info.id = p.id; info.cwd = p.cwd; info.startedAt = p.timestamp; }
    if (o.type === "turn_context" && p.model) info.model = p.model;
    if (!info.title) {
      let t = "";
      if (o.type === "event_msg" && p.type === "user_message") t = p.message || "";
      else if (o.type === "response_item" && p.type === "message" && p.role === "user") t = contentParts(p.content).text;
      if (t && !INJECTED.test(t)) info.title = t.trim().replace(/\s+/g, " ").slice(0, 140);
    }
    if (info.title && info.id && info.model) break;
  }
  return info;
}
