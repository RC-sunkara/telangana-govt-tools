export interface RuleAssignmentModule {
  id: string;
  title: string;
  titleTE: string;
  ruleRef: string;
  durationMins: number;
  scenario: string;
  scenarioTE: string;
  question: string;
  questionTE: string;
  options: string[];
  optionsTE: string[];
  correctIndex: number;
  takeaway: string;
  takeawayTE: string;
}

export const RULE_ASSIGNMENT_MODULES: RuleAssignmentModule[] = [
  {
    id: 'mod-1',
    title: 'Module 1: EL Accumulation & 286-Day Alert',
    titleTE: 'మాడ్యూల్ 1: EL నిల్వ & 286 రోజుల అలర్ట్',
    ruleRef: 'TG Leave Rules — Rule 17',
    durationMins: 5,
    scenario:
      'An employee has 292 days of Earned Leave as on 30th June. On 1st July, 15 days of EL are credited.',
    scenarioTE:
      'జూన్ 30 నాటికి ఒక ఉద్యోగి ఖాతాలో 292 ELలు ఉన్నాయి. జూలై 1న మరో 15 ELలు జమయ్యాయి.',
    question: 'How many days of EL will stand at credit after the 1st July credit?',
    questionTE: 'జూలై 1 జమ తర్వాత ఆ ఉద్యోగి ఖాతాలో ఎన్ని ELలు మిగులుతాయి?',
    options: [
      '307 days',
      '300 days (7 days lapse unless surrendered/availed)',
      '292 days',
      '286 days',
    ],
    optionsTE: [
      '307 రోజులు',
      '300 రోజులు మాత్రమే (ముందే వాడుకోకపోతే 7 రోజులు ల్యాప్స్ అవుతాయి)',
      '292 రోజులు',
      '286 రోజులు',
    ],
    correctIndex: 1,
    takeaway:
      'EL accumulation is capped at 300 days. Surrender 15 days before crossing 286 days to avoid losing leave.',
    takeawayTE:
      'ELలు 300 దాటలేవు. అందుకే 286 దాటిన వెంటనే 15 రోజులు సరెండర్ చేస్తే సెలవులు పోకుండా కాపాడుకోవచ్చు.',
  },
  {
    id: 'mod-2',
    title: 'Module 2: Promotion Fixation (FR 22-B vs Next Increment)',
    titleTE: 'మాడ్యూల్ 2: ప్రమోషన్ పే ఫిక్సేషన్ (FR 22-B vs DNI)',
    ruleRef: 'TG Fundamental Rules — FR 22(a)(i) / 22-B',
    durationMins: 6,
    scenario:
      'An employee promoted in October has their regular annual increment due in January.',
    scenarioTE:
      'అక్టోబర్‌లో ప్రమోషన్ వచ్చిన ఉద్యోగికి, జనవరిలో రెగ్యులర్ వార్షిక ఇంక్రిమెంట్ రాబోతోంది.',
    question: 'Which option usually yields higher cumulative pay over the year?',
    questionTE: 'సాధారణంగా ఏ ఆప్షన్ పెట్టుకుంటే ఏడాదిలో ఎక్కువ జీతం వస్తుంది?',
    options: [
      'Immediate fixation on date of promotion only',
      'Option to fix pay on date of next annual increment (DNI)',
      'Wait 2 years for fixation',
      'Both always give identical pay',
    ],
    optionsTE: [
      'ప్రమోషన్ రోజునే వెంటనే ఫిక్స్ చేసుకోవడం',
      'వచ్చే ఇంక్రిమెంట్ రోజున (DNI) ఫిక్స్ అయ్యే ఆప్షన్',
      '2 ఏళ్లు ఆగడం',
      'రెండూ ఎప్పుడూ ఒకే జీతం ఇస్తాయి',
    ],
    correctIndex: 1,
    takeaway:
      'Exercising option from Date of Next Increment (within 1 month of promotion) captures both the annual increment and promotion increment.',
    takeawayTE:
      'ప్రమోషన్ వచ్చిన నెలలోపే DNI ఆప్షన్ ఇచ్చుకుంటే, రెగ్యులర్ ఇంక్రిమెంట్ + ప్రమోషన్ ఇంక్రిమెంట్ రెండూ కలుస్తాయి.',
  },
  {
    id: 'mod-3',
    title: 'Module 3: Sec 89(1) Relief on DA Arrears',
    titleTE: 'మాడ్యూల్ 3: DA బకాయిలపై Sec 89(1) పన్ను రాయితీ',
    ruleRef: 'Income Tax Act — Section 89(1) & Form 10E',
    durationMins: 5,
    scenario:
      'You receive ₹96,000 in DA arrears this year pertaining to the previous two financial years.',
    scenarioTE:
      'గత రెండేళ్లకు సంబంధించిన ₹96,000 DA బకాయిలు మీకు ఈ ఏడాది ఒకేసారి అందాయి.',
    question: 'What form must be filed online BEFORE submitting your ITR to claim Sec 89(1) tax relief?',
    questionTE: 'Sec 89(1) రాయితీ పొందాలంటే ITR వేసే ముందే ఆన్‌లైన్‌లో ఏ ఫారం ఫైల్ చేయాలి?',
    options: ['Form 16A', 'Form 10E', 'Form 26AS', 'Form 15G'],
    optionsTE: ['Form 16A', 'Form 10E', 'Form 26AS', 'Form 15G'],
    correctIndex: 1,
    takeaway:
      'Always file Form 10E on the Income Tax portal before submitting your ITR when claiming Section 89(1) relief.',
    takeawayTE:
      'Sec 89(1) రాయితీ కావాలంటే ITR ఫైల్ చేసే ముందే Income Tax పోర్టల్‌లో Form 10E తప్పకుండా వేయండి.',
  },
  {
    id: 'mod-4',
    title: 'Module 4: TG Conduct Rules — Movable Property',
    titleTE: 'మాడ్యూల్ 4: ఆస్తుల సమాచారం (Conduct Rules)',
    ruleRef: 'TG CS (Conduct) Rules, 1964 — Rule 9',
    durationMins: 4,
    scenario:
      'A government servant purchases a vehicle or movable property exceeding two months basic pay.',
    scenarioTE:
      'ఒక ఉద్యోగి తన రెండు నెలల బేసిక్ పే కన్నా ఎక్కువ విలువైన బండి లేదా ఆస్తిని కొన్నారు.',
    question: 'What is the mandatory requirement under TG Conduct Rules?',
    questionTE: 'కాండక్ట్ రూల్స్ ప్రకారం తప్పనిసరిగా ఏం చేయాలి?',
    options: [
      'No intimation required',
      'Prior intimation / report to the prescribed authority within 1 month',
      'Inform only at retirement',
      'Publish in local newspaper',
    ],
    optionsTE: [
      'ఎవరికీ చెప్పాల్సిన అవసరం లేదు',
      'ముందుగా సమాచారం ఇవ్వడం లేదా నెలలోపు అధికారికి రిపోర్ట్ చేయడం',
      'రిటైర్ అయ్యేటప్పుడు చెబితే చాలు',
      'పేపర్‌లో యాడ్ వేయాలి',
    ],
    correctIndex: 1,
    takeaway:
      'Intimate the prescribed authority within 1 month (or obtain prior sanction if dealing with someone having official dealings).',
    takeawayTE:
      'కొన్న నెలలోపు మీ పైఅధికారికి తెలియజేయండి (ఆఫీస్ పని సంబంధం ఉన్నవారితో లావాదేవీ అయితే ముందే అనుమతి తీసుకోవాలి).',
  },
  {
    id: 'mod-5',
    title: 'Module 5: Pension Commutation & Restoration',
    titleTE: 'మాడ్యూల్ 5: పెన్షన్ కమ్యుటేషన్ మళ్ళీ ఎప్పుడు కలుస్తుంది?',
    ruleRef: 'TG Revised Pension Rules, 1980',
    durationMins: 5,
    scenario: 'A retiree commutes 40% of their basic pension at Age 61.',
    scenarioTE: '61 ఏళ్ల వద్ద రిటైర్ అయిన ఉద్యోగి తన పెన్షన్‌లో 40% కమ్యుటేషన్ తీసుకున్నారు.',
    question: 'After how many years is the commuted portion of pension restored in Telangana?',
    questionTE: 'కమ్యుట్ చేసిన పెన్షన్ భాగం ఎన్ని ఏళ్ల తర్వాత మళ్ళీ పూర్తిగా కలుస్తుంది?',
    options: ['10 years', '12 years', '15 years', '20 years'],
    optionsTE: ['10 ఏళ్లు', '12 ఏళ్లు', '15 ఏళ్లు', '20 ఏళ్లు'],
    correctIndex: 2,
    takeaway:
      'Commuted portion of pension is restored after 15 years from the date of commutation payment.',
    takeawayTE:
      'కమ్యుటేషన్ డబ్బు అందిన తేదీ నుండి 15 ఏళ్లు పూర్తయ్యాక ఆ మొత్తం మళ్ళీ నెలవారీ పెన్షన్‌లో కలుస్తుంది.',
  },
];
