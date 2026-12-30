import type { Lang } from "@/lib/i18n";

export type WomensTab = "obstetrics" | "gynecology" | "infertility";

export type WomensItem = {
  name: string;
  details: string;
  dualCare?: boolean;
};

export type WomensCluster = {
  id: string;
  tab: WomensTab;
  number: string;
  title: string;
  subtitle: string;
  items: WomensItem[];
};

export const WOMENS_SEO = {
  title: "Women's Health, OB-GYN, Pregnancy & Infertility Hub in Arrah | Dhreeti Clinic",
  description:
    "Obstetrics, Gynecology, Normal Delivery, Ultrasound (ANC/Pelvic/Follicular Study) and Infertility evaluation in Maulabag, Arrah with Dr. Pragya Rajesh (MBBS, NMC 106992) & collaborative physician care.",
};

export const WOMENS_UI: Record<
  Lang,
  {
    heroTitle: string;
    heroSubtitle: string;
    privacyBadge: string;
    bookBtn: string;
    callBtn: string;
    waBtn: string;
    doctorHeading: string;
    doctorName: string;
    doctorRole: string;
    doctorBio: string;
    dualTitle: string;
    dualBadge: string;
    dualText: string;
    dualTags: string[];
    prepTitle: string;
    prepItems: string[];
    privacyTitle: string;
    privacyText: string;
    pcpndtNote: string;
    tabs: { id: WomensTab; label: string; desc: string }[];
    dualCareChip: string;
    faqTitle: string;
    disclaimerNote: string;
    disclaimerLink: string;
    reviewedBy: string;
    relatedLinksHeading: string;
    relatedLinks: { to: string; label: string; desc: string }[];
  }
