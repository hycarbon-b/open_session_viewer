# open_session_viewer

轻量的 Codex session（rollout JSONL）浏览器。零依赖，打包后单个 HTML 约 80 KB。

渲染方式参考 [codeg](https://github.com/xintaofei/codeg) 的 Activity 时间线：每次回复把中间过程收进一个 **Activity 胶囊**，最终回答始终可见；过程里的读/搜/列目录合并成 **Explored**，连续命令合并成 **Ran N commands**；失败默认展开，之后重试成功的失败会标为 *recovered*。

## 使用

```bash
# 从 GitHub 安装命令行（命令是 osv）
npm install -g github:hycarbon-b/open_session_viewer#v0.2.2
osv

# 嵌进自己的页面：全屏层，右上角关闭
npm install github:hycarbon-b/open_session_viewer#v0.2.2
```

```js
import { openSession } from "open-session-viewer";

const view = openSession({
  file,                 // File，或用 text / url
  onClose() {},
});
view.close();
```

```bash
# 从源码：浏览 ~/.codex/sessions（只监听 127.0.0.1）
node bin/osv.mjs            # 或 npm start / npx osv
node bin/osv.mjs path/to/rollout-xxx.jsonl      # 直接打开单个文件
node bin/osv.mjs ~/other/sessions --port 5000 --no-open   # 只列这一层的 .jsonl，不进入子目录

# 导出为自包含 HTML（数据内嵌，可直接发给别人，离线打开）
node bin/osv.mjs export rollout-xxx.jsonl -o session.html
```

也可以直接打开 `dist/viewer.html`，把 `.jsonl` 拖进页面（或点 Open…、直接粘贴内容）。所有解析都在浏览器本地完成。

## 界面

| 元素 | 说明 |
| --- | --- |
| Activity 胶囊 | `N steps · 1 failed, recovered · 2m 14s`，点击展开/收起该次回复的全部过程；展开后底部有 Collapse 回收按钮。未解决的失败数可点击跳转到失败步骤 |
| 步骤行 | Command / Read / Searched / Listed / Edited / MCP / Script / Thought（带标题）/ Agent 等，右侧显示行数、耗时、`+N −M` |
| 详情面板 | 命令 + 输出、diff、参数与结果；带 copy 按钮。失败的步骤默认展开 |
| 长消息 | 用户 / 系统长消息折叠，按需 Show more |
| 工具栏 | Thinking / System 过滤；**Unfold replies** 展开全部回复；**Expand details** 展开全部详情 |
| 搜索 | `/` 聚焦，Enter / Shift+Enter 跳转；命中折叠内容时自动展开对应回复、分组和面板 |
| 侧栏 | Sessions 列表（标题、时间、大小、cwd）与 Turns（每条 prompt 及步数）；`j` / `k` 在 prompt 间移动 |

code-mode 的 `exec` 脚本会被静态拆成其中的 `tools.xxx(...)` 调用（无法解析时显示为 Script 行）；`write_stdin` / `wait` 轮询折叠进所属命令。

## 性能

- 解析在 Web Worker 中流式进行，按批把已稳定的条目送回主线程，大文件边读边显示。
- 列表虚拟滚动，只渲染可视区域附近的行；行高实测后缓存，滚动锚点防抖。
- 实测 49 MB / 约 10 万行的 session：首屏约 0.9 s，全部解析约 1.4 s，滚动时 DOM 中只有约 36 行。

## 开发

```bash
npm run build   # src/ -> dist/viewer.html（纯 Node 脚本，无依赖）
npm test        # node:test：解析器、视图模型、Markdown、服务器、dist 是否最新
```

- `src/parser.js` 解析器（Node 与 Worker 共用）；`src/model.js` 视图模型（步骤分解、分组、失败恢复，纯函数）；`src/app.js` UI；`src/md.js` 安全的小型 Markdown。
- 提交前必须 `npm run build` 并提交 `dist/`（测试会校验）。

## 安全

- 服务只绑定 `127.0.0.1`，校验 Host 头（防 DNS rebinding），`/api/session` 限制在根目录下的 `.jsonl`。
- Markdown 渲染前先转义 HTML，仅允许 http(s) / mailto 链接。
- session 里可能包含密钥、内部路径等敏感内容：分享 `export` 出的 HTML 前请先确认。
