import { Link } from "@tanstack/react-router";
import { Calendar, Check, ChevronDown, Clock, Info, MessageCircle, Phone, Stethoscope } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { OpdStatus } from "@/components/site/OpdStatus";
import { useLang } from "@/lib/lang-context";
import { CLINIC, pageText } from "@/lib/page-i18n";
import {
  ALL_SERVICE_SLUGS,
  servicePagesByLang,
  servicePageUi,
  type ServiceSlug,
} from "@/lib/service-pages-i18n";

export function ServiceDetailPage({
  slug,
  image,
  imageAlt,
  imagePosition = "object-center",
  doctorImage,
}: {
  slug: ServiceSlug;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  doctorImage?: string;
}) {
  return (
    <SiteLayout>
      <ServiceDetailContent
        slug={slug}
        image={image}
        imageAlt={imageAlt}
        imagePosition={imagePosition}
        doctorImage={doctorImage}
      />
    </SiteLayout>
  );
}

function ServiceDetailContent({
  slug,
  image,
  imageAlt,
  imagePosition,
  doctorImage,
}: {
  slug: ServiceSlug;
  image: string;
  imageAlt: string;
  imagePosition: string;
  doctorImage?: string;
}) {
  const { lang } = useLang();
  const data = servicePagesByLang[lang][slug];
  const ui = servicePageUi[lang];
  const p = pageText[lang];
  const waLink = `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(`${p.cta.appointmentMsg} (${data.cardLabel})`)}`;
  const others = ALL_SERVICE_SLUGS.filter((s) => s !== slug);

  return (
    <>
      <PageHero title={data.heroTitle} subtitle={data.heroSubtitle} badge={<OpdStatus />} />

      <section className="py-10 sm:py-14">
        <div className="container mx-auto grid max-w-5xl items-center gap-8 px-4 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">{data.overviewHeading}</h2>
            {data.overview.map((para) => (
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
            <div className="hero-3d-frame">
              <img
                src={image}
                alt={imageAlt}
                className={`aspect-[4/3] w-full rounded-3xl border border-white/60 object-cover ${imagePosition} shadow-3d`}
              />
            </div>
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

      {data.doctorName && (
        <section className="bg-gradient-soft py-8">
          <div className="container mx-auto max-w-5xl px-4">
            <div className="flex flex-col items-start gap-4 rounded-2xl border border-border bg-card p-6 shadow-card sm:flex-row sm:items-center">
              {doctorImage ? (
                <div className="h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden rounded-2xl border border-primary/15 shadow-soft bg-secondary/40">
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
      )}

      <section className="reveal py-10 sm:py-14">
        <div className="container mx-auto grid max-w-5xl gap-8 px-4 md:grid-cols-2">
          <div className="card-3d rounded-2xl border border-border bg-card p-6 shadow-card">
            <h2 className="mb-4 text-xl font-bold text-foreground">{data.includesHeading}</h2>
            <ul className="space-y-3">
              {data.includes.map((item) => (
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
            <h2 className="mb-4 text-xl font-bold text-foreground">{data.bringHeading}</h2>
            <ul className="space-y-3">
              {data.bring.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* AEO FAQ */}
      <section className="bg-gradient-soft py-12 sm:py-16">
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

          {/* Medical disclaimer + review attribution */}
          <div className="mt-8 space-y-2 rounded-xl bg-card p-4 text-xs leading-relaxed text-muted-foreground shadow-card">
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

      {/* Internal links to other dedicated services */}
      <section className="py-12">
        <div className="container mx-auto max-w-5xl px-4">
          <h2 className="mb-5 text-xl font-bold text-foreground sm:text-2xl">{ui.otherServicesHeading}</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {others.map((otherSlug) => {
              const other = servicePagesByLang[lang][otherSlug];
              return (
                <Link
                  key={otherSlug}
                  to={`/${otherSlug}`}
                  className="rounded-2xl border border-border bg-card p-5 shadow-card transition-colors hover:border-primary"
                >
                  <div className="font-bold text-foreground">{other.cardLabel}</div>
                  <p className="mt-1 text-sm text-muted-foreground">{other.cardDesc}</p>
                </Link>
              );
            })}
          </div>
          <div className="mt-6 text-center">
            <Link to="/disease-and-conditions" className="text-sm font-semibold text-primary hover:underline">
              {ui.conditionsLinkLabel}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
