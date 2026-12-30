import { createFileRoute } from "@tanstack/react-router";
import { Clock, Facebook, Instagram, Mail, MapPin, MessageCircle, Phone, Youtube } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { OpdStatus } from "@/components/site/OpdStatus";
import { useLang } from "@/lib/lang-context";
import { CLINIC, pageText } from "@/lib/page-i18n";

const URL = "https://www.dhreeticlinics.com/contact";

export const Route = createFileRoute("/contact")({
  head: () => ({
    links: [{ rel: "canonical", href: URL }],
    meta: [
      { property: "og:url", content: URL },
      { title: "Contact Dhreeti Clinic – Address, Phone, OPD Timings | Maulabag, Arrah" },
      {
        name: "description",
        content:
          "Contact Dhreeti Clinic, near D.E.O. Office, Maulabag, Arrah, Bihar 802301. Call 99015 15300 or 92797 97955. OPD Mon–Fri 8 AM–2 PM & 4–6 PM, Sat–Sun 8 AM–12 PM.",
      },
      { property: "og:title", content: "Contact Dhreeti Clinic — Ara, Bihar" },
      {
        property: "og:description",
        content: "Address, phone numbers, OPD timings and map for Dhreeti Clinic, Maulabag, Arrah.",
      },
    ],
  }),
  component: () => (
    <SiteLayout>
      <ContactPage />
    </SiteLayout>
  ),
});

function IconBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-hero text-white">
      {children}
    </div>
  );
}

function ContactPage() {
  const { lang, t } = useLang();
  const p = pageText[lang];
  const s = p.site;
  const g = p.guide;
  const waLink = `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(p.cta.appointmentMsg)}`;

  return (
    <>
      <PageHero title={s.contactTitle} subtitle={s.contactSubtitle} badge={<OpdStatus />} />

      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 md:grid-cols-3">
            {/* Address */}
            <div className="card-3d rounded-2xl border border-border bg-card p-6 shadow-card">
              <IconBox><MapPin className="h-6 w-6" /></IconBox>
              <h2 className="text-lg font-bold">{s.addressLabel}</h2>
              <p className="mt-2 leading-relaxed text-muted-foreground">{t.contact.address}</p>
              <a href={CLINIC.mapsLink} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-primary">
                {g.mapLink} →
              </a>
            </div>

            {/* Phone */}
            <div className="card-3d rounded-2xl border border-border bg-card p-6 shadow-card">
              <IconBox><Phone className="h-6 w-6" /></IconBox>
              <h2 className="text-lg font-bold">{g.phoneLabel}</h2>
              <div className="mt-2 space-y-1" dir="ltr">
                <a href={`tel:${CLINIC.phone1Tel}`} className={`block font-semibold text-primary ${lang === "ur" ? "text-right" : ""}`}>{CLINIC.phone1}</a>
                <a href={`tel:${CLINIC.phone2Tel}`} className={`block font-semibold text-primary ${lang === "ur" ? "text-right" : ""}`}>{CLINIC.phone2}</a>
              </div>
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-gradient-hero px-4 py-2.5 text-sm font-semibold text-white shadow-soft">
                <MessageCircle className="h-4 w-4" /> {p.cta.whatsapp}
              </a>
            </div>

            {/* Hours */}
            <div className="card-3d rounded-2xl border border-border bg-card p-6 shadow-card">
              <IconBox><Clock className="h-6 w-6" /></IconBox>
              <h2 className="text-lg font-bold">{s.hoursLabel}</h2>
              <dl className="mt-2 divide-y divide-border">
                {g.hours.map(([days, time]) => (
                  <div key={days} className="flex items-center justify-between gap-3 py-2 text-sm">
                    <dt className="font-medium">{days}</dt>
                    <dd className="font-semibold text-primary">{time}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-2 text-xs text-muted-foreground">{g.hoursNote}</p>
            </div>
          </div>

          {/* Map */}
          <div className="mt-8 min-h-[340px] overflow-hidden rounded-2xl border border-border shadow-card">
            <iframe
              title="Dhreeti Clinic location"
              src={CLINIC.mapsEmbed}
              className="h-full min-h-[340px] w-full border-0"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>

          {/* Email + social */}
          <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl border border-border bg-gradient-soft p-6 sm:flex-row sm:items-center">
            <a href={`mailto:${CLINIC.email}`} className="inline-flex items-center gap-3 font-semibold text-primary" dir="ltr">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-secondary"><Mail className="h-5 w-5" /></span>
              {CLINIC.email}
            </a>
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm font-semibold text-muted-foreground">{s.followLabel}</span>
              {[
                { href: CLINIC.facebook, label: "Facebook", Icon: Facebook },
                { href: CLINIC.instagram, label: "Instagram", Icon: Instagram },
                { href: CLINIC.youtube, label: "YouTube", Icon: Youtube },
              ].map(({ href, label, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-card text-primary shadow-card transition-transform hover:-translate-y-0.5">
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
