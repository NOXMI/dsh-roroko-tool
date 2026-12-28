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
		//#region src/client/shared.tsx
		/**
		* 设置页公共样式、通用保存状态机与基础 UI 元件。
		*/
		/** 左栏一级图标。 */
		function RorokoIcon({ size = 18, active = false }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				width: size,
				height: size,
				viewBox: "0 0 24 24",
				fill: "none",
				"aria-hidden": "true",
				style: { opacity: active ? 1 : .72 },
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
		const buttonStyle = {
			background: "none",
			border: "1px solid var(--dsw-text-secondary, #888)",
			borderRadius: 4,
			color: "var(--dsw-text-secondary, #888)",
			cursor: "pointer",
			fontSize: "0.85em",
			lineHeight: 1.2,
			padding: "2px 8px"
		};
		const inputStyle = {
			background: "var(--dsw-surface-secondary, rgba(128,128,128,.08))",
			border: "1px solid var(--dsw-text-secondary, #666)",
			borderRadius: 4,
			boxSizing: "border-box",
			color: "var(--dsw-text-primary, #eee)",
			fontFamily: "inherit",
			fontSize: "0.9em",
			padding: "4px 8px",
			width: "100%"
		};
		const hintStyle = {
			color: "var(--dsw-text-secondary, #888)",
			fontSize: "0.8em",
			marginTop: 2
		};
		const groupLabelStyle = {
			color: "var(--dsw-text-secondary, #888)",
			display: "block",
			fontSize: "0.85em",
			marginBottom: 4,
			marginTop: 8
		};
		const cardStyle = {
			border: "1px solid var(--dsw-text-secondary, #444)",
			borderRadius: 6,
			margin: "8px 0",
			padding: "8px 10px"
		};
		const cardHeadStyle = {
			alignItems: "center",
			background: "none",
			border: "none",
			color: "inherit",
			cursor: "pointer",
			display: "flex",
			fontFamily: "inherit",
			fontSize: "0.95em",
			gap: 8,
			padding: 0,
			textAlign: "left",
			width: "100%"
		};
		const badgeStyle = {
			border: "1px solid var(--dsw-text-secondary, #666)",
			borderRadius: 4,
			color: "var(--dsw-text-secondary, #888)",
			fontSize: "0.78em",
			padding: "1px 6px"
		};
		const chipsRowStyle = {
			display: "flex",
			flexWrap: "wrap",
			gap: 6,
			margin: "4px 0 10px"
		};
		const chipStyle = {
			...buttonStyle,
			alignItems: "center",
			borderRadius: 6,
			display: "inline-flex",
			flex: "0 0 auto",
			gap: 5,
			fontSize: "0.85em",
			padding: "4px 10px",
			whiteSpace: "nowrap"
		};
		const chipActiveStyle = {
			...chipStyle,
			background: "var(--dsw-surface-secondary, rgba(128,128,128,.18))",
			borderColor: "var(--dsw-text-primary, #ddd)",
			color: "var(--dsw-text-primary, #eee)",
			fontWeight: 600
		};
		const coverLabelStyle = {
			alignItems: "center",
			cursor: "pointer",
			display: "flex",
			flexWrap: "wrap",
			fontSize: "0.88em",
			gap: 6,
			marginTop: 8
		};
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
		/** 参数面板共用外壳。 */
		function PanelShell(props) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				style: {
					background: "var(--dsw-surface-secondary, rgba(128,128,128,.06))",
					borderRadius: 6,
					margin: "8px 0 4px",
					padding: "10px 12px"
				},
				children: props.children
			});
		}
		/** 底部保存 / 重置按钮条 + 状态反馈。 */
		function ActionBar(props) {
			const { t, saving, saved, saveError, onSave, onReset } = props;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: {
					alignItems: "center",
					display: "flex",
					flexWrap: "wrap",
					gap: 8,
					marginTop: 10
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: saving,
						style: buttonStyle,
						onClick: onSave,
						children: saving ? t("saving") : t("save")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: saving,
						style: buttonStyle,
						onClick: onReset,
						children: t("resetScope")
					}),
					saved ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						style: {
							color: "var(--dsw-text-success, #46a758)",
							fontSize: "0.8em"
						},
						children: t("saved")
					}) : null,
					saveError === null ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						style: {
							color: "var(--dsw-text-danger, #e5484d)",
							fontSize: "0.8em"
						},
						children: [
							t("saveFailed"),
							": ",
							saveError
						]
					})
				]
			});
		}
		/** 可折叠模块分节外壳。 */
		function Section(props) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: cardStyle,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						style: cardHeadStyle,
						onClick: props.onToggle,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								style: { fontWeight: 600 },
								children: [
									props.open ? "▾" : "▸",
									" ",
									props.title
								]
							}),
							props.badges.map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								style: badgeStyle,
								children: item
							}, item)),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								style: {
									...hintStyle,
									marginLeft: "auto",
									marginTop: 0
								},
								children: props.open ? props.collapseLabel : props.expandLabel
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						style: hintStyle,
						children: props.hint
					}),
					props.open ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						style: { marginTop: 8 },
						children: props.children
					}) : null
				]
			});
		}
		/** 文件清单编辑器：若干行文本框 + 增删。 */
		function FileListEditor(props) {
			const { files, busy, placeholder, addLabel, deleteLabel, onChange } = props;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [files.map((file, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: {
					display: "flex",
					gap: 6,
					marginBottom: 4,
					alignItems: "center"
				},
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
					type: "text",
					value: file,
					disabled: busy,
					placeholder,
					style: inputStyle,
					onChange: (event) => {
						const next = files.slice();
						next[index] = event.target.value;
						onChange(next);
					}
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: busy,
					title: deleteLabel,
					style: {
						...buttonStyle,
						flexShrink: 0
					},
					onClick: () => {
						onChange(files.filter((_, i) => i !== index));
					},
					children: "✕"
				})]
			}, `file-${String(index)}`)), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				style: { marginTop: 4 },
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: busy,
					style: buttonStyle,
					onClick: () => {
						onChange([...files, ""]);
					},
					children: addLabel
				})
			})] });
		}
		/** 清单读盘状态：就绪 / 缺失。 */
		function FileStatus(props) {
			const { infos, t } = props;
			if (infos === void 0 || infos.length === 0) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				style: {
					...hintStyle,
					marginTop: 6
				},
				children: infos.map((info, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [index > 0 ? " · " : "", /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					style: { color: info.exists ? "var(--dsw-text-success, #46a758)" : "var(--dsw-text-danger, #e5484d)" },
					children: [
						info.name,
						" ",
						info.exists ? `✓ ${t("present")}` : `✗ ${t("missing")}`
					]
				})] }, info.path))
			});
		}
		//#endregion
		//#region src/client/panels/PreinjectPanel.tsx
		/**
		* 上下文注入（preinject）面板：系统层清单、用户层清单与系统段屏蔽清单。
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
			const followSystem = effective?.systemFiles.join(" / ") ?? "";
			const followUser = effective?.userFiles.join(" / ") ?? "";
			const followSuppress = effective?.suppressSections.join(" / ") ?? "";
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(PanelShell, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
					style: coverLabelStyle,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: coverSystem,
						disabled: saving,
						onChange: () => {
							setCoverSystem((value) => !value);
							markDirty();
						}
					}), t("coverSystem")]
				}),
				coverSystem ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(FileListEditor, {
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
				})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					style: hintStyle,
					children: [
						t("inheritedPrefix"),
						": ",
						followSystem.length > 0 ? followSystem : t("emptyFiles")
					]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
					style: coverLabelStyle,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: coverUser,
						disabled: saving,
						onChange: () => {
							setCoverUser((value) => !value);
							markDirty();
						}
					}), t("coverUser")]
				}),
				coverUser ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(FileListEditor, {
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
				})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					style: hintStyle,
					children: [
						t("inheritedPrefix"),
						": ",
						followUser.length > 0 ? followUser : t("emptyFiles")
					]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
					style: coverLabelStyle,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: coverSuppress,
						disabled: saving,
						onChange: () => {
							setCoverSuppress((value) => !value);
							markDirty();
						}
					}), t("coverSuppress")]
				}),
				coverSuppress ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(FileListEditor, {
					files: suppressSections,
					busy: saving,
					placeholder: t("suppressHint"),
					addLabel: t("addFile"),
					deleteLabel: t("deleteRow"),
					onChange: (next) => {
						setSuppressSections(next);
						markDirty();
					}
				}) }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					style: hintStyle,
					children: [
						t("inheritedPrefix"),
						": ",
						followSuppress.length > 0 ? followSuppress : t("emptyFiles")
					]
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
		* 素材库（datas）面板：总开关、库路径与 state 短条自动注入节奏。
		*/
		function AutoinjectEditor(props) {
			const { value, busy, t, onChange } = props;
			const num = (key) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
				type: "number",
				min: key === "every" ? 1 : 0,
				max: 200,
				value: value[key],
				disabled: busy,
				style: {
					...inputStyle,
					width: 90
				},
				onChange: (event) => {
					const next = Number(event.target.value);
					onChange({
						...value,
						[key]: Number.isFinite(next) ? Math.trunc(next) : value[key]
					});
				}
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
					style: coverLabelStyle,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: value.rounds,
						disabled: busy,
						onChange: () => {
							onChange({
								...value,
								rounds: !value.rounds
							});
						}
					}), t("aiRounds")]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
					style: coverLabelStyle,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: value.afterTool,
						disabled: busy,
						onChange: () => {
							onChange({
								...value,
								afterTool: !value.afterTool
							});
						}
					}), t("aiAfterTool")]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					style: {
						...coverLabelStyle,
						cursor: "default"
					},
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("aiEvery") }),
						num("every"),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("aiMinGap") }),
						num("minGap")
					]
				})
			] });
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
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(PanelShell, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
					style: {
						...coverLabelStyle,
						fontWeight: 600
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: enabled,
						disabled: saving,
						onChange: () => {
							setEnabled((value) => !value);
							markDirty();
						}
					}), t("datasEnabled")]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					style: {
						...hintStyle,
						marginBottom: 6
					},
					children: t("datasEnabledHint")
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
					style: {
						...coverLabelStyle,
						opacity: enabled ? 1 : .5
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: coverPath,
						disabled: saving || !enabled,
						onChange: () => {
							setCoverPath((value) => !value);
							markDirty();
						}
					}), t("coverDbPath")]
				}),
				coverPath ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
					type: "text",
					value: dbPath,
					disabled: saving || !enabled,
					placeholder: t("dbPathHint"),
					style: inputStyle,
					onChange: (event) => {
						setDbPath(event.target.value);
						markDirty();
					}
				}) }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					style: hintStyle,
					children: [
						t("inheritedPrefix"),
						": ",
						follow.dbPath
					]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
					style: {
						...coverLabelStyle,
						opacity: enabled ? 1 : .5
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: coverAuto,
						disabled: saving || !enabled,
						onChange: () => {
							setCoverAuto((value) => !value);
							markDirty();
						}
					}), t("coverAutoinject")]
				}),
				coverAuto ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AutoinjectEditor, {
					value: auto,
					busy: saving || !enabled,
					t,
					onChange: (next) => {
						setAuto(next);
						markDirty();
					}
				}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					style: hintStyle,
					children: [
						t("inheritedPrefix"),
						": ",
						follow.autoinject.rounds ? t("on") : t("off"),
						" · ",
						t("aiEvery"),
						follow.autoinject.every,
						" · ",
						t("aiMinGap"),
						follow.autoinject.minGap
					]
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
		* 记忆（memory）面板：总开关、库路径、owner 桶、dream 定时反思与手动触发。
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
					if (!ack.ok) throw new Error(ack.reason ?? "dream 失败");
					setDreamNote(ack.result?.note ?? null);
					return onSaved();
				}).catch((cause) => {
					setDreamNote(cause instanceof Error ? cause.message : String(cause));
				}).finally(() => {
					setDreamBusy(false);
				});
			};
			const hours = () => Math.round(cfg.intervalMs / 36e5 * 10) / 10;
			const text = (key, placeholder) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
				type: "text",
				value: cfg[key],
				disabled: saving || !enabled,
				placeholder,
				style: {
					...inputStyle,
					maxWidth: 220,
					flex: "1 1 160px"
				},
				onChange: (event) => {
					setCfg({
						...cfg,
						[key]: event.target.value
					});
					markDirty();
				}
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(PanelShell, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
					style: {
						...coverLabelStyle,
						fontWeight: 600
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: enabled,
						disabled: saving,
						onChange: () => {
							setEnabled((value) => !value);
							markDirty();
						}
					}), t("memoryEnabled")]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					style: {
						...hintStyle,
						marginBottom: 6
					},
					children: t("memoryEnabledHint")
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
					style: {
						...coverLabelStyle,
						opacity: enabled ? 1 : .5
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: coverPath,
						disabled: saving || !enabled,
						onChange: () => {
							setCoverPath((value) => !value);
							markDirty();
						}
					}), t("coverDbPath")]
				}),
				coverPath ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
					type: "text",
					value: dbPath,
					disabled: saving || !enabled,
					placeholder: t("dbPathHint"),
					style: inputStyle,
					onChange: (event) => {
						setDbPath(event.target.value);
						markDirty();
					}
				}) }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					style: hintStyle,
					children: [
						t("inheritedPrefix"),
						": ",
						follow.dbPath
					]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
					style: {
						...coverLabelStyle,
						opacity: enabled ? 1 : .5
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: coverOwner,
						disabled: saving || !enabled,
						onChange: () => {
							setCoverOwner((value) => !value);
							markDirty();
						}
					}), t("coverOwner")]
				}),
				coverOwner ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
					type: "text",
					value: owner,
					disabled: saving || !enabled,
					placeholder: t("ownerHint"),
					style: {
						...inputStyle,
						width: 180
					},
					onChange: (event) => {
						setOwner(event.target.value);
						markDirty();
					}
				}) }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					style: hintStyle,
					children: [
						t("inheritedPrefix"),
						": ",
						follow.owner
					]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
					style: {
						...coverLabelStyle,
						opacity: enabled ? 1 : .5
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: coverDream,
						disabled: saving || !enabled,
						onChange: () => {
							setCoverDream((value) => !value);
							markDirty();
						}
					}), t("coverDream")]
				}),
				coverDream ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						style: coverLabelStyle,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: cfg.enabled,
							disabled: saving || !enabled,
							onChange: () => {
								setCfg({
									...cfg,
									enabled: !cfg.enabled
								});
								markDirty();
							}
						}), t("dreamEnabled")] })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						style: coverLabelStyle,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("dreamInterval") }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								type: "number",
								min: .1,
								max: 24,
								step: .5,
								value: hours(),
								disabled: saving || !enabled,
								style: {
									...inputStyle,
									width: 90
								},
								onChange: (event) => {
									const next = Number(event.target.value);
									setCfg({
										...cfg,
										intervalMs: Number.isFinite(next) ? Math.round(next * 36e5) : cfg.intervalMs
									});
									markDirty();
								}
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("dreamBatch") }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								type: "number",
								min: 1,
								max: 50,
								value: cfg.batch,
								disabled: saving || !enabled,
								style: {
									...inputStyle,
									width: 90
								},
								onChange: (event) => {
									const next = Number(event.target.value);
									setCfg({
										...cfg,
										batch: Number.isFinite(next) ? Math.trunc(next) : cfg.batch
									});
									markDirty();
								}
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						style: coverLabelStyle,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("dreamProvider") }),
							text("provider", "deepseek"),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("dreamModel") }),
							text("model", "deepseek-chat")
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						style: coverLabelStyle,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("dreamPreset") }),
							text("preset", "roroko"),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("dreamCwd") }),
							text("cwd", "/root/roroko-workplace")
						]
					})
				] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					style: hintStyle,
					children: [
						t("inheritedPrefix"),
						": ",
						follow.dream.enabled ? t("on") : t("off"),
						" · ",
						t("dreamInterval"),
						Math.round(follow.dream.intervalMs / 36e5 * 10) / 10,
						" · ",
						t("dreamBatch"),
						follow.dream.batch,
						follow.dream.provider.length > 0 ? ` · ${follow.dream.provider}/${follow.dream.model}` : ""
					]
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
					style: {
						alignItems: "center",
						display: "flex",
						flexWrap: "wrap",
						gap: 8,
						marginTop: 10
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: saving || dreamBusy,
						style: buttonStyle,
						onClick: reflectNow,
						children: dreamBusy ? t("dreamRunning") : t("dreamNow")
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						style: hintStyle,
						children: [
							dream.started ? null : `${t("dreamIdle")} · `,
							dream.last?.at !== void 0 ? `${t("dreamLast")}: ${dream.last.at}` : "",
							dream.last?.note !== void 0 ? ` · ${dream.last.note}` : "",
							dreamNote !== null ? ` · ${dreamNote}` : ""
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
		* 顶部 chips 选作用域（公共默认 + 各已挂载本插件的 preset），下方按模块分三节：
		*   - 上下文注入（PreinjectPanel）
		*   - 素材库（DatasPanel）
		*   - 记忆与定时反思（MemoryPanel）
		*
		* 数据走宿主自己的 HTTP 路由（见 api.ts），不碰 Remote/configForms。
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
				style: {
					padding: "6px 0",
					color: "var(--dsw-text-secondary, #888)",
					fontSize: "0.9em"
				},
				children: [
					t("failed"),
					": ",
					error,
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						style: { marginTop: 8 },
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							style: buttonStyle,
							onClick: () => {
								load();
							},
							children: t("refresh")
						})
					})
				]
			});
			if (state === null) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				style: {
					padding: "6px 0",
					color: "var(--dsw-text-secondary, #888)",
					fontSize: "0.9em"
				},
				children: t("loading")
			});
			if (!state.mounted && state.datas?.mounted !== true && state.memory?.mounted !== true) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: { padding: "6px 0" },
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					style: { fontWeight: 600 },
					children: t("notMounted")
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					style: hintStyle,
					children: t("notMountedHint")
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
				if (current === "common") return hasOverride ? t("badgeConfigured") : t("badgeDefault");
				return hasOverride ? t("badgeOverridden") : t("badgeInherit");
			};
			const sectionOf = (key, title, hint, badges, body) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Section, {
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
				collapseLabel: t("collapse"),
				expandLabel: t("expand"),
				children: body
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: { padding: "6px 0" },
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						style: {
							color: "var(--dsw-text-secondary, #888)",
							fontSize: "0.9em",
							marginBottom: 10
						},
						children: [
							t("title"),
							" · ",
							t("subtitle"),
							" — ",
							t("root"),
							": ",
							state.root ?? "—"
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						style: {
							...groupLabelStyle,
							marginBottom: 2
						},
						children: t("scopeLabel")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						style: chipsRowStyle,
						children: scopes.map((scope) => {
							const overridden = hasBucket(scope);
							const statusTip = scope === "common" ? overridden ? t("badgeConfigured") : t("badgeDefault") : overridden ? t("badgeOverridden") : t("badgeInherit");
							return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								title: `${scopeDetail(scope)} · ${statusTip}`,
								style: scope === current ? chipActiveStyle : chipStyle,
								onClick: () => {
									setActiveScope(scope);
								},
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									style: { opacity: overridden ? 1 : .4 },
									children: overridden ? "●" : "○"
								}), scopeLabel(scope)]
							}, `chip:${scope}`);
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						style: {
							...hintStyle,
							marginBottom: 10
						},
						children: current === "common" ? t("commonHint") : `${t("applyTo")}: ${scopeDetail(current)} — ${t("presetHint")}`
					}),
					state.mounted ? sectionOf("preinject", t("preinjectTitle"), t("preinjectHint"), [scopeBadge(state.presets?.[current] !== void 0)], /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PreinjectPanel, {
						t,
						scope: current,
						bucket: state.presets?.[current],
						effective: state.effective?.[current],
						files: state.files?.[current],
						onSaved: load
					}, `preinject:${current}`)) : null,
					datas !== void 0 && datas.mounted ? sectionOf("datas", t("datasTitle"), t("datasHint"), [datas.presets[current]?.enabled ?? datas.effective[current]?.enabled ?? false ? t("on") : t("off"), scopeBadge(datas.presets[current] !== void 0)], /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DatasPanel, {
						t,
						scope: current,
						bucket: datas.presets[current],
						effective: datas.effective[current],
						defaults: datas.defaults ?? DEFAULT_DATAS,
						onSaved: load
					}, `datas:${current}`)) : null,
					memory !== void 0 && memory.mounted ? sectionOf("memory", t("memoryTitle"), t("memoryHint"), [memory.presets[current]?.enabled ?? memory.effective[current]?.enabled ?? false ? t("on") : t("off"), scopeBadge(memory.presets[current] !== void 0)], /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MemoryPanel, {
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
