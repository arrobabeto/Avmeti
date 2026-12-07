<script setup lang="ts">
  import FigmaIcon from "~/components/home/FigmaIcon.vue"

  const steps = [
    {
      n: "1",
      icon: "/img/icons/phone.svg",
      title: "Wir hören Ihnen zu",
      text: "Sie kontaktieren uns – und wir hören genau zu. Dann begutachten wir alles vor Ort, damit wir genau verstehen, was Sie brauchen.",
      note: "Schnelle Rückmeldung garantiert",
    },
    {
      n: "2",
      icon: "/img/icons/file.svg",
      title: "Wir erstellen eine faire Offerte",
      text: "Transparent und ehrlich: Sie erhalten eine detaillierte Offerte ohne versteckte Kosten. Kostenlos und völlig unverbindlich.",
      note: "Transparente Preisgestaltung",
    },
    {
      n: "3",
      icon: "/img/icons/shield.svg",
      title: "Sie lehnen sich zurück",
      text: "Wir liefern ein Ergebnis, auf das Sie stolz sind. Professionell, pünktlich und mit unserer Zufriedenheitsgarantie – Sie werden begeistert sein.",
      note: "Mit Abnahmegarantie",
    },
  ] as const
</script>

<template>
  <section
    class="px-6 py-16 xl:box-border xl:h-[1026px] xl:px-[120px] xl:pt-[80px]"
  >
    <div class="mx-auto w-full max-w-[1272px] text-center">
      <div class="xl:h-[178px]">
        <h2
          class="text-3xl font-bold leading-tight text-white xl:text-[44px] xl:leading-[55px]"
        >
          So einfach geht's
          <br />
          In 3 Schritten zum sorgenfreien Service
        </h2>
        <p class="mx-auto mt-4 max-w-[667px] text-white/75">
          Kein komplizierter Prozess, keine Überraschungen. Bei AVMETI Facility
          Services läuft alles transparent und unkompliziert ab.
        </p>
      </div>
      <div class="mt-12 grid gap-6 text-left md:grid-cols-3 xl:mt-[96px]">
        <article
          v-for="s of steps"
          :key="s.n"
          class="relative flex flex-col justify-center rounded-[20px] border border-white bg-[rgba(206,193,193,0.2)] pl-8 shadow-[0_4px_35.2px_rgba(0,0,0,0.4)] xl:h-[397px] xl:pl-[42px]"
        >
          <FigmaIcon
            src="/img/icons/step-check.svg"
            :width="20"
            :height="15"
            class="absolute right-6 top-10"
          />
          <span
            class="grid h-[91px] w-[99px] place-items-center rounded-[16px] bg-[rgba(217,217,217,0.49)] text-[48px] font-bold leading-[1.14] text-white"
          >
            {{ s.n }}
          </span>
          <h3 class="mt-8 text-[24px] font-bold text-white">{{ s.title }}</h3>
          <p class="mt-3 max-w-[305px] text-[18px] leading-[1.2] text-white">
            {{ s.text }}
          </p>
          <p
            class="mt-9 flex items-center gap-[13px] text-[16px] leading-[1.2] text-white"
          >
            <FigmaIcon :src="s.icon" :width="25" :height="24" />
            {{ s.note }}
          </p>
        </article>
      </div>
      <div class="mt-12 xl:mt-[96px] xl:h-[99px]">
        <a
          href="#kontakt"
          class="inline-flex h-[55px] items-center justify-center rounded-xl bg-white px-8 text-center text-[18px] font-bold text-brand-blue xl:w-[673px]"
        >
          Jetzt Termin vereinbaren – Lassen Sie uns gemeinsam ein Lächeln
          übergeben
        </a>
        <p class="mt-6 text-sm text-white/80">
          Unverbindlich · Keine versteckten Kosten · Schnelle Rückmeldung
        </p>
      </div>
    </div>
  </section>
</template>
