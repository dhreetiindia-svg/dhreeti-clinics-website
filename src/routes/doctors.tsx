import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { DoctorCard } from "@/components/site/cards";
import { useLang } from "@/lib/lang-context";
import { pageText } from "@/lib/page-i18n";
import doctorsPhoto from "@/assets/doctors.jpeg";
import drGanesh from "@/assets/dr-ganesh.jpeg";
import drPragyaSmile from "@/assets/dr-pragya-smile.jpeg";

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
          "Meet the doctors of Dhreeti Clinic, Arrah: Dr. Ganesh Pandey, Consultant Physician (MBBS, NMC 106994), and Dr. Pragya Rajesh, Consultant Obstetrician and Gynecologist (MBBS, NMC 106992).",
      },
      { property: "og:title", content: "Our Doctors — Dhreeti Clinic, Ara, Bihar" },
      {
        property: "og:description",
        content: "Dr. Ganesh Pandey (physician, MBBS) and Dr. Pragya Rajesh (obstetrics and gynecology, MBBS).",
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
        <div className="container mx-auto max-w-5xl space-y-10 px-4">
          <figure className="stage-3d mx-auto max-w-3xl overflow-hidden rounded-3xl border border-border bg-card shadow-3d">
            <img
              src={doctorsPhoto}
              alt="Dr. Ganesh Pandey (MBBS, NMC 106994) and Dr. Pragya Rajesh (MBBS, NMC 106992) at Dhreeti Clinic, Maulabag, Arrah"
              className="card-3d-img aspect-[3/2] w-full object-cover object-top"
            />
            <figcaption className="px-5 py-3 text-center text-sm text-muted-foreground">
              {t.services.gm.doctor} (MBBS, NMC 106994) &amp; {t.services.ob.doctor} (MBBS, NMC 106992)
            </figcaption>
          </figure>

          <div className="grid gap-6 md:grid-cols-2">
            <DoctorCard image={drGanesh} name={t.services.gm.doctor} specialty={s.gmSpec} desc={t.services.gm.desc} />
            <DoctorCard image={drPragyaSmile} name={t.services.ob.doctor} specialty={s.obSpec} desc={t.services.ob.desc} />
          </div>

          <div className="card-3d rounded-3xl border border-primary/20 bg-gradient-soft p-6 text-center shadow-card sm:p-8">
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">
              {lang === "hi"
                ? "महिला स्वास्थ्य, प्रसूति, स्त्री रोग एवं निःसंतानता हब"
                : lang === "ur"
                  ? "خواتین کی صحت، زچگی، امراضِ نسواں اور بانجھ پن مرکز"
                  : "Women's Health, OB-GYN, Pregnancy & Infertility Hub"}
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-muted-foreground">
              {lang === "hi"
                ? "गर्भावस्था के चरण (ANC/PNC), PCOS, मासिक धर्म, रसौली/सिस्ट, कैंसर स्क्रीनिंग और निःसंतानता की पूरी जानकारी — पूर्ण गोपनीयता व Dual-Care सहयोग के साथ।"
                : lang === "ur"
                  ? "حمل کے مراحل (ANC/PNC)، PCOS، ماہواری، رسولی/سسٹ، اسکریننگ اور بانجھ پن کی مکمل معلومات — مکمل رازداری اور مشترکہ نگہداشت کے ساتھ۔"
                  : "Explore Pregnancy Care (ANC/PNC), Gynecology (PCOS, periods, fibroids, screening) and Infertility evaluation with confidential care & dual-care physician support."}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link to="/womens-health-ara" hash="obstetrics" className="btn-3d inline-flex min-h-11 items-center rounded-xl bg-gradient-hero px-5 py-2.5 text-sm font-semibold text-white shadow-soft">
                {lang === "hi" ? "गर्भावस्था देखभाल" : lang === "ur" ? "حمل کی دیکھ بھال" : "Pregnancy Care"}
              </Link>
              <Link to="/womens-health-ara" hash="gynecology" className="btn-3d inline-flex min-h-11 items-center rounded-xl border border-primary bg-card px-5 py-2.5 text-sm font-semibold text-primary hover:bg-secondary">
                {lang === "hi" ? "स्त्री रोग" : lang === "ur" ? "امراضِ نسواں" : "Gynecology"}
              </Link>
              <Link to="/womens-health-ara" hash="infertility" className="btn-3d inline-flex min-h-11 items-center rounded-xl border border-primary bg-card px-5 py-2.5 text-sm font-semibold text-primary hover:bg-secondary">
                {lang === "hi" ? "निःसंतानता" : lang === "ur" ? "بانجھ پن" : "Infertility"}
              </Link>
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
