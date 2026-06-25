import Image from "next/image";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { GALLERY_ITEMS, SITE } from "@/lib/constants";

/** Galerie – Design.md §16 */
export function Gallery() {
  return (
    <section id="galerie" className="section-padding bg-surface-darker text-on-dark">
      <div className="section-container">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Galerie"
            title="Einblick in den Shop"
            description="Echte Fotos aus Memos Barber Shop – Innenraum, Team und Arbeit."
            align="center"
            dark
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item, index) => (
            <ScrollReveal key={`${item.label}-${index}`} delay={index * 60}>
              <div className="group relative h-[280px] overflow-hidden bg-black sm:h-[320px]">
                <Image
                  src={item.src}
                  alt={item.label}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  style={{ objectPosition: item.objectPosition }}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-4 py-3">
                  <p className="font-heading text-sm font-bold uppercase text-white">
                    {item.label}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-cream/70">
          Mehr Fotos auf{" "}
          <Link
            href={SITE.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-accent hover:text-cream"
          >
            Facebook
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
