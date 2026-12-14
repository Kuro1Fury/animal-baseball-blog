---
layout: page
title: 研发车间
description: 动物棒球 v2 的 24H 研发车间看板：谁在岗、在做什么、今日过审了什么。
---

<div class="factory-page">
  <FactoryBoard />
  <p class="factory-note">本机直连 orca 每 5 秒实时刷新；公网镜像每 30 秒拉取同步快照；无 live 数据时自动回退静态基线。点击工位或左栏工单可高亮对应任务。</p>
</div>

<style>
.factory-page { max-width: 1660px; margin: 0 auto; padding: 22px 20px 60px; }
.factory-note { margin-top: 14px; text-align: center; font-size: 12px; color: var(--vp-c-text-3); }
@media (max-width: 900px) {
  .factory-page { padding: 12px 10px 40px; }
}
</style>
