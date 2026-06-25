import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SERVICES } from "@/lib/constants";

/** Services – Design.md §11, Variante B (Creme) */
export function Services() {
  return (
    <section id="leistungen" className="section-padding bg-surface-elevated">
      <div className="section-container">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Leistungen & Preise"
            title="Was wir für dich machen"
            description="Klassische Barber-Arbeit – klar, sauber und fair."
          />
        </ScrollReveal>

        <div className="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <ScrollReveal key={service.title} delay={index * 60}>
              <ServiceCard
                icon={service.icon}
                title={service.title}
                description={service.description}
                price={service.price}
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
