/**
 * 设置页的 host 侧数据口。三条普通 webServer 路由，不引入 Remote/typert，
 * 也不依赖 configForms：
 *
 *   GET  /roroko-tool/state   公共默认 + 各 preset 桶 + roster + 文件状态
 *                             （preinject / datas / memory 三块，各按挂载情况出）
 *   POST /roroko-tool/config  按 preset 写覆盖桶
 *                             （{preset, section:'preinject'|'datas'|'memory', …fields}
 *                              / {preset, section, reset:true}）
 *   POST /roroko-tool/dream   memory 的「立即整理一次」（dream 未起时如实报错）
 *
 * 桶写完下一步装配就生效——三个子模块的执行侧都每次现读，不需要重挂载。
 *
 * 0.3/0.4 起 webServer.register() 对重复的 (kind, path) 直接抛错，而同一个包既会
 * 作为 profile 宿主行挂载，也会在每个用到它的 preset 作用域里各挂一份实例。
 * 路由因此不能由各实例各自注册：retainStateRoutes() 按 webServer 实例维护一张
 * 引用计数租约，第一个持有者注册，后续持有者只计数并贡献 registry 视图，最后
 * 一个释放时才真正注销。
 */
import type { IncomingMessage, ServerResponse } from 'node:http'
import { stat } from 'node:fs/promises'
import {
  DEFAULTS,
  entryPath,
  resolveEffective,
  type EffectiveConfig,
  type PreinjectConfig,
} from './preinject.js'
import { COMMON, clearBucket, readState, setBucket, stateFile, type PreinjectState } from './presets.js'
import {
  AUTOINJECT_DEFAULTS, DEFAULT_DB_PATH, clearDatasBucket, datasWiring, readDatasState,
  resolveDatas, setDatasBucket, datasStateFile, type DatasBucket, type DatasConfig, type EffectiveDatas,
} from './datas/presets.js'
import {
  clearMemoryBucket, memoryStateFile, memoryWiring, readMemoryState, resolveMemory,
  setMemoryBucket, type EffectiveMemory, type MemoryConfig,
} from './memory/presets.js'
import { firstDatasMount, firstMemoryMount, firstMount } from './state.js'

/** webServer 服务的最小面。 */
export interface WebServerLike {
  register(route: {
    kind: 'exact' | 'prefix'
    path: string
    handler: (req: IncomingMessage, res: ServerResponse) => void | Promise<void>
  }): () => void
}

/** agent preset 注册表的最小面（列 roster 用）。 */
export interface PresetRegistryLike {
  list(): Promise<Array<{ id: string; name?: string; description?: string; broken?: string }>>
  /** 各 preset 的插件行；用来只留真挂了我们插件的那些。 */
  compositionInventory?(): Promise<Array<{ id: string; rows: ReadonlyArray<{ moduleName: string }> }>>
  /** 0.4.0 官方会话投影：O(1) 读取会话当前生效的 preset id（含重启恢复与 fork）。 */
  presetForSession?(session: unknown): string | null
}

/** 同一 webServer 上共用的一组三条路由（跨宿主行 / 各 preset 实例）。 */
interface SharedRoutes {
  holders: number
  registries: Set<() => PresetRegistryLike | undefined>
  release?: () => void
}

const ROUTES_KEY = Symbol.for('@roroko-tool/dsh-roroko-tool:state-routes:v2')

function sharedRoutesMap(): WeakMap<WebServerLike, SharedRoutes> {
  const host = globalThis as unknown as Record<symbol, WeakMap<WebServerLike, SharedRoutes> | undefined>
  let map = host[ROUTES_KEY]
  if (map === undefined) {
    map = new WeakMap<WebServerLike, SharedRoutes>()
    host[ROUTES_KEY] = map
  }
  return map
}

function sharedRoutesFor(server: WebServerLike): SharedRoutes {
  const map = sharedRoutesMap()
  let shared = map.get(server)
  if (shared === undefined) {
    shared = { holders: 0, registries: new Set() }
    map.set(server, shared)
  }
  return shared
}

/** 本包包名：preset 里那行的 moduleName。 */
const PACKAGE_NAME = '@roroko-tool/dsh-roroko-tool'

/** 设置页认的一个注入文件。 */
interface FileInfo {
  name: string
  path: string
  exists: boolean
  bytes: number
}

