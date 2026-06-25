import { Clock } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { OPENING_HOURS, SITE } from "@/lib/constants";

/** Öffnungszeiten – eigene Sektion (Design.md §15, §17) */
export function OpeningHours() {
  return (
    <section
      id="oeffnungszeiten"
      className="section-padding bg-surface-dark text-on-dark"
    >
      <div className="section-container">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Öffnungszeiten"
            title="Wann wir für dich da sind"
            description={`Memos Barber Shop · ${SITE.street}, Lüneburg`}
            align="center"
            dark
          />
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <div className="hours-card mx-auto max-w-xl">
            <div className="flex items-start gap-4">
              <Clock className="mt-1 h-6 w-6 shrink-0 text-accent" strokeWidth={2} />
              <div className="w-full">
                <h3 className="font-heading text-2xl uppercase">Öffnungszeiten</h3>
                <p className="mt-2 text-sm text-cream/75">
                  Ohne Anmeldung – je nach Auslastung. Am besten kurz anrufen.
                </p>
                <ul className="mt-6 space-y-3">
                  {OPENING_HOURS.map((entry) => (
                    <li
                      key={entry.days}
                      className="flex justify-between gap-6 border-b border-border-dark pb-3 text-base last:border-0"
                    >
                      <span className="text-cream">{entry.days}</span>
                      <span className="font-heading font-bold text-on-dark">
                        {entry.hours}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
