import type { Metadata } from "next";
import Link from "@/components/PrefetchOnHoverLink";
import { breadcrumbSchema, articleSchema, jsonLd } from "@/lib/schema";
import { ogUrl } from "@/lib/og";

const BASE_URL = "https://www.aerahealth.de";
const PAGE_URL = `${BASE_URL}/blog/august-2026`;
const DATE_PUBLISHED = "2026-08-19";

export const metadata: Metadata = {
  title: { absolute: "Warum Frauen ihre Gesundheitsfragen lieber Reddit stellen als ihrer Ärztin" },
  description:
    "Frauen-Subreddits wachsen im dreistelligen Bereich, GLP-1 wirkt weit über die Abnehmspritze hinaus, und Energie schlägt Gewicht als drängendstes Anliegen: Der Aera Health Newsletter für August 2026.",
  alternates: { canonical: "/blog/august-2026" },
  openGraph: {
    title: "Frauengesundheit August 2026 – Reddit-Vertrauen, GLP-1 & Energie-Krise",
    description:
      "Warum Millionen Frauen ihre Gesundheitsfragen lieber Communities als ihrer Ärztin stellen, was GLP-1 jenseits des Gewichts verändert, und weshalb Erschöpfung das neue Top-Anliegen ist.",
    url: PAGE_URL,
    images: [{ url: ogUrl("Frauengesundheit August 2026", "Reddit-Vertrauen, GLP-1 jenseits der Abnehmspritze und Energie als Top-Anliegen: Die wichtigsten Entwicklungen im August 2026."), width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Frauengesundheit August 2026 – Reddit-Vertrauen, GLP-1 & Energie-Krise",
    description: "Warum Millionen Frauen ihre Gesundheitsfragen lieber Communities als ihrer Ärztin stellen, was GLP-1 jenseits des Gewichts verändert, und weshalb Erschöpfung das neue Top-Anliegen ist.",
    images: [ogUrl("Frauengesundheit August 2026", "Reddit-Vertrauen, GLP-1 jenseits der Abnehmspritze und Energie als Top-Anliegen: Die wichtigsten Entwicklungen im August 2026.")],
  },
};

const breadcrumbs = [
  { name: "Startseite", url: BASE_URL },
  { name: "Blog", url: `${BASE_URL}/blog` },
  { name: "August 2026", url: PAGE_URL },
];

const highlights = [
  "Frauen-Subreddits wachsen rasant: r/askwomenover60 legte im Jahresvergleich um 1.924 % zu, und 81 % der Frauen fühlen sich dort wohler als bei Familie oder Ärzt:innen",
  "Nur 11 % der NIH-Forschungsprioritäten betrafen zwischen 2018 und 2020 frauenspezifische Erkrankungen",
  "GLP-1-Präparate wirken laut einer Harvard-Auswertung stärker auf die Frauenerwerbsquote als ein Hochschulabschluss",
  "29 % der Frauen nennen Energie und Erschöpfung als drängendstes Gesundheitsthema, noch vor Gewicht und Hormonbalance",
];

const topics = [
  { id: "vertrauen", icon: "forum", label: "Vertrauen & Communities", color: "rose" },
  { id: "glp1", icon: "medication", label: "GLP-1 & Stoffwechsel", color: "amber" },
  { id: "energie", icon: "bolt", label: "Energie & Erschöpfung", color: "primary" },
  { id: "femtech", icon: "insights", label: "Femtech-Trends", color: "primary" },
];

export default function BlogAugust2026Page() {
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
            headline: "Warum Frauen ihre Gesundheitsfragen lieber Reddit stellen als ihrer Ärztin",
            description:
              "Frauen-Subreddits wachsen im dreistelligen Bereich, GLP-1 wirkt weit über die Abnehmspritze hinaus, und Energie schlägt Gewicht als drängendstes Anliegen: Der Aera Health Newsletter für August 2026.",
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
          <span className="text-on-surface">August 2026</span>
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
              Monatlicher Überblick · August 2026
            </span>
            <span className="text-xs text-on-surface-variant font-body">7 Min. Lesezeit</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-on-surface leading-tight mb-6">
            Warum Frauen ihre Gesundheitsfragen lieber Reddit stellen als ihrer Ärztin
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

        {/* Section 1: Vertrauen & Communities */}
        <section className="mb-16" id="vertrauen" aria-labelledby="vertrauen-heading">
          <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800 rounded-2xl p-6 mb-8">
            <div className="flex gap-3 items-start">
              <span className="material-symbols-outlined text-rose-600 dark:text-rose-400 flex-shrink-0">
                campaign
              </span>
              <div>
                <p className="font-bold text-rose-900 dark:text-rose-200 text-sm mb-1">
                  +1.924 % Wachstum bei r/askwomenover60
                </p>
                <p className="text-rose-800 dark:text-rose-300 text-sm font-body leading-relaxed">
                  So stark ist eine einzelne Frauen-Community im Jahresvergleich gewachsen.
                  Ein ähnliches Muster zeigt sich auch bei r/osteoporosis (+256 %) und
                  r/menopause (+53 %).
                </p>
              </div>
            </div>
          </div>

          <h2 id="vertrauen-heading" className="text-2xl font-headline font-bold mb-6">
            Das stille Vertrauensproblem hinter dem Reddit-Boom
          </h2>

          <div className="prose prose-sm max-w-none text-on-surface-variant font-body leading-relaxed space-y-4">
            <p>
              Eine von Reddit gemeinsam mit der PR-Agentur Weber Shandwick beauftragte Studie
              (die Interessenlage ist hier offensichtlich, die Zahlen decken sich aber mit
              unabhängiger Berichterstattung) liefert dazu ein deutliches Bild: 81 % der
              befragten Frauen geben an, sich beim Sprechen über sensible Gesundheitsthemen
              wie Beckengesundheit oder sexuelles Trauma auf Reddit wohler zu fühlen als im
              Gespräch mit Familie oder Freund:innen. Befragt wurden 886 erwachsene Frauen und
              ihre Partner:innen in den USA.
            </p>
            <p>
              Sichtbar wird das auch im Wachstum einzelner Communities: r/askwomenover60 legte
              im Jahresvergleich um 1.924 % zu, r/osteoporosis um 256 % und r/menopause um
              53 %. Frauen nutzen Reddit dabei nicht nur für die eigene Gesundheit: 57 % der
              Befragten informieren sich dort auch über die Symptome ihrer Partner:innen, um
              sie im Ernstfall besser unterstützen zu können.
            </p>
            <p>
              Der Grund dafür ist kein Zufall. Eine Auswertung der NIH-Forschungsprioritäten
              zeigt, dass zwischen 2018 und 2020 nur rund 11 % der Projekte frauenspezifische
              Erkrankungen adressierten. Klinische Studien und Leitlinien basieren bis heute
              überwiegend auf männlichen Datensätzen, und die gelebte Erfahrung von Frauen findet
              darin oft keine Sprache. Genau diese Lücke füllen Communities wie Reddit: mit
              echten Erfahrungsberichten statt Studienzusammenfassungen.
            </p>
            <p>
              Der Effekt ist messbar: 7 von 10 Frauen fühlten sich laut der Studie nach der
              Reddit-Nutzung besser auf ärztliche Gespräche vorbereitet. 47 % gaben an,
              dadurch besser einschätzen zu können, was „normal" und was
              „besorgniserregend" ist, gegenüber 20 % bei Frauen, die Reddit nicht nutzen.
              Und 39 % gingen selbstbewusster in Arzttermine, verglichen mit 16 % ohne
              Reddit-Nutzung.
            </p>
            <p>
              Das ist nachvollziehbar. Trotzdem ist es kein Ersatz für eine Diagnose.
              Erfahrungsberichte ersetzen keine ärztliche Abklärung, und nicht jede Empfehlung
              aus einem Forum ist für den eigenen Körper richtig. Genau deshalb versuchen wir
              bei Aera, diese Lücke anders zu schließen: mit KI, die ausschließlich auf
              geprüften Quellen wie AWMF-Leitlinien und PubMed-Studien basiert, nicht auf
              Meinungen, so gut gemeint sie auch sein mögen.
            </p>
          </div>

          <div className="mt-8 bg-surface-container-low rounded-2xl p-6 border border-outline-variant/10">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-on-surface/40 mb-4">
              Warum Aera hier bewusst anders ansetzt
            </p>
            <p className="text-sm text-on-surface-variant font-body leading-relaxed">
              Wir haben kein festes Ärzteteam, und wir sagen das offen, statt es zu
              verschweigen. Statt dessen bauen wir auf KI, die ausschließlich auf geprüften
              Quellen basiert.{" "}
              <Link href="/experten" className="text-primary font-semibold hover:underline">
                Mehr zu diesem Ansatz und seinen Grenzen
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Section 2: GLP-1 */}
        <section className="mb-16" id="glp1" aria-labelledby="glp1-heading">
          <h2 id="glp1-heading" className="text-2xl font-headline font-bold mb-6">
            GLP-1: Die Abnehmspritze wird zur Systemfrage
          </h2>

          <div className="prose prose-sm max-w-none text-on-surface-variant font-body leading-relaxed space-y-4">
            <p>
              GLP-1-Wirkstoffe wie Semaglutid haben ihren Ruf als reine Abnehmmittel
              inzwischen abgelegt. Eine vielbeachtete Harvard-Auswertung findet einen
              überraschenden Zusammenhang: Die Einnahme von GLP-1-Medikamenten ist mit einem
              stärkeren Anstieg der Frauenerwerbsquote verbunden als das Erreichen eines
              Hochschulabschlusses. Die Erklärung der Forschenden: Die Medikamente senken
              körperliche und soziale Barrieren, die Frauen bislang im Berufsleben
              benachteiligt haben.
            </p>
            <p>
              Auch im Femtech-Bereich wird GLP-1 zunehmend als Querschnittsthema behandelt:
              nicht als reines Gewichtsthema, sondern als Hebel bei PCOS, Fertilitätsplanung
              und Wechseljahresbeschwerden. Erste Anbieter erproben niedrig dosierte
              GLP-1-Ansätze gezielt für diese Übergänge, statt sie ausschließlich zur
              Gewichtsreduktion einzusetzen.
            </p>
            <p>
              Für uns bei Aera heißt das vor allem: GLP-1 ist kein Thema, das man isoliert
              betrachten sollte. Wer mit PCOS, Kinderwunsch oder Wechseljahresbeschwerden zu
              tun hat, sollte wissen, wo diese Wirkstoffe helfen können und wo die
              Studienlage noch dünn ist.
            </p>
          </div>

          <div className="mt-6">
            <Link
              href="/themen/glp1-pcos-wechseljahre"
              className="inline-flex items-center gap-2 text-primary text-sm font-bold hover:gap-3 transition-all"
            >
              <span className="material-symbols-outlined text-base">arrow_forward</span>
              Vollständiger Artikel: GLP-1, PCOS & Wechseljahre
            </Link>
          </div>
        </section>

        {/* Section 3: Energie & Erschöpfung */}
        <section className="mb-16" id="energie" aria-labelledby="energie-heading">
          <h2 id="energie-heading" className="text-2xl font-headline font-bold mb-6">
            Nicht Gewicht, nicht Hormone: Erschöpfung ist das neue Top-Anliegen
          </h2>

          <div className="prose prose-sm max-w-none text-on-surface-variant font-body leading-relaxed space-y-4">
            <p>
              Eine aktuelle Befragung zu Gesundheitsprioritäten liefert ein Ergebnis, das viele
              überraschen dürfte: 29 % der Frauen nennen Energie- und
              Erschöpfungsmanagement als ihr wichtigstes Gesundheitsanliegen, noch vor
              Gewichtsmanagement, Darmgesundheit und Hormonbalance.
            </p>
            <p>
              Das passt zu einem Muster, das wir auch in den Zone-of-Chaos-Debatten der
              vergangenen Monate gesehen haben: Erschöpfung wird selten isoliert behandelt,
              obwohl sie eines der häufigsten und am schwersten einzuordnenden Symptome ist,
              sowohl in der Perimenopause als auch bei Schilddrüsenerkrankungen oder
              hormonellen Dysbalancen. Wer „einfach nur müde" ist, bekommt in der
              Regelversorgung oft keine gezielte Abklärung, obwohl dahinter behandelbare
              Ursachen stecken können.
            </p>
          </div>

          <div className="mt-8 bg-surface-container-low rounded-2xl p-6 border border-outline-variant/10">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-on-surface/40 mb-4">
              Erschöpfung ernst nehmen
            </p>
            <p className="text-sm text-on-surface-variant font-body leading-relaxed">
              Anhaltende Müdigkeit ist kein Charakterzug, sondern ein Symptom, das sich oft
              auf konkrete hormonelle oder Schilddrüsen-bezogene Ursachen zurückführen
              lässt.{" "}
              <Link href="/check" className="text-primary font-semibold hover:underline">
                Starte den Symptom-Check
              </Link>
              , um herauszufinden, welche Signale dein Körper dir sendet.
            </p>
          </div>
        </section>

        {/* Section 4: Femtech */}
        <section className="mb-16" id="femtech" aria-labelledby="femtech-heading">
          <h2 id="femtech-heading" className="text-2xl font-headline font-bold mb-6">
            Femtech 2026: Vom Tracking zur Vorhersage
          </h2>

          <div className="prose prose-sm max-w-none text-on-surface-variant font-body leading-relaxed space-y-4">
            <p>
              Branchenanalysen zeichnen für 2026 ein klares Bild: Femtech verabschiedet sich
              vom reinen Symptom-Tracking und bewegt sich Richtung proaktiver,
              KI-gestützter Vorhersage. Statt nur zu dokumentieren, was bereits passiert ist,
              sollen Anwendungen Muster erkennen, bevor Beschwerden auftreten, und zwar bei
              Schwangerschaft, Wechseljahren und Autoimmunerkrankungen gleichermaßen.
            </p>
            <p>
              Menopause- und Hormongesundheit bleiben dabei der am schnellsten wachsende
              Bereich innerhalb von Femtech, wie bereits unsere Juli-Ausgabe zeigte. Neu ist
              die Verschiebung der Erwartungshaltung: Nutzerinnen wollen nicht mehr nur
              Daten sehen, sondern verständliche Einordnung: was diese Daten bedeuten und
              was als Nächstes zu tun ist.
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
              Vier Entwicklungen, ein gemeinsamer Nenner: Frauen suchen sich ihre
              Gesundheitsinformationen zunehmend dort, wo sie tatsächlich verstanden werden:
              in Communities, nicht in Sprechzimmern, in denen ihnen im Schnitt zu wenig Zeit
              und Gehör gegeben wird. Das ist keine Randnotiz, sondern ein strukturelles
              Symptom einer Forschungs- und Versorgungslücke, die Jahrzehnte alt ist.
            </p>
            <p>
              Die gute Nachricht: Kapital, Forschung und Technologie beginnen, dieser Lücke
              gezielt zu begegnen, von GLP-1-Anwendungen jenseits des Gewichts bis zu
              vorausschauender Femtech. Die Herausforderung bleibt, all das so aufzubereiten,
              dass es bei Frauen ankommt, bevor sie überhaupt erst bei Reddit nach Antworten
              suchen müssen. Genau daran arbeiten wir bei Aera.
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
                href: "/themen/glp1-pcos-wechseljahre",
                label: "GLP-1, PCOS & Wechseljahre",
                desc: "Die neuen Abnehmmittel und ihr Einfluss auf Frauengesundheit",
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
