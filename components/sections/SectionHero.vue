<script setup lang="ts">
  import FigmaIcon from "~/components/home/FigmaIcon.vue"
  import { useTranslate } from "~/composables/useTranslate"
  import type { I18nString } from "~/types/util/I18nString"

  defineOptions({ name: "SectionHero" })

  const p = defineProps<{
    title?: I18nString | string
    lead?: I18nString | string
    ctaLabel?: I18nString | string
    ctaUrl?: string
    ctaHref?: string
    trust?: I18nString | string
    image?: string
    badgeValue?: string
    badgeLabel?: I18nString | string
  }>()

  const t = useTranslate()
</script>

<template>
  <section
    class="bg-band-sharp flex h-[calc(100vh-4rem)] items-center px-6 lg:px-12 xl:h-[725px] xl:items-start xl:px-[120px] xl:pt-[120px]"
  >
    <div
      class="mx-auto grid w-full max-w-[1272px] items-center gap-12 lg:grid-cols-[1fr_1.05fr] xl:grid-cols-[602px_624px] xl:gap-[46px]"
    >
      <div class="xl:w-[602px]">
        <h1
          class="text-4xl font-bold leading-[1.05] text-white sm:text-5xl lg:text-[60px] xl:h-[235px] xl:text-[52px] xl:leading-[59px]"
        >
          {{ t(title) }}
        </h1>
        <p
          v-if="lead"
          class="mt-7 max-w-xl text-lg leading-7 text-white/75 xl:mt-[44px] xl:h-[50px] xl:max-w-[498px] xl:text-[18px] xl:leading-[25px]"
        >
          {{ t(lead) }}
        </p>
        <div class="mt-9 xl:mt-[44px] xl:h-[121px]">
          <a
            :href="ctaUrl || ctaHref || '#kontakt'"
            class="flex w-full max-w-[384px] items-center justify-center rounded-xl bg-white px-8 py-4 text-center text-[18px] font-bold leading-[1.15] text-brand-blue xl:h-[78px] xl:w-[384px]"
          >
            <span class="max-w-[320px]">
              Jetzt Termin vereinbaren – Lassen Sie uns gemeinsam ein Lächeln
              übergeben
            </span>
          </a>
          <p
            class="mt-4 flex items-center gap-3 text-[16px] leading-none text-white xl:mt-[19px]"
          >
            <FigmaIcon
              src="/img/icons/hero-check.svg"
              :width="24"
              :height="24"
            />
            Kostenlose Besichtigung &amp; Offerte · Keine versteckten Kosten
          </p>
        </div>
      </div>

      <div class="relative xl:h-[485px]">
        <NuxtImg
          :src="image"
          alt=""
          class="aspect-[4/3] w-full rounded-[1.75rem] object-cover shadow-2xl shadow-black/30 xl:aspect-auto xl:h-[462px] xl:w-[624px] xl:rounded-[28px]"
        />
        <div
          v-if="badgeValue"
          class="about-gradient-horizontal absolute -bottom-6 left-6 flex items-center gap-[15px] rounded-[25px] pb-[29px] pl-[18px] pr-6 pt-[30px] shadow-[0_4px_13.55px_rgba(0,0,0,0.87)] sm:-left-6 xl:-bottom-[23px] xl:-left-[108px] xl:h-[128px] xl:w-[243px]"
        >
          <span
            class="grid h-[69px] w-[57px] shrink-0 place-items-center rounded-[33px] bg-white/30"
          >
            <FigmaIcon
              src="/img/icons/hero-medal.svg"
              :width="31"
              :height="40"
            />
          </span>
          <span class="w-[129px] text-white">
            <span class="block text-[24px] font-bold leading-none">
              {{ badgeValue }}
            </span>
            <span class="block text-[18px] font-bold leading-[1.2]">
              {{ t(badgeLabel!) }}
            </span>
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
