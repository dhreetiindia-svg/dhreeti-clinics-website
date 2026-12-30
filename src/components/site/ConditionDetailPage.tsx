import { Link } from "@tanstack/react-router";
import {
  Activity,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  FlaskConical,
  Info,
  MessageCircle,
  Phone,
  Siren,
  Stethoscope,
} from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { OpdStatus } from "@/components/site/OpdStatus";
import { useLang } from "@/lib/lang-context";
import { CLINIC, pageText } from "@/lib/page-i18n";
import {
  ALL_CONDITION_SLUGS,
  conditionSpokesByLang,
  conditionSpokeUi,
  type ConditionSlug,
} from "@/lib/condition-spokes-i18n";

export function ConditionDetailPage({
  slug,
  doctorImage,
  heroImage,
  heroAlt,
  heroPosition = "object-center",
}: {
  slug: ConditionSlug;
  doctorImage?: string;
  heroImage?: string;
  heroAlt?: string;
  heroPosition?: string;
}) {
  return (
    <SiteLayout>
      <ConditionDetailContent
        slug={slug}
        doctorImage={doctorImage}
        heroImage={heroImage}
        heroAlt={heroAlt}
        heroPosition={heroPosition}
      />
    </SiteLayout>
  );
}

function ConditionDetailContent({
  slug,
  doctorImage,
  heroImage,
  heroAlt,
  heroPosition,
}: {
  slug: ConditionSlug;
  doctorImage?: string;
  heroImage?: string;
  heroAlt?: string;
  heroPosition: string;
}) {
  const { lang } = useLang();
  const data = conditionSpokesByLang[lang][slug];
  const ui = conditionSpokeUi[lang];
  const p = pageText[lang];
  const waLink = `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(`${p.cta.appointmentMsg} (${data.cardTitle})`)}`;
  const others = ALL_CONDITION_SLUGS.filter((s) => s !== slug);

  return (
    <>
      <PageHero title={data.heroTitle} subtitle={data.heroSubtitle} badge={<OpdStatus />} />

      {/* 1. Simple Definition (EN + HI + UR terms) */}
      <section className="py-10 sm:py-14">
        <div className="container mx-auto grid max-w-5xl items-center gap-8 px-4 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="inline-flex flex-wrap gap-2">
              <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
                {data.terms}
              </span>
            </div>
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">{ui.definitionHeading}</h2>
            {data.definition.map((para) => (
              <p key={para} className="leading-relaxed text-muted-foreground">
                {para}
              </p>
            ))}

            <div className="flex flex-wrap gap-3 pt-2">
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

          <div className="stage-3d space-y-4">
            {heroImage && (
              <div className="hero-3d-frame">
                <img
                  src={heroImage}
                  alt={heroAlt || data.heroTitle}
                  className={`aspect-[4/3] w-full rounded-3xl border border-white/60 object-cover ${heroPosition} shadow-3d`}
                />
              </div>
            )}
            <div className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4 shadow-card">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <div className="text-sm">
                <div className="font-semibold text-foreground">{ui.hoursLabel}</div>
                <div className="text-muted-foreground">{ui.hoursValue}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Consulting Doctor Card */}
      <section className="bg-gradient-soft py-8">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="flex flex-col items-start gap-4 rounded-2xl border border-border bg-card p-6 shadow-card sm:flex-row sm:items-center">
            {doctorImage ? (
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-primary/15 bg-secondary/40 shadow-soft sm:h-24 sm:w-24">
                <img
                  src={doctorImage}
                  alt={`${data.doctorName} — ${data.doctorRole}, Dhreeti Clinic, Arrah`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            ) : (
              <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-hero text-white">
                <Stethoscope className="h-7 w-7" />
              </div>
            )}
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {ui.doctorHeading}
              </div>
              <h2 className="text-xl font-bold text-foreground">{data.doctorName}</h2>
              <p className="text-sm font-medium text-primary">{data.doctorRole}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Symptoms & 3. Red Flags */}
      <section className="reveal py-10 sm:py-14">
        <div className="container mx-auto grid max-w-5xl gap-8 px-4 md:grid-cols-2">
          <div className="card-3d rounded-2xl border border-border bg-card p-6 shadow-card">
            <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-foreground">
              <Activity className="h-5 w-5 text-primary" /> {ui.symptomsHeading}
            </h2>
            <ul className="space-y-3">
              {data.symptoms.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div role="note" className="card-3d rounded-2xl border-2 border-destructive/40 bg-destructive/5 p-6 shadow-card">
            <h2 className="mb-2 flex items-center gap-2 text-xl font-bold text-destructive">
              <Siren className="h-5 w-5 shrink-0" /> {ui.redFlagsHeading}
            </h2>
            <p className="mb-4 text-xs leading-relaxed text-muted-foreground">{ui.redFlagsNote}</p>
            <ul className="space-y-3">
              {data.redFlags.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-foreground">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Clinic Investigations & 5. General Management & Follow-up */}
      <section className="reveal bg-gradient-soft py-10 sm:py-14">
        <div className="container mx-auto grid max-w-5xl gap-8 px-4 md:grid-cols-2">
          <div className="card-3d rounded-2xl border border-border bg-card p-6 shadow-card">
            <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-foreground">
              <FlaskConical className="h-5 w-5 text-primary" /> {ui.testsHeading}
            </h2>
            <ul className="space-y-3">
              {data.tests.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-border pt-3 text-xs leading-relaxed text-muted-foreground">
              {data.testsNote}
            </p>
          </div>

          <div className="card-3d rounded-2xl border border-border bg-card p-6 shadow-card">
            <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-foreground">
              <Stethoscope className="h-5 w-5 text-primary" /> {ui.managementHeading}
            </h2>
            <ul className="space-y-3">
              {data.management.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. FAQs + Medical Disclaimer */}
      <section className="py-12 sm:py-16">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="mb-6 text-2xl font-bold text-foreground sm:text-3xl">{ui.faqHeading}</h2>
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
            <p className="border-t border-border pt-2 ps-6 font-medium text-foreground">{data.reviewedBy}</p>
          </div>
        </div>
      </section>

      {/* Cross-links to other high-demand condition guides + hub */}
      <section className="bg-gradient-soft py-12">
        <div className="container mx-auto max-w-5xl px-4">
          <h2 className="mb-5 text-xl font-bold text-foreground sm:text-2xl">{ui.otherGuidesHeading}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((otherSlug) => {
              const other = conditionSpokesByLang[lang][otherSlug];
              return (
                <Link
                  key={otherSlug}
                  to={`/${otherSlug}`}
                  className="card-3d rounded-2xl border border-border bg-card p-5 shadow-card hover:border-primary"
                >
                  <div className="font-bold text-foreground">{other.cardTitle}</div>
                  <p className="mt-1 text-sm text-muted-foreground">{other.cardDesc}</p>
                </Link>
              );
            })}
          </div>
          <div className="mt-6 text-center">
            <Link to="/disease-and-conditions" className="text-sm font-semibold text-primary hover:underline">
              {ui.backToHub}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
