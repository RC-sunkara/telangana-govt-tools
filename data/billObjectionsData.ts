// Original reference guide for common Telangana Treasury/STO bill objections.
// Zero PII/IDs: compliance reply drafts use blank `________` placeholders.

export type BillObjectionCategory =
  | 'Salary / Form-47'
  | 'Arrears / Fixation'
  | 'Leave / Medical'
  | 'Contingent / Works'
  | 'Pension / GPF / CPS';

export interface BillObjectionItem {
  id: string;
  category: BillObjectionCategory;
  code: string;
  remarkEn: string;
  remarkTe: string;
  causeEn: string;
  causeTe: string;
  fixStepsEn: string[];
  fixStepsTe: string[];
  attachmentsEn: string[];
  attachmentsTe: string[];
  replyTemplateEn: string;
  relatedVideoId?: string;
}

export const BILL_OBJECTION_CATEGORIES: BillObjectionCategory[] = [
  'Salary / Form-47',
  'Arrears / Fixation',
  'Leave / Medical',
  'Contingent / Works',
  'Pension / GPF / CPS',
];

export const BILL_OBJECTIONS: BillObjectionItem[] = [
  {
    id: 'hoa-mismatch',
    category: 'Salary / Form-47',
    code: 'HOA-01',
    remarkEn: 'Head of Account (HoA) mismatch in bill',
    remarkTe: 'బిల్లులో హెడ్ ఆఫ్ అకౌంట్ (HoA) సరిపోవడం లేదు',
    causeEn:
      'The Head of Account selected on the bill does not match the employee post mapping, scheme, or released budget allotment at the Treasury/STO.',
    causeTe:
      'బిల్లు వేసేటప్పుడు ఎంచుకున్న హెడ్ ఆఫ్ అకౌంట్ (HoA), ఆ ఉద్యోగి పోస్ట్ మ్యాపింగ్‌కు లేదా మంజూరైన బడ్జెట్ అలట్‌మెంట్‌కు సరిపోవడం లేదు.',
    fixStepsEn: [
      'Compare the bill HoA with the approved post sanction and budget allotment order.',
      'Update the employee or bill HoA mapping in IFMIS if an incorrect head was chosen.',
      'Verify sub-head and detailed/object head alignment before regenerating Form-47.',
      'Upload supporting allotment proof and resubmit the corrected bill.',
    ],
    fixStepsTe: [
      'బిల్లులో ఉన్న HoA ను పోస్ట్ మంజూరు ఆర్డర్ మరియు బడ్జెట్ అలట్‌మెంట్‌తో పోల్చి చూడండి.',
      'తప్పు హెడ్ పడి ఉంటే, IFMIS లో ఉద్యోగి లేదా బిల్లు HoA మ్యాపింగ్‌ను మార్చండి.',
      'సబ్-హెడ్, ఆబ్జెక్ట్ హెడ్ సరిగ్గా ఉన్నాయో లేదో చూసి Form-47 మళ్ళీ జనరేట్ చేయండి.',
      'అలట్‌మెంట్ ఆర్డర్ కాపీ జత చేసి బిల్లును తిరిగి సబ్మిట్ చేయండి.',
    ],
    attachmentsEn: [
      'Copy of budget allotment / HoA mapping order',
      'Corrected Form-47 bill copy',
      'DDO mapping correction note (if updated)',
    ],
    attachmentsTe: [
      'బడ్జెట్ అలట్‌మెంట్ / HoA మ్యాపింగ్ ఆర్డర్ కాపీ',
      'సరిచేసిన Form-47 బిల్లు కాపీ',
      'మ్యాపింగ్ మార్చినట్లయితే DDO నోట్',
    ],
    replyTemplateEn: `Sub: Resubmission of Bill No. ________ (Token No. ________, Dt. ________) – HoA Mismatch Compliance.\nSir/Madam,\nWith reference to the objection raised on the subject bill, the Head of Account has been verified and corrected from ________ to ________ as per allotment order No. ________, Dt. ________. The corrected Form-47 bill and supporting order are enclosed. Kindly admit and pass the bill for Rs. ________.\nDDO Code: ________ | Office: ________ | Date: ________`,
    relatedVideoId: '597749701',
  },
  {
    id: 'lpc-missing',
    category: 'Salary / Form-47',
    code: 'LPC-02',
    remarkEn: 'Last Pay Certificate (LPC) not enclosed',
    remarkTe: 'లాస్ట్ పే సర్టిఫికెట్ (LPC) జత చేయలేదు',
    causeEn:
      'Pay was claimed for a transferred, deputed, or newly joined employee without attaching a signed LPC from the previous office.',
    causeTe:
      'బదిలీ, డిప్యుటేషన్ లేదా కొత్తగా చేరిన ఉద్యోగికి పాత ఆఫీసు DDO ఇచ్చిన సంతకం చేసిన LPC పెట్టకుండానే జీతం బిల్లు పెట్టారు.',
    fixStepsEn: [
      'Collect the signed LPC from the previous DDO showing last paid month, basic pay, allowances, and recoveries.',
      'Verify that the salary and deduction entries in IFMIS match the LPC exactly.',
      'Ensure pending advances or loan recoveries listed on the LPC are carried forward.',
      'Scan and upload the LPC clearly, then resubmit the bill.',
    ],
    fixStepsTe: [
      'పాత ఆఫీసు DDO దగ్గరి నుంచి చివరి నెల జీతం, బేసిక్ పే, అలవెన్సులు, కటింగ్స్ ఉన్న LPC తీసుకోండి.',
      'IFMIS లో ఎంటర్ చేసిన జీతం, కటింగ్స్ వివరాలు LPC తో పూర్తిగా కలుస్తున్నాయో లేదో చెక్ చేయండి.',
      'LPC లో ఉన్న పెండింగ్ అడ్వాన్స్‌లు లేదా లోన్ కటింగ్స్ కొనసాగేలా చూసుకోండి.',
      'LPC ను క్లియర్‌గా స్కాన్ చేసి అప్‌లోడ్ చేసి, బిల్లు మళ్ళీ సబ్మిట్ చేయండి.',
    ],
    attachmentsEn: [
      'Signed Last Pay Certificate (LPC) from previous DDO',
      'Joining report copy',
      'Transfer / posting order copy',
    ],
    attachmentsTe: [
      'పాత DDO సంతకం చేసిన లాస్ట్ పే సర్టిఫికెట్ (LPC)',
      'జాయినింగ్ రిపోర్ట్ కాపీ',
      'బదిలీ / పోస్టింగ్ ఆర్డర్ కాపీ',
    ],
    replyTemplateEn: `Sub: Resubmission of Bill No. ________ (Token No. ________, Dt. ________) – Submission of LPC.\nSir/Madam,\nAs instructed in the objection note, the signed Last Pay Certificate (LPC) issued by ________ (Previous Office) vide Lr. No. ________, Dt. ________ for the employee ________ (Designation: ________) is enclosed along with the joining report. Pay and recoveries have been verified accordingly. Kindly pass the bill for Rs. ________.\nDDO Code: ________ | Office: ________ | Date: ________`,
    relatedVideoId: '597749701',
  },
  {
    id: 'sr-fixation-increment-missing',
    category: 'Arrears / Fixation',
    code: 'ARF-03',
    remarkEn: 'Service Register (SR) fixation / increment copy missing',
    remarkTe: 'సర్వీస్ రిజిస్టర్ (SR) ఫిక్సేషన్ / ఇంక్రిమెంట్ కాపీ పెట్టలేదు',
    causeEn:
      'A pay fixation or increment arrear bill was submitted without attested SR pages confirming the approved pay revision or increment entry.',
    causeTe:
      'పే ఫిక్సేషన్ లేదా ఇంక్రిమెంట్ ఏరియర్స్ బిల్లు పెట్టారు కానీ, ఆ ఎంట్రీ ఉన్న SR పేజీల అటెస్టెడ్ కాపీలను జత చేయలేదు.',
    fixStepsEn: [
      'Check that the pay fixation or annual increment entry is recorded and signed by the DDO in the SR.',
      'Scan the relevant SR pages clearly along with the sanction proceedings.',
      'Cross-check drawn-and-due arrear amounts against the SR effective dates.',
      'Upload the attested SR extract and resubmit the arrear bill.',
    ],
    fixStepsTe: [
      'SR లో పే ఫిక్సేషన్ లేదా వార్షిక ఇంక్రిమెంట్ ఎంట్రీ నమోదు చేసి, DDO సంతకం ఉందో లేదో చూడండి.',
      'ఆ SR పేజీలను, మంజూరు ఉత్తర్వుతో కలిపి క్లియర్‌గా స్కాన్ చేయండి.',
      'ఏరియర్స్ డ్రాన్-అండ్-డ్యూ లెక్కలు SR లో ఉన్న తేదీలతో కలుస్తున్నాయో లేదో చూసుకోండి.',
      'అటెస్టెడ్ SR కాపీలను అప్‌లోడ్ చేసి ఏరియర్స్ బిల్లును తిరిగి పంపండి.',
    ],
    attachmentsEn: [
      'Attested copies of relevant Service Register (SR) pages',
      'Pay fixation / increment sanction proceedings',
      'Drawn-and-due calculation statement',
    ],
    attachmentsTe: [
      'సంబంధిత సర్వీస్ రిజిస్టర్ (SR) పేజీల అటెస్టెడ్ కాపీలు',
      'పే ఫిక్సేషన్ / ఇంక్రిమెంట్ మంజూరు ఆర్డర్ కాపీ',
      'డ్రాన్-అండ్-డ్యూ ఏరియర్స్ లెక్కల స్టేట్‌మెంట్',
    ],
    replyTemplateEn: `Sub: Resubmission of Arrear Bill No. ________ (Token No. ________, Dt. ________) – SR Copy Enclosed.\nSir/Madam,\nIn compliance with the objection, attested copies of the relevant Service Register (SR) pages evidencing the pay fixation / increment sanctioned vide Proc. No. ________, Dt. ________ (effective from ________) are enclosed together with the verified due-and-drawn statement. Kindly admit and pass the bill for Rs. ________.\nDDO Code: ________ | Office: ________ | Date: ________`,
    relatedVideoId: '588256031',
  },
  {
    id: 'budget-token-insufficient',
    category: 'Contingent / Works',
    code: 'BGT-04',
    remarkEn: 'Insufficient budget allocation / token balance',
    remarkTe: 'బడ్జెట్ / టోకెన్ బ్యాలెన్స్ సరిపోవడం లేదు',
    causeEn:
      'The bill total exceeds the available released budget or quarterly authorization balance under the chosen HoA.',
    causeTe:
      'బిల్లు మొత్తం, ఆ హెడ్ ఆఫ్ అకౌంట్ కింద ఇప్పుడు ఉన్న రిలీజ్డ్ బడ్జెట్ లేదా టోకెన్ బ్యాలెన్స్ కంటే ఎక్కువగా ఉంది.',
    fixStepsEn: [
      'Review available HoA budget balance and check for any pending or stale unpaid bills blocking funds.',
      'Cancel duplicate unpaid drafts, or apply to the HOD/authority for additional budget or re-appropriation.',
      'Wait until the revised budget release is reflected in IFMIS.',
      'Attach the allotment copy and resubmit the bill.',
    ],
    fixStepsTe: [
      'ఆ HoA లో ఎంత బడ్జెట్ మిగిలి ఉందో, పాత పెండింగ్ బిల్లులు ఏవైనా బ్యాలెన్స్‌ను బ్లాక్ చేస్తున్నాయో చెక్ చేయండి.',
      'అనవసరపు డూప్లికేట్ డ్రాఫ్ట్ బిల్లులను క్యాన్సిల్ చేయండి లేదా ఉన్నతాధికారుల నుంచి అదనపు బడ్జెట్ తెచ్చుకోండి.',
      'కొత్త బడ్జెట్ రిలీజ్ IFMIS లో అప్‌డేట్ అయ్యే వరకు ఆగండి.',
      'మంజూరు కాపీని జత చేసి బిల్లును తిరిగి సబ్మిట్ చేయండి.',
    ],
    attachmentsEn: [
      'Additional budget release / re-appropriation order copy',
      'Updated HoA balance extract',
      'Revised bill summary (if split)',
    ],
    attachmentsTe: [
      'అదనపు బడ్జెట్ రిలీజ్ / రీ-అప్రాప్రియేషన్ ఆర్డర్ కాపీ',
      'అప్‌డేట్ అయిన HoA బ్యాలెన్స్ వివరాలు',
      'బిల్లు మార్చినట్లయితే కొత్త సమ్మరీ షీట్',
    ],
    replyTemplateEn: `Sub: Resubmission of Bill No. ________ (Token No. ________, Dt. ________) – Budget Availability Confirmed.\nSir/Madam,\nWith reference to the objection regarding insufficient budget, additional funds of Rs. ________ have now been released under HoA ________ vide Proc. No. ________, Dt. ________ (or stale bill No. ________ cancelled). Sufficient balance is available to cover this bill. Kindly pass the bill for Rs. ________.\nDDO Code: ________ | Office: ________ | Date: ________`,
    relatedVideoId: '1235809559',
  },
  {
    id: 'gpf-cps-schedule-mismatch',
    category: 'Pension / GPF / CPS',
    code: 'GPC-05',
    remarkEn: 'GPF / CPS schedule total or account details mismatch',
    remarkTe: 'GPF / CPS షెడ్యూల్ లెక్కలు లేదా అకౌంట్ వివరాలు కలవడం లేదు',
    causeEn:
      'Deduction totals shown on the bill outer sheet do not match the GPF/CPS schedule, or subscriber account numbers/names differ from master records.',
    causeTe:
      'బిల్లులో కట్ చేసిన GPF / CPS అమౌంట్, షెడ్యూల్ టోటల్‌తో కలవడం లేదు లేదా అకౌంట్ నంబర్ / పేరు వివరాల్లో తేడా ఉంది.',
    fixStepsEn: [
      'Match each employee subscription, refund, and employer/employee share between the bill and schedule.',
      'Correct wrong account numbers, names, or contribution rates in master records before regenerating.',
      'Confirm the schedule grand total matches the bill deduction column to the exact rupee.',
      'Upload the corrected schedule and resubmit.',
    ],
    fixStepsTe: [
      'ప్రతి ఉద్యోగి సబ్‌స్క్రిప్షన్, రీఫండ్, షేర్ మొత్తాలు బిల్లు మరియు షెడ్యూల్‌లో సరిపోతున్నాయో లేదో చెక్ చేయండి.',
      'అకౌంట్ నంబర్, పేరు లేదా కట్ రేట్ తప్పు ఉంటే మాస్టర్ డేటాలో సరిచేసి మళ్ళీ జనరేట్ చేయండి.',
      'షెడ్యూల్ గ్రాండ్ టోటల్ మరియు బిల్లు కటింగ్స్ టోటల్ రూపాయి తేడా లేకుండా ఒకేలా ఉండాలి.',
      'సరిచేసిన షెడ్యూల్‌ను అప్‌లోడ్ చేసి బిల్లు మళ్ళీ పంపండి.',
    ],
    attachmentsEn: [
      'Corrected GPF / CPS deduction schedule',
      'Reconciliation sheet between bill total and schedule total',
      'Account correction proof (if master data updated)',
    ],
    attachmentsTe: [
      'సరిచేసిన GPF / CPS కటింగ్స్ షెడ్యూల్',
      'బిల్లు టోటల్ – షెడ్యూల్ టోటల్ సరిపోల్చిన షీట్',
      'మాస్టర్ డేటా మార్చినట్లయితే దాని ఆధార పత్రం',
    ],
    replyTemplateEn: `Sub: Resubmission of Bill No. ________ (Token No. ________, Dt. ________) – GPF/CPS Schedule Reconciled.\nSir/Madam,\nAs pointed out, the GPF / CPS schedule discrepancy has been rectified and employee account details verified. The total deduction of Rs. ________ in the bill now matches the enclosed schedule exactly. Kindly admit and pass the bill for Rs. ________.\nDDO Code: ________ | Office: ________ | Date: ________`,
    relatedVideoId: '1242722591',
  },
  {
    id: 'nehs-double-cut',
    category: 'Salary / Form-47',
    code: 'EHS-06',
    remarkEn: 'Duplicate NEHS (Health Scheme) deduction in bill',
    remarkTe: 'బిల్లులో NEHS (హెల్త్ స్కీమ్) కట్ రెండుసార్లు పడింది',
    causeEn:
      'Health scheme contribution was deducted twice for an employee, usually because a manual line item was added alongside an active automatic deduction.',
    causeTe:
      'ఒకే ఉద్యోగికి NEHS హెల్త్ స్కీమ్ కట్ రెండుసార్లు పడింది. ఆటో కట్ ఉండగానే మళ్ళీ మాన్యువల్‌గా యాడ్ చేయడం వల్ల ఇలా జరుగుతుంది.',
    fixStepsEn: [
      'Open the employee deduction screen in the draft bill and look for duplicate NEHS rows.',
      'Remove the duplicate manual entry while retaining the single applicable slab deduction.',
      'Confirm that gross pay, total deductions, and net payable update properly.',
      'Regenerate Form-47 and the health scheme schedule, then resubmit.',
    ],
    fixStepsTe: [
      'డ్రాఫ్ట్ బిల్లులో ఆ ఉద్యోగి కటింగ్స్ లిస్ట్ తెరిచి NEHS రెండుసార్లు ఉందేమో చూడండి.',
      'ఎక్కువగా పడిన మాన్యువల్ ఎంట్రీని తీసేసి, సరైన ఒకే కట్ మాత్రమే ఉంచండి.',
      'గ్రాస్ జీతం, మొత్తం కటింగ్స్, నెట్ అమౌంట్ సరిగ్గా అప్‌డేట్ అయ్యాయో లేదో చెక్ చేయండి.',
      'Form-47 మరియు షెడ్యూల్ మళ్ళీ జనరేట్ చేసి బిల్లును తిరిగి సబ్మిట్ చేయండి.',
    ],
    attachmentsEn: [
      'Revised deduction schedule showing single NEHS recovery',
      'DDO clarification note confirming duplicate removal',
      'Previous month payslip copy (for slab reference, if needed)',
    ],
    attachmentsTe: [
      'ఒకే NEHS కట్ చూపిస్తున్న కొత్త షెడ్యూల్',
      'డూప్లికేట్ కట్ తీసేసినట్లు DDO క్లారిఫికేషన్ నోట్',
      'అవసరమైతే గత నెల పే స్లిప్ కాపీ (రేట్ చూపించడానికి)',
    ],
    replyTemplateEn: `Sub: Resubmission of Bill No. ________ (Token No. ________, Dt. ________) – Duplicate NEHS Deduction Removed.\nSir/Madam,\nThe duplicate NEHS deduction of Rs. ________ for the month of ________ has been removed, retaining only the single eligible contribution of Rs. ________. The revised bill and deduction schedule are enclosed for verification. Kindly pass the bill for Rs. ________.\nDDO Code: ________ | Office: ________ | Date: ________`,
    relatedVideoId: '597749701',
  },
  {
    id: 'missing-non-drawal-cert',
    category: 'Arrears / Fixation',
    code: 'NDC-07',
    remarkEn: 'Non-Drawal Certificate (NDC) not enclosed',
    remarkTe: 'నాన్-డ్రాయల్ సర్టిఫికెట్ (NDC) జత చేయలేదు',
    causeEn:
      'A supplementary salary or past-period arrear bill was filed without the DDO certificate confirming the claimed amount was not drawn previously.',
    causeTe:
      'గత నెలల జీతం లేదా ఏరియర్స్ బిల్లు పెట్టారు కానీ, ఆ డబ్బులు ఇంతకుముందు తీసుకోలేదని DDO ఇచ్చే NDC సర్టిఫికెట్ జత చేయలేదు.',
    fixStepsEn: [
      'Check the bill register and acquittance records for the claimed months to confirm non-payment.',
      'Prepare a dated Non-Drawal Certificate mentioning the exact period, component, and head of account.',
      'Obtain the DDO signature, plus countersignature from the previous DDO if transferred during that period.',
      'Upload the signed NDC with the bill and resubmit.',
    ],
    fixStepsTe: [
      'బిల్లులో అడిగిన నెలలకు ఇంతకుముందు డబ్బులు తీసుకోలేదని బిల్ రిజిస్టర్‌లో సరిచూసుకోండి.',
      'సరైన పీరియడ్, అమౌంట్ వివరాలు, HoA రాసి తేదీతో కూడిన NDC తయారు చేయండి.',
      'DDO సంతకం తీసుకోండి; ఆ పీరియడ్‌లో బదిలీ జరిగి ఉంటే పాత DDO కౌంటర్ సైన్ కూడా అవసరం.',
      'సంతకం చేసిన NDC ను బిల్లుతో అప్‌లోడ్ చేసి మళ్ళీ సబ్మిట్ చేయండి.',
    ],
    attachmentsEn: [
      'Signed Non-Drawal Certificate (NDC) for the claimed period',
      'Countersigned NDC from previous DDO (if transferred during the period)',
      'Period-wise claim breakup statement',
    ],
    attachmentsTe: [
      'ఆ పీరియడ్‌కు సంతకం చేసిన నాన్-డ్రాయల్ సర్టిఫికెట్ (NDC)',
      'బదిలీ జరిగి ఉంటే పాత DDO కౌంటర్ సైన్ చేసిన NDC',
      'నెలవారీ క్లెయిమ్ బ్రేకప్ స్టేట్‌మెంట్',
    ],
    replyTemplateEn: `Sub: Resubmission of Bill No. ________ (Token No. ________, Dt. ________) – Non-Drawal Certificate Enclosed.\nSir/Madam,\nWith reference to the objection raised, the signed Non-Drawal Certificate confirming that the claim for the period from ________ to ________ has not been drawn earlier (countersigned by ________, where applicable) is enclosed. Kindly admit and pass the bill for Rs. ________.\nDDO Code: ________ | Office: ________ | Date: ________`,
    relatedVideoId: '588264044',
  },
  {
    id: 'esign-checker-mismatch',
    category: 'Salary / Form-47',
    code: 'ESN-08',
    remarkEn: 'e-Sign / Checker authorization mismatch',
    remarkTe: 'e-Sign / చెకర్ అథారిటీ వివరాలు సరిపోవడం లేదు',
    causeEn:
      'The digital signature or e-Sign applied on the bill does not match the authorized Checker/DDO mapped to the office code, or the bill was edited after signing.',
    causeTe:
      'బిల్లుపై వేసిన e-Sign లేదా డిజిటల్ సంతకం, ఆ ఆఫీసు డీడీఓ కోడ్‌కు మ్యాప్ అయిన చెకర్‌తో కలవడం లేదు లేదా సంతకం వేసిన తర్వాత బిల్లులో మార్పులు చేశారు.',
    fixStepsEn: [
      'Confirm which officer is currently mapped as Checker/DDO in IFMIS (including any in-charge orders).',
      'Clear the invalid signature state after finalizing all bill edits.',
      'Re-apply a fresh valid e-Sign / DSC using the mapped Checker/DDO credentials.',
      'Confirm the signed PDF displays valid status, then resubmit.',
    ],
    fixStepsTe: [
      'ప్రస్తుతం ఆ ఆఫీసుకు చెకర్ / DDO గా ఎవరు మ్యాప్ అయ్యారో (ఇన్‌చార్జ్ ఆర్డర్‌తో సహా) IFMIS లో చెక్ చేయండి.',
      'బిల్లులో అన్ని మార్పులు పూర్తి అయ్యాక పాత చెల్లని సంతకం స్టేటస్‌ను తీసేయండి.',
      'మ్యాప్ అయిన చెకర్ / DDO లాగిన్‌తో కొత్తగా సరైన e-Sign / DSC వేయండి.',
      'సంతకం వాలిడ్‌గా చూపిస్తుందని నిర్ధారించుకుని బిల్లును తిరిగి సబ్మిట్ చేయండి.',
    ],
    attachmentsEn: [
      'Freshly e-Signed bill PDF with valid signature status',
      'In-charge / FAC authorization order copy (if signed by in-charge)',
      'DDO mapping confirmation note (if recently updated)',
    ],
    attachmentsTe: [
      'సరైన e-Sign ఉన్న కొత్త బిల్లు PDF',
      'ఇన్‌చార్జ్ / FAC సంతకం చేస్తే ఆ అథారిటీ ఆర్డర్ కాపీ',
      'కొత్తగా మ్యాపింగ్ మారితే దాని కన్ఫర్మేషన్ నోట్',
    ],
    replyTemplateEn: `Sub: Resubmission of Bill No. ________ (Token No. ________, Dt. ________) – Valid e-Sign Applied.\nSir/Madam,\nThe e-Sign / Checker authorization mismatch has been resolved. The bill has now been freshly signed by the authorized Checker / DDO mapped to DDO Code ________ (in-charge order No. ________, Dt. ________ enclosed, if applicable). Kindly accept and pass the bill for Rs. ________.\nDDO Code: ________ | Office: ________ | Date: ________`,
    relatedVideoId: '1153466966',
  },
  {
    id: 'el-balance-block-mismatch',
    category: 'Leave / Medical',
    code: 'ELB-09',
    remarkEn: 'Earned Leave (EL) balance or block period mismatch',
    remarkTe: 'EL బ్యాలెన్స్ లేదా బ్లాక్ పీరియడ్ వివరాలు కలవడం లేదు',
    causeEn:
      'Requested EL surrender or final encashment days exceed the balance recorded in the SR, or the chosen block year conflicts with prior surrender dates.',
    causeTe:
      'సరెండర్ లేదా ఫైనల్ EL బిల్లులో అడిగిన రోజులు SR లో ఉన్న లీవ్ బ్యాలెన్స్ కంటే ఎక్కువగా ఉన్నాయి, లేదా బ్లాక్ పీరియడ్/పాత సరెండర్ తేదీలు కలవడం లేదు.',
    fixStepsEn: [
      'Reconcile opening EL balance, periodic credits, debits, and previous surrender dates in the SR leave account.',
      'Check that encashed days are within permissible limits for the chosen block period or final retirement claim.',
      'Amend the sanction order and bill days if an error was found during reconciliation.',
      'Attach attested SR leave account pages and resubmit.',
    ],
    fixStepsTe: [
      'SR లీవ్ అకౌంట్‌లో ఓపెనింగ్ బ్యాలెన్స్, క్రెడిట్, డెబిట్ మరియు పాత సరెండర్ తేదీలను మళ్ళీ లెక్కించండి.',
      'అడిగిన రోజులు ఆ బ్లాక్ పీరియడ్ లేదా రిటైర్మెంట్ లిమిట్‌లోనే ఉన్నాయో లేదో చూడండి.',
      'ఏమైనా తేడా దొరికితే మంజూరు ఆర్డర్‌ను, బిల్లులో ఉన్న రోజులను సరిచేయండి.',
      'అటెస్టెడ్ SR లీవ్ అకౌంట్ పేజీలను జత చేసి బిల్లు మళ్ళీ పంపండి.',
    ],
    attachmentsEn: [
      'Attested SR leave account pages showing EL credit and prior surrenders',
      'EL surrender / final encashment sanction proceedings',
      'Block-period non-drawal certificate (or retirement order for final EL)',
    ],
    attachmentsTe: [
      'EL బ్యాలెన్స్, పాత సరెండర్లు చూపిస్తున్న అటెస్టెడ్ SR లీవ్ పేజీలు',
      'EL సరెండర్ / ఫైనల్ ఎన్‌క్యాష్‌మెంట్ మంజూరు ఆర్డర్',
      'ఆ బ్లాక్ పీరియడ్‌లో తీసుకోలేదనే సర్టిఫికెట్ (ఫైనల్ EL అయితే రిటైర్మెంట్ ఆర్డర్)',
    ],
    replyTemplateEn: `Sub: Resubmission of EL Bill No. ________ (Token No. ________, Dt. ________) – EL Balance & Block Verified.\nSir/Madam,\nThe Earned Leave account has been reconciled with the Service Register. Eligible encashment stands at ________ days against the available credit of ________ days for the block period ________ (prior surrender dated ________). Revised sanction order No. ________, Dt. ________ and attested SR leave pages are enclosed. Kindly pass the bill for Rs. ________.\nDDO Code: ________ | Office: ________ | Date: ________`,
    relatedVideoId: '588268032',
  },
  {
    id: 'cadre-strength-exceeded',
    category: 'Salary / Form-47',
    code: 'CAD-10',
    remarkEn: 'Claimed posts exceed sanctioned cadre strength',
    remarkTe: 'మంజూరైన కేడర్ స్ట్రెంత్ కంటే ఎక్కువ మందికి బిల్లు వేశారు',
    causeEn:
      'Active employees mapped under a designation/HoA exceed the sanctioned post count recorded in IFMIS after transfers, promotions, or newly created posts.',
    causeTe:
      'బదిలీలు, ప్రమోషన్లు లేదా కొత్త పోస్టుల వల్ల, ఒక పోస్ట్ / HoA కింద IFMIS లో ఉన్న మంజూరైన సీట్ల (కేడర్ స్ట్రెంత్) కంటే ఎక్కువ మందికి బిల్లు చూపారు.',
    fixStepsEn: [
      'Compare sanctioned posts versus currently working staff for each designation under the DDO code.',
      'Relieve or detach transferred, retired, or promoted staff still occupying old cadre slots.',
      'If extra posts are validly sanctioned, submit a cadre strength update request with the sanction order.',
      'Once updated strength matches active headcount in IFMIS, resubmit the bill.',
    ],
    fixStepsTe: [
      'మీ DDO కోడ్ కింద మంజూరైన పోస్టులు, ప్రస్తుతం పనిచేస్తున్న వారి సంఖ్యను పోల్చి చూడండి.',
      'బదిలీ అయిన, రిటైర్ అయిన లేదా ప్రమోషన్ పొందిన వారు పాత పోస్ట్‌లోనే కనిపిస్తుంటే రిలీవ్ చేయండి.',
      'అదనపు పోస్టులు నిజంగానే మంజూరైతే, ఆ ఆర్డర్ కాపీతో కేడర్ స్ట్రెంత్ అప్‌డేట్ రిక్వెస్ట్ పెట్టండి.',
      'IFMIS లో స్ట్రెంత్ సరిగా అప్‌డేట్ అయ్యాక బిల్లును తిరిగి సబ్మిట్ చేయండి.',
    ],
    attachmentsEn: [
      'Post sanction / Government Order showing approved cadre strength',
      'Sanctioned vs working staff statement',
      'Transfer / relieving order copies (for outgoing staff, if applicable)',
    ],
    attachmentsTe: [
      'మంజూరైన కేడర్ స్ట్రెంత్ చూపిస్తున్న పోస్ట్ సాంక్షన్ / GO కాపీ',
      'మంజూరైన పోస్టులు – పనిచేస్తున్న వారి లిస్ట్',
      'బదిలీ / రిలీవింగ్ ఆర్డర్ కాపీలు (వర్తిస్తే)',
    ],
    replyTemplateEn: `Sub: Resubmission of Bill No. ________ (Token No. ________, Dt. ________) – Cadre Strength Reconciled.\nSir/Madam,\nThe cadre strength objection has been addressed. Working strength for the post of ________ under HoA ________ is now ________ against the sanctioned strength of ________ (updated vide request/order No. ________, Dt. ________). Supporting statement and sanction copy are enclosed. Kindly pass the bill for Rs. ________.\nDDO Code: ________ | Office: ________ | Date: ________`,
    relatedVideoId: '588227428',
  },
  {
    id: 'medical-appendix-ii-incomplete',
    category: 'Leave / Medical',
    code: 'MED-11',
    remarkEn: 'Medical reimbursement Appendix-II incomplete',
    remarkTe: 'మెడికల్ రీయింబర్స్‌మెంట్ అపెండిక్స్-II పూర్తిగా లేదు',
    causeEn:
      'Required columns, authorized doctor/hospital signatures, seals, or scrutiny admissibility endorsements are missing from Appendix-II or supporting forms.',
    causeTe:
      'మెడికల్ బిల్లు అపెండిక్స్-II లో ముఖ్యమైన కాలమ్స్, డాక్టర్ / ఆసుపత్రి సంతకాలు, స్టాంపులు లేదా స్క్రూటినీ వివరాలు పూర్తిగా లేవు.',
    fixStepsEn: [
      'Verify every column in Appendix-II (patient relation, treatment dates, diagnosis, totals, and declarations) is complete.',
      'Obtain missing doctor/hospital signatures and official seals on Appendix-II and the essentiality certificate.',
      'Attach original itemized bills, cash receipts, discharge summary, and scrutiny admissibility sanction.',
      'Re-scan all pages legibly and resubmit.',
    ],
    fixStepsTe: [
      'అపెండిక్స్-II లో పేషెంట్ వివరాలు, ట్రీట్‌మెంట్ తేదీలు, డబ్బుల మొత్తం, డిక్లరేషన్ అన్నీ పూర్తిగా రాశారో లేదో చూడండి.',
      'డాక్టర్ మరియు ఆసుపత్రి సంతకాలు, ఆఫీసు స్టాంపులు మిస్ అయిన చోట పూర్తి చేయించుకోండి.',
      'ఒరిజినల్ బిల్లులు, రసీదులు, డిశ్చార్జ్ సమ్మరీ, స్క్రూటినీ/అనుమతి ఆర్డర్ జత చేయండి.',
      'అన్ని పేజీలను క్లియర్‌గా మళ్ళీ స్కాన్ చేసి సబ్మిట్ చేయండి.',
    ],
    attachmentsEn: [
      'Completed and signed Appendix-II form',
      'Essentiality certificate with authorized doctor/hospital seal',
      'Original itemized bills, receipts, and discharge summary',
      'Medical scrutiny / admissibility sanction proceedings',
    ],
    attachmentsTe: [
      'పూర్తి చేసి సంతకం చేసిన అపెండిక్స్-II ఫారమ్',
      'డాక్టర్ / ఆసుపత్రి స్టాంపు ఉన్న ఎస్సెన్షియాలిటీ సర్టిఫికెట్',
      'ఒరిజినల్ ఐటమైజ్డ్ బిల్లులు, రసీదులు, డిశ్చార్జ్ సమ్మరీ',
      'మెడికల్ స్క్రూటినీ / మంజూరు ఆర్డర్ కాపీ',
    ],
    replyTemplateEn: `Sub: Resubmission of Medical Bill No. ________ (Token No. ________, Dt. ________) – Completed Appendix-II Enclosed.\nSir/Madam,\nAs instructed, the completed Appendix-II duly signed and stamped by the authorized medical attendant / hospital, along with the essentiality certificate, original itemized bills, and admissibility sanction No. ________, Dt. ________, is enclosed. Kindly admit and pass the bill for Rs. ________.\nDDO Code: ________ | Office: ________ | Date: ________`,
  },
  {
    id: 'agency-bank-ifsc-mismatch',
    category: 'Contingent / Works',
    code: 'AGN-12',
    remarkEn: 'Agency bank account / IFSC details mismatch',
    remarkTe: 'ఏజెన్సీ బ్యాంక్ అకౌంట్ లేదా IFSC వివరాలు సరిపోవడం లేదు',
    causeEn:
      'Vendor or agency beneficiary name, bank account number, or IFSC code on the bill does not match the invoice or current bank master (often after bank mergers).',
    causeTe:
      'బిల్లులో ఉన్న వెండార్ / ఏజెన్సీ పేరు, బ్యాంక్ అకౌంట్ నంబర్ లేదా IFSC కోడ్ ఇన్వాయిస్ లేదా బ్యాంక్ ప్రూఫ్‌తో కలవడం లేదు (బ్యాంక్ విలీనాల వల్ల కూడా ఇలా అవుతుంది).',
    fixStepsEn: [
      'Check the exact beneficiary name, active account number, and latest IFSC against a cancelled cheque or bank mandate letter.',
      'Update the agency bank details in the IFMIS agency master (or register a fresh approved agency entry if locked).',
      'Confirm the updated bank/IFSC details reflect accurately in the bill payee row.',
      'Upload bank proof with the invoice and resubmit.',
    ],
    fixStepsTe: [
      'క్యాన్సిల్ చేసిన చెక్కు లేదా బ్యాంక్ లెటర్‌తో సరైన పేరు, అకౌంట్ నంబర్, కొత్త IFSC కోడ్‌ను చెక్ చేయండి.',
      'IFMIS ఏజెన్సీ మాస్టర్‌లో బ్యాంక్ వివరాలను అప్‌డేట్ చేయండి (లాక్ అయి ఉంటే కొత్తగా అప్రూవ్ చేయించుకోండి).',
      'అప్‌డేట్ అయిన వివరాలు బిల్లు పేయీ లైన్‌లో సరిగ్గా కనిపిస్తున్నాయో లేదో చూడండి.',
      'బ్యాంక్ ప్రూఫ్ మరియు ఇన్వాయిస్ జత చేసి బిల్లును మళ్ళీ పంపండి.',
    ],
    attachmentsEn: [
      'Cancelled cheque copy or bank mandate letter on letterhead',
      'Vendor invoice matching beneficiary name',
      'Updated agency master approval note (if modified)',
    ],
    attachmentsTe: [
      'క్యాన్సిల్ చెక్కు కాపీ లేదా బ్యాంక్ మ్యాండేట్ లెటర్',
      'బెనిఫిషరీ పేరు సరిపోయే వెండార్ ఇన్వాయిస్',
      'ఏజెన్సీ మాస్టర్ అప్‌డేట్ చేసిన అప్రూవల్ నోట్ (మార్చి ఉంటే)',
    ],
    replyTemplateEn: `Sub: Resubmission of Bill No. ________ (Token No. ________, Dt. ________) – Agency Bank/IFSC Verified.\nSir/Madam,\nThe agency bank details for ________ have been verified and updated in IFMIS as per the enclosed cancelled cheque / bank letter (IFSC updated to ________). The payee details now match the invoice exactly. Kindly pass the bill for Rs. ________.\nDDO Code: ________ | Office: ________ | Date: ________`,
    relatedVideoId: '588227974',
  },
  {
    id: 'contingent-esanction-missing',
    category: 'Contingent / Works',
    code: 'CSN-13',
    remarkEn: 'e-Sanction / administrative sanction missing on contingent bill',
    remarkTe: 'కంటింజెంట్ బిల్లుకు e-Sanction / మంజూరు ఆర్డర్ జత చేయలేదు',
    causeEn:
      'A contingent purchase or service bill was presented without linking or uploading the approved e-Sanction and administrative/financial sanction proceedings.',
    causeTe:
      'సామాగ్రి కొనుగోలు లేదా సేవల కంటింజెంట్ బిల్లు పెట్టారు కానీ, దానికి సంబంధించిన e-Sanction లేదా ఆఫీసు మంజూరు ఉత్తర్వును లింక్ / జత చేయలేదు.',
    fixStepsEn: [
      'Verify the bill value falls within delegated DDO powers; otherwise obtain higher authority approval.',
      'Create and approve the e-Sanction in IFMIS matching the exact bill amount, purpose, and HoA.',
      'Link the approved e-Sanction reference to the contingent bill and attach signed proceedings.',
      'Include invoice and stock-entry or completion certificate, then resubmit.',
    ],
    fixStepsTe: [
      'ఆ ఖర్చు DDO పవర్స్‌లో ఉందో లేదో చూడండి; లేదంటే ఉన్నతాధికారుల మంజూరు తీసుకోండి.',
      'బిల్లు మొత్తం, పని, HoA సరిగ్గా పెట్టి IFMIS లో e-Sanction క్రియేట్ చేసి అప్రూవ్ చేయండి.',
      'ఆ e-Sanction నంబర్‌ను బిల్లుకు లింక్ చేసి, సంతకం చేసిన ప్రొసీడింగ్స్ అటాచ్ చేయండి.',
      'ఇన్వాయిస్ మరియు స్టాక్ ఎంట్రీ / వర్క్ కంప్లీషన్ సర్టిఫికెట్ పెట్టి తిరిగి సబ్మిట్ చేయండి.',
    ],
    attachmentsEn: [
      'Approved e-Sanction and administrative/financial sanction order',
      'Signed vendor tax invoice / voucher',
      'Stock entry or work completion certificate signed by DDO',
    ],
    attachmentsTe: [
      'అప్రూవ్ అయిన e-Sanction / మంజూరు ఆర్డర్ కాపీ',
      'సంతకం చేసిన వెండార్ టాక్స్ ఇన్వాయిస్ / వోచర్',
      'DDO సంతకం చేసిన స్టాక్ ఎంట్రీ లేదా వర్క్ కంప్లీషన్ సర్టిఫికెట్',
    ],
    replyTemplateEn: `Sub: Resubmission of Contingent Bill No. ________ (Token No. ________, Dt. ________) – e-Sanction Enclosed.\nSir/Madam,\nThe required e-Sanction / administrative sanction vide Ref. No. ________, Dt. ________ for Rs. ________ under HoA ________ has been linked and enclosed along with the signed invoice and stock/completion certificate. Kindly admit and pass the bill for Rs. ________.\nDDO Code: ________ | Office: ________ | Date: ________`,
    relatedVideoId: '1235809559',
  },
  {
    id: 'time-barred-arrear-sanction',
    category: 'Arrears / Fixation',
    code: 'TBA-14',
    remarkEn: 'Time-barred arrear claim lacks competent sanction',
    remarkTe: 'పాత బకాయి (టైమ్-బార్డ్) ఏరియర్స్‌కు ప్రత్యేక మంజూరు ఆర్డర్ లేదు',
    causeEn:
      'An arrear claim older than the normal permissible timeline was submitted without a delay-condonation / relaxation sanction order from the competent authority.',
    causeTe:
      'సాధారణ గడువు దాటిన పాత ఏరియర్స్ బిల్లుకు, ఆలస్యాన్ని మన్నిస్తూ సంబంధిత ఉన్నతాధికారి ఇచ్చిన ప్రత్యేక మంజూరు ఆర్డర్ జత చేయలేదు.',
    fixStepsEn: [
      'Verify each claimed month against its original due date to identify the time-barred portion.',
      'Compile a delay explanation memo, SR-verified calculation sheet, and Non-Drawal Certificate.',
      'Obtain the delay-condonation / sanction order (and pre-audit endorsement, where required) from the competent authority.',
      'Attach the sanction order and supporting records, then resubmit the bill.',
    ],
    fixStepsTe: [
      'ఏయే నెలల బకాయిలు గడువు దాటాయో అసలు రావలసిన తేదీ నుండి లెక్కించి గుర్తించండి.',
      'ఆలస్యానికి కారణం తెలుపుతూ మెమో, SR ఆధారిత లెక్కల షీట్, మరియు NDC సిద్ధం చేయండి.',
      'సంబంధిత ఉన్నతాధికారి నుంచి ఆలస్యం మన్నింపు / ప్రత్యేక మంజూరు ఆర్డర్ (అవసరమైతే ప్రీ-ఆడిట్‌తో) తెచ్చుకోండి.',
      'ఆ మంజూరు ఆర్డర్ మరియు డాక్యుమెంట్స్ జత చేసి బిల్లును తిరిగి సబ్మిట్ చేయండి.',
    ],
    attachmentsEn: [
      'Competent authority delay-condonation / relaxation sanction order',
      'Month-wise due-and-drawn statement with SR attestation',
      'Non-Drawal Certificate and DDO delay justification memo',
    ],
    attachmentsTe: [
      'ఆలస్యాన్ని మన్నిస్తూ ఉన్నతాధికారి ఇచ్చిన ప్రత్యేక మంజూరు ఆర్డర్',
      'SR అటెస్టేషన్ ఉన్న నెలవారీ డ్యూ-అండ్-డ్రాన్ స్టేట్‌మెంట్',
      'నాన్-డ్రాయల్ సర్టిఫికెట్ (NDC), ఆలస్య కారణాల DDO మెమో',
    ],
    replyTemplateEn: `Sub: Resubmission of Time-Barred Arrear Bill No. ________ (Token No. ________, Dt. ________) – Competent Sanction Enclosed.\nSir/Madam,\nWith reference to the objection on time-barred arrears covering ________ to ________, the competent authority sanction / delay-condonation order No. ________, Dt. ________ is enclosed along with the verified calculation statement, SR extract, NDC, and delay memo. Kindly admit and pass the bill for Rs. ________.\nDDO Code: ________ | Office: ________ | Date: ________`,
    relatedVideoId: '588264490',
  },
];
