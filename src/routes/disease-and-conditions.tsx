import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity, ArrowRight, Baby, Bone, Brain, Bug, CalendarCheck, ChevronDown, Droplets,
  FlaskConical, HeartPulse, Info, MessageCircle, Phone, Search, ShieldPlus, Siren,
  Sparkles, Stethoscope, Thermometer, Wind,
} from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { CATEGORIES, CONDITIONS_FAQ } from "@/lib/conditions-data";
import { conditionsUiText, getCategories, getConditionsFaq } from "@/lib/conditions-i18n";
import { CONDITION_HUB_UI, FEATURED_SPOKES, SPECIALTY_CLUSTERS } from "@/lib/condition-clusters-i18n";
import { CLINIC, pageText } from "@/lib/page-i18n";
import { useLang } from "@/lib/lang-context";

const URL = "https://www.dhreeticlinics.com/disease-and-conditions";
const TITLE = "Disease and Conditions | Dhreeti Clinic";
const DESCRIPTION =
  "Medical education hub from Dhreeti Clinic, Arrah covering 12 specialties: diabetes, hypertension, thyroid, fatty liver, gallstones, dengue, typhoid, TB, CKD, heart, lung, women's & senior care.";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalWebPage",
      name: TITLE,
      url: URL,
      description: DESCRIPTION,
      inLanguage: "en-IN",
      dateModified: "2026-12-30",
      reviewedBy: [
        { "@type": "Physician", "@id": "https://www.dhreeticlinics.com/#dr-ganesh-pandey", name: "Dr. Ganesh Pandey" },
        { "@type": "Physician", "@id": "https://www.dhreeticlinics.com/#dr-pragya-rajesh", name: "Dr. Pragya Rajesh" },
      ],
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

