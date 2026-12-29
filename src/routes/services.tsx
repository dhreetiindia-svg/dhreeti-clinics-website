import { createFileRoute, Link } from "@tanstack/react-router";
import { Stethoscope, Baby, Activity, Ambulance, Heart, ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { ServiceCard } from "@/components/site/cards";
import { useLang } from "@/lib/lang-context";
import { pageText } from "@/lib/page-i18n";
import { ALL_SERVICE_SLUGS, servicePagesByLang } from "@/lib/service-pages-i18n";
import baby from "@/assets/baby.jpeg";
import elderly from "@/assets/elderly.jpeg";
import care from "@/assets/care.jpeg";
import stethoscope from "@/assets/stethoscope.jpeg";
import ultrasound from "@/assets/ultrasound.jpeg";

const URL = "https://www.dhreeticlinics.com/services";

const DETAIL_HEADING = {
  en: "Explore Detailed Service Guides",
  hi: "हर सेवा की पूरी जानकारी और सामान्य प्रश्न देखें",
  ur: "ہر خدمت کی مکمل تفصیلات اور عام سوالات دیکھیں",
} as const;

export const Route = createFileRoute("/services")({
  head: () => ({
    links: [{ rel: "canonical", href: URL }],
    meta: [
      { property: "og:url", content: URL },
      { title: "Medical Services – General Medicine, OB-GYN, Normal Delivery, USG | Dhreeti Clinic Arrah" },
      {
        name: "description",
        content:
          "Services at Dhreeti Clinic, Maulabag, Arrah: general medicine, obstetrics & gynecology, normal delivery, ultrasound, ECG, pathology, day care and referral support.",
      },
      { property: "og:title", content: "Medical Services — Dhreeti Clinic, Ara, Bihar" },
      {
        property: "og:description",
        content: "General medicine, gynecology, normal delivery, ultrasound, ECG, pathology, day care and referral support in Arrah.",
      },
    ],
  }),
  component: () => (
    <SiteLayout>
      <ServicesPage />
    </SiteLayout>
  ),
});

function ServicesPage() {
  const { lang, t } = useLang();
  const s = pageText[lang].site;
  return (
    <>
      <PageHero title={t.services.title} subtitle={t.services.subtitle} />
      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <ServiceCard icon={<Stethoscope />} image={stethoscope} title={t.services.gm.title} doctor={t.services.gm.doctor} desc={t.services.gm.desc} />
            <ServiceCard icon={<Baby />} image={baby} title={t.services.ob.title} doctor={t.services.ob.doctor} desc={t.services.ob.desc} />
            <ServiceCard icon={<Activity />} image={ultrasound} title={t.services.us.title} desc={t.services.us.desc} />
            <ServiceCard icon={<Ambulance />} image={elderly} title={t.services.ref.title} desc={t.services.ref.desc} highlight />
            <ServiceCard icon={<Heart />} image={care} title={s.careTitle} desc={s.careDesc} />
          </div>
        </div>
      </section>

      <section className="bg-gradient-soft py-12">
        <div className="container mx-auto max-w-5xl px-4">
          <h2 className="mb-6 text-center text-2xl font-bold text-foreground sm:text-3xl">
            {DETAIL_HEADING[lang]}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {ALL_SERVICE_SLUGS.map((slug) => {
              const info = servicePagesByLang[lang][slug];
              return (
                <Link
                  key={slug}
                  to={`/${slug}`}
                  className="group flex items-start justify-between gap-4 rounded-2xl border border-border bg-card p-5 shadow-card transition-colors hover:border-primary"
                >
                  <div>
                    <div className="font-bold text-foreground group-hover:text-primary">{info.cardLabel}</div>
                    <p className="mt-1 text-sm text-muted-foreground">{info.cardDesc}</p>
                  </div>
                  <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-primary transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
