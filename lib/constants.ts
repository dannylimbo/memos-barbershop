/**
 * Zentrale Inhalte & Platzhalter für Memos Barbershop.
 * Vor Veröffentlichung: Telefon, Social Links, Öffnungszeiten und Maps-URLs prüfen.
 */

export const SITE = {
  name: "Memos Barbershop",
  tagline: "Herrenfriseur & Bartpflege in Lüneburg",
  description:
    "Memos Barbershop in Lüneburg bietet Herrenhaarschnitte, Fades, Bartpflege und präzise Konturen – zentral in der Rote Str. 12.",
  street: "Rote Str. 12",
  city: "21335 Lüneburg",
  address: "Rote Str. 12, 21335 Lüneburg",
  // TODO: Echte Telefonnummer eintragen
  phone: "+49 4131 2841488",
  phoneDisplay: "+49 4131 2841488",
  // TODO: Echte E-Mail eintragen
  email: "kontakt@memos-barbershop.de",
  facebook:
    "https://www.facebook.com/people/Memos-Barber-Shop/100054576063593/",
  instagram: "https://instagram.com/",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Rote+Str.+12,+21335+L%C3%BCneburg",
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2388.5!2d10.414!3d53.246!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sRote+Str.+12%2C+21335+L%C3%BCneburg!5e0!3m2!1sde!2sde!4v1",
} as const;

export const SEO_KEYWORDS = [
  "Memos Barbershop Lüneburg",
  "Barbershop Lüneburg",
  "Herrenfriseur Lüneburg",
  "Bartpflege Lüneburg",
  "Fade Cut Lüneburg",
  "Friseur Rote Straße Lüneburg",
] as const;

export const NAV_LINKS = [
  { label: "Start", href: "#start" },
  { label: "Leistungen", href: "#leistungen" },
  { label: "Über uns", href: "#ueber-uns" },
  { label: "Galerie", href: "#galerie" },
  { label: "Öffnungszeiten", href: "#oeffnungszeiten" },
  { label: "Standort", href: "#standort" },
  { label: "Kontakt", href: "#kontakt" },
] as const;

export const FOOTER_LINKS = [
  { label: "Start", href: "#start" },
  { label: "Leistungen", href: "#leistungen" },
  { label: "Galerie", href: "#galerie" },
  { label: "Öffnungszeiten", href: "#oeffnungszeiten" },
  { label: "Standort", href: "#standort" },
  { label: "Kontakt", href: "#kontakt" },
  { label: "Impressum", href: "/impressum" },
  { label: "Datenschutz", href: "/datenschutz" },
] as const;

/** TODO: Öffnungszeiten vor Veröffentlichung mit dem Shop abgleichen */
export const OPENING_HOURS = [
  { days: "Montag – Freitag", hours: "09:00 – 19:00" },
  { days: "Samstag", hours: "09:00 – 17:00" },
  { days: "Sonntag", hours: "Geschlossen" },
] as const;

export const SERVICES = [
  {
    icon: "scissors" as const,
    title: "Herrenhaarschnitt",
    price: "ab 28 €",
    description:
      "Klassisch, modern oder komplett neu – präzise Schnitte passend zu deinem Stil.",
  },
  {
    icon: "sparkles" as const,
    title: "Fade Cut",
    price: "ab 32 €",
    description:
      "Saubere Übergänge, klare Linien und ein moderner Look mit professionellem Finish.",
  },
  {
    icon: "user" as const,
    title: "Bartpflege",
    price: "ab 18 €",
    description: "Form, Kontur und Pflege für einen gepflegten Bart-Look.",
  },
  {
    icon: "pen-line" as const,
    title: "Konturen",
    price: "ab 12 €",
    description:
      "Exakte Linien an Bart, Nacken und Haaransatz für ein sauberes Gesamtbild.",
  },
  {
    icon: "wind" as const,
    title: "Styling",
    price: "ab 8 €",
    description:
      "Finish und Styling für einen Look, der den ganzen Tag sitzt.",
  },
  {
    icon: "crown" as const,
    title: "Komplettpaket Haare & Bart",
    price: "ab 45 €",
    description:
      "Haarschnitt und Bartpflege in einem – für ein rundes, professionelles Ergebnis.",
  },
] as const;

