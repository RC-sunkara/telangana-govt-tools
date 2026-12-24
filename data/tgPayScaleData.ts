/**
 * Authentic Telangana RPS 2020 Master Scale & Statutory Rules
 * (G.O.Ms.No.51, Fin (HRM.IV), Dt. 11.06.2021 & subsequent DA/HRA/Pension orders)
 */
export const TG_MASTER_SCALE_STAGES: number[] = [
  19000, 19640, 20280, 20920, 21580, 22240, 22900, 23590, 24280, 24970,
  25690, 26410, 27130, 27880, 28630, 29380, 30210, 31040, 31870, 32810,
  33750, 34690, 35720, 36750, 37780, 38890, 40000, 41110, 42300, 43490,
  44680, 45960, 47240, 48520, 49920, 51320, 52720, 54220, 55720, 57220,
  58850, 60480, 62110, 63840, 65570, 67300, 69150, 71000, 72850, 74840,
  76830, 78820, 80960, 83100, 85240, 87510, 89780, 92050, 94470, 96890,
  99310, 101870, 104430, 106990, 109750, 112510, 115270, 118230, 121190,
  124150, 127310, 130470, 133630, 137050, 140470, 143890, 147310, 151000,
  154690, 158380, 162070,
];

export interface CadreScale {
  cadre: string;
  cadreTe: string;
  min: number;
  max: number;
  defaultBasic: number;
}

export const TG_COMMON_CADRES: CadreScale[] = [
  { cadre: 'Office Subordinate / Attender', cadreTe: 'ఆఫీస్ సబార్డినేట్ / అటెండర్', min: 19000, max: 58850, defaultBasic: 24280 },
  { cadre: 'Record Assistant / Lab Attender', cadreTe: 'రికార్డ్ అసిస్టెంట్', min: 22240, max: 67300, defaultBasic: 27880 },
  { cadre: 'Junior Assistant / Typist', cadreTe: 'జూనియర్ అసిస్టెంట్ / టైపిస్ట్', min: 24280, max: 72850, defaultBasic: 31040 },
  { cadre: 'Secondary Grade Teacher (SGT)', cadreTe: 'SGT టీచర్', min: 31040, max: 92050, defaultBasic: 38890 },
  { cadre: 'Senior Assistant / Accountant', cadreTe: 'సీనియర్ అసిస్టెంట్ / అకౌంటెంట్', min: 32810, max: 96890, defaultBasic: 45960 },
  { cadre: 'School Assistant / Superintendent', cadreTe: 'స్కూల్ అసిస్టెంట్ / సూపరింటెండెంట్', min: 42300, max: 115270, defaultBasic: 58850 },
  { cadre: 'Junior Lecturer / Tahsildar / MPDO', cadreTe: 'JL / తహసీల్దార్ / MPDO', min: 54220, max: 133630, defaultBasic: 72850 },
];

export const TG_DA_SLABS = [
  { ratePercent: 33.67, label: '33.67% (G.O.Ms.No.2)' },
  { ratePercent: 37.31, label: '37.31% (G.O.Ms.No.128)' },
  { ratePercent: 40.04, label: '40.04% (G.O.Ms.No.130)' },
];

export const TG_HRA_SLABS = [
  { pct: 24, labelEn: '24% — GHMC Limits', labelTe: '24% — GHMC పరిధి' },
  { pct: 17, labelEn: '17% — Warangal, Karimnagar, Khammam, Nizamabad, Ramagundam, MBNR', labelTe: '17% — ప్రధాన నగరాలు' },
  { pct: 13, labelEn: '13% — District HQs & Towns (50k–2L)', labelTe: '13% — జిల్లా కేంద్రాలు' },
  { pct: 11, labelEn: '11% — Other Mandals / Villages', labelTe: '11% — ఇతర మండలాలు/గ్రామాలు' },
];

export const TG_COMMUTATION_FACTORS: Record<number, number> = {
  55: 8.627,
  56: 8.572,
  57: 8.512,
  58: 8.446,
  59: 8.371,
  60: 8.287,
  61: 8.194,
  62: 8.093,
  63: 7.982,
  64: 7.862,
  65: 7.731,
  66: 7.591,
  67: 7.431,
  68: 7.262,
  69: 7.083,
  70: 6.897,
};

export function stepMasterScale(currentBasic: number, stagesToAdd: number): number {
  const idx = TG_MASTER_SCALE_STAGES.findIndex((s) => s >= currentBasic);
  if (idx === -1) return TG_MASTER_SCALE_STAGES[TG_MASTER_SCALE_STAGES.length - 1];
  const next = Math.min(idx + stagesToAdd, TG_MASTER_SCALE_STAGES.length - 1);
  return TG_MASTER_SCALE_STAGES[next];
}

export function getTgAdditionalPensionPct(age: number): number {
  if (age >= 100) return 50;
  if (age >= 95) return 35;
  if (age >= 90) return 30;
  if (age >= 85) return 25;
  if (age >= 80) return 20;
  if (age >= 75) return 15;
  return 0;
}

export function getTgProfessionTaxMonthly(monthlyGross: number): number {
  if (monthlyGross <= 15000) return 0;
  if (monthlyGross <= 20000) return 150;
  return 200;
}

