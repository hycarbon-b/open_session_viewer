#!/usr/bin/env node
// osv            -> serve ~/.codex/sessions on 127.0.0.1 and open the browser
// osv <file>     -> open that single session
// osv <dir>      -> serve the .jsonl files in that directory only (no recursion)
// osv export <file.jsonl> [-o out.html] -> self-contained HTML, no server needed
import http from "node:http";
import { createReadStream, readFileSync, writeFileSync, statSync, realpathSync } from "node:fs";
import { open, readdir, stat } from "node:fs/promises";
import { homedir } from "node:os";
import { basename, dirname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";
import { summarizeHead } from "../src/parser.js";

const here = dirname(fileURLToPath(import.meta.url));
const viewerPath = join(here, "..", "dist", "viewer.html");
const MAX_LIST = 5000;
const HEAD_BYTES = 384 * 1024; // session_meta + injected context can be well over 100 KB

export function embedHtml(jsonl, name) {
  // `</` and `<!--` only occur inside JSON strings, where these escapes are valid.
  const safe = jsonl.replace(/<\//g, "<\\/").replace(/<!--/g, "<\\u0021--");
  const tag = `<script type="application/jsonl" id="data" data-name="${name.replace(/[&<>"]/g, "")}">${safe}</script>`;
  return readFileSync(viewerPath, "utf8").replace("<script>", () => tag + "\n<script>");
}

async function* walk(dir, budget, shallow) {
  let entries;
  try { entries = await readdir(dir, { withFileTypes: true }); } catch { return; }
  for (const e of entries) {
    if (budget.n <= 0) return;
    const p = join(dir, e.name);
    if (e.isDirectory()) { if (!shallow) yield* walk(p, budget, false); }
    else if (e.name.endsWith(".jsonl")) { budget.n--; yield p; }
  }
}

export function createServer(root, opt) {
  root = resolve(root);
  const shallow = !!(opt && opt.shallow);
  const cache = new Map(); // path -> {mtime,size,info}
  const html = () => readFileSync(viewerPath);

  async function listSessions() {
    const files = [];
    for await (const p of walk(root, { n: MAX_LIST }, shallow)) files.push(p);
    const out = [];
    let k = 0;
    await Promise.all(Array.from({ length: 16 }, async () => {
      while (k < files.length) {
        const p = files[k++];
        try {
          const st = await stat(p);
          let c = cache.get(p);
          if (!c || c.mtime !== st.mtimeMs || c.size !== st.size) {
            const fh = await open(p, "r");
            const buf = Buffer.alloc(Math.min(HEAD_BYTES, st.size));
            await fh.read(buf, 0, buf.length, 0);
            await fh.close();
            c = { mtime: st.mtimeMs, size: st.size, info: summarizeHead(buf.toString("utf8")) };
            cache.set(p, c);
          }
          const rel = p.slice(root.length + 1).split(sep).join("/");
          out.push({ id: rel, mtime: c.mtime, size: c.size, title: c.info.title, cwd: c.info.cwd, model: c.info.model });
        } catch { /* file vanished */ }
      }
    }));
    return out.sort((a, b) => b.mtime - a.mtime);
  }

  return http.createServer(async (req, res) => {
    // DNS-rebinding guard: only answer to loopback host names
    if (!/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(req.headers.host || "")) { res.writeHead(403).end("forbidden"); return; }
    const u = new URL(req.url, "http://x");
    try {
      if (u.pathname === "/") {
        res.writeHead(200, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" }).end(html());
      } else if (u.pathname === "/api/sessions") {
        res.writeHead(200, { "content-type": "application/json", "cache-control": "no-store" }).end(JSON.stringify(await listSessions()));
      } else if (u.pathname === "/api/session") {
        const id = u.searchParams.get("id") || "";
        const p = resolve(root, id);
        if (!p.startsWith(root + sep) || !p.endsWith(".jsonl")) { res.writeHead(403).end("forbidden"); return; }
        const st = statSync(p);
        res.writeHead(200, { "content-type": "text/plain; charset=utf-8", "content-length": st.size });
        createReadStream(p).on("error", () => res.destroy()).pipe(res);
      } else res.writeHead(404).end("not found");
    } catch (err) {
      res.writeHead(err.code === "ENOENT" ? 404 : 500).end(String(err.code || err.message));
    }
  });
}

function openBrowser(url) {
  const [cmd, args] = process.platform === "win32" ? ["cmd", ["/c", "start", "", url]] : process.platform === "darwin" ? ["open", [url]] : ["xdg-open", [url]];
  spawn(cmd, args, { stdio: "ignore", detached: true }).on("error", () => {}).unref();
}

async function main(argv) {
  if (argv[0] === "export") {
    const file = argv[1];
    if (!file) { console.error("usage: osv export <file.jsonl> [-o out.html]"); process.exit(2); }
    const oi = argv.indexOf("-o");
    const out = oi >= 0 ? argv[oi + 1] : file.replace(/\.jsonl$/i, "") + ".html";
    writeFileSync(out, embedHtml(readFileSync(file, "utf8"), basename(file)));
    console.log("wrote " + out);
    return;
  }
  const pos = argv.filter((a, i) => !a.startsWith("--") && !(argv[i - 1] === "--port"));
  const port = +(argv[argv.indexOf("--port") + 1] || 4173) || 4173;
  const codexHome = process.env.CODEX_HOME || join(homedir(), ".codex");
  let target = resolve(pos[0] || join(codexHome, "sessions"));
  let hash = "";
  let shallow = false;
  const st = await stat(target).catch(() => null);
  if (!st) { console.error("not found: " + target); process.exit(1); }
  if (st.isFile()) { hash = "#s=" + encodeURIComponent(basename(target)); target = dirname(target); }
  else if (pos[0]) shallow = true;
  const server = createServer(target, { shallow });
  server.on("error", (e) => { console.error(e.code === "EADDRINUSE" ? `port ${port} in use (try --port N)` : e.message); process.exit(1); });
  server.listen(port, "127.0.0.1", () => {
    const url = `http://127.0.0.1:${port}/${hash}`;
    console.log(`Session Viewer  ${url}\nserving ${target}   (Ctrl+C to stop)`);
    if (!argv.includes("--no-open")) openBrowser(url);
  });
}

// realpath on both sides: npm's bin shim is a symlink, so argv[1] != import.meta.url there
const isMain = () => { try { return realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url)); } catch { return false; } };
if (process.argv[1] && isMain()) main(process.argv.slice(2));
