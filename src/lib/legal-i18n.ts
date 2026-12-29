import type { Lang } from "./i18n";

export const legalLabels: Record<
  Lang,
  { privacyLink: string; disclaimerLink: string; lastUpdatedLabel: string; lastUpdatedDate: string }
> = {
  en: {
    privacyLink: "Privacy Policy",
    disclaimerLink: "Medical Disclaimer",
    lastUpdatedLabel: "Last updated",
    lastUpdatedDate: "29 December 2026",
  },
  hi: {
    privacyLink: "गोपनीयता नीति",
    disclaimerLink: "चिकित्सीय अस्वीकरण",
    lastUpdatedLabel: "अंतिम अपडेट",
    lastUpdatedDate: "29 दिसंबर 2026",
  },
  ur: {
    privacyLink: "رازداری کی پالیسی",
    disclaimerLink: "طبی انتباہ",
    lastUpdatedLabel: "آخری اپ ڈیٹ",
    lastUpdatedDate: "29 دسمبر 2026",
  },
};

type Section = { heading: string; paragraphs: string[]; bullets?: string[] };
type LegalDoc = { title: string; subtitle: string; sections: Section[]; contactNote: string };

const privacyEn: LegalDoc = {
  title: "Privacy Policy",
  subtitle: "How Dhreeti Clinic handles your information when you visit this website.",
  sections: [
    {
      heading: "1. No personal data stored on this website",
      paragraphs: [
        "This website does not collect, store, or process patient records or form submissions on its own servers. When you use the appointment request (/book), patient feedback (/patient-feedback), or careers interest (/careers) forms, the details you enter open directly inside WhatsApp on your device so you choose whether to send them to the clinic.",
        "Please do not share sensitive medical reports, test images, or emergency health details through public forms or unsecured channels.",
      ],
    },
    {
      heading: "2. Analytics and website measurement",
      paragraphs: [
        "We use Google Analytics 4 (GA4) to understand general website usage (such as pages visited and device type) so we can keep the website clear and useful. On the appointment request page (/book), a basic conversion event may be recorded for Google Ads measurement when you click to send a WhatsApp request.",
        "Language preference (English, Hindi, or Urdu) and seasonal banner preferences are saved only in your browser's local storage and are never sent to us.",
      ],
    },
    {
      heading: "3. Third-party services and external links",
      paragraphs: [
        "Our pages link to external services including Google Maps, WhatsApp, Instagram, Facebook, and YouTube. When you open those services, their respective privacy policies apply.",
      ],
    },
    {
      heading: "4. In-house pharmacy and payments",
      paragraphs: [
        "Dhreeti Clinic operates an in-house pharmacy strictly for clinic and OPD patients on a valid prescription from a registered doctor. This website does not conduct online pharmacy sales, medicine deliveries via e-commerce, or online payment transactions.",
      ],
    },
    {
      heading: "5. Medical confidentiality & contact",
      paragraphs: [
        "Patient health records created during an in-person consultation at Dhreeti Clinic are handled in accordance with applicable Indian laws and National Medical Commission (NMC) professional confidentiality guidelines.",
      ],
      bullets: [
        "Entity: Dhreeti Healthcare and Research Private Limited (Dhreeti Clinic)",
        "Address: Near D.E.O. Office, Maulabag, Ara (Arrah), Bhojpur, Bihar — 802301",
        "Phone: +91 99015 15300 / +91 92797 97955",
        "Email: dhreeti.india@gmail.com",
      ],
    },
  ],
  contactNote:
    "If you have any question about this privacy policy, please email dhreeti.india@gmail.com or call +91 99015 15300.",
};

