// UI. md.js (esc, md) and model.js are prepended at build time.
// mount(root, opt) fills one viewer. openViewer() opens it as a fullscreen layer.
/* global esc, md, buildReply, groupLabel, shortPath, countLines */
const SHELL = [
"<div id=\"prog\"></div>",
"<header class=\"bar\"><button type=\"button\" id=\"b-side\" class=\"ico\" title=\"Sidebar\">☰</button>",
"<div class=\"id\"><div class=\"nm\" id=\"title\">Session</div><div class=\"sub\" id=\"meta\"></div></div>",
"<div class=\"tools\">",
"<input type=\"search\" id=\"q\" placeholder=\"Search\" autocomplete=\"off\">",
"<span id=\"cnt\"></span>",
"<button type=\"button\" id=\"b-prev\" title=\"Previous\">↑</button>",
"<button type=\"button\" id=\"b-next\" title=\"Next\">↓</button>",
"<button type=\"button\" data-f=\"thinking\" class=\"on\">Thinking</button>",
"<button type=\"button\" data-f=\"system\">System</button>",
"<button type=\"button\" id=\"b-rep\" title=\"Unfold or fold every reply\">Replies</button>",
"<button type=\"button\" id=\"b-all\" title=\"Expand or collapse step details\">Details</button>",
"<button type=\"button\" id=\"b-open\">Open</button>",
"<input type=\"file\" id=\"file\" accept=\".jsonl,.json,.txt\" hidden>",
"<button type=\"button\" id=\"b-theme\" title=\"Theme\">◐</button>",
"<button type=\"button\" id=\"b-close\" class=\"close\" title=\"Close\" hidden>×</button>",
"</div></header>",
"<main><aside id=\"aside\">",
"<div class=\"tabs\"><button type=\"button\" id=\"t-ses\" class=\"on\">Sessions</button><button type=\"button\" id=\"t-turn\">Prompts</button></div>",
"<input type=\"search\" id=\"side-f\" placeholder=\"Filter\" autocomplete=\"off\">",
"<div id=\"side-l\"></div></aside>",
"<div id=\"sc\"><div id=\"sp\"></div>",
"<div id=\"empty\"><div><h2>Drop a session here</h2><p>Drop a rollout jsonl file, choose Open, or paste its contents.</p></div></div>",
"</div></main><div id=\"drop\">Drop to open</div>",
].join("");

