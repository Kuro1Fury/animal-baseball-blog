<script setup>
import { withBase } from 'vitepress'

const props = defineProps({
  src: { type: String, required: true },
  poster: { type: String, default: '' },
  caption: { type: String, default: '' }
})
</script>

<template>
  <figure class="aba-video">
    <video
      controls
      playsinline
      preload="metadata"
      :src="withBase(props.src)"
      :poster="props.poster ? withBase(props.poster) : undefined"
    />
    <figcaption v-if="props.caption">{{ props.caption }}</figcaption>
  </figure>
</template>
