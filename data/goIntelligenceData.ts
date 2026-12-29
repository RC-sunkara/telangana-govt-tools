export type GoStatus = 'Active' | 'Amended' | 'Superseded';
export type GoCategory = 'Pay & DA' | 'HRA & CCA' | 'Pension & Age' | 'NEHS / Health' | 'Leave & Service' | 'Rules & Fixation';
export type GoAudience = 'All' | 'Employees' | 'Teachers' | 'Clerks / DDO' | 'Pensioners';

export interface GoIntelligenceEntry {
  id: string;
  goNumber: string;
  date: string;
  dept: string;
  category: GoCategory;
  status: GoStatus;
  supersededBy?: string;
  audiences: GoAudience[];
  titleEn: string;
  titleTe: string;
  summaryEn: string;
  summaryTe: string;
  employeeActionEn: string;
  employeeActionTe: string;
  officialPortalUrl: string;
  officialPortalLabel: string;
  lastVerified: string;
}

/**
 * Original plain-language bilingual summaries of publicly issued Telangana G.O.s.
 * - Zero copyrighted PDFs mirrored; every entry links strictly to an official *.gov.in portal.
 * - Independent informational guide only — verify current amendments on goir.telangana.gov.in.
 */
export const GO_INTELLIGENCE_ENTRIES: GoIntelligenceEntry[] = [
  {
    id: 'go-130-2026-da',
    goNumber: 'G.O.Ms.No.130',
    date: '06-10-2026',
    dept: 'Finance (HRM.IV)',
    category: 'Pay & DA',
    status: 'Active',
    audiences: ['All', 'Employees', 'Teachers', 'Clerks / DDO'],
    titleEn: 'Dearness Allowance Revised to 40.04% (RPS 2020)',
    titleTe: 'DA 40.04% కు పెంపు (RPS 2020)',
    summaryEn:
      'Raised DA under RPS 2020 by 2.73 percentage points (from 37.31% to 40.04%) with effect from 01-07-2024, reflected in regular salary from October 2026.',
    summaryTe:
      'RPS 2020 కింద DA ను 37.31% నుండి 40.04% కు (2.73% పెరుగుదల) 01-07-2024 నుండి వర్తించేలా పెంచారు. అక్టోబర్ 2026 జీతం నుండి అమలులోకి వచ్చింది.',
    employeeActionEn: 'Check your Form-47 monthly payslip DA line equals 40.04% of Basic Pay and verify arrear installment schedule.',
    employeeActionTe: 'మీ Form-47 పే-స్లిప్‌లో DA బేసిక్ పే లో 40.04% ఉందో లేదో, బకాయిల విడతలు సరిగ్గా ఉన్నాయో చూడండి.',
    officialPortalUrl: 'https://goir.telangana.gov.in/',
    officialPortalLabel: 'GOIR Portal (goir.telangana.gov.in)',
    lastVerified: '2026-12-29',
  },
  {
    id: 'go-128-2026-da',
    goNumber: 'G.O.Ms.No.128',
    date: '06-10-2026',
    dept: 'Finance (HRM.IV)',
    category: 'Pay & DA',
    status: 'Amended',
    supersededBy: 'G.O.Ms.No.130 (06-10-2026) — cumulative rate 40.04%',
    audiences: ['All', 'Employees', 'Teachers', 'Clerks / DDO'],
    titleEn: 'Dearness Allowance Revised to 37.31% (w.e.f. 01-01-2024)',
    titleTe: 'DA 37.31% కు పెంపు (01-01-2024 నుండి)',
    summaryEn:
      'Raised DA under RPS 2020 by 3.64 percentage points (from 33.67% to 37.31%) effective 01-01-2024; superseded for ongoing monthly pay by the simultaneous 40.04% order.',
    summaryTe:
      '01-01-2024 నుండి DA ను 33.67% నుండి 37.31% కు పెంచిన ఉత్తర్వు. ప్రస్తుత నెలవారీ జీతానికి దీనితో కలిపి 40.04% (G.O.130) వర్తిస్తుంది.',
    employeeActionEn: 'Use 37.31% only when auditing arrears covering 01-01-2024 to 30-06-2024.',
    employeeActionTe: '01-01-2024 నుండి 30-06-2024 మధ్య బకాయిలను లెక్కించడానికే 37.31% ఉపయోగించండి.',
    officialPortalUrl: 'https://goir.telangana.gov.in/',
    officialPortalLabel: 'GOIR Portal (goir.telangana.gov.in)',
    lastVerified: '2026-12-29',
  },
  {
    id: 'go-50-2026-nehs',
    goNumber: 'G.O.Ms.No.50',
    date: '16-07-2026',
    dept: 'HM&FW',
    category: 'NEHS / Health',
    status: 'Active',
    audiences: ['All', 'Employees', 'Teachers', 'Pensioners', 'Clerks / DDO'],
    titleEn: 'NEHS Operational & Cashless Implementation Framework',
    titleTe: 'NEHS క్యాష్‌లెస్ సేవల అమలు మార్గదర్శకాలు',
    summaryEn:
      'Issued administrative and operational guidelines for delivering cashless hospital care under NEHS through the Employee Health Care Trust (EHCT).',
    summaryTe:
      'EHCT ద్వారా NEHS క్యాష్‌లెస్ వైద్య సేవల అమలుకు పరిపాలనా & ఆపరేషనల్ నిబంధనలను జారీ చేసింది.',
    employeeActionEn: 'Check active empanelment on nehs.telangana.gov.in and keep your digital health card ready before planned admission.',
    employeeActionTe: 'అడ్మిషన్ ముందు nehs.telangana.gov.in లో ఆసుపత్రి ఎంప్యానెల్‌మెంట్ నిర్ధారించుకుని డిజిటల్ కార్డ్ సిద్ధంగా ఉంచుకోండి.',
    officialPortalUrl: 'https://nehs.telangana.gov.in/',
    officialPortalLabel: 'Official NEHS Portal (nehs.telangana.gov.in)',
    lastVerified: '2026-12-29',
  },
  {
    id: 'go-79-2026-nehs',
    goNumber: 'G.O.Ms.No.79',
    date: '29-06-2026',
    dept: 'Finance (TFR)',
    category: 'NEHS / Health',
    status: 'Active',
    audiences: ['All', 'Employees', 'Teachers', 'Pensioners', 'Clerks / DDO'],
    titleEn: 'NEHS 1.5% Monthly Contribution & Single-Cut Rule',
    titleTe: 'NEHS 1.5% నెలవారీ వాటా & సింగిల్-కట్ నిబంధన',
    summaryEn:
      'Mandated 1.5% monthly deduction from Basic Pay / Basic Pension (starting May 2026 salary paid June 2026) with matching Govt grant and single-deduction protection for spouse / dual-pension households.',
    summaryTe:
      'మే 2026 జీతం నుండి బేసిక్ పే / పెన్షన్‌లో 1.5% తగ్గింపు + ప్రభుత్వ సమవాటా. దంపతులు లేదా రెండు పెన్షన్లు ఉన్నా ఒకేసారి కట్ చేయాలని నిబంధన.',
    employeeActionEn: 'Check your slip for double deductions if both spouses serve/draw pension; submit refund letter via DDO/STO.',
    employeeActionTe: 'ఇద్దరి జీతం/పెన్షన్ నుండి రెండుసార్లు కట్ అవుతుంటే DDO/STO ద్వారా రిఫండ్ లేఖ సమర్పించండి.',
    officialPortalUrl: 'https://nehs.telangana.gov.in/',
    officialPortalLabel: 'Official NEHS Portal (nehs.telangana.gov.in)',
    lastVerified: '2026-12-29',
  },
  {
    id: 'go-40-2026-ehct',
    goNumber: 'G.O.Ms.No.40',
    date: '17-06-2026',
    dept: 'HM&FW',
    category: 'NEHS / Health',
    status: 'Active',
    audiences: ['All', 'Employees', 'Pensioners'],
    titleEn: 'Reconstituted Board of Trustees for EHCT',
    titleTe: 'EHCT బోర్డ్ ఆఫ్ ట్రస్టీస్ పునర్వ్యవస్థీకరణ',
    summaryEn:
      'Reconstituted the governing Board of Trustees of the Employee Health Care Trust with state officials and employee/pensioner representatives.',
    summaryTe:
      'ఉద్యోగ, పెన్షనర్ ప్రతినిధులతో కూడిన EHCT బోర్డ్ ఆఫ్ ట్రస్టీస్‌ను పునర్వ్యవస్థీకరించారు.',
    employeeActionEn: 'Use official portal grievance tools for policy or hospital desk escalations.',
    employeeActionTe: 'ఆసుపత్రి డెస్క్ లేదా కార్డ్ సమస్యలపై అధికారిక పోర్టల్ గ్రీవెన్స్ ఉపయోగించండి.',
    officialPortalUrl: 'https://nehs.telangana.gov.in/',
    officialPortalLabel: 'Official NEHS Portal (nehs.telangana.gov.in)',
    lastVerified: '2026-12-29',
  },
  {
    id: 'go-51-2021-rps',
    goNumber: 'G.O.Ms.No.51',
    date: '11-06-2021',
    dept: 'Finance (HRM.IV)',
    category: 'Pay & DA',
    status: 'Active',
    audiences: ['All', 'Employees', 'Teachers', 'Clerks / DDO'],
    titleEn: 'Telangana Revised Pay Scales (RPS) 2020 — 30% Fitment',
    titleTe: 'తెలంగాణ RPS 2020 పే స్కేల్స్ — 30% ఫిట్‌మెంట్',
    summaryEn:
      'Implemented the 1st PRC pay scales (₹19,000 to ₹1,62,070 across 81 stages) with 30% fitment — notional from 01-07-2018 and monetary benefit from 01-04-2020.',
    summaryTe:
      '1వ PRC సిఫార్సులతో 30% ఫిట్‌మెంట్, 81 స్టేజీల మాస్టర్ స్కేల్ (₹19,000–₹1,62,070) అమలు చేసిన ప్రధాన G.O.',
    employeeActionEn: 'Cross-check your current Basic Pay stage against your Service Register RPS 2020 fixation entry.',
    employeeActionTe: 'మీ ప్రస్తుత బేసిక్ పే స్టేజ్‌ను SR లోని RPS 2020 ఫిక్సేషన్ నమోదుతో సరిచూసుకోండి.',
    officialPortalUrl: 'https://finance.telangana.gov.in/',
    officialPortalLabel: 'Finance Dept (finance.telangana.gov.in)',
    lastVerified: '2026-12-29',
  },
  {
    id: 'go-52-2021-da-formula',
    goNumber: 'G.O.Ms.No.52',
    date: '11-06-2021',
    dept: 'Finance (HRM.IV)',
    category: 'Pay & DA',
    status: 'Active',
    audiences: ['All', 'Employees', 'Pensioners', 'Clerks / DDO'],
    titleEn: 'DA Regulation Ratio (0.910% per 1% Central DA)',
    titleTe: 'DA నియంత్రణ సూత్రం (కేంద్ర DA 1% కు 0.910%)',
    summaryEn:
      'Adopted the PRC formula regulating Telangana DA/DR at 0.910% for every 1% Dearness Allowance sanctioned to Central Government employees.',
    summaryTe:
      'కేంద్ర ప్రభుత్వ DA ప్రతి 1% పెరిగినప్పుడు తెలంగాణ ఉద్యోగులకు 0.910% DA/DR లెక్కించే సూత్రం.',
    employeeActionEn: 'Use this multiplier only to estimate pending DA — wait for Finance G.O. before raising bills.',
    employeeActionTe: 'పెండింగ్ DA అంచనాకే ఈ సూత్రాన్ని వాడండి; బిల్లులకు అధికారిక Finance G.O. రావాలి.',
    officialPortalUrl: 'https://finance.telangana.gov.in/',
    officialPortalLabel: 'Finance Dept (finance.telangana.gov.in)',
    lastVerified: '2026-12-29',
  },
  {
    id: 'go-53-2021-hra',
    goNumber: 'G.O.Ms.No.53',
    date: '11-06-2021',
    dept: 'Finance (HRM.IV)',
    category: 'HRA & CCA',
    status: 'Active',
    audiences: ['All', 'Employees', 'Teachers', 'Clerks / DDO'],
    titleEn: 'House Rent Allowance (HRA) Slabs: 24% / 17% / 13% / 11%',
    titleTe: 'HRA స్లాబ్‌లు: 24% / 17% / 13% / 11%',
    summaryEn:
      'Fixed RPS 2020 HRA rates by town/city classification (GHMC 24%, major corporations 17%, district HQs/towns 13%, other areas 11%) with no upper ceiling.',
    summaryTe:
      'నగరం/పట్టణం జనాభా వర్గీకరణ ప్రకారం 24%, 17%, 13%, 11% HRA స్లాబ్‌లు (గరిష్ట పరిమితి లేకుండా) నిర్ణయించారు.',
    employeeActionEn: 'After any transfer, confirm your new posting station HRA slab updates in IFMIS before the first salary bill.',
    employeeActionTe: 'బదిలీ తర్వాత కొత్త స్టేషన్ HRA స్లాబ్ IFMIS లో అప్‌డేట్ అయిందో మొదటి జీతానికి ముందే చూడండి.',
    officialPortalUrl: 'https://treasury.telangana.gov.in/',
    officialPortalLabel: 'Treasury Portal (treasury.telangana.gov.in)',
    lastVerified: '2026-12-29',
  },
  {
    id: 'go-54-2021-cca',
    goNumber: 'G.O.Ms.No.54',
    date: '11-06-2021',
    dept: 'Finance (HRM.IV)',
    category: 'HRA & CCA',
    status: 'Active',
    audiences: ['Employees', 'Teachers', 'Clerks / DDO'],
    titleEn: 'City Compensatory Allowance (CCA) Rates — RPS 2020',
    titleTe: 'సిటీ కాంపెన్సేటరీ అలవెన్స్ (CCA) రేట్లు',
    summaryEn:
      'Revised monthly CCA pay-band slabs for GHMC and eligible municipal corporations (graded ₹300 to ₹1,250/month depending on pay range and city tier).',
    summaryTe:
      'GHMC మరియు అర్హత గల మునిసిపల్ కార్పొరేషన్లలో పే రేంజ్ ఆధారంగా ₹300–₹1,250/నెల CCA రేట్లను సవరించారు.',
    employeeActionEn: 'Verify city eligibility and pay-slab bracket on your payslip when posted in municipal corporation limits.',
    employeeActionTe: 'కార్పొరేషన్ పరిధిలో పనిచేస్తున్నవారు తమ బేసిక్ పే శ్రేణి ప్రకారం CCA సరైనదో తనిఖీ చేయండి.',
    officialPortalUrl: 'https://finance.telangana.gov.in/',
    officialPortalLabel: 'Finance Dept (finance.telangana.gov.in)',
    lastVerified: '2026-12-29',
  },
  {
    id: 'go-55-2021-pension',
    goNumber: 'G.O.Ms.No.55',
    date: '11-06-2021',
    dept: 'Finance (HRM.V)',
    category: 'Pension & Age',
    status: 'Active',
    audiences: ['Pensioners', 'Clerks / DDO'],
    titleEn: 'Pension Consolidation & ₹9,500 Minimum Pension',
    titleTe: 'పెన్షన్ ఏకీకరణ & కనీస పెన్షన్ ₹9,500',
    summaryEn:
      'Consolidated pre-2020 pensions/family pensions with 7.5% fitment plus applicable DR from 01-07-2018 and raised minimum Pension / Family Pension to ₹9,500/month.',
    summaryTe:
      'పాత పెన్షన్లను 7.5% ఫిట్‌మెంట్ + DR తో ఏకీకరించి, కనీస పెన్షన్ / ఫ్యామిలీ పెన్షన్‌ను ₹9,500 కు పెంచారు.',
    employeeActionEn: 'Check your PPO / pension slip shows at least ₹9,500 basic pension before DR.',
    employeeActionTe: 'మీ PPO / పెన్షన్ స్లిప్‌లో కనీస బేసిక్ పెన్షన్ ₹9,500 ఉందో సరిచూసుకోండి.',
    officialPortalUrl: 'https://treasury.telangana.gov.in/',
    officialPortalLabel: 'Treasury Portal (treasury.telangana.gov.in)',
    lastVerified: '2026-12-29',
  },
  {
    id: 'go-56-2021-dcrg',
    goNumber: 'G.O.Ms.No.56',
    date: '11-06-2021',
    dept: 'Finance (HRM.V)',
    category: 'Pension & Age',
    status: 'Active',
    audiences: ['Employees', 'Teachers', 'Pensioners', 'Clerks / DDO'],
    titleEn: 'Retirement Gratuity (DCRG) Ceiling Raised to ₹16 Lakh',
    titleTe: 'రిటైర్మెంట్ గ్రాట్యుటీ (DCRG) పరిమితి ₹16 లక్షలు',
    summaryEn:
      'Increased maximum Death-cum-Retirement Gratuity (DCRG) from ₹12,00,000 to ₹16,00,000 with effect from 01-04-2020.',
    summaryTe:
      '01-04-2020 నుండి DCRG గరిష్ట పరిమితిని ₹12 లక్షల నుండి ₹16 లక్షలకు పెంచారు.',
    employeeActionEn: 'Confirm nominees are updated in your Service Register before retirement proposals move to AG/Treasury.',
    employeeActionTe: 'రిటైర్మెంట్ ప్రతిపాదనల ముందు SR లో నామినీ వివరాలు సరిగ్గా ఉన్నాయో నిర్ధారించుకోండి.',
    officialPortalUrl: 'https://finance.telangana.gov.in/',
    officialPortalLabel: 'Finance Dept (finance.telangana.gov.in)',
    lastVerified: '2026-12-29',
  },
  {
    id: 'go-45-2021-age61',
    goNumber: 'G.O.Ms.No.45',
    date: '30-03-2021',
    dept: 'Finance (HRM.III)',
    category: 'Pension & Age',
    status: 'Active',
    audiences: ['All', 'Employees', 'Teachers', 'Pensioners', 'Clerks / DDO'],
    titleEn: 'Superannuation Age Enhanced from 58 to 61 Years',
    titleTe: 'రిటైర్మెంట్ వయస్సు 58 నుండి 61 ఏళ్లకు పెంపు',
    summaryEn:
      'Notified commencement of the Telangana Public Employment (Regulation of Age of Superannuation) Amendment Act, 2021, raising retirement age to 61 effective 30-03-2021.',
    summaryTe:
      'రాష్ట్ర ప్రభుత్వ ఉద్యోగులు, ఉపాధ్యాయుల రిటైర్మెంట్ వయస్సును 30-03-2021 నుండి 61 ఏళ్లుగా నిర్ణయించారు.',
    employeeActionEn: 'Start SR audit and pension-proposal checklist 12–24 months before your age-61 retirement date.',
    employeeActionTe: '61 ఏళ్ల రిటైర్మెంట్‌కు 12–24 నెలల ముందే SR ఆడిట్ & పెన్షన్ చెక్‌లిస్ట్ ప్రారంభించండి.',
    officialPortalUrl: 'https://goir.telangana.gov.in/',
    officialPortalLabel: 'GOIR Portal (goir.telangana.gov.in)',
    lastVerified: '2026-12-29',
  },
  {
    id: 'go-153-2010-el180',
    goNumber: 'G.O.Ms.No.153',
    date: '04-05-2010',
    dept: 'Finance (FR.I)',
    category: 'Leave & Service',
    status: 'Active',
    audiences: ['Employees', 'Teachers', 'Clerks / DDO'],
    titleEn: 'Earned Leave Single-Spell Availing Raised to 180 Days',
    titleTe: 'ఒకేసారి వాడుకునే EL పరిమితి 180 రోజులకు పెంపు',
    summaryEn:
      'Enhanced maximum Earned Leave availed at a single stretch from 120 to 180 days (distinct from the 300-day accumulation/encashment cap at retirement).',
    summaryTe:
      'ఒకేసారి వాడుకునే ఆర్జిత సెలవు (EL) పరిమితిని 120 నుండి 180 రోజులకు పెంచారు (రిటైర్మెంట్ 300 రోజుల నిల్వ పరిమితి వేరు).',
    employeeActionEn: 'Track EL balance below 286 days before Jan 1 / Jul 1 credits to prevent lapsing beyond 300.',
    employeeActionTe: '300 పరిమితి దాటి ల్యాప్స్ కాకుండా జనవరి/జూలై ముందు EL బ్యాలెన్స్ 286 లోపు చూసుకోండి.',
    officialPortalUrl: 'https://www.mcrhrdi.gov.in/',
    officialPortalLabel: 'MCRHRD Institute (mcrhrdi.gov.in)',
    lastVerified: '2026-12-29',
  },
  {
    id: 'go-145-2009-fr22b',
    goNumber: 'G.O.Ms.No.145',
    date: '19-05-2009',
    dept: 'Finance (FR.II)',
    category: 'Rules & Fixation',
    status: 'Active',
    audiences: ['Employees', 'Teachers', 'Clerks / DDO'],
    titleEn: 'FR 22-B Default Most-Beneficial Option Protection',
    titleTe: 'FR 22-B: గరిష్ట ప్రయోజన ఆప్షన్ రక్షణ',
    summaryEn:
      'Clarified that if a promoted employee misses the 1-month written option deadline under FR 22-B, the DDO/competent authority should fix pay by the option most beneficial to the employee.',
    summaryTe:
      'ప్రమోషన్ తర్వాత 1 నెలలో రాతపూర్వక ఆప్షన్ ఇవ్వలేకపోయినా, ఉద్యోగికి అత్యంత లాభదాయకమైన రీతిలో పే ఫిక్స్ చేయాలని స్పష్టతనిచ్చింది.',
    employeeActionEn: 'Still submit your written FR 22-B option within 30 days of joining the promoted post to avoid delays.',
    employeeActionTe: 'ఆలస్యాలు లేకుండా ప్రమోషన్ పోస్టులో చేరిన 30 రోజుల్లో రాతపూర్వక FR 22-B ఆప్షన్ ఇవ్వండి.',
    officialPortalUrl: 'https://www.mcrhrdi.gov.in/',
    officialPortalLabel: 'MCRHRD Institute (mcrhrdi.gov.in)',
    lastVerified: '2026-12-29',
  },
];