function mount(root, opt) {
"use strict";
opt = opt || {};
root.classList.add("osv");
root.innerHTML = SHELL;
const $ = (s) => root.querySelector(s);
const dropL = [];
const on = (el, ev, fn, o) => { el.addEventListener(ev, fn, o); dropL.push(() => el.removeEventListener(ev, fn, o)); };
const top = () => { const m = document.querySelector(".osv.modal"); return root.isConnected && (!m || m === root); };
const sc = $("#sc"), sp = $("#sp"), emptyEl = $("#empty");
if (opt.mode === "modal") $("#b-close").hidden = false;

const S = {
  items: [], turnInfo: [], meta: null, name: "", ms: null, loading: false,
  rows: [], outline: [], locate: new Map(), stepLoc: new Map(), rowOfItem: new Map(),
  choice: new Map(),          // key -> bool: what the reader chose (wins over defaults)
  allReplies: null, allDetails: false,
  f: { thinking: true, system: false },
  q: "", qre: null, matches: [], mi: -1,
  side: "turn", sessions: null, cur: null, curPrompt: -1,
};
const PANEL_KINDS = new Set(["command", "read", "search", "list", "edit", "mcp", "script", "generic", "thought", "plan"]);
const EST = { user: 90, sys: 60, cmp: 34, cap: 40, step: 30, group: 30, foot: 30, ans: 100 };

// ---------- formatting ----------
const fdur = (ms) => (ms == null ? "" : ms < 1000 ? ms + "ms" : ms < 60000 ? (ms / 1000).toFixed(1) + "s" : Math.floor(ms / 60000) + "m " + Math.round((ms % 60000) / 1000) + "s");
const fsec = (s) => (s == null ? "" : fdur(Math.round(s * 1000)));
const ftime = (t) => (t ? new Date(t).toLocaleTimeString([], { hour12: false }) : "");
const fnum = (n) => (n >= 1e6 ? (n / 1e6).toFixed(1) + "M" : n >= 1e3 ? (n / 1e3).toFixed(1) + "k" : String(n));
const fsize = (n) => (n >= 1e6 ? (n / 1e6).toFixed(1) + " MB" : Math.round(n / 1024) + " KB");
const firstLine = (s, n) => { const l = String(s || "").split("\n").find((x) => x.trim()) || ""; return l.trim().slice(0, n || 160); };
const plural = (n, w, p) => n + " " + (n === 1 ? w : p || w + "s");
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const hl = (html) => (S.qre ? html.replace(/(^|>)([^<]+)/g, (m, a, t) => a + t.replace(S.qre, "<mark>$&</mark>")) : html);
const stripAnsi = (s) => String(s || "").replace(/\u001b\[[0-9;?]*[ -/]*[@-~]/g, "");
const imgUrls = (list) => (list || []).filter(Boolean);
const imgs = (list) => imgUrls(list).map((u) => '<img loading="lazy" src="' + esc(u) + '">').join("");
const isViewImage = (st) => st.kind === "image" || (st.kind === "generic" && /(^|\.)view_image$/i.test(st.name || ""));
const thumbRow = (list) => {
  const urls = imgUrls(list);
  if (!urls.length) return "";
  return '<div class="thumbs">' + urls.map((u) => '<img loading="lazy" alt="" src="' + esc(u) + '">').join("") + "</div>";
};

// ---------- disclosure: reader's choice > failure latch > default ----------
const chosen = (key) => S.choice.get(key);
const failedOpen = (st) => st.status === "failed" && !st.recovered;
function stepOpen(st) {
  const c = chosen(st.key);
  return c !== undefined ? c : S.allDetails || failedOpen(st) || st.kind === "plan";
}
function groupOpen(g) {
  const c = chosen(g.key);
  return c !== undefined ? c : S.allDetails || g.members.some(failedOpen);
}
function toggle(key, cur) { S.choice.set(key, !cur); }

// ---------- detail panels (codeg's DetailBox) ----------
const lineFig = (text) => { const n = countLines(text); return n ? plural(n, "line") : "no output"; };
function box(opts) {
  const o = opts;
  return '<div class="box' + (o.danger ? " danger" : "") + '">' +
    (o.head ? '<div class="bh">' + o.head + "</div>" : "") +
    '<div class="bb">' + o.body + "</div>" +
    '<div class="bf"><span>' + (o.foot || "") + '</span><span class="acts">' + (o.acts || "") + "</span></div></div>";
}
const cp = (what, label) => '<button class="cp" data-cp="' + what + '">' + label + "</button>";
const preH = (t) => '<pre class="pl">' + hl(esc(t)) + "</pre>";
function diffH(text) {
  return '<pre class="pl">' + String(text).split("\n").map((l) => {
    const c = l[0] === "+" ? "add" : l[0] === "-" ? "del" : l[0] === "@" ? "hunk" : "";
    return '<span class="ln' + (c ? " " + c : "") + '">' + hl(esc(l)) + "</span>";
  }).join("") + "</pre>";
}

function outputBlock(text) {
  const t = stripAnsi(text).replace(/\n+$/, "");
  return t.trim() ? preH(t) : '<div class="noout">No output</div>';
}

function commandPanel(st) {
  const out = stripAnsi(st.output || "");
  const head = [st.cwd ? esc(shortPath(st.cwd, 60)) : "", st.exit != null && st.exit !== 0 ? "exit " + st.exit : "", st.polls ? st.polls + " polls" : "", st.session != null ? "session " + st.session : ""].filter(Boolean).join(" · ");
  const body = '<div class="cmd">' + hl(esc(st.command)) + "</div>" + '<div class="sepl"></div>' + outputBlock(out) + imgs(st.images);
  return box({ head: head || "", body, danger: st.status === "failed", foot: lineFig(out), acts: cp("cmd", "copy command") + cp("out", "copy output") });
}

function editPanel(st) {
  return st.files.map((f) => {
    const stat = '<span class="st"><b class="add">+' + f.add + '</b> <b class="del">−' + f.del + "</b></span>";
    const head = '<span class="fp">' + esc(f.type || "") + " " + esc(f.path) + (f.to ? " → " + esc(f.to) : "") + "</span>" + stat;
    const text = f.text != null ? (f.type === "add" ? f.text.split("\n").map((l) => "+" + l).join("\n") : f.text) : "";
    return box({ head, body: text ? diffH(text) : '<div class="noout">Diff not recorded</div>', foot: plural(f.add + f.del, "changed line"), acts: cp("patch", "copy diff") });
  }).join("") || (st.patch ? box({ body: diffH(st.patch), foot: "", acts: cp("patch", "copy patch") }) : "");
}

function genericPanel(label, input, output, images, st) {
  const out = stripAnsi(output || "");
  let body = "";
  if (input) body += '<div class="lbl">' + label + "</div>" + preH(input);
  body += (input ? '<div class="sepl"></div><div class="lbl">result</div>' : "") + outputBlock(out) + imgs(images);
  return box({ body, danger: st.status === "failed", foot: lineFig(out), acts: cp("out", "copy output") });
}

// ---------- step rows ----------
const chev = '<i class="chev">›</i>';
const hd = (st, verb, text, extra, fig, open, expandable) =>
  '<div class="hd' + (expandable ? " x" : "") + (open ? " open" : "") + '"' + (expandable ? ' data-tg="' + esc(st.key) + '"' : "") + '><span class="lb"><b class="vb">' + esc(verb) + '</b><span class="tx">' + hl(esc(text || "")) + "</span>" + (extra ? '<span class="ex">' + extra + "</span>" : "") + (expandable ? chev : "") + '</span><span class="fig">' + (fig || "") + "</span></div>";

function stepFig(st) {
  if (st.status === "running") return '<span class="run">running</span>';
  if (st.status === "failed") return '<span class="bad">' + (st.exit != null && st.exit !== 0 ? "exit " + st.exit : "failed") + "</span>";
  if (st.answer) return "<span>" + st.answer + "</span>";
  if (st.kind === "edit") return '<b class="add">+' + st.add + '</b> <b class="del">−' + st.del + "</b>";
  const secs = st.wall != null ? st.wall : st.dur;
  const bits = [];
  if (st.kind === "read" && st.output) bits.push(plural(countLines(stripAnsi(st.output)), "line"));
  if (secs != null && secs >= 10) bits.push(fsec(secs));
  if (st.session != null && !st.polls) bits.push("background");
  return bits.length ? "<span>" + bits.join(" · ") + "</span>" : "";
}

const EDIT_VERB = { add: "Created", delete: "Deleted", update: "Edited" };
function stepHead(st, open) {
  const fig = stepFig(st);
  switch (st.kind) {
    case "command": {
      const lines = String(st.command).split("\n");
      return hd(st, "Command", lines[0].trim(), st.extraLines > 0 ? "+" + plural(st.extraLines, "line") : "", fig, open, true);
    }
    case "read": return hd(st, "Read", shortPath(st.target), "", fig, open, true);
    case "search": return hd(st, "Searched", st.target, "", fig, open, true);
    case "list": return hd(st, "Listed", shortPath(st.target), "", fig, open, true);
    case "edit": {
      const one = st.files.length === 1 ? st.files[0] : null;
      const verb = one ? (one.to ? "Moved" : EDIT_VERB[one.type] || "Edited") : "Edited";
      return hd(st, verb, one ? shortPath(one.path) : plural(st.files.length, "file"), one && one.to ? "→ " + esc(shortPath(one.to, 40)) : "", fig, open, true);
    }
    case "mcp": return hd(st, st.tool, st.server, "", fig, open, true);
    case "script": return hd(st, "Script", firstLine(st.target), st.lines + "-line script", fig, open, true);
    case "generic": return hd(st, st.name, firstLine(String(st.input || "").replace(/\s+/g, " "), 120), "", fig, open, true);
    case "web": return hd(st, "Searched the web", st.target, "", "", false, false);
    case "image": return hd(st, "Viewed image", shortPath(st.target), "", fig, open, (st.images || []).some(Boolean));
    case "agent": return hd(st, "Agent", st.target, "", "", false, false);
    case "thought": return hd(st, "Thought", st.title || "", "", "", open, !!st.text);
    case "plan": return hd(st, "Plan", firstLine(st.text, 100), "", "", open, true);
    default: return "";
  }
}

function stepBody(st) {
  switch (st.kind) {
    case "command": case "read": case "search": case "list": return commandPanel(st) + (st.scriptOut ? genericPanel("script output", "", st.scriptOut, [], st) : "");
    case "edit": return editPanel(st) + (st.scriptOut ? genericPanel("script output", "", st.scriptOut, [], st) : "");
    case "mcp": return genericPanel("arguments", st.args, st.output + (st.scriptOut ? "\n" + st.scriptOut : ""), st.images, st);
    case "script": return genericPanel("script", st.input, st.output, st.images, st);
    case "generic": return genericPanel("arguments", st.input, st.output, st.images, st);
    case "image": return imgs(st.images);
    case "thought": return '<div class="th md">' + hl(md(st.text)) + "</div>";
    case "plan": return '<div class="th md">' + hl(md(st.text)) + "</div>";
    default: return "";
  }
}

function stepRow(r) {
  const st = r.step;
  const cls = "tl" + (r.rail ? " " + r.rail : "") + (r.child ? " child" : "") + " s-" + st.status;
  if (st.kind === "note") return '<div class="in ' + cls + '"><span class="mk dot"></span><div class="md note' + (st.muted ? " muted" : "") + '">' + hl(md(st.text)) + "</div></div>";
  if (st.kind === "line") return '<div class="in ' + cls + '"><span class="mk dot"></span><div class="hd"><span class="lb"><span class="tx">' + hl(esc(firstLine(st.text, 300))) + "</span></span></div></div>";
  const open = stepOpen(st);
  const expandable = st.kind !== "web" && st.kind !== "agent" && st.kind !== "line";
  const body = open && expandable ? '<div class="panel">' + stepBody(st) + "</div>" : "";
  const thumbs = !body && isViewImage(st) ? thumbRow(st.images) : "";
  return '<div class="in ' + cls + (body ? " hasbody" : "") + '"><span class="mk' + (r.child ? " dot" : "") + '"></span>' + stepHead(st, open) + thumbs + body + "</div>";
}

function groupRow(r) {
  const g = r.g, open = groupOpen(g);
  const lab = groupLabel(g);
  const bad = g.members.filter(failedOpen).length;
  const fig = bad ? '<span class="bad">' + bad + " failed</span>" : "";
  const cls = "tl" + (r.rail ? " " + r.rail : "") + (r.running ? " s-running" : bad ? " s-failed" : "");
  return '<div class="in ' + cls + '"><span class="mk"></span><div class="hd x' + (open ? " open" : "") + '" data-tg="' + esc(g.key) + '"><span class="lb"><b class="vb">' + esc(lab.verb) + '</b><span class="tx">' + esc(lab.text) + "</span>" + chev + '</span><span class="fig">' + fig + "</span></div></div>";
}

function capRow(r) {
  const m = r.m, s = m.summary;
  const bits = [];
  if (s.steps > 0) bits.push(plural(s.steps, "step"));
  if (s.failed > 0) {
    bits.push(s.unrecovered > 0
      ? '<a class="bad" data-jump="' + esc(s.firstBad) + '" title="Show the failure">' + s.unrecovered + " failed</a>"
      : '<span class="rec">' + s.failed + " failed, recovered</span>");
  }
  if (m.aborted) bits.push('<span class="bad">interrupted</span>');
  if (m.elapsed) bits.push(fdur(m.elapsed));
  const c = s.counts, tip = [];
  if (c.commands) tip.push(plural(c.commands, "command"));
  if (c.edits) tip.push(plural(c.edits, "edit"));
  if (c.agents) tip.push(plural(c.agents, "agent"));
  if (c.mcp) tip.push(plural(c.mcp, "MCP call"));
  if (c.web) tip.push(plural(c.web, "web lookup"));
  if (c.reads) tip.push(plural(c.reads, "file read"));
  if (c.searches) tip.push(plural(c.searches, "search", "searches"));
  const fold = r.foldable;
  return '<div class="in"><div class="cap' + (fold ? " x" : "") + (r.open ? " open" : "") + '"' + (fold ? ' data-tg="' + esc(r.rk) + '"' : "") + ' title="' + esc(tip.join(" · ")) + '"><b>Activity</b><span class="cs">' + bits.join(" · ") + "</span>" + (fold ? chev : "") + "</div></div>";
}

function footRow(r) {
  const s = r.m.summary;
  const what = [s.steps ? plural(s.steps, "step") : "", r.m.elapsed ? fdur(r.m.elapsed) : ""].filter(Boolean).join(" · ") || "Activity";
  return '<div class="in tl last foot"><span class="mk dot end"></span><button class="fold" data-fold="' + esc(r.rk) + '">Collapse ' + esc(what) + ' <i class="chev up">›</i></button></div>';
}

function clipBox(key, html, cls) {
  const open = S.choice.get("c" + key) === true;
  return '<div class="clip ' + cls + (open ? " open" : "") + '">' + html + '</div><button class="more" data-more="' + esc(key) + '">' + (open ? "Show less ▴" : "Show more ▾") + "</button>";
}

function renderRow(r) {
  switch (r.t) {
    case "user": {
      const it = r.item;
      return '<div class="in msg user"><div class="who">You<i>' + ftime(it.ts) + "</i><span>#" + r.n + "</span></div>" + clipBox(r.key, '<div class="md">' + hl(md(it.text)) + "</div>" + imgs(it.images), "u") + "</div>";
    }
    case "sys": {
      const it = r.item;
      return '<div class="in msg sys"><div class="who">System · ' + esc(it.label) + "</div>" + clipBox(r.key, '<pre class="pl">' + hl(esc(it.text)) + "</pre>", "s") + "</div>";
    }
    case "cmp": return '<div class="in cmpl">context compacted</div>';
    case "ans": return '<div class="in ans md">' + hl(md(r.item.text)) + "</div>";
    case "cap": return capRow(r);
    case "foot": return footRow(r);
    case "group": return groupRow(r);
    case "step": return stepRow(r);
    default: return "";
  }
}

// ---------- row building ----------
const modelCache = new Map();
function replyModel(items) {
  const a = items[0], b = items[items.length - 1];
  const t = S.turnInfo[b.turn];
  const key = a.i + ":" + b.i + ":" + items.length + ":" + (t ? t.end + t.dur : "");
  let m = modelCache.get(key);
  if (!m) {
    m = buildReply(items, S.turnInfo);
    for (const st of m.steps) st.recovered = m.summary.recovered.has(st.key);
    modelCache.set(key, m);
    if (modelCache.size > 3000) modelCache.delete(modelCache.keys().next().value);
  }
  return m;
}

function buildRows() {
  const rows = [], outline = [], locate = new Map(), stepLoc = new Map(), rowOfItem = new Map();
  const segs = [];
  let run = [];
  const flush = () => { if (run.length) segs.push({ t: "run", items: run }); run = []; };
  for (const it of S.items) {
    if (it.kind === "user") { flush(); segs.push({ t: "user", item: it }); }
    else if (it.kind === "system") { if (S.f.system) { flush(); segs.push({ t: "sys", item: it }); } }
    else if (it.kind === "compaction") { flush(); segs.push({ t: "cmp", item: it }); }
    else if (it.kind === "turn") continue;
    else if (it.kind === "reasoning" && !S.f.thinking) continue;
    else run.push(it);
  }
  flush();
  let lastRun = -1;
  segs.forEach((g, k) => { if (g.t === "run") lastRun = k; });
  let n = 0;
  const add = (row, src) => {
    row.p = n; row.src = src || [];
    rows.push(row);
    for (const i of row.src) rowOfItem.set(i, rows.length - 1);
    return row;
  };
  segs.forEach((g, k) => {
    if (g.t === "user") {
      n++;
      outline.push({ i: g.item.i, n, ts: g.item.ts, title: firstLine(g.item.text, 120), steps: 0, key: "u" + g.item.i });
      add({ t: "user", key: "u" + g.item.i, item: g.item, n }, [g.item.i]);
    } else if (g.t === "sys") add({ t: "sys", key: "y" + g.item.i, item: g.item }, [g.item.i]);
    else if (g.t === "cmp") add({ t: "cmp", key: "m" + g.item.i, item: g.item }, [g.item.i]);
    else {
      const m = replyModel(g.items);
      const rk = "r" + g.items[0].i;
      if (outline.length) outline[outline.length - 1].steps += m.summary.steps;
      const c = chosen(rk);
      const open = !m.foldable ? true : c !== undefined ? c : S.allReplies !== null ? S.allReplies : (k === lastRun && !S.loading);
      if (m.steps.length) {
        add({ t: "cap", key: "c" + rk, rk, m, open, foldable: m.foldable });
        const tl = [];
        if (open) {
          for (const item of m.items) {
            if (item.type === "group") {
              const gopen = groupOpen(item);
              const gsrc = item.members.flatMap((x) => x.src);
              tl.push({ t: "group", key: item.key, g: item, running: item.members.some((x) => x.status === "running"), src: gsrc });
              if (gopen) for (const x of item.members) tl.push({ t: "step", key: x.key, step: x, child: true, src: x.src });
            } else tl.push({ t: "step", key: item.step.key, step: item.step, src: item.step.src });
          }
          // the rail runs on into the foot when the reply is foldable
          tl.forEach((row, idx) => {
            const first = idx === 0, last = idx === tl.length - 1 && !m.foldable;
            row.rail = first && last ? "only" : first ? "first" : last ? "last" : "";
          });
          for (const row of tl) add(row, row.src);
          if (m.foldable) add({ t: "foot", key: "f" + rk, rk, m });
        }
        const groupOfStep = new Map();
        for (const item of m.items) if (item.type === "group") for (const x of item.members) groupOfStep.set(x.key, item.key);
        for (const st of m.steps) {
          const loc = { rk: m.foldable ? rk : null, gk: groupOfStep.get(st.key) || null, sk: st.key, ex: PANEL_KINDS.has(st.kind) };
          for (const i of st.src) locate.set(i, loc);
          stepLoc.set(st.key, loc);
        }
      }
      for (const it of m.answer) add({ t: "ans", key: "a" + it.i, item: it }, [it.i]);
    }
  });
  S.rows = rows; S.outline = outline; S.locate = locate; S.stepLoc = stepLoc; S.rowOfItem = rowOfItem;
}

// ---------- virtual list ----------
const H = [];
const HM = new Map();      // measured height by row key
let OFF = [0], offValid = 0;
const nodes = new Map();
let raf = 0;
const heightFor = (r) => {
  const known = HM.get(r.key);
  if (known) return known;
  let h = EST[r.t] || 36;
  if (r.t === "step" && isViewImage(r.step) && !stepOpen(r.step) && imgUrls(r.step.images).length) h += 82;
  return h;
};
function offsetOf(i) {
  if (i > offValid) { for (let k = offValid; k < i; k++) OFF[k + 1] = OFF[k] + H[k]; offValid = i; }
  return OFF[i];
}
function findIndex(y) {
  const n = S.rows.length;
  offsetOf(n);
  let lo = 0, hi = n - 1;
  while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (OFF[mid] <= y) lo = mid; else hi = mid - 1; }
  return lo;
}
const schedule = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; render(); }); };

