export type LetterCategory =
  | 'CASUAL_LEAVE'
  | 'OPTIONAL_HOLIDAY'
  | 'EARNED_LEAVE'
  | 'SURRENDER_LEAVE'
  | 'MEDICAL_LEAVE'
  | 'HALF_PAY_LEAVE'
  | 'MATERNITY_LEAVE'
  | 'PATERNITY_LEAVE'
  | 'SPECIAL_CASUAL_LEAVE'
  | 'CHILD_CARE_LEAVE'
  | 'EXTRAORDINARY_LEAVE'
  | 'PASSPORT_NOC'
  | 'SERVICE_BOOK_ENTRY'
  | 'JOINING_REPORT'
  | 'NEHS_DOUBLE_DEDUCTION_REFUND'
  | 'NEHS_DDO_DATA_UPDATE';

export interface LetterFieldConfig {
  key: string;
  label: string;
  placeholder: string;
  type: 'text' | 'date' | 'number';
}

export interface ServiceLetterTemplate {
  id: LetterCategory;
  group: 'regular' | 'medical' | 'special' | 'other';
  name: string;
  nameTe: string;
  aoTipEn: string;
  aoTipTe: string;
  subjectLine: string;
  referenceDefault: string;
  dynamicFields: LetterFieldConfig[];
  buildBodyParagraphs: (data: Record<string, string>, emp: EmployeeMeta) => string[];
  enclosures: string[];
}

export interface EmployeeMeta {
  name: string;
  designation: string;
  office: string;
  employeeId: string;
  headOfOfficeTitle: string;
  throughProperChannel?: string;
  place: string;
  date: string;
}

