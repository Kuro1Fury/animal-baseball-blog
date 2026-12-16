// 静态基线 for the /factory/ 研发车间看板（离线兜底）。
// 页面优先轮询 factory-live.json（本机 5s / 公网 30s 实时快照，见 scripts/factory-live/）；
// 拉取失败或 404 时静默回退到这里的静态数据，零报错。
// 每次博客同步更新时维护这里的基线（metrics、工位任务、排产、过审卡片）。
export const factoryState = {
  updatedAt: '2026-12-16 10:20',
  day: '2026.12.16　周三',
  live: true,
  metrics: [
    { label: '套件', value: '93', unit: '套' },
    { label: '字库', value: '1,427', unit: '码点' },
    { label: '动物', value: '14', unit: '只' },
    { label: '版本', value: '8760f2b', unit: '' },
    { label: '状态', value: '停泊待合流', unit: '' }
  ],
  // Index order matches the canvas station locations in factory-scene.js.
  stations: [
    { id: 0, name: 'Gin', model: 'GPT 6.3 Astra', task: 'Wave 12 T1–T4 已过审 · 停泊待合流', bubble: '12 T1–T4 已过审 ✓', state: 'idle' },
    { id: 1, name: 'Sol', model: 'GPT 6.1 Sol', task: '待命 · 等 19:30 合流', bubble: '待命中', state: 'idle' },
    { id: 2, name: 'Aoi', model: 'DeepSeek max', task: '录屏 / 截图 / 博客与看板同步完成', bubble: '看板已更新', state: 'idle' },
    { id: 3, name: 'Hoshi', model: 'Gemini Neon', task: '统筹 · 等今晚 19:30 统一合流', bubble: '等 19:30 合流', state: 'dispatch' },
    { id: 4, name: '质检台', model: '红蓝互审', task: '跨模型复核（已全过）', bubble: '', state: 'review' },
    { id: 5, name: 'Akane', model: 'Claude Opus', task: '☕ 省额度待命', bubble: '☕ 省额度', state: 'rest' },
    { id: 6, name: 'Subaru', model: 'Gemini Carbon', task: '💤 省额度待命', bubble: '💤', state: 'rest' }
  ],
  work: [
    { id: 0, name: 'Gin', model: 'GPT 6.3 Astra', task: 'Wave 12 T1–T4 · 已过审停泊', progress: 100 },
    { id: 1, name: 'Sol', model: 'GPT 6.1 Sol', task: '待命 · 等 19:30 合流', progress: 0 },
    { id: 2, name: 'Aoi', model: 'DeepSeek max', task: '一镜到底录屏 + 截图 + 博客同步', progress: 100 }
  ],
  decision: {
    title: '⏰ 下一节点',
    text: '今晚 19:30 统一合流 Wave 12 T1–T4（8760f2b）并实机试玩',
    code: '19:30'
  },
  queue: [
    { no: '01', text: '19:30 合流 Wave 12 T1–T4 到本地预览轨' },
    { no: '02', text: '合流后同步刷新博客、媒体库与看板' },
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
    { wave: '12-A', title: '常规经典与普通教学 6 项手感精修' },
    { wave: '12-B1', title: '统一键位与全引擎输入层' },
    { wave: '12-B2', title: '14 动物技能调整与夸张动画' },
    { wave: '12-C', title: '2D 守备双环、单球结算与教学升级' },
    { wave: '12-D', title: '28 关角色教学挂真实引擎' }
  ]
}
