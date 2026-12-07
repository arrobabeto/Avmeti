<script setup lang="ts">
  import { reactive, ref } from "vue"
  import FigmaIcon from "~/components/home/FigmaIcon.vue"

  const infos = [
    {
      icon: "/img/icons/contact-phone.svg",
      w: 24,
      h: 23,
      title: "Telefonisch",
      lines: ["Montag bis Freitag, 8:00 - 18:00 Uhr", "+41 79 704 14 11"],
    },
    {
      icon: "/img/icons/mail.svg",
      w: 18,
      h: 14,
      title: "Per E-Mail",
      lines: ["Wir antworten innerhalb von 24 Stunden", "info@avmeti.ch"],
    },
    {
      icon: "/img/icons/pin.svg",
      w: 20,
      h: 24,
      title: "Unser Standort",
      lines: [
        "AVMETI Facility Services GmbH",
        "Gysulastrasse 72, 5022 Rombach",
      ],
    },
    {
      icon: "/img/icons/clock.svg",
      w: 22,
      h: 21,
      title: "Öffnungszeiten",
      lines: ["Montag - Freitag: 8:00 - 18:00", "Samstag: Nach Vereinbarung"],
    },
  ] as const

  const form = reactive({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  })
  const sent = ref(false)
  const sending = ref(false)
  const errorMessage = ref("")
  const fieldClass =
    "mt-2 h-[60px] w-full rounded-[16px] border border-brand-red bg-white px-4 text-[16px] text-brand-ink outline-none"

  async function submit() {
    sending.value = true
    errorMessage.value = ""
    try {
      await $fetch("/api/contacts", { method: "POST", body: { ...form } })
      sent.value = true
    } catch {
      errorMessage.value =
        "Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie an info@avmeti.ch."
    } finally {
      sending.value = false
    }
  }
</script>

<template>
  <section
    id="kontakt"
    class="scroll-mt-8 px-6 py-16 xl:box-border xl:h-[1407px] xl:px-[120px] xl:pt-[80px]"
  >
    <div class="mx-auto w-full max-w-[1272px]">
      <div class="text-center xl:h-[193px]">
        <span
          class="inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold text-white"
        >
          Kontaktieren Sie uns
        </span>
        <h2 class="mt-5 text-3xl font-bold text-white xl:text-[44px]">
          Bereit für professionellen Service?
        </h2>
        <p class="mx-auto mt-4 max-w-[601px] text-white/75">
          Füllen Sie das Formular aus und wir melden uns innerhalb von 24
          Stunden bei Ihnen. Kostenlos und unverbindlich.
        </p>
      </div>
      <div
        class="mt-10 grid items-start gap-8 lg:grid-cols-2 xl:mt-[96px] xl:grid-cols-[586px_624px] xl:gap-[66px]"
      >
        <div class="space-y-4">
          <div
            v-for="info of infos"
            :key="info.title"
            class="flex h-auto items-center gap-[18px] rounded-[20px] border border-white/80 bg-[rgba(206,193,193,0.2)] px-5 shadow-[0_4px_35.2px_rgba(0,0,0,0.4)] xl:h-[134px]"
          >
            <span
              class="grid h-[49px] w-[52px] shrink-0 place-items-center rounded-[12px] bg-[rgba(206,193,193,0.35)]"
            >
              <FigmaIcon :src="info.icon" :width="info.w" :height="info.h" />
            </span>
            <div class="text-sm leading-6">
              <h3 class="font-bold text-white">{{ info.title }}</h3>
              <p
                v-for="(line, i) of info.lines"
                :key="line"
                :class="
                  i === info.lines.length - 1
                    ? 'font-semibold text-white'
                    : 'text-white/65'
                "
              >
                {{ line }}
              </p>
            </div>
          </div>
          <NuxtImg
            src="/img/map.png"
            alt="Standort Karte"
            class="h-[220px] w-full rounded-2xl object-cover xl:h-[259px]"
          />
        </div>
        <div
          class="h-fit self-start rounded-[20px] bg-white p-8 text-brand-ink xl:p-10"
        >
          <form
            v-if="!sent"
            class="flex flex-col gap-6"
            @submit.prevent="submit"
          >
            <label class="block text-[16px] font-bold leading-[1.2]">
              Ihr Name *
              <input v-model="form.name" required :class="fieldClass" />
            </label>
            <label class="block text-[16px] font-bold leading-[1.2]">
              Firmenname
              <input v-model="form.company" :class="fieldClass" />
            </label>
            <label class="block text-[16px] font-bold leading-[1.2]">
              E-Mail-Adresse *
              <input
                v-model="form.email"
                required
                type="email"
                :class="fieldClass"
              />
            </label>
            <label class="block text-[16px] font-bold leading-[1.2]">
              Telefonnummer *
              <input
                v-model="form.phone"
                required
                type="tel"
                :class="fieldClass"
              />
            </label>
            <label class="block text-[16px] font-bold leading-[1.2]">
              Gewünschter Service *
              <input v-model="form.service" required :class="fieldClass" />
            </label>
            <label class="block text-[16px] font-bold leading-[1.2]">
              Ihre Nachricht
              <textarea
                v-model="form.message"
                class="mt-2 h-[117px] w-full resize-none rounded-[16px] border border-brand-red bg-white px-4 py-3 text-[16px] text-brand-ink outline-none"
              />
            </label>
            <button
              type="submit"
              :disabled="sending"
              class="self-center rounded-xl bg-brand-blue px-8 py-4 text-[18px] font-bold text-white disabled:opacity-60"
            >
              Jetzt Termin vereinbaren
            </button>
            <p v-if="errorMessage" class="text-sm font-semibold text-brand-red">
              {{ errorMessage }}
            </p>
            <p class="text-center text-[18px] leading-normal text-black">
              Mit dem Absenden akzeptieren Sie unsere Datenschutzbestimmungen.
              Wir verwenden Ihre Daten ausschliesslich zur Kontaktaufnahme.
            </p>
          </form>
          <p v-else class="py-16 text-center text-lg font-bold">
            Vielen Dank. Wir melden uns innerhalb von 24 Stunden.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
