import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { DoctorCard } from "@/components/site/cards";
import { useLang } from "@/lib/lang-context";
import { pageText } from "@/lib/page-i18n";
import doctorsPhoto from "@/assets/doctors.jpeg";

const URL = "https://www.dhreeticlinics.com/doctors";

export const Route = createFileRoute("/doctors")({
  head: () => ({
    links: [{ rel: "canonical", href: URL }],
    meta: [
      { property: "og:url", content: URL },
      { title: "Our Doctors – Dr. Ganesh Pandey & Dr. Pragya Rajesh | Dhreeti Clinic Arrah" },
      {
        name: "description",
        content:
          "Meet the doctors of Dhreeti Clinic, Arrah: Dr. Ganesh Pandey, Consultant Physician (MBBS), and Dr. Pragya Rajesh, Consultant Obstetrician and Gynecologist (MBBS).",
      },
      { property: "og:title", content: "Our Doctors — Dhreeti Clinic, Ara, Bihar" },
      {
        property: "og:description",
        content: "Dr. Ganesh Pandey (physician) and Dr. Pragya Rajesh (obstetrics and gynecology), both MBBS.",
      },
    ],
  }),
  component: () => (
    <SiteLayout>
      <DoctorsPage />
    </SiteLayout>
  ),
});

function DoctorsPage() {
  const { lang, t } = useLang();
  const s = pageText[lang].site;
  return (
    <>
      <PageHero title={s.doctorsTitle} subtitle={s.doctorsSubtitle} />
      <section className="py-12 sm:py-16">
        <div className="container mx-auto max-w-5xl px-4">
          <img
            src={doctorsPhoto}
            alt="Dr. Ganesh Pandey and Dr. Pragya Rajesh"
            className="mb-8 w-full rounded-3xl object-cover shadow-soft"
          />
          <div className="grid gap-6 md:grid-cols-2">
            <DoctorCard name={t.services.gm.doctor} specialty={s.gmSpec} desc={t.services.gm.desc} />
            <DoctorCard name={t.services.ob.doctor} specialty={s.obSpec} desc={t.services.ob.desc} />
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
