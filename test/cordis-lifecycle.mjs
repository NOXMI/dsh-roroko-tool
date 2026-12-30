/**
 * 真实 Cordis 生命周期冒烟（node test/cordis-lifecycle.mjs）。
 *
 * 不连接桌面 DSH、不写任何 profile：只用项目 devDependencies 里的
 * @deepseek-ai/cordis@4.3.0 起一个内存根 Context，提供最小假服务，验证
 * roroko-tool 的真实 ctx.inject()/scope.effect() 在「宿主 + 第二个实例」同时
 * 挂载时只注册一份路由，并且按 Cordis fiber 的释放顺序正确交接租约。
 */
import { Context } from '@deepseek-ai/cordis'
import * as roroko from '../lib/index.mjs'

const problems = []
const check = (ok, message) => {
  if (!ok) problems.push(message)
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${message}`)
}

const active = new Map()
const server = {
  register: (route) => {
    if (active.has(route.path)) throw new Error(`webserver: duplicate ${route.kind} route "${route.path}"`)
    active.set(route.path, route.handler)
    return () => { active.delete(route.path) }
  },
}
const registry = {
  list: async () => [],
  compositionInventory: async () => [],
}

const root = new Context()
root.provide('webServer', server)
root.provide('agentPresets', registry)

const errors = []
root.on('internal/error', (error) => { errors.push(error) })

const host = root.plugin(roroko, {})
await host.await?.()
check(active.size === 3, '真实 Cordis：宿主实例挂载后注册三条路由')

const preset = root.plugin(roroko, {})
await preset.await?.()
check(active.size === 3, '真实 Cordis：第二个实例同时挂载不重复注册、不抛 duplicate route')
check(errors.length === 0, '真实 Cordis：两个实例挂载过程无内部错误')

await host.dispose()
check(active.size === 3, '真实 Cordis：宿主 fiber 释放后，第二实例租约仍保住路由')

await preset.dispose()
check(active.size === 0, '真实 Cordis：最后一个 fiber 释放后三条路由全部注销')

const reloaded = root.plugin(roroko, {})
await reloaded.await?.()
check(active.size === 3, '真实 Cordis：释放后重新挂载可再次注册')
await reloaded.dispose()
check(active.size === 0, '真实 Cordis：重新挂载的 fiber 也能干净释放')

await root.fiber.dispose()
console.log(problems.length === 0 ? '\n全部通过' : `\n${problems.length} 项未通过`)
process.exit(problems.length === 0 ? 0 : 1)
