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
import { useCallback, useEffect, useState } from 'react'
import type { Context as ClientContext } from '@deepseek-ai/cordis'
import { en, zh } from './locales.js'
import { fetchState, type StateBody } from './api.js'
import {
  RorokoIcon,
  Section,
  buttonStyle,
  chipActiveStyle,
  chipStyle,
  chipsRowStyle,
  groupLabelStyle,
  hintStyle,
  type Translate,
} from './shared.js'
import { PreinjectPanel } from './panels/PreinjectPanel.js'
import { DatasPanel } from './panels/DatasPanel.js'
import { MemoryPanel } from './panels/MemoryPanel.js'

export { RorokoIcon }

/** 文案命名空间。 */
export const NS = 'rorokoTool'

/** 需要的客户端服务。 */
export const inject = ['slots', 'locale']

const DEFAULT_DATAS = {
  enabled: false,
  dbPath: '',
  autoinject: { rounds: true, every: 8, afterTool: true, minGap: 4 },
}

const DEFAULT_MEMORY = {
  enabled: false,
  dbPath: '',
  owner: 'dev',
  dream: {
    enabled: true,
    intervalMs: 4 * 60 * 60 * 1000,
    batch: 20,
    provider: '',
    model: '',
    preset: '',
    cwd: '',
  },
}

const EMPTY_DREAM = { running: false, started: false, config: null, last: null }