const CLUSTER_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "cluster-cardiometabolic": Activity,
  "cluster-cardiovascular": HeartPulse,
  "cluster-respiratory": Wind,
  "cluster-gastro": Stethoscope,
  "cluster-infectious": Bug,
  "cluster-nephrology": Droplets,
  "cluster-hematology": FlaskConical,
  "cluster-rheum": Bone,
  "cluster-neuro": Brain,
  "cluster-derm": Sparkles,
  "cluster-womens": Baby,
  "cluster-geriatrics": ShieldPlus,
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
  const ui = conditionsUiText[lang];
  const hubUi = CONDITION_HUB_UI[lang];
  const featuredSpokes = FEATURED_SPOKES[lang];
  const allClusters = SPECIALTY_CLUSTERS[lang];
  const allCategories = useMemo(() => getCategories(lang), [lang]);
  const faqs = useMemo(() => getConditionsFaq(lang), [lang]);
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const waLink = `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(p.cta.appointmentMsg)}`;

  const categories = useMemo(
    () =>
      allCategories.map((c) => ({
        ...c,
        conditions: q
          ? c.conditions.filter((x) =>
              [x.name, x.subLabel ?? "", x.keywords, x.summary, ...x.symptoms].join(" ").toLowerCase().includes(q),
            )
          : c.conditions,
      })).filter((c) => c.conditions.length > 0),
    [allCategories, q],
  );

  const clusters = useMemo(
    () =>
      allClusters
        .map((cl) => ({
          ...cl,
          items: q
            ? cl.items.filter((it) =>
                [cl.title, cl.subtitle, cl.keywords, it.name, it.details].join(" ").toLowerCase().includes(q),
              )
            : cl.items,
        }))
        .filter((cl) => cl.items.length > 0),
    [allClusters, q],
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
      <PageHero title={ui.hero.title} subtitle={ui.hero.subtitle} />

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
                placeholder={ui.searchPh}
                aria-label={ui.searchAria}
                className="h-12 w-full rounded-xl border border-input bg-background ps-12 pe-4 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>

            <nav aria-label={ui.categoriesAria} className="mt-4 flex flex-wrap gap-2">
              {allCategories.map((c) => {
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
                <CalendarCheck className="h-5 w-5" /> {ui.bookCta}
              </a>
              <a
                href={`tel:${CLINIC.phone1Tel}`}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-primary px-6 py-3 font-semibold text-primary hover:bg-secondary"
              >
                <Phone className="h-5 w-5" /> {ui.consultCta}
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
                <h2 className="text-xl font-bold text-foreground">{ui.emergency.title}</h2>
                <p className="text-muted-foreground">
                  {ui.emergency.introBefore} <strong className="text-foreground">112</strong>{" "}
                  {ui.emergency.introAfter}
                </p>
                <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
                  {ui.emergency.items.map((t) => (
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
                  <Phone className="h-4 w-4" /> {ui.emergency.clinicLabel}: {CLINIC.phone1}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-4 space-y-2 rounded-xl bg-muted p-4 text-sm leading-relaxed text-muted-foreground">
            <p className="flex gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <span>
                <strong className="text-foreground">{ui.disclaimerTitle}</strong> {ui.disclaimerText}{" "}
                <Link to="/medical-disclaimer" className="font-semibold text-primary underline underline-offset-4">
                  {ui.disclaimerLinkLabel}
                </Link>
              </span>
            </p>
            <p className="border-t border-border pt-2 ps-8 text-xs font-medium text-foreground">
              {ui.reviewedBy}
            </p>
          </div>
        </div>
      </section>

      {/* Featured Dedicated Condition Guides (6 High-Demand Spokes) */}
      <section className="py-6">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="mb-5">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">{hubUi.featuredHeading}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{hubUi.featuredSubtitle}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredSpokes.map((card) => (
              <Link
                key={card.slug}
                to={`/${card.slug}`}
                className="card-3d group flex flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-card hover:border-primary"
              >
                <div>
                  <span className="inline-flex rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                    {card.badge}
                  </span>
                  <h3 className="mt-2.5 text-lg font-bold text-foreground group-hover:text-primary">{card.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{card.desc}</p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  {hubUi.readGuide}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Conditions directory */}
      <section className="py-8 sm:py-12">
        <div className="container mx-auto max-w-4xl space-y-12 px-4">
          {categories.length === 0 && clusters.length === 0 && (
            <p className="rounded-2xl border border-border bg-card p-5 text-muted-foreground">{ui.empty}</p>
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
                      {c.title}{" "}
                      {c.subLabel && (
                        <span className="text-lg font-semibold text-muted-foreground">({c.subLabel})</span>
                      )}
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
                          {x.subLabel && (
                            <span className="block text-sm font-semibold text-primary">({x.subLabel})</span>
                          )}
                          <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">{x.summary}</span>
                        </span>
                        <ChevronDown className="mt-1 h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180" />
                      </summary>

                      <div className="space-y-6 border-t border-border p-5 text-[0.95rem]">
                        <div>
                          <h3 className="mb-2 font-bold text-foreground">{ui.sections.symptoms}</h3>
                          <List items={x.symptoms} />
                        </div>
                        <div>
                          <h3 className="mb-2 font-bold text-foreground">{ui.sections.care}</h3>
                          <List items={x.care} />
                        </div>
                        <div>
                          <h3 className="mb-2 font-bold text-foreground">{ui.sections.visit}</h3>
                          <List items={x.visit} />
                        </div>
                        <div className="rounded-xl border border-destructive/40 bg-destructive/5 p-4">
                          <h3 className="mb-2 flex items-center gap-2 font-bold text-destructive">
                            <Siren className="h-5 w-5" /> {ui.sections.redFlags}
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

      {/* Complete 12-Specialty OPD Directory */}
      <section id="all-specialties" className="py-10 sm:py-14">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">{hubUi.clustersHeading}</h2>
            <p className="mt-1.5 text-sm text-muted-foreground sm:text-base">{hubUi.clustersSubtitle}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {allClusters.map((cl) => (
                <a
                  key={cl.id}
                  href={`#${cl.id}`}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <span className="text-primary">{cl.number}</span>
                  <span>{cl.title}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {clusters.map((cl) => {
              const Icon = CLUSTER_ICONS[cl.id] ?? Stethoscope;
              return (
                <article
                  key={cl.id}
                  id={cl.id}
                  className="scroll-mt-24 rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6"
                >
                  <div className="flex items-start gap-3">
                    <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold tracking-wide text-primary">{cl.number} · {cl.subtitle}</div>
                      <h3 className="text-lg font-bold text-foreground">{cl.title}</h3>
                      <p className="mt-0.5 text-xs text-muted-foreground">{cl.alignmentNote}</p>
                    </div>
                  </div>
                  <ul className="mt-4 space-y-2.5 border-t border-border pt-4">
                    {cl.items.map((it) => (
                      <li key={it.name} className="text-sm leading-relaxed">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                          <span className="font-semibold text-foreground">{it.name}</span>
                          {it.href && (
                            <Link
                              to={it.href}
                              className="text-xs font-semibold text-primary hover:underline"
                            >
                              {it.linkLabel ?? hubUi.viewGuide} →
                            </Link>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">{it.details}</p>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gradient-soft py-12 sm:py-16">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="mb-8 text-3xl font-bold sm:text-4xl">{ui.faqTitle}</h2>
          <div className="space-y-3">
            {faqs.map((f) => (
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
              <h3 className="text-lg font-bold">{ui.clinicBoxTitle}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{ui.clinicBoxAddress}</p>
              <p className="mt-1 text-sm font-semibold text-primary" dir="ltr">
                {CLINIC.phone1} · {CLINIC.phone2}
              </p>
              <Link to="/health-guides" className="mt-2 inline-block text-sm font-semibold text-primary hover:underline">
                {lang === "hi" ? "मौसमी व निवारक स्वास्थ्य लेख पढ़ें →" : lang === "ur" ? "موسمی اور حفاظتی صحت کے مضامین پڑھیں ←" : "Read Seasonal & Preventive Health Guides →"}
              </Link>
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
