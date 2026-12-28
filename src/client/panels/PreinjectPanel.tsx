/**
 * 上下文注入（preinject）面板：系统层清单、用户层清单与系统段屏蔽清单。
 */
import { useState } from 'react'
import type { Bucket, FileInfo, InjectConfig } from '../api.js'
import {
  ActionBar,
  FileListEditor,
  FileStatus,
  PanelShell,
  coverLabelStyle,
  hintStyle,
  useSaveAction,
  type Translate,
} from '../shared.js'

/** 清单落盘前清洗：去首尾空白、去空行、去重。 */
function cleanList(list: readonly string[]): string[] {
  return list
    .map(item => item.trim())
    .filter(item => item.length > 0)
    .filter((item, index, self) => self.indexOf(item) === index)
}

export function PreinjectPanel(props: {
  t: Translate
  scope: string
  bucket: Bucket | undefined
  effective: InjectConfig | undefined
  files: { system: FileInfo[]; user: FileInfo[] } | undefined
  onSaved: () => Promise<void>
}): React.ReactElement {
  const { t, scope, bucket, effective, files, onSaved } = props
  const [coverSystem, setCoverSystem] = useState(() => bucket?.systemFiles !== undefined)
  const [coverUser, setCoverUser] = useState(() => bucket?.userFiles !== undefined)
  const [coverSuppress, setCoverSuppress] = useState(() => bucket?.suppressSections !== undefined)
  const [systemFiles, setSystemFiles] = useState<string[]>(() => [...(bucket?.systemFiles ?? effective?.systemFiles ?? [])])
  const [userFiles, setUserFiles] = useState<string[]>(() => [...(bucket?.userFiles ?? effective?.userFiles ?? [])])
  const [suppressSections, setSuppressSections] = useState<string[]>(() => [
    ...(bucket?.suppressSections ?? effective?.suppressSections ?? []),
  ])
  const { saving, saved, saveError, markDirty, run } = useSaveAction(t, onSaved)

  const save = (): void => {
    run({
      preset: scope,
      systemFiles: coverSystem ? cleanList(systemFiles) : null,
      userFiles: coverUser ? cleanList(userFiles) : null,
      suppressSections: coverSuppress ? cleanList(suppressSections) : null,
    })
  }

  const followSystem = effective?.systemFiles.join(' / ') ?? ''
  const followUser = effective?.userFiles.join(' / ') ?? ''
  const followSuppress = effective?.suppressSections.join(' / ') ?? ''

  return (
    <PanelShell>
      <label style={coverLabelStyle}>
        <input
          type="checkbox"
          checked={coverSystem}
          disabled={saving}
          onChange={() => { setCoverSystem(value => !value); markDirty() }}
        />
        {t('coverSystem')}
      </label>
      {coverSystem
        ? (
          <div>
            <FileListEditor
              files={systemFiles}
              busy={saving}
              placeholder={t('filesHint')}
              addLabel={t('addFile')}
              deleteLabel={t('deleteRow')}
              onChange={next => { setSystemFiles(next); markDirty() }}
            />
            <FileStatus infos={files?.system} t={t} />
          </div>
        )
        : <div style={hintStyle}>{t('inheritedPrefix')}: {followSystem.length > 0 ? followSystem : t('emptyFiles')}</div>}

      <label style={coverLabelStyle}>
        <input
          type="checkbox"
          checked={coverUser}
          disabled={saving}
          onChange={() => { setCoverUser(value => !value); markDirty() }}
        />
        {t('coverUser')}
      </label>
      {coverUser
        ? (
          <div>
            <FileListEditor
              files={userFiles}
              busy={saving}
              placeholder={t('filesHint')}
              addLabel={t('addFile')}
              deleteLabel={t('deleteRow')}
              onChange={next => { setUserFiles(next); markDirty() }}
            />
            <FileStatus infos={files?.user} t={t} />
          </div>
        )
        : <div style={hintStyle}>{t('inheritedPrefix')}: {followUser.length > 0 ? followUser : t('emptyFiles')}</div>}

      <label style={coverLabelStyle}>
        <input
          type="checkbox"
          checked={coverSuppress}
          disabled={saving}
          onChange={() => { setCoverSuppress(value => !value); markDirty() }}
        />
        {t('coverSuppress')}
      </label>
      {coverSuppress
        ? (
          <div>
            <FileListEditor
              files={suppressSections}
              busy={saving}
              placeholder={t('suppressHint')}
              addLabel={t('addFile')}
              deleteLabel={t('deleteRow')}
              onChange={next => { setSuppressSections(next); markDirty() }}
            />
          </div>
        )
        : (
          <div style={hintStyle}>
            {t('inheritedPrefix')}: {followSuppress.length > 0 ? followSuppress : t('emptyFiles')}
          </div>
        )}

      <ActionBar
        t={t}
        saving={saving}
        saved={saved}
        saveError={saveError}
        onSave={save}
        onReset={() => { run({ preset: scope, reset: true }) }}
      />
    </PanelShell>
  )
}
