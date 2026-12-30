import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Phone, MapPin, Stethoscope, Baby, Activity,
  Calendar, FlaskConical, Clock, ShieldCheck, Heart, Star,
} from "lucide-react";
import { useLang } from "@/lib/lang-context";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ServiceCard, DoctorCard } from "@/components/site/cards";
import { OpdStatus } from "@/components/site/OpdStatus";
import { CLINIC, pageText } from "@/lib/page-i18n";
import logo from "@/assets/logo.png";
import baby from "@/assets/baby.jpeg";
import doctorsPhoto from "@/assets/doctors.jpeg";
import vaccine from "@/assets/vaccine.jpeg";
import ultrasound from "@/assets/ultrasound.jpeg";
import drGanesh from "@/assets/dr-ganesh.jpeg";
import drPragyaSmile from "@/assets/dr-pragya-smile.jpeg";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://www.dhreeticlinics.com/" }],
    meta: [
      { property: "og:url", content: "https://www.dhreeticlinics.com/" },
      { title: "Dhreeti Clinic Arrah – Physician, Gynecologist, Ultrasound" },
      { name: "description", content: "Dhreeti Clinic, Maulabag, Arrah: MBBS physician & gynecologist, normal delivery, day care, ultrasound, pathology & ECG. OPD Mon–Fri 8–2 & 4–6 PM, Sat–Sun 8–12 PM. Call 99015 15300." },
      { property: "og:title", content: "Dhreeti Clinic — Ara, Bihar" },
      { property: "og:description", content: "Healthcare in Maulabag, Arrah: physician, gynecologist, normal delivery, day care, ultrasound, pathology & ECG. Call 99015 15300." },
      { property: "og:image", content: "https://www.dhreeticlinics.com/og-image.png" },
    ],
  }),
  component: () => (
    <SiteLayout>
      <Page />
    </SiteLayout>
  ),
});

