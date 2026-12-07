<script setup lang="ts">
  import FigmaIcon from "~/components/home/FigmaIcon.vue"

  defineOptions({ name: "SectionAboutCta" })

  defineProps<{
    title: string
    lead: string
  }>()

  const contactTarget = { name: "slug", hash: "#kontakt" } as const
  const servicesTarget = {
    name: "slug",
    params: { slug: "leistungen" },
  } as const
</script>

<template>
  <section class="about-gradient px-6 py-20 text-white xl:py-20">
    <div class="mx-auto flex max-w-[608px] flex-col items-center text-center">
      <span
        class="grid size-24 place-items-center rounded-full bg-white/20 xl:size-[100px] xl:rounded-[50px] xl:bg-[rgba(217,217,217,0.2)]"
      >
        <FigmaIcon src="/img/icons/about-smile.svg" :width="44" :height="44" />
      </span>
      <h2
        class="mt-8 text-4xl font-bold leading-tight xl:mt-7 xl:text-[48px] xl:leading-[1.14]"
      >
        {{ title }}
      </h2>
      <p
        class="mx-auto mt-7 text-lg leading-7 text-white xl:text-[20px] xl:capitalize xl:leading-[1.25]"
      >
        {{ lead }}
      </p>

      <div
        class="mt-10 flex w-full flex-col justify-center gap-5 sm:flex-row xl:gap-10"
      >
        <NuxtLinkLocale
          :to="contactTarget"
          class="rounded-xl bg-brand-red px-8 py-4 text-center text-lg font-bold leading-normal text-white transition hover:bg-brand-red-dark"
        >
          Jetzt Kontakt aufnehmen
        </NuxtLinkLocale>
        <NuxtLinkLocale
          :to="servicesTarget"
          class="rounded-xl border border-white px-8 py-4 text-center text-lg font-bold leading-normal text-white transition hover:bg-white/10"
        >
          Unsere Leistungen entdecken
        </NuxtLinkLocale>
      </div>
    </div>

    <span class="mx-auto mt-12 block h-px max-w-3xl bg-white/70 xl:hidden" />
    <FigmaIcon
      src="/img/icons/about-cta-rule.svg"
      :width="763.5"
      :height="1"
      class="mx-auto mt-11 hidden xl:block"
    />

    <div
      class="mx-auto mt-10 grid max-w-3xl gap-8 text-left sm:grid-cols-2 xl:mt-11 xl:flex xl:max-w-none xl:items-center xl:justify-center xl:gap-[111px]"
    >
      <a
        href="tel:+41797041411"
        class="flex items-center gap-5 xl:w-[234px] xl:gap-[18px]"
      >
        <span
          class="grid size-[52px] shrink-0 place-items-center rounded-full bg-white xl:h-[49.448px] xl:w-[51.921px] xl:rounded-[29px]"
        >
          <FigmaIcon
            src="/img/icons/about-phone.svg"
            :width="24"
            :height="23"
          />
        </span>
        <span>
          <strong
            class="block text-lg xl:text-[20px] xl:capitalize xl:leading-[25px]"
          >
            Rufen Sie uns an
          </strong>
          <span
            class="mt-1 block font-bold xl:mt-2 xl:text-[18px] xl:leading-[23px]"
          >
            +41 79 704 14 11
          </span>
        </span>
      </a>
      <a
        href="mailto:info@avmeti.ch"
        class="flex items-center gap-5 xl:w-[234px] xl:gap-[18px]"
      >
        <span
          class="grid size-[52px] shrink-0 place-items-center rounded-full bg-white xl:h-[49.448px] xl:w-[51.921px] xl:rounded-[29px]"
        >
          <FigmaIcon src="/img/icons/about-mail.svg" :width="26" :height="26" />
        </span>
        <span>
          <strong
            class="block text-lg xl:text-[20px] xl:capitalize xl:leading-[25px]"
          >
            Schreiben Sie uns
          </strong>
          <span
            class="mt-1 block font-bold xl:mt-2 xl:text-[18px] xl:leading-[23px]"
          >
            info@avmeti.ch
          </span>
        </span>
      </a>
    </div>
  </section>
</template>
