// 静态基线 for the /factory/ 研发车间看板（离线兜底）。
// 页面优先轮询 factory-live.json（本机 5s / 公网 30s 实时快照，见 scripts/factory-live/）；
// 拉取失败或 404 时静默回退到这里的静态数据，零报错。
// 每次博客同步更新时维护这里的基线（metrics、工位任务、排产、过审卡片）。
export const factoryState = {
  updatedAt: '2026-12-17 00:10',
  day: '2026.12.16　周三（留档）',
  live: true,
  metrics: [
    { label: '套件', value: '97', unit: '套' },
    { label: '检查', value: '130,726', unit: '✓' },
    { label: '动物', value: '14', unit: '只' },
    { label: '版本', value: '7fa3b23', unit: '' },
    { label: '状态', value: '已留档', unit: '' }
  ],
  // Index order matches the canvas station locations in factory-scene.js.
  stations: [
    { id: 0, name: 'Gin', model: 'GPT 6.3 Astra', task: '新候选：投球/接球/菜单修复组合回归', bubble: '组合回归中', state: 'working' },
    { id: 1, name: 'Sol', model: 'GPT 6.3 Astra', task: '接球判定与斜角双键候选', bubble: '两路独审', state: 'review' },
    { id: 2, name: 'Aoi', model: 'DeepSeek max', task: '博客同步 12-16 试玩反馈与下一轮计划', bubble: '博客已更新', state: 'idle' },
    { id: 3, name: 'Shiro', model: 'GPT 统筹', task: '整理 27 条试玩反馈 · 冻结 7fa3b23 留档', bubble: '试玩基线冻结', state: 'dispatch' },
    { id: 4, name: '质检台', model: '跨模型互审', task: '新候选两路独立复审中', bubble: '', state: 'review' },
    { id: 5, name: 'Akane', model: 'Claude Opus', task: '☕ 省额度待命', bubble: '☕ 省额度', state: 'rest' },
    { id: 6, name: 'Subaru', model: 'Gemini Carbon', task: '💤 额度冻结静默（12-18 重置）', bubble: '💤', state: 'rest' }
  ],
  work: [
    { id: 0, name: 'Codex', model: 'GPT 6.3 Astra', task: '投球/接球/菜单新候选组合回归', progress: 75 },
    { id: 1, name: 'Codex', model: 'GPT 6.3 Astra', task: '接球放宽 + 斜角双键 + 技能自动接', progress: 90 },
    { id: 2, name: 'Aoi', model: 'DeepSeek max', task: '博客同步 12-16 试玩反馈', progress: 100 }
  ],
  decision: {
    title: '🎯 下一轮优先',
    text: '7fa3b23 已归档 archive/w14-playtest-20261216；下一轮先交「守备节奏」与「基础教学」可试玩阶段',
    code: 'W16'
  },
  queue: [
    { no: '01', text: '收口新候选（投球连贯 / SS 回传 / 接球放宽 / 肩键与队旗）组合回归' },
    { no: '02', text: '守备判定与可读性（双环联动 / 高低提示讨论 / 尘土 / 镜头 / AI 速度 / 球速 / 子弹时间-1/3）' },
    { no: '03', text: '基础教学（遮挡 / 慢倒数 / 倒数期可动 / 对话避让）→ 角色教学逐关演示 → 正式比赛界面' },
    { no: '04', text: '关键局面表现、4v4 验证与 12.26 1.0 打包发布（线上仍 v2-m6）' }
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
    { wave: '12-D', title: '28 关角色教学挂真实引擎' },
    { wave: '13-A', title: '离垒 + 真假牵制 + 2v2 进攻分工' },
    { wave: '13-B', title: '2v2 经典防守接力转传' },
    { wave: '13-C', title: '14 动物动作精修' },
    { wave: '14-A', title: '双模式活球回传 / 登板 / 回滚' },
    { wave: '12–14', title: '统一合流 7fa3b23（97 套件 / 130,726 检查）' },
    { wave: '12-16 留档', title: 'archive/w14-playtest-20261216（试玩基线）' }
  ]
}
