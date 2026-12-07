<script setup lang="ts">
  import FigmaIcon from "~/components/home/FigmaIcon.vue"

  const values = [
    {
      icon: "/img/icons/handshake.svg",
      w: 44,
      h: 27,
      title: "Ehrlichkeit",
      text: "Keine versteckten Kosten. Keine leeren Versprechen. Was wir sagen, das machen wir – transparent, fair und verlässlich. Sie wissen von Anfang an, was Sie bekommen.",
    },
    {
      icon: "/img/icons/medal.svg",
      w: 38,
      h: 39,
      title: "Qualität",
      text: "Wir liefern keine Durchschnittsarbeit. Unser Team ist geschult, erfahren und nutzt modernste Methoden. Qualität, die Sie sehen und spüren – bei jedem Besuch.",
    },
    {
      icon: "/img/icons/heart.svg",
      w: 36,
      h: 31,
      title: "Kundenzufriedenheit",
      text: "Ihre Zufriedenheit ist unser Massstab. 98% unserer Kunden sind zufrieden – weil wir zuhören, flexibel reagieren und erst dann gehen, wenn alles stimmt.",
    },
  ] as const
</script>

<template>
  <section
    class="px-6 py-16 xl:box-border xl:h-[1253px] xl:px-[120px] xl:pt-[120px]"
  >
    <div class="mx-auto w-full max-w-[1272px] text-center">
      <div class="xl:h-[277px]">
        <span
          class="inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold text-white"
        >
          Unsere Überzeugung
        </span>
        <h2
          class="mx-auto mt-6 max-w-[1050px] text-3xl font-bold leading-tight text-white xl:text-[44px] xl:leading-[55px]"
        >
          Weil Sauberkeit kein Luxus, sondern Selbstverständlichkeit sein sollte
        </h2>
        <p class="mt-6 text-white/75">
          Seit über 23 Jahren leben wir diese Werte – jeden Tag, in jedem
          Objekt, für jeden Kunden.
        </p>
      </div>
      <div class="mt-12 grid gap-6 text-left md:grid-cols-3 xl:mt-[96px]">
        <article
          v-for="v of values"
          :key="v.title"
          class="text-center xl:h-[238px]"
        >
          <span
            class="mx-auto grid size-[79px] place-items-center rounded-[16px] bg-[rgba(217,217,217,0.3)]"
          >
            <FigmaIcon :src="v.icon" :width="v.w" :height="v.h" />
          </span>
          <h3 class="mt-6 text-[24px] font-bold text-white">{{ v.title }}</h3>
          <p
            class="mx-auto mt-6 h-auto max-w-[291px] text-[16px] leading-normal text-white xl:h-[81px]"
          >
            {{ v.text }}
          </p>
        </article>
      </div>
      <blockquote
        class="mx-auto mt-16 flex w-full max-w-[1272px] flex-col items-center gap-6 rounded-[30px] border-[0.5px] border-white bg-white/20 py-[53px] xl:mt-[96px] xl:h-[306px]"
      >
        <FigmaIcon src="/img/icons/quote.svg" :width="34" :height="34" />
        <p
          class="max-w-[741px] text-center text-[28px] font-bold leading-[36px] text-white xl:text-[32px]"
        >
          „Sauberkeit ist nicht das, was man sieht – sondern das Vertrauen, das
          man spürt."
        </p>
        <FigmaIcon src="/img/icons/quote-line.svg" :width="185" :height="4" />
        <p class="text-center text-[18px] leading-[1.2] text-white">
          AVMETI Facility Services – Ihr verlässlicher Partner seit über 23
          Jahren
        </p>
      </blockquote>
    </div>
  </section>
</template>
