<script setup>
import { withBase } from 'vitepress'
</script>
<template>
  <footer class="t25-footer">
    <div><b>Animal Baseball v2</b> · 暖阳手办球场里的动物棒球派对</div>
    <div class="t25-footer-links">
      <a :href="withBase('/project/')">玩法与醍醐味</a>
      <a :href="withBase('/guide/player-manual')">玩家手册</a>
      <a :href="withBase('/changelog/')">每日更新</a>
      <a :href="withBase('/progress/')">进度</a>
      <a :href="withBase('/decisions/')">决策记录</a>
      <a :href="withBase('/review/')">审图现场</a>
      <a :href="withBase('/team-diary/')">协作日记</a>
    </div>
  </footer>
</template>
