<script setup lang="ts">
  import AvIcon from "~/components/common/AvIcon.vue"
  import FigmaIcon from "~/components/home/FigmaIcon.vue"
  import { useTranslate } from "~/composables/useTranslate"
  import type { I18nString } from "~/types/util/I18nString"

  defineOptions({ name: "SectionServicesGrid" })

  defineProps<{
    eyebrow: I18nString
    title: I18nString
    lead: I18nString
    linkLabel: I18nString
    services: {
      icon: string
      title: I18nString
      text: I18nString
      features: I18nString[]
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
    class="bg-white px-6 py-20 text-black lg:px-12 xl:px-[120px] xl:py-[120px]"
  >
    <div class="mx-auto max-w-[1272px]">
      <div class="text-center">
        <p class="text-[18px] font-bold leading-[1.2] text-brand-red">
          {{ t(eyebrow) }}
        </p>
        <h2 class="mt-3 text-3xl font-bold text-black lg:text-[40px]">
          {{ t(title) }}
        </h2>
        <p
          class="mx-auto mt-4 max-w-[667px] text-[18px] leading-[1.2] text-black"
        >
          {{ t(lead) }}
        </p>
      </div>

      <div class="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="(s, i) of services"
          :key="i"
          class="flex flex-col rounded-[20px] border border-[#101010] bg-white py-8 pl-[42px] pr-6"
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
