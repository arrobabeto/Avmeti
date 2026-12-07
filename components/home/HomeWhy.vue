<script setup lang="ts">
  import FigmaIcon from "~/components/home/FigmaIcon.vue"

  const cards = [
    {
      icon: "/img/icons/handshake-sm.svg",
      w: 25,
      h: 15,
      title: "Zuverlässigkeit",
      text: "Wenn wir einen Termin vereinbaren, halten wir ihn. Wenn wir eine Leistung versprechen, liefern wir sie. Darauf können Sie sich verlassen.",
    },
    {
      icon: "/img/icons/heart-sm.svg",
      w: 23,
      h: 19,
      title: "Respekt & Vertrauen",
      text: "Wir behandeln Ihre Räumlichkeiten und Ihre Anliegen mit dem gleichen Respekt, den wir uns selbst wünschen würden.",
    },
    {
      icon: "/img/icons/growth.svg",
      w: 34,
      h: 21,
      title: "Beständigkeit & Weiterentwicklung",
      text: "23+ Jahre Erfahrung treffen auf moderne Methoden. Wir bleiben am Puls der Zeit, ohne unsere bewährten Standards zu verlieren.",
    },
  ] as const

  const guarantees = [
    {
      icon: "/img/icons/shield.svg",
      title: "Abnahmegarantie",
      text: "Wir garantieren, dass die Arbeit bei der Abnahme Ihren Erwartungen entspricht – oder wir machen es noch einmal.",
    },
    {
      icon: "/img/icons/smile.svg",
      title: "Zufriedenheitsgarantie",
      text: "Ihre langfristige Zufriedenheit ist unser Ziel. Sollten Sie nicht zufrieden sein, arbeiten wir gemeinsam an einer Lösung.",
    },
  ] as const
</script>

<template>
  <section
    class="px-6 py-16 xl:box-border xl:h-[1226px] xl:px-[120px] xl:pt-[80px]"
  >
    <div class="mx-auto w-full max-w-[1272px]">
      <div class="text-center xl:h-[211px]">
        <h2
          class="mx-auto max-w-[751px] text-3xl font-bold leading-tight text-white xl:text-[40px] xl:leading-[55px]"
        >
          Warum sich Schweizer Unternehmen für AVMETI Facility Services
          entscheiden
        </h2>
        <p class="mt-6 text-white/75">
          Unsere Werte sind die Grundlage für jeden Auftrag, den wir
          durchführen.
        </p>
      </div>
      <div class="mt-12 grid gap-6 md:grid-cols-3 xl:mt-[96px]">
        <article
          v-for="c of cards"
          :key="c.title"
          class="rounded-2xl border border-white bg-[rgba(206,193,193,0.2)] p-8 xl:h-[283px] xl:rounded-[16px] xl:px-10 xl:py-8"
        >
          <span
            class="grid size-[61px] place-items-center rounded-[12px] bg-[rgba(217,217,217,0.2)]"
          >
            <FigmaIcon :src="c.icon" :width="c.w" :height="c.h" />
          </span>
          <h3 class="mt-5 text-lg font-bold text-white">{{ c.title }}</h3>
          <p class="mt-3 text-sm leading-6 text-white/70">{{ c.text }}</p>
        </article>
      </div>
      <div
        class="mt-10 grid items-start gap-8 rounded-[20px] border border-white bg-[rgba(206,193,193,0.2)] p-8 lg:grid-cols-[402px_1fr] xl:mt-[96px] xl:h-[380px] xl:gap-[137px] xl:p-10"
      >
        <div class="flex flex-col gap-5">
          <span
            class="inline-flex w-fit items-center justify-center rounded-[27px] bg-white/20 px-5 py-4 text-[24px] font-bold leading-none text-white"
          >
            Unsere Garantien
          </span>
          <h3 class="text-[32px] font-bold leading-9 text-white">
            Wir stehen zu unserem Wort
          </h3>
          <p class="max-w-[367px] text-[18px] leading-[1.2] text-white">
            Ihr Erfolg ist unser Erfolg. Deshalb bieten wir Ihnen Garantien, die
            in der Branche selten sind.
          </p>
        </div>
        <div class="flex flex-col gap-8">
          <div
            v-for="g of guarantees"
            :key="g.title"
            class="flex h-auto items-center gap-[18px] rounded-[20px] border border-white/80 bg-[rgba(206,193,193,0.2)] px-6 shadow-[0_4px_35.2px_rgba(0,0,0,0.4)] xl:h-[134px]"
          >
            <span
              class="grid h-[49px] w-[52px] shrink-0 place-items-center rounded-[12px] bg-[rgba(206,193,193,0.35)]"
            >
              <FigmaIcon
                :src="g.icon"
                :width="g.title === 'Abnahmegarantie' ? 21 : 25"
                :height="g.title === 'Abnahmegarantie' ? 23 : 25"
              />
            </span>
            <div>
              <h4 class="text-[20px] font-bold capitalize text-white">
                {{ g.title }}
              </h4>
              <p
                class="mt-2 max-w-[452px] text-[16px] leading-normal text-white"
              >
                {{ g.text }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
