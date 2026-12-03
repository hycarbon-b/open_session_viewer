// View model, modelled on codeg's activity timeline (lib/activity/*):
//   reply run -> steps (decomposed, classified) -> grouped items + trailing answer
// Pure functions, no DOM. Input is the flat item list from parser.js.

// ---------- shell command classification ----------
const READ = /^(cat|type|bat|nl|head|tail|less|more|get-content|gc|wc|file|stat|strings|xxd|hexdump|od)$/i;
const SEARCH = /^(rg|grep|egrep|fgrep|ag|ack|select-string|sls|findstr)$/i;
const LIST = /^(ls|dir|tree|find|fd|get-childitem|gci|ll|la)$/i;
const ANSWERS_EXIT1 = /^(rg|grep|egrep|fgrep|ag|ack|findstr|diff|cmp|test|\[)$/i;

function firstSimple(cmd) {
  let s = String(cmd || "").trim();
  // drop setup noise: cd x &&, set -e;, $ErrorActionPreference = ...;
  for (let k = 0; k < 4; k++) {
    const m = /^(?:cd\s+(?:"[^"]*"|'[^']*'|\S+)\s*(?:&&|;)\s*|set\s+-[a-z]+\s*(?:&&|;)\s*|\$ErrorActionPreference\s*=\s*['"]?\w+['"]?\s*;\s*|\$ProgressPreference\s*=\s*['"]?\w+['"]?\s*;\s*)/i.exec(s);
    if (!m) break;
    s = s.slice(m[0].length);
  }
  return s.split(/\r?\n|\s*(?:&&|\|\||;|\|)\s*/)[0].trim();
}
const unquote = (w) => w.replace(/^['"]|['"]$/g, "");
function words(s) {
  const out = [];
  const re = /"([^"]*)"|'([^']*)'|(\S+)/g;
  let m;
  while ((m = re.exec(s))) out.push(m[1] ?? m[2] ?? m[3]);
  return out;
}

// -> {kind:'read'|'search'|'list'|'command', target}
export function classifyCommand(cmd) {
  const first = firstSimple(cmd);
  const w = words(first);
  if (!w.length) return { kind: "command" };
  const bin = w[0].split(/[\\/]/).pop().replace(/\.exe$/i, "");
  const args = w.slice(1);
  const nonFlag = args.filter((a) => !/^-/.test(a));
  if (bin === "sed") {
    return args.includes("-n") && !args.some((a) => /^-i/.test(a)) ? { kind: "read", target: nonFlag.slice(1).pop() || nonFlag.pop() } : { kind: "command" };
  }
  if (bin === "git") {
    const sub = nonFlag[0];
    if (sub === "grep") return { kind: "search", target: nonFlag[1] };
    if (sub === "ls-files") return { kind: "list", target: nonFlag[1] };
    return { kind: "command" };
  }
  if (READ.test(bin)) {
    // Get-Content -LiteralPath 'x' -Raw : value follows the path flag
    const pi = args.findIndex((a) => /^-(literalpath|path)$/i.test(a));
    const t = pi >= 0 ? args[pi + 1] : nonFlag.filter((a) => !/^\d+$/.test(a)).pop();
    return { kind: "read", target: t && unquote(t) };
  }
  if (SEARCH.test(bin)) {
    const pat = nonFlag[0];
    const where = nonFlag[1];
    return { kind: "search", target: pat && unquote(pat) + (where ? " in " + unquote(where) : "") };
  }
  if (LIST.test(bin)) {
    const pi = args.findIndex((a) => /^-(literalpath|path)$/i.test(a));
    const t = pi >= 0 ? args[pi + 1] : nonFlag[0];
    return { kind: "list", target: (t && unquote(t)) || "." };
  }
  return { kind: "command" };
}

