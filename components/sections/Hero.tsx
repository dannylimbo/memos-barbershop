import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/lib/constants";

/** Hero – Design.md §9 Variante A */
export function Hero() {
  return (
    <section id="start" className="relative min-h-[720px] overflow-hidden">
      <Image
        src="/images/hero.webp"
        alt="Memos Barber Shop Innenansicht in Lüneburg"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      <div className="absolute inset-0 bg-[rgba(17,17,17,0.72)]" />

      <div className="section-container relative flex min-h-[720px] items-center py-24">
        <div className="max-w-[720px]">
          <p className="hero-animate mb-4 font-heading text-sm font-bold uppercase tracking-[0.2em] text-accent">
            Traditioneller Barber Shop · Ohne Anmeldung
          </p>
          <h1 className="hero-animate hero-animate-delay-1 font-heading text-4xl uppercase leading-[0.95] text-on-dark sm:text-5xl lg:text-6xl xl:text-[4.5rem]">
            Memos Barber Shop
          </h1>
          <p className="hero-animate hero-animate-delay-2 mt-6 text-lg text-cream sm:text-xl">
            Traditionelle Haarschnitte. Moderne Styles. Schnell, sauber und
            professionell in der {SITE.street}, Lüneburg.
          </p>
          <div className="hero-animate hero-animate-delay-3 mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href={SITE.mapsDirectionsUrl} external size="lg">
              <MapPin className="h-4 w-4" />
              Route öffnen
            </Button>
            <Button
              href={`tel:${SITE.phone.replace(/\s/g, "")}`}
              variant="secondary"
              size="lg"
              onDark
            >
              <Phone className="h-4 w-4" />
              Jetzt anrufen
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
