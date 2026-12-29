export type HelplineRole = 'Employee' | 'Pensioner' | 'DDO / Clerk' | 'Applicant / Citizen';

export interface HelplineTriageItem {
  id: string;
  role: HelplineRole[];
  issueEn: string;
  issueTe: string;
  docsChecklistEn: string[];
  docsChecklistTe: string[];
  escalationEn: string[];
  escalationTe: string[];
  officialSourceId: string;
  publicHelpline?: string;
  cautionEn: string;
  cautionTe: string;
}

export const HELPLINE_ROLES: ('All' | HelplineRole)[] = [
  'All',
  'Employee',
  'Pensioner',
  'DDO / Clerk',
  'Applicant / Citizen',
];

export const HELPLINE_TRIAGE_ITEMS: HelplineTriageItem[] = [
  {
    id: 'salary-da-missing',
    role: ['Employee', 'DDO / Clerk'],
    issueEn: 'Salary or DA arrears missing on monthly payslip',
    issueTe: 'నెలవారీ పే స్లిప్‌లో జీతం లేదా డీఏ బకాయిలు కనిపించడం లేదు',
    docsChecklistEn: [
      'Latest and previous month payslips from IFMIS',
      'Applicable DA revision or increment proceeding copy',
      'Employee ID and posting or transfer order (if moved recently)',
      'Leave or service regularization memo (if applicable)',
    ],
    docsChecklistTe: [
      'IFMIS నుండి తాజా మరియు గత నెల పే స్లిప్‌లు',
      'సంబంధిత డీఏ సవరణ లేదా ఇంక్రిమెంట్ ప్రొసీడింగ్ కాపీ',
      'ఉద్యోగి ఐడీ మరియు పోస్టింగ్ లేదా బదిలీ ఆర్డర్ (ఇటీవల బదిలీ అయి ఉంటే)',
      'సెలవు లేదా సర్వీస్ క్రమబద్ధీకరణ మెమో (వర్తిస్తే)',
    ],
    escalationEn: [
      'L1: Office DDO / Establishment Clerk — verify employee mapping, pay scale, and bill inclusion.',
      'L2: Sub-Treasury Officer (STO) / District Treasury Officer (DTO) — confirm bill pass status and token stage.',
      'L3: Directorate of Treasuries and Accounts (DTA) / Finance Department — escalate unresolved system-wide DA errors.',
    ],
    escalationTe: [
      'L1: కార్యాలయ DDO / ఎస్టాబ్లిష్‌మెంట్ క్లర్క్ — ఉద్యోగి మ్యాపింగ్, పే స్కేల్, బిల్లులో పేరు ఉందో లేదో సరిచూడండి.',
      'L2: సబ్-ట్రెజరీ అధికారి (STO) / జిల్లా ట్రెజరీ అధికారి (DTO) — బిల్లు పాస్ స్థితి మరియు టోకెన్ వివరాలు నిర్ధారించండి.',
      'L3: ట్రెజరీలు మరియు అకౌంట్స్ డైరెక్టరేట్ (DTA) / ఆర్థిక శాఖ — పరిష్కారం కాని సాంకేతిక లేదా డీఏ లోపాలను నివేదించండి.',
    ],
    officialSourceId: 'treasury-dta',
    cautionEn: 'Do not share bank OTPs, full bank account details, or payslip files with unofficial agents or messaging groups.',
    cautionTe: 'బ్యాంక్ ఓటీపీలు, పూర్తి ఖాతా వివరాలు లేదా పే స్లిప్ ఫైళ్లను అనధికార ఏజెంట్లు లేదా మెసేజ్ గ్రూపులలో పంచుకోవద్దు.',
  },
  {
    id: 'ifmis-bill-stuck',
    role: ['DDO / Clerk', 'Employee'],
    issueEn: 'IFMIS bill stuck in workflow or returned with objection',
    issueTe: 'IFMIS బిల్లు పెండింగ్‌లో ఆగిపోయింది లేదా అభ్యంతరంతో వెనక్కి వచ్చింది',
    docsChecklistEn: [
      'IFMIS bill token number and submission date',
      'Exact return objection remark or status screenshot',
      'Sanction proceeding copy and head of account details',
      'Budget availability or LOC reference (if applicable)',
    ],
    docsChecklistTe: [
      'IFMIS బిల్లు టోకెన్ నంబర్ మరియు సమర్పించిన తేదీ',
      'బిల్లు వెనక్కి వచ్చిన అభ్యంతర వివరాలు లేదా స్టేటస్ స్క్రీన్‌షాట్',
      'శాంక్షన్ ప్రొసీడింగ్ కాపీ మరియు హెడ్ ఆఫ్ అకౌంట్ వివరాలు',
      'బడ్జెట్ లభ్యత లేదా LOC రిఫరెన్స్ (వర్తిస్తే)',
    ],
    escalationEn: [
      'L1: Office DDO / Bill Maker-Checker — clear objection remarks and resubmit through IFMIS.',
      'L2: Concerned STO / DTO or PAO — clarify treasury scrutiny remarks and token clearance stage.',
      'L3: IFMIS Helpdesk / DTA — report portal bugs, DSC errors, or workflow freezes.',
    ],
    escalationTe: [
      'L1: కార్యాలయ DDO / బిల్లు మేకర్-చెకర్ — అభ్యంతరాలను సరిచేసి IFMIS‌లో మళ్లీ సమర్పించండి.',
      'L2: సంబంధిత STO / DTO లేదా PAO — ట్రెజరీ పరిశీలన అభ్యంతరం మరియు టోకెన్ క్లియరెన్స్ స్థితిని అడగండి.',
      'L3: IFMIS హెల్ప్‌డెస్క్ / DTA — పోర్టల్ లోపాలు, DSC సమస్యలు లేదా ఆగిపోయిన బిల్లుపై ఫిర్యాదు చేయండి.',
    ],
    officialSourceId: 'ifmis-portal',
    publicHelpline: '7042420033 (Press 5)',
    cautionEn: 'Never share DSC token passwords or IFMIS maker/checker logins. Verify payment advice only inside the official IFMIS portal.',
    cautionTe: 'DSC టోకెన్ పాస్‌వర్డ్‌లు లేదా IFMIS లాగిన్ వివరాలు ఎవరికీ ఇవ్వవద్దు. చెల్లింపు స్థితిని అధికారిక IFMIS పోర్టల్‌లోనే సరిచూసుకోండి.',
  },
  {
    id: 'nehs-ddo-sto-double-cut',
    role: ['Employee', 'Pensioner', 'DDO / Clerk'],
    issueEn: 'NEHS card shows Contact DDO/STO or double deduction occurred',
    issueTe: 'NEHS కార్డులో Contact DDO/STO చూపిస్తోంది లేదా రెండుసార్లు కోత పడింది',
    docsChecklistEn: [
      'NEHS portal screenshot showing the alert message',
      'Last two months payslips or pension slips with deduction lines',
      'Employee ID or PPO reference with current office or treasury name',
      'Dependent verification record (if family enrollment is pending)',
    ],
    docsChecklistTe: [
      'హెచ్చరిక కనిపిస్తున్న NEHS పోర్టల్ స్టేటస్ స్క్రీన్‌షాట్',
      'కోత వివరాలు ఉన్న గత రెండు నెలల పే స్లిప్‌లు లేదా పెన్షన్ స్లిప్‌లు',
      'ప్రస్తుత కార్యాలయం లేదా ట్రెజరీ పేరుతో ఉద్యోగి ఐడీ లేదా PPO రిఫరెన్స్',
      'కుటుంబ సభ్యుల ధ్రువీకరణ పత్రం (నమోదు పెండింగ్‌లో ఉంటే)',
    ],
    escalationEn: [
      'L1: DDO (for employees) or STO (for pensioners) — verify service/pension mapping and stop duplicate deduction.',
      'L2: DTO / District NEHS Nodal Officer — review contribution records and reconcile double-cut entries.',
      'L3: NEHS Helpdesk / State Health Department cell — escalate unresolved portal flags or card blocks.',
    ],
    escalationTe: [
      'L1: DDO (ఉద్యోగులకు) లేదా STO (పెన్షనర్లకు) — సర్వీస్ లేదా పెన్షన్ మ్యాపింగ్ సరిచూసి అదనపు కోతను నిలిపివేయండి.',
      'L2: DTO / జిల్లా NEHS నోడల్ అధికారి — కంట్రిబ్యూషన్ వివరాలు పరిశీలించి రెండుసార్లు పడిన కోతను సర్దుబాటు చేయించుకోండి.',
      'L3: NEHS హెల్ప్‌డెస్క్ / రాష్ట్ర ఆరోగ్య శాఖ విభాగం — కార్డు బ్లాక్ లేదా పోర్టల్ అభ్యంతరం పరిష్కారం కాకపోతే సంప్రదించండి.',
    ],
    officialSourceId: 'nehs-portal',
    publicHelpline: '104',
    cautionEn: 'Do not pay any third party to unlock an NEHS card. Confirm status only on the official NEHS portal and keep proof of double deduction.',
    cautionTe: 'NEHS కార్డు అన్‌లాక్ కోసం ఎవరికీ డబ్బులు చెల్లించవద్దు. అధికారిక NEHS పోర్టల్‌లోనే స్థితిని సరిచూసుకుని, రెండుసార్లు కోత పడిన ఆధారాలను భద్రపరచండి.',
  },
  {
    id: 'gpf-missing-credit',
    role: ['Employee', 'DDO / Clerk'],
    issueEn: 'GPF annual statement error or missing monthly subscription credit',
    issueTe: 'GPF వార్షిక స్టేట్‌మెంట్ లోపం లేదా నెలవారీ చందా జమ కాలేదు',
    docsChecklistEn: [
      'Latest annual GPF account slip from AG (A&E)',
      'Payslip and treasury schedule copies for missing months',
      'Treasury voucher number and date certified by DDO',
      'Transfer or deputation record (if moved between offices)',
    ],
    docsChecklistTe: [
      'AG (A&E) నుండి తాజా వార్షిక GPF అకౌంట్ స్లిప్',
      'జమ కాని నెలల పే స్లిప్‌లు మరియు ట్రెజరీ షెడ్యూల్ కాపీలు',
      'DDO ధ్రువీకరించిన ట్రెజరీ వౌచర్ నంబర్ మరియు తేదీ',
      'బదిలీ లేదా డిప్యుటేషన్ వివరాలు (వేరే కార్యాలయం నుండి వస్తే)',
    ],
    escalationEn: [
      'L1: Office DDO — issue attested missing-credit certificate with treasury voucher number and schedule.',
      'L2: Concerned STO / DTO — confirm schedule posting and forward verified details.',
      'L3: Accountant General (A&E), Telangana — submit online grievance or formal reconciliation letter.',
    ],
    escalationTe: [
      'L1: కార్యాలయ DDO — ట్రెజరీ వౌచర్ నంబర్, షెడ్యూల్‌తో ధ్రువీకరించిన మిస్సింగ్ క్రెడిట్ సర్టిఫికేట్ తీసుకోండి.',
      'L2: సంబంధిత STO / DTO — షెడ్యూల్ నమోదైందో లేదో నిర్ధారించి వివరాలు ముందుకు పంపించండి.',
      'L3: అకౌంటెంట్ జనరల్ (A&E), తెలంగాణ — ఆన్‌లైన్ గ్రీవెన్స్ లేదా అధికారిక సరిపోలిక లేఖ సమర్పించండి.',
    ],
    officialSourceId: 'ag-ae-ts',
    cautionEn: 'Mask personal details before sharing screenshots. Keep signed copies of DDO schedules until the missing credit appears on the next slip.',
    cautionTe: 'స్క్రీన్‌షాట్‌లు పంపే ముందు వ్యక్తిగత వివరాలను దాచండి. తదుపరి స్లిప్‌లో జమ కనిపించే వరకు DDO షెడ్యూల్ సంతకం కాపీలను జాగ్రత్తగా ఉంచండి.',
  },
  {
    id: 'cps-pran-missing-credit',
    role: ['Employee', 'DDO / Clerk'],
    issueEn: 'CPS (NPS) deduction or government share missing in PRAN',
    issueTe: 'PRAN ఖాతాలో CPS (NPS) కోత లేదా ప్రభుత్వ వాటా జమ కాలేదు',
    docsChecklistEn: [
      'Transaction statement from official CRA portal highlighting missing months',
      'Monthly payslips showing CPS deduction entries',
      'DDO / DTO upload batch or challan reference details',
      'Transfer or office code change entry from service record',
    ],
    docsChecklistTe: [
      'జమ కాని నెలలను చూపించే అధికారిక CRA పోర్టల్ ట్రాన్సాక్షన్ స్టేటస్',
      'CPS కోత వివరాలు ఉన్న నెలవారీ పే స్లిప్‌లు',
      'DDO / DTO అప్‌లోడ్ బ్యాచ్ లేదా చలాన్ రిఫరెన్స్ వివరాలు',
      'సర్వీస్ రికార్డులోని బదిలీ లేదా ఆఫీస్ కోడ్ మార్పు నమోదు',
    ],
    escalationEn: [
      'L1: Office DDO — verify employee CPS deduction in the monthly salary bill and upload list.',
      'L2: DTO / Nodal Treasury Office — check SCF upload status and matching government share release.',
      'L3: DTA / CRA (Protean) Central Grievance — log a formal token for unposted contributions.',
    ],
    escalationTe: [
      'L1: కార్యాలయ DDO — నెలవారీ జీతం బిల్లులో CPS కోత మరియు అప్‌లోడ్ వివరాలను సరిచూడండి.',
      'L2: DTO / నోడల్ ట్రెజరీ కార్యాలయం — SCF ఫైల్ అప్‌లోడ్ స్థితి మరియు ప్రభుత్వ వాటా విడుదలను తనిఖీ చేయండి.',
      'L3: DTA / CRA (Protean) సెంట్రల్ గ్రీవెన్స్ — జమ కాని మొత్తాలపై అధికారిక టోకెన్ నమోదు చేయండి.',
    ],
    officialSourceId: 'npscra-protean',
    cautionEn: 'Never share CRA login passwords, T-PIN, or OTPs with anyone claiming to speed up missing contribution credits.',
    cautionTe: 'కోతలు త్వరగా జమ చేయిస్తామని చెప్పేవారికి CRA పాస్‌వర్డ్‌లు, T-PIN లేదా ఓటీపీలు ఎప్పుడూ ఇవ్వవద్దు.',
  },
  {
    id: 'tsgli-policy-slab-loan',
    role: ['Employee', 'DDO / Clerk'],
    issueEn: 'TSGLI policy bond, revised slab update, or loan processing delay',
    issueTe: 'TSGLI పాలసీ బాండ్, స్లాబ్ మార్పు లేదా లోన్ ఆలస్యం',
    docsChecklistEn: [
      'TSGLI online proposal or loan application acknowledgement',
      'Payslip showing current monthly TSGLI subscription slab',
      'Pay revision or promotion order copy (for slab update)',
      'Previous policy bond copies (for loan or maturity claims)',
    ],
    docsChecklistTe: [
      'TSGLI ఆన్‌లైన్ ప్రపోజల్ లేదా లోన్ దరఖాస్తు రసీదు',
      'ప్రస్తుత నెలవారీ TSGLI చందా స్లాబ్ కనిపించే పే స్లిప్',
      'పే రివిజన్ లేదా ప్రమోషన్ ఆర్డర్ కాపీ (స్లాబ్ మార్పు కోసం)',
      'పాత పాలసీ బాండ్ కాపీలు (లోన్ లేదా మెచ్యూరిటీ కోసం)',
    ],
    escalationEn: [
      'L1: Office DDO — verify online forwarding and attested subscription deduction statement.',
      'L2: District Insurance Officer (DIO) — check proposal scrutiny, slab update, or loan sanction stage.',
      'L3: Director of State Life Insurance (TSGLI) Head Office — escalate delays past normal office timelines.',
    ],
    escalationTe: [
      'L1: కార్యాలయ DDO — ఆన్‌లైన్ ఫార్వర్డింగ్ మరియు ధ్రువీకరించిన చందా కోత స్టేట్‌మెంట్ తనిఖీ చేయండి.',
      'L2: జిల్లా బీమా అధికారి (DIO) — ప్రపోజల్ పరిశీలన, స్లాబ్ అప్‌డేట్ లేదా లోన్ మంజూరు స్థితి అడగండి.',
      'L3: రాష్ట్ర జీవిత బీమా డైరెక్టరేట్ (TSGLI) ప్రధాన కార్యాలయం — సాధారణ సమయం దాటి ఆలస్యమైతే నివేదించండి.',
    ],
    officialSourceId: 'tsgli-portal',
    cautionEn: 'Submit requests and check status only on the official TSGLI portal. Never pay cash fees to middlemen for policy or loan approvals.',
    cautionTe: 'దరఖాస్తు సమర్పణ మరియు స్థితి తనిఖీ అధికారిక TSGLI పోర్టల్‌లోనే చేయండి. పాలసీ లేదా లోన్ కోసం మధ్యవర్తులకు డబ్బులు ఇవ్వవద్దు.',
  },
  {
    id: 'pension-ppo-dr-delay',
    role: ['Pensioner', 'DDO / Clerk'],
    issueEn: 'Pension start, PPO correction, gratuity, or DR arrears delay',
    issueTe: 'పెన్షన్ ప్రారంభం, PPO సవరణ, గ్రాట్యుటీ లేదా DR బకాయిల ఆలస్యం',
    docsChecklistEn: [
      'Copy of PPO or pension authorization intimation (if issued)',
      'Retirement order and Last Pay Certificate (LPC) copy',
      'No-dues certificate and pension proposal forwarding receipt',
      'Recent pension slip or bank passbook summary (for DR mismatch)',
    ],
    docsChecklistTe: [
      'PPO కాపీ లేదా పెన్షన్ ఆథరైజేషన్ పత్రం (జారీ అయి ఉంటే)',
      'పదవీ విరమణ ఆర్డర్ మరియు లాస్ట్ పే సర్టిఫికేట్ (LPC) కాపీ',
      'నో-డ్యూస్ సర్టిఫికేట్ మరియు పెన్షన్ ప్రపోజల్ పంపిన రసీదు',
      'తాజా పెన్షన్ స్లిప్ లేదా బ్యాంక్ పాస్‌బుక్ సారాంశం (DR తేడాకు)',
    ],
    escalationEn: [
      'L1: Former Office DDO / Forwarding Authority — clear pending service book or NDC objections.',
      'L2: Pension Payment Officer (STO / DTO / PPO) — verify bank mandate, PPO entry, and DR release.',
      'L3: AG (A&E) Telangana Pension Wing / DTA (Pension) — escalate unresolved PPO or authorization delays.',
    ],
    escalationTe: [
      'L1: పూర్వ కార్యాలయ DDO / పెన్షన్ పంపే అధికారి — సర్వీస్ బుక్ లేదా NDC అభ్యంతరాలను పూర్తి చేయించండి.',
      'L2: పెన్షన్ చెల్లింపు అధికారి (STO / DTO / PPO) — బ్యాంక్ వివరాలు, PPO నమోదు మరియు DR విడుదల సరిచూడండి.',
      'L3: AG (A&E) తెలంగాణ పెన్షన్ విభాగం / DTA (పెన్షన్) — PPO లేదా ఆథరైజేషన్ ఆలస్యంపై ఫిర్యాదు చేయండి.',
    ],
    officialSourceId: 'ag-ae-ts',
    cautionEn: 'Never sign blank pension forms or hand over original PPO books to strangers. Keep copies of every submission receipt.',
    cautionTe: 'ఖాళీ పెన్షన్ ఫారాలపై సంతకం చేయవద్దు, అసలు PPO పుస్తకాన్ని అపరిచితులకు ఇవ్వవద్దు. ప్రతి దరఖాస్తు రసీదు కాపీని దాచుకోండి.',
  },
  {
    id: 'jeevan-pramaan-dlc-failure',
    role: ['Pensioner'],
    issueEn: 'Jeevan Pramaan Digital Life Certificate (DLC) authentication failed',
    issueTe: 'జీవన్ ప్రమాణ్ డిజిటల్ లైఫ్ సర్టిఫికేట్ (DLC) ధ్రువీకరణ విఫలమైంది',
    docsChecklistEn: [
      'Pension disbursing bank or treasury name and PPO reference',
      'Screenshot of biometric or face authentication error message',
      'Previous year life certificate acknowledgement (if available)',
      'Valid ID proof if submitting a physical life certificate at STO or bank',
    ],
    docsChecklistTe: [
      'పెన్షన్ బ్యాంక్ లేదా ట్రెజరీ పేరు మరియు PPO రిఫరెన్స్',
      'బయోమెట్రిక్ లేదా ఫేస్ ధ్రువీకరణ ఎర్రర్ మెసేజ్ స్క్రీన్‌షాట్',
      'గత సంవత్సరం లైఫ్ సర్టిఫికేట్ రసీదు (అందుబాటులో ఉంటే)',
      'STO లేదా బ్యాంకులో నేరుగా సమర్పించేటప్పుడు చెల్లుబాటు అయ్యే గుర్తింపు కార్డు',
    ],
    escalationEn: [
      'L1: Pension Bank Branch / MeeSeva / CSC — retry biometric, iris, or face authentication carefully.',
      'L2: Sub-Treasury Officer (STO) / DTO — submit a physical life certificate if digital checks fail repeatedly.',
      'L3: Pension Disbursing Head Office / Jeevan Pramaan Support — resolve PPO-to-treasury mapping mismatches.',
    ],
    escalationTe: [
      'L1: పెన్షన్ బ్యాంక్ బ్రాంచ్ / మీసేవ / CSC — బయోమెట్రిక్, ఐరిస్ లేదా ఫేస్ ధ్రువీకరణను మరోసారి ప్రయత్నించండి.',
      'L2: సబ్-ట్రెజరీ అధికారి (STO) / DTO — డిజిటల్ ధ్రువీకరణ పదేపదే విఫలమైతే నేరుగా లైఫ్ సర్టిఫికేట్ ఇవ్వండి.',
      'L3: పెన్షన్ ప్రధాన కార్యాలయం / జీవన్ ప్రమాణ్ సపోర్ట్ — PPO మరియు ట్రెజరీ వివరాలు సరిపోలకపోతే సరిచేయించుకోండి.',
    ],
    officialSourceId: 'jeevan-pramaan',
    cautionEn: 'Use only the official Jeevan Pramaan app or authorized centres. Never share OTPs with callers warning that your pension is stopped.',
    cautionTe: 'అధికారిక జీవన్ ప్రమాణ్ యాప్ లేదా గుర్తింపు పొందిన కేంద్రాలనే వాడండి. పెన్షన్ ఆగిపోతుందని వచ్చే ఫోన్ కాల్స్‌కు ఓటీపీలు ఎప్పుడూ చెప్పవద్దు.',
  },
  {
    id: 'tgpsc-dept-test-hall-ticket',
    role: ['Applicant / Citizen', 'Employee'],
    issueEn: 'TGPSC departmental test application, OTR mismatch, or hall ticket issue',
    issueTe: 'TGPSC డిపార్ట్‌మెంటల్ పరీక్ష దరఖాస్తు, OTR లోపం లేదా హాల్ టికెట్ సమస్య',
    docsChecklistEn: [
      'Notification number with application and payment receipt',
      'OTR profile summary and screenshot of the error message',
      'Education or service proof (for correction requests)',
      'Hall ticket download screen showing the exam code',
    ],
    docsChecklistTe: [
      'నోటిఫికేషన్ నంబర్, దరఖాస్తు మరియు ఫీజు చెల్లింపు రసీదు',
      'OTR ప్రొఫైల్ వివరాలు మరియు ఎర్రర్ మెసేజ్ స్క్రీన్‌షాట్',
      'విద్యార్హత లేదా సర్వీస్ ఆధార పత్రం (సవరణ అభ్యర్థనలకు)',
      'పరీక్ష కోడ్ కనిపించే హాల్ టికెట్ డౌన్‌లోడ్ స్క్రీన్‌షాట్',
    ],
    escalationEn: [
      'L1: TGPSC Official Portal — re-check OTR details, payment status, and exam code instructions.',
      'L2: TGPSC Online Grievance / Helpdesk — raise a ticket with notification number well before the exam date.',
      'L3: TGPSC Office Examination Wing, Hyderabad — escalate unresolved hall ticket blocks or double fee debits.',
    ],
    escalationTe: [
      'L1: TGPSC అధికారిక పోర్టల్ — OTR వివరాలు, ఫీజు చెల్లింపు స్థితి మరియు పరీక్ష కోడ్ సూచనలను మళ్లీ చూడండి.',
      'L2: TGPSC ఆన్‌లైన్ గ్రీవెన్స్ / హెల్ప్‌డెస్క్ — పరీక్ష తేదీకి ముందే నోటిఫికేషన్ నంబర్‌తో ఫిర్యాదు నమోదు చేయండి.',
      'L3: TGPSC పరీక్షల విభాగం, హైదరాబాద్ — హాల్ టికెట్ రాకపోయినా లేదా ఫీజు రెండుసార్లు కట్ అయినా సంప్రదించండి.',
    ],
    officialSourceId: 'tgpsc-gov',
    cautionEn: 'Rely only on notices on the official TGPSC website. Ignore fake hall-ticket links, rumours, or agents promising shortcut edits.',
    cautionTe: 'అధికారిక TGPSC వెబ్‌సైట్ ప్రకటనలనే నమ్మండి. నకిలీ హాల్ టికెట్ లింకులు, వదంతులు లేదా మార్పులు చేయిస్తామనే ఏజెంట్లను నమ్మవద్దు.',
  },
  {
    id: 'income-tax-10e-ais-mismatch',
    role: ['Employee', 'Pensioner', 'DDO / Clerk'],
    issueEn: 'Income Tax Form 10E arrears relief or AIS / Form 16 TDS mismatch',
    issueTe: 'ఆదాయపు పన్ను Form 10E ఉపశమనం లేదా AIS / Form 16 TDS తేడా',
    docsChecklistEn: [
      'Form 16 (Part A and Part B) issued by DDO or pension office',
      'Latest AIS / TIS / Form 26AS summary from e-Filing portal',
      'Year-wise arrears breakup sheet (for Form 10E claim)',
      'Monthly payslip or pension slip TDS deduction proof',
    ],
    docsChecklistTe: [
      'DDO లేదా పెన్షన్ కార్యాలయం ఇచ్చిన Form 16 (పార్ట్ A మరియు B)',
      'e-Filing పోర్టల్ నుండి తాజా AIS / TIS / Form 26AS సారాంశం',
      'సంవత్సరాల వారీగా బకాయిల విభజన పట్టిక (Form 10E కోసం)',
      'నెలవారీ పే స్లిప్ లేదా పెన్షన్ స్లిప్‌లోని TDS కోత ఆధారాలు',
    ],
    escalationEn: [
      'L1: DDO / TDS Deductor — verify quarterly TDS filing and issue revised Form 16 if credits are missing.',
      'L2: Income Tax e-Filing Portal — file Form 10E before ITR and submit feedback on wrong AIS entries.',
      'L3: CPC / Jurisdictional Assessing Officer — file rectification or online grievance if mismatch persists.',
    ],
    escalationTe: [
      'L1: DDO / TDS కట్ చేసే అధికారి — త్రైమాసిక TDS రిటర్న్ నమోదు తనిఖీ చేసి, అవసరమైతే సవరించిన Form 16 తీసుకోండి.',
      'L2: ఆదాయపు పన్ను e-Filing పోర్టల్ — ITR వేసే ముందే Form 10E సమర్పించి, తప్పుడు AIS వివరాలపై ఫీడ్‌బ్యాక్ ఇవ్వండి.',
      'L3: CPC / సంబంధిత అసెసింగ్ ఆఫీసర్ — తేడాలు పరిష్కారం కాకపోతే రెక్టిఫికేషన్ లేదా ఆన్‌లైన్ గ్రీవెన్స్ నమోదు చేయండి.',
    ],
    officialSourceId: 'incometax-gov',
    cautionEn: 'Do not share e-Filing passwords or OTPs with unknown tax agents. File Form 10E before submitting the return when claiming arrears relief.',
    cautionTe: 'తెలియని ట్యాక్స్ ఏజెంట్లకు e-Filing పాస్‌వర్డ్ లేదా ఓటీపీ ఇవ్వవద్దు. బకాయిలపై పన్ను ఉపశమనం కోసం రిటర్న్ కంటే ముందే Form 10E సమర్పించండి.',
  },
  {
    id: 'bhubharati-meeseva-delay',
    role: ['Applicant / Citizen'],
    issueEn: 'Bhu Bharati land record update or MeeSeva certificate approval delay',
    issueTe: 'భూ భారతి భూ రికార్డు మార్పు లేదా మీసేవ ధ్రువపత్రం ఆలస్యం',
    docsChecklistEn: [
      'Official application receipt with transaction reference number',
      'Copies of uploaded revenue or civil supporting records',
      'Current status screenshot showing the pending office desk',
      'Written reminder citing submission date (if SLA passed)',
    ],
    docsChecklistTe: [
      'ట్రాన్సాక్షన్ రిఫరెన్స్ నంబర్ ఉన్న అధికారిక దరఖాస్తు రసీదు',
      'అప్‌లోడ్ చేసిన రెవెన్యూ లేదా సంబంధిత ఆధార పత్రాల కాపీలు',
      'ఫైల్ పెండింగ్‌లో ఉన్న కార్యాలయ విభాగం స్క్రీన్‌షాట్',
      'నిర్దేశిత గడువు దాటితే సమర్పించిన తేదీతో రాతపూర్వక జ్ఞాపిక లేఖ',
    ],
    escalationEn: [
      'L1: MeeSeva Centre / Mandal Tahsildar Office — confirm document upload, field inquiry status, and pending remarks.',
      'L2: Revenue Divisional Officer (RDO) / Sub-Collector — submit written grievance if SLA timeline expires.',
      'L3: District Collectorate Grievance Cell / Bhu Bharati Helpdesk — escalate prolonged pending files.',
    ],
    escalationTe: [
      'L1: మీసేవ కేంద్రం / మండల తహశీల్దార్ కార్యాలయం — పత్రాల అప్‌లోడ్, క్షేత్రస్థాయి విచారణ మరియు పెండింగ్ అంశాలు అడగండి.',
      'L2: రెవెన్యూ డివిజనల్ అధికారి (RDO) / సబ్-కలెక్టర్ — నిర్దేశిత గడువు దాటితే రాతపూర్వకంగా ఫిర్యాదు ఇవ్వండి.',
      'L3: జిల్లా కలెక్టరేట్ గ్రీవెన్స్ సెల్ / భూ భారతి హెల్ప్‌డెస్క్ — ఎక్కువ కాలం పెండింగ్‌లో ఉన్న ఫైళ్లపై నివేదించండి.',
    ],
    officialSourceId: 'bhubharati-tg',
    cautionEn: 'Pay only the official fee printed on the MeeSeva or portal receipt. Ignore brokers promising instant land record or certificate approvals.',
    cautionTe: 'మీసేవ లేదా పోర్టల్ రసీదులో ఉన్న అధికారిక ఫీజు మాత్రమే చెల్లించండి. వెంటనే పత్రాలు ఇప్పిస్తామని చెప్పే దళారులను నమ్మవద్దు.',
  },
  {
    id: 'rti-vigilance-escalation',
    role: ['Applicant / Citizen', 'Employee', 'Pensioner', 'DDO / Clerk'],
    issueEn: 'Unresolved public office delay, RTI appeal, or corruption complaint',
    issueTe: 'పరిష్కారం కాని ప్రభుత్వ కార్యాలయ ఆలస్యం, RTI అప్పీల్ లేదా అవినీతి ఫిర్యాదు',
    docsChecklistEn: [
      'Original RTI application, fee receipt, and submission proof',
      'Copies of earlier representations and office replies (if any)',
      'Exact dates, office name, and designation of the concerned authority',
      'Factual proof such as receipts or letters (for vigilance complaints)',
    ],
    docsChecklistTe: [
      'అసలు RTI దరఖాస్తు, ఫీజు రసీదు మరియు సమర్పించిన ఆధారం',
      'మునుపటి వినతిపత్రాలు మరియు కార్యాలయ సమాధానాల కాపీలు (ఉంటే)',
      'సంబంధిత తేదీలు, కార్యాలయం పేరు మరియు అధికారి హోదా వివరాలు',
      'రసీదులు లేదా అధికారిక లేఖల వంటి వాస్తవ ఆధారాలు (విజిలెన్స్ ఫిర్యాదులకు)',
    ],
    escalationEn: [
      'L1: Public Information Officer (PIO) — file written RTI for file status, action taken, or delay reasons.',
      'L2: First Appellate Authority (FAA) — file first appeal if no reply arrives on time or details are incomplete.',
      'L3: Telangana Information Commission (Second Appeal) for RTI, or ACB Telangana directly for bribery demands.',
    ],
    escalationTe: [
      'L1: పబ్లిక్ ఇన్ఫర్మేషన్ ఆఫీసర్ (PIO) — ఫైల్ స్థితి, తీసుకున్న చర్య లేదా ఆలస్య కారణాలపై రాతపూర్వకంగా RTI దాఖలు చేయండి.',
      'L2: ఫస్ట్ అప్పిలేట్ అథారిటీ (FAA) — గడువులోగా సమాధానం రాకపోయినా లేదా అసంపూర్ణంగా ఉన్నా మొదటి అప్పీల్ వేయండి.',
      'L3: RTI కోసం తెలంగాణ సమాచార కమిషన్ (రెండవ అప్పీల్), లంచం అడిగినప్పుడు నేరుగా తెలంగాణ ACB ను సంప్రదించండి.',
    ],
    officialSourceId: 'tsic-rti',
    cautionEn: 'Avoid attaching unrelated personal IDs or making unverified claims. Report bribery demands only through official vigilance channels and keep copies of all filings.',
    cautionTe: 'అవసరం లేని వ్యక్తిగత గుర్తింపు పత్రాలు జతచేయవద్దు, నిరాధార ఆరోపణలు చేయవద్దు. లంచం ఫిర్యాదులను అధికారిక విజిలెన్స్ మార్గాలలోనే చేసి, ప్రతి దరఖాస్తు కాపీని భద్రపరచండి.',
  },
];
