import type { Lang } from "./i18n";

export type TrackId = "visiting" | "shift" | "support";
export type VacancyId =
  | "gda"
  | "generalSurgeon"
  | "pediatrician"
  | "obgynSurgeon"
  | "trainedProfessionals";
export type RoleId = TrackId | VacancyId;
export type ModelId = "case" | "hourly" | "both";

const en = {
  hero: {
    title: "Join Dhreeti Clinic – Local Healthcare Careers & Vacancies",
    subtitle:
      "We are building local opportunities in Arrah for doctors, surgeons, trained medical professionals and support staff so more people can work close to home and care for their families.",
    badge: "Careers & Empanelment · Local opportunities in Arrah",
  },
  intro: {
    title: "Build with us as we grow",
    text: "Dhreeti Clinic is growing its outpatient, diagnostic and care pathways in Maulabag, Arrah. To keep care responsive and flexible, we welcome visiting specialists and surgeons on case-based or on-call empanelment, doctors for defined hourly or shift blocks, and reliable support staff on flexible shifts, with clear pathways to larger roles as patient volume grows.",
  },
  localMission: {
    title: "Work close to home, care for your parents",
    text: "Our goal is to absorb as much local talent as possible right here in Arrah and Bhojpur. Too many capable people have to leave their hometowns for work — we want to create meaningful, stable job opportunities near home so you can build your career while staying close to your senior-citizen parents and family.",
  },
  vacanciesHeading: "Current Vacancies",
  vacanciesSubtitle:
    "Open positions and expressions of interest for local professionals and support staff in Arrah.",
  vacanciesLabels: {
    qualification: "Qualification",
    engagement: "Engagement",
    apply: "Apply",
  },
  vacancies: {
    gda: {
      title: "General Duty Assistant (GDA)",
      qualification: "10th or 12th pass (either accepted)",
      engagement: "Full-time or shift-based (local role)",
      description:
        "Assist patients, support basic clinic operations and help our nursing and medical team deliver caring, smooth day-to-day service.",
    },
    generalSurgeon: {
      title: "General Surgeon",
      qualification: "Recognised specialist qualification & valid NMC / State Medical Council registration",
      engagement: "Visiting, case-based, on-call or scheduled slots",
      description:
        "Partner with us for surgical consultations, assessments and coordinated care pathways for patients in Arrah and nearby areas.",
    },
    pediatrician: {
      title: "Pediatrician",
      qualification: "Recognised specialist qualification & valid NMC / State Medical Council registration",
      engagement: "Visiting, OPD slot or shift-based",
      description:
        "Provide infant, child and adolescent consultations, growth monitoring and preventive guidance for families in our community.",
    },
    obgynSurgeon: {
      title: "Obstetric & Gynecological Surgeon",
      qualification: "Recognised specialist qualification & valid NMC / State Medical Council registration",
      engagement: "Visiting, case-based or on-call empanelment",
      description:
        "Support women's health, high-risk antenatal consultations and surgical care coordination in a respectful, confidential setting.",
    },
    trainedProfessionals: {
      title: "Other Trained Medical Professionals",
      qualification: "Relevant recognised degree, diploma or certification in healthcare",
      engagement: "Flexible, shift-based, part-time or full-time",
      description:
        "We welcome nurses, lab technicians, pharmacists, paramedics and other trained professionals who want to build a career locally in Arrah.",
    },
  } as Record<
    VacancyId,
    { title: string; qualification: string; engagement: string; description: string }
  >,
  tracksHeading: "Engagement tracks",
  labels: {
    mode: "Mode",
    commitment: "Expected commitment",
    fee: "Fee settlement",
    apply: "Apply",
  },
  tracks: {
    visiting: {
      title: "Visiting Specialists & Surgeons",
      mode: "Empanelment, on a case-based or on-call basis",
      commitment: "Scheduled visits or individual cases, as agreed with you",
      fee: "Professional fee per case or per visit, as set out in the empanelment agreement",
    },
    shift: {
      title: "Shift & Hourly Doctors",
      mode: "Defined shift or hourly slots",
      commitment: "OPD, day-care or duty blocks of agreed hours",
      fee: "Fee per hour or per slot, as agreed in writing",
    },
    support: {
      title: "Operations & Group D Support",
      mode: "Hourly or part-time shifts",
      commitment:
        "Fixed shifts agreed in advance, with a path to a full-time role based on performance and need",
      fee: "A clear daily or hourly rate, stated in writing when you join",
    },
  } as Record<TrackId, { title: string; mode: string; commitment: string; fee: string }>,
  roleGroups: {
    vacancies: "Current vacancies",
    tracks: "General engagement tracks",
  },
  roleOptions: {
    gda: "General Duty Assistant (GDA) — 10th / 12th pass",
    generalSurgeon: "General Surgeon",
    pediatrician: "Pediatrician",
    obgynSurgeon: "Obstetric & Gynecological Surgeon",
    trainedProfessionals: "Other trained medical professional",
    visiting: "Visiting specialist / surgeon (case-based or on-call)",
    shift: "Shift / hourly doctor",
    support: "Operations / Group D support staff",
  } as Record<RoleId, string>,
  modelOptions: {
    case: "Case-based / on-call",
    hourly: "Hourly / shift",
    both: "Both",
  } as Record<ModelId, string>,
  stepsTitle: "How onboarding works",
  steps: [
    { t: "Apply", d: "Send the short form below. We reply on WhatsApp or by phone." },
    {
      t: "Credential & KYC check",
      d: "We verify your registration (NMC or State Medical Council for doctors) and identity documents.",
    },
    {
      t: "Case / slot alignment",
      d: "We agree the first cases, slots or shifts, the scope of work and the timings in advance.",
    },
    {
      t: "Empanelment agreement",
      d: "A written agreement sets out your role, timings and fee settlement.",
    },
  ],
  trust: [
    {
      t: "Registration verification",
      d: "Doctors are empanelled after their registration with the NMC or State Medical Council is verified.",
    },
    {
      t: "Clear fee settlement",
      d: "Fees and settlement timelines are written in the agreement before work starts.",
    },
    {
      t: "Respectful work culture",
      d: "Clear roles, advance scheduling and respect for every team member's time.",
    },
  ],
  form: {
    title: "Apply or express interest",
    intro:
      "Your details open in WhatsApp and you send them directly to the clinic. We do not store them on this website.",
    nameLabel: "Full name",
    phoneLabel: "Phone / WhatsApp",
    phonePh: "10-digit mobile number",
    roleLabel: "Role / Vacancy",
    rolePh: "Select a role",
    credLabel: "Qualification, registration number and experience",
    credPh:
      "Doctors: NMC / State Medical Council registration number, speciality, years of experience. GDA / support staff: 10th or 12th pass details and previous work, if any.",
    availLabel: "Availability",
    availPh: "Days and hours you can give",
    modelLabel: "Preferred model",
    modelPh: "Select",
    submit: "Send on WhatsApp",
    err: {
      name: "Please enter your name.",
      phone: "Please enter a valid 10-digit mobile number.",
      role: "Please choose the role you are interested in.",
    },
  },
};

