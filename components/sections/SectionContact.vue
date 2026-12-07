<script setup lang="ts">
  import { reactive, ref } from "vue"
  import AvIcon from "~/components/common/AvIcon.vue"
  import FigmaIcon from "~/components/home/FigmaIcon.vue"
  import { useTranslate } from "~/composables/useTranslate"
  import type { I18nString } from "~/types/util/I18nString"

  defineOptions({ name: "SectionContact" })

  const p = defineProps<{
    pill: I18nString
    title: I18nString
    lead: I18nString
    infos: { icon: string; title: I18nString; lines: string[] }[]
    map: string
    formTitle?: I18nString
    submitLabel: I18nString
    disclaimer: I18nString
  }>()

  const t = useTranslate()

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

  async function submit() {
    sending.value = true
    errorMessage.value = ""
    try {
      await $fetch("/api/contacts", {
        method: "POST",
        body: { ...form },
      })
      sent.value = true
    } catch {
      errorMessage.value =
        "Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie an info@avmeti.ch."
    } finally {
      sending.value = false
    }
  }

  const contactIcons: Record<
    string,
    { src: string; width: number; height: number }
  > = {
    phone: { src: "/img/icons/contact-phone.svg", width: 24, height: 23 },
    mail: { src: "/img/icons/mail.svg", width: 20, height: 16 },
    mapPin: { src: "/img/icons/pin.svg", width: 20, height: 24 },
  }

  function contactIcon(name: string) {
    return contactIcons[name]
  }

  const fieldClass =
    "mt-2 h-[60px] w-full rounded-[16px] border border-brand-red bg-white px-4 text-[16px] text-brand-ink outline-none"
</script>

<template>
  <section
    id="kontakt"
    class="scroll-mt-24 px-6 py-16 lg:px-12 lg:py-20 xl:px-[120px] xl:py-[120px]"
  >
    <div class="mx-auto max-w-[1272px]">
      <div class="text-center">
        <span class="section-pill">
          {{ t(pill) }}
        </span>
        <h2 class="mt-5 text-3xl font-bold text-white lg:text-[40px]">
          {{ t(title) }}
        </h2>
        <p
          class="mx-auto mt-4 max-w-[601px] text-[18px] leading-[1.2] text-white"
        >
          {{ t(lead) }}
        </p>
      </div>

      <div
        class="mt-12 grid items-start gap-8 lg:grid-cols-2 xl:grid-cols-[586px_624px] xl:gap-[66px]"
      >
        <div class="flex flex-col gap-7">
          <div
            v-for="(info, i) of infos"
            :key="i"
            class="flex items-center gap-[18px] rounded-[20px] border border-white/80 bg-[rgba(206,193,193,0.2)] px-5 shadow-[0_4px_35.2px_rgba(0,0,0,0.4)] xl:h-[134px]"
          >
            <span
              class="grid h-[49px] w-[52px] shrink-0 place-items-center rounded-[12px] bg-[rgba(206,193,193,0.35)]"
            >
              <FigmaIcon
                v-if="contactIcon(info.icon)"
                :src="contactIcon(info.icon).src"
                :width="contactIcon(info.icon).width"
                :height="contactIcon(info.icon).height"
              />
              <span v-else class="block size-6 text-white">
                <AvIcon :name="info.icon as any" />
              </span>
            </span>
            <div class="text-[16px] leading-normal text-white">
              <h3 class="text-[20px] font-bold capitalize text-white">
                {{ t(info.title) }}
              </h3>
              <p
                v-for="(line, li) of info.lines"
                :key="li"
                :class="
                  li === info.lines.length - 1 ? 'font-bold' : 'font-normal'
                "
              >
                {{ line }}
              </p>
            </div>
          </div>
          <NuxtImg
            :src="map"
            alt="Standort Karte"
            class="h-[259px] w-full rounded-[20px] object-cover"
          />
        </div>

        <div class="h-fit self-start rounded-[20px] bg-white p-10 text-black">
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
                type="email"
                required
                :class="fieldClass"
              />
            </label>
            <label class="block text-[16px] font-bold leading-[1.2]">
              Telefonnummer *
              <input
                v-model="form.phone"
                type="tel"
                required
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
              class="self-center rounded-[12px] bg-brand-blue px-8 py-4 text-[18px] font-bold text-white disabled:opacity-60"
            >
              {{ t(submitLabel) }}
            </button>
            <p
              v-if="errorMessage"
              class="text-center text-[16px] font-bold text-brand-red"
            >
              {{ errorMessage }}
            </p>
            <p class="text-center text-[18px] leading-normal text-black">
              {{ t(disclaimer) }}
            </p>
          </form>

          <div v-else class="py-16 text-center">
            <span
              class="mx-auto grid size-14 place-items-center rounded-full bg-brand-blue/10 p-3.5 text-brand-blue"
            >
              <AvIcon name="check" />
            </span>
            <p class="mt-4 text-lg font-bold text-brand-ink">Vielen Dank!</p>
            <p class="mt-1 text-sm text-[#6b7280]">
              Wir melden uns innerhalb von 24 Stunden bei Ihnen.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