const PREFIX = '/roroko-tool'
/** 配置请求体上限（几张清单，1MB 绰绰有余）。 */
const BODY_LIMIT = 1024 * 1024
/** 桶名契约：preset id 也是桶名，限制字符免得出脏键。 */
const SCOPE_RE = /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/

function json(res: ServerResponse, status: number, body: unknown): void {
  const text = JSON.stringify(body, null, 2)
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
  })
  res.end(text)
}

/** 读请求体并当 JSON 解析；空体返回 null。 */
async function readJson(req: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = []
  let size = 0
  for await (const chunk of req) {
    const buffer = chunk as Buffer
    size += buffer.length
    if (size > BODY_LIMIT) throw new Error('请求体过大')
    chunks.push(buffer)
  }
  const text = Buffer.concat(chunks).toString('utf8').trim()
  if (text.length === 0) return null
  return JSON.parse(text) as unknown
}

/** 清单 → 文件状态（缺文件不报错，标 exists:false 让页面上看得见）。 */
async function fileInfos(names: readonly string[], root: string): Promise<FileInfo[]> {
  return Promise.all(names.map(async name => {
    const path = entryPath(name, root)
    try {
      const info = await stat(path)
      const isFile = info.isFile()
      return { name, path, exists: isFile, bytes: isFile ? info.size : 0 }
    } catch {
      return { name, path, exists: false, bytes: 0 }
    }
  }))
}

/** 接线层原样（没写的字段就是没写）。 */
function wiring(config: PreinjectConfig): Record<string, unknown> {
  const out: Record<string, unknown> = {}
  if (config.systemFiles !== undefined) out.systemFiles = config.systemFiles
  if (config.userFiles !== undefined) out.userFiles = config.userFiles
  if (config.suppressSections !== undefined) out.suppressSections = config.suppressSections
  return out
}

/** 各 scope 的生效值与文件状态。 */
async function scopeViews(
  config: PreinjectConfig,
  state: PreinjectState,
  root: string,
  scopes: readonly string[],
): Promise<{
  effective: Record<string, EffectiveConfig>
  files: Record<string, { system: FileInfo[]; user: FileInfo[] }>
}> {
  const effective: Record<string, EffectiveConfig> = {}
  const files: Record<string, { system: FileInfo[]; user: FileInfo[] }> = {}
  for (const scope of scopes) {
    const value = resolveEffective(config, state, scope === COMMON ? undefined : scope)
    effective[scope] = value
    files[scope] = {
      system: await fileInfos(value.systemFiles, root),
      user: await fileInfos(value.userFiles, root),
    }
  }
  return { effective, files }
}

/**
 * 注册设置页数据路由。
 * @param server - webServer 服务。
 * @param version - 本包版本，仅供页面显示。
 * @param registry - preset 注册表取用函数（拿不到就只列已有桶）。
 * @returns 注销函数。
 */