> = {
  en: {
    heroTitle: "Women's Health, Obstetrics, Gynecology & Infertility",
    heroSubtitle:
      "Confidential, stage-by-stage care in Maulabag, Arrah — covering pregnancy (ANC/PNC & normal delivery), menstrual & hormonal health, gynecological conditions, and infertility evaluation.",
    privacyBadge: "Private & Confidential Consultation",
    bookBtn: "Book Consultation",
    callBtn: "Call Clinic",
    waBtn: "WhatsApp",
    doctorHeading: "Lead Women's Health & Ultrasound Consultant",
    doctorName: "Dr. Pragya Rajesh, MBBS",
    doctorRole: "Consultant Obstetrician & Gynecologist · NMC Reg. No. 106992",
    doctorBio:
      "Conducts all women's health consultations, antenatal & postnatal care, normal deliveries, and ultrasound examinations (ANC, pelvic & follicular study) with privacy and patient comfort.",
    dualTitle: "Collaborative Dual-Care Under One Roof",
    dualBadge: "Key Clinic Strength",
    dualText:
      "For complex medical overlap — such as Gestational Diabetes (GDM), High BP / Pre-eclampsia, Thyroid disorders, Anemia in pregnancy, or PCOS — patients receive coordinated care from both Dr. Pragya Rajesh (OB-GYN, MBBS, NMC 106992) and Dr. Ganesh Pandey (Consultant Physician, MBBS, NMC 106994) in one visit.",
    dualTags: ["Gestational Diabetes (GDM)", "Pregnancy BP / Pre-eclampsia", "Thyroid in Pregnancy", "Anemia", "PCOS / Metabolic Health"],
    prepTitle: "Ultrasound & Visit Preparation Guide",
    prepItems: [
      "Do NOT fast before a routine ANC or pelvic ultrasound — have normal meals unless a fasting blood test is also advised.",
      "For early pregnancy or pelvic USG, drink water and keep a moderately full bladder (unless advised otherwise for TVS).",
      "Bring all earlier ANC cards, ultrasound scans, blood/urine reports, and current medicine strips.",
      "For follicular study visits, follow the specific cycle day scheduled by the doctor.",
    ],
    privacyTitle: "100% Privacy & Confidential Care",
    privacyText:
      "Many women hesitate to discuss menstrual, vaginal, fertility or postpartum concerns. All consultations and ultrasound scans are conducted privately by Dr. Pragya Rajesh (MBBS, NMC 106992) in a respectful, confidential environment.",
    pcpndtNote:
      "Statutory Notice (PCPNDT Act): Prenatal sex determination is strictly illegal and NOT performed at Dhreeti Clinic.",
    tabs: [
      { id: "obstetrics", label: "Pregnancy Care", desc: "Preconception, ANC, high-risk co-care, scans & delivery" },
      { id: "gynecology", label: "Gynecology", desc: "Periods, PCOS, fibroids, infections, screening & contraception" },
      { id: "infertility", label: "Infertility", desc: "Evaluation, ovulation tracking, follicular study & referral" },
    ],
    dualCareChip: "Dual-Care: OB-GYN + Physician",
    faqTitle: "Frequently Asked Questions",
    disclaimerNote:
      "Educational information only — does not replace an in-person consultation. Procedures requiring C-section, IVF/IUI, HSG, laparoscopy, mammography, or tertiary NICU/ICU are coordinated via timely referral to an appropriate higher centre. In emergencies, call 112. In-house pharmacy serves clinic & OPD patients only (no online sales).",
    disclaimerLink: "Read Medical Disclaimer",
    reviewedBy:
      "Reviewed by Dr. Pragya Rajesh, MBBS (NMC 106992) & Dr. Ganesh Pandey, MBBS (NMC 106994) · Last updated: December 2026",
    relatedLinksHeading: "Helpful Related Pages",
    relatedLinks: [
      { to: "/ultrasound-ara", label: "Ultrasound (USG) in Arrah", desc: "ANC, pelvic & follicular study performed strictly by Dr. Pragya Rajesh." },
      { to: "/gynecologist-normal-delivery-ara", label: "Normal Delivery & OB-GYN", desc: "Delivery guidance, birth planning & referral coordination." },
      { to: "/pathology-lab-tests-ara", label: "Pathology & Lab Tests", desc: "CBC, TSH, OGTT, urine & antenatal lab panels." },
      { to: "/disease-and-conditions", label: "Full 12-Specialty Health Hub", desc: "General medicine, diabetes, thyroid, BP & seasonal illnesses." },
    ],
  },
  hi: {
    heroTitle: "महिला स्वास्थ्य, प्रसूति, स्त्री रोग एवं निःसंतानता केंद्र",
    heroSubtitle:
      "मौलाबाग, आरा में गोपनीय व चरणबद्ध देखभाल — गर्भावस्था (ANC/PNC एवं नॉर्मल डिलीवरी), मासिक धर्म/हार्मोनल समस्याएँ, स्त्री रोग और निःसंतानता (Infertility) का प्राथमिक मूल्यांकन।",
    privacyBadge: "पूर्ण गोपनीय एवं सुरक्षित परामर्श",
    bookBtn: "परामर्श बुक करें",
    callBtn: "क्लीनिक को कॉल करें",
    waBtn: "WhatsApp",
    doctorHeading: "प्रमुख स्त्री रोग एवं अल्ट्रासाउंड विशेषज्ञ",
    doctorName: "डॉ. प्रज्ञा राजेश, MBBS",
    doctorRole: "कंसल्टेंट प्रसूति एवं स्त्री रोग विशेषज्ञ · NMC पंजीकरण संख्या 106992",
    doctorBio:
      "सभी महिला स्वास्थ्य परामर्श, प्रसव-पूर्व व प्रसव-पश्चात देखभाल, नॉर्मल डिलीवरी और अल्ट्रासाउंड जाँच (ANC, पेल्विक व फॉलिक्युलर स्टडी) पूर्ण गोपनीयता व सहजता के साथ डॉ. प्रज्ञा राजेश द्वारा की जाती हैं।",
    dualTitle: "एक ही छत के नीचे संयुक्त देखभाल (Dual-Care)",
    dualBadge: "प्रमुख विशेषता",
    dualText:
      "हाई-रिस्क गर्भावस्था — जैसे गर्भावस्था में शुगर (GDM), हाई BP / प्री-एक्लेम्पसिया, थायरॉइड, खून की कमी — या PCOS जैसी स्थितियों में मरीज़ को एक साथ स्त्री रोग विशेषज्ञ (डॉ. प्रज्ञा राजेश, MBBS, NMC 106992) और जनरल फ़िज़िशियन (डॉ. गणेश पांडेय, MBBS, NMC 106994) दोनों का समन्वित मार्गदर्शन मिलता है।",
    dualTags: ["गर्भावस्था में शुगर (GDM)", "गर्भावस्था में BP / प्री-एक्लेम्पसिया", "थायरॉइड", "एनीमिया", "PCOS / मेटाबॉलिक देखभाल"],
    prepTitle: "अल्ट्रासाउंड एवं विज़िट तैयारी गाइड",
    prepItems: [
      "सामान्य ANC या पेल्विक अल्ट्रासाउंड से पहले खाली पेट न रहें — यदि खून की फास्टिंग जांच न बताई हो तो सामान्य भोजन करें।",
      "शुरुआती गर्भावस्था या पेल्विक USG के लिए पानी पीकर ब्लैडर मध्यम भरा रखें (TVS के लिए डॉक्टर अलग सलाह देंगे)।",
      "पिछले सभी ANC कार्ड, पुराने अल्ट्रासाउंड, खून/पेशाब रिपोर्ट और चल रही दवाइयों के पत्ते साथ लाएँ।",
      "फॉलिक्युलर स्टडी के लिए डॉक्टर द्वारा बताए गए मासिक चक्र के निर्धारित दिन ही आएँ।",
    ],
    privacyTitle: "100% गोपनीयता और सम्मानजनक देखभाल",
    privacyText:
      "अक्सर महिलाएँ पीरियड्स, सफ़ेद पानी, निःसंतानता या प्रसव के बाद की परेशानियों पर बात करने में संकोच करती हैं। हमारे यहाँ हर परामर्श और अल्ट्रासाउंड निजी कक्ष में डॉ. प्रज्ञा राजेश द्वारा पूर्ण गोपनीयता के साथ किया जाता है।",
    pcpndtNote:
      "वैधानिक सूचना (PCPNDT एक्ट): प्रसव-पूर्व लिंग परीक्षण पूर्णतः गैर-कानूनी है और धृति क्लीनिक में नहीं किया जाता।",
    tabs: [
      { id: "obstetrics", label: "गर्भावस्था देखभाल", desc: "प्री-कॉन्सेप्शन, ANC, हाई-रिस्क को-केयर, स्कैन व प्रसव" },
      { id: "gynecology", label: "स्त्री रोग", desc: "पीरियड्स, PCOS, रसौली, संक्रमण, स्क्रीनिंग व परिवार नियोजन" },
      { id: "infertility", label: "निःसंतानता", desc: "मूल्यांकन, ओव्यूलेशन ट्रैकिंग, फॉलिक्युलर स्टडी व रेफरल" },
    ],
    dualCareChip: "संयुक्त देखभाल: OB-GYN + फ़िज़िशियन",
    faqTitle: "अक्सर पूछे जाने वाले प्रश्न",
    disclaimerNote:
      "यह जानकारी केवल शैक्षिक है और व्यक्तिगत OPD परामर्श का विकल्प नहीं है। सिजेरियन (C-Section), IVF/IUI, HSG, लैप्रोस्कोपी, मैमोग्राफी या NICU/ICU जैसी सेवाओं के लिए समय पर उपयुक्त हायर सेंटर रेफरल समन्वय किया जाता है। आपात स्थिति में 112 पर कॉल करें। इन-हाउस फ़ार्मेसी केवल क्लीनिक व OPD मरीज़ों के लिए है (कोई ऑनलाइन बिक्री नहीं)।",
    disclaimerLink: "मेडिकल डिस्क्लेमर पढ़ें",
    reviewedBy:
      "समीक्षित: डॉ. प्रज्ञा राजेश, MBBS (NMC 106992) एवं डॉ. गणेश पांडेय, MBBS (NMC 106994) · अंतिम अपडेट: दिसंबर 2026",
    relatedLinksHeading: "उपयोगी संबंधित पेज",
    relatedLinks: [
      { to: "/ultrasound-ara", label: "आरा में अल्ट्रासाउंड (USG)", desc: "डॉ. प्रज्ञा राजेश द्वारा गोपनीय ANC, पेल्विक व फॉलिक्युलर स्कैन।" },
      { to: "/gynecologist-normal-delivery-ara", label: "नॉर्मल डिलीवरी और स्त्री रोग", desc: "प्रसव योजना, देखभाल और हायर सेंटर समन्वय।" },
      { to: "/pathology-lab-tests-ara", label: "पैथोलॉजी और लैब जांच", desc: "CBC, TSH, शुगर, यूरिन और ANC जांच पैनल।" },
      { to: "/disease-and-conditions", label: "संपूर्ण 12-श्रेणी स्वास्थ्य गाइड", desc: "जनरल मेडिसिन, शुगर, थायरॉइड, BP व मौसमी रोग।" },
    ],
  },
  ur: {
    heroTitle: "خواتین کی صحت، زچگی، امراضِ نسواں اور بانجھ پن مرکز",
    heroSubtitle:
      "مولا باغ، آرا میں رازدارانہ اور مرحلہ وار نگہداشت — حمل کی دیکھ بھال (ANC/PNC اور نارمل ڈلیوری)، ماہواری و ہارمون کے مسائل، امراضِ نسواں اور بانجھ پن کا بنیادی جائزہ۔",
    privacyBadge: "مکمل رازدارانہ اور محفوظ مشاورت",
    bookBtn: "مشاورت بک کریں",
    callBtn: "کلینک کو کال کریں",
    waBtn: "WhatsApp",
    doctorHeading: "مرکزی ماہرِ امراضِ نسواں و الٹراساؤنڈ",
    doctorName: "ڈاکٹر پرگیہ راجیش، MBBS",
    doctorRole: "کنسلٹنٹ امراضِ نسواں و زچگی · NMC رجسٹریشن نمبر 106992",
    doctorBio:
      "خواتین کی صحت کے تمام معائنے، قبل از ولادت و بعد از ولادت نگہداشت، نارمل ڈلیوری اور الٹراساؤنڈ (ANC، پیلوک اور فولیکولر اسٹڈی) مکمل رازداری اور آرام کے ساتھ ڈاکٹر پرگیہ راجیش انجام دیتی ہیں۔",
    dualTitle: "ایک ہی چھت کے نیچے مشترکہ نگہداشت (Dual-Care)",
    dualBadge: "کلینک کی اہم خصوصیت",
    dualText:
      "ہائی رسک حمل — مثلاً حمل کی شوگر (GDM)، ہائی BP / پری ایکلیمپسیا، تھائی رائیڈ، خون کی کمی — یا PCOS جیسے مسائل میں مریض کو ایک ساتھ گائناکالوجسٹ (ڈاکٹر پرگیہ راجیش، MBBS, NMC 106992) اور فزیشن (ڈاکٹر گنیش پانڈے، MBBS, NMC 106994) دونوں کا مربوط علاج ملتا ہے۔",
    dualTags: ["حمل میں شوگر (GDM)", "حمل میں ہائی BP", "تھائی رائیڈ", "خون کی کمی", "PCOS / میٹابولک نگہداشت"],
    prepTitle: "الٹراساؤنڈ اور وزٹ کی تیاری گائیڈ",
    prepItems: [
      "معمول کے ANC یا پیلوک الٹراساؤنڈ سے پہلے خالی پیٹ نہ آئیں — جب تک خون کا فاسٹنگ ٹیسٹ نہ کہا گیا ہو، عام کھانا کھائیں۔",
      "ابتدائی حمل یا پیلوک USG کے لیے پانی پی کر مثانہ مناسب بھرا رکھیں (TVS کے لیے ڈاکٹر الگ ہدایت دیں گے)۔",
      "پہلے کے تمام ANC کارڈز، پرانے الٹراساؤنڈ، خون/پیشاب رپورٹس اور ادویات ساتھ لائیں۔",
      "فولیکولر اسٹڈی کے لیے ڈاکٹر کے بتائے ہوئے مخصوص دن پر تشریف لائیں۔",
    ],
    privacyTitle: "100% رازداری اور باوقار مشاورت",
    privacyText:
      "اکثر خواتین ماہواری، لیکوریا، بانجھ پن یا بعد از ولادت مسائل پر بات کرنے میں ہچکچاتی ہیں۔ تمام مشورے اور الٹراساؤنڈ نجی کمرے میں ڈاکٹر پرگیہ راجیش کے زیرِ نگرانی مکمل رازداری کے ساتھ کیے جاتے ہیں۔",
    pcpndtNote:
      "قانونی اطلاع (PCPNDT ایکٹ): پیدائش سے قبل جنس کی تشخیص سخت غیر قانونی ہے اور دھریتی کلینک میں نہیں کی جاتی۔",
    tabs: [
      { id: "obstetrics", label: "حمل کی دیکھ بھال", desc: "قبل از حمل مشورہ، ANC، ہائی رسک کو-کیئر، اسکین اور ڈلیوری" },
      { id: "gynecology", label: "امراضِ نسواں", desc: "ماہواری، PCOS، رسولی، انفیکشن، اسکریننگ اور فیملی پلاننگ" },
      { id: "infertility", label: "بانجھ پن", desc: "بنیادی جانچ، اوویولیشن ٹریکنگ، فولیکولر اسٹڈی اور ریفرل" },
    ],
    dualCareChip: "مشترکہ نگہداشت: OB-GYN + فزیشن",
    faqTitle: "اکثر پوچھے گئے سوالات",
    disclaimerNote:
      "یہ معلومات صرف تعلیمی مقصد کے لیے ہیں۔ سیزیرین، IVF/IUI، HSG، لیپروسکوپی، میموگرافی یا NICU/ICU جیسی خدمات کے لیے بروقت ہائر سینٹر ریفرل ہم آہنگی کی جاتی ہے۔ ایمرجنسی میں 112 پر کال کریں۔ ان ہاؤس فارمیسی صرف کلینک اور OPD مریضوں کے لیے ہے (کوئی آن لائن فروخت نہیں)۔",
    disclaimerLink: "میڈیکل ڈسکلیمر پڑھیں",
    reviewedBy:
      "نظرِ ثانی: ڈاکٹر پرگیہ راجیش، MBBS (NMC 106992) اور ڈاکٹر گنیش پانڈے، MBBS (NMC 106994) · آخری اپڈیٹ: دسمبر 2026",
    relatedLinksHeading: "متعلقہ صفحات",
    relatedLinks: [
      { to: "/ultrasound-ara", label: "آرا میں الٹراساؤنڈ (USG)", desc: "ڈاکٹر پرگیہ راجیش کی زیرِ نگرانی ANC، پیلوک اور فولیکولر اسکین۔" },
      { to: "/gynecologist-normal-delivery-ara", label: "نارمل ڈلیوری اور امراضِ نسواں", desc: "زچگی کی منصوبہ بندی اور ریفرل ہم آہنگی۔" },
      { to: "/pathology-lab-tests-ara", label: "پیتھالوجی اور لیب ٹیسٹ", desc: "CBC، TSH، شوگر، پیشاب اور ANC پینل۔" },
      { to: "/disease-and-conditions", label: "مکمل 12-کیٹیگری صحت گائیڈ", desc: "جنرل میڈیسن، شوگر، تھائی رائیڈ، BP اور موسمی بخار۔" },
    ],
  },
};

