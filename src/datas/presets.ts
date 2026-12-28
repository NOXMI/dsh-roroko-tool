/**
 * datas/presets.ts — 素材库参数的持久化：按 agent preset 分桶的覆盖层（`<root>/state/datas.json`）。
 *
 * 合成链（逐字段回落，缺字段才算未覆盖）：
 *   内置默认 ← preset 接线 config ← 公共桶 common ← 分 preset 桶
 */
import { COMMON, clampInt, createBucketStore, type BucketState } from '../bucket-store.js'

export { COMMON }

/** 服务器默认库路径。 */
export const DEFAULT_DB_PATH = '/var/www/api/database/soul.db'

/** state 自动注入的开关与节奏。 */
export interface AutoinjectSettings {
  rounds: boolean
  every: number
  afterTool: boolean
  minGap: number
}

/** 内置默认（最底层）。 */
export const AUTOINJECT_DEFAULTS: AutoinjectSettings = {
  rounds: true,
  every: 8,
  afterTool: true,
  minGap: 4,
}

/** 接线参数（preset 的 config.datas）。 */
export interface DatasConfig {
  enabled?: boolean
  root?: string
  dbPath?: string
  autoinject?: Partial<AutoinjectSettings>
}

/** 一个桶里能覆盖的字段（autoinject 逐字段叠加，不是整组替换）。 */
export interface DatasBucket {
  enabled?: boolean
  dbPath?: string
  autoinject?: Partial<AutoinjectSettings>
}

/** 整份覆盖层状态。 */
export type DatasState = BucketState<DatasBucket>

/** 四层合成后的有效参数。 */
export interface EffectiveDatas {
  enabled: boolean
  dbPath: string
  autoinject: AutoinjectSettings
}

/** autoinject 清洗：只留给了的字段，一个都没给就丢。 */
export function cleanAutoinject(value: unknown): Partial<AutoinjectSettings> | undefined {
  if (value === null || typeof value !== 'object') return undefined
  const raw = value as Record<string, unknown>
  const out: Partial<AutoinjectSettings> = {}
  if (typeof raw.rounds === 'boolean') out.rounds = raw.rounds
  if (typeof raw.afterTool === 'boolean') out.afterTool = raw.afterTool
  if (raw.every !== undefined) out.every = clampInt(raw.every, AUTOINJECT_DEFAULTS.every, 1, 200)
  if (raw.minGap !== undefined) out.minGap = clampInt(raw.minGap, AUTOINJECT_DEFAULTS.minGap, 0, 200)
  return Object.keys(out).length > 0 ? out : undefined
}

/** 桶清洗：只留合法字段，一个都不剩就当没这个桶。 */
function cleanBucket(value: unknown): DatasBucket | undefined {
  if (value === null || typeof value !== 'object') return undefined
  const raw = value as Record<string, unknown>
  const out: DatasBucket = {}
  if (typeof raw.enabled === 'boolean') out.enabled = raw.enabled
  if (typeof raw.dbPath === 'string' && raw.dbPath.trim().length > 0) out.dbPath = raw.dbPath.trim()
  const autoinject = cleanAutoinject(raw.autoinject)
  if (autoinject !== undefined) out.autoinject = autoinject
  return Object.keys(out).length > 0 ? out : undefined
}

const store = createBucketStore<DatasBucket>({
  filename: 'datas.json',
  keys: ['enabled', 'dbPath', 'autoinject'],
  clean: cleanBucket,
})

export const datasStateFile = store.stateFile
export const readDatasState = store.readState
export const setDatasBucket = store.setBucket
export const clearDatasBucket = store.clearBucket

/** 接线层原样（没写的字段就是没写）。 */
export function datasWiring(config: DatasConfig): Record<string, unknown> {
  const out: Record<string, unknown> = {}
  if (config.enabled !== undefined) out.enabled = config.enabled
  if (config.dbPath !== undefined) out.dbPath = config.dbPath
  if (config.autoinject !== undefined) out.autoinject = config.autoinject
  return out
}

/** 四层合成：默认 ← 接线 config ← 公共桶 ← 分 preset 桶。 */
export function resolveDatas(
  config: DatasConfig,
  state: DatasState,
  presetId: string | undefined,
): EffectiveDatas {
  const commonBucket = state.presets[COMMON]
  const specific = presetId === undefined || presetId === COMMON ? undefined : state.presets[presetId]
  const merged: DatasBucket = { ...commonBucket, ...specific }
  const wiringPath = config.dbPath !== undefined && config.dbPath.trim().length > 0 ? config.dbPath.trim() : undefined
  return {
    enabled: merged.enabled ?? config.enabled ?? false,
    dbPath: merged.dbPath ?? wiringPath ?? DEFAULT_DB_PATH,
    autoinject: {
      ...AUTOINJECT_DEFAULTS,
      ...config.autoinject,
      ...commonBucket?.autoinject,
      ...specific?.autoinject,
    },
  }
}