export const TG_REQUIRED_IT_SECTIONS: {
  sec: string;
  regime: 'Both' | 'Old Only';
  titleEn: string;
  titleTe: string;
  limitEn: string;
  noteEn: string;
  noteTe: string;
}[] = [
  {
    sec: 'Sec 16(ia)',
    regime: 'Both',
    titleEn: 'Standard Deduction',
    titleTe: 'స్టాండర్డ్ డిడక్షన్',
    limitEn: '₹75,000 (New) / ₹50,000 (Old)',
    noteEn: 'Automatic for all salaried employees & pensioners — no bills or proofs needed.',
    noteTe: 'ఉద్యోగులు & పెన్షనర్లకు ఎలాంటి రసీదులు లేకుండానే ఆటోమేటిక్‌గా మినహాయింపు.',
  },
  {
    sec: 'Sec 87A',
    regime: 'Both',
    titleEn: 'Full Tax Rebate (₹0 Tax)',
    titleTe: 'పూర్తి పన్ను రాయితీ (₹0 ట్యాక్స్)',
    limitEn: 'Up to ₹12L taxable (New) / ₹5L (Old)',
    noteEn: 'In New Regime, gross salary up to ₹12.75L pays ₹0 tax (+ Marginal Relief above ₹12L).',
    noteTe: 'కొత్త విధానంలో ₹12.75 లక్షల జీతం వరకు పన్ను సున్నా! పైన కొంచెం దాటితే Marginal Relief ఉంది.',
  },
  {
    sec: 'Sec 80CCD(2)',
    regime: 'Both',
    titleEn: 'Govt 14% CPS Employer Share',
    titleTe: 'ప్రభుత్వ 14% CPS వాటా',
    limitEn: 'Up to 14% of Basic + DA',
    noteEn: 'Huge benefit for CPS employees: deductible even in the New Tax Regime.',
    noteTe: 'CPS ఉద్యోగులకు పెద్ద ఊరట: కొత్త విధానంలో కూడా మినహాయింపు దొరుకుతుంది.',
  },
  {
    sec: 'Sec 80C',
    regime: 'Old Only',
    titleEn: 'GPF, TSGLI, GIS, LIC, PPF & Tuition',
    titleTe: 'GPF, TSGLI, GIS, LIC, PPF & ట్యూషన్ ఫీజు',
    limitEn: 'Up to ₹1,50,000',
    noteEn: 'Count payslip GPF/TSGLI/GIS deductions first before making new investments.',
    noteTe: 'కొత్త పాలసీలు తీసుకునే ముందే పే-స్లిప్‌లో కట్ అయ్యే GPF, TSGLI, GIS లెక్కించండి.',
  },
  {
    sec: 'Sec 80D',
    regime: 'Old Only',
    titleEn: 'EHS & Health Insurance',
    titleTe: 'EHS & హెల్త్ ఇన్సూరెన్స్',
    limitEn: '₹25,000 (+₹50,000 Sr. Parents)',
    noteEn: 'Monthly EHS deduction from salary + family/parent health insurance premium.',
    noteTe: 'జీతం నుండి కట్ అయ్యే EHS మొత్తం & కుటుంబ ఆరోగ్య బీమా ప్రీమియం.',
  },
  {
    sec: 'Sec 80CCD(1B)',
    regime: 'Old Only',
    titleEn: 'Extra NPS / CPS Tier-I',
    titleTe: 'అదనపు NPS / CPS జమ',
    limitEn: 'Up to ₹50,000',
    noteEn: 'Over and above the ₹1.5L Sec 80C ceiling for eligible NPS subscribers.',
    noteTe: '80C ₹1.5 లక్షల పరిమితికి అదనంగా క్లెయిమ్ చేసుకోవచ్చు.',
  },
  {
    sec: 'Sec 10(13A)',
    regime: 'Old Only',
    titleEn: 'HRA Rent Exemption',
    titleTe: 'ఇంటి అద్దె (HRA) మినహాయింపు',
    limitEn: 'Least of 3 statutory formulas',
    noteEn: 'Keep rent receipts + Landlord PAN if annual rent exceeds ₹1,00,000.',
    noteTe: 'ఏడాది అద్దె ₹1 లక్ష దాటితే అద్దె రసీదులు & ఓనర్ PAN తప్పనిసరి.',
  },
  {
    sec: 'Sec 24(b)',
    regime: 'Old Only',
    titleEn: 'Housing Loan Interest',
    titleTe: 'హోమ్ లోన్ వడ్డీ మినహాయింపు',
    limitEn: 'Up to ₹2,00,000 (Self-Occupied)',
    noteEn: 'Obtain annual interest certificate from your bank/HBA section.',
    noteTe: 'బ్యాంక్ లేదా HBA సెక్షన్ నుండి వార్షిక వడ్డీ సర్టిఫికెట్ తీసుకోండి.',
  },
  {
    sec: 'Sec 16(iii)',
    regime: 'Old Only',
    titleEn: 'Profession Tax (PT)',
    titleTe: 'ప్రొఫెషన్ టాక్స్ (PT)',
    limitEn: '₹2,400 / year (₹200 × 12)',
    noteEn: 'Automatically deducted from monthly payslip; claimable in Old Regime.',
    noteTe: 'నెలకు ₹200 చొప్పున పే-స్లిప్‌లో కట్ అవుతుంది — పాత విధానంలో మినహాయింపు.',
  },
  {
    sec: 'Sec 89(1) / 10E',
    regime: 'Both',
    titleEn: 'DA / Salary Arrear Tax Relief',
    titleTe: 'DA / జీతపు బకాయిలపై పన్ను రాయితీ',
    limitEn: 'Based on year-wise spread',
    noteEn: 'Always file Form 10E online BEFORE submitting your ITR when claiming arrears.',
    noteTe: 'బకాయిలు వచ్చినప్పుడు ITR వేసే ముందే ఆన్‌లైన్‌లో Form 10E తప్పకుండా వేయండి.',
  },
];
