/**
 * Content for the "Disease and Conditions" page.
 * Plain educational information. A doctor of the clinic should review it before and after any edit.
 * To add a condition: add an object to a category below. The page and its search pick it up automatically.
 */

export type Condition = {
  id: string; // used in the page link, e.g. /disease-and-conditions#diabetes
  name: string;
  hindi: string;
  keywords: string; // extra words people may search for (not shown)
  summary: string;
  symptoms: string[];
  care: string[];
  visit: string[];
  redFlags: string[];
};

export type Category = {
  id: string;
  title: string;
  hindi: string;
  intro: string;
  conditions: Condition[];
};

export const CATEGORIES: Category[] = [
  {
    id: "acute",
    title: "Acute Illness",
    hindi: "सामान्य बीमारियाँ",
    intro:
      "Everyday illnesses that most of us get a few times a year. Most are mild and settle with rest, but it helps to know the warning signs.",
    conditions: [
      {
        id: "cold",
        name: "Common Cold",
        hindi: "सर्दी-ज़ुकाम",
        keywords: "cold, sardi, zukam, runny nose, sneezing, flu, सर्दी, जुकाम",
        summary:
          "A viral infection of the nose and throat. It usually settles by itself in about 7 to 10 days. Antibiotics do not help a cold.",
        symptoms: [
          "Runny or blocked nose, sneezing",
          "Sore or scratchy throat, hoarse voice",
          "Mild fever, body ache and tiredness",
          "Mild cough",
        ],
        care: [
          "Rest and drink plenty of warm fluids",
          "Warm salt-water gargles ease a sore throat. Steam can soothe a blocked nose, but keep children away from hot water",
          "Wash hands often and cover your mouth when you cough or sneeze",
          "Do not start antibiotics on your own",
        ],
        visit: [
          "Symptoms last more than 10 days, or get worse after a few days of improvement",
          "Fever of more than 100.4°F (38°C) for more than 3 days",
          "Pain in the ear, face or forehead, or thick yellow-green discharge with fever",
          "A baby, an older adult, a pregnant woman, or anyone with diabetes, asthma or heart disease who has a cold",
        ],
        redFlags: [
          "Fast, difficult or noisy breathing",
          "Bluish lips or face",
          "Too drowsy to drink or to be woken properly",
          "Chest pain",
          "A child who cannot feed or drink, or has a fit",
        ],
      },
      {
        id: "cough",
        name: "Cough",
        hindi: "खांसी",
        keywords: "cough, khansi, dry cough, wet cough, phlegm, खांसी, बलगम",
        summary:
          "Cough is the body's way of clearing the airway. A cough from a viral infection or allergy usually goes away within 2 to 3 weeks. A cough lasting more than 2 weeks should always be checked, because it can be a sign of TB, asthma or acid reflux.",
        symptoms: [
          "Dry cough (no phlegm) or wet cough (with phlegm)",
          "Throat irritation, wheezing or tightness in the chest",
          "Cough that is worse at night, or with dust, smoke or cold air",
          "Fever, weight loss or night sweats with a long-lasting cough (please read the TB section below)",
        ],
        care: [
          "Warm fluids and rest",
          "Stay away from smoke, dust and tobacco",
          "Sleep with your head slightly raised if the cough is worse at night",
          "Do not take cough syrups or antibiotics without medical advice, especially for children",
        ],
        visit: [
          "Cough lasting more than 2 weeks",
          "Yellow-green phlegm with fever, or a cough with wheezing",
          "Cough with weight loss, evening fever or night sweats",
          "A smoker's cough that has changed in nature",
          "Cough in an infant, or in someone with diabetes, heart or lung disease",
        ],
        redFlags: [
          "Coughing up blood",
          "Severe breathlessness, unable to speak in full sentences",
          "Bluish lips",
          "Chest pain with cough",
          "A child who is choking, or makes a high-pitched noise while breathing in",
        ],
      },
      {
        id: "fever",
        name: "Fever",
        hindi: "बुखार",
        keywords: "fever, bukhar, temperature, viral fever, dengue, malaria, typhoid, बुखार, ताप",
        summary:
          "Fever is a sign that the body is fighting an infection. Most fevers are viral and settle in 2 to 3 days. Some, such as typhoid, malaria and dengue, need blood tests, and bacterial infections need a doctor's decision on treatment. A doctor looks at your symptoms, examination and tests to tell viral from bacterial fever, so please do not start antibiotics on your own.",
        symptoms: [
          "Temperature above 100.4°F (38°C), chills and sweating",
          "Body ache, headache and weakness",
          "Sore throat, cough, runny nose (more often viral)",
          "Burning urine, loose motions or pain in one area (may point to a bacterial infection)",
          "Fever with rash, severe joint pain or pain behind the eyes during the monsoon (dengue or chikungunya are possible)",
        ],
        care: [
          "Rest, and drink plenty of fluids such as water, ORS, soups, coconut water or lemon water",
          "Wear light clothes. Sponging with lukewarm water can help if you are uncomfortable",
          "Paracetamol can be used for comfort, at the dose your doctor advises or as printed on the label for age and weight",
          "Do not give aspirin to children",
          "Avoid antibiotics and steroids that were not prescribed for you",
        ],
        visit: [
          "Fever lasting more than 2 to 3 days, or coming back",
          "Fever above 102°F (39°C) that does not come down with paracetamol",
          "Any fever in a baby under 3 months, a pregnant woman, an older adult, or someone with diabetes, kidney or heart disease",
          "Fever with burning urine, severe sore throat, ear pain or loose motions",
          "Fever with severe body pain, vomiting or a rash",
        ],
        redFlags: [
          "Confusion, extreme drowsiness, fits or fainting",
          "Stiff neck, severe headache or discomfort in bright light",
          "Fast breathing, chest pain or bluish lips",
          "Bleeding from the gums or nose, black stools or red spots on the skin",
          "Severe stomach pain, repeated vomiting, or no urine for 8 hours",
          "A very high fever that is not responding to treatment",
        ],
      },
    ],
  },
  {
    id: "maternal",
    title: "Maternal & Newborn Care",
    hindi: "मातृत्व और नवजात देखभाल",
    intro:
      "Care for mothers before and after delivery, and guidance for families on what to expect. Every pregnancy is different, so your own doctor's advice always comes first.",
    conditions: [
      {
        id: "anc",
        name: "Antenatal Care (ANC)",
        hindi: "प्रसव-पूर्व देखभाल (गर्भावस्था की नियमित जाँच)",
        keywords: "pregnancy, pregnant, antenatal, ANC, garbh, check-up, गर्भावस्था, गर्भ",
        summary:
          "Regular check-ups during pregnancy help protect the health of the mother and the baby. Come early, ideally as soon as you know you are pregnant, and keep going for the check-ups your doctor advises.",
        symptoms: [
          "Missed period and a positive pregnancy test",
          "Nausea, vomiting and tiredness in early pregnancy",
          "Swelling of the feet, headache or blurred vision later in pregnancy",
          "Burning while passing urine, or unusual vaginal discharge",
        ],
        care: [
          "Register your pregnancy early and keep all your records and reports in one place",
          "Check-ups usually include blood pressure, weight, haemoglobin, urine and blood sugar tests, and an ultrasound when advised",
          "Take iron, folic acid and calcium tablets only as your doctor advises",
          "Eat a balanced diet with green vegetables, pulses, milk and fruit, and drink enough water",
          "Avoid tobacco, alcohol and any medicine or herbal remedy that was not advised by your doctor",
          "Ask your doctor about the vaccines recommended in pregnancy",
        ],
        visit: [
          "As soon as you miss a period and the pregnancy test is positive",
          "At every scheduled antenatal visit, even if you feel well",
          "For new swelling, headache, vomiting that does not stop, or burning urine",
          "Before taking any new medicine",
        ],
        redFlags: [
          "Heavy vaginal bleeding, or bleeding with pain",
          "Severe headache with blurred vision, swelling of the face, or fits",
          "Baby moving much less than usual, or not at all",
          "Leaking of water from the vagina before labour",
          "Severe pain in the abdomen",
          "High fever with chills, or fainting",
        ],
      },
      {
        id: "pnc",
        name: "Postnatal Care (PNC)",
        hindi: "प्रसव के बाद की देखभाल (PNC)",
        keywords: "postnatal, PNC, after delivery, breastfeeding, newborn, baby, प्रसव के बाद, नवजात",
        summary:
          "The weeks after delivery are an important time for both mother and baby. Check-ups help find problems such as infection, heavy bleeding, low mood or feeding difficulty early.",
        symptoms: [
          "Tiredness, mild bleeding that slowly reduces, mild cramps",
          "Breast fullness, sore nipples or difficulty feeding",
          "Low mood or tearfulness lasting more than 2 weeks",
          "Pain, redness or discharge from a stitch or caesarean wound",
        ],
        care: [
          "Attend the post-delivery check-ups your doctor advises",
          "Eat nutritious food, drink plenty of fluids and rest when the baby sleeps",
          "Breastfeed the baby exclusively for the first 6 months unless your doctor advises otherwise",
          "Keep stitches and the baby's umbilical cord area clean and dry",
          "Talk to your doctor about family planning, iron and calcium supplements",
          "Keep the baby warm, and keep up with the baby's vaccinations and weight checks",
        ],
        visit: [
          "Fever, foul-smelling discharge, or a wound that is red, swollen or leaking",
          "Bleeding that is not reducing, or passing large clots",
          "Breast pain, redness or a lump with fever",
          "Low mood, anxiety or thoughts of harming yourself or the baby. Please ask for help early",
          "A baby with yellow skin or eyes, poor weight gain or difficulty feeding",
        ],
        redFlags: [
          "Heavy bleeding that soaks a pad in an hour or less",
          "Fits, severe headache or blurred vision",
          "Breathlessness, chest pain, or a swollen and painful leg",
          "High fever with chills",
          "Baby not feeding, very sleepy or limp, breathing fast, having fits, turning blue, or has fever or feels cold to touch",
          "Any thought of self-harm",
        ],
      },
      {
        id: "normal-delivery",
        name: "Normal Delivery: Guidance & Referral Coordination",
        hindi: "सामान्य प्रसव संबंधी मार्गदर्शन और रेफरल/केयर समन्वय",
        keywords: "delivery, normal delivery, labour, labor pain, birth, referral, प्रसव, दर्द",
        summary:
          "Most healthy pregnancies end in a normal vaginal delivery. Dhreeti Clinic conducts normal deliveries at the clinic and helps expectant mothers and families plan ahead, recognise labour and danger signs, and coordinate timely referral to a higher centre when specialised or surgical care is required.",
        symptoms: [
          "Regular, painful contractions that become stronger and closer together",
          "A 'show' (mucus with a little blood), or leaking of water",
          "Lower back pain with tightening of the abdomen",
          "Baby moving less than usual",
        ],
        care: [
          "Discuss a birth plan with your doctor in the last months of pregnancy",
          "Decide in advance which hospital you will go to, and keep its address and phone number handy",
          "Arrange transport and a companion beforehand",
          "Keep your ID, antenatal records and reports, and a small bag ready",
          "Learn the danger signs below. Do not wait at home if you notice any of them",
        ],
        visit: [
          "Around the 8th month, to plan the delivery and discuss any risk such as high BP, diabetes, anaemia, a previous caesarean, twins or the baby's position",
          "As soon as labour pains start or the water breaks: call the clinic or your hospital and travel without delay",
          "Whenever you are unsure whether labour has started",
        ],
        redFlags: [
          "Bleeding from the vagina",
          "Water breaking with green or foul-smelling fluid",
          "Baby not moving",
          "Fits, severe headache or blurred vision",
          "Labour pains for many hours without progress",
          "Cord or any part of the baby visible, or fever",
        ],
      },
    ],
  },
  {
    id: "chronic",
    title: "Chronic & Metabolic Conditions",
    hindi: "दीर्घकालिक और मेटाबॉलिक रोग",
    intro:
      "Long-term conditions that are managed, not forgotten. Regular check-ups, healthy habits and taking medicines as prescribed help you stay well and prevent complications.",
    conditions: [
      {
        id: "diabetes",
        name: "Diabetes (Sugar)",
        hindi: "डायबिटीज / शुगर",
        keywords: "diabetes, sugar, blood sugar, HbA1c, madhumeh, मधुमेह, शुगर",
        summary:
          "Diabetes means the blood sugar stays higher than normal. It can develop silently over years. With regular check-ups, a healthy lifestyle and the right treatment, most people live well and can prevent serious problems of the eyes, kidneys, nerves, feet and heart.",
        symptoms: [
          "Increased thirst and frequent urination, also at night",
          "Constant hunger, tiredness or unexplained weight loss",
          "Blurred vision",
          "Slow-healing wounds, frequent infections or itching",
          "Tingling or numbness in the feet. Many people have no symptoms at all",
        ],
        care: [
          "Get your sugar checked if you are over 30, overweight, have a family history of diabetes, or had high sugar in pregnancy",
          "Eat regular meals: more vegetables, whole grains and pulses, and less sugar, sweets, refined flour and fried food",
          "Walk or exercise for about 30 minutes on most days of the week",
          "Take tablets or insulin exactly as prescribed. Never stop or change them without advice",
          "Look at your feet every day and wear well-fitting footwear",
          "Get your eyes, kidneys (urine and blood tests) and blood pressure checked at least once a year, or as advised",
        ],
        visit: [
          "For a screening test if you have symptoms or risk factors",
          "For regular review, usually every 3 months or as your doctor advises",
          "Sugar readings that are repeatedly too high or too low",
          "A wound or sore on the foot, or a sudden change in vision",
          "During any illness with vomiting or loose motions, when medicines may need to be adjusted",
          "Before planning to fast, for example for a festival or Ramzan",
        ],
        redFlags: [
          "Very high sugar with vomiting, stomach pain, fast breathing, fruity-smelling breath or drowsiness",
          "Low sugar with sweating, shaking, confusion or fainting. If the person is awake and can swallow, give sugar or a sugary drink at once, then seek medical help",
          "Loss of consciousness or fits",
          "Chest pain, weakness of one side of the body, or difficulty speaking",
          "A foot wound with spreading redness, swelling or blackened skin",
        ],
      },
      {
        id: "hypertension",
        name: "Hypertension (High Blood Pressure)",
        hindi: "हाइपरटेंशन / ब्लड प्रेशर",
        keywords: "hypertension, BP, blood pressure, high BP, ब्लड प्रेशर, उच्च रक्तचाप",
        summary:
          "High blood pressure often causes no symptoms, which is why it is called a silent condition. Over the years it can damage the heart, brain, kidneys and eyes. Regular checking and daily care lower these risks.",
        symptoms: [
          "Often none, and many people find out only on a routine check",
          "Headache (especially in the morning), dizziness or a pounding heartbeat",
          "Tiredness, nosebleeds or blurred vision with very high readings",
        ],
        care: [
          "Check your BP at least once a year if you are over 18, and more often if you are over 40, overweight, or have diabetes, kidney disease or a family history of high BP",
          "Eat less salt (pickles, papad, namkeen and added salt), and avoid tobacco and alcohol",
          "Keep a healthy weight, be active on most days, manage stress and sleep well",
          "Take your medicines regularly, even when you feel fine. Never stop them on your own",
          "Keep a BP diary with date, time and readings, and bring it to the clinic",
        ],
        visit: [
          "For a BP check if you have never had one, and at least once a year after that",
          "Readings that are repeatedly above 140/90 mmHg, or above the target your doctor has set",
          "Headache, dizziness or swelling after starting or changing a medicine",
          "If you are pregnant or planning pregnancy with high BP",
          "When your medicines are about to finish, or you notice side effects",
        ],
        redFlags: [
          "Chest pain or pressure",
          "Severe breathlessness",
          "Sudden weakness or numbness of the face, arm or leg on one side",
          "Difficulty speaking, confusion or sudden loss of vision",
          "Very severe headache with vomiting, fits or fainting",
          "BP above 180/120 mmHg together with any of these symptoms",
        ],
      },
    ],
  },
  {
    id: "infectious",
    title: "Infectious Diseases",
    hindi: "संक्रामक रोग",
    intro:
      "Infections that can spread to others. Early testing protects you and your family, and finishing the full treatment protects the community.",
    conditions: [
      {
        id: "tb",
        name: "Tuberculosis (TB)",
        hindi: "टीबी (क्षय रोग)",
        keywords: "TB, tuberculosis, kshay, DOTS, sputum, टीबी, क्षय रोग",
        summary:
          "TB is an infection that mostly affects the lungs and spreads through the air when a person with active TB coughs. It is curable with a full, regular course of treatment. Early testing protects you and your family.",
        symptoms: [
          "Cough for more than 2 weeks",
          "Fever, often in the evening, and night sweats",
          "Unexplained weight loss and loss of appetite",
          "Tiredness and chest pain",
          "Blood in the sputum. TB can also affect other parts of the body, such as the glands of the neck",
        ],
        care: [
          "If a cough lasts 2 weeks or more, get tested. The doctor will advise tests such as a sputum test and chest X-ray",
          "Treatment is a course of tablets that usually lasts at least 6 months. Take every dose, on time, until your doctor tells you to stop (DOTS)",
          "Stopping early can make TB harder to treat (drug-resistant TB)",
          "Eat nutritious food and avoid tobacco and alcohol",
          "Cover your mouth when you cough, keep rooms well ventilated and spend time in open air",
          "Household members, especially children and older adults, should be checked by a doctor",
          "Ask at the reception about support available under the government TB programme",
        ],
        visit: [
          "A cough for more than 2 weeks, or any of the symptoms above",
          "You live with someone who has TB",
          "Side effects during treatment such as vomiting, yellow eyes, rash or change in vision. Do not stop the medicines on your own, contact the doctor",
          "You have missed doses of your medicines",
        ],
        redFlags: [
          "Coughing up blood",
          "Severe breathlessness or chest pain",
          "Very high fever or confusion",
          "Yellow eyes, severe vomiting or dark urine during treatment",
          "Severe weakness or fainting",
          "Severe headache with a stiff neck",
        ],
      },
    ],
  },
  {
    id: "kidney",
    title: "Kidney Care",
    hindi: "किडनी की देखभाल",
    intro:
      "Healthy kidneys quietly clean the blood every day. Simple tests can find kidney problems early, when they are easiest to slow down.",
    conditions: [
      {
        id: "ckd",
        name: "Chronic Kidney Disease (CKD)",
        hindi: "क्रोनिक किडनी डिजीज (CKD)",
        keywords: "CKD, kidney, kidney disease, creatinine, dialysis, gurda, किडनी, गुर्दा",
        summary:
          "In CKD the kidneys slowly lose their ability to filter waste from the blood. It is often silent in the early stages. Diabetes and high blood pressure are the commonest causes, so finding it early through simple tests can slow the damage.",
        symptoms: [
          "Often no symptoms early on",
          "Swelling of the feet, ankles, face or around the eyes",
          "Foamy urine, or passing urine more or less often than usual, especially at night",
          "Tiredness, poor appetite, nausea, itching or breathlessness in later stages",
          "Blood pressure that is hard to control",
        ],
        care: [
          "If you have diabetes or high BP, get kidney tests at least once a year: serum creatinine (eGFR), urine protein (albumin) and BP",
          "Keep sugar and BP under control. This protects the kidneys",
          "Do not take painkillers such as diclofenac or ibuprofen (NSAIDs), or herbal and unlabelled remedies, without asking a doctor",
          "Advice on salt, fluids and protein depends on your stage and test results. Follow only what your doctor tells you",
          "Stay active, avoid tobacco, and drink enough water unless your doctor has asked you to limit fluids",
          "We help you coordinate with a kidney specialist (nephrologist) when needed and keep your reports organised",
        ],
        visit: [
          "If you have diabetes, high BP, a family history of kidney disease, or long-term use of painkillers, for a screening",
          "Swelling, foamy urine, or a reduced amount of urine",
          "Lab results showing high creatinine or protein in the urine",
          "Before starting any new medicine if you already have CKD",
        ],
        redFlags: [
          "Very little or no urine",
          "Severe breathlessness or chest pain",
          "Confusion, extreme drowsiness or fits",
          "Repeated vomiting and unable to keep fluids down",
          "Severe swelling of the body",
          "Very weak muscles or an irregular heartbeat (can be due to high potassium)",
        ],
      },
    ],
  },
];