export const SERVICE_LETTER_TEMPLATES: ServiceLetterTemplate[] = [
  {
    id: 'CASUAL_LEAVE',
    group: 'regular',
    name: 'Casual Leave (CL) Application',
    nameTe: 'క్యాజువల్ లీవ్ (CL)',
    aoTipEn: 'TG rule: 15 CLs/year (20 for women). Max 7 days absence at a stretch including prefixed/suffixed public holidays.',
    aoTipTe: 'ఏడాదికి 15 CLలు (మహిళలకు 20). సెలవులతో కలిపి ఒకేసారి గరిష్టంగా 7 రోజులకు మించకూడదు.',
    subjectLine: 'Establishment – Grant of [DAYS] day(s) Casual Leave on [FROM_DATE] to [TO_DATE] – Request – Reg.',
    referenceDefault: 'TG Leave Rules — Casual Leave Instructions (Executive / Ministerial).',
    dynamicFields: [
      { key: 'days', label: 'Number of Days', placeholder: 'e.g., 2', type: 'number' },
      { key: 'fromDate', label: 'From Date', placeholder: 'DD-MM-YYYY', type: 'text' },
      { key: 'toDate', label: 'To Date', placeholder: 'DD-MM-YYYY', type: 'text' },
      { key: 'reason', label: 'Reason', placeholder: 'e.g., Urgent personal / domestic work', type: 'text' },
      { key: 'prefixSuffix', label: 'Prefix / Suffix Holidays (Optional)', placeholder: 'e.g., Sunday 12-04-2026', type: 'text' },
    ],
    buildBodyParagraphs: (d, emp) => [
      `I submit that I am working as ${emp.designation || '[Designation]'} in ${emp.office || '[Office Name]'}. Due to ${d.reason || 'urgent personal work'}, I request grant of Casual Leave for ${d.days || '[X]'} day(s) from ${d.fromDate || '[From Date]'} to ${d.toDate || '[To Date]'}${d.prefixSuffix ? ` with permission to prefix/suffix ${d.prefixSuffix}` : ''}.`,
      `I assure that urgent pending files/seat work will be attended to before proceeding on leave and request permission to leave headquarters during the leave period, if required.`,
    ],
    enclosures: ['Nil (record in Office CL Register).'],
  },
  {
    id: 'OPTIONAL_HOLIDAY',
    group: 'regular',
    name: 'Optional Holiday (OH) Application',
    nameTe: 'ఆప్షనల్ హాలిడే (OH)',
    aoTipEn: 'Up to 5 Optional Holidays per calendar year from the notified TG Government list.',
    aoTipTe: 'ప్రభుత్వం ప్రకటించిన లిస్టు నుండి ఏడాదికి 5 ఆప్షనల్ హాలిడేలు తీసుకోవచ్చు.',
    subjectLine: 'Establishment – Permission to avail Optional Holiday on [FROM_DATE] ([FESTIVAL]) – Request – Reg.',
    referenceDefault: 'Telangana General Administration Department Holiday Notification.',
    dynamicFields: [
      { key: 'fromDate', label: 'Optional Holiday Date', placeholder: 'DD-MM-YYYY', type: 'text' },
      { key: 'festival', label: 'Occasion / Festival Name', placeholder: 'e.g., Ugadi / Eid / Good Friday', type: 'text' },
      { key: 'ohCount', label: 'OH Number Availed This Year (1–5)', placeholder: 'e.g., 1st OH', type: 'text' },
    ],
    buildBodyParagraphs: (d, emp) => [
      `I submit that I am working as ${emp.designation || '[Designation]'} in ${emp.office || '[Office Name]'}. I kindly request permission to avail my ${d.ohCount || 'Optional Holiday'} on ${d.fromDate || '[Date]'} on account of ${d.festival || '[Festival / Occasion]'}, as notified in the Telangana Government Calendar.`,
      `Necessary alternate seat arrangements will be ensured during my absence.`,
    ],
    enclosures: ['Nil.'],
  },
  {
    id: 'EARNED_LEAVE',
    group: 'regular',
    name: 'Earned Leave (EL) Application',
    nameTe: 'ఆర్జిత సెలవు (EL)',
    aoTipEn: 'Submit in advance so the dealing clerk verifies your SR balance before relieving orders.',
    aoTipTe: 'మీ SR లో EL బ్యాలెన్స్ చెక్ చేయడానికి ముందే అప్లికేషన్ ఇవ్వండి.',
    subjectLine: 'Establishment – Sanction of Earned Leave for [DAYS] days from [FROM_DATE] to [TO_DATE] – Request – Reg.',
    referenceDefault: 'Telangana Leave Rules, 1933 / Fundamental Rules.',
    dynamicFields: [
      { key: 'days', label: 'Number of Days', placeholder: 'e.g., 10', type: 'number' },
      { key: 'fromDate', label: 'Leave From Date', placeholder: 'DD-MM-YYYY', type: 'text' },
      { key: 'toDate', label: 'Leave To Date', placeholder: 'DD-MM-YYYY', type: 'text' },
      { key: 'reason', label: 'Reason for Leave', placeholder: 'e.g., Personal domestic affairs', type: 'text' },
      { key: 'leaveAddress', label: 'Leave Contact Address & Mobile', placeholder: 'House No., Mandal, Dist., Mobile', type: 'text' },
    ],
    buildBodyParagraphs: (d, emp) => [
      `I submit that I am working as ${emp.designation || '[Designation]'} in ${emp.office || '[Office Name]'}. Due to ${d.reason || 'urgent personal and domestic affairs'}, I request sanction of Earned Leave for ${d.days || '[X]'} days from ${d.fromDate || '[Start Date]'} to ${d.toDate || '[End Date]'} with permission to prefix/suffix public holidays, if any.`,
      `My contact address during the leave period will be: ${d.leaveAddress || '[Leave Contact Address & Mobile]'}.`,
    ],
    enclosures: ['Leave Account / SR EL Balance Extract.'],
  },
  {
    id: 'SURRENDER_LEAVE',
    group: 'regular',
    name: 'Surrender of Earned Leave (15 / 30 Days)',
    nameTe: 'EL సరెండర్ (15 / 30 రోజులు)',
    aoTipEn: 'Prefer the bill at Treasury within 90 days of sanction order! If EL ≥ 286 on June 30, surrender immediately.',
    aoTipTe: 'శాంక్షన్ ఆర్డర్ వచ్చిన 90 రోజుల్లోపు ట్రెజరీలో బిల్ వేయాలి! జూన్ 30న EL 286+ ఉంటే వెంటనే సరెండర్ చేయండి.',
    subjectLine: 'Establishment – Surrender of [DAYS] days Earned Leave for Encashment ([BLOCK_YEAR]) – Request – Reg.',
    referenceDefault: 'Telangana Leave Rules – Surrender of Earned Leave & 90-Day Treasury Rule.',
    dynamicFields: [
      { key: 'days', label: 'Days (15 or 30)', placeholder: '15', type: 'number' },
      { key: 'surrenderDate', label: 'Effective Date', placeholder: 'DD-MM-YYYY', type: 'text' },
      { key: 'blockYear', label: 'Financial / Block Year', placeholder: '2026-27', type: 'text' },
    ],
    buildBodyParagraphs: (d, emp) => [
      `I submit that I am working as ${emp.designation || '[Designation]'} in ${emp.office || '[Office Name]'} (Employee ID: ${emp.employeeId || '[ID No.]'}).`,
      `In terms of existing Telangana Government orders, I apply to surrender ${d.days || '15'} days of Earned Leave at my credit with effect from ${d.surrenderDate || '[Effective Date]'} for the block/financial year ${d.blockYear || '[Year]'}.`,
      `I certify that I have not surrendered Earned Leave earlier during this eligible period and request issuance of sanction proceedings so the bill may be presented within 90 days.`,
    ],
    enclosures: ['Service Register EL Account verification sheet.'],
  },
  {
    id: 'MEDICAL_LEAVE',
    group: 'medical',
    name: 'Medical Leave (Commuted Leave on Medical Grounds)',
    nameTe: 'మెడికల్ లీవ్ (కమ్యూటెడ్ లీవ్)',
    aoTipEn: 'ALWAYS attach Authorized Medical Attendant Certificate when applying & Fitness Certificate when rejoining!',
    aoTipTe: 'అప్లై చేసేటప్పుడు డాక్టర్ సర్టిఫికెట్, డ్యూటీలో చేరేటప్పుడు ఫిట్‌నెస్ సర్టిఫికెట్ తప్పనిసరిగా జతచేయండి!',
    subjectLine: 'Establishment – Sanction of Medical (Commuted) Leave for [DAYS] days from [FROM_DATE] to [TO_DATE] – Reg.',
    referenceDefault: 'TG Leave Rules, 1933 — Commuted Leave on Medical Certificate (Rule 18 / SR).',
    dynamicFields: [
      { key: 'days', label: 'Number of Days', placeholder: 'e.g., 14', type: 'number' },
      { key: 'fromDate', label: 'From Date', placeholder: 'DD-MM-YYYY', type: 'text' },
      { key: 'toDate', label: 'To Date', placeholder: 'DD-MM-YYYY', type: 'text' },
      { key: 'ailment', label: 'Medical Condition (Brief)', placeholder: 'e.g., Viral Fever / Surgery Recovery', type: 'text' },
      { key: 'doctorName', label: 'Hospital / Doctor Name', placeholder: 'e.g., Civil Asst. Surgeon, Area Hospital', type: 'text' },
    ],
    buildBodyParagraphs: (d, emp) => [
      `I submit that I am working as ${emp.designation || '[Designation]'} in ${emp.office || '[Office Name]'}. Due to ${d.ailment || 'ill-health'}, I have been advised rest by ${d.doctorName || '[Authorized Medical Attendant]'} for ${d.days || '[X]'} days.`,
      `I therefore request that Commuted Leave (Medical Leave) debited to twice the number of days from my Half Pay Leave account may kindly be sanctioned from ${d.fromDate || '[Start Date]'} to ${d.toDate || '[End Date]'}.`,
      `I enclose the original Medical Certificate and undertake to submit the Medical Fitness Certificate at the time of rejoining duty.`,
    ],
    enclosures: [
      'Original Medical Certificate in Form-A from Authorized Medical Attendant.',
      'Diagnostic/Prescription slips (and Fitness Certificate upon joining).',
    ],
  },
  {
    id: 'HALF_PAY_LEAVE',
    group: 'medical',
    name: 'Half Pay Leave (HPL) Application',
    nameTe: 'హాఫ్ పే లీవ్ (HPL)',
    aoTipEn: 'Credited at 20 days per completed year (10 days each half-year). Admissible on medical or private affairs.',
    aoTipTe: 'ప్రతి ఏడాదికి 20 రోజులు జమవుతుంది (6 నెలలకు 10). మెడికల్ లేదా వ్యక్తిగత కారణాలకు వాడుకోవచ్చు.',
    subjectLine: 'Establishment – Sanction of Half Pay Leave (HPL) for [DAYS] days from [FROM_DATE] to [TO_DATE] – Reg.',
    referenceDefault: 'TG Leave Rules, 1933 — Half Pay Leave provisions.',
    dynamicFields: [
      { key: 'days', label: 'Number of Days', placeholder: 'e.g., 10', type: 'number' },
      { key: 'fromDate', label: 'From Date', placeholder: 'DD-MM-YYYY', type: 'text' },
      { key: 'toDate', label: 'To Date', placeholder: 'DD-MM-YYYY', type: 'text' },
      { key: 'reason', label: 'Reason (Medical / Private Affairs)', placeholder: 'e.g., Private family affairs', type: 'text' },
    ],
    buildBodyParagraphs: (d, emp) => [
      `I submit that I am working as ${emp.designation || '[Designation]'} in ${emp.office || '[Office Name]'}. Due to ${d.reason || 'private affairs'}, I request sanction of Half Pay Leave (HPL) for ${d.days || '[X]'} days from ${d.fromDate || '[From Date]'} to ${d.toDate || '[To Date]'}.`,
      `I request that leave entries may kindly be verified with my Service Register and sanctioned.`,
    ],
    enclosures: ['Medical Certificate (if applied on medical grounds).'],
  },
  {
    id: 'MATERNITY_LEAVE',
    group: 'special',
    name: 'Maternity Leave (180 Days) Application',
    nameTe: 'మెటర్నిటీ లీవ్ (180 రోజులు)',
    aoTipEn: '180 days on full pay for married women employees with fewer than two surviving children.',
    aoTipTe: 'రెండు కంటే తక్కువ సజీవ పిల్లలు ఉన్న మహిళా ఉద్యోగులకు పూర్తి జీతంతో 180 రోజుల సెలవు.',
    subjectLine: 'Establishment – Sanction of 180 days Maternity Leave from [FROM_DATE] to [TO_DATE] – Request – Reg.',
    referenceDefault: 'Telangana Leave Rules — Maternity Leave (180 Days Orders).',
    dynamicFields: [
      { key: 'fromDate', label: 'From Date', placeholder: 'DD-MM-YYYY', type: 'text' },
      { key: 'toDate', label: 'To Date (180 days)', placeholder: 'DD-MM-YYYY', type: 'text' },
      { key: 'edd', label: 'Expected / Actual Delivery Date', placeholder: 'DD-MM-YYYY', type: 'text' },
      { key: 'surviving', label: 'Living Children Count', placeholder: 'e.g., 0 / 1', type: 'text' },
    ],
    buildBodyParagraphs: (d, emp) => [
      `I submit that I am working as ${emp.designation || '[Designation]'} in ${emp.office || '[Office Name]'}. I am expecting delivery / have delivered on ${d.edd || '[Date]'} and enclose the medical certificate issued by the attending gynecologist.`,
      `I certify that I have ${d.surviving || '[0/1]'} surviving child(ren) and kindly request sanction of 180 days Maternity Leave with full pay from ${d.fromDate || '[Start Date]'} to ${d.toDate || '[End Date]'}.`,
    ],
    enclosures: ['Medical Certificate indicating EDD / Delivery Certificate.', 'Self-declaration of surviving children count.'],
  },
  {
    id: 'PATERNITY_LEAVE',
    group: 'special',
    name: 'Paternity Leave (15 Days) Application',
    nameTe: 'పెటర్నిటీ లీవ్ (15 రోజులు)',
    aoTipEn: '15 days on full pay for male employees (less than 2 surviving children) within 6 months of delivery.',
    aoTipTe: 'పురుష ఉద్యోగులకు ప్రసవం జరిగిన 6 నెలల్లోపు పూర్తి జీతంతో 15 రోజులు (2 కంటే తక్కువ పిల్లలు).',
    subjectLine: 'Establishment – Sanction of 15 days Paternity Leave from [FROM_DATE] to [TO_DATE] – Request – Reg.',
    referenceDefault: 'Telangana Government Orders on Paternity Leave.',
    dynamicFields: [
      { key: 'fromDate', label: 'From Date', placeholder: 'DD-MM-YYYY', type: 'text' },
      { key: 'toDate', label: 'To Date (15 days)', placeholder: 'DD-MM-YYYY', type: 'text' },
      { key: 'deliveryDate', label: 'Date of Child Birth', placeholder: 'DD-MM-YYYY', type: 'text' },
    ],
    buildBodyParagraphs: (d, emp) => [
      `I submit that I am working as ${emp.designation || '[Designation]'} in ${emp.office || '[Office Name]'}. My spouse delivered a baby on ${d.deliveryDate || '[Delivery Date]'} (less than two surviving children).`,
      `I request sanction of 15 days Paternity Leave from ${d.fromDate || '[From Date]'} to ${d.toDate || '[To Date]'} as per Telangana Government orders.`,
    ],
    enclosures: ['Copy of Hospital Discharge Summary / Birth Certificate.'],
  },
  {
    id: 'CHILD_CARE_LEAVE',
    group: 'special',
    name: 'Child Care Leave (CCL) Application',
    nameTe: 'చైల్డ్ కేర్ లీవ్ (CCL)',
    aoTipEn: 'Attach school exam schedule or medical reason for minor children (up to 18 yrs / differently-abled up to 22 yrs).',
    aoTipTe: 'చిన్న పిల్లల పరీక్షలు లేదా ఆరోగ్య కారణాలకు సంబంధిత సర్టిఫికెట్ జతచేసి దరఖాస్తు చేయండి.',
    subjectLine: 'Establishment – Sanction of Child Care Leave (CCL) for [DAYS] days from [FROM_DATE] to [TO_DATE] – Reg.',
    referenceDefault: 'Telangana Government Orders on Child Care Leave.',
    dynamicFields: [
      { key: 'days', label: 'Number of Days', placeholder: 'e.g., 15', type: 'number' },
      { key: 'fromDate', label: 'From Date', placeholder: 'DD-MM-YYYY', type: 'text' },
      { key: 'toDate', label: 'To Date', placeholder: 'DD-MM-YYYY', type: 'text' },
      { key: 'childInfo', label: 'Child Name, Age & Purpose', placeholder: 'e.g., Minor son (15 yrs) — SSC exams', type: 'text' },
    ],
    buildBodyParagraphs: (d, emp) => [
      `I submit that I am working as ${emp.designation || '[Designation]'} in ${emp.office || '[Office Name]'}. I require Child Care Leave to look after ${d.childInfo || '[Child Name / Age / Exam or Medical Reason]'}.`,
      `I kindly request sanction of ${d.days || '[X]'} days Child Care Leave from ${d.fromDate || '[From Date]'} to ${d.toDate || '[To Date]'}, and enclose supporting documents.`,
    ],
    enclosures: ['Copy of School Exam Schedule / Medical Document.', 'Child age proof (if first spell).'],
  },
  {
    id: 'SPECIAL_CASUAL_LEAVE',
    group: 'special',
    name: 'Special Casual Leave (SCL) Application',
    nameTe: 'స్పెషల్ క్యాజువల్ లీవ్ (SCL)',
    aoTipEn: 'Not debited to regular CL/EL account — applicable for blood donation, sports, elections, family planning, etc.',
    aoTipTe: 'ఇది సాధారణ CL/EL నుండి కట్ కాదు (రక్తదానం, క్రీడలు, కుటుంబ నియంత్రణ లాంటి వాటికి).',
    subjectLine: 'Establishment – Grant of Special Casual Leave (SCL) for [DAYS] day(s) – Request – Reg.',
    referenceDefault: 'TG Leave Rules — Special Casual Leave provisions.',
    dynamicFields: [
      { key: 'days', label: 'Days', placeholder: 'e.g., 1', type: 'number' },
      { key: 'fromDate', label: 'From Date', placeholder: 'DD-MM-YYYY', type: 'text' },
      { key: 'toDate', label: 'To Date', placeholder: 'DD-MM-YYYY', type: 'text' },
      { key: 'purpose', label: 'Eligible Purpose', placeholder: 'e.g., Blood Donation / Sports / Family Planning', type: 'text' },
    ],
    buildBodyParagraphs: (d, emp) => [
      `I submit that I am working as ${emp.designation || '[Designation]'} in ${emp.office || '[Office Name]'}. I request grant of ${d.days || '[X]'} day(s) Special Casual Leave from ${d.fromDate || '[From Date]'} to ${d.toDate || '[To Date]'} for ${d.purpose || '[Eligible Official/Medical Purpose]'}.`,
      `Supporting certificate issued by the competent authority/institution is enclosed herewith.`,
    ],
    enclosures: ['Certificate from Hospital / Sports Association / Organizing Authority.'],
  },
  {
    id: 'EXTRAORDINARY_LEAVE',
    group: 'special',
    name: 'Extraordinary Leave (EOL / Loss of Pay)',
    nameTe: 'EOL (జీతం లేని సెలవు)',
    aoTipEn: 'Remember: non-medical EOL generally postpones your annual increment date & affects qualifying service!',
    aoTipTe: 'జాగ్రత్త: నాన్-మెడికల్ EOL తీసుకుంటే మీ వార్షిక ఇంక్రిమెంట్ తేదీ ముందుకు జరగవచ్చు!',
    subjectLine: 'Establishment – Sanction of Extraordinary Leave (EOL) for [DAYS] days from [FROM_DATE] to [TO_DATE] – Reg.',
    referenceDefault: 'TG Leave Rules — Extraordinary Leave (Rule 23).',
    dynamicFields: [
      { key: 'days', label: 'Days', placeholder: 'e.g., 30', type: 'number' },
      { key: 'fromDate', label: 'From Date', placeholder: 'DD-MM-YYYY', type: 'text' },
      { key: 'toDate', label: 'To Date', placeholder: 'DD-MM-YYYY', type: 'text' },
      { key: 'reason', label: 'Reason', placeholder: 'e.g., Higher studies / unavoidable family issue', type: 'text' },
    ],
    buildBodyParagraphs: (d, emp) => [
      `I submit that I am working as ${emp.designation || '[Designation]'} in ${emp.office || '[Office Name]'}. As no other leave is at my credit / due to ${d.reason || 'unavoidable circumstances'}, I request sanction of Extraordinary Leave (without pay and allowances) for ${d.days || '[X]'} days from ${d.fromDate || '[From Date]'} to ${d.toDate || '[To Date]'}.`,
      `I request that the leave period may kindly be sanctioned subject to existing Leave Rules.`,
    ],
    enclosures: ['Supporting proof / Medical Certificate (if applicable).'],
  },
  {
    id: 'PASSPORT_NOC',
    group: 'other',
    name: 'Passport NOC / Identity Certificate',
    nameTe: 'పాస్‌పోర్ట్ NOC',
    aoTipEn: 'Vigilance clearance statement is mandatory — keep Service Register updated first.',
    aoTipTe: 'విజిలెన్స్ / క్రమశిక్షణా కేసులు లేవని డిక్లరేషన్ తప్పనిసరి.',
    subjectLine: 'Establishment – Issue of NOC / Identity Certificate for Indian Passport – Request – Reg.',
    referenceDefault: 'TG Vigilance & MEA Guidelines for State Govt. Employees.',
    dynamicFields: [
      { key: 'purpose', label: 'Purpose', placeholder: 'e.g., Personal Tourism', type: 'text' },
      { key: 'joiningDate', label: 'Date of Joining', placeholder: 'DD-MM-YYYY', type: 'text' },
    ],
    buildBodyParagraphs: (d, emp) => [
      `I submit that I have been working as ${emp.designation || '[Designation]'} in ${emp.office || '[Office Name]'} since ${d.joiningDate || '[Date]'} (ID: ${emp.employeeId || '[ID No.]'}).`,
      `I wish to apply for an Indian Passport for ${d.purpose || 'personal travel'}. No disciplinary, vigilance, or criminal proceedings are pending against me. Kindly issue the formal NOC / Identity Certificate.`,
    ],
    enclosures: ['Self-attested Employee ID Card copy.', 'Non-pendency of charges declaration.'],
  },
  {
    id: 'SERVICE_BOOK_ENTRY',
    group: 'other',
    name: 'Service Register (SR) Entry / Rectification',
    nameTe: 'SR ఎంట్రీ / సవరణ అప్లికేషన్',
    aoTipEn: 'Every Dept Test pass, increment, AAS upgrade, and nomination MUST be attested in ink in your original SR!',
    aoTipTe: 'ప్రతి డిపార్ట్‌మెంటల్ టెస్ట్ పాస్, ఇంక్రిమెంట్, AAS & నామినేషన్ తప్పకుండా ఒరిజినల్ SR లో రాయించుకుని సంతకం తీసుకోండి.',
    subjectLine: 'Establishment – Request for Recording / Rectification of [ENTRY_TYPE] in Service Register – Reg.',
    referenceDefault: 'Telangana DOM & Service Register Maintenance Rules.',
    dynamicFields: [
      { key: 'entryType', label: 'Entry Type', placeholder: 'e.g., Dept Test Pass / Increment / AAS', type: 'text' },
      { key: 'orderDetails', label: 'G.O. / Proceedings / Hall Ticket No.', placeholder: 'e.g., Rc.No. / TGPSC No.', type: 'text' },
    ],
    buildBodyParagraphs: (d, emp) => [
      `I submit that I am working as ${emp.designation || '[Designation]'} in ${emp.office || '[Office Name]'} (ID: ${emp.employeeId || '[ID No.]'}).`,
      `I have ${d.entryType || 'completed a service milestone'} vide ${d.orderDetails || '[Order Details]'}. Kindly record and attest this entry in my original Service Register.`,
    ],
    enclosures: ['Self-attested copy of supporting Proceedings / Certificate.'],
  },
  {
    id: 'JOINING_REPORT',
    group: 'medical',
    name: 'Joining Report (After Medical / EL Leave)',
    nameTe: 'జాయినింగ్ రిపోర్ట్ (మెడికల్ / EL తర్వాత)',
    aoTipEn: 'Most common Treasury objection! Always attach the Medical Fitness Certificate in original when rejoining from Medical/Commuted leave.',
    aoTipTe: 'మెడికల్/EL తర్వాత ట్రెజరీలో ఎక్కువగా ఆబ్జెక్షన్ వచ్చేది జాయినింగ్ రిపోర్ట్ లేకపోవడం వల్లే! ఫిట్‌నెస్ సర్టిఫికెట్ ఒరిజినల్ తప్పకుండా జత చేయండి.',
    subjectLine: 'Establishment – Reporting for Duty on [JOIN_DATE] FN after expiry of [LEAVE_TYPE] – Reg.',
    referenceDefault: 'TG Leave Rules — Assumption of Charge & Medical Fitness Instructions.',
    dynamicFields: [
      { key: 'leaveType', label: 'Leave Type Availed', placeholder: 'e.g., Medical / Commuted / Earned Leave', type: 'text' },
      { key: 'fromDate', label: 'Leave From Date', placeholder: 'DD-MM-YYYY', type: 'text' },
      { key: 'toDate', label: 'Leave To Date', placeholder: 'DD-MM-YYYY', type: 'text' },
      { key: 'joinDate', label: 'Date of Rejoining', placeholder: 'DD-MM-YYYY', type: 'text' },
    ],
    buildBodyParagraphs: (d, emp) => [
      `I submit that I availed ${d.leaveType || 'sanctioned leave'} from ${d.fromDate || '[From Date]'} to ${d.toDate || '[To Date]'} while working as ${emp.designation || '[Designation]'} in ${emp.office || '[Office Name]'}.`,
      `On expiry of the said leave, I hereby report for duty in the Forenoon of ${d.joinDate || '[Rejoining Date]'}. If reporting from Medical / Commuted Leave, the original Medical Fitness Certificate issued by the competent medical officer is enclosed herewith.`,
      `I request that my joining report may kindly be accepted and the leave period regularized in my Service Register and payroll records.`,
    ],
    enclosures: [
      'Original Medical Fitness Certificate (mandatory for Medical / Commuted Leave).',
      'Copy of leave sanction proceedings (if already issued).',
    ],
  },
  {
    id: 'NEHS_DOUBLE_DEDUCTION_REFUND',
    group: 'other',
    name: 'NEHS 1.5% Double Deduction Stop & Refund Request',
    nameTe: 'NEHS 1.5% డబుల్ కట్ నిలిపివేత & రిఫండ్',
    aoTipEn: 'Under G.O.Ms.No.79 (Dt. 29.06.2026), only ONE 1.5% NEHS deduction applies per household (both spouses employees, employee + pensioner, or dual service + family pension).',
    aoTipTe: 'G.O.Ms.No.79 ప్రకారం దంపతులిద్దరూ ఉద్యోగులు/పెన్షనర్లు అయినా లేదా ఒకరే సర్వీస్ + ఫ్యామిలీ పెన్షన్ తీసుకుంటున్నా ఒకే 1.5% కట్ ఉండాలి.',
    subjectLine: 'NEHS – Request to Stop Duplicate 1.5% Contribution Deduction & Refund Excess Amount – Reg.',
    referenceDefault: 'G.O.Ms.No.79, Finance (TFR) Department, Dt. 29.06.2026.',
    dynamicFields: [
      { key: 'overlapCase', label: 'Duplicate Deduction Case', placeholder: 'e.g., Both spouses govt employees / Employee + Pensioner / Dual pension', type: 'text' },
      { key: 'spouseOrSourceDetails', label: 'Spouse Name / Designation / Other Pension Source', placeholder: 'Name, Post & Office / Treasury', type: 'text' },
      { key: 'otherIdOrPpo', label: 'Spouse Employee ID / Other PPO No. (Optional)', placeholder: 'Enter only on your printed copy', type: 'text' },
      { key: 'deductedMonths', label: 'Months Excess Amount Deducted', placeholder: 'e.g., May 2026 to Oct 2026 (6 months)', type: 'text' },
      { key: 'totalExcessAmount', label: 'Total Excess Amount Claimed (₹)', placeholder: 'e.g., 4134', type: 'number' },
    ],
    buildBodyParagraphs: (d, emp) => [
      `I submit that I am working as / drawing pension as ${emp.designation || '[Designation / Pensioner]'} in ${emp.office || '[Office / Treasury Name]'} (ID / PPO: ${emp.employeeId || '[ID / PPO No.]'}).`,
      `Under G.O.Ms.No.79, Finance (TFR) Dept., Dt. 29.06.2026, only one 1.5% NEHS monthly contribution is admissible in overlapping cases. My household falls under: ${d.overlapCase || '[Both spouses serving / Employee + Pensioner / Dual Service & Family Pension]'}. Primary deduction is already being effected for ${d.spouseOrSourceDetails || '[Spouse / Other Pension Source]'} (Ref ID / PPO: ${d.otherIdOrPpo || '[ID / PPO]'}).`,
      `However, 1.5% NEHS deduction was also effected from my pay/pension for ${d.deductedMonths || '[Month(s)]'}, amounting to an excess recovery of ₹${d.totalExcessAmount || '[Amount]'}. I request you to map my record in IFMIS to stop further duplicate deductions and process refund of the excess amount.`,
    ],
    enclosures: [
      'Self-attested payslips / pension slips showing duplicate 1.5% NEHS deductions.',
      'Spouse employment / pension certificate or second PPO copy.',
      'Service Register / family particulars extract certified by DDO / STO.',
    ],
  },
  {
    id: 'NEHS_DDO_DATA_UPDATE',
    group: 'other',
    name: 'NEHS Mobile Number / Family Dependent Update (DDO / STO)',
    nameTe: 'NEHS మొబైల్ నంబర్ / కుటుంబ సభ్యుల అప్‌డేట్ (DDO/STO)',
    aoTipEn: 'Fixes the common "Contact DDO/STO" message on nehs.telangana.gov.in! Active staff submit to DDO; pensioners submit to STO.',
    aoTipTe: 'nehs.telangana.gov.in లో "Contact DDO/STO" ఎర్రర్ వస్తే ఈ దరఖాస్తును ఉద్యోగులు DDO కి, పెన్షనర్లు STO కి ఇవ్వండి.',
    subjectLine: 'NEHS – Request to Update Mobile Number / Dependent Particulars in IFMIS for Health Card – Reg.',
    referenceDefault: 'NEHS Portal (nehs.telangana.gov.in) & G.O.Ms.No.50, HM&FW, Dt. 16.07.2026.',
    dynamicFields: [
      { key: 'updateType', label: 'Update Required', placeholder: 'e.g., Mobile Number / Add Dependent / Delete Dependent / Name-DOB Fix', type: 'text' },
      { key: 'dependentRelation', label: 'Member Name & Relation (if applicable)', placeholder: 'e.g., Self / Spouse / Child / Parent', type: 'text' },
      { key: 'oldValue', label: 'Existing / Wrong Entry', placeholder: 'e.g., Old mobile number or spelling', type: 'text' },
      { key: 'newValue', label: 'Correct Entry to Update', placeholder: 'e.g., Active mobile number or corrected DOB/name', type: 'text' },
    ],
    buildBodyParagraphs: (d, emp) => [
      `I submit that I am working as / drawing pension as ${emp.designation || '[Designation / Pensioner]'} in ${emp.office || '[Office / Treasury Name]'} (ID / PPO: ${emp.employeeId || '[ID / PPO No.]'}).`,
      `While accessing my digital health card on nehs.telangana.gov.in, I require updating of my IFMIS / Treasury master record for: ${d.updateType || '[Mobile Number / Family Dependent details]'} (Member: ${d.dependentRelation || 'Self'}).`,
      `Existing entry: ${d.oldValue || '[Old / Missing Entry]'}. Correct entry to be updated: ${d.newValue || '[Correct Entry]'}. Kindly verify and update the record in IFMIS/Treasury so my digital NEHS health card can be downloaded seamlessly.`,
    ],
    enclosures: [
      'Self-attested copy of ID proof (for mobile / name / DOB correction).',
      'Birth / Marriage / Dependency / Disability certificate (for dependent additions).',
      'Screenshot showing "Contact DDO/STO" message or current health card (if any).',
    ],
  },
];
