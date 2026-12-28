/**
 * 素材库（datas）面板：总开关、库路径与 state 短条自动注入节奏。
 */
import { useState } from 'react'
import type { AutoinjectSettings, DatasBucket, DatasEffective } from '../api.js'
import {
  ActionBar,
  PanelShell,
  coverLabelStyle,
  hintStyle,
  inputStyle,
  useSaveAction,
  type Translate,
} from '../shared.js'

function AutoinjectEditor(props: {
  value: AutoinjectSettings
  busy: boolean
  t: Translate
  onChange: (next: AutoinjectSettings) => void
}): React.ReactElement {
  const { value, busy, t, onChange } = props
  const num = (key: 'every' | 'minGap'): React.ReactElement => (
    <input
      type="number"
      min={key === 'every' ? 1 : 0}
      max={200}
      value={value[key]}
      disabled={busy}
      style={{ ...inputStyle, width: 90 }}
      onChange={event => {
        const next = Number(event.target.value)
        onChange({ ...value, [key]: Number.isFinite(next) ? Math.trunc(next) : value[key] })
      }}
    />
  )
  return (
    <div>
      <label style={coverLabelStyle}>
        <input
          type="checkbox"
          checked={value.rounds}
          disabled={busy}
          onChange={() => { onChange({ ...value, rounds: !value.rounds }) }}
        />
        {t('aiRounds')}
      </label>
      <label style={coverLabelStyle}>
        <input
          type="checkbox"
          checked={value.afterTool}
          disabled={busy}
          onChange={() => { onChange({ ...value, afterTool: !value.afterTool }) }}
        />
        {t('aiAfterTool')}
      </label>
      <div style={{ ...coverLabelStyle, cursor: 'default' }}>
        <span>{t('aiEvery')}</span>
        {num('every')}
        <span>{t('aiMinGap')}</span>
        {num('minGap')}
      </div>
    </div>
  )
}

export function DatasPanel(props: {
  t: Translate
  scope: string
  bucket: DatasBucket | undefined
  effective: DatasEffective | undefined
  defaults: DatasEffective
  onSaved: () => Promise<void>
}): React.ReactElement {
  const { t, scope, bucket, effective, defaults, onSaved } = props
  const follow = effective ?? defaults
  const [enabled, setEnabled] = useState<boolean>(() => follow.enabled)
  const [coverPath, setCoverPath] = useState(() => bucket?.dbPath !== undefined)
  const [coverAuto, setCoverAuto] = useState(() => bucket?.autoinject !== undefined)
  const [dbPath, setDbPath] = useState<string>(() => bucket?.dbPath ?? follow.dbPath)
  const [auto, setAuto] = useState<AutoinjectSettings>(() => ({ ...follow.autoinject }))
  const { saving, saved, saveError, markDirty, run } = useSaveAction(t, onSaved)

  const save = (): void => {
    run({
      preset: scope,
      section: 'datas',
      enabled,
      dbPath: coverPath ? dbPath.trim() : null,
      autoinject: coverAuto ? auto : null,
    })
  }

  return (
    <PanelShell>
      <label style={{ ...coverLabelStyle, fontWeight: 600 }}>
        <input
          type="checkbox"
          checked={enabled}
          disabled={saving}
          onChange={() => { setEnabled(value => !value); markDirty() }}
        />
        {t('datasEnabled')}
      </label>
      <div style={{ ...hintStyle, marginBottom: 6 }}>{t('datasEnabledHint')}</div>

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
          checked={coverAuto}
          disabled={saving || !enabled}
          onChange={() => { setCoverAuto(value => !value); markDirty() }}
        />
        {t('coverAutoinject')}
      </label>
      {coverAuto
        ? (
          <AutoinjectEditor
            value={auto}
            busy={saving || !enabled}
            t={t}
            onChange={next => { setAuto(next); markDirty() }}
          />
        )
        : (
          <div style={hintStyle}>
            {t('inheritedPrefix')}: {follow.autoinject.rounds ? t('on') : t('off')}
            {' · '}{t('aiEvery')}{follow.autoinject.every}
            {' · '}{t('aiMinGap')}{follow.autoinject.minGap}
          </div>
        )}

      <ActionBar
        t={t}
        saving={saving}
        saved={saved}
        saveError={saveError}
        onSave={save}
        onReset={() => { run({ preset: scope, section: 'datas', reset: true }) }}
      />
    </PanelShell>
  )
}
