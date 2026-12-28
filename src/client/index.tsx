/**
 * 洛洛可设置页（浏览器半侧入口）。
 *
 * 顶部标题栏 + 自动换行预设选择器，下方按模块分三张折叠卡片：
 *   - 上下文注入（PreinjectPanel）
 *   - 素材库（DatasPanel）
 *   - 记忆系统（MemoryPanel）
 */
import { useCallback, useEffect, useState } from 'react'
import type { Context as ClientContext } from '@deepseek-ai/cordis'
import { en, zh } from './locales.js'
import { fetchState, type StateBody } from './api.js'
import { ROROKO_CSS } from './styles.js'
import { RorokoIcon, Section, type SectionBadge, type Translate } from './shared.js'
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
      <div className="rt-root">
        <style>{ROROKO_CSS}</style>
        <div className="rt-empty-state">
          <div className="rt-status-err">{t('failed')}: {error}</div>
          <div>
            <button type="button" className="rt-btn rt-btn-sm" onClick={() => { void load() }}>{t('refresh')}</button>
          </div>
        </div>
      </div>
    )
  }
  if (state === null) {
    return (
      <div className="rt-root">
        <style>{ROROKO_CSS}</style>
        <div className="rt-scope-hint">{t('loading')}</div>
      </div>
    )
  }
  if (!state.mounted && state.datas?.mounted !== true && state.memory?.mounted !== true) {
    return (
      <div className="rt-root">
        <style>{ROROKO_CSS}</style>
        <div className="rt-empty-state">
          <div className="rt-title">{t('notMounted')}</div>
          <div className="rt-scope-hint">{t('notMountedHint')}</div>
        </div>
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

  const scopeBadge = (hasOverride: boolean): SectionBadge => {
    if (current === 'common') {
      return hasOverride
        ? { text: t('badgeConfigured'), tone: 'accent' }
        : { text: t('badgeDefault'), tone: 'default' }
    }
    return hasOverride
      ? { text: t('badgeOverridden'), tone: 'accent' }
      : { text: t('badgeInherit'), tone: 'default' }
  }

  const sectionOf = (
    key: 'preinject' | 'datas' | 'memory',
    title: string,
    hint: string,
    badges: SectionBadge[],
    body: React.ReactNode,
  ): React.ReactElement => (
    <Section
      icon={key}
      title={title}
      hint={hint}
      badges={badges}
      open={closed[key] !== true}
      onToggle={() => { setClosed(value => ({ ...value, [key]: !value[key] })) }}
    >
      {body}
    </Section>
  )

  return (
    <div className="rt-root">
      <style>{ROROKO_CSS}</style>

      <header className="rt-header">
        <div className="rt-header-left">
          <span className="rt-logo">
            <RorokoIcon size={18} active />
          </span>
          <div className="rt-title-wrap">
            <div className="rt-title-row">
              <span className="rt-title">{t('title')}</span>
              <span className="rt-badge">v{state.version}</span>
            </div>
            <div className="rt-subtitle" title={state.root}>
              {t('root')}: {state.root ?? '—'}
            </div>
          </div>
        </div>
        <button type="button" className="rt-btn rt-btn-sm" onClick={() => { void load() }}>
          {t('refresh')}
        </button>
      </header>

      <div className="rt-scope-box">
        <div className="rt-scope-top">
          <span className="rt-scope-label">{t('scopeLabel')}</span>
          <span className="rt-badge is-accent">{scopeDetail(current)}</span>
        </div>
        <div className="rt-chips">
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
                className={`rt-chip${scope === current ? ' is-active' : ''}`}
                onClick={() => { setActiveScope(scope) }}
              >
                <span className={`rt-dot${overridden ? ' is-on' : ''}`} />
                {scopeLabel(scope)}
              </button>
            )
          })}
        </div>
        <div className="rt-scope-hint">
          {current === 'common'
            ? t('commonHint')
            : `${t('applyTo')}: ${scopeDetail(current)} — ${t('presetHint')}`}
        </div>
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
            (datas.presets[current]?.enabled ?? datas.effective[current]?.enabled ?? false)
              ? { text: t('on'), tone: 'success' }
              : { text: t('off'), tone: 'default' },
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
            (memory.presets[current]?.enabled ?? memory.effective[current]?.enabled ?? false)
              ? { text: t('on'), tone: 'success' }
              : { text: t('off'), tone: 'default' },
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
