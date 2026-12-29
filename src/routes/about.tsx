import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, ShieldCheck } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";
import { useLang } from "@/lib/lang-context";
import { pageText } from "@/lib/page-i18n";
import doctorsPhoto from "@/assets/doctors.jpeg";

const URL = "https://www.dhreeticlinics.com/about";

export const Route = createFileRoute("/about")({
  head: () => ({
    links: [{ rel: "canonical", href: URL }],
    meta: [
      { property: "og:url", content: URL },
      { title: "About Dhreeti Clinic – Family Clinic in Maulabag, Arrah" },
      {
        name: "description",
        content:
          "About Dhreeti Clinic, Maulabag, Arrah: our mission and vision to provide reliable, affordable healthcare, and our care for patients from newborns to seniors.",
      },
      { property: "og:title", content: "About Dhreeti Clinic — Ara, Bihar" },
      {
        property: "og:description",
        content: "A family clinic in Maulabag, Arrah, with reliable and affordable healthcare since 2022.",
      },
    ],
  }),
  component: () => (
    <SiteLayout>
      <AboutPage />
    </SiteLayout>
  ),
});

function AboutPage() {
  const { lang, t } = useLang();
  const s = pageText[lang].site;
  return (
    <>
      <PageHero title={s.aboutTitle} subtitle={s.aboutSubtitle} />

      <section className="reveal py-12 sm:py-16">
        <div className="container mx-auto grid items-center gap-10 px-4 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold sm:text-4xl">{s.careTitle}</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">{t.hero.subtitle}</p>
            <p className="leading-relaxed text-muted-foreground">{s.careDesc}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/services" className="btn-3d inline-flex min-h-12 items-center rounded-xl bg-gradient-hero px-5 py-3 font-semibold text-white shadow-soft">
                {s.viewServices}
              </Link>
              <Link to="/doctors" className="btn-3d inline-flex min-h-12 items-center rounded-xl border-2 border-primary px-5 py-3 font-semibold text-primary hover:bg-secondary">
                {s.viewDoctors}
              </Link>
            </div>
          </div>
          <div className="stage-3d">
            <img src={doctorsPhoto} alt="Dr. Ganesh Pandey and Dr. Pragya Rajesh, MBBS — Dhreeti Clinic, Maulabag, Arrah" loading="lazy" className="hero-3d-frame w-full rounded-3xl aspect-[3/2] object-cover object-top shadow-3d border border-white/60" />
          </div>
        </div>
      </section>

      <section className="bg-gradient-soft py-10">
        <div className="container mx-auto grid grid-cols-1 gap-4 px-4 sm:grid-cols-3">
          {s.stats.map(([value, label]) => (
            <div key={label} className="rounded-2xl border border-border bg-card p-5 text-center shadow-card">
              <div className="text-3xl font-bold text-primary" dir="ltr">{value}</div>
              <div className="mt-1 text-sm text-muted-foreground">{label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-hero py-14 text-white sm:py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-10 text-center text-3xl font-bold sm:text-4xl">{t.mission.title}</h2>
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/20 bg-white/10 p-8">
              <Heart className="mb-4 h-10 w-10" />
              <h3 className="mb-3 text-2xl font-bold">{t.mission.mTitle}</h3>
              <p className="leading-relaxed text-white/90">{t.mission.mText}</p>
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/10 p-8">
              <ShieldCheck className="mb-4 h-10 w-10" />
              <h3 className="mb-3 text-2xl font-bold">{t.mission.vTitle}</h3>
              <p className="leading-relaxed text-white/90">{t.mission.vText}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="pt-10">
        <CtaBand />
      </div>
    </>
  );
}
