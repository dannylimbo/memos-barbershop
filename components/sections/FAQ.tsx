import { Accordion } from "@/components/ui/Accordion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { FAQ_ITEMS } from "@/lib/constants";

export function FAQ() {
  return (
    <section id="faq" className="section-padding bg-surface-elevated">
      <div className="mx-auto max-w-3xl px-6 lg:px-12">
        <ScrollReveal>
          <SectionHeader
            eyebrow="FAQ"
            title="Häufige Fragen"
            description="Alles Wichtige auf einen Blick."
            align="center"
          />
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <Accordion items={FAQ_ITEMS} />
        </ScrollReveal>
      </div>
    </section>
  );
}
