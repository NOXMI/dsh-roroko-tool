# @roroko-tool/dsh-roroko-tool

单入口、多子模块的 DeepSeek Harness（**0.4.0-rc.2+**）插件包，包含上下文注入、素材库、记忆系统与设置页。

## 模块与结构

| 模块 | 默认状态 | 职责 |
|---|---|---|
| `preinject` | 配置即挂载 | 动态系统段（`deployment:persona-prefix`，`interpolate: false`）+ 会话首轮纯拼接 `userFiles` + `system-prompt/assemble` 段屏蔽 |
| `datas` | 默认关闭 | `roroko_datas_query / lookup / register / state` 四把 SQLite 工具 + `state` 短条尾注（不破 KV 缓存） |
| `memory` | 默认关闭 | `roroko_mem_edit / date / rough / id` 四把 SQLite 工具 + `dream` 定时反思会话 |

```text
cordis.patch.yml      仅插入宿主行（不内置 preset）
src/index.ts          插件入口，按模块配置独立 inject 子 fiber
src/bucket-store.ts   共用按预设分层的 JSON 覆盖层存储、数据根目录与 clampInt
src/preset-tracker.ts 统一追踪 agent/created、agent-preset/selected、0.4.0 presetForSession 投影与 pre-step
src/time.ts           统一 CST(+0800) 时间口径（fmtCst / cstDate / parseCstStamp）
src/preinject.ts      双段上下文注入与系统段过滤
src/datas/            素材库工具与 state 自动注入
src/memory/           记忆工具与 dream 定时反思
src/routes.ts         设置页 HTTP 路由（/roroko-tool/state · /config · /dream，多实例共享租约）
src/client/           设置页前端（React 19，shared + panels/*）
lib/ · client/        预构建产物（随仓库提交，安装零编译）
```

## Profile 配置

本包只注册宿主行，Agent Preset 写在对应 profile 的 `$DSH_HOME/profiles/<profile>/cordis.patch.yml` 中（DSH 0.4.0 起不再使用 `@deepseek-ai/dsh-agent-tool-presentation`）：

```yaml
- insert:
    - id: preset-roroko
      name: '@deepseek-ai/dsh-agent-preset'
      config:
        id: roroko
        name: 洛洛可
        description: 双段注入 + 素材与记忆工具
        order: 30
        plugins:
          - id: roroko-tool
            name: '@roroko-tool/dsh-roroko-tool'
            config:
              preinject:
                root: '' # 默认 $DSH_HOME/roroko
                suppressHarnessIdentity: true
              datas: {}  # 给对象即挂载，总开关默认关，在设置页启用
              memory: {} # 同上
          - id: tool-fs
            name: '@deepseek-ai/dsh-tool-fs'
```

- 省略某模块或设为 `false` = 不挂载；设为 `true` / `{}` = 按默认挂载。
- 支持定义多个不同 `id` 的 preset，各持独立预设覆盖；设置页通过 `compositionInventory` 仅列出挂载了本插件的 preset。

## 配置优先级与存储

四个层级逐字段回落（缺字段才继承，空数组/空串为显式设定）：

```text
内置默认 ← preset 静态配置 ← 全局默认（common） ← 预设覆盖（<presetId>）
```

覆盖层落盘于 `<root>/state/{preinject,datas,memory}.json`，结构统一为 `{ "presets": { "common": {...}, "<presetId>": {...} } }`，写入采用临时文件原子替换，字段清空后自动移除该预设覆盖。

## 核心行为约定

- **`preinject`**：
  - `systemFiles` 通过动态 `section.text` 回调每次装配现读，关闭变量插值（`interpolate: false`），避免正文含 `{{...}}` 导致 0.4.0 组装失败。
  - `userFiles` 原样纯拼接，在每会话首次 `agent/pre-step` 追加于用户消息之后（内存判重）。路径相对 `root` 解析，支持 `~/` 与绝对路径，缺文件静默跳过。
  - `suppressSections` 叠加于内置屏蔽项（`context:file-reference`、`tool:*`、`ui:deliverable-file-references`、`harness:source`、`app:web-surface`），尾部 `*` 前缀匹配。
- **`datas`**：`node:sqlite` 直连 `soul.db`（编译期白名单 SQL，工具声明 `host: 'independent'` 兼容远端执行宿主）；无 `kw` 默认全池发散随机，单字词不作记录侧命中依据，`hit_count` / `last_used_at` 只展示不排序；`state` 自动注入按 `rounds / every / afterTool / minGap` 及压缩事件触发，仅追加至消息尾部。
- **`memory` & `dream`**：`node:sqlite` 直连 `roroko_memory.db`（工具声明 `host: 'independent'`）；`dream` 按队列拉取未反思条目，通过 `agents.create` 起一次性会话执行，并回读 `reflected_at` 做事实门禁与审计落盘。
- **时间口径**：读写库一律使用 `src/time.ts` 的 CST(+0800) `YYYY-MM-DD HH:mm:ss`，禁用 `toISOString()`。

## 设置页与路由

前端注册为 `settings.section`（order 50），顶部以自动换行标签切换「全局默认」与各预设，下方按 `preinject / datas / memory` 分节折叠编辑。

| 路由 | 用途 |
|---|---|
| `GET /roroko-tool/state` | 读取三模块覆盖配置、生效值、文件存在状态、preset 名册与 dream 状态 |
| `POST /roroko-tool/config` | 写入指定 `preset` 与 `section`（字段传 `null` 取消覆盖，`reset: true` 恢复默认） |
| `GET / POST /roroko-tool/dream` | 查询 dream 运行状态 / 手动触发一次整理 |

## 开发与安装

```bash
pnpm install
pnpm typecheck && pnpm build && pnpm test
```

安装到指定 profile（`desktop` 或 `web`）：

```bash
dsh plugin --profile desktop add github:NOXMI/dsh-roroko-tool#dsh-0.4.0
```
