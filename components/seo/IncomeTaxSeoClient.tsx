'use client';

import BackHomeButton from '@/components/layout/BackHomeButton';
import AdSenseUnit from '@/components/AdSenseUnit';
import IncomeTaxMasterCenter from '@/components/IncomeTaxMasterCenter';
import ToolFaqBlock, { type FaqItem } from '@/components/seo/ToolFaqBlock';
import { TG_REQUIRED_IT_SECTIONS } from '@/data/tgPayScaleData';
import { useLanguage } from '@/context/LanguageContext';

const TAX_FAQS: FaqItem[] = [
  {
    qEn: 'How much salary is tax-free under the New Tax Regime (FY 2025–26 & FY 2026–27)?',
    qTe: 'కొత్త విధానంలో (FY 2025–26 & 2026–27) ఎంత జీతం వరకు పన్ను సున్నా?',
    aEn: 'With the ₹75,000 Standard Deduction and Section 87A rebate up to ₹12,00,000 taxable income, salaried employees pay ₹0 tax up to ₹12,75,000 gross salary (plus Marginal Relief just above ₹12L taxable).',
    aTe: '₹75,000 స్టాండర్డ్ డిడక్షన్ + ₹12 లక్షల 87A రిబేట్‌తో ₹12,75,000 గ్రాస్ జీతం వరకు పన్ను ₹0. కొంచెం దాటితే Marginal Relief ఉంటుంది.',
  },
  {
    qEn: 'Does CPS 14% Government contribution qualify in the New Tax Regime?',
    qTe: 'ప్రభుత్వం వేసే 14% CPS వాటా కొత్త విధానంలో మినహాయింపు ఉంటుందా?',
    aEn: 'Yes. Employer NPS/CPS contribution up to 14% of Basic + DA is deductible under Section 80CCD(2) in both Old and New Tax Regimes.',
    aTe: 'అవును. బేసిక్ + DA పై ప్రభుత్వ 14% CPS వాటాకు Section 80CCD(2) కింద కొత్త & పాత రెండు విధానాలలో మినహాయింపు ఉంది.',
  },
  {
    qEn: 'How do I claim tax relief on DA or PRC salary arrears?',
    qTe: 'DA లేదా జీతపు బకాయిలపై పన్ను రాయితీ ఎలా పొందాలి?',
    aEn: 'Claim relief under Section 89(1) by filing Form 10E online on the Income Tax e-filing portal BEFORE submitting your ITR.',
    aTe: 'ITR ఫైల్ చేసే ముందే Income Tax పోర్టల్‌లో ఆన్‌లైన్‌గా Form 10E వేసి Section 89(1) రాయితీ క్లెయిమ్ చేయండి.',
  },
  {
    qEn: 'Which deductions still apply in the Old Tax Regime?',
    qTe: 'పాత విధానంలో ఏ మినహాయింపులు వర్తిస్తాయి?',
    aEn: 'Standard Deduction (₹50k), PT (₹2,400), Sec 80C (GPF/TSGLI/GIS/LIC/PPF up to ₹1.5L), 80D (EHS & health insurance), 80CCD(1B) (extra ₹50k), HRA u/s 10(13A), and Home Loan interest u/s 24(b).',
    aTe: '₹50k స్టాండర్డ్ డిడక్షన్, PT ₹2,400, 80C (₹1.5L), 80D (EHS/బీమా), 80CCD(1B) ₹50k, HRA 10(13A) & హోమ్ లోన్ వడ్డీ 24(b).',
  },
];