const privacyHi: LegalDoc = {
  title: "गोपनीयता नीति (Privacy Policy)",
  subtitle: "इस वेबसाइट पर आपकी जानकारी की सुरक्षा और उपयोग से जुड़ी स्पष्ट जानकारी।",
  sections: [
    {
      heading: "1. इस वेबसाइट पर कोई व्यक्तिगत डेटा संग्रहीत नहीं होता",
      paragraphs: [
        "यह वेबसाइट अपने सर्वर पर किसी भी मरीज़ का रिकॉर्ड या फ़ॉर्म डेटा सहेजती नहीं है। जब आप अपॉइंटमेंट (/book), मरीज़ फ़ीडबैक (/patient-feedback), या करियर (/careers) फ़ॉर्म भरते हैं, तो आपका विवरण सीधे आपके फ़ोन/कंप्यूटर के WhatsApp में खुलता है और भेजने का निर्णय आपका होता है।",
        "कृपया फ़ॉर्म में संवेदनशील मेडिकल रिपोर्ट या आपातकालीन जानकारी न लिखें।",
      ],
    },
    {
      heading: "2. एनालिटिक्स और वेबसाइट उपयोग डेटा",
      paragraphs: [
        "हम वेबसाइट को बेहतर बनाए रखने के लिए Google Analytics 4 (GA4) का उपयोग केवल सामान्य विज़िट जानकारी (जैसे कौन-से पेज देखे गए) समझने के लिए करते हैं। अपॉइंटमेंट पेज (/book) पर WhatsApp बटन दबाने पर Google Ads के लिए एक सामान्य कन्वर्ज़न इवेंट दर्ज हो सकता है।",
        "आपकी चुनी गई भाषा (English / हिंदी / اردو) केवल आपके ब्राउज़र में (localStorage) सेव होती है।",
      ],
    },
    {
      heading: "3. बाहरी लिंक और सेवाएँ",
      paragraphs: [
        "इस वेबसाइट पर Google Maps, WhatsApp, Instagram, Facebook और YouTube के लिंक हैं। इन सेवाओं को खोलने पर उनकी अपनी गोपनीयता नीति लागू होती है।",
      ],
    },
    {
      heading: "4. इन-हाउस फ़ार्मेसी और ऑनलाइन लेनदेन",
      paragraphs: [
        "धृति क्लीनिक की फ़ार्मेसी केवल क्लीनिक और OPD मरीज़ों के लिए पंजीकृत डॉक्टर की पर्ची पर दवाइयाँ उपलब्ध कराती है। यह वेबसाइट किसी भी ऑनलाइन फ़ार्मेसी बिक्री या ऑनलाइन भुगतान लेनदेन से नहीं जुड़ी है।",
      ],
    },
    {
      heading: "5. चिकित्सीय गोपनीयता एवं संपर्क",
      paragraphs: [
        "क्लीनिक में प्रत्यक्ष परामर्श के दौरान बने मरीज़ों के स्वास्थ्य रिकॉर्ड लागू भारतीय कानूनों और नेशनल मेडिकल कमीशन (NMC) की गोपनीयता गाइडलाइन के अनुसार सुरक्षित रखे जाते हैं।",
      ],
      bullets: [
        "संस्था: Dhreeti Healthcare and Research Private Limited (Dhreeti Clinic)",
        "पता: डी.ई.ओ. कार्यालय के पास, मौलाबाग, आरा, भोजपुर, बिहार — 802301",
        "फ़ोन: +91 99015 15300 / +91 92797 97955",
        "ईमेल: dhreeti.india@gmail.com",
      ],
    },
  ],
  contactNote:
    "इस गोपनीयता नीति से जुड़े किसी भी प्रश्न के लिए dhreeti.india@gmail.com पर ईमेल करें या +91 99015 15300 पर कॉल करें।",
};

