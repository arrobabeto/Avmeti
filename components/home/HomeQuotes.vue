<script setup lang="ts">
  import FigmaIcon from "~/components/home/FigmaIcon.vue"

  const quotes = [
    {
      icon: "/img/icons/hospital.svg",
      w: 23,
      h: 26,
      quote:
        "AVMETI Facility Services hat unsere medizinische Einrichtung auf höchstem Niveau gereinigt. Absolute Professionalität und Zuverlässigkeit!",
      name: "Praxis Dr. Müller",
      role: "Medizinische Praxis",
    },
    {
      icon: "/img/icons/hard-hat.svg",
      w: 24,
      h: 18,
      quote:
        "Endlich ein Facility-Partner, der versteht, was wir brauchen. Die Hauswartung läuft reibungslos und wir können uns auf unser Geschäft konzentrieren.",
      name: "Baumann Bau AG",
      role: "Bauunternehmen",
    },
    {
      icon: "/img/icons/laptop.svg",
      w: 27,
      h: 20,
      quote:
        "Als IT-Firma schätzen wir die Flexibilität und Zuverlässigkeit von AVMETI. Die Reinigung erfolgt immer termingerecht, ohne unseren Betrieb zu stören.",
      name: "TechVision GmbH",
      role: "IT-Dienstleister",
    },
    {
      icon: "/img/icons/quote-building.svg",
      w: 23,
      h: 26,
      quote:
        "Unsere Immobilien werden von AVMETI top gepflegt. Die Kommunikation ist klar, die Preise fair und die Qualität hervorragend.",
      name: "Immobilia Zürich",
      role: "Immobilienverwaltung",
    },
    {
      icon: "/img/icons/store.svg",
      w: 27,
      h: 22,
      quote:
        "In unserem Einzelhandelsgeschäft ist Sauberkeit entscheidend. AVMETI sorgt dafür, dass unsere Kunden sich wohlfühlen. Top Service!",
      name: "Style & More",
      role: "Einzelhandel",
    },
    {
      icon: "/img/icons/restaurant.svg",
      w: 18,
      h: 22,
      quote:
        "Für unser Restaurant ist Hygiene das A und O. AVMETI reinigt nach höchsten Standards und reagiert flexibel auf unsere Öffnungszeiten. Absolut empfehlenswert!",
      name: "Restaurant Alpina",
      role: "Gastronomie",
    },
  ] as const
</script>

<template>
  <section
    class="bg-band-sharp px-6 py-16 xl:box-border xl:h-[1121px] xl:px-[120px] xl:pt-[80px]"
  >
    <div class="mx-auto w-full max-w-[1272px]">
      <div class="text-center xl:h-[171px]">
        <span
          class="inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold text-white"
        >
          Was unsere Kunden sagen
        </span>
        <h2 class="mt-5 text-3xl font-bold text-white xl:text-[44px]">
          Vertrauen von Schweizer Unternehmen
        </h2>
        <p class="mt-3 text-white/75">
          Diese Unternehmen verlassen sich bereits auf unseren Service
        </p>
      </div>
      <div
        class="mt-10 grid gap-6 md:grid-cols-3 xl:mt-[96px] xl:gap-x-6 xl:gap-y-8"
      >
        <article
          v-for="q of quotes"
          :key="q.name"
          class="flex flex-col justify-center gap-4 rounded-[20px] bg-white/20 px-8 py-8 xl:h-[243px] xl:px-[43px] xl:py-8"
        >
          <p class="flex gap-3">
            <FigmaIcon
              v-for="n of 5"
              :key="n"
              src="/img/icons/star-quote.svg"
              :width="23"
              :height="21"
            />
          </p>
          <p class="text-[16px] italic leading-[1.2] text-white">
            "{{ q.quote }}"
          </p>
          <div class="flex items-center gap-5">
            <span
              class="grid size-[57px] shrink-0 place-items-center rounded-full bg-[rgba(206,193,193,0.29)]"
            >
              <FigmaIcon :src="q.icon" :width="q.w" :height="q.h" />
            </span>
            <span>
              <span
                class="block text-[16px] font-bold leading-[1.2] text-white"
              >
                {{ q.name }}
              </span>
              <span class="block text-[16px] leading-[1.2] text-white">
                {{ q.role }}
              </span>
            </span>
          </div>
        </article>
      </div>
      <div
        class="mx-auto mt-10 flex w-fit items-center gap-[21px] rounded-[44px] border border-white bg-white/20 px-6 py-4 xl:mt-[96px] xl:h-[80px] xl:min-w-[426px] xl:px-6"
      >
        <FigmaIcon src="/img/icons/badge-check.svg" :width="25" :height="18" />
        <span>
          <span
            class="block whitespace-nowrap text-[20px] font-bold capitalize leading-none text-white"
          >
            Über 23 Jahre Erfahrung
          </span>
          <span
            class="mt-px block whitespace-nowrap text-[18px] leading-[1.2] text-white"
          >
            Vertrauen Sie auf Beständigkeit und Qualität
          </span>
        </span>
      </div>
    </div>
  </section>
</template>
