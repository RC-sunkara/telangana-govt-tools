export interface EbujjiActionLink {
  labelEn: string;
  labelTe: string;
  href: string;
  external?: boolean;
}

export interface EbujjiQuickTopic {
  id: string;
  keywords: string[];
  titleEn: string;
  titleTe: string;
  answerEn: string;
  answerTe: string;
  badge?: string;
  links: EbujjiActionLink[];
}

export interface EbujjiRouteContext {
  pathPrefix: string;
  welcomeEn: string;
  welcomeTe: string;
  prompts: { en: string; te: string }[];
}

export const EBUJJI_TANGLISH_TELUGU_HINTS: string[] = [
  'jeetham',
  'selavu',
  'entha',
  'cheppu',
  'ela',
  'naku',
  'emiti',
  'evaru',
  'bujji',
  'pention',
  'billu',
  'telugu',
  'vache',
  'kavali',
  'undi',
  'ledu',
  'ekkada',
  'epudu',
  'chupinchu',
  'lancham',
  'arogyam',
  'aadhar',
  'dharakastu',
  'uttarvu',
  'pampu',
  'cheyali',
  'kotta',
  'pettali',
];

export const EBUJJI_STARTER_PROMPTS: { en: string; te: string }[] = [
  {
    en: 'Latest DA & salary calculation',
    te: 'కొత్త DA, జీతం లెక్క',
  },
  {
    en: 'Old vs New tax & 80CCD(2) 14% CPS',
    te: 'ఆదాయపు పన్ను (Old vs New)',
  },
  {
    en: 'Pension, DCRG & 300-day EL',
    te: 'పెన్షన్, DCRG, EL ఎన్‌క్యాష్‌మెంట్',
  },
  {
    en: 'NEHS 1.5%, wards & helplines',
    te: 'NEHS 1.5%, వార్డులు, హెల్ప్‌లైన్లు',
  },
  {
    en: '16 Leave Word (.docx) templates',
    te: '16 సెలవు Word (.docx) ఫార్మాట్లు',
  },
  {
    en: 'IFMIS guides & STO bill objections',
    te: 'IFMIS గైడ్స్, STO బిల్ అబ్జెక్షన్లు',
  },
  {
    en: 'Verify .gov.in URL or G.O.',
    te: '.gov.in URL, G.O. చెక్ చేయండి',
  },
];

