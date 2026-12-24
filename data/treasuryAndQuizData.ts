import { BilingualText } from './ifmsTutorialTypes';

export interface TreasuryChecklist {
  id: string;
  formCode: string;
  title: BilingualText;
  items: BilingualText[];
}

export const TREASURY_CHECKLISTS: TreasuryChecklist[] = [
  {
    id: 'form-47-salary',
    formCode: 'TSTC Form-47',
    title: { en: 'Monthly Salary Bill Checklist', te: 'నెలవారీ జీతపు బిల్లు చెక్‌లిస్ట్' },
    items: [
      { en: 'Correct Bill ID, Dept Code, Treasury Code & HOA verified.', te: 'సరైన Bill ID, Dept Code, Treasury Code & HOA నిర్ధారించుకున్నాము.' },
      { en: 'Staff count matches attendance & Cadre Strength table.', te: 'సిబ్బంది సంఖ్య హాజరు & Cadre Strength తో సరిపోయింది.' },
      { en: 'AG GPF, CPS, GIS, PT, TSGLI subscription & loan schedules match net deductions.', te: 'GPF, CPS, GIS, PT, TSGLI షెడ్యూల్స్ మొత్తాలు సరిపోయాయి.' },
      { en: 'All employee bank account numbers & IFSC codes verified.', te: 'అందరి బ్యాంక్ అకౌంట్ నంబర్లు & IFSC కోడ్‌లు చెక్ చేశాము.' },
      { en: 'Digital signature stamp verified after DDO Checker → C-DAC e-Sign.', te: 'DDO Checker → C-DAC e-Sign తర్వాత డిజిటల్ సంతకం చూశాము.' },
    ],
  },
  {
    id: 'form-47-arrears',
    formCode: 'Form-47 (Supp.)',
    title: { en: 'Arrear & Supplementary Bill Checklist', te: 'బకాయి & సప్లిమెంటరీ బిల్లు చెక్‌లిస్ట్' },
    items: [
      { en: 'Each arrear row covers exactly one calendar month (no multi-month range).', te: 'ప్రతి రో సరిగ్గా ఒకే నెలకు మాత్రమే ఉంది.' },
      { en: 'Signed Sanction Order / G.O. / Proceedings PDF attached.', te: 'సంతకం చేసిన శాంక్షన్ ఆర్డర్ / G.O. PDF జతచేశాము.' },
      { en: 'Due vs. Drawn Basic, DA, HRA, CCA & CPS/PT differences match Service Register.', te: 'SR తో Due/Drawn బేసిక్, DA, HRA, CCA, CPS/PT తేడాలు సరిపోయాయి.' },
      { en: 'Surrender Leave bill preferred within 90 days of sanction order.', te: 'సరెండర్ లీవ్ బిల్ శాంక్షన్ ఆర్డర్ నుండి 90 రోజుల్లోపు సమర్పిస్తున్నాము.' },
      { en: 'Final EL + HPL encashment combined days ≤ 300.', te: 'ఫైనల్ EL + HPL కలిపి 300 రోజులకు మించకుండా ఉంది.' },
    ],
  },
  {
    id: 'works-dwa',
    formCode: 'DWA / GST',
    title: { en: 'Works Bill Essential Checklist', te: 'వర్క్స్ బిల్లు ముఖ్య చెక్‌లిస్ట్' },
    items: [
      { en: 'Admin Sanction, Technical Sanction, Agreement & Work ID approved.', te: 'Admin, Tech శాంక్షన్లు, అగ్రిమెంట్, వర్క్ ఐడి ఆమోదించబడ్డాయి.' },
      { en: 'Gross claim does not exceed Eligible TS Balance Amount.', te: 'బిల్ మొత్తం Eligible TS Balance ను దాటలేదు.' },
      { en: 'Deductions do not exceed Net Bill Amount.', te: 'కోతలు Net Amount ను దాటలేదు.' },
      { en: 'GSTIN verified & CGST/SGST (1%+1%) TDS applied where applicable.', te: 'GSTIN & CGST/SGST TDS సరిగ్గా వర్తింపజేశాము.' },
      { en: 'All 34 Scrutiny Checkpoints answered + QC Certificate attached.', te: '34 స్క్రూటినీ పాయింట్లు + QC సర్టిఫికెట్ జతచేశాము.' },
    ],
  },
];

export interface QuickQuizQuestion {
  id: string;
  question: BilingualText;
  options: BilingualText[];
  correctIndex: number;
  explanation: BilingualText;
}

