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
    titleTE: 'స్టాండర్డ్ డిడక్షన్ (ఉద్యోగులు & పెన్షనర్లకు)',
    limitText: '₹75,000 (New) / ₹50,000 (Old)',
    detailEN:
      'Automatically deducted from gross salary/pension without needing any investment proof.',
    detailTE:
      'ఏ రసీదులూ చూపించాల్సిన పనిలేకుండానే జీతం/పెన్షన్ నుండి నేరుగా తగ్గిస్తారు.',
  },
  {
    id: '80c',
    section: 'Sec 80C',
    titleEN: 'GPF, TSGLI, GIS, LIC, PPF & Tuition Fees',
    titleTE: 'GPF, TSGLI, GIS, LIC, PPF & పిల్లల స్కూల్ ఫీజులు',
    limitText: 'Up to ₹1,50,000 (Old Regime)',
    detailEN:
      'Ensure TSGLI & GIS deductions in your IFMIS payslip are counted before buying extra policies.',
    detailTE:
      'కొత్త పాలసీలు తీసుకునే ముందే మీ IFMIS పే-స్లిప్‌లో కట్ అయ్యే TSGLI, GIS, GPF మొత్తాన్ని కలుపుకోండి.',
  },
  {
    id: '80ccd',
    section: 'Sec 80CCD(1B) / (2)',
    titleEN: 'CPS / NPS Employee & Employer Contributions',
    titleTE: 'CPS / NPS ఉద్యోగి & ప్రభుత్వ వాటా మినహాయింపు',
    limitText: '₹50,000 (1B) + 14% Govt Share (2)',
    detailEN:
      'Employer 14% CPS contribution under Sec 80CCD(2) is deductible even in the New Tax Regime.',
    detailTE:
      'ప్రభుత్వం వేసే 14% CPS వాటాపై కొత్త పన్ను విధానంలో కూడా మినహాయింపు దొరుకుతుంది.',
  },
  {
    id: '80d',
    section: 'Sec 80D',
    titleEN: 'NEHS (1.5%) Contribution & Family Health Insurance',
    titleTE: 'NEHS (1.5%) & ఫ్యామిలీ హెల్త్ ఇన్సూరెన్స్',
    limitText: '₹25,000 (+₹50,000 Senior Parents)',
    detailEN:
      'Monthly 1.5% NEHS deduction from salary (G.O.Ms.No.79, Dt. 29.06.2026 — e.g. ₹8,268/yr on ₹45,960 Basic) qualifies under Sec 80D in Old Regime.',
    detailTE:
      'పాత విధానంలో జీతం నుండి కట్ అయ్యే 1.5% NEHS మొత్తం (G.O.Ms.No.79) Sec 80D కింద చూపించుకోవచ్చు.',
  },
];

export const TAX_AUDIT_PRECAUTIONS = [
  'Keep Form-16 Part A & B matched with AIS/26AS on the Income Tax Portal before filing.',
  'Include DA Arrears under Section 89(1) Form 10E relief if arrears belong to prior financial years.',
  'Verify HRA exemption rent receipts & landlord PAN if annual rent exceeds ₹1,00,000.',
  'Match Profession Tax (₹2,400/yr) deduction under Section 16(iii) in Old Regime.',
];

export const TAX_AUDIT_PRECAUTIONS_TE = [
  'రిటర్న్ వేసే ముందే Form-16 (Part A & B) లెక్కలు AIS/26AS తో సరిపోయాయో లేదో చూసుకోండి.',
  'గత ఏడాది DA బకాయిలు అందితే Sec 89(1) కింద Form 10E ఫైల్ చేసి పన్ను భారం తగ్గించుకోండి.',
  'ఏడాది ఇంటి అద్దె ₹1,00,000 దాటితే అద్దె రసీదులు & ఓనర్ PAN కార్డు వివరాలు దగ్గర పెట్టుకోండి.',
  'పాత విధానంలో Profession Tax (₹2,400/ఏడాది) Sec 16(iii) కింద సరిగ్గా వచ్చిందో చూడండి.',
];