// ---------- titles ----------
const BOLD_LINE = /^\s*(?:\*\*|__)(.+?)(?:\*\*|__)\s*:?\s*$/;
const ATX = /^\s{0,3}#{1,6}\s+(.+?)\s*#*\s*$/;
const clean = (t) => t.replace(/`([^`]*)`/g, "$1").replace(/\*\*|__/g, "").replace(/\s+/g, " ").trim();
const clip = (t, n) => (t.length <= n ? t : t.slice(0, n - 1).trimEnd() + "…");

// "Thought · Summarizing log status": first heading, else first sentence
export function thoughtTitle(content) {
  let fence = false;
  for (const line of content.split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) { fence = !fence; continue; }
    if (fence) continue;
    const m = BOLD_LINE.exec(line) || ATX.exec(line);
    if (m && clean(m[1])) return clip(clean(m[1]), 70);
  }
  const l = content.split("\n").map((x) => x.trim()).find((x) => x && !/^(```|~~~)/.test(x));
  if (!l) return null;
  const plain = clean(l.replace(/^[-*+>]\s+/, ""));
  const e = plain.search(/[.!?。！？](?=\s|$)/);
  return clip(e > 0 ? plain.slice(0, e) : plain, 70);
}
// body without the heading line the title already shows
export function thoughtBody(content, title) {
  if (!title) return content;
  const lines = content.split("\n");
  const k = lines.findIndex((x) => x.trim());
  if (k < 0) return content;
  const m = BOLD_LINE.exec(lines[k]) || ATX.exec(lines[k]);
  if (!m || clip(clean(m[1]), 70) !== title) return content;
  return lines.slice(k + 1).join("\n").replace(/^\s*\n/, "");
}

// ---------- diff stats ----------
function diffStats(text) {
  let add = 0, del = 0;
  for (const l of String(text || "").split("\n")) {
    if (l[0] === "+" && !l.startsWith("+++")) add++;
    else if (l[0] === "-" && !l.startsWith("---")) del++;
  }
  return { add, del };
}
function patchFiles(patch) { // apply_patch text -> [{path,type,add,del}]
  const files = [];
  let cur = null;
  for (const l of String(patch || "").split("\n")) {
    const m = /^\*\*\* (Add|Update|Delete) File: (.+)$/.exec(l);
    if (m) { cur = { path: m[2].trim(), type: m[1].toLowerCase(), add: 0, del: 0 }; files.push(cur); continue; }
    const mv = /^\*\*\* Move to: (.+)$/.exec(l);
    if (mv && cur) { cur.to = mv[1].trim(); continue; }
    if (!cur) continue;
    if (l[0] === "+") cur.add++; else if (l[0] === "-") cur.del++;
  }
  return files;
}
const countLines = (s) => (s ? s.replace(/\n+$/, "").split("\n").length : 0);

