<script setup lang="ts">
  import AvIcon from "~/components/common/AvIcon.vue"
  import FigmaIcon from "~/components/home/FigmaIcon.vue"
  import { useTranslate } from "~/composables/useTranslate"
  import type { I18nString } from "~/types/util/I18nString"

  defineOptions({ name: "SectionPromise" })

  defineProps<{
    eyebrow: I18nString | string
    title: I18nString | string
    lead: I18nString | string
    cards: {
      icon: string
      title: I18nString | string
      text: I18nString | string
    }[]
    stats: { value: string; label: I18nString | string }[]
  }>()

  const t = useTranslate()

  const promiseIcons: Record<
    string,
    { src: string; width: number; height: number }
  > = {
    "23+ Jahre Erfahrung": {
      src: "/img/icons/promise-medal.svg",
      width: 36,
      height: 37,
    },
    Qualitätsgarantie: {
      src: "/img/icons/shield.svg",
      width: 39,
      height: 42,
    },
    "Persönlicher Service": {
      src: "/img/icons/promise-user.svg",
      width: 46,
      height: 38,
    },
    Umweltfreundlich: {
      src: "/img/icons/leaf.svg",
      width: 43,
      height: 37,
    },
  }

  function promiseIcon(title: string) {
    return promiseIcons[title]
  }
</script>

<template>
  <section
    class="bg-[#ededed] px-6 py-20 text-black lg:px-12 xl:box-border xl:h-[937px] xl:px-[120px] xl:pb-[80px] xl:pt-[80px]"
  >
    <div class="mx-auto max-w-[1272px]">
      <div class="mx-auto max-w-[850px] text-center xl:h-[169px]">
        <p class="text-[18px] font-bold leading-[22px] text-brand-red">
          {{ t(eyebrow) }}
        </p>
        <h2
          class="mt-3 text-3xl font-bold leading-tight text-black xl:mt-6 xl:text-[40px] xl:leading-[55px]"
        >
          {{ t(title) }}
        </h2>
        <p
          class="mx-auto mt-4 max-w-[498px] text-[18px] leading-[1.2] text-black xl:mt-6 xl:leading-[22px]"
        >
          {{ t(lead) }}
        </p>
      </div>

      <div
        class="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:mt-16"
        :class="cards.length > 3 ? 'xl:grid-cols-4' : ''"
      >
        <div
          v-for="(c, i) of cards"
          :key="i"
          class="flex flex-col items-center gap-3 rounded-[20px] bg-white/20 px-6 py-8 text-center shadow-[0px_4px_35.8px_rgba(0,0,0,0.13)] xl:h-[270px] xl:gap-0 xl:px-4 xl:pt-[39px]"
        >
          <span
            class="about-gradient-horizontal grid size-[100px] place-items-center rounded-full text-white"
          >
            <FigmaIcon
              v-if="promiseIcon(t(c.title))"
              :src="promiseIcon(t(c.title)).src"
              :width="promiseIcon(t(c.title)).width"
              :height="promiseIcon(t(c.title)).height"
            />
            <span v-else class="block size-9">
              <AvIcon :name="c.icon as any" />
            </span>
          </span>
          <h3 class="text-[24px] font-bold leading-[30px] text-black xl:mt-3">
            {{ t(c.title) }}
          </h3>
          <p class="max-w-[245px] text-[18px] leading-[1.2] text-black xl:mt-3">
            {{ t(c.text) }}
          </p>
        </div>
      </div>

      <div
        class="about-gradient-horizontal mt-8 grid grid-cols-2 items-center gap-6 rounded-[20px] py-[61px] text-center text-white lg:grid-cols-4 xl:mt-16 xl:h-[210px] xl:py-0"
      >
        <div v-for="(s, i) of stats" :key="i">
          <p class="text-[48px] font-bold leading-[1.14]">{{ s.value }}</p>
          <p class="mt-2 text-[20px] capitalize">{{ t(s.label) }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