export const WOMENS_CLUSTERS: Record<Lang, WomensCluster[]> = {
  en: [
    {
      id: "ob-pregnancy",
      tab: "obstetrics",
      number: "01",
      title: "Obstetrics & Pregnancy Care",
      subtitle: "From preconception planning to postnatal mother & baby care",
      items: [
        { name: "Preconception Counseling", details: "Folic acid guidance, thyroid & blood sugar checks, anemia & risk screening before planning pregnancy." },
        { name: "Routine Antenatal Care (ANC)", details: "Trimester-wise (1st, 2nd & 3rd) check-ups, BP/weight monitoring, diet counselling & TT/Tdap vaccination schedule." },
        { name: "High-Risk Pregnancy: GDM, PIH / Pre-eclampsia, Anemia & Thyroid", details: "Coordinated medical management with Dr. Ganesh Pandey (Physician) alongside OB-GYN monitoring.", dualCare: true },
        { name: "Multiple / Twins & Placenta Previa Monitoring", details: "Structured risk assessment, warning-sign counselling & timely higher-centre referral planning." },
        { name: "Early Pregnancy Complications", details: "Evaluation & triage for ectopic pregnancy, recurrent pregnancy loss and severe vomiting (hyperemesis gravidarum)." },
        { name: "Fetal Well-Being & Ultrasound Guidance", details: "ANC/growth scans on-site; guidance & referral coordination for NT/NB, Level II Anomaly scan, Doppler and NST when required." },
        { name: "Delivery & Postnatal Care (PNC)", details: "On-site normal delivery, C-section counseling & referral, postpartum recovery, breastfeeding support & postpartum mood screening." },
      ],
    },
    {
      id: "gyn-hormonal",
      tab: "gynecology",
      number: "02",
      title: "Menstrual & Hormonal Disorders",
      subtitle: "Period concerns, PCOS/PCOD & menopause support",
      items: [
        { name: "PCOS / PCOD", details: "Irregular periods, acne, weight management and metabolic screening with joint physician care.", dualCare: true },
        { name: "Abnormal Uterine Bleeding (AUB / Menorrhagia)", details: "Heavy or prolonged bleeding evaluation with CBC, thyroid and pelvic ultrasound." },
        { name: "Dysmenorrhea (Painful Periods)", details: "Primary & secondary period-pain workup and safe management." },
        { name: "Amenorrhea / Oligomenorrhea", details: "Missed, delayed or very scanty periods — hormonal & ultrasound assessment." },
        { name: "PMS & PMDD", details: "Pre-menstrual mood swings, physical symptoms and lifestyle/medical guidance." },
        { name: "Perimenopause & Menopause Care", details: "Hot flashes, sleep, osteoporosis/bone health and cardiovascular risk review.", dualCare: true },
      ],
    },
    {
      id: "infertility-care",
      tab: "infertility",
      number: "03",
      title: "Infertility & Reproductive Health",
      subtitle: "First-line evaluation, follicular study & ethical referral preparation",
      items: [
        { name: "Primary & Secondary Infertility Evaluation", details: "Structured history, hormonal labs and basic female & male factor screening guidance." },
        { name: "Ovulation Disorders", details: "Assessment for anovulation, PCOS-related irregularity and luteal phase concerns.", dualCare: true },
        { name: "Ovulation Induction & Timed Intercourse", details: "Clinically supervised cycle guidance tailored to individual evaluation." },
        { name: "Follicular Monitoring (USG / TVS)", details: "Serial tracking of follicle growth performed privately by Dr. Pragya Rajesh (MBBS, NMC 106992)." },
        { name: "Tubal & Uterine Factor Guidance", details: "Counselling and preparation for HSG (Hysterosalpingography) when tubal evaluation is advised." },
        { name: "Unexplained Infertility & IVF / IUI Referral", details: "Honest initial workup and timely referral coordination to a specialist fertility centre when advanced ART is indicated." },
      ],
    },
    {
      id: "gyn-benign",
      tab: "gynecology",
      number: "04",
      title: "Benign Gynecological Conditions",
      subtitle: "Uterine, ovarian & pelvic health assessment",
      items: [
        { name: "Uterine Fibroids", details: "Symptoms, pelvic USG evaluation, medical symptom control & surgical consultation guidance." },
        { name: "Ovarian Cysts", details: "Simple cysts, dermoid & chocolate cysts (endometrioma) tracked via ultrasound." },
        { name: "Endometriosis & Adenomyosis", details: "Severe pelvic pain and fertility-impact evaluation with specialist linkage." },
        { name: "Pelvic Organ Prolapse & Stress Urinary Incontinence", details: "Evaluation for prolapse or urine leak on coughing/sneezing with pelvic-floor & referral advice." },
        { name: "Uterine & Cervical Polyps", details: "Clinical/USG evaluation and gynaecologic procedure coordination when required." },
      ],
    },
    {
      id: "gyn-infections",
      tab: "gynecology",
      number: "05",
      title: "Gynecological Infections & Vaginal Health",
      subtitle: "Confidential evaluation & evidence-based treatment",
      items: [
        { name: "Leucorrhea (White Discharge)", details: "Distinguishing normal physiological discharge from infection-related discharge." },
        { name: "Vaginal Infections", details: "Candidiasis (fungal), bacterial vaginosis (BV) and trichomoniasis evaluation." },
        { name: "Pelvic Inflammatory Disease (PID)", details: "Lower abdominal pain, fever and pelvic infection triage." },
        { name: "Recurrent UTIs in Women", details: "Urine routine/culture guidance and prevention counselling." },
        { name: "STI / STD Screening & Counseling", details: "Confidential screening advice and safe-practice counselling." },
      ],
    },
    {
      id: "gyn-screening",
      tab: "gynecology",
      number: "06",
      title: "Preventive Oncology & Women's Screening",
      subtitle: "Early detection awareness & vaccination guidance",
      items: [
        { name: "Cervical Cancer Screening Awareness", details: "Guidance on Pap smear, Liquid-Based Cytology (LBC) and HPV DNA testing with referral coordination." },
        { name: "HPV Vaccination Counseling", details: "Age-appropriate cervical cancer prevention vaccination guidance for adolescents and young women." },
        { name: "Breast Health & Cancer Screening", details: "Clinical breast exam, lump (e.g., fibroadenoma) evaluation and mammography referral guidance." },
      ],
    },
    {
      id: "gyn-family",
      tab: "gynecology",
      number: "07",
      title: "Family Planning & Adolescent Gynecology",
      subtitle: "Safe contraception & teenage health support",
      items: [
        { name: "Contraception Counseling", details: "Oral pills, Copper-T / IUCD counselling & coordination, and injectable contraceptive guidance." },
        { name: "Emergency Contraception Guidance", details: "Correct timing, safe use and expected side-effect counselling." },
        { name: "Adolescent / Teenage Gynecology", details: "Puberty concerns, first period (menarche) issues, painful cycles and anemia screening in teenagers." },
      ],
    },
  ],
  hi: [
    {
      id: "ob-pregnancy",
      tab: "obstetrics",
      number: "01",
      title: "प्रसूति एवं गर्भावस्था देखभाल (Obstetrics)",
      subtitle: "गर्भधारण की योजना से लेकर प्रसव व प्रसव-पश्चात देखभाल तक",
      items: [
        { name: "प्री-कॉन्सेप्शन काउंसलिंग", details: "गर्भधारण से पहले फोलिक एसिड, थायरॉइड/शुगर जाँच, एनीमिया व हाई-रिस्क स्क्रीनिंग।" },
        { name: "नियमित गर्भावस्था जाँच (ANC)", details: "पहली, दूसरी व तीसरी तिमाही की जांच, डाइट, वजन/BP और TT/Tdap टीकाकरण मार्गदर्शन।" },
        { name: "हाई-रिस्क गर्भावस्था (GDM, हाई BP/प्री-एक्लेम्पसिया, एनीमिया व थायरॉइड)", details: "डॉ. प्रज्ञा राजेश और डॉ. गणेश पांडेय (फ़िज़िशियन) के साथ संयुक्त को-मैनेजमेंट।", dualCare: true },
        { name: "जुड़वाँ गर्भावस्था व प्लेसेंटा प्रीविया", details: "जोखिम निगरानी, चेतावनी संकेतों की शिक्षा और समय पर हायर सेंटर योजना।" },
        { name: "शुरुआती गर्भावस्था की जटिलताएँ", details: "एक्टॉपिक गर्भावस्था, बार-बार गर्भपात और अत्यधिक उल्टी (हाइपरएमिसिस) का मूल्यांकन व ट्रायज।" },
        { name: "शिशु स्वास्थ्य व अल्ट्रासाउंड मार्गदर्शन", details: "क्लीनिक में ANC/ग्रोथ स्कैन; आवश्यकता पर NT/NB, Anomaly (Level II), डॉपलर व NST हेतु मार्गदर्शन व रेफरल।" },
        { name: "प्रसव व प्रसव-पश्चात देखभाल (PNC)", details: "क्लीनिक में नॉर्मल डिलीवरी, सिजेरियन परामर्श व रेफरल, स्तनपान सहयोग व पोस्टपार्टम मूड स्क्रीनिंग।" },
      ],
    },
    {
      id: "gyn-hormonal",
      tab: "gynecology",
      number: "02",
      title: "मासिक धर्म और हार्मोनल समस्याएँ",
      subtitle: "अनियमित पीरियड्स, PCOS/PCOD व मेनोपॉज देखभाल",
      items: [
        { name: "PCOS / PCOD", details: "अनियमित पीरियड्स, मुंहासे, वजन प्रबंधन और मेटाबॉलिक रिस्क — संयुक्त फ़िज़िशियन देखभाल।", dualCare: true },
        { name: "अत्यधिक या अनियमित ब्लीडिंग (AUB)", details: "CBC, थायरॉइड व पेल्विक USG आधारित मूल्यांकन।" },
        { name: "पीरियड्स में तेज दर्द (Dysmenorrhea)", details: "प्राइमरी व सेकेंडरी दर्द की जांच व सुरक्षित प्रबंधन।" },
        { name: "पीरियड्स न आना या बहुत कम आना", details: "अमेनोरिया / ओलिगोमेनोरिया हेतु हार्मोनल और अल्ट्रासाउंड मूल्यांकन।" },
        { name: "PMS और PMDD", details: "पीरियड्स से पहले मूड स्विंग्स और शारीरिक परेशानी हेतु मार्गदर्शन।" },
        { name: "पेरिमेनोपॉज व मेनोपॉज देखभाल", details: "हॉट फ्लैशेज़, हड्डियों की कमज़ोरी व हृदय स्वास्थ्य पर संयुक्त मार्गदर्शन।", dualCare: true },
      ],
    },
    {
      id: "infertility-care",
      tab: "infertility",
      number: "03",
      title: "निःसंतानता और प्रजनन स्वास्थ्य (Infertility)",
      subtitle: "प्राथमिक मूल्यांकन, फॉलिक्युलर स्टडी और समय पर रेफरल तैयारी",
      items: [
        { name: "प्राथमिक व द्वितीयक निःसंतानता", details: "महिला व पुरुष कारकों का प्रारंभिक मूल्यांकन एवं आवश्यक जांच मार्गदर्शन।" },
        { name: "ओव्यूलेशन विकार", details: "अनओव्यूलेशन, PCOS से जुड़ी अनियमितता और ल्यूटियल फेज़ जांच।", dualCare: true },
        { name: "ओव्यूलेशन इंडक्शन व सही समय की सलाह", details: "चिकित्सीय मूल्यांकन अनुसार दवा व टाइम्ड इंटरकोर्स मार्गदर्शन।" },
        { name: "फॉलिक्युलर मॉनिटरिंग (USG / TVS)", details: "डॉ. प्रज्ञा राजेश (MBBS, NMC 106992) द्वारा पूर्ण गोपनीयता में अंडे के विकास की ट्रैकिंग।" },
        { name: "ट्यूब व गर्भाशय मूल्यांकन मार्गदर्शन", details: "आवश्यकता होने पर HSG (Hysterosalpingography) की सलाह व तैयारी।" },
        { name: "अस्पष्ट निःसंतानता व IVF / IUI रेफरल", details: "प्रारंभिक जांच पूरी कर उन्नत ART के लिए सही समय पर विशेषज्ञ फर्टिलिटी सेंटर रेफरल।" },
      ],
    },
    {
      id: "gyn-benign",
      tab: "gynecology",
      number: "04",
      title: "गर्भाशय और अंडाशय की सामान्य गाँठें व समस्याएँ",
      subtitle: "रसौली, सिस्ट व पेल्विक दर्द का मूल्यांकन",
      items: [
        { name: "बच्चेदानी में रसौली (Fibroids)", details: "लक्षण, USG जांच, दवा प्रबंधन व आवश्यकता पर सर्जरी सलाह।" },
        { name: "अंडाशय में सिस्ट (Ovarian Cysts)", details: "सिम्पल, डर्मॉयड व चॉकलेट सिस्ट की अल्ट्रासाउंड निगरानी।" },
        { name: "एंडोमेट्रियोसिस व एडेनोमायोसिस", details: "गंभीर पेल्विक दर्द और निःसंतानता से जुड़े मामलों का मूल्यांकन व रेफरल।" },
        { name: "बच्चेदानी का खिसकना व पेशाब लीकेज", details: "प्रोलैप्स एवं खांसते/छींकते समय लीकेज की प्राथमिक जांच व विशेषज्ञ समन्वय।" },
        { name: "गर्भाशय व सर्वाइकल पॉलिप्स", details: "क्लिनिकल व अल्ट्रासाउंड जांच और उपचार समन्वय।" },
      ],
    },
    {
      id: "gyn-infections",
      tab: "gynecology",
      number: "05",
      title: "संक्रमण और सफ़ेद पानी की समस्या",
      subtitle: "गोपनीय मूल्यांकन व साक्ष्य-आधारित सलाह",
      items: [
        { name: "सफ़ेद पानी (Leucorrhea)", details: "सामान्य बनाम संक्रमण वाले डिस्चार्ज में सही पहचान।" },
        { name: "वैजाइनल संक्रमण", details: "फंगल (कैन्डिडियासिस), बैक्टीरियल वैजिनोसिस (BV) और ट्राइकोमोनिएसिस जांच।" },
        { name: "पेल्विक इंफ्लेमेटरी डिजीज (PID)", details: "पेट के निचले हिस्से में दर्द, बुखार और संक्रमण ट्रायज।" },
        { name: "महिलाओं में बार-बार UTI", details: "पेशाब जांच/कल्चर मार्गदर्शन और बचाव के उपाय।" },
        { name: "STI / STD स्क्रीनिंग एवं काउंसलिंग", details: "गोपनीय जांच सलाह व सुरक्षित स्वास्थ्य मार्गदर्शन।" },
      ],
    },
    {
      id: "gyn-screening",
      tab: "gynecology",
      number: "06",
      title: "महिला कैंसर स्क्रीनिंग एवं जागरूकता",
      subtitle: "प्रारंभिक पहचान व टीकाकरण मार्गदर्शन",
      items: [
        { name: "सर्वाइकल कैंसर स्क्रीनिंग", details: "Pap स्मीयर, LBC और HPV DNA टेस्ट संबंधी मार्गदर्शन व रेफरल समन्वय।" },
        { name: "HPV टीकाकरण सलाह", details: "किशोरियों और युवतियों के लिए सर्वाइकल कैंसर बचाव टीका मार्गदर्शन।" },
        { name: "स्तन स्वास्थ्य एवं स्क्रीनिंग", details: "क्लिनिकल ब्रेस्ट एग्जाम, गाँठ (फाइब्रोएडेनोमा आदि) की जांच व मैमोग्राफी रेफरल।" },
      ],
    },
    {
      id: "gyn-family",
      tab: "gynecology",
      number: "07",
      title: "परिवार नियोजन एवं किशोर महिला स्वास्थ्य",
      subtitle: "सुरक्षित गर्भनिरोधक व युवावस्था मार्गदर्शन",
      items: [
        { name: "गर्भनिरोधक परामर्श", details: "ओरल पिल्स, कॉपर-T/IUCD मार्गदर्शन व इंजेक्टेबल विकल्पों की सलाह।" },
        { name: "आपातकालीन गर्भनिरोधक सलाह", details: "सही समय, सुरक्षित उपयोग और संभावित दुष्प्रभाव की जानकारी।" },
        { name: "किशोर / टीनएज गाइनेकोलॉजी", details: "पहले पीरियड्स (मेनार्की) की समस्याएँ, अनियमित चक्र व एनीमिया जांच।" },
      ],
    },
  ],
  ur: [
    {
      id: "ob-pregnancy",
      tab: "obstetrics",
      number: "01",
      title: "زچگی اور حمل کی دیکھ بھال (Obstetrics)",
      subtitle: "قبل از حمل منصوبہ بندی سے لے کر بعد از ولادت نگہداشت تک",
      items: [
        { name: "قبل از حمل مشاورت", details: "فولک ایسڈ، تھائی رائیڈ/شوگر ٹیسٹ، خون کی کمی اور خطرے کی اسکریننگ۔" },
        { name: "باقاعدہ قبل از ولادت معائنہ (ANC)", details: "تینوں سہ ماہیوں کی جانچ، غذا، وزن/BP اور TT/Tdap ویکسین رہنمائی۔" },
        { name: "ہائی رسک حمل (GDM، ہائی BP، انیمیا و تھائی رائیڈ)", details: "ڈاکٹر پرگیہ راجیش اور ڈاکٹر گنیش پانڈے (فزیشن) کے ساتھ مشترکہ علاج۔", dualCare: true },
        { name: "جڑواں حمل اور پلیسیںٹا پریویا", details: "خطرے کی نگرانی اور بروقت ہائر سینٹر کی منصوبہ بندی۔" },
        { name: "ابتدائی حمل کی پیچیدگیاں", details: "ایکٹوپک حمل، بار بار اسقاطِ حمل اور شدید قے (ہائپرایمیسیس) کی جانچ۔" },
        { name: "الٹراساؤنڈ اور جنین کی صحت کی رہنمائی", details: "کلینک میں ANC/گروتھ اسکین؛ ضرورت پر NT/NB، اینوملی، ڈاپلر اور NST کے لیے ریفرل۔" },
        { name: "ڈلیوری اور بعد از ولادت نگہداشت (PNC)", details: "نارمل ڈلیوری، سیزیرین مشورہ و ریفرل، دودھ پلانے کی مدد اور ذہنی صحت اسکریننگ۔" },
      ],
    },
    {
      id: "gyn-hormonal",
      tab: "gynecology",
      number: "02",
      title: "ماہواری اور ہارمون کے امراض",
      subtitle: "بے قاعدہ ماہواری، PCOS اور مینوپاز کی دیکھ بھال",
      items: [
        { name: "PCOS / PCOD", details: "بے قاعدہ ماہواری، کیل مہاسے اور وزن کا انتظام — مشترکہ فزیشن نگرانی کے ساتھ۔", dualCare: true },
        { name: "غیر معمولی یا زیادہ خون آنا (AUB)", details: "CBC، تھائی رائیڈ اور پیلوک USG سے جانچ۔" },
        { name: "ماہواری کا شدید درد (Dysmenorrhea)", details: "پرائمری اور سیکنڈری درد کی جانچ و محفوظ انتظام۔" },
        { name: "ماہواری نہ آنا یا کم آنا", details: "ہارمونل اور الٹراساؤنڈ جائزہ۔" },
        { name: "PMS اور PMDD", details: "ماہواری سے قبل مزاج کی تبدیلیوں اور تکالیف کا مشورہ۔" },
        { name: "پیری مینوپاز اور مینوپاز", details: "ہڈیوں اور دل کی صحت کے ساتھ مشترکہ رہنمائی۔", dualCare: true },
      ],
    },
    {
      id: "infertility-care",
      tab: "infertility",
      number: "03",
      title: "بانجھ پن اور تولیدی صحت (Infertility)",
      subtitle: "ابتدائی جانچ، فولیکولر اسٹڈی اور ریفرل کی تیاری",
      items: [
        { name: "پرائمری اور سیکنڈری بانجھ پن", details: "خاتون اور مرد سے متعلق بنیادی وجوہات کی ابتدائی اسکریننگ رہنمائی۔" },
        { name: "اوویولیشن کے مسائل", details: "ان اوویولیشن اور PCOS سے منسلک بے قاعدگی کی جانچ۔", dualCare: true },
        { name: "اوویولیشن انڈکشن اور وقت کی رہنمائی", details: "ڈاکٹر کے معائنے کے مطابق ادویات اور رہنمائی۔" },
        { name: "فولیکولر مانیٹرنگ (USG / TVS)", details: "ڈاکٹر پرگیہ راجیش (MBBS, NMC 106992) کی زیرِ نگرانی مکمل رازداری سے ٹریکنگ۔" },
        { name: "ٹیوب اور رحم کی جانچ کی رہنمائی", details: "ضرورت پڑنے پر HSG کے لیے مشاورت اور تیاری۔" },
        { name: "IVF / IUI کے لیے ریفرل ہم آہنگی", details: "ابتدائی جانچ مکمل کر کے بروقت ماہر فرٹیلیٹی سینٹر سے ریفرل۔" },
      ],
    },
    {
      id: "gyn-benign",
      tab: "gynecology",
      number: "04",
      title: "رحم اور بیضہ دانی کی عام گلٹیاں اور مسائل",
      subtitle: "رسولی، سسٹ اور پیلوک درد کی جانچ",
      items: [
        { name: "بچہ دانی کی رسولی (Fibroids)", details: "علامات، USG جانچ اور ادویات یا سرجری کی مشاورت۔" },
        { name: "بیضہ دانی کی تھیلی (Ovarian Cysts)", details: "سمپل، ڈرمائیڈ اور چاکلیٹ سسٹ کی الٹراساؤنڈ نگرانی۔" },
        { name: "اینڈومیٹرایوسس اور ایڈینومایوسس", details: "شدید پیلوک درد کا معائنہ اور ماہر سے ریفرل۔" },
        { name: "رحم کا نیچے کھسکنا اور پیشاب کا اخراج", details: "پرولیپس اور کھانسی/چھینک میں لیکج کی جانچ و رہنمائی۔" },
        { name: "رحم اور سروائیکل پالپس", details: "کلینکل و USG معائنہ اور علاج ہم آہنگی۔" },
      ],
    },
    {
      id: "gyn-infections",
      tab: "gynecology",
      number: "05",
      title: "انفیکشن اور لیکوریا کی شکایات",
      subtitle: "رازدارانہ جانچ اور مستند رہنمائی",
      items: [
        { name: "لیکوریا (سفید پانی)", details: "نارمل اور انفیکشن سے جڑے پانی کی درست شناخت۔" },
        { name: "فنگل اور بیکٹیریل انفیکشن", details: "کینڈیڈیاسس، بیکٹیریل ویجینوسس (BV) اور ٹرائکومونیاسس کی جانچ۔" },
        { name: "PID (پیلوک انفیکشن)", details: "پیٹ کے نچلے حصے میں درد، بخار اور انفیکشن کا جائزہ۔" },
        { name: "خواتین میں بار بار UTI", details: "پیشاب ٹیسٹ/کلچر کی رہنمائی اور بچاؤ کے طریقے۔" },
        { name: "STI / STD اسکریننگ اور مشاورت", details: "رازدارانہ اسکریننگ اور محفوظ صحت کا مشورہ۔" },
      ],
    },
    {
      id: "gyn-screening",
      tab: "gynecology",
      number: "06",
      title: "کینسر اسکریننگ اور آگاہی",
      subtitle: "ابتدائی تشخیص اور ویکسینیشن مشاورت",
      items: [
        { name: "سروائیکل کینسر اسکریننگ", details: "Pap اسمیئر، LBC اور HPV DNA ٹیسٹ کی رہنمائی و ریفرل۔" },
        { name: "HPV ویکسینیشن آگاہی", details: "نوعمر اور جوان خواتین کے لیے بچاؤ کے ٹیکے کا مشورہ۔" },
        { name: "چھاتی کی صحت اور اسکریننگ", details: "کلینکل معائنہ، گلٹی کی جانچ اور میموگرافی کے لیے ریفرل۔" },
      ],
    },
    {
      id: "gyn-family",
      tab: "gynecology",
      number: "07",
      title: "فیملی پلاننگ اور نوعمر خواتین کی صحت",
      subtitle: "محفوظ مانع حمل طریقے اور بلوغت کی رہنمائی",
      items: [
        { name: "مانع حمل مشاورت", details: "گولیوں، کاپر-T/IUCD اور انجیکشن کے محفوظ طریقوں کی رہنمائی۔" },
        { name: "ہنگامی مانع حمل مشورہ", details: "درست وقت، محفوظ استعمال اور اثرات کی معلومات۔" },
        { name: "نوعمر خواتین کی صحت", details: "پہلی ماہواری کے مسائل، درد اور خون کی کمی کی اسکریننگ۔" },
      ],
    },
  ],
};