const privacyUr: LegalDoc = {
  title: "رازداری کی پالیسی (Privacy Policy)",
  subtitle: "اس ویب سائٹ پر آپ کی معلومات کے تحفظ اور استعمال کے بارے میں واضح تفصیلات۔",
  sections: [
    {
      heading: "1. اس ویب سائٹ پر کوئی ذاتی ڈیٹا محفوظ نہیں ہوتا",
      paragraphs: [
        "یہ ویب سائٹ اپنے سرور پر مریضوں کا کوئی ریکارڈ یا فارم ڈیٹا محفوظ نہیں کرتی۔ جب آپ اپوائنٹمنٹ (/book)، مریض فیڈبیک (/patient-feedback)، یا کیریئر (/careers) فارم استعمال کرتے ہیں تو آپ کی تفصیلات براہِ راست آپ کے ڈیوائس پر WhatsApp میں کھلتی ہیں۔",
        "براہِ کرم فارم میں حساس طبی رپورٹس یا ہنگامی طبی تفصیلات نہ لکھیں۔",
      ],
    },
    {
      heading: "2. اینالیٹکس اور ویب سائٹ کی پیمائش",
      paragraphs: [
        "ویب سائٹ کو بہتر بنانے کے لیے ہم Google Analytics 4 (GA4) کے ذریعے صرف عمومی وزٹ معلومات دیکھتے ہیں۔ اپوائنٹمنٹ صفحے (/book) پر WhatsApp درخواست بھیجنے پر Google Ads کے لیے ایک عمومی کنورژن ایونٹ ریکارڈ ہو سکتا ہے۔",
        "زبان کا انتخاب (English / हिंदी / اردو) صرف آپ کے براؤزر میں (localStorage) محفوظ ہوتا ہے۔",
      ],
    },
    {
      heading: "3. بیرونی خدمات اور لنکس",
      paragraphs: [
        "ہماری ویب سائٹ پر Google Maps، WhatsApp، Instagram، Facebook اور YouTube کے لنکس موجود ہیں۔ انہیں کھولنے پر ان کی اپنی پرائیویسی پالیسی لاگو ہوتی ہے۔",
      ],
    },
    {
      heading: "4. ان ہاؤس فارمیسی اور ادائیگیاں",
      paragraphs: [
        "دھریتی کلینک کی فارمیسی صرف کلینک اور او پی ڈی مریضوں کے لیے رجسٹرڈ ڈاکٹر کے نسخے پر دوائیں فراہم کرتی ہے۔ یہ ویب سائٹ کسی بھی آن لائن فارمیسی فروخت یا آن لائن ادائیگی سے وابستہ نہیں ہے۔",
      ],
    },
    {
      heading: "5. طبی رازداری اور رابطہ",
      paragraphs: [
        "کلینک میں معائنے کے دوران بنائے گئے مریضوں کے طبی ریکارڈ متعلقہ بھارتی قوانین اور نیشنل میڈیکل کمیشن (NMC) کے اصولوں کے مطابق رازدار رکھے جاتے ہیں۔",
      ],
      bullets: [
        "ادارہ: Dhreeti Healthcare and Research Private Limited (Dhreeti Clinic)",
        "پتہ: ڈی.ای.او. آفس کے قریب، مولا باغ، آرا، بھوجپور، بہار — 802301",
        "فون: +91 99015 15300 / +91 92797 97955",
        "ای میل: dhreeti.india@gmail.com",
      ],
    },
  ],
  contactNote:
    "رازداری کی پالیسی سے متعلق کسی بھی سوال کے لیے dhreeti.india@gmail.com پر ای میل کریں یا +91 99015 15300 پر کال کریں۔",
};

const disclaimerEn: LegalDoc = {
  title: "Medical Disclaimer",
  subtitle: "Important notice regarding health information and clinical services at Dhreeti Clinic.",
  sections: [
    {
      heading: "1. General education only — not medical advice",
      paragraphs: [
        "All health articles, symptom lists, FAQs, and condition guides on this website (including /disease-and-conditions) are provided strictly for general patient awareness and education. They do not constitute a medical diagnosis, prescription, or personalised treatment plan, and do not replace an in-person consultation with a qualified doctor.",
        "Never start, stop, or change any prescribed medication based on information read on this website.",
      ],
    },
    {
      heading: "2. Medical emergencies",
      paragraphs: [
        "If you or someone with you is experiencing chest pain, severe breathlessness, heavy bleeding in pregnancy or after delivery, stroke symptoms, fits, fainting, or any life-threatening emergency, do not wait for an online reply or appointment. Call 112 immediately or go to the nearest hospital emergency department.",
      ],
    },
    {
      heading: "3. NMC guideline compliance & factual representation",
      paragraphs: [
        "Information on this website follows factual, ethical communication principles aligned with National Medical Commission (NMC) guidelines. Both consulting doctors — Dr. Ganesh Pandey (NMC Reg. No. 106994) and Dr. Pragya Rajesh (NMC Reg. No. 106992) — hold the MBBS degree. We make no guaranteed cure claims or exaggerated comparisons.",
      ],
    },
    {
      heading: "4. Scope of clinic services & referrals",
      paragraphs: [
        "Dhreeti Clinic provides general medicine, obstetrics and gynecology, normal delivery, ultrasonography, pathology, ECG, ABHA-linked OPD, and day-care observation (patients are discharged if their condition is satisfactory, or referred to a higher centre when specialised or surgical care is needed). Specific clinical decisions always depend on in-person medical evaluation.",
      ],
    },
    {
      heading: "5. In-house pharmacy notice",
      paragraphs: [
        "Our in-house pharmacy dispenses medicines strictly for clinic and OPD patients against a valid prescription from a registered medical practitioner. Dhreeti Clinic does not sell medicines online or participate in online pharmacy transactions.",
      ],
    },
  ],
  contactNote:
    "For in-person consultation or clinic enquiries, call +91 99015 15300 or visit Near D.E.O. Office, Maulabag, Ara, Bhojpur, Bihar — 802301 during OPD hours (Mon–Fri 8 AM–2 PM & 4–6 PM; Sat–Sun 8 AM–12 PM).",
};

