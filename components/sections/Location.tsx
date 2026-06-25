import { MapPin, Phone } from "lucide-react";
import { FacebookIcon } from "@/components/ui/SocialIcons";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SITE } from "@/lib/constants";

/** Standort & Google Maps – Design.md §15 Punkt 7 */
export function Location() {
  return (
    <section id="standort" className="section-padding bg-white">
      <div className="section-container">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Standort"
            title="So findest du uns"
            description="Zentral in Lüneburg – Rote Str. 12, in der Innenstadt."
          />
        </ScrollReveal>

        <div className="grid gap-8 lg:grid-cols-5">
          <ScrollReveal className="lg:col-span-2">
            <div className="card h-full p-9">
              <h3 className="font-heading text-2xl uppercase text-foreground">
                {SITE.name}
              </h3>
              <div className="section-divider mt-4" />

              <div className="mt-6 space-y-5">
                <div className="flex gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <p className="font-medium text-foreground">{SITE.street}</p>
                    <p className="text-sm text-muted">{SITE.city}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <p className="text-sm text-accent-wood">Telefon</p>
                    <a
                      href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                      className="font-medium text-foreground hover:text-accent"
                    >
                      {SITE.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                <Button href={SITE.mapsDirectionsUrl} external size="sm">
                  <MapPin className="h-4 w-4" />
                  Route öffnen
                </Button>
                <Button
                  href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                  variant="green"
                  size="sm"
                >
                  <Phone className="h-4 w-4" />
                  Anrufen
                </Button>
                <Button href={SITE.facebook} external variant="secondary" size="sm">
                  <FacebookIcon className="h-4 w-4" />
                  Facebook
                </Button>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100} className="lg:col-span-3">
            <div className="card min-h-[380px] overflow-hidden">
              <iframe
                title="Memos Barbershop auf Google Maps"
                src={SITE.mapsEmbedUrl}
                className="h-full min-h-[380px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
