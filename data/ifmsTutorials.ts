export * from './ifmsTutorialTypes';
import { IFMS_BILL_TUTORIALS } from './ifmsTutorialsBills';
import { IFMS_ADVANCED_TUTORIALS } from './ifmsTutorialsAdvanced';
import { IfmsTutorial } from './ifmsTutorialTypes';

export const ALL_IFMS_TUTORIALS: IfmsTutorial[] = [
  ...IFMS_BILL_TUTORIALS,
  ...IFMS_ADVANCED_TUTORIALS,
];

export function getTutorialBySlug(slug: string): IfmsTutorial | undefined {
  return ALL_IFMS_TUTORIALS.find((item) => item.slug === slug);
}

export interface BillFinderOption {
  situationEn: string;
  situationTe: string;
  billType: string;
  slug: string;
}

export const BILL_TYPE_FINDER: BillFinderOption[] = [
  {
    situationEn: 'Regular monthly staff salary',
    situationTe: 'సాధారణ నెలవారీ సిబ్బంది జీతం',
    billType: 'Form-47 → Salary Bill',
    slug: 'ifmis-monthly-salary-bill-form-47',
  },
  {
    situationEn: 'Missed salary for previous month(s)',
    situationTe: 'గత నెల(ల)లో రాని జీతం',
    billType: 'Form-47 → Supplementary Salary Bill',
    slug: 'ifmis-supplementary-salary-bill',
  },
  {
    situationEn: 'Annual increment arrear claim',
    situationTe: 'వార్షిక ఇంక్రిమెంట్ బకాయి',
    billType: 'Form-47 → Increment Arrears',
    slug: 'ifmis-increment-arrear-bill',
  },
  {
    situationEn: 'Promotion / FR 22 pay fixation diff',
    situationTe: 'ప్రమోషన్ / పే ఫిక్సేషన్ తేడా',
    billType: 'Form-47 → Pay Fixation / Promotion Arrears',
    slug: 'ifmis-pay-fixation-promotion-arrears',
  },
  {
    situationEn: '6 / 12 / 18 / 24-year AAS upgrade arrear',
    situationTe: '6/12/18/24 ఏళ్ల AAS బకాయి',
    billType: 'Form-47 → Automatic Advance Scheme',
    slug: 'ifmis-aas-special-grade-arrear-bill',
  },
  {
    situationEn: 'Retired staff EL + HPL encashment (≤300 days)',
    situationTe: 'రిటైర్డ్ ఉద్యోగి EL + HPL ఎన్‌క్యాష్‌మెంట్',
    billType: 'Form-47 → Final EL Encashment',
    slug: 'ifmis-final-el-encashment-bill',
  },
  {
    situationEn: 'Payment to expired employee’s family member',
    situationTe: 'మరణించిన ఉద్యోగి కుటుంబానికి చెల్లింపు',
    billType: 'Agency → HR Map → Legal Heir Bill',
    slug: 'ifmis-legal-heir-bill',
  },
  {
    situationEn: 'Contingent / purchase / reimbursement bill',
    situationTe: 'కంటింజెంట్ / కొనుగోలు / రీయింబర్స్‌మెంట్ బిల్లు',
    billType: 'e-Sanction → Other Bills',
    slug: 'ifmis-esanction-contingent-bill',
  },
  {
    situationEn: 'Engineering / contractor work payment',
    situationTe: 'ఇంజనీరింగ్ / కాంట్రాక్టర్ వర్క్స్ బిల్లు',
    billType: 'Works Section → DWA / GST Bill',
    slug: 'ifmis-works-bill-submission',
  },
  {
    situationEn: 'Digitally signing any submitted bill',
    situationTe: 'సబ్మిట్ చేసిన బిల్లుకు ఆధార్ డిజిటల్ సంతకం',
    billType: 'DDO Bills (Checker) → C-DAC e-Sign',
    slug: 'ifmis-bill-processing-with-esign',
  },
];
