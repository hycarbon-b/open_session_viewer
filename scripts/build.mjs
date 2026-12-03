// Zero-dependency bundler: inlines CSS, UI and worker into dist/viewer.html.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => readFileSync(join(root, "src", f), "utf8").replace(/\r\n/g, "\n");

const stripExports = (s) => s.replace(/^export \{[^}]*\};?\s*$/gm, "").replace(/^export /gm, "");
// Conservative JS shrink: drop indentation, blank lines and full-line comments.
// (src files avoid multi-line template literals so this is safe.)
const shrinkJs = (s) =>
  s.split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("//") && !/^\/\*.*\*\/$/.test(l)).join("\n");
const shrinkCss = (s) =>
  s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").replace(/\s*([{}:;,>])\s*/g, "$1").replace(/;}/g, "}").trim();

export function build() {
  const worker = shrinkJs(stripExports(read("parser.js")) + "\n" + read("worker.js"));
  const app = shrinkJs(stripExports(read("md.js")) + "\n" + stripExports(read("model.js")) + "\n" + read("app.js"));
  for (const [n, code] of [["worker", worker], ["app", app]]) {
    if (/<\/script/i.test(code)) throw new Error(`${n} bundle contains "</script"`);
  }
  return read("index.html")
    .replace("/*CSS*/", () => shrinkCss(read("style.css")))
    .replace("/*WORKER*/", () => worker)
    .replace("/*APP*/", () => app);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const html = build();
  mkdirSync(join(root, "dist"), { recursive: true });
  writeFileSync(join(root, "dist", "viewer.html"), html);
  console.log(`dist/viewer.html  ${(Buffer.byteLength(html) / 1024).toFixed(1)} KB`);
}