export function registerStateRoutes(
  server: WebServerLike,
  version: string,
  registry?: () => PresetRegistryLike | undefined,
): () => void {
  /**
   * roster：只留真挂了我们插件的 preset。
   *
   * 官方 preset（standard / minimal / duck …）不会加载 roroko-tool，给它们出卡
   * 纯属占地方。靠 compositionInventory 的插件行过滤；注册表没这个方法（或
   * 读失败）就退回全量，页面照样能用。
   */
  const roster = async (): Promise<Array<{ id: string; name?: string; description?: string; broken?: string }>> => {
    try {
      const service = registry?.()
      if (service === undefined) return []
      const rows = await service.list()
      if (service.compositionInventory === undefined) return rows
      let inventory: Array<{ id: string; rows: ReadonlyArray<{ moduleName: string }> }>
      try {
        inventory = await service.compositionInventory()
      } catch {
        return rows
      }
      const ours = new Set(
        inventory
          .filter(item => item.rows.some(row => row.moduleName.includes(PACKAGE_NAME)))
          .map(item => item.id),
      )
      return rows.filter(row => ours.has(row.id))
    } catch {
      return []
    }
  }

  const registered: Array<() => void> = []
  const register = (route: Parameters<WebServerLike['register']>[0]): void => {
    try {
      registered.push(server.register(route))
    } catch (error) {
      // 中途某条路由注册失败时回滚已注册的前几条，避免残留半套路由。
      for (const off of registered.splice(0).reverse()) {
        try { off() } catch { /* 清理失败不掩盖原始错误 */ }
      }
      throw error
    }
  }

  register({
    kind: 'exact',
    path: `${PREFIX}/state`,
    handler: async (req, res) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        json(res, 405, { error: 'GET only' })
        return
      }
      const mount = firstMount()
      const datasMount = firstDatasMount()
      const memoryMount = firstMemoryMount()
      if (mount === undefined && datasMount === undefined && memoryMount === undefined) {
        json(res, 200, { version, mounted: false })
        return
      }
      const root = mount?.root ?? datasMount?.root ?? memoryMount?.root ?? ''
      const state = mount === undefined ? { presets: {} } : readState(mount.root)
      const rows = await roster()
      // scope 集合：公共默认 + 注册表里的 preset + 状态里已有的桶（三个模块的桶都算）。
      const datasState = readDatasState(root)
      const memoryState = readMemoryState(root)
      const scopes = [COMMON]
      for (const row of rows) if (!scopes.includes(row.id)) scopes.push(row.id)
      for (const key of Object.keys(state.presets)) if (!scopes.includes(key)) scopes.push(key)
      for (const key of Object.keys(datasState.presets)) if (!scopes.includes(key)) scopes.push(key)
      for (const key of Object.keys(memoryState.presets)) if (!scopes.includes(key)) scopes.push(key)

      const views = mount === undefined
        ? { effective: {}, files: {} }
        : await scopeViews(mount.config, state, mount.root, scopes)

      /** datas 侧：各 scope 的生效参数（没有接线层就按默认算）。 */
      const datasEffective: Record<string, EffectiveDatas> = {}
      const memoryEffective: Record<string, EffectiveMemory> = {}
      for (const scope of scopes) {
        datasEffective[scope] = resolveDatas(
          datasMount?.config ?? {},
          datasState,
          scope === COMMON ? undefined : scope,
        )
        memoryEffective[scope] = resolveMemory(
          memoryMount?.config ?? {},
          memoryState,
          scope === COMMON ? undefined : scope,
        )
      }

      /** dream 的运行时面（手动触发与最近一次结果）。 */
      const dreamRuntime = memoryMount?.runtime

      json(res, 200, {
        version,
        // 三块任一挂上就算"有东西可配"：只挂 datas / memory 时也得渲染对应卡。
        mounted: mount !== undefined || datasMount !== undefined || memoryMount !== undefined,
        root,
        stateFile: mount === undefined ? undefined : stateFile(mount.root),
        presets: state.presets,
        defaults: DEFAULTS,
        wiring: mount === undefined ? {} : wiring(mount.config),
        roster: rows,
        scopes,
        effective: views.effective,
        files: views.files,
        datas: {
          mounted: datasMount !== undefined,
          stateFile: datasStateFile(root),
          defaults: { enabled: false, dbPath: DEFAULT_DB_PATH, autoinject: AUTOINJECT_DEFAULTS },
          wiring: datasMount === undefined ? {} : datasWiring(datasMount.config),
          presets: datasState.presets,
          effective: datasEffective,
        },
        memory: {
          mounted: memoryMount !== undefined,
          stateFile: memoryStateFile(root),
          defaults: resolveMemory({}, { presets: {} }, undefined),
          wiring: memoryMount === undefined ? {} : memoryWiring(memoryMount.config),
          presets: memoryState.presets,
          effective: memoryEffective,
          dream: {
            running: dreamRuntime?.running === true,
            started: dreamRuntime?.run !== undefined,
            config: dreamRuntime?.config ?? null,
            last: dreamRuntime?.last ?? null,
          },
        },
      })
    },
  })

  register({
    kind: 'exact',
    path: `${PREFIX}/config`,
    handler: async (req, res) => {
      if (req.method !== 'POST') {
        json(res, 405, { error: 'POST only' })
        return
      }
      let body: unknown
      try {
        body = await readJson(req)
      } catch (cause) {
        json(res, 400, { ok: false, reason: cause instanceof Error ? cause.message : '请求体解析失败' })
        return
      }
      if (body === null || typeof body !== 'object') {
        json(res, 400, { ok: false, reason: '请求体必须是 JSON 对象' })
        return
      }
      const patch = body as Record<string, unknown>
      const scope = typeof patch.preset === 'string' ? patch.preset : COMMON
      if (!SCOPE_RE.test(scope)) {
        json(res, 400, { ok: false, reason: `预设作用域名称不合法：${scope}` })
        return
      }

      // 写哪个模块的配置：不写 section 默认 preinject。
      const section = typeof patch.section === 'string' ? patch.section : 'preinject'
      if (section === 'datas') {
        const datasMount = firstDatasMount()
        if (datasMount === undefined) {
          json(res, 200, { ok: false, reason: '未挂载 datas 子模块，无法保存配置' })
          return
        }
        const state = patch.reset === true
          ? await clearDatasBucket(datasMount.root, scope)
          : await setDatasBucket(datasMount.root, scope, patch)
        json(res, 200, { ok: true, state })
        return
      }
      if (section === 'memory') {
        const memoryMount = firstMemoryMount()
        if (memoryMount === undefined) {
          json(res, 200, { ok: false, reason: '未挂载 memory 子模块，无法保存配置' })
          return
        }
        const state = patch.reset === true
          ? await clearMemoryBucket(memoryMount.root, scope)
          : await setMemoryBucket(memoryMount.root, scope, patch)
        json(res, 200, { ok: true, state })
        return
      }
      if (section !== 'preinject') {
        json(res, 400, { ok: false, reason: `未知 section：${section}` })
        return
      }

      const mount = firstMount()
      if (mount === undefined) {
        json(res, 200, { ok: false, reason: '未挂载 preinject 子模块，无法保存配置' })
        return
      }
      const state = patch.reset === true
        ? await clearBucket(mount.root, scope)
        : await setBucket(mount.root, scope, patch)
      json(res, 200, { ok: true, state })
    },
  })

  // dream：看状态 / 立即整理一次。数据取自 memory 子模块登记在进程内的运行面；
  // 没接 dream 时如实回 started:false，不假装。
  register({
    kind: 'exact',
    path: `${PREFIX}/dream`,
    handler: async (req, res) => {
      const mount = firstMemoryMount()
      const runtime = mount?.runtime
      if (req.method === 'GET' || req.method === 'HEAD') {
        json(res, 200, {
          ok: true,
          started: runtime?.run !== undefined,
          running: runtime?.running === true,
          config: runtime?.config ?? null,
          last: runtime?.last ?? null,
          reason: runtime?.run === undefined
            ? '定时器未启动：总开关没开、或宿主重启后还没有任何会话装配过 memory'
            : undefined,
        })
        return
      }
      if (req.method !== 'POST') {
        json(res, 405, { error: 'GET or POST only' })
        return
      }
      if (runtime?.run === undefined) {
        json(res, 400, { ok: false, reason: 'dream 未启用（总开关没开 / 未配模型 / 服务缺席）' })
        return
      }
      try {
        const result = await runtime.run()
        json(res, 200, { ok: result.error === undefined, result: runtime.last ?? result })
      } catch (cause) {
        json(res, 200, { ok: false, reason: cause instanceof Error ? cause.message : String(cause) })
      }
    },
  })

  return () => {
    for (const off of registered.splice(0).reverse()) off()
  }
}

