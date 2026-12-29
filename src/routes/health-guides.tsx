import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronDown, Info, Siren } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { useLang } from "@/lib/lang-context";
import { healthGuidesByLang } from "@/lib/health-guides-i18n";

const URL = "https://www.dhreeticlinics.com/health-guides";
const TITLE = "Seasonal & Preventive Health Guides | Dhreeti Clinic Arrah";
const DESCRIPTION =
  "Medically reviewed guides from Dhreeti Clinic, Arrah: dengue & malaria prevention, pregnancy ANC test timeline, diabetes/BP fasting precautions, and government TB programme DBT support.";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalWebPage",
      name: TITLE,
      url: URL,
      description: DESCRIPTION,
      inLanguage: "en-IN",
      dateModified: "2026-12-29",
      reviewedBy: [
        { "@type": "Physician", "@id": "https://www.dhreeticlinics.com/#dr-ganesh-pandey", name: "Dr. Ganesh Pandey" },
        { "@type": "Physician", "@id": "https://www.dhreeticlinics.com/#dr-pragya-rajesh", name: "Dr. Pragya Rajesh" },
      ],
      publisher: { "@type": "MedicalClinic", "@id": "https://www.dhreeticlinics.com/#clinic", name: "Dhreeti Clinic" },
    },
    {
      "@type": "FAQPage",
      mainEntity: healthGuidesByLang.en.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export const Route = createFileRoute("/health-guides")({
  head: () => ({
    links: [{ rel: "canonical", href: URL }],
    meta: [
      { property: "og:url", content: URL },
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: () => (
    <SiteLayout>
      <HealthGuidesPage />
    </SiteLayout>
  ),
});

function HealthGuidesPage() {
  const { lang } = useLang();
  const data = healthGuidesByLang[lang];

  return (
    <>
      <PageHero title={data.heroTitle} subtitle={data.heroSubtitle} />

      <section className="py-10 sm:py-14">
        <div className="container mx-auto max-w-4xl space-y-6 px-4">
          <div className="space-y-2 rounded-xl bg-muted p-4 text-xs leading-relaxed text-muted-foreground">
            <p className="flex gap-2.5">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                {data.disclaimerNote}{" "}
                <Link to="/medical-disclaimer" className="font-semibold text-primary underline underline-offset-4">
                  {data.disclaimerLink}
                </Link>
              </span>
            </p>
            <p className="border-t border-border pt-2 ps-6 font-medium text-foreground">{data.reviewedBy}</p>
          </div>

          {data.guides.map((g) => (
            <article
              key={g.id}
              id={g.id}
              className="card-3d scroll-mt-24 space-y-4 rounded-2xl border border-border bg-card p-6 shadow-card sm:p-7"
            >
              <h2 className="text-xl font-bold text-foreground sm:text-2xl">{g.title}</h2>
              <p className="leading-relaxed text-muted-foreground">{g.summary}</p>
              <div>
                <h3 className="mb-2 text-sm font-bold text-foreground">{g.pointsHeading}</h3>
                <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
                  {g.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-destructive/40 bg-destructive/5 p-4 text-sm">
                <div className="mb-1 flex items-center gap-2 font-bold text-destructive">
                  <Siren className="h-4 w-4" /> {g.warningHeading}
                </div>
                <p className="leading-relaxed text-foreground">{g.warning}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="reveal bg-gradient-soft py-12">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="mb-6 text-2xl font-bold text-foreground sm:text-3xl">{data.faqHeading}</h2>
          <div className="space-y-3">
            {data.faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-border bg-card shadow-card open:border-primary">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180" />
                </summary>
                <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/disease-and-conditions" className="text-sm font-semibold text-primary hover:underline">
              {data.conditionsBack}
            </Link>
          </div>
        </div>
      </section>

      <div className="pt-8">
        <CtaBand />
      </div>
    </>
  );
}
