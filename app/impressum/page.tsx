import Link from "next/link";
import { SITE } from "@/lib/constants";

/** Impressum – Platzhalter, vor Go-Live ersetzen */
export default function ImpressumPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-32 lg:px-8">
      <Link
        href="/"
        className="mb-8 inline-block text-sm text-accent transition-colors hover:text-accent-hover"
      >
        ← Zurück zur Startseite
      </Link>

      <h1 className="font-heading text-3xl font-black uppercase text-foreground">
        Impressum
      </h1>
      <div className="section-divider my-6" />

      <div className="space-y-6 leading-relaxed text-muted">
        <p>
          <strong className="text-foreground">Angaben gemäß § 5 TMG</strong>
        </p>
        <p>
          {SITE.name}
          <br />
          {SITE.street}
          <br />
          {SITE.city}
        </p>
        <p>
          <strong className="text-foreground">Kontakt</strong>
          <br />
          Telefon: {SITE.phoneDisplay}
          <br />
          E-Mail: {SITE.email}
        </p>
        <p className="rounded border border-border bg-surface p-6 text-sm">
          Hinweis: Dies ist ein Platzhalter-Impressum. Bitte vor
          Veröffentlichung durch einen Impressum-Generator oder Anwalt
          ersetzen.
        </p>
      </div>
    </div>
  );
}
