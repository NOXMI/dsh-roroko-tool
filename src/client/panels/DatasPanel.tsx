/**
 * 素材库（datas）面板：总开关、数据库路径与状态短条自动注入节奏。
 */
import { useState } from 'react'
import type { AutoinjectSettings, DatasBucket, DatasEffective } from '../api.js'
import {
  ActionBar,
  SettingGroup,
  ToggleSwitch,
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
  const numInput = (key: 'every' | 'minGap', label: string, min: number): React.ReactElement => (
    <label className="rt-field">
      <span className="rt-field-label">{label}</span>
      <input
        type="number"
        min={min}
        max={200}
        value={value[key]}
        disabled={busy}
        className="rt-input"
        onChange={event => {
          const next = Number(event.target.value)
          onChange({ ...value, [key]: Number.isFinite(next) ? Math.trunc(next) : value[key] })
        }}
      />
    </label>
  )
  return (
    <>
      <div className="rt-inline-toggles">
        <ToggleSwitch
          checked={value.rounds}
          disabled={busy}
          label={t('aiRounds')}
          onChange={() => { onChange({ ...value, rounds: !value.rounds }) }}
        />
        <ToggleSwitch
          checked={value.afterTool}
          disabled={busy}
          label={t('aiAfterTool')}
          onChange={() => { onChange({ ...value, afterTool: !value.afterTool }) }}
        />
      </div>
      <div className="rt-grid-2">
        {numInput('every', t('aiEvery'), 1)}
        {numInput('minGap', t('aiMinGap'), 0)}
      </div>
    </>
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

  const inheritedAuto = `${follow.autoinject.rounds ? t('on') : t('off')} · ${t('aiEvery')} ${follow.autoinject.every} · ${t('aiMinGap')} ${follow.autoinject.minGap}`

  return (
    <>
      <div className="rt-master-row">
        <div className="rt-master-text">
          <div className="rt-master-title">{t('datasEnabled')}</div>
          <div className="rt-master-hint">{t('datasEnabledHint')}</div>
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
        title={t('coverAutoinject')}
        customized={coverAuto}
        disabled={saving || !enabled}
        dimmed={!enabled}
        inheritedLabel={t('inheritedPrefix')}
        inheritedText={inheritedAuto}
        onToggleCustomize={() => { setCoverAuto(value => !value); markDirty() }}
      >
        <AutoinjectEditor
          value={auto}
          busy={saving || !enabled}
          t={t}
          onChange={next => { setAuto(next); markDirty() }}
        />
      </SettingGroup>

      <ActionBar
        t={t}
        saving={saving}
        saved={saved}
        saveError={saveError}
        onSave={save}
        onReset={() => { run({ preset: scope, section: 'datas', reset: true }) }}
      />
    </>
  )
}