export default function IncomeTaxSeoClient() {
  const { lang } = useLanguage();

  return (
    <main className="mx-auto max-w-[1440px] px-4 sm:px-6 py-6 space-y-6">
      <BackHomeButton />
      <AdSenseUnit slotId="workspace-top-ad" format="leaderboard" />
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
          {lang === 'te'
            ? 'తెలంగాణ ఉద్యోగుల ఆదాయపు పన్ను క్యాలిక్యులేటర్ (FY 2025–26 & 2026–27)'
            : 'TG Govt Employee Income Tax Calculator (FY 2025–26 & 2026–27)'}
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          {lang === 'te'
            ? 'పాత vs కొత్త పన్ను విధానం, 80CCD(2) 14% CPS, Marginal Relief, నెలవారీ TDS & Excel డౌన్‌లోడ్.'
            : 'Compare Old vs New Tax Regime with ₹12.75L tax-free threshold, Marginal Relief, 14% CPS 80CCD(2), monthly TDS & Excel sheet.'}
        </p>
      </div>
      <IncomeTaxMasterCenter />

      {/* Slab Reference Table (Crawlable Static HTML) */}
      <section className="neu-raised rounded-3xl p-5 sm:p-6 space-y-4">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
          {lang === 'te'
            ? 'FY 2025–26 & FY 2026–27 ఆదాయపు పన్ను స్లాబ్‌లు (కొత్త vs పాత విధానం)'
            : 'FY 2025–26 & FY 2026–27 Income Tax Slabs (New vs Old Regime)'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="neu-inset-sm rounded-2xl p-4">
            <h3 className="font-extrabold text-emerald-800 mb-2">New Tax Regime (Default)</h3>
            <table className="w-full text-left border-collapse">
              <tbody className="divide-y divide-slate-200/80">
                <tr><td className="py-1.5">Up to ₹4,00,000</td><td className="py-1.5 text-right font-bold">Nil (0%)</td></tr>
                <tr><td className="py-1.5">₹4,00,001 – ₹8,00,000</td><td className="py-1.5 text-right font-bold">5%</td></tr>
                <tr><td className="py-1.5">₹8,00,001 – ₹12,00,000</td><td className="py-1.5 text-right font-bold">10%</td></tr>
                <tr><td className="py-1.5">₹12,00,001 – ₹16,00,000</td><td className="py-1.5 text-right font-bold">15%</td></tr>
                <tr><td className="py-1.5">₹16,00,001 – ₹20,00,000</td><td className="py-1.5 text-right font-bold">20%</td></tr>
                <tr><td className="py-1.5">₹20,00,001 – ₹24,00,000</td><td className="py-1.5 text-right font-bold">25%</td></tr>
                <tr><td className="py-1.5">Above ₹24,00,000</td><td className="py-1.5 text-right font-bold">30%</td></tr>
              </tbody>
            </table>
            <p className="mt-2 text-[11px] text-slate-600">
              Standard Deduction ₹75,000 + Sec 87A rebate up to ₹12L taxable (₹12.75L gross = ₹0 tax) + 4% Health &amp; Education Cess.
            </p>
          </div>
          <div className="neu-inset-sm rounded-2xl p-4">
            <h3 className="font-extrabold text-slate-800 mb-2">Old Tax Regime (Optional)</h3>
            <table className="w-full text-left border-collapse">
              <tbody className="divide-y divide-slate-200/80">
                <tr><td className="py-1.5">Up to ₹2,50,000</td><td className="py-1.5 text-right font-bold">Nil (0%)</td></tr>
                <tr><td className="py-1.5">₹2,50,001 – ₹5,00,000</td><td className="py-1.5 text-right font-bold">5%</td></tr>
                <tr><td className="py-1.5">₹5,00,001 – ₹10,00,000</td><td className="py-1.5 text-right font-bold">20%</td></tr>
                <tr><td className="py-1.5">Above ₹10,00,000</td><td className="py-1.5 text-right font-bold">30%</td></tr>
              </tbody>
            </table>
            <p className="mt-2 text-[11px] text-slate-600">
              Standard Deduction ₹50,000 + PT ₹2,400 + Sec 80C/80D/80CCD(1B)/HRA/24(b) + Sec 87A rebate up to ₹5L taxable + 4% Cess.
            </p>
          </div>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">
          {lang === 'te'
            ? 'సూచన: GPF/TSGLI/GIS/EHS/హోమ్ లోన్ వడ్డీ అన్నీ కలిపి భారీ మినహాయింపులు లేకపోతే చాలా మంది ప్రభుత్వ ఉద్యోగులకు కొత్త పన్ను విధానమే తక్కువ ట్యాక్స్ చూపిస్తుంది. బకాయిలు ఉన్నప్పుడు Form 10E తప్పకుండా వేయండి.'
            : 'Practical DDO Desk Note: For most Telangana salaried employees whose annual deductions stay modest, the New Tax Regime produces lower TDS—especially for CPS staff claiming the 14% employer match under Sec 80CCD(2). Submit Form-16 proof copies to your DDO before January/February to avoid excess March TDS.'}
        </p>
      </section>

      <section className="neu-raised rounded-3xl p-5 sm:p-6 space-y-3">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
          {lang === 'te'
            ? 'అవసరమైన అన్ని ఆదాయపు పన్ను సెక్షన్లు'
            : 'Required Income Tax Sections for TG Govt Employees'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {TG_REQUIRED_IT_SECTIONS.map((s) => (
            <div key={s.sec} className="neu-inset-sm rounded-2xl p-3.5 text-xs sm:text-sm space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2 font-bold">
                <span className="text-slate-900">
                  {s.sec} — {lang === 'te' ? s.titleTe : s.titleEn}
                </span>
                <span className="rounded-full px-2 py-0.5 text-[10px] font-bold bg-emerald-100 text-emerald-800">
                  {s.regime}
                </span>
              </div>
              <p className="text-[11px] font-extrabold text-emerald-700">{s.limitEn}</p>
              <p className="text-xs text-slate-600">{lang === 'te' ? s.noteTe : s.noteEn}</p>
            </div>
          ))}
        </div>
      </section>

      <AdSenseUnit slotId="workspace-mid-ad" format="in-feed" />
      <ToolFaqBlock
        titleEn="Income Tax FAQs — Govt Employees"
        titleTe="ఆదాయపు పన్ను సాధారణ ప్రశ్నలు"
        items={TAX_FAQS}
      />
      <AdSenseUnit slotId="workspace-bottom-ad" format="leaderboard" />
    </main>
  );
}
