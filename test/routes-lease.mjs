/**
 * 设置页路由共享租约回归测试（node test/routes-lease.mjs）。
 *
 * DSH 0.4.0 的 webServer.register() 对重复的 (kind, path) 直接抛错，而本包同时
 * 存在于 profile 宿主行和各 preset 作用域。这里用会拒绝重复注册的假 webServer
 * 验证：
 *   1. 多个实例只注册一次，不触发 duplicate route
 *   2. 中途某条路由注册失败时自动回滚已注册的前几条，不留半套路由
 *   3. 先释放的实例不撤掉别人还在用的路由，且 surviving 持有者的 registry 仍生效
 *   4. 最后一个释放才真正注销，并且注销后还能重新挂载
 *   5. 不同 webServer 实例之间互不干扰
 */
import { Readable } from 'node:stream'
import { retainStateRoutes } from '../lib/index.mjs'

const problems = []
const check = (ok, message) => {
  if (!ok) problems.push(message)
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${message}`)
}

function makeServer() {
  const active = new Map()
  return {
    active,
    register: (route) => {
      if (active.has(route.path)) throw new Error(`webserver: duplicate ${route.kind} route "${route.path}"`)
      active.set(route.path, route.handler)
      return () => { active.delete(route.path) }
    },
  }
}

const registry = () => undefined

// ── 1. 中途注册失败时回滚已注册路由，且计数回到 0 ──
const partial = makeServer()
const flaky = {
  register: (route) => {
    if (route.path.endsWith('/config')) throw new Error('route occupied by another plugin')
    return partial.register(route)
  },
}
let failed = false
try {
  retainStateRoutes(flaky, '0.2.0', registry)
} catch {
  failed = true
}
check(failed, '底层注册失败时错误照常上抛，不伪装成功')
check(partial.active.size === 0, '中途失败时已注册的前置路由会被完整回滚')

// ── 2. 宿主行 + 预设作用域并存：共持有一份路由 ──
const server = makeServer()
let hostRegistry = { list: async () => [{ id: 'from-host' }] }
const presetRegistry = { list: async () => [{ id: 'from-preset' }] }

const host = retainStateRoutes(server, '0.2.0', () => hostRegistry)
check(server.active.size === 3, '宿主实例注册 state / config / dream 三条路由')

let preset
let secondThrew = false
try {
  preset = retainStateRoutes(server, '0.2.0', () => presetRegistry)
} catch {
  secondThrew = true
}
check(secondThrew === false, '第二个实例不再重复调用 webServer.register')
check(server.active.size === 3, '两个实例并存时路由仍各只有一条')

// ── 3. 不同 webServer 实例互不干扰 ──
const otherServer = makeServer()
const other = retainStateRoutes(otherServer, '0.2.0', registry)
check(otherServer.active.size === 3, '独立 webServer 实例各自注册三套路由，不互相污染')
other()
check(otherServer.active.size === 0 && server.active.size === 3, '释放独立 webServer 不影响原实例')

// ── 4. 释放顺序、registry 交接与幂等性 ──
hostRegistry = undefined
host()
check(server.active.size === 3, '宿主实例先卸载，预设实例还拿着租约时路由保留')
{
  const req = Readable.from([])
  req.method = 'GET'
  let body
  const res = {
    writeHead: () => {},
    end: (text) => { body = JSON.parse(text) },
  }
  await server.active.get('/roroko-tool/state')(req, res)
  check(body !== undefined && body.version === '0.2.0', '宿主卸载后共享路由仍正常响应')
}
host()
check(server.active.size === 3, '同一租约重复释放是幂等的，不会误扣计数')
preset()
check(server.active.size === 0, '最后一个持有者释放后三条路由全部注销')
preset()
check(server.active.size === 0, '已释放的租约不会把计数扣成负数')

// ── 5. 全部释放后可重新注册 ──
const reloaded = retainStateRoutes(server, '0.2.0', registry)
check(server.active.size === 3, '全部释放后可重新注册三条路由')
reloaded()
check(server.active.size === 0, '重新注册的租约也能干净释放')

console.log(problems.length === 0 ? '\n全部通过' : `\n${problems.length} 项未通过`)
process.exit(problems.length === 0 ? 0 : 1)