/** 设置页主体。 */
export function RorokoSettingsPage(props: { t: Translate }): React.ReactElement {
  const { t } = props
  const [state, setState] = useState<StateBody | null>(null)
  const [error, setError] = useState<string | null>(null)
  // ⚠️ 所有 hooks 必须在任何 early return 之前声明，避免 React #310。
  const [activeScope, setActiveScope] = useState<string>('common')
  const [closed, setClosed] = useState<Record<string, boolean>>({})

  const load = useCallback(async () => {
    setError(null)
    try {
      setState(await fetchState())
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause))
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  if (error !== null) {
    return (
      <div style={{ padding: '6px 0', color: 'var(--dsw-text-secondary, #888)', fontSize: '0.9em' }}>
        {t('failed')}: {error}
        <div style={{ marginTop: 8 }}>
          <button style={buttonStyle} onClick={() => { void load() }}>{t('refresh')}</button>
        </div>
      </div>
    )
  }
  if (state === null) {
    return <div style={{ padding: '6px 0', color: 'var(--dsw-text-secondary, #888)', fontSize: '0.9em' }}>{t('loading')}</div>
  }
  if (!state.mounted && state.datas?.mounted !== true && state.memory?.mounted !== true) {
    return (
      <div style={{ padding: '6px 0' }}>
        <div style={{ fontWeight: 600 }}>{t('notMounted')}</div>
        <div style={hintStyle}>{t('notMountedHint')}</div>
      </div>
    )
  }

  const scopes = state.scopes ?? ['common']
  const roster = new Map((state.roster ?? []).map(row => [row.id, row]))
  const datas = state.datas
  const memory = state.memory
  const current = scopes.includes(activeScope) ? activeScope : (scopes[0] ?? 'common')

  const hasBucket = (scope: string): boolean =>
    state.presets?.[scope] !== undefined
    || datas?.presets[scope] !== undefined
    || memory?.presets[scope] !== undefined

  const scopeLabel = (scope: string): string => {
    if (scope === 'common') return t('commonTitle')
    const row = roster.get(scope)
    return row?.name !== undefined && row.name.length > 0 ? row.name : scope
  }

  const scopeDetail = (scope: string): string => {
    if (scope === 'common') return t('commonTitle')
    const row = roster.get(scope)
    return row?.name !== undefined && row.name.length > 0 && row.name !== scope
      ? `${row.name} (${scope})`
      : scope
  }

  const scopeBadge = (hasOverride: boolean): string => {
    if (current === 'common') return hasOverride ? t('badgeConfigured') : t('badgeDefault')
    return hasOverride ? t('badgeOverridden') : t('badgeInherit')
  }

  const sectionOf = (
    key: string,
    title: string,
    hint: string,
    badges: string[],
    body: React.ReactNode,
  ): React.ReactElement => (
    <Section
      title={title}
      hint={hint}
      badges={badges}
      open={closed[key] !== true}
      onToggle={() => { setClosed(value => ({ ...value, [key]: !value[key] })) }}
      collapseLabel={t('collapse')}
      expandLabel={t('expand')}
    >
      {body}
    </Section>
  )

  return (
    <div style={{ padding: '6px 0' }}>
      <div style={{ color: 'var(--dsw-text-secondary, #888)', fontSize: '0.9em', marginBottom: 10 }}>
        {t('title')} · {t('subtitle')} — {t('root')}: {state.root ?? '—'}
      </div>

      <div style={{ ...groupLabelStyle, marginBottom: 2 }}>{t('scopeLabel')}</div>
      <div style={chipsRowStyle}>
        {scopes.map(scope => {
          const overridden = hasBucket(scope)
          const statusTip = scope === 'common'
            ? (overridden ? t('badgeConfigured') : t('badgeDefault'))
            : (overridden ? t('badgeOverridden') : t('badgeInherit'))
          return (
            <button
              key={`chip:${scope}`}
              type="button"
              title={`${scopeDetail(scope)} · ${statusTip}`}
              style={scope === current ? chipActiveStyle : chipStyle}
              onClick={() => { setActiveScope(scope) }}
            >
              <span style={{ opacity: overridden ? 1 : 0.4 }}>{overridden ? '●' : '○'}</span>
              {scopeLabel(scope)}
            </button>
          )
        })}
      </div>

      <div style={{ ...hintStyle, marginBottom: 10 }}>
        {current === 'common'
          ? t('commonHint')
          : `${t('applyTo')}: ${scopeDetail(current)} — ${t('presetHint')}`}
      </div>

      {state.mounted
        ? sectionOf(
          'preinject',
          t('preinjectTitle'),
          t('preinjectHint'),
          [scopeBadge(state.presets?.[current] !== undefined)],
          <PreinjectPanel
            key={`preinject:${current}`}
            t={t}
            scope={current}
            bucket={state.presets?.[current]}
            effective={state.effective?.[current]}
            files={state.files?.[current]}
            onSaved={load}
          />,
        )
        : null}

      {datas !== undefined && datas.mounted
        ? sectionOf(
          'datas',
          t('datasTitle'),
          t('datasHint'),
          [
            (datas.presets[current]?.enabled ?? datas.effective[current]?.enabled ?? false) ? t('on') : t('off'),
            scopeBadge(datas.presets[current] !== undefined),
          ],
          <DatasPanel
            key={`datas:${current}`}
            t={t}
            scope={current}
            bucket={datas.presets[current]}
            effective={datas.effective[current]}
            defaults={datas.defaults ?? DEFAULT_DATAS}
            onSaved={load}
          />,
        )
        : null}

      {memory !== undefined && memory.mounted
        ? sectionOf(
          'memory',
          t('memoryTitle'),
          t('memoryHint'),
          [
            (memory.presets[current]?.enabled ?? memory.effective[current]?.enabled ?? false) ? t('on') : t('off'),
            scopeBadge(memory.presets[current] !== undefined),
          ],
          <MemoryPanel
            key={`memory:${current}`}
            t={t}
            scope={current}
            bucket={memory.presets[current]}
            effective={memory.effective[current]}
            defaults={memory.defaults ?? DEFAULT_MEMORY}
            dream={memory.dream ?? EMPTY_DREAM}
            onSaved={load}
          />,
        )
        : null}
    </div>
  )
}

/** 注册设置页。 */
export function apply(ctx: ClientContext): void {
  const slots = (ctx as unknown as { slots: any }).slots
  const locale = (ctx as unknown as { locale: any }).locale

  try {
    ctx.effect(() => locale.register(NS, { zh, en }), 'roroko-tool: 文案')

    slots.inject('settings.section', () => slots.register({
      name: 'settings.section',
      id: 'roroko-tool',
      order: 50,
      label: () => '洛洛可',
      locale: NS,
    }, RorokoSettingsPage))
  } catch (error) {
    console.error('[roroko-tool] 设置页注册失败：', error)
  }
}
