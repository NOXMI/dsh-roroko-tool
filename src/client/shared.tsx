/**
 * 设置页公共图标、交互组件与通用异步保存状态机。
 */
import { useState } from 'react'
import { saveConfig, type FileInfo } from './api.js'
import type { LocaleKey } from './locales.js'

/** 文案签名（由 locale 服务注入）。 */
export type Translate = (key: LocaleKey) => string

/** 左栏一级图标。 */
export function RorokoIcon({ size = 18, active = false }: { size?: number; active?: boolean }): React.ReactElement {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ opacity: active ? 1 : 0.78 }}>
      <path d="M4 17.5V9.2L12 4l8 5.2v8.3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8.3 20v-6.2h7.4V20" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** 子模块图标（preinject / datas / memory）。 */
export function ModuleIcon({ kind }: { kind: 'preinject' | 'datas' | 'memory' }): React.ReactElement {
  if (kind === 'preinject') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3L3 7.5 12 12l9-4.5L12 3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M3 12l9 4.5 9-4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3 16.5L12 21l9-4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  if (kind === 'datas') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <ellipse cx="12" cy="6" rx="7.5" ry="3" stroke="currentColor" strokeWidth="1.7" />
        <path d="M4.5 6v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" stroke="currentColor" strokeWidth="1.7" />
        <path d="M4.5 12v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    )
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3l1.8 4.9L19 9.7l-4.2 3.1 1.4 5.2L12 15l-4.2 3 1.4-5.2L5 9.7l5.2-1.8L12 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  )
}

/** 三个模块面板共用的异步保存/重置状态机。 */
export function useSaveAction(
  t: Translate,
  onSaved: () => Promise<void>,
): {
  saving: boolean
  saved: boolean
  saveError: string | null
  markDirty: () => void
  run: (patch: Record<string, unknown>) => void
} {
  const [saved, setSaved] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)

  const run = (patch: Record<string, unknown>): void => {
    setSaved(false)
    setSaveError(null)
    setSaving(true)
    void saveConfig(patch)
      .then(async ack => {
        if (!ack.ok) throw new Error(ack.reason ?? t('saveFailed'))
        setSaved(true)
        await onSaved()
      })
      .catch((cause: unknown) => {
        setSaveError(cause instanceof Error ? cause.message : String(cause))
      })
      .finally(() => { setSaving(false) })
  }

  return {
    saving,
    saved,
    saveError,
    markDirty: () => { setSaved(false) },
    run,
  }
}

/** 现代拨动开关。 */
export function ToggleSwitch(props: {
  checked: boolean
  disabled?: boolean
  label?: string
  onChange: () => void
}): React.ReactElement {
  const { checked, disabled = false, label, onChange } = props
  return (
    <label className={`rt-switch${disabled ? ' is-disabled' : ''}`}>
      <input type="checkbox" checked={checked} disabled={disabled} onChange={onChange} />
      <span className="rt-switch-track" aria-hidden="true" />
      {label !== undefined ? <span className="rt-switch-label">{label}</span> : null}
    </label>
  )
}

/** 徽标项定义。 */
export interface SectionBadge {
  text: string
  tone?: 'default' | 'accent' | 'success' | 'danger'
}

/** 可折叠模块卡片。 */
export function Section(props: {
  icon: 'preinject' | 'datas' | 'memory'
  title: string
  hint: string
  badges: SectionBadge[]
  open: boolean
  onToggle: () => void
  children: React.ReactNode
}): React.ReactElement {
  return (
    <section className="rt-card">
      <button type="button" className="rt-card-head" onClick={props.onToggle} aria-expanded={props.open}>
        <span className="rt-card-icon">
          <ModuleIcon kind={props.icon} />
        </span>
        <span className="rt-card-meta">
          <span className="rt-card-title-row">
            <span className="rt-card-title">{props.title}</span>
          </span>
          <span className="rt-card-desc">{props.hint}</span>
        </span>
        <span className="rt-card-right">
          {props.badges.map(item => (
            <span
              key={item.text}
              className={`rt-badge${item.tone !== undefined && item.tone !== 'default' ? ` is-${item.tone}` : ''}`}
            >
              {item.text}
            </span>
          ))}
          <span className={`rt-chevron${props.open ? ' is-open' : ''}`} aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </span>
      </button>
      {props.open ? <div className="rt-card-body">{props.children}</div> : null}
    </section>
  )
}

