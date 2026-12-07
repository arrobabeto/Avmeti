<script setup lang="ts">
  import { ref } from "vue"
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
  const openIndex = ref<number | null>(null)

  function toggle(index: number) {
    openIndex.value = openIndex.value === index ? null : index
  }
</script>

<template>
  <section
    class="bg-white px-6 py-16 text-black lg:px-12 xl:box-border xl:px-[120px] xl:pb-[80px] xl:pt-[80px]"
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
          class="rounded-[20px] border border-brand-red px-6 py-8 sm:px-10"
        >
          <button
            type="button"
            class="flex w-full items-center justify-between gap-6 text-left"
            :aria-expanded="openIndex === i"
            @click="toggle(i)"
          >
            <h3
              class="text-[20px] font-bold capitalize leading-none text-black"
            >
              {{ t(f.question) }}
            </h3>
            <span class="relative size-5 shrink-0" aria-hidden="true">
              <span
                class="absolute left-0 top-1/2 h-[6px] w-5 -translate-y-1/2 bg-brand-red"
              />
              <span
                v-if="openIndex !== i"
                class="absolute left-1/2 top-0 h-5 w-[6px] -translate-x-1/2 bg-brand-red"
              />
            </span>
          </button>
          <p
            v-if="openIndex === i"
            class="mt-6 max-w-[867px] text-[18px] leading-[1.2] text-black"
          >
            {{ t(f.answer) }}
          </p>
        </article>
      </div>

      <div
        class="mt-12 flex flex-col items-center justify-center gap-7 rounded-[20px] bg-[#e9e9ea] px-6 py-10 text-center xl:mt-24 xl:h-[188px]"
      >
        <p class="text-[20px] capitalize leading-none text-black">
          {{ t(ctaText) }}
        </p>
        <a
          :href="ctaUrl || '#kontakt'"
          class="inline-flex h-[55px] items-center justify-center rounded-[12px] bg-brand-blue px-8 text-[18px] font-bold text-white transition hover:bg-brand-blue-dark"
        >
          {{ t(ctaLabel) }}
        </a>
      </div>
    </div>
  </section>
</template>