export const CONDITIONS_FAQ: { q: string; a: string }[] = [
  {
    q: "When should I book a routine check-up, and when should I come urgently?",
    a: "Book a routine visit for check-ups, screening for sugar, blood pressure or kidney health, antenatal and postnatal visits, and follow-up of long-term conditions. Come urgently if symptoms are getting worse, a fever lasts more than 2 to 3 days, or you have any of the warning signs listed for a condition. For red-flag signs, go to the nearest emergency centre or call 112 first.",
  },
  {
    q: "What reports and documents should I bring to the clinic?",
    a: "Please bring your Aadhaar card and the mobile number linked to it, along with all earlier prescriptions, test reports, scans and discharge summaries. Bring the strips or names of the medicines you take. For diabetes or blood pressure, bring your sugar or BP diary. For pregnancy, bring your antenatal records. For TB or kidney problems, bring earlier X-rays, sputum reports, creatinine and urine reports.",
  },
  {
    q: "Do I need antibiotics for a cold, cough or fever?",
    a: "Not usually. Most colds, coughs and fevers are caused by viruses, and antibiotics do not work against viruses. Taking them without need can cause side effects and make future infections harder to treat. A doctor will examine you, advise tests if needed and prescribe an antibiotic only when it is required.",
  },
  {
    q: "How early in pregnancy should I start antenatal check-ups?",
    a: "As soon as you know you are pregnant, ideally in the first three months. Early visits help check your health, order the right tests and plan the rest of your pregnancy. After that, keep every visit your doctor schedules.",
  },
  {
    q: "Is TB curable?",
    a: "Yes. TB is curable when the full course of medicines is taken regularly for as long as the doctor advises, usually at least 6 months. Stopping early can make the infection come back in a form that is harder to treat. If you have had a cough for more than 2 weeks, please get tested.",
  },
  {
    q: "My BP or sugar is normal now. Can I stop my medicines?",
    a: "Please do not stop on your own. Normal readings usually mean that the medicines are working. Your doctor may adjust or change the treatment after reviewing your readings and test reports.",
  },
];
