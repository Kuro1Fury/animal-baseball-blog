<script setup>
import { ref } from 'vue'
const props = defineProps({
  src: { type: String, required: true },
  full: { type: String, default: '' },
  alt: { type: String, default: '' },
  title: { type: String, default: '' },
  desc: { type: String, default: '' },
  eager: { type: Boolean, default: false }
})
const open = ref(false)
const fullUrl = () => props.full || props.src
</script>
<template>
  <figure class="t25-shot">
    <button class="t25-shot__btn" type="button" :aria-label="title || alt" @click="open = true">
      <img :src="src" :alt="alt || title" :loading="eager ? 'eager' : 'lazy'" decoding="async">
    </button>
    <figcaption v-if="$slots.default"><slot /></figcaption>
    <Teleport to="body">
      <div v-if="open" class="t25-lb" role="dialog" aria-modal="true" :aria-label="title || alt" @click.self="open = false">
        <div class="t25-lb__panel">
          <div class="t25-lb__bar">
            <strong>{{ title || alt }}</strong>
            <div>
              <a :href="fullUrl()" target="_blank" rel="noopener">新标签打开原图 ↗</a>
              <button type="button" @click="open = false">关闭 ✕</button>
            </div>
          </div>
          <div class="t25-lb__img"><img :src="fullUrl()" :alt="alt || title"></div>
          <p v-if="desc" class="t25-lb__desc">{{ desc }}</p>
        </div>
      </div>
    </Teleport>
  </figure>
</template>