export const IFMS_QUIZ_QUESTIONS: QuickQuizQuestion[] = [
  {
    id: 'q1',
    question: {
      en: 'What is the maximum combined EL + HPL days IFMIS allows in a Final EL Encashment bill for retired employees?',
      te: 'రిటైర్డ్ ఉద్యోగుల Final EL ఎన్‌క్యాష్‌మెంట్ బిల్లులో IFMIS అనుమతించే గరిష్ట EL + HPL రోజులు ఎన్ని?',
    },
    options: [
      { en: '286 days', te: '286 రోజులు' },
      { en: '300 days', te: '300 రోజులు' },
      { en: '365 days', te: '365 రోజులు' },
      { en: '180 days', te: '180 రోజులు' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'IFMIS triggers a blocking "Check Leaves! Total Leaves to encash should be <= 300" alert if EL + HPL exceeds 300 days.',
      te: 'EL + HPL కలిపి 300 రోజులు మించితే IFMIS "Check Leaves! <= 300" అలర్ట్ చూపించి బిల్లును ఆపేస్తుంది.',
    },
  },
  {
    id: 'q2',
    question: {
      en: 'How many times can a specific employee be removed from a Form-47 monthly salary bill in one financial year?',
      te: 'ఒక ఆర్థిక సంవత్సరంలో Form-47 నెలవారీ జీతపు బిల్లు నుండి ఒక ఉద్యోగిని ఎన్నిసార్లు తొలగించగలరు?',
    },
    options: [
      { en: '1 time', te: '1 సారి' },
      { en: '2 times', te: '2 సార్లు' },
      { en: '5 times', te: '5 సార్లు' },
      { en: 'Unlimited times', te: 'ఎన్నిసార్లైనా' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'The IFMIS confirmation modal explicitly warns: "You can only remove for a maximum of 2 times in a financial year."',
      te: 'IFMIS కన్ఫర్మేషన్ పాప్-అప్ స్పష్టంగా "ఒక ఆర్థిక సంవత్సరంలో గరిష్టంగా 2 సార్లు మాత్రమే" అని చూపిస్తుంది.',
    },
  },
  {
    id: 'q3',
    question: {
      en: 'For a Legal Heir Bill, what MUST be completed before selecting the heir inside Form-47?',
      te: 'లీగల్ హెయిర్ బిల్లులో Form-47 లో పేరు కనిపించాలంటే ముందుగా ఏ రెండు దశలు పూర్తి చేయాలి?',
    },
    options: [
      { en: 'Only submit a manual note file', te: 'కేవలం నోట్-ఫైల్ పంపడం' },
      { en: 'Add bank account as New Agency in Bills Section, then Map Legal Heir in HR Section', te: 'Bills Section లో Add New Agency + HR Section లో Map Legal Heir' },
      { en: 'Create a new DDO code', te: 'కొత్త DDO కోడ్ క్రియేట్ చేయడం' },
      { en: 'Skip directly to Print Bill', te: 'నేరుగా Print Bill కు వెళ్లడం' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'First register the heir’s bank account (with verified IFSC) under Add New Agency, then link it to the expired employee’s code under HR → Map Legal Heir.',
      te: 'ముందుగా Add New Agency లో బ్యాంక్ అకౌంట్ నమోదు చేసి, ఆపై HR → Map Legal Heir లో మరణించిన ఉద్యోగితో మ్యాప్ చేయాలి.',
    },
  },
  {
    id: 'q4',
    question: {
      en: 'In the 2026 C-DAC Aadhaar e-Sign workflow, which Aadhaar number is accepted for digitally signing a bill?',
      te: '2026 C-DAC ఆధార్ e-Sign విధానంలో ఏ ఆధార్ నంబర్ మాత్రమే అంగీకరించబడుతుంది?',
    },
    options: [
      { en: 'Any clerk’s Aadhaar', te: 'ఏ క్లర్క్ ఆధార్ అయినా' },
      { en: 'The Aadhaar linked to the Employee Code mapped in DDO Profile → Employee Details', te: 'DDO Profile → Employee Details లో మ్యాప్ చేసిన Employee Code యొక్క ఆధార్' },
      { en: 'Any retired employee’s Aadhaar', te: 'ఏ రిటైర్డ్ ఉద్యోగి ఆధార్ అయినా' },
      { en: 'No Aadhaar is needed', te: 'ఆధార్ అవసరం లేదు' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'IFMIS strictly checks Aadhaar against the DDO’s mapped Employee Code under Profile → Employee Details before accepting the C-DAC OTP.',
      te: 'C-DAC OTP సబ్మిట్ చేసే ముందు DDO Profile లో మ్యాప్ చేసిన Employee Code ఆధార్‌తోనే సరిపోలుస్తుంది.',
    },
  },
  {
    id: 'q5',
    question: {
      en: 'How should date ranges be selected inside Form-47 Increment / Pay Fixation / AAS arrear bills?',
      te: 'ఇంక్రిమెంట్ / పే ఫిక్సేషన్ / AAS బకాయి బిల్లుల్లో తేదీలను ఎలా ఎంచుకోవాలి?',
    },
    options: [
      { en: 'Select the full 12-month period in one row', te: 'ఒకే రో లో 12 నెలలు' },
      { en: 'One calendar month per row (then clone using "+" icon)', te: 'ఒక్కో రో కు ఒకే నెల ("+" బటన్‌తో తదుపరి నెలలు)' },
      { en: 'Skip dates completely', te: 'తేదీలు లేకుండా' },
      { en: 'Enter future months only', te: 'భవిష్యత్తు నెలలు మాత్రమే' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Multi-month ranges in one row trigger an error in IFMIS. Always enter one month per row and use the "+" button to duplicate consecutive months.',
      te: 'ఒకే రో లో పలు నెలలు ఎంచుకుంటే ఎర్రర్ వస్తుంది. ఒక్కో రో కు ఒకే నెల ఇచ్చి "+" ద్వారా తదుపరి నెలలు జోడించాలి.',
    },
  },
  {
    id: 'q6',
    question: {
      en: 'How many Scrutiny Checkpoints must be answered while submitting a DWA Works Bill in IFMIS?',
      te: 'DWA వర్క్స్ బిల్లు సమర్పించేటప్పుడు ఎన్ని స్క్రూటినీ పాయింట్లను పూర్తి చేయాలి?',
    },
    options: [
      { en: '5 items', te: '5 అంశాలు' },
      { en: '12 items', te: '12 అంశాలు' },
      { en: '34 items', te: '34 అంశాలు' },
      { en: '100 items', te: '100 అంశాలు' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'The IFMIS DWA Works Bill screen includes 34 mandatory Scrutiny Items (Yes/No/N/A), plus QC Certificate upload and check-measurement entries.',
      te: 'DWA వర్క్స్ బిల్ స్క్రీన్‌లో 34 స్క్రూటినీ అంశాలు (Yes/No/N/A) మరియు QC సర్టిఫికెట్ అప్‌లోడ్ ఉంటాయి.',
    },
  },
];

export const KEY_GO_REFERENCES: {
  code: string;
  topicEn: string;
  topicTe: string;
  noteEn: string;
  noteTe: string;
}[] = [
  {
    code: 'TSTC Form-47',
    topicEn: 'Salary, Supplementary, Arrears, Final EL & Legal Heir',
    topicTe: 'జీతపు, సప్లిమెంటరీ, బకాయి, ఫైనల్ EL & లీగల్ హెయిర్ బిల్లులు',
    noteEn: 'Core employee claim form used inside Bills Section → Bill Entry.',
    noteTe: 'Bills Section → Bill Entry లో ఉద్యోగుల బిల్లులన్నీ ఈ ఫారంలో వేస్తారు.',
  },
  {
    code: 'APTC Form-40 / 52 / e-Sanction',
    topicEn: 'Contingent & Non-Salary Office Claims',
    topicTe: 'కంటింజెంట్ & ఇతర కార్యాలయ ఖర్చు బిల్లులు',
    noteEn: 'Route through e-Sanction (Maker → Approver) then pull into Other Bills.',
    noteTe: 'e-Sanction ఆమోదం తర్వాత Other Bills లోకి ఆటో-ప్రీఫిల్ అవుతుంది.',
  },
  {
    code: 'DWA Works Bill + Form 60A/60C',
    topicEn: 'Public Works, Termination & Contractor Transfer',
    topicTe: 'ప్రభుత్వ పనులు, టర్మినేషన్ & కాంట్రాక్టర్ మార్పు',
    noteEn: 'Form 60A handles work termination; Form 60C transfers balance work to a new contractor.',
    noteTe: 'Form 60A పని రద్దు కోసం; Form 60C మిగిలిన పనిని కొత్త కాంట్రాక్టర్‌కు మార్చడానికి.',
  },
  {
    code: '90-Day Rule',
    topicEn: 'Surrender of Earned Leave Bill Validity',
    topicTe: 'సరెండర్ లీవ్ బిల్ చెల్లుబాటు గడువు',
    noteEn: 'Present the EL surrender encashment bill at Treasury within 90 days of the sanction order.',
    noteTe: 'శాంక్షన్ ఆర్డర్ జారీ అయిన 90 రోజుల్లోపు ట్రెజరీలో బిల్లు సమర్పించాలి.',
  },
];
