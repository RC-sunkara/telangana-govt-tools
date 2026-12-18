export interface TaxTipItem {
  id: string;
  section: string;
  titleEN: string;
  titleTE: string;
  limitText: string;
  detailEN: string;
  detailTE: string;
}

export const TAX_SAVING_GUIDE: TaxTipItem[] = [
  {
    id: 'std-ded',
    section: 'Sec 16(ia)',
    titleEN: 'Standard Deduction (Salaried & Pensioners)',
    titleTE: 'స్టాండర్డ్ డిడక్షన్ (ఉద్యోగులు & పెన్షనర్లు)',
    limitText: '₹75,000 (New) / ₹50,000 (Old)',
    detailEN: 'Automatically deducted from gross salary/pension without needing any investment proof.',
    detailTE: 'ఎలాంటి పెట్టుబడి రసీదులు అవసరం లేకుండానే జీతం/పెన్షన్ నుండి తగ్గించబడుతుంది.',
  },
  {
    id: '80c',
    section: 'Sec 80C',
    titleEN: 'GPF, TSGLI, GIS, LIC, PPF & Tuition Fees',
    titleTE: 'GPF, TSGLI, GIS, LIC, PPF & పిల్లల ట్యూషన్ ఫీజు',
    limitText: 'Up to ₹1,50,000 (Old Regime)',
    detailEN: 'Ensure TSGLI & GIS deductions in your IFMIS payslip are counted before buying extra policies.',
    detailTE: 'అదనపు పాలసీలు కొనే ముందు మీ IFMIS పే-స్లిప్‌లో కట్ అయ్యే TSGLI, GPF మొత్తాన్ని లెక్కించండి.',
  },
  {
    id: '80ccd',
    section: 'Sec 80CCD(1B) / (2)',
    titleEN: 'CPS / NPS Employee & Employer Contributions',
    titleTE: 'CPS / NPS ఉద్యోగి & ప్రభుత్వ వాటా మినహాయింపు',
    limitText: '₹50,000 (1B) + 14% Govt Share (2)',
    detailEN: 'Employer 14% CPS contribution under Sec 80CCD(2) is deductible even in the New Tax Regime.',
    detailTE: 'ప్రభుత్వం జమ చేసే 14% CPS వాటా కొత్త పన్ను విధానంలోనూ మినహాయింపుకు అర్హం.',
  },
  {
    id: '80d',
    section: 'Sec 80D',
    titleEN: 'EHS Contribution & Family Health Insurance',
    titleTE: 'EHS & కుటుంబ ఆరోగ్య బీమా మినహాయింపు',
    limitText: '₹25,000 (+₹50,000 Senior Parents)',
    detailEN: 'Monthly EHS deduction from salary qualifies under Sec 80D in Old Regime.',
    detailTE: 'జీతం నుండి కట్ అయ్యే నెలవారీ EHS మొత్తం పాత పన్ను విధానంలో 80D కింద వర్తిస్తుంది.',
  },
];

export const TAX_AUDIT_PRECAUTIONS = [
  'Keep Form-16 Part A & B matched with AIS/26AS on the Income Tax Portal before filing.',
  'Include DA Arrears under Section 89(1) Form 10E relief if arrears belong to prior financial years.',
  'Verify HRA exemption rent receipts & landlord PAN if annual rent exceeds ₹1,00,000.',
  'Match Profession Tax (₹2,400/yr) deduction under Section 16(iii) in Old Regime.',
];
