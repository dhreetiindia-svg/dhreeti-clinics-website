import type { Lang } from "./i18n";

export type GuideId = "seasonal-fever" | "anc-timeline" | "sugar-bp-fasting" | "tb-dbt";

export type HealthGuideItem = {
  id: GuideId;
  title: string;
  summary: string;
  pointsHeading: string;
  points: string[];
  warningHeading: string;
  warning: string;
};

export type HealthGuidesLocale = {
  heroTitle: string;
  heroSubtitle: string;
  guides: HealthGuideItem[];
  faqHeading: string;
  faqs: { q: string; a: string }[];
  reviewedBy: string;
  disclaimerNote: string;
  disclaimerLink: string;
  conditionsBack: string;
};

const en: HealthGuidesLocale = {
  heroTitle: "Seasonal & Preventive Health Guides",
  heroSubtitle:
    "Clear, NMC-compliant patient awareness guides for families in Arrah & Bhojpur — reviewed by our MBBS doctors.",
  guides: [
    {
      id: "seasonal-fever",
      title: "1. Seasonal Fever, Dengue & Malaria Prevention (Arrah / Bhojpur)",
      summary:
        "During monsoon and post-monsoon months in Bhojpur, mosquito-borne fevers such as dengue and malaria rise alongside routine viral fevers. Simple household habits reduce risk.",
      pointsHeading: "Practical precautions",
      points: [
        "Empty and scrub stagnant water containers (coolers, flowerpots, rooftop tanks, tyres) every week.",
        "Use mosquito nets at night and wear full-sleeve, light-coloured clothing outdoors.",
        "Drink plenty of clean fluids (water, ORS, coconut water) if fever develops; avoid self-starting antibiotics, steroids, or aspirin.",
        "If fever lasts more than 2–3 days, consult a doctor for clinical evaluation and blood tests.",
      ],
      warningHeading: "Seek emergency care (call 112)",
      warning:
        "Bleeding from gums or nose, black stools, severe abdominal pain, repeated vomiting, confusion, fainting, breathlessness, or no urine for 8 hours.",
    },
    {
      id: "anc-timeline",
      title: "2. Pregnancy Check-Up & Test Timeline (ANC Trimesters)",
      summary:
        "Timely antenatal visits help monitor both mother and baby and identify risks such as anaemia, high BP, or high blood sugar early.",
      pointsHeading: "General visit rhythm (follow your doctor's schedule)",
      points: [
        "First trimester (months 1–3): Early registration, BP, weight, blood group, haemoglobin, urine test, sugar screening, and ultrasound when advised.",
        "Second trimester (months 4–6): Regular BP/weight checks, recommended anomaly/growth scan, iron, folic acid, calcium, and vaccines as advised by your doctor.",
        "Third trimester (months 7–9): Closer monitoring, delivery planning (normal delivery at the clinic or timely referral coordination if high-risk), and learning danger signs.",
      ],
      warningHeading: "Seek emergency care (call 112)",
      warning:
        "Heavy vaginal bleeding, severe headache with blurred vision or swelling, fits, reduced baby movement, leaking of water before labour, or severe abdominal pain.",
    },
    {
      id: "sugar-bp-fasting",
      title: "3. Diabetes & Blood Pressure: Routine Monitoring & Fasting Precautions",
      summary:
        "Most people with diabetes or high blood pressure feel well when readings are controlled. Stopping medicines suddenly or skipping checks increases long-term risks.",
      pointsHeading: "Safe day-to-day habits",
      points: [
        "Keep a simple diary of blood sugar and BP readings with dates and bring it to every OPD visit.",
        "Never stop BP or diabetes tablets on your own just because readings look normal.",
        "Before fasting during festivals or Ramzan, consult your doctor to adjust medicine timing safely.",
        "Get yearly eye, kidney (creatinine/eGFR, urine albumin), and lipid checks as advised.",
      ],
      warningHeading: "Seek emergency care (call 112)",
      warning:
        "Chest pain or pressure, sudden weakness/numbness on one side, difficulty speaking, severe breathlessness, very low sugar with confusion/fainting, or BP above 180/120 mmHg with symptoms.",
    },
    {
      id: "tb-dbt",
      title: "4. Government TB Programme & DBT Support at Dhreeti Clinic",
      summary:
        "Tuberculosis (TB) is curable when diagnosed early and treated completely. Dhreeti Clinic participates in the government TB programme, including direct benefit transfer (DBT) support for eligible patients.",
      pointsHeading: "What patients should know",
      points: [
        "Any cough lasting 2 weeks or more should be evaluated with a sputum test and chest X-ray as advised.",
        "Take every dose of TB medicine on time for the full prescribed duration (usually at least 6 months).",
        "Household members — especially young children and older adults — should be screened if someone at home has TB.",
        "Ask at the clinic reception about Ni-kshay / government DBT nutrition support documentation.",
      ],
      warningHeading: "Seek emergency care (call 112)",
      warning:
        "Coughing up blood, severe breathlessness, chest pain, yellow eyes with repeated vomiting during treatment, severe weakness, or stiff neck with high fever.",
    },
  ],
  faqHeading: "Quick Answers",
  faqs: [
    {
      q: "Can I get tested for seasonal fever at Dhreeti Clinic, Arrah?",
      a: "Yes. Dr. Ganesh Pandey (MBBS, NMC 106994) evaluates fever patients during OPD hours (Mon–Fri 8 AM–2 PM & 4–6 PM; Sat–Sun 8 AM–12 noon) and advises appropriate pathology tests when clinically needed.",
    },
    {
      q: "Are medicines available online from Dhreeti Clinic?",
      a: "No. Our in-house pharmacy strictly dispenses prescription medicines for clinic and OPD patients only. We do not offer online pharmacy sales or transactions.",
    },
  ],
  reviewedBy:
    "Medically reviewed by Dr. Ganesh Pandey, MBBS (NMC Reg. No. 106994) & Dr. Pragya Rajesh, MBBS (NMC Reg. No. 106992) · Last updated: December 2026",
  disclaimerNote:
    "These guides are for general education only and do not replace an in-person consultation with a qualified doctor.",
  disclaimerLink: "Medical Disclaimer",
  conditionsBack: "← Back to Disease & Conditions Directory",
};

