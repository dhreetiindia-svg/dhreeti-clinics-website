import type { Lang } from "./i18n";

export type ServiceSlug =
  | "ultrasound-ara"
  | "gynecologist-normal-delivery-ara"
  | "general-physician-ecg-ara"
  | "pathology-lab-tests-ara";

export type ServiceFaq = { q: string; a: string };

export type ServicePageLocale = {
  slug: ServiceSlug;
  heroTitle: string;
  heroSubtitle: string;
  doctorName?: string;
  doctorRole?: string;
  overviewHeading: string;
  overview: string[];
  includesHeading: string;
  includes: string[];
  bringHeading: string;
  bring: string[];
  faqHeading: string;
  faqs: ServiceFaq[];
  cardLabel: string;
  cardDesc: string;
};

export type ServicePageUi = {
  bookBtn: string;
  callBtn: string;
  waBtn: string;
  hoursLabel: string;
  hoursValue: string;
  doctorHeading: string;
  otherServicesHeading: string;
  conditionsLinkLabel: string;
  disclaimerNote: string;
  disclaimerLink: string;
  reviewedBy: string;
};

export const servicePageUi: Record<Lang, ServicePageUi> = {
  en: {
    bookBtn: "Book Appointment",
    callBtn: "Call Clinic",
    waBtn: "WhatsApp Enquiry",
    hoursLabel: "OPD Hours",
    hoursValue: "Mon–Fri: 8 AM–2 PM & 4–6 PM · Sat–Sun: 8 AM–12 noon",
    doctorHeading: "Consulting Doctor",
    otherServicesHeading: "Other Services at Dhreeti Clinic",
    conditionsLinkLabel: "Read our Disease & Conditions Guide →",
    disclaimerNote:
      "This information is for general awareness only and does not replace an in-person consultation. For emergencies, call 112 or go to the nearest hospital.",
    disclaimerLink: "Medical Disclaimer",
    reviewedBy:
      "Medically reviewed by Dr. Ganesh Pandey, MBBS (NMC Reg. No. 106994) & Dr. Pragya Rajesh, MBBS (NMC Reg. No. 106992) · Last updated: December 2026",
  },
  hi: {
    bookBtn: "अपॉइंटमेंट बुक करें",
    callBtn: "क्लीनिक पर कॉल करें",
    waBtn: "WhatsApp पर पूछें",
    hoursLabel: "OPD समय",
    hoursValue: "सोम–शुक्र: सुबह 8–दोपहर 2 और शाम 4–6 · शनि–रवि: सुबह 8–दोपहर 12",
    doctorHeading: "परामर्शदाता डॉक्टर",
    otherServicesHeading: "धृति क्लीनिक की अन्य सेवाएँ",
    conditionsLinkLabel: "रोग और स्वास्थ्य स्थितियाँ गाइड पढ़ें →",
    disclaimerNote:
      "यह जानकारी केवल सामान्य जागरूकता के लिए है और प्रत्यक्ष डॉक्टर परामर्श का विकल्प नहीं है। आपातकाल में 112 पर कॉल करें या नज़दीकी अस्पताल जाएँ।",
    disclaimerLink: "चिकित्सीय अस्वीकरण",
    reviewedBy:
      "चिकित्सीय समीक्षा: डॉ. गणेश पांडेय, MBBS (NMC पंजीकरण संख्या 106994) एवं डॉ. प्रज्ञा राजेश, MBBS (NMC पंजीकरण संख्या 106992) · अंतिम अपडेट: दिसंबर 2026",
  },
  ur: {
    bookBtn: "اپوائنٹمنٹ بک کریں",
    callBtn: "کلینک پر کال کریں",
    waBtn: "WhatsApp پر پوچھیں",
    hoursLabel: "او پی ڈی اوقات",
    hoursValue: "پیر–جمعہ: صبح 8–دوپہر 2 اور شام 4–6 · ہفتہ–اتوار: صبح 8–دوپہر 12",
    doctorHeading: "کنسلٹنٹ ڈاکٹر",
    otherServicesHeading: "دھریتی کلینک کی دیگر خدمات",
    conditionsLinkLabel: "امراض اور صحت کے حالات گائیڈ پڑھیں →",
    disclaimerNote:
      "یہ معلومات صرف عام آگاہی کے لیے ہیں اور بالمشافہ طبی معائنے کا متبادل نہیں ہیں۔ ایمرجنسی میں 112 پر کال کریں یا قریبی اسپتال جائیں۔",
    disclaimerLink: "طبی انتباہ",
    reviewedBy:
      "طبی نظرثانی: ڈاکٹر گنیش پانڈے، MBBS (NMC رجسٹریشن نمبر 106994) اور ڈاکٹر پرگیہ راجیش، MBBS (NMC رجسٹریشن نمبر 106992) · آخری اپ ڈیٹ: دسمبر 2026",
  },
};

export const SERVICE_SEO: Record<
  ServiceSlug,
  { title: string; description: string; procedureName: string; schemaType: "MedicalProcedure" | "DiagnosticProcedure" }
> = {
  "ultrasound-ara": {
    title: "Ultrasound (USG) in Arrah – Conducted by Dr. Pragya Rajesh | Dhreeti Clinic",
    description:
      "Ultrasound (USG) scans at Dhreeti Clinic, Maulabag, Arrah conducted by Dr. Pragya Rajesh (MBBS, NMC 106992) with privacy and care. OPD Mon–Fri 8–2 & 4–6 PM, Sat–Sun 8–12 PM.",
    procedureName: "Ultrasonography (USG)",
    schemaType: "DiagnosticProcedure",
  },
  "gynecologist-normal-delivery-ara": {
    title: "Obstetrics, Gynecology & Normal Delivery in Arrah | Dhreeti Clinic",
    description:
      "Women's health, antenatal & postnatal care, and normal delivery at Dhreeti Clinic, Maulabag, Arrah with Dr. Pragya Rajesh (MBBS, NMC 106992). Referral coordination when needed.",
    procedureName: "Obstetrics, Gynecology & Normal Delivery",
    schemaType: "MedicalProcedure",
  },
  "general-physician-ecg-ara": {
    title: "General Physician, ECG & Day Care in Arrah | Dhreeti Clinic",
    description:
      "Family medicine, BP, diabetes, ECG, TB programme, ABHA OPD & day-care observation at Dhreeti Clinic, Maulabag, Arrah with Dr. Ganesh Pandey (MBBS, NMC 106994).",
    procedureName: "General Medicine Consultation, ECG & Day Care",
    schemaType: "MedicalProcedure",
  },
  "pathology-lab-tests-ara": {
    title: "Pathology & Blood / Urine Lab Tests in Arrah | Dhreeti Clinic",
    description:
      "Blood, urine and routine pathology tests at Dhreeti Clinic, Maulabag, Arrah with doctor report review and area-based home sample collection for eligible patients.",
    procedureName: "Pathology & Diagnostic Lab Tests",
    schemaType: "DiagnosticProcedure",
  },
};

