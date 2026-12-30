import { useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Calendar, Clock, MapPin, Phone, ShieldCheck } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { OpdStatus } from "@/components/site/OpdStatus";
import { useLang } from "@/lib/lang-context";
import { CLINIC } from "@/lib/page-i18n";
import drGanesh from "@/assets/dr-ganesh.jpeg";
import drPragyaSmile from "@/assets/dr-pragya-smile.jpeg";

const URL = "https://www.dhreeticlinics.com/ur";
const TITLE = "دھریتی کلینک، آرا (مولا باغ) – جنرل میڈیسن، امراضِ نسواں، نارمل ڈلیوری، الٹراساؤنڈ";
const DESCRIPTION =
  "دھریتی کلینک، مولا باغ، آرا (بھوجپور، بہار): ڈاکٹر گنیش پانڈے (MBBS) اور ڈاکٹر پرگیہ راجیش (MBBS)۔ نارمل ڈلیوری، الٹراساؤنڈ، پیتھالوجی، ECG، ڈے کیئر اور ان ہاؤس فارمیسی۔ او پی ڈی پیر–جمعہ 8–2 اور 4–6، ہفتہ–اتوار 8–12۔";

export const Route = createFileRoute("/ur")({
  head: () => ({
    links: [
      { rel: "canonical", href: URL },
      { rel: "alternate", hreflang: "en-IN", href: "https://www.dhreeticlinics.com/" },
      { rel: "alternate", hreflang: "hi-IN", href: "https://www.dhreeticlinics.com/hi" },
      { rel: "alternate", hreflang: "ur-IN", href: URL },
    ],
    meta: [
      { property: "og:url", content: URL },
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: () => (
    <SiteLayout>
      <UrduLanding />
    </SiteLayout>
  ),
});

const LINKS = [
  { href: "/ultrasound-ara?lang=ur", title: "آرا میں الٹراساؤنڈ (USG)", desc: "ڈاکٹر پرگیہ راجیش (MBBS) کے زیرِ نگرانی رازداری اور آرام کے ساتھ جانچ۔" },
  { href: "/gynecologist-normal-delivery-ara?lang=ur", title: "امراضِ نسواں اور نارمل ڈلیوری", desc: "حمل کے معائنے (ANC/PNC)، نارمل ڈلیوری اور ہائر سینٹر ریفرل ہم آہنگی۔" },
  { href: "/general-physician-ecg-ara?lang=ur", title: "جنرل فزیشن، ECG اور ڈے کیئر", desc: "ڈاکٹر گنیش پانڈے (MBBS)، BP/شوگر، ECG، TB پروگرام اور ڈے کیئر نگرانی۔" },
  { href: "/pathology-lab-tests-ara?lang=ur", title: "پیتھالوجی اور لیب ٹیسٹ", desc: "خون و پیشاب ٹیسٹ، ڈاکٹر کے ساتھ رپورٹ جائزہ اور علاقے کے مطابق ہوم کلیکشن۔" },
  { href: "/disease-and-conditions?lang=ur", title: "امراض اور صحت کے حالات گائیڈ", desc: "نزلہ، کھانسی، بخار، شوگر، BP، TB، CKD اور حمل سے متعلق آسان معلومات۔" },
  { href: "/health-guides?lang=ur", title: "صحت سے متعلق آگاہی مضامین", desc: "ڈینگی-ملیریا سے بچاؤ، ANC ٹیسٹ ٹائم لائن، روزے میں احتیاط اور TB DBT معاونت۔" },
  { href: "/careers?lang=ur", title: "آرا میں مقامی روزگار اور آسامیاں", desc: "GDA (10ویں/12ویں)، سرجنز، پیڈیاٹریشن اور تربیت یافتہ طبی عملے کے لیے مواقع۔" },
];

function UrduLanding() {
  const { setLang } = useLang();
  useEffect(() => {
    setLang("ur");
  }, [setLang]);

  return (
    <>
      <PageHero
        title="دھریتی کلینک — مولا باغ، آرا (بھوجپور، بہار)"
        subtitle="خاندان کے لیے قابلِ اعتماد اور سستی طبی خدمات: جنرل میڈیسن، زچہ و بچہ، نارمل ڈلیوری، الٹراساؤنڈ، پیتھالوجی، ECG، ڈے کیئر نگرانی اور صرف کلینک و او پی ڈی مریضوں کے لیے ان ہاؤس فارمیسی۔"
        badge={<OpdStatus />}
      />

      <section className="py-10 sm:py-14">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="flex flex-wrap gap-3">
            <a href="/book?lang=ur" className="btn-3d inline-flex min-h-12 items-center gap-2 rounded-xl bg-gradient-hero px-6 py-3 font-semibold text-white shadow-soft">
              <Calendar className="h-5 w-5" /> اپوائنٹمنٹ بک کریں
            </a>
            <a href={`tel:${CLINIC.phone1Tel}`} className="btn-3d inline-flex min-h-12 items-center gap-2 rounded-xl border-2 border-primary bg-card px-6 py-3 font-semibold text-primary" dir="ltr">
              <Phone className="h-5 w-5" /> {CLINIC.phone1}
            </a>
            <a href={CLINIC.mapsLink} target="_blank" rel="noopener noreferrer" className="btn-3d inline-flex min-h-12 items-center gap-2 rounded-xl border border-border bg-card px-6 py-3 font-semibold text-foreground">
              <MapPin className="h-5 w-5 text-primary" /> Google Maps لوکیشن
            </a>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="card-3d rounded-2xl border border-border bg-card p-6 shadow-card">
              <div className="mb-2 flex items-center gap-2 font-bold text-primary">
                <Clock className="h-5 w-5" /> او پی ڈی اوقات
              </div>
              <p className="text-sm text-foreground">پیر – جمعہ: <strong>صبح 8:00 – دوپہر 2:00 اور شام 4:00 – 6:00 بجے</strong></p>
              <p className="mt-1 text-sm text-foreground">ہفتہ – اتوار: <strong>صبح 8:00 – دوپہر 12:00 بجے</strong></p>
            </div>
            <div className="card-3d rounded-2xl border border-border bg-card p-6 shadow-card">
              <div className="mb-3 flex items-center gap-2 font-bold text-primary">
                <ShieldCheck className="h-5 w-5" /> ہمارے ڈاکٹرز (NMC رجسٹرڈ)
              </div>
              <div className="space-y-2.5">
                <div className="flex items-center gap-3">
                  <img src={drGanesh} alt="ڈاکٹر گنیش پانڈے، MBBS (NMC 106994)" loading="lazy" className="h-12 w-12 shrink-0 rounded-xl border border-primary/15 object-cover object-top" />
                  <p className="text-sm text-foreground"><strong>ڈاکٹر گنیش پانڈے، MBBS</strong> — کنسلٹنٹ فزیشن (NMC 106994)</p>
                </div>
                <div className="flex items-center gap-3">
                  <img src={drPragyaSmile} alt="ڈاکٹر پرگیہ راجیش، MBBS (NMC 106992)" loading="lazy" className="h-12 w-12 shrink-0 rounded-xl border border-primary/15 object-cover object-top" />
                  <p className="text-sm text-foreground"><strong>ڈاکٹر پرگیہ راجیش، MBBS</strong> — ماہرِ زچگی و امراضِ نسواں (NMC 106992)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="reveal bg-gradient-soft py-12 sm:py-16">
        <div className="container mx-auto max-w-5xl px-4">
          <h2 className="mb-8 text-center text-2xl font-bold sm:text-3xl">اہم خدمات اور گائیڈ (اردو میں)</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {LINKS.map((item) => (
              <Link key={item.href} to={item.href} className="card-3d group flex items-start justify-between gap-4 rounded-2xl border border-border bg-card p-5 shadow-card">
                <div>
                  <h3 className="font-bold text-foreground group-hover:text-primary">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
                </div>
                <ArrowRight className="mt-1 h-5 w-5 shrink-0 rotate-180 text-primary transition-transform group-hover:-translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
