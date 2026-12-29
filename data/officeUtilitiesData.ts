export interface TreasuryChecklistItem {
  id: string;
  title: string;
  titleTE: string;
  billType: string;
  items: string[];
  itemsTE: string[];
}

export interface DeptTestQuestion {
  id: string;
  paper: string;
  paperTE: string;
  topic: string;
  topicTE: string;
  question: string;
  questionTE: string;
  options: string[];
  optionsTE: string[];
  correctIndex: number;
  explanation: string;
  explanationTE: string;
}

export interface GoVaultEntry {
  goNumber: string;
  date: string;
  subject: string;
  subjectTE: string;
  category: 'RPS 2020' | 'Leave & LTC' | 'Pension' | 'Conduct & CCA' | 'Tax & IFMIS';
  summary: string;
  summaryTE: string;
}

export const TREASURY_CHECKLISTS: TreasuryChecklistItem[] = [
  {
    id: 'da-arrear',
    title: 'DA / DR Arrear Claim Bill',
    titleTE: 'DA / DR బకాయి బిల్లు',
    billType: 'IFMIS Form 47 / Arrear Bill',
    items: [
      'Sanction proceedings copy referencing Finance G.O.Ms.No.',
      'Month-wise Due vs Drawn statement signed by DDO',
      'GPF Schedule (for pre-2004 employees) or CPS 10% + 14% PRAN recovery sheet',
      'Non-drawal certificate from DDO',
    ],
    itemsTE: [
      'Finance GO నంబర్ ఉన్న శాంక్షన్ ప్రొసీడింగ్స్ కాపీ జతచేయండి.',
      'DDO సంతకం చేసిన నెలవారీ Due & Drawn స్టేట్‌మెంట్.',
      'పాత ఉద్యోగులకు (2004 ముందు) GPF షెడ్యూల్, CPS వారికి 10% + 14% PRAN షీట్.',
      'ఈ బకాయి ఇంతకుముందు డ్రా చేయలేదని DDO నాన్-డ్రాయల్ సర్టిఫికెట్.',
    ],
  },
  {
    id: 'el-surrender',
    title: 'Earned Leave Surrender Bill',
    titleTE: 'EL సరెండర్ బిల్లు',
    billType: 'EL Encashment Bill',
    items: [
      'Sanction order (15 days / 30 days as per 12-month / 24-month block)',
      'Service Register (SR) extract showing EL balance at credit',
      'Calculation sheet (Basic Pay + DA as on 1st of month of surrender)',
      'Certificate that EL was not surrendered during the same block period',
    ],
    itemsTE: [
      '12 నెలలకు 15 రోజులు / 24 నెలలకు 30 రోజుల సరెండర్ శాంక్షన్ ఆర్డర్.',
      'మీ EL బ్యాలెన్స్ చూపే Service Register (SR) పేజీ కాపీ.',
      'సరెండర్ చేసిన నెల 1వ తేదీ నాటి బేసిక్ పే + DA లెక్కింపు షీట్.',
      'ఇదే బ్లాక్ పీరియడ్‌లో ముందు సరెండర్ చేయలేదని సర్టిఫికెట్.',
    ],
  },
  {
    id: 'medical-reimb',
    title: 'Medical Reimbursement Claim',
    titleTE: 'మెడికల్ రీయింబర్స్‌మెంట్ బిల్లు',
    billType: 'EHS / Medical Claim',
    items: [
      'Appendix-II application & Essentiality Certificate signed by Authorized Medical Attendant',
      'Original itemized hospital bills & discharge summary',
      'Scrutiny certificate from DM&HO / Superintendent',
      'Non-drawal & dependency declaration',
    ],
    itemsTE: [
      'డాక్టర్ సంతకం చేసిన Appendix-II ఫారం & ఎసెన్షియాలిటీ సర్టిఫికెట్.',
      'ఆసుపత్రి ఒరిజినల్ బిల్లులు & డిశ్చార్జ్ సమ్మరీ.',
      'DM&HO / సూపరింటెండెంట్ స్క్రూటినీ సర్టిఫికెట్.',
      'నాన్-డ్రాయల్ & డిపెండెన్సీ డిక్లరేషన్.',
    ],
  },
  {
    id: 'first-pay-joining',
    title: 'First Pay / New Appointment Salary Bill',
    titleTE: 'మొదటి జీతం / కొత్త నియామకపు బిల్లు',
    billType: 'IFMIS Form-47 (Initial)',
    items: [
      'Appointment order & Joining Report accepted by Head of Office',
      'Physical fitness certificate & age/qualification verification copy',
      'IFMIS Employee ID / CPS PRAN allotment & verified bank passbook copy',
      'Cadre Strength vacancy clearance & SR opening attestation',
    ],
    itemsTE: [
      'నియామకపు ఉత్తర్వు & హెడ్ ఆఫ్ ఆఫీస్ ఆమోదించిన జాయినింగ్ రిపోర్ట్.',
      'మెడికల్ ఫిట్‌నెస్ & వయస్సు/విద్యార్హత ధృవీకరణ కాపీ.',
      'IFMIS ID / CPS PRAN కేటాయింపు & ధృవీకరించిన బ్యాంక్ పాస్‌బుక్ కాపీ.',
      'కేడర్ స్ట్రెంత్ ఖాళీ ధృవీకరణ & SR ఓపెనింగ్ అటెస్టేషన్.',
    ],
  },
  {
    id: 'promotion-aas-fixation',
    title: 'Promotion / AAS Pay Fixation Bill',
    titleTE: 'ప్రమోషన్ / AAS పే ఫిక్సేషన్ బిల్లు',
    billType: 'Supplementary / Arrear Bill',
    items: [
      'Promotion / AAS sanction proceedings citing relevant scale & grade',
      'Written FR 22-B option letter (promotion date vs DNI date)',
      'Pay fixation statement & attested Service Register (SR) extract',
      'Month-wise Due vs Drawn sheet & Non-Drawal certificate',
    ],
    itemsTE: [
      'స్కేల్ & గ్రేడ్ చూపే ప్రమోషన్ లేదా AAS శాంక్షన్ ప్రొసీడింగ్స్.',
      'రాతపూర్వక FR 22-B ఆప్షన్ లేఖ (ప్రమోషన్ తేదీ vs DNI తేదీ).',
      'పే ఫిక్సేషన్ స్టేట్‌మెంట్ & అటెస్టెడ్ SR పేజీ కాపీ.',
      'నెలవారీ Due vs Drawn షీట్ & నాన్-డ్రాయల్ సర్టిఫికెట్.',
    ],
  },
  {
    id: 'transfer-lpc',
    title: 'Transfer Joining & LPC Claim Bill',
    titleTE: 'బదిలీ జాయినింగ్ & LPC బిల్లు',
    billType: 'Salary / Joining Time Bill',
    items: [
      'Transfer order, Relieving order & Joining Report',
      'Last Pay Certificate (LPC) with up-to-date deductions & advances',
      'Revised station HRA/CCA slab check in IFMIS',
      'Joining time admissibility sheet (if applicable)',
    ],
    itemsTE: [
      'బదిలీ ఉత్తర్వు, రిలీవింగ్ ఆర్డర్ & జాయినింగ్ రిపోర్ట్.',
      'అన్ని కోతలు & అడ్వాన్స్‌లు ఉన్న తాజా Last Pay Certificate (LPC).',
      'IFMIS లో కొత్త స్టేషన్ HRA/CCA స్లాబ్ తనిఖీ.',
      'జాయినింగ్ టైం అర్హత షీట్ (అవసరమైతే).',
    ],
  },
  {
    id: 'annual-increment',
    title: 'Annual Increment Release Bill',
    titleTE: 'వార్షిక ఇంక్రిమెంట్ బిల్లు',
    billType: 'IFMIS Form-47 / Arrear',
    items: [
      'Increment sanction proceedings by competent authority',
      'SR verification entry & check for any EOL / suspension deferment',
      'Updated Basic Pay stage confirmed in RPS 2020 Master Scale',
      'Non-drawal certificate if claiming delayed increment arrears',
    ],
    itemsTE: [
      'అధికారి జారీ చేసిన ఇంక్రిమెంట్ శాంక్షన్ ప్రొసీడింగ్స్.',
      'SR నమోదు & EOL/సస్పెన్షన్ వల్ల తేదీ మారలేదో తనిఖీ.',
      'RPS 2020 మాస్టర్ స్కేల్‌లో కొత్త బేసిక్ పే స్టేజ్ నిర్ధారణ.',
      'ఆలస్యమైన ఇంక్రిమెంట్ బకాయి అయితే నాన్-డ్రాయల్ సర్టిఫికెట్.',
    ],
  },
  {
    id: 'advances-gpf-festival',
    title: 'Advances Bill (Festival / GPF / HBA)',
    titleTE: 'అడ్వాన్స్ బిల్లు (ఫెస్టివల్ / GPF / HBA)',
    billType: 'Advance Claim Bill',
    items: [
      'Sanction order with amount, recovery count & interest rule',
      'GPF account slip / eligibility balance sheet (for GPF advance)',
      'Undertaking / surety bond or nil-pending-advance declaration',
      'Correct Head of Account (HoA) & budget availability token',
    ],
    itemsTE: [
      'మొత్తం, వాయిదాల సంఖ్య ఉన్న అడ్వాన్స్ శాంక్షన్ ఆర్డర్.',
      'GPF అడ్వాన్స్ అయితే తాజా GPF బ్యాలెన్స్ స్లిప్.',
      'అండర్‌టేకింగ్ / పాత అడ్వాన్స్ పెండింగ్ లేదని డిక్లరేషన్.',
      'సరైన Head of Account (HoA) & బడ్జెట్ టోకెన్.',
    ],
  },
  {
    id: 'prc-arrear',
    title: 'PRC / Pay Revision Arrear Bill',
    titleTE: 'PRC / పే రివిజన్ బకాయి బిల్లు',
    billType: 'Arrear Claim Bill',
    items: [
      'PRC fixation statement approved by DDO & verified in SR',
      'Month-wise Due vs Drawn (Old Scale vs Revised Scale)',
      'Applicable installment split & GPF/CPS recovery schedule',
      'Non-drawal certificate signed by DDO',
    ],
    itemsTE: [
      'DDO ఆమోదించి SR లో నమోదు చేసిన PRC ఫిక్సేషన్ స్టేట్‌మెంట్.',
      'పాత vs కొత్త స్కేల్ నెలవారీ Due vs Drawn స్టేట్‌మెంట్.',
      'విడతల వారీ GPF/CPS రికవరీ షెడ్యూల్.',
      'DDO సంతకం చేసిన నాన్-డ్రాయల్ సర్టిఫికెట్.',
    ],
  },
  {
    id: 'pension-proposal',
    title: 'Retirement Pension & Terminal Benefits Proposal',
    titleTE: 'రిటైర్మెంట్ పెన్షన్ ప్రతిపాదన ప్యాకేజీ',
    billType: 'e-Pension / AG / Treasury',
    items: [
      'Updated & annually verified Service Register (SR) from joining date',
      'Commutation form, Family/DCRG/GPF nominations & joint photographs',
      'No-Dues / No-Inquiry certificates & LPC',
      'Final EL/HPL balance sheet (max 300 days) & bank mandate details',
    ],
    itemsTE: [
      'జాయినింగ్ నుండి ప్రతి ఏటా ధృవీకరించిన పూర్తి Service Register (SR).',
      'కమ్యూటేషన్ ఫారం, కుటుంబ/DCRG/GPF నామినేషన్లు & జాయింట్ ఫోటోలు.',
      'No-Dues / విచారణ పెండింగ్ లేదనే సర్టిఫికెట్లు & LPC.',
      'చివరి EL/HPL బ్యాలెన్స్ షీట్ (గరిష్టం 300 రోజులు) & బ్యాంక్ వివరాలు.',
    ],
  },
];

