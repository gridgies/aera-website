import type { Metadata } from "next";
import Link from "@/components/PrefetchOnHoverLink";
import { breadcrumbSchema, faqSchema, medicalWebPageSchema, jsonLd } from "@/lib/schema";
import { ogUrl } from "@/lib/og";

const BASE_URL = "https://www.aerahealth.de";
const PAGE_URL = `${BASE_URL}/themen/endometriose`;

export const metadata: Metadata = {
  title: { absolute: "Endometriose: Warum die Diagnose so lange dauert" },
  description:
    "Endometriose Symptome erkennen: starke Regelschmerzen, Schmerzen beim Sex und unerfüllter Kinderwunsch. Warum die Diagnose in Deutschland oft 7 bis 10 Jahre dauert und was jetzt hilft.",
  alternates: { canonical: "/themen/endometriose" },
  openGraph: {
    title: "Endometriose erkennen: Symptome, Diagnoseweg und Behandlung",
    description:
      "Rund 10 % aller Frauen im reproduktiven Alter sind betroffen. Die Symptome, der Weg zur Diagnose und die Behandlungsoptionen im Überblick.",
    url: PAGE_URL,
    images: [{ url: ogUrl("Endometriose erkennen", "Symptome, Diagnoseweg und Behandlungsoptionen im Überblick."), width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Endometriose erkennen: Symptome, Diagnoseweg und Behandlung",
    description: "Rund 10 % aller Frauen im reproduktiven Alter sind betroffen. Die Symptome, der Weg zur Diagnose und die Behandlungsoptionen im Überblick.",
    images: [ogUrl("Endometriose erkennen", "Symptome, Diagnoseweg und Behandlungsoptionen im Überblick.")],
  },
};

const faqs = [
  {
    question: "Sind starke Regelschmerzen immer ein Zeichen für Endometriose?",
    answer:
      "Nicht immer, aber sie sollten nie einfach hingenommen werden. Leichte bis moderate Krämpfe zu Beginn der Periode sind normal. Schmerzen, die den Alltag einschränken, trotz Schmerzmitteln kaum nachlassen oder über die Blutungstage hinaus anhalten, sind es nicht. Nur eine ärztliche Abklärung kann Endometriose bestätigen oder ausschließen.",
  },
  {
    question: "Kann man Endometriose im Ultraschall erkennen?",
    answer:
      "Teilweise. Ein erfahrener Untersucher kann größere Endometriome (Zysten an den Eierstöcken) und tief infiltrierende Herde im transvaginalen Ultraschall oft erkennen. Kleinere, oberflächliche Herde am Bauchfell bleiben im Ultraschall meist unsichtbar. Deshalb schließt ein unauffälliger Ultraschall Endometriose nicht aus.",
  },
  {
    question: "Muss Endometriose immer operiert werden?",
    answer:
      "Nein. Bei milden Beschwerden reicht oft eine hormonelle Therapie zur Symptomkontrolle. Eine Bauchspiegelung (Laparoskopie) kommt infrage, wenn die Diagnose gesichert werden muss, die Schmerzen trotz Hormontherapie bestehen bleiben oder ein unerfüllter Kinderwunsch abgeklärt wird. Die Entscheidung hängt von Beschwerden, Kinderwunsch und Herdlage ab.",
  },
  {
    question: "Verschwindet Endometriose nach den Wechseljahren von selbst?",
    answer:
      "Da Endometrioseherde östrogenabhängig wachsen, bessern sich die Beschwerden bei den meisten Frauen nach der Menopause deutlich, wenn der Östrogenspiegel dauerhaft sinkt. Bei einer Hormonersatztherapie in den Wechseljahren kann Endometriose in seltenen Fällen jedoch weiter aktiv bleiben, das sollte vorher mit der Gynäkologin besprochen werden.",
  },
  {
    question: "Wirkt sich Endometriose auf die Fruchtbarkeit aus?",
    answer:
      "Bei einem erheblichen Teil der betroffenen Frauen erschwert Endometriose eine Schwangerschaft, unter anderem durch Verwachsungen, veränderte Eileiterfunktion oder eine gestörte Eizellqualität. Das bedeutet nicht, dass eine Schwangerschaft unmöglich ist: Viele Frauen mit Endometriose werden auf natürlichem Weg oder mit reproduktionsmedizinischer Unterstützung schwanger.",
  },
];

export default function EndometriosePage() {
  const today = new Date().toISOString().split("T")[0];
  const breadcrumbs = [
    { name: "Startseite", url: BASE_URL },
    { name: "Themen", url: `${BASE_URL}/themen` },
    { name: "Endometriose", url: PAGE_URL },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(breadcrumbs))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(medicalWebPageSchema({
        name: "Endometriose: Warum die Diagnose so lange dauert",
        description: "Endometriose-Symptome erkennen, den Diagnoseweg verstehen und wirksame Behandlungsoptionen im Überblick.",
        url: PAGE_URL,
        dateModified: today,
      }))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqSchema(faqs))} />

      <article className="max-w-4xl mx-auto px-6 pt-40 pb-32">
        {/* Breadcrumb */}
        <nav className="text-xs text-on-surface-variant mb-12 flex gap-2 flex-wrap" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-primary transition-colors">Startseite</Link>
          <span>/</span>
          <Link href="/themen" className="hover:text-primary transition-colors">Themen</Link>
          <span>/</span>
          <span className="text-on-surface">Endometriose</span>
        </nav>

        {/* Disclaimer */}
        <aside className="bg-surface-container-low rounded-xl p-4 mb-10 border border-outline-variant/10 text-xs text-on-surface-variant font-body flex gap-3 items-start">
          <span className="material-symbols-outlined text-base font-extralight flex-shrink-0 mt-0.5">info</span>
          <span>
            Dieser Artikel dient nur zu Informationszwecken und ersetzt keine ärztliche Beratung.
            Medizinisch geprüft von der Aera Health Redaktion. Letzte Aktualisierung: {today}.
          </span>
        </aside>

        {/* Header */}
        <header className="mb-16">
          <span className="inline-block py-1 px-4 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-bold tracking-[0.2em] uppercase mb-6">
            Themen · Endometriose
          </span>
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-on-surface leading-tight mb-6">
            Endometriose: Warum die Diagnose so lange dauert
          </h1>
          <p className="text-xl text-on-surface-variant font-body leading-relaxed italic">
            In Deutschland vergehen im Schnitt 7 bis 10 Jahre, bis Endometriose erkannt wird, meist weil
            starke Regelschmerzen als „normal" abgetan werden. So erkennst du die Symptome und den Weg zur Diagnose.
          </p>
        </header>

        {/* Quick summary */}
        <div className="bg-primary-container rounded-2xl p-8 mb-16 speakable">
          <h2 className="text-lg font-bold text-on-primary-container mb-4">Auf einen Blick</h2>
          <ul className="space-y-2 text-on-primary-container/80 text-sm font-body">
            <li className="flex gap-2"><span className="material-symbols-outlined text-sm font-extralight flex-shrink-0">check_circle</span>Rund 10 % aller Frauen im reproduktiven Alter sind betroffen, oft unerkannt</li>
            <li className="flex gap-2"><span className="material-symbols-outlined text-sm font-extralight flex-shrink-0">check_circle</span>Hauptsymptom sind Regelschmerzen, die über normale Krämpfe deutlich hinausgehen</li>
            <li className="flex gap-2"><span className="material-symbols-outlined text-sm font-extralight flex-shrink-0">check_circle</span>Die Bauchspiegelung (Laparoskopie) ist bis heute der diagnostische Goldstandard</li>
            <li className="flex gap-2"><span className="material-symbols-outlined text-sm font-extralight flex-shrink-0">check_circle</span>Es gibt keine Heilung, aber wirksame Optionen zur Symptomkontrolle</li>
          </ul>
        </div>

        {/* Section 1: Was ist Endometriose */}
        <section className="mb-16" aria-labelledby="was-ist-heading">
          <h2 id="was-ist-heading" className="text-2xl font-headline font-bold mb-6">Was ist Endometriose eigentlich?</h2>
          <div className="prose prose-sm max-w-none text-on-surface-variant font-body leading-relaxed space-y-4">
            <p>Bei Endometriose wächst Gewebe, das der Gebärmutterschleimhaut ähnelt, außerhalb der Gebärmutter, am häufigsten an den Eierstöcken, den Eileitern und dem Bauchfell im kleinen Becken, seltener auch an Darm, Blase oder in noch selteneren Fällen an weiter entfernten Organen. Wie die echte Gebärmutterschleimhaut reagiert dieses Gewebe auf den Menstruationszyklus: Es baut sich unter Hormoneinfluss auf und blutet monatlich ein, kann das Blut aber nicht wie bei der normalen Periode abfließen lassen. Die Folge sind chronische Entzündungsreaktionen, Vernarbungen und Verwachsungen im Bauchraum.</p>
            <p>Die genaue Ursache ist bis heute nicht vollständig geklärt. Die am besten belegte Theorie geht von einer retrograden Menstruation aus: Menstruationsblut fließt teilweise über die Eileiter zurück in den Bauchraum, statt die Gebärmutter über die Scheide zu verlassen. Da dieses Phänomen bei den meisten Frauen vorkommt, aber nur ein Teil davon Endometriose entwickelt, spielen zusätzlich genetische und immunologische Faktoren eine Rolle, die bislang nur teilweise verstanden sind.</p>
          </div>
        </section>

        {/* Section 2: Symptome */}
        <section className="mb-16" aria-labelledby="symptome-heading">
          <h2 id="symptome-heading" className="text-2xl font-headline font-bold mb-6">Die Symptome, die zu oft als „normal" abgetan werden</h2>
          <div className="prose prose-sm max-w-none text-on-surface-variant font-body leading-relaxed space-y-4">
            <p>Das Leitsymptom sind Regelschmerzen, die deutlich über gewöhnliche Menstruationskrämpfe hinausgehen: Schmerzen, die den Schulalltag, die Arbeit oder soziale Termine unmöglich machen, die auf herkömmliche Schmerzmittel kaum ansprechen oder die schon Tage vor der Periode beginnen. Genauso häufig, aber seltener mit der Periode in Verbindung gebracht, sind chronische Unterbauchschmerzen auch außerhalb der Blutungstage.</p>
          </div>
          <div className="mt-8 bg-surface-container-low rounded-2xl p-6 border border-outline-variant/10">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-on-surface/40 mb-4">Weitere typische Symptome</p>
            <ul className="space-y-3">
              {[
                "Schmerzen beim oder nach dem Geschlechtsverkehr (Dyspareunie)",
                "Schmerzen beim Wasserlassen oder Stuhlgang, insbesondere während der Periode",
                "Sehr starke oder ungewöhnlich lange Menstruationsblutungen",
                "Chronische Erschöpfung, die über normale Regelmüdigkeit hinausgeht",
                "Unerfüllter Kinderwunsch trotz regelmäßigem Zyklus",
                "Rückenschmerzen im unteren Rücken, die mit dem Zyklus schwanken",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-sm text-on-surface-variant font-body">
                  <span className="material-symbols-outlined text-primary text-sm font-extralight flex-shrink-0 mt-0.5">priority_high</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section 3: Warum dauert die Diagnose so lange */}
        <section className="mb-16" aria-labelledby="diagnoseverzoegerung-heading">
          <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-2xl p-6 mb-8">
            <div className="flex gap-3 items-start">
              <span className="material-symbols-outlined text-amber-600 dark:text-amber-400 flex-shrink-0">campaign</span>
              <div>
                <p className="font-bold text-amber-900 dark:text-amber-200 text-sm mb-1">7 bis 10 Jahre bis zur Diagnose</p>
                <p className="text-amber-800 dark:text-amber-300 text-sm font-body leading-relaxed">
                  So lange dauert es in Deutschland im Durchschnitt, bis Endometriose erkannt wird, meist mit
                  mehreren Arztbesuchen und Fehldiagnosen auf dem Weg dorthin.
                </p>
              </div>
            </div>
          </div>
          <h2 id="diagnoseverzoegerung-heading" className="text-2xl font-headline font-bold mb-6">
            Warum die Diagnose so oft so lange dauert
          </h2>
          <div className="prose prose-sm max-w-none text-on-surface-variant font-body leading-relaxed space-y-4">
            <p>Zwei Faktoren verstärken sich gegenseitig. Erstens: starke Regelschmerzen werden kulturell und medizinisch häufig normalisiert, sowohl von Betroffenen selbst, die gelernt haben, Schmerzen als Teil des Frauseins hinzunehmen, als auch im Gespräch mit Ärzt:innen, die Beschwerden vorschnell auf „das ist eben die Periode" zurückführen. Zweitens: Endometriose lässt sich bildgebend nicht zuverlässig ausschließen. Ein unauffälliger Ultraschall bedeutet nicht, dass keine Endometriose vorliegt, kleinere Herde am Bauchfell bleiben darin oft unsichtbar.</p>
            <p>Das führt dazu, dass viele Frauen erst nach mehreren Ärztewechseln, oft erst bei Kinderwunschabklärung, eine Diagnose erhalten. Genau deshalb lohnt es sich, Schmerzen konkret zu dokumentieren und aktiv nach Endometriose als möglicher Ursache zu fragen, statt sich mit „das ist eben so" abspeisen zu lassen.</p>
          </div>
        </section>

        {/* Section 4: Diagnoseweg */}
        <section className="mb-16" aria-labelledby="diagnose-heading">
          <h2 id="diagnose-heading" className="text-2xl font-headline font-bold mb-6">Der Weg zur Diagnose</h2>
          <div className="overflow-x-auto rounded-2xl border border-outline-variant/10">
            <table className="w-full text-sm font-body">
              <thead className="bg-surface-container">
                <tr>
                  {["Schritt", "Was passiert", "Aussagekraft"].map((h) => (
                    <th key={h} className="text-left p-4 font-semibold text-on-surface">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Anamnese", "Ausführliches Gespräch über Schmerzstärke, Zyklus, Kinderwunsch", "Wichtigster erster Schritt, oft unterschätzt"],
                  ["Tastuntersuchung", "Gynäkologische Untersuchung auf schmerzhafte Verhärtungen", "Kann Hinweise geben, ersetzt keine Bildgebung"],
                  ["Transvaginaler Ultraschall", "Sucht nach Zysten (Endometriomen) und tieferen Herden", "Erkennt größere Herde gut, kleine oft nicht"],
                  ["MRT", "Bei Verdacht auf tief infiltrierende Endometriose", "Ergänzt den Ultraschall, ersetzt ihn nicht"],
                  ["Laparoskopie", "Minimal-invasive Bauchspiegelung mit Gewebeentnahme", "Diagnostischer Goldstandard, oft direkt mit Behandlung kombiniert"],
                ].map(([schritt, was, aussage]) => (
                  <tr key={schritt} className="border-t border-outline-variant/10">
                    <td className="p-4 text-on-surface font-medium">{schritt}</td>
                    <td className="p-4 text-on-surface-variant">{was}</td>
                    <td className="p-4 text-on-surface-variant">{aussage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 5: Behandlung */}
        <section className="mb-16" aria-labelledby="behandlung-heading">
          <h2 id="behandlung-heading" className="text-2xl font-headline font-bold mb-6">Behandlungsoptionen: Keine Heilung, aber gute Symptomkontrolle</h2>
          <div className="prose prose-sm max-w-none text-on-surface-variant font-body leading-relaxed space-y-4">
            <p>Endometriose ist bislang nicht heilbar, aber in den meisten Fällen gut zu kontrollieren. Welche Option sinnvoll ist, hängt von Schmerzstärke, Herdlage und bestehendem Kinderwunsch ab.</p>
            <p><strong>Hormonelle Therapie</strong> unterdrückt den Zyklus und damit das monatliche Wachstum der Herde: Die Pille im Langzyklus, Gestagen-Präparate oder GnRH-Analoga sind gängige Optionen. Sie lindern Schmerzen bei vielen Frauen deutlich, sind aber ungeeignet bei aktivem Kinderwunsch. <strong>Operative Entfernung</strong> der Herde per Laparoskopie kann Schmerzen reduzieren und die Fruchtbarkeit verbessern, Endometriose kann jedoch nach einer Operation erneut auftreten. <strong>Schmerzmanagement</strong> mit Physiotherapie, Beckenbodentherapie und gezielten Schmerzmitteln ergänzt beide Ansätze. Bei Kinderwunsch berät eine reproduktionsmedizinische Praxis über die individuell beste Strategie, von abwartendem Vorgehen bis zur künstlichen Befruchtung.</p>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-16" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="text-2xl font-headline font-bold mb-8">Häufige Fragen zu Endometriose</h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.question} className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/10">
                <h3 className="font-bold text-on-surface mb-2">{faq.question}</h3>
                <p className="text-sm text-on-surface-variant font-body leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related */}
        <section className="mb-16" aria-labelledby="verwandt-heading">
          <h2 id="verwandt-heading" className="text-xl font-headline font-bold mb-6">Verwandte Themen</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { href: "/themen/darm-und-hormone", label: "Darm und Hormone", desc: "Warum Verdauungsbeschwerden oft hormonelle Ursachen haben" },
              { href: "/fragen", label: "Fragen & Antworten", desc: "Weitere Themen rund um Zyklus und hormonelle Gesundheit" },
              { href: "/quellen-und-methodik", label: "Quellen & Methodik", desc: "Wie wir Inhalte recherchieren, prüfen und aktuell halten" },
              { href: "/check", label: "Symptom-Check starten", desc: "Finde heraus, welche Hormonsignale dein Körper dir sendet" },
            ].map(({ href, label, desc }) => (
              <Link key={href} href={href} className="block bg-surface-container rounded-xl p-5 border border-outline-variant/10 hover:border-primary/30 transition-colors">
                <p className="font-semibold text-on-surface text-sm mb-1">{label}</p>
                <p className="text-xs text-on-surface-variant">{desc}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary rounded-3xl p-10 text-center">
          <h2 className="text-3xl font-headline font-bold text-on-primary mb-4">Nimm deine Symptome ernst</h2>
          <p className="text-on-primary/80 mb-8 max-w-lg mx-auto font-body">
            Starte den Symptom-Check und erhalte eine erste Einordnung, welche Anzeichen auf hormonelle
            oder gynäkologische Ursachen hindeuten könnten, als Vorbereitung auf das Gespräch mit deiner Ärztin.
          </p>
          <Link href="/check" className="inline-flex items-center gap-2 bg-on-primary text-primary px-8 py-3 rounded-xl font-bold hover:bg-primary-container transition-colors">
            Symptom-Check starten
            <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </section>
      </article>
    </>
  );
}
