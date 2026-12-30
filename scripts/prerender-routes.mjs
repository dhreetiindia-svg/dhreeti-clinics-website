// Generates route-specific static HTML files in dist/<route>/index.html after `vite build`.
// Gives Google, AI crawlers (GPTBot, ClaudeBot, PerplexityBot), and social link scrapers
// the real title, meta description, canonical URL, Open Graph tags, JSON-LD schema, and
// semantic fallback content for every route — with zero extra dependencies.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const distDir = join(root, "dist");
const templatePath = join(distDir, "index.html");

if (!existsSync(templatePath)) {
  console.error("[prerender] ERROR: dist/index.html not found. Run `vite build` first.");
  process.exit(1);
}

const template = readFileSync(templatePath, "utf8");
const SITE = "https://www.dhreeticlinics.com";
const NAV = `<nav><a href="/">Home</a> · <a href="/about">About</a> · <a href="/services">Services</a> · <a href="/doctors">Doctors</a> · <a href="/disease-and-conditions">Conditions</a> · <a href="/patient-visitor-guide">Patient Guide</a> · <a href="/faq">FAQ</a> · <a href="/careers">Careers</a> · <a href="/contact">Contact</a></nav>`;
const FOOTER_INFO = `<p>Address: Near D.E.O. Office, Maulabag, Ara (Arrah), Bhojpur, Bihar — 802301.<br />Phone: +91 99015 15300, +91 92797 97955.<br />Email: dhreeti.india@gmail.com<br />OPD Hours: Mon – Fri 8 AM – 2 PM &amp; 4 PM – 6 PM, Sat &amp; Sun 8 AM – 12 PM.</p><p><a href="/privacy-policy">Privacy Policy</a> · <a href="/medical-disclaimer">Medical Disclaimer</a></p>`;

const FAQ_ITEMS = [
  {
    q: "What are the OPD timings?",
    a: "OPD is open Monday to Friday from 8 AM to 2 PM and 4 PM to 6 PM, and on Saturday and Sunday from 8 AM to 12 noon. Emergencies and appointments are handled as they arise.",
  },
  {
    q: "Where is the clinic?",
    a: "Near D.E.O. Office, Maulabag, Ara, Bhojpur, Bihar 802301.",
  },
  {
    q: "Which doctors are available at the clinic?",
    a: "Dr. Ganesh Pandey (MBBS, Consultant Physician, NMC Reg. No. 106994) and Dr. Pragya Rajesh (MBBS, Consultant Obstetrician and Gynecologist, NMC Reg. No. 106992).",
  },
  {
    q: "What services and tests are available?",
    a: "General medicine, obstetrics and gynecology, normal delivery, ultrasound (conducted by Dr. Pragya Rajesh), pathology, ECG, day care (observation with discharge when satisfactory, or referral to a higher centre if needed), and an in-house pharmacy strictly for clinic and OPD patients.",
  },
  {
    q: "Can I get the medicines prescribed at the clinic from the clinic itself?",
    a: "Yes. Our in-house pharmacy dispenses medicines strictly for our clinic and OPD patients on a valid prescription from a registered doctor. We do not offer online pharmacy sales or online medicine transactions.",
  },
  {
    q: "Does the clinic run the government TB programme?",
    a: "Yes. The clinic takes part in the government TB programme, including direct benefit transfer support for patients. Please ask at the reception for details.",
  },
  {
    q: "Is OPD registration linked with ABHA?",
    a: "Yes. Please bring your ABHA ID if you have one and tell the reception.",
  },
];

const CONDITIONS_LIST = [
  "Common Cold",
  "Cough",
  "Fever",
  "Antenatal Care (ANC)",
  "Postnatal Care (PNC)",
  "Normal Delivery: Guidance & Referral Coordination",
  "Diabetes (Sugar)",
  "Hypertension (High Blood Pressure)",
  "Tuberculosis (TB)",
  "Chronic Kidney Disease (CKD)",
];

const CONDITIONS_FAQ = [
  {
    q: "When should I book a routine check-up, and when should I come urgently?",
    a: "Book a routine visit for check-ups, screening, antenatal/postnatal visits, and follow-up of long-term conditions. Come urgently if symptoms worsen or fever lasts more than 2 to 3 days. For red-flag emergencies, call 112 or go to the nearest emergency centre first.",
  },
  {
    q: "Do I need antibiotics for a cold, cough or fever?",
    a: "Not usually. Most colds, coughs and fevers are viral, and antibiotics do not work against viruses. A doctor will prescribe an antibiotic only when clinically required.",
  },
  {
    q: "Is TB curable?",
    a: "Yes. TB is curable when the full course of medicines is taken regularly as advised, usually at least 6 months.",
  },
  {
    q: "My BP or sugar is normal now. Can I stop my medicines?",
    a: "Please do not stop on your own. Normal readings usually mean that the medicines are working. Always consult your doctor before changing treatment.",
  },
];

