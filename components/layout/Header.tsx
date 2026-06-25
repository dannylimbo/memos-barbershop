"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

/** Header – Design.md §8 */
export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50">
      <div className="barber-stripe" aria-hidden="true" />
      <div className="bg-surface-darker text-on-dark">
      <div className="section-container flex h-20 items-center justify-between !px-6 lg:!px-12">
        <Link
          href="#start"
          className="font-logo text-[1.75rem] text-on-dark md:text-[2rem]"
          onClick={() => setMenuOpen(false)}
        >
          Memos <span className="text-accent">Barber Shop</span>
        </Link>

        <nav className="hidden items-center md:flex" aria-label="Hauptnavigation">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-heading ml-7 text-[13px] font-bold uppercase tracking-wide text-on-dark transition-colors hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button href={SITE.mapsDirectionsUrl} external size="sm">
            Route öffnen
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-on-dark md:hidden"
          aria-label={menuOpen ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <div
        className={cn(
          "border-t border-border-dark bg-surface-darker md:hidden",
          menuOpen ? "block" : "hidden",
        )}
      >
        <nav className="section-container flex flex-col !px-6 py-4" aria-label="Mobile Navigation">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-heading border-b border-border-dark py-3 text-sm font-bold uppercase tracking-wide text-on-dark last:border-0 hover:text-accent"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-4">
            <Button
              href={SITE.mapsDirectionsUrl}
              external
              className="w-full"
              onClick={() => setMenuOpen(false)}
            >
              Route öffnen
            </Button>
          </div>
        </nav>
      </div>
      </div>
    </header>
  );
}
