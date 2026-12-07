<script setup lang="ts">
  import FigmaIcon from "~/components/home/FigmaIcon.vue"

  type ValueItem = {
    icon: string
    w: number
    h: number
    title: string
    text: string
  }

  defineOptions({ name: "SectionAboutValues" })

  defineProps<{
    title: string
    lead: string
    primaryImage: string
    primaryCaption: string
    values: readonly ValueItem[]
    stats: readonly {
      value: string
      label: string
      card: string
      valueClass?: string
      labelClass?: string
    }[]
    secondaryImage: string
    secondaryCaption: string
  }>()
</script>

<template>
  <section class="text-brand-ink">
    <div class="bg-[#f4f4f4] px-6 py-20 lg:px-[120px] lg:pb-[67px]">
      <div class="mx-auto max-w-[1272px]">
        <header class="text-center">
          <h2
            class="text-4xl font-bold text-brand-blue sm:text-5xl xl:text-[56px] xl:leading-[60px]"
          >
            {{ title }}
          </h2>
          <FigmaIcon
            src="/img/icons/about-rule.svg"
            :width="138.5"
            :height="7"
            class="mx-auto mt-8"
          />
          <p
            class="mx-auto mt-8 max-w-5xl text-base leading-7 xl:text-[18px] xl:leading-[22px]"
          >
            {{ lead }}
          </p>
        </header>

        <div
          class="mt-24 grid items-center gap-6 xl:mt-[96px] xl:grid-cols-[624px_622px] xl:justify-between"
        >
          <figure class="relative overflow-hidden rounded-[57px]">
            <NuxtImg
              :src="primaryImage"
              alt=""
              class="aspect-[624/491] w-full object-cover"
            />
            <figcaption
              class="absolute bottom-4 left-4 rounded-[22px] bg-white px-4 py-3 text-base font-bold capitalize text-brand-blue xl:bottom-8 xl:left-9 xl:p-5 xl:text-[20px] xl:leading-[25px]"
            >
              {{ primaryCaption }}
            </figcaption>
          </figure>

          <div class="space-y-7 xl:space-y-8">
            <article
              v-for="value of values"
              :key="value.title"
              class="flex h-auto min-h-[142px] items-center gap-5 rounded-[20px] border border-white/80 bg-white px-8 py-5 shadow-[0_4px_17.6px_rgba(0,0,0,0.4)] xl:h-[142px] xl:gap-[18px] xl:py-0"
            >
              <span
                class="about-gradient-horizontal grid h-[49.448px] w-[51.921px] shrink-0 place-items-center rounded-[12px]"
              >
                <FigmaIcon
                  :src="value.icon"
                  :width="value.w"
                  :height="value.h"
                />
              </span>
              <div>
                <h3
                  class="text-xl font-bold text-brand-blue xl:text-[24px] xl:leading-[30px]"
                >
                  {{ value.title }}
                </h3>
                <p
                  class="mt-3 text-base leading-6 text-brand-blue xl:mt-4 xl:max-w-[486px] xl:leading-5"
                >
                  {{ value.text }}
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>

    <div class="bg-white px-6 py-20 lg:px-[120px]">
      <div
        class="mx-auto grid max-w-[1272px] items-center gap-6 xl:grid-cols-[624px_624px] xl:justify-between"
      >
        <div class="grid grid-cols-2 gap-5 xl:gap-x-[23px] xl:gap-y-9">
          <article
            v-for="stat of stats"
            :key="stat.label"
            class="rounded-[20px] px-5 py-7 text-center xl:flex xl:h-[121px] xl:flex-col xl:items-center xl:justify-center xl:gap-1 xl:px-10 xl:py-7"
            :class="stat.card"
          >
            <strong
              class="block text-3xl font-bold xl:text-[32px] xl:leading-[36px]"
              :class="stat.valueClass"
            >
              {{ stat.value }}
            </strong>
            <span
              class="mt-1 block text-base xl:mt-0 xl:text-[20px] xl:leading-[25px]"
              :class="stat.labelClass"
            >
              {{ stat.label }}
            </span>
          </article>
        </div>

        <figure class="relative overflow-hidden rounded-[57px]">
          <NuxtImg
            :src="secondaryImage"
            alt=""
            class="aspect-[624/491] w-full object-cover"
          />
          <figcaption
            class="absolute bottom-4 left-4 rounded-[22px] bg-white px-4 py-3 text-base font-bold capitalize text-brand-blue xl:bottom-8 xl:left-9 xl:p-5 xl:text-[20px] xl:leading-[25px]"
          >
            {{ secondaryCaption }}
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>
