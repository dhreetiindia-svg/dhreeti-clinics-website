import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown, MessageCircle, Search } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { useLang } from "@/lib/lang-context";
import { CLINIC, faqSchemaItems, pageText } from "@/lib/page-i18n";

// Structured data (English) so search engines and AI answers can read the FAQ.
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqSchemaItems.map((i) => ({
    "@type": "Question",
    name: i.q,
    acceptedAnswer: { "@type": "Answer", text: i.a },
  })),
};

export const Route = createFileRoute("/faq")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://www.dhreeticlinics.com/faq" }],
    meta: [
      { property: "og:url", content: "https://www.dhreeticlinics.com/faq" },
      { title: "FAQ – OPD Timings, Appointments, Services | Dhreeti Clinic Arrah" },
      {
        name: "description",
        content:
          "Answers about Dhreeti Clinic, Maulabag, Arrah: OPD timings, booking an appointment, doctors, ultrasound, pathology, ECG, pharmacy and the TB programme.",
      },
      { property: "og:title", content: "FAQ — Dhreeti Clinic, Ara, Bihar" },
      {
        property: "og:description",
        content: "OPD timings, appointments, doctors, tests and pharmacy: quick answers from Dhreeti Clinic.",
      },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(faqJsonLd) }],
  }),
  component: () => (
    <SiteLayout>
      <FaqPage />
    </SiteLayout>
  ),
});

function FaqPage() {
  const { lang } = useLang();
  const p = pageText[lang];
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const groups = p.faq.groups
    .map((g) => ({
      title: g.title,
      items: q ? g.items.filter((i) => (i.q + " " + i.a).toLowerCase().includes(q)) : g.items,
    }))
    .filter((g) => g.items.length > 0);

  return (
    <>
      <PageHero title={p.faq.title} subtitle={p.faq.subtitle} />

      <section className="py-10 sm:py-14">
        <div className="container mx-auto max-w-3xl px-4">
          <div className="relative mb-6">
            <Search className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={p.faq.searchPh}
              aria-label={p.faq.searchPh}
              className="h-12 w-full rounded-xl border border-input bg-card ps-12 pe-4 text-base shadow-card outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>

          {groups.length === 0 && (
            <p className="rounded-2xl border border-border bg-card p-5 text-muted-foreground">{p.faq.empty}</p>
          )}

          <div className="space-y-10">
            {groups.map((g) => (
              <section key={g.title} aria-labelledby={`faq-${g.title}`}>
                <h2 id={`faq-${g.title}`} className="mb-4 text-xl font-bold text-foreground sm:text-2xl">
                  {g.title}
                </h2>
                <div className="space-y-3">
                  {g.items.map((item) => (
                    <details
                      key={item.q}
                      className="group rounded-2xl border border-border bg-card shadow-card open:border-primary"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-base font-semibold [&::-webkit-details-marker]:hidden">
                        {item.q}
                        <ChevronDown className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180" />
                      </summary>
                      <p className="px-5 pb-5 leading-relaxed text-muted-foreground">{item.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start gap-4 rounded-2xl bg-gradient-hero p-6 text-white shadow-soft sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold">{p.faq.moreTitle}</h2>
              <p className="mt-1 text-white/90">{p.faq.moreText}</p>
            </div>
            <a
              href={`https://wa.me/${CLINIC.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-primary"
            >
              <MessageCircle className="h-5 w-5" /> {p.cta.whatsapp}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