function mk(i) {
  const el = document.createElement("div");
  const r = S.rows[i];
  el.className = "row t-" + r.t;
  el.dataset.r = i;
  el.innerHTML = renderRow(r);
  el.style.transform = "translateY(" + offsetOf(i) + "px)";
  return el;
}

function render() {
  const n = S.rows.length;
  emptyEl.style.display = n || S.loading ? "none" : "flex";
  const top = sc.scrollTop, vh = sc.clientHeight;
  sp.style.height = offsetOf(n) + "px";
  if (!n) { for (const el of nodes.values()) el.remove(); nodes.clear(); return; }
  const a = Math.max(0, findIndex(top - 800)), b = Math.min(n, findIndex(top + vh + 800) + 1);
  for (const [i, el] of nodes) if (i < a || i >= b) { el.remove(); nodes.delete(i); }
  const frag = document.createDocumentFragment();
  for (let i = a; i < b; i++) if (!nodes.has(i)) { const el = mk(i); nodes.set(i, el); frag.appendChild(el); }
  sp.appendChild(frag);
  measure(top);
  const p = S.rows[Math.min(n - 1, findIndex(top + 4))].p;
  if (p !== S.curPrompt) { S.curPrompt = p; markCurrent(); }
}

function checkClips() { // "Show more" only where the clamp really cuts the content
  for (const [, el] of nodes) {
    const c = el.querySelector(".clip");
    if (!c) continue;
    if (c.classList.contains("open")) continue;
    if (c.scrollHeight > c.clientHeight + 1) el.dataset.over = "1"; else delete el.dataset.over;
  }
}

