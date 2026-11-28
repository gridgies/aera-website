import type { Metadata } from "next";
import Link from "@/components/PrefetchOnHoverLink";
import { breadcrumbSchema, articleSchema, jsonLd } from "@/lib/schema";
import { ogUrl } from "@/lib/og";

const BASE_URL = "https://www.aerahealth.de";
const PAGE_URL = `${BASE_URL}/blog/juli-2026`;
const DATE_PUBLISHED = "2026-07-21";

export const metadata: Metadata = {
  title: { absolute: "Wechseljahre: Die Zone of Chaos erreicht die Politik" },
  description:
    "Der Bund startet einen Dialogprozess zu den Wechseljahren, Ärzt:innenverbände sprechen von der 'Zone of Chaos', und KI-Femtech erzielt Rekordbewertungen. Der Aera Health Newsletter für Juli 2026.",
  alternates: { canonical: "/blog/juli-2026" },
  openGraph: {
    title: "Frauengesundheit Juli 2026 – Dialogprozess Wechseljahre & KI-Femtech",
    description:
      "Bundesgesundheitsministerium startet Wechseljahre-Dialog, die 'Zone of Chaos' erreicht Deutschland, KI-Femtech erzielt dreifache Bewertungen: Die wichtigsten Entwicklungen im Juli 2026.",
    url: PAGE_URL,
    images: [{ url: ogUrl("Frauengesundheit Juli 2026", "Dialogprozess Wechseljahre, 'Zone of Chaos' und KI-Femtech: Die wichtigsten Entwicklungen im Juli 2026."), width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Frauengesundheit Juli 2026 – Dialogprozess Wechseljahre & KI-Femtech",
    description: "Bundesgesundheitsministerium startet Wechseljahre-Dialog, die 'Zone of Chaos' erreicht Deutschland, KI-Femtech erzielt dreifache Bewertungen.",
    images: [ogUrl("Frauengesundheit Juli 2026", "Dialogprozess Wechseljahre, 'Zone of Chaos' und KI-Femtech: Die wichtigsten Entwicklungen im Juli 2026.")],
  },
};

const breadcrumbs = [
  { name: "Startseite", url: BASE_URL },
  { name: "Blog", url: `${BASE_URL}/blog` },
  { name: "Juli 2026", url: PAGE_URL },
];

const highlights = [
  "Bundesgesundheitsministerium startet offiziellen Dialogprozess zu den Wechseljahren",
  "„Zone of Chaos\": Der Begriff für die Perimenopause, den jetzt auch deutsche Ärzt:innenverbände nutzen",
  "Warum 84 % der Frauen sich von Ärzt:innen nicht gehört fühlen, und was das mit KI-Tools zu tun hat",
  "KI-gestützte Femtech-Anbieter erzielen dreifache Bewertungen gegenüber klassischen Anbietern",
];

const topics = [
  { id: "dialogprozess", icon: "account_balance", label: "Gesundheitspolitik", color: "amber" },
  { id: "vertrauen", icon: "diversity_3", label: "Vertrauen & Versorgung", color: "rose" },
  { id: "femtech-ki", icon: "smart_toy", label: "KI & Femtech", color: "primary" },
];

export default function BlogJuli2026Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(breadcrumbs))}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          articleSchema({
            headline: "Wechseljahre: Die Zone of Chaos erreicht die Politik",
            description:
              "Der Bund startet einen Dialogprozess zu den Wechseljahren, Ärzt:innenverbände sprechen von der 'Zone of Chaos', und KI-Femtech erzielt Rekordbewertungen. Der Aera Health Newsletter für Juli 2026.",
            url: PAGE_URL,
            datePublished: DATE_PUBLISHED,
          })
        )}
      />

      <article className="max-w-4xl mx-auto px-6 pt-40 pb-32">
        {/* Breadcrumb */}
        <nav
          className="text-xs text-on-surface-variant mb-12 flex gap-2 flex-wrap"
          aria-label="Breadcrumb"
        >
          <Link href="/" className="hover:text-primary transition-colors">
            Startseite
          </Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-primary transition-colors">
            Blog
          </Link>
          <span>/</span>
          <span className="text-on-surface">Juli 2026</span>
        </nav>

        {/* Medical disclaimer */}
        <aside className="bg-surface-container-low rounded-xl p-4 mb-10 border border-outline-variant/10 text-xs text-on-surface-variant font-body flex gap-3 items-start">
          <span className="material-symbols-outlined text-base font-extralight flex-shrink-0 mt-0.5">
            info
          </span>
          <span>
            Dieser Artikel dient nur zu Informationszwecken und ersetzt keine ärztliche
            Beratung. Redaktionell geprüft von der Aera Health Redaktion ·{" "}
            {new Date(DATE_PUBLISHED).toLocaleDateString("de-DE", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
            .
          </span>
        </aside>

        {/* Header */}
        <header className="mb-16">
          <div className="flex flex-wrap gap-3 items-center mb-6">
            <span className="inline-block py-1 px-4 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-bold tracking-[0.2em] uppercase">
              Monatlicher Überblick · Juli 2026
            </span>
            <span className="text-xs text-on-surface-variant font-body">7 Min. Lesezeit</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-on-surface leading-tight mb-6">
            Wechseljahre: Die Zone of Chaos erreicht die Politik
          </h1>
          <p className="text-xl text-on-surface-variant font-body leading-relaxed italic">
            Jeden Monat fassen wir zusammen, was die Debatte bewegt: neue Forschung,
            regulatorische Wendepunkte und Trends, die dich betreffen.
          </p>
        </header>

        {/* Topic tags */}
        <div className="flex flex-wrap gap-2 mb-12">
          {topics.map((t) => (
            <span
              key={t.id}
              className="flex items-center gap-1.5 text-xs font-semibold font-body bg-surface-container px-3 py-1.5 rounded-full text-on-surface-variant border border-outline-variant/10"
            >
              <span className="material-symbols-outlined text-sm font-extralight text-primary">
                {t.icon}
              </span>
              {t.label}
            </span>
          ))}
        </div>

        {/* Summary box */}
        <div className="bg-primary-container rounded-2xl p-8 mb-16 speakable">
          <h2 className="text-lg font-bold text-on-primary-container mb-4">
            Das Wichtigste in dieser Ausgabe
          </h2>
          <ul className="space-y-2 text-on-primary-container/80 text-sm font-body">
            {highlights.map((h) => (
              <li key={h} className="flex gap-2">
                <span className="material-symbols-outlined text-sm font-extralight flex-shrink-0 mt-0.5">
                  check_circle
                </span>
                {h}
              </li>
            ))}
          </ul>
        </div>

        {/* Section 1: Dialogprozess Wechseljahre */}
        <section className="mb-16" id="dialogprozess" aria-labelledby="dialogprozess-heading">
          <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-2xl p-6 mb-8">
            <div className="flex gap-3 items-start">
              <span className="material-symbols-outlined text-amber-600 dark:text-amber-400 flex-shrink-0">
                campaign
              </span>
              <div>
                <p className="font-bold text-amber-900 dark:text-amber-200 text-sm mb-1">
                  Seit November 2025: Wechseljahre auf Bundesebene
                </p>
                <p className="text-amber-800 dark:text-amber-300 text-sm font-body leading-relaxed">
                  Das Bundesgesundheitsministerium führt gemeinsam mit Fraueninitiativen,
                  Fachgesellschaften und Wissenschaft einen offiziellen Dialogprozess zu den
                  Wechseljahren.
                </p>
              </div>
            </div>
          </div>

          <h2 id="dialogprozess-heading" className="text-2xl font-headline font-bold mb-6">
            Die „Zone of Chaos&quot; erreicht die deutsche Gesundheitspolitik
          </h2>

          <div className="prose prose-sm max-w-none text-on-surface-variant font-body leading-relaxed space-y-4">
            <p>
              Am 24. November 2025 startete das Bundesgesundheitsministerium den
              „Dialogprozess Wechseljahre&quot;, gemeinsam mit Fraueninitiativen, der
              Selbstverwaltung, Fachgesellschaften, Wissenschaft und Sozialpartnern. Zentrale
              Fragen: Wie verbessern wir Aufklärung, Versorgung und den Umgang mit
              Wechseljahresbeschwerden am Arbeitsplatz?
            </p>
            <p>
              Zum diesjährigen Welthormontag veröffentlichten der Berufsverband der
              Frauenärztinnen und Frauenärzte (BVF) und die Deutsche Menopause Gesellschaft
              eine gemeinsame Stellungnahme mit einem bemerkenswerten Befund: Die
              Wechseljahre seien „im öffentlichen Diskurs angekommen&quot;. Doch vielen
              Frauen fehle weiterhin die Orientierung in der{" "}
              <strong>„Zone of Chaos&quot;</strong>, wie die US-Ärztin Dr. Mary Claire Haver
              die hormonellen Schwankungen der Perimenopause nennt. Der Begriff hat sich in
              den vergangenen Monaten auch in der deutschen Fachöffentlichkeit verbreitet.
            </p>
            <p>
              Was steckt hinter der Verunsicherung? Nicht ein Mangel an Informationen,
              sondern ein Zuviel an widersprüchlichen: Aus sozialen Medien, persönlichen
              Erfahrungsberichten und uneinheitlichen Empfehlungen. Hartnäckige Mythen,
              etwa, dass Hormone grundsätzlich gefährlich seien oder Beschwerden einfach
              „ausgehalten&quot; werden müssten, halten sich trotz besserer Studienlage.
              Genau das ist der Grund, warum wir bei Aera jede Aussage auf eine Leitlinie
              oder Studie zurückführen, statt Meinungen zu wiederholen.
            </p>
          </div>

          <div className="mt-6">
            <Link
              href="/menopause"
              className="inline-flex items-center gap-2 text-primary text-sm font-bold hover:gap-3 transition-all"
            >
              <span className="material-symbols-outlined text-base">arrow_forward</span>
              Alle Wechseljahre-Symptome im Überblick
            </Link>
          </div>
        </section>

        {/* Section 2: Vertrauen */}
        <section className="mb-16" id="vertrauen" aria-labelledby="vertrauen-heading">
          <h2 id="vertrauen-heading" className="text-2xl font-headline font-bold mb-6">
            Warum immer mehr Frauen an klassischer Versorgung zweifeln
          </h2>

          <div className="prose prose-sm max-w-none text-on-surface-variant font-body leading-relaxed space-y-4">
            <p>
              Eine aktuelle Auswertung mehrerer US-Branchenumfragen zeigt: 84 % der Frauen
              geben an, dass medizinisches Fachpersonal ihre Beschwerden nicht ausreichend
              ernst nimmt. Bei der Generation Z ist die Konsequenz bereits messbar: Sie holt
              sich Gesundheitsinformationen doppelt so häufig von Creator:innen, Freund:innen
              und Online-Communities wie von medizinischen Fachpersonen.
            </p>
            <p>
              Das ist kein Grund zur Beruhigung. Ungefilterte Informationen aus sozialen
              Medien sind Teil des Problems, das die „Zone of Chaos&quot; oben beschreibt.
              Aber der Vertrauensverlust ist real, und er erklärt, warum evidenzbasierte,
              transparent belegte digitale Angebote gerade jetzt gebraucht werden, nicht als
              Ersatz für ärztliche Behandlung, sondern als informierter erster Schritt davor.
            </p>
          </div>

          <div className="mt-8 bg-surface-container-low rounded-2xl p-6 border border-outline-variant/10">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-on-surface/40 mb-4">
              Warum Aera hier bewusst anders ansetzt
            </p>
            <p className="text-sm text-on-surface-variant font-body leading-relaxed">
              Wir haben kein festes Ärzteteam, und wir sagen das offen, statt es zu
              verschweigen. Statt dessen bauen wir auf KI, die ausschließlich auf geprüften
              Quellen wie AWMF-Leitlinien und PubMed-Studien basiert.{" "}
              <Link href="/experten" className="text-primary font-semibold hover:underline">
                Mehr zu diesem Ansatz und seinen Grenzen
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Section 3: Femtech & KI */}
        <section className="mb-16" id="femtech-ki" aria-labelledby="femtech-ki-heading">
          <h2 id="femtech-ki-heading" className="text-2xl font-headline font-bold mb-6">
            KI-Femtech: Warum Investor:innen gerade umschichten
          </h2>

          <div className="prose prose-sm max-w-none text-on-surface-variant font-body leading-relaxed space-y-4">
            <p>
              Frauengesundheit erhält bis heute nur rund 6 % der privaten
              Gesundheitsinvestitionen, obwohl Frauen etwa die Hälfte der Bevölkerung
              ausmachen. Gleichzeitig verschiebt sich, wohin das Kapital innerhalb dieses
              kleinen Anteils fließt: Femtech-Anbieter, die KI zur Personalisierung nutzen,
              erzielen aktuell etwa die dreifache Bewertung gegenüber Anbietern ohne
              KI-gestützte Personalisierung.
            </p>
            <p>
              Wechseljahre und hormonelle Gesundheit gelten dabei weiterhin als kleinere,
              aber schnell wachsende Kategorie gegenüber Fertility-Tech, mit Schätzungen
              von über 100 Milliarden US-Dollar ungenutztem Marktpotenzial bis 2030, wenn
              frauenspezifische Erkrankungen wie Osteoporose, Herz-Kreislauf-Risiken und
              Wechseljahresbeschwerden besser adressiert werden.
            </p>
          </div>
        </section>

        {/* Editorial outro */}
        <section
          className="mb-16 border-t border-outline-variant/20 pt-12"
          aria-labelledby="fazit-heading"
        >
          <h2 id="fazit-heading" className="text-2xl font-headline font-bold mb-6">
            Was wir daraus lernen
          </h2>
          <div className="prose prose-sm max-w-none text-on-surface-variant font-body leading-relaxed space-y-4">
            <p>
              Drei Entwicklungen, ein Muster: Die Politik nimmt die Wechseljahre erstmals
              strukturiert in den Blick, Ärzt:innenverbände geben der Verunsicherung einen
              Namen, und Kapital verschiebt sich zu Anbietern, die Technologie und
              Transparenz statt Meinungen anbieten. Frauengesundheit wird nicht mehr als
              Randthema behandelt, weder politisch noch wirtschaftlich.
            </p>
            <p>
              Die Lücke zwischen dem, was die Forschung weiß, und dem, was Frauen an
              verständlicher, vertrauenswürdiger Information tatsächlich erreicht, bleibt
              trotzdem groß. Genau diese Lücke zu schließen, ist der Kern dessen, woran wir
              bei Aera arbeiten.
            </p>
          </div>
          <p className="mt-8 text-sm font-body text-on-surface-variant">
            Bis nächsten Monat,<br />
            <strong className="text-on-surface">Das Aera Health Team</strong>
          </p>
        </section>

        {/* Related articles */}
        <section className="mb-16" aria-labelledby="verwandt-heading">
          <h2 id="verwandt-heading" className="text-xl font-headline font-bold mb-6">
            Verwandte Themen
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              {
                href: "/menopause",
                label: "Wechseljahre-Symptome verstehen",
                desc: "Alle Anzeichen der Perimenopause und Menopause im Überblick",
              },
              {
                href: "/experten",
                label: "Unsere Expertise",
                desc: "Warum Aera auf KI statt ein festes Ärzteteam setzt",
              },
              {
                href: "/quellen-und-methodik",
                label: "Quellen & Methodik",
                desc: "Wie wir Inhalte recherchieren, prüfen und aktuell halten",
              },
              {
                href: "/check",
                label: "Symptom-Check starten",
                desc: "Finde heraus, welche Hormonsignale dein Körper dir sendet",
              },
            ].map(({ href, label, desc }) => (
              <Link
                key={href}
                href={href}
                className="block bg-surface-container rounded-xl p-5 border border-outline-variant/10 hover:border-primary/30 transition-colors"
              >
                <p className="font-semibold text-on-surface text-sm mb-1">{label}</p>
                <p className="text-xs text-on-surface-variant">{desc}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary rounded-3xl p-10 text-center">
          <h2 className="text-3xl font-headline font-bold text-on-primary mb-4">
            Jeden Monat direkt in dein Postfach
          </h2>
          <p className="text-on-primary/80 mb-8 max-w-lg mx-auto font-body">
            Trag dich auf die Warteliste ein und erhalte unseren monatlichen Newsletter
            zur Frauengesundheit, kostenlos und ohne Werbung.
          </p>
          <Link
            href="/check"
            className="inline-flex items-center gap-2 bg-on-primary text-primary px-8 py-3 rounded-xl font-bold hover:bg-primary-container transition-colors"
          >
            Warteliste beitreten
            <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </section>
      </article>
    </>
  );
}
