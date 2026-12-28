/**
 * 上下文注入（preinject）面板：系统提示词文件、首轮用户消息文件与系统段屏蔽清单。
 */
import { useState } from 'react'
import type { Bucket, FileInfo, InjectConfig } from '../api.js'
import {
  ActionBar,
  FileListEditor,
  FileStatus,
  SettingGroup,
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

  const followSystem = effective?.systemFiles.join(' · ') ?? ''
  const followUser = effective?.userFiles.join(' · ') ?? ''
  const followSuppress = effective?.suppressSections.join(' · ') ?? ''

  return (
    <>
      <SettingGroup
        title={t('coverSystem')}
        customized={coverSystem}
        disabled={saving}
        inheritedLabel={t('inheritedPrefix')}
        inheritedText={followSystem.length > 0 ? followSystem : t('emptyFiles')}
        onToggleCustomize={() => { setCoverSystem(value => !value); markDirty() }}
      >
        <FileListEditor
          files={systemFiles}
          busy={saving}
          placeholder={t('filesHint')}
          addLabel={t('addFile')}
          deleteLabel={t('deleteRow')}
          onChange={next => { setSystemFiles(next); markDirty() }}
        />
        <FileStatus infos={files?.system} t={t} />
      </SettingGroup>

      <SettingGroup
        title={t('coverUser')}
        customized={coverUser}
        disabled={saving}
        inheritedLabel={t('inheritedPrefix')}
        inheritedText={followUser.length > 0 ? followUser : t('emptyFiles')}
        onToggleCustomize={() => { setCoverUser(value => !value); markDirty() }}
      >
        <FileListEditor
          files={userFiles}
          busy={saving}
          placeholder={t('filesHint')}
          addLabel={t('addFile')}
          deleteLabel={t('deleteRow')}
          onChange={next => { setUserFiles(next); markDirty() }}
        />
        <FileStatus infos={files?.user} t={t} />
      </SettingGroup>

      <SettingGroup
        title={t('coverSuppress')}
        hint={t('suppressHint')}
        customized={coverSuppress}
        disabled={saving}
        inheritedLabel={t('inheritedPrefix')}
        inheritedText={followSuppress.length > 0 ? followSuppress : t('emptyFiles')}
        onToggleCustomize={() => { setCoverSuppress(value => !value); markDirty() }}
      >
        <FileListEditor
          files={suppressSections}
          busy={saving}
          placeholder={t('suppressHint')}
          addLabel={t('addFile')}
          deleteLabel={t('deleteRow')}
          onChange={next => { setSuppressSections(next); markDirty() }}
        />
      </SettingGroup>

      <ActionBar
        t={t}
        saving={saving}
        saved={saved}
        saveError={saveError}
        onSave={save}
        onReset={() => { run({ preset: scope, reset: true }) }}
      />
    </>
  )
}
