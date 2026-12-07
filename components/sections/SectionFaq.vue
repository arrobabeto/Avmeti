<script setup lang="ts">
  import { useTranslate } from "~/composables/useTranslate"
  import type { I18nString } from "~/types/util/I18nString"

  defineOptions({ name: "SectionFaq" })

  defineProps<{
    eyebrow: I18nString | string
    title: I18nString | string
    lead: I18nString | string
    faqs: { question: I18nString | string; answer: I18nString | string }[]
    ctaText: I18nString | string
    ctaLabel: I18nString | string
    ctaUrl?: string
  }>()

  const t = useTranslate()
</script>

<template>
  <section
    class="bg-white px-6 py-16 text-black lg:px-12 xl:box-border xl:h-[1837px] xl:px-[120px] xl:pb-[80px] xl:pt-[80px]"
  >
    <div class="mx-auto max-w-[1272px]">
      <div class="mx-auto max-w-[850px] text-center xl:h-[147px]">
        <p class="text-[18px] font-bold leading-[22px] text-brand-red">
          {{ t(eyebrow) }}
        </p>
        <h2
          class="mt-3 text-3xl font-bold leading-tight text-black xl:mt-6 xl:text-[40px] xl:leading-[55px]"
        >
          {{ t(title) }}
        </h2>
        <p
          class="mx-auto mt-4 max-w-[667px] text-[18px] leading-[1.2] text-black xl:mt-6 xl:leading-[22px]"
        >
          {{ t(lead) }}
        </p>
      </div>

      <div class="mx-auto mt-12 flex max-w-[1082px] flex-col gap-6 xl:mt-24">
        <article
          v-for="(f, i) of faqs"
          :key="i"
          class="flex flex-col gap-6 rounded-[20px] border border-brand-red px-6 py-8 sm:px-10"
        >
          <div class="flex items-center justify-between gap-6">
            <h3
              class="text-[20px] font-bold capitalize leading-none text-black"
            >
              {{ t(f.question) }}
            </h3>
            <span class="h-[6px] w-5 shrink-0 bg-brand-red" />
          </div>
          <p class="max-w-[867px] text-[18px] leading-[1.2] text-black">
            {{ t(f.answer) }}
          </p>
        </article>
      </div>

      <div class="mt-12 text-center xl:mt-24">
        <p class="text-[20px] leading-[1.2] text-black">{{ t(ctaText) }}</p>
        <a
          :href="ctaUrl || '#kontakt'"
          class="mt-7 inline-flex h-[55px] items-center justify-center rounded-[12px] bg-brand-blue px-8 text-[18px] font-bold text-white transition hover:bg-brand-blue-dark"
        >
          {{ t(ctaLabel) }}
        </a>
      </div>
    </div>
  </section>
</template>