const hi: HealthGuidesLocale = {
  heroTitle: "मौसमी एवं निवारक स्वास्थ्य जागरूकता गाइड",
  heroSubtitle:
    "आरा और भोजपुर के परिवारों के लिए स्पष्ट, NMC-अनुरूप स्वास्थ्य जानकारी — हमारे MBBS डॉक्टरों द्वारा समीक्षित।",
  guides: [
    {
      id: "seasonal-fever",
      title: "1. मौसमी बुखार, डेंगू और मलेरिया से बचाव (आरा / भोजपुर)",
      summary:
        "बरसात और उसके बाद भोजपुर क्षेत्र में वायरल बुखार के साथ डेंगू और मलेरिया के मामले बढ़ जाते हैं। छोटी-सी सावधानियाँ बड़ा बचाव करती हैं।",
      pointsHeading: "व्यावहारिक बचाव के उपाय",
      points: [
        "हर हफ़्ते कूलर, गमले, छत की टंकी और रुके पानी के बर्तन खाली करके साफ़ करें।",
        "रात में मच्छरदानी का उपयोग करें और बाहर निकलते समय पूरी बाँह के हल्के कपड़े पहनें।",
        "बुखार होने पर साफ़ तरल पदार्थ (पानी, ORS, नारियल पानी) खूब लें; बिना सलाह एंटीबायोटिक, स्टेरॉइड या बच्चों को एस्पिरिन न दें।",
        "बुखार 2–3 दिन से ज़्यादा रहे तो डॉक्टर से जाँच और ज़रूरी खून टेस्ट कराएँ।",
      ],
      warningHeading: "तुरंत आपातकालीन देखभाल (112 पर कॉल करें)",
      warning:
        "मसूड़ों या नाक से खून आना, काला मल, पेट में तेज़ दर्द, बार-बार उल्टी, भ्रम, बेहोशी, साँस फूलना, या 8 घंटे से पेशाब न होना।",
    },
    {
      id: "anc-timeline",
      title: "2. गर्भावस्था चेक-अप और जाँच टाइमलाइन (ANC तिमाही अनुसार)",
      summary:
        "समय पर प्रसव-पूर्व जाँच माँ और शिशु दोनों की सुरक्षा करती है और एनीमिया, हाई BP या शुगर जैसे जोखिम जल्दी पकड़ने में मदद करती है।",
      pointsHeading: "सामान्य विज़िट क्रम (डॉक्टर की सलाह के अनुसार)",
      points: [
        "पहली तिमाही (1–3 महीने): जल्दी पंजीकरण, BP, वज़न, ब्लड ग्रुप, हीमोग्लोबिन, पेशाब जाँच, शुगर स्क्रीनिंग और सलाह अनुसार अल्ट्रासाउंड।",
        "दूसरी तिमाही (4–6 महीने): नियमित BP/वज़न जाँच, आवश्यक अल्ट्रासाउंड, आयरन, फ़ोलिक एसिड, कैल्शियम और डॉक्टर द्वारा बताए टीके।",
        "तीसरी तिमाही (7–9 महीने): नज़दीकी निगरानी, प्रसव की योजना (क्लीनिक में नॉर्मल डिलीवरी या जोखिम होने पर हायर सेंटर रेफ़रल समन्वय) और खतरे के संकेतों की पहचान।",
      ],
      warningHeading: "तुरंत आपातकालीन देखभाल (112 पर कॉल करें)",
      warning:
        "योनि से भारी रक्तस्राव, धुँधला दिखने के साथ तेज़ सिरदर्द या सूजन, दौरे, बच्चे की हलचल कम होना, पानी टूटना, या पेट में तेज़ दर्द।",
    },
    {
      id: "sugar-bp-fasting",
      title: "3. डायबिटीज और ब्लड प्रेशर: नियमित निगरानी व उपवास/त्योहार सावधानी",
      summary:
        "दवाइयों से शुगर और BP नियंत्रित होने पर अधिकतर लोग ठीक महसूस करते हैं। अपनी मर्ज़ी से दवा बंद करना लंबी अवधि में गंभीर जोखिम बढ़ाता है।",
      pointsHeading: "सुरक्षित दैनिक आदतें",
      points: [
        "तारीख के साथ अपनी शुगर और BP रीडिंग की छोटी डायरी रखें और हर विज़िट पर साथ लाएँ।",
        "रीडिंग सामान्य आने पर भी अपनी मर्ज़ी से BP या शुगर की दवा बंद न करें।",
        "त्योहार या रमज़ान के उपवास से पहले दवाइयों के सही समय के लिए डॉक्टर से सलाह लें।",
        "साल में कम से कम एक बार आँखों, किडनी (क्रिएटिनिन/eGFR, यूरिन एल्ब्यूमिन) और लिपिड की जाँच कराएँ।",
      ],
      warningHeading: "तुरंत आपातकालीन देखभाल (112 पर कॉल करें)",
      warning:
        "सीने में दर्द या दबाव, शरीर के एक तरफ़ अचानक कमज़ोरी या सुन्नपन, बोलने में कठिनाई, गंभीर साँस फूलना, कम शुगर से भ्रम/बेहोशी, या लक्षणों के साथ BP 180/120 mmHg से ऊपर होना।",
    },
    {
      id: "tb-dbt",
      title: "4. धृति क्लीनिक में सरकारी TB कार्यक्रम और DBT सहायता",
      summary:
        "समय पर जाँच और पूरा नियमित इलाज लेने पर टीबी पूरी तरह ठीक हो जाती है। धृति क्लीनिक सरकारी टीबी कार्यक्रम (DBT सहायता सहित) में भाग लेता है।",
      pointsHeading: "मरीज़ों के लिए ज़रूरी जानकारी",
      points: [
        "2 हफ़्ते या अधिक समय की किसी भी खांसी में सलाह अनुसार बलगम जाँच और छाती का एक्स-रे कराएँ।",
        "डॉक्टर द्वारा तय पूरा कोर्स (आमतौर पर कम से कम 6 महीने) हर दिन समय पर लें।",
        "घर में किसी को TB हो तो परिवार के सदस्यों — विशेषकर बच्चों और बुज़ुर्गों — की जाँच कराएँ।",
        "सरकारी Ni-kshay / DBT पोषण सहायता के दस्तावेज़ों के लिए रिसेप्शन पर जानकारी लें।",
      ],
      warningHeading: "तुरंत आपातकालीन देखभाल (112 पर कॉल करें)",
      warning:
        "खांसी में खून आना, गंभीर साँस फूलना, सीने में दर्द, इलाज के दौरान आँखें पीली होना व तेज़ उल्टी, गंभीर कमज़ोरी, या गर्दन की अकड़न के साथ तेज़ बुखार।",
    },
  ],
  faqHeading: "संक्षिप्त प्रश्न-उत्तर",
  faqs: [
    {
      q: "क्या धृति क्लीनिक, आरा में मौसमी बुखार की जाँच होती है?",
      a: "हाँ। डॉ. गणेश पांडेय (MBBS, NMC 106994) OPD समय (सोम–शुक्र 8–2 व 4–6; शनि–रवि 8–12) में बुखार के मरीज़ों का मूल्यांकन करते हैं और ज़रूरत होने पर पैथोलॉजी जाँच बताते हैं।",
    },
    {
      q: "क्या धृति क्लीनिक से ऑनलाइन दवाइयाँ मिलती हैं?",
      a: "नहीं। हमारी इन-हाउस फ़ार्मेसी केवल क्लीनिक और OPD मरीज़ों को पंजीकृत डॉक्टर की पर्ची पर दवाइयाँ देती है। कोई ऑनलाइन फ़ार्मेसी बिक्री या लेनदेन नहीं है।",
    },
  ],
  reviewedBy:
    "चिकित्सीय समीक्षा: डॉ. गणेश पांडेय, MBBS (NMC पंजीकरण संख्या 106994) एवं डॉ. प्रज्ञा राजेश, MBBS (NMC पंजीकरण संख्या 106992) · अंतिम अपडेट: दिसंबर 2026",
  disclaimerNote:
    "ये लेख केवल सामान्य जागरूकता के लिए हैं और योग्य डॉक्टर से प्रत्यक्ष परामर्श का विकल्प नहीं हैं।",
  disclaimerLink: "चिकित्सीय अस्वीकरण",
  conditionsBack: "← रोग और स्वास्थ्य स्थितियाँ निर्देशिका पर वापस जाएँ",
};

