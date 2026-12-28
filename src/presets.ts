/**
 * preinject 的参数持久化：按 agent preset 分桶的覆盖层（`<root>/state/preinject.json`）。
 */
import { COMMON, createBucketStore, type BucketState } from './bucket-store.js'

export { COMMON }

/** 一个桶里能覆盖的字段。 */
export interface PreinjectBucket {
  systemFiles?: string[]
  userFiles?: string[]
  suppressSections?: string[]
}

/** 整份状态。 */
export type PreinjectState = BucketState<PreinjectBucket>

/** 清单清洗：字符串、去空白、去空项。 */
function cleanList(value: unknown): string[] | undefined {
  if (!Array.isArray(value)) return undefined
  return value.filter((item): item is string => typeof item === 'string').map(item => item.trim()).filter(Boolean)
}

/** 桶清洗：只留合法字段，一个都不剩就当没这个桶。 */
function cleanBucket(value: unknown): PreinjectBucket | undefined {
  if (value === null || typeof value !== 'object') return undefined
  const raw = value as Record<string, unknown>
  const out: PreinjectBucket = {}
  for (const key of ['systemFiles', 'userFiles', 'suppressSections'] as const) {
    if (key in raw) {
      const list = cleanList(raw[key])
      if (list !== undefined) out[key] = list
    }
  }
  return Object.keys(out).length > 0 ? out : undefined
}

const store = createBucketStore<PreinjectBucket>({
  filename: 'preinject.json',
  keys: ['systemFiles', 'userFiles', 'suppressSections'],
  clean: cleanBucket,
})

export const stateFile = store.stateFile
export const readState = store.readState
export const setBucket = store.setBucket
export const clearBucket = store.clearBucket

/** 解析某个 preset 的覆盖层：具体桶叠在公共桶之上，只叠存在的字段。 */
export function resolveBucket(state: PreinjectState, presetId: string | undefined): PreinjectBucket {
  const common = state.presets[COMMON] ?? {}
  const specific = presetId === undefined || presetId === COMMON ? undefined : state.presets[presetId]
  if (specific === undefined) return { ...common }
  return { ...common, ...specific }
}
