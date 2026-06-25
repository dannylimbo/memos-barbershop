import { MapPin, Scissors, Users } from "lucide-react";
import Image from "next/image";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { TRUST_ITEMS } from "@/lib/constants";

const trustIcons = [Scissors, Users, MapPin];

/** About – Design.md §12, Variante B */
export function About() {
  return (
    <section id="ueber-uns" className="section-padding bg-white">
      <div className="section-container">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-[70px]">
          <ScrollReveal>
            <div className="relative h-[420px] overflow-hidden lg:h-[520px]">
              <Image
                src="/images/about.webp"
                alt="Team von Memos Barber Shop mit zufriedenem Kunden"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <SectionHeader
              eyebrow="Über uns"
              title="Memos Barber Shop Lüneburg"
            />
            <p className="text-base leading-relaxed text-muted md:text-lg">
              Memos Barber Shop ist dein Herrenfriseur in der Lüneburger
              Innenstadt. Warmes Holz, schwarze Spiegelrahmen, grüne
              Barber-Stühle – ein klassischer City-Barbershop mit persönlichem
              Service.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
              Wir schneiden Haare, pflegen Bärte und setzen saubere Konturen.
              Ohne Anmeldung, direkt und professionell.
            </p>

            <div className="mt-8 space-y-3">
              {TRUST_ITEMS.map((item, index) => {
                const Icon = trustIcons[index];
                return (
                  <div
                    key={item.title}
                    className="card-muted flex gap-4 p-4"
                  >
                    <Icon
                      className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                      strokeWidth={2}
                    />
                    <div>
                      <h3 className="font-heading text-sm font-bold uppercase text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-accent-wood">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
