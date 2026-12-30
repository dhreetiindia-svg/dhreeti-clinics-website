import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Baby,
  Calendar,
  Check,
  ChevronDown,
  ClipboardCheck,
  Heart,
  Info,
  Lock,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { OpdStatus } from "@/components/site/OpdStatus";
import { useLang } from "@/lib/lang-context";
import { CLINIC, pageText } from "@/lib/page-i18n";
import {
  WOMENS_CLUSTERS,
  WOMENS_FAQS,
  WOMENS_SEO,
  WOMENS_UI,
  type WomensTab,
} from "@/lib/womens-health-i18n";
import drPragyaHd from "@/assets/dr-pragya-hd.jpeg";
import drPragyaSmile from "@/assets/dr-pragya-smile.jpeg";
import drGanesh from "@/assets/dr-ganesh.jpeg";

const URL = "https://www.dhreeticlinics.com/womens-health-ara";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalWebPage",
      name: WOMENS_SEO.title,
      url: URL,
      description: WOMENS_SEO.description,
      inLanguage: "en-IN",
      dateModified: "2026-12-30",
      reviewedBy: [
        { "@type": "Physician", "@id": "https://www.dhreeticlinics.com/#dr-pragya-rajesh", name: "Dr. Pragya Rajesh" },
        { "@type": "Physician", "@id": "https://www.dhreeticlinics.com/#dr-ganesh-pandey", name: "Dr. Ganesh Pandey" },
      ],
      about: [
        { "@type": "MedicalSpecialty", name: "Obstetrics" },
        { "@type": "MedicalSpecialty", name: "Gynecology" },
        { "@type": "MedicalCondition", name: "Infertility Evaluation" },
      ],
      publisher: { "@type": "MedicalClinic", "@id": "https://www.dhreeticlinics.com/#clinic", name: "Dhreeti Clinic" },
    },
    {
      "@type": "FAQPage",
      mainEntity: WOMENS_FAQS.en.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export const Route = createFileRoute("/womens-health-ara")({
  head: () => ({
    links: [{ rel: "canonical", href: URL }],
    meta: [
      { property: "og:url", content: URL },
      { title: WOMENS_SEO.title },
      { name: "description", content: WOMENS_SEO.description },
      { property: "og:title", content: WOMENS_SEO.title },
      { property: "og:description", content: WOMENS_SEO.description },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: () => (
    <SiteLayout>
      <WomensHealthHub />
    </SiteLayout>
  ),
});

const TAB_ICONS: Record<WomensTab, React.ComponentType<{ className?: string }>> = {
  obstetrics: Baby,
  gynecology: Heart,
  infertility: Sparkles,
};

function WomensHealthHub() {
  const { lang } = useLang();
  const ui = WOMENS_UI[lang];
  const p = pageText[lang];
  const allClusters = WOMENS_CLUSTERS[lang];
  const faqs = WOMENS_FAQS[lang];
  const [activeTab, setActiveTab] = useState<WomensTab>("obstetrics");

  useEffect(() => {
    const syncHash = () => {
      const h = window.location.hash.slice(1);
      if (h === "obstetrics" || h === "gynecology" || h === "infertility") {
        setActiveTab(h);
      }
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const visibleClusters = allClusters.filter((c) => c.tab === activeTab);
  const waLink = `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(`${p.cta.appointmentMsg} (Women's Health / OB-GYN)`)}`;

  return (
    <>
      <PageHero
        title={ui.heroTitle}
        subtitle={ui.heroSubtitle}
        badge={
          <div className="flex flex-wrap items-center justify-center gap-2">
            <OpdStatus />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800">
              <Lock className="h-3.5 w-3.5" /> {ui.privacyBadge}
            </span>
          </div>
        }
      />

      {/* Lead Doctor + CTAs */}
      <section className="py-10 sm:py-12">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="card-3d grid items-center gap-6 rounded-3xl border border-border bg-card p-6 shadow-card md:grid-cols-[auto_1fr] md:p-8">
            <div className="mx-auto h-36 w-36 overflow-hidden rounded-3xl border border-primary/20 bg-secondary/40 shadow-soft sm:h-44 sm:w-44 md:mx-0">
              <img
                src={drPragyaHd}
                alt="Dr. Pragya Rajesh, MBBS — Consultant Obstetrician & Gynecologist, NMC Reg. No. 106992, Dhreeti Clinic, Arrah"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="space-y-3 text-center md:text-start">
              <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {ui.doctorHeading}
              </div>
              <h2 className="text-2xl font-bold text-foreground sm:text-3xl">{ui.doctorName}</h2>
              <p className="text-sm font-semibold text-primary">{ui.doctorRole}</p>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{ui.doctorBio}</p>
              <div className="flex flex-wrap justify-center gap-3 pt-2 md:justify-start">
                <a
                  href="/book"
                  className="btn-3d inline-flex min-h-12 items-center gap-2 rounded-xl bg-gradient-hero px-5 py-3 font-semibold text-white shadow-soft"
                >
                  <Calendar className="h-5 w-5" /> {ui.bookBtn}
                </a>
                <a
                  href={`tel:${CLINIC.phone1Tel}`}
                  className="btn-3d inline-flex min-h-12 items-center gap-2 rounded-xl border-2 border-primary bg-card px-5 py-3 font-semibold text-primary hover:bg-secondary"
                >
                  <Phone className="h-5 w-5" /> {ui.callBtn}
                </a>
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-3d inline-flex min-h-12 items-center gap-2 rounded-xl border border-border bg-card px-5 py-3 font-semibold text-foreground hover:bg-muted"
                >
                  <MessageCircle className="h-5 w-5 text-emerald-600" /> {ui.waBtn}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dual-Care USP Highlight */}
      <section className="py-4">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="rounded-3xl border border-primary/25 bg-gradient-soft p-6 shadow-card sm:p-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  <Users className="h-3.5 w-3.5" /> {ui.dualBadge}
                </span>
                <h2 className="text-xl font-bold text-foreground sm:text-2xl">{ui.dualTitle}</h2>
                <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">{ui.dualText}</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {ui.dualTags.map((tag) => (
                    <span key={tag} className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex shrink-0 items-center justify-center -space-x-3 rtl:space-x-reverse">
                <img
                  src={drPragyaSmile}
                  alt="Dr. Pragya Rajesh, MBBS (NMC 106992)"
                  loading="lazy"
                  className="h-20 w-20 rounded-2xl border-2 border-white object-cover object-top shadow-soft sm:h-24 sm:w-24"
                />
                <img
                  src={drGanesh}
                  alt="Dr. Ganesh Pandey, MBBS (NMC 106994)"
                  loading="lazy"
                  className="h-20 w-20 rounded-2xl border-2 border-white object-cover object-top shadow-soft sm:h-24 sm:w-24"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Cluster Interactive Hub Tabs */}
      <section className="py-10 sm:py-14">
        <div className="container mx-auto max-w-5xl px-4">
          <div role="tablist" aria-label="Women's Health sections" className="grid gap-3 sm:grid-cols-3">
            {ui.tabs.map((tab) => {
              const Icon = TAB_ICONS[tab.id];
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveTab(tab.id);
                    window.history.replaceState(null, "", `#${tab.id}`);
                  }}
                  className={`flex flex-col items-start gap-1 rounded-2xl border p-4 text-start transition-all ${
                    isActive
                      ? "border-primary bg-gradient-hero text-white shadow-soft"
                      : "border-border bg-card text-foreground shadow-card hover:border-primary"
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold">
                    <Icon className="h-5 w-5" />
                    <span>{tab.label}</span>
                  </div>
                  <p className={`text-xs ${isActive ? "text-white/90" : "text-muted-foreground"}`}>{tab.desc}</p>
                </button>
              );
            })}
          </div>

          <div className="mt-8 space-y-6">
            {visibleClusters.map((cluster) => (
              <article key={cluster.id} className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
                <div className="mb-5">
                  <div className="text-xs font-bold tracking-wide text-primary">{cluster.number}</div>
                  <h2 className="text-2xl font-bold text-foreground sm:text-3xl">{cluster.title}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{cluster.subtitle}</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {cluster.items.map((item) => (
                    <div
                      key={item.name}
                      className="rounded-2xl border border-border bg-background/60 p-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <h3 className="font-bold text-foreground">{item.name}</h3>
                        {item.dualCare && (
                          <span className="inline-flex shrink-0 items-center rounded-full bg-secondary px-2 py-0.5 text-[10px] font-semibold text-primary">
                            {ui.dualCareChip}
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.details}</p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy Assurance & Preparation Guide */}
      <section className="reveal bg-gradient-soft py-10 sm:py-14">
        <div className="container mx-auto grid max-w-5xl gap-6 px-4 md:grid-cols-2">
          <div className="card-3d rounded-2xl border border-border bg-card p-6 shadow-card">
            <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-foreground">
              <ClipboardCheck className="h-5 w-5 text-primary" /> {ui.prepTitle}
            </h2>
            <ul className="space-y-3">
              {ui.prepItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-3d rounded-2xl border border-border bg-card p-6 shadow-card">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-foreground">
              <ShieldCheck className="h-5 w-5 text-emerald-600" /> {ui.privacyTitle}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">{ui.privacyText}</p>
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs font-medium leading-relaxed text-amber-900">
              {ui.pcpndtNote}
            </div>
          </div>
        </div>
      </section>

      {/* FAQs & Disclaimer */}
      <section className="py-12 sm:py-16">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="mb-6 text-2xl font-bold text-foreground sm:text-3xl">{ui.faqTitle}</h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-border bg-card shadow-card open:border-primary">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180" />
                </summary>
                <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>

          <div className="mt-8 space-y-2 rounded-xl bg-muted p-4 text-xs leading-relaxed text-muted-foreground">
            <p className="flex gap-2.5">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                {ui.disclaimerNote}{" "}
                <Link to="/medical-disclaimer" className="font-semibold text-primary underline underline-offset-4">
                  {ui.disclaimerLink}
                </Link>
              </span>
            </p>
            <p className="border-t border-border pt-2 ps-6 font-medium text-foreground">{ui.reviewedBy}</p>
          </div>
        </div>
      </section>

      {/* Related Links */}
      <section className="bg-gradient-soft py-12">
        <div className="container mx-auto max-w-5xl px-4">
          <h2 className="mb-5 text-xl font-bold text-foreground sm:text-2xl">{ui.relatedLinksHeading}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ui.relatedLinks.map((rl) => (
              <Link
                key={rl.to}
                to={rl.to}
                className="card-3d rounded-2xl border border-border bg-card p-5 shadow-card hover:border-primary"
              >
                <div className="font-bold text-foreground">{rl.label}</div>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{rl.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
