export interface RuleAssignmentModule {
  id: string;
  title: string;
  titleTE: string;
  ruleRef: string;
  durationMins: number;
  scenario: string;
  question: string;
  options: string[];
  correctIndex: number;
  takeaway: string;
}

export const RULE_ASSIGNMENT_MODULES: RuleAssignmentModule[] = [
  {
    id: 'mod-1',
    title: 'Module 1: EL Accumulation & 286-Day Alert',
    titleTE: 'మాడ్యూల్ 1: EL నిల్వ & 286 రోజుల హెచ్చరిక',
    ruleRef: 'TG Leave Rules — Rule 17',
    durationMins: 5,
    scenario: 'An employee has 292 days of Earned Leave as on 30th June. On 1st July, 15 days of EL are credited.',
    question: 'How many days of EL will stand at credit after the 1st July credit?',
    options: ['307 days', '300 days (7 days lapse unless surrendered/availed)', '292 days', '286 days'],
    correctIndex: 1,
    takeaway: 'EL accumulation is capped at 300 days. Surrender 15 days before crossing 286 days to avoid losing leave.',
  },
  {
    id: 'mod-2',
    title: 'Module 2: Promotion Fixation (FR 22-B vs Next Increment)',
    titleTE: 'మాడ్యూల్ 2: ప్రమోషన్ పే ఫిక్సేషన్ (FR 22-B)',
    ruleRef: 'TG Fundamental Rules — FR 22(a)(i) / 22-B',
    durationMins: 6,
    scenario: 'An employee promoted in October has their regular annual increment due in January.',
    question: 'Which option usually yields higher cumulative pay over the year?',
    options: [
      'Immediate fixation on date of promotion only',
      'Option to fix pay on date of next annual increment (DNI)',
      'Wait 2 years for fixation',
      'Both always give identical pay',
    ],
    correctIndex: 1,
    takeaway: 'Exercising option from Date of Next Increment (within 1 month of promotion) captures both the annual increment and promotion increment.',
  },
  {
    id: 'mod-3',
    title: 'Module 3: Sec 89(1) Relief on DA Arrears',
    titleTE: 'మాడ్యూల్ 3: DA బకాయిలపై Sec 89(1) పన్ను రాయితీ',
    ruleRef: 'Income Tax Act — Section 89(1) & Form 10E',
    durationMins: 5,
    scenario: 'You receive ₹96,000 in DA arrears this year pertaining to the previous two financial years.',
    question: 'What form must be filed online BEFORE submitting your ITR to claim Sec 89(1) tax relief?',
    options: ['Form 16A', 'Form 10E', 'Form 26AS', 'Form 15G'],
    correctIndex: 1,
    takeaway: 'Always file Form 10E on the Income Tax portal before submitting your ITR when claiming Section 89(1) relief.',
  },
  {
    id: 'mod-4',
    title: 'Module 4: TG Conduct Rules — Movable Property',
    titleTE: 'మాడ్యూల్ 4: TG ప్రవర్తన నిబంధనలు — ఆస్తుల ప్రకటన',
    ruleRef: 'TG CS (Conduct) Rules, 1964 — Rule 9',
    durationMins: 4,
    scenario: 'A government servant purchases a vehicle or movable property exceeding two months basic pay.',
    question: 'What is the mandatory requirement under TG Conduct Rules?',
    options: [
      'No intimation required',
      'Prior intimation / report to the prescribed authority within 1 month',
      'Inform only at retirement',
      'Publish in local newspaper',
    ],
    correctIndex: 1,
    takeaway: 'Intimate the prescribed authority within 1 month (or obtain prior sanction if dealing with someone having official dealings).',
  },
  {
    id: 'mod-5',
    title: 'Module 5: Pension Commutation & Restoration',
    titleTE: 'మాడ్యూల్ 5: పెన్షన్ కమ్యుటేషన్ & పునరుద్ధరణ',
    ruleRef: 'TG Revised Pension Rules, 1980',
    durationMins: 5,
    scenario: 'A retiree commutes 40% of their basic pension at Age 61.',
    question: 'After how many years is the commuted portion of pension restored in Telangana?',
    options: ['10 years', '12 years', '15 years', '20 years'],
    correctIndex: 2,
    takeaway: 'Commuted portion of pension is restored after 15 years from the date of commutation payment.',
  },
];