function measure(top) {
  checkClips();
  offsetOf(S.rows.length);
  const ch = [];
  for (const [i, el] of nodes) {
    const h = el.getBoundingClientRect().height;
    if (Math.abs(h - H[i]) > 0.5) ch.push(i, h);
  }
  if (!ch.length) return;
  let drift = 0;
  for (let k = 0; k < ch.length; k += 2) { const i = ch[k]; if (OFF[i] + H[i] <= top) drift += ch[k + 1] - H[i]; }
  for (let k = 0; k < ch.length; k += 2) {
    const i = ch[k];
    H[i] = ch[k + 1];
    HM.set(S.rows[i].key, H[i]);
    if (i < offValid) offValid = i;
  }
  for (const [i, el] of nodes) el.style.transform = "translateY(" + offsetOf(i) + "px)";
  sp.style.height = offsetOf(S.rows.length) + "px";
  if (drift) sc.scrollTop = top + drift;
  schedule();
}
on(sc, "scroll", schedule, { passive: true });
on(window, "resize", schedule);

function redrawRow(i) {
  const el = nodes.get(i);
  if (!el) return;
  el.innerHTML = renderRow(S.rows[i]);
  measure(sc.scrollTop);
}
function redrawAll() {
  for (const [i, el] of nodes) el.innerHTML = renderRow(S.rows[i]);
  measure(sc.scrollTop);
}

