import { LetterCategory } from './serviceLetterTemplates';

export type TGToolType =
  | 'TG_DA_ARREAR'
  | 'TG_PROMOTION_AAS'
  | 'TG_PENSION'
  | 'TG_SURRENDER_LEAVE'
  | 'TG_SERVICE_LETTER';

export interface TGPageConfig {
  slug: string;
  toolType: TGToolType;
  defaultLetterCategory?: LetterCategory;
  categoryBadge: string;
  title: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  ruleCitation: string;
  faqs: { question: string; answer: string }[];
}

export const TELANGANA_CALCULATOR_PAGES: TGPageConfig[] = [
  {
    slug: 'telangana-da-arrears-calculator-rps-2020',
    toolType: 'TG_DA_ARREAR',
    categoryBadge: 'Telangana DA & Arrears',
    title: 'Telangana DA Arrears Calculator 2026 (40.04% & 37.31% RPS 2020 Sheet)',
    metaDescription:
      'Calculate Telangana Govt employees DA arrears from 33.67% to 37.31% & 40.04% (G.O.Ms.No.128 & 130) with GPF account credit, CPS 10% PRAN split, and official A4 DOCX sheet.',
    h1: 'Telangana RPS 2020 DA & HRA Arrears Calculator',
    subtitle: 'Exact month-by-month arrear statement with GPF account credit & CPS 10% PRAN split.',
    ruleCitation: 'As per G.O.Ms.No.128 & G.O.Ms.No.130, Finance (HRM.IV) Dept., Dt. 06.10.2026.',
    faqs: [
      {
        question: 'How are Telangana DA arrears paid for GPF vs CPS employees?',
        answer:
          'Under G.O.Ms.No.128 & 130, DA arrears for GPF subscribers are credited directly to their GPF accounts, whereas for CPS (NPS) employees 10% is credited to their PRAN account and 90% is payable in cash/instalments as notified.',
      },
      {
        question: 'What are the HRA slabs in Telangana under RPS 2020?',
        answer:
          'Telangana HRA slabs under G.O.Ms.No.53 are 24% for GHMC limits, 17% for Warangal, Karimnagar, Khammam, Nizamabad, Ramagundam & Mahaboobnagar, 13% for District HQs & towns with 50k–2L population, and 11% for other mandals/villages (with 8 km periphery rule).',
      },
    ],
  },
  {
    slug: 'telangana-pay-fixation-calculator-promotion-aas',
    toolType: 'TG_PROMOTION_AAS',
    categoryBadge: 'Pay Fixation & AAS',
    title: 'Telangana Pay Fixation Calculator on Promotion & AAS (FR 22(a)(i) vs DNI)',
    metaDescription:
      'Compare Telangana RPS 2020 pay fixation on Date of Promotion / Automatic Advancement Scheme (6/12/18/24 yrs) vs Date of Next Increment across the 80-stage Master Scale.',
    h1: 'Telangana Promotion & AAS Pay Fixation Calculator',
    subtitle: 'Compare immediate fixation vs. Date of Next Increment (DNI) across the 80-stage Master Scale.',
    ruleCitation: 'Governed by Telangana Fundamental Rules FR 22(a)(i), FR 31(2) & G.O.Ms.No.65 (AAS).',
    faqs: [
      {
        question: 'At what service milestones is Automatic Advancement Scheme (AAS) granted in Telangana?',
        answer:
          'Under Telangana AAS orders, milestone upgrades are granted upon completion of 6 years (Special Grade), 12 years (SPP-IA / SAPP-IA), 18 years (SPP-IB / SAPP-IB), and 24 years (SPP-II / SAPP-II) in the same category/post.',
      },
      {
        question: 'When is Option B (DNI fixation under FR 31(2)) better than immediate fixation?',
        answer:
          'When your promotion or AAS milestone falls within a few months prior to your regular Annual Grade Increment date, opting for fixation on DNI often yields higher cumulative basic pay over 24 months by combining both regular and promotional stage increments.',
      },
    ],
  },
  {
    slug: 'telangana-pension-commutation-gratuity-calculator',
    toolType: 'TG_PENSION',
    categoryBadge: 'Telangana Pensioners',
    title: 'Telangana Pension, Commutation & ₹16 Lakh Gratuity Calculator (Age 61)',
    metaDescription:
      'Calculate Telangana Revised Pension (50%), 40% Commutation lump sum (Age 61 / Factor 8.093), ₹16 Lakh DCRG Retirement Gratuity, and 300-day EL encashment.',
    h1: 'Telangana Pension, Commutation & Gratuity Calculator',
    subtitle: 'Built for Telangana Retirement Age 61, ₹16 Lakh DCRG ceiling & 40.04% Dearness Relief.',
    ruleCitation: 'Telangana Revised Pension Rules 1980, G.O.Ms.No.45 (Age 61) & G.O.Ms.No.56 (₹16L Gratuity).',
    faqs: [
      {
        question: 'What is the maximum Retirement Gratuity limit in Telangana?',
        answer:
          'Under G.O.Ms.No.56, Finance (HRM.IV) Dept., the maximum Retirement Gratuity (DCRG) ceiling for Telangana State Government employees under RPS 2020 is ₹16,00,000.',
      },
      {
        question: 'At what age does Additional Quantum of Pension start in Telangana?',
        answer:
          'Unlike Central rules (80 years), Telangana pensioners receive Additional Quantum of Pension starting at age 75 (15% for 75–79 yrs, 20% for 80–84 yrs, 25% for 85–89 yrs, 30% for 90–94 yrs, 35% for 95–99 yrs, and 50% for 100+ yrs).',
      },
    ],
  },
  {
    slug: 'telangana-surrender-leave-encashment-calculator',
    toolType: 'TG_SURRENDER_LEAVE',
    categoryBadge: 'Leave & Bills',
    title: 'Telangana Surrender of Earned Leave (15 / 30 Days) Encashment Calculator',
    metaDescription:
      'Calculate exact 15-day or 30-day Earned Leave surrender bill amount (Basic + DA + HRA + IR) and download an official A4 verification sheet for Telangana DDOs.',
    h1: 'Telangana Surrender Leave Encashment Calculator',
    subtitle: 'Instant gross bill calculation for 15 days (annual) or 30 days (biennial) EL surrender.',
    ruleCitation: 'Telangana Leave Rules – Surrender of Earned Leave & 90-Day Treasury Bill Rule.',
    faqs: [
      {
        question: 'Who can surrender 15 days Earned Leave without waiting 12 months in Telangana?',
        answer:
          'Employees who have 286 days or more of Earned Leave at their credit as on June 30th can surrender 15 days of Earned Leave without waiting for the usual 12-month gap between surrenders.',
      },
      {
        question: 'How long is a Surrender Leave sanction order valid for Treasury submission?',
        answer:
          'Under Telangana Leave Rules, the surrender leave encashment bill must be preferred at the Treasury within 90 days from the date of issue of the sanction proceedings.',
      },
    ],
  },
  {
    slug: 'telangana-govt-employee-leave-noc-letter-generator',
    toolType: 'TG_SERVICE_LETTER',
    defaultLetterCategory: 'EARNED_LEAVE',
    categoryBadge: 'Establishment Letters',
    title: 'Telangana Govt Employee Earned Leave, Surrender Leave & Passport NOC Format',
    metaDescription:
      'Download print-ready A4 Word (.docx) applications for Earned Leave, Surrender Leave, Medical Reimbursement, Service Register entry & Passport NOC formatted for Telangana offices.',
    h1: 'Telangana Secretariat-Format Service Letter Generator',
    subtitle: '1-Click A4 Word (.docx) applications formatted for DDO / Principal / Head of Office submission.',
    ruleCitation: 'Telangana District Office Manual (DOM) & Establishment Correspondence Standards.',
    faqs: [
      {
        question: 'How long is a Surrender Leave sanction proceeding valid for presenting the bill at the Treasury?',
        answer:
          'Under Telangana Leave Rules, the surrender leave encashment bill must be preferred at the Treasury / PAO within 90 days from the date of the sanction order.',
      },
      {
        question: 'Are these letters formatted for Telangana DDO and Head of Office submission?',
        answer:
          'Yes, every generated Word (.docx) file uses ISO A4 dimensions with 1-inch margins, right-aligned Place & Date, From/To blocks, optional Through Proper Channel, Sub/Ref lines, and Enclosures.',
      },
    ],
  },
];
