import type { Lang } from "@/lib/i18n";

export type ConditionSlug =
  | "diabetes-care-ara"
  | "hypertension-bp-ara"
  | "fatty-liver-gallstones-ara"
  | "thyroid-disorders-ara"
  | "dengue-typhoid-fever-ara"
  | "ckd-kidney-care-ara";

export const ALL_CONDITION_SLUGS: ConditionSlug[] = [
  "diabetes-care-ara",
  "hypertension-bp-ara",
  "fatty-liver-gallstones-ara",
  "thyroid-disorders-ara",
  "dengue-typhoid-fever-ara",
  "ckd-kidney-care-ara",
];

export type ConditionSpokeData = {
  cardTitle: string;
  cardDesc: string;
  terms: string;
  heroTitle: string;
  heroSubtitle: string;
  definition: string[];
  doctorName: string;
  doctorRole: string;
  symptoms: string[];
  redFlags: string[];
  tests: string[];
  testsNote: string;
  management: string[];
  faqs: { q: string; a: string }[];
  reviewedBy: string;
};

export const CONDITION_SEO: Record<
  ConditionSlug,
  { title: string; description: string; schemaName: string; doctorId: "ganesh" | "both" }
> = {
  "diabetes-care-ara": {
    title: "Diabetes (Sugar) Care & HbA1c Testing in Arrah | Dhreeti Clinic",
    description:
      "Type 1, Type 2 diabetes, prediabetes, HbA1c testing, neuropathy and kidney screening at Dhreeti Clinic, Maulabag, Arrah with Dr. Ganesh Pandey (MBBS, NMC 106994).",
    schemaName: "Diabetes Mellitus",
    doctorId: "ganesh",
  },
  "hypertension-bp-ara": {
    title: "Hypertension (High Blood Pressure) & ECG Care in Arrah | Dhreeti Clinic",
    description:
      "Blood pressure monitoring, ECG screening, resistant hypertension evaluation and stroke/heart risk care at Dhreeti Clinic, Maulabag, Arrah (MBBS physician, NMC 106994).",
    schemaName: "Hypertension",
    doctorId: "ganesh",
  },
  "fatty-liver-gallstones-ara": {
    title: "Fatty Liver (MASLD/NAFLD) & Gallstones USG in Arrah | Dhreeti Clinic",
    description:
      "Liver function tests (LFT), abdominal ultrasound (USG) by Dr. Pragya Rajesh (MBBS, NMC 106992), and physician care for fatty liver and gallstones at Dhreeti Clinic, Arrah.",
    schemaName: "Fatty Liver Disease and Gallstones",
    doctorId: "both",
  },
  "thyroid-disorders-ara": {
    title: "Thyroid Disorders (Hypo/Hyperthyroidism, Goiter) in Arrah | Dhreeti Clinic",
    description:
      "TSH/T3/T4 blood tests, neck ultrasound (USG), hypothyroidism, hyperthyroidism and Hashimoto's follow-up at Dhreeti Clinic, Maulabag, Arrah.",
    schemaName: "Thyroid Disorders",
    doctorId: "both",
  },
  "dengue-typhoid-fever-ara": {
    title: "Dengue, Malaria & Typhoid Fever Testing in Arrah | Dhreeti Clinic",
    description:
      "Fever evaluation, CBC/platelet monitoring, dengue, malaria and typhoid blood tests, plus day-care hydration observation at Dhreeti Clinic, Maulabag, Arrah.",
    schemaName: "Dengue, Malaria and Typhoid Fever",
    doctorId: "ganesh",
  },
  "ckd-kidney-care-ara": {
    title: "Chronic Kidney Disease (CKD) & Creatinine Testing in Arrah | Dhreeti Clinic",
    description:
      "Kidney screening (creatinine/eGFR, urine protein), CKD stage follow-up and nephrologist referral coordination at Dhreeti Clinic, Maulabag, Arrah.",
    schemaName: "Chronic Kidney Disease",
    doctorId: "ganesh",
  },
};

export const conditionSpokeUi: Record<
  Lang,
  {
    definitionHeading: string;
    symptomsHeading: string;
    redFlagsHeading: string;
    redFlagsNote: string;
    testsHeading: string;
    managementHeading: string;
    faqHeading: string;
    doctorHeading: string;
    hoursLabel: string;
    hoursValue: string;
    bookBtn: string;
    callBtn: string;
    waBtn: string;
    disclaimerNote: string;
    disclaimerLink: string;
    otherGuidesHeading: string;
    backToHub: string;
  }
> = {
  en: {
    definitionHeading: "Understanding the Condition",
    symptomsHeading: "Common Symptoms",
    redFlagsHeading: "Emergency Red Flags (Call 112)",
    redFlagsNote:
      "Dhreeti Clinic provides OPD consultation, diagnostics, and daytime observation. For any emergency sign below, call 112 or go directly to the nearest emergency / inpatient hospital first.",
    testsHeading: "Investigations at Dhreeti Clinic",
    managementHeading: "General Management & Follow-Up",
    faqHeading: "Frequently Asked Questions",
    doctorHeading: "Consulting Doctor",
    hoursLabel: "OPD Timings",
    hoursValue: "Mon–Fri: 8:00 AM–2:00 PM & 4:00–6:00 PM · Sat–Sun: 8:00 AM–12:00 PM",
    bookBtn: "Book Appointment",
    callBtn: "Call Clinic",
    waBtn: "WhatsApp",
    disclaimerNote:
      "Educational information only — not a substitute for an in-person OPD consultation, diagnosis, or prescription. In-house pharmacy serves clinic and OPD patients only (no online pharmacy sales).",
    disclaimerLink: "Read Medical Disclaimer",
    otherGuidesHeading: "More Condition Guides",
    backToHub: "← View all 12 specialties & full disease directory",
  },
  hi: {
    definitionHeading: "सरल परिभाषा और जानकारी",
    symptomsHeading: "मुख्य लक्षण",
    redFlagsHeading: "आपातकालीन चेतावनी संकेत (112 पर कॉल करें)",
    redFlagsNote:
      "धृति क्लीनिक में OPD परामर्श, जांच और डे-केयर अवलोकन उपलब्ध है। नीचे दिए किसी भी गंभीर लक्षण पर तुरंत 112 पर कॉल करें या नज़दीकी इमरजेंसी/IPD अस्पताल जाएँ।",
    testsHeading: "क्लीनिक में उपलब्ध जाँचें",
    managementHeading: "सामान्य प्रबंधन और फॉलो-अप",
    faqHeading: "अक्सर पूछे जाने वाले प्रश्न",
    doctorHeading: "परामर्शदाता डॉक्टर",
    hoursLabel: "OPD समय",
    hoursValue: "सोम–शुक्र: सुबह 8:00–2:00 और शाम 4:00–6:00 · शनि–रवि: सुबह 8:00–12:00",
    bookBtn: "अपॉइंटमेंट बुक करें",
    callBtn: "क्लीनिक को कॉल करें",
    waBtn: "WhatsApp",
    disclaimerNote:
      "यह जानकारी केवल शैक्षिक उद्देश्य के लिए है — व्यक्तिगत निदान या दवा के लिए OPD परामर्श आवश्यक है। इन-हाउस फ़ार्मेसी केवल क्लीनिक व OPD मरीज़ों के लिए है (कोई ऑनलाइन दवा बिक्री नहीं)।",
    disclaimerLink: "मेडिकल डिस्क्लेमर पढ़ें",
    otherGuidesHeading: "अन्य प्रमुख बीमारियों की गाइड",
    backToHub: "← सभी 12 श्रेणियाँ और संपूर्ण रोग निर्देशिका देखें",
  },
  ur: {
    definitionHeading: "آسان تعریف اور تعارف",
    symptomsHeading: "عام علامات",
    redFlagsHeading: "ایمرجنسی خطرے کی نشانیاں (112 پر کال کریں)",
    redFlagsNote:
      "دھریتی کلینک میں OPD مشاورت، ٹیسٹ اور دن کے وقت ڈے کیئر نگرانی دستیاب ہے۔ نیچے دی گئی کسی بھی سنگین علامت کی صورت میں فوراً 112 پر کال کریں یا قریبی ایمرجنسی/IPD اسپتال جائیں۔",
    testsHeading: "کلینک میں دستیاب ٹیسٹ",
    managementHeading: "عمومی انتظام اور فالو اپ",
    faqHeading: "اکثر پوچھے گئے سوالات",
    doctorHeading: "کنسلٹنگ ڈاکٹر",
    hoursLabel: "OPD اوقات",
    hoursValue: "پیر–جمعہ: صبح 8:00–2:00 اور شام 4:00–6:00 · ہفتہ–اتوار: صبح 8:00–12:00",
    bookBtn: "اپوائنٹمنٹ بک کریں",
    callBtn: "کلینک کو کال کریں",
    waBtn: "WhatsApp",
    disclaimerNote:
      "یہ معلومات صرف تعلیمی مقصد کے لیے ہیں — ذاتی تشخیص یا دوا کے لیے OPD معائنہ ضروری ہے۔ ان ہاؤس فارمیسی صرف کلینک اور OPD مریضوں کے لیے ہے (کوئی آن لائن فروخت نہیں)۔",
    disclaimerLink: "میڈیکل ڈسکلیمر پڑھیں",
    otherGuidesHeading: "دیگر اہم بیماریوں کی گائیڈز",
    backToHub: "← تمام 12 کیٹیگریز اور مکمل امراض کی فہرست دیکھیں",
  },
};

