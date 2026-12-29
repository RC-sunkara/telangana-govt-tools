'use client';

import BackHomeButton from '@/components/layout/BackHomeButton';
import AdSenseUnit from '@/components/AdSenseUnit';
import SalaryCalculatorSuite from '@/components/SalaryCalculatorSuite';
import ToolFaqBlock, { type FaqItem } from '@/components/seo/ToolFaqBlock';
import { TG_COMMON_CADRES, TG_DA_SLABS, UGC_PAY_LEVELS, UGC_DA_SLABS } from '@/data/tgPayScaleData';
import { useLanguage } from '@/context/LanguageContext';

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
    qEn: 'How much EHS / NEHS is deducted monthly in Telangana?',
    qTe: 'తెలంగాణలో నెలవారీ EHS / NEHS ఎంత కట్ అవుతుంది?',
    aEn: 'Under G.O.Ms.No.79 (Fin TFR, Dt. 29.06.2026), 1.5% of Basic Pay (employees) or 1.5% of Basic Pension (pensioners) is deducted monthly, effective May 2026 salary (paid June 2026), matched equally by the State Govt. Only one deduction applies if both spouses serve/draw pension.',
    aTe: 'G.O.Ms.No.79 (Dt. 29.06.2026) ప్రకారం మే 2026 జీతం నుండి బేసిక్ పే / పెన్షన్‌లో 1.5% కట్ అవుతుంది (ప్రభుత్వం కూడా 1.5% జమ చేస్తుంది). దంపతులిద్దరూ ఉద్యోగులు/పెన్షనర్లు అయితే ఒకరికే కట్ అవుతుంది.',
  },
  {
    qEn: 'Does this calculator support UGC Pay Scales for Lecturers and Professors?',
    qTe: 'లెక్చరర్లు & ప్రొఫెసర్ల UGC పే-స్కేల్ ఇందులో ఉందా?',
    aEn: 'Yes! Switch to "UGC 2016 / 7th CPC (Lecturers & Professors)" at the top of the calculator for official Academic Levels 10–15 (₹57,700–₹2,24,100), 3% annual matrix cells, Telangana UGC DA 53% (G.O.Ms.No.130, Dt. 06.10.2026) plus Central 7th CPC 63% ref., and TG State or Central X/Y/Z HRA slabs.',
    aTe: 'అవును! క్యాలిక్యులేటర్ పైన "UGC 2016 / 7th CPC" ఎంచుకోండి. లెవల్ 10–15 (₹57,700–₹2,24,100), 3% ఇంక్రిమెంట్ సెల్స్, తెలంగాణ UGC DA 53% (G.O.Ms.No.130) మరియు 63% సెంట్రల్ రిఫరెన్స్, TG / X-Y-Z HRA స్లాబ్‌లు అందుబాటులో ఉన్నాయి.',
  },
  {
    qEn: 'Is my pay data stored on this website?',
    qTe: 'నా జీతం వివరాలు ఈ వెబ్‌సైట్‌లో సేవ్ అవుతాయా?',
    aEn: 'No. Every calculation runs strictly inside your browser memory with zero login, zero Employee ID tracking, and zero server uploads.',
    aTe: 'కాదు. అన్ని లెక్కలు మీ బ్రౌజర్‌లోనే జరుగుతాయి. లాగిన్ లేదు, ఎంప్లాయీ ID అవసరం లేదు, ఎక్కడా సేవ్ కాదు.',
  },
];