export const WOMENS_FAQS: Record<Lang, { q: string; a: string }[]> = {
  en: [
    {
      q: "Who conducts gynecology consultations and ultrasounds at Dhreeti Clinic?",
      a: "All women's health consultations, normal deliveries, and ultrasound examinations (ANC, pelvic and follicular study) are conducted strictly by Dr. Pragya Rajesh, MBBS (NMC Reg. No. 106992) in a private, confidential room.",
    },
    {
      q: "Should I fast before an antenatal (ANC) or pelvic ultrasound?",
      a: "No. Routine ANC and pelvic scans do not require fasting. Eat normally unless a fasting blood test is also advised, and keep a moderately full bladder when asked for an early pregnancy or pelvic scan.",
    },
    {
      q: "What is Dual-Care for High-Risk Pregnancy or PCOS?",
      a: "When pregnancy overlaps with diabetes (GDM), high BP, thyroid imbalance or anemia — or in PCOS — patients receive coordinated care from both Dr. Pragya Rajesh (OB-GYN, MBBS) and Dr. Ganesh Pandey (Consultant Physician, MBBS) under one roof.",
    },
    {
      q: "Does Dhreeti Clinic perform IVF, IUI, or C-section surgery on-site?",
      a: "No. Dhreeti Clinic conducts normal deliveries, primary infertility evaluation, and follicular monitoring on-site. When C-section, IVF/IUI, HSG or laparoscopic surgery is needed, we coordinate timely referral to an appropriate higher centre.",
    },
  ],
  hi: [
    {
      q: "धृति क्लीनिक में स्त्री रोग परामर्श और अल्ट्रासाउंड कौन करता है?",
      a: "सभी महिला स्वास्थ्य परामर्श, नॉर्मल डिलीवरी और अल्ट्रासाउंड जाँच (ANC, पेल्विक व फॉलिक्युलर स्टडी) निजी कक्ष में केवल डॉ. प्रज्ञा राजेश, MBBS (NMC पंजीकरण संख्या 106992) द्वारा की जाती हैं।",
    },
    {
      q: "क्या गर्भावस्था (ANC) या पेल्विक अल्ट्रासाउंड से पहले खाली पेट आना होता है?",
      a: "नहीं। सामान्य ANC और पेल्विक स्कैन के लिए खाली पेट रहने की आवश्यकता नहीं है। जब तक फास्टिंग ब्लड टेस्ट न बताया गया हो, सामान्य भोजन करें और आवश्यकता अनुसार ब्लैडर मध्यम भरा रखें।",
    },
    {
      q: "हाई-रिस्क गर्भावस्था या PCOS में Dual-Care क्या है?",
      a: "गर्भावस्था में शुगर, हाई BP, थायरॉइड या एनीमिया होने पर (या PCOS में) एक ही छत के नीचे स्त्री रोग विशेषज्ञ (डॉ. प्रज्ञा राजेश, MBBS) और फ़िज़िशियन (डॉ. गणेश पांडेय, MBBS) दोनों का समन्वित मार्गदर्शन मिलता है।",
    },
    {
      q: "क्या क्लीनिक में IVF, IUI या सिजेरियन (C-Section) होता है?",
      a: "नहीं। हमारे यहाँ नॉर्मल डिलीवरी, प्रारंभिक निःसंतानता जांच और फॉलिक्युलर स्टडी उपलब्ध है। सिजेरियन, IVF/IUI या लैप्रोस्कोपी की आवश्यकता होने पर हम उपयुक्त हायर सेंटर रेफरल समन्वय करते हैं।",
    },
  ],
  ur: [
    {
      q: "دھریتی کلینک میں امراضِ نسواں کا معائنہ اور الٹراساؤنڈ کون کرتا ہے؟",
      a: "تمام معائنے، نارمل ڈلیوری اور الٹراساؤنڈ (ANC، پیلوک و فولیکولر اسٹڈی) نجی کمرے میں صرف ڈاکٹر پرگیہ راجیش، MBBS (NMC 106992) انجام دیتی ہیں۔",
    },
    {
      q: "کیا حمل (ANC) یا پیلوک الٹراساؤنڈ سے پہلے خالی پیٹ آنا ہوتا ہے؟",
      a: "نہیں۔ معمول کے اسکین کے لیے خالی پیٹ رہنا ضروری نہیں۔ جب تک فاسٹنگ بلڈ ٹیسٹ نہ کہا گیا ہو عام کھانا کھائیں اور ضرورت پر مثانہ بھرا رکھیں۔",
    },
    {
      q: "ہائی رسک حمل یا PCOS میں Dual-Care کا کیا فائدہ ہے؟",
      a: "حمل میں شوگر، BP، تھائی رائیڈ یا خون کی کمی کی صورت میں گائناکالوجسٹ (ڈاکٹر پرگیہ راجیش، MBBS) اور فزیشن (ڈاکٹر گنیش پانڈے، MBBS) دونوں کا مشترکہ علاج ایک ہی جگہ ملتا ہے۔",
    },
    {
      q: "کیا کلینک میں IVF، IUI یا سیزیرین آپریشن ہوتا ہے؟",
      a: "نہیں۔ ہمارے ہاں نارمل ڈلیوری، ابتدائی بانجھ پن جانچ اور فولیکولر اسٹڈی دستیاب ہے۔ سیزیرین یا IVF/IUI کی ضرورت پر بروقت ہائر سینٹر ریفرل کیا جاتا ہے۔",
    },
  ],
};
