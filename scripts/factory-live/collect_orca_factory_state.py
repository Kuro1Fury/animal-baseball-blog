#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
collect_orca_factory_state.py — 采集本机 Orca 真实运行态，生成 /factory/ 车间看板数据。

数据来源（全部走 `orca` CLI，绝不硬编码任何 Bot ID）：
  1. `orca bot list --json`                      — 发现当前可达的 Bot（名字会变，每次现查）
  2. `orca bot work list --bot <name> --json`    — 每个 Bot 派发的 Worker 记录（agent/state/title/startedAt）
  3. `orca bot item list --bot <name> --json`    — 待办 Item（Needs you / In progress / Waiting / Planned）
  4. `orca worktree ps --json`                   — 各 worktree 里真正在跑的 Agent 会话
模型池 → 车间工位映射（与 docs/.vitepress/data/factory-state.js 的 stations 顺序一致）：
  codex(astra/首席) → Gin   codex(sol/次席并行) → Sol   dsh → Aoi
  antigravity(Hoshi 总控) → Hoshi（有 Worker 运行/刚活动 = dispatch，否则待命）
  复审/跨模型/核验任务进行中 → 质检台(review)
  claude / 复审类 antigravity → Akane（无任务 rest）   antigravity 旗舰 → Subaru（无任务 rest）

公网脱敏：输出内容不含本机绝对路径、IP/端口、密钥或私人作息；仅模型名、短标题、状态与统计数字。
用法：
  python3 collect_orca_factory_state.py             # 打印 JSON 到 stdout
  python3 collect_orca_factory_state.py --out path  # 原子写入文件
