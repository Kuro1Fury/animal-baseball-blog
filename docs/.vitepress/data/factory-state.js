// 静态基线 for the /factory/ 研发车间看板（离线兜底）。
// 页面优先轮询 factory-live.json（本机 5s / 公网 30s 实时快照，见 scripts/factory-live/）；
// 拉取失败或 404 时静默回退到这里的静态数据，零报错。
// 每次博客同步更新时维护这里的基线（metrics、工位任务、排产、过审卡片）。
export const factoryState = {
  updatedAt: '2026-12-15 14:55',
  day: '2026.12.14　周一',
  live: true,
  metrics: [
    { label: '套件', value: '83', unit: '套' },
    { label: '断言', value: '108,937', unit: '✓' },
    { label: '动物', value: '14', unit: '只' },
    { label: '版本', value: '6f8c38d', unit: '' },
    { label: '状态', value: '待今晚试玩', unit: '' }
  ],
  // Index order matches the canvas station locations in factory-scene.js.
  stations: [
    { id: 0, name: 'Gin', model: 'gpt-6.3-astra', task: 'Wave 10-A/B/C/D/E 已合流 · 待命', bubble: 'Wave 10 已合流 ✓', state: 'idle' },
    { id: 1, name: 'Sol', model: 'Gemini 4 Neon', task: '待命 · 等今晚试玩反馈', bubble: '待命中', state: 'idle' },
    { id: 2, name: 'Aoi', model: 'DeepSeek max', task: '博客、媒体库与看板同步完成', bubble: '看板已更新', state: 'idle' },
    { id: 3, name: 'Hoshi', model: 'Gemini Neon', task: '统筹 · 等 18:00 讨论与 20:00 实机试玩', bubble: '等 20:00 试玩', state: 'dispatch' },
    { id: 4, name: '质检台', model: '红蓝互审', task: '跨模型复核（已全过）', bubble: '', state: 'review' },
    { id: 5, name: 'Akane', model: 'Claude Opus', task: '☕ 省额度待命', bubble: '☕ 省额度', state: 'rest' },
    { id: 6, name: 'Subaru', model: 'Gemini Carbon', task: '💤 省额度待命', bubble: '💤', state: 'rest' }
  ],
  work: [
    { id: 0, name: 'Gin', model: 'gpt-6.3-astra', task: 'Wave 10 全线 · 已合流', progress: 100 },
    { id: 1, name: 'Sol', model: 'Gemini 4 Neon', task: '待命 · 等今晚试玩', progress: 0 },
    { id: 2, name: 'Aoi', model: 'DeepSeek max', task: '同步博客 / 录屏 / 看板', progress: 100 }
  ],
  decision: {
    title: '🔔 待 Kuro 拍板',
    text: '18:00 讨论 14 动物技能提案 + 20:00 实机试玩 6f8c38d',
    code: 'Item 115 / 121'
  },
  queue: [
    { no: '01', text: '18:00 讨论 14 动物差异化技能提案' },
    { no: '02', text: '20:00 Switch Pro 实机试玩验收 6f8c38d' },
    { no: '03', text: '正式比赛接入 · 12.26 正式版打包' }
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
    { wave: '8-C', title: '局内 HUD 极简收纳' },
    { wave: '8 留档', title: 'archive/w8-playtest-20261215' },
    { wave: '8.5', title: '6 项实机修复（75 套件全绿）' },
    { wave: '9-A', title: '14 动物过渡动画（Step 2）' },
    { wave: '9-B', title: '角落 HUD + 纯净 ABXY' },
    { wave: '10-A', title: '经典模式 4 环节引擎' },
    { wave: '10-B', title: 'GGST 6 课单人教学关' },
    { wave: '10-C', title: '1/4 圆弧表与抛物线传球' },
    { wave: '10-D', title: '经典音效与震动分级' },
    { wave: '10-E', title: '清理 15 worktree + 经典对战' }
  ]
}
