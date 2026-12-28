/**
 * 记忆系统（memory）面板：总开关、数据库路径、记忆分区（Owner）、Dream 定时反思与手动触发。
 */
import { useState } from 'react'
import { runDream, type DreamBody, type DreamConfig, type MemoryBucket, type MemoryEffective } from '../api.js'
import {
  ActionBar,
  SettingGroup,
  ToggleSwitch,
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
        if (!ack.ok) throw new Error(ack.reason ?? 'Dream 执行失败')
        setDreamNote(ack.result?.note ?? null)
        return onSaved()
      })
      .catch((cause: unknown) => { setDreamNote(cause instanceof Error ? cause.message : String(cause)) })
      .finally(() => { setDreamBusy(false) })
  }

  const hours = Math.round((cfg.intervalMs / 3600000) * 10) / 10
  const textField = (
    key: 'provider' | 'model' | 'preset' | 'cwd',
    label: string,
    placeholder: string,
    mono = false,
  ): React.ReactElement => (
    <label className="rt-field">
      <span className="rt-field-label">{label}</span>
      <input
        type="text"
        value={cfg[key]}
        disabled={saving || !enabled}
        placeholder={placeholder}
        className={`rt-input${mono ? ' rt-input-mono' : ''}`}
        onChange={event => { setCfg({ ...cfg, [key]: event.target.value }); markDirty() }}
      />
    </label>
  )

  const inheritedDream = [
    follow.dream.enabled ? t('on') : t('off'),
    `${t('dreamInterval')} ${Math.round((follow.dream.intervalMs / 3600000) * 10) / 10}`,
    `${t('dreamBatch')} ${follow.dream.batch}`,
    follow.dream.provider.length > 0 ? `${follow.dream.provider}/${follow.dream.model}` : null,
  ].filter(Boolean).join(' · ')

  return (
    <>
      <div className="rt-master-row">
        <div className="rt-master-text">
          <div className="rt-master-title">{t('memoryEnabled')}</div>
          <div className="rt-master-hint">{t('memoryEnabledHint')}</div>
        </div>
        <ToggleSwitch
          checked={enabled}
          disabled={saving}
          onChange={() => { setEnabled(value => !value); markDirty() }}
        />
      </div>

      <SettingGroup
        title={t('coverDbPath')}
        customized={coverPath}
        disabled={saving || !enabled}
        dimmed={!enabled}
        inheritedLabel={t('inheritedPrefix')}
        inheritedText={follow.dbPath}
        onToggleCustomize={() => { setCoverPath(value => !value); markDirty() }}
      >
        <input
          type="text"
          value={dbPath}
          disabled={saving || !enabled}
          placeholder={t('dbPathHint')}
          className="rt-input rt-input-mono"
          onChange={event => { setDbPath(event.target.value); markDirty() }}
        />
      </SettingGroup>

      <SettingGroup
        title={t('coverOwner')}
        customized={coverOwner}
        disabled={saving || !enabled}
        dimmed={!enabled}
        inheritedLabel={t('inheritedPrefix')}
        inheritedText={follow.owner}
        onToggleCustomize={() => { setCoverOwner(value => !value); markDirty() }}
      >
        <input
          type="text"
          value={owner}
          disabled={saving || !enabled}
          placeholder={t('ownerHint')}
          className="rt-input rt-input-mono"
          onChange={event => { setOwner(event.target.value); markDirty() }}
        />
      </SettingGroup>

      <SettingGroup
        title={t('coverDream')}
        customized={coverDream}
        disabled={saving || !enabled}
        dimmed={!enabled}
        inheritedLabel={t('inheritedPrefix')}
        inheritedText={inheritedDream}
        onToggleCustomize={() => { setCoverDream(value => !value); markDirty() }}
      >
        <div className="rt-inline-toggles">
          <ToggleSwitch
            checked={cfg.enabled}
            disabled={saving || !enabled}
            label={t('dreamEnabled')}
            onChange={() => { setCfg({ ...cfg, enabled: !cfg.enabled }); markDirty() }}
          />
        </div>
        <div className="rt-grid-2">
          <label className="rt-field">
            <span className="rt-field-label">{t('dreamInterval')}</span>
            <input
              type="number"
              min={0.1}
              max={24}
              step={0.5}
              value={hours}
              disabled={saving || !enabled}
              className="rt-input"
              onChange={event => {
                const next = Number(event.target.value)
                setCfg({
                  ...cfg,
                  intervalMs: Number.isFinite(next) ? Math.round(next * 3600000) : cfg.intervalMs,
                })
                markDirty()
              }}
            />
          </label>
          <label className="rt-field">
            <span className="rt-field-label">{t('dreamBatch')}</span>
            <input
              type="number"
              min={1}
              max={50}
              value={cfg.batch}
              disabled={saving || !enabled}
              className="rt-input"
              onChange={event => {
                const next = Number(event.target.value)
                setCfg({ ...cfg, batch: Number.isFinite(next) ? Math.trunc(next) : cfg.batch })
                markDirty()
              }}
            />
          </label>
          {textField('provider', t('dreamProvider'), 'deepseek', true)}
          {textField('model', t('dreamModel'), 'deepseek-chat', true)}
          {textField('preset', t('dreamPreset'), 'roroko', true)}
          {textField('cwd', t('dreamCwd'), '/root/roroko-workplace', true)}
        </div>
      </SettingGroup>

      <ActionBar
        t={t}
        saving={saving}
        saved={saved}
        saveError={saveError}
        onSave={save}
        onReset={() => { run({ preset: scope, section: 'memory', reset: true }) }}
      />

      <div className="rt-dream-bar">
        <button
          type="button"
          disabled={saving || dreamBusy}
          className="rt-btn rt-btn-accent rt-btn-sm"
          onClick={reflectNow}
        >
          {dreamBusy ? t('dreamRunning') : t('dreamNow')}
        </button>
        <div className="rt-dream-info">
          <span className={`rt-dot${dream.started ? ' is-success' : ''}`} />
          {!dream.started ? <span>{t('dreamIdle')}</span> : null}
          {dream.last?.at !== undefined ? <span>{t('dreamLast')}: {dream.last.at}</span> : null}
          {dream.last?.note !== undefined ? <span>· {dream.last.note}</span> : null}
          {dreamNote !== null ? <span>· {dreamNote}</span> : null}
        </div>
      </div>
    </>
  )
}