// Rebuild rows (structure changed), keeping the row `anchorKey` where it was on screen.
function rebuild(anchorKey, screenY) {
  let key = anchorKey, y = screenY;
  if (key == null && S.rows.length) {
    const i = findIndex(sc.scrollTop);
    key = S.rows[i].key;
    y = offsetOf(i) - sc.scrollTop;
  }
  buildRows();
  H.length = 0;
  for (const r of S.rows) H.push(heightFor(r));
  OFF = [0]; offValid = 0;
  for (const el of nodes.values()) el.remove();
  nodes.clear();
  if (key != null) {
    const idx = S.rows.findIndex((r) => r.key === key);
    if (idx >= 0) sc.scrollTop = Math.max(0, offsetOf(idx) - (y || 0));
  }
  renderOutline();
  schedule();
}
const keyAt = (el) => S.rows[+el.closest(".row").dataset.r].key;

function toggleKey(el, key) {
  const i = +el.closest(".row").dataset.r;
  const row = S.rows[i];
  const structural = key[0] === "r" || key[0] === "g";
  const cur = key[0] === "r" ? row.open : key[0] === "g" ? groupOpen(row.g) : stepOpen(row.step);
  toggle(key, cur);
  HM.delete(row.key);
  if (structural) rebuild(row.key, offsetOf(i) - sc.scrollTop);
  else redrawRow(i);
}

