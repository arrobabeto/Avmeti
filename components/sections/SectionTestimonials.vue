<script setup lang="ts">
  import { computed } from "vue"
  import AvIcon from "~/components/common/AvIcon.vue"
  import { useTranslate } from "~/composables/useTranslate"
  import type { I18nString } from "~/types/util/I18nString"

  defineOptions({ name: "SectionTestimonials" })

  type Testimonial = {
    quote?: I18nString | string
    name?: string
    author?: string
    role?: I18nString | string
    icon?: string
  }

  const p = defineProps<{
    pill?: I18nString | string
    title?: I18nString | string
    lead?: I18nString | string
    testimonials?: Testimonial[]
    items?: Testimonial[]
    badge?: { title?: I18nString | string; subtitle?: I18nString | string }
  }>()

  const t = useTranslate()
  const quotes = computed(() => p.testimonials ?? p.items ?? [])
</script>

<template>
  <section class="px-6 py-16 lg:px-12 lg:py-20">
    <div class="mx-auto max-w-7xl">
      <div class="text-center">
        <span
          v-if="pill"
          class="inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold text-white"
        >
          {{ t(pill) }}
        </span>
        <h2 class="mt-5 text-3xl font-bold text-white lg:text-[40px]">
          {{ t(title) }}
        </h2>
        <p v-if="lead" class="mt-3 text-base text-white/70">{{ t(lead) }}</p>
      </div>

      <div class="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="(c, i) of quotes"
          :key="i"
          class="rounded-2xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm"
        >
          <div class="text-lg tracking-wide text-white">★★★★★</div>
          <p class="mt-3 text-sm italic leading-6 text-white/80">
            "{{ t(c.quote) }}"
          </p>
          <div class="mt-5 flex items-center gap-3">
            <span
              v-if="c.icon"
              class="bg-white/12 grid size-10 shrink-0 place-items-center rounded-full p-2.5 text-white"
            >
              <AvIcon :name="c.icon as any" />
            </span>
            <span>
              <span class="block text-sm font-bold text-white">
                {{ c.name || c.author }}
              </span>
              <span class="block text-xs text-white/60">{{ t(c.role) }}</span>
            </span>
          </div>
        </div>
      </div>

      <div v-if="badge" class="mt-12 flex justify-center">
        <div
          class="flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] px-6 py-3 backdrop-blur-sm"
        >
          <span
            class="bg-white/12 grid size-9 shrink-0 place-items-center rounded-full p-2 text-white"
          >
            <AvIcon name="check" />
          </span>
          <span>
            <span class="block text-sm font-bold text-white">
              {{ t(badge.title) }}
            </span>
            <span class="block text-xs text-white/65">
              {{ t(badge.subtitle) }}
            </span>
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
