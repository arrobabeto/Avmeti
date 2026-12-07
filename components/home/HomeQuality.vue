<script setup lang="ts">
  import FigmaIcon from "~/components/home/FigmaIcon.vue"

  const badges = [
    {
      icon: "/img/icons/quality-medal.svg",
      w: 38,
      h: 49,
      title: "23+ Jahre Erfahrung",
      text: "Über zwei Jahrzehnte Expertise in Facility Services",
    },
    {
      icon: "/img/icons/shield.svg",
      w: 39,
      h: 42,
      title: "Versichert & Bondet",
      text: "Vollständig versichert für Ihre Sicherheit und Ihren Schutz",
    },
    {
      icon: "/img/icons/leaf.svg",
      w: 43,
      h: 37,
      title: "Umweltfreundlich",
      text: "Einsatz von nachhaltigen und umweltschonenden Reinigungsmitteln",
    },
    {
      icon: "/img/icons/users-cog.svg",
      w: 54,
      h: 39,
      title: "Geschultes Personal",
      text: "Regelmässige Schulungen für professionelle Dienstleistungen",
    },
  ] as const

  const guarantees = [
    {
      icon: "/img/icons/smile.svg",
      w: 25,
      h: 25,
      title: "Zufriedenheitsgarantie",
      text: "Nicht zufrieden? Wir wiederholen die Arbeit kostenlos oder erstatten den vollen Betrag.",
    },
    {
      icon: "/img/icons/check-double.svg",
      w: 22,
      h: 20,
      title: "Abnahmegarantie",
      text: "Bei Baureinigungen garantieren wir die erfolgreiche Abnahme durch Bauherren.",
    },
    {
      icon: "/img/icons/clock.svg",
      w: 21,
      h: 20,
      title: "Pünktlichkeitsgarantie",
      text: "Wir halten vereinbarte Termine ein. Garantiert oder Sie erhalten einen Rabatt.",
    },
  ] as const
</script>

<template>
  <section
    class="px-6 py-16 xl:box-border xl:h-[1725px] xl:px-[120px] xl:pt-[80px]"
  >
    <div class="mx-auto w-full max-w-[1272px]">
      <div class="text-center xl:h-[171px]">
        <span
          class="inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold text-white"
        >
          Qualitätsversprechen
        </span>
        <h2 class="mt-6 text-3xl font-bold text-white xl:text-[44px]">
          Qualitätssiegel & Garantien
        </h2>
        <p class="mx-auto mt-4 max-w-[821px] text-white/75">
          Ihre Zufriedenheit ist unser oberstes Ziel. Deshalb bieten wir Ihnen
          umfassende Garantien und Qualitätssiegel.
        </p>
      </div>
      <div class="mt-12 grid grid-cols-2 gap-6 xl:mt-[64px] xl:grid-cols-4">
        <article
          v-for="b of badges"
          :key="b.title"
          class="flex flex-col items-center rounded-[20px] border border-white bg-[rgba(206,193,193,0.2)] px-5 py-8 text-center shadow-[0_4px_35.2px_rgba(0,0,0,0.4)] xl:h-[270px] xl:justify-center xl:pb-[41px] xl:pt-[46px]"
        >
          <span
            class="grid size-[100px] place-items-center rounded-full bg-white/35"
          >
            <FigmaIcon :src="b.icon" :width="b.w" :height="b.h" />
          </span>
          <h3 class="mt-4 font-bold text-white">{{ b.title }}</h3>
          <p class="mt-2 text-sm leading-5 text-white/70">{{ b.text }}</p>
        </article>
      </div>
      <div
        class="mt-10 flex flex-col items-center gap-10 rounded-[40px] border border-white bg-[rgba(206,193,193,0.2)] px-8 py-10 text-center xl:mt-[64px] xl:h-[556px] xl:justify-center xl:gap-16 xl:px-20 xl:py-10"
      >
        <div class="flex max-w-[780px] flex-col items-center gap-4">
          <span
            class="inline-flex items-center justify-center rounded-[27px] bg-white/20 px-5 py-4 text-[24px] font-bold uppercase leading-none text-white"
          >
            Vertrauenssignal
          </span>
          <h3 class="text-[32px] font-bold leading-9 text-white">
            Vorher/Nachher-Dokumentation
          </h3>
          <p class="text-[18px] leading-[1.2] text-white">
            Wir dokumentieren unsere Arbeit mit Vorher- und Nachher-Bildern. So
            sehen Sie genau, was wir geleistet haben – Transparenz, die
            überzeugt.
          </p>
        </div>
        <div
          class="grid w-full max-w-[1087px] gap-8 sm:grid-cols-2 xl:gap-[43px]"
        >
          <div class="relative h-[238px] overflow-hidden rounded-[30px]">
            <NuxtImg
              src="/img/before-after-1.png"
              alt=""
              class="absolute inset-0 h-full w-full object-cover"
            />
            <span
              class="absolute bottom-5 left-[22px] rounded-[27px] bg-black/30 px-5 py-4 text-[18px] leading-[1.2] text-white"
            >
              Vorher → Nachher
            </span>
          </div>
          <div class="relative h-[238px] overflow-hidden rounded-[30px]">
            <NuxtImg
              src="/img/before-after-2.png"
              alt=""
              class="absolute inset-0 h-full w-full object-cover"
            />
            <span
              class="absolute bottom-5 left-[19px] rounded-[27px] bg-black/30 px-5 py-4 text-[18px] leading-[1.2] text-white"
            >
              Vorher → Nachher
            </span>
          </div>
        </div>
      </div>
      <div
        class="mt-10 flex flex-col items-center gap-8 rounded-[20px] border border-white bg-[rgba(206,193,193,0.2)] px-8 py-10 xl:mt-[64px] xl:h-[376px] xl:justify-center xl:gap-12 xl:px-10 xl:py-[60px]"
      >
        <div class="text-center">
          <h3 class="text-[32px] font-bold leading-9 text-white">
            Unsere Garantien für Sie
          </h3>
          <p class="mt-4 text-[18px] leading-[1.2] text-white">
            Wir stehen zu 100% hinter unserer Arbeit
          </p>
        </div>
        <div class="grid w-full gap-6 md:grid-cols-3 xl:gap-[26px]">
          <article
            v-for="g of guarantees"
            :key="g.title"
            class="flex h-auto items-center justify-center gap-[18px] rounded-[20px] bg-[rgba(206,193,193,0.2)] px-4 shadow-[0_4px_35.2px_rgba(0,0,0,0.4)] xl:h-[134px]"
          >
            <span
              class="grid h-[49px] w-[52px] shrink-0 place-items-center rounded-[27px] bg-[rgba(206,193,193,0.35)]"
            >
              <FigmaIcon :src="g.icon" :width="g.w" :height="g.h" />
            </span>
            <div class="max-w-[275px]">
              <h4 class="text-[18px] font-bold leading-[1.2] text-white">
                {{ g.title }}
              </h4>
              <p class="mt-2 text-[16px] leading-normal text-white">
                {{ g.text }}
              </p>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
