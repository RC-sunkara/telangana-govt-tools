export interface DdoMonthItem {
  month: number;
  monthEn: string;
  monthTe: string;
  tasksEn: string[];
  tasksTe: string[];
  noteEn: string;
  noteTe: string;
}

export const DDO_COMPLIANCE_CALENDAR: DdoMonthItem[] = [
  {
    month: 1,
    monthEn: 'January',
    monthTe: 'జనవరి',
    tasksEn: [
      'Collect employee tax-saving declarations for the financial year.',
      'Reconcile leave balances in the service registers with the leave accounts.',
      'Verify the IFMIS staff master data against current postings.',
    ],
    tasksTe: [
      'ఆర్థిక సంవత్సరానికి ఉద్యోగుల పన్ను మినహాయింపు డిక్లరేషన్లు సేకరించండి.',
      'సర్వీస్ రిజిస్టర్లలోని సెలవు నిల్వలను సెలవు ఖాతాలతో సరిపోల్చండి.',
      'ప్రస్తుత పోస్టింగ్‌లతో IFMIS సిబ్బంది మాస్టర్ డేటాను ధృవీకరించండి.',
    ],
    noteEn: 'Indicative checkpoint. Confirm the exact dates against the latest Finance and IFMIS circulars.',
    noteTe: 'ఇది సూచనాత్మక జాబితా. ఖచ్చితమైన తేదీలను తాజా ఆర్థిక, IFMIS సర్క్యులర్లతో ధృవీకరించండి.',
  },
  {
    month: 2,
    monthEn: 'February',
    monthTe: 'ఫిబ్రవరి',
    tasksEn: [
      'Review the tax-saving declarations and ask for missing proofs.',
      'Check pending increments and AAS dates falling due in the coming months.',
      'Prepare the list of employees due for retirement in the next year.',
    ],
    tasksTe: [
      'పన్ను మినహాయింపు డిక్లరేషన్లను సమీక్షించి, లేని ఆధారాలు కోరండి.',
      'రాబోయే నెలల్లో వచ్చే ఇంక్రిమెంట్లు, AAS తేదీలను తనిఖీ చేయండి.',
      'వచ్చే సంవత్సరం పదవీ విరమణ చేసే ఉద్యోగుల జాబితా సిద్ధం చేయండి.',
    ],
    noteEn: 'Indicative checkpoint. Retirement lists help start the T-24 pre-retirement audit early.',
    noteTe: 'ఇది సూచనాత్మక జాబితా. పదవీ విరమణ జాబితా ఉంటే T-24 ముందస్తు ఆడిట్ త్వరగా ప్రారంభించవచ్చు.',
  },
  {
    month: 3,
    monthEn: 'March',
    monthTe: 'మార్చి',
    tasksEn: [
      'Finalise the tax computation and deduct TDS as per the declarations.',
      'Close the year-end bills and check for objections pending at the treasury.',
      'Review budget utilisation under each head of account before the year closes.',
    ],
    tasksTe: [
      'పన్ను లెక్కింపును ఖరారు చేసి, డిక్లరేషన్ల ప్రకారం TDS కట్ చేయండి.',
      'సంవత్సరాంత బిల్లులు పూర్తి చేసి, ట్రెజరీలో పెండింగ్ అభ్యంతరాలను తనిఖీ చేయండి.',
      'సంవత్సరం ముగియడానికి ముందు ప్రతి ఖాతా శీర్షికలో బడ్జెట్ వినియోగాన్ని సమీక్షించండి.',
    ],
    noteEn: 'Indicative checkpoint for the year-end. Confirm the closing dates in the annual circular.',
    noteTe: 'ఇది సంవత్సరాంత సూచనాత్మక జాబితా. ముగింపు తేదీలను వార్షిక సర్క్యులర్‌లో ధృవీకరించండి.',
  },
  {
    month: 4,
    monthEn: 'April',
    monthTe: 'ఏప్రిల్',
    tasksEn: [
      'Start the new financial year: confirm the new head-wise budget and DWA.',
      'Update the pay fixation and increments due in the year as per the current G.O.',
      'Collect Form 16 equivalents and tax certificates from employees.',
    ],
    tasksTe: [
      'కొత్త ఆర్థిక సంవత్సరం ప్రారంభించి, కొత్త శీర్షికల వారీ బడ్జెట్, DWA ధృవీకరించండి.',
      'ప్రస్తుత G.O. ప్రకారం ఈ సంవత్సరం వచ్చే వేతన నిర్ణయాలు, ఇంక్రిమెంట్లు అప్‌డేట్ చేయండి.',
      'ఉద్యోగుల నుంచి ఫారం-16 తరహా పన్ను ధృవీకరణ పత్రాలు సేకరించండి.',
    ],
    noteEn: 'Indicative checkpoint for the new financial year. Verify the budget release order in the Finance circular.',
    noteTe: 'ఇది కొత్త ఆర్థిక సంవత్సర సూచనాత్మక జాబితా. బడ్జెట్ విడుదల ఉత్తర్వును ఆర్థిక శాఖ సర్క్యులర్‌లో ధృవీకరించండి.',
  },
  {
    month: 5,
    monthEn: 'May',
    monthTe: 'మే',
    tasksEn: [
      'Check that all employees’ service register entries are updated for the new year.',
      'Verify GPF, GIS and TSGLI subscriptions are being recovered correctly.',
      'Review employees who may be due for DA or DR revision arrears.',
    ],
    tasksTe: [
      'కొత్త సంవత్సరానికి ఉద్యోగుల సర్వీస్ రిజిస్టర్ నమోదులు అప్‌డేట్ అయ్యాయో చూడండి.',
      'GPF, GIS, TSGLI చందాలు సరిగా కట్ అవుతున్నాయో ధృవీకరించండి.',
      'DA లేదా DR సవరణ బకాయిలు రావాల్సిన ఉద్యోగులను సమీక్షించండి.',
    ],
    noteEn: 'Indicative checkpoint. Recovery and arrears checks reduce disputes in later bills.',
    noteTe: 'ఇది సూచనాత్మక జాబితా. కట్టింగ్, బకాయిల తనిఖీ తర్వాతి బిల్లుల్లో వివాదాలను తగ్గిస్తుంది.',
  },
  {
    month: 6,
    monthEn: 'June',
    monthTe: 'జూన్',
    tasksEn: [
      'Review leave balances of staff who are near the EL cap of 300 days.',
      'Check the pending FR 22-B options and the default fixation cases.',
      'Confirm the list of employees due for superannuation in the next six months.',
    ],
    tasksTe: [
      'EL గరిష్ఠ పరిమితి 300 రోజులకు దగ్గరగా ఉన్న సిబ్బంది సెలవు నిల్వలను సమీక్షించండి.',
      'పెండింగ్ FR 22-B ఆప్షన్లు, డిఫాల్ట్ నిర్ణయ కేసులను తనిఖీ చేయండి.',
      'వచ్చే ఆరు నెలల్లో పదవీ విరమణ చేసే ఉద్యోగుల జాబితాను ధృవీకరించండి.',
    ],
    noteEn: 'Indicative mid-year checkpoint. Confirm the leave and retirement timelines against current rules.',
    noteTe: 'ఇది మధ్య సంవత్సర సూచనాత్మక జాబితా. సెలవు, పదవీ విరమణ కాలపరిమితులను ప్రస్తుత నిబంధనలతో ధృవీకరించండి.',
  },
  {
    month: 7,
    monthEn: 'July',
    monthTe: 'జూలై',
    tasksEn: [
      'Check the monthly pay bill for PT, CPS and NEHS deductions.',
      'Review the Non-Drawal certificates needed for periods without pay.',
      'Verify the IFMIS bill status and clear any open objections.',
    ],
    tasksTe: [
      'నెలవారీ పే బిల్లులో PT, CPS, NEHS కట్టింగులు సరిగా ఉన్నాయో తనిఖీ చేయండి.',
      'వేతనం లేని కాలాలకు అవసరమైన నాన్-డ్రాయల్ సర్టిఫికెట్లను సమీక్షించండి.',
      'IFMIS బిల్లు స్థితిని ధృవీకరించి, తెరిచి ఉన్న అభ్యంతరాలను పరిష్కరించండి.',
    ],
    noteEn: 'Indicative checkpoint. Confirm the monthly deduction rates in the current G.O.',
    noteTe: 'ఇది సూచనాత్మక జాబితా. నెలవారీ కట్టింగ్ రేట్లను ప్రస్తుత G.O. లో ధృవీకరించండి.',
  },
  {
    month: 8,
    monthEn: 'August',
    monthTe: 'ఆగస్టు',
    tasksEn: [
      'Review the sanctioned and utilised budget under each head of account.',
      'Check that the DDO e-signature and login credentials are current with the treasury.',
      'Verify the Form 10E cases for employees who received salary arrears.',
    ],
    tasksTe: [
      'ప్రతి ఖాతా శీర్షికలో మంజూరైన, వినియోగించిన బడ్జెట్‌ను సమీక్షించండి.',
      'DDO ఇ-సంతకం, ట్రెజరీతో ఉన్న లాగిన్ వివరాలు తాజాగా ఉన్నాయో చూడండి.',
      'వేతన బకాయిలు అందుకున్న ఉద్యోగుల ఫారం 10E కేసులు ధృవీకరించండి.',
    ],
    noteEn: 'Indicative checkpoint. Keep your digital credentials and signing setup current.',
    noteTe: 'ఇది సూచనాత్మక జాబితా. మీ డిజిటల్ వివరాలు, సంతకం సెటప్ తాజాగా ఉంచండి.',
  },
  {
    month: 9,
    monthEn: 'September',
    monthTe: 'సెప్టెంబర్',
    tasksEn: [
      'Check the status of the pending LPCs for employees who transferred.',
      'Review the service registers of employees on EOL or extended leave.',
      'Update the WAMIS or staff records with the latest postings.',
    ],
    tasksTe: [
      'బదిలీ అయిన ఉద్యోగుల పెండింగ్ LPCల స్థితిని తనిఖీ చేయండి.',
      'EOL లేదా పొడిగించిన సెలవులో ఉన్న ఉద్యోగుల సర్వీస్ రిజిస్టర్లను సమీక్షించండి.',
      'తాజా పోస్టింగ్‌లతో WAMIS లేదా సిబ్బంది రికార్డులను అప్‌డేట్ చేయండి.',
    ],
    noteEn: 'Indicative checkpoint. Staff records should match the service registers at all times.',
    noteTe: 'ఇది సూచనాత్మక జాబితా. సిబ్బంది రికార్డులు ఎప్పుడూ సర్వీస్ రిజిస్టర్లతో సరిపోవాలి.',
  },
  {
    month: 10,
    monthEn: 'October',
    monthTe: 'అక్టోబర్',
    tasksEn: [
      'Remind employees to file their Form 10E before the ITR deadline if arrears were paid.',
      'Verify the optional holiday and leave records for the festival season.',
      'Check the pending gratuity and pension cases for the retiring staff.',
    ],
    tasksTe: [
      'బకాయిలు అందినట్లయితే ITR గడువుకు ముందు ఫారం 10E ఇవ్వమని ఉద్యోగులకు గుర్తు చేయండి.',
      'పండుగ సీజన్ కోసం ఐచ్ఛిక సెలవు, సెలవు నమోదులను ధృవీకరించండి.',
      'పదవీ విరమణ చేసే సిబ్బంది పెండింగ్ గ్రాట్యుటీ, పెన్షన్ కేసులను తనిఖీ చేయండి.',
    ],
    noteEn: 'Indicative checkpoint. ITR deadlines are set by the tax authority each year; verify before reminding staff.',
    noteTe: 'ఇది సూచనాత్మక జాబితా. ITR గడువులు ఏటా పన్ను శాఖ నిర్ణయిస్తుంది; ఉద్యోగులకు గుర్తు చేసే ముందు ధృవీకరించండి.',
  },
  {
    month: 11,
    monthEn: 'November',
    monthTe: 'నవంబర్',
    tasksEn: [
      'Confirm the no-dues certificates for employees who retire in the next quarter.',
      'Review the PPO proposals and pension papers for the upcoming retirements.',
      'Check the DA or DR revision orders for any pending arrears to be paid.',
    ],
    tasksTe: [
      'వచ్చే త్రైమాసికంలో పదవీ విరమణ చేసే ఉద్యోగుల బకాయిలు లేవన్న ధృవీకరణ పత్రాలను ధృవీకరించండి.',
      'రాబోయే పదవీ విరమణల కోసం PPO ప్రతిపాదనలు, పెన్షన్ పత్రాలను సమీక్షించండి.',
      'చెల్లించాల్సిన DA లేదా DR సవరణ ఉత్తర్వుల బకాయిలను తనిఖీ చేయండి.',
    ],
    noteEn: 'Indicative checkpoint. Early papers avoid last-minute holds on retirement benefits.',
    noteTe: 'ఇది సూచనాత్మక జాబితా. ముందస్తు పత్రాలు పదవీ విరమణ ప్రయోజనాల చివరి నిమిషపు ఆలస్యాన్ని తప్పిస్తాయి.',
  },
  {
    month: 12,
    monthEn: 'December',
    monthTe: 'డిసెంబర్',
    tasksEn: [
      'Reconcile the year’s pay bills, recoveries and treasury payments.',
      'Confirm the leave encashment and balances for employees with EL near the 300-day cap.',
      'Prepare the year-end review of pending objections, arrears and unspent budget.',
    ],
    tasksTe: [
      'సంవత్సర పే బిల్లులు, కట్టింగులు, ట్రెజరీ చెల్లింపులను సరిపోల్చండి.',
      '300 రోజుల పరిమితికి దగ్గరగా ఉన్న EL ఉద్యోగుల సెలవు నగదు మార్పు, నిల్వలను ధృవీకరించండి.',
      'పెండింగ్ అభ్యంతరాలు, బకాయిలు, ఖర్చు కాని బడ్జెట్‌పై సంవత్సరాంత సమీక్ష సిద్ధం చేయండి.',
    ],
    noteEn: 'Indicative checkpoint for the year-end. Confirm all closing actions with the latest Finance circular.',
    noteTe: 'ఇది సంవత్సరాంత సూచనాత్మక జాబితా. అన్ని ముగింపు చర్యలను తాజా ఆర్థిక సర్క్యులర్‌తో ధృవీకరించండి.',
  },
];
