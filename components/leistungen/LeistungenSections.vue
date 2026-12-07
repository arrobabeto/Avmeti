<script setup lang="ts">
  import HomeContact from "~/components/home/HomeContact.vue"
  import SectionFaq from "~/components/sections/SectionFaq.vue"
  import SectionPromise from "~/components/sections/SectionPromise.vue"
  import SectionServicesGrid from "~/components/sections/SectionServicesGrid.vue"
  import SectionServicesHero from "~/components/sections/SectionServicesHero.vue"

  const services = [
    {
      icon: "broom",
      title: "Unterhaltsreinigung",
      text: "Regelmässige, zuverlässige Reinigung Ihrer Geschäftsräume. Täglich, wöchentlich oder nach Ihrem Bedarf.",
      features: [
        "Büroreinigung & Sanitäranlagen",
        "Bodenreinigung & -pflege",
        "Büroreinigung & Sanitäranlagen",
      ],
    },
    {
      icon: "tools",
      title: "Hauswartung",
      text: "Professionelle Betreuung Ihrer Liegenschaft. Von Kleinreparaturen bis zur kompletten Gebäudebetreuung.",
      features: [
        "Kleinreparaturen & Instandhaltung",
        "Winterdienst & Schneeräumung",
        "Treppenhausreinigung",
      ],
    },
    {
      icon: "leaf",
      title: "Gartenarbeiten",
      text: "Grünflächenpflege und Gartenwartung für ein gepflegtes Erscheinungsbild Ihrer Aussenanlagen.",
      features: [
        "Rasenpflege & Mähen",
        "Heckenschnitt & Baumschnitt",
        "Unkrautentfernung",
      ],
    },
    {
      icon: "hardhat",
      title: "Baureinigung",
      text: "Professionelle Reinigung nach Bau- oder Renovationsarbeiten. Gründlich und termingerecht.",
      features: [
        "Grobreinigung nach Bauarbeiten",
        "Fenster- & Rahmenreinigung",
        "Entfernung von Baustaub",
      ],
    },
    {
      icon: "home",
      title: "Endreinigung",
      text: "Abschlussreinigung bei Wohnungswechsel oder Übergaben. Für eine reibungslose Übergabe.",
      features: [
        "Komplette Wohnungsreinigung",
        "Küche & Bad gründlich",
        "Übergabegarantie",
      ],
    },
    {
      icon: "spray",
      title: "Grundreinigung",
      text: "Tiefenreinigung für alle Bereiche. Perfekt für den Frühjahrsputz oder Jahresreinigung.",
      features: [
        "Intensive Tiefenreinigung",
        "Teppich- & Polsterreinigung",
        "Sanitäre Tiefenreinigung",
      ],
    },
    {
      icon: "wind",
      title: "Lüftungsreinigung",
      text: "Professionelle Reinigung Ihrer Lüftungsanlagen für bessere Luftqualität und Energieeffizienz.",
      features: [
        "Klimaanlagen & Lüftungskanäle",
        "Filterreinigung & -wechsel",
        "Hygienische Desinfektion",
      ],
    },
    {
      icon: "solar",
      title: "Solaranlagenreinigung",
      text: "Fachgerechte Reinigung von Photovoltaikanlagen für maximale Energieausbeute.",
      features: [
        "Schonende Modulreinigung",
        "Bis zu 30% Mehrertrag",
        "Sicherheitsgeprüfte Methoden",
      ],
    },
    {
      icon: "star",
      title: "Spezialreinigung",
      text: "Individuelle Lösungen für besondere Anforderungen. Sprechen Sie uns an.",
      features: [
        "Fassadenreinigung",
        "Industriereinigung",
        "Individuelle Projekte",
      ],
    },
  ]

  const promiseCards = [
    {
      icon: "medal",
      title: "23+ Jahre Erfahrung",
      text: "Bewährtes Know-how seit Generationen",
    },
    {
      icon: "shield",
      title: "Qualitätsgarantie",
      text: "100% Zufriedenheit oder Nachbesserung",
    },
    {
      icon: "user",
      title: "Persönlicher Service",
      text: "Feste Ansprechpartner für Sie",
    },
    {
      icon: "leaf",
      title: "Umweltfreundlich",
      text: "Nachhaltige Reinigungsmittel",
    },
  ]

  const promiseStats = [
    { value: "23+", label: "Jahre Berufserfahrung" },
    { value: "30+", label: "Zufriedene Kunden" },
    { value: "100%", label: "Qualitätsgarantie" },
    { value: "24h", label: "Rückmeldung garantiert" },
  ]

  const faqs = [
    {
      question: "Welche Regionen bedienen Sie?",
      answer:
        "Wir bieten unsere Dienstleistungen schweizweit an. Mit unserem Hauptsitz in Rombach (Aargau) betreuen wir Kunden in der ganzen Schweiz. Kontaktieren Sie uns für eine individuelle Beratung – wir finden für jeden Standort die passende Lösung.",
    },
    {
      question: "Wie schnell können Sie mit der Arbeit beginnen?",
      answer:
        "In der Regel können wir innerhalb von 3-5 Werktagen nach Auftragserteilung starten. Bei dringenden Anfragen oder Notfällen sind auch kurzfristigere Termine möglich. Kontaktieren Sie uns und wir finden eine Lösung.",
    },
    {
      question: "Sind Ihre Mitarbeiter versichert?",
      answer:
        "Ja, selbstverständlich. Alle unsere Mitarbeiter sind vollständig versichert und verfügen über die notwendigen Qualifikationen. Wir arbeiten nach den höchsten Sicherheitsstandards und tragen eine umfassende Haftpflichtversicherung.",
    },
    {
      question: "Welche Reinigungsmittel verwenden Sie?",
      answer:
        "Wir setzen auf umweltfreundliche und biologisch abbaubare Reinigungsmittel, die gleichzeitig höchste Reinigungsleistung bieten. Alle Produkte sind für den professionellen Einsatz zertifiziert und gesundheitlich unbedenklich.",
    },
    {
      question: "Wie wird die Qualität sichergestellt?",
      answer:
        "Wir führen regelmässige Qualitätskontrollen durch und stehen in engem Kontakt mit unseren Kunden. Bei jedem Auftrag erhalten Sie einen festen Ansprechpartner. Sollten Sie einmal nicht zufrieden sein, bessern wir kostenlos nach – das ist unser Versprechen.",
    },
    {
      question: "Was kostet eine Offerte?",
      answer:
        "Unsere Offerten sind immer kostenlos und unverbindlich. Wir kommen gerne bei Ihnen vorbei, besichtigen das Objekt und erstellen Ihnen ein massgeschneidertes Angebot – ohne versteckte Kosten.",
    },
  ]
