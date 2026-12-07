<script setup lang="ts">
  defineProps<{
    src: string
    width: number
    height: number
  }>()
</script>

<template>
  <!-- SVGs from the frame. A plain img keeps the vectors sharp; Nuxt Image rasterizes them. -->
  <!-- eslint-disable vue/no-restricted-html-elements -->
  <img
    :src="src"
    alt=""
    :width="width"
    :height="height"
    class="block max-w-none shrink-0"
  />
</template>
