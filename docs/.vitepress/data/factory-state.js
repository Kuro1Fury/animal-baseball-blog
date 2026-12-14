// Live state for the /factory/ 研发车间看板.
// Update this file when the blog is synced (metrics, station tasks, queue, done cards).
export const factoryState = {
  updatedAt: '2026-12-14 16:25',
  day: '2026.12.14　周一',
  live: true,
  metrics: [
    { label: '在岗', value: '3/7', unit: '' },
    { label: '今日过审', value: '10', unit: '' },
    { label: '拦下 P1', value: '9', unit: '' },
    { label: '断言', value: '102,337', unit: '✓' },
    { label: '距 1.0', value: '12', unit: '天' }
  ],
  // Index order matches the canvas station locations in factory-scene.js.
  stations: [
    { id: 0, name: 'Gin', model: 'GPT 6.2 Astra', task: 'Wave 6.5-A 3D 球场生机与观众欢呼', bubble: '敲 3D 球场生机', state: 'working' },
    { id: 1, name: 'Sol', model: 'GPT 6.1 Sol', task: 'Wave 6.5-B AI 博弈配球与换投', bubble: '调 AI 配球', state: 'working' },
    { id: 2, name: 'Aoi', model: 'DeepSeek max', task: '博客与看板同步', bubble: '看板已同步', state: 'idle' },
    { id: 3, name: 'Hoshi', model: 'Gemini Neon', task: '派单中', bubble: '派单中', state: 'dispatch' },
    { id: 4, name: '质检台', model: '红蓝互审', task: '跨模型复核', bubble: '', state: 'review' },
    { id: 5, name: 'Akane', model: 'Claude Opus', task: '☕ 省额度待命', bubble: '☕ 省额度', state: 'rest' },
    { id: 6, name: 'Subaru', model: 'Gemini Carbon', task: '💤 省额度待命', bubble: '💤', state: 'rest' }
  ],
  work: [
    { id: 0, name: 'Gin', model: 'GPT 6.2 Astra', task: '球场生机与观众', progress: 42 },
    { id: 1, name: 'Sol', model: 'GPT 6.1 Sol', task: 'AI 配球与换投', progress: 35 },
    { id: 2, name: 'Aoi', model: 'DeepSeek max', task: '博客与看板同步', progress: 100 }
  ],
  decision: {
    title: '🔔 待 Kuro 拍板',
    text: '今晚 20:00 试玩',
    code: '2e0a6d1'
  },
  queue: [
    { no: '01', text: '经典分段投球与子弹时间' },
    { no: '02', text: '真机多手柄实战' },
    { no: '03', text: '12.26 正式版打包' }
  ],
  done: [
    { wave: '4.5', title: '立体高度与犀牛零遮挡' },
    { wave: '4.6', title: '冰雪解耦与独立场地页' },
    { wave: '5', title: '主机界面、音效与热插拔' },
    { wave: '6', title: '动作精修与打包预演' }
  ]
}
