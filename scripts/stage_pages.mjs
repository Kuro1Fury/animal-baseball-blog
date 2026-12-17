// Stage the VitePress build under /animal-baseball/ and add a minimal root placeholder
// for the future personal homepage at kuro1fury.com.
import fs from 'node:fs'
import path from 'node:path'

const dist = path.resolve('docs/.vitepress/dist')
const project = 'animal-baseball'
const stage = dist + '.stage'

if (fs.existsSync(stage)) fs.rmSync(stage, { recursive: true, force: true })
fs.mkdirSync(stage, { recursive: true })
for (const entry of fs.readdirSync(dist)) {
  fs.renameSync(path.join(dist, entry), path.join(stage, entry))
}
fs.mkdirSync(dist, { recursive: true })
fs.renameSync(stage, path.join(dist, project))

const rootHtml = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Kuro1fury</title>
<meta name="description" content="Kuro1fury 个人主页（筹备中）与项目入口">
<style>
  :root { --bg:#16241f; --panel:#213a30; --ink:#f4efe2; --muted:#b8c7b9; --gold:#e3b24f; --line:#3b5a4a; }
  * { box-sizing: border-box; }
  html, body { margin: 0; min-height: 100%; }
  body {
    min-height: 100vh; display: grid; place-items: center; padding: 32px 20px;
    background: radial-gradient(120% 90% at 50% 0%, #243f33 0%, var(--bg) 62%);
    color: var(--ink); font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Helvetica Neue", Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  main { width: 100%; max-width: 620px; }
  .eyebrow { margin: 0 0 10px; font: 600 11px/1.4 ui-monospace, Menlo, monospace; letter-spacing: .18em; color: var(--gold); }
  h1 { margin: 0 0 10px; font-size: clamp(34px, 7vw, 52px); font-weight: 700; letter-spacing: -.02em; }
  .lead { margin: 0 0 28px; color: var(--muted); font-size: 15px; line-height: 1.75; }
  a.card {
    display: block; padding: 20px 22px; border: 1px solid var(--line); border-radius: 16px;
    background: color-mix(in srgb, var(--panel) 82%, transparent); color: var(--ink); text-decoration: none;
    box-shadow: 0 10px 30px rgba(0,0,0,.18); transition: transform .18s ease, border-color .18s ease;
  }
  a.card:hover { transform: translateY(-2px); border-color: var(--gold); }
  .tag { display: inline-block; margin-bottom: 8px; padding: 3px 8px; border: 1px solid color-mix(in srgb, var(--gold) 45%, transparent);
    border-radius: 999px; font: 600 10px/1 ui-monospace, Menlo, monospace; letter-spacing: .1em; color: var(--gold); }
  strong { display: block; font-size: 20px; margin-bottom: 6px; }
  .desc { display: block; color: var(--muted); font-size: 13.5px; line-height: 1.7; }
  .foot { margin-top: 18px; color: var(--muted); font-size: 12px; opacity: .8; }
</style>
</head>
<body>
<main>
  <p class="eyebrow">KURO1FURY.COM</p>
  <h1>Kuro1fury</h1>
  <p class="lead">个人主页筹备中。在此之前，这里先作为项目入口。</p>
  <a class="card" href="/animal-baseball/">
    <span class="tag">PROJECT</span>
    <strong>Animal Baseball v2</strong>
    <span class="desc">暖阳手办球场 · 真 3D 动物棒球 —— 项目介绍、每日更新、进度看板、媒体库与开发档案 →</span>
  </a>
  <p class="foot">Animal Baseball 项目站：kuro1fury.com/animal-baseball/</p>
</main>
</body>
</html>
`
fs.writeFileSync(path.join(dist, 'index.html'), rootHtml)
// Keep a root 404 pointing to the placeholder while unknown paths get a clear landing.
fs.writeFileSync(path.join(dist, '404.html'), `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=/"><title>Kuro1fury</title></head><body><a href="/">返回 Kuro1fury</a></body></html>`)
console.log('staged:', fs.readdirSync(dist).join(', '))