export const DEPT_TEST_QUESTIONS: DeptTestQuestion[] = [
  {
    id: 'q1',
    paper: 'Paper 88 / 97 - Accounts & Service Rules',
    paperTE: 'పేపర్ 88 / 97 — అకౌంట్స్ & సర్వీస్ రూల్స్',
    topic: 'TG Leave Rules',
    topicTE: 'TG సెలవుల రూల్స్',
    question:
      'What is the maximum Earned Leave (EL) an employee can accumulate at credit under TG Leave Rules?',
    questionTE: 'TG లీవ్ రూల్స్ ప్రకారం ఒక ఉద్యోగి ఖాతాలో గరిష్టంగా ఎన్ని ELలు నిల్వ ఉండొచ్చు?',
    options: ['240 days', '286 days', '300 days', '330 days'],
    optionsTE: ['240 రోజులు', '286 రోజులు', '300 రోజులు', '330 రోజులు'],
    correctIndex: 2,
    explanation:
      'Maximum EL accumulation is 300 days. Once balance crosses 286 days, upcoming half-yearly 15-day credits risk lapsing beyond 300.',
    explanationTE:
      'EL గరిష్టంగా 300 రోజుల వరకే నిల్వ ఉంటుంది. బ్యాలెన్స్ 286 దాటితే, ఆరు నెలలకొకసారి జమయ్యే 15 రోజుల్లో 300 మించినవి ల్యాప్స్ అయిపోతాయి.',
  },
  {
    id: 'q2',
    paper: 'Paper 141 - TG Civil Services (CCA) Rules',
    paperTE: 'పేపర్ 141 — CCA రూల్స్',
    topic: 'TG Conduct & CCA Rules',
    topicTE: 'కాండక్ట్ & CCA రూల్స్',
    question:
      'Under TG CS (CCA) Rules, 1991, which penalty is classified as a Minor Penalty?',
    questionTE: 'TG CS (CCA) రూల్స్ 1991 ప్రకారం కింది వాటిలో చిన్న శిక్ష (Minor Penalty) ఏది?',
    options: [
      'Compulsory retirement',
      'Censure',
      'Dismissal from service',
      'Removal from service',
    ],
    optionsTE: [
      'బలవంతపు రిటైర్మెంట్',
      'సెన్ష్యూర్ (మందలింపు)',
      'ఉద్యోగం నుండి డిస్మిస్',
      'ఉద్యోగం నుండి తొలగింపు',
    ],
    correctIndex: 1,
    explanation:
      'Censure, withholding of increments without cumulative effect, and recovery from pay are Minor Penalties under Rule 9.',
    explanationTE:
      'Rule 9 ప్రకారం సెన్ష్యూర్ (మందలింపు), క్యుములేటివ్ ఎఫెక్ట్ లేకుండా ఇంక్రిమెంట్ ఆపడం, జీతం నుండి రికవరీ లాంటివి మైనర్ పెనాల్టీలు.',
  },
  {
    id: 'q3',
    paper: 'Paper 88 - Fundamental Rules',
    paperTE: 'పేపర్ 88 — ఫండమెంటల్ రూల్స్',
    topic: 'Pay Fixation & AAS',
    topicTE: 'పే ఫిక్సేషన్ & AAS',
    question:
      'Under Telangana Automatic Advancement Scheme (AAS), after how many years of service in a post is Special Grade (SG) granted?',
    questionTE: 'ఒకే పోస్టులో ఎన్ని ఏళ్ల సర్వీసు పూర్తయితే స్పెషల్ గ్రేడ్ (AAS) ఇస్తారు?',
    options: ['6 years', '8 years', '12 years', '18 years'],
    optionsTE: ['6 ఏళ్లు', '8 ఏళ్లు', '12 ఏళ్లు', '18 ఏళ్లు'],
    correctIndex: 0,
    explanation:
      'TG AAS milestones are 6 yrs (Special Grade), 12 yrs (SPP-IA), 18 yrs (SPP-IB), and 24 yrs (SPP-II).',
    explanationTE:
      'తెలంగాణ AAS స్లాబ్‌లు: 6 ఏళ్లకు SG, 12 ఏళ్లకు SPP-IA, 18 ఏళ్లకు SPP-IB, 24 ఏళ్లకు SPP-II.',
  },
  {
    id: 'q4',
    paper: 'Paper 97 - Financial Code & Treasury',
    paperTE: 'పేపర్ 97 — ట్రెజరీ & ఫైనాన్షియల్ కోడ్',
    topic: 'IFMIS & Treasury',
    topicTE: 'IFMIS & ట్రెజరీ',
    question:
      'What is the maximum Death-cum-Retirement Gratuity (DCRG) ceiling under Telangana RPS 2020?',
    questionTE: 'తెలంగాణ RPS 2020 ప్రకారం రిటైర్మెంట్ గ్రాట్యుటీ (DCRG) గరిష్ట పరిమితి ఎంత?',
    options: ['₹10,00,000', '₹12,00,000', '₹16,00,000', '₹20,00,000'],
    optionsTE: ['₹10 లక్షలు', '₹12 లక్షలు', '₹16 లక్షలు', '₹20 లక్షలు'],
    correctIndex: 2,
    explanation:
      'Under Telangana RPS 2020 (G.O.Ms.No.51 Finance), the maximum DCRG ceiling was enhanced to ₹16,00,000.',
    explanationTE:
      'G.O.Ms.No.51 ప్రకారం RPS 2020 లో DCRG గరిష్ట పరిమితిని ₹16,00,000 కు పెంచారు.',
  },
  {
    id: 'q5',
    paper: 'Paper 148 - Pension & Superannuation',
    paperTE: 'పేపర్ 148 — పెన్షన్ & రిటైర్మెంట్',
    topic: 'Superannuation',
    topicTE: 'రిటైర్మెంట్ వయస్సు',
    question:
      'In Telangana, what is the age of superannuation for regular State Government employees?',
    questionTE: 'తెలంగాణ ప్రభుత్వ ఉద్యోగుల రిటైర్మెంట్ వయస్సు ఎంత?',
    options: ['58 years', '60 years', '61 years', '62 years'],
    optionsTE: ['58 ఏళ్లు', '60 ఏళ్లు', '61 ఏళ్లు', '62 ఏళ్లు'],
    correctIndex: 2,
    explanation:
      'Age of superannuation was enhanced to 61 years; if DOB is the 1st of a month, retirement falls on the last day of the preceding month.',
    explanationTE:
      'రిటైర్మెంట్ వయస్సు 61 ఏళ్లకు పెంచారు. పుట్టిన తేదీ నెల 1వ తారీఖు అయితే ముందు నెల చివరి రోజు రిటైర్ అవుతారు.',
  },
  {
    id: 'q6',
    paper: 'Paper 88 - Fundamental Rules',
    paperTE: 'పేపర్ 88 — ఫండమెంటల్ రూల్స్',
    topic: 'TG Leave Rules',
    topicTE: 'TG సెలవుల రూల్స్',
    question:
      'How many days of Half Pay Leave (HPL) are credited per completed year of service?',
    questionTE: 'ప్రతి ఏడాది సర్వీసుకు ఎన్ని రోజుల Half Pay Leave (HPL) జమవుతుంది?',
    options: ['10 days', '15 days', '20 days', '30 days'],
    optionsTE: ['10 రోజులు', '15 రోజులు', '20 రోజులు', '30 రోజులు'],
    correctIndex: 2,
    explanation:
      '20 days of Half Pay Leave are credited for each completed year of service (or 10 days per half-year).',
    explanationTE: 'ప్రతి ఏడాదికి 20 HPLలు జమవుతాయి (ఆరు నెలలకు 10 రోజుల చొప్పున).',
  },
];