const disclaimerHi: LegalDoc = {
  title: "चिकित्सीय अस्वीकरण (Medical Disclaimer)",
  subtitle: "धृति क्लीनिक की वेबसाइट पर दी गई स्वास्थ्य जानकारी और सेवाओं से जुड़ी महत्वपूर्ण सूचना।",
  sections: [
    {
      heading: "1. केवल सामान्य जानकारी के लिए — प्रत्यक्ष परामर्श का विकल्प नहीं",
      paragraphs: [
        "इस वेबसाइट पर दिए गए सभी स्वास्थ्य लेख, लक्षण सूचियाँ, FAQ और रोग गाइड (जिनमें /disease-and-conditions भी शामिल है) केवल सामान्य जागरूकता के लिए हैं। ये निदान, पर्ची या व्यक्तिगत इलाज का विकल्प नहीं हैं।",
        "वेबसाइट की जानकारी के आधार पर किसी भी निर्धारित दवा को शुरू, बंद या बदलें नहीं।",
      ],
    },
    {
      heading: "2. आपातकालीन स्थिति में",
      paragraphs: [
        "सीने में दर्द, गंभीर साँस फूलना, गर्भावस्था या प्रसव के बाद भारी रक्तस्राव, स्ट्रोक के लक्षण, दौरे या बेहोशी जैसी गंभीर स्थिति में ऑनलाइन जवाब या अपॉइंटमेंट का इंतज़ार न करें। तुरंत 112 पर कॉल करें या नज़दीकी अस्पताल के आपातकालीन विभाग में जाएँ।",
      ],
    },
    {
      heading: "3. NMC गाइडलाइन एवं तथ्यात्मक जानकारी",
      paragraphs: [
        "इस वेबसाइट की सामग्री नेशनल मेडिकल कमीशन (NMC) की नैतिक एवं तथ्यात्मक गाइडलाइन के अनुरूप रखी गई है। दोनों परामर्शदाता डॉक्टर — डॉ. गणेश पांडेय (NMC पंजीकरण संख्या 106994) और डॉ. प्रज्ञा राजेश (NMC पंजीकरण संख्या 106992) — MBBS डिग्रीधारी हैं। हम किसी भी प्रकार के गारंटीड इलाज या अतिशयोक्तिपूर्ण दावे नहीं करते।",
      ],
    },
    {
      heading: "4. सेवाओं का दायरा और रेफ़रल",
      paragraphs: [
        "धृति क्लीनिक में जनरल मेडिसिन, स्त्री एवं प्रसूति रोग, सामान्य प्रसव, अल्ट्रासाउंड, पैथोलॉजी, ECG, ABHA-लिंक्ड OPD और डे-केयर निगरानी (संतोषजनक स्थिति में डिस्चार्ज, या ज़रूरत पड़ने पर हायर सेंटर रेफ़र) उपलब्ध है। हर चिकित्सीय निर्णय प्रत्यक्ष जाँच के बाद ही लिया जाता है।",
      ],
    },
    {
      heading: "5. इन-हाउस फ़ार्मेसी सूचना",
      paragraphs: [
        "हमारी इन-हाउस फ़ार्मेसी केवल क्लीनिक और OPD मरीज़ों को पंजीकृत डॉक्टर की वैध पर्ची पर दवाइयाँ देती है। धृति क्लीनिक किसी भी ऑनलाइन फ़ार्मेसी बिक्री या ऑनलाइन दवा लेनदेन में शामिल नहीं है।",
      ],
    },
  ],
  contactNote:
    "परामर्श के लिए OPD समय (सोम–शुक्र 8 AM–2 PM & 4–6 PM; शनि–रवि 8 AM–12 PM) में +91 99015 15300 पर कॉल करें या मौलाबाग, आरा स्थित क्लीनिक आएँ।",
};

