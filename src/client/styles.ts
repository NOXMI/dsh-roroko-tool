/**
 * 洛洛可设置页局部样式（随组件挂载/卸载自动注入与清理，全部使用 `.rt-` 命名空间隔离）。
 * 优先消费 DSH 0.4.0 原生 `--dsw-alias-*` 主题令牌，自动适配浅色与深色模式。
 */
export const ROROKO_CSS = `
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
`