const en: Record<ServiceSlug, ServicePageLocale> = {
  "ultrasound-ara": {
    slug: "ultrasound-ara",
    heroTitle: "Ultrasound (USG) in Maulabag, Arrah",
    heroSubtitle:
      "Ultrasound examinations at Dhreeti Clinic are conducted personally by Dr. Pragya Rajesh (MBBS) with attention to patient privacy, dignity, and comfort.",
    doctorName: "Dr. Pragya Rajesh, MBBS",
    doctorRole: "Consultant Obstetrician & Gynecologist · NMC Reg. No. 106992",
    overviewHeading: "About Our Ultrasound Facility",
    overview: [
      "Ultrasound (ultrasonography) is a non-invasive imaging test used by doctors to assess pregnancy, abdominal and pelvic organs, and other routine diagnostic needs.",
      "At Dhreeti Clinic, Maulabag, Arrah, scans are strictly conducted by Dr. Pragya Rajesh so women and families feel comfortable and respected throughout the examination.",
    ],
    includesHeading: "Key Features",
    includes: [
      "Scans strictly conducted by Dr. Pragya Rajesh (MBBS, NMC 106992)",
      "Focus on patient privacy, confidentiality, and comfort",
      "Report review and clinical follow-up with the consulting doctor",
      "In-house diagnostic coordination alongside pathology and ECG",
    ],
    bringHeading: "What to Bring & Preparation",
    bring: [
      "Doctor's prescription or referral slip, if available",
      "Previous ultrasound reports, prescriptions, and discharge summaries",
      "Aadhaar card and ABHA ID (if you have one)",
      "Confirm fasting or full-bladder instructions when booking your slot",
    ],
    faqHeading: "Common Questions About Ultrasound",
    faqs: [
      {
        q: "Who conducts ultrasound scans at Dhreeti Clinic, Arrah?",
        a: "All ultrasound examinations at Dhreeti Clinic are conducted strictly by Dr. Pragya Rajesh, MBBS (NMC Reg. No. 106992), ensuring patient privacy, confidentiality, and comfort.",
      },
      {
        q: "What are the clinic timings for ultrasound enquiries and appointments?",
        a: "You can visit or call during OPD hours: Monday to Friday from 8 AM to 2 PM and 4 PM to 6 PM, and Saturday and Sunday from 8 AM to 12 noon. Call +91 99015 15300 to confirm slot availability.",
      },
      {
        q: "Do I need to drink water or fast before an ultrasound?",
        a: "Preparation depends on the exact scan advised by your doctor. Some pelvic or early pregnancy scans require a full bladder, while some abdominal scans may need fasting. Please confirm instructions when booking.",
      },
      {
        q: "Should I bring earlier scan reports?",
        a: "Yes. Bringing previous ultrasound reports and prescriptions helps the doctor compare findings accurately and plan appropriate follow-up care.",
      },
    ],
    cardLabel: "Ultrasound (USG) in Arrah",
    cardDesc: "Conducted by Dr. Pragya Rajesh with privacy and comfort.",
  },
  "gynecologist-normal-delivery-ara": {
    slug: "gynecologist-normal-delivery-ara",
    heroTitle: "Obstetrics, Gynecology & Normal Delivery in Arrah",
    heroSubtitle:
      "Women's health consultations, antenatal and postnatal care, and normal delivery services at Dhreeti Clinic, Maulabag, Arrah.",
    doctorName: "Dr. Pragya Rajesh, MBBS",
    doctorRole: "Consultant Obstetrician & Gynecologist · NMC Reg. No. 106992",
    overviewHeading: "Maternal & Women's Health Care",
    overview: [
      "Dhreeti Clinic provides routine women's health consultations, antenatal check-ups (ANC), postnatal care (PNC), ultrasound evaluation, and normal delivery services in a confidential, respectful environment.",
      "Where a pregnancy or clinical condition requires specialised surgical or higher-centre facilities, our team coordinates timely referral so mothers and newborns receive safe, appropriate care.",
    ],
    includesHeading: "Services Available",
    includes: [
      "Women's reproductive health consultations",
      "Antenatal care (ANC) and regular pregnancy check-ups",
      "Postnatal care (PNC) and newborn feeding guidance",
      "Normal delivery conducted at the clinic",
      "Ultrasound examinations by Dr. Pragya Rajesh",
      "Higher-centre referral coordination for high-risk or surgical cases",
    ],
    bringHeading: "What to Bring for Your Visit",
    bring: [
      "Aadhaar card, linked mobile number, and ABHA ID (if available)",
      "All antenatal records, ultrasound reports, and blood/urine test results",
      "Previous prescriptions or list of medicines currently being taken",
      "A family member or attendant for comfort and support",
    ],
    faqHeading: "Common Questions About Pregnancy & Normal Delivery",
    faqs: [
      {
        q: "Does Dhreeti Clinic conduct normal deliveries?",
        a: "Yes. Dhreeti Clinic conducts normal deliveries on-site under appropriate clinical evaluation. When a pregnancy is high-risk or requires surgical or tertiary-level care, we coordinate timely referral to a higher centre.",
      },
      {
        q: "How early should I start antenatal check-ups (ANC)?",
        a: "Begin check-ups as soon as you know you are pregnant, ideally in the first three months. Early visits help monitor blood pressure, haemoglobin, urine, blood sugar, and fetal wellbeing.",
      },
      {
        q: "When should a pregnant woman seek immediate emergency care?",
        a: "Do not wait for an appointment if there is heavy vaginal bleeding, severe headache with blurred vision, fits, reduced baby movement, leaking of water, or severe abdominal pain. Call 112 or go to the nearest emergency hospital immediately.",
      },
      {
        q: "Are medicines available at the clinic after consultation?",
        a: "Yes. Our in-house pharmacy dispenses prescribed medicines strictly for clinic and OPD patients on a registered doctor's prescription. We do not offer online pharmacy sales.",
      },
    ],
    cardLabel: "OB-GYN & Normal Delivery",
    cardDesc: "Women's health, ANC, PNC, and normal delivery in Arrah.",
  },
  "general-physician-ecg-ara": {
    slug: "general-physician-ecg-ara",
    heroTitle: "General Physician, ECG & Day Care in Arrah",
    heroSubtitle:
      "Primary family medicine, chronic disease monitoring, ECG, day-care observation, and ABHA-linked OPD at Dhreeti Clinic, Maulabag, Arrah.",
    doctorName: "Dr. Ganesh Pandey, MBBS",
    doctorRole: "Consultant Physician · NMC Reg. No. 106994",
    overviewHeading: "Comprehensive Primary & Day-Care Support",
    overview: [
      "Dr. Ganesh Pandey provides outpatient general medicine care for adults, families, and older patients — covering fever, cough, respiratory complaints, diabetes, high blood pressure, kidney screening coordination, and heart-related evaluation.",
      "Our day-care facility keeps patients under clinical observation during the day. If the condition is satisfactory, patients are discharged with follow-up advice; if higher-level care is required, timely referral to a higher centre is coordinated.",
    ],
    includesHeading: "Key Services",
    includes: [
      "General medicine consultations for acute and chronic conditions",
      "Blood pressure, diabetes (sugar), and preventive health monitoring",
      "ECG (heart tracing) performed at the clinic",
      "Day-care observation (discharge when satisfactory, or referral to a higher centre)",
      "Participation in the government TB programme (including DBT support)",
      "ABHA-linked OPD registration and in-house pharmacy for clinic/OPD patients only",
    ],
    bringHeading: "What to Bring",
    bring: [
      "Aadhaar card, linked mobile number, and ABHA ID (if available)",
      "Sugar or BP diary, old prescriptions, ECGs, and discharge summaries",
      "Medicine strips you are currently taking",
      "Note down key symptoms and when they started",
    ],
    faqHeading: "Common Questions About General Medicine, ECG & Day Care",
    faqs: [
      {
        q: "How does the day-care facility at Dhreeti Clinic work?",
        a: "Patients requiring short-term daytime monitoring or supportive care are observed at the clinic during the day. If their condition is satisfactory, they are discharged; if specialised or inpatient care is required, they are referred to a higher centre.",
      },
      {
        q: "Is ECG done at Dhreeti Clinic?",
        a: "Yes. ECG is performed at the clinic. However, for sudden chest pain, severe breathlessness, or stroke symptoms, treat it as an emergency — call 112 or go to the nearest emergency hospital immediately.",
      },
      {
        q: "Does the clinic participate in the government TB programme?",
        a: "Yes. Dhreeti Clinic participates in the government TB programme, including direct benefit transfer (DBT) support for eligible patients. Please ask at the reception for details.",
      },
      {
        q: "Does the clinic sell medicines online?",
        a: "No. Our in-house pharmacy strictly dispenses prescription medicines for clinic and OPD patients only. We are not engaged in any online pharmacy sales or transactions.",
      },
    ],
    cardLabel: "General Physician, ECG & Day Care",
    cardDesc: "Family medicine, BP/sugar care, ECG, TB programme & day care.",
  },
  "pathology-lab-tests-ara": {
    slug: "pathology-lab-tests-ara",
    heroTitle: "Pathology & Lab Tests in Maulabag, Arrah",
    heroSubtitle:
      "Blood, urine, and diagnostic lab testing coordinated with doctor consultation and report review at Dhreeti Clinic.",
    overviewHeading: "Diagnostic Testing with Doctor Follow-Up",
    overview: [
      "Accurate lab investigations help doctors distinguish viral from bacterial infections, screen for diabetes, hypertension complications, anaemia, thyroid, liver, and kidney conditions, and monitor ongoing treatment.",
      "Once reports are ready, patients review results directly with our consulting doctors so treatment decisions are grounded in clinical evaluation.",
    ],
    includesHeading: "What We Support",
    includes: [
      "Routine blood and urine investigations advised during OPD",
      "Blood sugar (fasting/PP), HbA1c, lipid profile, liver & kidney panels",
      "Antenatal screening panels advised during pregnancy",
      "Home sample collection for elderly or immobile patients (subject to area availability)",
      "Follow-up report review with the consulting doctor",
    ],
    bringHeading: "Before Giving a Sample",
    bring: [
      "Doctor's test requisition or previous reports for comparison",
      "Confirm whether 8–12 hours of fasting is required (plain water may be allowed)",
      "Carry your Aadhaar card and linked mobile number for registration",
      "Call +91 99015 15300 in advance to confirm home sample collection availability",
    ],
    faqHeading: "Common Questions About Lab & Pathology Tests",
    faqs: [
      {
        q: "Do I need to fast before blood tests?",
        a: "For tests like fasting blood sugar and lipid profile, 8 to 12 hours of fasting is usually required. Plain water may be allowed. Please confirm exact instructions with your doctor or the lab before giving your sample.",
      },
      {
        q: "Is home sample collection available in Arrah?",
        a: "Yes, for patients who cannot travel to the clinic — such as elderly or bedridden individuals — home sample collection can be arranged depending on your area. Call +91 99015 15300 to confirm availability.",
      },
      {
        q: "Can I review my test reports with a doctor at the clinic?",
        a: "Yes. After your reports are ready, you can meet Dr. Ganesh Pandey or Dr. Pragya Rajesh during OPD hours (Mon–Fri 8 AM–2 PM & 4–6 PM; Sat–Sun 8 AM–12 noon) for report review.",
      },
      {
        q: "How do I book a blood or urine test?",
        a: "Call +91 99015 15300 or +91 92797 97955, or send a WhatsApp message to +91 99015 15300 to confirm test availability, preparation, and sample timings.",
      },
    ],
    cardLabel: "Pathology & Lab Tests",
    cardDesc: "Blood, urine tests, report review & area-based home collection.",
  },
};

