import type { Lang } from "./i18n";

/**
 * Text for the newer pages: Patient & Visitor Guide, FAQ, Patient Feedback,
 * plus the extra nav/footer labels and the OPD open/closed badge.
 * Kept in its own file so src/lib/i18n.ts does not need to change.
 *
 * To add a future page: add a block here (en, hi, ur) and a route file.
 */

export const CLINIC = {
  whatsapp: "919901515300",
  phone1: "+91 99015 15300",
  phone1Tel: "+919901515300",
  phone2: "+91 92797 97955",
  phone2Tel: "+919279797955",
  email: "dhreeti.india@gmail.com",
  company: "Dhreeti Healthcare and Research Private Limited",
  mapsLink: "https://www.google.com/maps?cid=4666418021174510571",
  mapsEmbed: "https://www.google.com/maps?q=25.5632589,84.6597406&output=embed",
  facebook: "https://www.facebook.com/share/19TuNETpAt/",
  instagram: "https://www.instagram.com/dhreeti_clinic?igsh=MXRlYjM2dzhhaHBzYw==",
  youtube: "https://youtube.com/@dhreeticlinic?si=0kteaFbMV-U1YtQW",
};

const en = {
  nav: { guide: "Patient Guide", faq: "FAQ", feedback: "Feedback", patientFeedback: "Patient Feedback", staffFeedback: "Staff & Doctor Feedback", links: "Quick links" },
  opd: {
    openNow: "OPD is open now",
    closedNow: "OPD is closed now",
    until5: "until 5 PM",
    until12: "until 12 noon",
    opensToday: "opens today at 8 AM",
    opensTomorrow: "opens tomorrow at 8 AM",
  },
  cta: {
    whatsapp: "Message us on WhatsApp",
    call: "Call now",
    appointmentMsg: "Hello, I would like to book an appointment at Dhreeti Clinic.",
  },
  site: {
    viewServices: "View all services",
    viewDoctors: "Meet our doctors",
    aboutLink: "More about us",
    doctorsTitle: "Meet Our Doctors",
    doctorsSubtitle: "Two MBBS consultants, one clinic: general medicine and women's health under one roof.",
    gmSpec: "Consultant Physician · MBBS · NMC Reg. No. 106994",
    obSpec: "Consultant Obstetrician & Gynecologist · MBBS · NMC Reg. No. 106992",
    careTitle: "Compassionate Family Care",
    careDesc: "From newborns to seniors — every patient treated with dignity, listened to, and supported on their healing journey.",
    contactTitle: "Contact Us",
    contactSubtitle: "Visit, call or message us. Our team is happy to help.",
    addressLabel: "Address",
    hoursLabel: "Hours",
    followLabel: "Follow us",
    aboutTitle: "About Dhreeti Clinic",
    aboutSubtitle: "A family clinic in Maulabag, Ara, offering reliable and affordable healthcare since 2022.",
    stats: [["2022", "Established"], ["7", "Days of OPD every week"], ["2", "MBBS doctors"]],
  },
  homeFeedback: {
    title: "How was your visit?",
    text: "Tell us about your experience at Dhreeti Clinic. It takes less than a minute and helps us serve you better.",
    button: "Share your feedback",
    staffButton: "Rate our staff & doctors",
  },
  guide: {
    title: "Patient & Visitor Guide",
    subtitle:
      "Everything to know before you come to Dhreeti Clinic: timings, what to bring, how a visit works and how to reach us.",
    hoursTitle: "OPD timings",
    hours: [
      ["Monday – Friday", "8 AM – 5 PM"],
      ["Saturday & Sunday", "8 AM – 12 noon"],
    ],
    hoursNote: "Emergencies and appointments are handled as they arise.",
    emergencyTitle: "In an emergency",
    emergencyText:
      "Call +91 99015 15300 right away. If the situation is life-threatening, call 112 or go to the nearest hospital without waiting.",
    stepsTitle: "How your visit works",
    steps: [
      { t: "Register at the reception", d: "Your details are entered in our system. If you have an ABHA ID, tell the reception." },
      { t: "Basic vitals are checked", d: "Our staff records your basic vitals before you see the doctor." },
      { t: "Meet the doctor", d: "You consult Dr. Ganesh Pandey (physician) or Dr. Pragya Rajesh (obstetrics and gynecology)." },
      { t: "Tests, if needed", d: "A blood sample or other tests such as ECG or ultrasound are done at the clinic if the doctor advises. Our staff will guide you to each counter." },
      { t: "Review of reports", d: "Once your reports are ready, you meet the doctor again for a follow-up consultation." },
      { t: "Medicines, if prescribed", d: "Collect the medicines prescribed by the doctor, if you wish to take them from the clinic." },
    ],
    bringTitle: "What to bring",
    bring: [
      "Your Aadhaar card and the mobile number linked to it",
      "Your ABHA ID, if you have one",
      "Previous prescriptions, reports and scans",
      "The medicines you are taking now, or their strips",
      "A family member, if you are elderly, pregnant or unwell",
    ],
    facilitiesTitle: "Facilities at the clinic",
    facilities: [
      { t: "General Medicine", d: "Family medicine and primary care for all ages." },
      { t: "Obstetrics & Gynecology", d: "Women's health and maternity care." },
      { t: "Ultrasound", d: "Ultrasound scans conducted by Dr. Pragya Rajesh." },
      { t: "Pathology", d: "Blood, urine and other lab tests." },
      { t: "ECG", d: "Heart tracing done at the clinic." },
      { t: "Day care", d: "Day care facility at the clinic." },
    ],
    visitorsTitle: "For visitors and attendants",
    visitors: [
      "Please keep the waiting area quiet and clean.",
      "Ask the reception or patient navigation staff if you are not sure where to go.",
      "Please follow the staff's guidance on how many attendants can stay with a patient.",
      "Security and parking staff are at the entrance to help you.",
    ],
    findTitle: "Find us",
    mapLink: "Open in Google Maps",
    phoneLabel: "Phone",
    emailLabel: "Email",
    ctaTitle: "Need an appointment?",
    ctaText: "Message or call us and our team will guide you.",
  },
  faq: {
    title: "Frequently Asked Questions",
    subtitle: "Quick answers about timings, appointments, services and more.",
    searchPh: "Search questions",
    empty: "No question matches your search. Message us on WhatsApp and we will help.",
    moreTitle: "Did not find your answer?",
    moreText: "Message us on WhatsApp and our team will reply.",
    groups: [
      {
        title: "Clinic, doctors & timings",
        items: [
          { q: "What are the OPD timings?", a: "OPD is open Monday to Friday from 8 AM to 5 PM, and on Saturday and Sunday from 8 AM to 12 noon. Emergencies and appointments are handled as they arise." },
          { q: "Where is the clinic?", a: "Near D.E.O. Office, Maulabag, Ara, Bhojpur, Bihar 802301. You can open the location in Google Maps from the Patient Guide page." },
          { q: "Which doctors are available at the clinic?", a: "Dr. Ganesh Pandey is the Consultant Physician (general medicine) and Dr. Pragya Rajesh is the Consultant Obstetrician and Gynecologist. Both are MBBS doctors. OPD consultation and the initial investigations you may need are available for both general medicine and obstetrics and gynecology." },
        ],
      },
      {
        title: "Appointments & your visit",
        items: [
          { q: "How do I book an appointment?", a: "Call us on +91 99015 15300 or +91 92797 97955, or send a message on WhatsApp to +91 99015 15300. Our team will guide you." },
          { q: "What should I bring when I visit?", a: "Please bring your Aadhaar card and the mobile number linked to it. If you have earlier test reports, discharge summaries or old prescriptions, please show them to the doctor." },
          { q: "How does a visit work, step by step?", a: "1) Registration and basic details, 2) vitals check, 3) consultation with the doctor, 4) blood sample or other tests if needed, 5) a follow-up consultation once reports are ready, and 6) collection of prescribed medicines, if needed." },
        ],
      },
      {
        title: "Tests, services & home collection",
        items: [
          { q: "What services and tests are available?", a: "General medicine, obstetrics and gynecology, ultrasound (conducted by Dr. Pragya Rajesh), pathology, ECG and a day care facility." },
          { q: "Is home sample collection available?", a: "Yes, for patients who cannot come to the clinic, such as the elderly, home sample collection can be arranged depending on your area. Please confirm availability when you book." },
          { q: "Do I need to fast before a blood test?", a: "For tests such as fasting blood sugar and lipid profile, or any panel your doctor advises, you usually need to fast for 8 to 12 hours. Plain water may be allowed. Please confirm the exact instructions with the lab or your doctor before giving the sample." },
          { q: "Does the clinic run the government TB programme?", a: "Yes. The clinic takes part in the government TB programme, including direct benefit transfer support for patients. Please ask at the reception for details." },
          { q: "Do you see patients with heart problems?", a: "Yes, we see patients with heart-related complaints and ECG is done at the clinic. For chest pain or sudden breathlessness, treat it as an emergency: call us on +91 99015 15300, or call 112 or go to the nearest hospital." },
        ],
      },
      {
        title: "Medicines",
        items: [
          { q: "Can I get the medicines prescribed at the clinic from the clinic itself?", a: "For the convenience of our patients, medicines prescribed at the clinic can be dispensed here, so that patients do not have to go elsewhere. For patients who need help, such as the elderly, those who are bedridden or those living alone while their family is away, our team can bring the medicines to their home. Please call the clinic to arrange this." },
          { q: "Are antibiotics or other special medicines given without a prescription?", a: "No. For safe treatment and to prevent antibiotic resistance, medicines are given only on the prescription of a registered doctor." },
        ],
      },
      {
        title: "Rules & emergencies",
        items: [
          { q: "What rules must be followed on the clinic premises?", a: "Dhreeti Clinic is a tobacco-free and alcohol-free premises. Patients and attendants are requested not to use khaini, gutkha, tobacco or any intoxicating substance inside the premises." },
          { q: "What should I do in a serious emergency (the \"Golden Hour\")?", a: "For severe chest pain, breathlessness, stroke symptoms or serious injury, do not lose time. Go to the nearest emergency or trauma centre or call 112. Where needed, our team can help with an early assessment and guide you with referral to higher-level care." },
        ],
      },
      {
        title: "Records, camps & feedback",
        items: [
          { q: "Is OPD registration linked with ABHA?", a: "Yes. Please bring your ABHA ID if you have one and tell the reception." },
          { q: "How can I share my feedback?", a: "Open the Give Feedback page from the menu or footer. Your feedback opens in WhatsApp and you send it from there." },
          { q: "Does Dhreeti Clinic organise health camps or awareness programmes?", a: "Yes. Screening camps and health awareness sessions are held from time to time in the Bhojpur region. For details of upcoming programmes, please call us or message us on WhatsApp." },
        ],
      },
      {
        title: "Check-ups & second opinion",
        items: [
          { q: "Can I get a regular preventive health check-up even if I have no major illness?", a: "Yes. The main purpose of regular check-ups is to catch problems early and avoid complications. Depending on your age, family history and lifestyle, the doctors, Dr. Ganesh Pandey (general medicine) and Dr. Pragya Rajesh (obstetrics and gynecology), can plan the tests you need, such as BP, blood sugar, lipid profile, liver and kidney panel, or women's health tests." },
          { q: "I am already being treated by another doctor or at a hospital in a bigger city. Can I come here for clarification or a second opinion?", a: "Yes. If you want clarity about your medicine doses, side effects, what your test reports mean or your follow-up plan, you are welcome to come for a second opinion. Please bring all earlier prescriptions, discharge summaries and your latest reports." },
          { q: "Does a second opinion mean I will change my existing treatment immediately?", a: "No. A second opinion is meant to clear confusion and help you decide safely. If your current treatment is on the right track, we explain why it should continue. If a test, a dose adjustment or a specialist referral seems necessary, we explain the reason clearly." },
          { q: "How do I stay connected locally if my medicines or follow-up were started elsewhere?", a: "Because we are available locally in Ara (Maulabag, near D.E.O. Office), patients do not have to travel far again and again for vitals checks, ECG, ultrasound and pathology tests, report review and follow-up. You can also call 99015 15300 (or 92797 97955) to coordinate appointments and reports." },
          { q: "Who in the family should have preventive screening, and how often?", a: "It depends on the person's age and risk. For example, if there is a family history of diabetes, hypertension or thyroid problems, regular monitoring is important, and for women, reproductive health, anaemia and age-appropriate screening are given priority. For an exact check-up plan, please consult the doctor in person." },
        ],
      },
    ],
  },
  pf: {
    title: "Share your feedback",
    subtitle: "Tell us how your visit went. It helps us serve you better.",
    intro: "Your feedback opens in WhatsApp and you send it from there. Please do not write medical details.",
    detailsLegend: "Your details (optional)",
    nameLabel: "Name",
    namePh: "Your name",
    mobileLabel: "Mobile number",
    mobilePh: "10-digit mobile number",
    overallTitle: "How was your overall experience?",
    scale: ["Poor", "Fair", "Good", "Very good", "Excellent"],
    aspectsTitle: "Rate these (optional)",
    na: "N/A",
    aspects: {
      staff: "Behaviour of the staff",
      doctor: "Doctor's explanation and care",
      waiting: "Waiting time",
      clean: "Cleanliness",
      services: "Lab and diagnostic services",
    },
    commentsLabel: "Anything else you want to tell us? (optional)",
    commentsPh: "Your suggestions or compliments",
    submit: "Send feedback on WhatsApp",
    err: {
      rating: "Choose a star rating for your overall experience.",
      mobile: "Enter a valid 10-digit mobile number, or leave it blank.",
    },
  },
};

