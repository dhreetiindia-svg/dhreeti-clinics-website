import { createFileRoute } from "@tanstack/react-router";
import { Stethoscope, Baby, Activity, Pill, Ambulance, Heart } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { ServiceCard } from "@/components/site/cards";
import { useLang } from "@/lib/lang-context";
import { pageText } from "@/lib/page-i18n";
import baby from "@/assets/baby.jpeg";
import elderly from "@/assets/elderly.jpeg";
import care from "@/assets/care.jpeg";
import vaccine from "@/assets/vaccine.jpeg";
import stethoscope from "@/assets/stethoscope.jpeg";
import ot from "@/assets/ot.jpeg";

const URL = "https://www.dhreeticlinics.com/services";

export const Route = createFileRoute("/services")({
  head: () => ({
    links: [{ rel: "canonical", href: URL }],
    meta: [
      { property: "og:url", content: URL },
      { title: "Medical Services – General Medicine, Gynecology, Ultrasound | Dhreeti Clinic Arrah" },
      {
        name: "description",
        content:
          "Services at Dhreeti Clinic, Maulabag, Arrah: general medicine, obstetrics and gynecology, ultrasound, 24/7 pharmacy, ECG, pathology and emergency referral support.",
      },
      { property: "og:title", content: "Medical Services — Dhreeti Clinic, Ara, Bihar" },
      {
        property: "og:description",
        content: "General medicine, gynecology, ultrasound, pharmacy and referral care under one roof in Arrah.",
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
            <ServiceCard icon={<Activity />} image={ot} title={t.services.us.title} desc={t.services.us.desc} />
            <ServiceCard icon={<Pill />} image={vaccine} title={t.services.pharm.title} desc={t.services.pharm.desc} />
            <ServiceCard icon={<Ambulance />} image={elderly} title={t.services.ref.title} desc={t.services.ref.desc} highlight />
            <ServiceCard icon={<Heart />} image={care} title={s.careTitle} desc={s.careDesc} />
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
