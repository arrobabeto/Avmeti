<script setup lang="ts">
  import FigmaIcon from "~/components/home/FigmaIcon.vue"

  const services = [
    {
      icon: "/img/icons/brush.svg",
      w: 30,
      h: 24,
      title: "Unterhaltsreinigung",
      text: "Regelmässige, gründliche Reinigung für Büros, Praxen und Betriebe – damit Ihre Räume immer einen professionellen Eindruck machen.",
    },
    {
      icon: "/img/icons/tool.svg",
      w: 25,
      h: 25,
      title: "Hauswartung & Gartenarbeiten",
      text: "Von der Pflege Ihrer Aussenanlagen bis zur technischen Wartung – wir kümmern uns um alles rund um Ihre Liegenschaft.",
    },
    {
      icon: "/img/icons/spark.svg",
      w: 21,
      h: 20,
      title: "Spezialreinigungen",
      text: "Baureinigung, Endreinigung, Grundreinigung, Lüftungs- und Solaranlagenreinigung – wir haben die Expertise für jede Anforderung.",
    },
  ] as const
</script>

<template>
  <section
    class="bg-band-sharp px-6 py-16 xl:box-border xl:h-[1264px] xl:px-[120px] xl:pt-[120px]"
  >
    <div
      class="mx-auto grid w-full max-w-[1272px] items-start gap-8 lg:grid-cols-2 xl:grid-cols-[624px_622px] xl:gap-[23px]"
    >
      <NuxtImg
        src="/img/problem.png"
        alt=""
        class="h-[462px] w-full rounded-[28px] object-cover"
      />
      <div>
        <p
          class="inline-flex items-center justify-center rounded-[27px] bg-white/20 px-5 py-4 text-[24px] font-bold leading-none text-white"
        >
          Einfach guter Service.
        </p>
        <h2
          class="mt-8 text-3xl font-bold leading-tight text-white xl:text-[40px] xl:leading-[50px]"
        >
          Sie sind Firmeninhaber und wissen: Ein sauberes Objekt sichert Ihre
          Reputation
        </h2>
        <p class="mt-5 text-[15px] leading-7 text-white/75">
          Aber Zeit und Spezialwissen fehlen. Sie haben das Gefühl, ständig
          hinterher zu sein: Übergabetermine mit Zeitdruck, Unterhaltsreinigung
          in schwierigen Objekten, störungsfreie Durchführung während des
          laufenden Betriebs. Sie möchten sich nicht mehr um Sauberkeit sorgen
          müssen.
        </p>
        <p class="mt-4 font-bold text-white">
          Wir machen das, damit Sie ruhig schlafen können.
        </p>
        <div class="mt-8 space-y-4">
          <div
            v-for="s of services"
            :key="s.title"
            class="flex h-auto items-center gap-[18px] rounded-[20px] border border-white/80 bg-[rgba(206,193,193,0.2)] px-5 shadow-[0_4px_35.2px_rgba(0,0,0,0.4)] xl:h-[160px]"
          >
            <span
              class="grid h-[49px] w-[52px] shrink-0 place-items-center rounded-[12px] bg-[rgba(206,193,193,0.35)]"
            >
              <FigmaIcon :src="s.icon" :width="s.w" :height="s.h" />
            </span>
            <div>
              <h3 class="text-[20px] font-bold text-white xl:text-[24px]">
                {{ s.title }}
              </h3>
              <p class="mt-2 text-[16px] leading-normal text-white">
                {{ s.text }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