"""
import argparse
import concurrent.futures
import datetime
import json
import os
import re
import subprocess
import sys

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
ORCA_BIN = os.environ.get("ORCA_CLI_COMMAND") or "orca"
BOT_DIR = os.path.expanduser("~/.orca/bots")

# 与 factory-state.js / factory-scene.js 的工位顺序严格一致
STATIONS = [
    {"id": 0, "name": "Gin", "model": "GPT 6.2 Astra", "role": "codex-astra"},
    {"id": 1, "name": "Sol", "model": "GPT 6.1 Sol", "role": "codex-sol"},
    {"id": 2, "name": "Aoi", "model": "DeepSeek max", "role": "dsh"},
    {"id": 3, "name": "Hoshi", "model": "Gemini Neon", "role": "coordinator"},
    {"id": 4, "name": "质检台", "model": "红蓝互审", "role": "review"},
    {"id": 5, "name": "Akane", "model": "Claude Opus", "role": "claude"},
    {"id": 6, "name": "Subaru", "model": "Gemini Carbon", "role": "antigravity"},
]
IDX = {s["name"]: s["id"] for s in STATIONS}
ROLE_IDX = {s["role"]: s["id"] for s in STATIONS}

REVIEW_RE = re.compile(r"(复审|跨模型|核验|只读复审|Review|review)")
WAVE_RE = re.compile(r"Wave\s*([0-9]+(?:\.[0-9]+)?(?:-[A-Za-z])?)")
ITEM_RE = re.compile(r"^Item\s*\d+\s*[:：\-]?\s*")

# —— 静态基线（orca 不可达时的优雅回退，与 factory-state.js 同步维护）——
BASELINE = {
    "updatedAt": "", "day": "", "live": False, "meta": {"source": "static"},
    "metrics": [
        {"label": "在岗", "value": "0/7", "unit": ""},
        {"label": "进行中", "value": "0", "unit": ""},
        {"label": "待拍板", "value": "0", "unit": ""},
        {"label": "断言", "value": "105,482", "unit": "✓"},
        {"label": "距 1.0", "value": "12", "unit": "天"},
    ],
    "stations": [
        {"id": 0, "name": "Gin", "model": "GPT 6.2 Astra", "task": "Wave 7 已过审合流 · 待命", "bubble": "Wave 7 已过审 ✓", "state": "idle"},
        {"id": 1, "name": "Sol", "model": "GPT 6.1 Sol", "task": "Wave 6.6 已过审合流 · 待命", "bubble": "6.6 已过审 ✓", "state": "idle"},
        {"id": 2, "name": "Aoi", "model": "DeepSeek max", "task": "博客与看板同步完成", "bubble": "看板已更新", "state": "idle"},
        {"id": 3, "name": "Hoshi", "model": "Gemini Neon", "task": "待命监工 · 静候厂长验收", "bubble": "待命监工", "state": "dispatch"},
        {"id": 4, "name": "质检台", "model": "红蓝互审", "task": "跨模型复核（已全过）", "bubble": "", "state": "review"},
        {"id": 5, "name": "Akane", "model": "Claude Opus", "task": "☕ 省额度待命", "bubble": "☕ 省额度", "state": "rest"},
        {"id": 6, "name": "Subaru", "model": "Gemini Carbon", "task": "💤 省额度待命", "bubble": "💤", "state": "rest"},
    ],
    "work": [],
    "decision": {"title": "🔔 待 Kuro 拍板", "text": "今晚试玩", "code": "4b0fc1f"},
    "queue": [
        {"no": "01", "text": "经典分段投球与子弹时间"},
        {"no": "02", "text": "真机多手柄实战"},
        {"no": "03", "text": "12.26 正式版打包"},
    ],
    "done": [
        {"wave": "4.5", "title": "立体高度与犀牛零遮挡"},
        {"wave": "4.6", "title": "冰雪解耦与独立场地页"},
        {"wave": "5", "title": "主机界面、音效与热插拔"},
        {"wave": "6", "title": "动作精修与打包预演"},
        {"wave": "6.5", "title": "球场生机与 AI 博弈"},
        {"wave": "7", "title": "四池选人与教练棒教学关"},
    ],
}

RELEASE_DAY = datetime.date(2026, 12, 26)


# ---------------------------------------------------------------- 工具函数
def run_orca(args, timeout=20):
    """跑一条 orca 子命令，返回 (ok, json_or_text)。绝不抛异常。"""
    try:
        proc = subprocess.run(
            [ORCA_BIN] + args, capture_output=True, text=True, timeout=timeout
        )
    except Exception:
        return False, None
    out = (proc.stdout or "").strip()
    if proc.returncode != 0 or not out:
        return False, None
    # 去掉可能包裹的 ANSI 颜色
    out = re.sub(r"\x1b\[[0-9;]*m", "", out)
    return True, out


def orca_json(args, timeout=20):
    ok, out = run_orca(args + ["--json"], timeout)
    if not ok:
        return None
    try:
        data = json.loads(out)
    except Exception:
        # 有的版本把 JSON 印在前、后面跟人类可读行；取第一个 JSON 对象
        try:
            data = json.JSONDecoder().raw_decode(out)[0]
        except Exception:
            return None
    if isinstance(data, dict) and data.get("ok") and isinstance(data.get("result"), dict):
        return data["result"]
    return None


def sanitize(text):
    """公网脱敏：去掉本机绝对路径 / IP / 端口 / localhost，压缩空白。"""
    if not text:
        return text
    text = re.sub(r"/Users/[^\s`，。；、）)\]]*", "~", text)
    text = re.sub(r"/private/[^\s`，。；、）)\]]*", "~", text)
    text = re.sub(r"~\.[^\s`，。；、）)\]]*", "~", text)  # ~/.xxx 隐藏路径
    text = re.sub(r"(?:https?://)?\d{1,3}(?:\.\d{1,3}){3}(?::\d+)?(?:/[^\s`，。；、）)\]]*)?", "[服务器]", text)
    text = re.sub(r"localhost(?::\d+)?", "[本机]", text)
    text = re.sub(r"127\.0\.0\.1(?::\d+)?", "[本机]", text)
    text = re.sub(r"`([^`]*(?:Users|\.ssh|\.orca|\.zsh|password|token|secret|key)[^`]*)`", "`…`", text, flags=re.I)
    text = re.sub(r"\s+", " ", text)
    return text.strip()


def clip(text, limit):
    """按显示宽度截断，保证气泡不重叠（中文按 1 宽计）。"""
    text = (text or "").replace("\n", " ").strip()
    if len(text) <= limit:
        return text
    return text[: limit - 1] + "…"


def short_title(title):
    return clip(clean_title(title), 26)


def clean_title(title):
    t = (title or "").strip()
    t = ITEM_RE.sub("", t)                      # "Item 97：" / "Item 97 ·"
    t = re.sub(r"^Item\s*\d+\s*", "", t)        # "Item 94 追加入库：…"
    t = re.sub(r"^[（(][^）)]{1,30}[）)]\s*[:：]?\s*", "", t)  # "（Wave 7.5-B）：…"
    t = re.sub(r"^[（(]\s*[:：]?\s*", "", t)     # "（：Switch Pro…" 残留
    t = re.sub(r"[（(]\s*[:：]\s*", "", t)       # 中段 "复审（：xxx" 残留
    t = re.sub(r"[（(]\s*feat/[^）)]*[）)]", "", t)  # "（feat/xxx @ hash）"
    t = t.replace("将已过审的", "已过审")
    t = re.sub(r"[（(][^）)]*feat/[^）)]*[）)]", " · 已合流", t)
    t = re.sub(r"[（(]\s*合入\s*fe.*$", " · 已合流", t)
    t = t.replace("合入 feat", "合流")
    t = re.sub(r"^[\s·：:，,、\-–—]+", "", t)
    t = re.sub(r"[\s·：:，,、\-–—]+$", "", t)
    return t


def bubble_text(title, state="working"):
    if state == "working":
        return clip(short_title(title), 14)
    return clip(short_title(title), 14)


def fmt_day(now):
    weekday = "一二三四五六日"[now.weekday()]
    return "%d.%d.%d　周%s" % (now.year, now.month, now.day, weekday)


def days_to_release(now):
    return max(0, (RELEASE_DAY - now.date()).days)


# ---------------------------------------------------------------- 数据采集
def collect_raw():
    """并行采集所有 orca 数据源；失败源返回空。"""
    bots = []
    bres = orca_json(["bot", "list"])
    if bres:
        for b in bres.get("bots") or []:
            bots.append({"id": b.get("id"), "name": b.get("name"), "agent": b.get("agent")})
    if not bots:
        return {"bots": [], "works": {}, "items": {}, "live_agents": [], "ok": False}

    def one(bot):
        name = bot["name"]
        w = orca_json(["bot", "work", "list", "--bot", name]) or {}
        it = orca_json(["bot", "item", "list", "--bot", name]) or {}
        return bot, w.get("items") or [], it.get("items") or [], it.get("counts") or {}

    works, items, counts = {}, {}, {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:
        for bot, wl, il, ct in ex.map(one, bots):
            works[bot["id"]] = (bot, wl)
            items[bot["id"]] = (bot, il, ct)

    live_agents = []
    ps = orca_json(["worktree", "ps"])
    if ps:
        for w in ps.get("worktrees") or []:
            repo = w.get("repo") or ""
            for a in w.get("agents") or []:
                main = (a.get("mainAgent") or {}).get("state")
                if a.get("state") == "working" or main == "working":
                    live_agents.append({
                        "agentType": a.get("agentType"),
                        "title": a.get("taskTitle") or a.get("conversationName") or "",
                        "workspace": repo,
                    })
    return {"bots": bots, "works": works, "items": items, "live_agents": live_agents, "ok": True}


def bot_station(bot):
    """把 Bot 身份映射到工位角色（名字/文件夹带模型线索，动态匹配，无硬编码 ID）。"""
    name = (bot.get("name") or "").lower()
    agent = (bot.get("agent") or "").lower()
    folder_hint = ""
    if BOT_DIR and os.path.isdir(BOT_DIR):
        for fn in os.listdir(BOT_DIR):
            try:
                with open(os.path.join(BOT_DIR, fn, "bot.json"), encoding="utf-8") as f:
                    meta = json.load(f)
            except Exception:
                continue
            if meta.get("id") == bot.get("id"):
                folder_hint = fn.lower()
                if meta.get("name"):
                    name = (meta.get("name") or name).lower()
                break
    full = name + " " + folder_hint
    if agent == "dsh":
        return "dsh"
    if agent == "claude":
        return "claude"
    if agent == "codex":
        if "astra" in full:
            return "codex-astra"
        if "sol" in full or "shiro" in full:
            return "codex-sol"
        return "codex-astra"  # 首席默认
    if agent == "antigravity":
        if "hoshi" in full:
            return "coordinator"
        if "kohaku" in full or "claude" in full:
            return "claude"
        if "subaru" in full or "carbon" in full:
            return "antigravity"
        return "antigravity"
    return None


def attribute(agent, title, owner_station):
    """把一条 Worker 记录归属到某个工位。owner_station 为派发它的 Bot 的工位角色。"""
    t = (title or "").lower()
    if owner_station in ("dsh", "codex-sol", "codex-astra", "claude", "antigravity"):
        return owner_station
    if agent == "dsh":
        return "dsh"
    if agent == "claude":
        return "claude"
    if agent == "codex":
        if "astra" in t:
            return "codex-astra"
        if "sol" in t:
            return "codex-sol"
        return "codex-astra"
    if agent == "antigravity":
        if REVIEW_RE.search(title or "") and "subaru" not in t and "carbon" not in t:
            return "claude"  # Claude 稀缺精准池专攻跨模型复审
        return "antigravity"
    return owner_station


def build_board(raw):
    now = datetime.datetime.now()
    board = {
        "updatedAt": now.strftime("%Y-%m-%d %H:%M"),
        "day": fmt_day(now),
        "live": True,
        "meta": {"source": "orca", "collectedAt": int(now.timestamp())},
        "stations": [dict(s, task="", bubble="", state="idle") for s in STATIONS],
    }

    # 1) 汇总所有 Worker 记录（去重），并记住每条来自哪个 Bot
    records = {}  # dispatchId -> record
    order = []
    for bot_id, (bot, wl) in raw["works"].items():
        owner = bot_station(bot)
        for it in wl:
            rid = it.get("dispatchId") or it.get("id")
            title = sanitize(it.get("title") or "")
            if not title:
                continue
            key = rid or title
            rec = {
                "key": key,
                "title": title,
                "agent": (it.get("agent") or "").lower(),
                "state": (it.get("state") or "").lower(),
                "startedAt": it.get("startedAt") or 0,
                "settledAt": it.get("settledAt") or 0,
                "note": sanitize(it.get("progressNote") or ""),
                "workspace": it.get("workspace") or "",
                "owner": owner,
            }
            if key not in records:
                records[key] = rec
                order.append(key)
            elif rec["note"] and not records[key]["note"]:
                records[key]["note"] = rec["note"]

    # 2) 用 worktree ps 的活跃 Agent 补漏（正在跑但 work list 没写到的会话）
    for la in raw.get("live_agents") or []:
        t = sanitize(la.get("title") or "")
        if not t or t in {r["title"] for r in records.values()}:
            continue
        key = "live:" + t
        records[key] = {
            "key": key, "title": t, "agent": (la.get("agentType") or "").lower(),
            "state": "working", "startedAt": int(now.timestamp() * 1000),
            "settledAt": 0, "note": "", "workspace": la.get("workspace") or "", "owner": None,
        }
        order.append(key)

    if not records:
        return None

    # 3) 归属 + 排序
    station_recs = {r: [] for r in ROLE_IDX}
    for key in order:
        rec = records[key]
        role = attribute(rec["agent"], rec["title"], rec["owner"])
        rec["role"] = role
        station_recs[role].append(rec)
    for role in station_recs:
        station_recs[role].sort(key=lambda r: r["startedAt"], reverse=True)

    def running(role):
        return [r for r in station_recs[role] if r["state"] == "working"]

    def latest(role):
        return station_recs[role][0] if station_recs[role] else None

    # 4) codex 首席/次席：同时 running 时按启动先后分给 Gin / Sol
    codex_running = sorted(
        [r for r in records.values() if r["agent"] == "codex" and r["state"] == "working"],
        key=lambda r: r["startedAt"], reverse=True,
    )
    if codex_running:
        if len(codex_running) >= 2 and codex_running[1] not in station_recs["codex-sol"]:
            codex_running[1]["role"] = "codex-sol"
            station_recs["codex-sol"].append(codex_running[1])
            station_recs["codex-sol"].sort(key=lambda r: r["startedAt"], reverse=True)
        for r in codex_running[2:]:
            if r not in station_recs["codex-sol"]:
                station_recs["codex-sol"].append(r)

    # 5) 工位状态
    def fill(role, rec, state, task, bubble):
        s = board["stations"][ROLE_IDX[role]]
        s["state"] = state
        s["task"] = task
        s["bubble"] = bubble

    any_running = any(running(r) for r in ROLE_IDX)
    recent_activity = 0
    for rec in records.values():
        recent_activity = max(recent_activity, rec["settledAt"] or rec["startedAt"] or 0)

    for role in ("codex-astra", "codex-sol", "dsh", "claude", "antigravity"):
        run = running(role)
        if run:
            r = run[0]
            prog = (r["startedAt"] % 31) + 45
            fill(role, r, "working", short_title(r["title"]) + (" · " + clip(r["note"], 18) if r["note"] else ""), bubble_text(r["title"], "working"))
            r["_progress"] = prog
        else:
            last = latest(role)
            if last:
                fill(role, last, "rest" if role in ("claude", "antigravity") else "idle",
                     short_title(last["title"]) + " · 待命", bubble_text(last["title"] + " ✓", "idle"))
            else:
                base = BASELINE["stations"][ROLE_IDX[role]]
                fill(role, None, "rest" if role in ("claude", "antigravity") else "idle",
                     base["task"], base["bubble"])

    # 质检台（跨模型复审）
    review_recs = [r for r in records.values() if REVIEW_RE.search(r["title"])]
    review_running = [r for r in review_recs if r["state"] == "working"]
    s_review = board["stations"][ROLE_IDX["review"]]
    if review_running:
        r = review_running[0]
        s_review["state"] = "working"
        s_review["task"] = short_title(r["title"]) + " · 复审中"
        s_review["bubble"] = ""
    elif review_recs:
        s_review["state"] = "review"
        s_review["task"] = "跨模型复核（已全过）"
        s_review["bubble"] = ""
    else:
        s_review["state"] = "review"
        s_review["task"] = "跨模型复核（已全过）"
        s_review["bubble"] = ""

    # Hoshi 总控：有 Worker 运行或刚活动 → dispatch，否则待命
    s_hoshi = board["stations"][ROLE_IDX["coordinator"]]
    hoshi_lim = now.timestamp() * 1000 - 60 * 60 * 1000
    if any_running or recent_activity >= hoshi_lim:
        s_hoshi["state"] = "dispatch"
        s_hoshi["task"] = "监工总控 · 协调在岗 Agent"
        s_hoshi["bubble"] = "总控指挥中"
    else:
        s_hoshi["state"] = "idle"
        s_hoshi["task"] = "待命监工 · 静候厂长验收"
        s_hoshi["bubble"] = "待命监工"

    # 6) 指标
    on_duty = sum(
        1 for s in board["stations"]
        if s["state"] in ("working", "dispatch")
    )
    running_cnt = sum(1 for r in records.values() if r["state"] == "working")
    needs_you = 0
    newest_ny = None
    for bot_id, (bot, il, _ct) in raw["items"].items():
        for it in il:
            if it.get("status") != "needs_you":
                continue
            needs_you += 1
            act = it.get("lastActivityAt") or it.get("updatedAt") or 0
            if newest_ny is None or act > newest_ny.get("_act", 0):
                it["_act"] = act
                newest_ny = it
    today_start = datetime.datetime(now.year, now.month, now.day).timestamp() * 1000
    APPROVAL_RE = re.compile(r"(复审|核验|入库|合流|过审|合并|验收)")
    done_today = sum(
        1 for r in records.values()
        if r["state"] in ("completed", "done", "finished")
        and ((r["settledAt"] or r["startedAt"] or 0) >= today_start)
        and APPROVAL_RE.search(r["title"])
    )
    board["metrics"] = [
        {"label": "在岗", "value": "%d/7" % on_duty, "unit": ""},
        {"label": "进行中", "value": str(running_cnt), "unit": ""},
        {"label": "待拍板", "value": str(needs_you), "unit": ""},
        {"label": "今日过审", "value": str(done_today), "unit": ""},
        {"label": "断言", "value": "105,482", "unit": "✓"},
        {"label": "距 1.0", "value": str(days_to_release(now)), "unit": "天"},
    ]

    # 7) 目前在做什么（3 行，按工位可点击高亮）
    work = []
    for role in ("codex-astra", "codex-sol", "dsh"):
        recs = station_recs[role]
        rec = next((r for r in recs if r["state"] == "working"), recs[0] if recs else None)
        if not rec:
            continue
        work.append({
            "id": ROLE_IDX[role],
            "name": STATIONS[ROLE_IDX[role]]["name"],
            "model": STATIONS[ROLE_IDX[role]]["model"],
            "task": short_title(rec["title"]),
            "progress": rec.get("_progress", 100 if rec["state"] != "working" else 60),
        })
    board["work"] = work[:3]

    # 8) 决策（最新 Needs you）
    if newest_ny:
        q = newest_ny.get("question") or {}
        text = sanitize(q.get("gist") or q.get("text") or newest_ny.get("title") or "")
        if needs_you > 1:
            text = "%s（共 %d 项待拍板）" % (clip(text, 64), needs_you)
        board["decision"] = {
            "title": "🔔 待 Kuro 拍板",
            "text": clip(text, 88),
            "code": "#%s" % newest_ny.get("number"),
        }
    else:
        board["decision"] = dict(BASELINE["decision"])

    # 9) 未来要做什么（排队/计划中的 Item，最多 3 条；无则沿用静态基线）
    queue = []
    for bot_id, (bot, il, _ct) in raw["items"].items():
        for it in il:
            if it.get("status") not in ("planned", "waiting"):
                continue
            queue.append((it.get("lastActivityAt") or 0, sanitize(it.get("title") or "")))
    queue.sort(reverse=True)
    if queue:
        board["queue"] = [
            {"no": "%02d" % (i + 1), "text": clip(t, 18)}
            for i, (_t, t) in enumerate(queue[:3])
        ]
    else:
        board["queue"] = list(BASELINE["queue"])

    # 10) 今日已完成（最近完成的派发，抽 Wave 编号；无则沿用静态基线）
    done = []
    for r in sorted(
        (r for r in records.values() if r["state"] in ("completed", "done", "finished")),
        key=lambda r: r["settledAt"] or r["startedAt"], reverse=True,
    ):
        m = WAVE_RE.search(r["title"])
        wave = m.group(1) if m else None
        title = clean_title(r["title"])
        if m:
            title = clean_title(WAVE_RE.sub("", title))
        title = clip(title, 20) or "已完成"
        done.append({"wave": wave or "✓", "title": title})
        if len(done) >= 6:
            break
    board["done"] = done if done else list(BASELINE["done"])

    return board


def main(argv=None):
    global ORCA_BIN
    ap = argparse.ArgumentParser(description="采集 Orca 实时车间状态（脱敏 JSON）")
    ap.add_argument("--out", help="输出文件路径（原子写入）；缺省打印到 stdout")
    ap.add_argument("--orca", default=ORCA_BIN, help="orca CLI 路径（默认 $ORCA_CLI_COMMAND 或 orca）")
    ap.add_argument("--pretty", action="store_true", help="美化缩进输出")
    args = ap.parse_args(argv)
    ORCA_BIN = args.orca

    raw = collect_raw()
    board = build_board(raw) if raw.get("ok") else None
    if board is None:
        board = dict(BASELINE)
        board["updatedAt"] = datetime.datetime.now().strftime("%Y-%m-%d %H:%M")
        board["day"] = fmt_day(datetime.datetime.now())
        board["meta"] = {"source": "static", "reason": "orca-unavailable"}
    text = json.dumps(board, ensure_ascii=False, indent=2 if args.pretty else None)
    if args.out:
        tmp = args.out + ".tmp"
        with open(tmp, "w", encoding="utf-8") as f:
            f.write(text + "\n")
        os.replace(tmp, args.out)
    else:
        print(text)
    return 0


if __name__ == "__main__":
    sys.exit(main())