const hi: Record<ServiceSlug, ServicePageLocale> = {
  "ultrasound-ara": {
    slug: "ultrasound-ara",
    heroTitle: "आरा (मौलाबाग) में अल्ट्रासाउंड (USG) सुविधा",
    heroSubtitle:
      "धृति क्लीनिक में अल्ट्रासाउंड जाँच डॉ. प्रज्ञा राजेश (MBBS) द्वारा मरीज़ की गोपनीयता, सम्मान और आराम का ध्यान रखते हुए की जाती है।",
    doctorName: "डॉ. प्रज्ञा राजेश, MBBS",
    doctorRole: "कंसल्टेंट प्रसूति एवं स्त्री रोग विशेषज्ञ · NMC पंजीकरण संख्या 106992",
    overviewHeading: "हमारी अल्ट्रासाउंड सुविधा के बारे में",
    overview: [
      "अल्ट्रासाउंड (अल्ट्रासोनोग्राफ़ी) एक सुरक्षित और बिना चीरे वाली जाँच है, जिसका उपयोग गर्भावस्था, पेट, पेल्विक अंगों और अन्य सामान्य नैदानिक आवश्यकताओं के मूल्यांकन में किया जाता है।",
      "मौलाबाग, आरा स्थित धृति क्लीनिक में यह जाँच केवल डॉ. प्रज्ञा राजेश द्वारा की जाती है ताकि महिलाएँ और परिवार पूरी सहजता के साथ जाँच करा सकें।",
    ],
    includesHeading: "मुख्य विशेषताएँ",
    includes: [
      "डॉ. प्रज्ञा राजेश (MBBS, NMC 106992) द्वारा स्वयं की जाने वाली जाँच",
      "मरीज़ की गोपनीयता, सम्मान और आराम पर विशेष ध्यान",
      "जाँच के बाद परामर्शदाता डॉक्टर के साथ रिपोर्ट समीक्षा",
      "पैथोलॉजी और ECG के साथ एक ही परिसर में समन्वय",
    ],
    bringHeading: "साथ क्या लाएँ और तैयारी",
    bring: [
      "डॉक्टर की पर्ची या रेफ़रल स्लिप (यदि उपलब्ध हो)",
      "पिछली अल्ट्रासाउंड रिपोर्ट, पर्चियाँ और डिस्चार्ज समरी",
      "आधार कार्ड और ABHA ID (यदि हो)",
      "स्लॉट बुक करते समय खाली पेट या पानी पीने से जुड़ी तैयारी की पुष्टि कर लें",
    ],
    faqHeading: "अल्ट्रासाउंड से जुड़े आम प्रश्न",
    faqs: [
      {
        q: "धृति क्लीनिक, आरा में अल्ट्रासाउंड जाँच कौन करता है?",
        a: "धृति क्लीनिक में सभी अल्ट्रासाउंड जाँच डॉ. प्रज्ञा राजेश, MBBS (NMC पंजीकरण संख्या 106992) द्वारा की जाती हैं, ताकि मरीज़ की गोपनीयता और आराम सुनिश्चित रहे।",
      },
      {
        q: "अल्ट्रासाउंड की पूछताछ और अपॉइंटमेंट का समय क्या है?",
        a: "OPD समय में संपर्क करें: सोमवार–शुक्रवार सुबह 8 से दोपहर 2 और शाम 4 से 6 बजे; शनिवार–रविवार सुबह 8 से दोपहर 12 बजे। स्लॉट की पुष्टि के लिए +91 99015 15300 पर कॉल करें।",
      },
      {
        q: "क्या अल्ट्रासाउंड से पहले पानी पीना या खाली पेट रहना ज़रूरी है?",
        a: "तैयारी डॉक्टर द्वारा बताई गई जाँच पर निर्भर करती है। कुछ पेल्विक या शुरुआती गर्भावस्था स्कैन के लिए मूत्राशय भरा होना ज़रूरी होता है, जबकि कुछ पेट की जाँच में खाली पेट कहा जा सकता है। बुकिंग के समय निर्देश पक्का कर लें।",
      },
      {
        q: "क्या पुरानी स्कैन रिपोर्ट साथ लानी चाहिए?",
        a: "हाँ। पुरानी अल्ट्रासाउंड रिपोर्ट और पर्चियाँ साथ लाने से डॉक्टर को तुलना करने और सही फ़ॉलो-अप योजना बनाने में मदद मिलती है।",
      },
    ],
    cardLabel: "अल्ट्रासाउंड (USG) — आरा",
    cardDesc: "डॉ. प्रज्ञा राजेश द्वारा गोपनीयता और आराम के साथ जाँच।",
  },
  "gynecologist-normal-delivery-ara": {
    slug: "gynecologist-normal-delivery-ara",
    heroTitle: "आरा में स्त्री एवं प्रसूति रोग और नॉर्मल डिलीवरी",
    heroSubtitle:
      "धृति क्लीनिक, मौलाबाग, आरा में डॉ. प्रज्ञा राजेश (MBBS) के साथ महिला स्वास्थ्य, गर्भावस्था जाँच (ANC/PNC) और सामान्य प्रसव सेवाएँ।",
    doctorName: "डॉ. प्रज्ञा राजेश, MBBS",
    doctorRole: "कंसल्टेंट प्रसूति एवं स्त्री रोग विशेषज्ञ · NMC पंजीकरण संख्या 106992",
    overviewHeading: "मातृत्व एवं महिला स्वास्थ्य देखभाल",
    overview: [
      "धृति क्लीनिक में सम्मानजनक और गोपनीय वातावरण में महिला स्वास्थ्य परामर्श, प्रसव-पूर्व जाँच (ANC), प्रसव-पश्चात देखभाल (PNC), अल्ट्रासाउंड और सामान्य प्रसव (Normal Delivery) की सुविधा उपलब्ध है।",
      "जहाँ किसी गर्भावस्था या स्थिति में विशेषज्ञ सर्जिकल या उच्च-स्तरीय सुविधाओं की आवश्यकता होती है, वहाँ हमारी टीम समय पर हायर सेंटर रेफ़रल में समन्वय करती है।",
    ],
    includesHeading: "उपलब्ध सेवाएँ",
    includes: [
      "महिलाओं के प्रजनन स्वास्थ्य से जुड़े परामर्श",
      "प्रसव-पूर्व देखभाल (ANC) और नियमित गर्भावस्था जाँच",
      "प्रसव-पश्चात देखभाल (PNC) और नवजात पोषण मार्गदर्शन",
      "क्लीनिक में सामान्य प्रसव (Normal Delivery) की सुविधा",
      "डॉ. प्रज्ञा राजेश द्वारा अल्ट्रासाउंड जाँच",
      "उच्च-जोखिम या सर्जिकल स्थितियों में हायर सेंटर रेफ़रल समन्वय",
    ],
    bringHeading: "विज़िट पर क्या साथ लाएँ",
    bring: [
      "आधार कार्ड, लिंक मोबाइल नंबर और ABHA ID (यदि हो)",
      "सभी प्रसव-पूर्व रिकॉर्ड, अल्ट्रासाउंड और खून/पेशाब जाँच रिपोर्ट",
      "पुरानी पर्चियाँ और चल रही दवाइयों के पत्ते",
      "सुविधा और सहयोग के लिए परिवार का एक सदस्य",
    ],
    faqHeading: "गर्भावस्था और सामान्य प्रसव से जुड़े प्रश्न",
    faqs: [
      {
        q: "क्या धृति क्लीनिक में नॉर्मल डिलीवरी कराई जाती है?",
        a: "हाँ। उपयुक्त चिकित्सीय मूल्यांकन के आधार पर धृति क्लीनिक में सामान्य प्रसव कराया जाता है। उच्च-जोखिम या सर्जिकल/टर्शियरी देखभाल की आवश्यकता होने पर हम समय पर हायर सेंटर रेफ़र करने में समन्वय करते हैं।",
      },
      {
        q: "गर्भावस्था की जाँच (ANC) कब से शुरू करनी चाहिए?",
        a: "जैसे ही गर्भावस्था का पता चले, आदर्श रूप से पहले तीन महीनों में ही जाँच शुरू कर दें। इससे BP, हीमोग्लोबिन, शुगर, पेशाब जाँच और शिशु की सेहत की सही निगरानी होती है।",
      },
      {
        q: "गर्भावस्था में तुरंत आपातकालीन देखभाल कब लें?",
        a: "भारी रक्तस्राव, धुँधला दिखने के साथ तेज़ सिरदर्द, दौरे, बच्चे की हलचल कम होना, पानी टूटना या पेट में तेज़ दर्द होने पर इंतज़ार न करें। तुरंत 112 पर कॉल करें या नज़दीकी अस्पताल जाएँ।",
      },
      {
        q: "क्या परामर्श के बाद दवाइयाँ क्लीनिक से ही मिल जाती हैं?",
        a: "हाँ। हमारी इन-हाउस फ़ार्मेसी केवल क्लीनिक और OPD मरीज़ों को डॉक्टर की वैध पर्ची पर दवाइयाँ देती है। कोई ऑनलाइन फ़ार्मेसी बिक्री नहीं होती।",
      },
    ],
    cardLabel: "स्त्री रोग और नॉर्मल डिलीवरी",
    cardDesc: "महिला स्वास्थ्य, ANC/PNC और सामान्य प्रसव सुविधा।",
  },
  "general-physician-ecg-ara": {
    slug: "general-physician-ecg-ara",
    heroTitle: "आरा में जनरल फ़िज़िशियन, ECG और डे-केयर सुविधा",
    heroSubtitle:
      "धृति क्लीनिक, मौलाबाग, आरा में डॉ. गणेश पांडेय (MBBS) के साथ पारिवारिक चिकित्सा, BP/शुगर देखभाल, ECG, डे-केयर और ABHA-लिंक्ड OPD।",
    doctorName: "डॉ. गणेश पांडेय, MBBS",
    doctorRole: "कंसल्टेंट फ़िज़िशियन · NMC पंजीकरण संख्या 106994",
    overviewHeading: "समग्र प्राथमिक और डे-केयर सहयोग",
    overview: [
      "डॉ. गणेश पांडेय वयस्कों, परिवारों और बुज़ुर्गों के लिए बुखार, खांसी, श्वसन शिकायतों, डायबिटीज, हाई ब्लड प्रेशर, किडनी स्क्रीनिंग समन्वय और हृदय-संबंधी मूल्यांकन सहित जनरल मेडिसिन सेवाएँ देते हैं।",
      "हमारी डे-केयर सुविधा में मरीज़ों को दिन भर निगरानी में रखा जाता है। स्थिति संतोषजनक होने पर डिस्चार्ज कर दिया जाता है; और उच्च-स्तरीय देखभाल की ज़रूरत पड़ने पर हायर सेंटर के लिए रेफ़र किया जाता है।",
    ],
    includesHeading: "मुख्य सेवाएँ",
    includes: [
      "सामान्य और दीर्घकालिक बीमारियों के लिए जनरल मेडिसिन परामर्श",
      "BP, डायबिटीज (शुगर) और निवारक स्वास्थ्य निगरानी",
      "क्लीनिक में ECG (हृदय जाँच)",
      "डे-केयर निगरानी (संतोषजनक स्थिति में डिस्चार्ज या हायर सेंटर रेफ़र)",
      "सरकारी TB कार्यक्रम (DBT सहायता सहित)",
      "ABHA-लिंक्ड OPD और केवल क्लीनिक/OPD मरीज़ों के लिए इन-हाउस फ़ार्मेसी",
    ],
    bringHeading: "साथ क्या लाएँ",
    bring: [
      "आधार कार्ड, लिंक मोबाइल नंबर और ABHA ID (यदि हो)",
      "शुगर या BP डायरी, पुरानी पर्चियाँ, ECG और डिस्चार्ज समरी",
      "वर्तमान में चल रही दवाइयों के पत्ते",
      "मुख्य लक्षणों और वे कब शुरू हुए इसकी जानकारी",
    ],
    faqHeading: "जनरल मेडिसिन, ECG और डे-केयर से जुड़े प्रश्न",
    faqs: [
      {
        q: "धृति क्लीनिक की डे-केयर सुविधा कैसे काम करती है?",
        a: "जिन्हें दिन में निगरानी या सहारे वाले इलाज की ज़रूरत हो, उन्हें दिन भर डे-केयर में देखा जाता है। स्थिति संतोषजनक होने पर डिस्चार्ज कर दिया जाता है; उच्च-स्तरीय इलाज की ज़रूरत होने पर हायर सेंटर रेफ़र किया जाता है।",
      },
      {
        q: "क्या क्लीनिक में ECG होती है?",
        a: "हाँ। क्लीनिक में ECG की जाती है। लेकिन अचानक सीने में दर्द, गंभीर साँस फूलने या स्ट्रोक के लक्षण हों तो इसे आपातकाल मानें — तुरंत 112 पर कॉल करें या नज़दीकी अस्पताल जाएँ।",
      },
      {
        q: "क्या क्लीनिक में सरकारी TB कार्यक्रम चलता है?",
        a: "हाँ। क्लीनिक सरकारी TB कार्यक्रम में शामिल है, जिसमें पात्र मरीज़ों के लिए DBT सहायता भी शामिल है। विवरण के लिए रिसेप्शन पर पूछें।",
      },
      {
        q: "क्या क्लीनिक ऑनलाइन दवाइयाँ बेचता है?",
        a: "नहीं। हमारी इन-हाउस फ़ार्मेसी केवल क्लीनिक और OPD मरीज़ों को पर्ची पर दवाइयाँ देती है। हम किसी ऑनलाइन फ़ार्मेसी बिक्री या लेनदेन से नहीं जुड़े हैं।",
      },
    ],
    cardLabel: "जनरल फ़िज़िशियन, ECG और डे-केयर",
    cardDesc: "फ़ैमिली मेडिसिन, BP/शुगर, ECG, TB कार्यक्रम और डे-केयर।",
  },
  "pathology-lab-tests-ara": {
    slug: "pathology-lab-tests-ara",
    heroTitle: "मौलाबाग, आरा में पैथोलॉजी और लैब जाँच",
    heroSubtitle:
      "डॉक्टर परामर्श और रिपोर्ट समीक्षा के साथ खून, पेशाब और अन्य आवश्यक लैब जाँच।",
    overviewHeading: "डॉक्टरी समीक्षा के साथ पैथोलॉजी जाँच",
    overview: [
      "सही लैब जाँच से डॉक्टर को वायरल और बैक्टीरियल संक्रमण में अंतर करने, डायबिटीज, BP की जटिलताओं, एनीमिया, थायरॉइड, लिवर और किडनी की जाँच करने व इलाज की निगरानी में मदद मिलती है।",
      "रिपोर्ट तैयार होने के बाद आप सीधे डॉक्टर से रिपोर्ट की समीक्षा करा सकते हैं।",
    ],
    includesHeading: "उपलब्ध जाँच सहयोग",
    includes: [
      "OPD में बताई गई नियमित खून और पेशाब की जाँच",
      "ब्लड शुगर (फ़ास्टिंग/PP), HbA1c, लिपिड प्रोफ़ाइल, लिवर व किडनी पैनल",
      "गर्भावस्था के दौरान बताए गए ANC स्क्रीनिंग पैनल",
      "बुज़ुर्ग या आने में असमर्थ मरीज़ों के लिए क्षेत्र के अनुसार घर से सैंपल कलेक्शन",
      "परामर्शदाता डॉक्टर के साथ रिपोर्ट समीक्षा",
    ],
    bringHeading: "सैंपल देने से पहले",
    bring: [
      "डॉक्टर की जाँच पर्ची या तुलना के लिए पुरानी रिपोर्ट",
      "पुष्टि करें कि 8–12 घंटे खाली पेट रहना ज़रूरी है या नहीं (सादा पानी पी सकते हैं)",
      "पंजीकरण के लिए आधार कार्ड और लिंक मोबाइल नंबर",
      "होम सैंपल कलेक्शन की उपलब्धता के लिए +91 99015 15300 पर कॉल करें",
    ],
    faqHeading: "पैथोलॉजी और लैब जाँच से जुड़े प्रश्न",
    faqs: [
      {
        q: "क्या ब्लड टेस्ट से पहले खाली पेट रहना ज़रूरी होता है?",
        a: "फ़ास्टिंग ब्लड शुगर और लिपिड प्रोफ़ाइल जैसी जाँचों के लिए आमतौर पर 8 से 12 घंटे खाली पेट रहना पड़ता है। सादा पानी लिया जा सकता है। सैंपल देने से पहले लैब या डॉक्टर से सही निर्देश पुष्टि कर लें।",
      },
      {
        q: "क्या आरा में होम सैंपल कलेक्शन उपलब्ध है?",
        a: "हाँ। जो मरीज़ क्लीनिक नहीं आ सकते (जैसे बुज़ुर्ग या बिस्तर पर रहने वाले), उनके लिए इलाके के अनुसार व्यवस्था की जा सकती है। उपलब्धता के लिए +91 99015 15300 पर कॉल करें।",
      },
      {
        q: "क्या रिपोर्ट आने के बाद डॉक्टर को दिखा सकते हैं?",
        a: "हाँ। रिपोर्ट तैयार होने के बाद OPD समय (सोम–शुक्र 8–2 और 4–6; शनि–रवि 8–12) में डॉ. गणेश पांडेय या डॉ. प्रज्ञा राजेश से रिपोर्ट समीक्षा कराई जा सकती है।",
      },
      {
        q: "ब्लड या यूरिन टेस्ट कैसे बुक करें?",
        a: "+91 99015 15300 या +91 92797 97955 पर कॉल करें, या +91 99015 15300 पर WhatsApp संदेश भेजें।",
      },
    ],
    cardLabel: "पैथोलॉजी और लैब जाँच",
    cardDesc: "खून व पेशाब जाँच, रिपोर्ट समीक्षा और होम कलेक्शन जानकारी।",
  },
};

