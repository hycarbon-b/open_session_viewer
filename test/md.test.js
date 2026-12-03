import test from "node:test";
import assert from "node:assert/strict";
import { md, esc } from "../src/md.js";

test("escapes raw HTML", () => {
  assert.equal(esc('<a href="x">&</a>'), "&lt;a href=&quot;x&quot;&gt;&amp;&lt;/a&gt;");
  assert.ok(!md("<script>alert(1)</script>").includes("<script"));
});

test("only http(s)/mailto links are linked", () => {
  assert.ok(md("[x](javascript:alert(1))").indexOf("href=\"javascript") === -1);
  assert.match(md("[x](https://example.com)"), /href="https:\/\/example.com"/);
});

test("basic blocks", () => {
  const h = md("# T\n\n- a\n- b\n\n```js\nconst x = 1;\n```");
  assert.match(h, /<h1>T<\/h1>/);
  assert.match(h, /<li>a<\/li>/);
  assert.match(h, /<pre/);
});
