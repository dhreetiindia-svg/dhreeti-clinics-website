import { createFileRoute } from "@tanstack/react-router";
import {
  Activity, Baby, Check, Clock, FlaskConical, HeartPulse, MapPin, MessageCircle, Mail, Phone,
  Siren, Stethoscope, BedDouble,
} from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { OpdStatus } from "@/components/site/OpdStatus";
import { useLang } from "@/lib/lang-context";
import { CLINIC, pageText } from "@/lib/page-i18n";

export const Route = createFileRoute("/patient-visitor-guide")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://www.dhreeticlinics.com/patient-visitor-guide" }],
    meta: [
      { property: "og:url", content: "https://www.dhreeticlinics.com/patient-visitor-guide" },
      { title: "Patient & Visitor Guide – Timings, What to Bring | Dhreeti Clinic Arrah" },
      {
        name: "description",
        content:
          "Plan your visit to Dhreeti Clinic, Maulabag, Arrah: OPD timings, what to bring, how a visit works, facilities, visitor guidance and how to reach us.",
      },
      { property: "og:title", content: "Patient & Visitor Guide — Dhreeti Clinic, Ara, Bihar" },
      {
        property: "og:description",
        content: "OPD timings, what to bring, how a visit works and how to find Dhreeti Clinic in Arrah.",
      },
    ],
  }),
  component: () => (
    <SiteLayout>
      <GuidePage />
    </SiteLayout>
  ),
});

const FACILITY_ICONS = [Stethoscope, Baby, Activity, FlaskConical, HeartPulse, BedDouble];

function GuidePage() {
  const { lang, t } = useLang();
  const p = pageText[lang];
  const g = p.guide;
  const waLink = `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(p.cta.appointmentMsg)}`;

  return (
    <>
      <PageHero title={g.title} subtitle={g.subtitle} badge={<OpdStatus />} />

      {/* Timings + emergency */}
      <section className="py-10 sm:py-14">
        <div className="container mx-auto grid gap-6 px-4 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <div className="mb-4 flex items-center gap-3">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-primary">
                <Clock className="h-6 w-6" />
              </div>
              <h2 className="text-xl font-bold">{g.hoursTitle}</h2>
            </div>
            <dl className="divide-y divide-border">
              {g.hours.map(([days, time]) => (
                <div key={days} className="flex items-center justify-between gap-4 py-3">
                  <dt className="font-medium">{days}</dt>
                  <dd className="font-semibold text-primary">{time}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-sm text-muted-foreground">{g.hoursNote}</p>
          </div>

          <div className="rounded-2xl border border-destructive/40 bg-destructive/5 p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-destructive text-destructive-foreground">
                <Siren className="h-6 w-6" />
              </div>
              <h2 className="text-xl font-bold">{g.emergencyTitle}</h2>
            </div>
            <p className="leading-relaxed text-foreground">{g.emergencyText}</p>
            <a
              href={`tel:${CLINIC.phone1Tel}`}
              className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-xl bg-destructive px-5 py-3 font-semibold text-destructive-foreground"
            >
              <Phone className="h-5 w-5" /> {CLINIC.phone1}
            </a>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="bg-gradient-soft py-12 sm:py-16">
        <div className="container mx-auto max-w-3xl px-4">
          <h2 className="mb-8 text-3xl font-bold sm:text-4xl">{g.stepsTitle}</h2>
          <ol className="space-y-5">
            {g.steps.map((s, i) => (
              <li key={s.t} className="flex gap-4">
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-hero text-lg font-bold text-white shadow-soft">
                  {i + 1}
                </div>
                <div className="rounded-2xl border border-border bg-card p-5 shadow-card flex-1">
                  <h3 className="text-lg font-bold">{s.t}</h3>
                  <p className="mt-1 text-muted-foreground">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What to bring + visitors */}
      <section className="py-12 sm:py-16">
        <div className="container mx-auto grid gap-8 px-4 md:grid-cols-2">
          <div>
            <h2 className="mb-5 text-2xl font-bold sm:text-3xl">{g.bringTitle}</h2>
            <ul className="space-y-3">
              {g.bring.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                    <Check className="h-4 w-4" />
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-5 text-2xl font-bold sm:text-3xl">{g.visitorsTitle}</h2>
            <ul className="space-y-3 text-muted-foreground">
              {g.visitors.map((v) => (
                <li key={v} className="rounded-xl border border-border bg-card p-4 shadow-card">{v}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="bg-gradient-soft py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-3xl font-bold sm:text-4xl">{g.facilitiesTitle}</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {g.facilities.map((f, i) => {
              const Icon = FACILITY_ICONS[i] ?? Stethoscope;
              return (
                <div key={f.t} className="card-3d rounded-2xl border border-border bg-card p-5 shadow-card">
                  <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-hero text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold">{f.t}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{f.d}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Find us */}
      <section className="py-12 sm:py-16">
        <div className="container mx-auto grid gap-8 px-4 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 text-3xl font-bold sm:text-4xl">{g.findTitle}</h2>
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-muted-foreground">{t.contact.address}</p>
                  <a href={CLINIC.mapsLink} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-sm font-semibold text-primary">
                    {g.mapLink}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-semibold">{g.phoneLabel}</div>
                  <a href={`tel:${CLINIC.phone1Tel}`} className="block font-semibold text-primary" dir="ltr">{CLINIC.phone1}</a>
                  <a href={`tel:${CLINIC.phone2Tel}`} className="block font-semibold text-primary" dir="ltr">{CLINIC.phone2}</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-semibold">{g.emailLabel}</div>
                  <a href={`mailto:${CLINIC.email}`} className="text-primary" dir="ltr">{CLINIC.email}</a>
                </div>
              </div>
            </div>
          </div>
          <div className="min-h-[320px] overflow-hidden rounded-2xl border border-border shadow-card">
            <iframe
              title="Dhreeti Clinic location"
              src={CLINIC.mapsEmbed}
              className="h-full min-h-[320px] w-full border-0"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-14">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-start gap-4 rounded-2xl bg-gradient-hero p-6 text-white shadow-soft sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="text-2xl font-bold">{g.ctaTitle}</h2>
              <p className="mt-1 text-white/90">{g.ctaText}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-primary">
                <MessageCircle className="h-5 w-5" /> {p.cta.whatsapp}
              </a>
              <a href={`tel:${CLINIC.phone1Tel}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-white px-5 py-3 font-semibold text-white">
                <Phone className="h-5 w-5" /> {p.cta.call}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
