<script setup lang="ts">
  import { useTranslate } from "~/composables/useTranslate"
  import type { I18nString } from "~/types/util/I18nString"

  defineOptions({ name: "SectionServicesHero" })

  defineProps<{
    pill: I18nString | string
    title: I18nString | string
    lead: I18nString | string
    ctaLabel: I18nString | string
    ctaUrl?: string
    phoneLabel: I18nString | string
    phoneUrl?: string
    trust: I18nString | string
  }>()

  const t = useTranslate()
</script>

<template>
  <section
    class="px-6 py-20 text-center lg:px-12 xl:box-border xl:h-[670px] xl:px-[120px] xl:pt-[80px]"
  >
    <div class="mx-auto max-w-[1272px]">
      <span class="section-pill">
        {{ t(pill) }}
      </span>
      <h1
        class="mx-auto mt-7 max-w-[840px] text-4xl font-bold leading-[1.08] text-white sm:text-5xl xl:mt-10 xl:text-[56px] xl:leading-[60px]"
      >
        {{ t(title) }}
      </h1>
      <p
        class="mx-auto mt-6 max-w-[972px] text-[18px] leading-[30px] text-white xl:mt-10"
      >
        {{ t(lead) }}
      </p>
      <div
        class="mt-9 flex flex-wrap items-center justify-center gap-10 xl:mt-16"
      >
        <a
          :href="ctaUrl || '#kontakt'"
          class="rounded-[12px] bg-white px-8 py-4 text-[18px] font-bold text-brand-blue transition hover:bg-white/90"
        >
          {{ t(ctaLabel) }}
        </a>
        <a
          :href="phoneUrl || '#kontakt'"
          class="rounded-[12px] border border-white px-8 py-4 text-[18px] font-bold text-white transition hover:bg-white/10"
        >
          {{ t(phoneLabel) }}
        </a>
      </div>
      <p class="mt-7 text-[20px] capitalize text-white xl:mt-11">
        {{ t(trust) }}
      </p>
    </div>
  </section>
</template>
