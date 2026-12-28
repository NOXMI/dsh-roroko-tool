/**
 * memory/presets.ts — 记忆子模块参数的持久化：按 agent preset 分桶的覆盖层（`<root>/state/memory.json`）。
 *
 * 合成链（逐字段回落，缺字段才算未覆盖）：
 *   内置默认 ← preset 接线 config ← 公共桶 common ← 分 preset 桶
 */
import { COMMON, clampInt, createBucketStore, type BucketState } from '../bucket-store.js'
import { normalizeOwner } from './form.js'
import { DREAM_DEFAULTS, normalizeDreamConfig, type DreamConfig } from './dream-form.js'

export { COMMON }

/** 服务器默认库路径。 */
export const DEFAULT_MEMORY_DB_PATH = '/var/www/api/database/roroko_memory.db'

/** 默认 owner 桶。 */
export const DEFAULT_OWNER = 'dev'

/** 接线参数（preset 的 config.memory）。 */
export interface MemoryConfig {
  enabled?: boolean
  root?: string
  dbPath?: string
  owner?: string
  dream?: Partial<DreamConfig>
}

/** 一个桶里能覆盖的字段（dream 逐字段叠加，不是整组替换）。 */
export interface MemoryBucket {
  enabled?: boolean
  dbPath?: string
  owner?: string
  dream?: Partial<DreamConfig>
}

/** 整份覆盖层状态。 */
export type MemoryState = BucketState<MemoryBucket>

/** 四层合成后的有效参数。 */
export interface EffectiveMemory {
  enabled: boolean
  dbPath: string
  owner: string
  dream: DreamConfig
}

/** dream 字段白名单收窄（没给就丢，不填默认）。 */
function cleanDream(value: unknown): Partial<DreamConfig> | undefined {
  if (value === null || typeof value !== 'object') return undefined
  const raw = value as Record<string, unknown>
  const out: Partial<DreamConfig> = {}
  if (typeof raw.enabled === 'boolean') out.enabled = raw.enabled
  if (raw.intervalMs !== undefined) out.intervalMs = clampInt(raw.intervalMs, DREAM_DEFAULTS.intervalMs, 5 * 60 * 1000, 24 * 60 * 60 * 1000)
  if (raw.batch !== undefined) out.batch = clampInt(raw.batch, DREAM_DEFAULTS.batch, 1, 50)
  for (const key of ['provider', 'model', 'preset', 'cwd'] as const) {
    const v = raw[key]
    if (typeof v === 'string') out[key] = v.trim()
  }
  return Object.keys(out).length > 0 ? out : undefined
}

/** 桶清洗：只留合法字段，一个都不剩就当没这个桶。 */
function cleanBucket(value: unknown): MemoryBucket | undefined {
  if (value === null || typeof value !== 'object') return undefined
  const raw = value as Record<string, unknown>
  const out: MemoryBucket = {}
  if (typeof raw.enabled === 'boolean') out.enabled = raw.enabled
  if (typeof raw.dbPath === 'string' && raw.dbPath.trim().length > 0) out.dbPath = raw.dbPath.trim()
  const owner = normalizeOwner(raw.owner)
  if (owner !== undefined) out.owner = owner
  const dream = cleanDream(raw.dream)
  if (dream !== undefined) out.dream = dream
  return Object.keys(out).length > 0 ? out : undefined
}

const store = createBucketStore<MemoryBucket>({
  filename: 'memory.json',
  keys: ['enabled', 'dbPath', 'owner', 'dream'],
  clean: cleanBucket,
})

export const memoryStateFile = store.stateFile
export const readMemoryState = store.readState
export const setMemoryBucket = store.setBucket
export const clearMemoryBucket = store.clearBucket

/** 接线层原样（没写的字段就是没写）。 */
export function memoryWiring(config: MemoryConfig): Record<string, unknown> {
  const out: Record<string, unknown> = {}
  if (config.enabled !== undefined) out.enabled = config.enabled
  if (config.dbPath !== undefined) out.dbPath = config.dbPath
  if (config.owner !== undefined) out.owner = config.owner
  if (config.dream !== undefined) out.dream = config.dream
  return out
}

/** 四层合成：默认 ← 接线 config ← 公共桶 ← 分 preset 桶。 */
export function resolveMemory(
  config: MemoryConfig,
  state: MemoryState,
  presetId: string | undefined,
): EffectiveMemory {
  const commonBucket = state.presets[COMMON]
  const specific = presetId === undefined || presetId === COMMON ? undefined : state.presets[presetId]
  const merged: MemoryBucket = { ...commonBucket, ...specific }
  const dreamFields = { ...commonBucket?.dream, ...specific?.dream }
  const wiringPath = config.dbPath !== undefined && config.dbPath.trim().length > 0 ? config.dbPath.trim() : undefined
  return {
    enabled: merged.enabled ?? config.enabled ?? false,
    dbPath: merged.dbPath ?? wiringPath ?? DEFAULT_MEMORY_DB_PATH,
    owner: normalizeOwner(merged.owner) ?? normalizeOwner(config.owner) ?? DEFAULT_OWNER,
    dream: normalizeDreamConfig({ ...config.dream, ...dreamFields }),
  }
}