const ROUTES = [
  {
    slug: "about",
    title: "About Dhreeti Clinic – Family Clinic in Maulabag, Arrah",
    description:
      "About Dhreeti Clinic, Maulabag, Arrah: our mission and vision to provide reliable, affordable healthcare since 2022.",
    body: `<h1>About Dhreeti Clinic</h1><p>Dhreeti Clinic is a family medical clinic in Maulabag, Ara (Arrah), Bhojpur, Bihar, operated by Dhreeti Healthcare and Research Private Limited since 2022.</p><h2>Mission &amp; Vision</h2><p>Our mission is to provide reliable and affordable healthcare services accessible to all sections of society, strengthening basic healthcare and timely care during the medical Golden Hour.</p>`,
  },
  {
    slug: "services",
    title: "Medical Services – General Medicine, Gynecology, Ultrasound | Dhreeti Clinic Arrah",
    description:
      "Services at Dhreeti Clinic, Maulabag, Arrah: general medicine, obstetrics and gynecology, normal delivery, ultrasound, ECG, pathology, day care and emergency referral support.",
    body: `<h1>Our Medical Services</h1><ul><li><strong>General Medicine:</strong> Dr. Ganesh Pandey (MBBS, NMC Reg. No. 106994)</li><li><strong>Obstetrics &amp; Gynecology &amp; Normal Delivery:</strong> Dr. Pragya Rajesh (MBBS, NMC Reg. No. 106992)</li><li><strong>Ultrasound (USG):</strong> Conducted by Dr. Pragya Rajesh</li><li><strong>Pathology &amp; Lab Tests:</strong> Blood, urine and diagnostic investigations</li><li><strong>ECG:</strong> Cardiac tracing performed at the clinic</li><li><strong>Day Care Facility:</strong> Observation during the day; discharged if satisfactory, or referred to a higher centre when needed</li><li><strong>In-House Pharmacy:</strong> Prescription medicines strictly for clinic and OPD patients only (no online pharmacy sales)</li></ul>`,
  },
  {
    slug: "doctors",
    title: "Our Doctors – Dr. Ganesh Pandey & Dr. Pragya Rajesh | Dhreeti Clinic Arrah",
    description:
      "Meet the doctors of Dhreeti Clinic, Arrah: Dr. Ganesh Pandey, Consultant Physician (MBBS, NMC 106994), and Dr. Pragya Rajesh, Consultant Obstetrician and Gynecologist (MBBS, NMC 106992).",
    body: `<h1>Our Doctors</h1><ul><li><strong>Dr. Ganesh Pandey, MBBS</strong> — Consultant Physician, NMC Reg. No. 106994. General medicine and family primary care.</li><li><strong>Dr. Pragya Rajesh, MBBS</strong> — Consultant Obstetrician and Gynecologist, NMC Reg. No. 106992. Women's health, maternity care, normal delivery and ultrasonography.</li></ul>`,
  },
  {
    slug: "contact",
    title: "Contact Dhreeti Clinic – Address, Phone, OPD Timings | Maulabag, Arrah",
    description:
      "Contact Dhreeti Clinic, near D.E.O. Office, Maulabag, Arrah, Bihar 802301. Call 99015 15300 or 92797 97955. OPD Mon–Fri 8 AM–2 PM & 4–6 PM, Sat–Sun 8 AM–12 PM.",
    body: `<h1>Contact Dhreeti Clinic</h1><p>Visit, call or message Dhreeti Clinic in Maulabag, Ara (Arrah), Bhojpur, Bihar 802301.</p><p><strong>Map:</strong> <a href="https://www.google.com/maps?cid=4666418021174510571">Open in Google Maps</a></p>`,
  },
  {
    slug: "patient-visitor-guide",
    title: "Patient & Visitor Guide – Timings, What to Bring | Dhreeti Clinic Arrah",
    description:
      "Plan your visit to Dhreeti Clinic, Maulabag, Arrah: OPD timings (Mon–Fri 8–2 & 4–6 PM, Sat–Sun 8–12 PM), what to bring, normal delivery, day care and in-house pharmacy.",
    body: `<h1>Patient &amp; Visitor Guide</h1><h2>OPD Timings</h2><ul><li>Monday – Friday: 8 AM – 2 PM &amp; 4 PM – 6 PM</li><li>Saturday &amp; Sunday: 8 AM – 12 noon</li></ul><h2>What to Bring</h2><ul><li>Aadhaar card and linked mobile number</li><li>ABHA ID, if available</li><li>Previous prescriptions, reports and scans</li></ul><h2>Facilities</h2><p>General Medicine, Obstetrics &amp; Gynecology, Normal Delivery, Ultrasound, Pathology, ECG, Day Care (observation with discharge when satisfactory, or referral to a higher centre when needed), and In-house Pharmacy strictly for clinic and OPD patients (no online pharmacy sales).</p>`,
  },
  {
    slug: "faq",
    title: "FAQ – OPD Timings, Appointments, Services | Dhreeti Clinic Arrah",
    description:
      "Answers about Dhreeti Clinic, Maulabag, Arrah: OPD timings, booking, doctors, normal delivery, day care, ultrasound, pathology, ECG, in-house pharmacy and TB programme.",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map((i) => ({
        "@type": "Question",
        name: i.q,
        acceptedAnswer: { "@type": "Answer", text: i.a },
      })),
    },
    body: `<h1>Frequently Asked Questions</h1>${FAQ_ITEMS.map((i) => `<h2>${escHtml(i.q)}</h2><p>${escHtml(i.a)}</p>`).join("")}`,
  },
  {
    slug: "disease-and-conditions",
    title: "Disease and Conditions | Dhreeti Clinic",
    description:
      "Medical education guide from Dhreeti Clinic, Arrah: cold, cough, fever, ANC, PNC, normal delivery, TB, diabetes, hypertension and CKD. Symptoms, care and warning signs.",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "MedicalWebPage",
          name: "Disease and Conditions | Dhreeti Clinic",
          url: `${SITE}/disease-and-conditions`,
          description:
            "Medical education guide from Dhreeti Clinic, Arrah: cold, cough, fever, ANC, PNC, normal delivery, TB, diabetes, hypertension and CKD.",
          inLanguage: "en-IN",
          dateModified: "2026-12-29",
          reviewedBy: [
            { "@type": "Physician", "@id": `${SITE}/#dr-ganesh-pandey`, name: "Dr. Ganesh Pandey" },
            { "@type": "Physician", "@id": `${SITE}/#dr-pragya-rajesh`, name: "Dr. Pragya Rajesh" },
          ],
          audience: { "@type": "MedicalAudience", audienceType: "Patient" },
          about: CONDITIONS_LIST.map((name) => ({ "@type": "MedicalCondition", name })),
          publisher: { "@type": "MedicalClinic", name: "Dhreeti Clinic", url: `${SITE}/` },
        },
        {
          "@type": "FAQPage",
          mainEntity: CONDITIONS_FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        },
      ],
    },
    body: `<h1>Disease and Conditions</h1><p>Medically reviewed by Dr. Ganesh Pandey, MBBS (NMC 106994) and Dr. Pragya Rajesh, MBBS (NMC 106992). Last updated: December 2026. General education only — does not replace an in-person consultation. For emergencies call 112.</p><ul>${CONDITIONS_LIST.map((c) => `<li>${escHtml(c)}</li>`).join("")}</ul><h2>Frequently Asked Questions</h2>${CONDITIONS_FAQ.map((f) => `<h3>${escHtml(f.q)}</h3><p>${escHtml(f.a)}</p>`).join("")}`,
  },
  {
    slug: "careers",
    title: "Careers & Vacancies in Arrah | Dhreeti Clinic",
    description:
      "Local healthcare jobs and vacancies at Dhreeti Clinic, Maulabag, Arrah: General Duty Assistant (10th/12th pass), General Surgeon, Pediatrician, OB-GYN Surgeon and other trained medical professionals.",
    body: `<h1>Careers &amp; Vacancies in Arrah — Dhreeti Clinic</h1><p>Our mission is to build local healthcare opportunities in Arrah and Bhojpur so more people can work close to home and care for their senior-citizen parents and families.</p><ul><li><strong>General Duty Assistant (GDA)</strong> — 10th or 12th pass</li><li><strong>General Surgeon</strong></li><li><strong>Pediatrician</strong></li><li><strong>Obstetric &amp; Gynecological Surgeon</strong></li><li><strong>Other Trained Medical Professionals</strong> (nurses, lab technicians, pharmacists, paramedics)</li></ul>`,
  },
  {
    slug: "patient-feedback",
    title: "Share Your Feedback | Dhreeti Clinic Arrah",
    description:
      "Tell Dhreeti Clinic, Maulabag, Arrah how your visit went. Your feedback is sent directly to the clinic team on WhatsApp.",
    body: `<h1>Share Your Feedback</h1><p>Tell Dhreeti Clinic, Maulabag, Arrah how your visit went. Your feedback opens in WhatsApp and is not stored on this website.</p>`,
  },
  {
    slug: "privacy-policy",
    title: "Privacy Policy | Dhreeti Clinic, Arrah",
    description:
      "Privacy Policy for Dhreeti Clinic (Dhreeti Healthcare and Research Private Limited), Maulabag, Arrah: WhatsApp-based forms, GA4 measurement, and in-house pharmacy notice.",
    body: `<h1>Privacy Policy</h1><p>Last updated: 29 December 2026. This website does not store patient records or form submissions on its servers; appointment, feedback, and careers forms open directly in WhatsApp. Google Analytics 4 (GA4) is used for general traffic measurement. Our in-house pharmacy serves clinic and OPD patients only — no online pharmacy sales.</p>`,
  },
  {
    slug: "medical-disclaimer",
    title: "Medical Disclaimer | Dhreeti Clinic, Arrah",
    description:
      "Medical disclaimer and NMC-compliant information notice for Dhreeti Clinic, Maulabag, Arrah: educational purpose only, emergencies (112), service scope and in-house pharmacy policy.",
    body: `<h1>Medical Disclaimer</h1><p>Last updated: 29 December 2026. Content on this website is for general education only and does not replace an in-person consultation, diagnosis, or emergency care. In emergencies, call 112 or go to the nearest hospital immediately. Both consulting doctors — Dr. Ganesh Pandey (NMC 106994) and Dr. Pragya Rajesh (NMC 106992) — hold the MBBS degree.</p>`,
  },
  {
    slug: "ultrasound-ara",
    title: "Ultrasound (USG) in Arrah – Conducted by Dr. Pragya Rajesh | Dhreeti Clinic",
    description:
      "Ultrasound (USG) scans at Dhreeti Clinic, Maulabag, Arrah conducted by Dr. Pragya Rajesh (MBBS, NMC 106992) with privacy and care. OPD Mon–Fri 8–2 & 4–6 PM, Sat–Sun 8–12 PM.",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "MedicalWebPage",
          name: "Ultrasound (USG) in Arrah – Conducted by Dr. Pragya Rajesh | Dhreeti Clinic",
          url: `${SITE}/ultrasound-ara`,
          inLanguage: "en-IN",
          dateModified: "2026-12-29",
          reviewedBy: [{ "@type": "Physician", "@id": `${SITE}/#dr-pragya-rajesh`, name: "Dr. Pragya Rajesh" }],
          about: { "@type": "DiagnosticProcedure", name: "Ultrasonography (USG)" },
          publisher: { "@type": "MedicalClinic", "@id": `${SITE}/#clinic`, name: "Dhreeti Clinic" },
        },
        {
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Who conducts ultrasound scans at Dhreeti Clinic, Arrah?", acceptedAnswer: { "@type": "Answer", text: "All ultrasound examinations at Dhreeti Clinic are conducted strictly by Dr. Pragya Rajesh, MBBS (NMC Reg. No. 106992), ensuring patient privacy, confidentiality, and comfort." } },
            { "@type": "Question", name: "What are the clinic timings for ultrasound enquiries and appointments?", acceptedAnswer: { "@type": "Answer", text: "OPD hours: Mon–Fri 8 AM–2 PM & 4–6 PM; Sat–Sun 8 AM–12 noon. Call +91 99015 15300 to confirm slot availability." } },
          ],
        },
      ],
    },
    body: `<h1>Ultrasound (USG) in Maulabag, Arrah</h1><p>Ultrasound examinations at Dhreeti Clinic are conducted strictly by Dr. Pragya Rajesh, MBBS (NMC Reg. No. 106992), ensuring privacy, confidentiality, and comfort.</p>`,
  },
  {
    slug: "gynecologist-normal-delivery-ara",
    title: "Obstetrics, Gynecology & Normal Delivery in Arrah | Dhreeti Clinic",
    description:
      "Women's health, antenatal & postnatal care, and normal delivery at Dhreeti Clinic, Maulabag, Arrah with Dr. Pragya Rajesh (MBBS, NMC 106992). Referral coordination when needed.",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "MedicalWebPage",
          name: "Obstetrics, Gynecology & Normal Delivery in Arrah | Dhreeti Clinic",
          url: `${SITE}/gynecologist-normal-delivery-ara`,
          inLanguage: "en-IN",
          dateModified: "2026-12-29",
          reviewedBy: [{ "@type": "Physician", "@id": `${SITE}/#dr-pragya-rajesh`, name: "Dr. Pragya Rajesh" }],
          about: { "@type": "MedicalProcedure", name: "Obstetrics, Gynecology & Normal Delivery" },
          publisher: { "@type": "MedicalClinic", "@id": `${SITE}/#clinic`, name: "Dhreeti Clinic" },
        },
        {
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Does Dhreeti Clinic conduct normal deliveries?", acceptedAnswer: { "@type": "Answer", text: "Yes. Dhreeti Clinic conducts normal deliveries on-site under appropriate clinical evaluation. When a pregnancy is high-risk or requires surgical or tertiary-level care, we coordinate timely referral to a higher centre." } },
          ],
        },
      ],
    },
    body: `<h1>Obstetrics, Gynecology &amp; Normal Delivery in Arrah</h1><p>Women's health consultations, antenatal (ANC) and postnatal (PNC) care, ultrasound, and normal delivery conducted at Dhreeti Clinic by Dr. Pragya Rajesh, MBBS (NMC Reg. No. 106992), with higher-centre referral coordination when required.</p>`,
  },
  {
    slug: "general-physician-ecg-ara",
    title: "General Physician, ECG & Day Care in Arrah | Dhreeti Clinic",
    description:
      "Family medicine, BP, diabetes, ECG, TB programme, ABHA OPD & day-care observation at Dhreeti Clinic, Maulabag, Arrah with Dr. Ganesh Pandey (MBBS, NMC 106994).",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "MedicalWebPage",
          name: "General Physician, ECG & Day Care in Arrah | Dhreeti Clinic",
          url: `${SITE}/general-physician-ecg-ara`,
          inLanguage: "en-IN",
          dateModified: "2026-12-29",
          reviewedBy: [{ "@type": "Physician", "@id": `${SITE}/#dr-ganesh-pandey`, name: "Dr. Ganesh Pandey" }],
          about: { "@type": "MedicalProcedure", name: "General Medicine Consultation, ECG & Day Care" },
          publisher: { "@type": "MedicalClinic", "@id": `${SITE}/#clinic`, name: "Dhreeti Clinic" },
        },
        {
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "How does the day-care facility at Dhreeti Clinic work?", acceptedAnswer: { "@type": "Answer", text: "Patients requiring short-term daytime monitoring are observed during the day. If their condition is satisfactory, they are discharged; if higher-level care is required, they are referred to a higher centre." } },
          ],
        },
      ],
    },
    body: `<h1>General Physician, ECG &amp; Day Care in Arrah</h1><p>Primary family medicine, BP and diabetes monitoring, ECG, government TB programme, ABHA-linked OPD, and day-care observation with Dr. Ganesh Pandey, MBBS (NMC Reg. No. 106994).</p>`,
  },
  {
    slug: "pathology-lab-tests-ara",
    title: "Pathology & Blood / Urine Lab Tests in Arrah | Dhreeti Clinic",
    description:
      "Blood, urine and routine pathology tests at Dhreeti Clinic, Maulabag, Arrah with doctor report review and area-based home sample collection for eligible patients.",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "MedicalWebPage",
          name: "Pathology & Blood / Urine Lab Tests in Arrah | Dhreeti Clinic",
          url: `${SITE}/pathology-lab-tests-ara`,
          inLanguage: "en-IN",
          dateModified: "2026-12-29",
          reviewedBy: [
            { "@type": "Physician", "@id": `${SITE}/#dr-ganesh-pandey`, name: "Dr. Ganesh Pandey" },
            { "@type": "Physician", "@id": `${SITE}/#dr-pragya-rajesh`, name: "Dr. Pragya Rajesh" },
          ],
          about: { "@type": "DiagnosticProcedure", name: "Pathology & Diagnostic Lab Tests" },
          publisher: { "@type": "MedicalClinic", "@id": `${SITE}/#clinic`, name: "Dhreeti Clinic" },
        },
        {
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Is home sample collection available in Arrah?", acceptedAnswer: { "@type": "Answer", text: "Yes, for elderly or immobile patients who cannot travel to the clinic, home sample collection can be arranged depending on your area. Call +91 99015 15300 to confirm availability." } },
          ],
        },
      ],
    },
    body: `<h1>Pathology &amp; Lab Tests in Maulabag, Arrah</h1><p>Routine blood, urine, diabetes, lipid, liver, kidney, and antenatal lab investigations with doctor report review during OPD hours and area-based home sample collection for eligible patients.</p>`,
  },
  {
    slug: "health-guides",
    title: "Seasonal & Preventive Health Guides | Dhreeti Clinic Arrah",
    description:
      "Medically reviewed guides from Dhreeti Clinic, Arrah: dengue & malaria prevention, pregnancy ANC test timeline, diabetes/BP fasting precautions, and government TB programme DBT support.",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "MedicalWebPage",
          name: "Seasonal & Preventive Health Guides | Dhreeti Clinic Arrah",
          url: `${SITE}/health-guides`,
          inLanguage: "en-IN",
          dateModified: "2026-12-29",
          reviewedBy: [
            { "@type": "Physician", "@id": `${SITE}/#dr-ganesh-pandey`, name: "Dr. Ganesh Pandey" },
            { "@type": "Physician", "@id": `${SITE}/#dr-pragya-rajesh`, name: "Dr. Pragya Rajesh" },
          ],
          publisher: { "@type": "MedicalClinic", "@id": `${SITE}/#clinic`, name: "Dhreeti Clinic" },
        },
        {
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Can I get tested for seasonal fever at Dhreeti Clinic, Arrah?", acceptedAnswer: { "@type": "Answer", text: "Yes. Dr. Ganesh Pandey (MBBS, NMC 106994) evaluates fever patients during OPD hours (Mon–Fri 8 AM–2 PM & 4–6 PM; Sat–Sun 8 AM–12 noon) and advises appropriate pathology tests when clinically needed." } },
            { "@type": "Question", name: "Are medicines available online from Dhreeti Clinic?", acceptedAnswer: { "@type": "Answer", text: "No. Our in-house pharmacy strictly dispenses prescription medicines for clinic and OPD patients only. We do not offer online pharmacy sales or transactions." } },
          ],
        },
      ],
    },
    body: `<h1>Seasonal &amp; Preventive Health Guides</h1><p>Medically reviewed by Dr. Ganesh Pandey, MBBS (NMC 106994) and Dr. Pragya Rajesh, MBBS (NMC 106992). Last updated: December 2026.</p><ul><li>Seasonal Fever, Dengue &amp; Malaria Prevention (Arrah / Bhojpur)</li><li>Pregnancy Check-Up &amp; Test Timeline (ANC Trimesters)</li><li>Diabetes &amp; Blood Pressure: Routine Monitoring &amp; Fasting Precautions</li><li>Government TB Programme &amp; DBT Support at Dhreeti Clinic</li></ul>`,
  },
  {
    slug: "diabetes-care-ara",
    title: "Diabetes (Sugar) Care & HbA1c Testing in Arrah | Dhreeti Clinic",
    description:
      "Type 1, Type 2 diabetes, prediabetes, HbA1c testing, neuropathy and kidney screening at Dhreeti Clinic, Maulabag, Arrah with Dr. Ganesh Pandey (MBBS, NMC 106994).",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "MedicalWebPage",
          name: "Diabetes (Sugar) Care & HbA1c Testing in Arrah | Dhreeti Clinic",
          url: `${SITE}/diabetes-care-ara`,
          inLanguage: "en-IN",
          dateModified: "2026-12-30",
          reviewedBy: [{ "@type": "Physician", "@id": `${SITE}/#dr-ganesh-pandey`, name: "Dr. Ganesh Pandey" }],
          about: { "@type": "MedicalCondition", name: "Diabetes Mellitus" },
          publisher: { "@type": "MedicalClinic", "@id": `${SITE}/#clinic`, name: "Dhreeti Clinic" },
        },
        {
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Can I stop my diabetes tablets once my sugar is normal?", acceptedAnswer: { "@type": "Answer", text: "No. Normal readings usually mean your medicines and diet are working. Always consult your doctor before changing or stopping treatment." } },
            { "@type": "Question", name: "How often should HbA1c and kidney tests be done?", acceptedAnswer: { "@type": "Answer", text: "HbA1c is usually checked every 3 to 6 months, while urine protein and creatinine/eGFR are commonly reviewed at least once a year." } },
          ],
        },
      ],
    },
    body: `<h1>Diabetes (Sugar) Care in Maulabag, Arrah</h1><p>Structured OPD evaluation, fasting/post-meal glucose, HbA1c testing, neuropathy and kidney screening with Dr. Ganesh Pandey, MBBS (NMC Reg. No. 106994). For emergencies call 112.</p>`,
  },
  {
    slug: "hypertension-bp-ara",
    title: "Hypertension (High Blood Pressure) & ECG Care in Arrah | Dhreeti Clinic",
    description:
      "Blood pressure monitoring, ECG screening, resistant hypertension evaluation and stroke/heart risk care at Dhreeti Clinic, Maulabag, Arrah (MBBS physician, NMC 106994).",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "MedicalWebPage",
          name: "Hypertension (High Blood Pressure) & ECG Care in Arrah | Dhreeti Clinic",
          url: `${SITE}/hypertension-bp-ara`,
          inLanguage: "en-IN",
          dateModified: "2026-12-30",
          reviewedBy: [{ "@type": "Physician", "@id": `${SITE}/#dr-ganesh-pandey`, name: "Dr. Ganesh Pandey" }],
          about: { "@type": "MedicalCondition", name: "Hypertension" },
          publisher: { "@type": "MedicalClinic", "@id": `${SITE}/#clinic`, name: "Dhreeti Clinic" },
        },
        {
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "My blood pressure reading is normal today. Can I stop my tablet?", acceptedAnswer: { "@type": "Answer", text: "No. Stopping BP medicine suddenly can cause a rebound spike and increase stroke or heart risk. Any change must be guided by your doctor." } },
          ],
        },
      ],
    },
    body: `<h1>Hypertension (High Blood Pressure) Care in Arrah</h1><p>Standardised BP checks, in-clinic 12-lead ECG, lipid/kidney lab screening, and heart/stroke prevention guidance with Dr. Ganesh Pandey, MBBS (NMC Reg. No. 106994). For emergencies call 112.</p>`,
  },
  {
    slug: "fatty-liver-gallstones-ara",
    title: "Fatty Liver (MASLD/NAFLD) & Gallstones USG in Arrah | Dhreeti Clinic",
    description:
      "Liver function tests (LFT), abdominal ultrasound (USG) by Dr. Pragya Rajesh (MBBS, NMC 106992), and physician care for fatty liver and gallstones at Dhreeti Clinic, Arrah.",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "MedicalWebPage",
          name: "Fatty Liver (MASLD/NAFLD) & Gallstones USG in Arrah | Dhreeti Clinic",
          url: `${SITE}/fatty-liver-gallstones-ara`,
          inLanguage: "en-IN",
          dateModified: "2026-12-30",
          reviewedBy: [
            { "@type": "Physician", "@id": `${SITE}/#dr-ganesh-pandey`, name: "Dr. Ganesh Pandey" },
            { "@type": "Physician", "@id": `${SITE}/#dr-pragya-rajesh`, name: "Dr. Pragya Rajesh" },
          ],
          about: { "@type": "MedicalCondition", name: "Fatty Liver Disease and Gallstones" },
          publisher: { "@type": "MedicalClinic", "@id": `${SITE}/#clinic`, name: "Dhreeti Clinic" },
        },
        {
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Is FibroScan available on-site at Dhreeti Clinic?", acceptedAnswer: { "@type": "Answer", text: "No. Dhreeti Clinic offers abdominal USG and LFT blood tests on-site; when FibroScan or advanced liver imaging is needed, our doctors coordinate referral to an appropriate higher centre." } },
          ],
        },
      ],
    },
    body: `<h1>Fatty Liver (MASLD/NAFLD) &amp; Gallstones Care in Arrah</h1><p>Abdominal ultrasound (conducted by Dr. Pragya Rajesh, MBBS, NMC 106992), LFT blood tests, and lifestyle/referral guidance with Dr. Ganesh Pandey (MBBS, NMC 106994).</p>`,
  },
  {
    slug: "thyroid-disorders-ara",
    title: "Thyroid Disorders (Hypo/Hyperthyroidism, Goiter) in Arrah | Dhreeti Clinic",
    description:
      "TSH/T3/T4 blood tests, neck ultrasound (USG), hypothyroidism, hyperthyroidism and Hashimoto's follow-up at Dhreeti Clinic, Maulabag, Arrah.",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "MedicalWebPage",
          name: "Thyroid Disorders (Hypo/Hyperthyroidism, Goiter) in Arrah | Dhreeti Clinic",
          url: `${SITE}/thyroid-disorders-ara`,
          inLanguage: "en-IN",
          dateModified: "2026-12-30",
          reviewedBy: [
            { "@type": "Physician", "@id": `${SITE}/#dr-ganesh-pandey`, name: "Dr. Ganesh Pandey" },
            { "@type": "Physician", "@id": `${SITE}/#dr-pragya-rajesh`, name: "Dr. Pragya Rajesh" },
          ],
          about: { "@type": "MedicalCondition", name: "Thyroid Disorders" },
          publisher: { "@type": "MedicalClinic", "@id": `${SITE}/#clinic`, name: "Dhreeti Clinic" },
        },
        {
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Can I take calcium or iron tablets along with my thyroid pill?", acceptedAnswer: { "@type": "Answer", text: "No — they can reduce thyroid medicine absorption. Usually they are separated by at least 4 hours; follow your doctor's exact timing advice." } },
          ],
        },
      ],
    },
    body: `<h1>Thyroid Disorders Care in Maulabag, Arrah</h1><p>TSH/T3/T4 testing, neck ultrasound (USG) by Dr. Pragya Rajesh (MBBS, NMC 106992), and hypothyroidism/hyperthyroidism/pregnancy follow-up at Dhreeti Clinic.</p>`,
  },
  {
    slug: "dengue-typhoid-fever-ara",
    title: "Dengue, Malaria & Typhoid Fever Testing in Arrah | Dhreeti Clinic",
    description:
      "Fever evaluation, CBC/platelet monitoring, dengue, malaria and typhoid blood tests, plus day-care hydration observation at Dhreeti Clinic, Maulabag, Arrah.",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "MedicalWebPage",
          name: "Dengue, Malaria & Typhoid Fever Testing in Arrah | Dhreeti Clinic",
          url: `${SITE}/dengue-typhoid-fever-ara`,
          inLanguage: "en-IN",
          dateModified: "2026-12-30",
          reviewedBy: [{ "@type": "Physician", "@id": `${SITE}/#dr-ganesh-pandey`, name: "Dr. Ganesh Pandey" }],
          about: { "@type": "MedicalCondition", name: "Dengue, Malaria and Typhoid Fever" },
          publisher: { "@type": "MedicalClinic", "@id": `${SITE}/#clinic`, name: "Dhreeti Clinic" },
        },
        {
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Which painkiller should be avoided in dengue?", acceptedAnswer: { "@type": "Answer", text: "Avoid ibuprofen, diclofenac, mefenamic acid and aspirin, as they can irritate the stomach and increase bleeding risk. Use only medicines advised by your doctor." } },
          ],
        },
      ],
    },
    body: `<h1>Dengue, Malaria &amp; Typhoid Fever Care in Arrah</h1><p>CBC/platelet monitoring, NS1/malaria/typhoid lab testing, hydration guidance, and daytime day-care observation at Dhreeti Clinic, with urgent referral when inpatient/ICU care is needed.</p>`,
  },
  {
    slug: "ckd-kidney-care-ara",
    title: "Chronic Kidney Disease (CKD) & Creatinine Testing in Arrah | Dhreeti Clinic",
    description:
      "Kidney screening (creatinine/eGFR, urine protein), CKD stage follow-up and nephrologist referral coordination at Dhreeti Clinic, Maulabag, Arrah.",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "MedicalWebPage",
          name: "Chronic Kidney Disease (CKD) & Creatinine Testing in Arrah | Dhreeti Clinic",
          url: `${SITE}/ckd-kidney-care-ara`,
          inLanguage: "en-IN",
          dateModified: "2026-12-30",
          reviewedBy: [{ "@type": "Physician", "@id": `${SITE}/#dr-ganesh-pandey`, name: "Dr. Ganesh Pandey" }],
          about: { "@type": "MedicalCondition", name: "Chronic Kidney Disease" },
          publisher: { "@type": "MedicalClinic", "@id": `${SITE}/#clinic`, name: "Dhreeti Clinic" },
        },
        {
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Who should get checked for kidney disease every year?", acceptedAnswer: { "@type": "Answer", text: "Anyone with diabetes, high blood pressure, a family history of kidney disease, heart disease, or long-term painkiller use should undergo yearly creatinine/eGFR and urine protein checks." } },
          ],
        },
      ],
    },
    body: `<h1>Chronic Kidney Disease (CKD) &amp; Kidney Care in Arrah</h1><p>Creatinine/eGFR, urine protein/albumin screening, safe-medicine review, KUB ultrasound, and nephrologist referral coordination at Dhreeti Clinic.</p>`,
  },
  {
    slug: "womens-health-ara",
    title: "Women's Health, OB-GYN, Pregnancy & Infertility Hub in Arrah | Dhreeti Clinic",
    description:
      "Obstetrics, Gynecology, Normal Delivery, Ultrasound (ANC/Pelvic/Follicular Study) and Infertility evaluation in Maulabag, Arrah with Dr. Pragya Rajesh (MBBS, NMC 106992) & collaborative physician care.",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "MedicalWebPage",
          name: "Women's Health, OB-GYN, Pregnancy & Infertility Hub in Arrah | Dhreeti Clinic",
          url: `${SITE}/womens-health-ara`,
          inLanguage: "en-IN",
          dateModified: "2026-12-30",
          reviewedBy: [
            { "@type": "Physician", "@id": `${SITE}/#dr-pragya-rajesh`, name: "Dr. Pragya Rajesh" },
            { "@type": "Physician", "@id": `${SITE}/#dr-ganesh-pandey`, name: "Dr. Ganesh Pandey" },
          ],
          about: [
            { "@type": "MedicalSpecialty", name: "Obstetrics" },
            { "@type": "MedicalSpecialty", name: "Gynecology" },
            { "@type": "MedicalCondition", name: "Infertility Evaluation" },
          ],
          publisher: { "@type": "MedicalClinic", "@id": `${SITE}/#clinic`, name: "Dhreeti Clinic" },
        },
        {
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Who conducts gynecology consultations and ultrasounds at Dhreeti Clinic?", acceptedAnswer: { "@type": "Answer", text: "All women's health consultations, normal deliveries, and ultrasound examinations (ANC, pelvic and follicular study) are conducted strictly by Dr. Pragya Rajesh, MBBS (NMC Reg. No. 106992) in a private, confidential room." } },
            { "@type": "Question", name: "Should I fast before an antenatal (ANC) or pelvic ultrasound?", acceptedAnswer: { "@type": "Answer", text: "No. Routine ANC and pelvic scans do not require fasting. Eat normally unless a fasting blood test is also advised, and keep a moderately full bladder when asked for an early pregnancy or pelvic scan." } },
          ],
        },
      ],
    },
    body: `<h1>Women's Health, Obstetrics, Gynecology &amp; Infertility Hub — Arrah</h1><p>Private, confidential consultations and ultrasound scans conducted by Dr. Pragya Rajesh, MBBS (NMC Reg. No. 106992), with collaborative Dual-Care physician support from Dr. Ganesh Pandey, MBBS (NMC Reg. No. 106994). Statutory Notice (PCPNDT Act): Prenatal sex determination is strictly illegal and NOT performed at Dhreeti Clinic.</p>`,
  },
  {
    slug: "hi",
    htmlLang: "hi",
    htmlDir: "ltr",
    title: "धृति क्लीनिक, आरा (मौलाबाग) – जनरल मेडिसिन, स्त्री रोग, नॉर्मल डिलीवरी, अल्ट्रासाउंड",
    description:
      "धृति क्लीनिक, मौलाबाग, आरा (भोजपुर, बिहार): डॉ. गणेश पांडेय (MBBS) और डॉ. प्रज्ञा राजेश (MBBS)। नॉर्मल डिलीवरी, अल्ट्रासाउंड, पैथोलॉजी, ECG, डे-केयर और इन-हाउस फ़ार्मेसी। OPD सोम–शुक्र 8–2 व 4–6, शनि–रवि 8–12।",
    body: `<h1>धृति क्लीनिक — मौलाबाग, आरा (भोजपुर, बिहार)</h1><p>परिवार के लिए विश्वसनीय एवं किफ़ायती स्वास्थ्य सेवा: जनरल मेडिसिन, स्त्री एवं प्रसूति रोग, नॉर्मल डिलीवरी, अल्ट्रासाउंड, पैथोलॉजी, ECG, डे-केयर निगरानी और केवल क्लीनिक व OPD मरीज़ों के लिए इन-हाउस फ़ार्मेसी।</p><p>डॉक्टर: डॉ. गणेश पांडेय, MBBS (NMC 106994) और डॉ. प्रज्ञा राजेश, MBBS (NMC 106992)।</p>`,
  },
  {
    slug: "ur",
    htmlLang: "ur",
    htmlDir: "rtl",
    title: "دھریتی کلینک، آرا (مولا باغ) – جنرل میڈیسن، امراضِ نسواں، نارمل ڈلیوری، الٹراساؤنڈ",
    description:
      "دھریتی کلینک، مولا باغ، آرا (بھوجپور، بہار): ڈاکٹر گنیش پانڈے (MBBS) اور ڈاکٹر پرگیہ راجیش (MBBS)۔ نارمل ڈلیوری، الٹراساؤنڈ، پیتھالوجی، ECG، ڈے کیئر اور ان ہاؤس فارمیسی۔ او پی ڈی پیر–جمعہ 8–2 اور 4–6، ہفتہ–اتوار 8–12۔",
    body: `<h1>دھریتی کلینک — مولا باغ، آرا (بھوجپور، بہار)</h1><p>خاندان کے لیے قابلِ اعتماد اور سستی طبی خدمات: جنرل میڈیسن، زچہ و بچہ، نارمل ڈلیوری، الٹراساؤنڈ، پیتھالوجی، ECG، ڈے کیئر نگرانی اور صرف کلینک و او پی ڈی مریضوں کے لیے ان ہاؤس فارمیسی۔</p><p>ڈاکٹرز: ڈاکٹر گنیش پانڈے، MBBS (NMC 106994) اور ڈاکٹر پرگیہ راجیش، MBBS (NMC 106992)۔</p>`,
  },
];