type PageText = typeof en;

const hi: PageText = {
  nav: { guide: "मरीज़ गाइड", faq: "सामान्य प्रश्न", feedback: "फ़ीडबैक", patientFeedback: "मरीज़ फ़ीडबैक", staffFeedback: "स्टाफ़ और डॉक्टर फ़ीडबैक", links: "उपयोगी लिंक" },
  opd: {
    openNow: "OPD अभी खुला है",
    closedNow: "OPD अभी बंद है",
    until5: "शाम 5 बजे तक",
    until12: "दोपहर 12 बजे तक",
    opensToday: "आज सुबह 8 बजे खुलेगा",
    opensTomorrow: "कल सुबह 8 बजे खुलेगा",
  },
  cta: {
    whatsapp: "WhatsApp पर संदेश भेजें",
    call: "अभी कॉल करें",
    appointmentMsg: "नमस्ते, मैं धृति क्लीनिक में अपॉइंटमेंट बुक करना चाहता/चाहती हूँ।",
  },
  site: {
    viewServices: "सभी सेवाएं देखें",
    viewDoctors: "हमारे डॉक्टरों से मिलें",
    aboutLink: "हमारे बारे में और जानें",
    doctorsTitle: "हमारे डॉक्टर",
    doctorsSubtitle: "दो MBBS कंसल्टेंट, एक क्लीनिक: जनरल मेडिसिन और महिला स्वास्थ्य एक ही छत के नीचे।",
    gmSpec: "कंसल्टेंट फ़िज़िशियन · MBBS · NMC पंजीकरण संख्या 106994",
    obSpec: "कंसल्टेंट प्रसूति एवं स्त्री रोग विशेषज्ञ · MBBS · NMC पंजीकरण संख्या 106992",
    careTitle: "करुणामय पारिवारिक देखभाल",
    careDesc: "नवजात शिशु से लेकर बुज़ुर्गों तक — हर मरीज़ का सम्मान के साथ इलाज, ध्यान से सुनना और उसके स्वस्थ होने के सफ़र में साथ देना।",
    contactTitle: "संपर्क करें",
    contactSubtitle: "आइए, कॉल कीजिए या संदेश भेजिए। हमारी टीम मदद के लिए तैयार है।",
    addressLabel: "पता",
    hoursLabel: "समय",
    followLabel: "हमें फ़ॉलो करें",
    aboutTitle: "धृति क्लीनिक के बारे में",
    aboutSubtitle: "मौलाबाग, आरा में एक पारिवारिक क्लीनिक, जो 2022 से विश्वसनीय और किफ़ायती स्वास्थ्य सेवा दे रहा है।",
    stats: [["2022", "स्थापना"], ["7", "दिन OPD, हर हफ़्ते"], ["2", "MBBS डॉक्टर"]],
  },
  homeFeedback: {
    title: "आपकी विज़िट कैसी रही?",
    text: "धृति क्लीनिक में अपने अनुभव के बारे में बताइए। इसमें एक मिनट से भी कम लगता है और इससे हम बेहतर सेवा दे पाते हैं।",
    button: "अपना फ़ीडबैक दें",
    staffButton: "स्टाफ़ और डॉक्टर को रेट करें",
  },
  guide: {
    title: "मरीज़ और आगंतुक गाइड",
    subtitle:
      "धृति क्लीनिक आने से पहले जानने योग्य सब कुछ: समय, क्या साथ लाएँ, विज़िट कैसे होती है और हम तक कैसे पहुँचें।",
    hoursTitle: "OPD का समय",
    hours: [
      ["सोमवार – शुक्रवार", "सुबह 8 – शाम 5 बजे"],
      ["शनिवार और रविवार", "सुबह 8 – दोपहर 12 बजे"],
    ],
    hoursNote: "आपातकाल और अपॉइंटमेंट ज़रूरत के अनुसार देखे जाते हैं।",
    emergencyTitle: "आपातकाल में",
    emergencyText:
      "तुरंत +91 99015 15300 पर कॉल करें। अगर जान को खतरा हो, तो 112 पर कॉल करें या बिना देरी किए नज़दीकी अस्पताल जाएँ।",
    stepsTitle: "आपकी विज़िट कैसे होती है",
    steps: [
      { t: "रिसेप्शन पर पंजीकरण", d: "आपका विवरण हमारे सिस्टम में दर्ज किया जाता है। अगर आपके पास ABHA ID है, तो रिसेप्शन को बताएँ।" },
      { t: "बुनियादी वाइटल्स की जाँच", d: "डॉक्टर से मिलने से पहले हमारा स्टाफ़ आपके बुनियादी वाइटल्स दर्ज करता है।" },
      { t: "डॉक्टर से मिलें", d: "आप डॉ. गणेश पांडेय (फ़िज़िशियन) या डॉ. प्रज्ञा राजेश (स्त्री एवं प्रसूति रोग) से परामर्श लेते हैं।" },
      { t: "ज़रूरत हो तो जाँच", d: "अगर डॉक्टर सलाह दें तो खून का सैंपल या ECG, अल्ट्रासाउंड जैसी जाँच क्लीनिक में की जाती है। हर काउंटर तक हमारा स्टाफ़ आपका मार्गदर्शन करेगा।" },
      { t: "रिपोर्ट की समीक्षा", d: "रिपोर्ट तैयार होने पर आप फ़ॉलो-अप परामर्श के लिए दोबारा डॉक्टर से मिलते हैं।" },
      { t: "दवाइयाँ, अगर लिखी गई हों", d: "डॉक्टर द्वारा लिखी दवाइयाँ, अगर आप क्लीनिक से लेना चाहें तो, यहाँ से ले सकते हैं।" },
    ],
    bringTitle: "साथ क्या लाएँ",
    bring: [
      "आधार कार्ड और आधार से जुड़ा मोबाइल नंबर",
      "ABHA ID, अगर आपके पास है",
      "पुरानी पर्ची, रिपोर्ट और स्कैन",
      "जो दवाइयाँ अभी चल रही हैं, या उनके पत्ते",
      "परिवार का एक सदस्य, अगर आप बुज़ुर्ग, गर्भवती या अस्वस्थ हैं",
    ],
    facilitiesTitle: "क्लीनिक की सुविधाएँ",
    facilities: [
      { t: "जनरल मेडिसिन", d: "सभी आयु वर्ग के लिए फ़ैमिली मेडिसिन और प्राथमिक देखभाल।" },
      { t: "स्त्री एवं प्रसूति रोग", d: "महिलाओं का स्वास्थ्य और मातृत्व देखभाल।" },
      { t: "अल्ट्रासाउंड", d: "डॉ. प्रज्ञा राजेश द्वारा की जाने वाली अल्ट्रासाउंड जाँच।" },
      { t: "पैथोलॉजी", d: "खून, पेशाब और अन्य लैब जाँच।" },
      { t: "ECG", d: "दिल की जाँच क्लीनिक में ही।" },
      { t: "डे केयर", d: "क्लीनिक में डे केयर सुविधा।" },
    ],
    visitorsTitle: "आगंतुकों और साथ आए लोगों के लिए",
    visitors: [
      "कृपया प्रतीक्षा क्षेत्र में शांति और सफ़ाई बनाए रखें।",
      "कहाँ जाना है, यह न पता हो तो रिसेप्शन या मरीज़ मार्गदर्शन स्टाफ़ से पूछें।",
      "एक मरीज़ के साथ कितने लोग रुक सकते हैं, इस बारे में स्टाफ़ के निर्देश मानें।",
      "सुरक्षा और पार्किंग स्टाफ़ प्रवेश द्वार पर आपकी मदद के लिए मौजूद है।",
    ],
    findTitle: "हमसे मिलें",
    mapLink: "Google Maps में खोलें",
    phoneLabel: "फ़ोन",
    emailLabel: "ईमेल",
    ctaTitle: "अपॉइंटमेंट चाहिए?",
    ctaText: "हमें संदेश भेजें या कॉल करें, हमारी टीम आपका मार्गदर्शन करेगी।",
  },
  faq: {
    title: "अक्सर पूछे जाने वाले प्रश्न",
    subtitle: "समय, अपॉइंटमेंट, सेवाओं और अन्य बातों के त्वरित जवाब।",
    searchPh: "प्रश्न खोजें",
    empty: "आपकी खोज से कोई प्रश्न नहीं मिला। हमें WhatsApp पर संदेश भेजें, हम मदद करेंगे।",
    moreTitle: "जवाब नहीं मिला?",
    moreText: "हमें WhatsApp पर संदेश भेजें, हमारी टीम जवाब देगी।",
    groups: [
      {
        title: "क्लीनिक, डॉक्टर और समय",
        items: [
          { q: "OPD का समय क्या है?", a: "OPD सोमवार से शुक्रवार सुबह 8 से शाम 5 बजे तक, और शनिवार-रविवार सुबह 8 से दोपहर 12 बजे तक खुला रहता है। आपातकाल और अपॉइंटमेंट ज़रूरत के अनुसार देखे जाते हैं।" },
          { q: "क्लीनिक कहाँ है?", a: "डी.ई.ओ. कार्यालय के पास, मौलाबाग, आरा, भोजपुर, बिहार 802301। मरीज़ गाइड पेज से लोकेशन Google Maps में खोल सकते हैं।" },
          { q: "क्लीनिक में कौन से डॉक्टर उपलब्ध हैं?", a: "डॉ. गणेश पांडेय कंसल्टेंट फ़िज़िशियन (जनरल मेडिसिन) हैं और डॉ. प्रज्ञा राजेश कंसल्टेंट प्रसूति एवं स्त्री रोग विशेषज्ञ हैं। दोनों MBBS डॉक्टर हैं। जनरल मेडिसिन और स्त्री एवं प्रसूति रोग, दोनों में OPD परामर्श और ज़रूरी शुरुआती जाँच उपलब्ध हैं।" },
        ],
      },
      {
        title: "अपॉइंटमेंट और आपकी विज़िट",
        items: [
          { q: "अपॉइंटमेंट कैसे बुक करें?", a: "हमें +91 99015 15300 या +91 92797 97955 पर कॉल करें, या +91 99015 15300 पर WhatsApp संदेश भेजें। हमारी टीम आपका मार्गदर्शन करेगी।" },
          { q: "क्लीनिक आते समय क्या साथ लाएँ?", a: "कृपया अपना आधार कार्ड और आधार से जुड़ा मोबाइल नंबर साथ लाएँ। अगर पहले की जाँच रिपोर्ट, डिस्चार्ज समरी या पुरानी पर्चियाँ हैं, तो उन्हें भी डॉक्टर को दिखाएँ।" },
          { q: "एक विज़िट कदम-दर-कदम कैसे होती है?", a: "1) पंजीकरण और ज़रूरी विवरण, 2) वाइटल्स की जाँच, 3) डॉक्टर से परामर्श, 4) ज़रूरत हो तो खून का सैंपल या अन्य जाँच, 5) रिपोर्ट आने के बाद दोबारा परामर्श, और 6) ज़रूरत हो तो लिखी हुई दवाइयाँ लेना।" },
        ],
      },
      {
        title: "जाँच, सेवाएँ और घर से सैंपल",
        items: [
          { q: "कौन सी सेवाएँ और जाँच उपलब्ध हैं?", a: "जनरल मेडिसिन, स्त्री एवं प्रसूति रोग, अल्ट्रासाउंड (डॉ. प्रज्ञा राजेश द्वारा), पैथोलॉजी, ECG और डे केयर सुविधा।" },
          { q: "क्या घर से सैंपल कलेक्शन की सुविधा है?", a: "हाँ, जो मरीज़ क्लीनिक नहीं आ सकते, जैसे बुज़ुर्ग, उनके लिए इलाके के अनुसार घर से सैंपल लेने की व्यवस्था की जा सकती है। बुकिंग के समय उपलब्धता की पुष्टि कर लें।" },
          { q: "क्या ब्लड टेस्ट से पहले खाली पेट रहना ज़रूरी है?", a: "फ़ास्टिंग ब्लड शुगर, लिपिड प्रोफ़ाइल या डॉक्टर के बताए किसी भी पैनल के लिए आम तौर पर 8 से 12 घंटे खाली पेट रहना पड़ता है। सादा पानी पीने की अनुमति हो सकती है। सैंपल देने से पहले लैब या डॉक्टर से सही निर्देश पक्का कर लें।" },
          { q: "क्या क्लीनिक में सरकारी TB कार्यक्रम चलता है?", a: "हाँ। क्लीनिक सरकारी TB कार्यक्रम में भाग लेता है, जिसमें मरीज़ों को डायरेक्ट बेनिफ़िट ट्रांसफ़र की सहायता भी शामिल है। विवरण के लिए रिसेप्शन पर पूछें।" },
          { q: "क्या आप दिल की समस्या वाले मरीज़ों को देखते हैं?", a: "हाँ, हम दिल से जुड़ी शिकायतों वाले मरीज़ों को देखते हैं और ECG क्लीनिक में होती है। सीने में दर्द या अचानक साँस फूलने को आपातकाल मानें: +91 99015 15300 पर कॉल करें, या 112 पर कॉल करें या नज़दीकी अस्पताल जाएँ।" },
        ],
      },
      {
        title: "दवाइयाँ",
        items: [
          { q: "क्या क्लीनिक में लिखी गई दवाइयाँ क्लीनिक से ही मिल सकती हैं?", a: "मरीज़ों की सुविधा के लिए क्लीनिक में लिखी गई दवाइयाँ यहीं उपलब्ध कराई जाती हैं, ताकि उन्हें इधर-उधर न जाना पड़े। जो मरीज़ ज़रूरतमंद हैं, जैसे बुज़ुर्ग, बिस्तर पर रहने वाले या वे लोग जो अकेले रहते हैं और परिवार के सदस्य बाहर हैं, उनके लिए हमारी टीम घर पर दवाइयाँ पहुँचाती है। इसके लिए कृपया क्लीनिक को कॉल करें।" },
          { q: "क्या बिना पर्ची के एंटीबायोटिक या विशेष दवाइयाँ दी जाती हैं?", a: "नहीं। सुरक्षित इलाज और एंटीबायोटिक प्रतिरोध से बचाव के लिए दवाइयाँ केवल पंजीकृत डॉक्टर की पर्ची पर ही दी जाती हैं।" },
        ],
      },
      {
        title: "नियम और आपातकाल",
        items: [
          { q: "क्लीनिक परिसर में किन नियमों का पालन करना ज़रूरी है?", a: "धृति क्लीनिक पूरी तरह तंबाकू-मुक्त और शराब-मुक्त परिसर है। मरीज़ों और उनके साथ आए लोगों से अनुरोध है कि परिसर के अंदर खैनी, गुटखा, तंबाकू या किसी भी नशीले पदार्थ का सेवन न करें।" },
          { q: "गंभीर आपातकाल (\"गोल्डन ऑवर\") में क्या करना चाहिए?", a: "सीने में तेज़ दर्द, साँस फूलना, स्ट्रोक के लक्षण या गंभीर चोट में समय न गँवाएँ। तुरंत नज़दीकी इमरजेंसी या ट्रॉमा सेंटर जाएँ या 112 पर कॉल करें। जहाँ ज़रूरत हो, हमारी टीम शुरुआती आकलन और उच्च स्तर की देखभाल के लिए रेफ़रल में मार्गदर्शन दे सकती है।" },
        ],
      },
      {
        title: "रिकॉर्ड, कैंप और फ़ीडबैक",
        items: [
          { q: "क्या OPD पंजीकरण ABHA से जुड़ा है?", a: "हाँ। अगर आपके पास ABHA ID है तो साथ लाएँ और रिसेप्शन को बताएँ।" },
          { q: "अपना फ़ीडबैक कैसे दें?", a: "मेन्यू या फ़ुटर से फ़ीडबैक दें पेज खोलें। आपका फ़ीडबैक WhatsApp में खुलेगा और आप वहीं से भेजेंगे।" },
          { q: "क्या धृति क्लीनिक हेल्थ कैंप या जागरूकता कार्यक्रम आयोजित करता है?", a: "हाँ, भोजपुर क्षेत्र में समय-समय पर स्क्रीनिंग कैंप और स्वास्थ्य जागरूकता सत्र आयोजित किए जाते हैं। आगामी कार्यक्रमों की जानकारी के लिए हमें कॉल करें या WhatsApp पर संदेश भेजें।" },
        ],
      },
      {
        title: "स्वास्थ्य जाँच और सेकंड ओपिनियन",
        items: [
          { q: "क्या बिना किसी बड़ी बीमारी के भी रेगुलर प्रिवेंटिव हेल्थ चेकअप कराया जा सकता है?", a: "हाँ, नियमित स्वास्थ्य जाँच का मुख्य उद्देश्य बीमारी को शुरुआती चरण में पकड़ना और जटिलताओं से बचना है। उम्र, पारिवारिक इतिहास और जीवनशैली के आधार पर डॉ. गणेश पांडेय (जनरल मेडिसिन) और डॉ. प्रज्ञा राजेश (स्त्री एवं प्रसूति रोग) के परामर्श से BP, ब्लड शुगर, लिपिड प्रोफ़ाइल, लिवर/किडनी पैनल या महिला स्वास्थ्य से जुड़ी ज़रूरी जाँचों की योजना बनाई जा सकती है।" },
          { q: "मेरा इलाज पहले से किसी दूसरे डॉक्टर या बड़े शहर के अस्पताल में चल रहा है, क्या मैं यहाँ क्लेरिफ़िकेशन या सेकंड ओपिनियन के लिए आ सकता हूँ?", a: "हाँ, अगर आपको अपनी दवाओं की डोज़, साइड-इफ़ेक्ट, जाँच रिपोर्ट के अर्थ या आगे के फ़ॉलो-अप को लेकर स्पष्टता चाहिए, तो आप सेकंड ओपिनियन के लिए आ सकते हैं। बेहतर होगा कि पिछली सभी पर्चियाँ, डिस्चार्ज समरी और लेटेस्ट रिपोर्ट साथ लाएँ।" },
          { q: "क्या सेकंड ओपिनियन का मतलब यह है कि मैं अपना पुराना इलाज तुरंत बदल दूँगा?", a: "नहीं। सेकंड ओपिनियन का उद्देश्य भ्रम दूर करना और सुरक्षित निर्णय लेना है। जहाँ आपका मौजूदा उपचार सही दिशा में है, वहाँ उसी की निरंतरता समझाई जाती है; और अगर किसी जाँच, डोज़ समायोजन या विशेषज्ञ रेफ़रल की ज़रूरत दिखे, तो उसका साफ़ कारण बताया जाता है।" },
          { q: "बाहर से शुरू हुई दवाओं या फ़ॉलो-अप के बीच में लोकल कनेक्टिविटी कैसे बनी रहती है?", a: "आरा (मौलाबाग, डी.ई.ओ. कार्यालय के पास) में स्थानीय स्तर पर उपलब्धता होने से मरीज़ों को वाइटल्स की जाँच, ECG/USG/पैथोलॉजी जाँच, रिपोर्ट रिव्यू और फ़ॉलो-अप के लिए बार-बार दूर नहीं जाना पड़ता। साथ ही 99015 15300 (या 92797 97955) के माध्यम से अपॉइंटमेंट और रिपोर्ट कोऑर्डिनेशन आसान रहता है।" },
          { q: "परिवार में किसे किस अंतराल पर प्रिवेंटिव स्क्रीनिंग पर ध्यान देना चाहिए?", a: "यह व्यक्ति की उम्र और जोखिम पर निर्भर करता है। जैसे परिवार में डायबिटीज़, हाइपरटेंशन या थायरॉइड का इतिहास हो तो नियमित मॉनिटरिंग ज़रूरी होती है, और महिलाओं में प्रजनन स्वास्थ्य, एनीमिया व उम्र के अनुसार स्क्रीनिंग को प्राथमिकता दी जाती है। सही चेकअप योजना के लिए डॉक्टर से व्यक्तिगत परामर्श लें।" },
        ],
      },
    ],
  },
  pf: {
    title: "अपना फ़ीडबैक दें",
    subtitle: "बताइए कि आपकी विज़िट कैसी रही। इससे हम बेहतर सेवा दे पाते हैं।",
    intro: "आपका फ़ीडबैक WhatsApp में खुलेगा और आप वहीं से भेजेंगे। कृपया चिकित्सा संबंधी विवरण न लिखें।",
    detailsLegend: "आपका विवरण (वैकल्पिक)",
    nameLabel: "नाम",
    namePh: "आपका नाम",
    mobileLabel: "मोबाइल नंबर",
    mobilePh: "10 अंकों का मोबाइल नंबर",
    overallTitle: "आपका कुल मिलाकर अनुभव कैसा रहा?",
    scale: ["खराब", "ठीक-ठाक", "अच्छा", "बहुत अच्छा", "उत्कृष्ट"],
    aspectsTitle: "इन्हें रेट करें (वैकल्पिक)",
    na: "लागू नहीं",
    aspects: {
      staff: "स्टाफ़ का व्यवहार",
      doctor: "डॉक्टर की समझाने की शैली और देखभाल",
      waiting: "प्रतीक्षा का समय",
      clean: "साफ़-सफ़ाई",
      services: "लैब और जाँच सेवाएँ",
    },
    commentsLabel: "और कुछ बताना चाहें? (वैकल्पिक)",
    commentsPh: "आपके सुझाव या सराहना",
    submit: "WhatsApp पर फ़ीडबैक भेजें",
    err: {
      rating: "कुल अनुभव के लिए स्टार रेटिंग चुनें।",
      mobile: "सही 10 अंकों का मोबाइल नंबर लिखें, या खाली छोड़ दें।",
    },
  },
};

