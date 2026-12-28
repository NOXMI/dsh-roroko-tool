window.__ModuleLoader__.load({
	id: "@roroko-tool/dsh-roroko-tool",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let react_jsx_runtime = require("react/jsx-runtime");
		//#region src/client/locales.ts
		/** 设置页文案（中英文）。 */
		const zh = {
			title: "roroko-tool",
			subtitle: "模块配置",
			loading: "加载中…",
			failed: "加载失败",
			version: "版本",
			refresh: "刷新",
			preinjectTitle: "① 上下文注入（preinject）",
			preinjectHint: "将指定文件注入系统提示词或首轮用户消息，并可按段名屏蔽不需要的内置系统段。",
			notMounted: "未启用任何子模块",
			notMountedHint: "请在 Agent 预设配置中为 roroko-tool 声明至少一个子模块（preinject / datas / memory）。",
			root: "数据根目录",
			commonTitle: "全局默认",
			commonHint: "作为所有预设的基线；未单独自定义的预设都会继承此配置。",
			presetHint: "仅对当前预设生效，未勾选自定义的项目将继承「全局默认」。",
			scopeLabel: "配置范围",
			applyTo: "当前编辑",
			collapse: "收起",
			expand: "展开",
			badgeConfigured: "已配置",
			badgeDefault: "默认",
			badgeOverridden: "已自定义",
			badgeInherit: "继承默认",
			coverSystem: "自定义系统提示词文件",
			coverUser: "自定义首轮用户消息文件",
			coverSuppress: "自定义额外屏蔽的系统段",
			inheritedPrefix: "继承默认",
			suppressHint: "已内置屏蔽 context:file-reference、tool:* 等段，此处仅追加（末尾 * 表示前缀匹配）",
			filesHint: "例如 IDENTITY.md，或完整文件路径",
			addFile: "+ 添加文件",
			deleteRow: "删除此行",
			emptyFiles: "空",
			missing: "缺失",
			present: "就绪",
			save: "保存",
			saving: "保存中…",
			saved: "已保存",
			saveFailed: "保存失败",
			resetScope: "恢复默认",
			datasTitle: "② 素材库（datas）",
			datasHint: "配置 roroko_datas_* 素材工具的 SQLite 路径，以及状态短条自动注入节奏。",
			datasEnabled: "启用素材库（默认关闭）",
			datasEnabledHint: "关闭时不注册素材工具、也不注入状态短条；开启保存后下一轮生效。",
			coverDbPath: "自定义数据库路径",
			dbPathHint: "/var/www/api/database/soul.db",
			coverAutoinject: "自定义状态自动注入",
			aiRounds: "按轮次触发",
			aiAfterTool: "调用素材工具后触发",
			aiEvery: "每 N 轮",
			aiMinGap: "最短间隔 N 轮",
			on: "开",
			off: "关",
			memoryTitle: "③ 记忆系统（memory）",
			memoryHint: "配置 roroko_mem_* 记忆工具的数据库、记忆分区（Owner）与定时反思（Dream）。",
			memoryEnabled: "启用记忆系统（默认关闭）",
			memoryEnabledHint: "关闭时不注册记忆工具、不启动定时反思；开启保存后下一轮生效。",
			coverOwner: "自定义记忆分区（Owner）",
			ownerHint: "例如 dev 或 roroko（仅小写字母、数字及 . _ -）",
			coverDream: "自定义定时反思（Dream）",
			dreamEnabled: "启用定时反思",
			dreamInterval: "间隔（小时）",
			dreamBatch: "单次整理条数",
			dreamProvider: "Provider",
			dreamModel: "Model",
			dreamPreset: "预设 ID（空 = 默认）",
			dreamCwd: "工作目录（空 = 当前目录）",
			dreamNow: "立即整理一次",
			dreamRunning: "正在整理…",
			dreamIdle: "定时器未启动",
			dreamLast: "最近一次"
		};
		/** English copy, same keys. */
		const en = {
			title: "roroko-tool",
			subtitle: "Module settings",
			loading: "Loading…",
			failed: "Failed to load",
			version: "Version",
			refresh: "Refresh",
			preinjectTitle: "① Context injection (preinject)",
			preinjectHint: "Inject files into the system prompt or initial user message, and suppress built-in prompt sections by name.",
			notMounted: "No submodules mounted",
			notMountedHint: "Enable at least one submodule (preinject / datas / memory) for roroko-tool in your Agent preset config.",
			root: "Data root",
			commonTitle: "Global default",
			commonHint: "Baseline for all presets; presets without custom overrides inherit these values.",
			presetHint: "Applies only to this preset; unchecked groups inherit from Global default.",
			scopeLabel: "Preset scope",
			applyTo: "Editing",
			collapse: "Collapse",
			expand: "Expand",
			badgeConfigured: "configured",
			badgeDefault: "default",
			badgeOverridden: "customized",
			badgeInherit: "inherited",
			coverSystem: "Customize system prompt files",
			coverUser: "Customize initial user message files",
			coverSuppress: "Customize extra suppressed sections",
			inheritedPrefix: "Inherited",
			suppressHint: "Built-in suppressions (context:file-reference, tool:*, etc.) always apply; entries here only add (trailing * = prefix)",
			filesHint: "e.g. IDENTITY.md or an absolute path",
			addFile: "+ Add file",
			deleteRow: "Remove row",
			emptyFiles: "empty",
			missing: "missing",
			present: "ready",
			save: "Save",
			saving: "Saving…",
			saved: "Saved",
			saveFailed: "Save failed",
			resetScope: "Reset to default",
			datasTitle: "② Material library (datas)",
			datasHint: "Configure the SQLite database path for roroko_datas_* tools and state auto-injection cadence.",
			datasEnabled: "Enable material library (off by default)",
			datasEnabledHint: "When off, tools are unregistered and no state digest is injected. Takes effect on the next turn after saving.",
			coverDbPath: "Customize database path",
			dbPathHint: "/var/www/api/database/soul.db",
			coverAutoinject: "Customize state auto-injection",
			aiRounds: "Trigger by round count",
			aiAfterTool: "Trigger after material tool call",
			aiEvery: "every N rounds",
			aiMinGap: "min gap N rounds",
			on: "on",
			off: "off",
			memoryTitle: "③ Memory (memory)",
			memoryHint: "Configure the database, memory partition (Owner), and scheduled reflection (Dream) for roroko_mem_* tools.",
			memoryEnabled: "Enable memory (off by default)",
			memoryEnabledHint: "When off, memory tools are unregistered and Dream does not run. Takes effect on the next turn after saving.",
			coverOwner: "Customize memory partition (Owner)",
			ownerHint: "e.g. dev or roroko (lowercase letters, digits, . _ -)",
			coverDream: "Customize scheduled reflection (Dream)",
			dreamEnabled: "Enable scheduled reflection",
			dreamInterval: "interval (hours)",
			dreamBatch: "batch size",
			dreamProvider: "Provider",
			dreamModel: "Model",
			dreamPreset: "Preset ID (empty = default)",
			dreamCwd: "Working directory (empty = current cwd)",
			dreamNow: "Reflect now",
			dreamRunning: "Reflecting…",
			dreamIdle: "timer idle",
			dreamLast: "last run"
		};
		//#endregion
		//#region src/client/api.ts
		async function request(path, init) {
			const response = await fetch(path, {
				credentials: "same-origin",
				...init
			});
			if (!response.ok) throw new Error(`HTTP ${String(response.status)}`);
			return await response.json();
		}
		/** 读全量状态。 */
		function fetchState() {
			return request("/roroko-tool/state");
		}
		/**
		* 写某个桶。字段传 `null` 表示删掉该键（回到跟随下层）。
		* @param patch - 至少带 preset。
		* @returns 宿主回执。
		*/
		function saveConfig(patch) {
			return request("/roroko-tool/config", {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify(patch)
			});
		}
		/** 立即整理一次。 */
		function runDream() {
			return request("/roroko-tool/dream", { method: "POST" });
		}
		//#endregion
		//#region src/client/styles.ts
		/**
		* 洛洛可设置页局部样式（随组件挂载/卸载自动注入与清理，全部使用 `.rt-` 命名空间隔离）。
		* 优先消费 DSH 0.4.0 原生 `--dsw-alias-*` 主题令牌，自动适配浅色与深色模式。
		*/
		const ROROKO_CSS = `
.rt-root {
  --rt-bg: var(--dsw-alias-bg-base, transparent);
  --rt-surface: var(--dsw-alias-bg-module-platform, rgba(128, 128, 128, 0.07));
  --rt-card: var(--dsw-alias-card-fill, rgba(128, 128, 128, 0.05));
  --rt-hover: var(--dsw-alias-interactive-bg-hover, rgba(128, 128, 128, 0.1));
  --rt-active: var(--dsw-alias-interactive-bg-active, rgba(128, 128, 128, 0.15));
  --rt-border: var(--dsw-alias-border-l2, rgba(128, 128, 128, 0.2));
  --rt-border-strong: var(--dsw-alias-border-l3, rgba(128, 128, 128, 0.3));
  --rt-text: var(--dsw-alias-label-primary, #e6e8ec);
  --rt-text-sub: var(--dsw-alias-label-secondary, #9aa2b1);
  --rt-text-muted: var(--dsw-alias-label-tertiary, #7c8594);
  --rt-accent: var(--dsw-alias-state-business-primary, #4d6bfe);
  --rt-accent-soft: var(--dsw-alias-state-business-tertiary, rgba(77, 107, 254, 0.14));
  --rt-primary-bg: var(--dsw-alias-button-primary-fill, #4d6bfe);
  --rt-primary-hover: var(--dsw-alias-button-primary-hover, #3d5af1);
  --rt-primary-fg: var(--dsw-alias-label-primary-inverted, #ffffff);
  --rt-success: var(--dsw-alias-state-success-primary, #2ea043);
  --rt-success-soft: var(--dsw-alias-state-success-tertiary, rgba(46, 160, 67, 0.14));
  --rt-danger: var(--dsw-alias-state-error-primary, #e5484d);
  --rt-danger-soft: var(--dsw-alias-interactive-bg-hover-danger, rgba(229, 72, 77, 0.12));
  --rt-selected-bg: var(--dsw-alias-appearance-selected-fill, rgba(77, 107, 254, 0.12));
  --rt-selected-border: var(--dsw-alias-appearance-selected-border, var(--rt-accent));

  color: var(--rt-text);
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 820px;
  padding: 6px 0 24px;
  font-size: 13.5px;
  line-height: 1.5;
}

.rt-root *, .rt-root *::before, .rt-root *::after {
  box-sizing: border-box;
}

/* 顶部标题栏 */
.rt-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  padding: 12px 16px;
  border-radius: 12px;
  background: var(--rt-surface);
  border: 1px solid var(--rt-border);
}

.rt-header-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.rt-logo {
  width: 34px;
  height: 34px;
  border-radius: 9px;
  background: var(--rt-accent-soft);
  color: var(--rt-accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.rt-title-wrap {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.rt-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.rt-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--rt-text);
  letter-spacing: -0.01em;
}

.rt-subtitle {
  font-size: 12px;
  color: var(--rt-text-muted);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 440px;
}

/* 顶部作用域切换卡 */
.rt-scope-box {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px 14px;
  border-radius: 12px;
  background: var(--rt-surface);
  border: 1px solid var(--rt-border);
}

.rt-scope-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.rt-scope-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--rt-text-sub);
  letter-spacing: 0.02em;
}

.rt-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.rt-chip {
  appearance: none;
  border: 1px solid var(--rt-border);
  background: var(--rt-bg);
  color: var(--rt-text-sub);
  border-radius: 8px;
  padding: 5px 11px;
  font: inherit;
  font-size: 12.5px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: background 140ms ease, border-color 140ms ease, color 140ms ease, box-shadow 140ms ease;
}

.rt-chip:hover {
  background: var(--rt-hover);
  color: var(--rt-text);
  border-color: var(--rt-border-strong);
}

.rt-chip.is-active {
  background: var(--rt-selected-bg);
  border-color: var(--rt-selected-border);
  color: var(--rt-text);
  font-weight: 600;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
}

.rt-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--rt-text-muted);
  opacity: 0.35;
  flex-shrink: 0;
}

.rt-dot.is-on {
  background: var(--rt-accent);
  opacity: 1;
}

.rt-dot.is-success {
  background: var(--rt-success);
  opacity: 1;
}

.rt-scope-hint {
  font-size: 12px;
  color: var(--rt-text-muted);
  line-height: 1.45;
}

/* 模块卡片 */
.rt-card {
  border-radius: 12px;
  border: 1px solid var(--rt-border);
  background: var(--rt-card);
  overflow: hidden;
  transition: border-color 160ms ease;
}

.rt-card:hover {
  border-color: var(--rt-border-strong);
}

.rt-card-head {
  appearance: none;
  border: none;
  background: transparent;
  width: 100%;
  padding: 13px 16px;
  display: flex;
  align-items: center;
  gap: 11px;
  text-align: left;
  cursor: pointer;
  color: inherit;
  font: inherit;
  transition: background 140ms ease;
}

.rt-card-head:hover {
  background: var(--rt-hover);
}

.rt-card-icon {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  background: var(--rt-surface);
  border: 1px solid var(--rt-border);
  color: var(--rt-text-sub);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.rt-card-meta {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.rt-card-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.rt-card-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--rt-text);
}

.rt-card-desc {
  font-size: 12px;
  color: var(--rt-text-muted);
}

.rt-card-right {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.rt-chevron {
  color: var(--rt-text-muted);
  transition: transform 160ms ease;
  display: inline-flex;
}

.rt-chevron.is-open {
  transform: rotate(90deg);
}

.rt-card-body {
  padding: 2px 16px 16px;
  border-top: 1px solid var(--rt-border);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* 状态徽标 */
.rt-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 500;
  line-height: 1.4;
  border: 1px solid var(--rt-border);
  background: var(--rt-surface);
  color: var(--rt-text-sub);
  white-space: nowrap;
}

.rt-badge.is-accent {
  background: var(--rt-accent-soft);
  border-color: transparent;
  color: var(--rt-accent);
}

.rt-badge.is-success {
  background: var(--rt-success-soft);
  border-color: transparent;
  color: var(--rt-success);
}

.rt-badge.is-danger {
  background: var(--rt-danger-soft);
  border-color: transparent;
  color: var(--rt-danger);
}

/* 总开关横条 */
.rt-master-row {
  margin-top: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--rt-surface);
  border: 1px solid var(--rt-border);
}

.rt-master-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.rt-master-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--rt-text);
}

.rt-master-hint {
  font-size: 12px;
  color: var(--rt-text-muted);
}

/* 内部参数分组 */
.rt-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 11px 12px;
  border-radius: 10px;
  background: var(--rt-surface);
  border: 1px solid var(--rt-border);
  transition: opacity 150ms ease;
}

.rt-group:first-child {
  margin-top: 12px;
}

.rt-group.is-dimmed {
  opacity: 0.52;
}

.rt-group-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.rt-group-title {
  font-size: 13px;
  font-weight: 500;
  color: var(--rt-text);
}

.rt-group-hint {
  font-size: 11.5px;
  color: var(--rt-text-muted);
}

.rt-inherited {
  font-size: 12px;
  color: var(--rt-text-sub);
  background: var(--rt-bg);
  border: 1px dashed var(--rt-border);
  border-radius: 7px;
  padding: 6px 10px;
  word-break: break-all;
}

.rt-inherited-tag {
  color: var(--rt-text-muted);
  margin-right: 6px;
}

/* 现代拨动开关 */
.rt-switch {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;
  flex-shrink: 0;
}

.rt-switch.is-disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

.rt-switch input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}

.rt-switch-track {
  width: 34px;
  height: 19px;
  border-radius: 999px;
  background: var(--rt-border-strong);
  position: relative;
  transition: background 160ms ease;
}

.rt-switch-track::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 15px;
  height: 15px;
  border-radius: 999px;
  background: #ffffff;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
  transition: transform 160ms ease;
}

.rt-switch input:checked + .rt-switch-track {
  background: var(--rt-accent);
}

.rt-switch input:checked + .rt-switch-track::after {
  transform: translateX(15px);
}

.rt-switch input:focus-visible + .rt-switch-track {
  outline: 2px solid var(--rt-accent);
  outline-offset: 2px;
}

.rt-switch-label {
  font-size: 12px;
  color: var(--rt-text-sub);
}

/* 输入控件与网格 */
.rt-input {
  width: 100%;
  min-width: 0;
  padding: 6px 10px;
  border-radius: 7px;
  border: 1px solid var(--rt-border);
  background: var(--rt-bg);
  color: var(--rt-text);
  font: inherit;
  font-size: 12.5px;
  transition: border-color 140ms ease, box-shadow 140ms ease;
}

.rt-input:focus {
  outline: none;
  border-color: var(--rt-accent);
  box-shadow: 0 0 0 2px var(--rt-accent-soft);
}

.rt-input:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.rt-input-mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}

.rt-grid-2 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 10px;
}

.rt-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.rt-field-label {
  font-size: 11.5px;
  color: var(--rt-text-sub);
  font-weight: 500;
}

.rt-inline-toggles {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  align-items: center;
  padding: 2px 0;
}

/* 文件清单行 */
.rt-file-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.rt-file-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.rt-file-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 2px;
}

/* 按钮体系 */
.rt-btn {
  appearance: none;
  border: 1px solid var(--rt-border);
  background: var(--rt-bg);
  color: var(--rt-text);
  border-radius: 7px;
  padding: 6px 12px;
  font: inherit;
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition: background 140ms ease, border-color 140ms ease, opacity 140ms ease;
  white-space: nowrap;
}

.rt-btn:hover:not(:disabled) {
  background: var(--rt-hover);
  border-color: var(--rt-border-strong);
}

.rt-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.rt-btn-primary {
  background: var(--rt-primary-bg);
  border-color: transparent;
  color: var(--rt-primary-fg);
}

.rt-btn-primary:hover:not(:disabled) {
  background: var(--rt-primary-hover);
  border-color: transparent;
}

.rt-btn-accent {
  background: var(--rt-accent-soft);
  border-color: transparent;
  color: var(--rt-accent);
}

.rt-btn-accent:hover:not(:disabled) {
  background: var(--rt-selected-bg);
  border-color: var(--rt-accent);
}

.rt-btn-icon {
  width: 28px;
  height: 28px;
  padding: 0;
  color: var(--rt-text-muted);
  flex-shrink: 0;
}

.rt-btn-icon:hover:not(:disabled) {
  color: var(--rt-danger);
  background: var(--rt-danger-soft);
  border-color: transparent;
}

.rt-btn-sm {
  padding: 4px 10px;
  font-size: 12px;
}

/* 底部操作栏与 Dream 栏 */
.rt-footer {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding-top: 4px;
}

.rt-status-ok {
  font-size: 12px;
  color: var(--rt-success);
  font-weight: 500;
}

.rt-status-err {
  font-size: 12px;
  color: var(--rt-danger);
  font-weight: 500;
}

.rt-dream-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--rt-surface);
  border: 1px solid var(--rt-border);
}

.rt-dream-info {
  font-size: 12px;
  color: var(--rt-text-sub);
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.rt-empty-state {
  padding: 20px 16px;
  border-radius: 12px;
  border: 1px dashed var(--rt-border-strong);
  background: var(--rt-surface);
  display: flex;
  flex-direction: column;
  gap: 6px;
}
`;
		//#endregion
		//#region src/client/shared.tsx
		/**
		* 设置页公共图标、交互组件与通用异步保存状态机。
		*/
		/** 左栏一级图标。 */
		function RorokoIcon({ size = 18, active = false }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				width: size,
				height: size,
				viewBox: "0 0 24 24",
				fill: "none",
				"aria-hidden": "true",
				style: { opacity: active ? 1 : .78 },
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					d: "M4 17.5V9.2L12 4l8 5.2v8.3",
					stroke: "currentColor",
					strokeWidth: "1.7",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					d: "M8.3 20v-6.2h7.4V20",
					stroke: "currentColor",
					strokeWidth: "1.7",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				})]
			});
		}
		/** 子模块图标（preinject / datas / memory）。 */
		function ModuleIcon({ kind }) {
			if (kind === "preinject") return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				width: "16",
				height: "16",
				viewBox: "0 0 24 24",
				fill: "none",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M12 3L3 7.5 12 12l9-4.5L12 3Z",
						stroke: "currentColor",
						strokeWidth: "1.7",
						strokeLinejoin: "round"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M3 12l9 4.5 9-4.5",
						stroke: "currentColor",
						strokeWidth: "1.7",
						strokeLinecap: "round",
						strokeLinejoin: "round"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M3 16.5L12 21l9-4.5",
						stroke: "currentColor",
						strokeWidth: "1.7",
						strokeLinecap: "round",
						strokeLinejoin: "round"
					})
				]
			});
			if (kind === "datas") return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				width: "16",
				height: "16",
				viewBox: "0 0 24 24",
				fill: "none",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("ellipse", {
						cx: "12",
						cy: "6",
						rx: "7.5",
						ry: "3",
						stroke: "currentColor",
						strokeWidth: "1.7"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M4.5 6v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6",
						stroke: "currentColor",
						strokeWidth: "1.7"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M4.5 12v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6",
						stroke: "currentColor",
						strokeWidth: "1.7"
					})
				]
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				width: "16",
				height: "16",
				viewBox: "0 0 24 24",
				fill: "none",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					d: "M12 3l1.8 4.9L19 9.7l-4.2 3.1 1.4 5.2L12 15l-4.2 3 1.4-5.2L5 9.7l5.2-1.8L12 3Z",
					stroke: "currentColor",
					strokeWidth: "1.6",
					strokeLinejoin: "round"
				})
			});
		}
		/** 三个模块面板共用的异步保存/重置状态机。 */
		function useSaveAction(t, onSaved) {
			const [saved, setSaved] = (0, react.useState)(false);
			const [saving, setSaving] = (0, react.useState)(false);
			const [saveError, setSaveError] = (0, react.useState)(null);
			const run = (patch) => {
				setSaved(false);
				setSaveError(null);
				setSaving(true);
				saveConfig(patch).then(async (ack) => {
					if (!ack.ok) throw new Error(ack.reason ?? t("saveFailed"));
					setSaved(true);
					await onSaved();
				}).catch((cause) => {
					setSaveError(cause instanceof Error ? cause.message : String(cause));
				}).finally(() => {
					setSaving(false);
				});
			};
			return {
				saving,
				saved,
				saveError,
				markDirty: () => {
					setSaved(false);
				},
				run
			};
		}
		/** 现代拨动开关。 */
		function ToggleSwitch(props) {
			const { checked, disabled = false, label, onChange } = props;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
				className: `rt-switch${disabled ? " is-disabled" : ""}`,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked,
						disabled,
						onChange
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "rt-switch-track",
						"aria-hidden": "true"
					}),
					label !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "rt-switch-label",
						children: label
					}) : null
				]
			});
		}
		/** 可折叠模块卡片。 */
		function Section(props) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: "rt-card",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "rt-card-head",
					onClick: props.onToggle,
					"aria-expanded": props.open,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "rt-card-icon",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ModuleIcon, { kind: props.icon })
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: "rt-card-meta",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "rt-card-title-row",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "rt-card-title",
									children: props.title
								})
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "rt-card-desc",
								children: props.hint
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: "rt-card-right",
							children: [props.badges.map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: `rt-badge${item.tone !== void 0 && item.tone !== "default" ? ` is-${item.tone}` : ""}`,
								children: item.text
							}, item.text)), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: `rt-chevron${props.open ? " is-open" : ""}`,
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
									width: "14",
									height: "14",
									viewBox: "0 0 24 24",
									fill: "none",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
										d: "M9 6l6 6-6 6",
										stroke: "currentColor",
										strokeWidth: "2",
										strokeLinecap: "round",
										strokeLinejoin: "round"
									})
								})
							})]
						})
					]
				}), props.open ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "rt-card-body",
					children: props.children
				}) : null]
			});
		}
		/** 参数分组外壳：带标题、说明与右上角“自定义”开关。 */
		function SettingGroup(props) {
			const { title, hint, customized, disabled = false, dimmed = false, inheritedText, inheritedLabel, onToggleCustomize, children } = props;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: `rt-group${dimmed ? " is-dimmed" : ""}`,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "rt-group-head",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "rt-group-title",
						children: title
					}), hint !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "rt-group-hint",
						children: hint
					}) : null] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ToggleSwitch, {
						checked: customized,
						disabled,
						onChange: onToggleCustomize
					})]
				}), customized ? children : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "rt-inherited",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: "rt-inherited-tag",
						children: [inheritedLabel, ":"]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: inheritedText })]
				})]
			});
		}
		/** 底部保存 / 恢复默认操作栏。 */
		function ActionBar(props) {
			const { t, saving, saved, saveError, onSave, onReset } = props;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "rt-footer",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: saving,
						className: "rt-btn rt-btn-primary",
						onClick: onSave,
						children: saving ? t("saving") : t("save")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: saving,
						className: "rt-btn",
						onClick: onReset,
						children: t("resetScope")
					}),
					saved ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: "rt-status-ok",
						children: ["✓ ", t("saved")]
					}) : null,
					saveError !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: "rt-status-err",
						children: [
							"✗ ",
							t("saveFailed"),
							": ",
							saveError
						]
					}) : null
				]
			});
		}
		/** 文件清单编辑器：若干行文本框 + 增删。 */
		function FileListEditor(props) {
			const { files, busy, placeholder, addLabel, deleteLabel, onChange } = props;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "rt-file-list",
				children: [files.map((file, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "rt-file-row",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						type: "text",
						value: file,
						disabled: busy,
						placeholder,
						className: "rt-input rt-input-mono",
						onChange: (event) => {
							const next = files.slice();
							next[index] = event.target.value;
							onChange(next);
						}
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: busy,
						title: deleteLabel,
						"aria-label": deleteLabel,
						className: "rt-btn rt-btn-icon",
						onClick: () => {
							onChange(files.filter((_, i) => i !== index));
						},
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
							width: "13",
							height: "13",
							viewBox: "0 0 24 24",
							fill: "none",
							"aria-hidden": "true",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
								d: "M18 6L6 18M6 6l12 12",
								stroke: "currentColor",
								strokeWidth: "2",
								strokeLinecap: "round"
							})
						})
					})]
				}, `file-${String(index)}`)), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: busy,
					className: "rt-btn rt-btn-sm",
					onClick: () => {
						onChange([...files, ""]);
					},
					children: addLabel
				}) })]
			});
		}
		function formatBytes(bytes) {
			if (bytes < 1024) return `${bytes} B`;
			return `${(bytes / 1024).toFixed(1)} KB`;
		}
		/** 清单读盘状态胶囊：就绪（含大小）/ 缺失。 */
		function FileStatus(props) {
			const { infos, t } = props;
			if (infos === void 0 || infos.length === 0) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: "rt-file-pills",
				children: infos.map((info) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					title: info.path,
					className: `rt-badge ${info.exists ? "is-success" : "is-danger"}`,
					children: [
						info.exists ? "✓" : "✗",
						" ",
						info.name,
						info.exists ? ` · ${formatBytes(info.bytes)}` : ` (${t("missing")})`
					]
				}, info.path))
			});
		}
		//#endregion
		//#region src/client/panels/PreinjectPanel.tsx
		/**
		* 上下文注入（preinject）面板：系统提示词文件、首轮用户消息文件与系统段屏蔽清单。
		*/
		/** 清单落盘前清洗：去首尾空白、去空行、去重。 */
		function cleanList(list) {
			return list.map((item) => item.trim()).filter((item) => item.length > 0).filter((item, index, self) => self.indexOf(item) === index);
		}
		function PreinjectPanel(props) {
			const { t, scope, bucket, effective, files, onSaved } = props;
			const [coverSystem, setCoverSystem] = (0, react.useState)(() => bucket?.systemFiles !== void 0);
			const [coverUser, setCoverUser] = (0, react.useState)(() => bucket?.userFiles !== void 0);
			const [coverSuppress, setCoverSuppress] = (0, react.useState)(() => bucket?.suppressSections !== void 0);
			const [systemFiles, setSystemFiles] = (0, react.useState)(() => [...bucket?.systemFiles ?? effective?.systemFiles ?? []]);
			const [userFiles, setUserFiles] = (0, react.useState)(() => [...bucket?.userFiles ?? effective?.userFiles ?? []]);
			const [suppressSections, setSuppressSections] = (0, react.useState)(() => [...bucket?.suppressSections ?? effective?.suppressSections ?? []]);
			const { saving, saved, saveError, markDirty, run } = useSaveAction(t, onSaved);
			const save = () => {
				run({
					preset: scope,
					systemFiles: coverSystem ? cleanList(systemFiles) : null,
					userFiles: coverUser ? cleanList(userFiles) : null,
					suppressSections: coverSuppress ? cleanList(suppressSections) : null
				});
			};
			const followSystem = effective?.systemFiles.join(" · ") ?? "";
			const followUser = effective?.userFiles.join(" · ") ?? "";
			const followSuppress = effective?.suppressSections.join(" · ") ?? "";
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(SettingGroup, {
					title: t("coverSystem"),
					customized: coverSystem,
					disabled: saving,
					inheritedLabel: t("inheritedPrefix"),
					inheritedText: followSystem.length > 0 ? followSystem : t("emptyFiles"),
					onToggleCustomize: () => {
						setCoverSystem((value) => !value);
						markDirty();
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(FileListEditor, {
						files: systemFiles,
						busy: saving,
						placeholder: t("filesHint"),
						addLabel: t("addFile"),
						deleteLabel: t("deleteRow"),
						onChange: (next) => {
							setSystemFiles(next);
							markDirty();
						}
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(FileStatus, {
						infos: files?.system,
						t
					})]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(SettingGroup, {
					title: t("coverUser"),
					customized: coverUser,
					disabled: saving,
					inheritedLabel: t("inheritedPrefix"),
					inheritedText: followUser.length > 0 ? followUser : t("emptyFiles"),
					onToggleCustomize: () => {
						setCoverUser((value) => !value);
						markDirty();
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(FileListEditor, {
						files: userFiles,
						busy: saving,
						placeholder: t("filesHint"),
						addLabel: t("addFile"),
						deleteLabel: t("deleteRow"),
						onChange: (next) => {
							setUserFiles(next);
							markDirty();
						}
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(FileStatus, {
						infos: files?.user,
						t
					})]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingGroup, {
					title: t("coverSuppress"),
					hint: t("suppressHint"),
					customized: coverSuppress,
					disabled: saving,
					inheritedLabel: t("inheritedPrefix"),
					inheritedText: followSuppress.length > 0 ? followSuppress : t("emptyFiles"),
					onToggleCustomize: () => {
						setCoverSuppress((value) => !value);
						markDirty();
					},
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(FileListEditor, {
						files: suppressSections,
						busy: saving,
						placeholder: t("suppressHint"),
						addLabel: t("addFile"),
						deleteLabel: t("deleteRow"),
						onChange: (next) => {
							setSuppressSections(next);
							markDirty();
						}
					})
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ActionBar, {
					t,
					saving,
					saved,
					saveError,
					onSave: save,
					onReset: () => {
						run({
							preset: scope,
							reset: true
						});
					}
				})
			] });
		}
		//#endregion
		//#region src/client/panels/DatasPanel.tsx
		/**
		* 素材库（datas）面板：总开关、数据库路径与状态短条自动注入节奏。
		*/
		function AutoinjectEditor(props) {
			const { value, busy, t, onChange } = props;
			const numInput = (key, label, min) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
				className: "rt-field",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "rt-field-label",
					children: label
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
					type: "number",
					min,
					max: 200,
					value: value[key],
					disabled: busy,
					className: "rt-input",
					onChange: (event) => {
						const next = Number(event.target.value);
						onChange({
							...value,
							[key]: Number.isFinite(next) ? Math.trunc(next) : value[key]
						});
					}
				})]
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "rt-inline-toggles",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ToggleSwitch, {
					checked: value.rounds,
					disabled: busy,
					label: t("aiRounds"),
					onChange: () => {
						onChange({
							...value,
							rounds: !value.rounds
						});
					}
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ToggleSwitch, {
					checked: value.afterTool,
					disabled: busy,
					label: t("aiAfterTool"),
					onChange: () => {
						onChange({
							...value,
							afterTool: !value.afterTool
						});
					}
				})]
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "rt-grid-2",
				children: [numInput("every", t("aiEvery"), 1), numInput("minGap", t("aiMinGap"), 0)]
			})] });
		}
		function DatasPanel(props) {
			const { t, scope, bucket, effective, defaults, onSaved } = props;
			const follow = effective ?? defaults;
			const [enabled, setEnabled] = (0, react.useState)(() => follow.enabled);
			const [coverPath, setCoverPath] = (0, react.useState)(() => bucket?.dbPath !== void 0);
			const [coverAuto, setCoverAuto] = (0, react.useState)(() => bucket?.autoinject !== void 0);
			const [dbPath, setDbPath] = (0, react.useState)(() => bucket?.dbPath ?? follow.dbPath);
			const [auto, setAuto] = (0, react.useState)(() => ({ ...follow.autoinject }));
			const { saving, saved, saveError, markDirty, run } = useSaveAction(t, onSaved);
			const save = () => {
				run({
					preset: scope,
					section: "datas",
					enabled,
					dbPath: coverPath ? dbPath.trim() : null,
					autoinject: coverAuto ? auto : null
				});
			};
			const inheritedAuto = `${follow.autoinject.rounds ? t("on") : t("off")} · ${t("aiEvery")} ${follow.autoinject.every} · ${t("aiMinGap")} ${follow.autoinject.minGap}`;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "rt-master-row",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "rt-master-text",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "rt-master-title",
							children: t("datasEnabled")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "rt-master-hint",
							children: t("datasEnabledHint")
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ToggleSwitch, {
						checked: enabled,
						disabled: saving,
						onChange: () => {
							setEnabled((value) => !value);
							markDirty();
						}
					})]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingGroup, {
					title: t("coverDbPath"),
					customized: coverPath,
					disabled: saving || !enabled,
					dimmed: !enabled,
					inheritedLabel: t("inheritedPrefix"),
					inheritedText: follow.dbPath,
					onToggleCustomize: () => {
						setCoverPath((value) => !value);
						markDirty();
					},
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						type: "text",
						value: dbPath,
						disabled: saving || !enabled,
						placeholder: t("dbPathHint"),
						className: "rt-input rt-input-mono",
						onChange: (event) => {
							setDbPath(event.target.value);
							markDirty();
						}
					})
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingGroup, {
					title: t("coverAutoinject"),
					customized: coverAuto,
					disabled: saving || !enabled,
					dimmed: !enabled,
					inheritedLabel: t("inheritedPrefix"),
					inheritedText: inheritedAuto,
					onToggleCustomize: () => {
						setCoverAuto((value) => !value);
						markDirty();
					},
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AutoinjectEditor, {
						value: auto,
						busy: saving || !enabled,
						t,
						onChange: (next) => {
							setAuto(next);
							markDirty();
						}
					})
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ActionBar, {
					t,
					saving,
					saved,
					saveError,
					onSave: save,
					onReset: () => {
						run({
							preset: scope,
							section: "datas",
							reset: true
						});
					}
				})
			] });
		}
		//#endregion
		//#region src/client/panels/MemoryPanel.tsx
		/**
		* 记忆系统（memory）面板：总开关、数据库路径、记忆分区（Owner）、Dream 定时反思与手动触发。
		*/
		function MemoryPanel(props) {
			const { t, scope, bucket, effective, defaults, dream, onSaved } = props;
			const follow = effective ?? defaults;
			const [enabled, setEnabled] = (0, react.useState)(() => follow.enabled);
			const [coverPath, setCoverPath] = (0, react.useState)(() => bucket?.dbPath !== void 0);
			const [coverOwner, setCoverOwner] = (0, react.useState)(() => bucket?.owner !== void 0);
			const [coverDream, setCoverDream] = (0, react.useState)(() => bucket?.dream !== void 0);
			const [dbPath, setDbPath] = (0, react.useState)(() => bucket?.dbPath ?? follow.dbPath);
			const [owner, setOwner] = (0, react.useState)(() => bucket?.owner ?? follow.owner);
			const [cfg, setCfg] = (0, react.useState)(() => ({ ...follow.dream }));
			const [dreamBusy, setDreamBusy] = (0, react.useState)(false);
			const [dreamNote, setDreamNote] = (0, react.useState)(null);
			const { saving, saved, saveError, markDirty, run } = useSaveAction(t, onSaved);
			const save = () => {
				run({
					preset: scope,
					section: "memory",
					enabled,
					dbPath: coverPath ? dbPath.trim() : null,
					owner: coverOwner ? owner.trim() : null,
					dream: coverDream ? cfg : null
				});
			};
			const reflectNow = () => {
				setDreamBusy(true);
				setDreamNote(null);
				runDream().then((ack) => {
					if (!ack.ok) throw new Error(ack.reason ?? "Dream 执行失败");
					setDreamNote(ack.result?.note ?? null);
					return onSaved();
				}).catch((cause) => {
					setDreamNote(cause instanceof Error ? cause.message : String(cause));
				}).finally(() => {
					setDreamBusy(false);
				});
			};
			const hours = Math.round(cfg.intervalMs / 36e5 * 10) / 10;
			const textField = (key, label, placeholder, mono = false) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
				className: "rt-field",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "rt-field-label",
					children: label
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
					type: "text",
					value: cfg[key],
					disabled: saving || !enabled,
					placeholder,
					className: `rt-input${mono ? " rt-input-mono" : ""}`,
					onChange: (event) => {
						setCfg({
							...cfg,
							[key]: event.target.value
						});
						markDirty();
					}
				})]
			});
			const inheritedDream = [
				follow.dream.enabled ? t("on") : t("off"),
				`${t("dreamInterval")} ${Math.round(follow.dream.intervalMs / 36e5 * 10) / 10}`,
				`${t("dreamBatch")} ${follow.dream.batch}`,
				follow.dream.provider.length > 0 ? `${follow.dream.provider}/${follow.dream.model}` : null
			].filter(Boolean).join(" · ");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "rt-master-row",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "rt-master-text",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "rt-master-title",
							children: t("memoryEnabled")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "rt-master-hint",
							children: t("memoryEnabledHint")
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ToggleSwitch, {
						checked: enabled,
						disabled: saving,
						onChange: () => {
							setEnabled((value) => !value);
							markDirty();
						}
					})]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingGroup, {
					title: t("coverDbPath"),
					customized: coverPath,
					disabled: saving || !enabled,
					dimmed: !enabled,
					inheritedLabel: t("inheritedPrefix"),
					inheritedText: follow.dbPath,
					onToggleCustomize: () => {
						setCoverPath((value) => !value);
						markDirty();
					},
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						type: "text",
						value: dbPath,
						disabled: saving || !enabled,
						placeholder: t("dbPathHint"),
						className: "rt-input rt-input-mono",
						onChange: (event) => {
							setDbPath(event.target.value);
							markDirty();
						}
					})
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingGroup, {
					title: t("coverOwner"),
					customized: coverOwner,
					disabled: saving || !enabled,
					dimmed: !enabled,
					inheritedLabel: t("inheritedPrefix"),
					inheritedText: follow.owner,
					onToggleCustomize: () => {
						setCoverOwner((value) => !value);
						markDirty();
					},
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						type: "text",
						value: owner,
						disabled: saving || !enabled,
						placeholder: t("ownerHint"),
						className: "rt-input rt-input-mono",
						onChange: (event) => {
							setOwner(event.target.value);
							markDirty();
						}
					})
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(SettingGroup, {
					title: t("coverDream"),
					customized: coverDream,
					disabled: saving || !enabled,
					dimmed: !enabled,
					inheritedLabel: t("inheritedPrefix"),
					inheritedText: inheritedDream,
					onToggleCustomize: () => {
						setCoverDream((value) => !value);
						markDirty();
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "rt-inline-toggles",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ToggleSwitch, {
							checked: cfg.enabled,
							disabled: saving || !enabled,
							label: t("dreamEnabled"),
							onChange: () => {
								setCfg({
									...cfg,
									enabled: !cfg.enabled
								});
								markDirty();
							}
						})
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "rt-grid-2",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
								className: "rt-field",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "rt-field-label",
									children: t("dreamInterval")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									type: "number",
									min: .1,
									max: 24,
									step: .5,
									value: hours,
									disabled: saving || !enabled,
									className: "rt-input",
									onChange: (event) => {
										const next = Number(event.target.value);
										setCfg({
											...cfg,
											intervalMs: Number.isFinite(next) ? Math.round(next * 36e5) : cfg.intervalMs
										});
										markDirty();
									}
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
								className: "rt-field",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "rt-field-label",
									children: t("dreamBatch")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									type: "number",
									min: 1,
									max: 50,
									value: cfg.batch,
									disabled: saving || !enabled,
									className: "rt-input",
									onChange: (event) => {
										const next = Number(event.target.value);
										setCfg({
											...cfg,
											batch: Number.isFinite(next) ? Math.trunc(next) : cfg.batch
										});
										markDirty();
									}
								})]
							}),
							textField("provider", t("dreamProvider"), "deepseek", true),
							textField("model", t("dreamModel"), "deepseek-chat", true),
							textField("preset", t("dreamPreset"), "roroko", true),
							textField("cwd", t("dreamCwd"), "/root/roroko-workplace", true)
						]
					})]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ActionBar, {
					t,
					saving,
					saved,
					saveError,
					onSave: save,
					onReset: () => {
						run({
							preset: scope,
							section: "memory",
							reset: true
						});
					}
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "rt-dream-bar",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: saving || dreamBusy,
						className: "rt-btn rt-btn-accent rt-btn-sm",
						onClick: reflectNow,
						children: dreamBusy ? t("dreamRunning") : t("dreamNow")
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "rt-dream-info",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: `rt-dot${dream.started ? " is-success" : ""}` }),
							!dream.started ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("dreamIdle") }) : null,
							dream.last?.at !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
								t("dreamLast"),
								": ",
								dream.last.at
							] }) : null,
							dream.last?.note !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["· ", dream.last.note] }) : null,
							dreamNote !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: ["· ", dreamNote] }) : null
						]
					})]
				})
			] });
		}
		//#endregion
		//#region src/client/index.tsx
		/**
		* 洛洛可设置页（浏览器半侧入口）。
		*
		* 顶部标题栏 + 自动换行预设选择器，下方按模块分三张折叠卡片：
		*   - 上下文注入（PreinjectPanel）
		*   - 素材库（DatasPanel）
		*   - 记忆系统（MemoryPanel）
		*/
		/** 文案命名空间。 */
		const NS = "rorokoTool";
		/** 需要的客户端服务。 */
		const inject = ["slots", "locale"];
		const DEFAULT_DATAS = {
			enabled: false,
			dbPath: "",
			autoinject: {
				rounds: true,
				every: 8,
				afterTool: true,
				minGap: 4
			}
		};
		const DEFAULT_MEMORY = {
			enabled: false,
			dbPath: "",
			owner: "dev",
			dream: {
				enabled: true,
				intervalMs: 144e5,
				batch: 20,
				provider: "",
				model: "",
				preset: "",
				cwd: ""
			}
		};
		const EMPTY_DREAM = {
			running: false,
			started: false,
			config: null,
			last: null
		};
		/** 设置页主体。 */
		function RorokoSettingsPage(props) {
			const { t } = props;
			const [state, setState] = (0, react.useState)(null);
			const [error, setError] = (0, react.useState)(null);
			const [activeScope, setActiveScope] = (0, react.useState)("common");
			const [closed, setClosed] = (0, react.useState)({});
			const load = (0, react.useCallback)(async () => {
				setError(null);
				try {
					setState(await fetchState());
				} catch (cause) {
					setError(cause instanceof Error ? cause.message : String(cause));
				}
			}, []);
			(0, react.useEffect)(() => {
				load();
			}, [load]);
			if (error !== null) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "rt-root",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("style", { children: ROROKO_CSS }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "rt-empty-state",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "rt-status-err",
						children: [
							t("failed"),
							": ",
							error
						]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "rt-btn rt-btn-sm",
						onClick: () => {
							load();
						},
						children: t("refresh")
					}) })]
				})]
			});
			if (state === null) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "rt-root",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("style", { children: ROROKO_CSS }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "rt-scope-hint",
					children: t("loading")
				})]
			});
			if (!state.mounted && state.datas?.mounted !== true && state.memory?.mounted !== true) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "rt-root",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("style", { children: ROROKO_CSS }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "rt-empty-state",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "rt-title",
						children: t("notMounted")
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "rt-scope-hint",
						children: t("notMountedHint")
					})]
				})]
			});
			const scopes = state.scopes ?? ["common"];
			const roster = new Map((state.roster ?? []).map((row) => [row.id, row]));
			const datas = state.datas;
			const memory = state.memory;
			const current = scopes.includes(activeScope) ? activeScope : scopes[0] ?? "common";
			const hasBucket = (scope) => state.presets?.[scope] !== void 0 || datas?.presets[scope] !== void 0 || memory?.presets[scope] !== void 0;
			const scopeLabel = (scope) => {
				if (scope === "common") return t("commonTitle");
				const row = roster.get(scope);
				return row?.name !== void 0 && row.name.length > 0 ? row.name : scope;
			};
			const scopeDetail = (scope) => {
				if (scope === "common") return t("commonTitle");
				const row = roster.get(scope);
				return row?.name !== void 0 && row.name.length > 0 && row.name !== scope ? `${row.name} (${scope})` : scope;
			};
			const scopeBadge = (hasOverride) => {
				if (current === "common") return hasOverride ? {
					text: t("badgeConfigured"),
					tone: "accent"
				} : {
					text: t("badgeDefault"),
					tone: "default"
				};
				return hasOverride ? {
					text: t("badgeOverridden"),
					tone: "accent"
				} : {
					text: t("badgeInherit"),
					tone: "default"
				};
			};
			const sectionOf = (key, title, hint, badges, body) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Section, {
				icon: key,
				title,
				hint,
				badges,
				open: closed[key] !== true,
				onToggle: () => {
					setClosed((value) => ({
						...value,
						[key]: !value[key]
					}));
				},
				children: body
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "rt-root",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("style", { children: ROROKO_CSS }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", {
						className: "rt-header",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "rt-header-left",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "rt-logo",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RorokoIcon, {
									size: 18,
									active: true
								})
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "rt-title-wrap",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "rt-title-row",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "rt-title",
										children: t("title")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: "rt-badge",
										children: ["v", state.version]
									})]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "rt-subtitle",
									title: state.root,
									children: [
										t("root"),
										": ",
										state.root ?? "—"
									]
								})]
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "rt-btn rt-btn-sm",
							onClick: () => {
								load();
							},
							children: t("refresh")
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "rt-scope-box",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "rt-scope-top",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "rt-scope-label",
									children: t("scopeLabel")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "rt-badge is-accent",
									children: scopeDetail(current)
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "rt-chips",
								children: scopes.map((scope) => {
									const overridden = hasBucket(scope);
									const statusTip = scope === "common" ? overridden ? t("badgeConfigured") : t("badgeDefault") : overridden ? t("badgeOverridden") : t("badgeInherit");
									return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
										type: "button",
										title: `${scopeDetail(scope)} · ${statusTip}`,
										className: `rt-chip${scope === current ? " is-active" : ""}`,
										onClick: () => {
											setActiveScope(scope);
										},
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: `rt-dot${overridden ? " is-on" : ""}` }), scopeLabel(scope)]
									}, `chip:${scope}`);
								})
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "rt-scope-hint",
								children: current === "common" ? t("commonHint") : `${t("applyTo")}: ${scopeDetail(current)} — ${t("presetHint")}`
							})
						]
					}),
					state.mounted ? sectionOf("preinject", t("preinjectTitle"), t("preinjectHint"), [scopeBadge(state.presets?.[current] !== void 0)], /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PreinjectPanel, {
						t,
						scope: current,
						bucket: state.presets?.[current],
						effective: state.effective?.[current],
						files: state.files?.[current],
						onSaved: load
					}, `preinject:${current}`)) : null,
					datas !== void 0 && datas.mounted ? sectionOf("datas", t("datasTitle"), t("datasHint"), [datas.presets[current]?.enabled ?? datas.effective[current]?.enabled ?? false ? {
						text: t("on"),
						tone: "success"
					} : {
						text: t("off"),
						tone: "default"
					}, scopeBadge(datas.presets[current] !== void 0)], /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DatasPanel, {
						t,
						scope: current,
						bucket: datas.presets[current],
						effective: datas.effective[current],
						defaults: datas.defaults ?? DEFAULT_DATAS,
						onSaved: load
					}, `datas:${current}`)) : null,
					memory !== void 0 && memory.mounted ? sectionOf("memory", t("memoryTitle"), t("memoryHint"), [memory.presets[current]?.enabled ?? memory.effective[current]?.enabled ?? false ? {
						text: t("on"),
						tone: "success"
					} : {
						text: t("off"),
						tone: "default"
					}, scopeBadge(memory.presets[current] !== void 0)], /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MemoryPanel, {
						t,
						scope: current,
						bucket: memory.presets[current],
						effective: memory.effective[current],
						defaults: memory.defaults ?? DEFAULT_MEMORY,
						dream: memory.dream ?? EMPTY_DREAM,
						onSaved: load
					}, `memory:${current}`)) : null
				]
			});
		}
		/** 注册设置页。 */
		function apply(ctx) {
			const slots = ctx.slots;
			const locale = ctx.locale;
			try {
				ctx.effect(() => locale.register(NS, {
					zh,
					en
				}), "roroko-tool: 文案");
				slots.inject("settings.section", () => slots.register({
					name: "settings.section",
					id: "roroko-tool",
					order: 50,
					label: () => "洛洛可",
					locale: NS
				}, RorokoSettingsPage));
			} catch (error) {
				console.error("[roroko-tool] 设置页注册失败：", error);
			}
		}
		//#endregion
		exports.NS = NS;
		exports.RorokoIcon = RorokoIcon;
		exports.RorokoSettingsPage = RorokoSettingsPage;
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