function escAttr(s) {
  return s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}
function escHtml(s) {
  return s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function replaceOnce(html, regex, replacement, label, slug) {
  if (!regex.test(html)) {
    throw new Error(`[prerender] Pattern not found for "${label}" while building /${slug}`);
  }
  return html.replace(regex, replacement);
}

for (const route of ROUTES) {
  const url = `${SITE}/${route.slug}`;
  let html = template;

  if (route.htmlLang) {
    html = html.replace(
      /<html\s+lang="en"\s*>/,
      `<html lang="${route.htmlLang}"${route.htmlDir ? ` dir="${route.htmlDir}"` : ""}>`,
    );
  }

  html = replaceOnce(
    html,
    /<link\s+data-static\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link data-static rel="canonical" href="${escAttr(url)}" />`,
    "canonical",
    route.slug,
  );
  html = replaceOnce(
    html,
    /<title\s+data-static>[\s\S]*?<\/title>/,
    `<title data-static>${escHtml(route.title)}</title>`,
    "title",
    route.slug,
  );
  html = replaceOnce(
    html,
    /<meta\s+data-static\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta data-static name="description" content="${escAttr(route.description)}" />`,
    "description",
    route.slug,
  );
  html = replaceOnce(
    html,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${escAttr(url)}" />`,
    "og:url",
    route.slug,
  );
  html = replaceOnce(
    html,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escAttr(route.title)}" />`,
    "og:title",
    route.slug,
  );
  html = replaceOnce(
    html,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escAttr(route.description)}" />`,
    "og:description",
    route.slug,
  );

  if (route.jsonLd) {
    const safeJsonLd = JSON.stringify(route.jsonLd).replaceAll("<", "\\u003c");
    html = replaceOnce(
      html,
      /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script type="application/ld+json">${safeJsonLd}</script>`,
      "jsonLd",
      route.slug,
    );
  }

  html = replaceOnce(
    html,
    /<main\s+style="[^"]*">[\s\S]*?<\/main>/,
    `<main style="font-family: system-ui, sans-serif; max-width: 720px; margin: 0 auto; padding: 24px">${NAV}${route.body}${FOOTER_INFO}</main>`,
    "main",
    route.slug,
  );

  const outDir = join(distDir, route.slug);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "index.html"), html, "utf8");
}

console.log(`[prerender] Generated static HTML for ${ROUTES.length} routes.`);