function Page() {
  const { lang, t } = useLang();
  const hf = pageText[lang].homeFeedback;
  const st = pageText[lang].site;

  return (
    <>
      {/* HERO */}
      <section id="home" className="relative overflow-hidden bg-gradient-soft">
        <div aria-hidden className="anim-orb pointer-events-none absolute -top-28 -end-24 h-96 w-96 rounded-full bg-gradient-hero opacity-20 blur-3xl" />
        <div aria-hidden className="anim-orb-slow pointer-events-none absolute -bottom-24 -start-24 h-80 w-80 rounded-full bg-primary-glow opacity-15 blur-3xl" />
        <div className="container relative mx-auto px-4 py-12 sm:py-20 grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-6 anim-fade-up">
            <div className="flex flex-wrap items-center gap-3">
              <div className="glass-card inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-secondary-foreground text-xs font-semibold">
                <ShieldCheck className="h-4 w-4 text-primary" /> Est. 2022 · Ara, Bhojpur
              </div>
              <OpdStatus />
            </div>
            <h1 className="anim-fade-delay-1 text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              {t.hero.title}
            </h1>
            <p className="anim-fade-delay-2 text-base sm:text-lg text-muted-foreground max-w-xl">{t.hero.subtitle}</p>
            <div className="anim-fade-delay-2 flex flex-col sm:flex-row gap-3">
              <a href="/book" className="btn-3d bg-gradient-hero text-white font-semibold px-6 py-4 rounded-xl shadow-soft min-h-12 inline-flex items-center justify-center gap-2">
                <Calendar className="h-5 w-5" /> {t.hero.cta1}
              </a>
              <a href="tel:+919901515300" className="btn-3d bg-card border-2 border-primary text-primary font-semibold px-6 py-4 rounded-xl min-h-12 inline-flex items-center justify-center gap-2">
                <Phone className="h-5 w-5" /> {t.hero.cta2}
              </a>
            </div>
            <div className="flex items-center gap-6 pt-4">
              {st.stats.map(([value, label], i) => (
                <div key={label} className="flex items-center gap-6">
                  {i > 0 && <div className="h-10 w-px bg-border" />}
                  <div>
                    <div className="text-2xl font-bold text-primary" dir="ltr">{value}</div>
                    <div className="text-xs text-muted-foreground">{label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="stage-3d relative">
            <div className="hero-3d-frame">
              <div className="absolute -inset-4 bg-gradient-hero rounded-3xl blur-2xl opacity-25" />
              <img src={doctorsPhoto} alt="Dr. Ganesh Pandey and Dr. Pragya Rajesh, MBBS — Dhreeti Clinic, Maulabag, Arrah" className="relative rounded-3xl shadow-3d w-full aspect-[4/3] object-cover object-top border border-white/60" />
              <div className="hero-3d-badge absolute -bottom-5 start-5 rounded-2xl p-3 flex items-center gap-2.5">
                <img src={logo} alt="Dhreeti Clinic logo" width={40} height={40} className="h-10 w-10" />
                <div>
                  <div className="text-xs text-muted-foreground">Dhreeti Clinic</div>
                  <div className="text-sm font-bold text-primary">Maulabag, Ara</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACTION CENTER */}
      <section className="reveal py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">{t.actionCenter.title}</h2>
            <p className="text-muted-foreground mt-2">{t.actionCenter.subtitle}</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            <ActionCard icon={<Calendar className="h-7 w-7" />} title={t.actions.appointment} desc={t.actions.appointmentDesc} href="/book" />
            <ActionCard icon={<FlaskConical className="h-7 w-7" />} title={t.actions.lab} desc={t.actions.labDesc} href="https://wa.me/919901515300?text=I%20want%20to%20book%20a%20Blood%2FUrine%20test" />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="reveal py-16 sm:py-20 bg-gradient-soft">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">{t.services.title}</h2>
            <p className="text-muted-foreground mt-3">{t.services.subtitle}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <ServiceCard icon={<Stethoscope />} image={vaccine} title={t.services.gm.title} doctor={t.services.gm.doctor} desc={t.services.gm.desc} />
            <ServiceCard icon={<Baby />} image={baby} title={t.services.ob.title} doctor={t.services.ob.doctor} desc={t.services.ob.desc} />
            <ServiceCard icon={<Activity />} image={ultrasound} title={t.services.us.title} desc={t.services.us.desc} />
          </div>
          <div className="mt-8 text-center">
            <Link to="/services" className="inline-flex min-h-12 items-center rounded-xl border-2 border-primary bg-card px-6 py-3 font-semibold text-primary transition-colors hover:bg-secondary">
              {st.viewServices}
            </Link>
          </div>
        </div>
      </section>

      {/* DOCTORS */}
      <section id="doctors" className="reveal py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-foreground mb-12">{st.doctorsTitle}</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <DoctorCard image={drGanesh} name={t.services.gm.doctor} specialty={st.gmSpec} desc={t.services.gm.desc} />
            <DoctorCard image={drPragyaSmile} name={t.services.ob.doctor} specialty={st.obSpec} desc={t.services.ob.desc} />
          </div>
          <div className="mt-8 text-center">
            <Link to="/doctors" className="inline-flex min-h-12 items-center rounded-xl border-2 border-primary bg-card px-6 py-3 font-semibold text-primary transition-colors hover:bg-secondary">
              {st.viewDoctors}
            </Link>
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section id="about" className="reveal py-16 sm:py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">{t.mission.title}</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <div className="bg-white/10 rounded-2xl p-8 border border-white/20">
              <Heart className="h-10 w-10 mb-4" />
              <h3 className="text-2xl font-bold mb-3">{t.mission.mTitle}</h3>
              <p className="text-white/90 leading-relaxed">{t.mission.mText}</p>
            </div>
            <div className="bg-white/10 rounded-2xl p-8 border border-white/20">
              <ShieldCheck className="h-10 w-10 mb-4" />
              <h3 className="text-2xl font-bold mb-3">{t.mission.vTitle}</h3>
              <p className="text-white/90 leading-relaxed">{t.mission.vText}</p>
            </div>
          </div>
          <div className="mt-8 text-center">
            <Link to="/about" className="inline-flex min-h-12 items-center rounded-xl border-2 border-white px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10">
              {st.aboutLink}
            </Link>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="reveal py-16 sm:py-20">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">{t.contact.title}</h2>
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-secondary text-primary inline-flex items-center justify-center shrink-0">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-semibold">Address</div>
                  <p className="text-muted-foreground">{t.contact.address}</p>
                  <a href={CLINIC.mapsLink} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold text-sm mt-1 inline-block">Open in Google Maps →</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-secondary text-primary inline-flex items-center justify-center shrink-0">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-semibold">{t.contact.callUs}</div>
                  <a href={`tel:${CLINIC.phone1Tel}`} className="block text-primary font-semibold">{CLINIC.phone1}</a>
                  <a href={`tel:${CLINIC.phone2Tel}`} className="block text-primary font-semibold">{CLINIC.phone2}</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-secondary text-primary inline-flex items-center justify-center shrink-0">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-semibold">Hours</div>
                  <p className="text-muted-foreground">OPD: Mon – Fri 8 AM – 2 PM &amp; 4 PM – 6 PM</p>
                  <p className="text-muted-foreground">Sat &amp; Sun: 8 AM – 12 PM</p>
                </div>
              </div>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-card min-h-[320px] border border-border">
            <iframe
              title="Dhreeti Clinic location"
              src={CLINIC.mapsEmbed}
              className="w-full h-full min-h-[320px] border-0"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </section>

      {/* FEEDBACK */}
      <section id="feedback" className="reveal bg-gradient-soft py-14 sm:py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 rounded-2xl border border-border bg-card p-8 text-center shadow-card">
            <div className="flex gap-1" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-7 w-7 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">{hf.title}</h2>
            <p className="max-w-xl text-muted-foreground">{hf.text}</p>
            <Link
              to="/patient-feedback"
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-gradient-hero px-6 py-3 font-semibold text-white shadow-soft transition-transform hover:-translate-y-0.5"
            >
              {hf.button}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function ActionCard({ icon, title, desc, onClick, href }: { icon: React.ReactNode; title: string; desc: string; onClick?: () => void; href?: string }) {
  const cls = "card-3d group flex items-start gap-4 p-5 rounded-2xl bg-card border border-border shadow-card text-start min-h-20 w-full";
  const inner = (
    <>
      <div className="icon-3d h-14 w-14 rounded-xl bg-gradient-hero text-white inline-flex items-center justify-center shrink-0 shadow-soft">{icon}</div>
      <div>
        <div className="font-bold text-base sm:text-lg text-foreground">{title}</div>
        <div className="text-sm text-muted-foreground mt-0.5">{desc}</div>
      </div>
    </>
  );
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>;
  return <button onClick={onClick} className={cls}>{inner}</button>;
}