// rebuild rows without any scroll anchoring (caller sets scrollTop)
function applyRows() {
  buildRows();
  H.length = 0;
  for (const r of S.rows) H.push(heightFor(r));
  OFF = [0]; offValid = 0;
  for (const el of nodes.values()) el.remove();
  nodes.clear();
  renderOutline();
}

sp.addEventListener("click", (e) => {
  const t = e.target;
  const jump = t.closest("[data-jump]");
  if (jump) { e.stopPropagation(); jumpTo(jump.dataset.jump); return; }
  const c = t.closest("[data-cp]");
  if (c) { copyFrom(c); return; }
  const more = t.closest("[data-more]");
  if (more) {
    const k = "c" + more.dataset.more;
    S.choice.set(k, S.choice.get(k) !== true);
    const el = more.closest(".row");
    HM.delete(S.rows[+el.dataset.r].key);
    redrawRow(+el.dataset.r);
    return;
  }
  const fold = t.closest("[data-fold]");
  if (fold) {
    const rk = fold.dataset.fold;
    S.choice.set(rk, false);
    applyRows();
    const idx = S.rows.findIndex((r) => r.key === "c" + rk);
    if (idx >= 0) sc.scrollTop = Math.max(0, offsetOf(idx) - 12);
    schedule();
    return;
  }
  const tg = t.closest("[data-tg]");
  if (tg) toggleKey(tg, tg.dataset.tg);
});

function copyFrom(btn) {
  const r = S.rows[+btn.closest(".row").dataset.r];
  const st = r.step;
  const what = btn.dataset.cp;
  const text = what === "cmd" ? st.command : what === "out" ? stripAnsi(st.output || st.scriptOut || "") : what === "patch" ? st.patch || (st.files || []).map((f) => f.path + "\n" + (f.text || "")).join("\n") : "";
  const done = () => { const old = btn.textContent; btn.textContent = "copied"; setTimeout(() => { btn.textContent = old; }, 1200); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => {});
  else { const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); done(); }
}

// open everything needed so a step is visible: its reply, its group, its panel
function reveal(loc) {
  if (loc.rk) S.choice.set(loc.rk, true);
  if (loc.gk) S.choice.set(loc.gk, true);
  if (loc.ex) S.choice.set(loc.sk, true);
}
function jumpTo(stepKey) {
  const loc = S.stepLoc.get(stepKey);
  if (loc) reveal({ ...loc, sk: stepKey, ex: true });
  applyRows();
  const idx = S.rows.findIndex((r) => r.key === stepKey);
  if (idx >= 0) sc.scrollTop = Math.max(0, offsetOf(idx) - sc.clientHeight / 3);
  schedule();
}

// ---------- search (item level; reveals folded content) ----------
function haystack(it) {
  if (it._h !== undefined) return it._h;
  const p = [it.text, it.label, it.command, it.input, it.args, it.path, it.name, it.output && it.output.text, it.queries && it.queries.join(" ")];
  for (const f of it.files || []) p.push(f.path, f.text);
  for (const c of it.children || []) p.push(c.command, c.output && (c.output.text || c.output), c.args, c.path, c.queries && c.queries.join(" "), (c.files || []).map((f) => f.path + " " + f.text).join(" "));
  return (it._h = p.filter((x) => typeof x === "string").join("\n").toLowerCase());
}
function runSearch(jump) {
  const q = $("#q").value.trim();
  S.q = q;
  S.qre = q ? new RegExp(reEsc(esc(q)), "gi") : null;
  S.matches = []; S.mi = -1;
  if (q) {
    const lq = q.toLowerCase();
    for (const it of S.items) {
      if (it.kind === "turn" || (it.kind === "system" && !S.f.system) || (it.kind === "reasoning" && !S.f.thinking)) continue;
      if (haystack(it).includes(lq)) S.matches.push(it.i);
    }
  }
  $("#cnt").textContent = q ? (S.matches.length ? "0/" + S.matches.length : "0") : "";
  if (jump && S.matches.length) go(0); else redrawAll();
}
function go(k) {
  if (!S.matches.length) return;
  S.mi = (k + S.matches.length) % S.matches.length;
  const i = S.matches[S.mi];
  const loc = S.locate.get(i);
  if (loc) reveal(loc);
  applyRows();
  const idx = S.rowOfItem.get(i);
  if (idx != null) sc.scrollTop = Math.max(0, offsetOf(idx) - 70);
  $("#cnt").textContent = (S.mi + 1) + "/" + S.matches.length;
  schedule();
}
let qt = 0;
$("#q").addEventListener("input", () => { clearTimeout(qt); qt = setTimeout(() => runSearch(true), 200); });
$("#q").addEventListener("keydown", (e) => {
  if (e.key === "Enter") { e.preventDefault(); go(S.mi + (e.shiftKey ? -1 : 1)); }
  if (e.key === "Escape") { e.stopPropagation(); e.target.value = ""; runSearch(false); e.target.blur(); }
});
$("#b-next").onclick = () => go(S.mi + 1);
$("#b-prev").onclick = () => go(S.mi - 1);

