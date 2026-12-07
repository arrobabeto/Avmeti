<script setup lang="ts">
  import AvIcon from "~/components/common/AvIcon.vue"
  import { useTranslate } from "~/composables/useTranslate"
  import type { I18nString } from "~/types/util/I18nString"

  defineOptions({ name: "SectionPromise" })

  defineProps<{
    eyebrow: I18nString
    title: I18nString
    lead: I18nString
    cards: { icon: string; title: I18nString; text: I18nString }[]
    stats: { value: string; label: I18nString }[]
  }>()

  const t = useTranslate()
</script>

<template>
  <section class="bg-[#ededed] px-6 py-20 text-black lg:px-12 xl:px-[120px]">
    <div class="mx-auto max-w-[1272px]">
      <div class="text-center">
        <p class="text-[18px] font-bold leading-[1.2] text-brand-red">
          {{ t(eyebrow) }}
        </p>
        <h2 class="mt-3 text-3xl font-bold text-black lg:text-[40px]">
          {{ t(title) }}
        </h2>
        <p
          class="mx-auto mt-4 max-w-[498px] text-[18px] leading-[1.2] text-black"
        >
          {{ t(lead) }}
        </p>
      </div>

      <div class="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="(c, i) of cards"
          :key="i"
          class="flex flex-col items-center justify-center gap-3 rounded-[20px] bg-white/20 px-6 pb-[41px] pt-[46px] text-center shadow-[0px_4px_35.8px_rgba(0,0,0,0.13)]"
        >
          <span
            class="about-gradient-horizontal grid size-[100px] place-items-center rounded-full text-white"
          >
            <span class="block size-9">
              <AvIcon :name="c.icon as any" />
            </span>
          </span>
          <h3 class="text-[24px] font-bold text-black">{{ t(c.title) }}</h3>
          <p class="max-w-[215px] text-[18px] leading-[1.2] text-black">
            {{ t(c.text) }}
          </p>
        </div>
      </div>

      <div
        class="about-gradient-horizontal mt-8 grid grid-cols-2 gap-6 rounded-[20px] py-[61px] text-center text-white lg:grid-cols-4"
      >
        <div v-for="(s, i) of stats" :key="i">
          <p class="text-[48px] font-bold leading-[1.14]">{{ s.value }}</p>
          <p class="mt-2 text-[20px] capitalize">{{ t(s.label) }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
