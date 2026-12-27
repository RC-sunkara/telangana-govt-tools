'use client';

import BackHomeButton from '@/components/layout/BackHomeButton';
import AdSenseUnit from '@/components/AdSenseUnit';
import SalaryCalculatorSuite from '@/components/SalaryCalculatorSuite';
import ToolFaqBlock, { type FaqItem } from '@/components/seo/ToolFaqBlock';

const SALARY_FAQS: FaqItem[] = [
  {
    qEn: 'What is the current Telangana RPS 2020 DA percentage?',
    qTe: 'ప్రస్తుతం తెలంగాణ RPS 2020 DA శాతం ఎంత?',
    aEn: 'Under G.O.Ms.Nos. 128 & 130 (Dt. 06.10.2026), DA/DR is 40.04% of Basic Pay (effective July 1, 2024; paid from October 2026 salary). Earlier slabs 37.31% and 33.67% are included for arrear checks.',
    aTe: 'G.O.Ms.Nos. 128 & 130 ప్రకారం ప్రస్తుతం DA/DR 40.04% (జూలై 1, 2024 నుండి; అక్టోబర్ 2026 జీతం నుండి). బకాయిల పోలిక కోసం 37.31%, 33.67% కూడా అందుబాటులో ఉన్నాయి.',
  },
  {
    qEn: 'What are the HRA slabs in Telangana government offices?',
    qTe: 'తెలంగాణలో HRA స్లాబ్‌లు ఎంత?',
    aEn: 'GHMC limits: 24%; Warangal, Karimnagar, Khammam, Nizamabad, Ramagundam & Mahbubnagar: 17%; District HQs & towns (50k–2L): 13%; other mandals and villages: 11% of Basic Pay.',
    aTe: 'GHMC: 24%; వరంగల్, కరీంనగర్, ఖమ్మం, నిజామాబాద్, రామగుండం & మహబూబ్‌నగర్: 17%; జిల్లా కేంద్రాలు: 13%; ఇతర మండలాలు/గ్రామాలు: 11%.',
  },
  {
    qEn: 'How is Profession Tax (PT) deducted monthly?',
    qTe: 'ప్రొఫెషన్ టాక్స్ (PT) నెలకు ఎంత కట్ అవుతుంది?',
    aEn: 'Monthly gross pay up to ₹15,000 pays ₹0; ₹15,001–₹20,000 pays ₹150; above ₹20,000 pays ₹200/month (₹2,400/year, claimable u/s 16(iii) in Old Tax Regime).',
    aTe: 'గ్రాస్ జీతం ₹15,000 వరకు ₹0; ₹15,001–₹20,000 కి ₹150; ₹20,000 పైన నెలకు ₹200 (ఏడాదికి ₹2,400) కట్ అవుతుంది.',
  },
  {
    qEn: 'Is my pay data stored on this website?',
    qTe: 'నా జీతం వివరాలు ఈ వెబ్‌సైట్‌లో సేవ్ అవుతాయా?',
    aEn: 'No. Every calculation runs strictly inside your browser memory with zero login, zero Employee ID tracking, and zero server uploads.',
    aTe: 'కాదు. అన్ని లెక్కలు మీ బ్రౌజర్‌లోనే జరుగుతాయి. లాగిన్ లేదు, ఎంప్లాయీ ID అవసరం లేదు, ఎక్కడా సేవ్ కాదు.',
  },
];

export default function SalarySeoClient({ initialTab = 'payslip' }: { initialTab?: 'payslip' | 'pension' }) {
  return (
    <main className="mx-auto max-w-[1440px] px-4 sm:px-6 py-6 space-y-6">
      <BackHomeButton />
      <AdSenseUnit slotId="workspace-top-ad" format="leaderboard" />
      <SalaryCalculatorSuite initialTab={initialTab} />
      <AdSenseUnit slotId="workspace-mid-ad" format="in-feed" />
      <ToolFaqBlock
        titleEn="Frequently Asked Questions — Telangana Salary & DA"
        titleTe="సాధారణ ప్రశ్నలు — తెలంగాణ జీతం & DA"
        items={SALARY_FAQS}
      />
      <AdSenseUnit slotId="workspace-bottom-ad" format="leaderboard" />
    </main>
  );
}
