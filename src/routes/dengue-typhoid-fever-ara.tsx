import { createFileRoute } from "@tanstack/react-router";
import { ConditionDetailPage } from "@/components/site/ConditionDetailPage";
import { CONDITION_SEO, conditionSpokesByLang } from "@/lib/condition-spokes-i18n";
import drGaneshSide from "@/assets/dr-ganesh-side.jpeg";
import vaccine from "@/assets/vaccine.jpeg";

const SLUG = "dengue-typhoid-fever-ara" as const;
const URL = `https://www.dhreeticlinics.com/${SLUG}`;
const SEO = CONDITION_SEO[SLUG];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalWebPage",
      name: SEO.title,
      url: URL,
      description: SEO.description,
      inLanguage: "en-IN",
      dateModified: "2026-12-30",
      reviewedBy: [{ "@type": "Physician", "@id": "https://www.dhreeticlinics.com/#dr-ganesh-pandey", name: "Dr. Ganesh Pandey" }],
      about: { "@type": "MedicalCondition", name: SEO.schemaName },
      publisher: { "@type": "MedicalClinic", "@id": "https://www.dhreeticlinics.com/#clinic", name: "Dhreeti Clinic" },
    },
    {
      "@type": "FAQPage",
      mainEntity: conditionSpokesByLang.en[SLUG].faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export const Route = createFileRoute("/dengue-typhoid-fever-ara")({
  head: () => ({
    links: [{ rel: "canonical", href: URL }],
    meta: [
      { property: "og:url", content: URL },
      { title: SEO.title },
      { name: "description", content: SEO.description },
      { property: "og:title", content: SEO.title },
      { property: "og:description", content: SEO.description },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: () => (
    <ConditionDetailPage
      slug={SLUG}
      doctorImage={drGaneshSide}
      heroImage={vaccine}
      heroAlt="Fever blood testing and platelet screening at Dhreeti Clinic, Maulabag, Arrah"
    />
  ),
});
