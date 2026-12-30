/**
 * @roroko-tool/dsh-roroko-tool —— 洛洛可全家桶。
 *
 * 设计：**一个插件、一行声明**，子模块在包内按需挂载，不对外暴露子路径。
 *
 *   preset 里只写：
 *     - id: roroko-tool
 *       name: '@roroko-tool/dsh-roroko-tool'
 *       config: { preinject: { … } }
 *
 * 每个子模块用 ctx.inject(['服务'], scope => mount(scope, cfg)) 起独立子 fiber：
 * 某个服务缺席只会让那个子模块不激活，不拖累兄弟模块，也不用静态 inject 求并集。
 *
 * 子模块只在配置桶**存在**时才挂载：bundle 层那条不带 config 的宿主行因此什么
 * 模块都不挂（否则会在全局 scope 抢 persona 位，与 prompt registry 冲突）。
 *
 * 宿主职责：webServer 可用时挂三条设置页数据路由（/roroko-tool/state、/config、
 * /dream），与子模块互不依赖。宿主行与各预设作用域会同时加载本模块，路由走
 * routes.ts 的共享引用计数租约，同一 webServer 上只注册一次。
 */
import type { Context } from '@deepseek-ai/cordis'
import z from '@deepseek-ai/schemastery'
import { mount as mountPreinject, type PreinjectConfig } from './preinject.js'
import { mount as mountDatas, type DatasConfig } from './datas/index.js'
import { mount as mountMemory, type MemoryConfig } from './memory/index.js'
import { retainStateRoutes, type WebServerLike, type PresetRegistryLike } from './routes.js'

export { DEFAULTS, resolveEffective } from './preinject.js'
export { COMMON, readState, resolveBucket, setBucket, clearBucket } from './presets.js'
export {
  AUTOINJECT_DEFAULTS, DEFAULT_DB_PATH, cleanAutoinject, datasStateFile, datasWiring,
  readDatasState, resolveDatas, setDatasBucket, clearDatasBucket,
} from './datas/presets.js'
export {
  COMMON as MEMORY_COMMON, DEFAULT_MEMORY_DB_PATH, DEFAULT_OWNER, clearMemoryBucket,
  memoryStateFile, memoryWiring, readMemoryState, resolveMemory, setMemoryBucket,
} from './memory/presets.js'
export {
  DREAM_DEFAULTS, DREAM_SKIP_KINDS, buildDreamTask, diffReflected, normalizeDreamConfig, pickQueue,
} from './memory/dream-form.js'
export {
  escapeLike, fmtCst, normalizeAdd, normalizeReflect, resolveRange, splitKeywords,
} from './memory/form.js'
// 取料纯逻辑（不碰库、不碰 DSH 运行时）：给离线冒烟测试用。
export { TABLES, fmtLastUsed, pickCandidates, renderQuery, scoreRow, splitKws } from './datas/query-form.js'
// state 的读写两侧（吃 db + now，不碰 DSH 运行时）：真库冒烟用。
export { runStateSnap, runStateUpdate } from './datas/state.js'
// 时间口径：写侧 CST、读侧显式 +08:00（fmtCst 已由 memory/form 转出，这里只补另外两个）。
export { cstDate, parseCstStamp } from './time.js'
// 段名匹配（尾部 * 走前缀匹配）：设置页与冒烟测试共用同一口径。
export { matchesSuppress } from './preinject.js'
// 共享路由租约：供回归测试与多实例验证直接调用。
export { retainStateRoutes } from './routes.js'

export const name = 'roroko-tool'

/** 子模块配置：schema 化之后，Plugins 页才有本插件自己的页面与表单。 */
export const Config: z<RorokoToolConfig> = z.object({
  preinject: z.union([
    z.boolean(),
    z.object({
      root: z.string().description('数据根目录（默认 $DSH_HOME/roroko）'),
      systemFiles: z.array(z.string()).description('系统提示词文件列表'),
      userFiles: z.array(z.string()).description('首轮用户消息文件列表'),
      suppressSections: z.array(z.string()).description('额外屏蔽的系统段名（默认已屏蔽 context:file-reference 与 tool:*）'),
      suppressHarnessIdentity: z.boolean().description('屏蔽官方默认身份开场白'),
    }),
  ]).description('上下文注入子模块（可在设置页按预设单独覆盖）'),
  datas: z.union([
    z.boolean(),
    z.object({
      enabled: z.boolean().description('false 时不挂载本模块（与设置页启用开关独立）'),
      root: z.string().description('数据根目录（默认 $DSH_HOME/roroko）'),
      dbPath: z.string().description('soul.db 路径（默认 /var/www/api/database/soul.db）'),
      autoinject: z.object({
        rounds: z.boolean().description('按轮次触发'),
        every: z.number().description('每 N 轮注一次'),
        afterTool: z.boolean().description('调用素材工具后触发'),
        minGap: z.number().description('两次注入之间至少间隔 N 轮'),
      }).description('状态短条自动注入'),
    }),
  ]).description('素材库子模块：roroko_datas_* 四把工具 + 状态自动注入'),
  memory: z.union([
    z.boolean(),
    z.object({
      enabled: z.boolean().description('false 时不挂载本模块（与设置页启用开关独立）'),
      root: z.string().description('数据根目录（默认 $DSH_HOME/roroko）'),
      dbPath: z.string().description('记忆库路径（默认 /var/www/api/database/roroko_memory.db）'),
      owner: z.string().description('记忆分区标识 Owner（默认 dev；仅小写字母、数字及 . _ -）'),
      dream: z.object({
        enabled: z.boolean().description('定时反思总开关'),
        intervalMs: z.number().description('间隔毫秒（默认 4 小时）'),
        batch: z.number().description('单次整理条数（默认 20）'),
        provider: z.string().description('起会话用的 provider（空 = 每次跳过）'),
        model: z.string().description('起会话用的模型（空 = 每次跳过）'),
        preset: z.string().description('用哪个 preset 起会话（空 = 该部署的默认）'),
        cwd: z.string().description('会话工作目录（空 = 进程 cwd）'),
      }).description('定时反思（Dream）'),
    }),
  ]).description('记忆子模块：roroko_mem_* 四把工具 + Dream 定时反思'),
}) as z<RorokoToolConfig>
/** 本包版本（设置页显示用，与 package.json 保持同步）。 */
export const version = '0.2.0'