const disclaimerUr: LegalDoc = {
  title: "طبی انتباہ (Medical Disclaimer)",
  subtitle: "دھریتی کلینک کی ویب سائٹ پر دی گئی طبی معلومات اور خدمات سے متعلق اہم اطلاع۔",
  sections: [
    {
      heading: "1. صرف عام آگاہی کے لیے — ڈاکٹر کے معائنے کا متبادل نہیں",
      paragraphs: [
        "اس ویب سائٹ پر دیے گئے تمام طبی مضامین، علامات کی فہرستیں، FAQ اور امراض کے گائیڈ (بشمول /disease-and-conditions) صرف عام آگاہی کے لیے ہیں۔ یہ تشخیص، نسخے یا ذاتی علاج کا متبادل نہیں ہیں۔",
        "اس ویب سائٹ کی معلومات کی بنیاد پر کوئی بھی دوا شروع، بند یا تبدیل نہ کریں۔",
      ],
    },
    {
      heading: "2. طبی ایمرجنسی کی صورت میں",
      paragraphs: [
        "سینے میں درد، شدید سانس کی تکلیف، حمل یا زچگی کے بعد شدید خون بہنا، فالج کی علامات، دورے یا بے ہوشی جیسی ہنگامی حالت میں آن لائن جواب یا اپوائنٹمنٹ کا انتظار نہ کریں۔ فوراً 112 پر کال کریں یا قریبی اسپتال کے ایمرجنسی شعبے میں جائیں۔",
      ],
    },
    {
      heading: "3. NMC اصول اور حقائق پر مبنی معلومات",
      paragraphs: [
        "اس ویب سائٹ کی معلومات نیشنل میڈیکل کمیشن (NMC) کے اخلاقی اور حقائق پر مبنی اصولوں کے مطابق ہیں۔ دونوں کنسلٹنٹ ڈاکٹرز — ڈاکٹر گنیش پانڈے (NMC رجسٹریشن نمبر 106994) اور ڈاکٹر پرگیہ راجیش (NMC رجسٹریشن نمبر 106992) — MBBS ڈگری یافتہ ہیں۔ ہم کسی قسم کے یقینی علاج یا مبالغہ آمیز دعوے نہیں کرتے۔",
      ],
    },
    {
      heading: "4. خدمات کا دائرہ کار اور ریفرل",
      paragraphs: [
        "دھریتی کلینک میں جنرل میڈیسن، زچہ و بچہ اور امراضِ نسواں، نارمل ڈلیوری، الٹراساؤنڈ، پیتھالوجی، ECG، ABHA سے منسلک او پی ڈی اور ڈے کیئر نگرانی (تسلی بخش حالت میں ڈسچارج یا ضرورت پر ہائر سینٹر ریفر) دستیاب ہے۔ ہر طبی فیصلہ بالمشافہ معائنے کے بعد کیا جاتا ہے۔",
      ],
    },
    {
      heading: "5. ان ہاؤس فارمیسی اطلاع",
      paragraphs: [
        "ہماری ان ہاؤس فارمیسی صرف کلینک اور او پی ڈی مریضوں کو رجسٹرڈ ڈاکٹر کے درست نسخے پر دوائیں فراہم کرتی ہے۔ دھریتی کلینک آن لائن فارمیسی فروخت یا آن لائن دوا کے لین دین میں شامل نہیں ہے۔",
      ],
    },
  ],
  contactNote:
    "مشورے کے لیے او پی ڈی اوقات (پیر–جمعہ صبح 8–دوپہر 2 اور شام 4–6؛ ہفتہ–اتوار صبح 8–دوپہر 12) میں +91 99015 15300 پر کال کریں یا مولا باغ، آرا کلینک تشریف لائیں۔",
};

export const privacyDocs: Record<Lang, LegalDoc> = {
  en: privacyEn,
  hi: privacyHi,
  ur: privacyUr,
};

export const disclaimerDocs: Record<Lang, LegalDoc> = {
  en: disclaimerEn,
  hi: disclaimerHi,
  ur: disclaimerUr,
};