const PENSION_FAQS: FaqItem[] = [
  {
    qEn: 'How is Basic Pension calculated in Telangana?',
    qTe: 'తెలంగాణలో బేసిక్ పెన్షన్ ఎలా లెక్కిస్తారు?',
    aEn: 'Under TG Revised Pension Rules 1980, full qualifying service of 33 years yields 50% of last Basic Pay (scaled proportionally for shorter service, minimum ₹9,500/month).',
    aTe: 'TG రివైజ్డ్ పెన్షన్ రూల్స్ 1980 ప్రకారం 33 ఏళ్ల సర్వీస్‌కు చివరి బేసిక్ పే లో 50% బేసిక్ పెన్షన్ వస్తుంది (కనీసం ₹9,500).',
  },
  {
    qEn: 'What is the retirement gratuity (DCRG) ceiling?',
    qTe: 'రిటైర్మెంట్ గ్రాట్యుటీ (DCRG) గరిష్ట పరిమితి ఎంత?',
    aEn: '1/4th of last emoluments (Basic + DR) for each completed six-monthly period of qualifying service, capped at ₹16,00,000 (16.5 months max for 33 years).',
    aTe: 'ప్రతి పూర్తి 6 నెలల సర్వీస్‌కు (Basic + DR) లో 1/4 వంతు — గరిష్టంగా ₹16,00,000 వరకు చెల్లిస్తారు.',
  },
  {
    qEn: 'How much pension can be commuted at age 61?',
    qTe: '61 ఏళ్ల వయస్సులో ఎంత పెన్షన్ కమ్యూట్ చేసుకోవచ్చు?',
    aEn: 'Up to 40% of Basic Pension. Commutation uses the age-next-birthday factor (for retirement at 61, age next birthday is 62 → factor 8.093). Commuted portion restores after 15 years.',
    aTe: 'బేసిక్ పెన్షన్‌లో గరిష్టంగా 40% వరకు కమ్యూట్ చేసుకోవచ్చు. 61 ఏళ్లకు తదుపరి వయస్సు 62 → ఫ్యాక్టర్ 8.093. 15 ఏళ్ల తర్వాత పూర్తి పెన్షన్ పునరుద్ధరిస్తారు.',
  },
  {
    qEn: 'How is Family Pension computed?',
    qTe: 'ఫ్యామిలీ పెన్షన్ ఎలా లెక్కిస్తారు?',
    aEn: 'Ordinary Family Pension is 30% of last Basic Pay plus DR (minimum ₹9,500 basic). Enhanced Family Pension is 50% of last Basic Pay plus DR for the applicable initial period (up to 7 years as per rules).',
    aTe: 'సాధారణ ఫ్యామిలీ పెన్షన్ చివరి బేసిక్‌లో 30% + DR (కనీసం ₹9,500). మెరుగైన ఫ్యామిలీ పెన్షన్ 7 ఏళ్ల వరకు 50% + DR వస్తుంది.',
  },
];

