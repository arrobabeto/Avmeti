export const HOME_TITLE = "AVMETI Facility Services | Reinigung Schweiz"
export const SITE_NAME = "AVMETI Facility Services"
export const SITE_DESCRIPTION =
  "AVMETI: Partner für Unterhaltsreinigung, Hauswartung & Spezialreinigung in der Schweiz. 23+ Jahre Erfahrung. Kostenlose Offerte!"

/** Max length for visible Google SERP title / description. */
export const TITLE_MAX_CHARS = 60
export const DESCRIPTION_MAX_CHARS = 150

type TBreadcrumbItem = {
  name: string
  path: string
}

export function normalizeBaseUrl(url: string): string {
  return url.endsWith("/") ? url.slice(0, -1) : url
}

export function absoluteUrl(baseUrl: string, path: string): string {
  const base = normalizeBaseUrl(baseUrl)
  if (!path || path === "/") return `${base}/`
  if (path.startsWith("http://") || path.startsWith("https://")) return path
  return `${base}${path.startsWith("/") ? path : `/${path}`}`
}

/**
 * Build document title ≤ 60ch.
 * Full titles (already containing "|") are used as-is; short page titles get the brand suffix.
 */
export function formatDocumentTitle(
  pageTitle: string | null | undefined,
  siteName: string,
  homeTitle: string,
): string {
  const title = (pageTitle || "").trim()
  if (!title) return homeTitle.slice(0, TITLE_MAX_CHARS)

  if (title.includes("|") || title === homeTitle || title === siteName) {
    return title.slice(0, TITLE_MAX_CHARS)
  }

  const suffix = ` | ${siteName}`
  const maxPageLen = TITLE_MAX_CHARS - suffix.length
  if (maxPageLen <= 0) return title.slice(0, TITLE_MAX_CHARS)

  const pagePart =
    title.length <= maxPageLen ? title : title.slice(0, maxPageLen).trim()
  return `${pagePart}${suffix}`
}

export function buildBreadcrumbList(
  items: TBreadcrumbItem[],
  siteUrl: string,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(siteUrl, item.path),
    })),
  }
}

export function buildLocalBusinessSchema(input: {
  siteUrl: string
  name: string
  description: string
  logoPath: string
  imagePath: string
}): Record<string, unknown> {
  const logoUrl = absoluteUrl(input.siteUrl, input.logoPath)
  const imageUrl = absoluteUrl(input.siteUrl, input.imagePath)

  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": `${normalizeBaseUrl(input.siteUrl)}/#localbusiness`,
    name: input.name,
    url: normalizeBaseUrl(input.siteUrl),
    telephone: "+41797041411",
    email: "info@avmeti.ch",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Gysulastrasse 72",
      addressLocality: "Rombach",
      postalCode: "5022",
      addressCountry: "CH",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 47.4012,
      longitude: 8.0531,
    },
    areaServed: ["Kanton Aargau", "Schweiz"],
    priceRange: "CHF",
    description: input.description,
    foundingDate: "2002",
    owner: {
      "@type": "Person",
      name: "Akim Avmeti",
    },
    // Matches site contact hours (Mo–Fr 08:00–18:00)
    openingHours: "Mo-Fr 08:00-18:00",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    logo: {
      "@type": "ImageObject",
      url: logoUrl,
    },
    image: imageUrl,
  }
}
