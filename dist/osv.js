const OSV_CSS=".osv{--bg:#f3f4f6;--wash:#e7e8ec;--fg:#1b1c1f;--dim:#6a6e76;--line:#d5d7dc;--acc:#2f5d50;--ok:#1d7a4a;--bad:#b42318;--badbg:#f8e8e6;--add:#e5f2ea;--del:#f8e8e6;--hunk:#e7eef0;--mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;--sans:\"Segoe UI\",\"PingFang SC\",\"Noto Sans SC\",system-ui,sans-serif;background:var(--bg);color:var(--fg);font:14px/1.5 var(--sans);display:flex;flex-direction:column;overflow:hidden;height:100%;position:relative}@media(prefers-color-scheme:dark){.osv:not([data-theme=light]){--bg:#161718;--wash:#232528;--fg:#e7e6e3;--dim:#9b9d9a;--line:#2e3134;--acc:#8fbfa8;--ok:#7dcea0;--bad:#f0a8a0;--badbg:#3a2422;--add:#1c2e24;--del:#3a2422;--hunk:#243034}}.osv[data-theme=dark]{--bg:#161718;--wash:#232528;--fg:#e7e6e3;--dim:#9b9d9a;--line:#2e3134;--acc:#8fbfa8;--ok:#7dcea0;--bad:#f0a8a0;--badbg:#3a2422;--add:#1c2e24;--del:#3a2422;--hunk:#243034}.osv.modal{position:fixed;inset:0;z-index:2147483000;height:auto}.osv *{box-sizing:border-box}.osv button,.osv input{font:inherit;color:inherit}.osv button{background:none;border:0;border-radius:8px;padding:4px 8px;cursor:pointer;color:var(--dim)}.osv button:hover{color:var(--fg);background:var(--wash)}.osv button.on{color:var(--acc);font-weight:600}.osv button:focus-visible,.osv input:focus-visible{outline:2px solid var(--acc);outline-offset:1px}.osv .close{font-size:22px;line-height:1;color:var(--fg);padding:2px 8px}.osv.modal .close{position:absolute;top:8px;right:8px;z-index:2}.osv.modal .bar{padding-right:46px}.osv input[type=search]{background:var(--wash);border:0;border-radius:999px;padding:5px 12px;min-width:0}.osv .bar{display:flex;align-items:center;gap:14px;padding:10px 14px;flex:none}.osv .id{flex:1;min-width:80px}.osv .nm{font-weight:600;font-size:14px;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.osv .sub{color:var(--dim);font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.osv .tools{display:flex;align-items:center;gap:2px;flex:none}.osv #q{width:150px}.osv #cnt{color:var(--dim);font-size:12px;min-width:36px;text-align:center}.osv #prog{position:absolute;left:0;right:0;top:0;height:2px;background:var(--acc);width:0;z-index:3}.osv main{flex:1;display:flex;min-height:0}.osv aside{width:260px;display:flex;flex-direction:column;min-height:0;background:color-mix(in srgb,var(--wash) 55%,var(--bg));flex:none}.osv aside.hide{display:none}.osv .tabs{display:flex;gap:2px;padding:8px 8px 0}.osv .tabs button{flex:1}.osv #side-f{margin:8px;width:calc(100% - 16px)}.osv #side-l{overflow:auto;flex:1;padding-bottom:8px}.osv .si{padding:7px 12px;cursor:pointer;border-radius:8px;margin:1px 6px}.osv .si:hover,.osv .si.cur{background:var(--wash)}.osv .si .t{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word}.osv .si .s{color:var(--dim);font-size:11.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.osv #sc{flex:1;overflow:auto;position:relative;min-width:0}.osv #sp{position:relative;width:100%}.osv .row{position:absolute;left:0;right:0;top:0;padding:0 18px;will-change:transform}.osv .in{max-width:860px;margin:0 auto}.osv mark{background:#f3d36b;color:#1b1c1f;border-radius:2px}.osv .md{word-break:break-word}.osv .md p{margin:.4em 0}.osv .md h1,.osv .md h2,.osv .md h3,.osv .md h4{margin:.8em 0 .3em;line-height:1.25;letter-spacing:-.02em}.osv .md h1{font-size:1.35em}.osv .md h2{font-size:1.16em}.osv .md h3,.osv .md h4,.osv .md h5,.osv .md h6{font-size:1.02em}.osv .md ul,.osv .md ol{margin:.35em 0;padding-left:1.4em}.osv .md blockquote{margin:.45em 0;padding:0 .8em;border-left:2px solid var(--line);color:var(--dim)}.osv .md code{font:12.5px var(--mono);background:var(--wash);border-radius:4px;padding:0 4px}.osv .md a{color:var(--acc)}.osv .md table{border-collapse:collapse;margin:.5em 0;font-size:13px;display:block;overflow:auto}.osv .md th,.osv .md td{padding:3px 8px;text-align:left}.osv .md tr+tr td{box-shadow:inset 0 1px 0 var(--line)}.osv .md pre{margin:.45em 0;font:12.5px/1.5 var(--mono);white-space:pre-wrap;word-break:break-all;background:var(--wash);border-radius:8px;padding:8px 10px;max-height:380px;overflow:auto}.osv .md pre code{background:none;padding:0}.osv img{max-width:100%;max-height:300px;border-radius:8px;display:block;margin:6px 0}.osv .msg{margin:12px 0 4px;border-radius:12px;padding:10px 14px;position:relative}.osv .msg .who{font-size:12px;font-weight:600;color:var(--dim);margin-bottom:3px}.osv .msg .who i{font-weight:400;margin:0 8px}.osv .msg .who span{font-weight:400;opacity:.7}.osv .msg.user{--cb:var(--wash);background:var(--wash)}.osv .msg.sys{--cb:var(--wash);background:var(--wash)}.osv .clip{position:relative;overflow:hidden}.osv .clip.u{max-height:9.5em}.osv .clip.s{max-height:6em}.osv .clip.open{max-height:none}.osv .clip .pl{max-height:none}.osv .more{display:none;margin:6px 0 0;padding:0;font-size:12px;color:var(--acc);background:none}.osv .more:hover{background:none}.osv .row[data-over] .more,.osv .clip.open+.more{display:block}.osv .row[data-over] .clip:not(.open)::after{content:\"\";position:absolute;left:0;right:0;bottom:0;height:2.4em;background:linear-gradient(transparent,var(--cb))}.osv .ans{padding:6px 2px 12px;font-size:15px}.osv .cmpl{text-align:center;color:var(--dim);font-size:12px;padding:8px;margin:10px 0}.osv .cap{display:inline-flex;align-items:baseline;gap:8px;max-width:100%;margin:16px 0 2px;padding:2px 0;background:none;font-size:13px;color:var(--dim)}.osv .cap:hover{background:none;color:var(--fg)}.osv .cap b{color:var(--fg);font-weight:600}.osv .cap .cs{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.osv .cap.x{cursor:pointer}.osv .bad{color:var(--bad)}.osv a.bad{cursor:pointer;text-decoration:underline dotted;text-underline-offset:2px}.osv .rec{color:var(--ok)}.osv .run{color:var(--acc)}.osv .chev{display:inline-block;font-style:normal;font-size:13px;line-height:1;color:var(--dim);transition:transform .12s;flex:none}.osv .open>.chev,.osv .open>.lb>.chev,.osv .cap.open .chev{transform:rotate(90deg)}.osv .chev.up{transform:rotate(-90deg)}.osv .tl{position:relative;padding-left:26px}.osv .tl::before{content:\"\";position:absolute;left:7px;top:0;bottom:0;border-left:1px solid var(--line)}.osv .tl.first::before{top:14px}.osv .tl.last::before{bottom:auto;height:14px}.osv .tl.only::before{display:none}.osv .mk{position:absolute;left:4px;top:11px;width:7px;height:7px;border-radius:50%;background:var(--dim);z-index:1}.osv .mk.end{background:var(--line)}.osv .tl.child{padding-left:42px}.osv .tl.child::before{left:7px}.osv .s-failed>.mk{background:var(--bad)}.osv .s-running>.mk{background:var(--acc)}.osv .hd{display:flex;align-items:baseline;justify-content:space-between;gap:12px;min-height:28px;padding:3px 0;line-height:22px;min-width:0}.osv .hd.x{cursor:pointer}.osv .hd.x:hover .vb{color:var(--acc)}.osv .lb{display:flex;align-items:baseline;gap:8px;min-width:0;flex:1}.osv .vb{flex:none;font-weight:600;font-size:13.5px}.osv .tx{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--dim);font:12.5px/1.4 var(--mono)}.osv .ex{flex:none;color:var(--dim);font-size:12px}.osv .fig{flex:none;color:var(--dim);font-size:12px;white-space:nowrap}.osv .fig .add,.osv .st .add{color:var(--ok);font-weight:600}.osv .fig .del,.osv .st .del{color:var(--bad);font-weight:600}.osv .note{font-size:13.5px;padding:3px 0;color:var(--fg)}.osv .note.muted{color:var(--dim)}.osv .panel{margin:2px 0 10px}.osv .thumbs{display:flex;gap:6px;padding:2px 0 8px;overflow-x:auto}.osv .thumbs img{flex:none;width:72px;height:72px;max-width:72px;max-height:72px;margin:0;object-fit:cover;border-radius:8px;background:var(--wash)}.osv .th{padding:1px 2px 2px 0;color:var(--dim);font-size:13.5px}.osv .foot{padding-bottom:8px}.osv .fold{display:inline-flex;align-items:center;gap:6px;color:var(--dim);font-size:12.5px;padding:4px 0}.osv .fold:hover{background:none;color:var(--acc)}.osv .box{border-radius:10px;background:var(--wash);overflow:hidden;margin:4px 0}.osv .box.danger{background:var(--badbg)}.osv .bh{padding:6px 12px 0;font:11.5px var(--mono);color:var(--dim);display:flex;justify-content:space-between;gap:10px}.osv .bh .fp{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.osv .bh .st{flex:none}.osv .bf{display:flex;justify-content:space-between;align-items:center;padding:2px 8px 4px;font-size:11.5px;color:var(--dim)}.osv .acts{display:flex;gap:2px}.osv .cp{padding:2px 6px;font-size:11.5px}.osv .cmd{padding:6px 12px;font:12.5px/1.5 var(--mono);white-space:pre-wrap;word-break:break-all;max-height:200px;overflow:auto}.osv .cmd::before{content:\"$ \";color:var(--dim)}.osv .sepl{margin:0 12px;border-top:1px solid color-mix(in srgb,var(--fg) 8%,transparent)}.osv .lbl{padding:6px 12px 0;font-size:11px;color:var(--dim);letter-spacing:.04em;text-transform:uppercase}.osv .noout{padding:6px 12px;color:var(--dim);font-size:12.5px}.osv .pl{margin:0;padding:6px 12px;font:12px/1.5 var(--mono);white-space:pre-wrap;word-break:break-all;max-height:340px;overflow:auto}.osv .pl .ln{display:block;min-height:1.5em;margin:0 -12px;padding:0 12px}.osv .pl .add{background:var(--add)}.osv .pl .del{background:var(--del)}.osv .pl .hunk{background:var(--hunk);color:var(--acc)}.osv .box img{margin:6px 12px}.osv #empty{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;color:var(--dim);padding:24px}.osv #empty div{max-width:380px}.osv #empty h2{color:var(--fg);margin:0 0 6px;font-size:18px;font-weight:600;letter-spacing:-.02em}.osv #empty p{margin:0}.osv #drop{position:absolute;inset:0;background:color-mix(in srgb,var(--bg) 82%,var(--acc));display:none;align-items:center;justify-content:center;font-size:18px;font-weight:600;pointer-events:none;z-index:4}.osv.dragging #drop{display:flex}@media(max-width:860px){.osv .bar{flex-wrap:wrap;gap:8px}.osv .tools{width:100%;justify-content:flex-start}.osv #q{width:120px}.osv aside{position:absolute;z-index:5;top:0;bottom:0;left:0}}";const OSV_WORKER="const MAX_FIELD = 60000; // chars kept per text field\nconst MAX_IMAGE = 3_000_000; // chars kept per inline image data-url\nconst SHELL_TOOLS = new Set([\"shell\", \"exec_command\", \"shell_command\", \"container.exec\", \"local_shell\"]);\nconst INJECTED = /^\\s*(<environment_context>|<user_instructions>|<user_shell_command>|<turn_aborted>|<permissions instructions>|<collaboration_mode>|<skills_instructions>|# AGENTS\\.md instructions|<INSTRUCTIONS>|<subagent_notification>)/;\nconst clip = (s) => {\nif (typeof s !== \"string\") return s == null ? \"\" : String(s);\nreturn s.length > MAX_FIELD ? s.slice(0, MAX_FIELD) + `\\n… [truncated ${s.length - MAX_FIELD} chars]` : s;\n};\nconst parseJson = (s) => {\nif (typeof s !== \"string\") return s;\ntry { return JSON.parse(s); } catch { return null; }\n};\nfunction contentParts(content) {\nconst out = { text: \"\", images: [] };\nif (typeof content === \"string\") { out.text = content; return out; }\nif (!Array.isArray(content)) return out;\nconst texts = [];\nfor (const p of content) {\nif (!p) continue;\nif (typeof p.text === \"string\") texts.push(p.text);\nelse if (p.type === \"input_image\" || p.type === \"image\" || p.image_url) {\nconst u = typeof p.image_url === \"string\" ? p.image_url : p.image_url?.url;\nif (u && u.length <= MAX_IMAGE) out.images.push(u);\nelse if (u) out.images.push(\"\");\n}\n}\nout.text = texts.join(\"\\n\");\nreturn out;\n}\nconst ENVELOPE = /^([^\\n]{0,120})\\r?\\nWall time:? ([\\d.]+) seconds?\\r?\\nOutput:\\r?\\n?/;\nfunction splitEnvelope(text) {\nconst m = ENVELOPE.exec(text);\nif (!m) return { text };\nreturn { status: m[1].trim(), wall: parseFloat(m[2]), text: text.slice(m[0].length) };\n}\nfunction normalizeOutput(raw) {\nlet text = \"\", images = [], exit, wall, status;\nif (Array.isArray(raw)) {\nconst c = contentParts(raw);\ntext = c.text; images = c.images;\n} else if (typeof raw === \"string\") {\ntext = raw;\nif (text.startsWith('{\"output\"')) {\nconst j = parseJson(text);\nif (j && typeof j.output === \"string\") {\ntext = j.output;\nexit = j.metadata?.exit_code;\nwall = j.metadata?.duration_seconds;\n}\n}\n} else if (raw && typeof raw === \"object\") {\ntext = JSON.stringify(raw, null, 2);\n}\nconst env = splitEnvelope(text);\nif (env.status) { status = env.status; wall = env.wall; text = env.text; }\nreturn { text: clip(text), images, exit, wall, status };\n}\nconst failedStatus = (s) => /fail|error|timed out/i.test(s || \"\");\nfunction shellCommand(args) {\nif (!args) return null;\nlet c = args.command ?? args.cmd;\nif (Array.isArray(c)) {\nconst i = c.findIndex((x) => /^-(l?c|command)$/i.test(x));\nc = i >= 0 && c[i + 1] != null ? c[i + 1] : c.join(\" \");\n}\nreturn typeof c === \"string\" ? c : null;\n}\nfunction patchFilesFromText(text) {\nconst files = [];\nconst re = /^\\*\\*\\* (Add|Update|Delete) File: (.+)$/gm;\nlet m;\nwhile ((m = re.exec(text))) files.push({ type: m[1].toLowerCase(), path: m[2].trim() });\nreturn files;\n}\nconst secs = (d) => (d && typeof d === \"object\" ? (d.secs || 0) + (d.nanos || 0) / 1e9 : typeof d === \"number\" ? d : undefined);\nconst fileUrlToPath = (p) => (typeof p === \"string\" ? decodeURI(p.replace(/^file:\\/\\/\\/?/, (m) => (/^file:\\/\\/\\/[A-Za-z]:/.test(p) ? \"\" : \"/\"))) : p);\nfunction createParser() {\nconst items = [];\nconst meta = { id: null, cwd: null, model: null, originator: null, cliVersion: null, startedAt: null, endedAt: null, turns: 0, tokens: null, lines: 0, badLines: 0 };\nconst calls = new Map(); // call_id -> item (open or closed)\nconst open = []; // stack of open calls (most recent last)\nconst seenReasoning = new Set();\nconst recentMsgs = []; // fingerprints for cross-channel message dedupe\nconst turnInfo = []; // by turn number; kept out of items so streamed items stay immutable\nlet turn = 0;\nlet ts = null;\nconst push = (it) => { it.i = items.length; it.turn = turn; it.ts = ts; items.push(it); return it; };\nconst fp = (role, text) => role + \"\\u0000\" + text.trim().slice(0, 400);\nconst seenMsg = (role, text) => {\nconst k = fp(role, text);\nif (recentMsgs.includes(k)) return true;\nrecentMsgs.push(k);\nif (recentMsgs.length > 12) recentMsgs.shift();\nreturn false;\n};\nfunction addMessage(role, content, extra) {\nconst c = contentParts(content);\nif (!c.text.trim() && !c.images.length) return;\nif (role === \"user\" || role === \"assistant\") {\nif (seenMsg(role, c.text) && !c.images.length) return;\n}\nif (role === \"developer\" || (role === \"user\" && INJECTED.test(c.text))) {\nconst label = (/^\\s*<([a-z_ ]+)>/i.exec(c.text)?.[1] || (c.text.startsWith(\"# AGENTS\") ? \"AGENTS.md\" : role)).replace(/_/g, \" \");\npush({ kind: \"system\", label, text: clip(c.text) });\n} else if (role === \"user\") {\npush({ kind: \"user\", text: clip(c.text), images: c.images });\n} else {\npush({ kind: \"assistant\", text: clip(c.text), phase: extra?.phase || null });\n}\n}\nfunction openCall(it, id) {\nit.children = [];\nit.done = false;\nif (id) calls.set(id, it);\nopen.push(it);\n}\nfunction addCall(p, custom) {\nconst name = p.name || \"tool\";\nconst it = { kind: \"call\", name, ns: p.namespace || null, custom, status: null, output: null, children: [], id: p.call_id };\nif (custom) {\nit.input = clip(typeof p.input === \"string\" ? p.input : JSON.stringify(p.input ?? \"\"));\nif (name === \"apply_patch\") { it.patch = it.input; it.files = patchFilesFromText(it.input); }\n} else {\nconst args = parseJson(p.arguments);\nconst sh = SHELL_TOOLS.has(name) ? shellCommand(args) : null;\nif (sh != null) { it.command = clip(sh); it.cwd = args?.workdir || args?.cwd || null; }\nelse it.input = clip(typeof p.arguments === \"string\" ? (args ? JSON.stringify(args, null, 2) : p.arguments) : JSON.stringify(p.arguments ?? \"\", null, 2));\n}\nif (p.status && p.status !== \"completed\") it.status = p.status;\npush(it);\nopenCall(it, p.call_id);\n}\nfunction closeCall(p) {\nconst it = calls.get(p.call_id);\nconst out = normalizeOutput(p.output);\nif (!it) { // orphan output\npush({ kind: \"call\", name: p.name || \"output\", ns: p.namespace || null, orphan: true, output: out, children: [], done: true });\nreturn;\n}\nit.output = out;\nit.done = true;\nif (out.exit != null && out.exit !== 0) it.error = true;\nif (failedStatus(out.status)) it.error = true;\nconst k = open.lastIndexOf(it);\nif (k >= 0) open.splice(k, 1);\n}\nfunction addDetail(item) {\nconst parent = open[open.length - 1];\nconst attach = (child) => {\nif (parent) parent.children.push(child); else push(child);\n};\nswitch (item.type) {\ncase \"CommandExecution\": {\nconst cmd = shellCommand({ command: item.command });\nattach({\nkind: \"command\", command: clip(cmd || \"\"), cwd: fileUrlToPath(item.cwd), status: item.status,\nexit: item.exit_code, dur: secs(item.duration), output: clip(item.aggregated_output || \"\"),\nerror: item.exit_code != null && item.exit_code !== 0,\n});\nbreak;\n}\ncase \"FileChange\": {\nconst files = Object.entries(item.changes || {}).map(([path, c]) => ({\npath, type: c.type, text: clip(c.type === \"update\" ? c.unified_diff || c.diff || \"\" : c.content || \"\"),\nto: c.move_path || null,\n}));\nattach({ kind: \"patch\", files, status: item.status, error: item.status && item.status !== \"completed\" });\nbreak;\n}\ncase \"ImageView\":\nattach({ kind: \"image\", path: fileUrlToPath(item.path) });\nbreak;\ncase \"McpToolCall\": {\nconst res = item.result;\nconst c = contentParts(res?.content);\nattach({\nkind: \"mcp\", server: item.server, tool: item.tool, status: item.status,\nargs: clip(JSON.stringify(item.arguments ?? {}, null, 2)),\noutput: normalizeOutput(c.text || (res ? JSON.stringify(res) : item.error ? JSON.stringify(item.error) : \"\")),\nimages: c.images, dur: secs(item.duration), error: !!(res?.isError || item.error),\n});\nbreak;\n}\ncase \"WebSearch\":\ncase \"Extension\": {\nif (item.kind === \"clock.sleep\") break;\nconst qs = item.action?.queries?.length ? item.action.queries : [item.query].filter(Boolean);\nif (item.kind && item.kind !== \"web.search\") break;\nif (!(parent && parent.name === \"web_search\")) attach({ kind: \"web\", queries: qs });\nbreak;\n}\ncase \"Reasoning\": {\nif (item.id) seenReasoning.add(item.id);\nconst text = [...(item.summary_text || []), ...(item.raw_content || [])].map((x) => (typeof x === \"string\" ? x : x?.text || \"\")).join(\"\\n\\n\").trim();\nif (text) push({ kind: \"reasoning\", text: clip(text) });\nbreak;\n}\ncase \"UserMessage\": addMessage(\"user\", item.content); break;\ncase \"AgentMessage\": addMessage(\"assistant\", item.content, { phase: item.phase }); break;\ncase \"Plan\": push({ kind: \"plan\", text: clip(item.text) }); break;\ncase \"ContextCompaction\": break; // the `compacted` record marks it\ncase \"SubAgentActivity\":\npush({ kind: \"sub\", event: item.kind, path: item.agent_path, model: item.model, effort: item.reasoning_effort });\nbreak;\ncase \"CollabAgentToolCall\":\npush({ kind: \"sub\", event: item.tool, status: item.status });\nbreak;\ndefault: break; // FunctionCallOutput etc. already covered by response_item\n}\n}\nfunction onResponseItem(p) {\nswitch (p.type) {\ncase \"message\": addMessage(p.role, p.content, { phase: p.phase }); break;\ncase \"reasoning\": {\nif (p.id && seenReasoning.has(p.id)) break;\nconst text = (p.summary || []).map((x) => x?.text || \"\").join(\"\\n\\n\").trim();\nif (p.id) seenReasoning.add(p.id);\nif (text) push({ kind: \"reasoning\", text: clip(text) });\nbreak;\n}\ncase \"function_call\": addCall(p, false); break;\ncase \"custom_tool_call\": addCall(p, true); break;\ncase \"function_call_output\":\ncase \"custom_tool_call_output\": closeCall(p); break;\ncase \"local_shell_call\": {\nconst it = { kind: \"call\", name: \"shell\", command: clip(shellCommand(p.action) || \"\"), children: [], id: p.call_id };\npush(it); openCall(it, p.call_id); break;\n}\ncase \"web_search_call\": {\nconst qs = p.action?.queries?.length ? p.action.queries : [p.action?.query].filter(Boolean);\nconst last = items[items.length - 1];\nif (!(last && last.kind === \"web\" && last.queries.join() === qs.join())) push({ kind: \"web\", queries: qs });\nbreak;\n}\ncase \"agent_message\": push({ kind: \"sub\", event: \"message\", text: clip(p.content ? contentParts(p.content).text : \"\") }); break;\ndefault: break; // additional_tools, configuration_update ...\n}\n}\nfunction onEvent(p) {\nswitch (p.type) {\ncase \"task_started\":\nturn++; meta.turns = turn;\npush({ kind: \"turn\", n: turn, at: p.started_at ? p.started_at * 1000 : null, ctx: p.model_context_window, mode: p.collaboration_mode_kind });\nbreak;\ncase \"task_complete\":\nturnInfo[turn] = { dur: p.duration_ms, end: \"complete\", ttft: p.time_to_first_token_ms, error: p.error ? String(p.error?.message || p.error) : null };\nbreak;\ncase \"turn_aborted\":\nturnInfo[turn] = { dur: p.duration_ms, end: \"aborted\", reason: p.reason };\nbreak;\ncase \"item_completed\": if (p.item) addDetail(p.item); break;\ncase \"user_message\": addMessage(\"user\", p.message); break;\ncase \"agent_message\": addMessage(\"assistant\", p.message); break;\ncase \"agent_reasoning\": if (p.text) push({ kind: \"reasoning\", text: clip(p.text) }); break;\ncase \"token_count\":\nif (p.info?.total_token_usage) meta.tokens = { ...p.info.total_token_usage, window: p.info.model_context_window };\nbreak;\ncase \"thread_goal_updated\": push({ kind: \"note\", text: \"Goal: \" + (p.goal?.objective || JSON.stringify(p.goal || {})).slice(0, 2000) }); break;\ncase \"error\": push({ kind: \"note\", text: \"Error: \" + clip(p.message || JSON.stringify(p)), error: true }); break;\ndefault: break;\n}\n}\nfunction feed(line) {\nif (!line) return;\nmeta.lines++;\nlet o;\ntry { o = JSON.parse(line); } catch { meta.badLines++; return; }\nts = o.timestamp ? Date.parse(o.timestamp) || ts : ts;\nif (ts) { if (!meta.startedAt) meta.startedAt = ts; meta.endedAt = ts; }\nconst p = o.payload;\nswitch (o.type) {\ncase \"session_meta\":\nif (!meta.id && p) {\nmeta.id = p.id || p.session_id; meta.cwd = p.cwd; meta.originator = p.originator;\nmeta.cliVersion = p.cli_version; meta.source = typeof p.source === \"string\" ? p.source : null;\nmeta.model = meta.model || p.model || null;\n}\nbreak;\ncase \"turn_context\": if (p?.model) meta.model = p.model; if (p?.cwd && !meta.cwd) meta.cwd = p.cwd; break;\ncase \"response_item\": if (p) onResponseItem(p); break;\ncase \"event_msg\": if (p) onEvent(p); break;\ncase \"compacted\": push({ kind: \"compaction\", text: clip(typeof p?.message === \"string\" ? p.message : \"\") }); break;\ndefault: break; // world_state, token_usage_record, retained_context ...\n}\n}\nconst settled = () => (open.length ? open[0].i : items.length);\nreturn { feed, items, meta, turnInfo, settled };\n}\nfunction parseText(text) {\nconst p = createParser();\nlet s = 0;\nfor (let e; (e = text.indexOf(\"\\n\", s)) !== -1; s = e + 1) p.feed(text.slice(s, e).trim());\np.feed(text.slice(s).trim());\nreturn { items: p.items, meta: p.meta, turnInfo: p.turnInfo };\n}\nfunction summarizeHead(text) {\nconst info = { id: null, cwd: null, title: \"\", model: null, startedAt: null };\nlet n = 0;\nfor (const line of text.split(\"\\n\")) {\nif (!line) continue;\nif (++n > 1500) break;\nlet o; try { o = JSON.parse(line); } catch { continue; }\nconst p = o.payload || {};\nif (o.type === \"session_meta\" && !info.id) { info.id = p.id; info.cwd = p.cwd; info.startedAt = p.timestamp; }\nif (o.type === \"turn_context\" && p.model) info.model = p.model;\nif (!info.title) {\nlet t = \"\";\nif (o.type === \"event_msg\" && p.type === \"user_message\") t = p.message || \"\";\nelse if (o.type === \"response_item\" && p.type === \"message\" && p.role === \"user\") t = contentParts(p.content).text;\nif (t && !INJECTED.test(t)) info.title = t.trim().replace(/\\s+/g, \" \").slice(0, 140);\n}\nif (info.title && info.id && info.model) break;\n}\nreturn info;\n}\nself.onmessage = async (e) => {\nconst { file, url, text } = e.data;\nconst t0 = performance.now();\nconst parser = createParser();\nlet sent = 0;\nlet lastPost = 0;\nconst flush = (final) => {\nconst upto = final ? parser.items.length : parser.settled();\nif (upto > sent || final) {\nself.postMessage({ type: \"batch\", items: parser.items.slice(sent, upto), turnInfo: parser.turnInfo, meta: parser.meta });\nsent = upto;\n}\nlastPost = performance.now();\n};\ntry {\nif (typeof text === \"string\") {\nlet s = 0;\nfor (let n; (n = text.indexOf(\"\\n\", s)) !== -1; s = n + 1) parser.feed(text.slice(s, n).trim());\nparser.feed(text.slice(s).trim());\n} else {\nlet total = file ? file.size : 0;\nlet stream;\nif (file) stream = file.stream();\nelse {\nconst res = await fetch(url);\nif (!res.ok) throw new Error(`${res.status} ${res.statusText}`);\ntotal = +res.headers.get(\"content-length\") || 0;\nstream = res.body;\n}\nconst reader = stream.getReader();\nconst dec = new TextDecoder();\nlet rest = \"\";\nlet loaded = 0;\nfor (;;) {\nconst { done, value } = await reader.read();\nif (done) break;\nloaded += value.length;\nconst chunk = rest + dec.decode(value, { stream: true });\nlet s = 0;\nfor (let n; (n = chunk.indexOf(\"\\n\", s)) !== -1; s = n + 1) parser.feed(chunk.slice(s, n).trim());\nrest = chunk.slice(s);\nif (performance.now() - lastPost > 80) {\nflush(false);\nself.postMessage({ type: \"progress\", loaded, total });\n}\n}\nparser.feed((rest + dec.decode()).trim());\n}\nflush(true);\nself.postMessage({ type: \"done\", ms: Math.round(performance.now() - t0) });\n} catch (err) {\nself.postMessage({ type: \"error\", message: String(err && err.message || err) });\n}\n};";
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => (c === "&" ? "&amp;" : c === "<" ? "&lt;" : c === ">" ? "&gt;" : "&quot;"));
function inline(raw) {
return raw
.split(/(`[^`\n]+`)/)
.map((part, i) => {
if (i % 2) return "<code>" + esc(part.slice(1, -1)) + "</code>";
let s = esc(part);
s = s.replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s)]+|mailto:[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
s = s.replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g, '$1<a href="$2" target="_blank" rel="noopener noreferrer">$2</a>');
s = s.replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>");
s = s.replace(/(^|[^*\w])\*([^*\n]+)\*(?!\w)/g, "$1<em>$2</em>");
return s;
})
.join("");
}
const isTableSep = (l) => /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(l || "");
const cells = (l) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
const startsBlock = (l) => /^(```|#{1,6}\s|>\s?|\s*([-*+]|\d+\.)\s+)/.test(l);
function md(src) {
const lines = String(src).replace(/\r/g, "").split("\n");
const out = [];
for (let i = 0; i < lines.length; ) {
const l = lines[i];
let m;
if (!l.trim()) { i++; continue; }
if (/^```/.test(l)) {
const buf = [];
for (i++; i < lines.length && !/^```/.test(lines[i]); i++) buf.push(lines[i]);
i++;
out.push('<pre class="code">' + esc(buf.join("\n")) + "</pre>");
} else if ((m = /^(#{1,6})\s+(.*)/.exec(l))) {
out.push(`<h${m[1].length}>${inline(m[2])}</h${m[1].length}>`);
i++;
} else if (/^\s*([-*+]|\d+\.)\s+/.test(l)) {
const ordered = /^\s*\d+\./.test(l);
const li = [];
for (; i < lines.length && /^\s*([-*+]|\d+\.)\s+/.test(lines[i]); i++) li.push("<li>" + inline(lines[i].replace(/^\s*([-*+]|\d+\.)\s+/, "")) + "</li>");
out.push(ordered ? "<ol>" + li.join("") + "</ol>" : "<ul>" + li.join("") + "</ul>");
} else if (/^>\s?/.test(l)) {
const buf = [];
for (; i < lines.length && /^>\s?/.test(lines[i]); i++) buf.push(lines[i].replace(/^>\s?/, ""));
out.push("<blockquote>" + inline(buf.join("\n")).replace(/\n/g, "<br>") + "</blockquote>");
} else if (l.includes("|") && isTableSep(lines[i + 1])) {
const head = cells(l);
const rows = [];
for (i += 2; i < lines.length && lines[i].includes("|") && lines[i].trim(); i++) rows.push(cells(lines[i]));
out.push("<table><thead><tr>" + head.map((c) => "<th>" + inline(c) + "</th>").join("") + "</tr></thead><tbody>" +
rows.map((r) => "<tr>" + r.map((c) => "<td>" + inline(c) + "</td>").join("") + "</tr>").join("") + "</tbody></table>");
} else {
const buf = [];
for (; i < lines.length && lines[i].trim() && (buf.length === 0 || !startsBlock(lines[i])); i++) buf.push(lines[i]);
out.push("<p>" + inline(buf.join("\n")).replace(/\n/g, "<br>") + "</p>");
}
}
return out.join("");
}
const READ = /^(cat|type|bat|nl|head|tail|less|more|get-content|gc|wc|file|stat|strings|xxd|hexdump|od)$/i;
const SEARCH = /^(rg|grep|egrep|fgrep|ag|ack|select-string|sls|findstr)$/i;
const LIST = /^(ls|dir|tree|find|fd|get-childitem|gci|ll|la)$/i;
const ANSWERS_EXIT1 = /^(rg|grep|egrep|fgrep|ag|ack|findstr|diff|cmp|test|\[)$/i;
function firstSimple(cmd) {
let s = String(cmd || "").trim();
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
function classifyCommand(cmd) {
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
const BOLD_LINE = /^\s*(?:\*\*|__)(.+?)(?:\*\*|__)\s*:?\s*$/;
const ATX = /^\s{0,3}#{1,6}\s+(.+?)\s*#*\s*$/;
const clean = (t) => t.replace(/`([^`]*)`/g, "$1").replace(/\*\*|__/g, "").replace(/\s+/g, " ").trim();
const clip = (t, n) => (t.length <= n ? t : t.slice(0, n - 1).trimEnd() + "…");
function thoughtTitle(content) {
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
function thoughtBody(content, title) {
if (!title) return content;
const lines = content.split("\n");
const k = lines.findIndex((x) => x.trim());
if (k < 0) return content;
const m = BOLD_LINE.exec(lines[k]) || ATX.exec(lines[k]);
if (!m || clip(clean(m[1]), 70) !== title) return content;
return lines.slice(k + 1).join("\n").replace(/^\s*\n/, "");
}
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
function parseScript(src) {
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
function parseExecOutput(text) {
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
function buildSteps(runItems) {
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
const isStepKind = (k) => !["thought", "note", "line", "plan"].includes(k);
function summarize(steps) {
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
const EXPLORE = new Set(["read", "search", "list", "web"]);
const COMMAND = new Set(["command", "script"]);
const family = (s) => (EXPLORE.has(s.kind) ? "explore" : COMMAND.has(s.kind) ? "command" : null);
function groupSteps(steps) {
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
function groupLabel(g) {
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
function splitReply(runItems) {
let k = runItems.length;
while (k > 0 && runItems[k - 1].kind === "assistant" && runItems[k - 1].phase !== "commentary" && runItems[k - 1].text.trim()) k--;
return { progress: runItems.slice(0, k), answer: runItems.slice(k) };
}
function replyElapsed(runItems, turnInfo) {
const first = runItems[0], last = runItems[runItems.length - 1];
if (!first) return null;
const t = turnInfo && turnInfo[first.turn];
if (t && t.dur > 0 && first.turn === last.turn) return t.dur;
return first.ts && last.ts && last.ts > first.ts ? last.ts - first.ts : null;
}
function buildReply(runItems, turnInfo) {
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
function shortPath(p, n = 64) {
p = String(p || "");
if (p.length <= n) return p;
const parts = p.split(FILE_PATH_SEP);
let out = parts.pop();
while (parts.length && (out.length + parts[parts.length - 1].length + 1) < n - 2) out = parts.pop() + "/" + out;
return "…/" + out;
}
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
export function openSession(o){o=o||{};return openViewer(Object.assign({workerSource:OSV_WORKER,css:OSV_CSS},o));}