export default function SalarySeoClient({ initialTab = 'payslip' }: { initialTab?: 'payslip' | 'pension' }) {
  const { lang } = useLanguage();
  const isPension = initialTab === 'pension';

  return (
    <main className="mx-auto max-w-[1440px] px-4 sm:px-6 py-6 space-y-6">
      <BackHomeButton />
      <AdSenseUnit slotId="workspace-top-ad" format="leaderboard" />
      <SalaryCalculatorSuite
        initialTab={initialTab}
        headingOverride={
          isPension
            ? { en: 'Pension Calculator', te: 'పెన్షన్ క్యాలిక్యులేటర్' }
            : undefined
        }
      />
      <AdSenseUnit slotId="workspace-mid-ad" format="in-feed" />

      {/* Practical Worked Example & Reference Tables (Rich Crawl Content) */}
      <section className="neu-raised rounded-3xl p-5 sm:p-6 space-y-5">
        {isPension ? (
          <div className="space-y-4">
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
              {lang === 'te'
                ? 'ఉదాహరణ పెన్షన్ లెక్క (బేసిక్ ₹72,850 • 33 ఏళ్ల సర్వీస్ • 61 ఏళ్లు)'
                : 'Worked Pension Example (Last Basic ₹72,850 • 33 Yrs • Age 61)'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {lang === 'te'
                ? 'రిటైర్మెంట్ సమయంలో చివరి బేసిక్ పే ₹72,850 మరియు DR 40.04% ఉన్న ఉద్యోగికి అంచనా ప్రయోజనాలు క్రింది విధంగా ఉంటాయి. ఖాళీ ట్రెజరీ ఆబ్జెక్షన్లు లేకుండా SR, కమ్యూటేషన్ ఫారమ్‌లు & నామినేషన్లు ముందుగానే సరిచూసుకోండి.'
                : 'For an employee retiring at age 61 with Last Basic Pay ₹72,850, 33 years qualifying service, and DR 40.04%, estimated statutory entitlements under Telangana Revised Pension Rules 1980 are shown below. Always verify final figures with your DDO, AG/Treasury PPO, and current G.O.s.'}
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-300 text-slate-700">
                    <th className="py-2 pr-4 font-extrabold">Component</th>
                    <th className="py-2 pr-4 font-extrabold">Formula</th>
                    <th className="py-2 font-extrabold text-right">Estimate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80 text-slate-700">
                  <tr><td className="py-2 pr-4 font-semibold">Basic Pension</td><td className="py-2 pr-4">50% × ₹72,850</td><td className="py-2 text-right font-bold">₹36,425 / mo</td></tr>
                  <tr><td className="py-2 pr-4 font-semibold">DR (40.04%)</td><td className="py-2 pr-4">40.04% × ₹36,425</td><td className="py-2 text-right font-bold">₹14,585 / mo</td></tr>
                  <tr><td className="py-2 pr-4 font-semibold">40% Commuted Part</td><td className="py-2 pr-4">40% × ₹36,425 (15 yrs)</td><td className="py-2 text-right font-bold">−₹14,570 / mo</td></tr>
                  <tr><td className="py-2 pr-4 font-semibold">NEHS Contribution (1.5%)</td><td className="py-2 pr-4">1.5% × ₹36,425 (G.O.Ms.No.79)</td><td className="py-2 text-right font-bold text-rose-700">−₹546 / mo</td></tr>
                  <tr><td className="py-2 pr-4 font-semibold">Commutation Lump Sum</td><td className="py-2 pr-4">₹14,570 × 12 × 8.093</td><td className="py-2 text-right font-bold text-emerald-800">₹14,14,980</td></tr>
                  <tr><td className="py-2 pr-4 font-semibold">Net Monthly Pension</td><td className="py-2 pr-4">Basic − Comm + DR − NEHS</td><td className="py-2 text-right font-extrabold text-slate-900">₹35,894 / mo</td></tr>
                  <tr><td className="py-2 pr-4 font-semibold">Retirement Gratuity (DCRG)</td><td className="py-2 pr-4">Capped at ₹16,00,000</td><td className="py-2 text-right font-bold text-emerald-800">₹16,00,000</td></tr>
                  <tr><td className="py-2 pr-4 font-semibold">Ordinary Family Pension</td><td className="py-2 pr-4">30% × ₹72,850 + DR</td><td className="py-2 text-right font-bold">₹30,606 / mo</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-600">
              {lang === 'te'
                ? '75 ఏళ్లు దాటిన పెన్షనర్లకు అదనపు పెన్షన్: 75–79 (15%), 80–84 (20%), 85–89 (25%), 90–94 (30%), 95–99 (35%), 100+ (50%).'
                : 'Additional Quantum of Pension in Telangana: Age 75–79 (+15%), 80–84 (+20%), 85–89 (+25%), 90–94 (+30%), 95–99 (+35%), and 100+ (+50%).'}
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="space-y-2">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                {lang === 'te'
                  ? 'ఉదాహరణ జీతం లెక్క (సీనియర్ అసిస్టెంట్ • బేసిక్ ₹45,960 • 17% HRA)'
                  : 'Worked Monthly Salary Example (Senior Assistant • Basic ₹45,960 • 17% HRA)'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {lang === 'te'
                  ? 'G.O.Ms.No.130 ప్రకారం 40.04% DA, 17% HRA (వరంగల్/కరీంనగర్/ఖమ్మం/నిజామాబాద్) మరియు CPS 10% ఉన్న సీనియర్ అసిస్టెంట్ నెలవారీ జీతం ఎలా తయారవుతుందో క్రింద చూడండి.'
                  : 'Below is a sample RPS 2020 payslip estimate for a Senior Assistant in a 17% HRA city (Warangal, Karimnagar, Khammam, Nizamabad) with 40.04% DA under G.O.Ms.No.130 and standard CPS deductions. Always reconcile against your actual IFMIS Form-47 payslip.'}
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-xs sm:text-sm text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-300 text-slate-700">
                      <th className="py-2 pr-4 font-extrabold">Earning / Deduction</th>
                      <th className="py-2 pr-4 font-extrabold">Rule</th>
                      <th className="py-2 font-extrabold text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/80 text-slate-700">
                    <tr><td className="py-2 pr-4 font-semibold">Basic Pay</td><td className="py-2 pr-4">RPS 2020 Stage</td><td className="py-2 text-right font-bold">₹45,960</td></tr>
                    <tr><td className="py-2 pr-4 font-semibold">Dearness Allowance (DA)</td><td className="py-2 pr-4">40.04% of Basic</td><td className="py-2 text-right font-bold">₹18,402</td></tr>
                    <tr><td className="py-2 pr-4 font-semibold">House Rent Allowance (HRA)</td><td className="py-2 pr-4">17% of Basic</td><td className="py-2 text-right font-bold">₹7,813</td></tr>
                    <tr className="bg-emerald-50/60"><td className="py-2 pr-4 font-extrabold text-emerald-900">Gross Monthly Pay</td><td className="py-2 pr-4">Basic + DA + HRA</td><td className="py-2 text-right font-extrabold text-emerald-900">₹72,175</td></tr>
                    <tr><td className="py-2 pr-4 font-semibold">CPS Employee Share</td><td className="py-2 pr-4">10% of (Basic + DA)</td><td className="py-2 text-right text-rose-700">−₹6,436</td></tr>
                    <tr><td className="py-2 pr-4 font-semibold">TSGLI + GIS + NEHS (1.5%)</td><td className="py-2 pr-4">₹1,000 + ₹60 + ₹689 (G.O.Ms.No.79)</td><td className="py-2 text-right text-rose-700">−₹1,749</td></tr>
                    <tr><td className="py-2 pr-4 font-semibold">Profession Tax (PT)</td><td className="py-2 pr-4">Gross &gt; ₹20,000</td><td className="py-2 text-right text-rose-700">−₹200</td></tr>
                    <tr className="bg-slate-900/5"><td className="py-2 pr-4 font-extrabold text-slate-900">Estimated Net Take-Home</td><td className="py-2 pr-4">Before IT TDS / Loans</td><td className="py-2 text-right font-extrabold text-slate-900">₹63,790</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2">
              <div className="neu-inset-sm rounded-2xl p-4 space-y-2">
                <h3 className="text-sm font-extrabold text-slate-900">
                  {lang === 'te' ? 'తెలంగాణ DA స్లాబ్‌ల చరిత్ర' : 'Recent Telangana DA Slabs (RPS 2020)'}
                </h3>
                <ul className="space-y-1 text-xs text-slate-700">
                  {TG_DA_SLABS.map((d) => (
                    <li key={d.ratePercent} className="font-semibold">• {d.label}</li>
                  ))}
                </ul>
              </div>
              <div className="neu-inset-sm rounded-2xl p-4 space-y-2">
                <h3 className="text-sm font-extrabold text-slate-900">
                  {lang === 'te' ? 'ప్రధాన కేడర్ల RPS 2020 స్కేల్' : 'Common Cadre Pay Scales (RPS 2020)'}
                </h3>
                <ul className="space-y-1 text-xs text-slate-700">
                  {TG_COMMON_CADRES.map((c) => (
                    <li key={c.cadre}>
                      <span className="font-bold">{lang === 'te' ? c.cadreTe : c.cadre}:</span> ₹{c.min.toLocaleString('en-IN')} – ₹{c.max.toLocaleString('en-IN')}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* UGC 2016 / 7th CPC Academic Pay Matrix Reference + Worked Example */}
            <div className="pt-4 border-t border-slate-300/60 space-y-3">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                {lang === 'te'
                  ? 'UGC 2016 / 7th CPC అకడమిక్ పే మ్యాట్రిక్స్ (లెక్చరర్లు & ప్రొఫెసర్లు)'
                  : 'UGC 2016 / 7th CPC Academic Pay Matrix (Lecturers & Professors)'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {lang === 'te'
                  ? 'డిగ్రీ కళాశాల లెక్చరర్లు, పాలిటెక్నిక్ అధ్యాపకులు, యూనివర్సిటీ అసిస్టెంట్/అసోసియేట్/ప్రొఫెసర్లు, లైబ్రేరియన్లు & PETలకు G.O.Ms.No.15 ప్రకారం UGC 2016 స్కేల్ వర్తిస్తుంది. G.O.Ms.No.130 (06.10.2026) ప్రకారం TG UGC DA 53% (ఉదా: Level 10 బేసిక్ ₹57,700, 53% DA ₹30,581, 24% HRA ₹13,848 → గ్రాస్ ₹1,02,129, NEHS ₹866 → అంచనా నెట్ ₹91,175).'
                  : 'For Telangana Degree College Lecturers, Polytechnic faculty, University Professors, Librarians & Physical Education Directors under G.O.Ms.No.15 (HE): TG UGC 2016 DA is 53% (G.O.Ms.No.130, Dt. 06.10.2026; Central 7th CPC ref: 63%). Worked Entry Asst. Professor example (Level 10, ₹57,700 Basic, 53% DA ₹30,581, 24% GHMC HRA ₹13,848): Gross ₹1,02,129 − CPS ₹8,828 − TSGLI/GIS ₹1,060 − NEHS 1.5% ₹866 − PT ₹200 = ₹91,175 estimated net.'}
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-xs sm:text-sm text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-300 text-slate-700">
                      <th className="py-2 pr-4 font-extrabold">Level</th>
                      <th className="py-2 pr-4 font-extrabold">Old AGP</th>
                      <th className="py-2 pr-4 font-extrabold">Designation</th>
                      <th className="py-2 font-extrabold text-right">Entry – Max Basic</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/80 text-slate-700">
                    {UGC_PAY_LEVELS.map((lv) => (
                      <tr key={lv.id}>
                        <td className="py-2 pr-4 font-extrabold text-slate-900">Level {lv.id}</td>
                        <td className="py-2 pr-4 text-slate-600">{lv.oldAgp}</td>
                        <td className="py-2 pr-4 font-semibold">{lang === 'te' ? lv.designationTe : lv.designationEn}</td>
                        <td className="py-2 text-right font-bold whitespace-nowrap">
                          ₹{lv.entryPay.toLocaleString('en-IN')} – ₹{lv.maxPay.toLocaleString('en-IN')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[11px] text-slate-600">
                <strong>UGC DA Progression:</strong> {UGC_DA_SLABS.map((d) => d.label).join(' • ')}
              </p>
            </div>
          </div>
        )}
      </section>

      <ToolFaqBlock
        titleEn={isPension ? 'Frequently Asked Questions — Telangana Pension Rules' : 'Frequently Asked Questions — Telangana Salary & DA'}
        titleTe={isPension ? 'సాధారణ ప్రశ్నలు — తెలంగాణ పెన్షన్ రూల్స్' : 'సాధారణ ప్రశ్నలు — తెలంగాణ జీతం & DA'}
        items={isPension ? PENSION_FAQS : SALARY_FAQS}
      />
      <AdSenseUnit slotId="workspace-bottom-ad" format="leaderboard" />
    </main>
  );
}
