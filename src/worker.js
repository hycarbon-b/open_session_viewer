// Web Worker body. At build time parser.js is prepended (without `export`).
// Streams a File / URL / text, parses line by line, posts settled items in
// batches so the first screen appears while a 50MB file is still loading.
/* global createParser */
self.onmessage = async (e) => {
  const { file, url, text } = e.data;
  const t0 = performance.now();
  const parser = createParser();
  let sent = 0;
  let lastPost = 0;
  const flush = (final) => {
    const upto = final ? parser.items.length : parser.settled();
    if (upto > sent || final) {
      self.postMessage({ type: "batch", items: parser.items.slice(sent, upto), turnInfo: parser.turnInfo, meta: parser.meta });
      sent = upto;
    }
    lastPost = performance.now();
  };
  try {
    if (typeof text === "string") {
      let s = 0;
      for (let n; (n = text.indexOf("\n", s)) !== -1; s = n + 1) parser.feed(text.slice(s, n).trim());
      parser.feed(text.slice(s).trim());
    } else {
      let total = file ? file.size : 0;
      let stream;
      if (file) stream = file.stream();
      else {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
        total = +res.headers.get("content-length") || 0;
        stream = res.body;
      }
      const reader = stream.getReader();
      const dec = new TextDecoder();
      let rest = "";
      let loaded = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        loaded += value.length;
        const chunk = rest + dec.decode(value, { stream: true });
        let s = 0;
        for (let n; (n = chunk.indexOf("\n", s)) !== -1; s = n + 1) parser.feed(chunk.slice(s, n).trim());
        rest = chunk.slice(s);
        if (performance.now() - lastPost > 80) {
          flush(false);
          self.postMessage({ type: "progress", loaded, total });
        }
      }
      parser.feed((rest + dec.decode()).trim());
    }
    flush(true);
    self.postMessage({ type: "done", ms: Math.round(performance.now() - t0) });
  } catch (err) {
    self.postMessage({ type: "error", message: String(err && err.message || err) });
  }
};
