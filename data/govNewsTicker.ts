export interface GovNewsItem {
  id: string;
  badge: 'IFMIS E-SIGN' | 'BILL TUTORIALS' | 'ANONYMOUS & FREE' | 'TG TREASURY';
  headlineEn: string;
  headlineTe: string;
  ctaEn: string;
  ctaTe: string;
  targetUrl: string;
}

export const GOV_NEWS_TICKER_ITEMS: GovNewsItem[] = [
  {
    id: 'ifms-esign-2026',
    badge: 'IFMIS E-SIGN',
    headlineEn: 'Updated 2026 Flow: Approve bills digitally via DDO Bills (Checker) → C-DAC Aadhaar e-Sign OTP.',
    headlineTe: 'కొత్త 2026 పద్ధతి: DDO Bills (Checker) ద్వారా ఆమోదించి C-DAC ఆధార్ e-Sign OTP తో బిల్లు పంపండి.',
    ctaEn: 'Open Presentation',
    ctaTe: 'స్లైడ్స్ చూడండి',
    targetUrl: '/tutorials/ifmis-bill-processing-with-esign',
  },
  {
    id: 'ifms-salary-form47',
    badge: 'BILL TUTORIALS',
    headlineEn: 'Step-by-step slide decks for Form-47 Salary, Supplementary, Increment, Pay Fixation & AAS bills.',
    headlineTe: 'జీతపు బిల్లు (Form-47), సప్లిమెంటరీ, ఇంక్రిమెంట్, పే ఫిక్సేషన్ & AAS బిల్లులకు సులువుగా అర్థమయ్యే గైడ్‌లు.',
    ctaEn: 'Learn Form-47',
    ctaTe: 'చూడండి',
    targetUrl: '/tutorials/ifmis-monthly-salary-bill-form-47',
  },
  {
    id: 'free-anonymous-portal',
    badge: 'ANONYMOUS & FREE',
    headlineEn: '100% Free until Dec 2029 (AdSense-only) — No login, no OTP, no Employee ID required.',
    headlineTe: 'డిసెంబర్ 2029 వరకు పూర్తిగా ఉచితం — లాగిన్ అక్కర్లేదు, OTP లేదు, మీ వివరాలు ఏమీ అడగం.',
    ctaEn: 'Privacy Promise',
    ctaTe: 'ప్రైవసీ హామీ',
    targetUrl: '/privacy-policy',
  },
  {
    id: 'ifms-works-34',
    badge: 'TG TREASURY',
    headlineEn: 'Submitting DWA Works Bills? Master Admin Sanction, TS Balance, GST/TDS & all 34 Scrutiny Items.',
    headlineTe: 'వర్క్స్ బిల్లులు వేస్తున్నారా? Admin/TS ఆమోదం, GST/TDS & 34 స్క్రూటినీ పాయింట్లు సులువుగా తెలుసుకోండి.',
    ctaEn: 'Works Bill Deck',
    ctaTe: 'వర్క్స్ గైడ్',
    targetUrl: '/tutorials/ifmis-works-bill-submission',
  },
];