const ur: PageText = {
  nav: { guide: "مریض گائیڈ", faq: "عام سوالات", feedback: "فیڈبیک", patientFeedback: "مریض فیڈبیک", staffFeedback: "اسٹاف اور ڈاکٹر فیڈبیک", links: "اہم لنکس" },
  opd: {
    openNow: "او پی ڈی ابھی کھلی ہے",
    closedNow: "او پی ڈی ابھی بند ہے",
    until5: "شام 5 بجے تک",
    until12: "دوپہر 12 بجے تک",
    opensToday: "آج صبح 8 بجے کھلے گی",
    opensTomorrow: "کل صبح 8 بجے کھلے گی",
  },
  cta: {
    whatsapp: "WhatsApp پر پیغام بھیجیں",
    call: "ابھی کال کریں",
    appointmentMsg: "السلام علیکم، میں دھریتی کلینک میں اپوائنٹمنٹ بک کرنا چاہتا/چاہتی ہوں۔",
  },
  site: {
    viewServices: "تمام خدمات دیکھیں",
    viewDoctors: "ہمارے ڈاکٹروں سے ملیں",
    aboutLink: "ہمارے بارے میں مزید جانیں",
    doctorsTitle: "ہمارے ڈاکٹر",
    doctorsSubtitle: "دو MBBS کنسلٹنٹ، ایک کلینک: جنرل میڈیسن اور خواتین کی صحت ایک ہی چھت کے نیچے۔",
    gmSpec: "کنسلٹنٹ فزیشن · MBBS · NMC رجسٹریشن نمبر 106994",
    obSpec: "کنسلٹنٹ ماہرِ زچگی و امراضِ نسواں · MBBS · NMC رجسٹریشن نمبر 106992",
    careTitle: "ہمدردانہ خاندانی دیکھ بھال",
    careDesc: "نوزائیدہ بچوں سے لے کر بزرگوں تک — ہر مریض کے ساتھ عزت سے پیش آنا، توجہ سے سننا اور صحت یابی کے سفر میں ساتھ دینا۔",
    contactTitle: "رابطہ کریں",
    contactSubtitle: "تشریف لائیں، کال کریں یا پیغام بھیجیں۔ ہماری ٹیم مدد کے لیے حاضر ہے۔",
    addressLabel: "پتہ",
    hoursLabel: "اوقات",
    followLabel: "ہمیں فالو کریں",
    aboutTitle: "دھریتی کلینک کے بارے میں",
    aboutSubtitle: "مولا باغ، آرا میں ایک خاندانی کلینک، جو 2022 سے قابلِ اعتماد اور سستی صحت کی خدمات فراہم کر رہا ہے۔",
    stats: [["2022", "قیام"], ["7", "دن او پی ڈی، ہر ہفتے"], ["2", "MBBS ڈاکٹر"]],
  },
  homeFeedback: {
    title: "آپ کی وزٹ کیسی رہی؟",
    text: "دھریتی کلینک میں اپنے تجربے کے بارے میں بتائیں۔ اس میں ایک منٹ سے بھی کم لگتا ہے اور اس سے ہم بہتر خدمت کر پاتے ہیں۔",
    button: "اپنا فیڈبیک دیں",
    staffButton: "اسٹاف اور ڈاکٹر کو ریٹ کریں",
  },
  guide: {
    title: "مریض اور ملاقاتی گائیڈ",
    subtitle:
      "دھریتی کلینک آنے سے پہلے جاننے کی ہر بات: اوقات، ساتھ کیا لائیں، وزٹ کیسے ہوتی ہے اور ہم تک کیسے پہنچیں۔",
    hoursTitle: "او پی ڈی کے اوقات",
    hours: [
      ["پیر – جمعہ", "صبح 8 – شام 5 بجے"],
      ["ہفتہ اور اتوار", "صبح 8 – دوپہر 12 بجے"],
    ],
    hoursNote: "ایمرجنسی اور اپوائنٹمنٹ ضرورت کے مطابق دیکھے جاتے ہیں۔",
    emergencyTitle: "ایمرجنسی میں",
    emergencyText:
      "فوراً +91 99015 15300 پر کال کریں۔ اگر جان کو خطرہ ہو تو 112 پر کال کریں یا بغیر تاخیر قریبی اسپتال جائیں۔",
    stepsTitle: "آپ کی وزٹ کیسے ہوتی ہے",
    steps: [
      { t: "ریسپشن پر رجسٹریشن", d: "آپ کی تفصیلات ہمارے سسٹم میں درج کی جاتی ہیں۔ اگر آپ کے پاس ABHA ID ہے تو ریسپشن کو بتائیں۔" },
      { t: "بنیادی وائٹلز کی جانچ", d: "ڈاکٹر سے ملنے سے پہلے ہمارا اسٹاف آپ کے بنیادی وائٹلز درج کرتا ہے۔" },
      { t: "ڈاکٹر سے ملیں", d: "آپ ڈاکٹر گنیش پانڈے (فزیشن) یا ڈاکٹر پرگیہ راجیش (زچہ و بچہ اور امراضِ نسواں) سے مشورہ لیتے ہیں۔" },
      { t: "ضرورت ہو تو ٹیسٹ", d: "اگر ڈاکٹر مشورہ دیں تو خون کا نمونہ یا ECG، الٹراساؤنڈ جیسے ٹیسٹ کلینک میں کیے جاتے ہیں۔ ہر کاؤنٹر تک ہمارا اسٹاف آپ کی رہنمائی کرے گا۔" },
      { t: "رپورٹس کا جائزہ", d: "رپورٹس تیار ہونے پر آپ فالو اپ مشورے کے لیے دوبارہ ڈاکٹر سے ملتے ہیں۔" },
      { t: "دوائیں، اگر تجویز کی گئی ہوں", d: "ڈاکٹر کی تجویز کردہ دوائیں، اگر آپ کلینک سے لینا چاہیں تو، یہاں سے لے سکتے ہیں۔" },
    ],
    bringTitle: "ساتھ کیا لائیں",
    bring: [
      "آدھار کارڈ اور آدھار سے جڑا موبائل نمبر",
      "ABHA ID، اگر آپ کے پاس ہے",
      "پرانے نسخے، رپورٹس اور اسکین",
      "جو دوائیں اب لے رہے ہیں، یا ان کے پتے",
      "گھر کا کوئی فرد، اگر آپ بزرگ، حاملہ یا بیمار ہیں",
    ],
    facilitiesTitle: "کلینک کی سہولیات",
    facilities: [
      { t: "جنرل میڈیسن", d: "ہر عمر کے لیے فیملی میڈیسن اور بنیادی نگہداشت۔" },
      { t: "زچہ و بچہ اور امراضِ نسواں", d: "خواتین کی صحت اور زچگی کی دیکھ بھال۔" },
      { t: "الٹراساؤنڈ", d: "ڈاکٹر پرگیہ راجیش کے زیرِ نگرانی الٹراساؤنڈ اسکین۔" },
      { t: "پیتھالوجی", d: "خون، پیشاب اور دیگر لیب ٹیسٹ۔" },
      { t: "ECG", d: "دل کی جانچ کلینک ہی میں۔" },
      { t: "ڈے کیئر", d: "کلینک میں ڈے کیئر کی سہولت۔" },
    ],
    visitorsTitle: "ملاقاتیوں اور ساتھ آنے والوں کے لیے",
    visitors: [
      "براہِ کرم انتظار گاہ میں خاموشی اور صفائی رکھیں۔",
      "کہاں جانا ہے یہ معلوم نہ ہو تو ریسپشن یا مریضوں کی رہنمائی کے اسٹاف سے پوچھیں۔",
      "ایک مریض کے ساتھ کتنے افراد رک سکتے ہیں، اس بارے میں اسٹاف کی ہدایت پر عمل کریں۔",
      "سیکیورٹی اور پارکنگ کا اسٹاف داخلی دروازے پر آپ کی مدد کے لیے موجود ہے۔",
    ],
    findTitle: "ہم سے ملیں",
    mapLink: "Google Maps میں کھولیں",
    phoneLabel: "فون",
    emailLabel: "ای میل",
    ctaTitle: "اپوائنٹمنٹ چاہیے؟",
    ctaText: "ہمیں پیغام بھیجیں یا کال کریں، ہماری ٹیم آپ کی رہنمائی کرے گی۔",
  },
  faq: {
    title: "اکثر پوچھے جانے والے سوالات",
    subtitle: "اوقات، اپوائنٹمنٹ، خدمات اور دیگر باتوں کے فوری جواب۔",
    searchPh: "سوالات تلاش کریں",
    empty: "آپ کی تلاش سے کوئی سوال نہیں ملا۔ ہمیں WhatsApp پر پیغام بھیجیں، ہم مدد کریں گے۔",
    moreTitle: "جواب نہیں ملا؟",
    moreText: "ہمیں WhatsApp پر پیغام بھیجیں، ہماری ٹیم جواب دے گی۔",
    groups: [
      {
        title: "کلینک، ڈاکٹر اور اوقات",
        items: [
          { q: "او پی ڈی کے اوقات کیا ہیں؟", a: "او پی ڈی پیر سے جمعہ صبح 8 سے شام 5 بجے تک، اور ہفتہ و اتوار صبح 8 سے دوپہر 12 بجے تک کھلی رہتی ہے۔ ایمرجنسی اور اپوائنٹمنٹ ضرورت کے مطابق دیکھے جاتے ہیں۔" },
          { q: "کلینک کہاں ہے؟", a: "ڈی.ای.او. آفس کے قریب، مولا باغ، آرا، بھوجپور، بہار 802301۔ مریض گائیڈ کے صفحے سے لوکیشن Google Maps میں کھول سکتے ہیں۔" },
          { q: "کلینک میں کون سے ڈاکٹر دستیاب ہیں؟", a: "ڈاکٹر گنیش پانڈے کنسلٹنٹ فزیشن (جنرل میڈیسن) ہیں اور ڈاکٹر پرگیہ راجیش کنسلٹنٹ ماہرِ زچگی و امراضِ نسواں ہیں۔ دونوں MBBS ڈاکٹر ہیں۔ جنرل میڈیسن اور زچہ و بچہ و امراضِ نسواں، دونوں میں او پی ڈی مشورہ اور ضروری ابتدائی جانچ دستیاب ہیں۔" },
        ],
      },
      {
        title: "اپوائنٹمنٹ اور آپ کی وزٹ",
        items: [
          { q: "اپوائنٹمنٹ کیسے بک کریں؟", a: "ہمیں +91 99015 15300 یا +91 92797 97955 پر کال کریں، یا +91 99015 15300 پر WhatsApp پیغام بھیجیں۔ ہماری ٹیم آپ کی رہنمائی کرے گی۔" },
          { q: "کلینک آتے وقت کیا ساتھ لائیں؟", a: "براہِ کرم اپنا آدھار کارڈ اور آدھار سے جڑا موبائل نمبر ساتھ لائیں۔ اگر پہلے کی جانچ رپورٹس، ڈسچارج سمری یا پرانے نسخے ہیں تو انہیں بھی ڈاکٹر کو دکھائیں۔" },
          { q: "وزٹ مرحلہ وار کیسے ہوتی ہے؟", a: "1) رجسٹریشن اور ضروری تفصیلات، 2) وائٹلز کی جانچ، 3) ڈاکٹر سے مشورہ، 4) ضرورت ہو تو خون کا نمونہ یا دیگر ٹیسٹ، 5) رپورٹ آنے کے بعد دوبارہ مشورہ، اور 6) ضرورت ہو تو تجویز کردہ دوائیں لینا۔" },
        ],
      },
      {
        title: "ٹیسٹ، خدمات اور گھر سے نمونہ",
        items: [
          { q: "کون سی خدمات اور ٹیسٹ دستیاب ہیں؟", a: "جنرل میڈیسن، زچہ و بچہ اور امراضِ نسواں، الٹراساؤنڈ (ڈاکٹر پرگیہ راجیش کے زیرِ نگرانی)، پیتھالوجی، ECG اور ڈے کیئر کی سہولت۔" },
          { q: "کیا گھر سے نمونہ لینے کی سہولت ہے؟", a: "جی ہاں، جو مریض کلینک نہیں آ سکتے، جیسے بزرگ، ان کے لیے علاقے کے مطابق گھر سے نمونہ لینے کا انتظام کیا جا سکتا ہے۔ بکنگ کے وقت دستیابی کی تصدیق کر لیں۔" },
          { q: "کیا خون کے ٹیسٹ سے پہلے خالی پیٹ رہنا ضروری ہے؟", a: "فاسٹنگ بلڈ شوگر، لپڈ پروفائل یا ڈاکٹر کے بتائے ہوئے کسی بھی پینل کے لیے عموماً 8 سے 12 گھنٹے خالی پیٹ رہنا پڑتا ہے۔ سادہ پانی کی اجازت ہو سکتی ہے۔ نمونہ دینے سے پہلے لیب یا ڈاکٹر سے درست ہدایات کی تصدیق کر لیں۔" },
          { q: "کیا کلینک میں سرکاری TB پروگرام چلتا ہے؟", a: "جی ہاں۔ کلینک سرکاری TB پروگرام میں شامل ہے، جس میں مریضوں کو ڈائریکٹ بینیفٹ ٹرانسفر کی معاونت بھی شامل ہے۔ تفصیلات کے لیے ریسپشن پر پوچھیں۔" },
          { q: "کیا آپ دل کے مسائل والے مریضوں کو دیکھتے ہیں؟", a: "جی ہاں، ہم دل سے متعلق شکایات والے مریضوں کو دیکھتے ہیں اور ECG کلینک میں ہوتی ہے۔ سینے میں درد یا اچانک سانس پھولنے کو ایمرجنسی سمجھیں: +91 99015 15300 پر کال کریں، یا 112 پر کال کریں یا قریبی اسپتال جائیں۔" },
        ],
      },
      {
        title: "دوائیں",
        items: [
          { q: "کیا کلینک میں تجویز کی گئی دوائیں کلینک ہی سے مل سکتی ہیں؟", a: "مریضوں کی سہولت کے لیے کلینک میں تجویز کی گئی دوائیں یہیں فراہم کی جاتی ہیں، تاکہ انہیں اِدھر اُدھر نہ جانا پڑے۔ جو مریض ضرورت مند ہیں، جیسے بزرگ، بستر پر رہنے والے، یا وہ لوگ جو اکیلے رہتے ہیں اور گھر والے باہر ہیں، ان کے لیے ہماری ٹیم گھر پر دوائیں پہنچاتی ہے۔ اس کے لیے براہِ کرم کلینک کو کال کریں۔" },
          { q: "کیا بغیر نسخے کے اینٹی بائیوٹک یا خصوصی دوائیں دی جاتی ہیں؟", a: "نہیں۔ محفوظ علاج اور اینٹی بائیوٹک مزاحمت سے بچاؤ کے لیے دوائیں صرف رجسٹرڈ ڈاکٹر کے نسخے پر دی جاتی ہیں۔" },
        ],
      },
      {
        title: "اصول اور ایمرجنسی",
        items: [
          { q: "کلینک کے احاطے میں کن اصولوں پر عمل ضروری ہے؟", a: "دھریتی کلینک مکمل طور پر تمباکو سے پاک اور شراب سے پاک احاطہ ہے۔ مریضوں اور ان کے ساتھ آنے والوں سے گزارش ہے کہ احاطے کے اندر کھینی، گٹکھا، تمباکو یا کسی بھی نشہ آور چیز کا استعمال نہ کریں۔" },
          { q: "سنگین ایمرجنسی (\"گولڈن آور\") میں کیا کرنا چاہیے؟", a: "سینے میں شدید درد، سانس پھولنا، اسٹروک کی علامات یا شدید چوٹ میں وقت ضائع نہ کریں۔ فوراً قریبی ایمرجنسی یا ٹراما سینٹر جائیں یا 112 پر کال کریں۔ جہاں ضرورت ہو، ہماری ٹیم ابتدائی جائزے اور اعلیٰ سطح کی دیکھ بھال کے لیے ریفرل میں رہنمائی دے سکتی ہے۔" },
        ],
      },
      {
        title: "ریکارڈ، کیمپ اور فیڈبیک",
        items: [
          { q: "کیا او پی ڈی رجسٹریشن ABHA سے جڑی ہے؟", a: "جی ہاں۔ اگر آپ کے پاس ABHA ID ہے تو ساتھ لائیں اور ریسپشن کو بتائیں۔" },
          { q: "اپنا فیڈبیک کیسے دوں؟", a: "مینو یا فوٹر سے فیڈبیک دیں کا صفحہ کھولیں۔ آپ کا فیڈبیک WhatsApp میں کھلے گا اور آپ وہیں سے بھیجیں گے۔" },
          { q: "کیا دھریتی کلینک ہیلتھ کیمپ یا آگاہی پروگرام منعقد کرتا ہے؟", a: "جی ہاں، بھوجپور علاقے میں وقتاً فوقتاً اسکریننگ کیمپ اور صحت سے متعلق آگاہی سیشن منعقد کیے جاتے ہیں۔ آنے والے پروگراموں کی معلومات کے لیے ہمیں کال کریں یا WhatsApp پر پیغام بھیجیں۔" },
        ],
      },
      {
        title: "صحت کی جانچ اور سیکنڈ اوپینین",
        items: [
          { q: "کیا کسی بڑی بیماری کے بغیر بھی باقاعدہ پریوینٹو ہیلتھ چیک اپ کرایا جا سکتا ہے؟", a: "جی ہاں، باقاعدہ صحت جانچ کا مقصد بیماری کو ابتدائی مرحلے میں پکڑنا اور پیچیدگیوں سے بچنا ہے۔ عمر، خاندانی تاریخ اور طرزِ زندگی کی بنیاد پر ڈاکٹر گنیش پانڈے (جنرل میڈیسن) اور ڈاکٹر پرگیہ راجیش (زچہ و بچہ و امراضِ نسواں) کے مشورے سے BP، بلڈ شوگر، لپڈ پروفائل، لیور/کڈنی پینل یا خواتین کی صحت سے متعلق ضروری جانچوں کا منصوبہ بنایا جا سکتا ہے۔" },
          { q: "میرا علاج پہلے سے کسی اور ڈاکٹر یا بڑے شہر کے اسپتال میں چل رہا ہے، کیا میں یہاں وضاحت یا سیکنڈ اوپینین کے لیے آ سکتا ہوں؟", a: "جی ہاں، اگر آپ کو اپنی دواؤں کی خوراک، مضر اثرات، جانچ رپورٹ کے مطلب یا آگے کے فالو اپ کے بارے میں وضاحت چاہیے تو آپ سیکنڈ اوپینین کے لیے آ سکتے ہیں۔ بہتر ہوگا کہ پچھلے تمام نسخے، ڈسچارج سمری اور تازہ ترین رپورٹس ساتھ لائیں۔" },
          { q: "کیا سیکنڈ اوپینین کا مطلب یہ ہے کہ میں اپنا پرانا علاج فوراً بدل دوں گا؟", a: "نہیں۔ سیکنڈ اوپینین کا مقصد الجھن دور کرنا اور محفوظ فیصلہ لینا ہے۔ جہاں آپ کا موجودہ علاج درست سمت میں ہو، وہاں اسی کو جاری رکھنے کی وجہ سمجھائی جاتی ہے؛ اور اگر کسی جانچ، خوراک میں تبدیلی یا ماہر کے پاس ریفرل کی ضرورت نظر آئے تو اس کی واضح وجہ بتائی جاتی ہے۔" },
          { q: "باہر سے شروع ہوئی دواؤں یا فالو اپ کے دوران مقامی رابطہ کیسے برقرار رہتا ہے؟", a: "آرا (مولا باغ، ڈی.ای.او. آفس کے قریب) میں مقامی سطح پر دستیابی ہونے سے مریضوں کو وائٹلز کی جانچ، ECG/USG/پیتھالوجی ٹیسٹ، رپورٹ کے جائزے اور فالو اپ کے لیے بار بار دور نہیں جانا پڑتا۔ ساتھ ہی 99015 15300 (یا 92797 97955) کے ذریعے اپوائنٹمنٹ اور رپورٹ کی ہم آہنگی آسان رہتی ہے۔" },
          { q: "خاندان میں کس کو کس وقفے سے پریوینٹو اسکریننگ پر توجہ دینی چاہیے؟", a: "یہ فرد کی عمر اور خطرے پر منحصر ہے۔ مثلاً خاندان میں ذیابیطس، ہائی بلڈ پریشر یا تھائیرائیڈ کی تاریخ ہو تو باقاعدہ نگرانی ضروری ہوتی ہے، اور خواتین میں تولیدی صحت، خون کی کمی اور عمر کے مطابق اسکریننگ کو ترجیح دی جاتی ہے۔ درست چیک اپ منصوبے کے لیے ڈاکٹر سے ذاتی مشورہ لیں۔" },
        ],
      },
    ],
  },
  pf: {
    title: "اپنا فیڈبیک دیں",
    subtitle: "بتائیں کہ آپ کی وزٹ کیسی رہی۔ اس سے ہم بہتر خدمت کر پاتے ہیں۔",
    intro: "آپ کا فیڈبیک WhatsApp میں کھلے گا اور آپ وہیں سے بھیجیں گے۔ براہِ کرم طبی تفصیلات نہ لکھیں۔",
    detailsLegend: "آپ کی تفصیلات (اختیاری)",
    nameLabel: "نام",
    namePh: "آپ کا نام",
    mobileLabel: "موبائل نمبر",
    mobilePh: "10 ہندسوں کا موبائل نمبر",
    overallTitle: "آپ کا مجموعی تجربہ کیسا رہا؟",
    scale: ["خراب", "مناسب", "اچھا", "بہت اچھا", "بہترین"],
    aspectsTitle: "ان کو ریٹ کریں (اختیاری)",
    na: "لاگو نہیں",
    aspects: {
      staff: "اسٹاف کا رویہ",
      doctor: "ڈاکٹر کی وضاحت اور دیکھ بھال",
      waiting: "انتظار کا وقت",
      clean: "صفائی",
      services: "لیب اور جانچ کی خدمات",
    },
    commentsLabel: "اور کچھ بتانا چاہیں؟ (اختیاری)",
    commentsPh: "آپ کی تجاویز یا تعریف",
    submit: "WhatsApp پر فیڈبیک بھیجیں",
    err: {
      rating: "مجموعی تجربے کے لیے اسٹار ریٹنگ منتخب کریں۔",
      mobile: "درست 10 ہندسوں کا موبائل نمبر لکھیں، یا خالی چھوڑ دیں۔",
    },
  },
};

export const pageText: Record<Lang, PageText> = { en, hi, ur };

/** English FAQ, used for the FAQPage structured data (JSON-LD) in the page head. */
export const faqSchemaItems = en.faq.groups.flatMap((g) => g.items);