export const TRUST_ITEMS = [
  {
    title: "Präzise Schnitte",
    description: "Klare Linien und saubere Übergänge bei jedem Besuch.",
  },
  {
    title: "Persönlicher Service",
    description: "Beratung, die zu dir passt – direkt und unkompliziert.",
  },
  {
    title: "Zentral in Lüneburg",
    description: "Rote Str. 12 – schnell erreichbar in der Innenstadt.",
  },
] as const;

export const WHY_US = [
  {
    icon: "map-pin" as const,
    title: "Zentral in Lüneburg",
    description:
      "Direkt in der Rote Str. 12 – schnell erreichbar in der Innenstadt.",
  },
  {
    icon: "award" as const,
    title: "Barber-Kompetenz",
    description:
      "Fokus auf Herrenhaarschnitte, Bartpflege, Fades und Konturen.",
  },
  {
    icon: "handshake" as const,
    title: "Unkomplizierter Besuch",
    description: "Direkt, freundlich und ohne unnötigen Aufwand.",
  },
  {
    icon: "check-circle" as const,
    title: "Sauberer Look",
    description:
      "Klare Linien, gepflegtes Styling und ein professionelles Finish.",
  },
] as const;

export const GALLERY_ITEMS = [
  {
    label: "Innenraum",
    src: "/images/gallery/innenraum.webp",
    objectPosition: "center",
    span: "col-span-2 row-span-2",
  },
  {
    label: "Außenansicht",
    src: "/images/gallery/aussen.webp",
    objectPosition: "center",
    span: "col-span-1 row-span-1",
  },
  {
    label: "Haarschnitt",
    src: "/images/gallery/haarschnitt.webp",
    objectPosition: "center",
    span: "col-span-1 row-span-1",
  },
  {
    label: "Fade Cut",
    src: "/images/gallery/fade-cut.webp",
    objectPosition: "center",
    span: "col-span-1 row-span-1",
  },
  {
    label: "Barber Service",
    src: "/images/gallery/barber-service.webp",
    objectPosition: "center",
    span: "col-span-1 row-span-1",
  },
  {
    label: "Styling",
    src: "/images/gallery/styling.webp",
    objectPosition: "center",
    span: "col-span-1 row-span-1",
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "Wo befindet sich Memos Barbershop?",
    answer:
      "Du findest Memos Barbershop in der Rote Str. 12, 21335 Lüneburg.",
  },
  {
    question: "Welche Leistungen bietet Memos Barbershop an?",
    answer:
      "Der Fokus liegt auf Herrenhaarschnitten, Fades, Bartpflege, Konturen und Styling.",
  },
  {
    question: "Muss ich einen Termin vereinbaren?",
    answer:
      "Bitte prüfe die aktuellen Kontaktmöglichkeiten oder rufe direkt im Shop an. Spontane Besuche sind je nach Auslastung möglich – am besten kurz anrufen.",
  },
  {
    question: "Gibt es Bartpflege?",
    answer:
      "Ja, Bartkonturen, Bartformen und gepflegte Barber-Dienstleistungen gehören zum Angebot.",
  },
  {
    question: "Ist der Barbershop zentral gelegt?",
    answer:
      "Ja, der Shop liegt zentral in Lüneburg in der Rote Str. 12.",
  },
  {
    question: "Wie kann ich Memos Barbershop kontaktieren?",
    answer:
      "Über die Kontaktinformationen auf der Website, telefonisch oder über die eingebundene Google-Maps-Route.",
  },
] as const;
