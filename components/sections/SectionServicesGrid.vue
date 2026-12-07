<script setup lang="ts">
  import AvIcon from "~/components/common/AvIcon.vue"
  import FigmaIcon from "~/components/home/FigmaIcon.vue"
  import { useTranslate } from "~/composables/useTranslate"
  import type { I18nString } from "~/types/util/I18nString"

  defineOptions({ name: "SectionServicesGrid" })

  defineProps<{
    eyebrow: I18nString | string
    title: I18nString | string
    lead: I18nString | string
    linkLabel: I18nString | string
    services: {
      icon: string
      title: I18nString | string
      text: I18nString | string
      features: (I18nString | string)[]
    }[]
  }>()

  const t = useTranslate()

  const serviceIcons: Record<
    string,
    { src: string; width: number; height: number }
  > = {
    Unterhaltsreinigung: {
      src: "/img/icons/service-broom.svg",
      width: 38,
      height: 30,
    },
    Hauswartung: {
      src: "/img/icons/service-tools.svg",
      width: 34,
      height: 34,
    },
    Gartenarbeiten: {
      src: "/img/icons/service-leaf.svg",
      width: 40,
      height: 35,
    },
    Baureinigung: {
      src: "/img/icons/service-hardhat.svg",
      width: 36,
      height: 27,
    },
    Endreinigung: {
      src: "/img/icons/service-home.svg",
      width: 46,
      height: 41,
    },
    Grundreinigung: {
      src: "/img/icons/service-spray.svg",
      width: 33,
      height: 33,
    },
    Lüftungsreinigung: {
      src: "/img/icons/service-wind.svg",
      width: 36,
      height: 36,
    },
    Solaranlagenreinigung: {
      src: "/img/icons/service-solar.svg",
      width: 42,
      height: 35,
    },
    Spezialreinigung: {
      src: "/img/icons/service-star.svg",
      width: 35,
      height: 33,
    },
  }

  function serviceIcon(title: string) {
    return serviceIcons[title]
  }
</script>

<template>
  <section
    class="bg-white px-6 py-20 text-black lg:px-12 xl:box-border xl:h-[1762px] xl:px-[120px] xl:pb-[80px] xl:pt-[80px]"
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
          class="mx-auto mt-4 max-w-[667px] text-[18px] leading-[1.2] text-black xl:mt-6 xl:leading-[22px]"
        >
          {{ t(lead) }}
        </p>
      </div>

      <div
        class="mt-12 grid gap-x-6 gap-y-[38px] md:grid-cols-2 lg:grid-cols-3 xl:mt-16"
      >
        <article
          v-for="(s, i) of services"
          :key="i"
          class="flex flex-col justify-center rounded-[20px] border border-[#101010] bg-white py-8 pl-[42px] pr-6 xl:h-[431px] xl:py-0"
        >
          <span
            class="about-gradient-horizontal grid h-[91px] w-[99px] place-items-center rounded-[16px]"
          >
            <FigmaIcon
              v-if="serviceIcon(t(s.title))"
              :src="serviceIcon(t(s.title)).src"
              :width="serviceIcon(t(s.title)).width"
              :height="serviceIcon(t(s.title)).height"
            />
            <span v-else class="block size-8 text-white">
              <AvIcon :name="s.icon as any" />
            </span>
          </span>
          <h3 class="mt-6 text-[24px] font-bold text-black">
            {{ t(s.title) }}
          </h3>
          <p class="mt-3 max-w-[305px] text-[18px] leading-[1.2] text-black">
            {{ t(s.text) }}
          </p>
          <ul class="mt-5 flex flex-col gap-2">
            <li
              v-for="(f, fi) of s.features"
              :key="fi"
              class="flex items-center gap-[13px] text-[14px] leading-[1.2] text-black"
            >
              <FigmaIcon
                src="/img/icons/service-check.svg"
                :width="14"
                :height="10"
              />
              {{ t(f) }}
            </li>
          </ul>
          <a
            href="#kontakt"
            class="mt-6 text-[16px] font-bold leading-[1.2] text-brand-red"
          >
            {{ t(linkLabel) }}
          </a>
        </article>
      </div>
    </div>
  </section>
</template>
