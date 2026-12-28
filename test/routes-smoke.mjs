/**
 * 设置页路由冒烟测试（node test/routes-smoke.mjs）
 *
 * 用假 webServer + 假 preset 注册表收下三条路由的 handler，手工喂 req / res：
 *   1. GET  /roroko-tool/state  → 公共桶 / 各 preset 桶 / roster / 生效值 / 文件状态
 *   2. POST /roroko-tool/config → 按 preset 写桶（部分合并、null 删键、reset 删桶）
 *
 * 和 preinject-smoke 一样不碰网络与 DSH 运行时。
 */
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { Readable } from 'node:stream'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { apply } from '../lib/index.mjs'

const root = await mkdtemp(join(tmpdir(), 'roroko-routes-'))
await writeFile(join(root, 'IDENTITY.md'), '# 身份\nROUTE-IDENTITY', 'utf8')
await writeFile(join(root, 'AGENTS.md'), '# 用户\nROUTE-AGENTS', 'utf8')

const problems = []
const check = (ok, message) => {
  if (!ok) problems.push(message)
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${message}`)
}

const routes = new Map()
const sections = new Map()
let registryCalls = 0
const registry = {
  list: async () => {
    registryCalls += 1
    return [
      { id: 'roroko', name: '洛洛可' },
      { id: 'standard', name: '标准' },
      { id: 'duck', name: '小黄鸭', broken: '缺服务' },
    ]
  },
  compositionInventory: async () => [
    { id: 'roroko', rows: [{ moduleName: '@deepseek-ai/dsh-tool-fs' }, { moduleName: '@roroko-tool/dsh-roroko-tool' }] },
    { id: 'standard', rows: [{ moduleName: '@deepseek-ai/dsh-tool-fs' }] },
    { id: 'duck', rows: [] },
  ],
}

const fake = {
  webServer: {
    register: (route) => {
      routes.set(route.path, route.handler)
      return () => {}
    },
  },
  agentPresets: registry,
  systemPrompt: {
    section: (section) => {
      sections.set(section.name, section)
      return () => {}
    },
    getSectionOrder: () => 0,
  },
  effect: (callback) => {
    callback()
    return () => {}
  },
  on: () => () => {},
  inject: (_services, callback) => {
    callback(fake)
    return () => {}
  },
}

apply(fake, { preinject: { root } })
check(routes.size === 3, '注册了 state / config / dream 三条路由')

/** 假 req：能 async 迭代出请求体。 */
function makeReq(method, body) {
  const req = Readable.from(body === undefined ? [] : [Buffer.from(JSON.stringify(body))])
  req.method = method
  return req
}

/** 假 res：收下状态码与 JSON 体。 */
function makeRes() {
  const out = { status: 0, body: undefined }
  return {
    out,
    writeHead: (status) => { out.status = status },
    end: (text) => { out.body = JSON.parse(text) },
  }
}

const call = async (path, method, body) => {
  const res = makeRes()
  await routes.get(path)(makeReq(method, body), res)
  return res.out
}

// ── GET state ──
const state = await call('/roroko-tool/state', 'GET')
check(state.status === 200 && state.body.mounted === true, 'GET state 报已挂载')
check(state.body.root === root, 'GET state 带回身份根')
check(state.body.roster.length === 1 && registryCalls > 0, 'roster 只留挂了本插件的 preset')
check(state.body.roster[0].id === 'roroko', '挂了的 preset 在 roster 里')
check(!state.body.scopes.includes('standard'), '没挂插件的官方 preset 不出现在 scope 集合里')
check(!state.body.scopes.includes('duck'), '没挂插件的 duck 也不出现')
check(state.body.scopes.includes('common') && state.body.scopes.includes('roroko'), 'scope 集合含公共默认与挂了插件的 preset')
check(state.body.effective.common.systemFiles.length === 0, '默认生效清单是空的')

// ── POST config：公共桶 ──
const saved = await call('/roroko-tool/config', 'POST', {
  preset: 'common',
  systemFiles: ['IDENTITY.md', 'NOPE.md'],
  userFiles: ['AGENTS.md'],
})
check(saved.body.ok === true, 'POST config 写公共桶成功')
check(saved.body.state.presets.common.systemFiles.length === 2, '回执带回落盘后的桶')

const readSystem = () => {
  const text = sections.get('deployment:persona-prefix')?.text
  return typeof text === 'function' ? text() : text
}
const read = readSystem()
check(read.includes('ROUTE-IDENTITY') === true, '保存后 provider 立刻读到公共桶内容')
check(read.includes('NOPE') === false, '缺失文件不出现在正文里')

const after = await call('/roroko-tool/state', 'GET')
check(after.body.files.common.system[0].exists === true, '文件状态带存在性')
check(after.body.files.common.system[1].exists === false, '缺失文件被标出来')

// ── POST config：分预设桶，字段级叠加 ──
const specific = await call('/roroko-tool/config', 'POST', {
  preset: 'roroko',
  userFiles: ['IDENTITY.md'],
})
check(specific.body.ok === true, '分预设桶写入成功')
check(specific.body.state.presets.roroko.systemFiles === undefined, '只给了 userFiles，其它字段不落桶')

const merged = await call('/roroko-tool/state', 'GET')
check(merged.body.effective.roroko.userFiles.join() === 'IDENTITY.md', '分预设桶盖住公共桶的同名字段')
check(merged.body.effective.roroko.systemFiles.join() === 'IDENTITY.md,NOPE.md', '没覆盖的字段继续吃公共桶')
check(merged.body.effective.duck === undefined, '没挂插件的 preset 不生成生效值')

// ── null 删键 ──
const dropped = await call('/roroko-tool/config', 'POST', { preset: 'roroko', userFiles: null })
check(dropped.body.state.presets.roroko === undefined, '桶内字段删空后整桶消失（回到跟随继承）')

// ── 非法桶名 / 方法 ──
check((await call('/roroko-tool/config', 'POST', { preset: '../etc' })).status === 400, '非法桶名被挡回 400')
check((await call('/roroko-tool/config', 'GET')).status === 405, '错误方法被挡回 405')
check((await call('/roroko-tool/config', 'POST')).status === 400, '空请求体被挡回 400')

// ── reset 桶 ──
await call('/roroko-tool/config', 'POST', { preset: 'common', systemFiles: ['IDENTITY.md'] })
const cleared = await call('/roroko-tool/config', 'POST', { preset: 'common', reset: true })
check(cleared.body.ok === true && cleared.body.state.presets.common === undefined, 'reset 删掉整桶')
check(readSystem() === '', '桶删掉后系统层不再注入')

// ── 不再有跳闸记录：状态里不该出现 injected 字段/路由 ──
const finalState = await call('/roroko-tool/state', 'GET')
check(finalState.body.injected === undefined, 'GET state 不再返回注入记录')
check(!routes.has('/roroko-tool/reset'), 'reset 路由已下线')
check(routes.size === 3, '只剩 state / config / dream 三条路由')

// ── 没挂 memory 时的诚实回执 ──
check(finalState.body.memory?.mounted === false, '没挂 memory 时 memory.mounted 是 false')
const noMemory = await call('/roroko-tool/config', 'POST', { preset: 'common', section: 'memory', enabled: true })
check(noMemory.body.ok === false, '没挂 memory 时写 memory 桶被如实拒掉')
const noDream = await call('/roroko-tool/dream', 'GET')
check(noDream.body.ok === true && noDream.body.started === false, 'dream 未启动时 GET 如实回 started:false')
check((await call('/roroko-tool/dream', 'POST')).status === 400, 'dream 未启用时手动触发被挡回 400')

await rm(root, { recursive: true, force: true })
console.log(problems.length === 0 ? '\n全部通过' : `\n${problems.length} 项未通过`)
process.exit(problems.length === 0 ? 0 : 1)
