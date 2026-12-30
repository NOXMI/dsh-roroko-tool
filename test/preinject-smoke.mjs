/**
 * preinject 冒烟测试（node test/preinject-smoke.mjs）
 *
 * 用假的 cordis Context 驱动真实构建产物，验证：
 *   1. section 注册到 deployment:persona-prefix，文本只是宏
 *   2. 四层链：默认 ← 接线 config ← 公共桶 ← 分 preset 桶，逐字段回落
 *   3. 覆盖层与注入文件都是每次现读：改完立刻生效，不重挂载
 *   4. 用户层注入带签名、追加在本批用户消息之后、每会话一次
 *   5. 空清单 = 不注入且不留判重痕；缺文件静默跳过；首尾由文件自带
 *
 * 系统段的 provider 靠 scope 登记簿选桶，假 ctx 造不出真 scope，所以分桶的
 * 断言走用户段（preset id 直接来自 session header）+ resolveEffective 直调。
 */
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { apply, resolveEffective, readState, DEFAULTS, matchesSuppress } from '../lib/index.mjs'

const IDENTITY = '# 身份\n身份标记：TEST-IDENTITY-1'
const AGENTS = '# 用户\n指令标记：TEST-AGENTS-1'
const EXTRA = '# 额外\n标记：TEST-EXTRA-1'

const root = await mkdtemp(join(tmpdir(), 'roroko-pre-'))
await writeFile(join(root, 'IDENTITY.md'), IDENTITY, 'utf8')
await writeFile(join(root, 'AGENTS.md'), AGENTS, 'utf8')
await writeFile(join(root, 'EXTRA.md'), EXTRA, 'utf8')
process.env.DSH_HOME = root

