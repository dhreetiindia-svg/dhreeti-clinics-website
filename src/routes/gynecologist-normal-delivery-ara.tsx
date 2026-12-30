import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage } from "@/components/site/ServiceDetailPage";
import { SERVICE_SEO, servicePagesByLang } from "@/lib/service-pages-i18n";
import baby from "@/assets/baby.jpeg";
import drPragyaHd from "@/assets/dr-pragya-hd.jpeg";

const SLUG = "gynecologist-normal-delivery-ara" as const;
const URL = `https://www.dhreeticlinics.com/${SLUG}`;
const SEO = SERVICE_SEO[SLUG];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalWebPage",
      name: SEO.title,
      url: URL,
      description: SEO.description,
      inLanguage: "en-IN",
      dateModified: "2026-12-29",
      reviewedBy: [
        { "@type": "Physician", "@id": "https://www.dhreeticlinics.com/#dr-pragya-rajesh", name: "Dr. Pragya Rajesh" },
      ],
      about: { "@type": SEO.schemaType, name: SEO.procedureName },
      publisher: { "@type": "MedicalClinic", "@id": "https://www.dhreeticlinics.com/#clinic", name: "Dhreeti Clinic" },
    },
    {
      "@type": "FAQPage",
      mainEntity: servicePagesByLang.en[SLUG].faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export const Route = createFileRoute("/gynecologist-normal-delivery-ara")({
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
    <ServiceDetailPage
      slug={SLUG}
      image={baby}
      imageAlt="Obstetrics, gynecology and normal delivery care at Dhreeti Clinic, Maulabag, Arrah"
      imagePosition="object-[50%_58%]"
      doctorImage={drPragyaHd}
    />
  ),
});
