// Stage the VitePress build under /animal-baseball/ and add a minimal root placeholder
// for the future personal homepage at kuro1fury.com. Legacy root paths (and the old
// /animal-baseball-blog/ prefix) redirect to the prefixed project site.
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

const projectDir = path.join(dist, project)
const redirectPage = (target) => `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>跳转中 · Animal Baseball v2</title>
<meta http-equiv="refresh" content="0; url=${target}">
<link rel="canonical" href="${target}">
</head>
<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#16241f;color:#f4efe2;font-family:-apple-system,BlinkMacSystemFont,'PingFang SC',sans-serif">
<p>正在前往 <a style="color:#e3b24f" href="${target}">${target}</a></p>
<script>location.replace(${JSON.stringify(target)} + location.search + location.hash);</script>
</body>
</html>
`

// 1) Legacy aliases for top-level project categories: /changelog/ -> /animal-baseball/changelog/
for (const entry of fs.readdirSync(projectDir, { withFileTypes: true })) {
  if (!entry.isDirectory() || entry.name === 'assets' || entry.name === 'public') continue
  const aliasDir = path.join(dist, entry.name)
  if (fs.existsSync(aliasDir)) continue
  fs.mkdirSync(aliasDir, { recursive: true })
  fs.writeFileSync(path.join(aliasDir, 'index.html'), redirectPage(`/${project}/${entry.name}/`))
}

// 2) Root placeholder for the future personal homepage, with prefixed project links.
const quickLinks = [
  ['项目介绍', '/animal-baseball/project/'],
  ['每日更新', '/animal-baseball/changelog/'],
  ['进度', '/animal-baseball/progress/'],
  ['媒体库', '/animal-baseball/media/'],
  ['研发看板', '/animal-baseball/factory/'],
  ['玩家手册', '/animal-baseball/guide/player-manual'],
]
const rootHtml = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Kurofury</title>
<meta name="description" content="Kurofury 个人主页（筹备中）与项目入口">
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
  main { width: 100%; max-width: 640px; }
  .eyebrow { margin: 0 0 10px; font: 600 11px/1.4 ui-monospace, Menlo, monospace; letter-spacing: .18em; color: var(--gold); }
  h1 { margin: 0 0 10px; font-size: clamp(34px, 7vw, 52px); font-weight: 700; letter-spacing: -.02em; }
  .lead { margin: 0 0 24px; color: var(--muted); font-size: 15px; line-height: 1.75; }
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
  nav.quick { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 18px; }
  nav.quick a { padding: 8px 12px; border: 1px solid var(--line); border-radius: 999px; color: var(--ink);
    font-size: 13px; text-decoration: none; background: color-mix(in srgb, var(--panel) 55%, transparent); }
  nav.quick a:hover { border-color: var(--gold); color: var(--gold); }
  .foot { margin-top: 18px; color: var(--muted); font-size: 12px; opacity: .8; }
</style>
</head>
<body>
<main>
  <p class="eyebrow">KURO1FURY.COM</p>
  <h1>Kurofury</h1>
  <p class="lead">个人主页筹备中。在此之前，这里先作为项目入口。</p>
  <a class="card" href="/animal-baseball/">
    <span class="tag">PROJECT</span>
    <strong>Animal Baseball v2</strong>
    <span class="desc">暖阳手办球场 · 真 3D 动物棒球 —— 项目介绍、每日更新、进度看板、媒体库与开发档案 →</span>
  </a>
  <nav class="quick" aria-label="Animal Baseball 快捷入口">
${quickLinks.map(([label, href]) => `    <a href="${href}">${label}</a>`).join('\n')}
  </nav>
  <p class="foot">项目站统一前缀：kuro1fury.com/animal-baseball/</p>
</main>
</body>
</html>
`
fs.writeFileSync(path.join(dist, 'index.html'), rootHtml)
// Expose project icons at the domain root too, so browser default /favicon.ico
// requests (e.g. from standalone /review/viewers/ pages) do not 404.
for (const icon of ['favicon.ico', 'favicon-32.png', 'favicon-64.png', 'apple-touch-icon.png']) {
  const src = path.join(projectDir, icon)
  if (fs.existsSync(src)) fs.copyFileSync(src, path.join(dist, icon))
}

// 3) Root 404: redirect legacy paths (/changelog/, /animal-baseball-blog/media/, ...)
// into the prefixed project; unknown paths under /animal-baseball/ show a friendly 404.
fs.writeFileSync(path.join(dist, '404.html'), `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>页面不存在 · Animal Baseball v2</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#16241f;color:#f4efe2;font-family:-apple-system,BlinkMacSystemFont,'PingFang SC',sans-serif;padding:24px}main{max-width:560px;text-align:center}a{color:#e3b24f}p{color:#b8c7b9;line-height:1.7}</style>
</head>
<body>
<main>
  <h1>页面不存在</h1>
  <p>正在跳转到 Animal Baseball 项目站…</p>
  <p><a id="fallback" href="/animal-baseball/">前往 Animal Baseball v2 项目站</a></p>
</main>
<script>
(function () {
  var path = location.pathname;
  if (path === '/animal-baseball' || path.indexOf('/animal-baseball/') === 0) {
    document.querySelector('h1').textContent = '项目站内页面不存在';
    document.querySelector('p').textContent = '这个地址在 Animal Baseball 项目站里没有找到，可以回到项目首页继续浏览。';
    return;
  }
  var rest = path;
  if (rest === '/animal-baseball-blog' || rest.indexOf('/animal-baseball-blog/') === 0) {
    rest = rest.slice('/animal-baseball-blog'.length) || '/';
  }
  var target = '/animal-baseball' + (rest === '/' ? '/' : rest);
  document.getElementById('fallback').setAttribute('href', target);
  location.replace(target + location.search + location.hash);
})();
</script>
</body>
</html>`)
console.log('staged:', fs.readdirSync(dist).slice(0, 20).join(', '))