/** 插件配置：一层桶对应一个子模块；桶设成 false 即不挂载。 */
export interface RorokoToolConfig {
  preinject?: PreinjectConfig | boolean
  datas?: DatasConfig | boolean
  memory?: MemoryConfig | boolean
  // onahole?: OnaholeConfig | boolean
}

interface InjectSurface {
  inject(services: string[], callback: (scope: Context) => void): unknown
}

/**
 * 跨 scope 的服务句柄：playest scope 是独立子 fiber，agent / session 注册表那类
 * 全局服务在里面不一定看得见 —— dream 要起会话，只能由 profile 层这一侧先握在手里
 * 再交给子模块。晚到也没关系：inject 的回调会在服务就绪时补上。
 */
export interface AgentServices {
  agents?: unknown
  sessions?: unknown
  presets?: unknown
}

/**
 * 插件入口。
 * @param ctx - 本行插件所在的上下文（profile 层或 preset scope）。
 * @param config - 见 {@link RorokoToolConfig}。
 */
export function apply(ctx: Context, config: RorokoToolConfig = {}): void {
  const surface = ctx as unknown as InjectSurface
  /** preset 注册表：晚到也没关系，路由按"拿得到就列"处理。 */
  let registry: PresetRegistryLike | undefined
  /** dream 要的服务句柄（见 {@link AgentServices}）。 */
  const services: AgentServices = {}

  surface.inject(['agentPresets'], (scope) => {
    const service = (scope as unknown as { agentPresets: PresetRegistryLike }).agentPresets
    ;(scope as unknown as { effect(fn: () => unknown, label?: string): unknown })
      .effect(() => {
        registry = service
        services.presets = service
        return () => { registry = undefined; services.presets = undefined }
      }, 'roroko-tool: preset 注册表')
  })

  // dream 起会话要用的两个服务。缺席只让 dream 不启动，工具照常。
  surface.inject(['agents', 'sessions'], (scope) => {
    const bag = scope as unknown as { agents?: unknown; sessions?: unknown }
    ;(scope as unknown as { effect(fn: () => unknown, label?: string): unknown })
      .effect(() => {
        services.agents = bag.agents
        services.sessions = bag.sessions
        return () => { services.agents = undefined; services.sessions = undefined }
      }, 'roroko-tool: agent 服务')
  })

  surface.inject(['webServer'], (scope) => {
    const server = (scope as unknown as { webServer: WebServerLike }).webServer
    ;(scope as unknown as { effect(fn: () => unknown, label?: string): unknown })
      .effect(() => retainStateRoutes(server, version, () => registry), 'roroko-tool: 设置页路由')
  })

  const preinject = config.preinject
  if (preinject !== undefined && preinject !== false && (preinject === true || preinject.enabled !== false)) {
    surface.inject(['systemPrompt'], (scope) => {
      mountPreinject(scope, preinject === true ? {} : preinject, () => registry)
    })
  }

  // 素材库：tools 服务缺席时只有本模块不激活，不拖累 preinject。
  const datas = config.datas
  if (datas !== undefined && datas !== false && (datas === true || datas.enabled !== false)) {
    surface.inject(['tools'], (scope) => {
      mountDatas(scope, datas === true ? {} : datas, () => registry)
    })
  }

  // 记忆：同上。dream 要的那几个服务在 mount 内部另起子 fiber 取，缺席只让
  // 定时器不启动 —— 四把工具照常注册。
  const memory = config.memory
  if (memory !== undefined && memory !== false && (memory === true || memory.enabled !== false)) {
    surface.inject(['tools'], (scope) => {
      mountMemory(scope, memory === true ? {} : memory, () => services)
    })
  }
}



