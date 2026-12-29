import type { Lang } from "./i18n";

export type TrackId = "visiting" | "shift" | "support";
export type ModelId = "case" | "hourly" | "both";

const en = {
  hero: {
    title: "Join Dhreeti Clinic – Flexible Medical & Support Roles",
    subtitle:
      "We partner with visiting physicians, surgeons, specialists and dedicated support staff on case-based, on-call, shift and hourly engagements as our clinic grows in Arrah.",
    badge: "Careers & Empanelment · Flexible, visiting & case-based roles",
  },
  intro: {
    title: "Build with us as we grow",
    text: "Dhreeti Clinic is growing its outpatient, diagnostic and care pathways in Maulabag, Arrah. To keep care responsive and flexible, we welcome visiting specialists and surgeons on case-based or on-call empanelment, doctors for defined hourly or shift blocks, and reliable Group D support staff on flexible shifts, with clear pathways to larger roles as patient volume grows.",
  },
  tracksHeading: "Open tracks",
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
  roleOptions: {
    visiting: "Visiting specialist / surgeon (case-based or on-call)",
    shift: "Shift / hourly doctor",
    support: "Operations / Group D support staff",
  } as Record<TrackId, string>,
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
    roleLabel: "Role",
    rolePh: "Select a role",
    credLabel: "Registration number and experience",
    credPh:
      "Doctors: NMC / State Medical Council registration number, speciality, years of experience. Support staff: previous work and years of experience.",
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
    title: "धृति क्लीनिक से जुड़ें – फ्लेक्सिबल मेडिकल और सपोर्ट अवसर",
    subtitle:
      "आरा में हमारे क्लीनिक के विस्तार के साथ हम विज़िटिंग फ़िज़िशियन, सर्जन, विशेषज्ञों और समर्पित सपोर्ट स्टाफ़ के साथ केस-आधारित, ऑन-कॉल, शिफ़्ट और घंटे-वार आधार पर साझेदारी करते हैं।",
    badge: "करियर और पैनलमेंट · फ्लेक्सिबल, विज़िटिंग व केस-आधारित अवसर",
  },
  intro: {
    title: "हमारे साथ आगे बढ़ें",
    text: "धृति क्लीनिक मौलाबाग, आरा में अपनी ओपीडी, जांच और देखभाल सेवाओं का विस्तार कर रहा है। सेवाओं को सहज और लचीला बनाए रखने के लिए हम केस-आधारित या ऑन-कॉल पैनलमेंट पर विज़िटिंग विशेषज्ञों और सर्जनों, तय घंटे या शिफ़्ट के लिए डॉक्टरों, और फ्लेक्सिबल शिफ़्ट पर भरोसेमंद ग्रुप-डी सपोर्ट स्टाफ़ का स्वागत करते हैं। मरीज़ों की संख्या बढ़ने के साथ बड़ी भूमिकाओं के स्पष्ट अवसर उपलब्ध हैं।",
  },
  tracksHeading: "उपलब्ध पद / श्रेणियाँ",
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
  roleOptions: {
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
    roleLabel: "भूमिका",
    rolePh: "भूमिका चुनें",
    credLabel: "पंजीकरण संख्या और अनुभव",
    credPh:
      "डॉक्टर: NMC / राज्य मेडिकल काउंसिल पंजीकरण संख्या, विशेषज्ञता, अनुभव के वर्ष। सपोर्ट स्टाफ़: पिछला कार्य और अनुभव के वर्ष।",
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
    title: "دھریتی کلینک سے جڑیں – لچکدار طبی اور سپورٹ مواقع",
    subtitle:
      "آرا میں ہمارے کلینک کی ترقی کے ساتھ ہم وزیٹنگ فزیشنز، سرجنز، ماہرین اور معاون عملے کے ساتھ کیس کی بنیاد پر، آن کال، شفٹ اور گھنٹہ وار اشتراک کرتے ہیں۔",
    badge: "کیریئر اور ایمپینلمنٹ · لچکدار، وزیٹنگ اور کیس کی بنیاد پر مواقع",
  },
  intro: {
    title: "ہمارے ساتھ آگے بڑھیں",
    text: "دھریتی کلینک مولا باغ، آرا میں اپنی او پی ڈی، تشخیصی اور نگہداشت کی خدمات بڑھا رہا ہے۔ دیکھ بھال کو بروقت اور لچکدار رکھنے کے لیے ہم کیس کی بنیاد پر یا آن کال ایمپینلمنٹ پر وزیٹنگ ماہرین اور سرجنز، مقررہ گھنٹوں یا شفٹ کے لیے ڈاکٹروں، اور لچکدار شفٹ پر قابلِ اعتماد گروپ ڈی معاون عملے کا خیر مقدم کرتے ہیں۔ مریضوں کی تعداد بڑھنے کے ساتھ بڑی ذمہ داریوں کے واضح مواقع موجود ہیں۔",
  },
  tracksHeading: "دستیاب مواقع",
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
  roleOptions: {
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
    roleLabel: "کردار",
    rolePh: "کردار منتخب کریں",
    credLabel: "رجسٹریشن نمبر اور تجربہ",
    credPh:
      "ڈاکٹرز: NMC / ریاستی میڈیکل کونسل رجسٹریشن نمبر، شعبہ، تجربے کے سال۔ معاون عملہ: پچھلا کام اور تجربے کے سال۔",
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
export const CAREERS_ROLE_EN: Record<TrackId, string> = en.roleOptions;
export const CAREERS_MODEL_EN: Record<ModelId, string> = en.modelOptions;
