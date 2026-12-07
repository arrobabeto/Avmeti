<script setup lang="ts">
  import AvIcon from "~/components/common/AvIcon.vue"
  import FigmaIcon from "~/components/home/FigmaIcon.vue"
  import { useTranslate } from "~/composables/useTranslate"
  import type { I18nString } from "~/types/util/I18nString"

  defineOptions({ name: "SectionLegalInfo" })

  defineProps<{
    rows?: { label: I18nString; values: string[] }[]
    contactTitle?: I18nString
    contacts?: { icon: string; label: I18nString; value: string }[]
  }>()

  const t = useTranslate()

  const contactIcons: Record<
    string,
    { src: string; width: number; height: number }
  > = {
    phone: { src: "/img/icons/legal-phone.svg", width: 24, height: 23 },
    mail: { src: "/img/icons/legal-envelope.svg", width: 26, height: 26 },
    globe: { src: "/img/icons/legal-earth.svg", width: 27, height: 27 },
  }

  function contactIcon(name: string) {
    return contactIcons[name]
  }
</script>

<template>
  <section
    class="bg-white px-6 py-10 text-brand-ink lg:px-12 xl:px-[229px] xl:pb-[80px] xl:pt-0"
  >
    <div
      class="mx-auto max-w-4xl space-y-8 xl:mx-0 xl:max-w-none xl:space-y-[80px]"
    >
      <div
        v-if="rows?.length"
        class="bg-soft rounded-2xl px-7 py-8 lg:px-10 xl:rounded-[26px] xl:bg-[#f4f4f4] xl:px-16 xl:py-10"
      >
        <dl class="space-y-6">
          <div v-for="(r, i) of rows" :key="i">
            <dt
              class="font-bold text-brand-ink xl:text-[24px] xl:font-bold xl:leading-8 xl:text-black"
            >
              {{ t(r.label) }}
            </dt>
            <dd
              v-for="(v, vi) of r.values"
              :key="vi"
              class="text-[15px] text-[#4b5563] xl:text-[20px] xl:font-normal xl:leading-6 xl:text-black"
            >
              {{ v }}
            </dd>
          </div>
        </dl>
      </div>

      <div
        v-if="contacts?.length"
        class="rounded-2xl border border-[#ececec] px-7 py-8 shadow-sm lg:px-10 xl:rounded-[20px] xl:border-0 xl:bg-white xl:px-16 xl:py-10 xl:shadow-[inset_0_0_0_1px_#696161]"
      >
        <h2
          class="text-2xl font-bold text-brand-ink xl:text-[32px] xl:leading-[36px] xl:text-black"
        >
          {{ t(contactTitle!) }}
        </h2>
        <ul class="mt-6 space-y-5 xl:mt-7 xl:space-y-[44px]">
          <li
            v-for="(c, i) of contacts"
            :key="i"
            class="flex items-start gap-4 xl:min-h-[56px] xl:items-center xl:gap-[18px]"
          >
            <span class="mt-0.5 size-5 shrink-0 text-brand-red xl:hidden">
              <AvIcon :name="c.icon as any" />
            </span>
            <span
              v-if="contactIcon(c.icon)"
              class="hidden h-[49px] w-[52px] shrink-0 items-center justify-center xl:flex"
            >
              <FigmaIcon
                :src="contactIcon(c.icon)!.src"
                :width="contactIcon(c.icon)!.width"
                :height="contactIcon(c.icon)!.height"
              />
            </span>
            <span
              v-else
              class="hidden h-[49px] w-[52px] shrink-0 items-center justify-center text-brand-red xl:flex"
            >
              <span class="size-6">
                <AvIcon :name="c.icon as any" />
              </span>
            </span>
            <span class="text-[15px] leading-5 xl:flex xl:flex-col xl:gap-2">
              <span
                class="block font-bold text-brand-ink xl:text-[20px] xl:font-bold xl:capitalize xl:leading-none xl:text-black"
              >
                {{ t(c.label) }}
              </span>
              <span
                class="block font-semibold text-[#4b5563] xl:text-[18px] xl:font-bold xl:leading-none xl:text-black"
              >
                {{ c.value }}
              </span>
            </span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
