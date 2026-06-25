import {
  Award,
  CheckCircle,
  Handshake,
  MapPin,
  type LucideIcon,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { WHY_US } from "@/lib/constants";

const iconMap: Record<string, LucideIcon> = {
  "map-pin": MapPin,
  award: Award,
  handshake: Handshake,
  "check-circle": CheckCircle,
};

export function WhyUs() {
  return (
    <section className="section-padding bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Warum wir"
            title="Dein Barbershop vor Ort"
            description="Kein Luxus-Salon – ein echter Shop für Männer."
            align="center"
          />
        </ScrollReveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {WHY_US.map((item, index) => {
            const Icon = iconMap[item.icon] ?? CheckCircle;
            return (
              <ScrollReveal key={item.title} delay={index * 80}>
                <div className="flex h-full gap-4 rounded border border-border bg-surface p-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-white text-accent">
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