export const EBUJJI_QUICK_TOPICS: EbujjiQuickTopic[] = [
  {
    id: 'about-ebujji',
    keywords: [
      'ebujji',
      'e-bujji',
      'bujji',
      'ఈ-బుజ్జి',
      'బుజ్జి',
      'who are you',
      'evaru',
      'privacy',
      'login',
      'about',
      'contact',
      'disclaimer',
      'terms',
      'safe',
      'data',
      'free',
      'tgdesk',
    ],
    titleEn: 'About e-bujji & Privacy',
    titleTe: 'ఈ-బుజ్జి గురించి, ప్రైవసీ',
    badge: 'Local Guide',
    answerEn:
      'I am e-bujji (ఈ-బుజ్జి), a free anonymous local guide inside tgdesk.in. No login is needed, no personal details are saved, and everything runs purely in your browser. Please avoid sharing sensitive personal details.',
    answerTe:
      'నేను ఈ-బుజ్జి (e-bujji), tgdesk.in లో ఉండే ఫ్రీ లోకల్ గైడ్. లాగిన్ అవసరం లేదు, మీ పర్సనల్ వివరాలు ఏవీ సేవ్ అవ్వవు — అంతా మీ బ్రౌజర్‌లోనే రన్ అవుతుంది. దయచేసి సెన్సిటివ్ వ్యక్తిగత వివరాలు టైప్ చేయకండి.',
    links: [
      { labelEn: 'About', labelTe: 'మా గురించి', href: '/about' },
      { labelEn: 'Privacy Policy', labelTe: 'ప్రైవసీ పాలసీ', href: '/privacy-policy' },
      { labelEn: 'Terms', labelTe: 'నిబంధనలు', href: '/terms' },
      { labelEn: 'Disclaimer', labelTe: 'డిస్‌క్లెయిమర్', href: '/disclaimer' },
      { labelEn: 'Contact', labelTe: 'సంప్రదించండి', href: '/contact' },
    ],
  },
  {
    id: 'da-rps-2020',
    keywords: [
      'da',
      'dearness allowance',
      '40.04',
      '37.31',
      '33.67',
      'rps 2020',
      'rps2020',
      'go 130',
      'go130',
      '130',
      'go 128',
      '128',
      'salary',
      'jeetham',
      'జీతం',
      'డిఎ',
      'కరువు భత్యం',
      'da entha',
      'latest da',
    ],
    titleEn: 'DA Rate (RPS 2020): 40.04%',
    titleTe: 'RPS 2020 DA రేటు: 40.04%',
    badge: '40.04% DA',
    answerEn:
      'Current RPS 2020 DA is 40.04% (G.O.Ms.No.130, Dt. 06-10-2026, w.e.f. 01-07-2024). Earlier rates were 37.31% (G.O.Ms.No.128, w.e.f. 01-01-2024) and 33.67%. Check your full monthly breakdown in the Salary Calculator.',
    answerTe:
      'ప్రస్తుత RPS 2020 DA రేటు 40.04% (G.O.Ms.No.130, Dt. 06-10-2026, w.e.f. 01-07-2024). అంతకుముందు DA 37.31% (G.O.Ms.No.128, w.e.f. 01-01-2024), దానికి ముందు 33.67%. పూర్తి జీతం లెక్క Salary Calculator లో చూడండి.',
    links: [
      { labelEn: 'Salary Calculator', labelTe: 'జీతం క్యాలిక్యులేటర్', href: '/salary-calculator' },
      { labelEn: 'G.O. Hub', labelTe: 'G.O. హబ్', href: '/go-hub' },
      {
        labelEn: 'GOIR Official Portal',
        labelTe: 'GOIR అధికారిక పోర్టల్',
        href: 'https://goir.telangana.gov.in/',
        external: true,
      },
    ],
  },
  {
    id: 'ugc-2016-7cpc',
    keywords: [
      'ugc',
      'ugc 2016',
      '7th cpc',
      '7cpc',
      'academic level',
      'level 10',
      'level 15',
      '53%',
      '63%',
      'central da',
      'lecturer',
      'professor',
      'faculty',
      'యూజీసీ',
    ],
    titleEn: 'UGC 2016 / 7th CPC Pay & DA',
    titleTe: 'UGC 2016 / 7th CPC జీతం, DA',
    badge: 'Levels 10–15',
    answerEn:
      'Academic Levels 10–15 are supported in the Salary Calculator. TG State DA for UGC 2016 / 7th CPC is 53% (G.O.Ms.No.130), and the Central reference DA is 63%.',
    answerTe:
      'Salary Calculator లో UGC 2016 / 7th CPC అకాడమిక్ లెవెల్స్ 10–15 అందుబాటులో ఉన్నాయి. తెలంగాణ స్టేట్ DA 53% (G.O.Ms.No.130), సెంట్రల్ రిఫరెన్స్ DA 63%.',
    links: [
      { labelEn: 'Salary Calculator', labelTe: 'జీతం క్యాలిక్యులేటర్', href: '/salary-calculator' },
      { labelEn: 'Sources Ledger', labelTe: 'సోర్సెస్ లెడ్జర్', href: '/sources' },
      {
        labelEn: 'GOIR Official Portal',
        labelTe: 'GOIR అధికారిక పోర్టల్',
        href: 'https://goir.telangana.gov.in/',
        external: true,
      },
    ],
  },
  {
    id: 'hra-cca',
    keywords: [
      'hra',
      'cca',
      'house rent',
      'city compensatory',
      'ghmc',
      '24%',
      '17%',
      '13%',
      '11%',
      'go 53',
      'go53',
      'go 54',
      'go54',
      '300',
      '1250',
      'slab',
      'అద్దె భత్యం',
      'హెచ్ఆర్ఎ',
      'సీసీఎ',
    ],
    titleEn: 'HRA Slabs & CCA Rates',
    titleTe: 'HRA స్లాబ్స్, CCA రేట్లు',
    badge: 'G.O. 53 & 54',
    answerEn:
      'HRA slabs (G.O.Ms.No.53): 24% GHMC, 17% major cities, 13% district HQs/towns, and 11% other mandals/villages. CCA ranges from Rs.300 to Rs.1,250 (G.O.Ms.No.54).',
    answerTe:
      'HRA స్లాబ్స్ (G.O.Ms.No.53): GHMC 24%, పెద్ద నగరాలు 17%, జిల్లా కేంద్రాలు/టౌన్లు 13%, ఇతర మండలాలు/గ్రామాలు 11%. CCA Rs.300 నుంచి Rs.1,250 వరకు ఉంటుంది (G.O.Ms.No.54).',
    links: [
      { labelEn: 'Salary Calculator', labelTe: 'జీతం క్యాలిక్యులేటర్', href: '/salary-calculator' },
      { labelEn: 'G.O. Hub', labelTe: 'G.O. హబ్', href: '/go-hub' },
    ],
  },
  {
    id: 'income-tax',
    keywords: [
      'tax',
      'income tax',
      'old regime',
      'new regime',
      '80ccd',
      '80ccd(2)',
      'cps',
      '14%',
      'fy 2025-26',
      'fy 2026-27',
      '2025-26',
      '2026-27',
      'excel',
      'tds',
      'పన్ను',
      'ఆదాయపు పన్ను',
      'టాక్స్',
    ],
    titleEn: 'Income Tax: Old vs New Regime',
    titleTe: 'ఆదాయపు పన్ను: Old vs New',
    badge: 'FY 25-26 & 26-27',
    answerEn:
      'Compare Old vs New regime for FY 2025-26 and FY 2026-27 in the Income Tax Calculator. It includes the Sec 80CCD(2) employer 14% CPS fix and one-click Excel export.',
    answerTe:
      'FY 2025-26 మరియు FY 2026-27 కు Old vs New పన్ను లెక్కలను Income Tax Calculator లో పోల్చి చూడొచ్చు. ఇందులో Sec 80CCD(2) ఎంప్లాయర్ 14% CPS ఫిక్స్, Excel ఎక్స్‌పోర్ట్ కూడా ఉన్నాయి.',
    links: [
      { labelEn: 'Income Tax Calculator', labelTe: 'ఇన్‌కమ్ ట్యాక్స్ క్యాలిక్యులేటర్', href: '/income-tax-calculator' },
      { labelEn: 'Salary Calculator', labelTe: 'జీతం క్యాలిక్యులేటర్', href: '/salary-calculator' },
    ],
  },
  {
    id: 'pension-retirement',
    keywords: [
      'pension',
      'pention',
      'retirement',
      '61',
      'dcrg',
      'gratuity',
      '16,00,000',
      '16 lakh',
      '9500',
      '9,500',
      'min pension',
      'uncommuted',
      'commutation',
      'quantum',
      'dr',
      'go 45',
      'go 55',
      'go 56',
      'el encashment',
      'పెన్షన్',
      'రిటైర్మెంట్',
      'గ్రాట్యుటీ',
    ],
    titleEn: 'Retirement Age, Pension & DCRG',
    titleTe: 'రిటైర్మెంట్ వయసు, పెన్షన్, DCRG',
    badge: 'Age 61 | Rs.16L',
    answerEn:
      'Retirement age is 61 years (G.O.Ms.No.45, 30-03-2021). DCRG max is Rs.16,00,000 (G.O.Ms.No.56), minimum pension is Rs.9,500 (G.O.Ms.No.55), and max EL encashment is 300 days. DR and age quantum apply on full uncommuted Basic Pension.',
    answerTe:
      'రిటైర్మెంట్ వయసు 61 ఏళ్లు (G.O.Ms.No.45, 30-03-2021). గరిష్ట DCRG Rs.16,00,000 (G.O.Ms.No.56), కనీస పెన్షన్ Rs.9,500 (G.O.Ms.No.55), EL ఎన్‌క్యాష్‌మెంట్ 300 రోజుల వరకు. DR, ఏజ్ క్వాంటం పూర్తి అన్‌కమ్యూటెడ్ బేసిక్ పెన్షన్‌పై లెక్కిస్తారు.',
    links: [
      { labelEn: 'Pension Calculator', labelTe: 'పెన్షన్ క్యాలిక్యులేటర్', href: '/pension-calculator' },
      { labelEn: 'G.O. Hub', labelTe: 'G.O. హబ్', href: '/go-hub' },
      {
        labelEn: 'IFMIS Portal',
        labelTe: 'IFMIS పోర్టల్',
        href: 'https://ifmis.telangana.gov.in/',
        external: true,
      },
    ],
  },
  {
    id: 'nehs-guide',
    keywords: [
      'nehs',
      'ehs',
      'health',
      'arogyam',
      'hospital',
      'ward',
      'semi-private',
      'private ward',
      'slab a',
      'slab b',
      'slab c',
      '1.5%',
      'single cut',
      'spouse',
      'go 79',
      'go79',
      '104',
      '7042420033',
      '59',
      '788',
      'ఆరోగ్యం',
      'హాస్పిటల్',
      'హెల్త్ కార్డ్',
    ],
    titleEn: 'NEHS 1.5%, Wards & Hospitals',
    titleTe: 'NEHS 1.5%, వార్డులు, హాస్పిటల్స్',
    badge: 'G.O.Ms.No.79',
    answerEn:
      'NEHS contribution is 1.5% of Basic Pay or Basic Pension (G.O.Ms.No.79, 29-06-2026), with a single-cut rule for dual-employee spouses. Slab A (Grades I–IV) & Slab B (V–XVII) get Semi-Private Ward; Slab C (XVIII–XXXII) gets Private Ward. Snapshot lists 59 Govt + 788 Private hospitals. Public helplines: 104 and 7042420033 (Press 5).',
    answerTe:
      'NEHS కంట్రిబ్యూషన్ బేసిక్ పే లేదా బేసిక్ పెన్షన్‌లో 1.5% (G.O.Ms.No.79, 29-06-2026). భార్యాభర్తలు ఇద్దరూ ఉద్యోగులైతే సింగిల్-కట్ రూల్ ఉంటుంది. Slab A (గ్రేడ్లు I–IV), Slab B (V–XVII) కు Semi-Private Ward; Slab C (XVIII–XXXII) కు Private Ward. స్నాప్‌షాట్‌లో 59 ప్రభుత్వ + 788 ప్రైవేట్ హాస్పిటల్స్ ఉన్నాయి. హెల్ప్‌లైన్లు: 104, 7042420033 (Press 5).',
    links: [
      { labelEn: 'NEHS Guide', labelTe: 'NEHS గైడ్', href: '/nehs-guide' },
      { labelEn: 'NEHS Refund/Update Letters', labelTe: 'NEHS రిఫండ్/అప్‌డేట్ లెటర్లు', href: '/leave-applications' },
      {
        labelEn: 'NEHS Official Portal',
        labelTe: 'NEHS అధికారిక పోర్టల్',
        href: 'https://nehs.telangana.gov.in/',
        external: true,
      },
    ],
  },
  {
    id: 'earned-leave',
    keywords: [
      'el',
      'earned leave',
      '180',
      '300',
      'accumulation',
      'single spell',
      'go 153',
      'go153',
      'fr.i',
      'surrender',
      'encashment',
      'selavu',
      'సెలవు',
      'ఈఎల్',
      'ఆర్జిత సెలవు',
    ],
    titleEn: 'Earned Leave: 180 / 300 Days Rule',
    titleTe: 'EL రూల్: 180 / 300 రోజులు',
    badge: 'G.O.Ms.No.153',
    answerEn:
      'Earned Leave can be availed up to 180 days in a single spell (G.O.Ms.No.153, 04-05-2010, Fin FR.I). Maximum EL accumulation allowed is 300 days.',
    answerTe:
      'ఆర్జిత సెలవు (EL) ఒకేసారి గరిష్టంగా 180 రోజులు తీసుకోవచ్చు (G.O.Ms.No.153, 04-05-2010, Fin FR.I). మొత్తం గరిష్టంగా 300 రోజుల వరకు జమ చేసుకోవచ్చు.',
    links: [
      { labelEn: 'Leave Applications', labelTe: 'సెలవు దరఖాస్తులు', href: '/leave-applications' },
      { labelEn: 'Pension & EL Calculator', labelTe: 'పెన్షన్, EL లెక్క', href: '/pension-calculator' },
      { labelEn: 'G.O. Hub', labelTe: 'G.O. హబ్', href: '/go-hub' },
    ],
  },
  {
    id: 'leave-templates',
    keywords: [
      'leave',
      'application',
      'dharakastu',
      'docx',
      'word',
      'template',
      'letter',
      'cl',
      'oh',
      'hpl',
      'maternity',
      'paternity',
      'ccl',
      'scl',
      'eol',
      'medical',
      'passport',
      'noc',
      'sr entry',
      'joining',
      'refund',
      '16',
      'దరఖాస్తు',
      'ఫార్మాట్',
      'వర్డ్',
    ],
    titleEn: '16 A4 Word (.docx) Templates',
    titleTe: '16 A4 Word (.docx) దరఖాస్తులు',
    badge: '16 Templates',
    answerEn:
      'Download 16 ready A4 Word (.docx) templates: CL, OH, EL, Surrender, Medical, HPL, Maternity, Paternity, CCL, SCL, EOL, Passport NOC, SR Entry, Joining Report, and 2 NEHS refund/update letters.',
    answerTe:
      '16 రెడీ A4 Word (.docx) ఫార్మాట్లు అందుబాటులో ఉన్నాయి: CL, OH, EL, Surrender, Medical, HPL, Maternity, Paternity, CCL, SCL, EOL, Passport NOC, SR Entry, Joining Report, ఇంకా 2 NEHS రిఫండ్/అప్‌డేట్ లెటర్లు.',
    links: [
      { labelEn: 'Open Templates', labelTe: 'ఫార్మాట్లు తెరవండి', href: '/leave-applications' },
      { labelEn: 'NEHS Guide', labelTe: 'NEHS గైడ్', href: '/nehs-guide' },
    ],
  },
  {
    id: 'pay-fixation-fr22b',
    keywords: [
      'fr 22-b',
      'fr22b',
      '22b',
      'pay fixation',
      'promotion',
      'dni',
      'option',
      'go 145',
      'go145',
      'increment',
      'ప్రమోషన్',
      'పే ఫిక్సేషన్',
      'ఫిక్సేషన్',
    ],
    titleEn: 'FR 22-B Pay Fixation & DNI Option',
    titleTe: 'FR 22-B పే ఫిక్సేషన్, DNI ఆప్షన్',
    badge: 'G.O.Ms.No.145',
    answerEn:
      'Use the Pay Fixation tool for FR 22-B promotion fixation and comparing the DNI option as per G.O.Ms.No.145, Dt. 19-05-2009.',
    answerTe:
      'ప్రమోషన్ సమయంలో FR 22-B పే ఫిక్సేషన్, DNI ఆప్షన్ పోల్చి చూసుకోవడానికి Pay Fixation టూల్ వాడండి (G.O.Ms.No.145, Dt. 19-05-2009).',
    links: [
      { labelEn: 'Pay Fixation Tool', labelTe: 'పే ఫిక్సేషన్ టూల్', href: '/pay-fixation' },
      { labelEn: 'Salary Calculator', labelTe: 'జీతం క్యాలిక్యులేటర్', href: '/salary-calculator' },
      { labelEn: 'G.O. Hub', labelTe: 'G.O. హబ్', href: '/go-hub' },
    ],
  },
  {
    id: 'ifmis-guides',
    keywords: [
      'ifmis',
      'video',
      'videos',
      'slide',
      'slides',
      'guide',
      'guides',
      'checklist',
      'billu',
      'treasury',
      '62',
      '16 slides',
      '10 checklist',
      'ఐఎఫ్ఎంఐఎస్',
      'వీడియోలు',
      'బిల్లు',
    ],
    titleEn: 'IFMIS Videos, Slides & Checklists',
    titleTe: 'IFMIS వీడియోలు, స్లైడ్స్, చెక్‌లిస్టులు',
    badge: '62 Videos',
    answerEn:
      'Explore 62 IFMIS videos, 16 interactive slide guides, and 10 treasury bill checklists inside the Guides hub to prepare clean bills without rework.',
    answerTe:
      'బిల్లులు తప్పుల్లేకుండా రెడీ చేసుకోవడానికి Guides లో 62 IFMIS వీడియోలు, 16 ఇంటరాక్టివ్ స్లైడ్ గైడ్స్, 10 ట్రెజరీ బిల్ చెక్‌లిస్టులు ఉన్నాయి.',
    links: [
      { labelEn: 'IFMIS Guides', labelTe: 'IFMIS గైడ్స్', href: '/guides' },
      { labelEn: 'Bill Objections', labelTe: 'బిల్ అబ్జెక్షన్లు', href: '/bill-objections' },
      {
        labelEn: 'IFMIS Official Portal',
        labelTe: 'IFMIS అధికారిక పోర్టల్',
        href: 'https://ifmis.telangana.gov.in/',
        external: true,
      },
    ],
  },
  {
    id: 'bill-objections',
    keywords: [
      'objection',
      'objections',
      'sto',
      'return',
      'returned bill',
      'doctor',
      '14',
      'treasury objection',
      'bill reject',
      'billu',
      'అబ్జెక్షన్',
      'రిజెక్ట్',
      'ట్రెజరీ',
    ],
    titleEn: 'STO Bill Objection Doctor (14 Fixes)',
    titleTe: 'STO బిల్ అబ్జెక్షన్ డాక్టర్ (14 పరిష్కారాలు)',
    badge: '14 STO Fixes',
    answerEn:
      'Find 14 STO objection doctor fixes and 10 treasury bill checklists to resolve common bill returns quickly before resubmitting on IFMIS.',
    answerTe:
      'ట్రెజరీ బిల్ రిటర్న్ అయితే త్వరగా సరిచేయడానికి 14 STO అబ్జెక్షన్ డాక్టర్ పరిష్కారాలు, 10 ట్రెజరీ బిల్ చెక్‌లిస్టులు ఇక్కడ ఉన్నాయి.',
    links: [
      { labelEn: 'Bill Objections Doctor', labelTe: 'బిల్ అబ్జెక్షన్ డాక్టర్', href: '/bill-objections' },
      { labelEn: 'IFMIS Guides', labelTe: 'IFMIS గైడ్స్', href: '/guides' },
      {
        labelEn: 'IFMIS Official Portal',
        labelTe: 'IFMIS అధికారిక పోర్టల్',
        href: 'https://ifmis.telangana.gov.in/',
        external: true,
      },
    ],
  },
  {
    id: 'departmental-tests',
    keywords: [
      'departmental',
      'test',
      'tests',
      'tgpsc',
      'mcrhrd',
      'dta',
      'manual',
      'manuals',
      'mock',
      '30-q',
      '40',
      '17',
      'case assignment',
      'exam',
      'పరీక్ష',
      'మాక్ టెస్ట్',
      'మాన్యువల్',
    ],
    titleEn: 'TGPSC Departmental Tests & Manuals',
    titleTe: 'TGPSC డిపార్ట్‌మెంటల్ టెస్టులు, మాన్యువల్స్',
    badge: '17 Tests | 40 Manuals',
    answerEn:
      'Prepare with 40 official manual summaries (MCRHRD & DTA), 17 TGPSC departmental tests, 30-Q rotating mock tests, and 5 case assignments.',
    answerTe:
      '40 అధికారిక మాన్యువల్ సారాంశాలు (MCRHRD & DTA), 17 TGPSC డిపార్ట్‌మెంటల్ టెస్టులు, 30 ప్రశ్నల రొటేటింగ్ మాక్ టెస్టులు, 5 కేస్ అసైన్‌మెంట్లతో ప్రాక్టీస్ చేయండి.',
    links: [
      { labelEn: 'Departmental Tests', labelTe: 'డిపార్ట్‌మెంటల్ టెస్టులు', href: '/departmental-tests' },
      { labelEn: 'IFMIS Guides', labelTe: 'IFMIS గైడ్స్', href: '/guides' },
    ],
  },
  {
    id: 'daily-desk',
    keywords: [
      'daily',
      'desk',
      'rule card',
      'sr',
      'self-audit',
      'audit',
      '30-point',
      'ddo',
      'calendar',
      '12-month',
      'glossary',
      '50-term',
      '18',
      'plain telugu',
      'క్యాలెండర్',
      'గ్లాసరీ',
      'ఎస్ఆర్',
    ],
    titleEn: 'Daily Desk: Audit, Calendar & Glossary',
    titleTe: 'డైలీ డెస్క్: ఆడిట్, క్యాలెండర్, గ్లాసరీ',
    badge: 'Home Tools',
    answerEn:
      'The Home Daily Desk gives you 18 daily rule cards, a 30-point SR Self-Audit checklist, a 12-month DDO calendar, and a 50-term Plain-Telugu glossary.',
    answerTe:
      'హోమ్ పేజీలోని డైలీ డెస్క్‌లో 18 రోజువారీ రూల్ కార్డులు, 30-పాయింట్ల SR సెల్ఫ్-ఆడిట్, 12-నెలల DDO క్యాలెండర్, 50 పదాల సరళమైన తెలుగు గ్లాసరీ ఉన్నాయి.',
    links: [
      { labelEn: 'Open Home Desk', labelTe: 'హోమ్ డెస్క్ తెరవండి', href: '/' },
      { labelEn: 'Guides', labelTe: 'గైడ్స్', href: '/guides' },
      { labelEn: 'G.O. Hub', labelTe: 'G.O. హబ్', href: '/go-hub' },
    ],
  },
  {
    id: 'typing-master',
    keywords: [
      'typing',
      'wpm',
      'telugu typing',
      'english typing',
      'practice',
      'speed',
      'keyboard',
      'టైపింగ్',
      'వేగం',
    ],
    titleEn: 'Typing Master (English & Telugu)',
    titleTe: 'టైపింగ్ మాస్టర్ (ఇంగ్లీష్, తెలుగు)',
    badge: 'WPM Practice',
    answerEn:
      'Practice English and Telugu typing speed (WPM) directly in your browser using Typing Master.',
    answerTe:
      'Typing Master లో మీ బ్రౌజర్ నుంచే ఇంగ్లీష్, తెలుగు టైపింగ్ వేగం (WPM) ప్రాక్టీస్ చేసుకోండి.',
    links: [
      { labelEn: 'Open Typing Master', labelTe: 'టైపింగ్ మాస్టర్ తెరవండి', href: '/typing-master' },
    ],
  },
  {
    id: 'portals-rti',
    keywords: [
      'portal',
      'portals',
      '32',
      'official',
      'website',
      'rti',
      'tgic',
      'telangana.gov.in',
      'link',
      'links',
      'ekkada',
      'పోర్టల్',
      'వెబ్‌సైట్',
      'సమాచార హక్కు',
    ],
    titleEn: '32 Official Portals & RTI / TGIC',
    titleTe: '32 అధికారిక పోర్టళ్లు, RTI / TGIC',
    badge: '32 Portals',
    answerEn:
      'Browse a curated directory of 32 official portals including Telangana State, GOIR, IFMIS, NEHS, RTI, and TGIC.',
    answerTe:
      'తెలంగాణ ప్రభుత్వం, GOIR, IFMIS, NEHS, RTI, TGIC సహా 32 అధికారిక పోర్టళ్ల డైరెక్టరీని ఒకే చోట చూడండి.',
    links: [
      { labelEn: 'All 32 Portals', labelTe: '32 పోర్టళ్లు చూడండి', href: '/portals' },
      {
        labelEn: 'Telangana Govt',
        labelTe: 'తెలంగాణ ప్రభుత్వం',
        href: 'https://www.telangana.gov.in/',
        external: true,
      },
      {
        labelEn: 'RTI Telangana',
        labelTe: 'RTI తెలంగాణ',
        href: 'https://rti.telangana.gov.in/',
        external: true,
      },
      {
        labelEn: 'TGIC',
        labelTe: 'TGIC పోర్టల్',
        href: 'https://tgic.telangana.gov.in/',
        external: true,
      },
    ],
  },
  {
    id: 'url-check',
    keywords: [
      'url',
      'url check',
      'gov.in',
      'fake',
      'scam',
      'phishing',
      'safe link',
      'verify link',
      'zero-network',
      'whatsapp link',
      'నకిలీ',
      'లింక్ చెక్',
      'సేఫ్',
    ],
    titleEn: 'Local .gov.in URL Safety Checker',
    titleTe: 'లోకల్ .gov.in URL సేఫ్టీ చెక్',
    badge: 'Zero-Network',
    answerEn:
      'Before opening any forwarded link, paste it into the local zero-network .gov.in URL checker. It inspects the link inside your browser without sending any network request.',
    answerTe:
      'ఫార్వర్డ్ వచ్చిన లింక్ ఓపెన్ చేసే ముందు లోకల్ జీరో-నెట్‌వర్క్ .gov.in URL చెకర్‌లో పేస్ట్ చేసి చెక్ చేయండి. ఇది ఏ నెట్‌వర్క్ రిక్వెస్ట్ పంపకుండా మీ బ్రౌజర్‌లోనే చెక్ చేస్తుంది.',
    links: [
      { labelEn: 'Check a URL', labelTe: 'URL చెక్ చేయండి', href: '/url-check' },
      { labelEn: 'Official Portals', labelTe: 'అధికారిక పోర్టళ్లు', href: '/portals' },
    ],
  },
  {
    id: 'go-hub-verify',
    keywords: [
      'go',
      'g.o.',
      'goir',
      'go verify',
      'go hub',
      'uttarvu',
      'order',
      'freshness',
      'ledger',
      'source',
      'sources',
      'verify',
      'ఉత్తర్వు',
      'జీఓ',
      'వెరిఫై',
      'సోర్సెస్',
    ],
    titleEn: 'G.O. Hub, Verify Helper & Sources',
    titleTe: 'G.O. హబ్, వెరిఫై హెల్పర్, సోర్సెస్',
    badge: 'GOIR Check',
    answerEn:
      'Browse key orders in G.O. Hub, cross-check any G.O. via the G.O. Verify helper and official GOIR portal, and review the sources freshness ledger for update tracking.',
    answerTe:
      'ముఖ్యమైన ఉత్తర్వులను G.O. Hub లో చూడండి, ఏ G.O. అయినా G.O. Verify హెల్పర్ మరియు అధికారిక GOIR ద్వారా చెక్ చేయండి. అప్‌డేట్ వివరాలను Sources లెడ్జర్‌లో చూడొచ్చు.',
    links: [
      { labelEn: 'G.O. Hub', labelTe: 'G.O. హబ్', href: '/go-hub' },
      { labelEn: 'G.O. Verify Helper', labelTe: 'G.O. వెరిఫై హెల్పర్', href: '/go-verify' },
      { labelEn: 'Sources Ledger', labelTe: 'సోర్సెస్ లెడ్జర్', href: '/sources' },
      {
        labelEn: 'GOIR Official Portal',
        labelTe: 'GOIR అధికారిక పోర్టల్',
        href: 'https://goir.telangana.gov.in/',
        external: true,
      },
    ],
  },
  {
    id: 'helplines-triage',
    keywords: [
      'helpline',
      'helplines',
      'lancham',
      'complaint',
      'support',
      'triage',
      'l1',
      'l2',
      'l3',
      'number',
      'phone',
      'call',
      '104',
      '7042420033',
      'aadhar',
      'హెల్ప్‌లైన్',
      'ఫిర్యాదు',
      'నంబర్',
      'లంచం',
    ],
    titleEn: 'L1-L2-L3 Helplines Triage',
    titleTe: 'L1-L2-L3 హెల్ప్‌లైన్లు, ట్రయాజ్',
    badge: 'Official Support',
    answerEn:
      'Use the L1-L2-L3 Helplines page to pick the right escalation channel. Public NEHS helplines are 104 and 7042420033 (Press 5). For information requests or appeals, refer to the official RTI and TGIC portals.',
    answerTe:
      'ఏ సమస్యకు ఎవరిని సంప్రదించాలో L1-L2-L3 Helplines పేజీలో చూడండి. NEHS పబ్లిక్ హెల్ప్‌లైన్లు 104 మరియు 7042420033 (Press 5). సమాచార హక్కు అభ్యర్థనల కోసం అధికారిక RTI, TGIC పోర్టళ్లను చూడండి.',
    links: [
      { labelEn: 'Helplines Triage', labelTe: 'హెల్ప్‌లైన్ల పేజీ', href: '/helplines' },
      { labelEn: 'Sources Ledger', labelTe: 'సోర్సెస్ లెడ్జర్', href: '/sources' },
      {
        labelEn: 'RTI Telangana',
        labelTe: 'RTI తెలంగాణ',
        href: 'https://rti.telangana.gov.in/',
        external: true,
      },
      {
        labelEn: 'TGIC',
        labelTe: 'TGIC పోర్టల్',
        href: 'https://tgic.telangana.gov.in/',
        external: true,
      },
    ],
  },
];

