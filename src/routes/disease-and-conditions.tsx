import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Baby, Bug, CalendarCheck, ChevronDown, Droplets, HeartPulse, Info, MessageCircle, Phone, Search, Siren, Thermometer,
} from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { CATEGORIES, CONDITIONS_FAQ } from "@/lib/conditions-data";
import { CLINIC, pageText } from "@/lib/page-i18n";
import { useLang } from "@/lib/lang-context";

const URL = "https://www.dhreeticlinics.com/disease-and-conditions";
const TITLE = "Disease and Conditions | Dhreeti Clinic";
const DESCRIPTION =
  "Guide from Dhreeti Clinic, Arrah: cold, cough, fever, ANC, PNC, normal delivery, TB, diabetes, hypertension and CKD. Symptoms, care and warning signs.";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalWebPage",
      name: TITLE,
      url: URL,
      description: DESCRIPTION,
      inLanguage: "en-IN",
      audience: { "@type": "MedicalAudience", audienceType: "Patient" },
      about: CATEGORIES.flatMap((c) => c.conditions).map((c) => ({ "@type": "MedicalCondition", name: c.name })),
      publisher: { "@type": "MedicalClinic", name: "Dhreeti Clinic", url: "https://www.dhreeticlinics.com/" },
    },
    {
      "@type": "FAQPage",
      mainEntity: CONDITIONS_FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export const Route = createFileRoute("/disease-and-conditions")({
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
      <ConditionsPage />
    </SiteLayout>
  ),
});

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  acute: Thermometer,
  maternal: Baby,
  chronic: HeartPulse,
  infectious: Bug,
  kidney: Droplets,
};

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((t) => (
        <li key={t} className="flex gap-3 leading-relaxed">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

function ConditionsPage() {
  const { lang } = useLang();
  const p = pageText[lang];
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const waLink = `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(p.cta.appointmentMsg)}`;

  const categories = useMemo(
    () =>
      CATEGORIES.map((c) => ({
        ...c,
        conditions: q
          ? c.conditions.filter((x) =>
              [x.name, x.hindi, x.keywords, x.summary, ...x.symptoms].join(" ").toLowerCase().includes(q),
            )
          : c.conditions,
      })).filter((c) => c.conditions.length > 0),
    [q],
  );

  // Open the condition named in the link (for example #diabetes) and scroll to it.
  useEffect(() => {
    const openFromHash = () => {
      const id = window.location.hash.slice(1);
      if (!id) return;
      const el = document.getElementById(id);
      if (el instanceof HTMLDetailsElement) {
        el.open = true;
        el.scrollIntoView({ block: "start" });
      }
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  return (
    <>
      <PageHero
        title="Disease and Conditions"
        subtitle="Clear, caring information on everyday illnesses, pregnancy and newborn care, and long-term conditions such as diabetes, high blood pressure, TB and kidney disease: what to look for, how to care at home, and when to see a doctor at Dhreeti Clinic."
      />

      {/* Search, category links and main call to action */}
      <section className="pt-10 pb-4">
        <div className="container mx-auto px-4">
          <div className="rounded-2xl border border-border bg-card p-4 shadow-card sm:p-6">
            <div className="relative">
              <Search className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search a condition or symptom, for example fever, BP, सर्दी"
                aria-label="Search conditions"
                className="h-12 w-full rounded-xl border border-input bg-background ps-12 pe-4 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>

            <nav aria-label="Condition categories" className="mt-4 flex flex-wrap gap-2">
              {CATEGORIES.map((c) => {
                const Icon = CATEGORY_ICONS[c.id] ?? Info;
                return (
                  <a
                    key={c.id}
                    href={`#${c.id}`}
                    className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-secondary px-4 text-sm font-semibold text-secondary-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    <Icon className="h-4 w-4" />
                    {c.title}
                  </a>
                );
              })}
            </nav>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-hero px-6 py-3 font-semibold text-white shadow-soft"
              >
                <CalendarCheck className="h-5 w-5" /> Book an Appointment
              </a>
              <a
                href={`tel:${CLINIC.phone1Tel}`}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-primary px-6 py-3 font-semibold text-primary hover:bg-secondary"
              >
                <Phone className="h-5 w-5" /> Consult a Doctor
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency callout */}
      <section className="py-4">
        <div className="container mx-auto px-4">
          <div role="note" className="rounded-2xl border-2 border-destructive/50 bg-destructive/5 p-5 sm:p-6">
            <div className="flex items-start gap-4">
              <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-destructive text-destructive-foreground">
                <Siren className="h-6 w-6" />
              </div>
              <div className="space-y-3">
                <h2 className="text-xl font-bold text-foreground">When to Seek Immediate Emergency Care</h2>
                <p className="text-muted-foreground">
                  Do not wait for an appointment. Call <strong className="text-foreground">112</strong> or go to the nearest
                  hospital emergency department straight away if you or someone with you has:
                </p>
                <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
                  {[
                    "Chest pain or pressure",
                    "Severe difficulty in breathing",
                    "Heavy bleeding in pregnancy or after delivery",
                    "High-grade fever that does not come down, or fever with a stiff neck or rash",
                    "Confusion, fainting or unresponsiveness",
                    "Fits, or sudden weakness of one side of the body or difficulty speaking",
                  ].map((t) => (
                    <li key={t} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive" aria-hidden="true" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={`tel:${CLINIC.phone1Tel}`}
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-destructive"
                  dir="ltr"
                >
                  <Phone className="h-4 w-4" /> Clinic: {CLINIC.phone1}
                </a>
              </div>
            </div>
          </div>

          <p className="mt-4 flex gap-3 rounded-xl bg-muted p-4 text-sm leading-relaxed text-muted-foreground">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <span>
              <strong className="text-foreground">Medical disclaimer.</strong> This page is for general education only.
              It does not replace an in-person consultation, diagnosis or emergency care. Please do not start, stop or
              change any medicine based on this page. If you are unwell or worried, please see a doctor.
            </span>
          </p>
        </div>
      </section>

      {/* Conditions directory */}
      <section className="py-8 sm:py-12">
        <div className="container mx-auto max-w-4xl space-y-12 px-4">
          {categories.length === 0 && (
            <p className="rounded-2xl border border-border bg-card p-5 text-muted-foreground">
              No condition matches your search. Please call us or message us on WhatsApp and we will help.
            </p>
          )}

          {categories.map((c) => {
            const Icon = CATEGORY_ICONS[c.id] ?? Info;
            return (
              <div key={c.id} id={c.id} className="scroll-mt-24">
                <div className="mb-5 flex items-start gap-4">
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-hero text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
                      {c.title} <span className="text-lg font-semibold text-muted-foreground">({c.hindi})</span>
                    </h2>
                    <p className="mt-1 text-muted-foreground">{c.intro}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {c.conditions.map((x) => (
                    <details
                      key={x.id + (q ? "-s" : "")}
                      id={x.id}
                      open={q ? true : undefined}
                      className="group scroll-mt-24 rounded-2xl border border-border bg-card shadow-card open:border-primary"
                    >
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 [&::-webkit-details-marker]:hidden">
                        <span>
                          <span className="block text-lg font-bold text-foreground">{x.name}</span>
                          <span className="block text-sm font-semibold text-primary">({x.hindi})</span>
                          <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">{x.summary}</span>
                        </span>
                        <ChevronDown className="mt-1 h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180" />
                      </summary>

                      <div className="space-y-6 border-t border-border p-5 text-[0.95rem]">
                        <div>
                          <h3 className="mb-2 font-bold text-foreground">Key symptoms to watch for</h3>
                          <List items={x.symptoms} />
                        </div>
                        <div>
                          <h3 className="mb-2 font-bold text-foreground">Care basics</h3>
                          <List items={x.care} />
                        </div>
                        <div>
                          <h3 className="mb-2 font-bold text-foreground">When to visit the clinic</h3>
                          <List items={x.visit} />
                        </div>
                        <div className="rounded-xl border border-destructive/40 bg-destructive/5 p-4">
                          <h3 className="mb-2 flex items-center gap-2 font-bold text-destructive">
                            <Siren className="h-5 w-5" /> Red flags: seek emergency care
                          </h3>
                          <ul className="space-y-2">
                            {x.redFlags.map((t) => (
                              <li key={t} className="flex gap-3 leading-relaxed">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive" aria-hidden="true" />
                                <span>{t}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gradient-soft py-12 sm:py-16">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="mb-8 text-3xl font-bold sm:text-4xl">Frequently asked questions</h2>
          <div className="space-y-3">
            {CONDITIONS_FAQ.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-border bg-card shadow-card open:border-primary">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180" />
                </summary>
                <p className="px-5 pb-5 leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 shadow-card sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-bold">Dhreeti Clinic, Maulabag, Ara</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Near D.E.O. Office, Maulabag, Ara, Bhojpur, Bihar 802301
              </p>
              <p className="mt-1 text-sm font-semibold text-primary" dir="ltr">
                {CLINIC.phone1} · {CLINIC.phone2}
              </p>
            </div>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-hero px-5 py-3 font-semibold text-white shadow-soft"
            >
              <MessageCircle className="h-5 w-5" /> {p.cta.whatsapp}
            </a>
          </div>
        </div>
      </section>

      <div className="pt-10">
        <CtaBand />
      </div>
    </>
  );
}
