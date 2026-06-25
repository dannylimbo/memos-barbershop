import Link from "next/link";
import { FacebookIcon, InstagramIcon } from "@/components/ui/SocialIcons";
import { FOOTER_LINKS, SITE } from "@/lib/constants";

/** Footer – Design.md §18 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface-darker text-on-dark">
      <div className="section-container py-12 lg:py-[50px]">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-logo text-2xl">
              Memos <span className="text-accent">Barber Shop</span>
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream/80">
              Herrenhaarschnitte, Bartpflege und klassischer Barber-Style in
              Lüneburg.
            </p>
          </div>

          <div>
            <p className="mb-3 font-heading text-sm font-bold uppercase tracking-wide">
              Navigation
            </p>
            <ul className="space-y-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 font-heading text-sm font-bold uppercase tracking-wide">
              Folge uns
            </p>
            <div className="flex gap-3">
              <a
                href={SITE.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center card-on-dark text-cream transition-colors hover:border-accent hover:text-accent"
              >
                <FacebookIcon className="h-5 w-5" />
              </a>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center card-on-dark text-cream transition-colors hover:border-accent hover:text-accent"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
            </div>
            <p className="mt-4 text-sm text-cream/80">{SITE.address}</p>
          </div>
        </div>

        <p className="mt-10 border-t border-border-dark pt-6 text-center text-sm text-cream/70">
          © {currentYear} {SITE.name}. Alle Rechte vorbehalten.
        </p>
      </div>
    </footer>
  );
}
