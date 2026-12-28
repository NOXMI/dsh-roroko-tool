/**
 * bucket-store — 三个子模块（preinject / datas / memory）共用的基础工具：
 *   - 公共默认桶名与身份根路径（$DSH_HOME/roroko）
 *   - 工具输出文本渲染器
 *   - 整数收窄（空串回落 fallback，不按 Number('') === 0 误钳到下限）
 *   - 按 preset 分桶的 JSON 覆盖层持久化（同步读 + 临时文件原子写 + 空桶自动清除）
 */
import { readFileSync } from 'node:fs'
import { mkdir, rename, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'
import type { ContentBlock } from '@deepseek-ai/dsh-llm/types'

/** 公共默认桶名。 */
export const COMMON = 'common'

/** 当前 DSH 主目录。 */
export function dshHome(): string {
  return process.env.DSH_HOME ?? join(homedir(), '.dsh')
}

/** 默认身份根（$DSH_HOME/roroko）。 */
export function defaultRoot(): string {
  return join(dshHome(), 'roroko')
}

/** 解析子模块身份根：配置给了非空串则取配置，否则落回 defaultRoot()。 */
export function resolveRoot(rawRoot?: string): string {
  const trimmed = rawRoot?.trim()
  return trimmed !== undefined && trimmed.length > 0 ? trimmed : defaultRoot()
}

/** 工具输出统一渲染：单个 text content block。 */
export function textRender(_args: unknown, value: string): ContentBlock[] {
  return [{ type: 'text', text: value }]
}

/**
 * 整数收窄：有限数取整，钳到 [min, max]。
 * 空串回落 fallback（避免 `Number('') === 0` 把清空的数字框误钳到下限）。
 */
export function clampInt(value: unknown, fallback: number, min: number, max: number): number {
  let n: number
  if (typeof value === 'number') {
    n = value
  } else if (typeof value === 'string') {
    const text = value.trim()
    if (text.length === 0) return fallback
    n = Number(text)
  } else {
    return fallback
  }
  if (!Number.isFinite(n)) return fallback
  const int = Math.trunc(n)
  if (int < min) return min
  if (int > max) return max
  return int
}

/** 分桶覆盖层的标准落盘结构。 */
export interface BucketState<TBucket> {
  presets: Record<string, TBucket>
}

export interface BucketStore<TBucket> {
  /** 覆盖层文件路径：`<root>/state/<filename>`。 */
  stateFile(root: string): string
  /** 同步读取整份覆盖层（坏文件/不存在一律视为空，不抛）。 */
  readState(root: string): BucketState<TBucket>
  /** 部分覆盖某个桶（字段传 null 删键；空桶自动移除）。 */
  setBucket(root: string, scope: string, patch: Record<string, unknown>): Promise<BucketState<TBucket>>
  /** 删除整桶（回到跟随公共默认 / 接线 config）。 */
  clearBucket(root: string, scope: string): Promise<BucketState<TBucket>>
}

/**
 * 创建一个按 preset 分桶的 JSON 覆盖层存储实例。
 */
export function createBucketStore<TBucket extends object>(options: {
  filename: string
  keys: readonly (keyof TBucket & string)[]
  clean: (value: unknown) => TBucket | undefined
}): BucketStore<TBucket> {
  const { filename, keys, clean } = options

  const stateFile = (root: string): string => join(root, 'state', filename)

  const readState = (root: string): BucketState<TBucket> => {
    let parsed: unknown
    try {
      parsed = JSON.parse(readFileSync(stateFile(root), 'utf8'))
    } catch {
      return { presets: {} }
    }
    if (parsed === null || typeof parsed !== 'object') return { presets: {} }
    const presets: Record<string, TBucket> = {}
    const raw = (parsed as { presets?: unknown }).presets
    if (raw !== null && typeof raw === 'object') {
      for (const [scope, bucket] of Object.entries(raw as Record<string, unknown>)) {
        const cleaned = clean(bucket)
        if (cleaned !== undefined) presets[scope] = cleaned
      }
    }
    return { presets }
  }

  const saveState = async (root: string, state: BucketState<TBucket>): Promise<void> => {
    const file = stateFile(root)
    await mkdir(dirname(file), { recursive: true })
    const tmp = `${file}.tmp`
    await writeFile(tmp, `${JSON.stringify(state, null, 2)}\n`, 'utf8')
    await rename(tmp, file)
  }

  const setBucket = async (
    root: string,
    scope: string,
    patch: Record<string, unknown>,
  ): Promise<BucketState<TBucket>> => {
    const current = readState(root)
    const merged: Record<string, unknown> = { ...(current.presets[scope] as Record<string, unknown> | undefined) }
    for (const key of keys) {
      if (!(key in patch)) continue
      if (patch[key] === null) delete merged[key]
      else merged[key] = patch[key]
    }
    const cleaned = clean(merged)
    const presets = { ...current.presets }
    if (cleaned === undefined) delete presets[scope]
    else presets[scope] = cleaned
    const next: BucketState<TBucket> = { presets }
    await saveState(root, next)
    return next
  }

  const clearBucket = async (root: string, scope: string): Promise<BucketState<TBucket>> => {
    const current = readState(root)
    if (!(scope in current.presets)) return current
    const presets = { ...current.presets }
    delete presets[scope]
    const next: BucketState<TBucket> = { presets }
    await saveState(root, next)
    return next
  }

  return { stateFile, readState, setBucket, clearBucket }
}
