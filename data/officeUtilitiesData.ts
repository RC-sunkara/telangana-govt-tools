export interface TreasuryChecklistItem {
  id: string;
  title: string;
  titleTE: string;
  billType: string;
  items: string[];
}

export interface DeptTestQuestion {
  id: string;
  paper: string;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface GoVaultEntry {
  goNumber: string;
  date: string;
  subject: string;
  subjectTE: string;
  category: 'RPS 2020' | 'Leave & LTC' | 'Pension' | 'Conduct & CCA' | 'Tax & IFMIS';
  summary: string;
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
  },
  {
    id: 'el-surrender',
    title: 'Earned Leave Surrender Bill',
    titleTE: 'సంపాదిత సెలవు (EL) సరెండర్ బిల్లు',
    billType: 'EL Encashment Bill',
    items: [
      'Sanction order (15 days / 30 days as per 12-month / 24-month block)',
      'Service Register (SR) extract showing EL balance at credit',
      'Calculation sheet (Basic Pay + DA as on 1st of month of surrender)',
      'Certificate that EL was not surrendered during the same block period',
    ],
  },
  {
    id: 'medical-reimb',
    title: 'Medical Reimbursement Claim',
    titleTE: 'వైద్య ఖర్చుల రీయింబర్స్‌మెంట్',
    billType: 'EHS / Medical Claim',
    items: [
      'Appendix-II application & Essentiality Certificate signed by Authorized Medical Attendant',
      'Original itemized hospital bills & discharge summary',
      'Scrutiny certificate from DM&HO / Superintendent',
      'Non-drawal & dependency declaration',
    ],
  },
];

export const DEPT_TEST_QUESTIONS: DeptTestQuestion[] = [
  {
    id: 'q1',
    paper: 'Paper 88 / 97 - Accounts & Service Rules',
    topic: 'TG Leave Rules',
    question: 'What is the maximum Earned Leave (EL) an employee can accumulate at credit under TG Leave Rules?',
    options: ['240 days', '286 days', '300 days', '330 days'],
    correctIndex: 2,
    explanation: 'Maximum EL accumulation is 300 days. Once balance crosses 286 days, upcoming half-yearly 15-day credits risk lapsing beyond 300.',
  },
  {
    id: 'q2',
    paper: 'Paper 141 - TG Civil Services (CCA) Rules',
    topic: 'TG Conduct & CCA Rules',
    question: 'Under TG CS (CCA) Rules, 1991, which penalty is classified as a Minor Penalty?',
    options: ['Compulsory retirement', 'Censure', 'Dismissal from service', 'Removal from service'],
    correctIndex: 1,
    explanation: 'Censure, withholding of increments without cumulative effect, and recovery from pay are Minor Penalties under Rule 9.',
  },
  {
    id: 'q3',
    paper: 'Paper 88 - Fundamental Rules',
    topic: 'Pay Fixation & AAS',
    question: 'Under Telangana Automatic Advancement Scheme (AAS), after how many years of service in a post is Special Grade (SG) granted?',
    options: ['6 years', '8 years', '12 years', '18 years'],
    correctIndex: 0,
    explanation: 'TG AAS milestones are 6 yrs (Special Grade), 12 yrs (SPP-IA), 18 yrs (SPP-IB), and 24 yrs (SPP-II).',
  },
  {
    id: 'q4',
    paper: 'Paper 97 - Financial Code & Treasury',
    topic: 'IFMIS & Treasury',
    question: 'What is the maximum Death-cum-Retirement Gratuity (DCRG) ceiling under Telangana RPS 2020?',
    options: ['₹10,00,000', '₹12,00,000', '₹16,00,000', '₹20,00,000'],
    correctIndex: 2,
    explanation: 'Under Telangana RPS 2020 (G.O.Ms.No.51 Finance), the maximum DCRG ceiling was enhanced to ₹16,00,000.',
  },
  {
    id: 'q5',
    paper: 'Paper 148 - Pension & Superannuation',
    topic: 'Superannuation',
    question: 'In Telangana, what is the age of superannuation for regular State Government employees?',
    options: ['58 years', '60 years', '61 years', '62 years'],
    correctIndex: 2,
    explanation: 'Age of superannuation was enhanced to 61 years; if DOB is the 1st of a month, retirement falls on the last day of the preceding month.',
  },
  {
    id: 'q6',
    paper: 'Paper 88 - Fundamental Rules',
    topic: 'TG Leave Rules',
    question: 'How many days of Half Pay Leave (HPL) are credited per completed year of service?',
    options: ['10 days', '15 days', '20 days', '30 days'],
    correctIndex: 2,
    explanation: '20 days of Half Pay Leave are credited for each completed year of service (or 10 days per half-year).',
  },
];

export const GO_VAULT_LIST: GoVaultEntry[] = [
  {
    goNumber: 'G.O.Ms.No.51, Finance (HRM.IV)',
    date: '11-06-2021',
    subject: 'Telangana Revised Pay Scales (RPS) 2020 — Pay Fixation & Fitment 30%',
    subjectTE: 'తెలంగాణ RPS 2020 — వేతన స్థిరీకరణ & 30% ఫిట్‌మెంట్',
    category: 'RPS 2020',
    summary: 'Master RPS 2020 notification fixing minimum basic pay ₹19,000, maximum ₹1,62,070, and ₹16L gratuity ceiling.',
  },
  {
    goNumber: 'G.O.Ms.No.45, Finance (HRM.III)',
    date: '30-03-2021',
    subject: 'Enhancement of Superannuation Age from 58 to 61 Years',
    subjectTE: 'పదవీ విరమణ వయస్సు 58 నుండి 61 ఏళ్లకు పెంపు',
    category: 'Pension',
    summary: 'Amends TG Public Employment (Regulation of Age of Superannuation) Act to 61 years.',
  },
  {
    goNumber: 'G.O.Ms.No.153, Finance (HRM.I)',
    date: '04-05-2018',
    subject: 'Earned Leave Encashment at Retirement — Maximum 300 Days',
    subjectTE: 'రిటైర్మెంట్ సమయంలో 300 రోజుల EL ఎన్‌క్యాష్‌మెంట్',
    category: 'Leave & LTC',
    summary: 'Clarifies calculation of EL encashment at retirement and annual 15-day surrender guidelines.',
  },
  {
    goNumber: 'G.O.Ms.No.249, GA (Ser.C)',
    date: '11-09-2014',
    subject: 'TG Civil Services (Conduct) & (CCA) Rules Adoption',
    subjectTE: 'TG సివిల్ సర్వీసెస్ ప్రవర్తన & CCA నిబంధనలు',
    category: 'Conduct & CCA',
    summary: 'Governs disciplinary proceedings, memo replies, minor/major penalties, and appeal timelines.',
  },
];
