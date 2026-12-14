#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
serve_local_factory.py — 本机 5 秒实时看板服务（Python 标准库，零第三方依赖）。

- 直连本机 orca CLI：后台线程每 5 秒重跑 collect_orca_factory_state.py，请求永远命中缓存，
  绝不阻塞。
- 静态托管 VitePress 构建产物 docs/.vitepress/dist。
- 重定向：/ 与 /factory/ → /animal-baseball-blog/factory/（车间直达）。
- /factory-live.json（以及任意以 factory-live.json 结尾的路径）返回最新采集结果。

一键启动：
  前台：  python3 scripts/factory-live/serve_local_factory.py
  后台：  nohup python3 scripts/factory-live/serve_local_factory.py \
            > /tmp/factory-live-server.log 2>&1 &
  停止：  pkill -f serve_local_factory.py

访问： http://127.0.0.1:4399/          （重定向到车间页面）
       http://127.0.0.1:4399/factory/  （重定向到车间页面）
       http://127.0.0.1:4399/factory-live.json
"""
import argparse
import json
import os
import posixpath
import subprocess
import sys
import threading
import time
import urllib.parse
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
REPO_ROOT = os.path.abspath(os.path.join(SCRIPT_DIR, "..", ".."))
COLLECTOR = os.path.join(SCRIPT_DIR, "collect_orca_factory_state.py")
DIST_DIR = os.path.join(REPO_ROOT, "docs", ".vitepress", "dist")

BASE_PATH = "animal-baseball-blog"
FACTORY_PAGE = "/%s/factory/" % BASE_PATH

MIME = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".mjs": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".webp": "image/webp",
    ".ico": "image/x-icon",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
    ".ttf": "font/ttf",
    ".txt": "text/plain; charset=utf-8",
    ".xml": "application/xml",
    ".webmanifest": "application/manifest+json",
    ".mp4": "video/mp4",
    ".wasm": "application/wasm",
}


class FactoryState(object):
    """缓存最新采集结果；后台线程刷新。"""

    def __init__(self, interval, timeout):
        self.interval = interval
        self.timeout = timeout
        self.lock = threading.Lock()
        self.payload = None
        self.mtime = 0.0
        self.collected_at = 0
        self.source = "static"
        self._stop = threading.Event()

    def refresh_once(self):
        try:
            proc = subprocess.run(
                [sys.executable, COLLECTOR], capture_output=True, text=True,
                timeout=self.timeout, cwd=REPO_ROOT,
            )
            out = (proc.stdout or "").strip()
            if proc.returncode == 0 and out:
                data = json.loads(out)
                if isinstance(data, dict) and data.get("stations"):
                    with self.lock:
                        self.payload = out.encode("utf-8")
                        self.mtime = time.time()
                        self.source = (data.get("meta") or {}).get("source", "orca")
                        self.collected_at = (data.get("meta") or {}).get("collectedAt", 0)
                    return True
        except Exception:
            pass
        return False

    def run(self):
        while not self._stop.is_set():
            self.refresh_once()
            self._stop.wait(self.interval)

    def get(self):
        with self.lock:
            return self.payload, self.mtime, self.source

    def stop(self):
        self._stop.set()


class Handler(BaseHTTPRequestHandler):
    server_version = "FactoryLive/1.0"

    # 关闭每次请求的日志刷屏
    def log_message(self, fmt, *args):
        pass

    def _send(self, code, body, ctype="text/plain; charset=utf-8", extra=None):
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        for k, v in (extra or {}).items():
            self.send_header(k, v)
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def _redirect(self, target):
        self.send_response(302)
        self.send_header("Location", target)
        self.send_header("Content-Length", "0")
        self.end_headers()

    def do_GET(self):
        path = urllib.parse.urlparse(self.path).path

        # 1) 实时 JSON（任意以 factory-live.json 结尾的路径，兼容两种 base）
        if path == "/factory-live.json" or path.endswith("/factory-live.json"):
            payload, _mtime, source = self.server.state.get()
            if payload is None:
                self._send(503, b'{"error":"live data not ready yet"}\n',
                           "application/json; charset=utf-8")
                return
            self._send(200, payload, "application/json; charset=utf-8",
                       {"Cache-Control": "no-store", "X-Factory-Live": source})
            return

        # 2) 直达车间的重定向
        if path in ("/", "/index.html"):
            self._redirect(FACTORY_PAGE)
            return
        if path in ("/factory", "/factory/"):
            self._redirect(FACTORY_PAGE)
            return

        # 3) 静态托管 dist（兼容 /animal-baseball-blog/ 前缀与无前缀两种路径）
        rel = path.lstrip("/")
        if rel == BASE_PATH:
            self._redirect("/%s/" % BASE_PATH)
            return
        if rel.startswith(BASE_PATH + "/"):
            rel = rel[len(BASE_PATH) + 1:]
        if not rel:
            rel = "index.html"
        rel = urllib.parse.unquote(rel)
        rel = posixpath.normpath(rel).lstrip("/")
        if rel in ("", "."):
            rel = "index.html"
        if ".." in rel.split("/"):
            self._send(403, b"forbidden\n")
            return

        target = os.path.join(DIST_DIR, rel)
        if os.path.isdir(target):
            # 目录直接出 index.html，避免与 normpath 斜杠剥离冲突的重定向环
            target = os.path.join(target, "index.html")
        elif not os.path.exists(target) and "." not in os.path.basename(rel):
            # VitePress clean URL：/factory → /factory.html
            alt = target + ".html"
            if os.path.exists(alt):
                target = alt

        if not os.path.isfile(target):
            self._send(404, b"404 not found\n")
            return
        ext = os.path.splitext(target)[1].lower()
        ctype = MIME.get(ext, "application/octet-stream")
        with open(target, "rb") as f:
            body = f.read()
        self._send(200, body, ctype)


def main(argv=None):
    global DIST_DIR
    ap = argparse.ArgumentParser(description="本机 5 秒实时车间看板服务")
    ap.add_argument("--port", type=int, default=4399, help="监听端口（默认 4399）")
    ap.add_argument("--host", default="127.0.0.1", help="监听地址（默认 127.0.0.1，仅本机）")
    ap.add_argument("--dist", default=DIST_DIR, help="VitePress dist 目录")
    ap.add_argument("--interval", type=int, default=5, help="采集刷新间隔秒数（默认 5）")
    ap.add_argument("--timeout", type=int, default=20, help="单次采集超时秒数")
    args = ap.parse_args(argv)

    DIST_DIR = args.dist
    if not os.path.isdir(DIST_DIR):
        print("dist 目录不存在：%s（先跑 npm run docs:build）" % DIST_DIR, file=sys.stderr)
        sys.exit(2)

    state = FactoryState(args.interval, args.timeout)
    state.refresh_once()
    worker = threading.Thread(target=state.run, daemon=True, name="factory-live-refresh")
    worker.start()

    httpd = ThreadingHTTPServer((args.host, args.port), Handler)
    httpd.state = state
    print("═" * 66, flush=True)
    print(" 动物棒球 v2 · 研发车间实时看板（本机 5 秒直连 orca）", flush=True)
    print("═" * 66, flush=True)
    print("  车间页面    http://127.0.0.1:%d/factory/" % args.port, flush=True)
    print("  实时 JSON   http://127.0.0.1:%d/factory-live.json" % args.port, flush=True)
    print("  采集间隔    %d 秒（后台线程，请求零阻塞）" % args.interval, flush=True)
    print("  当前数据源  %s" % state.source, flush=True)
    print("  停止        Ctrl+C 或 pkill -f serve_local_factory.py", flush=True)
    print("═" * 66, flush=True)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n已停止。")
    finally:
        state.stop()
        httpd.server_close()


if __name__ == "__main__":
    sys.exit(main())
