import type { Metadata } from "next";
import Link from "@/components/PrefetchOnHoverLink";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";
import { ogUrl } from "@/lib/og";

const BASE_URL = "https://www.aerahealth.de";

export const metadata: Metadata = {
  title: { absolute: "Unsere Expertise – Warum Aera auf KI statt ein Ärzteteam setzt" },
  description:
    "Aera Health hat kein festes Ärzteteam. Erfahre, warum wir auf KI-gestützte, quellenbasierte Begleitung setzen, und wo die Grenzen davon liegen.",
  alternates: { canonical: "/experten" },
  openGraph: {
    title: "Unsere Expertise – Aera Health",
    description:
      "Warum Aera auf KI-gestützte, quellenbasierte Begleitung statt ein festes Ärzteteam setzt.",
    url: `${BASE_URL}/experten`,
    images: [{ url: ogUrl("Unsere Expertise – Aera Health", "Warum Aera auf KI-gestützte, quellenbasierte Begleitung statt ein festes Ärzteteam setzt."), width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Unsere Expertise – Aera Health",
    description: "Warum Aera auf KI-gestützte, quellenbasierte Begleitung statt ein festes Ärzteteam setzt.",
    images: [ogUrl("Unsere Expertise – Aera Health", "Warum Aera auf KI-gestützte, quellenbasierte Begleitung statt ein festes Ärzteteam setzt.")],
  },
};

const breadcrumbs = [
  { name: "Startseite", url: BASE_URL },
  { name: "Unsere Expertise", url: `${BASE_URL}/experten` },
];

const WHAT_IT_DOES = [
  {
    icon: "psychology",
    title: "Ordnet Symptome nach Evidenz ein",
    description:
      "Deine Antworten aus dem Symptom-Check werden mit klinischen Scores und Leitlinien-Kriterien abgeglichen, nicht mit Vermutungen.",
  },
  {
    icon: "menu_book",
    title: "Zitiert nachvollziehbare Quellen",
    description:
      "Jede Einordnung lässt sich auf AWMF-Leitlinien, PubMed-Studien oder Cochrane-Reviews zurückführen. Keine Blackbox-Antworten.",
  },
  {
    icon: "schedule",
    title: "Ist sofort verfügbar",
    description:
      "Keine Wartezeit auf einen Facharzttermin, um eine erste, fundierte Einordnung deiner Symptome zu bekommen.",
  },
];

const WHAT_IT_DOES_NOT = [
  { text: "Keine Diagnose. Unsere KI ordnet Symptome ein. Sie stellt keine medizinische Diagnose." },
  { text: "Kein Rezept, keine Therapieempfehlung. Für Behandlung braucht es immer eine Ärztin oder einen Arzt." },
  { text: "Kein Ersatz für Notfallversorgung. Bei akuten oder schweren Beschwerden: direkt ärztliche Hilfe suchen." },
  { text: "Kein festes Ärzteteam. Aera beschäftigt aktuell keine Ärzt:innen. Wir sagen das lieber offen, statt es zu verschweigen." },
];

export default function ExpertenPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(breadcrumbs))}
      />
      <div className="min-h-screen">
        <div className="pt-32 pb-0 px-8 max-w-4xl mx-auto">
          <nav className="text-xs text-on-surface-variant mb-12 flex gap-2" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-primary transition-colors">Startseite</Link>
            <span>/</span>
            <span className="text-on-surface">Unsere Expertise</span>
          </nav>

          <header className="mb-16">
            <span className="inline-block py-1 px-4 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-bold tracking-[0.2em] uppercase mb-6">
              Ehrlich gesagt
            </span>
            <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary mb-8 leading-[1.1]">
              Wir haben kein Ärzteteam. Das ist Absicht.
            </h1>
            <p className="text-lg text-on-surface-variant font-body leading-relaxed">
              Der Zugang zu Gynäkolog:innen und Endokrinolog:innen in Deutschland ist knapp.
              Wartezeiten von mehreren Monaten sind normal. Aera setzt deshalb nicht auf ein
              kleines Team angestellter Ärzt:innen, sondern auf KI, die auf geprüften
              medizinischen Quellen aufbaut und sofort verfügbar ist. Wir glauben, das ist,
              wohin sich Frauengesundheit entwickeln muss, ergänzend zur ärztlichen Versorgung,
              nicht als Ersatz dafür.
            </p>
          </header>
        </div>

        <div className="px-8 max-w-4xl mx-auto pb-24">
          {/* What it does */}
          <section className="mb-20" aria-labelledby="does-heading">
            <h2 id="does-heading" className="text-2xl font-headline font-bold text-on-surface mb-8">
              Was unsere KI-Begleitung leistet
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {WHAT_IT_DOES.map((item) => (
                <div key={item.title} className="bg-surface-container-low rounded-xl p-6">
                  <span className="material-symbols-outlined text-primary text-2xl font-extralight mb-4 block">
                    {item.icon}
                  </span>
                  <h3 className="font-bold text-on-surface mb-2">{item.title}</h3>
                  <p className="text-sm text-on-surface-variant font-body leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Companion CTA */}
          <section className="mb-20 bg-primary text-on-primary rounded-2xl p-10 md:p-12 flex flex-col md:flex-row items-start md:items-center gap-8 justify-between">
            <div>
              <h2 className="text-2xl font-headline font-bold mb-3">Aera Companion</h2>
              <p className="text-on-primary/80 max-w-md">
                Deine KI-Begleiterin für Hormongesundheit, personalisiert auf dein Symptomprofil,
                immer mit nachvollziehbaren Quellen.
              </p>
            </div>
            <Link
              href="/check"
              className="bg-surface-container-lowest text-primary px-8 py-3 rounded-xl font-bold hover:bg-primary-container transition-colors whitespace-nowrap"
            >
              Check starten
            </Link>
          </section>

          {/* What it doesn't do */}
          <section className="mb-20 bg-surface-container rounded-3xl p-10" aria-labelledby="does-not-heading">
            <h2 id="does-not-heading" className="text-xl font-headline font-bold text-on-surface mb-6">
              Was unsere KI nicht ersetzt
            </h2>
            <div className="space-y-4">
              {WHAT_IT_DOES_NOT.map((item) => (
                <div key={item.text} className="flex gap-3 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-error/60 font-extralight text-base flex-shrink-0 mt-0.5">
                    block
                  </span>
                  <span className="font-body leading-relaxed">{item.text}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Related pages */}
          <div className="flex flex-wrap gap-3 text-sm">
            <Link href="/quellen-und-methodik" className="px-4 py-2 bg-surface-container rounded-full text-on-surface-variant hover:text-primary transition-colors font-body">
              Quellen & Methodik
            </Link>
            <Link href="/wissenschaft" className="px-4 py-2 bg-surface-container rounded-full text-on-surface-variant hover:text-primary transition-colors font-body">
              Wissenschaftliche Methodik
            </Link>
            <Link href="/ueber-uns" className="px-4 py-2 bg-surface-container rounded-full text-on-surface-variant hover:text-primary transition-colors font-body">
              Über Aera Health
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