const ur: HealthGuidesLocale = {
  heroTitle: "موسمی اور حفاظتی صحت کے آگاہی گائیڈ",
  heroSubtitle:
    "آرا اور بھوجپور کے خاندانوں کے لیے واضح، NMC اصولوں کے مطابق طبی معلومات — ہمارے MBBS ڈاکٹروں کے زیرِ نظرثانی۔",
  guides: [
    {
      id: "seasonal-fever",
      title: "1. موسمی بخار، ڈینگی اور ملیریا سے بچاؤ (آرا / بھوجپور)",
      summary:
        "برسات اور اس کے بعد بھوجپور میں وائرل بخار کے ساتھ ڈینگی اور ملیریا کے معاملات بڑھ جاتے ہیں۔ سادہ گھریلو احتیاطیں بڑا تحفظ دیتی ہیں۔",
      pointsHeading: "عملی احتیاطی تدابیر",
      points: [
        "ہر ہفتے کولر، گملے، ٹینکی اور ٹھہرے پانی کے برتن خالی کر کے صاف کریں۔",
        "رات کو مچھر دانی استعمال کریں اور باہر جاتے وقت پوری آستین کے ہلکے کپڑے پہنیں۔",
        "بخار میں صاف مشروبات (پانی، ORS، ناریل پانی) خوب لیں؛ بغیر مشورہ اینٹی بایوٹک، اسٹیرائڈ یا بچوں کو اسپرین نہ دیں۔",
        "بخار 2–3 دن سے زیادہ رہے تو معائنہ اور خون کے ٹیسٹ کے لیے ڈاکٹر سے رجوع کریں۔",
      ],
      warningHeading: "فوری ایمرجنسی نگہداشت (112 پر کال کریں)",
      warning:
        "مسوڑھوں یا ناک سے خون آنا، کالا پاخانہ، پیٹ میں شدید درد، بار بار قے، الجھن، بے ہوشی، سانس پھولنا، یا 8 گھنٹے سے پیشاب نہ آنا۔",
    },
    {
      id: "anc-timeline",
      title: "2. حمل کے معائنے اور ٹیسٹ کی ٹائم لائن (ANC سہ ماہی)",
      summary:
        "بروقت اینٹی نیٹل وزٹس ماں اور بچے کی حفاظت کرتی ہیں اور خون کی کمی، ہائی BP یا شوگر جیسے خطرات جلد پکڑتی ہیں۔",
      pointsHeading: "عام وزٹ ترتیب (اپنے ڈاکٹر کے شیڈول پر عمل کریں)",
      points: [
        "پہلی سہ ماہی (1–3 ماہ): جلد رجسٹریشن، BP، وزن، بلڈ گروپ، ہیموگلوبن، پیشاب، شوگر اسکریننگ اور ضرورت پر الٹراساؤنڈ۔",
        "دوسری سہ ماہی (4–6 ماہ): باقاعدہ BP/وزن، مطلوبہ الٹراساؤنڈ، آئرن، فولک ایسڈ، کیلشیم اور ڈاکٹر کی تجویز کردہ ویکسینز۔",
        "تیسری سہ ماہی (7–9 ماہ): قریبی نگرانی، زچگی کا منصوبہ (کلینک میں نارمل ڈلیوری یا خطرے پر ہائر سینٹر ریفرل) اور خطرے کی علامات کی پہچان۔",
      ],
      warningHeading: "فوری ایمرجنسی نگہداشت (112 پر کال کریں)",
      warning:
        "شدید خون بہنا، دھندلی بینائی کے ساتھ شدید سر درد یا سوجن، دورے، بچے کی حرکت کم ہونا، پانی بہنا، یا پیٹ میں شدید درد۔",
    },
    {
      id: "sugar-bp-fasting",
      title: "3. ذیابیطس اور بلڈ پریشر: نگرانی اور روزے/تہوار میں احتیاط",
      summary:
        "دواؤں سے شوگر اور BP قابو میں رہنے پر اکثر افراد اچھا محسوس کرتے ہیں۔ خود سے دوائیں بند کرنا پیچیدگیوں کا خطرہ بڑھاتا ہے۔",
      pointsHeading: "محفوظ روزمرہ عادات",
      points: [
        "تاریخ کے ساتھ شوگر اور BP ریڈنگز کی ڈائری رکھیں اور ہر او پی ڈی وزٹ میں ساتھ لائیں۔",
        "ریڈنگ نارمل دیکھ کر خود سے BP یا شوگر کی دوائیں بند نہ کریں۔",
        "تہوار یا رمضان کے روزوں سے پہلے دواؤں کے اوقات کے لیے ڈاکٹر سے مشورہ کریں۔",
        "سال میں کم از کم ایک بار آنکھوں، گردے (کریٹینن/eGFR، یورین البومن) اور لپڈ کے ٹیسٹ کروائیں۔",
      ],
      warningHeading: "فوری ایمرجنسی نگہداشت (112 پر کال کریں)",
      warning:
        "سینے میں درد یا دباؤ، جسم کے ایک حصے میں اچانک کمزوری، بولنے میں مشکل، شدید سانس پھولنا، کم شوگر سے الجھن/بے ہوشی، یا علامات کے ساتھ BP 180/120 mmHg سے زیادہ۔",
    },
    {
      id: "tb-dbt",
      title: "4. دھریتی کلینک میں سرکاری TB پروگرام اور DBT معاونت",
      summary:
        "جلد تشخیص اور مکمل علاج سے ٹی بی قابلِ علاج ہے۔ دھریتی کلینک سرکاری TB پروگرام (بشمول DBT معاونت) میں شریک ہے۔",
      pointsHeading: "مریضوں کے لیے اہم باتیں",
      points: [
        "2 ہفتے یا زیادہ کی کھانسی میں مشورے کے مطابق بلغم ٹیسٹ اور سینے کا ایکسرے کروائیں۔",
        "ڈاکٹر کا مقرر کردہ پورا کورس (عموماً کم از کم 6 ماہ) وقت پر مکمل کریں۔",
        "گھر میں TB ہونے پر تمام افراد — خاص کر بچوں اور بزرگوں — کی جانچ کروائیں۔",
        "سرکاری Ni-kshay / DBT غذائی معاونت کی دستاویزات کے لیے ریسپشن پر دریافت کریں۔",
      ],
      warningHeading: "فوری ایمرجنسی نگہداشت (112 پر کال کریں)",
      warning:
        "کھانسی میں خون، شدید سانس پھولنا، سینے میں درد، علاج کے دوران آنکھیں پیلی ہونا اور قے، شدید کمزوری، یا گردن اکڑاؤ کے ساتھ تیز بخار۔",
    },
  ],
  faqHeading: "مختصر جوابات",
  faqs: [
    {
      q: "کیا دھریتی کلینک، آرا میں موسمی بخار کا معائنہ ہوتا ہے؟",
      a: "جی ہاں۔ ڈاکٹر گنیش پانڈے (MBBS, NMC 106994) او پی ڈی اوقات (پیر–جمعہ 8–2 اور 4–6؛ ہفتہ–اتوار 8–12) میں معائنہ کر کے ضرورت پر پیتھالوجی ٹیسٹ تجویز کرتے ہیں۔",
    },
    {
      q: "کیا کلینک سے آن لائن دوائیں دستیاب ہیں؟",
      a: "نہیں۔ ہماری ان ہاؤس فارمیسی صرف کلینک اور او پی ڈی مریضوں کو نسخے پر دوائیں دیتی ہے۔ کوئی آن لائن فارمیسی فروخت نہیں ہے۔",
    },
  ],
  reviewedBy:
    "طبی نظرثانی: ڈاکٹر گنیش پانڈے، MBBS (NMC رجسٹریشن نمبر 106994) اور ڈاکٹر پرگیہ راجیش، MBBS (NMC رجسٹریشن نمبر 106992) · آخری اپ ڈیٹ: دسمبر 2026",
  disclaimerNote:
    "یہ گائیڈ صرف عام آگاہی کے لیے ہیں اور مستند ڈاکٹر کے معائنے کا متبادل نہیں ہیں۔",
  disclaimerLink: "طبی انتباہ",
  conditionsBack: "امراض اور صحت کے حالات کی فہرست پر واپس جائیں →",
};

export const healthGuidesByLang: Record<Lang, HealthGuidesLocale> = { en, hi, ur };
