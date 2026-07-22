import type { Metadata } from "next";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";
import { ogUrl } from "@/lib/og";
import { KontaktForm } from "@/components/kontakt/KontaktForm";

const BASE_URL = "https://www.aerahealth.de";

export const metadata: Metadata = {
  title: { absolute: "Kontakt – Aera Health" },
  description:
    "Fragen, Feedback oder eine Kooperationsanfrage an Aera Health? Schreib uns – wir antworten innerhalb von 2 Werktagen.",
  alternates: { canonical: "/kontakt" },
  openGraph: {
    title: "Kontakt – Aera Health",
    description: "Fragen, Feedback oder eine Kooperationsanfrage an Aera Health? Schreib uns.",
    url: `${BASE_URL}/kontakt`,
    images: [{ url: ogUrl("Kontakt – Aera Health", "Fragen, Feedback oder eine Kooperationsanfrage? Schreib uns."), width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kontakt – Aera Health",
    description: "Fragen, Feedback oder eine Kooperationsanfrage an Aera Health? Schreib uns.",
    images: [ogUrl("Kontakt – Aera Health", "Fragen, Feedback oder eine Kooperationsanfrage? Schreib uns.")],
  },
};

const breadcrumbs = [
  { name: "Startseite", url: BASE_URL },
  { name: "Kontakt", url: `${BASE_URL}/kontakt` },
];

export default function KontaktPage() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(breadcrumbs))}
      />
      <KontaktForm />
    </div>
  );
}
