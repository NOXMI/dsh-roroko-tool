/**
 * preset-tracker — 在 preset scope 内统一追踪当前会话所属的 agentPreset id。
 *
 * 为什么不能只读 `session.header.agentPreset`：
 *   - 首次系统提示词装配早于首次 `agent/pre-step`，只听 pre-step 会让新会话首轮拿空 id；
 *   - Web / Desktop 流程在新建空白会话后再 `agent-preset/selected` 切换目标 preset，
 *     此时 `header.agentPreset` 仍保留默认 preset，不追踪选择事件就会把 preset 打回默认值。
 *
 * 三个子模块（preinject / datas / memory）共用此追踪器，每个 mount 持有一份独立实例。
 */

export interface SessionLike {
  id?: string
  header?: { id?: string; agentPreset?: string }
  snapshotEvents?: () => unknown
  log?: unknown
}

export interface AgentPayloadLike {
  agent?: {
    ctx?: object
    session?: SessionLike
  }
}

export interface PresetProjectionLike {
  presetForSession?(session: unknown): string | null
}

interface TrackerSurface {
  on(event: string, listener: (...args: any[]) => unknown): unknown
  get?(name: string): unknown
}

export interface PresetTracker {
  /** 获取最近已知的 preset id（若传入 session 则优先查该会话的 select 记录、官方投影与 header）。 */
  current(session?: SessionLike): string | undefined
  /** 手动记录某会话的 preset（用于 pre-step 等处顺手更新）。 */
  recordFromSession(session?: SessionLike): string | undefined
}

export interface PresetTrackerOptions {
  /** 每次 preset 状态变化或 pre-step 之前触发（供 datas / memory 对齐总开关）。 */
  onChange?: () => void
  /** 是否注册透传的 agent/pre-step 监听器（preinject 自管 pre-step 时设 false，由其调用 recordFromSession）。 */
  listenPreStep?: boolean
  /** 可选的 agentPresets 服务取用函数（用于 0.4.0 的 presetForSession 投影，跨重启与 fork 准确读回选择）。 */
  presets?: () => PresetProjectionLike | undefined
}

/** 兜底扫描事件快照：仅在没有 agentPresets.presetForSession 时启用（如轻量测试替身）。 */
function presetFromEvents(session?: SessionLike): string | undefined {
  if (session === undefined) return undefined
  let events: unknown
  try {
    if (typeof session.snapshotEvents === 'function') events = session.snapshotEvents()
  } catch {
    // 快照不可读时跳过，继续回落。
  }
  if (!Array.isArray(events) && Array.isArray(session.log)) events = session.log
  if (!Array.isArray(events)) return undefined
  for (let index = events.length - 1; index >= 0; index -= 1) {
    const event = events[index] as { type?: unknown; data?: { agentPreset?: unknown } } | undefined
    if (event?.type !== 'agent-preset/selected') continue
    const id = event.data?.agentPreset
    if (typeof id === 'string' && id.length > 0) return id
  }
  return undefined
}

/**
 * 为当前 mount 实例挂上 preset 追踪监听器。
 * @param ctx - 子模块挂载上下文。
 * @param options - 可选回调与 pre-step 监听开关。
 */
export function createPresetTracker(ctx: unknown, options: PresetTrackerOptions = {}): PresetTracker {
  const surface = ctx as TrackerSurface
  let activePreset: string | undefined
  const selectedBySession = new Map<string, string>()

  const remember = (presetId: string | undefined): void => {
    if (presetId !== undefined && presetId.length > 0) activePreset = presetId
  }

  const sessionIdOf = (session?: SessionLike): string | undefined =>
    session?.id ?? session?.header?.id

  const presetFromProjection = (session?: SessionLike): string | undefined => {
    if (session === undefined) return undefined
    const service = options.presets?.()
      ?? (typeof surface.get === 'function' ? surface.get('agentPresets') as PresetProjectionLike | undefined : undefined)
    if (typeof service?.presetForSession !== 'function') return undefined
    try {
      const id = service.presetForSession(session)
      return typeof id === 'string' && id.length > 0 ? id : undefined
    } catch {
      return undefined
    }
  }

  const resolve = (session?: SessionLike): string | undefined => {
    const sid = sessionIdOf(session)
    if (sid !== undefined) {
      const selected = selectedBySession.get(sid)
      if (selected !== undefined) return selected
    }
    const projected = presetFromProjection(session)
    if (projected !== undefined) return projected
    const fromEvents = presetFromEvents(session)
    if (fromEvents !== undefined) return fromEvents
    const fromHeader = session?.header?.agentPreset
    if (fromHeader !== undefined && fromHeader.length > 0) return fromHeader
    return activePreset
  }

  const recordFromSession = (session?: SessionLike): string | undefined => {
    const presetId = resolve(session)
    remember(presetId)
    return presetId
  }

  surface.on('agent/created', async (payload: AgentPayloadLike) => {
    recordFromSession(payload?.agent?.session)
    options.onChange?.()
  })

  surface.on('agent-preset/selected', (sessionId: string, presetId: string) => {
    if (typeof sessionId === 'string' && sessionId.length > 0 && typeof presetId === 'string' && presetId.length > 0) {
      selectedBySession.set(sessionId, presetId)
    }
    remember(presetId)
    options.onChange?.()
  })

  if (options.listenPreStep !== false) {
    surface.on('agent/pre-step', (payload: AgentPayloadLike, next: () => Promise<unknown>) => {
      recordFromSession(payload?.agent?.session)
      options.onChange?.()
      return next()
    })
  }

  return {
    current: resolve,
    recordFromSession,
  }
}