export const conditionSpokesByLang: Record<Lang, Record<ConditionSlug, ConditionSpokeData>> = {
  en: {
    "diabetes-care-ara": {
      cardTitle: "Diabetes (Sugar) Care",
      cardDesc: "Type 1, Type 2, prediabetes, HbA1c monitoring & complication screening.",
      terms: "Diabetes Mellitus · मधुमेह / शुगर · ذیابیطس / شوگر",
      heroTitle: "Diabetes (Sugar) Care in Maulabag, Arrah",
      heroSubtitle:
        "Structured OPD evaluation, blood sugar & HbA1c testing, lifestyle guidance, and annual eye, kidney & nerve complication screening.",
      definition: [
        "Diabetes mellitus is a long-term condition where blood glucose remains higher than normal because the body does not make enough insulin or does not use it effectively. It includes Type 1 diabetes, Type 2 diabetes, prediabetes, and gestational diabetes during pregnancy.",
        "Early diagnosis and steady follow-up help protect the kidneys, eyes, nerves, feet, and heart over the long term.",
      ],
      doctorName: "Dr. Ganesh Pandey, MBBS",
      doctorRole: "Consultant Physician · NMC Reg. No. 106994",
      symptoms: [
        "Increased thirst and frequent urination, especially at night",
        "Tiredness, constant hunger or unexplained weight loss",
        "Blurred vision or slow-healing minor wounds",
        "Tingling, burning or numbness in the feet or hands",
        "Many adults with Type 2 diabetes or prediabetes have no early symptoms",
      ],
      redFlags: [
        "Very high blood sugar with vomiting, stomach pain, fast breathing or drowsiness",
        "Low sugar (hypoglycemia): sweating, shaking, confusion or fainting",
        "Chest pain, breathlessness, facial drooping, slurred speech or one-sided weakness",
        "Foot ulcer with spreading redness, swelling, pus or blackened skin",
        "Fits or loss of consciousness — call 112 immediately",
      ],
      tests: [
        "Fasting & post-meal blood glucose (FBS / PPBS)",
        "HbA1c (3-month average blood sugar control)",
        "Kidney screening: Serum Creatinine / eGFR & Urine Albumin/Protein",
        "Lipid profile, blood pressure check & ECG when clinically advised",
      ],
      testsNote:
        "Eye (dilated retinal) checks or specialist endocrinology/foot-care referrals are coordinated with higher centres when needed.",
      management: [
        "Regular OPD reviews (typically every 3 months, or sooner if readings fluctuate)",
        "Balanced meals focusing on vegetables, pulses and whole grains; limiting sweets and refined flour",
        "Regular physical activity (about 30 minutes of walking on most days, if medically safe)",
        "Taking prescribed medicines or insulin consistently — never stopping on your own when readings look normal",
        "Daily foot inspection and review before religious or festival fasting",
      ],
      faqs: [
        {
          q: "Can I stop my diabetes tablets once my sugar is normal?",
          a: "No. Normal readings usually mean your medicines and diet are working. Always consult your doctor before changing or stopping treatment.",
        },
        {
          q: "How often should HbA1c and kidney tests be done?",
          a: "HbA1c is usually checked every 3 to 6 months based on control, while urine protein and creatinine/eGFR are commonly reviewed at least once a year.",
        },
        {
          q: "Should I check my doctor before fasting with diabetes?",
          a: "Yes. Medicines or insulin may need safe adjustment to prevent low blood sugar or dehydration during fasting.",
        },
        {
          q: "Does Dhreeti Clinic sell diabetes medicines online?",
          a: "No. Our in-house pharmacy strictly dispenses prescription medicines for clinic and OPD patients only.",
        },
      ],
      reviewedBy: "Reviewed by Dr. Ganesh Pandey, MBBS (NMC 106994) · Last updated: December 2026",
    },
    "hypertension-bp-ara": {
      cardTitle: "Hypertension (High BP)",
      cardDesc: "BP monitoring, ECG checks & heart/stroke risk reduction in Arrah.",
      terms: "Hypertension · उच्च रक्तचाप / ब्लड प्रेशर · ہائی بلڈ پریشر",
      heroTitle: "Hypertension (High Blood Pressure) Care in Arrah",
      heroSubtitle:
        "Accurate blood pressure checks, ECG evaluation, medicine review, and prevention guidance for heart, brain, and kidney health.",
      definition: [
        "Hypertension means the pressure of blood against the artery walls stays consistently elevated (often ≥140/90 mmHg in clinic readings, or as advised by your doctor). It includes primary (essential) hypertension, secondary hypertension due to another condition, and resistant hypertension.",
        "Because high blood pressure rarely causes symptoms early on, routine checking is the most reliable way to protect the heart, brain, eyes, and kidneys.",
      ],
      doctorName: "Dr. Ganesh Pandey, MBBS",
      doctorRole: "Consultant Physician · NMC Reg. No. 106994",
      symptoms: [
        "Most people feel completely normal — discovered only on a routine check",
        "Morning headache, light-headedness or dizziness",
        "Occasional palpitations or feeling tired easily",
        "Blurred vision or nosebleeds with very high readings",
      ],
      redFlags: [
        "Chest pain, heaviness, pressure or pain spreading to arm/jaw",
        "Severe breathlessness or sudden swelling of legs/face",
        "Sudden weakness or numbness on one side of the face, arm or leg",
        "Trouble speaking, sudden confusion or loss of vision",
        "BP above 180/120 mmHg with headache, vomiting, fits or any symptom above",
      ],
      tests: [
        "Standardised seated blood pressure checks and home BP diary review",
        "In-clinic 12-lead ECG to screen for strain or rhythm changes",
        "Blood & urine tests: kidney function (creatinine/eGFR), electrolytes, sugar & lipid profile",
        "Thyroid or pregnancy-related BP evaluation when indicated",
      ],
      testsNote:
        "Echocardiography, Doppler studies or specialist cardiology/nephrology care are coordinated via referral to a higher centre when required.",
      management: [
        "Reducing excess dietary salt (pickles, papad, packaged snacks and table salt)",
        "Daily medicines taken on schedule — even on days when you feel completely fine",
        "Regular walking, healthy weight, quality sleep and avoiding tobacco & alcohol",
        "Maintaining a simple BP diary (date, time, reading) to bring to every OPD visit",
        "Urgent medical advice if pregnant with elevated blood pressure",
      ],
      faqs: [
        {
          q: "My blood pressure reading is normal today. Can I stop my tablet?",
          a: "No. Stopping BP medicine suddenly can cause a rebound spike and increase stroke or heart risk. Any change must be guided by your doctor.",
        },
        {
          q: "When is ECG helpful for high blood pressure?",
          a: "ECG helps assess heart rhythm and look for signs of strain on the heart muscle, especially at initial diagnosis or when palpitations/chest discomfort occur.",
        },
        {
          q: "Should high BP during pregnancy be evaluated differently?",
          a: "Yes. Gestational hypertension and pre-eclampsia need joint monitoring with OB-GYN care to keep mother and baby safe.",
        },
      ],
      reviewedBy: "Reviewed by Dr. Ganesh Pandey, MBBS (NMC 106994) · Last updated: December 2026",
    },
    "fatty-liver-gallstones-ara": {
      cardTitle: "Fatty Liver & Gallstones",
      cardDesc: "MASLD/NAFLD, liver tests, USG evaluation & specialist referral.",
      terms: "Fatty Liver & Cholelithiasis · फैटी लिवर व पथरी · فیٹی لیور اور پتّے کی پتھری",
      heroTitle: "Fatty Liver (MASLD/NAFLD) & Gallstones Care in Arrah",
      heroSubtitle:
        "Abdominal ultrasound (USG), liver function blood tests (LFT), dietary guidance, and timely surgical or gastroenterology referral when needed.",
      definition: [
        "Fatty liver (now called MASLD/NAFLD) occurs when extra fat builds up inside liver cells, often linked with weight, diabetes, high cholesterol or alcohol use. Gallstones (cholelithiasis) are hardened deposits inside the gallbladder that may stay silent or cause upper-right abdominal pain.",
        "Early lifestyle steps and regular review help prevent liver inflammation and detect gallbladder complications before emergencies arise.",
      ],
      doctorName: "Dr. Ganesh Pandey & Dr. Pragya Rajesh (MBBS)",
      doctorRole: "Physician (NMC 106994) · OB-GYN & Ultrasound (NMC 106992)",
      symptoms: [
        "Fatty liver often has no symptoms; sometimes mild tiredness or right-side fullness",
        "Gallstones: sudden upper-right stomach pain, often after oily or heavy meals",
        "Nausea, bloating, acidity or indigestion",
        "Mild yellowing of eyes or dark urine in biliary/liver conditions",
      ],
      redFlags: [
        "Severe, constant upper abdominal pain lasting several hours with fever or chills",
        "Deep jaundice (yellow eyes/skin), very dark urine or pale clay-coloured stools",
        "Vomiting blood, black tarry stools or severe abdominal swelling",
        "Confusion, extreme drowsiness or persistent vomiting — seek emergency/IPD care (112)",
      ],
      tests: [
        "Abdominal Ultrasound (USG) — conducted strictly by Dr. Pragya Rajesh (MBBS, NMC 106992)",
        "Liver Function Tests (LFT: SGOT/AST, SGPT/ALT, bilirubin, ALP)",
        "Metabolic screening: blood sugar/HbA1c, lipid profile & Hepatitis B/C screening when advised",
        "CBC and amylase/lipase when acute gallbladder or pancreatic inflammation is suspected",
      ],
      testsNote:
        "Advanced tests such as FibroScan (transient elastography), CT/MRCP, endoscopy or laparoscopic gallbladder surgery are coordinated through referral to a higher centre when clinically indicated.",
      management: [
        "Gradual, sustainable weight management and regular walking (core treatment for MASLD/NAFLD)",
        "Limiting fried food, sugary drinks, refined carbohydrates and completely avoiding alcohol",
        "Controlling co-existing diabetes, cholesterol and blood pressure",
        "Avoiding unlabelled herbal powders or self-medicated painkillers that can strain the liver",
        "Planned surgical or gastroenterology referral for symptomatic gallstones or cirrhosis risk",
      ],
      faqs: [
        {
          q: "Can fatty liver improve with diet and exercise?",
          a: "Early-stage fatty liver can often improve significantly with sustained weight control, balanced nutrition, regular walking, diabetes/lipid control and avoiding alcohol.",
        },
        {
          q: "Is FibroScan available on-site at Dhreeti Clinic?",
          a: "No. Dhreeti Clinic offers abdominal USG and LFT blood tests on-site; when FibroScan or advanced liver imaging is needed, our doctors coordinate referral to an appropriate higher centre.",
        },
        {
          q: "Do all gallstones require immediate surgery?",
          a: "Not always. Silent stones are evaluated individually, while repeated pain, infection or biliary blockage needs timely referral to a qualified surgeon.",
        },
      ],
      reviewedBy:
        "Reviewed by Dr. Ganesh Pandey (NMC 106994) & Dr. Pragya Rajesh (NMC 106992), MBBS · Last updated: December 2026",
    },
    "thyroid-disorders-ara": {
      cardTitle: "Thyroid Disorders",
      cardDesc: "Hypo/hyperthyroidism, Hashimoto's, goiter, TSH testing & neck USG.",
      terms: "Thyroid Disorders · थायरॉइड रोग · تھائی رائیڈ امراض",
      heroTitle: "Thyroid Disorders Care in Maulabag, Arrah",
      heroSubtitle:
        "Evaluation and follow-up for hypothyroidism, hyperthyroidism, Hashimoto's thyroiditis, goiter, thyroid nodules, and thyroid care in pregnancy.",
      definition: [
        "The thyroid gland in the front of the neck controls metabolism, energy, heart rate, temperature, and reproductive health. An underactive thyroid (hypothyroidism) slows body processes down, while an overactive thyroid (hyperthyroidism) speeds them up.",
        "Thyroid balance is especially important during pregnancy, fertility planning, and long-term heart/bone health.",
      ],
      doctorName: "Dr. Ganesh Pandey & Dr. Pragya Rajesh (MBBS)",
      doctorRole: "Physician (NMC 106994) · OB-GYN & Ultrasound (NMC 106992)",
      symptoms: [
        "Hypothyroidism: tiredness, weight gain, constipation, dry skin, feeling cold, irregular periods",
        "Hyperthyroidism: weight loss despite appetite, fast heartbeat, tremors, heat intolerance, anxiety",
        "Visible swelling in the lower front neck (goiter) or a small lump (nodule)",
        "Hair thinning, mood changes or sleep disturbance",
      ],
      redFlags: [
        "Rapidly growing neck swelling with difficulty swallowing, breathing or hoarseness",
        "Very fast or irregular heartbeat, chest pain, high fever or severe agitation",
        "Extreme drowsiness, confusion or very slow heartbeat with swelling",
        "New shortness of breath or neck pain after swelling — seek emergency care (112)",
      ],
      tests: [
        "TSH, Free T3 and Free T4 blood tests",
        "Thyroid antibody testing (e.g., anti-TPO) when Hashimoto's or autoimmune disease is suspected",
        "Neck / Thyroid Ultrasound (USG) by Dr. Pragya Rajesh (MBBS, NMC 106992) when clinically advised",
        "Basic CBC, lipid profile, iron/B12 and pregnancy TSH monitoring",
      ],
      testsNote:
        "When FNAC (biopsy), thyroid scan or endocrinology/ENT surgical consultation is needed, we coordinate referral to a higher centre.",
      management: [
        "Taking thyroid medication consistently as advised (typically on an empty stomach in the morning for levothyroxine)",
        "Waiting before tea, coffee, iron or calcium tablets so medicine absorption is not reduced",
        "Repeating TSH tests every 6–12 weeks during dose changes, and periodically once stable",
        "Special closer monitoring before conception and throughout pregnancy",
      ],
      faqs: [
        {
          q: "Can I take calcium or iron tablets along with my thyroid pill?",
          a: "No — they can reduce thyroid medicine absorption. Usually they are separated by at least 4 hours; follow your doctor's exact timing advice.",
        },
        {
          q: "Why is thyroid testing important during pregnancy?",
          a: "Untreated thyroid imbalance during pregnancy can affect maternal health and baby's development, so trimester-wise checking is advised.",
        },
        {
          q: "Is every thyroid lump cancerous?",
          a: "No. Most thyroid nodules are benign, but any neck lump should be evaluated by a doctor with TSH testing and ultrasound.",
        },
      ],
      reviewedBy:
        "Reviewed by Dr. Ganesh Pandey (NMC 106994) & Dr. Pragya Rajesh (NMC 106992), MBBS · Last updated: December 2026",
    },
    "dengue-typhoid-fever-ara": {
      cardTitle: "Dengue, Malaria & Typhoid",
      cardDesc: "Fever blood tests, platelet checks & day-care hydration monitoring.",
      terms: "Dengue / Malaria / Typhoid · डेंगू, मलेरिया, टाइफाइड · ڈینگی، ملیریا، ٹائیفائیڈ",
      heroTitle: "Dengue, Malaria & Typhoid Fever Care in Arrah",
      heroSubtitle:
        "Timely blood testing, platelet tracking, hydration support, and daytime observation during Bihar's monsoon and post-monsoon fever seasons.",
      definition: [
        "In Ara and Bhojpur, fevers lasting more than 2–3 days commonly include viral fevers as well as mosquito-borne illnesses (dengue, malaria, chikungunya) and water/food-borne bacterial infections such as typhoid (enteric fever).",
        "Proper examination and targeted lab tests help differentiate viral from bacterial fever so unnecessary antibiotics and risky painkillers are avoided.",
      ],
      doctorName: "Dr. Ganesh Pandey, MBBS",
      doctorRole: "Consultant Physician · NMC Reg. No. 106994",
      symptoms: [
        "High fever with chills, headache, body ache or weakness",
        "Dengue: pain behind the eyes, joint/muscle pain, nausea or faint skin rash",
        "Malaria: fever with shivering/chills and sweating episodes",
        "Typhoid: step-wise rising fever, abdominal discomfort, poor appetite or loose motions/constipation",
      ],
      redFlags: [
        "Bleeding from gums or nose, vomiting blood, black stools or tiny red skin spots",
        "Severe abdominal pain, persistent vomiting or unable to drink fluids",
        "Extreme drowsiness, restlessness, confusion, fits or cold clammy hands/feet",
        "Very little urine output or rapidly falling platelet counts — go to an emergency/IPD hospital (112)",
      ],
      tests: [
        "CBC with Platelet Count and Hematocrit (PCV) — serial checks when advised",
        "Dengue NS1 antigen / IgM-IgG (based on day of fever)",
        "Malaria antigen / blood smear testing",
        "Typhoid screening (blood culture / appropriate tests guided by doctor) & urine routine/LFT if needed",
      ],
      testsNote:
        "Dhreeti Clinic provides daytime day-care hydration and observation; patients needing overnight admission, blood/platelet transfusion or ICU care are referred promptly to a higher centre.",
      management: [
        "Plenty of oral fluids: clean water, ORS, soups, coconut water and lemon water",
        "Paracetamol strictly at the advised dose for fever comfort",
        "Avoid aspirin, ibuprofen or diclofenac (NSAIDs) in suspected dengue — they raise bleeding risk",
        "Do not start leftover antibiotics or steroids without a doctor's evaluation",
        "Mosquito protection (nets, repellents) and removing stagnant water around the home",
      ],
      faqs: [
        {
          q: "When should I get a dengue or malaria test?",
          a: "If fever lasts beyond 48 hours, comes with chills, severe body/eye pain, rash, or occurs during the monsoon season, consult a doctor for the right day-specific test.",
        },
        {
          q: "Which painkiller should be avoided in dengue?",
          a: "Avoid ibuprofen, diclofenac, mefenamic acid and aspirin, as they can irritate the stomach and increase bleeding risk. Use only medicines advised by your doctor.",
        },
        {
          q: "Can Dhreeti Clinic admit dengue patients overnight?",
          a: "We offer daytime day-care observation and discharge when satisfactory. Patients requiring overnight IPD, platelet transfusion or critical care are coordinated for timely referral to a higher centre.",
        },
      ],
      reviewedBy: "Reviewed by Dr. Ganesh Pandey, MBBS (NMC 106994) · Last updated: December 2026",
    },
    "ckd-kidney-care-ara": {
      cardTitle: "CKD & Kidney Care",
      cardDesc: "Creatinine/eGFR, urine protein screening & nephrologist coordination.",
      terms: "Chronic Kidney Disease · क्रोनिक किडनी रोग · گردوں کی دائمی بیماری",
      heroTitle: "Chronic Kidney Disease (CKD) & Kidney Care in Arrah",
      heroSubtitle:
        "Early kidney screening for diabetes and high BP patients, creatinine/eGFR monitoring, safe-medicine review, and specialist nephrologist coordination.",
      definition: [
        "Chronic Kidney Disease (CKD) means the kidneys gradually lose their ability to filter waste and excess fluid from the blood (monitored across stages 1–5). Diabetes and uncontrolled high blood pressure are the two most common causes.",
        "Because early CKD is usually silent, simple yearly blood and urine tests can detect changes early when progression can be slowed effectively.",
      ],
      doctorName: "Dr. Ganesh Pandey, MBBS",
      doctorRole: "Consultant Physician · NMC Reg. No. 106994",
      symptoms: [
        "Often no symptoms in early stages",
        "Swelling of the feet, ankles, face or around the eyes",
        "Foamy urine or increased urination at night",
        "Fatigue, poor appetite, nausea, itching or hard-to-control BP in later stages",
      ],
      redFlags: [
        "Very little or no urine output",
        "Severe breathlessness, chest pain or rapidly worsening body swelling",
        "Confusion, severe drowsiness, muscle weakness or irregular heartbeat",
        "Repeated vomiting unable to keep fluids down — go immediately to emergency/IPD (112)",
      ],
      tests: [
        "Serum Creatinine with calculated eGFR and Blood Urea",
        "Urine routine & Urine Albumin/Protein testing (ACR / PCR)",
        "Electrolytes (Sodium, Potassium), Calcium, Phosphorus & CBC for anemia screening",
        "KUB Ultrasound (USG) by Dr. Pragya Rajesh (MBBS, NMC 106992) when clinically indicated",
      ],
      testsNote:
        "Dialysis, kidney biopsy or specialised nephrology management is coordinated via referral to a nephrologist and higher centre.",
      management: [
        "Tight control of blood pressure and blood sugar to protect remaining kidney function",
        "Avoiding painkillers like diclofenac/ibuprofen (NSAIDs) and unlabelled herbal remedies",
        "Checking with your doctor before taking any new medicine, antibiotic or contrast scan",
        "Individualised salt, protein, potassium and fluid advice strictly based on lab reports & stage",
        "Keeping all previous creatinine, urine and scan reports organised for specialist review",
      ],
      faqs: [
        {
          q: "Who should get checked for kidney disease every year?",
          a: "Anyone with diabetes, high blood pressure, a family history of kidney disease, heart disease, or long-term painkiller use should undergo yearly creatinine/eGFR and urine protein checks.",
        },
        {
          q: "Are common painkillers safe for people with CKD?",
          a: "Many NSAID painkillers (like ibuprofen or diclofenac) can worsen kidney function. Always consult your doctor before taking any pain medicine.",
        },
        {
          q: "Does a high creatinine reading always mean dialysis?",
          a: "No. Early-to-moderate CKD is managed with blood pressure/sugar control, safe medicines, diet review and periodic nephrologist coordination to slow progression.",
        },
      ],
      reviewedBy: "Reviewed by Dr. Ganesh Pandey, MBBS (NMC 106994) · Last updated: December 2026",
    },
  },
  hi: {
    "diabetes-care-ara": {
      cardTitle: "डायबिटीज (शुगर) देखभाल",
      cardDesc: "टाइप 1, टाइप 2, प्रीडायबिटीज, HbA1c जांच और स्क्रीनिंग।",
      terms: "Diabetes Mellitus · मधुमेह / शुगर · ذیابیطس / شوگر",
      heroTitle: "आरा में डायबिटीज (शुगर) परामर्श और जांच",
      heroSubtitle:
        "व्यवस्थित OPD जांच, ब्लड शुगर व HbA1c टेस्ट, जीवनशैली सलाह और आंखों, किडनी व नसों की वार्षिक स्क्रीनिंग।",
      definition: [
        "डायबिटीज (मधुमेह) एक दीर्घकालिक स्थिति है जिसमें खून में शुगर का स्तर सामान्य से अधिक बना रहता है। इसमें टाइप 1, टाइप 2, प्रीडायबिटीज और गर्भावस्था की शुगर (GDM) शामिल हैं।",
        "समय पर पहचान और नियमित फॉलो-अप से किडनी, आंखों, नसों, पैरों और हृदय को सुरक्षित रखने में मदद मिलती है।",
      ],
      doctorName: "डॉ. गणेश पांडेय, MBBS",
      doctorRole: "कंसल्टेंट फ़िज़िशियन · NMC पंजीकरण संख्या 106994",
      symptoms: [
        "बार-बार प्यास लगना और रात में अधिक पेशाब आना",
        "थकान, अधिक भूख लगना या बिना कारण वजन घटना",
        "धुँधला दिखना या चोट/घाव देर से भरना",
        "हाथ-पैरों में झुनझुनी, जलन या सुन्नपन",
        "कई लोगों में शुरुआती समय में कोई लक्षण नहीं दिखते",
      ],
      redFlags: [
        "बहुत बढ़ी हुई शुगर के साथ उल्टी, पेट दर्द, तेज सांस या बेहोशी जैसा लगना",
        "कम शुगर (हाइपोग्लाइसीमिया): पसीना, कंपकंपी, भ्रम या चक्कर आकर गिरना",
        "सीने में दर्द, सांस फूलना, चेहरा टेढ़ा होना, बोलने में दिक्कत या एक तरफ कमजोरी",
        "पैर के घाव में तेजी से सूजन, लालिमा, मवाद या कालापन",
        "दौरे पड़ना या बेहोशी — तुरंत 112 पर कॉल करें",
      ],
      tests: [
        "फास्टिंग व खाने के बाद ब्लड शुगर (FBS / PPBS)",
        "HbA1c (पिछले 3 महीने की औसत शुगर)",
        "किडनी स्क्रीनिंग: क्रिएटिनिन/eGFR व यूरिन प्रोटीन/एल्ब्यूमिन",
        "लिपिड प्रोफाइल, BP जांच और आवश्यकता पर ECG",
      ],
      testsNote:
        "आंखों के पर्दे (रेटिना) की जांच या विशेषज्ञ एंडोक्राइनोलॉजी/फुट-केयर हेतु आवश्यकता पड़ने पर हायर सेंटर रेफरल समन्वय किया जाता है।",
      management: [
        "नियमित OPD समीक्षा (आमतौर पर हर 3 महीने पर, या डॉक्टर की सलाह अनुसार)",
        "संतुलित भोजन: सब्जियाँ, दालें व साबुत अनाज अधिक; मिठाई और मैदा कम",
        "नियमित टहलना (डॉक्टर की सहमति से अधिकतर दिन ~30 मिनट)",
        "दवा या इंसुलिन समय पर लेना — शुगर सामान्य आने पर खुद से कभी बंद न करें",
        "रोज़ पैरों की जांच और व्रत/रमज़ान से पहले डॉक्टर से सलाह",
      ],
      faqs: [
        {
          q: "शुगर नॉर्मल आ गई है, क्या मैं दवा बंद कर सकता/सकती हूँ?",
          a: "नहीं। सामान्य रीडिंग का मतलब है कि दवा और परहेज़ असर कर रहे हैं। डॉक्टर से पूछे बिना दवा बंद या कम न करें।",
        },
        {
          q: "HbA1c और किडनी टेस्ट कितनी बार कराना चाहिए?",
          a: "आमतौर पर HbA1c हर 3–6 महीने में और किडनी जांच (क्रिएटिनिन व यूरिन प्रोटीन) साल में कम से कम एक बार कराई जाती है।",
        },
        {
          q: "क्या व्रत या उपवास से पहले डॉक्टर से पूछना ज़रूरी है?",
          a: "हाँ। दवा या इंसुलिन की मात्रा को सुरक्षित रूप से समायोजित करना ज़रूरी होता है ताकि अचानक शुगर कम न हो।",
        },
        {
          q: "क्या धृति क्लीनिक ऑनलाइन शुगर की दवा बेचता है?",
          a: "नहीं। हमारी इन-हाउस फ़ार्मेसी केवल क्लीनिक और OPD मरीज़ों को पर्चे पर दवा देती है।",
        },
      ],
      reviewedBy: "समीक्षित: डॉ. गणेश पांडेय, MBBS (NMC 106994) · अंतिम अपडेट: दिसंबर 2026",
    },
    "hypertension-bp-ara": {
      cardTitle: "हाइपरटेंशन (हाई BP)",
      cardDesc: "BP निगरानी, ECG जांच और हृदय/स्ट्रोक जोखिम नियंत्रण।",
      terms: "Hypertension · उच्च रक्तचाप / ब्लड प्रेशर · ہائی بلڈ پریشر",
      heroTitle: "आरा में हाई ब्लड प्रेशर (हाइपरटेंशन) और ECG जांच",
      heroSubtitle:
        "सटीक BP जांच, ECG मूल्यांकन, दवा समीक्षा और हृदय, मस्तिष्क व किडनी की सुरक्षा हेतु नियमित मार्गदर्शन।",
      definition: [
        "हाइपरटेंशन का अर्थ है रक्त वाहिकाओं की दीवारों पर लगातार बढ़ा हुआ दबाव (क्लीनिक में अक्सर ≥140/90 mmHg या डॉक्टर द्वारा निर्धारित लक्ष्य से ऊपर)।",
        "शुरुआती दौर में कोई लक्षण न होने के कारण नियमित जांच ही हृदय, दिमाग और किडनी को सुरक्षित रखने का सही तरीका है।",
      ],
      doctorName: "डॉ. गणेश पांडेय, MBBS",
      doctorRole: "कंसल्टेंट फ़िज़िशियन · NMC पंजीकरण संख्या 106994",
      symptoms: [
        "अधिकांश मामलों में कोई लक्षण नहीं दिखते",
        "सुबह के समय सिरदर्द या हल्का चक्कर आना",
        "दिल की धड़कन महसूस होना या जल्दी थकान लगना",
        "बहुत अधिक BP होने पर धुँधला दिखना या नाक से खून आना",
      ],
      redFlags: [
        "सीने में दर्द, भारीपन या बांह/जबड़े तक फैलने वाला दर्द",
        "अचानक तेज सांस फूलना या चेहरे/पैरों में सूजन",
        "चेहरे, हाथ या पैर के एक तरफ अचानक सुन्नपन या कमजोरी",
        "बोलने में कठिनाई, भ्रम या अचानक दिखना बंद होना",
        "BP 180/120 mmHg से ऊपर और सिरदर्द, उल्टी या दौरे — तुरंत 112",
      ],
      tests: [
        "मानक तरीके से BP मापन और घरेलू BP डायरी की समीक्षा",
        "क्लीनिक में 12-लीड ECG (हृदय की गति व दबाव जांच)",
        "खून व पेशाब जांच: क्रिएटिनिन/eGFR, शुगर, कोलेस्ट्रॉल व इलेक्ट्रोलाइट्स",
        "आवश्यक होने पर थायरॉइड या गर्भावस्था से जुड़ी BP जांच",
      ],
      testsNote:
        "इकोकार्डियोग्राफी (Echo) या विशेषज्ञ कार्डियोलॉजी/नेफ्रोलॉजी सलाह की जरूरत पर हायर सेंटर रेफरल समन्वय किया जाता है।",
      management: [
        "अतिरिक्त नमक कम करें (अचार, पापड़, नमकीन और पैकेट वाले स्नैक्स)",
        "दवा रोज़ तय समय पर लें — बिल्कुल ठीक महसूस होने पर भी बंद न करें",
        "नियमित टहलना, वजन नियंत्रण, अच्छी नींद और तंबाकू/शराब से दूरी",
        "हर OPD विज़िट पर अपनी BP डायरी (तारीख, समय, रीडिंग) साथ लाएँ",
        "गर्भावस्था में BP बढ़ने पर तुरंत स्त्री रोग विशेषज्ञ के साथ संयुक्त जांच",
      ],
      faqs: [
        {
          q: "मेरा BP आज नॉर्मल है, क्या दवा रोक दूँ?",
          a: "बिल्कुल नहीं। अचानक दवा बंद करने से BP तेजी से बढ़ सकता है और स्ट्रोक/हार्ट अटैक का खतरा होता है।",
        },
        {
          q: "हाई BP में ECG क्यों कराया जाता है?",
          a: "ECG से हृदय की धड़कन और मांसपेशियों पर पड़े अतिरिक्त दबाव की प्रारंभिक जानकारी मिलती है।",
        },
        {
          q: "गर्भावस्था के दौरान हाई BP में क्या करना चाहिए?",
          a: "यह विशेष स्थिति होती है जिसमें जनरल फ़िज़िशियन और स्त्री रोग विशेषज्ञ की नियमित संयुक्त निगरानी आवश्यक है।",
        },
      ],
      reviewedBy: "समीक्षित: डॉ. गणेश पांडेय, MBBS (NMC 106994) · अंतिम अपडेट: दिसंबर 2026",
    },
    "fatty-liver-gallstones-ara": {
      cardTitle: "फैटी लिवर और पथरी",
      cardDesc: "MASLD/NAFLD, LFT जांच, USG मूल्यांकन और विशेषज्ञ समन्वय।",
      terms: "Fatty Liver & Cholelithiasis · फैटी लिवर व पथरी · فیٹی لیور اور پتّے کی پتھری",
      heroTitle: "आरा में फैटी लिवर और पित्ताशय की पथरी (USG एवं LFT)",
      heroSubtitle:
        "पेट का अल्ट्रासाउंड (USG), लिवर फंक्शन टेस्ट (LFT), आहार मार्गदर्शन और आवश्यकता पर विशेषज्ञ सर्जरी/गैस्ट्रो रेफरल।",
      definition: [
        "फैटी लिवर (MASLD/NAFLD) तब होता है जब लिवर की कोशिकाओं में अतिरिक्त चर्बी जमा होने लगती है। पित्ताशय की पथरी (Cholelithiasis) गॉलब्लैडर में जमा कठोर कण होते हैं जो कभी शांत रहते हैं तो कभी तेज दर्द पैदा करते हैं।",
        "शुरुआती जीवनशैली बदलाव और नियमित जांच से गंभीर सूजन व जटिलताओं से बचा जा सकता है।",
      ],
      doctorName: "डॉ. गणेश पांडेय एवं डॉ. प्रज्ञा राजेश (MBBS)",
      doctorRole: "फ़िज़िशियन (NMC 106994) · स्त्री रोग व अल्ट्रासाउंड (NMC 106992)",
      symptoms: [
        "फैटी लिवर में अक्सर कोई लक्षण नहीं; कभी-कभी दाहिने पेट में भारीपन या थकान",
        "पित्ताशय पथरी में तेल/भारी भोजन के बाद ऊपरी दाहिने पेट में अचानक दर्द",
        "मतली, गैस, पेट फूलना या अपच",
        "कुछ स्थितियों में आंखों में हल्का पीलापन या गहरे रंग का पेशाब",
      ],
      redFlags: [
        "तेज लगातार पेट दर्द के साथ बुखार या कंपकंपी",
        "गहरा पीलिया (आंखें/त्वचा पीली), गहरा पेशाब या मिट्टी जैसा हल्का मल",
        "खून की उल्टी, काला मल या पेट में तेजी से पानी/सूजन",
        "भ्रम, अत्यधिक सुस्ती या लगातार उल्टी — तुरंत इमरजेंसी/IPD जाएँ (112)",
      ],
      tests: [
        "पेट का अल्ट्रासाउंड (USG) — केवल डॉ. प्रज्ञा राजेश (MBBS, NMC 106992) द्वारा",
        "लिवर फंक्शन टेस्ट (LFT: SGOT, SGPT, बिलिरुबिन, ALP)",
        "शुगर/HbA1c, लिपिड प्रोफाइल और सलाह अनुसार हेपेटाइटिस B/C जांच",
        "आवश्यकता पर CBC व एमाइलेज़/लाइपेज़",
      ],
      testsNote:
        "FibroScan, CT/MRCP, एंडोस्कोपी या लैप्रोस्कोपिक सर्जरी जैसी उन्नत सेवाओं के लिए डॉक्टर उपयुक्त हायर सेंटर रेफरल समन्वय करते हैं।",
      management: [
        "धीरे-धीरे वजन नियंत्रण और रोज़ नियमित टहलना",
        "तला-भुना खाना, मीठे पेय और मैदा कम करें; शराब से पूरी तरह दूर रहें",
        "डायबिटीज, कोलेस्ट्रॉल और ब्लड प्रेशर का संतुलित नियंत्रण",
        "बिना सलाह के जड़ी-बूटी पाउडर या दर्द की गोलियां न लें",
        "लक्षण वाली पथरी में समय पर विशेषज्ञ सर्जन से परामर्श",
      ],
      faqs: [
        {
          q: "क्या डाइट और टहलने से फैटी लिवर ठीक हो सकता है?",
          a: "शुरुआती फैटी लिवर में वजन नियंत्रण, संतुलित आहार, नियमित व्यायाम और शराब से बचाव से काफ़ी सुधार देखा जाता है।",
        },
        {
          q: "क्या धृति क्लीनिक में FibroScan उपलब्ध है?",
          a: "नहीं। हमारे क्लीनिक में USG और LFT जांच उपलब्ध है; यदि FibroScan या विशेष लिवर इमेजिंग की जरूरत हो तो हम हायर सेंटर रेफरल में मदद करते हैं।",
        },
        {
          q: "क्या हर पित्ताशय की पथरी में तुरंत ऑपरेशन जरूरी होता है?",
          a: "हर मामले का मूल्यांकन अलग होता है। बार-बार दर्द, संक्रमण या रुकावट हो तो सर्जन की सलाह लेना ज़रूरी है।",
        },
      ],
      reviewedBy:
        "समीक्षित: डॉ. गणेश पांडेय (NMC 106994) एवं डॉ. प्रज्ञा राजेश (NMC 106992), MBBS · अंतिम अपडेट: दिसंबर 2026",
    },
    "thyroid-disorders-ara": {
      cardTitle: "थायरॉइड रोग",
      cardDesc: "हाइपो/हाइपरथायरॉइडिज़्म, हाशिमोटो, घेंघा, TSH और USG जांच।",
      terms: "Thyroid Disorders · थायरॉइड रोग · تھائی رائیڈ امراض",
      heroTitle: "आरा में थायरॉइड रोग जांच और परामर्श",
      heroSubtitle:
        "हाइपोथायरॉइडिज़्म, हाइपरथायरॉइडिज़्म, हाशिमोटो, घेंघा (गोइटर), नोड्यूल और गर्भावस्था में थायरॉइड निगरानी।",
      definition: [
        "गले के आगे स्थित थायरॉइड ग्रंथि शरीर की ऊर्जा, मेटाबॉलिज़्म, धड़कन और हार्मोन संतुलन को नियंत्रित करती है। इसके कम काम करने को हाइपोथायरॉइडिज़्म और अधिक काम करने को हाइपरथायरॉइडिज़्म कहते हैं।",
        "गर्भावस्था की योजना और गर्भवती महिलाओं में थायरॉइड संतुलन विशेष रूप से महत्वपूर्ण होता है।",
      ],
      doctorName: "डॉ. गणेश पांडेय एवं डॉ. प्रज्ञा राजेश (MBBS)",
      doctorRole: "फ़िज़िशियन (NMC 106994) · स्त्री रोग व अल्ट्रासाउंड (NMC 106992)",
      symptoms: [
        "हाइपोथायरॉइडिज़्म: थकान, वजन बढ़ना, कब्ज, सूखी त्वचा, ठंड अधिक लगना, अनियमित पीरियड्स",
        "हाइपरथायरॉइडिज़्म: वजन घटना, तेज धड़कन, हाथ कांपना, गर्मी लगना, बेचैनी",
        "गले के निचले सामने हिस्से में सूजन (घेंघा) या छोटी गांठ",
        "बाल झड़ना, नींद में दिक्कत या मूड बदलाव",
      ],
      redFlags: [
        "गले की सूजन तेजी से बढ़ने के साथ निगलने/सांस लेने में दिक्कत या आवाज़ भारी होना",
        "अत्यधिक तेज/अनियमित धड़कन, सीने में दर्द या तेज बुखार",
        "अत्यधिक सुस्ती, भ्रम या बहुत धीमी धड़कन",
        "सांस लेने में कठिनाई होने पर तुरंत 112 या नजदीकी इमरजेंसी जाएँ",
      ],
      tests: [
        "TSH, Free T3 और Free T4 ब्लड टेस्ट",
        "संदेह होने पर थायरॉइड एंटीबॉडी (anti-TPO) जांच",
        "गर्दन/थायरॉइड का अल्ट्रासाउंड (USG) — डॉ. प्रज्ञा राजेश (MBBS, NMC 106992) द्वारा",
        "CBC, लिपिड प्रोफाइल और गर्भावस्था में नियमित TSH निगरानी",
      ],
      testsNote:
        "यदि FNAC जांच, थायरॉइड स्कैन या एंडोक्राइन/ENT सर्जरी की आवश्यकता हो, तो हायर सेंटर रेफरल समन्वय किया जाता है।",
      management: [
        "थायरॉइड की दवा रोज़ निर्धारित समय पर (आमतौर पर सुबह खाली पेट) लें",
        "चाय, कॉफी, आयरन या कैल्शियम की गोली के साथ उचित अंतर रखें",
        "डोज़ बदलने पर हर 6–12 हफ्ते में TSH जांच और स्थिर होने पर नियमित फॉलो-अप",
        "गर्भावस्था से पहले व दौरान विशेष निगरानी",
      ],
      faqs: [
        {
          q: "क्या थायरॉइड की गोली के साथ आयरन या कैल्शियम ले सकते हैं?",
          a: "नहीं, इससे दवा का असर कम हो सकता है। आमतौर पर कम से कम 4 घंटे का अंतर रखा जाता है; डॉक्टर की सलाह मानें।",
        },
        {
          q: "गर्भावस्था में थायरॉइड जांच क्यों ज़रूरी है?",
          a: "सही थायरॉइड संतुलन माँ के स्वास्थ्य और शिशु के विकास दोनों के लिए आवश्यक होता है।",
        },
        {
          q: "क्या गले में हर थायरॉइड गांठ खतरनाक होती है?",
          a: "नहीं, अधिकतर गांठें सामान्य (बिनइन) होती हैं, लेकिन जांच व USG करवाना जरूरी है।",
        },
      ],
      reviewedBy:
        "समीक्षित: डॉ. गणेश पांडेय (NMC 106994) एवं डॉ. प्रज्ञा राजेश (NMC 106992), MBBS · अंतिम अपडेट: दिसंबर 2026",
    },
    "dengue-typhoid-fever-ara": {
      cardTitle: "डेंगू, मलेरिया और टाइफाइड",
      cardDesc: "खून जांच, प्लेटलेट निगरानी और डे-केयर हाइड्रेशन सलाह।",
      terms: "Dengue / Malaria / Typhoid · डेंगू, मलेरिया, टाइफाइड · ڈینگی، ملیریا، ٹائیفائیڈ",
      heroTitle: "आरा में डेंगू, मलेरिया और टाइफाइड बुखार जांच",
      heroSubtitle:
        "मौसमी बुखार में समय पर खून जांच, प्लेटलेट ट्रैकिंग, तरल सलाह और डे-केयर निगरानी।",
      definition: [
        "आरा और भोजपुर क्षेत्र में 2–3 दिन से अधिक चलने वाले बुखार में वायरल के अलावा मच्छर जनित रोग (डेंगू, मलेरिया, चिकनगुनिया) और दूषित पानी/भोजन से टाइफाइड आम हैं।",
        "सही जांच से वायरल और बैक्टीरियल बुखार में अंतर कर सुरक्षित उपचार तय किया जाता है।",
      ],
      doctorName: "डॉ. गणेश पांडेय, MBBS",
      doctorRole: "कंसल्टेंट फ़िज़िशियन · NMC पंजीकरण संख्या 106994",
      symptoms: [
        "तेज बुखार, कंपकंपी, सिरदर्द, शरीर में दर्द और कमजोरी",
        "डेंगू: आंखों के पीछे दर्द, जोड़ों/मांसपेशियों में दर्द, मतली या त्वचा पर चकत्ते",
        "मलेरिया: ठंड व कंपकंपी के साथ बार-बार बुखार और पसीना आना",
        "टाइफाइड: धीरे-धीरे बढ़ने वाला बुखार, पेट में परेशानी, भूख न लगना या दस्त/कब्ज",
      ],
      redFlags: [
        "मसूड़ों या नाक से खून आना, खून की उल्टी, काला मल या त्वचा पर लाल धब्बे",
        "तेज पेट दर्द, लगातार उल्टी या पानी न पी पाना",
        "अत्यधिक सुस्ती, बेचैनी, भ्रम, दौरे या हाथ-पैर ठंडे पड़ना",
        "पेशाब बहुत कम होना या प्लेटलेट तेजी से गिरना — तुरंत इमरजेंसी/IPD जाएँ (112)",
      ],
      tests: [
        "CBC एवं प्लेटलेट काउंट (PCV सहित, जरूरत अनुसार दोहराना)",
        "डेंगू NS1 एंटीजन / IgM-IgG (बुखार के दिन के अनुसार)",
        "मलेरिया एंटीजन / ब्लड स्मीयर जांच",
        "टाइफाइड जांच व आवश्यकता अनुसार यूरिन रूटीन / LFT",
      ],
      testsNote:
        "धृति क्लीनिक में दिन के समय डे-केयर अवलोकन उपलब्ध है; रात भर भर्ती, प्लेटलेट ट्रांसफ्यूज़न या ICU की जरूरत पर तुरंत हायर सेंटर रेफरल किया जाता है।",
      management: [
        "पर्याप्त तरल पदार्थ लें: साफ पानी, ORS, सूप, नारियल पानी व नींबू पानी",
        "केवल डॉक्टर द्वारा बताई मात्रा में पैरासिटामोल लें",
        "डेंगू के संदेह में एस्पिरिन, इबुप्रोफेन या डाइक्लोफेनाक (NSAIDs) न लें",
        "बिना जांच खुद से एंटीबायोटिक या स्टेरॉयड शुरू न करें",
        "मच्छरदानी का उपयोग करें और घर के आसपास पानी जमा न होने दें",
      ],
      faqs: [
        {
          q: "डेंगू या मलेरिया की जांच कब करवानी चाहिए?",
          a: "यदि बुखार 48 घंटे से अधिक रहे, ठंड लगे, आंखों/बदन में तेज दर्द हो या चकत्ते दिखें, तो डॉक्टर की सलाह पर सही जांच कराएँ।",
        },
        {
          q: "डेंगू में कौन-सी दर्द की दवा नहीं लेनी चाहिए?",
          a: "इबुप्रोफेन, डाइक्लोफेनाक, मेफेनामिक एसिड और एस्पिरिन से बचें क्योंकि ये रक्तस्राव का खतरा बढ़ा सकती हैं।",
        },
        {
          q: "क्या धृति क्लीनिक में डेंगू मरीज़ों को रात में भर्ती किया जाता है?",
          a: "हम दिन भर डे-केयर निगरानी रखते हैं और स्थिति संतोषजनक होने पर डिस्चार्ज करते हैं; रात भर भर्ती या प्लेटलेट चढ़ाने की जरूरत होने पर हायर सेंटर रेफर किया जाता है।",
        },
      ],
      reviewedBy: "समीक्षित: डॉ. गणेश पांडेय, MBBS (NMC 106994) · अंतिम अपडेट: दिसंबर 2026",
    },
    "ckd-kidney-care-ara": {
      cardTitle: "CKD और किडनी सुरक्षा",
      cardDesc: "क्रिएटिनिन/eGFR, यूरिन प्रोटीन जांच और नेफ्रोलॉजिस्ट समन्वय।",
      terms: "Chronic Kidney Disease · क्रोनिक किडनी रोग · گردوں کی دائمی بیماری",
      heroTitle: "आरा में क्रोनिक किडनी डिजीज (CKD) और जांच",
      heroSubtitle:
        "डायबिटीज व हाई BP रोगियों की वार्षिक किडनी स्क्रीनिंग, क्रिएटिनिन/eGFR निगरानी और नेफ्रोलॉजिस्ट समन्वय।",
      definition: [
        "क्रोनिक किडनी डिजीज (CKD) में किडनी की खून साफ करने की क्षमता धीरे-धीरे कम होने लगती है (स्टेज 1–5)। डायबिटीज और अनियंत्रित हाई BP इसके सबसे सामान्य कारण हैं।",
        "शुरुआती चरण में कोई लक्षण न दिखने के कारण साधारण खून व पेशाब जांच से इसे समय पर पकड़ा जा सकता है।",
      ],
      doctorName: "डॉ. गणेश पांडेय, MBBS",
      doctorRole: "कंसल्टेंट फ़िज़िशियन · NMC पंजीकरण संख्या 106994",
      symptoms: [
        "शुरुआती अवस्था में अक्सर कोई लक्षण नहीं",
        "पैर, टखने, चेहरे या आंखों के आसपास सूजन",
        "झाग वाला पेशाब या रात में अधिक पेशाब आना",
        "बाद की अवस्था में थकान, भूख कम लगना, मतली, खुजली या अनियंत्रित BP",
      ],
      redFlags: [
        "पेशाब बहुत कम या बिल्कुल बंद होना",
        "अत्यधिक सांस फूलना, सीने में दर्द या तेजी से सूजन बढ़ना",
        "भ्रम, बहुत अधिक सुस्ती, मांसपेशियों में कमजोरी या अनियमित धड़कन",
        "लगातार उल्टी होने पर तुरंत इमरजेंसी/IPD जाएँ (112)",
      ],
      tests: [
        "सीरम क्रिएटिनिन (eGFR सहित) और ब्लड यूरिया",
        "यूरिन रूटीन व यूरिन एल्ब्यूमिन/प्रोटीन जांच",
        "इलेक्ट्रोलाइट्स (सोडियम, पोटैशियम), कैल्शियम, फॉस्फोरस और CBC",
        "आवश्यकता पर KUB अल्ट्रासाउंड (USG) — डॉ. प्रज्ञा राजेश (MBBS, NMC 106992)",
      ],
      testsNote:
        "डायलिसिस, किडनी बायोप्सी या विशेष नेफ्रोलॉजी उपचार के लिए नेफ्रोलॉजिस्ट व हायर सेंटर रेफरल समन्वय किया जाता है।",
      management: [
        "ब्लड प्रेशर और शुगर को नियंत्रित रखें",
        "बिना डॉक्टर से पूछे दर्द निवारक गोलियां (NSAIDs) और जड़ी-बूटी दवाएँ न लें",
        "कोई भी नई दवा शुरू करने से पहले अपनी किडनी रिपोर्ट दिखाएँ",
        "नमक, प्रोटीन, पोटैशियम व पानी की मात्रा सिर्फ अपनी रिपोर्ट के आधार पर डॉक्टर से तय करें",
        "अपनी सभी पुरानी रिपोर्ट और स्कैन एक फाइल में संभालकर लाएँ",
      ],
      faqs: [
        {
          q: "किडनी जांच साल में एक बार किन्हें करवानी चाहिए?",
          a: "डायबिटीज, हाई BP, पारिवारिक इतिहास या लंबे समय तक दर्द निवारक लेने वालों को सालाना क्रिएटिनिन/eGFR व यूरिन प्रोटीन जांच करानी चाहिए।",
        },
        {
          q: "क्या सामान्य दर्द की गोलियां किडनी के लिए सुरक्षित हैं?",
          a: "इबुप्रोफेन या डाइक्लोफेनाक जैसी कई दर्द निवारक दवाएँ किडनी को नुकसान पहुँचा सकती हैं। हमेशा डॉक्टर से पूछकर ही दवा लें।",
        },
        {
          q: "क्या क्रिएटिनिन बढ़ने का मतलब हमेशा डायलिसिस होता है?",
          a: "नहीं। शुरुआती व मध्यम चरणों को BP/शुगर नियंत्रण, सुरक्षित दवाओं और विशेषज्ञ फॉलो-अप से संभाला जाता है।",
        },
      ],
      reviewedBy: "समीक्षित: डॉ. गणेश पांडेय, MBBS (NMC 106994) · अंतिम अपडेट: दिसंबर 2026",
    },
  },
  ur: {
    "diabetes-care-ara": {
      cardTitle: "ذیابیطس (شوگر) کی دیکھ بھال",
      cardDesc: "ٹائپ 1، ٹائپ 2، پری ذیابیطس، HbA1c ٹیسٹ اور اسکریننگ۔",
      terms: "Diabetes Mellitus · मधुमेह / शुगर · ذیابیطس / شوگر",
      heroTitle: "آرا میں ذیابیطس (شوگر) کا معائنہ اور ٹیسٹ",
      heroSubtitle:
        "منظم OPD معائنہ، بلڈ شوگر و HbA1c ٹیسٹ، طرزِ زندگی کی رہنمائی اور آنکھوں، گردوں و اعصاب کی سالانہ اسکریننگ۔",
      definition: [
        "ذیابیطس ایک طویل مدتی مرض ہے جس میں خون میں شوگر کی مقدار معمول سے زیادہ رہتی ہے۔ اس میں ٹائپ 1، ٹائپ 2، پری ذیابیطس اور حمل کے دوران شوگر شامل ہیں۔",
        "بروقت تشخیص اور باقاعدہ فالو اپ سے گردوں، آنکھوں، اعصاب، پاؤں اور دل کی حفاظت ممکن ہوتی ہے۔",
      ],
      doctorName: "ڈاکٹر گنیش پانڈے، MBBS",
      doctorRole: "کنسلٹنٹ فزیشن · NMC رجسٹریشن نمبر 106994",
      symptoms: [
        "زیادہ پیاس لگنا اور رات کو بار بار پیشاب آنا",
        "تھکاوٹ، زیادہ بھوک یا بلاوجہ وزن کم ہونا",
        "دھندلا دکھائی دینا یا زخم دیر سے بھرنا",
        "ہاتھ پاؤں میں جھنجھناہٹ یا سن پن",
        "ابتدائی مرحلے میں بہت سے افراد کو کوئی علامت نہیں ہوتی",
      ],
      redFlags: [
        "بہت زیادہ شوگر کے ساتھ قے، پیٹ درد، تیز سانس یا غنودگی",
        "کم شوگر: پسینہ آنا، کپکپی، الجھن یا بے ہوشی",
        "سینے میں درد، سانس کی تکلیف، چہرے کا ٹیڑھا پن یا ایک طرف کمزوری",
        "پاؤں کے زخم میں پھیلتی سوجن، لالی یا سیاہی",
        "دورے یا بے ہوشی — فوراً 112 پر کال کریں",
      ],
      tests: [
        "فاسٹنگ اور کھانے کے بعد بلڈ شوگر (FBS / PPBS)",
        "HbA1c (گزشتہ 3 ماہ کی اوسط شوگر)",
        "گردوں کی اسکریننگ: کریٹینن/eGFR اور پیشاب پروٹین",
        "لپڈ پروفائل، BP جانچ اور ضرورت پر ECG",
      ],
      testsNote:
        "آنکھوں کے معائنے یا اینڈوکرائنالوجی/فٹ کیئر کے لیے ضرورت پر ہائر سینٹر ریفرل ہم آہنگی کی جاتی ہے۔",
      management: [
        "باقاعدہ OPD جائزہ (عموماً ہر 3 ماہ بعد یا ڈاکٹر کے مشورے سے)",
        "متوازن غذا: سبزیاں، دالیں اور ثابت اناج؛ مٹھائی اور میدہ کم کریں",
        "باقاعدہ چہل قدمی (ڈاکٹر کی اجازت سے روزانہ تقریباً 30 منٹ)",
        "ادویات یا انسولین وقت پر لیں — شوگر نارمل ہونے پر خود سے بند نہ کریں",
        "روزانہ پاؤں کا معائنہ اور روزے سے پہلے ڈاکٹر سے مشورہ",
      ],
      faqs: [
        {
          q: "شوگر نارمل ہو گئی ہے، کیا میں دوا بند کر دوں؟",
          a: "نہیں۔ نارمل ریڈنگ کا مطلب ہے کہ دوا اور پرہیز کام کر رہے ہیں۔ ڈاکٹر کے مشورے کے بغیر دوا بند نہ کریں۔",
        },
        {
          q: "HbA1c اور گردوں کے ٹیسٹ کب کرانے چاہئیں؟",
          a: "HbA1c عموماً ہر 3 سے 6 ماہ میں اور گردوں کی جانچ سال میں کم از کم ایک بار کرائی جاتی ہے۔",
        },
        {
          q: "کیا روزے سے پہلے ڈاکٹر سے مشورہ ضروری ہے؟",
          a: "جی ہاں، تاکہ ادویات یا انسولین کی مقدار محفوظ طریقے سے ایڈجسٹ کی جا سکے۔",
        },
        {
          q: "کیا دھریتی کلینک آن لائن دوائیں فروخت کرتا ہے؟",
          a: "نہیں۔ ہماری ان ہاؤس فارمیسی صرف کلینک اور OPD مریضوں کے لیے ہے۔",
        },
      ],
      reviewedBy: "نظرِ ثانی: ڈاکٹر گنیش پانڈے، MBBS (NMC 106994) · آخری اپڈیٹ: دسمبر 2026",
    },
    "hypertension-bp-ara": {
      cardTitle: "ہائی بلڈ پریشر (ہائپرٹینشن)",
      cardDesc: "BP کی نگرانی، ECG جانچ اور دل و فالج سے بچاؤ۔",
      terms: "Hypertension · उच्च रक्तचाप / ब्लड प्रेशर · ہائی بلڈ پریشر",
      heroTitle: "آرا میں ہائی بلڈ پریشر اور ECG جانچ",
      heroSubtitle:
        "درست BP معائنہ، ECG جائزہ، ادویات کی نگرانی اور دل، دماغ و گردوں کی حفاظت کے لیے رہنمائی۔",
      definition: [
        "ہائپرٹینشن کا مطلب خون کی نالیوں پر مسلسل بڑھا ہوا دباؤ ہے۔ ابتدائی مرحلے میں اس کی عموماً کوئی علامت نہیں ہوتی، اسی لیے باقاعدہ چیک اپ ضروری ہے۔",
      ],
      doctorName: "ڈاکٹر گنیش پانڈے، MBBS",
      doctorRole: "کنسلٹنٹ فزیشن · NMC رجسٹریشن نمبر 106994",
      symptoms: [
        "زیادہ تر مریضوں میں کوئی علامت نہیں",
        "صبح کے وقت سر درد یا ہلکا چکر آنا",
        "دل کی دھڑکن تیز محسوس ہونا یا تھکاوٹ",
        "بہت زیادہ BP میں دھندلا دکھائی دینا",
      ],
      redFlags: [
        "سینے میں درد، دباؤ یا بازو/جبڑے تک درد",
        "شدید سانس پھولنا یا چہرے/پاؤں میں سوجن",
        "چہرے، بازو یا ٹانگ کے ایک طرف اچانک کمزوری",
        "بولنے میں دقت یا اچانک بصارت کا کم ہونا",
        "BP 180/120 سے زیادہ اور سر درد/قے/دورے — فوراً 112",
      ],
      tests: [
        "معیاری BP معائنہ اور گھریلو BP ڈائری کا جائزہ",
        "کلینک میں 12-لیڈ ECG",
        "خون و پیشاب ٹیسٹ: کریٹینن، شوگر، کولیسٹرول اور الیکٹرولائٹس",
        "ضرورت پر تھائی رائیڈ یا حمل سے متعلق BP جانچ",
      ],
      testsNote:
        "ایکوکارڈیوگرافی یا ماہرِ امراضِ قلب سے مشورے کے لیے ضرورت پر ہائر سینٹر ریفرل ہم آہنگی کی جاتی ہے۔",
      management: [
        "نمک کم استعمال کریں (اچار، پاپڑ اور پیکڈ اشیاء کم کریں)",
        "روزانہ دوا وقت پر لیں — خود سے ہرگز بند نہ کریں",
        "باقاعدہ ورزش، وزن کا توازن اور تمباکو نوشی سے پرہیز",
        "اپنی BP ڈائری ہر وزٹ پر ساتھ لائیں",
        "حمل کے دوران BP بڑھنے پر فوری مشترکہ نگہداشت",
      ],
      faqs: [
        {
          q: "آج BP نارمل ہے، کیا دوا چھوڑ دوں؟",
          a: "نہیں۔ اچانک دوا روکنے سے BP خطرناک حد تک بڑھ سکتا ہے۔",
        },
        {
          q: "ہائی BP میں ECG کیوں ضروری ہے؟",
          a: "ECG سے دل کی دھڑکن اور دل پر پڑنے والے دباؤ کا اندازہ ہوتا ہے۔",
        },
        {
          q: "حمل کے دوران ہائی BP کے لیے کیا کریں؟",
          a: "فزیشن اور گائناکالوجسٹ کی مشترکہ نگرانی ضروری ہے۔",
        },
      ],
      reviewedBy: "نظرِ ثانی: ڈاکٹر گنیش پانڈے، MBBS (NMC 106994) · آخری اپڈیٹ: دسمبر 2026",
    },
    "fatty-liver-gallstones-ara": {
      cardTitle: "فیٹی لیور اور پتّے کی پتھری",
      cardDesc: "MASLD/NAFLD، LFT ٹیسٹ، USG اور ریفرل ہم آہنگی۔",
      terms: "Fatty Liver & Cholelithiasis · फैटी लिवर व पथरी · فیٹی لیور اور پتّے کی پتھری",
      heroTitle: "آرا میں فیٹی لیور اور پتّے کی پتھری (USG اور LFT)",
      heroSubtitle:
        "پیٹ کا الٹراساؤنڈ (USG)، جگر کے ٹیسٹ (LFT)، غذائی رہنمائی اور ضرورت پر ماہرین سے ریفرل ہم آہنگی۔",
      definition: [
        "فیٹی لیور (MASLD/NAFLD) اس وقت ہوتا ہے جب جگر کے خلیوں میں اضافی چربی جمع ہونے لگے۔ پتّے کی پتھری پتّے میں سخت ذرات ہوتے ہیں جو کبھی خاموش رہتے ہیں اور کبھی شدید درد پیدا کرتے ہیں۔",
      ],
      doctorName: "ڈاکٹر گنیش پانڈے اور ڈاکٹر پرگیہ راجیش (MBBS)",
      doctorRole: "فزیشن (NMC 106994) · امراضِ نسواں و الٹراساؤنڈ (NMC 106992)",
      symptoms: [
        "فیٹی لیور میں عموماً کوئی علامت نہیں، کبھی ہلکی تھکاوٹ یا بھاری پن",
        "تلی ہوئی غذا کے بعد پیٹ کے اوپری دائیں حصے میں اچانک درد",
        "متلی، گیس یا بدہضمی",
        "بعض صورتوں میں آنکھوں کی ہلکی پیلاہٹ یا گہرا پیشاب",
      ],
      redFlags: [
        "شدید مسلسل پیٹ درد کے ساتھ بخار یا کپکپی",
        "گہرا یرقان، گہرا پیشاب یا ہلکا پاخانہ",
        "خون کی قے، کالا پاخانہ یا پیٹ کی سوجن",
        "غنودگی یا مسلسل قے — فوراً ایمرجنسی/IPD جائیں (112)",
      ],
      tests: [
        "پیٹ کا الٹراساؤنڈ (USG) — صرف ڈاکٹر پرگیہ راجیش (MBBS, NMC 106992) کے ذریعے",
        "لیور فنکشن ٹیسٹ (LFT)",
        "شوگر/HbA1c، لپڈ پروفائل اور ضرورت پر ہیپاٹائٹس B/C ٹیسٹ",
        "ضرورت پر CBC اور ایمی لیز/لائیپیز",
      ],
      testsNote:
        "FibroScan، CT/MRCP، اینڈوسکوپی یا سرجری کے لیے ضرورت پر ہائر سینٹر ریفرل ہم آہنگی کی جاتی ہے۔",
      management: [
        "تدریجی وزن کم کرنا اور روزانہ چہل قدمی",
        "تلے ہوئے کھانے، میٹھے مشروبات اور شراب سے پرہیز",
        "شوگر، کولیسٹرول اور BP کو کنٹرول میں رکھنا",
        "بلا مشورہ جڑی بوٹیوں یا درد کی دواؤں سے پرہیز",
        "بار بار درد والی پتھری میں سرجن سے مشورہ",
      ],
      faqs: [
        {
          q: "کیا غذا اور ورزش سے فیٹی لیور بہتر ہو سکتا ہے؟",
          a: "جی ہاں، ابتدائی فیٹی لیور وزن کنٹرول، متوازن غذا اور ورزش سے کافی بہتر ہو سکتا ہے۔",
        },
        {
          q: "کیا دھریتی کلینک میں FibroScan موجود ہے؟",
          a: "نہیں۔ کلینک میں USG اور LFT دستیاب ہیں؛ FibroScan یا اعلیٰ امیجنگ کی ضرورت پر ہائر سینٹر ریفر کیا جاتا ہے۔",
        },
        {
          q: "کیا پتّے کی ہر پتھری کا فوری آپریشن ضروری ہے؟",
          a: "نہیں، ہر کیس کا الگ جائزہ لیا جاتا ہے۔ بار بار درد یا انفیکشن پر سرجن کی رائے ضروری ہے۔",
        },
      ],
      reviewedBy:
        "نظرِ ثانی: ڈاکٹر گنیش پانڈے (NMC 106994) اور ڈاکٹر پرگیہ راجیش (NMC 106992)، MBBS · آخری اپڈیٹ: دسمبر 2026",
    },
    "thyroid-disorders-ara": {
      cardTitle: "تھائی رائیڈ امراض",
      cardDesc: "ہائپو/ہائپر تھائی رائیڈزم، گلھڑ، TSH اور گردن کا USG۔",
      terms: "Thyroid Disorders · थायरॉइड रोग · تھائی رائیڈ امراض",
      heroTitle: "آرا میں تھائی رائیڈ امراض کا معائنہ اور ٹیسٹ",
      heroSubtitle:
        "ہائپوتھائی رائیڈزم، ہائپرتھائی رائیڈزم، ہاشیموٹو، گلھڑ اور حمل کے دوران تھائی رائیڈ کی نگرانی۔",
      definition: [
        "گلے میں موجود تھائی رائیڈ غدود توانائی، میٹابولزم، دل کی دھڑکن اور ہارمونز کو کنٹرول کرتا ہے۔ اس کی کارکردگی کم یا زیادہ ہونے سے مختلف علامات ظاہر ہوتی ہیں۔",
      ],
      doctorName: "ڈاکٹر گنیش پانڈے اور ڈاکٹر پرگیہ راجیش (MBBS)",
      doctorRole: "فزیشن (NMC 106994) · امراضِ نسواں و الٹراساؤنڈ (NMC 106992)",
      symptoms: [
        "ہائپو: تھکاوٹ، وزن بڑھنا، قبض، ٹھنڈ زیادہ لگنا اور بے قاعدہ ماہواری",
        "ہائپر: وزن کم ہونا، تیز دھڑکن، ہاتھ کانپنا، گرمی اور بے چینی",
        "گلے کے اگلے حصے میں سوجن (گلھڑ) یا گلٹی",
        "بال جھڑنا اور نیند کے مسائل",
      ],
      redFlags: [
        "تیزی سے بڑھتی گردن کی سوجن اور نگلنے یا سانس لینے میں مشکل",
        "بہت تیز یا بے ترتیب دھڑکن، سینے میں درد یا تیز بخار",
        "شدید غنودگی یا الجھن",
        "سانس کی تکلیف پر فوراً 112 پر کال کریں",
      ],
      tests: [
        "TSH، Free T3 اور Free T4 بلڈ ٹیسٹ",
        "ضرورت پر anti-TPO ٹیسٹ",
        "گردن/تھائی رائیڈ USG — ڈاکٹر پرگیہ راجیش (MBBS, NMC 106992)",
        "CBC، لپڈ پروفائل اور حمل میں TSH نگرانی",
      ],
      testsNote:
        "FNAC، تھائی رائیڈ اسکین یا ماہر سرجری کی ضرورت پر ہائر سینٹر ریفرل کیا جاتا ہے۔",
      management: [
        "تھائی رائیڈ کی دوا روزانہ ڈاکٹر کی ہدایت کے مطابق (عموماً خالی پیٹ) لیں",
        "چائے، کافی، آئرن یا کیلشیم سے کم از کم 4 گھنٹے کا وقفہ رکھیں",
        "خوراک بدلنے پر 6–12 ہفتوں بعد دوبارہ TSH ٹیسٹ کروائیں",
        "حمل سے پہلے اور دوران خصوصی نگرانی",
      ],
      faqs: [
        {
          q: "کیا تھائی رائیڈ کی گولی کے ساتھ آئرن یا کیلشیم کھا سکتے ہیں؟",
          a: "نہیں، اس سے دوا کا اثر کم ہو سکتا ہے۔ کم از کم 4 گھنٹے کا وقفہ رکھیں۔",
        },
        {
          q: "حمل میں تھائی رائیڈ ٹیسٹ کیوں ضروری ہے؟",
          a: "ماں کی صحت اور بچے کی نشوونما دونوں کے لیے متوازن تھائی رائیڈ ضروری ہے۔",
        },
        {
          q: "کیا ہر تھائی رائیڈ گلٹی خطرناک ہوتی ہے؟",
          a: "نہیں، زیادہ تر گلٹیاں بے ضرر ہوتی ہیں، مگر USG معائنہ ضروری ہے۔",
        },
      ],
      reviewedBy:
        "نظرِ ثانی: ڈاکٹر گنیش پانڈے (NMC 106994) اور ڈاکٹر پرگیہ راجیش (NMC 106992)، MBBS · آخری اپڈیٹ: دسمبر 2026",
    },
    "dengue-typhoid-fever-ara": {
      cardTitle: "ڈینگی، ملیریا اور ٹائیفائیڈ",
      cardDesc: "خون کے ٹیسٹ، پلیٹلیٹ نگرانی اور ڈے کیئر نگہداشت۔",
      terms: "Dengue / Malaria / Typhoid · डेंगू, मलेरिया, टाइफाइड · ڈینگی، ملیریا، ٹائیفائیڈ",
      heroTitle: "آرا میں ڈینگی، ملیریا اور ٹائیفائیڈ بخار کی جانچ",
      heroSubtitle:
        "موسمی بخار میں بروقت خون ٹیسٹ، پلیٹلیٹ ٹریکنگ، ORS مشورہ اور دن کے وقت ڈے کیئر نگرانی۔",
      definition: [
        "آرا اور بھوجپور میں 2–3 دن سے زیادہ رہنے والے بخاروں میں وائرل بخار کے علاوہ ڈینگی، ملیریا، چکن گنیا اور ٹائیفائیڈ عام ہیں۔",
        "درست ٹیسٹ سے بے جا اینٹی بائیوٹکس اور نقصان دہ درد کی دواؤں سے بچا جا سکتا ہے۔",
      ],
      doctorName: "ڈاکٹر گنیش پانڈے، MBBS",
      doctorRole: "کنسلٹنٹ فزیشن · NMC رجسٹریشن نمبر 106994",
      symptoms: [
        "تیز بخار، کپکپی، سر درد اور کمزوری",
        "ڈینگی: آنکھوں کے پیچھے درد، جوڑوں کا درد اور جسم پر دانے",
        "ملیریا: ٹھنڈ لگ کر بخار اور پسینہ آنا",
        "ٹائیفائیڈ: مسلسل بڑھتا بخار، پیٹ کی تکلیف اور بھوک کی کمی",
      ],
      redFlags: [
        "مسوڑھوں یا ناک سے خون آنا، خون کی قے یا کالا پاخانہ",
        "شدید پیٹ درد، مسلسل قے یا پانی نہ پی سکنا",
        "شدید غنودگی، الجھن، دورے یا ٹھنڈے ہاتھ پاؤں",
        "پیشاب بہت کم آنا یا پلیٹلیٹ تیزی سے گرنا — فوراً ایمرجنسی جائیں (112)",
      ],
      tests: [
        "CBC اور پلیٹلیٹ کاؤنٹ (PCV سمیت)",
        "ڈینگی NS1 / IgM-IgG (بخار کے دن کے مطابق)",
        "ملیریا اینٹی جن / بلڈ اسمیئر ٹیسٹ",
        "ٹائیفائیڈ ٹیسٹ اور ضرورت پر یورین روٹین / LFT",
      ],
      testsNote:
        "دن کے وقت ڈے کیئر مشاہدہ دستیاب ہے؛ رات بھر داخلے، پلیٹلیٹ ٹرانسفیوژن یا ICU کی ضرورت پر فوراً ہائر سینٹر ریفر کیا جاتا ہے۔",
      management: [
        "زیادہ پانی، ORS، سوپ، ناریل پانی اور لیموں پانی پیئیں",
        "صرف ڈاکٹر کی تجویز کردہ مقدار میں پیراسیٹامول لیں",
        "ڈینگی کے شک میں اسپرین، آئیبوپروفین یا ڈائکلوفینیک ہرگز نہ لیں",
        "مچھر دانی استعمال کریں اور گھر کے گرد پانی جمع نہ ہونے دیں",
      ],
      faqs: [
        {
          q: "ڈینگی یا ملیریا کا ٹیسٹ کب کرانا چاہیے؟",
          a: "اگر بخار 48 گھنٹے سے زیادہ رہے یا سردی لگے/شدید بدن درد ہو تو ڈاکٹر سے مشورہ کر کے ٹیسٹ کروائیں۔",
        },
        {
          q: "ڈینگی میں کون سی دوا سے پرہیز ضروری ہے؟",
          a: "آئیبوپروفین، ڈائکلوفینیک اور اسپرین سے پرہیز کریں کیونکہ ان سے خون بہنے کا خطرہ بڑھتا ہے۔",
        },
        {
          q: "کیا کلینک میں رات کو داخلے کی سہولت ہے؟",
          a: "ہمارے ہاں دن کے وقت ڈے کیئر نگرانی دستیاب ہے۔ رات بھر داخلے یا آئی سی یو کی ضرورت پر ہائر سینٹر ریفر کیا جاتا ہے۔",
        },
      ],
      reviewedBy: "نظرِ ثانی: ڈاکٹر گنیش پانڈے، MBBS (NMC 106994) · آخری اپڈیٹ: دسمبر 2026",
    },
    "ckd-kidney-care-ara": {
      cardTitle: "CKD اور گردوں کی دیکھ بھال",
      cardDesc: "کریٹینن/eGFR، پیشاب پروٹین ٹیسٹ اور نیفرولوجسٹ ہم آہنگی۔",
      terms: "Chronic Kidney Disease · क्रोनिक किडनी रोग · گردوں کی دائمی بیماری",
      heroTitle: "آرا میں دائمی گردے کی بیماری (CKD) کی جانچ",
      heroSubtitle:
        "شوگر اور ہائی BP مریضوں کی سالانہ گردوں کی اسکریننگ، کریٹینن/eGFR نگرانی اور ماہرین سے ریفرل ہم آہنگی۔",
      definition: [
        "CKD میں گردوں کی صفائی کی صلاحیت بتدریج کم ہونے لگتی ہے (اسٹیج 1–5)۔ شوگر اور بے قابو ہائی BP اس کی سب سے بڑی وجوہات ہیں۔",
      ],
      doctorName: "ڈاکٹر گنیش پانڈے، MBBS",
      doctorRole: "کنسلٹنٹ فزیشن · NMC رجسٹریشن نمبر 106994",
      symptoms: [
        "ابتدائی مرحلے میں عموماً کوئی علامت نہیں",
        "پاؤں، ٹخنوں، چہرے یا آنکھوں کے گرد سوجن",
        "جھاگ والا پیشاب یا رات میں زیادہ پیشاب آنا",
        "بعد کے مراحل میں تھکاوٹ، بھوک کم ہونا یا متلی",
      ],
      redFlags: [
        "پیشاب بہت کم یا بند ہو جانا",
        "شدید سانس پھولنا، سینے کا درد یا تیزی سے سوجن",
        "الجھن، غنودگی، پٹھوں کی کمزوری یا بے ترتیب دھڑکن",
        "مسلسل قے پر فوراً ایمرجنسی/IPD جائیں (112)",
      ],
      tests: [
        "سیرم کریٹینن (eGFR سمیت) اور بلڈ یوریا",
        "پیشاب روٹین اور یورین پروٹین/البومین ٹیسٹ",
        "الیکٹرولائٹس (سوڈیم، پوٹاشیم)، کیلشیم اور CBC",
        "ضرورت پر KUB الٹراساؤنڈ (USG) — ڈاکٹر پرگیہ راجیش (MBBS, NMC 106992)",
      ],
      testsNote:
        "ڈائیلاسس یا خصوصی نیفرولوجی علاج کے لیے نیفرولوجسٹ اور ہائر سینٹر ریفرل ہم آہنگی کی جاتی ہے۔",
      management: [
        "BP اور شوگر کو باقاعدہ کنٹرول میں رکھیں",
        "ڈاکٹر سے پوچھے بغیر درد کی گولیاں (NSAIDs) یا جڑی بوٹیاں نہ لیں",
        "ہر نئی دوا سے پہلے اپنی گردوں کی رپورٹ دکھائیں",
        "نمک، پروٹین اور پانی کی مقدار رپورٹ کے مطابق طے کریں",
      ],
      faqs: [
        {
          q: "سالانہ گردوں کی جانچ کن لوگوں کو کرانی چاہیے؟",
          a: "ذیابیطس، ہائی BP یا گردوں کی بیماری کی خاندانی تاریخ رکھنے والے افراد کو سالانہ ٹیسٹ کرانا چاہیے۔",
        },
        {
          q: "کیا عام درد کی گولیاں گردوں کے لیے محفوظ ہیں؟",
          a: "بہت سی NSAID دوائیں گردوں کو نقصان پہنچا سکتی ہیں، اس لیے ہمیشہ ڈاکٹر کے مشورے سے لیں۔",
        },
        {
          q: "کیا زیادہ کریٹینن کا مطلب ہمیشہ ڈائیلاسس ہے؟",
          a: "نہیں۔ ابتدائی و درمیانی مراحل کو ادویات، پرہیز اور فالو اپ سے کنٹرول کیا جاتا ہے۔",
        },
      ],
      reviewedBy: "نظرِ ثانی: ڈاکٹر گنیش پانڈے، MBBS (NMC 106994) · آخری اپڈیٹ: دسمبر 2026",
    },
  },
};