const problems = []
const check = (ok, message) => {
  if (!ok) problems.push(message)
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${message}`)
}

/** 写覆盖层：`{ presets: { common: {...}, roroko: {...} } }`。 */
async function writeState(presets) {
  await mkdir(join(root, 'state'), { recursive: true })
  await writeFile(join(root, 'state', 'preinject.json'), JSON.stringify({ presets }), 'utf8')
}

/** 假 ctx：section / 变量 / 监听器各自可查。 */
function makeFake(extras = {}) {
  const sections = new Map()
  const variables = new Map()
  const listeners = new Map()
  const fake = {
    sections,
    variables,
    listeners,
    webServer: { register: () => () => {} },
    ...extras,
    systemPrompt: {
      variable: (name, provider) => {
        variables.set(name, provider)
        return () => {}
      },
      section: (section) => {
        sections.set(section.name, section)
        return () => {}
      },
      getSectionOrder: (name) => ({ DEPLOYMENT_PERSONA_PREFIX: 0, HARNESS_IDENTITY: -1000 })[name],
    },
    effect: (callback) => {
      callback()
      return () => {}
    },
    on: (event, listener) => {
      listeners.set(event, listener)
      return () => {}
    },
    inject: (_services, callback) => {
      callback(fake)
      return () => {}
    },
  }
  return fake
}

const decide = async () => ({ kind: 'enter', messages: [] })
/** 带一条用户消息的决策：注入必须落在它后面。 */
const withUser = async () => ({ kind: 'enter', messages: [{ role: 'user', marker: 'USER-MSG' }] })

/** 会话（preset id 由 header 决定）。 */
const session = (id, agentPreset) => ({ agent: { session: { id, header: { agentPreset } } } })

function boot(config = {}, extras = {}) {
  const fake = makeFake(extras)
  apply(fake, { preinject: { root, ...config } })
  const section = fake.sections.get('deployment:persona-prefix')
  return {
    system: (context) => (typeof section?.text === 'function' ? section.text(context) : section?.text),
    preStep: fake.listeners.get('agent/pre-step'),
    created: fake.listeners.get('agent/created'),
    selected: fake.listeners.get('agent-preset/selected'),
    assemble: fake.listeners.get('system-prompt/assemble'),
    section,
    harness: fake.sections.get('harness:identity'),
  }
}

// ── 1. section 结构 ──
const base = boot()
check(base.section !== undefined, '注册了 deployment:persona-prefix')
check(typeof base.section?.text === 'function', 'section text 是动态回调，每次装配现读')
check(base.section?.interpolate === false, 'section 关闭变量插值，防止人设里的 {{}} 触发 0.4.0 严格校验失败')
check(base.section?.order === 0, 'section order 走 getSectionOrder')
check(base.harness !== undefined && base.harness.text === '', 'harness:identity 被空段顶掉')

// ── 2. 什么都不写 = 什么都不注入 ──
check(base.system() === '', '没有覆盖层时系统层不注入')
const empty = await base.preStep?.(session('s-empty', 'roroko'), decide)
check(empty?.messages?.length === 0, '没有覆盖层时用户层不注入')

// ── 3. 公共桶立刻生效 ──
await writeState({ common: { systemFiles: ['IDENTITY.md'], userFiles: ['AGENTS.md'] } })
check(base.system()?.includes('TEST-IDENTITY-1') === true, '写完公共桶系统层立刻现读')

await writeFile(join(root, 'IDENTITY.md'), '# 身份\n身份标记：TEST-IDENTITY-2', 'utf8')
check(base.system()?.includes('TEST-IDENTITY-2') === true, '改文件后系统层跟着变（不重挂载）')

// ── 4. 用户层注入落在用户消息之后 ──
const out = await base.preStep?.(session('s-a', 'roroko'), withUser)
const text = out?.messages?.[1]?.content?.[0]?.text ?? ''
check(out?.kind === 'enter' && out?.messages?.length === 2, '注入了一条 user 消息')
check(out?.messages?.[0]?.marker === 'USER-MSG', '注入消息追加在用户消息之后')
check(text.includes('TEST-AGENTS-1'), '消息内容来自用户层清单')
check(text === '# 用户\n指令标记：TEST-AGENTS-1', '用户层是纯拼接：不加签名、不加壳')
check(out?.messages?.[1]?.source?.kind === 'roroko-preinject', '消息 source 用生产者自有 kind')

const again = await base.preStep?.(session('s-a', 'roroko'), withUser)
check(again?.messages?.length === 1, '同一会话第二次不再重复注入')

// ── 5. 分预设桶：叠在公共桶之上，字段级 ──
await writeState({ common: { systemFiles: ['IDENTITY.md'], userFiles: ['AGENTS.md'] }, roroko: { userFiles: ['EXTRA.md'] } })
const scoped = await base.preStep?.(session('s-b', 'roroko'), decide)
const scopedText = scoped?.messages?.[0]?.content?.[0]?.text ?? ''
check(scopedText.includes('TEST-EXTRA-1'), '分预设桶盖住公共桶的同名字段')
check(scopedText.includes('TEST-AGENTS-1') === false, '被盖掉的清单不再出现在用户层')

const other = await base.preStep?.(session('s-c', 'someone-else'), decide)
const otherText = other?.messages?.[0]?.content?.[0]?.text ?? ''
check(otherText.includes('TEST-AGENTS-1'), '别的 preset 仍吃公共桶')
check(otherText.includes('TEST-EXTRA-1') === false, '分预设桶不会漏到别的 preset')

// ── 6. 四层链：接线 config 夹在默认和公共桶之间 ──
const wired = boot({ systemFiles: ['EXTRA.md'], userFiles: ['IDENTITY.md'] })
await writeState({ common: { userFiles: ['AGENTS.md'] } })
const wiredState = readState(root)
const effective = resolveEffective({ systemFiles: ['EXTRA.md'], userFiles: ['IDENTITY.md'] }, wiredState, undefined)
check(effective.systemFiles.join() === 'EXTRA.md', '公共桶没覆盖时用接线 config 的系统层')
check(effective.userFiles.join() === 'AGENTS.md', '公共桶覆盖后接线 config 让位')
check(DEFAULTS.systemFiles.length === 0, '内置默认是空清单')
check(wired.system()?.includes('TEST-EXTRA-1') === true, '接线 config 的系统层会真的注入')

// ── 7. 空清单 = 显式清空，且不留判重痕 ──
await writeState({ common: { userFiles: [] } })
const skipped = await base.preStep?.(session('s-d', 'roroko'), decide)
check(skipped?.messages?.length === 0, '用户清单为空时不注入')
await writeState({ common: { userFiles: ['AGENTS.md'] } })
const recovered = await base.preStep?.(session('s-d', 'roroko'), decide)
check(recovered?.messages?.length === 1, '清单补回来后同一会话仍会注入（空清单没留判重痕）')

// ── 8. 首尾由文件自己带，注入侧一个字都不加 ──
await writeFile(join(root, 'FRAMED.md'), '<system-reminder>\n\n# 用户\nFRAMED-1\n\n</system-reminder>', 'utf8')
await writeState({ common: { userFiles: ['FRAMED.md'] } })
const framed = await base.preStep?.(session('s-e', 'roroko'), decide)
const framedText = framed?.messages?.[0]?.content?.[0]?.text ?? ''
check(framedText.startsWith('<system-reminder>') && framedText.endsWith('</system-reminder>'), '文件里写的首尾原样带进消息')
check(!framedText.includes('[roroko-preinject]'), '注入侧不再加签名行')

// ── 9. 缺文件静默跳过 ──
await writeState({ common: { systemFiles: ['NOPE.md', 'IDENTITY.md'], userFiles: ['NOPE.md', 'AGENTS.md'] } })
check(base.system()?.includes('TEST-IDENTITY-2') === true, '系统清单里缺的文件静默跳过，其余照读')
const partial = await base.preStep?.(session('s-f', 'roroko'), decide)
check((partial?.messages?.[0]?.content?.[0]?.text ?? '').includes('TEST-AGENTS-1'), '用户清单里缺的文件静默跳过')

// ── 10. 绝对路径 ──
await writeState({ common: { systemFiles: [join(root, 'EXTRA.md')] } })
check(base.system()?.includes('TEST-EXTRA-1') === true, '绝对路径原样用')

// ── 11. 新会话首装配：靠 agent/created 拿到 preset，不必等 pre-step ──
// step 的顺序是 assemble → pre-step，只听 pre-step 会让新会话第一轮系统段是空的
await writeState({ common: { systemFiles: ['IDENTITY.md'] }, roroko: { systemFiles: ['EXTRA.md'] } })
const fresh = boot()
check((fresh.system() ?? '').includes('TEST-EXTRA-1') === false, '没拿到 preset 时只吃公共桶')
await fresh.created?.({ agent: { session: { id: 's-new', header: { agentPreset: 'roroko' } } } })
check((fresh.system() ?? '').includes('TEST-EXTRA-1') === true, 'agent/created 之后首装配就能取到分预设桶')

// ── 11b. Web 的「先建会话 → select 目标 preset」：新实例错过 agent/created ──
// 0.2.2 的 select 会 recompose 出新实例，靠选择事件补上 preset，首轮才不空。
const switched = boot()
check((switched.system() ?? '').includes('TEST-EXTRA-1') === false, 'select 之前只吃公共桶')
await switched.selected?.('s-new', 'roroko')
check((switched.system() ?? '').includes('TEST-EXTRA-1') === true, 'agent-preset/selected 之后首装配就能取到分预设桶')

// header 仍是建会话时的旧 preset；select 后再跑 pre-step 不能把选择打回去
await switched.preStep?.(session('s-new', 'someone-else'), decide)
check((switched.system() ?? '').includes('TEST-EXTRA-1') === true, 'select 之后 pre-step 不会把 preset 打回 header')

// ── 11c. 重启恢复会话：header 是旧值、进程内没触发过 select，靠 0.4.0 presetForSession 读回真实 preset ──
const resumed = boot({}, {
  agentPresets: {
    list: async () => [],
    presetForSession: (s) => (s?.id === 's-resumed' ? 'roroko' : null),
  },
})
const resumedSession = { id: 's-resumed', header: { agentPreset: 'someone-else' } }
check((resumed.system({ session: resumedSession }) ?? '').includes('TEST-EXTRA-1') === true, '重启恢复会话时通过 agentPresets.presetForSession 取到真实 preset')

// ── 11d. 无 agentPresets 服务时的兜底：从 snapshotEvents 读最新选择事件 ──
const snapshotFallback = boot()
const snapshotSession = {
  id: 's-snap',
  header: { agentPreset: 'someone-else' },
  snapshotEvents: () => [
    { type: 'agent-preset/selected', data: { agentPreset: 'other' } },
    { type: 'agent-preset/selected', data: { agentPreset: 'roroko' } },
  ],
}
check((snapshotFallback.system({ session: snapshotSession }) ?? '').includes('TEST-EXTRA-1') === true, '无 presetForSession 时回退到 snapshotEvents 取最新选择事件')

// ── 12. 按名抹掉系统段（默认抹 @文件引用说明） ──
const assembly = {
  sections: [
    { name: 'deployment:persona-prefix', text: 'X' },
    { name: 'context:file-reference', text: 'Tokens prefixed with @ ...' },
    { name: 'harness:identity', text: '' },
    { name: 'tool:read', text: 'Use the read tool ...' },
    { name: 'tool:web_fetch', text: 'Fetch an exact URL ...' },
    { name: 'ui:deliverable-file-references', text: 'Prefer showing the primary results ...' },
    { name: 'harness:source', text: 'The runtime context names the ... checkout.' },
    { name: 'app:web-surface', text: 'You are interacting with the user through ... URL.' },
    { name: 'context:skills', text: 'SKILLS-REMAIN' },
  ],
  contexts: [],
  tools: [],
  variables: {},
}
const strip = fresh.assemble
const next = async () => assembly
const afterDefault = await strip?.(assembly, {}, next)
const survivors = (afterDefault?.sections ?? []).map(s => s.name)
check(survivors.includes('context:file-reference') === false, '默认抹掉 context:file-reference')
check(survivors.some(name => name.startsWith('tool:')) === false, '默认抹掉整族 tool:* 说明段')
check(survivors.includes('ui:deliverable-file-references') === false, '默认抹掉 ui:deliverable-file-references')
check(survivors.includes('harness:source') === false, '默认抹掉 harness:source')
check(survivors.includes('app:web-surface') === false, '默认抹掉 app:web-surface')
check(survivors.includes('deployment:persona-prefix') === true, '人设段不动')
check(survivors.includes('context:skills') === true, '其他人的段一个不误伤')

const noStrip = boot({ suppressSections: [] })
const afterNone = await noStrip.assemble?.(assembly, {}, next)
check(afterNone?.sections?.some(s => s.name === 'context:file-reference') === false, '内置抹除不能靠清空清单取消')

const addMore = boot({ suppressSections: ['harness:identity'] })
const afterMore = await addMore.assemble?.(assembly, {}, next)
check(
  afterMore?.sections?.some(s => s.name === 'harness:identity') === false
  && afterMore?.sections?.some(s => s.name === 'deployment:persona-prefix') === true,
  '清单是叠加：只多抹点名的段',
)
check(matchesSuppress('tool:bash', ['tool:*']) && matchesSuppress('tool:read', ['tool:read']), '通配与前缀匹配口径')
check(matchesSuppress('toolkit:x', ['tool:*']) === false && matchesSuppress('tool:bash', ['tool']) === false, '通配不误伤、非通配是精确等值')

await rm(root, { recursive: true, force: true })
console.log(problems.length === 0 ? '\n全部通过' : `\n${problems.length} 项未通过`)
process.exit(problems.length === 0 ? 0 : 1)
