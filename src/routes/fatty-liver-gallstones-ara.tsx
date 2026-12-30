import { createFileRoute } from "@tanstack/react-router";
import { ConditionDetailPage } from "@/components/site/ConditionDetailPage";
import { CONDITION_SEO, conditionSpokesByLang } from "@/lib/condition-spokes-i18n";
import drPragyaHd from "@/assets/dr-pragya-hd.jpeg";
import ultrasound from "@/assets/ultrasound.jpeg";

const SLUG = "fatty-liver-gallstones-ara" as const;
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
      reviewedBy: [
        { "@type": "Physician", "@id": "https://www.dhreeticlinics.com/#dr-ganesh-pandey", name: "Dr. Ganesh Pandey" },
        { "@type": "Physician", "@id": "https://www.dhreeticlinics.com/#dr-pragya-rajesh", name: "Dr. Pragya Rajesh" },
      ],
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

export const Route = createFileRoute("/fatty-liver-gallstones-ara")({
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
      doctorImage={drPragyaHd}
      heroImage={ultrasound}
      heroAlt="Ultrasound (USG) room for abdominal liver and gallbladder evaluation at Dhreeti Clinic, Arrah"
    />
  ),
});
