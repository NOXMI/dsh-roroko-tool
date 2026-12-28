/**
 * 设置页公共样式、通用保存状态机与基础 UI 元件。
 */
import { useState } from 'react'
import { saveConfig, type FileInfo } from './api.js'
import type { LocaleKey } from './locales.js'

/** 文案签名（由 locale 服务注入）。 */
export type Translate = (key: LocaleKey) => string

/** 左栏一级图标。 */
export function RorokoIcon({ size = 18, active = false }: { size?: number; active?: boolean }): React.ReactElement {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ opacity: active ? 1 : 0.72 }}>
      <path d="M4 17.5V9.2L12 4l8 5.2v8.3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8.3 20v-6.2h7.4V20" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export const buttonStyle: React.CSSProperties = {
  background: 'none',
  border: '1px solid var(--dsw-text-secondary, #888)',
  borderRadius: 4,
  color: 'var(--dsw-text-secondary, #888)',
  cursor: 'pointer',
  fontSize: '0.85em',
  lineHeight: 1.2,
  padding: '2px 8px',
}

export const inputStyle: React.CSSProperties = {
  background: 'var(--dsw-surface-secondary, rgba(128,128,128,.08))',
  border: '1px solid var(--dsw-text-secondary, #666)',
  borderRadius: 4,
  boxSizing: 'border-box',
  color: 'var(--dsw-text-primary, #eee)',
  fontFamily: 'inherit',
  fontSize: '0.9em',
  padding: '4px 8px',
  width: '100%',
}

export const hintStyle: React.CSSProperties = {
  color: 'var(--dsw-text-secondary, #888)',
  fontSize: '0.8em',
  marginTop: 2,
}

export const groupLabelStyle: React.CSSProperties = {
  color: 'var(--dsw-text-secondary, #888)',
  display: 'block',
  fontSize: '0.85em',
  marginBottom: 4,
  marginTop: 8,
}

export const cardStyle: React.CSSProperties = {
  border: '1px solid var(--dsw-text-secondary, #444)',
  borderRadius: 6,
  margin: '8px 0',
  padding: '8px 10px',
}

export const cardHeadStyle: React.CSSProperties = {
  alignItems: 'center',
  background: 'none',
  border: 'none',
  color: 'inherit',
  cursor: 'pointer',
  display: 'flex',
  fontFamily: 'inherit',
  fontSize: '0.95em',
  gap: 8,
  padding: 0,
  textAlign: 'left',
  width: '100%',
}

export const badgeStyle: React.CSSProperties = {
  border: '1px solid var(--dsw-text-secondary, #666)',
  borderRadius: 4,
  color: 'var(--dsw-text-secondary, #888)',
  fontSize: '0.78em',
  padding: '1px 6px',
}

export const chipsRowStyle: React.CSSProperties = {
  display: 'flex',
  gap: 6,
  margin: '2px 0 10px',
  overflowX: 'auto',
  paddingBottom: 2,
  scrollbarWidth: 'none',
}

export const chipStyle: React.CSSProperties = {
  ...buttonStyle,
  alignItems: 'center',
  display: 'inline-flex',
  flex: '0 0 auto',
  gap: 5,
  fontSize: '0.85em',
  padding: '3px 9px',
  whiteSpace: 'nowrap',
}

export const chipActiveStyle: React.CSSProperties = {
  ...chipStyle,
  background: 'var(--dsw-surface-secondary, rgba(128,128,128,.16))',
  borderColor: 'var(--dsw-text-primary, #ddd)',
  color: 'var(--dsw-text-primary, #eee)',
  fontWeight: 600,
}

export const coverLabelStyle: React.CSSProperties = {
  alignItems: 'center',
  cursor: 'pointer',
  display: 'flex',
  fontSize: '0.88em',
  gap: 6,
  marginTop: 8,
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

/** 参数面板共用外壳。 */
export function PanelShell(props: { children: React.ReactNode }): React.ReactElement {
  return (
    <div style={{
      background: 'var(--dsw-surface-secondary, rgba(128,128,128,.06))',
      borderRadius: 6,
      margin: '8px 0 4px',
      padding: '10px 12px',
    }}>
      {props.children}
    </div>
  )
}

/** 底部保存 / 重置按钮条 + 状态反馈。 */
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
    <div style={{ alignItems: 'center', display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
      <button type="button" disabled={saving} style={buttonStyle} onClick={onSave}>
        {saving ? t('saving') : t('save')}
      </button>
      <button type="button" disabled={saving} style={buttonStyle} onClick={onReset}>
        {t('resetScope')}
      </button>
      {saved
        ? <span style={{ color: 'var(--dsw-text-success, #46a758)', fontSize: '0.8em' }}>{t('saved')}</span>
        : null}
      {saveError === null
        ? null
        : <span style={{ color: 'var(--dsw-text-danger, #e5484d)', fontSize: '0.8em' }}>{t('saveFailed')}: {saveError}</span>}
    </div>
  )
}

/** 可折叠模块分节外壳。 */
export function Section(props: {
  title: string
  hint: string
  badges: string[]
  open: boolean
  onToggle: () => void
  collapseLabel: string
  expandLabel: string
  children: React.ReactNode
}): React.ReactElement {
  return (
    <div style={cardStyle}>
      <button type="button" style={cardHeadStyle} onClick={props.onToggle}>
        <span style={{ fontWeight: 600 }}>{props.open ? '▾' : '▸'} {props.title}</span>
        {props.badges.map(item => <span key={item} style={badgeStyle}>{item}</span>)}
        <span style={{ ...hintStyle, marginLeft: 'auto', marginTop: 0 }}>
          {props.open ? props.collapseLabel : props.expandLabel}
        </span>
      </button>
      <div style={hintStyle}>{props.hint}</div>
      {props.open ? <div style={{ marginTop: 8 }}>{props.children}</div> : null}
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
    <div>
      {files.map((file, index) => (
        <div key={`file-${String(index)}`} style={{ display: 'flex', gap: 6, marginBottom: 4, alignItems: 'center' }}>
          <input
            type="text"
            value={file}
            disabled={busy}
            placeholder={placeholder}
            style={inputStyle}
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
            style={{ ...buttonStyle, flexShrink: 0 }}
            onClick={() => { onChange(files.filter((_, i) => i !== index)) }}
          >✕</button>
        </div>
      ))}
      <div style={{ marginTop: 4 }}>
        <button type="button" disabled={busy} style={buttonStyle} onClick={() => { onChange([...files, '']) }}>
          {addLabel}
        </button>
      </div>
    </div>
  )
}

/** 清单读盘状态：就绪 / 缺失。 */
export function FileStatus(props: { infos: FileInfo[] | undefined; t: Translate }): React.ReactElement | null {
  const { infos, t } = props
  if (infos === undefined || infos.length === 0) return null
  return (
    <div style={{ ...hintStyle, marginTop: 6 }}>
      {infos.map((info, index) => (
        <span key={info.path}>
          {index > 0 ? ' · ' : ''}
          <span style={{
            color: info.exists
              ? 'var(--dsw-text-success, #46a758)'
              : 'var(--dsw-text-danger, #e5484d)',
          }}>
            {info.name} {info.exists ? `✓ ${t('present')}` : `✗ ${t('missing')}`}
          </span>
        </span>
      ))}
    </div>
  )
}
