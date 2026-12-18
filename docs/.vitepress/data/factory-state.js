// 静态基线 for the /factory/ 研发车间看板（离线兜底）。
// 页面优先轮询 factory-live.json（本机 5s / 公网 30s 实时快照，见 scripts/factory-live/）；
// 拉取失败或 404 时静默回退到这里的静态数据，零报错。
// 每次博客同步更新时维护这里的基线（metrics、工位任务、排产、过审卡片）。
export const factoryState = {
  updatedAt: '2026-12-18 09:45',
  day: '2026.12.18　周五',
  live: true,
  metrics: [
    { label: '套件', value: '115/115', unit: '套' },
    { label: '字库', value: '1,426', unit: '码点' },
    { label: '动物', value: '14', unit: '只' },
    { label: '版本', value: '68ccc92', unit: '' },
    { label: '状态', value: '待签收', unit: '' }
  ],
  // Index order matches the canvas station locations in factory-scene.js.
  stations: [
    { id: 0, name: 'Codex', model: 'GPT 6.3 Astra', task: 'Wave 17-A/B 已完成 · 68ccc92 待签收', bubble: '候选完成', state: 'idle' },
    { id: 1, name: 'Sol', model: 'GPT 6.3 Astra', task: '待命 · 试玩反馈', bubble: '待命中', state: 'idle' },
    { id: 2, name: 'Aoi', model: 'DeepSeek max', task: '真机 Metal 采图 + 博客同步完成', bubble: '图/片已上博客', state: 'idle' },
    { id: 3, name: 'Hoshi', model: 'Gemini Neon', task: '回归统筹 · 今晚实机签收', bubble: '回归统筹中', state: 'dispatch' },
    { id: 4, name: '质检台', model: 'DeepSeek 跨模型独审', task: 'Wave 17 整版复核 PASS', bubble: 'PASS', state: 'review' },
    { id: 5, name: 'Akane', model: 'Claude Opus', task: '☕ 省额度待命', bubble: '☕ 省额度', state: 'rest' },
    { id: 6, name: 'Shiro', model: 'GPT', task: '已交接并退出常驻编排', bubble: '已交接', state: 'rest' }
  ],
  work: [
    { id: 0, name: 'Codex', model: 'GPT 6.3 Astra', task: 'Wave 17-A/B：25 条反馈 + QA01 + UI v3 实装', progress: 100 },
    { id: 1, name: 'DeepSeek', model: 'DeepSeek max', task: '跨模型独立复核 + 真机 Metal 4 图 1 片 + 博客同步', progress: 100 },
    { id: 2, name: 'Aoi', model: 'DeepSeek max', task: '主站 / 阿里云镜像双站同步 Wave 17', progress: 100 }
  ],
  decision: {
    title: '🎯 下一节点',
    text: '今晚 Switch Pro 实机试玩 feat/w17-match-rescue @ 68ccc92：重点核对击球仰角取舍、AI 扑垒修复后防守体感与 AI 三档节奏',
    code: '12.18'
  },
  queue: [
    { no: '01', text: '今晚实机签收 68ccc92（4 张真机图 + 8.2s 短片已上 /media/ 顶部）' },
    { no: '02', text: '按实机反馈精准调 Perfect / 早挥仰角与关键局面 Polish（不盲调）' },
    { no: '03', text: '最终一次整版回归与 12.26 1.0 打包发布（线上仍 v2-m6，当前未发布）' }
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
    { wave: '12-16 留档', title: 'archive/w14-playtest-20261216（试玩基线）' },
    { wave: '15', title: '投球持球 / 握棒连贯性' },
    { wave: '16', title: '接球宽容 / 教学 / 正式比赛流程 + UI v3 定稿' },
    { wave: '17-A', title: 'Batch 1 确定性修复 + 手感取证（进行中）' },
    { wave: '12-17 留档', title: 'archive/w16-playtest-20261217（05c7306）' },
    { wave: '17-A', title: 'Batch 1 确定性修复 + 手感取证' },
    { wave: '17-B', title: 'UI v3 定稿实装 + 教学收口（115/115）' },
    { wave: '12-18', title: '真机 Metal 4 图 + 短片并同步博客' }
  ]
}
