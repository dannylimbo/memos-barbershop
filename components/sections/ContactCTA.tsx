import { MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ContactForm } from "@/components/ui/ContactForm";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SITE } from "@/lib/constants";

/** Kontakt – Design.md §17 */
export function ContactCTA() {
  return (
    <section id="kontakt" className="section-padding bg-surface-dark text-on-dark">
      <div className="section-container">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <ScrollReveal>
            <p className="mb-2 font-heading text-sm font-bold uppercase tracking-[0.15em] text-accent">
              Kontakt
            </p>
            <h2 className="font-heading text-3xl uppercase leading-tight md:text-4xl lg:text-5xl">
              Bereit für deinen nächsten Schnitt?
            </h2>
            <div className="section-divider mt-5" />
            <p className="mt-4 text-base leading-relaxed text-cream md:text-lg">
              Komm vorbei in der {SITE.street} oder ruf uns an. Walk-in
              willkommen – ohne Anmeldung.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={SITE.mapsDirectionsUrl} external size="lg">
                <MapPin className="h-4 w-4" />
                Route öffnen
              </Button>
              <Button
                href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                variant="green"
                size="lg"
              >
                <Phone className="h-4 w-4" />
                Anrufen
              </Button>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <ContactForm dark />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