// ---------- code-mode scripts ----------
// codex wraps tool calls in a JS script: `const r = await tools.exec_command({...}); text(r)`.
// Like codeg, recover the literal `tools.<name>(<args>)` call sites; if ANY site
// can't be read (shorthand props, variables, template holes) give up and let the
// caller show one "Script" row instead of guessing.
function parseLiteral(s, i, depth = 0) {
  const ws = () => { while (i < s.length && /\s/.test(s[i])) i++; };
  const str = (q) => {
    let out = "";
    for (i++; i < s.length && s[i] !== q; i++) {
      if (s[i] === "\\") {
        const c = s[++i];
        if (c === "n") out += "\n"; else if (c === "t") out += "\t"; else if (c === "r") out += "\r";
        else if (c === "u") { out += String.fromCharCode(parseInt(s.slice(i + 1, i + 5), 16)); i += 4; }
        else if (c === "x") { out += String.fromCharCode(parseInt(s.slice(i + 1, i + 3), 16)); i += 2; }
        else out += c;
      } else if (q === "`" && s[i] === "$" && s[i + 1] === "{") throw new Error("hole");
      else out += s[i];
    }
    if (i >= s.length) throw new Error("eos");
    i++;
    return out;
  };
  const value = () => {
    ws();
    const c = s[i];
    if (c === '"' || c === "'" || c === "`") return str(c);
    if (c === "{") {
      i++;
      const o = {};
      for (;;) {
        ws();
        if (s[i] === "}") { i++; return o; }
        let k;
        if (s[i] === '"' || s[i] === "'") k = str(s[i]);
        else { const m = /^[A-Za-z_$][\w$]*/.exec(s.slice(i)); if (!m) throw new Error("key"); k = m[0]; i += k.length; }
        ws();
        if (s[i] !== ":") throw new Error("shorthand");
        i++;
        o[k] = value();
        ws();
        if (s[i] === ",") i++;
      }
    }
    if (c === "[") {
      i++;
      const a = [];
      for (;;) {
        ws();
        if (s[i] === "]") { i++; return a; }
        a.push(value());
        ws();
        if (s[i] === ",") i++;
      }
    }
    const m = /^(-?\d+(?:\.\d+)?|true|false|null)/.exec(s.slice(i));
    if (m) {
      i += m[0].length;
      return m[0] === "true" ? true : m[0] === "false" ? false : m[0] === "null" ? null : parseFloat(m[0]);
    }
    // a variable declared once as a literal: const patch = "..."
    const id = /^[A-Za-z_$][\w$]*/.exec(s.slice(i));
    if (id && depth < 3 && !/^(await|function|new|typeof)$/.test(id[0])) {
      const decl = new RegExp("\\b(?:const|let|var)\\s+" + id[0].replace(/\$/g, "\\$") + "\\s*=\\s*").exec(s);
      if (decl && !new RegExp("\\b" + id[0].replace(/\$/g, "\\$") + "\\s*=[^=]").test(s.slice(decl.index + decl[0].length))) {
        const [v] = parseLiteral(s, decl.index + decl[0].length, depth + 1);
        i += id[0].length;
        return v;
      }
    }
    throw new Error("ident");
  };
  const v = value();
  ws();
  return [v, i];
}

