// 静态基线 for the /factory/ 研发车间看板（离线兜底）。
// 页面优先轮询 factory-live.json（本机 5s / 公网 30s 实时快照，见 scripts/factory-live/）；
// 拉取失败或 404 时静默回退到这里的静态数据，零报错。
// 每次博客同步更新时维护这里的基线（metrics、工位任务、排产、过审卡片）。
export const factoryState = {
  updatedAt: '2026-12-16 00:10',
  day: '2026.12.16　周二',
  live: true,
  metrics: [
    { label: '套件', value: '90', unit: '套' },
    { label: '断言', value: '134,973', unit: '✓' },
    { label: '动物', value: '14', unit: '只' },
    { label: '版本', value: '0d0fc8d', unit: '' },
    { label: '状态', value: '凌晨推 12-B', unit: '' }
  ],
  // Index order matches the canvas station locations in factory-scene.js.
  stations: [
    { id: 0, name: 'Gin', model: 'GPT 6.3 Astra', task: 'Wave 12-B1 · 权威键位入仓 + 全引擎输入层统一', bubble: '统一键位中', state: 'working' },
    { id: 1, name: 'Sol', model: 'GPT 6.1 Sol', task: '待命 · 等 T2 / T3 并行开工', bubble: '待命中', state: 'idle' },
    { id: 2, name: 'Aoi', model: 'DeepSeek max', task: '博客整体巡检与更新完成', bubble: '博客已巡检', state: 'idle' },
    { id: 3, name: 'Hoshi', model: 'Gemini Neon', task: '统筹 · T1 完成后起 T2 / T3', bubble: '调度 T1→T4', state: 'dispatch' },
    { id: 4, name: '质检台', model: '红蓝互审', task: '跨模型复核（已全过）', bubble: '', state: 'review' },
    { id: 5, name: 'Akane', model: 'Claude Opus', task: '☕ 省额度待命', bubble: '☕ 省额度', state: 'rest' },
    { id: 6, name: 'Subaru', model: 'Gemini Carbon', task: '💤 省额度待命', bubble: '💤', state: 'rest' }
  ],
  work: [
    { id: 0, name: 'Gin', model: 'GPT 6.3 Astra', task: 'Wave 12-B1 · 统一键位输入层', progress: 35 },
    { id: 1, name: 'Sol', model: 'GPT 6.1 Sol', task: '待命 · 等 T2 / T3 并行开工', progress: 0 },
    { id: 2, name: 'Aoi', model: 'DeepSeek max', task: '博客整体巡检与更新', progress: 100 }
  ],
  decision: {
    title: '🎯 下一里程碑',
    text: '凌晨自动接力 T1 统一键位 → T2&T3 并行 → T4 角色教学',
    code: '12.26 1.0'
  },
  queue: [
    { no: '01', text: '凌晨 Wave 12-B：T1 → T2&T3 → T4 自动接力' },
    { no: '02', text: '每天 20:00 实机验收后合流并更新博客' },
    { no: '03', text: '12.26 正式版打包与发布' }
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
    { wave: '10-E', title: '清理 15 worktree + 经典对战' },
    { wave: '11-A', title: '子弹时间运镜与平滑过渡' },
    { wave: '11-B', title: '14 动物多关节骨骼' },
    { wave: '11-C/D/E', title: '14 动物技能收官 + 单技能 HUD' },
    { wave: '11-F', title: '街霸 6 风格 28 关技能挑战' },
    { wave: '12-A', title: '常规经典与普通教学 6 项手感精修' }
  ]
}
