<script setup lang="ts">
  import FigmaIcon from "~/components/home/FigmaIcon.vue"

  defineOptions({ name: "SectionAboutHero" })

  defineProps<{
    title: string
    lead: string
  }>()
</script>

<template>
  <section
    class="about-gradient flex min-h-[600px] items-center justify-center px-6 py-24 text-center text-white lg:min-h-[602px] lg:py-0"
  >
    <div class="flex max-w-5xl flex-col items-center gap-8 xl:gap-10">
      <h1
        class="text-4xl font-bold leading-tight text-white sm:text-5xl xl:text-[60px] xl:leading-none"
      >
        {{ title }}
      </h1>
      <FigmaIcon src="/img/icons/about-rule.svg" :width="138.5" :height="7" />
      <p class="text-lg leading-7 text-white xl:text-[18px] xl:leading-[1.2]">
        {{ lead }}
      </p>
    </div>
  </section>
</template>