/**
 * 领取一份共享路由租约。宿主行与预设里的每个 roroko-tool 实例都会调用，
 * 但同一 webServer 上只有第一个真正注册路由；所有活跃持有者都会向共用路由
 * 贡献自己的 agentPresets 视图，先卸载的不影响仍在使用的实例，最后一份释放
 * 后三条路由才真正下线（之后可重新注册）。
 * @param server - webServer 服务。
 * @param version - 本包版本，仅供页面显示。
 * @param registry - preset 注册表取用函数。
 * @returns 释放本次持有权的幂等函数。
 */
export function retainStateRoutes(
  server: WebServerLike,
  version: string,
  registry?: () => PresetRegistryLike | undefined,
): () => void {
  const shared = sharedRoutesFor(server)
  const getRegistry = registry ?? (() => undefined)
  shared.registries.add(getRegistry)

  if (shared.holders === 0) {
    try {
      shared.release = registerStateRoutes(server, version, () => {
        for (const lookup of shared.registries) {
          const found = lookup()
          if (found !== undefined) return found
        }
        return undefined
      })
    } catch (error) {
      shared.registries.delete(getRegistry)
      if (shared.holders === 0 && shared.registries.size === 0) {
        sharedRoutesMap().delete(server)
      }
      throw error
    }
  }
  shared.holders += 1

  let released = false
  return () => {
    if (released) return
    released = true
    shared.registries.delete(getRegistry)
    shared.holders -= 1
    if (shared.holders > 0) return
    const release = shared.release
    shared.release = undefined
    sharedRoutesMap().delete(server)
    release?.()
  }
}


