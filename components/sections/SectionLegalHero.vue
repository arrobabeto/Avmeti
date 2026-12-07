<script setup lang="ts">
  import { useTranslate } from "~/composables/useTranslate"
  import type { I18nString } from "~/types/util/I18nString"

  defineOptions({ name: "SectionLegalHero" })

  defineProps<{
    title: I18nString
    meta?: { text: I18nString; tone?: "red" | "blue" }[]
  }>()

  const t = useTranslate()
</script>

<template>
  <section
    class="bg-white px-6 pb-6 pt-16 text-brand-ink lg:px-12 lg:pt-20 xl:px-[229px] xl:pb-[80px]"
  >
    <div class="mx-auto flex max-w-4xl flex-col xl:mx-0 xl:max-w-none">
      <h1
        class="text-4xl font-bold text-brand-blue lg:text-[44px] xl:text-[60px] xl:leading-none"
      >
        {{ t(title) }}
      </h1>
      <span
        class="relative mt-4 block h-1 w-16 shrink-0 rounded-full bg-brand-red xl:mt-8 xl:h-0 xl:w-[138.5px] xl:rounded-none xl:bg-transparent"
      >
        <span
          class="absolute left-0 top-1/2 hidden h-[7px] w-[138.5px] -translate-y-1/2 bg-brand-red xl:block"
        />
      </span>
      <div v-if="meta?.length" class="mt-6 space-y-1 xl:mt-6">
        <p
          v-for="(m, i) of meta"
          :key="i"
          class="text-sm font-medium xl:text-[20px] xl:font-normal xl:leading-[26px]"
          :class="m.tone === 'blue' ? 'text-brand-blue' : 'text-brand-red'"
        >
          {{ t(m.text) }}
        </p>
      </div>
    </div>
  </section>
</template>