// ---------- prompts navigation ----------
function gotoPrompt(n) {
  const o = S.outline[Math.max(0, Math.min(S.outline.length - 1, n - 1))];
  if (!o) return;
  const idx = S.rows.findIndex((r) => r.key === o.key);
  if (idx >= 0) { sc.scrollTop = offsetOf(idx); schedule(); }
}
on(window, "keydown", (e) => {
  if (!top()) return;
  if (e.key === "Escape" && opt.mode === "modal") { if (opt.close) opt.close(); return; }
  if (/INPUT|TEXTAREA/.test(document.activeElement.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
  if (opt.mode === "modal" && !root.contains(document.activeElement) && document.activeElement !== document.body) return;
  if (e.key === "/") { e.preventDefault(); $("#q").focus(); }
  else if (e.key === "j") gotoPrompt(Math.max(1, S.curPrompt) + (S.curPrompt < 1 ? 0 : 1));
  else if (e.key === "k") gotoPrompt(S.curPrompt - 1);
});

// ---------- toolbar ----------
root.querySelectorAll("[data-f]").forEach((b) => (b.onclick = () => {
  const k = b.dataset.f;
  S.f[k] = !S.f[k];
  b.classList.toggle("on", S.f[k]);
  rebuild();
  runSearch(false);
}));
$("#b-rep").onclick = () => {
  const open = S.allReplies !== true;
  S.allReplies = open;
  for (const k of [...S.choice.keys()]) if (k[0] === "r") S.choice.delete(k);
  $("#b-rep").classList.toggle("on", open);
  rebuild();
};
$("#b-all").onclick = () => {
  S.allDetails = !S.allDetails;
  for (const k of [...S.choice.keys()]) if (k[0] !== "r" && k[0] !== "c") S.choice.delete(k);
  HM.clear();
  $("#b-all").classList.toggle("on", S.allDetails);
  rebuild();
};
$("#b-theme").onclick = () => {
  const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme:dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
};
if (opt.close) $("#b-close").onclick = () => opt.close();
$("#b-side").onclick = () => $("#aside").classList.toggle("hide");

// ---------- sidebar ----------
function markCurrent() {
  const l = $("#side-l");
  const old = l.querySelector(".si.cur");
  if (old) old.classList.remove("cur");
  const el = l.querySelector('.si[data-n="' + S.curPrompt + '"]');
  if (el) { el.classList.add("cur"); const r = el.getBoundingClientRect(), p = l.getBoundingClientRect(); if (r.top < p.top || r.bottom > p.bottom) el.scrollIntoView({ block: "nearest" }); }
}
function renderOutline() { if (S.side === "turn") renderSide(); }
function renderSide() {
  const f = $("#side-f").value.trim().toLowerCase();
  const l = $("#side-l");
  let html = "";
  if (S.side === "ses") {
    for (const s of S.sessions || []) {
      const hay = (s.title + " " + s.cwd + " " + s.id).toLowerCase();
      if (f && !hay.includes(f)) continue;
      html += '<div class="si' + (S.cur === s.id ? " cur" : "") + '" data-id="' + esc(s.id) + '"><div class="t">' + esc(s.title || (s.cwd ? s.cwd.split(/[\\/]/).pop() : "") || "(no prompt)") + '</div><div class="s">' + esc(new Date(s.mtime).toLocaleString([], { hour12: false }) + " · " + fsize(s.size) + " · " + (s.cwd || "")) + "</div></div>";
    }
  } else {
    for (const o of S.outline) {
      if (f && !o.title.toLowerCase().includes(f)) continue;
      html += '<div class="si" data-n="' + o.n + '"><div class="t"><b>' + o.n + ".</b> " + esc(o.title || "(no prompt)") + '</div><div class="s">' + ftime(o.ts) + (o.steps ? " · " + plural(o.steps, "step") : "") + "</div></div>";
    }
  }
  l.innerHTML = html || '<div class="si s">' + (S.side === "ses" ? "No sessions" : "No prompts") + "</div>";
  if (S.side === "turn") markCurrent();
}
function setSide(k) {
  S.side = k;
  $("#t-ses").classList.toggle("on", k === "ses");
  $("#t-turn").classList.toggle("on", k === "turn");
  renderSide();
}
$("#t-ses").onclick = () => setSide("ses");
$("#t-turn").onclick = () => setSide("turn");
$("#side-f").addEventListener("input", renderSide);
$("#side-l").addEventListener("click", (e) => {
  const el = e.target.closest(".si");
  if (!el) return;
  if (el.dataset.id) loadSession(el.dataset.id);
  else if (el.dataset.n) gotoPrompt(+el.dataset.n);
});

// ---------- header meta ----------
function renderMeta() {
  const m = S.meta;
  $("#title").textContent = S.name || "Session";
  const meta = $("#meta");
  if (!m) { meta.textContent = ""; meta.removeAttribute("title"); return; }
  const t = m.tokens;
  const cwd = m.cwd ? m.cwd.split(/[\\/]/).filter(Boolean).slice(-2).join("/") : "";
  const dur = m.startedAt && m.endedAt ? fdur(m.endedAt - m.startedAt) : "";
  const bits = [m.model, cwd, S.outline.length ? plural(S.outline.length, "prompt") : "", m.turns ? plural(m.turns, "turn") : "", dur, t ? fnum(t.total_tokens) + " tokens" : ""];
  meta.textContent = bits.filter(Boolean).join(" · ");
  meta.title = [m.cwd, m.startedAt ? new Date(m.startedAt).toLocaleString([], { hour12: false }) : ""].filter(Boolean).join("\n");
}

// ---------- loading ----------
let worker = null, metaT = 0, rebT = 0;
function reset(name) {
  if (worker) worker.terminate();
  S.items = []; S.rows = []; S.turnInfo = []; S.meta = null; S.name = name; S.ms = null; S.outline = [];
  S.choice.clear(); S.allReplies = null; S.allDetails = false; S.loading = true; S.curPrompt = -1;
  $("#b-rep").classList.remove("on");
  $("#b-all").classList.remove("on");
  modelCache.clear(); HM.clear();
  H.length = 0; OFF = [0]; offValid = 0;
  for (const el of nodes.values()) el.remove();
  nodes.clear(); sc.scrollTop = 0;
  $("#title").textContent = name || "Session";
  if (opt.mode !== "modal") document.title = (name || "Session") + " · Session";
  $("#prog").style.width = "0";
}
function softRebuild() { // throttled, for streaming batches
  if (rebT) return;
  rebT = setTimeout(() => { rebT = 0; rebuild(); renderMeta(); }, 120);
}
function start(msg, name) {
  reset(name);
  const url = URL.createObjectURL(new Blob([opt.workerSource], { type: "text/javascript" }));
  worker = new Worker(url);
  URL.revokeObjectURL(url);
  worker.onmessage = (e) => {
    const d = e.data;
    if (d.type === "batch") {
      for (const it of d.items) S.items.push(it);
      S.turnInfo = d.turnInfo; S.meta = d.meta;
      softRebuild();
    } else if (d.type === "progress") {
      $("#prog").style.width = (d.total ? Math.min(100, (d.loaded / d.total) * 100) : 50) + "%";
    } else if (d.type === "done") {
      S.loading = false; S.ms = d.ms;
      $("#prog").style.width = "0";
      clearTimeout(rebT); rebT = 0;
      modelCache.clear();
      rebuild();
      renderMeta();
      runSearch(false);
    } else if (d.type === "error") {
      S.loading = false; $("#prog").style.width = "0";
      $("#title").textContent = "Could not read this session";
      $("#meta").textContent = d.message;
      schedule();
    }
  };
  worker.postMessage(msg);
  if (!(S.side === "ses" && S.sessions)) setSide("turn");
  schedule();
}
function loadFile(f) { S.cur = null; start({ file: f }, f.name); }
function loadSession(id) {
  S.cur = id;
  if (opt.mode !== "modal") history.replaceState(null, "", "#s=" + encodeURIComponent(id));
  start({ url: new URL("/api/session?id=" + encodeURIComponent(id), location.href).href }, id.split("/").pop());
  renderSide();
}

$("#b-open").onclick = () => $("#file").click();
$("#file").onchange = (e) => { if (e.target.files[0]) loadFile(e.target.files[0]); e.target.value = ""; };
let dragN = 0;
on(window, "dragenter", (e) => { if (!top()) return; e.preventDefault(); dragN++; root.classList.add("dragging"); });
on(window, "dragleave", () => { if (!top()) return; if (--dragN <= 0) { dragN = 0; root.classList.remove("dragging"); } });
on(window, "dragover", (e) => { if (top()) e.preventDefault(); });
on(window, "drop", (e) => {
  if (!top()) return;
  e.preventDefault(); dragN = 0; root.classList.remove("dragging");
  const f = e.dataTransfer.files[0];
  if (f) loadFile(f);
});
on(window, "paste", (e) => {
  if (!top() || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
  if (opt.mode === "modal" && !root.contains(document.activeElement) && document.activeElement !== document.body) return;
  const t = e.clipboardData.getData("text");
  if (t && t.includes('"type"')) { S.cur = null; start({ text: t }, "pasted"); }
});

// ---------- boot ----------
async function boot() {
  if (opt.file) { loadFile(opt.file); return; }
  if (typeof opt.text === "string") { start({ text: opt.text }, opt.name || "session"); $("#aside").classList.add("hide"); return; }
  if (opt.url) { start({ url: opt.url }, opt.name || "session"); $("#aside").classList.add("hide"); return; }
  if (opt.mode === "modal") {
    $("#t-ses").style.display = "none";
    setSide("turn");
    $("#aside").classList.add("hide");
    return;
  }
  const emb = document.getElementById("data");
  if (emb) { start({ text: emb.textContent }, emb.dataset.name || "session"); $("#aside").classList.add("hide"); return; }
  try {
    const r = await fetch("/api/sessions");
    if (!r.ok) throw 0;
    S.sessions = await r.json();
  } catch { S.sessions = null; }
  if (S.sessions) {
    setSide("ses");
    const m = /#s=(.+)/.exec(location.hash);
    const id = m && decodeURIComponent(m[1]);
    if (id) loadSession(id); else if (S.sessions.length === 1) loadSession(S.sessions[0].id);
  } else {
    $("#t-ses").style.display = "none";
    $("#t-turn").style.flex = "1";
    setSide("turn");
    $("#aside").classList.add("hide");
  }
}
boot();
function destroy() {
  if (worker) worker.terminate();
  clearTimeout(rebT);
  clearTimeout(qt);
  for (const f of dropL) f();
}
return { destroy };
}

// Fullscreen layer. The library build passes workerSource and css.
function openViewer(o) {
  o = o || {};
  const prev = document.querySelector(".osv.modal");
  if (prev && prev._close) prev._close();
  if (o.css && !document.getElementById("osv-css")) {
    const s = document.createElement("style");
    s.id = "osv-css";
    s.textContent = o.css;
    document.head.appendChild(s);
  }
  const host = document.createElement("div");
  host.className = "osv modal";
  document.body.appendChild(host);
  const overflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";
  let closed = false;
  let api;
  const close = () => {
    if (closed) return;
    closed = true;
    if (api) api.destroy();
    host.remove();
    document.body.style.overflow = overflow;
    if (o.onClose) o.onClose();
  };
  host._close = close;
  api = mount(host, { mode: "modal", workerSource: o.workerSource, file: o.file, text: o.text, url: o.url, name: o.name, close });
  return { close };
}
