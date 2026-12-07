<script setup lang="ts">
  import FigmaIcon from "~/components/home/FigmaIcon.vue"

  const stats = [
    {
      icon: "/img/icons/users.svg",
      w: 54,
      h: 38,
      value: "30+",
      label: "Zufriedene Kunden",
    },
    {
      icon: "/img/icons/stats-medal.svg",
      w: 33,
      h: 43,
      value: "23+",
      label: "Jahre Erfahrung",
    },
    {
      icon: "/img/icons/building.svg",
      w: 33,
      h: 38,
      value: "500+",
      label: "Objekte betreut",
    },
    {
      icon: "/img/icons/star.svg",
      w: 37,
      h: 37,
      value: "98%",
      label: "Kundenzufriedenheit",
    },
  ] as const

  const logos = [
    ["SCS", "Storeconcept"],
    ["BNI", "Business Networking"],
    ["Innora", "Immobilien Däniken"],
    ["Oscar One", "Aarau"],
    ["ACTION", "Schweizweit"],
    ["Bexolutions", "Marketing Agentur"],
    ["Gräni", "Notariat Aarau"],
    ["Spin BeFree", "Cleaning Machines"],
  ] as const
</script>

<template>
  <section
    class="bg-band-stats px-6 py-16 xl:box-border xl:h-[1008px] xl:px-[120px] xl:pb-0 xl:pt-[120px]"
  >
    <div class="mx-auto w-full max-w-[1272px]">
      <div class="grid grid-cols-2 gap-6 xl:grid-cols-4">
        <div
          v-for="s of stats"
          :key="s.label"
          class="flex flex-col items-center rounded-[20px] border border-white bg-[rgba(206,193,193,0.2)] px-4 py-8 text-center shadow-[0_4px_35.2px_rgba(0,0,0,0.4)] xl:h-[270px] xl:justify-center xl:pb-[41px] xl:pt-[46px]"
        >
          <span
            class="grid size-[72px] place-items-center rounded-full bg-white/35 xl:size-[100px]"
          >
            <FigmaIcon :src="s.icon" :width="s.w" :height="s.h" />
          </span>
          <span
            class="text-3xl font-extrabold leading-[1.3] text-white xl:text-[48px]"
          >
            {{ s.value }}
          </span>
          <span class="text-[16px] font-bold text-white">{{ s.label }}</span>
        </div>
      </div>

      <div class="mt-10 text-center xl:mt-[44px] xl:h-[80px]">
        <p class="text-sm text-white/60">Vertrauen von führenden Unternehmen</p>
        <h2
          class="mt-4 text-3xl font-bold text-white xl:text-[40px] xl:leading-[46px]"
        >
          Vertraut von
        </h2>
      </div>

      <div
        class="mt-8 grid grid-cols-2 gap-6 xl:mt-[44px] xl:grid-cols-4 xl:gap-x-6 xl:gap-y-10"
      >
        <div
          v-for="[name, label] of logos"
          :key="name"
          class="flex flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] px-4 text-center xl:h-[145px]"
        >
          <span class="text-xl font-bold text-white">{{ name }}</span>
          <span class="mt-1 text-sm text-white/65">{{ label }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