const ur: Record<ServiceSlug, ServicePageLocale> = {
  "ultrasound-ara": {
    slug: "ultrasound-ara",
    heroTitle: "آرا (مولا باغ) میں الٹراساؤنڈ (USG) سہولت",
    heroSubtitle:
      "دھریتی کلینک میں الٹراساؤنڈ جانچ ڈاکٹر پرگیہ راجیش (MBBS) کے زیرِ نگرانی مریض کی رازداری، عزت اور آرام کے ساتھ کی جاتی ہے۔",
    doctorName: "ڈاکٹر پرگیہ راجیش، MBBS",
    doctorRole: "کنسلٹنٹ ماہرِ زچگی و امراضِ نسواں · NMC رجسٹریشن نمبر 106992",
    overviewHeading: "ہماری الٹراساؤنڈ سہولت کے بارے میں",
    overview: [
      "الٹراساؤنڈ ایک محفوظ اور غیر جراحی جانچ ہے جو حمل، پیٹ، پیلوک اعضاء اور دیگر معمول کی تشخیصی ضروریات کے لیے کی جاتی ہے۔",
      "مولا باغ، آرا کے دھریتی کلینک میں یہ جانچ صرف ڈاکٹر پرگیہ راجیش انجام دیتی ہیں تاکہ خواتین اور خاندان مکمل اطمینان محسوس کریں۔",
    ],
    includesHeading: "اہم خصوصیات",
    includes: [
      "ڈاکٹر پرگیہ راجیش (MBBS, NMC 106992) کے ہاتھوں جانچ",
      "مریض کی رازداری، عزت اور آرام پر خاص توجہ",
      "جانچ کے بعد کنسلٹنٹ ڈاکٹر کے ساتھ رپورٹ کا جائزہ",
      "پیتھالوجی اور ECG کے ساتھ ایک ہی جگہ ہم آہنگی",
    ],
    bringHeading: "ساتھ کیا لائیں اور تیاری",
    bring: [
      "ڈاکٹر کا نسخہ یا ریفرل پرچی (اگر ہو)",
      "پرانی الٹراساؤنڈ رپورٹس، نسخے اور ڈسچارج سمری",
      "آدھار کارڈ اور ABHA ID (اگر ہو)",
      "بکنگ کے وقت خالی پیٹ یا پانی پینے سے متعلق ہدایات کی تصدیق کریں",
    ],
    faqHeading: "الٹراساؤنڈ سے متعلق عام سوالات",
    faqs: [
      {
        q: "دھریتی کلینک، آرا میں الٹراساؤنڈ کون کرتا ہے؟",
        a: "تمام الٹراساؤنڈ جانچ ڈاکٹر پرگیہ راجیش، MBBS (NMC رجسٹریشن نمبر 106992) کے ذریعے کی جاتی ہیں تاکہ مریض کی رازداری اور آرام برقرار رہے۔",
      },
      {
        q: "الٹراساؤنڈ کی معلومات اور اپوائنٹمنٹ کا وقت کیا ہے؟",
        a: "او پی ڈی اوقات میں رابطہ کریں: پیر–جمعہ صبح 8 تا دوپہر 2 اور شام 4 تا 6 بجے؛ ہفتہ–اتوار صبح 8 تا دوپہر 12 بجے۔ +91 99015 15300 پر کال کریں۔",
      },
      {
        q: "کیا الٹراساؤنڈ سے پہلے پانی پینا یا خالی پیٹ رہنا ضروری ہے؟",
        a: "تیاری آپ کے ڈاکٹر کے بتائے ہوئے اسکین پر منحصر ہے۔ کچھ پیلوک یا ابتدائی حمل اسکین میں مثانہ بھرا ہونا چاہیے جبکہ بعض پیٹ کے اسکین میں خالی پیٹ کہا جاتا ہے۔ بکنگ کے وقت تصدیق کر لیں۔",
      },
      {
        q: "کیا پرانی رپورٹس ساتھ لانی چاہئیں؟",
        a: "جی ہاں۔ پرانی اسکین رپورٹس اور نسخے ڈاکٹر کو درست موازنہ اور آئندہ علاج طے کرنے میں مدد دیتے ہیں۔",
      },
    ],
    cardLabel: "الٹراساؤنڈ (USG) — آرا",
    cardDesc: "ڈاکٹر پرگیہ راجیش کے زیرِ نگرانی رازداری اور آرام کے ساتھ۔",
  },
  "gynecologist-normal-delivery-ara": {
    slug: "gynecologist-normal-delivery-ara",
    heroTitle: "آرا میں امراضِ نسواں، زچگی اور نارمل ڈلیوری",
    heroSubtitle:
      "دھریتی کلینک، مولا باغ، آرا میں ڈاکٹر پرگیہ راجیش (MBBS) کے ساتھ خواتین کی صحت، حمل کی دیکھ بھال اور نارمل ڈلیوری کی سہولت۔",
    doctorName: "ڈاکٹر پرگیہ راجیش، MBBS",
    doctorRole: "کنسلٹنٹ ماہرِ زچگی و امراضِ نسواں · NMC رجسٹریشن نمبر 106992",
    overviewHeading: "زچہ و بچہ اور خواتین کی صحت کی دیکھ بھال",
    overview: [
      "دھریتی کلینک میں باوقار اور رازدارانہ ماحول میں خواتین کے طبی مشورے، اینٹی نیٹل (ANC)، پوسٹ نیٹل (PNC)، الٹراساؤنڈ اور نارمل ڈلیوری کی سہولت دستیاب ہے۔",
      "جہاں زیادہ خطرے والے حمل یا سرجیکل سہولت کی ضرورت ہو، وہاں ہماری ٹیم بروقت ہائر سینٹر ریفرل میں ہم آہنگی کرتی ہے۔",
    ],
    includesHeading: "دستیاب خدمات",
    includes: [
      "خواتین کی تولیدی صحت سے متعلق مشاورت",
      "حمل کے دوران باقاعدہ چیک اپ (ANC)",
      "زچگی کے بعد کی دیکھ بھال (PNC) اور نومولود رہنمائی",
      "کلینک میں نارمل ڈلیوری کی سہولت",
      "ڈاکٹر پرگیہ راجیش کے ذریعے الٹراساؤنڈ اسکین",
      "زیادہ خطرے یا سرجری کی صورت میں ہائر سینٹر ریفرل ہم آہنگی",
    ],
    bringHeading: "وزٹ پر ساتھ کیا لائیں",
    bring: [
      "آدھار کارڈ، منسلک موبائل نمبر اور ABHA ID (اگر ہو)",
      "تمام اینٹی نیٹل ریکارڈ، الٹراساؤنڈ اور لیب رپورٹس",
      "پرانے نسخے اور جاری دواؤں کے پتے",
      "سہولت اور تعاون کے لیے خاندان کا ایک فرد",
    ],
    faqHeading: "حمل اور نارمل ڈلیوری سے متعلق سوالات",
    faqs: [
      {
        q: "کیا دھریتی کلینک میں نارمل ڈلیوری ہوتی ہے؟",
        a: "جی ہاں۔ مناسب طبی جائزے کے بعد دھریتی کلینک میں نارمل ڈلیوری کرائی جاتی ہے۔ اگر زیادہ خطرہ یا سرجیکل/ٹرشری نگہداشت درکار ہو تو ہم بروقت ہائر سینٹر ریفرل میں تعاون کرتے ہیں۔",
      },
      {
        q: "حمل کے معائنے (ANC) کتنی جلدی شروع کرنے چاہئیں؟",
        a: "جیسے ہی حمل کی تصدیق ہو، بہتر ہے پہلے تین مہینوں میں۔ ابتدائی معائنے BP، خون کی کمی، شوگر، پیشاب اور بچے کی صحت کی نگرانی میں مدد دیتے ہیں۔",
      },
      {
        q: "حمل میں فوری ایمرجنسی کب حاصل کریں؟",
        a: "شدید خون بہنے، دھندلی بینائی کے ساتھ تیز سر درد، دوروں، بچے کی حرکت کم ہونے، پانی بہنے یا شدید پیٹ درد کی صورت میں فوراً 112 پر کال کریں یا قریبی اسپتال جائیں۔",
      },
      {
        q: "کیا دوائیں کلینک ہی سے مل سکتی ہیں؟",
        a: "جی ہاں۔ ہماری ان ہاؤس فارمیسی صرف کلینک اور او پی ڈی مریضوں کو نسخے پر دوائیں دیتی ہے۔ کوئی آن لائن فارمیسی فروخت نہیں ہے۔",
      },
    ],
    cardLabel: "امراضِ نسواں اور نارمل ڈلیوری",
    cardDesc: "خواتین کی صحت، ANC/PNC اور نارمل ڈلیوری سہولت۔",
  },
  "general-physician-ecg-ara": {
    slug: "general-physician-ecg-ara",
    heroTitle: "آرا میں جنرل فزیشن، ECG اور ڈے کیئر سہولت",
    heroSubtitle:
      "دھریتی کلینک، مولا باغ، آرا میں ڈاکٹر گنیش پانڈے (MBBS) کے ساتھ فیملی میڈیسن، BP/شوگر نگہداشت، ECG، ڈے کیئر اور ABHA او پی ڈی۔",
    doctorName: "ڈاکٹر گنیش پانڈے، MBBS",
    doctorRole: "کنسلٹنٹ فزیشن · NMC رجسٹریشن نمبر 106994",
    overviewHeading: "جامع بنیادی اور ڈے کیئر معاونت",
    overview: [
      "ڈاکٹر گنیش پانڈے بڑوں، خاندانوں اور بزرگوں کے لیے بخار، کھانسی، ذیابیطس، ہائی بلڈ پریشر، گردے کی اسکریننگ اور دل سے متعلق جائزے سمیت جنرل میڈیسن خدمات فراہم کرتے ہیں۔",
      "ہماری ڈے کیئر سہولت میں مریضوں کو دن بھر نگرانی میں رکھا جاتا ہے۔ تسلی بخش حالت پر ڈسچارج کیا جاتا ہے یا ضرورت پر ہائر سینٹر ریفر کیا جاتا ہے۔",
    ],
    includesHeading: "اہم خدمات",
    includes: [
      "عام اور طویل مدتی امراض کے لیے جنرل میڈیسن مشورہ",
      "BP، ذیابیطس (شوگر) اور حفاظتی صحت کی نگرانی",
      "کلینک میں ECG (دل کی جانچ)",
      "ڈے کیئر نگرانی (تسلی بخش حالت میں ڈسچارج یا ہائر سینٹر ریفر)",
      "سرکاری TB پروگرام (DBT معاونت سمیت)",
      "ABHA سے منسلک او پی ڈی اور صرف کلینک/او پی ڈی مریضوں کے لیے ان ہاؤس فارمیسی",
    ],
    bringHeading: "ساتھ کیا لائیں",
    bring: [
      "آدھار کارڈ، منسلک موبائل نمبر اور ABHA ID (اگر ہو)",
      "شوگر یا BP ڈائری، پرانے نسخے، ECG اور ڈسچارج سمری",
      "جاری دواؤں کے پتے",
      "اہم علامات اور ان کے آغاز کی تفصیل",
    ],
    faqHeading: "جنرل میڈیسن، ECG اور ڈے کیئر کے سوالات",
    faqs: [
      {
        q: "ڈے کیئر سہولت کیسے کام کرتی ہے؟",
        a: "مریض کو دن بھر نگرانی میں رکھا جاتا ہے۔ حالت تسلی بخش ہونے پر ڈسچارج کر دیا جاتا ہے اور اعلیٰ علاج درکار ہونے پر ہائر سینٹر ریفر کیا جاتا ہے۔",
      },
      {
        q: "کیا کلینک میں ECG کی سہولت ہے؟",
        a: "جی ہاں۔ کلینک میں ECG ہوتی ہے۔ تاہم سینے میں شدید درد، سانس پھولنے یا فالج کی علامات میں فوراً 112 پر کال کریں یا قریبی ایمرجنسی اسپتال جائیں۔",
      },
      {
        q: "کیا کلینک میں سرکاری TB پروگرام چلتا ہے؟",
        a: "جی ہاں۔ کلینک سرکاری TB پروگرام میں شامل ہے جس میں اہل مریضوں کے لیے DBT معاونت بھی شامل ہے۔ تفصیلات کے لیے ریسپشن پر پوچھیں۔",
      },
      {
        q: "کیا کلینک آن لائن دوائیں فروخت کرتا ہے؟",
        a: "نہیں۔ ہماری ان ہاؤس فارمیسی صرف کلینک اور او پی ڈی مریضوں کو نسخے پر دوائیں فراہم کرتی ہے۔ کوئی آن لائن فارمیسی لین دین نہیں ہے۔",
      },
    ],
    cardLabel: "جنرل فزیشن، ECG اور ڈے کیئر",
    cardDesc: "فیملی میڈیسن، BP/شوگر، ECG، TB پروگرام اور ڈے کیئر۔",
  },
  "pathology-lab-tests-ara": {
    slug: "pathology-lab-tests-ara",
    heroTitle: "مولا باغ، آرا میں پیتھالوجی اور لیب ٹیسٹ",
    heroSubtitle:
      "ڈاکٹر مشورے اور رپورٹ جائزے کے ساتھ خون، پیشاب اور تشخیصی لیب ٹیسٹ۔",
    overviewHeading: "ڈاکٹر کے جائزے کے ساتھ تشخیصی ٹیسٹ",
    overview: [
      "درست لیب رپورٹس ڈاکٹر کو وائرل اور بیکٹیریل انفیکشن کا فرق سمجھنے، شوگر، BP، خون کی کمی، تھائیرائیڈ، جگر اور گردے کے مسائل کی تشخیص اور علاج کی نگرانی میں مدد دیتی ہیں۔",
      "رپورٹس تیار ہونے کے بعد آپ براہِ راست ہمارے ڈاکٹروں سے جائزہ کروا سکتے ہیں۔",
    ],
    includesHeading: "دستیاب ٹیسٹ معاونت",
    includes: [
      "او پی ڈی میں تجویز کردہ خون اور پیشاب کے معمول کے ٹیسٹ",
      "بلڈ شوگر، HbA1c، لپڈ پروفائل، جگر اور گردے کے پینلز",
      "حمل کے دوران اینٹی نیٹل اسکریننگ پینلز",
      "بزرگ یا معذور مریضوں کے لیے علاقے کے مطابق گھر سے نمونہ",
      "کنسلٹنٹ ڈاکٹر کے ساتھ رپورٹ کا جائزہ",
    ],
    bringHeading: "نمونہ دینے سے پہلے",
    bring: [
      "ڈاکٹر کی ٹیسٹ پرچی یا موازنے کے لیے پرانی رپورٹس",
      "تصدیق کریں کہ 8–12 گھنٹے خالی پیٹ رہنا ضروری ہے یا نہیں",
      "رجسٹریشن کے لیے آدھار کارڈ اور منسلک موبائل نمبر",
      "ہوم سیمپل کلیکشن کے لیے پہلے +91 99015 15300 پر کال کریں",
    ],
    faqHeading: "پیتھالوجی اور لیب ٹیسٹ کے سوالات",
    faqs: [
      {
        q: "کیا خون کے ٹیسٹ سے پہلے خالی پیٹ رہنا ضروری ہے؟",
        a: "فاسٹنگ شوگر اور لپڈ پروفائل جیسے ٹیسٹ کے لیے عموماً 8 سے 12 گھنٹے خالی پیٹ رہنا ہوتا ہے۔ سادہ پانی کی اجازت ہو سکتی ہے۔ نمونہ دینے سے پہلے ہدایات کی تصدیق کریں۔",
      },
      {
        q: "کیا آرا میں گھر سے نمونہ لینے کی سہولت ہے؟",
        a: "جی ہاں، بزرگ یا بستر پر رہنے والے مریضوں کے لیے علاقے کے مطابق انتظام ہو سکتا ہے۔ تصدیق کے لیے +91 99015 15300 پر کال کریں۔",
      },
      {
        q: "کیا رپورٹ آنے پر ڈاکٹر کو دکھا سکتے ہیں؟",
        a: "جی ہاں۔ او پی ڈی اوقات (پیر–جمعہ صبح 8–دوپہر 2 اور شام 4–6؛ ہفتہ–اتوار صبح 8–دوپہر 12) میں ڈاکٹر گنیش پانڈے یا ڈاکٹر پرگیہ راجیش سے جائزہ کروایا جا سکتا ہے۔",
      },
      {
        q: "بلڈ یا یورین ٹیسٹ کیسے بک کریں؟",
        a: "+91 99015 15300 یا +91 92797 97955 پر کال کریں، یا +91 99015 15300 پر WhatsApp پیغام بھیجیں۔",
      },
    ],
    cardLabel: "پیتھالوجی اور لیب ٹیسٹ",
    cardDesc: "خون و پیشاب ٹیسٹ، رپورٹ جائزہ اور ہوم کلیکشن۔",
  },
};

export const servicePagesByLang: Record<Lang, Record<ServiceSlug, ServicePageLocale>> = {
  en,
  hi,
  ur,
};

export const ALL_SERVICE_SLUGS: ServiceSlug[] = [
  "ultrasound-ara",
  "gynecologist-normal-delivery-ara",
  "general-physician-ecg-ara",
  "pathology-lab-tests-ara",
];
