<script setup lang="ts">
  import { useTranslate } from "~/composables/useTranslate"
  import type { I18nString } from "~/types/util/I18nString"

  defineOptions({ name: "SectionLegalBanner" })

  defineProps<{
    title: I18nString
    subtitle?: I18nString
    lines?: { text: I18nString; href?: string }[]
  }>()

  const t = useTranslate()
</script>

<template>
  <section
    class="bg-white px-6 py-10 text-brand-ink lg:px-12 xl:px-[229px] xl:pb-[80px] xl:pt-0"
  >
    <div class="mx-auto max-w-4xl xl:mx-0 xl:max-w-none">
      <div
        class="about-gradient-horizontal rounded-2xl px-8 py-8 text-white lg:px-10 xl:rounded-[20px] xl:px-10 xl:py-[39px]"
      >
        <p class="text-lg font-bold xl:text-[24px] xl:leading-[30px]">
          {{ t(title) }}
        </p>
        <p
          v-if="subtitle"
          class="mt-1 font-semibold xl:mt-0 xl:text-[24px] xl:font-bold xl:leading-[30px]"
        >
          {{ t(subtitle) }}
        </p>
        <p
          v-for="(l, i) of lines"
          :key="i"
          class="mt-1 font-semibold xl:mt-0 xl:text-[24px] xl:font-bold xl:leading-[30px]"
        >
          <a
            v-if="l.href"
            :href="l.href"
            class="underline underline-offset-2 hover:text-white/80 xl:no-underline xl:hover:text-white"
          >
            {{ t(l.text) }}
          </a>
          <span v-else>{{ t(l.text) }}</span>
        </p>
      </div>
    </div>
  </section>
</template>