export const EBUJJI_ROUTE_CONTEXTS: EbujjiRouteContext[] = [
  {
    pathPrefix: '/',
    welcomeEn:
      'Namaskaram! I am e-bujji, your local anonymous tgdesk.in guide. Ask in English, Tanglish, or Telugu.',
    welcomeTe:
      'నమస్కారం! నేను ఈ-బుజ్జి, మీ లోకల్ tgdesk.in గైడ్. ఇంగ్లీష్, టాంగ్లిష్ లేదా తెలుగులో అడగండి.',
    prompts: [
      { en: 'Latest DA (40.04%) & HRA slabs', te: 'కొత్త DA (40.04%), HRA స్లాబ్స్' },
      { en: 'Daily Desk: SR audit & DDO calendar', te: 'డైలీ డెస్క్: SR ఆడిట్, DDO క్యాలెండర్' },
      { en: 'How do I check a .gov.in link?', te: '.gov.in లింక్ ఎలా చెక్ చేయాలి?' },
    ],
  },
  {
    pathPrefix: '/salary-calculator',
    welcomeEn:
      'On Salary Calculator: RPS 2020 (40.04% DA) and UGC 2016 / 7th CPC Levels 10–15 are ready to compare.',
    welcomeTe:
      'జీతం క్యాలిక్యులేటర్‌లో ఉన్నారు: RPS 2020 (40.04% DA), UGC 2016 / 7th CPC లెవెల్స్ 10–15 లెక్కించవచ్చు.',
    prompts: [
      { en: 'What is the latest RPS 2020 DA?', te: 'కొత్త RPS 2020 DA ఎంత?' },
      { en: 'Show HRA slabs & CCA range', te: 'HRA స్లాబ్స్, CCA చూపించు' },
      { en: 'UGC 2016 State & Central DA?', te: 'UGC 2016 స్టేట్, సెంట్రల్ DA ఎంత?' },
    ],
  },
  {
    pathPrefix: '/income-tax-calculator',
    welcomeEn:
      'On Income Tax Calculator: compare FY 2025-26 & FY 2026-27 Old vs New regimes with Excel export.',
    welcomeTe:
      'ఇన్‌కమ్ ట్యాక్స్ క్యాలిక్యులేటర్‌లో ఉన్నారు: FY 2025-26, FY 2026-27 Old vs New పోల్చి Excel తీసుకోవచ్చు.',
    prompts: [
      { en: 'Sec 80CCD(2) 14% CPS fix?', te: 'Sec 80CCD(2) 14% CPS ఫిక్స్ ఏంటి?' },
      { en: 'Which FYs are supported?', te: 'ఏ ఆర్థిక సంవత్సరాలు ఉన్నాయి?' },
      { en: 'Check current DA & HRA rates', te: 'ప్రస్తుత DA, HRA రేట్లు చూడండి' },
    ],
  },
  {
    pathPrefix: '/pension-calculator',
    welcomeEn:
      'On Pension Calculator: plan retirement (age 61), DCRG, minimum pension, and 300-day EL encashment.',
    welcomeTe:
      'పెన్షన్ క్యాలిక్యులేటర్‌లో ఉన్నారు: రిటైర్మెంట్ (61 ఏళ్లు), DCRG, కనీస పెన్షన్, 300 రోజుల EL లెక్కించండి.',
    prompts: [
      { en: 'DCRG max & min pension rules', te: 'DCRG గరిష్ట పరిమితి, కనీస పెన్షన్' },
      { en: 'How do DR & age quantum apply?', te: 'DR, ఏజ్ క్వాంటం దేనిపై లెక్కిస్తారు?' },
      { en: 'NEHS 1.5% on Basic Pension', te: 'బేసిక్ పెన్షన్‌పై NEHS 1.5%' },
    ],
  },
  {
    pathPrefix: '/nehs-guide',
    welcomeEn:
      'On NEHS Guide: check G.O.Ms.No.79 1.5% rule, ward eligibility, hospital snapshot, and public helplines.',
    welcomeTe:
      'NEHS గైడ్‌లో ఉన్నారు: G.O.Ms.No.79 1.5% రూల్, వార్డ్ అర్హత, హాస్పిటల్ స్నాప్‌షాట్, హెల్ప్‌లైన్లు చూడండి.',
    prompts: [
      { en: 'Slab A, B & C ward eligibility', te: 'Slab A, B, C వార్డ్ అర్హత ఏంటి?' },
      { en: 'Dual-employee spouse single-cut rule', te: 'భార్యాభర్తలు ఇద్దరూ ఉద్యోగులైతే రూల్' },
      { en: 'NEHS helpline numbers', te: 'NEHS హెల్ప్‌లైన్ నంబర్లు' },
    ],
  },
  {
    pathPrefix: '/leave-applications',
    welcomeEn:
      'On Leave Applications: 16 ready A4 Word (.docx) templates including 2 NEHS refund/update letters.',
    welcomeTe:
      'సెలవు దరఖాస్తుల్లో ఉన్నారు: 2 NEHS రిఫండ్/అప్‌డేట్ లెటర్లతో కలిపి 16 A4 Word (.docx) ఫార్మాట్లు ఉన్నాయి.',
    prompts: [
      { en: 'EL single spell & max accumulation', te: 'EL ఒకేసారి, మొత్తం గరిష్ట రోజులు' },
      { en: 'Which 16 templates are included?', te: 'ఏ 16 ఫార్మాట్లు ఉన్నాయి?' },
      { en: 'NEHS refund/update letter help', te: 'NEHS రిఫండ్/అప్‌డేట్ లెటర్ వివరాలు' },
    ],
  },
  {
    pathPrefix: '/departmental-tests',
    welcomeEn:
      'On Departmental Tests: study 40 manual summaries, 17 TGPSC tests, 30-Q mocks, and 5 case assignments.',
    welcomeTe:
      'డిపార్ట్‌మెంటల్ టెస్టుల్లో ఉన్నారు: 40 మాన్యువల్ సారాంశాలు, 17 TGPSC టెస్టులు, 30-Q మాక్ టెస్టులు ఉన్నాయి.',
    prompts: [
      { en: 'What manuals are summarized?', te: 'ఏ మాన్యువల్స్ సారాంశాలు ఉన్నాయి?' },
      { en: 'Open IFMIS slides & videos', te: 'IFMIS స్లైడ్స్, వీడియోలు తెరవండి' },
      { en: 'FR 22-B rule reference', te: 'FR 22-B రూల్ వివరాలు' },
    ],
  },
  {
    pathPrefix: '/guides',
    welcomeEn:
      'On Guides: browse 62 IFMIS videos, 16 interactive slide guides, and 10 treasury bill checklists.',
    welcomeTe:
      'గైడ్స్‌లో ఉన్నారు: 62 IFMIS వీడియోలు, 16 ఇంటరాక్టివ్ స్లైడ్ గైడ్స్, 10 ట్రెజరీ బిల్ చెక్‌లిస్టులు ఉన్నాయి.',
    prompts: [
      { en: 'STO bill objection fixes', te: 'STO బిల్ అబ్జెక్షన్ పరిష్కారాలు' },
      { en: 'Daily Desk SR audit & calendar', te: 'డైలీ డెస్క్ SR ఆడిట్, క్యాలెండర్' },
      { en: 'Open official IFMIS portal', te: 'అధికారిక IFMIS పోర్టల్ తెరవండి' },
    ],
  },
  {
    pathPrefix: '/go-hub',
    welcomeEn:
      'On G.O. Hub: find key verified G.O. references including 130, 128, 53, 54, 55, 56, 45, 79, 145, and 153.',
    welcomeTe:
      'G.O. హబ్‌లో ఉన్నారు: G.O. 130, 128, 53, 54, 55, 56, 45, 79, 145, 153 లాంటి ముఖ్య ఉత్తర్వులు చూడండి.',
    prompts: [
      { en: 'DA G.O.Ms.No.130 & 128 details', te: 'DA G.O.Ms.No.130, 128 వివరాలు' },
      { en: 'How to verify a G.O. on GOIR?', te: 'GOIR లో G.O. ఎలా చెక్ చేయాలి?' },
      { en: 'Open sources freshness ledger', te: 'సోర్సెస్ లెడ్జర్ తెరవండి' },
    ],
  },
  {
    pathPrefix: '/bill-objections',
    welcomeEn:
      'On Bill Objections: use 14 STO objection doctor fixes and 10 treasury bill checklists.',
    welcomeTe:
      'బిల్ అబ్జెక్షన్లలో ఉన్నారు: 14 STO అబ్జెక్షన్ డాక్టర్ పరిష్కారాలు, 10 బిల్ చెక్‌లిస్టులు చూడండి.',
    prompts: [
      { en: 'IFMIS videos & slide guides', te: 'IFMIS వీడియోలు, స్లైడ్ గైడ్స్' },
      { en: 'Open official IFMIS portal', te: 'అధికారిక IFMIS పోర్టల్ తెరవండి' },
      { en: 'Helplines escalation triage', te: 'హెల్ప్‌లైన్ల వివరాలు' },
    ],
  },
  {
    pathPrefix: '/pay-fixation',
    welcomeEn:
      'On Pay Fixation: check FR 22-B promotion fixation and DNI option per G.O.Ms.No.145 (19-05-2009).',
    welcomeTe:
      'పే ఫిక్సేషన్‌లో ఉన్నారు: G.O.Ms.No.145 (19-05-2009) ప్రకారం FR 22-B ప్రమోషన్, DNI ఆప్షన్ చూడండి.',
    prompts: [
      { en: 'FR 22-B & DNI option summary', te: 'FR 22-B, DNI ఆప్షన్ వివరాలు' },
      { en: 'Current DA & HRA slabs', te: 'ప్రస్తుత DA, HRA స్లాబ్స్' },
      { en: 'Open G.O. Hub', te: 'G.O. హబ్ తెరవండి' },
    ],
  },
  {
    pathPrefix: '/typing-master',
    welcomeEn:
      'On Typing Master: practice English and Telugu typing speed (WPM) right in your browser.',
    welcomeTe:
      'టైపింగ్ మాస్టర్‌లో ఉన్నారు: మీ బ్రౌజర్‌లోనే ఇంగ్లీష్, తెలుగు టైపింగ్ వేగం (WPM) ప్రాక్టీస్ చేయండి.',
    prompts: [
      { en: 'TGPSC departmental tests & mocks', te: 'TGPSC డిపార్ట్‌మెంటల్ టెస్టులు, మాక్స్' },
      { en: '16 Leave Word (.docx) templates', te: '16 సెలవు Word (.docx) ఫార్మాట్లు' },
      { en: 'Back to Home Daily Desk', te: 'హోమ్ డైలీ డెస్క్‌కు వెళ్లండి' },
    ],
  },
  {
    pathPrefix: '/portals',
    welcomeEn:
      'On Official Portals: explore 32 verified links across Telangana Govt, GOIR, IFMIS, NEHS, RTI, and TGIC.',
    welcomeTe:
      'అధికారిక పోర్టళ్లలో ఉన్నారు: తెలంగాణ ప్రభుత్వం, GOIR, IFMIS, NEHS, RTI, TGIC సహా 32 లింకులు ఉన్నాయి.',
    prompts: [
      { en: 'Check a forwarded .gov.in link', te: 'ఫార్వర్డ్ వచ్చిన .gov.in లింక్ చెక్ చేయండి' },
      { en: 'RTI & TGIC portal links', te: 'RTI, TGIC పోర్టల్ లింకులు' },
      { en: 'L1-L2-L3 helplines triage', te: 'L1-L2-L3 హెల్ప్‌లైన్లు' },
    ],
  },
  {
    pathPrefix: '/url-check',
    welcomeEn:
      'On URL Check: inspect any .gov.in link locally with zero network requests before clicking.',
    welcomeTe:
      'URL చెక్‌లో ఉన్నారు: ఏ నెట్‌వర్క్ రిక్వెస్ట్ లేకుండా .gov.in లింకును మీ బ్రౌజర్‌లోనే చెక్ చేసుకోండి.',
    prompts: [
      { en: 'Browse all 32 official portals', te: '32 అధికారిక పోర్టళ్లు చూడండి' },
      { en: 'Verify a G.O. number', te: 'G.O. నంబర్ చెక్ చేయండి' },
      { en: 'About e-bujji privacy', te: 'ఈ-బుజ్జి ప్రైవసీ వివరాలు' },
    ],
  },
  {
    pathPrefix: '/go-verify',
    welcomeEn:
      'On G.O. Verify: double-check any order reference against GOIR and our G.O. Hub.',
    welcomeTe:
      'G.O. వెరిఫైలో ఉన్నారు: ఏ ఉత్తర్వునైనా GOIR, G.O. హబ్‌లో చెక్ చేసి నిర్ధారించుకోండి.',
    prompts: [
      { en: 'Latest DA G.O.Ms.No.130', te: 'కొత్త DA G.O.Ms.No.130' },
      { en: 'Check a .gov.in URL safely', te: '.gov.in URL సేఫ్‌గా చెక్ చేయండి' },
      { en: 'Open sources freshness ledger', te: 'సోర్సెస్ లెడ్జర్ తెరవండి' },
    ],
  },
  {
    pathPrefix: '/helplines',
    welcomeEn:
      'On Helplines: use the L1-L2-L3 triage guide for the right public helpline or official appeal route.',
    welcomeTe:
      'హెల్ప్‌లైన్ల పేజీలో ఉన్నారు: సరైన పబ్లిక్ హెల్ప్‌లైన్ లేదా అప్పీల్ కోసం L1-L2-L3 ట్రయాజ్ చూడండి.',
    prompts: [
      { en: 'NEHS helplines (104 & 7042420033)', te: 'NEHS హెల్ప్‌లైన్లు (104, 7042420033)' },
      { en: 'RTI & TGIC official links', te: 'RTI, TGIC అధికారిక లింకులు' },
      { en: 'STO bill objection doctor', te: 'STO బిల్ అబ్జెక్షన్ డాక్టర్' },
    ],
  },
  {
    pathPrefix: '/sources',
    welcomeEn:
      'On Sources Ledger: review freshness and official G.O. references behind tgdesk.in calculators.',
    welcomeTe:
      'సోర్సెస్ లెడ్జర్‌లో ఉన్నారు: tgdesk.in క్యాలిక్యులేటర్లకు ఆధారమైన అధికారిక G.O.లు, అప్‌డేట్లు చూడండి.',
    prompts: [
      { en: 'Latest DA (RPS 2020 & UGC 2016)', te: 'కొత్త DA (RPS 2020, UGC 2016)' },
      { en: 'Verify a G.O. on GOIR', te: 'GOIR లో G.O. వెరిఫై చేయండి' },
      { en: 'Privacy & disclaimer info', te: 'ప్రైవసీ, డిస్‌క్లెయిమర్ వివరాలు' },
    ],
  },
];