export type CareersText = typeof en;

const hi: CareersText = {
  hero: {
    title: "धृति क्लीनिक से जुड़ें – आरा में स्थानीय रोजगार व रिक्तियाँ",
    subtitle:
      "हम आरा में डॉक्टरों, सर्जनों, प्रशिक्षित मेडिकल प्रोफेशनल्स और सपोर्ट स्टाफ़ के लिए स्थानीय अवसर बना रहे हैं, ताकि अधिक से अधिक लोग अपने घर के पास रहकर काम कर सकें और अपने परिवार की देखभाल कर सकें।",
    badge: "करियर और पैनलमेंट · आरा में स्थानीय अवसर",
  },
  intro: {
    title: "हमारे साथ आगे बढ़ें",
    text: "धृति क्लीनिक मौलाबाग, आरा में अपनी ओपीडी, जांच और देखभाल सेवाओं का विस्तार कर रहा है। सेवाओं को सहज और लचीला बनाए रखने के लिए हम केस-आधारित या ऑन-कॉल पैनलमेंट पर विज़िटिंग विशेषज्ञों और सर्जनों, तय घंटे या शिफ़्ट के लिए डॉक्टरों, और फ्लेक्सिबल शिफ़्ट पर भरोसेमंद सपोर्ट स्टाफ़ का स्वागत करते हैं। मरीज़ों की संख्या बढ़ने के साथ बड़ी भूमिकाओं के स्पष्ट अवसर उपलब्ध हैं।",
  },
  localMission: {
    title: "घर के पास काम करें, अपने बुज़ुर्ग माता-पिता के साथ रहें",
    text: "हमारा लक्ष्य है कि अधिक से अधिक लोगों को यहीं आरा और भोजपुर में स्थानीय रूप से जोड़ा जाए। रोज़गार के लिए अपने शहर और परिवार से दूर जाने की मजबूरी कम हो — इसीलिए हम घर के नज़दीक सम्मानजनक और उपयोगी नौकरियाँ बनाने का प्रयास कर रहे हैं, ताकि आप अपने करियर के साथ-साथ अपने सीनियर सिटीज़न माता-पिता की सेवा और देखभाल भी कर सकें।",
  },
  vacanciesHeading: "वर्तमान रिक्तियाँ (Current Vacancies)",
  vacanciesSubtitle:
    "आरा और आसपास के प्रशिक्षित मेडिकल प्रोफेशनल्स व सपोर्ट स्टाफ़ के लिए उपलब्ध अवसर और आवेदन।",
  vacanciesLabels: {
    qualification: "योग्यता",
    engagement: "कार्य स्वरूप",
    apply: "आवेदन करें",
  },
  vacancies: {
    gda: {
      title: "जनरल ड्यूटी असिस्टेंट (GDA)",
      qualification: "10वीं या 12वीं पास (दोनों मान्य)",
      engagement: "फुल-टाइम या शिफ़्ट-आधारित (स्थानीय पद)",
      description:
        "मरीज़ों की मदद करना, क्लीनिक के दैनिक कार्यों में सहयोग देना और नर्सिंग व मेडिकल टीम के साथ सहज और सम्मानजनक सेवा सुनिश्चित करना।",
    },
    generalSurgeon: {
      title: "जनरल सर्जन",
      qualification: "मान्यता प्राप्त विशेषज्ञ योग्यता एवं वैध NMC / राज्य मेडिकल काउंसिल पंजीकरण",
      engagement: "विज़िटिंग, केस-आधारित, ऑन-कॉल या निर्धारित स्लॉट",
      description:
        "आरा और आसपास के मरीज़ों के लिए सर्जिकल परामर्श, मूल्यांकन और समन्वित देखभाल सेवाओं में हमारे साथ जुड़ें।",
    },
    pediatrician: {
      title: "पीडियाट्रिशियन (शिशु एवं बाल रोग विशेषज्ञ)",
      qualification: "मान्यता प्राप्त विशेषज्ञ योग्यता एवं वैध NMC / राज्य मेडिकल काउंसिल पंजीकरण",
      engagement: "विज़िटिंग, ओपीडी स्लॉट या शिफ़्ट-आधारित",
      description:
        "हमारे समुदाय के परिवारों के लिए शिशुओं, बच्चों और किशोरों का परामर्श, विकास निगरानी और निवारक स्वास्थ्य मार्गदर्शन।",
    },
    obgynSurgeon: {
      title: "ऑब्सटेट्रिक एवं गायनेकोलॉजिकल सर्जन (प्रसूति एवं स्त्री रोग सर्जन)",
      qualification: "मान्यता प्राप्त विशेषज्ञ योग्यता एवं वैध NMC / राज्य मेडिकल काउंसिल पंजीकरण",
      engagement: "विज़िटिंग, केस-आधारित या ऑन-कॉल पैनलमेंट",
      description:
        "सम्मानजनक और गोपनीय वातावरण में महिला स्वास्थ्य, उच्च-जोखिम गर्भावस्था परामर्श और सर्जिकल केयर समन्वय में सहयोग करें।",
    },
    trainedProfessionals: {
      title: "अन्य इच्छुक प्रशिक्षित मेडिकल प्रोफेशनल्स",
      qualification: "हेल्थकेयर में मान्यता प्राप्त डिग्री, डिप्लोमा या सर्टिफिकेशन",
      engagement: "फ्लेक्सिबल, शिफ़्ट-आधारित, पार्ट-टाइम या फुल-टाइम",
      description:
        "नर्स, लैब टेक्निशियन, फार्मासिस्ट, पैरामेडिक्स और अन्य सभी प्रशिक्षित प्रोफेशनल्स का स्वागत है जो आरा में ही स्थानीय रूप से करियर बनाना चाहते हैं।",
    },
  },
  tracksHeading: "कार्य प्रणाली / पैनलमेंट श्रेणियाँ",
  labels: {
    mode: "कार्य प्रणाली",
    commitment: "अपेक्षित समय",
    fee: "शुल्क भुगतान",
    apply: "आवेदन करें",
  },
  tracks: {
    visiting: {
      title: "विज़िटिंग विशेषज्ञ और सर्जन",
      mode: "केस-आधारित या ऑन-कॉल पैनलमेंट",
      commitment: "निर्धारित विज़िट या अलग-अलग केस, आपसी सहमति के अनुसार",
      fee: "पैनलमेंट समझौते के अनुसार प्रति केस या प्रति विज़िट पेशेवर शुल्क",
    },
    shift: {
      title: "शिफ़्ट और घंटे-वार डॉक्टर",
      mode: "निर्धारित शिफ़्ट या घंटे के स्लॉट",
      commitment: "आपसी सहमति से तय घंटों के ओपीडी, डे-केयर या ड्यूटी ब्लॉक",
      fee: "लिखित सहमति के अनुसार प्रति घंटा या प्रति स्लॉट शुल्क",
    },
    support: {
      title: "ऑपरेशंस और ग्रुप-डी सपोर्ट",
      mode: "घंटे-वार या पार्ट-टाइम शिफ़्ट",
      commitment:
        "पहले से तय शिफ़्ट; कार्य-प्रदर्शन और ज़रूरत के आधार पर फुल-टाइम भूमिका का अवसर",
      fee: "जॉइनिंग के समय लिखित में तय दैनिक या प्रति घंटा दर",
    },
  },
  roleGroups: {
    vacancies: "वर्तमान रिक्तियाँ",
    tracks: "सामान्य कार्य श्रेणियाँ",
  },
  roleOptions: {
    gda: "जनरल ड्यूटी असिस्टेंट (GDA) — 10वीं / 12वीं पास",
    generalSurgeon: "जनरल सर्जन",
    pediatrician: "पीडियाट्रिशियन (शिशु एवं बाल रोग विशेषज्ञ)",
    obgynSurgeon: "ऑब्सटेट्रिक एवं गायनेकोलॉजिकल सर्जन",
    trainedProfessionals: "अन्य प्रशिक्षित मेडिकल प्रोफेशनल",
    visiting: "विज़िटिंग विशेषज्ञ / सर्जन (केस-आधारित या ऑन-कॉल)",
    shift: "शिफ़्ट / घंटे-वार डॉक्टर",
    support: "ऑपरेशंस / ग्रुप-डी सपोर्ट स्टाफ़",
  },
  modelOptions: {
    case: "केस-आधारित / ऑन-कॉल",
    hourly: "घंटे-वार / शिफ़्ट",
    both: "दोनों",
  },
  stepsTitle: "जुड़ने की प्रक्रिया",
  steps: [
    { t: "आवेदन करें", d: "नीचे दिया छोटा फ़ॉर्म भेजें। हम WhatsApp या फ़ोन पर जवाब देंगे।" },
    {
      t: "पंजीकरण और KYC जाँच",
      d: "हम डॉक्टरों का पंजीकरण (NMC या राज्य मेडिकल काउंसिल) और पहचान दस्तावेज़ सत्यापित करते हैं।",
    },
    {
      t: "केस / स्लॉट समन्वय",
      d: "शुरुआती केस, स्लॉट या शिफ़्ट, कार्य-क्षेत्र और समय पहले से तय किए जाते हैं।",
    },
    {
      t: "पैनलमेंट समझौता",
      d: "एक लिखित समझौते में आपकी भूमिका, समय और शुल्क भुगतान स्पष्ट रहता है।",
    },
  ],
  trust: [
    {
      t: "पंजीकरण सत्यापन",
      d: "डॉक्टरों को NMC या राज्य मेडिकल काउंसिल के पंजीकरण सत्यापन के बाद ही पैनल में शामिल किया जाता है।",
    },
    {
      t: "स्पष्ट शुल्क भुगतान",
      d: "काम शुरू होने से पहले ही शुल्क और भुगतान समय-सीमा लिखित समझौते में तय होती है।",
    },
    {
      t: "सम्मानजनक कार्य संस्कृति",
      d: "स्पष्ट ज़िम्मेदारियाँ, पूर्व-निर्धारित शेड्यूल और टीम के हर सदस्य के समय का सम्मान।",
    },
  ],
  form: {
    title: "आवेदन करें या रुचि व्यक्त करें",
    intro:
      "आपका विवरण WhatsApp में खुलेगा और आप इसे सीधे क्लीनिक को भेजेंगे। हम इसे इस वेबसाइट पर सहेजते नहीं हैं।",
    nameLabel: "पूरा नाम",
    phoneLabel: "फ़ोन / WhatsApp",
    phonePh: "10 अंकों का मोबाइल नंबर",
    roleLabel: "पद / भूमिका",
    rolePh: "पद चुनें",
    credLabel: "योग्यता, पंजीकरण संख्या और अनुभव",
    credPh:
      "डॉक्टर: NMC / राज्य मेडिकल काउंसिल पंजीकरण संख्या, विशेषज्ञता, अनुभव के वर्ष। GDA / सपोर्ट स्टाफ़: 10वीं या 12वीं पास विवरण और पिछला कार्य (यदि हो)।",
    availLabel: "उपलब्धता",
    availPh: "आप कौन-से दिन और घंटे दे सकते हैं",
    modelLabel: "पसंदीदा कार्य मॉडल",
    modelPh: "चुनें",
    submit: "WhatsApp पर भेजें",
    err: {
      name: "कृपया अपना नाम लिखें।",
      phone: "कृपया सही 10 अंकों का मोबाइल नंबर लिखें।",
      role: "कृपया अपनी पसंदीदा भूमिका चुनें।",
    },
  },
};

