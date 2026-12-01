import { readFile, writeFile, mkdir, cp } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
const root = fileURLToPath(new URL('../', import.meta.url))
const app = await readFile(path.join(root, 'app/app.vue'), 'utf8')
const template = app.match(/<template>([\s\S]*?)<\/template>/)?.[1]
if (!template || /\bv-(if|for|bind|on)\b|\{\{/.test(template)) throw new Error('Preview requires a static Vue template; update preview rendering if bindings are added.')
const dist = path.join(root, 'preview-dist')
await mkdir(dist, { recursive: true })
await cp(path.join(root, 'public'), dist, { recursive: true })
await cp(path.join(root, 'app/assets/main.css'), path.join(dist, 'main.css'))
await cp(path.join(root, 'app/utils/workflow.mjs'), path.join(dist, 'workflow.mjs'))
await cp(path.join(root, 'app/utils/isolation.mjs'), path.join(dist, 'isolation.mjs'))
await cp(path.join(root, 'app/utils/doors.mjs'), path.join(dist, 'doors.mjs'))
await writeFile(path.join(dist, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="An exploration of AI native software development. Human direction, independent agents, and deliberate boundaries."><title>Flok — Agents move. You steer.</title><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/main.css"></head><body>${template}<script type="module">import { mountWorkflow } from '/workflow.mjs'; import { mountIsolation } from '/isolation.mjs'; import { mountDoors } from '/doors.mjs'; mountWorkflow(document); mountIsolation(document); mountDoors(document);</script></body></html>`)
console.log('Built dependency-free preview from app/app.vue → preview-dist/')
// Also produce a file that can be opened directly without localhost or a module loader.
const css = await readFile(path.join(root, 'app/assets/main.css'), 'utf8')
const script = (await Promise.all(['workflow', 'isolation', 'doors'].map(async name => (await readFile(path.join(root, `app/utils/${name}.mjs`), 'utf8')).replace(/^export /gm, '')))).join('\n')
const goose = (await readFile(path.join(root, 'public/images/flock.png'))).toString('base64')
const favicon = (await readFile(path.join(root, 'public/favicon.svg'))).toString('base64')
const html = await readFile(path.join(dist, 'index.html'), 'utf8')
let standalone = html
  .replace('<link rel="stylesheet" href="/main.css">', () => `<style>${css}</style>`)
  .replace('/favicon.svg', () => `data:image/svg+xml;base64,${favicon}`)
  .replace('/images/flock.png', () => `data:image/png;base64,${goose}`)
  .replace(/<script type="module">[\s\S]*?<\/script>/, () => `<script>${script}\nmountWorkflow(document); mountIsolation(document); mountDoors(document);</script>`)
for (const match of [...standalone.matchAll(/src="(\/images\/(?:logos|agents)\/[^"\s]+)"/g)]) {
  const assetPath = match[1]
  const data = await readFile(path.join(root, 'public', assetPath))
  const mime = assetPath.endsWith('.svg') ? 'image/svg+xml' : 'image/png'
  standalone = standalone.replaceAll(assetPath, `data:${mime};base64,${data.toString('base64')}`)
}
await writeFile(path.join(root, 'flok-preview.html'), standalone)
console.log('Built standalone preview → flok-preview.html (open directly in a browser)')