/** 参数分组外壳：带标题、说明与右上角“自定义”开关。 */
export function SettingGroup(props: {
  title: string
  hint?: string
  customized: boolean
  disabled?: boolean
  dimmed?: boolean
  inheritedText: string
  inheritedLabel: string
  onToggleCustomize: () => void
  children: React.ReactNode
}): React.ReactElement {
  const {
    title,
    hint,
    customized,
    disabled = false,
    dimmed = false,
    inheritedText,
    inheritedLabel,
    onToggleCustomize,
    children,
  } = props
  return (
    <div className={`rt-group${dimmed ? ' is-dimmed' : ''}`}>
      <div className="rt-group-head">
        <div>
          <div className="rt-group-title">{title}</div>
          {hint !== undefined ? <div className="rt-group-hint">{hint}</div> : null}
        </div>
        <ToggleSwitch checked={customized} disabled={disabled} onChange={onToggleCustomize} />
      </div>
      {customized
        ? children
        : (
          <div className="rt-inherited">
            <span className="rt-inherited-tag">{inheritedLabel}:</span>
            <span>{inheritedText}</span>
          </div>
        )}
    </div>
  )
}

/** 底部保存 / 恢复默认操作栏。 */
export function ActionBar(props: {
  t: Translate
  saving: boolean
  saved: boolean
  saveError: string | null
  onSave: () => void
  onReset: () => void
}): React.ReactElement {
  const { t, saving, saved, saveError, onSave, onReset } = props
  return (
    <div className="rt-footer">
      <button type="button" disabled={saving} className="rt-btn rt-btn-primary" onClick={onSave}>
        {saving ? t('saving') : t('save')}
      </button>
      <button type="button" disabled={saving} className="rt-btn" onClick={onReset}>
        {t('resetScope')}
      </button>
      {saved ? <span className="rt-status-ok">✓ {t('saved')}</span> : null}
      {saveError !== null ? <span className="rt-status-err">✗ {t('saveFailed')}: {saveError}</span> : null}
    </div>
  )
}

/** 文件清单编辑器：若干行文本框 + 增删。 */
export function FileListEditor(props: {
  files: string[]
  busy: boolean
  placeholder: string
  addLabel: string
  deleteLabel: string
  onChange: (next: string[]) => void
}): React.ReactElement {
  const { files, busy, placeholder, addLabel, deleteLabel, onChange } = props
  return (
    <div className="rt-file-list">
      {files.map((file, index) => (
        <div key={`file-${String(index)}`} className="rt-file-row">
          <input
            type="text"
            value={file}
            disabled={busy}
            placeholder={placeholder}
            className="rt-input rt-input-mono"
            onChange={event => {
              const next = files.slice()
              next[index] = event.target.value
              onChange(next)
            }}
          />
          <button
            type="button"
            disabled={busy}
            title={deleteLabel}
            aria-label={deleteLabel}
            className="rt-btn rt-btn-icon"
            onClick={() => { onChange(files.filter((_, i) => i !== index)) }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      ))}
      <div>
        <button type="button" disabled={busy} className="rt-btn rt-btn-sm" onClick={() => { onChange([...files, '']) }}>
          {addLabel}
        </button>
      </div>
    </div>
  )
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  return `${(bytes / 1024).toFixed(1)} KB`
}

/** 清单读盘状态胶囊：就绪（含大小）/ 缺失。 */
export function FileStatus(props: { infos: FileInfo[] | undefined; t: Translate }): React.ReactElement | null {
  const { infos, t } = props
  if (infos === undefined || infos.length === 0) return null
  return (
    <div className="rt-file-pills">
      {infos.map(info => (
        <span
          key={info.path}
          title={info.path}
          className={`rt-badge ${info.exists ? 'is-success' : 'is-danger'}`}
        >
          {info.exists ? '✓' : '✗'} {info.name}
          {info.exists ? ` · ${formatBytes(info.bytes)}` : ` (${t('missing')})`}
        </span>
      ))}
    </div>
  )
}
