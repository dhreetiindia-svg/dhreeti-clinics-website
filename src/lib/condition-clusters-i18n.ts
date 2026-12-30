import type { Lang } from "@/lib/i18n";

export type ClusterConditionItem = {
  name: string;
  details: string;
  /** Optional internal link to a dedicated deep-dive spoke page, anchor, or service page. */
  href?: string;
  linkLabel?: string;
};

export type SpecialtyCluster = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  alignmentNote: string;
  keywords: string;
  items: ClusterConditionItem[];
};

export type FeaturedSpokeCard = {
  slug:
    | "diabetes-care-ara"
    | "hypertension-bp-ara"
    | "fatty-liver-gallstones-ara"
    | "thyroid-disorders-ara"
    | "dengue-typhoid-fever-ara"
    | "ckd-kidney-care-ara";
  badge: string;
  title: string;
  desc: string;
};

export const CONDITION_HUB_UI: Record<
  Lang,
  {
    featuredHeading: string;
    featuredSubtitle: string;
    readGuide: string;
    clustersHeading: string;
    clustersSubtitle: string;
    viewGuide: string;
  }
> = {
  en: {
    featuredHeading: "In-Depth Condition Guides (OPD, Lab, USG & ECG)",
    featuredSubtitle:
      "Dedicated doctor-reviewed pages with symptoms, emergency red flags, tests available at Dhreeti Clinic, and FAQs.",
    readGuide: "Read full guide",
    clustersHeading: "Complete 12-Specialty OPD Directory",
    clustersSubtitle:
      "Conditions commonly evaluated, monitored, or coordinated for specialist referral across General Medicine, OB-GYN, Diagnostics & Family Care.",
    viewGuide: "Detailed guide",
  },
  hi: {
    featuredHeading: "प्रमुख बीमारियों की विस्तृत गाइड (OPD, लैब, USG और ECG)",
    featuredSubtitle:
      "डॉक्टरों द्वारा समीक्षित विशेष पेज — सरल परिभाषा, लक्षण, आपातकालीन चेतावनी (112), क्लीनिक में जाँचें और अक्सर पूछे जाने वाले प्रश्न।",
    readGuide: "पूरी गाइड पढ़ें",
    clustersHeading: "संपूर्ण 12-श्रेणी OPD रोग निर्देशिका",
    clustersSubtitle:
      "जनरल मेडिसिन, स्त्री एवं प्रसूति रोग, पैथोलॉजी/USG/ECG, डे-केयर और परिवार देखभाल के अंतर्गत परामर्श, निगरानी व विशेषज्ञ रेफरल समन्वय।",
    viewGuide: "विस्तृत गाइड",
  },
  ur: {
    featuredHeading: "اہم بیماریوں کی تفصیلی گائیڈ (OPD، لیب، USG اور ECG)",
    featuredSubtitle:
      "ڈاکٹروں کی جانب سے نظرِ ثانی شدہ صفحات — آسان تعریف، علامات، ایمرجنسی خطرے کی نشانیاں (112)، کلینک میں ٹیسٹ اور عام سوالات۔",
    readGuide: "مکمل گائیڈ پڑھیں",
    clustersHeading: "مکمل 12-کیٹیگری OPD امراض کی ڈائریکٹری",
    clustersSubtitle:
      "جنرل میڈیسن، امراضِ نسواں، پیتھالوجی/USG/ECG، ڈے کیئر اور خاندانی دیکھ بھال کے تحت معائنہ، نگرانی اور ماہرین سے ریفرل ہم آہنگی۔",
    viewGuide: "تفصیلی گائیڈ",
  },
};

export const FEATURED_SPOKES: Record<Lang, FeaturedSpokeCard[]> = {
  en: [
    {
      slug: "diabetes-care-ara",
      badge: "Cardiometabolic",
      title: "Diabetes (Sugar) Care",
      desc: "Type 1, Type 2, prediabetes, HbA1c monitoring & neuropathy/kidney screening.",
    },
    {
      slug: "hypertension-bp-ara",
      badge: "Cardiometabolic",
      title: "Hypertension (High BP)",
      desc: "Primary, secondary & resistant BP monitoring, ECG checks & heart/stroke prevention.",
    },
    {
      slug: "fatty-liver-gallstones-ara",
      badge: "GI & Liver",
      title: "Fatty Liver & Gallstones",
      desc: "MASLD/NAFLD, liver tests, USG evaluation & specialist referral when advanced imaging is needed.",
    },
    {
      slug: "thyroid-disorders-ara",
      badge: "Endocrine",
      title: "Thyroid Disorders",
      desc: "Hypothyroidism, hyperthyroidism, Hashimoto's, goiter, TSH testing & neck USG.",
    },
    {
      slug: "dengue-typhoid-fever-ara",
      badge: "Seasonal / Fever",
      title: "Dengue, Malaria & Typhoid",
      desc: "Monsoon fever blood tests, platelet checks, hydration guidance & day-care observation.",
    },
    {
      slug: "ckd-kidney-care-ara",
      badge: "Kidney Care",
      title: "CKD & Kidney Care",
      desc: "Creatinine/eGFR, urine protein screening, stage monitoring & nephrologist coordination.",
    },
  ],
  hi: [
    {
      slug: "diabetes-care-ara",
      badge: "मेटाबॉलिक",
      title: "डायबिटीज (शुगर) देखभाल",
      desc: "टाइप 1, टाइप 2, प्रीडायबिटीज, HbA1c जांच और नसों व किडनी की नियमित स्क्रीनिंग।",
    },
    {
      slug: "hypertension-bp-ara",
      badge: "हृदय व मेटाबॉलिक",
      title: "हाइपरटेंशन (हाई ब्लड प्रेशर)",
      desc: "BP निगरानी, ECG जांच और हृदय/स्ट्रोक जोखिम कम करने का नियमित फॉलो-अप।",
    },
    {
      slug: "fatty-liver-gallstones-ara",
      badge: "पेट व लिवर",
      title: "फैटी लिवर और पित्ताशय की पथरी",
      desc: "MASLD/NAFLD, LFT जांच, USG मूल्यांकन और आवश्यक होने पर विशेषज्ञ रेफरल समन्वय।",
    },
    {
      slug: "thyroid-disorders-ara",
      badge: "हार्मोन",
      title: "थायरॉइड रोग (हाइपो/हाइपर)",
      desc: "हाइपोथायरॉइडिज़्म, हाइपरथायरॉइडिज़्म, हाशिमोटो, घेंघा (गोइटर), TSH और USG जांच।",
    },
    {
      slug: "dengue-typhoid-fever-ara",
      badge: "मौसमी बुखार",
      title: "डेंगू, मलेरिया और टाइफाइड",
      desc: "मौसमी बुखार की खून जांच, प्लेटलेट निगरानी, तरल सलाह और डे-केयर अवलोकन।",
    },
    {
      slug: "ckd-kidney-care-ara",
      badge: "किडनी देखभाल",
      title: "CKD और किडनी सुरक्षा",
      desc: "क्रिएटिनिन/eGFR, यूरिन प्रोटीन जांच, नियमित फॉलो-अप और नेफ्रोलॉजिस्ट समन्वय।",
    },
  ],
  ur: [
    {
      slug: "diabetes-care-ara",
      badge: "میٹابولک",
      title: "ذیابیطس (شوگر) کی دیکھ بھال",
      desc: "ٹائپ 1، ٹائپ 2، پری ذیابیطس، HbA1c ٹیسٹ اور اعصاب و گردوں کی اسکریننگ۔",
    },
    {
      slug: "hypertension-bp-ara",
      badge: "دل اور میٹابولک",
      title: "ہائی بلڈ پریشر (ہائپرٹینشن)",
      desc: "بلڈ پریشر کی نگرانی، ECG جانچ اور دل و فالج کے خطرے سے بچاؤ کی رہنمائی۔",
    },
    {
      slug: "fatty-liver-gallstones-ara",
      badge: "معدہ اور جگر",
      title: "فیٹی لیور اور پتّے کی پتھری",
      desc: "MASLD/NAFLD، جگر کے ٹیسٹ، USG معائنہ اور ضرورت پر ماہر سے ریفرل ہم آہنگی۔",
    },
    {
      slug: "thyroid-disorders-ara",
      badge: "ہارمون",
      title: "تھائی رائیڈ امراض",
      desc: "ہائپو/ہائپر تھائی رائیڈزم، ہاشیموٹو، گلھڑ (گوائٹر)، TSH اور گردن کا USG۔",
    },
    {
      slug: "dengue-typhoid-fever-ara",
      badge: "موسمی بخار",
      title: "ڈینگی، ملیریا اور ٹائیفائیڈ",
      desc: "موسمی بخار کے خون ٹیسٹ، پلیٹلیٹ نگرانی، پانی/ORS مشورہ اور ڈے کیئر نگہداشت۔",
    },
    {
      slug: "ckd-kidney-care-ara",
      badge: "گردوں کی نگہداشت",
      title: "CKD اور گردوں کی دیکھ بھال",
      desc: "کریٹینن/eGFR، پیشاب پروٹین ٹیسٹ، فالو اپ اور نیفرولوجسٹ سے ہم آہنگی۔",
    },
  ],
};

