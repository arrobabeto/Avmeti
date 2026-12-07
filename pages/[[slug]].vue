<script setup lang="ts">
  import { showError, useSeoMeta } from "#app"
  import {
    useHead,
    useI18n,
    useRoute,
    useRuntimeConfig,
    useTranslate,
  } from "#imports"
  import HomeSections from "~/components/home/HomeSections.vue"
  import LeistungenSections from "~/components/leistungen/LeistungenSections.vue"
  import AnySection from "~/components/sections/AnySection.vue"
  import SectionHero from "~/components/sections/SectionHero.vue"
  import { useCanonicalLinks } from "~/composables/useCanonicalLinks"
  import { fn } from "~/functions/fn"
  import type { IPage } from "~/types/dto/IPage"
  import { generateOGImageUrl } from "~/utils/ogImageGenerator"
  import { DESCRIPTION_MAX_CHARS, buildBreadcrumbList } from "~/utils/seo"

  const t = useTranslate()
  const { locale } = useI18n()
  const config = useRuntimeConfig()

  const route = useRoute()
  const routeSlug = route.params["slug"]
  const currentSlug = Array.isArray(routeSlug)
    ? routeSlug[0] || "home"
    : routeSlug || "home"
  const slug =
    route.path === "/de" && currentSlug === "de" ? "home" : currentSlug

  const page: IPage = await $fetch("/api/pages", { query: { slug } })
  if (!page)
    throw showError({ statusCode: 404, statusMessage: "Page not found" })

  const isHome = page.slug === "home"
  const isLeistungen = page.slug === "leistungen"
  const heroSection = page.sections?.find(
    (section) => section._orbi?.component === "SectionHero",
  )
  const pageTitle = t(page.title)
  const title = isHome ? config.public.homeTitle : pageTitle
  const plainLead = page.lead ? fn.removeHtml(t(page.lead)) : ""
  const description = isHome
    ? config.public.siteDescription
    : fn.truncateText(plainLead || pageTitle, DESCRIPTION_MAX_CHARS, "")
  const keywords = Array.isArray(page.keywords) ? page.keywords.join(", ") : ""
  const isGermanPage = route.path === "/de" || route.path.startsWith("/de/")
  const enPath = page.slug === "home" ? "/" : `/${page.slug}`
  const dePath = page.slug === "home" ? "/de" : `/de/${page.slug}`
  const canonicalPath = isGermanPage ? dePath : enPath
  const canonicalUrl = `${config.public.siteUrl}${canonicalPath}`
  const ogImage = config.public.ogImageEnabled
    ? generateOGImageUrl({
        title: isHome ? config.public.homeTitle : pageTitle,
        description: plainLead || description,
        image: page.img,
        type: "page",
      })
    : page.img

  useSeoMeta({
    title,
    description,
    keywords,
    author: config.public.organizationName,
    ogTitle: title,
    ogDescription: description,
    ogType: "website",
    ogImage,
    ogUrl: canonicalUrl,
    ogSiteName: config.public.siteName,
    ogLocale: locale.value === "de" ? "de_CH" : "en_US",
    twitterCard: "summary_large_image",
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: ogImage,
    twitterSite: config.public.twitterSite,
    twitterCreator: config.public.twitterCreator,
  })

  const jsonLdScripts: { type: string; innerHTML: string }[] = [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: title,
        headline: title,
        description,
        datePublished: page.created_at,
        dateModified: page.updated_at,
        inLanguage: locale.value === "de" ? "de" : "en",
        url: canonicalUrl,
        image: {
          "@type": "ImageObject",
          url: ogImage,
          width: "1200",
          height: "630",
        },
        mainEntity: {
          "@type": "Article",
          headline: title,
          description,
          datePublished: page.created_at,
          dateModified: page.updated_at,
          keywords,
          author: {
            "@type": "Organization",
            name: config.public.organizationName,
          },
          publisher: {
            "@type": "Organization",
            name: config.public.organizationName,
            logo: {
              "@type": "ImageObject",
              url: config.public.organizationLogo,
            },
          },
        },
        isPartOf: {
          "@type": "WebSite",
          name: config.public.siteName,
          url: config.public.siteUrl,
        },
      }),
    },
  ]

  if (!isHome) {
    jsonLdScripts.push({
      type: "application/ld+json",
      innerHTML: JSON.stringify(
        buildBreadcrumbList(
          [
            { name: "Home", path: isGermanPage ? "/de" : "/" },
            { name: pageTitle, path: canonicalPath },
          ],
          config.public.siteUrl,
        ),
      ),
    })
  }

  useHead({
    ...page.head,
    link: useCanonicalLinks({
      canonicalPath,
      enPath,
      dePath,
      xDefaultPath: enPath,
    }),
    script: jsonLdScripts,
  })
</script>

<template>
  <main v-if="page">
    <span class="sr-only">{{ t(page.title) }}</span>
    <template v-if="isHome">
      <SectionHero v-if="heroSection" v-bind="heroSection" />
      <HomeSections />
    </template>
    <LeistungenSections v-else-if="isLeistungen" />
    <template v-else>
      <AnySection
        v-for="(section, i) of page.sections"
        :key="i"
        :data="section"
      />
    </template>
  </main>
</template>
