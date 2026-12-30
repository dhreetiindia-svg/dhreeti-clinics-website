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

const URL = "https://www.dhreeticlinics.com/hi";
const TITLE = "धृति क्लीनिक, आरा (मौलाबाग) – जनरल मेडिसिन, स्त्री रोग, नॉर्मल डिलीवरी, अल्ट्रासाउंड";
const DESCRIPTION =
  "धृति क्लीनिक, मौलाबाग, आरा (भोजपुर, बिहार): डॉ. गणेश पांडेय (MBBS) और डॉ. प्रज्ञा राजेश (MBBS)। नॉर्मल डिलीवरी, अल्ट्रासाउंड, पैथोलॉजी, ECG, डे-केयर और इन-हाउस फ़ार्मेसी। OPD सोम–शुक्र 8–2 व 4–6, शनि–रवि 8–12।";

export const Route = createFileRoute("/hi")({
  head: () => ({
    links: [
      { rel: "canonical", href: URL },
      { rel: "alternate", hreflang: "en-IN", href: "https://www.dhreeticlinics.com/" },
      { rel: "alternate", hreflang: "hi-IN", href: URL },
      { rel: "alternate", hreflang: "ur-IN", href: "https://www.dhreeticlinics.com/ur" },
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
      <HindiLanding />
    </SiteLayout>
  ),
});

const LINKS = [
  { href: "/ultrasound-ara?lang=hi", title: "आरा में अल्ट्रासाउंड (USG)", desc: "डॉ. प्रज्ञा राजेश (MBBS) द्वारा गोपनीयता व आराम के साथ जाँच।" },
  { href: "/gynecologist-normal-delivery-ara?lang=hi", title: "स्त्री रोग और नॉर्मल डिलीवरी", desc: "गर्भावस्था जाँच (ANC/PNC), सामान्य प्रसव और हायर सेंटर रेफ़रल समन्वय।" },
  { href: "/general-physician-ecg-ara?lang=hi", title: "जनरल फ़िज़िशियन, ECG और डे-केयर", desc: "डॉ. गणेश पांडेय (MBBS), BP/शुगर, ECG, TB कार्यक्रम और डे-केयर निगरानी।" },
  { href: "/pathology-lab-tests-ara?lang=hi", title: "पैथोलॉजी और लैब जाँच", desc: "खून व पेशाब जाँच, डॉक्टरी रिपोर्ट समीक्षा और इलाके अनुसार होम कलेक्शन।" },
  { href: "/disease-and-conditions?lang=hi", title: "रोग और स्वास्थ्य स्थितियाँ गाइड", desc: "सर्दी, खांसी, बुखार, शुगर, BP, TB, CKD और गर्भावस्था की सरल जानकारी।" },
  { href: "/health-guides?lang=hi", title: "स्वास्थ्य जागरूकता लेख", desc: "डेंगू-मलेरिया बचाव, ANC टेस्ट टाइमलाइन, उपवास में सावधानी और TB DBT मदद।" },
  { href: "/careers?lang=hi", title: "आरा में स्थानीय रोजगार व रिक्तियाँ", desc: "GDA (10वीं/12वीं), सर्जन, पीडियाट्रिशियन व प्रशिक्षित मेडिकल स्टाफ़ के लिए अवसर।" },
];

function HindiLanding() {
  const { setLang } = useLang();
  useEffect(() => {
    setLang("hi");
  }, [setLang]);

  return (
    <>
      <PageHero
        title="धृति क्लीनिक — मौलाबाग, आरा (भोजपुर, बिहार)"
        subtitle="परिवार के लिए विश्वसनीय एवं किफ़ायती स्वास्थ्य सेवा: जनरल मेडिसिन, स्त्री एवं प्रसूति रोग, नॉर्मल डिलीवरी, अल्ट्रासाउंड, पैथोलॉजी, ECG, डे-केयर निगरानी और केवल क्लीनिक व OPD मरीज़ों के लिए इन-हाउस फ़ार्मेसी।"
        badge={<OpdStatus />}
      />

      <section className="py-10 sm:py-14">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="flex flex-wrap gap-3">
            <a href="/book?lang=hi" className="btn-3d inline-flex min-h-12 items-center gap-2 rounded-xl bg-gradient-hero px-6 py-3 font-semibold text-white shadow-soft">
              <Calendar className="h-5 w-5" /> अपॉइंटमेंट बुक करें
            </a>
            <a href={`tel:${CLINIC.phone1Tel}`} className="btn-3d inline-flex min-h-12 items-center gap-2 rounded-xl border-2 border-primary bg-card px-6 py-3 font-semibold text-primary">
              <Phone className="h-5 w-5" /> {CLINIC.phone1}
            </a>
            <a href={CLINIC.mapsLink} target="_blank" rel="noopener noreferrer" className="btn-3d inline-flex min-h-12 items-center gap-2 rounded-xl border border-border bg-card px-6 py-3 font-semibold text-foreground">
              <MapPin className="h-5 w-5 text-primary" /> Google Maps लोकेशन
            </a>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="card-3d rounded-2xl border border-border bg-card p-6 shadow-card">
              <div className="mb-2 flex items-center gap-2 font-bold text-primary">
                <Clock className="h-5 w-5" /> OPD समय
              </div>
              <p className="text-sm text-foreground">सोमवार – शुक्रवार: <strong>सुबह 8:00 – दोपहर 2:00 और शाम 4:00 – 6:00 बजे</strong></p>
              <p className="mt-1 text-sm text-foreground">शनिवार – रविवार: <strong>सुबह 8:00 – दोपहर 12:00 बजे</strong></p>
            </div>
            <div className="card-3d rounded-2xl border border-border bg-card p-6 shadow-card">
              <div className="mb-3 flex items-center gap-2 font-bold text-primary">
                <ShieldCheck className="h-5 w-5" /> हमारे डॉक्टर (NMC पंजीकृत)
              </div>
              <div className="space-y-2.5">
                <div className="flex items-center gap-3">
                  <img src={drGanesh} alt="डॉ. गणेश पांडेय, MBBS (NMC 106994)" loading="lazy" className="h-12 w-12 shrink-0 rounded-xl border border-primary/15 object-cover object-top" />
                  <p className="text-sm text-foreground"><strong>डॉ. गणेश पांडेय, MBBS</strong> — कंसल्टेंट फ़िज़िशियन (NMC 106994)</p>
                </div>
                <div className="flex items-center gap-3">
                  <img src={drPragyaSmile} alt="डॉ. प्रज्ञा राजेश, MBBS (NMC 106992)" loading="lazy" className="h-12 w-12 shrink-0 rounded-xl border border-primary/15 object-cover object-top" />
                  <p className="text-sm text-foreground"><strong>डॉ. प्रज्ञा राजेश, MBBS</strong> — प्रसूति एवं स्त्री रोग विशेषज्ञ (NMC 106992)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="reveal bg-gradient-soft py-12 sm:py-16">
        <div className="container mx-auto max-w-5xl px-4">
          <h2 className="mb-8 text-center text-2xl font-bold sm:text-3xl">प्रमुख सेवाएँ और गाइड (हिंदी में)</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {LINKS.map((item) => (
              <Link key={item.href} to={item.href} className="card-3d group flex items-start justify-between gap-4 rounded-2xl border border-border bg-card p-5 shadow-card">
                <div>
                  <h3 className="font-bold text-foreground group-hover:text-primary">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
                </div>
                <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
