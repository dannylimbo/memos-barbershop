import Link from "next/link";
import { SITE } from "@/lib/constants";

/** Datenschutz – Platzhalter, vor Go-Live ersetzen */
export default function DatenschutzPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-32 lg:px-8">
      <Link
        href="/"
        className="mb-8 inline-block text-sm text-accent transition-colors hover:text-accent-hover"
      >
        ← Zurück zur Startseite
      </Link>

      <h1 className="font-heading text-3xl font-black uppercase text-foreground">
        Datenschutz
      </h1>
      <div className="section-divider my-6" />

      <div className="space-y-6 leading-relaxed text-muted">
        <p>
          <strong className="text-foreground">Datenschutzerklärung</strong>
        </p>
        <p>
          Der Schutz deiner persönlichen Daten ist uns wichtig. Diese
          Datenschutzerklärung informiert dich über die Verarbeitung
          personenbezogener Daten auf der Website von {SITE.name}.
        </p>
        <p>
          <strong className="text-foreground">Verantwortlicher</strong>
          <br />
          {SITE.name}
          <br />
          {SITE.address}
          <br />
          E-Mail: {SITE.email}
        </p>
        <p className="rounded border border-border bg-surface p-6 text-sm">
          Hinweis: Dies ist ein Platzhalter für die Datenschutzerklärung. Bitte
          vor Veröffentlichung durch einen Datenschutz-Generator oder Anwalt
          ersetzen.
        </p>
      </div>
    </div>
  );
}
