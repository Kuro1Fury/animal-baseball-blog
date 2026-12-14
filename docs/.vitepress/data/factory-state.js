// 静态基线 for the /factory/ 研发车间看板（离线兜底）。
// 页面优先轮询 factory-live.json（本机 5s / 公网 30s 实时快照，见 scripts/factory-live/）；
// 拉取失败或 404 时静默回退到这里的静态数据，零报错。
// 每次博客同步更新时维护这里的基线（metrics、工位任务、排产、过审卡片）。
export const factoryState = {
  updatedAt: '2026-12-15 01:30',
  day: '2026.12.14　周一',
  live: true,
  metrics: [
    { label: '套件', value: '74', unit: '套' },
    { label: '断言', value: '106,314', unit: '✓' },
    { label: '动物', value: '14', unit: '只' },
    { label: '版本', value: '9251595', unit: '' },
    { label: '状态', value: '待复测', unit: '' }
  ],
  // Index order matches the canvas station locations in factory-scene.js.
  stations: [
    { id: 0, name: 'Gin', model: 'GPT 6.2 Astra', task: 'Wave 8-A 已合流 · 待命', bubble: '8-A 已合流 ✓', state: 'idle' },
    { id: 1, name: 'Sol', model: 'GPT 6.1 Sol', task: 'Wave 8-B 已合流 · 待命', bubble: '8-B 已合流 ✓', state: 'idle' },
    { id: 2, name: 'Aoi', model: 'DeepSeek max', task: '博客与看板同步完成', bubble: '看板已更新', state: 'idle' },
    { id: 3, name: 'Hoshi', model: 'Gemini Neon', task: '待命监工 · 等 Kuro 复测', bubble: '待命监工', state: 'dispatch' },
    { id: 4, name: '质检台', model: '红蓝互审', task: '跨模型复核（已全过）', bubble: '', state: 'review' },
    { id: 5, name: 'Akane', model: 'Claude Opus', task: '☕ 省额度待命', bubble: '☕ 省额度', state: 'rest' },
    { id: 6, name: 'Subaru', model: 'Gemini Carbon', task: '💤 省额度待命', bubble: '💤', state: 'rest' }
  ],
  work: [
    { id: 0, name: 'Gin', model: 'GPT 6.2 Astra', task: 'Wave 8-A 已合流 · 待命', progress: 100 },
    { id: 1, name: 'Sol', model: 'GPT 6.1 Sol', task: 'Wave 8-B 已合流 · 待命', progress: 100 },
    { id: 2, name: 'Aoi', model: 'DeepSeek max', task: '博客与看板同步', progress: 100 }
  ],
  decision: {
    title: '🔔 待 Kuro 拍板',
    text: '复测 + 讨论经典模式与格斗式教学关重做',
    code: '9251595'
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
    { wave: '6', title: '动作精修与打包预演' },
    { wave: '6.5', title: '球场生机与 AI 博弈' },
    { wave: '7', title: '四池选人与教练棒教学关' },
    { wave: '7.5-A', title: 'Switch Pro 全面适配' },
    { wave: '7.5-B', title: '实体键帽与手柄图标库' },
    { wave: '8-A', title: '选人抓放与菜单对齐' },
    { wave: '8-B', title: '冰面物理与夹杀修复' },
    { wave: '8-C', title: '局内 HUD 极简收纳' }
  ]
}