export const GO_VAULT_LIST: GoVaultEntry[] = [
  {
    goNumber: 'G.O.Ms.No.51, Finance (HRM.IV)',
    date: '11-06-2021',
    subject: 'Telangana Revised Pay Scales (RPS) 2020 — Pay Fixation & Fitment 30%',
    subjectTE: 'తెలంగాణ RPS 2020 — పే ఫిక్సేషన్ & 30% ఫిట్‌మెంట్',
    category: 'RPS 2020',
    summary:
      'Master RPS 2020 notification fixing minimum basic pay ₹19,000, maximum ₹1,62,070, and ₹16L gratuity ceiling.',
    summaryTE:
      'కనీస బేసిక్ పే ₹19,000, గరిష్టం ₹1,62,070 మరియు ₹16 లక్షల గ్రాట్యుటీ పరిమితిని నిర్ణయించిన ప్రధాన GO.',
  },
  {
    goNumber: 'G.O.Ms.No.45, Finance (HRM.III)',
    date: '30-03-2021',
    subject: 'Enhancement of Superannuation Age from 58 to 61 Years',
    subjectTE: 'రిటైర్మెంట్ వయస్సు 58 నుండి 61 ఏళ్లకు పెంపు',
    category: 'Pension',
    summary:
      'Amends TG Public Employment (Regulation of Age of Superannuation) Act to 61 years.',
    summaryTE: 'రాష్ట్ర ప్రభుత్వ ఉద్యోగుల రిటైర్మెంట్ వయస్సును 61 ఏళ్లుగా మార్చిన అధికారిక GO.',
  },
  {
    goNumber: 'G.O.Ms.No.153, Finance (FR.I)',
    date: '04-05-2010',
    subject: 'Earned Leave Single-Spell Availing Raised to 180 Days',
    subjectTE: 'ఒకేసారి వాడుకునే EL పరిమితి 180 రోజులకు పెంపు',
    category: 'Leave & LTC',
    summary:
      'Enhanced maximum Earned Leave availed at one stretch from 120 to 180 days (separate from the 300-day accumulation/encashment ceiling at retirement).',
    summaryTE: 'ఒకేసారి వాడుకునే ఆర్జిత సెలవు (EL) పరిమితిని 120 నుండి 180 రోజులకు పెంచారు (రిటైర్మెంట్ 300 రోజుల నిల్వ పరిమితి వేరు).',
  },
  {
    goNumber: 'G.O.Ms.No.249, GA (Ser.C)',
    date: '11-09-2014',
    subject: 'TG Civil Services (Conduct) & (CCA) Rules Adoption',
    subjectTE: 'TG కాండక్ట్ & CCA రూల్స్ అడాప్షన్',
    category: 'Conduct & CCA',
    summary:
      'Governs disciplinary proceedings, memo replies, minor/major penalties, and appeal timelines.',
    summaryTE: 'మెమో జవాబులు, క్రమశిక్షణా చర్యలు, చిన్న/పెద్ద శిక్షలు, అప్పీల్ గడువుల రూల్స్ అన్నీ ఇందులో ఉంటాయి.',
  },
];