</script>

<template>
  <!-- Each section stays a direct child of main so the audit can measure it. -->
  <!-- eslint-disable vue/no-multiple-template-root -->
  <SectionServicesHero
    pill="Unsere Dienstleistungen"
    title="Professionelle Facility Services für Ihr Unternehmen"
    lead="Von der Unterhaltsreinigung bis zur kompletten Hauswartung – wir bieten massgeschneiderte Lösungen für Schweizer Unternehmen. Über 23 Jahre Erfahrung garantieren höchste Qualität."
    cta-label="Kostenlose Offerte anfordern"
    cta-url="#kontakt"
    phone-label="+41 79 704 14 11"
    phone-url="tel:+41797041411"
    trust="23+ Jahre Erfahrung - Qualitätsgarantie - Persönlicher Service"
  />
  <SectionServicesGrid
    eyebrow="Unser Leistungsportfolio"
    title="Alles aus einer Hand"
    lead="Wir decken alle Bereiche der professionellen Gebäudereinigung und Hauswartung ab. Massgeschneiderte Lösungen für Ihre individuellen Anforderungen."
    link-label="Mehr erfahren"
    :services="services"
  />
  <SectionPromise
    eyebrow="Warum AVMETI wählen?"
    title="Unser Versprechen an Sie"
    lead="Mit über 23 Jahren Erfahrung setzen wir Massstäbe in Qualität, Zuverlässigkeit und Kundenzufriedenheit."
    :cards="promiseCards"
    :stats="promiseStats"
  />
  <SectionFaq
    eyebrow="Häufig gestellte Fragen"
    title="Ihre Fragen – unsere Antworten"
    lead="Alles, was Sie über unsere Dienstleistungen wissen müssen"
    :faqs="faqs"
    cta-text="Haben Sie weitere Fragen? Wir helfen Ihnen gerne weiter!"
    cta-label="Jetzt kontaktieren"
    cta-url="#kontakt"
  />
  <HomeContact />
</template>