const ur: CareersText = {
  hero: {
    title: "دھریتی کلینک سے جڑیں – آرا میں مقامی طبی روزگار اور آسامیاں",
    subtitle:
      "ہم آرا میں ڈاکٹروں، سرجنز، تربیت یافتہ طبی عملے اور معاون عملے کے لیے مقامی مواقع بنا رہے ہیں تاکہ زیادہ سے زیادہ لوگ اپنے گھر کے قریب کام کر سکیں اور اپنے خاندان کی دیکھ بھال کر سکیں۔",
    badge: "کیریئر اور ایمپینلمنٹ · آرا میں مقامی مواقع",
  },
  intro: {
    title: "ہمارے ساتھ آگے بڑھیں",
    text: "دھریتی کلینک مولا باغ، آرا میں اپنی او پی ڈی، تشخیصی اور نگہداشت کی خدمات بڑھا رہا ہے۔ دیکھ بھال کو بروقت اور لچکدار رکھنے کے لیے ہم کیس کی بنیاد پر یا آن کال ایمپینلمنٹ پر وزیٹنگ ماہرین اور سرجنز، مقررہ گھنٹوں یا شفٹ کے لیے ڈاکٹروں، اور لچکدار شفٹ پر قابلِ اعتماد معاون عملے کا خیر مقدم کرتے ہیں۔ مریضوں کی تعداد بڑھنے کے ساتھ بڑی ذمہ داریوں کے واضح مواقع موجود ہیں۔",
  },
  localMission: {
    title: "گھر کے قریب کام کریں، اپنے بزرگ والدین کا ساتھ دیں",
    text: "ہمارا ہدف ہے کہ زیادہ سے زیادہ لوگوں کو یہیں آرا اور بھوجپور میں مقامی طور پر شامل کیا جائے۔ ہم چاہتے ہیں کہ لوگوں کو روزگار کے لیے اپنے گھر سے دور نہ جانا پڑے — اسی لیے ہم گھر کے قریب روزگار کے مواقع پیدا کرنے کی کوشش کر رہے ہیں تاکہ آپ اپنے کیریئر کے ساتھ اپنے بزرگ والدین کی خدمت اور دیکھ بھال کر سکیں۔",
  },
  vacanciesHeading: "موجودہ آسامیاں (Current Vacancies)",
  vacanciesSubtitle:
    "آرا اور قریبی علاقوں کے تربیت یافتہ طبی ماہرین اور معاون عملے کے لیے دستیاب مواقع۔",
  vacanciesLabels: {
    qualification: "تعلیمی قابلیت",
    engagement: "کام کی نوعیت",
    apply: "درخواست دیں",
  },
  vacancies: {
    gda: {
      title: "جنرل ڈیوٹی اسسٹنٹ (GDA)",
      qualification: "10ویں یا 12ویں پاس (دونوں قابلِ قبول)",
      engagement: "فل ٹائم یا شفٹ پر مبنی (مقامی موقع)",
      description:
        "مریضوں کی مدد، کلینک کے روزمرہ کاموں میں تعاون، اور نرسنگ و طبی ٹیم کے ساتھ بہتر اور باوقار خدمت میں معاونت۔",
    },
    generalSurgeon: {
      title: "جنرل سرجن",
      qualification: "تسلیم شدہ ماہرانہ قابلیت اور درست NMC / ریاستی میڈیکل کونسل رجسٹریشن",
      engagement: "وزیٹنگ، کیس کی بنیاد پر، آن کال یا مقررہ سلاٹس",
      description:
        "آرا اور آس پاس کے مریضوں کے لیے سرجیکل مشاورت، جائزے اور مربوط نگہداشت میں ہمارے ساتھ شراکت کریں۔",
    },
    pediatrician: {
      title: "پیڈیاٹریشن (ماہرِ امراضِ اطفال)",
      qualification: "تسلیم شدہ ماہرانہ قابلیت اور درست NMC / ریاستی میڈیکل کونسل رجسٹریشن",
      engagement: "وزیٹنگ، او پی ڈی سلاٹ یا شفٹ پر مبنی",
      description:
        "کمیونٹی کے خاندانوں کے لیے نومولود، بچوں اور نوجوانوں کی مشاورت، نشوونما کی نگرانی اور حفاظتی صحت کی رہنمائی۔",
    },
    obgynSurgeon: {
      title: "آب اسٹیٹرک اور گائناکولوجیکل سرجن",
      qualification: "تسلیم شدہ ماہرانہ قابلیت اور درست NMC / ریاستی میڈیکل کونسل رجسٹریشن",
      engagement: "وزیٹنگ، کیس کی بنیاد پر یا آن کال ایمپینلمنٹ",
      description:
        "باوقار اور رازدارانہ ماحول میں خواتین کی صحت، زیادہ خطرے والے حمل کے مشوروں اور سرجیکل دیکھ بھال کی ہم آہنگی میں تعاون کریں۔",
    },
    trainedProfessionals: {
      title: "دیگر خواہشمند تربیت یافتہ طبی پروفیشنلز",
      qualification: "ہیلتھ کیئر میں تسلیم شدہ ڈگری، ڈپلومہ یا سرٹیفکیشن",
      engagement: "لچکدار، شفٹ پر مبنی، پارٹ ٹائم یا فل ٹائم",
      description:
        "نرسیں، لیب ٹیکنیشنز، فارماسسٹس، پیرا میڈیکس اور دیگر تربیت یافتہ افراد کا خیر مقدم ہے جو آرا میں ہی مقامی طور پر کام کرنا چاہتے ہیں۔",
    },
  },
  tracksHeading: "شمولیت کے طریقے / زمرے",
  labels: {
    mode: "طریقہ کار",
    commitment: "متوقع وقت",
    fee: "فیس کی ادائیگی",
    apply: "درخواست دیں",
  },
  tracks: {
    visiting: {
      title: "وزیٹنگ ماہرین اور سرجنز",
      mode: "کیس کی بنیاد پر یا آن کال ایمپینلمنٹ",
      commitment: "مقررہ وزٹ یا انفرادی کیس، باہمی اتفاق سے",
      fee: "ایمپینلمنٹ معاہدے کے مطابق فی کیس یا فی وزٹ پروفیشنل فیس",
    },
    shift: {
      title: "شفٹ اور گھنٹہ وار ڈاکٹرز",
      mode: "مقررہ شفٹ یا گھنٹہ وار سلاٹس",
      commitment: "متفقہ گھنٹوں کے او پی ڈی، ڈے کیئر یا ڈیوٹی بلاکس",
      fee: "تحریری اتفاق کے مطابق فی گھنٹہ یا فی سلاٹ فیس",
    },
    support: {
      title: "آپریشنز اور گروپ ڈی سپورٹ",
      mode: "گھنٹہ وار یا پارٹ ٹائم شفٹس",
      commitment:
        "پہلے سے طے شدہ شفٹس؛ کارکردگی اور ضرورت کے مطابق فل ٹائم کردار کا موقع",
      fee: "شمولیت کے وقت تحریری طور پر طے شدہ یومیہ یا فی گھنٹہ معاوضہ",
    },
  },
  roleGroups: {
    vacancies: "موجودہ آسامیاں",
    tracks: "عام شمولیت کے زمرے",
  },
  roleOptions: {
    gda: "جنرل ڈیوٹی اسسٹنٹ (GDA) — 10ویں / 12ویں پاس",
    generalSurgeon: "جنرل سرجن",
    pediatrician: "پیڈیاٹریشن (ماہرِ امراضِ اطفال)",
    obgynSurgeon: "آب اسٹیٹرک اور گائناکولوجیکل سرجن",
    trainedProfessionals: "دیگر تربیت یافتہ طبی پروفیشنل",
    visiting: "وزیٹنگ ماہر / سرجن (کیس کی بنیاد پر یا آن کال)",
    shift: "شفٹ / گھنٹہ وار ڈاکٹر",
    support: "آپریشنز / گروپ ڈی معاون عملہ",
  },
  modelOptions: {
    case: "کیس کی بنیاد پر / آن کال",
    hourly: "گھنٹہ وار / شفٹ",
    both: "دونوں",
  },
  stepsTitle: "شمولیت کا طریقہ کار",
  steps: [
    { t: "درخواست دیں", d: "نیچے دیا گیا مختصر فارم بھیجیں۔ ہم WhatsApp یا فون پر جواب دیں گے۔" },
    {
      t: "رجسٹریشن اور KYC جانچ",
      d: "ہم ڈاکٹروں کی رجسٹریشن (NMC یا ریاستی میڈیکل کونسل) اور شناختی دستاویزات کی تصدیق کرتے ہیں۔",
    },
    {
      t: "کیس / سلاٹ ہم آہنگی",
      d: "ابتدائی کیس، سلاٹس یا شفٹس، کام کا دائرہ اور اوقات پہلے سے طے کیے جاتے ہیں۔",
    },
    {
      t: "ایمپینلمنٹ معاہدہ",
      d: "ایک تحریری معاہدے میں آپ کی ذمہ داری، اوقات اور فیس کی ادائیگی درج ہوتی ہے۔",
    },
  ],
  trust: [
    {
      t: "رجسٹریشن کی تصدیق",
      d: "ڈاکٹروں کو NMC یا ریاستی میڈیکل کونسل کی رجسٹریشن کی تصدیق کے بعد شامل کیا جاتا ہے۔",
    },
    {
      t: "واضح فیس ادائیگی",
      d: "کام شروع ہونے سے پہلے فیس اور ادائیگی کا شیڈول تحریری معاہدے میں درج ہوتا ہے۔",
    },
    {
      t: "باوقار کام کا ماحول",
      d: "واضح کردار، پیشگی شیڈولنگ اور ٹیم کے ہر رکن کے وقت کا احترام۔",
    },
  ],
  form: {
    title: "درخواست دیں یا دلچسپی ظاہر کریں",
    intro:
      "آپ کی تفصیلات WhatsApp میں کھلیں گی اور آپ انہیں براہِ راست کلینک کو بھیجیں گے۔ ہم انہیں اس ویب سائٹ پر محفوظ نہیں کرتے۔",
    nameLabel: "پورا نام",
    phoneLabel: "فون / WhatsApp",
    phonePh: "10 ہندسوں کا موبائل نمبر",
    roleLabel: "آسامی / کردار",
    rolePh: "کردار منتخب کریں",
    credLabel: "تعلیمی قابلیت، رجسٹریشن نمبر اور تجربہ",
    credPh:
      "ڈاکٹرز: NMC / ریاستی میڈیکل کونسل رجسٹریشن نمبر، شعبہ، تجربے کے سال۔ GDA / معاون عملہ: 10ویں یا 12ویں پاس تفصیلات اور پچھلا کام (اگر ہو)۔",
    availLabel: "دستیابی",
    availPh: "آپ کون سے دن اور گھنٹے دے سکتے ہیں",
    modelLabel: "ترجیحی ماڈل",
    modelPh: "منتخب کریں",
    submit: "WhatsApp پر بھیجیں",
    err: {
      name: "براہِ کرم اپنا نام لکھیں۔",
      phone: "براہِ کرم درست 10 ہندسوں کا موبائل نمبر لکھیں۔",
      role: "براہِ کرم اپنی مطلوبہ ذمہ داری منتخب کریں۔",
    },
  },
};

export const careersText: Record<Lang, CareersText> = { en, hi, ur };

/** English labels kept for WhatsApp messages so the clinic team reads every enquiry consistently. */
export const CAREERS_ROLE_EN: Record<RoleId, string> = en.roleOptions;
export const CAREERS_MODEL_EN: Record<ModelId, string> = en.modelOptions;