export const SPECIALTY_CLUSTERS: Record<Lang, SpecialtyCluster[]> = {
  en: [
    {
      id: "cluster-cardiometabolic",
      number: "01",
      title: "Cardiometabolic & Endocrine Conditions",
      subtitle: "Most searched chronic follow-up care",
      alignmentNote: "OPD · Pathology Lab · USG (thyroid/pelvic) · OB-GYN link",
      keywords:
        "bp hypertension diabetes sugar prediabetes cholesterol dyslipidemia lipid thyroid hypothyroidism hyperthyroidism hashimoto goiter nodules obesity metabolic syndrome pcos pcod vitamin d b12 iron anemia calcium magnesium",
      items: [
        { name: "Hypertension (High BP)", details: "Primary, secondary, resistant hypertension and hypertensive urgency triage.", href: "/hypertension-bp-ara" },
        { name: "Diabetes Mellitus", details: "Type 1, Type 2, prediabetes, diabetic neuropathy and nephropathy screening.", href: "/diabetes-care-ara" },
        { name: "Dyslipidemia / High Cholesterol", details: "Hypercholesterolemia and hypertriglyceridemia evaluation and lifestyle follow-up." },
        { name: "Thyroid Disorders", details: "Hypothyroidism, hyperthyroidism, Hashimoto's, goiter and thyroid nodule evaluation.", href: "/thyroid-disorders-ara" },
        { name: "Obesity & Metabolic Syndrome", details: "Weight management counselling, central adiposity and insulin resistance screening." },
        { name: "PCOS / PCOD", details: "Joint endocrine and women's health evaluation with OB-GYN care.", href: "/gynecologist-normal-delivery-ara" },
        { name: "Vitamin & Mineral Deficiencies", details: "Vitamin D, Vitamin B12, iron deficiency/anemia, calcium and magnesium imbalance." },
      ],
    },
    {
      id: "cluster-cardiovascular",
      number: "02",
      title: "Cardiovascular Conditions",
      subtitle: "OPD, ECG & referral triage",
      alignmentNote: "OPD · In-clinic ECG · Higher-centre cardiology referral",
      keywords:
        "heart cad angina myocardial infarction heart failure edema arrhythmias palpitations atrial fibrillation tachycardia pad dvt ecg chest pain",
      items: [
        { name: "Coronary Artery Disease (CAD) / Angina", details: "Stable angina evaluation, ECG review and post-MI follow-up coordination.", href: "/general-physician-ecg-ara" },
        { name: "Heart Failure", details: "HFrEF/HFpEF monitoring, fluid overload/edema evaluation and timely referral." },
        { name: "Arrhythmias & Palpitations", details: "Atrial fibrillation, sinus tachycardia and ectopic beats screened with ECG.", href: "/general-physician-ecg-ara" },
        { name: "PAD & DVT Screening", details: "Peripheral artery disease and deep vein thrombosis clinical screening & urgent referral." },
      ],
    },
    {
      id: "cluster-respiratory",
      number: "03",
      title: "Respiratory & Allergic Conditions",
      subtitle: "Seasonal infections, airways & TB programme",
      alignmentNote: "OPD · Day Care (nebulisation/observation) · Govt TB programme",
      keywords:
        "cold cough sinusitis pharyngitis tonsillitis bronchitis pneumonia asthma inhaler copd emphysema allergy rhinitis tuberculosis tb dots ild pleural effusion",
      items: [
        { name: "Upper Respiratory Infections", details: "Common cold, sinusitis, pharyngitis and tonsillitis evaluation.", href: "/disease-and-conditions#cold" },
        { name: "Lower Respiratory Infections", details: "Acute bronchitis and community-acquired pneumonia triage and follow-up." },
        { name: "Asthma & Reactive Airway Disease", details: "Trigger identification, inhaler technique and adherence review." },
        { name: "COPD", details: "Chronic bronchitis, emphysema and smoking-related airway disease follow-up." },
        { name: "Allergic Rhinitis & Seasonal Allergies", details: "Allergy control, trigger avoidance and symptomatic OPD care." },
        { name: "Tuberculosis (Pulmonary & Extrapulmonary)", details: "Screening, DOTS/treatment follow-up, govt DBT support and post-TB care.", href: "/disease-and-conditions#tb" },
        { name: "ILD & Pleural Effusion", details: "Initial evaluation and coordination with pulmonology / higher centre." },
      ],
    },
    {
      id: "cluster-gastro",
      number: "04",
      title: "Gastrointestinal & Hepatobiliary Conditions",
      subtitle: "Digestive, liver & gallbladder care",
      alignmentNote: "OPD · Pathology Lab (LFT/lipase) · On-site USG · Referral for FibroScan/endoscopy",
      keywords:
        "acidity gerd gastritis ulcer h pylori ibs constipation dyspepsia gastroenteritis food poisoning typhoid amoebiasis fatty liver masld nafld hepatitis cirrhosis portal hypertension gallstones cholelithiasis cholecystitis jaundice pancreatitis ibd piles hemorrhoids fissure",
      items: [
        { name: "Acid Peptic Disorders", details: "GERD, gastritis, peptic ulcer disease and H. pylori testing guidance." },
        { name: "Functional Bowel Disorders", details: "IBS, chronic constipation and functional dyspepsia management." },
        { name: "Infectious GI Illness", details: "Acute gastroenteritis, food poisoning, typhoid/enteric fever and amoebiasis.", href: "/dengue-typhoid-fever-ara" },
        { name: "Liver Diseases", details: "MASLD/NAFLD (fatty liver), alcoholic liver disease, Hepatitis A/B/C, cirrhosis & portal hypertension monitoring.", href: "/fatty-liver-gallstones-ara" },
        { name: "Gallbladder & Biliary", details: "Cholelithiasis (gallstones), cholecystitis and obstructive jaundice USG workup.", href: "/fatty-liver-gallstones-ara" },
        { name: "Pancreatitis", details: "Acute and chronic evaluation with timely higher-centre referral." },
        { name: "Inflammatory Bowel Disease (IBD)", details: "Ulcerative colitis and Crohn's disease co-management with gastroenterology." },
        { name: "Anorectal Complaints", details: "Hemorrhoids (piles), fissures and GI bleeding red-flag triage." },
      ],
    },
    {
      id: "cluster-infectious",
      number: "05",
      title: "Infectious & Vector-Borne Diseases",
      subtitle: "Regional Bihar / Bhojpur priorities",
      alignmentNote: "OPD · Pathology Lab · Day Care hydration & monitoring",
      keywords:
        "viral fever flu influenza covid dengue malaria chikungunya kala azar typhoid leptospirosis scrub typhus brucellosis uti urine infection cystitis pyelonephritis skin cellulitis abscess shingles herpes zoster sepsis fuo",
      items: [
        { name: "Viral Fevers & Influenza", details: "Seasonal flu and post-viral / post-COVID fatigue assessment.", href: "/disease-and-conditions#fever" },
        { name: "Vector-Borne Diseases", details: "Dengue, malaria, chikungunya and kala-azar screening and early triage.", href: "/dengue-typhoid-fever-ara" },
        { name: "Bacterial & Zoonotic Infections", details: "Typhoid, leptospirosis, scrub typhus and brucellosis workup.", href: "/dengue-typhoid-fever-ara" },
        { name: "Urinary Tract Infections (UTIs)", details: "Cystitis, pyelonephritis and recurrent UTI evaluation with urine culture guidance." },
        { name: "Skin & Soft Tissue Infections", details: "Cellulitis, abscesses, boils and herpes zoster (shingles) triage." },
        { name: "Sepsis & Fever of Unknown Origin (FUO)", details: "Early warning-sign recognition, stabilisation and urgent higher-centre referral." },
      ],
    },
    {
      id: "cluster-nephrology",
      number: "06",
      title: "Nephrology & Urology Conditions",
      subtitle: "Kidney health & urinary tract care",
      alignmentNote: "OPD · Creatinine/eGFR & urine tests · KUB USG",
      keywords:
        "ckd chronic kidney disease aki acute kidney injury kidney stones nephrolithiasis renal colic bph prostate urine gurda",
      items: [
        { name: "Chronic Kidney Disease (CKD)", details: "Stages 1–5 monitoring, proteinuria and electrolyte balance with nephrology linkage.", href: "/ckd-kidney-care-ara" },
        { name: "Acute Kidney Injury (AKI)", details: "Dehydration, medicine-related or sepsis-associated risk assessment & referral." },
        { name: "Kidney Stones (Nephrolithiasis)", details: "Renal colic triage, KUB ultrasound, hydration & metabolic advice.", href: "/ultrasound-ara" },
        { name: "BPH & Lower Urinary Symptoms", details: "Benign prostatic hyperplasia evaluation and urology referral when needed." },
      ],
    },
    {
      id: "cluster-hematology",
      number: "07",
      title: "Hematology Conditions",
      subtitle: "Blood counts, platelets & anemia workup",
      alignmentNote: "OPD · CBC / peripheral smear / iron & B12 lab panels",
      keywords:
        "anemia blood iron b12 folate megaloblastic hemolytic thalassemia platelets thrombocytopenia dengue lymphadenopathy splenomegaly",
      items: [
        { name: "Anemias", details: "Iron deficiency, megaloblastic (B12/folate), hemolytic and thalassemia trait screening.", href: "/pathology-lab-tests-ara" },
        { name: "Thrombocytopenia & Coagulopathies", details: "Dengue-related platelet drops, monitoring and urgent referral triggers.", href: "/dengue-typhoid-fever-ara" },
        { name: "Lymphadenopathy & Splenomegaly", details: "Clinical and diagnostic evaluation including USG and blood workup." },
      ],
    },
    {
      id: "cluster-rheum",
      number: "08",
      title: "Rheumatology & Musculoskeletal Conditions",
      subtitle: "Joint, bone & autoimmune screening",
      alignmentNote: "OPD · Uric acid/RA/CRP lab screening · Specialist referral",
      keywords:
        "arthritis osteoarthritis knee joint pain rheumatoid gout uric acid ankylosing spondylitis lupus sle sjogren vasculitis fibromyalgia chronic pain osteoporosis osteopenia",
      items: [
        { name: "Osteoarthritis", details: "Knee, hip and spine wear-and-tear pain management and mobility advice." },
        { name: "Inflammatory Arthritis", details: "Rheumatoid arthritis, gout/hyperuricemia and ankylosing spondylitis screening." },
        { name: "Autoimmune / Connective Tissue", details: "SLE (lupus), Sjögren's and vasculitis screening with rheumatology linkage." },
        { name: "Fibromyalgia & Chronic Pain", details: "Structured pain evaluation, sleep and lifestyle guidance." },
        { name: "Osteoporosis & Osteopenia", details: "Fracture risk, calcium/vitamin D evaluation and bone health counselling." },
      ],
    },
    {
      id: "cluster-neuro",
      number: "09",
      title: "Neurology & Mental Health (Primary Care)",
      subtitle: "Headaches, vertigo, neuropathy & wellbeing",
      alignmentNote: "OPD · Red-flag screening · Neurology/psychiatry coordination",
      keywords:
        "headache migraine tension vertigo dizziness bppv stroke tia seizure epilepsy neuropathy sciatica memory dementia anxiety depression insomnia stress",
      items: [
        { name: "Headaches", details: "Migraine, tension-type headache and cluster/secondary red-flag screening." },
        { name: "Vertigo & Dizziness", details: "BPPV, vestibular causes and orthostatic hypotension assessment." },
        { name: "Stroke / TIA", details: "BP/sugar/lipid control, post-stroke rehab advice & secondary prevention." },
        { name: "Seizure Disorders", details: "Medication adherence and routine follow-up coordinated with neurology." },
        { name: "Neuropathies", details: "Diabetic peripheral neuropathy and radiculopathy/sciatica assessment.", href: "/diabetes-care-ara" },
        { name: "Memory & Cognitive Decline", details: "Mild cognitive impairment and dementia screening for older adults." },
        { name: "Common Mental Health", details: "Anxiety, depression, insomnia and stress/burnout primary support & referral." },
      ],
    },
    {
      id: "cluster-derm",
      number: "10",
      title: "Dermatology (OPD Triage)",
      subtitle: "Common skin rashes & infections",
      alignmentNote: "OPD evaluation · Dermatology referral for chronic/complex cases",
      keywords:
        "skin eczema atopic contact dermatitis fungal tinea ringworm candidiasis urticaria hives drug allergy psoriasis acne",
      items: [
        { name: "Eczema & Contact Dermatitis", details: "Atopic dermatitis, skin barrier care and irritant avoidance." },
        { name: "Fungal Infections", details: "Tinea (ringworm) and candidiasis — proper diagnosis and full-course guidance." },
        { name: "Urticaria & Drug Eruptions", details: "Allergic hives and medication-reaction evaluation (emergency triage if swelling/breathing difficulty)." },
        { name: "Psoriasis & Acne", details: "Initial OPD assessment and dermatologist referral when required." },
      ],
    },
    {
      id: "cluster-womens",
      number: "11",
      title: "Women's Health & Family Medicine Overlap",
      subtitle: "Joint physician & OB-GYN care",
      alignmentNote: "Dr. Pragya Rajesh (OB-GYN & USG) + Dr. Ganesh Pandey (Medicine)",
      keywords:
        "pregnancy gestational diabetes gdm pre-eclampsia anemia menopause perimenopause cervical cancer pap hpv breast screening mammography",
      items: [
        { name: "Antenatal & Postnatal Comorbidities", details: "Gestational diabetes, pregnancy hypertension/pre-eclampsia and anemia (joint MBBS physician and OB-GYN care).", href: "/gynecologist-normal-delivery-ara" },
        { name: "Menopause & Perimenopause", details: "Hot flashes, sleep, bone and cardiovascular risk guidance." },
        { name: "Cervical & Breast Screening Awareness", details: "Pap/HPV test and mammography counselling with referral guidance." },
      ],
    },
    {
      id: "cluster-geriatrics",
      number: "12",
      title: "Geriatrics & Preventive / Lifestyle Medicine",
      subtitle: "Seniors, vaccines & annual health checks",
      alignmentNote: "OPD · Adult vaccination guidance · Master health check panels",
      keywords:
        "elderly senior frailty falls polypharmacy vaccine immunization influenza pneumococcal tdap hepatitis b shingles health checkup biomarkers tobacco alcohol",
      items: [
        { name: "Frailty, Falls & Polypharmacy Review", details: "Safe medicine review and fall-prevention support for senior citizens." },
        { name: "Immunization Awareness", details: "Adult vaccines (Influenza, Pneumococcal, Tdap, Hepatitis B, Herpes Zoster) & childhood schedule awareness." },
        { name: "Health Checkups & Biomarkers", details: "Annual health panels, screening counselling and tobacco/alcohol cessation support.", href: "/pathology-lab-tests-ara" },
      ],
    },
  ],
  hi: [
    {
      id: "cluster-cardiometabolic",
      number: "01",
      title: "हृदय-मेटाबॉलिक और हार्मोन रोग",
      subtitle: "सबसे अधिक खोजे जाने वाले व नियमित फॉलो-अप रोग",
      alignmentNote: "OPD · पैथोलॉजी लैब · USG (थायरॉइड/पेल्विक) · स्त्री रोग समन्वय",
      keywords:
        "bp hypertension diabetes sugar prediabetes cholesterol lipid thyroid goiter obesity pcos pcod vitamin d b12 iron anemia calcium शुगर बीपी थायरॉइड कोलेस्ट्रॉल मोटापा पीसीओएस",
      items: [
        { name: "हाइपरटेंशन (उच्च रक्तचाप / BP)", details: "प्राइमरी, सेकेंडरी, रेज़िस्टेंट हाइपरटेंशन और हाइपरटेंसिव अर्जेंसी मूल्यांकन।", href: "/hypertension-bp-ara" },
        { name: "डायबिटीज मेलिटस (शुगर)", details: "टाइप 1, टाइप 2, प्रीडायबिटीज और न्यूरोपैथी/नेफ्रोपैथी स्क्रीनिंग।", href: "/diabetes-care-ara" },
        { name: "डिस्लिपिडेमिया / हाई कोलेस्ट्रॉल", details: "हाइपरकोलेस्टेरोलेमिया और हाइपरट्राइग्लिसराइडेमिया जांच व जीवनशैली सलाह।" },
        { name: "थायरॉइड रोग", details: "हाइपोथायरॉइडिज़्म, हाइपरथायरॉइडिज़्म, हाशिमोटो, घेंघा (गोइटर) और गांठ (नोड्यूल) मूल्यांकन।", href: "/thyroid-disorders-ara" },
        { name: "मोटापा और मेटाबॉलिक सिंड्रोम", details: "वजन प्रबंधन, पेट की चर्बी और इंसुलिन रेज़िस्टेंस जांच।" },
        { name: "PCOS / PCOD", details: "स्त्री रोग विशेषज्ञ के साथ संयुक्त हार्मोन व माहवारी संबंधी देखभाल।", href: "/gynecologist-normal-delivery-ara" },
        { name: "विटामिन व मिनरल की कमी", details: "विटामिन D, B12, आयरन की कमी/एनीमिया, कैल्शियम और मैग्नीशियम असंतुलन।" },
      ],
    },
    {
      id: "cluster-cardiovascular",
      number: "02",
      title: "हृदय एवं रक्त वाहिका रोग",
      subtitle: "OPD, ECG और रेफरल ट्रायज",
      alignmentNote: "OPD · क्लीनिक में ECG · आवश्यकता पर हायर सेंटर कार्डियोलॉजी रेफरल",
      keywords:
        "heart cad angina heart failure edema arrhythmias palpitations ecg pad dvt सीने में दर्द धड़कन दिल",
      items: [
        { name: "कोरोनरी आर्टरी डिजीज (CAD) / एंजाइना", details: "स्थिर एंजाइना मूल्यांकन, ECG समीक्षा और हार्ट अटैक के बाद फॉलो-अप समन्वय।", href: "/general-physician-ecg-ara" },
        { name: "हार्ट फेल्योर", details: "HFrEF/HFpEF निगरानी, सूजन/फ्लूइड ओवरलोड जांच और समय पर रेफरल।" },
        { name: "अतालता व धड़कन (Arrhythmias)", details: "एट्रियल फिब्रिलेशन, साइनस टैकीकार्डिया और एक्टॉपिक्स की ECG द्वारा जांच।", href: "/general-physician-ecg-ara" },
        { name: "PAD और DVT स्क्रीनिंग", details: "पैर की नसों में रुकावट/थक्के (थ्रॉम्बोसिस) की प्रारंभिक जांच और तुरंत रेफरल।" },
      ],
    },
    {
      id: "cluster-respiratory",
      number: "03",
      title: "श्वसन और एलर्जी संबंधी रोग",
      subtitle: "मौसमी संक्रमण, अस्थमा और TB कार्यक्रम",
      alignmentNote: "OPD · डे-केयर निगरानी · सरकारी TB कार्यक्रम",
      keywords:
        "cold cough sinusitis tonsillitis bronchitis pneumonia asthma inhaler copd allergy tb dots pleural effusion सर्दी खांसी दमा निमोनिया टीबी एलर्जी",
      items: [
        { name: "ऊपरी श्वसन संक्रमण", details: "सर्दी-ज़ुकाम, साइनसाइटिस, गले में खराश और टॉन्सिलाइटिस।", href: "/disease-and-conditions#cold" },
        { name: "निचले श्वसन संक्रमण", details: "एक्यूट ब्रोंकाइटिस और निमोनिया की प्राथमिक जांच व फॉलो-अप।" },
        { name: "अस्थमा / दमा", details: "ट्रिगर पहचान, सही इन्हेलर उपयोग और नियमित नियंत्रण सलाह।" },
        { name: "COPD", details: "क्रोनिक ब्रोंकाइटिस, एम्फिसीमा और धूम्रपान से जुड़े फेफड़ों के रोग।" },
        { name: "एलर्जिक राइनाइटिस व मौसमी एलर्जी", details: "धूल/मौसम से होने वाली छींक, नाक बंद और एलर्जी प्रबंधन।" },
        { name: "टीबी (फेफड़ों व अन्य अंगों की)", details: "जांच, DOTS फॉलो-अप, सरकारी DBT सहायता और टीबी के बाद की देखभाल।", href: "/disease-and-conditions#tb" },
        { name: "ILD और प्लूरल इफ्यूजन", details: "प्रारंभिक मूल्यांकन और विशेषज्ञ/हायर सेंटर समन्वय।" },
      ],
    },
    {
      id: "cluster-gastro",
      number: "04",
      title: "पेट, आंत और लिवर रोग",
      subtitle: "पाचन, फैटी लिवर और पित्ताशय देखभाल",
      alignmentNote: "OPD · पैथोलॉजी लैब · USG · FibroScan/एंडोस्कोपी हेतु रेफरल समन्वय",
      keywords:
        "acidity gas gerd gastritis ulcer ibs constipation diarrhea typhoid fatty liver nafld masld hepatitis cirrhosis gallstones jaundice pancreatitis ibd piles hemorrhoids fissure गैस एसिडिटी कब्ज पीलिया फैटी लिवर पथरी बवासीर",
      items: [
        { name: "एसिड पेप्टिक विकार", details: "GERD, गैस्ट्राइटिस, पेप्टिक अल्सर और H. pylori संबंधी जांच सलाह।" },
        { name: "फंक्शनल आंत विकार", details: "IBS, पुरानी कब्ज और फंक्शनल अपच (डिसपेप्सिया) प्रबंधन।" },
        { name: "संक्रामक पेट के रोग", details: "एक्यूट गैस्ट्रोएंटराइटिस (दस्त/उल्टी), फूड पॉयज़निंग, टाइफाइड और अमीबियासिस।", href: "/dengue-typhoid-fever-ara" },
        { name: "लिवर रोग", details: "फैटी लिवर (MASLD/NAFLD), हेपेटाइटिस A/B/C, अल्कोहलिक लिवर रोग व सिरोसिस निगरानी।", href: "/fatty-liver-gallstones-ara" },
        { name: "पित्ताशय व पित्त नली", details: "पित्ताशय की पथरी, कोलेसिस्टाइटिस और पीलिया की USG जांच।", href: "/fatty-liver-gallstones-ara" },
        { name: "पैंक्रिएटाइटिस", details: "तीव्र/पुराने पैंक्रियास सूजन की जांच और समय पर हायर सेंटर रेफरल।" },
        { name: "इंफ्लेमेटरी बाउल डिजीज (IBD)", details: "अल्सरेटिव कोलाइटिस और क्रोहन रोग में विशेषज्ञ के साथ सह-प्रबंधन।" },
        { name: "गुदा संबंधी समस्याएँ", details: "बवासीर (पाइल्स), फिशर और मल में खून आने की ट्रायज जांच।" },
      ],
    },
    {
      id: "cluster-infectious",
      number: "05",
      title: "संक्रामक व वेक्टर-जनित रोग",
      subtitle: "आरा / भोजपुर क्षेत्र की प्रमुख प्राथमिकताएँ",
      alignmentNote: "OPD · पैथोलॉजी लैब · डे-केयर हाइड्रेशन व निगरानी",
      keywords:
        "fever viral flu covid dengue malaria chikungunya kala azar typhoid scrub typhus uti urine skin infection cellulitis abscess shingles sepsis fuo बुखार डेंगू मलेरिया टाइफाइड पेशाब जलन",
      items: [
        { name: "वायरल बुखार और फ्लू", details: "मौसमी इन्फ्लुएंजा और वायरल/कोविड के बाद की कमजोरी का मूल्यांकन।", href: "/disease-and-conditions#fever" },
        { name: "वेक्टर-जनित रोग", details: "डेंगू, मलेरिया, चिकनगुनिया और काला-अजार की जांच व निगरानी।", href: "/dengue-typhoid-fever-ara" },
        { name: "बैक्टीरियल व ज़ूनोटिक संक्रमण", details: "टाइफाइड, लेप्टोस्पायरोसिस, स्क्रब टाइफस और ब्रूसेलोसिस जांच।", href: "/dengue-typhoid-fever-ara" },
        { name: "यूरिनरी ट्रैक्ट इन्फेक्शन (UTI)", details: "सिस्टाइटिस, पाइलोनेफ्राइटिस और बार-बार होने वाले पेशाब संक्रमण की जांच।" },
        { name: "त्वचा और कोमल ऊतक संक्रमण", details: "सेल्युलाइटिस, फोड़ा-फुंसी और हर्पीज़ ज़ोस्टर (शिंगल्स)।" },
        { name: "सेप्सिस व अज्ञात कारण बुखार (FUO)", details: "प्रारंभिक खतरे के लक्षणों की पहचान, स्थिरीकरण व तुरंत रेफरल।" },
      ],
    },
    {
      id: "cluster-nephrology",
      number: "06",
      title: "किडनी और मूत्र रोग",
      subtitle: "किडनी सुरक्षा और पथरी मूल्यांकन",
      alignmentNote: "OPD · क्रिएटिनिन/eGFR व यूरिन प्रोटीन टेस्ट · KUB USG",
      keywords:
        "ckd kidney aki stone nephrolithiasis bph prostate urine गुर्दा किडनी पथरी प्रोस्टेट",
      items: [
        { name: "क्रोनिक किडनी डिजीज (CKD)", details: "स्टेज 1–5 निगरानी, प्रोटीन्यूरिया व इलेक्ट्रोलाइट संतुलन और नेफ्रोलॉजिस्ट समन्वय।", href: "/ckd-kidney-care-ara" },
        { name: "एक्यूट किडनी इंजरी (AKI)", details: "डिहाइड्रेशन, दवाओं या संक्रमण से अचानक किडनी असर का मूल्यांकन व रेफरल।" },
        { name: "किडनी की पथरी", details: "दर्द प्रबंधन, KUB अल्ट्रासाउंड, पानी व आहार संबंधी सलाह।", href: "/ultrasound-ara" },
        { name: "BPH व पेशाब संबंधी लक्षण", details: "बढ़ी हुई प्रोस्टेट के लक्षणों की जांच व आवश्यकता पर यूरोलॉजी रेफरल।" },
      ],
    },
    {
      id: "cluster-hematology",
      number: "07",
      title: "रक्त (हेमेटोलॉजी) विकार",
      subtitle: "खून की कमी, प्लेटलेट्स और जांच",
      alignmentNote: "OPD · CBC, आयरन, विटामिन B12 और फॉलो-अप",
      keywords:
        "anemia iron b12 folate thalassemia platelets thrombocytopenia lymphadenopathy splenomegaly खून की कमी एनीमिया प्लेटलेट",
      items: [
        { name: "एनीमिया (खून की कमी)", details: "आयरन की कमी, B12/फोलेट, हीमोलिटिक और थैलेसीमिया ट्रेट स्क्रीनिंग।", href: "/pathology-lab-tests-ara" },
        { name: "कम प्लेटलेट्स (Thrombocytopenia)", details: "डेंगू व अन्य कारणों से प्लेटलेट गिरावट की निगरानी व रेफरल संकेत।", href: "/dengue-typhoid-fever-ara" },
        { name: "गांठ (Lymphadenopathy) व तिल्ली बढ़ना", details: "खून जांच व अल्ट्रासाउंड आधारित प्रारंभिक मूल्यांकन।" },
      ],
    },
    {
      id: "cluster-rheum",
      number: "08",
      title: "गठिया, हड्डी व जोड़ों के रोग",
      subtitle: "घुटने/कमर दर्द व ऑटोइम्यून स्क्रीनिंग",
      alignmentNote: "OPD · यूरिक एसिड/RA/CRP जांच · विशेषज्ञ रेफरल",
      keywords:
        "osteoarthritis knee rheumatoid gout uric acid spondylitis lupus fibromyalgia osteoporosis घुटने दर्द गठिया यूरिक एसिड हड्डी",
      items: [
        { name: "ऑस्टियोआर्थराइटिस", details: "घुटने, कूल्हे और रीढ़ की घिसावट से होने वाले दर्द का प्रबंधन।" },
        { name: "इंफ्लेमेटरी आर्थराइटिस", details: "रूमेटॉइड आर्थराइटिस, गाउट (यूरिक एसिड) और एंकिलोज़िंग स्पॉन्डिलाइटिस स्क्रीनिंग।" },
        { name: "ऑटोइम्यून रोग", details: "ल्यूपस (SLE), शोग्रेन सिंड्रोम और वैस्कुलाइटिस की प्रारंभिक जांच व विशेषज्ञ समन्वय।" },
        { name: "फाइब्रोमायल्जिया व पुराना दर्द", details: "नींद, तनाव और जीवनशैली आधारित दर्द मूल्यांकन।" },
        { name: "ऑस्टियोपोरोसिस व ऑस्टियोपेनिया", details: "हड्डी की मजबूती, फ्रैक्चर जोखिम व कैल्शियम/विटामिन D परामर्श।" },
      ],
    },
    {
      id: "cluster-neuro",
      number: "09",
      title: "न्यूरोलॉजी व मानसिक स्वास्थ्य (प्राथमिक देखभाल)",
      subtitle: "सिरदर्द, चक्कर, नसों में झुनझुनी व नींद",
      alignmentNote: "OPD · रेड-फ्लैग जांच · विशेषज्ञ समन्वय",
      keywords:
        "headache migraine vertigo dizziness stroke tia seizure neuropathy sciatica memory dementia anxiety depression insomnia सिरदर्द माइग्रेन चक्कर लकवा नस झुनझुनी नींद तनाव",
      items: [
        { name: "सिरदर्द और माइग्रेन", details: "माइग्रेन, टेंशन सिरदर्द और खतरनाक लक्षणों (रेड-फ्लैग) की जांच।" },
        { name: "चक्कर आना (Vertigo)", details: "BPPV, कान/संतुलन कारण और खड़े होने पर BP गिरने का मूल्यांकन।" },
        { name: "स्ट्रोक / TIA बचाव", details: "BP, शुगर व कोलेस्ट्रॉल नियंत्रण, पुनर्वास सलाह और दोबारा रोकथाम।" },
        { name: "दौरे / मिर्गी (Seizures)", details: "नियमित दवा अनुपालन और न्यूरोलॉजी विशेषज्ञ के साथ फॉलो-अप।" },
        { name: "न्यूरोपैथी व साइटिका", details: "डायबिटिक नसों की झुनझुनी और कमर से पैर तक दर्द का मूल्यांकन।", href: "/diabetes-care-ara" },
        { name: "याददाश्त में कमी", details: "बुजुर्गों में शुरुआती संज्ञानात्मक कमी व डिमेंशिया स्क्रीनिंग।" },
        { name: "मानसिक स्वास्थ्य (प्राथमिक सहयोग)", details: "चिंता, उदासी (डिप्रेशन), अनिद्रा और तनाव प्रबंधन/रेफरल।" },
      ],
    },
    {
      id: "cluster-derm",
      number: "10",
      title: "त्वचा रोग (OPD ट्रायज)",
      subtitle: "सामान्य चकत्ते, खुजली व फंगल संक्रमण",
      alignmentNote: "OPD जांच · जटिल मामलों में चर्म रोग विशेषज्ञ रेफरल",
      keywords:
        "skin eczema fungal tinea ringworm candidiasis urticaria hives psoriasis acne दाद खाज खुजली फोड़ा एलर्जी मुंहासे",
      items: [
        { name: "एक्ज़ीमा और कॉन्टैक्ट डर्मेटाइटिस", details: "सूखी/खुजलीदार त्वचा और एलर्जी कारक से बचाव।" },
        { name: "फंगल संक्रमण (दाद/कैन्डिडा)", details: "सही निदान और बिना स्टेरॉयड मिश्रित क्रीम के पूरा इलाज।" },
        { name: "पित्ती (Urticaria) व दवा एलर्जी", details: "अचानक उभरते चकत्ते व सूजन की जांच (सांस में तकलीफ हो तो तुरंत 112)।" },
        { name: "सोरायसिस और मुंहासे (एक्ने)", details: "प्रारंभिक देखभाल और आवश्यकता पर डर्मेटोलॉजिस्ट रेफरल।" },
      ],
    },
    {
      id: "cluster-womens",
      number: "11",
      title: "महिला स्वास्थ्य व फैमिली मेडिसिन",
      subtitle: "जनरल फ़िज़िशियन व स्त्री रोग संयुक्त देखभाल",
      alignmentNote: "डॉ. प्रज्ञा राजेश (स्त्री रोग व USG) + डॉ. गणेश पांडेय (जनरल मेडिसिन)",
      keywords:
        "pregnancy gestational diabetes gdm pre-eclampsia anemia menopause pap hpv mammography गर्भावस्था मेनोपॉज कैंसर जांच",
      items: [
        { name: "गर्भावस्था में शुगर/BP/एनीमिया", details: "जेस्टेशनल डायबिटीज, प्री-एक्लेम्पसिया व खून की कमी की संयुक्त देखभाल।", href: "/gynecologist-normal-delivery-ara" },
        { name: "मेनोपॉज व पेरिमेनोपॉज", details: "हार्मोनल बदलाव, हड्डी और हृदय स्वास्थ्य पर मार्गदर्शन।" },
        { name: "सर्वाइकल व ब्रेस्ट कैंसर स्क्रीनिंग जागरूकता", details: "Pap/HPV टेस्ट और मैमोग्राफी संबंधी परामर्श व रेफरल।" },
      ],
    },
    {
      id: "cluster-geriatrics",
      number: "12",
      title: "बुजुर्ग देखभाल व निवारक स्वास्थ्य",
      subtitle: "टीकाकरण, दवा समीक्षा व वार्षिक जांच",
      alignmentNote: "OPD · वयस्क टीकाकरण मार्गदर्शन · वार्षिक स्वास्थ्य पैकेज",
      keywords:
        "elderly senior frailty falls polypharmacy vaccine influenza pneumococcal hepatitis b health checkup tobacco alcohol बुजुर्ग टीकाकरण जांच",
      items: [
        { name: "कमजोरी, गिरने से बचाव व दवा समीक्षा", details: "वरिष्ठ नागरिकों की कई दवाओं (पॉलीफार्मेसी) की सुरक्षित समीक्षा।" },
        { name: "टीकाकरण जागरूकता", details: "वयस्क टीके (फ्लू, न्यूमोकोकल, Tdap, हेपेटाइटिस B, शिंगल्स) और बच्चों की सारणी।" },
        { name: "वार्षिक स्वास्थ्य जांच व नशा मुक्ति सलाह", details: "निवारक बायोमार्कर जांच, कैंसर स्क्रीनिंग परामर्श व तंबाकू/शराब छोड़ने में मदद।", href: "/pathology-lab-tests-ara" },
      ],
    },
  ],
  ur: [
    {
      id: "cluster-cardiometabolic",
      number: "01",
      title: "دل، میٹابولک اور ہارمون کے امراض",
      subtitle: "سب سے زیادہ تلاش اور فالو اپ کی جانے والی بیماریاں",
      alignmentNote: "OPD · پیتھالوجی لیب · USG (تھائی رائیڈ/پیلوک) · گائناکالوجی ہم آہنگی",
      keywords:
        "bp hypertension diabetes sugar cholesterol thyroid goiter obesity pcos pcod vitamin d b12 iron anemia شوگر بلڈ پریشر تھائی رائیڈ کولیسٹرول موٹاپا",
      items: [
        { name: "ہائی بلڈ پریشر (ہائپرٹینشن)", details: "پرائمری، سیکنڈری اور مزاحم بلڈ پریشر کی نگرانی اور ایمرجنسی شناخت۔", href: "/hypertension-bp-ara" },
        { name: "ذیابیطس (شوگر)", details: "ٹائپ 1، ٹائپ 2، پری ذیابیطس اور اعصاب/گردوں کی اسکریننگ۔", href: "/diabetes-care-ara" },
        { name: "ہائی کولیسٹرول (Dyslipidemia)", details: "کولیسٹرول اور ٹرائی گلیسرائڈز کی جانچ اور طرزِ زندگی کی رہنمائی۔" },
        { name: "تھائی رائیڈ کے امراض", details: "ہائپو/ہائپر تھائی رائیڈزم، ہاشیموٹو، گلھڑ اور نوڈیول کی جانچ۔", href: "/thyroid-disorders-ara" },
        { name: "موٹاپا اور میٹابولک سنڈروم", details: "وزن کے انتظام اور انسولین ریزسٹنس کی جانچ۔" },
        { name: "PCOS / PCOD", details: "ماہرِ امراضِ نسواں کے ساتھ مشترکہ ہارمون اور صحت کی دیکھ بھال۔", href: "/gynecologist-normal-delivery-ara" },
        { name: "وٹامن اور منرلز کی کمی", details: "وٹامن D، B12، آئرن کی کمی/انیمیا، کیلشیم اور میگنیشیم کا عدم توازن۔" },
      ],
    },
    {
      id: "cluster-cardiovascular",
      number: "02",
      title: "دل اور شریانوں کے امراض",
      subtitle: "OPD، ECG اور ریفرل ٹرائج",
      alignmentNote: "OPD · کلینک میں ECG · ضرورت پر ہائر سینٹر کارڈیالوجی ریفرل",
      keywords:
        "heart cad angina heart failure edema arrhythmias palpitations ecg pad dvt دل دھڑکن سینے کا درد",
      items: [
        { name: "کورونری آرٹری ڈیزیز (CAD) / انجائنا", details: "معمولی انجائنا کی جانچ، ECG جائزہ اور دل کے دورے کے بعد فالو اپ ہم آہنگی۔", href: "/general-physician-ecg-ara" },
        { name: "ہارٹ فیلیئر", details: "HFrEF/HFpEF نگرانی، سوجن کی جانچ اور بروقت ریفرل۔" },
        { name: "دل کی دھڑکن کی بے ترتیبی (Arrhythmias)", details: "ایٹریل فبریلیشن اور تیز دھڑکن کی ECG اسکریننگ۔", href: "/general-physician-ecg-ara" },
        { name: "PAD اور DVT اسکریننگ", details: "ٹانگ کی شریانوں یا خون کے لوتھڑے کی ابتدائی جانچ اور فوری ریفرل۔" },
      ],
    },
    {
      id: "cluster-respiratory",
      number: "03",
      title: "سانس اور الرجی کے امراض",
      subtitle: "موسمی انفیکشن، دمہ اور TB پروگرام",
      alignmentNote: "OPD · ڈے کیئر نگرانی · سرکاری TB پروگرام",
      keywords:
        "cold cough sinusitis tonsillitis bronchitis pneumonia asthma copd allergy tb dots pleural effusion کھانسی نزلہ دمہ ٹی بی الرجی نمونیا",
      items: [
        { name: "اوپری سانس کے انفیکشن", details: "نزلہ زکام، سائنوسائٹس، گلے کی خراش اور ٹانسلائٹس۔", href: "/disease-and-conditions#cold" },
        { name: "نچلے سانس کے انفیکشن", details: "برونکائٹس اور نمونیا کی ابتدائی جانچ اور فالو اپ۔" },
        { name: "دمہ (Asthma)", details: "ٹریگر کی شناخت اور انہیلر کے درست استعمال کی رہنمائی۔" },
        { name: "COPD", details: "پرانی برونکائٹس اور تمباکو نوشی سے جڑے سانس کے امراض۔" },
        { name: "موسمی الرجی", details: "الرجک رائنائٹس اور علامات کا OPD انتظام۔" },
        { name: "تپِ دق (TB)", details: "جانچ، DOTS فالو اپ، سرکاری DBT مدد اور علاج کے بعد کی نگرانی۔", href: "/disease-and-conditions#tb" },
        { name: "ILD اور پلورل ایفیوژن", details: "ابتدائی معائنہ اور ماہرِ امراضِ سینہ / ہائر سینٹر ریفرل۔" },
      ],
    },
    {
      id: "cluster-gastro",
      number: "04",
      title: "معدہ، آنت اور جگر کے امراض",
      subtitle: "ہاضمہ، فیٹی لیور اور پتّے کی نگرانی",
      alignmentNote: "OPD · پیتھالوجی لیب · USG · FibroScan/اینڈوسکوپی کے لیے ریفرل ہم آہنگی",
      keywords:
        "acidity gerd gastritis ulcer ibs constipation diarrhea typhoid fatty liver hepatitis cirrhosis gallstones jaundice pancreatitis ibd piles fissure گیس قبض یرقان فیٹی لیور پتھری بواسیر",
      items: [
        { name: "تیزابیت اور السر (Acid Peptic)", details: "GERD، گیسٹرائٹس، پیپٹک السر اور H. pylori کی رہنمائی۔" },
        { name: "آنتوں کی فعال تکالیف", details: "IBS، پرانی قبض اور بدہضمی کا انتظام۔" },
        { name: "متعدی معدہ و آنت کے امراض", details: "اسہال/قے، فوڈ پوائزننگ، ٹائیفائیڈ اور امیبیاسس۔", href: "/dengue-typhoid-fever-ara" },
        { name: "جگر کے امراض", details: "فیٹی لیور (MASLD/NAFLD)، ہیپاٹائٹس A/B/C اور سیروسس نگرانی۔", href: "/fatty-liver-gallstones-ara" },
        { name: "پتّا اور صفرا کی نالی", details: "پتّے کی پتھری اور یرقان کا USG معائنہ۔", href: "/fatty-liver-gallstones-ara" },
        { name: "لبلبے کی سوزش (Pancreatitis)", details: "ابتدائی جانچ اور بروقت ہائر سینٹر ریفرل۔" },
        { name: "IBD (آنتوں کی سوزش)", details: "السریٹو کولائٹس اور کرونز بیماری میں ماہر کے ساتھ تعاون۔" },
        { name: "بواسیر اور مقعد کی شکایات", details: "بواسیر، فشر اور خون آنے کی خطرے کی علامات کی جانچ۔" },
      ],
    },
    {
      id: "cluster-infectious",
      number: "05",
      title: "متعدی اور مچھر سے پھیلنے والی بیماریاں",
      subtitle: "آرا / بھوجپور کے لیے علاقائی اہمیت",
      alignmentNote: "OPD · پیتھالوجی لیب · ڈے کیئر ہائیڈریشن اور نگرانی",
      keywords:
        "fever viral flu covid dengue malaria chikungunya kala azar typhoid scrub typhus uti urine skin cellulitis abscess shingles sepsis fuo بخار ڈینگی ملیریا ٹائیفائیڈ پیشاب جلن",
      items: [
        { name: "وائرل بخار اور فلو", details: "موسمی زکام/فلو اور وائرل یا کووڈ کے بعد کی کمزوری۔", href: "/disease-and-conditions#fever" },
        { name: "مچھر سے پھیلنے والے بخار", details: "ڈینگی، ملیریا، چکن گنیا اور کالا آزار کی جانچ و نگرانی۔", href: "/dengue-typhoid-fever-ara" },
        { name: "بیکٹیریل انفیکشن", details: "ٹائیفائیڈ، لیپٹوسپائروسس، اسکرب ٹائفس اور بروسیلوسس کی جانچ۔", href: "/dengue-typhoid-fever-ara" },
        { name: "پیشاب کی نالی کا انفیکشن (UTI)", details: "بار بار ہونے والے پیشاب کے انفیکشن اور کلچر کی رہنمائی۔" },
        { name: "جلد کے انفیکشن", details: "سیلولائٹس، پھوڑے اور شنگلز (ہرپس زوسٹر)۔" },
        { name: "سیپسس اور نامعلوم وجہ بخار (FUO)", details: "ابتدائی خطرے کی علامات کی شناخت اور فوری ہائر سینٹر ریفرل۔" },
      ],
    },
    {
      id: "cluster-nephrology",
      number: "06",
      title: "گردے اور پیشاب کے امراض",
      subtitle: "گردوں کی حفاظت اور پتھری کی جانچ",
      alignmentNote: "OPD · کریٹینن/eGFR اور پیشاب پروٹین ٹیسٹ · KUB USG",
      keywords:
        "ckd kidney aki stone nephrolithiasis bph prostate urine گردہ پتھری پروسٹیٹ",
      items: [
        { name: "دائمی گردے کی بیماری (CKD)", details: "اسٹیج 1–5 نگرانی، پروٹین ٹیسٹ اور نیفرولوجسٹ سے ہم آہنگی۔", href: "/ckd-kidney-care-ara" },
        { name: "شدید گردے کا نقصان (AKI)", details: "پانی کی کمی، دوا یا انفیکشن سے متعلق خطرہ اور ریفرل۔" },
        { name: "گردے کی پتھری", details: "درد کا ابتدائی انتظام، KUB الٹراساؤنڈ اور پانی کا مشورہ۔", href: "/ultrasound-ara" },
        { name: "BPH اور پیشاب کی علامات", details: "بڑھے ہوئے پروسٹیٹ کا معائنہ اور ضرورت پر یورولوجی ریفرل۔" },
      ],
    },
    {
      id: "cluster-hematology",
      number: "07",
      title: "خون کے امراض (ہیماتالوجی)",
      subtitle: "خون کی کمی اور پلیٹلیٹس کی جانچ",
      alignmentNote: "OPD · CBC، آئرن، وٹامن B12 اور فالو اپ",
      keywords:
        "anemia iron b12 folate thalassemia platelets thrombocytopenia lymphadenopathy splenomegaly خون کی کمی پلیٹلیٹ",
      items: [
        { name: "انیمیا (خون کی کمی)", details: "آئرن، B12/فولیٹ اور تھیلیسیمیا ٹریٹ کی اسکریننگ۔", href: "/pathology-lab-tests-ara" },
        { name: "کم پلیٹلیٹس", details: "ڈینگی اور دیگر وجوہات کی وجہ سے پلیٹلیٹ کمی کی نگرانی۔", href: "/dengue-typhoid-fever-ara" },
        { name: "گلٹی اور تلی کا بڑھنا", details: "خون کے ٹیسٹ اور USG سے ابتدائی تشخیصی جائزہ۔" },
      ],
    },
    {
      id: "cluster-rheum",
      number: "08",
      title: "جوڑوں، ہڈیوں اور گٹھیا کے امراض",
      subtitle: "گھٹنے/کمر درد اور آٹو ایمیون اسکریننگ",
      alignmentNote: "OPD · یورک ایسڈ/RA/CRP ٹیسٹ · ماہر سے ریفرل",
      keywords:
        "osteoarthritis knee rheumatoid gout uric acid spondylitis lupus fibromyalgia osteoporosis جوڑ درد گھٹنا یورک ایسڈ ہڈی",
      items: [
        { name: "آسٹیو آرتھرائٹس", details: "گھٹنے، کولہے اور ریڑھ کی ہڈی کے درد کا انتظام۔" },
        { name: "سوزشی گٹھیا", details: "رومیٹائڈ آرتھرائٹس، گاؤٹ (یورک ایسڈ) اور اسپونڈلائٹس کی جانچ۔" },
        { name: "آٹو ایمیون امراض", details: "لیوپس (SLE) اور واسکولائٹس کی ابتدائی اسکریننگ اور ریفرل۔" },
        { name: "فائبرومالجیا اور پرانا درد", details: "نیند اور طرزِ زندگی پر مبنی درد کا جائزہ۔" },
        { name: "آسٹیوپروسس (ہڈیوں کی کمزوری)", details: "فریکچر کے خطرے، کیلشیم اور وٹامن D کا مشورہ۔" },
      ],
    },
    {
      id: "cluster-neuro",
      number: "09",
      title: "اعصابی اور ذہنی صحت (بنیادی نگہداشت)",
      subtitle: "سر درد، چکر، اعصابی کمزوری اور نیند",
      alignmentNote: "OPD · خطرے کی علامات کی جانچ · ماہرین سے ہم آہنگی",
      keywords:
        "headache migraine vertigo dizziness stroke tia seizure neuropathy sciatica memory dementia anxiety depression insomnia سر درد چکر فالج نیند تناؤ",
      items: [
        { name: "سر درد اور مائگرین", details: "مائگرین، ٹینشن سر درد اور خطرے کی علامات کی جانچ۔" },
        { name: "چکر آنا (Vertigo)", details: "BPPV، کان کے توازن کے مسائل اور BP کی وجہ سے چکر۔" },
        { name: "فالج / TIA سے بچاؤ", details: "BP/شوگر/کولیسٹرول کنٹرول اور فالو اپ رہنمائی۔" },
        { name: "دورے / مرگی", details: "ادویات کی پابندی اور نیورولوجی ماہر سے فالو اپ۔" },
        { name: "نیوروپیتھی اور شیاٹیکا", details: "ذیابیطس میں ہاتھ پاؤں کی جھنجھناہٹ اور کمر درد کا جائزہ۔", href: "/diabetes-care-ara" },
        { name: "یادداشت کی کمی", details: "بزرگوں میں ابتدائی ڈیمینشیا اسکریننگ۔" },
        { name: "عام ذہنی صحت", details: "بے چینی، اداسی، بے خوابی اور ذہنی دباؤ کے لیے ابتدائی مدد و ریفرل۔" },
      ],
    },
    {
      id: "cluster-derm",
      number: "10",
      title: "جلدی امراض (OPD ٹرائج)",
      subtitle: "عام خارش، دانے اور فنگل انفیکشن",
      alignmentNote: "OPD معائنہ · پیچیدہ مسائل میں ڈرماٹولوجسٹ ریفرل",
      keywords:
        "skin eczema fungal tinea ringworm candidiasis urticaria hives psoriasis acne داد خارش جلدی الرجی",
      items: [
        { name: "ایگزیما اور ڈرماٹائٹس", details: "خشک اور خارش والی جلد کی دیکھ بھال اور بچاؤ۔" },
        { name: "فنگل انفیکشن", details: "داد اور کینڈیڈیاسس کا درست اور مکمل علاج۔" },
        { name: "چھپاکی (Urticaria) اور دوا کی الرجی", details: "اچانک دانے اور سوجن کی جانچ (سانس میں دشواری پر فوری 112)۔" },
        { name: "سورائسس اور کیل مہاسے", details: "ابتدائی دیکھ بھال اور ضرورت پر ماہر سے ریفرل۔" },
      ],
    },
    {
      id: "cluster-womens",
      number: "11",
      title: "خواتین کی صحت اور فیملی میڈیسن",
      subtitle: "جنرل فزیشن اور امراضِ نسواں کی مشترکہ دیکھ بھال",
      alignmentNote: "ڈاکٹر پرگیہ راجیش (امراضِ نسواں و USG) + ڈاکٹر گنیش پانڈے (جنرل میڈیسن)",
      keywords:
        "pregnancy gestational diabetes gdm pre-eclampsia anemia menopause pap hpv mammography حمل مینوپاز",
      items: [
        { name: "حمل کے دوران شوگر/BP/انیمیا", details: "جیسٹیشنل ذیابیطس، پری ایکلیمپسیا اور خون کی کمی کی مشترکہ نگہداشت۔", href: "/gynecologist-normal-delivery-ara" },
        { name: "مینوپاز اور پیری مینوپاز", details: "ہارمونل تبدیلیوں، ہڈیوں اور دل کی صحت کا مشورہ۔" },
        { name: "سروائیکل اور بریسٹ کینسر اسکریننگ آگاہی", details: "Pap/HPV ٹیسٹ اور میموگرافی کے بارے میں رہنمائی۔" },
      ],
    },
    {
      id: "cluster-geriatrics",
      number: "12",
      title: "بزرگوں کی دیکھ بھال اور حفاظتی صحت",
      subtitle: "ویکسینیشن، ادویات کا جائزہ اور سالانہ چیک اپ",
      alignmentNote: "OPD · بالغ ویکسین آگاہی · سالانہ صحت چیک اپ",
      keywords:
        "elderly senior frailty falls polypharmacy vaccine influenza pneumococcal hepatitis b health checkup tobacco alcohol بزرگ ویکسین چیک اپ",
      items: [
        { name: "کمزوری، گرنے سے بچاؤ اور ادویات کا جائزہ", details: "بزرگوں کی کثیر ادویات (پولی فارمیسی) کا محفوظ جائزہ۔" },
        { name: "ویکسینیشن آگاہی", details: "بالغ ٹیکے (فلو، نموکوکل، Tdap، ہیپاٹائٹس B، شنگلز) اور بچوں کا شیڈول۔" },
        { name: "سالانہ صحت چیک اپ", details: "اسکریننگ ٹیسٹ، تمباکو نوشی/شراب ترک کرنے کا مشورہ اور صحت مند طرزِ زندگی۔", href: "/pathology-lab-tests-ara" },
      ],
    },
  ],
};
