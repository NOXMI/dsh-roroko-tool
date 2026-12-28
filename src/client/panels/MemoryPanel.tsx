/**
 * 记忆（memory）面板：总开关、库路径、owner 桶、dream 定时反思与手动触发。
 */
import { useState } from 'react'
import { runDream, type DreamBody, type DreamConfig, type MemoryBucket, type MemoryEffective } from '../api.js'
import {
  ActionBar,
  PanelShell,
  buttonStyle,
  coverLabelStyle,
  hintStyle,
  inputStyle,
  useSaveAction,
  type Translate,
} from '../shared.js'

export function MemoryPanel(props: {
  t: Translate
  scope: string
  bucket: MemoryBucket | undefined
  effective: MemoryEffective | undefined
  defaults: MemoryEffective
  dream: DreamBody
  onSaved: () => Promise<void>
}): React.ReactElement {
  const { t, scope, bucket, effective, defaults, dream, onSaved } = props
  const follow = effective ?? defaults
  const [enabled, setEnabled] = useState<boolean>(() => follow.enabled)
  const [coverPath, setCoverPath] = useState(() => bucket?.dbPath !== undefined)
  const [coverOwner, setCoverOwner] = useState(() => bucket?.owner !== undefined)
  const [coverDream, setCoverDream] = useState(() => bucket?.dream !== undefined)
  const [dbPath, setDbPath] = useState<string>(() => bucket?.dbPath ?? follow.dbPath)
  const [owner, setOwner] = useState<string>(() => bucket?.owner ?? follow.owner)
  const [cfg, setCfg] = useState<DreamConfig>(() => ({ ...follow.dream }))
  const [dreamBusy, setDreamBusy] = useState(false)
  const [dreamNote, setDreamNote] = useState<string | null>(null)
  const { saving, saved, saveError, markDirty, run } = useSaveAction(t, onSaved)

  const save = (): void => {
    run({
      preset: scope,
      section: 'memory',
      enabled,
      dbPath: coverPath ? dbPath.trim() : null,
      owner: coverOwner ? owner.trim() : null,
      dream: coverDream ? cfg : null,
    })
  }

  const reflectNow = (): void => {
    setDreamBusy(true)
    setDreamNote(null)
    void runDream()
      .then(ack => {
        if (!ack.ok) throw new Error(ack.reason ?? 'dream 失败')
        setDreamNote(ack.result?.note ?? null)
        return onSaved()
      })
      .catch((cause: unknown) => { setDreamNote(cause instanceof Error ? cause.message : String(cause)) })
      .finally(() => { setDreamBusy(false) })
  }

  const hours = (): number => Math.round((cfg.intervalMs / 3600000) * 10) / 10
  const text = (
    key: 'provider' | 'model' | 'preset' | 'cwd',
    placeholder: string,
  ): React.ReactElement => (
    <input
      type="text"
      value={cfg[key]}
      disabled={saving || !enabled}
      placeholder={placeholder}
      style={{ ...inputStyle, maxWidth: 220, flex: '1 1 160px' }}
      onChange={event => { setCfg({ ...cfg, [key]: event.target.value }); markDirty() }}
    />
  )

  return (
    <PanelShell>
      <label style={{ ...coverLabelStyle, fontWeight: 600 }}>
        <input
          type="checkbox"
          checked={enabled}
          disabled={saving}
          onChange={() => { setEnabled(value => !value); markDirty() }}
        />
        {t('memoryEnabled')}
      </label>
      <div style={{ ...hintStyle, marginBottom: 6 }}>{t('memoryEnabledHint')}</div>

      <label style={{ ...coverLabelStyle, opacity: enabled ? 1 : 0.5 }}>
        <input
          type="checkbox"
          checked={coverPath}
          disabled={saving || !enabled}
          onChange={() => { setCoverPath(value => !value); markDirty() }}
        />
        {t('coverDbPath')}
      </label>
      {coverPath
        ? (
          <div>
            <input
              type="text"
              value={dbPath}
              disabled={saving || !enabled}
              placeholder={t('dbPathHint')}
              style={inputStyle}
              onChange={event => { setDbPath(event.target.value); markDirty() }}
            />
          </div>
        )
        : <div style={hintStyle}>{t('inheritedPrefix')}: {follow.dbPath}</div>}

      <label style={{ ...coverLabelStyle, opacity: enabled ? 1 : 0.5 }}>
        <input
          type="checkbox"
          checked={coverOwner}
          disabled={saving || !enabled}
          onChange={() => { setCoverOwner(value => !value); markDirty() }}
        />
        {t('coverOwner')}
      </label>
      {coverOwner
        ? (
          <div>
            <input
              type="text"
              value={owner}
              disabled={saving || !enabled}
              placeholder={t('ownerHint')}
              style={{ ...inputStyle, width: 180 }}
              onChange={event => { setOwner(event.target.value); markDirty() }}
            />
          </div>
        )
        : <div style={hintStyle}>{t('inheritedPrefix')}: {follow.owner}</div>}

      <label style={{ ...coverLabelStyle, opacity: enabled ? 1 : 0.5 }}>
        <input
          type="checkbox"
          checked={coverDream}
          disabled={saving || !enabled}
          onChange={() => { setCoverDream(value => !value); markDirty() }}
        />
        {t('coverDream')}
      </label>
      {coverDream
        ? (
          <div>
            <div style={coverLabelStyle}>
              <label>
                <input
                  type="checkbox"
                  checked={cfg.enabled}
                  disabled={saving || !enabled}
                  onChange={() => { setCfg({ ...cfg, enabled: !cfg.enabled }); markDirty() }}
                />
                {t('dreamEnabled')}
              </label>
            </div>
            <div style={coverLabelStyle}>
              <span>{t('dreamInterval')}</span>
              <input
                type="number"
                min={0.1}
                max={24}
                step={0.5}
                value={hours()}
                disabled={saving || !enabled}
                style={{ ...inputStyle, width: 90 }}
                onChange={event => {
                  const next = Number(event.target.value)
                  setCfg({
                    ...cfg,
                    intervalMs: Number.isFinite(next) ? Math.round(next * 3600000) : cfg.intervalMs,
                  })
                  markDirty()
                }}
              />
              <span>{t('dreamBatch')}</span>
              <input
                type="number"
                min={1}
                max={50}
                value={cfg.batch}
                disabled={saving || !enabled}
                style={{ ...inputStyle, width: 90 }}
                onChange={event => {
                  const next = Number(event.target.value)
                  setCfg({ ...cfg, batch: Number.isFinite(next) ? Math.trunc(next) : cfg.batch })
                  markDirty()
                }}
              />
            </div>
            <div style={coverLabelStyle}>
              <span>{t('dreamProvider')}</span>{text('provider', 'deepseek')}
              <span>{t('dreamModel')}</span>{text('model', 'deepseek-chat')}
            </div>
            <div style={coverLabelStyle}>
              <span>{t('dreamPreset')}</span>{text('preset', 'roroko')}
              <span>{t('dreamCwd')}</span>{text('cwd', '/root/roroko-workplace')}
            </div>
          </div>
        )
        : (
          <div style={hintStyle}>
            {t('inheritedPrefix')}: {follow.dream.enabled ? t('on') : t('off')}
            {' · '}{t('dreamInterval')}{Math.round((follow.dream.intervalMs / 3600000) * 10) / 10}
            {' · '}{t('dreamBatch')}{follow.dream.batch}
            {follow.dream.provider.length > 0 ? ` · ${follow.dream.provider}/${follow.dream.model}` : ''}
          </div>
        )}

      <ActionBar
        t={t}
        saving={saving}
        saved={saved}
        saveError={saveError}
        onSave={save}
        onReset={() => { run({ preset: scope, section: 'memory', reset: true }) }}
      />

      <div style={{ alignItems: 'center', display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
        <button type="button" disabled={saving || dreamBusy} style={buttonStyle} onClick={reflectNow}>
          {dreamBusy ? t('dreamRunning') : t('dreamNow')}
        </button>
        <span style={hintStyle}>
          {dream.started ? null : `${t('dreamIdle')} · `}
          {dream.last?.at !== undefined ? `${t('dreamLast')}: ${dream.last.at}` : ''}
          {dream.last?.note !== undefined ? ` · ${dream.last.note}` : ''}
          {dreamNote !== null ? ` · ${dreamNote}` : ''}
        </span>
      </div>
    </PanelShell>
  )
}
