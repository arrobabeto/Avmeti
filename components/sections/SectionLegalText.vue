<script setup lang="ts">
  import { useTranslate } from "~/composables/useTranslate"
  import type { I18nString } from "~/types/util/I18nString"

  defineOptions({ name: "SectionLegalText" })

  defineProps<{
    blocks: { heading: I18nString; text: I18nString }[]
  }>()

  const t = useTranslate()
</script>

<template>
  <section
    class="bg-white px-6 py-10 text-brand-ink lg:px-12 xl:px-[229px] xl:pb-[80px] xl:pt-0"
  >
    <div class="mx-auto max-w-4xl space-y-8 xl:mx-0 xl:max-w-none">
      <div v-for="(b, i) of blocks" :key="i">
        <h2
          class="text-lg font-bold text-brand-ink xl:text-[24px] xl:leading-[36px] xl:text-black"
        >
          {{ t(b.heading) }}
        </h2>
        <p
          class="mt-2 text-[15px] leading-7 text-[#4b5563] xl:mt-6 xl:text-[20px] xl:font-normal xl:capitalize xl:leading-[25px] xl:text-black"
        >
          {{ t(b.text) }}
        </p>
      </div>
    </div>
  </section>
</template>