export function parseScript(src) {
  const calls = [];
  const re = /\btools\.([A-Za-z_][\w]*)\s*\(/g;
  let m;
  while ((m = re.exec(src))) {
    try {
      const [args, end] = parseLiteral(src, m.index + m[0].length);
      calls.push({ name: m[1], args });
      re.lastIndex = end;
    } catch { return null; }
  }
  return calls.length ? calls : null;
}

// {"chunk_id":..,"session_id":..,"exit_code":..,"output":".."} | plain text
export function parseExecOutput(text) {
  const t = String(text || "").trim();
  if (t[0] === "{" && /"(chunk_id|output)"/.test(t.slice(0, 200))) {
    try {
      let j = JSON.parse(t);
      if (j && j.status === "fulfilled" && j.value) j = j.value;
      if (j && typeof j.output === "string") return { output: j.output, exit: j.exit_code, session: j.session_id, wall: j.wall_time_seconds };
    } catch { /* not json */ }
  }
  return { output: text || "" };
}

// ---------- steps ----------
const AGENT_TOOLS = /^(wait|wait_agent|send_input|send_message|followup_task|spawn_agent|close_agent|resume_agent|list_agents|assign_task)$/;

function commandStatus(c) {
  const exit = c.exit;
  if (c.running) return { status: "running" };
  if (c.error || (exit != null && exit !== 0)) {
    if (exit === 1 && !(c.output && c.output.trim()) && ANSWERS_EXIT1.test(words(firstSimple(c.command))[0]?.split(/[\\/]/).pop() || "")) {
      return { status: "ok", answer: "no matches" };
    }
    return { status: "failed" };
  }
  return { status: "ok" };
}

function commandStep(key, src, cmd, base) {
  const cls = classifyCommand(cmd);
  const eo = parseExecOutput(base.output);
  const exit = base.exit != null ? base.exit : eo.exit;
  const st = commandStatus({ command: cmd, exit, error: base.error, output: eo.output, running: base.running });
  const lines = String(cmd).split("\n");
  return {
    key, src, kind: cls.kind, command: cmd, cwd: base.cwd, target: cls.target || lines[0].trim(),
    extraLines: lines.length - 1, output: eo.output, images: base.images || [], exit,
    dur: base.dur, wall: base.wall != null ? base.wall : eo.wall, session: eo.session, ...st,
  };
}

// write_stdin / wait polls belong to the command (or script cell) they address
function foldPolls(steps) {
  const bySession = new Map(), byCell = new Map(), out = [];
  for (const s of steps) {
    if (s.kind === "poll") {
      const target = (s.session != null && bySession.get(s.session)) || (s.cell && byCell.get(s.cell));
      if (target) {
        const eo = parseExecOutput(s.output);
        target.output = [target.output, eo.output].filter(Boolean).join("\n");
        if (eo.exit != null) {
          target.exit = eo.exit;
          if (eo.exit !== 0) target.status = "failed"; else if (target.status === "running") target.status = "ok";
        }
        target.polls = (target.polls || 0) + 1;
        target.src.push(...s.src);
        continue;
      }
      out.push({ key: s.key, src: s.src, kind: "line", text: s.session != null ? "Waited on session " + s.session : "Waited on a running script", status: "ok", muted: true });
      continue;
    }
    out.push(s);
    if (s.session != null) bySession.set(s.session, s);
    if (s.cell) byCell.set(s.cell, s);
  }
  return out;
}

function scriptCallSteps(call, k, sc, steps, running, callErr) {
  const out = call.output ? call.output.text : "";
  const single = sc.length === 1;
  const cell = /cell ID (\S+)/.exec((call.output && call.output.status) || "")?.[1];
  const wall = call.output && call.output.wall;
  const made = [];
  sc.forEach((c, n) => {
    const key = k + "." + n, src = [call.i];
    const a = c.args && typeof c.args === "object" ? c.args : {};
    let st;
    if (c.name === "exec_command") {
      st = commandStep(key, src, String(a.cmd || a.command || ""), { cwd: a.workdir, output: single ? out : "", error: single && callErr, running: running && single, wall: single ? wall : undefined });
    } else if (c.name === "write_stdin") {
      st = { key, src, kind: "poll", session: a.session_id, chars: a.chars, output: single ? out : "", wall, status: "ok" };
    } else if (c.name === "apply_patch") {
      const patch = typeof c.args === "string" ? c.args : a.input || a.patch || "";
      st = editStep(key, src, patchFiles(patch), callErr && single);
      st.patch = patch;
    } else if (c.name === "view_image") {
      st = { key, src, kind: "image", target: a.path || "", status: "ok", images: [] };
    } else if (/^mcp__/.test(c.name)) {
      const m = /^mcp__(.+?)__(.+)$/.exec(c.name);
      st = mcpStep(key, src, m ? m[1] : "mcp", m ? m[2] : c.name, JSON.stringify(c.args, null, 2), { text: single ? out : "" }, [], callErr && single);
    } else {
      st = { key, src, kind: "generic", name: c.name, input: JSON.stringify(c.args, null, 2), output: single ? out : "", images: [], status: running && single ? "running" : callErr && single ? "failed" : "ok" };
    }
    made.push(st);
    steps.push(st);
  });
  const last = made[made.length - 1];
  if (!single && out) last.scriptOut = out;
  if (!single && callErr && last.status === "ok") last.status = "failed";
  const pictured = [...made].reverse().find((s) => s.kind === "image") || last;
  if (pictured && call.output && call.output.images.some(Boolean)) pictured.images = [...(pictured.images || []), ...call.output.images];
  if (cell) last.cell = cell;
}

function pollStep(call, k) {
  let cell = null;
  try { cell = JSON.parse(call.input || "{}").cell_id || null; } catch { /* not json */ }
  return { key: k, src: [call.i], kind: "poll", cell, output: call.output ? call.output.text : "", wall: call.output && call.output.wall, status: "ok" };
}

export function buildSteps(runItems) {
  const steps = [];
  for (const it of runItems) {
    const k = "s" + it.i;
    switch (it.kind) {
      case "assistant": steps.push({ key: k, src: [it.i], kind: "note", text: it.text, status: "ok" }); break;
      case "reasoning": {
        const title = thoughtTitle(it.text);
        steps.push({ key: k, src: [it.i], kind: "thought", text: thoughtBody(it.text, title).trim(), title, status: "ok" });
        break;
      }
      case "call": callSteps(it, k, steps); break;
      case "command":
        steps.push(commandStep(k, [it.i], it.command, { cwd: it.cwd, exit: it.exit, error: it.error, output: it.output, dur: it.dur }));
        break;
      case "patch": steps.push(editStep(k, [it.i], it.files, it.error)); break;
      case "mcp": steps.push(mcpStep(k, [it.i], it.server, it.tool, it.args, it.output, it.images, it.error, it.dur)); break;
      case "web": steps.push({ key: k, src: [it.i], kind: "web", target: it.queries.join(" | "), status: "ok" }); break;
      case "image": steps.push({ key: k, src: [it.i], kind: "image", target: it.path, status: "ok" }); break;
      case "plan": steps.push({ key: k, src: [it.i], kind: "plan", text: it.text, status: "ok" }); break;
      case "sub":
        if (it.text) steps.push({ key: k, src: [it.i], kind: "note", text: it.text, muted: true, status: "ok" });
        else steps.push({ key: k, src: [it.i], kind: "agent", target: [it.event, it.path, it.model, it.status].filter(Boolean).join(" · "), status: "ok" });
        break;
      case "note": steps.push({ key: k, src: [it.i], kind: "line", text: it.text, status: it.error ? "failed" : "ok" }); break;
      default: break;
    }
  }
  return foldPolls(steps);
}

function editStep(key, src, files, error) {
  const fs = files.map((f) => {
    if (f.add != null) return f;
    if (f.type === "add") return { ...f, add: countLines(f.text), del: 0 };
    if (f.type === "delete") return { ...f, add: 0, del: countLines(f.text) };
    return { ...f, ...diffStats(f.text) };
  });
  return { key, src, kind: "edit", files: fs, add: fs.reduce((a, f) => a + f.add, 0), del: fs.reduce((a, f) => a + f.del, 0), status: error ? "failed" : "ok" };
}
function mcpStep(key, src, server, tool, args, output, images, error, dur) {
  return { key, src, kind: "mcp", server, tool, args, output: output && output.text || "", images: images || [], dur, status: error ? "failed" : "ok" };
}

function callSteps(call, k, steps) {
  const running = !call.done && !call.orphan;
  const callErr = !!call.error;
  const kids = call.children || [];
  if (kids.length) { // code-mode script: show the real calls it made, not the JS
    const out = call.output && call.output.text || "";
    const hasCmdOut = kids.some((c) => c.kind === "command" && c.output);
    const made = [];
    kids.forEach((c, n) => {
      const key = k + "." + n, last = n === kids.length - 1;
      let st;
      if (c.kind === "command") st = commandStep(key, [call.i], c.command, { cwd: c.cwd, exit: c.exit, error: c.error, output: c.output, dur: c.dur, running: running && last && c.status !== "completed" });
      else if (c.kind === "patch") st = editStep(key, [call.i], c.files, c.error);
      else if (c.kind === "mcp") st = mcpStep(key, [call.i], c.server, c.tool, c.args, c.output, c.images, c.error, c.dur);
      else if (c.kind === "web") st = { key, src: [call.i], kind: "web", target: c.queries.join(" | "), status: "ok" };
      else if (c.kind === "image") st = { key, src: [call.i], kind: "image", target: c.path, status: "ok", images: [] };
      else return;
      if (last && callErr && st.status === "ok") st.status = "failed";
      if (last) { const cell = /cell ID (\S+)/.exec((call.output && call.output.status) || "")?.[1]; if (cell) st.cell = cell; }
      if (last && !hasCmdOut && out && st.kind !== "command") st.scriptOut = out;
      made.push(st);
      steps.push(st);
    });
    const pictured = [...made].reverse().find((s) => s.kind === "image") || made[made.length - 1];
    if (pictured && call.output && call.output.images.some(Boolean)) pictured.images = [...(pictured.images || []), ...call.output.images];
    return;
  }
  if (call.custom && call.name === "exec") {
    const sc = parseScript(call.input || "");
    if (sc) { scriptCallSteps(call, k, sc, steps, running, callErr); return; }
  }
  if (call.name === "wait" && !call.ns) { steps.push(pollStep(call, k)); return; }
  if (call.command != null) {
    steps.push(commandStep(k, [call.i], call.command, { cwd: call.cwd, exit: call.output && call.output.exit, error: callErr, output: call.output && call.output.text, wall: call.output && call.output.wall, running }));
    return;
  }
  if (call.files && call.files.length) {
    const st = editStep(k, [call.i], patchFiles(call.patch).length ? patchFiles(call.patch) : call.files.map((f) => ({ ...f, add: 0, del: 0 })), callErr);
    st.patch = call.patch;
    st.status = running ? "running" : st.status;
    steps.push(st);
    return;
  }
  const nm = call.ns ? call.ns + "." + call.name : call.name;
  const out = call.output ? call.output.text : "";
  const base = { key: k, src: [call.i], name: nm, input: call.input || "", output: out, images: call.output ? call.output.images : [], wall: call.output && call.output.wall, status: running ? "running" : callErr ? "failed" : "ok" };
  if (/^mcp__|^mcp\./.test(nm) || /^mcp/.test(call.ns || "")) {
    const m = /^mcp__(.+?)__(.+)$/.exec(call.name);
    steps.push({ ...base, kind: "mcp", server: m ? m[1] : call.ns, tool: m ? m[2] : call.name, args: call.input || "" });
  } else if (AGENT_TOOLS.test(call.name) || call.ns === "collaboration") {
    steps.push({ ...base, kind: "agent", target: call.name + (call.input ? " " + String(call.input).replace(/\s+/g, " ").slice(0, 100) : "") });
  } else if (call.custom && call.name === "exec") {
    steps.push({ ...base, kind: "script", lines: countLines(call.input), target: (call.input || "").split("\n").find((l) => l.trim()) || "" });
  } else {
    steps.push({ ...base, kind: "generic" });
  }
}

// ---------- recovery & summary ----------
const norm = (s) => String(s || "").replace(/\s+/g, " ").trim();
function signature(s) {
  switch (s.kind) {
    case "command": case "script": case "read": case "search": case "list": return s.command ? "c:" + norm(s.command) : null;
    case "edit": return "e:" + s.files.map((f) => f.path).sort().join("\n");
    case "mcp": return "m:" + s.server + "/" + s.tool + ":" + norm(s.args);
    case "generic": return "g:" + s.name + ":" + norm(s.input);
    default: return null;
  }
}
const FILE_PATH_SEP = /[\\/]/;
export const isStepKind = (k) => !["thought", "note", "line", "plan"].includes(k);

export function summarize(steps) {
  const counts = { commands: 0, edits: 0, agents: 0, mcp: 0, web: 0, reads: 0, searches: 0 };
  const reads = new Set(), edits = new Set();
  let n = 0, failed = 0, running = false;
  const fails = [], oks = new Map();
  steps.forEach((s, idx) => {
    if (s.status === "running") running = true;
    if (!isStepKind(s.kind)) return;
    n++;
    if (s.kind === "command" || s.kind === "script") counts.commands++;
    else if (s.kind === "edit") s.files.forEach((f) => edits.add(f.path));
    else if (s.kind === "agent") counts.agents++;
    else if (s.kind === "mcp") counts.mcp++;
    else if (s.kind === "web") counts.web++;
    else if (s.kind === "read") reads.add(s.target || s.key);
    else if (s.kind === "search" || s.kind === "list") counts.searches++;
    const sig = signature(s);
    if (s.status === "failed") { failed++; fails.push({ key: s.key, sig, idx }); }
    else if (s.status === "ok" && sig) oks.set(sig, idx);
  });
  counts.reads = reads.size; counts.edits = edits.size;
  const recovered = new Set();
  let firstBad = null;
  for (const f of fails) {
    const later = f.sig ? oks.get(f.sig) : undefined;
    if (later !== undefined && later > f.idx) recovered.add(f.key);
    else if (!firstBad) firstBad = f.key;
  }
  return { steps: n, counts, failed, unrecovered: failed - recovered.size, recovered, firstBad, running };
}

// ---------- grouping ----------
const EXPLORE = new Set(["read", "search", "list", "web"]);
const COMMAND = new Set(["command", "script"]);
const family = (s) => (EXPLORE.has(s.kind) ? "explore" : COMMAND.has(s.kind) ? "command" : null);

// consecutive explore / command steps (>=2) fold into one group row
export function groupSteps(steps) {
  const items = [];
  let run = null;
  const flush = () => {
    if (!run) return;
    if (run.members.length >= 2) items.push({ type: "group", key: "g" + run.members[0].key, family: run.fam, members: run.members });
    else items.push({ type: "step", key: run.members[0].key, step: run.members[0] });
    run = null;
  };
  for (const s of steps) {
    const fam = family(s);
    if (fam) {
      if (run && run.fam === fam) { run.members.push(s); continue; }
      flush();
      run = { fam, members: [s] };
      continue;
    }
    flush();
    items.push({ type: "step", key: s.key, step: s });
  }
  flush();
  return items;
}

export function groupLabel(g) {
  if (g.family === "command") return { verb: "Ran " + g.members.length + " commands", text: "" };
  const files = new Set(); let searches = 0, lists = 0, webs = 0;
  for (const m of g.members) {
    if (m.kind === "read") files.add(m.target || m.key);
    else if (m.kind === "search") searches++;
    else if (m.kind === "list") lists++;
    else webs++;
  }
  const pl = (n, w, p) => n + " " + (n === 1 ? w : p || w + "s");
  const parts = [];
  if (files.size) parts.push(pl(files.size, "file"));
  if (searches) parts.push(pl(searches, "search", "searches"));
  if (lists) parts.push(pl(lists, "listing"));
  if (webs) parts.push(pl(webs, "web search", "web searches"));
  return { verb: "Explored", text: parts.join(", ") };
}

// ---------- reply split ----------
// Trailing prose is the answer; everything before it is process. A reply with
// no trailing prose (stopped on a tool call, or only commentary) has no answer
// and cannot fold. A text-only reply is all answer.
export function splitReply(runItems) {
  let k = runItems.length;
  while (k > 0 && runItems[k - 1].kind === "assistant" && runItems[k - 1].phase !== "commentary" && runItems[k - 1].text.trim()) k--;
  return { progress: runItems.slice(0, k), answer: runItems.slice(k) };
}

export function replyElapsed(runItems, turnInfo) {
  const first = runItems[0], last = runItems[runItems.length - 1];
  if (!first) return null;
  const t = turnInfo && turnInfo[first.turn];
  if (t && t.dur > 0 && first.turn === last.turn) return t.dur;
  return first.ts && last.ts && last.ts > first.ts ? last.ts - first.ts : null;
}

export function buildReply(runItems, turnInfo) {
  const { progress, answer } = splitReply(runItems);
  const steps = buildSteps(progress);
  const summary = summarize(steps);
  const aborted = !!(turnInfo && runItems.length && turnInfo[runItems[runItems.length - 1].turn]?.end === "aborted");
  return {
    steps, items: groupSteps(steps), answer, summary, aborted,
    elapsed: replyElapsed(runItems, turnInfo),
    foldable: steps.length > 0 && answer.length > 0,
  };
}

// ---------- display helpers ----------
export function shortPath(p, n = 64) {
  p = String(p || "");
  if (p.length <= n) return p;
  const parts = p.split(FILE_PATH_SEP);
  let out = parts.pop();
  while (parts.length && (out.length + parts[parts.length - 1].length + 1) < n - 2) out = parts.pop() + "/" + out;
  return "…/" + out;
}
export { countLines, diffStats };
