<script setup lang="ts">
  import FigmaIcon from "~/components/home/FigmaIcon.vue"

  const points = [
    {
      icon: "/img/icons/phone.svg",
      w: 36,
      h: 35,
      label: "Schnelle Rückmeldung",
    },
    { icon: "/img/icons/file.svg", w: 27, h: 37, label: "Kostenlose Offerte" },
    {
      icon: "/img/icons/handshake-cta.svg",
      w: 43,
      h: 26,
      label: "Unverbindlich",
    },
  ] as const
</script>

<template>
  <section
    class="relative overflow-hidden px-6 py-16 xl:box-border xl:h-[1088px] xl:px-0 xl:py-0"
  >
    <NuxtImg
      src="/img/cta-bg.png"
      alt=""
      class="absolute inset-0 hidden h-full w-full object-cover xl:block"
    />
    <div
      class="relative mx-auto flex w-full max-w-[1037px] flex-col items-center gap-10 rounded-[20px] border border-white bg-[rgba(206,193,193,0.2)] px-6 py-12 text-center xl:mt-[80px] xl:h-[927px] xl:gap-16 xl:py-20"
    >
      <div class="flex max-w-[821px] flex-col items-center gap-4">
        <p
          class="inline-flex items-center justify-center rounded-[27px] bg-white/20 px-5 py-4 text-[24px] font-bold leading-none text-white"
        >
          Bereit für einfach guten Service?
        </p>
        <h2
          class="text-[32px] font-bold leading-[1.14] text-white xl:text-[48px]"
        >
          Lassen Sie uns gemeinsam herausfinden, wie wir Ihnen helfen können
        </h2>
        <p class="text-[18px] leading-[1.2] text-white">
          Ob Unterhaltsreinigung, Hauswartung oder Spezialreinigung – wir
          erstellen Ihnen ein massgeschneidertes Angebot, das perfekt zu Ihren
          Bedürfnissen passt.
        </p>
      </div>
      <div class="grid w-full gap-8 sm:grid-cols-3">
        <p
          v-for="p of points"
          :key="p.label"
          class="flex flex-col items-center gap-6 text-[24px] font-bold text-white"
        >
          <span
            class="grid size-[79px] place-items-center rounded-full bg-[rgba(217,217,217,0.3)]"
          >
            <FigmaIcon :src="p.icon" :width="p.w" :height="p.h" />
          </span>
          {{ p.label }}
        </p>
      </div>
      <a
        href="#kontakt"
        class="inline-flex h-[55px] items-center justify-center rounded-xl bg-white px-8 text-[18px] font-bold text-brand-blue xl:w-[673px]"
      >
        Jetzt Termin vereinbaren – Lassen Sie uns gemeinsam ein Lächeln
        übergeben
      </a>
      <FigmaIcon
        src="/img/icons/cta-line.svg"
        :width="835"
        :height="2"
        class="hidden xl:block"
      />
      <p class="text-[16px] leading-normal text-white">
        Über 23 Jahre Berufserfahrung · Zufriedenheits- und Abnahmegarantie ·
        Transparente Preisgestaltung
      </p>
    </div>
  </section>
</template>
