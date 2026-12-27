'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  HeartPulse,
  ShieldCheck,
  Building2,
  PhoneCall,
  Users,
  FileText,
  Calculator,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import BackHomeButton from '@/components/layout/BackHomeButton';
import AdSenseUnit from '@/components/AdSenseUnit';
import ToolFaqBlock, { type FaqItem } from '@/components/seo/ToolFaqBlock';
import NehsHospitalFinder from '@/components/NehsHospitalFinder';
import {
  NEHS_GO_TIMELINE,
  NEHS_ROOM_SLABS,
  NEHS_WELLNESS_CENTRES,
  calcNehsMonthly,
} from '@/data/tgPayScaleData';
import { useLanguage } from '@/context/LanguageContext';

function fmtRs(n: number) {
  return `₹${Math.round(n).toLocaleString('en-IN')}`;
}

const NEHS_FAQS: FaqItem[] = [
  {
    qEn: 'How much is deducted monthly under the New Employees Health Scheme (NEHS)?',
    qTe: 'కొత్త NEHS కింద నెలవారీ ఎంత కట్ అవుతుంది?',
    aEn: 'Under G.O.Ms.No.79, Finance (TFR), Dt. 29.06.2026, 1.5% of Basic Pay (for employees) or 1.5% of Basic Pension (for service and family pensioners) is deducted monthly starting May 2026 salary (paid June 2026), with an equal 1.5% matching grant from the State Government.',
    aTe: 'G.O.Ms.No.79 (Dt. 29.06.2026) ప్రకారం మే 2026 జీతం (జూన్ 2026 చెల్లింపు) నుండి బేసిక్ పే లేదా బేసిక్ పెన్షన్‌లో 1.5% నెలవారీ కట్ అవుతుంది. ప్రభుత్వం కూడా అంతే 1.5% జమ చేస్తుంది.',
  },
  {
    qEn: 'What if both spouses are govt employees or I draw dual pensions?',
    qTe: 'దంపతులిద్దరూ ప్రభుత్వ ఉద్యోగులు లేదా రెండు పెన్షన్లు ఉంటే ఏమవుతుంది?',
    aEn: 'Only one 1.5% deduction applies per household in three cases: (1) both spouses are serving govt employees, (2) one is an employee and the other a pensioner, or (3) one pensioner draws both service & family pension. Submit the NEHS Double Deduction Refund request letter through your DDO/STO to stop and recover duplicate cuts.',
    aTe: '(1) దంపతులిద్దరూ ఉద్యోగులు, (2) ఒకరు ఉద్యోగి – ఒకరు పెన్షనర్, లేదా (3) ఒకే పెన్షనర్‌కు సర్వీస్ + ఫ్యామిలీ పెన్షన్ ఉన్నా ఒకేసారి 1.5% కట్ చేయాలి. అదనంగా కట్ అయితే DDO/STO ద్వారా రిఫండ్ దరఖాస్తు ఇవ్వండి.',
  },
  {
    qEn: 'What is the cashless coverage limit per illness?',
    qTe: 'ఒక్కో జబ్బుకు క్యాష్‌లెస్ వైద్య పరిమితి ఎంత?',
    aEn: 'Cashless treatment is provided up to ₹3 lakh per episode of illness with no limit on the number of episodes in a year. Guidelines stipulate that approved care cannot be denied even if expenses exceed ₹3 lakh for an episode.',
    aTe: 'ఒక్కో జబ్బుకు ₹3 లక్షల వరకు క్యాష్‌లెస్ వైద్యం లభిస్తుంది, ఏడాదికి ఎపిసోడ్‌ల పరిమితి లేదు. ₹3 లక్షలు దాటినా చికిత్స నిరాకరించకూడదని నిబంధనలు చెబుతున్నాయి.',
  },
  {
    qEn: 'How do I fix the "Contact DDO/STO" error on nehs.telangana.gov.in?',
    qTe: 'nehs.telangana.gov.in లో "Contact DDO/STO" ఎర్రర్ వస్తే ఏం చేయాలి?',
    aEn: 'This appears when your mobile number, family members, or payroll mapping is missing or mismatched in IFMIS/Treasury. Active employees should request their DDO (and pensioners their STO) to update master data; once synced, you can download the digital card using OTP or password login.',
    aTe: 'IFMIS / ట్రెజరీలో మొబైల్ నంబర్ లేదా కుటుంబ వివరాలు అప్‌డేట్ కాకపోతే ఈ ఎర్రర్ వస్తుంది. ఉద్యోగులు DDO ను, పెన్షనర్లు STO ను సంప్రదించి అప్‌డేట్ చేయించుకుంటే డిజిటల్ కార్డ్ డౌన్‌లోడ్ అవుతుంది.',
  },
  {
    qEn: 'Is reimbursement allowed at non-empanelled private hospitals?',
    qTe: 'నెట్‌వర్క్‌లో లేని ప్రైవేట్ ఆసుపత్రిలో రీయింబర్స్‌మెంట్ వస్తుందా?',
    aEn: 'NEHS moves away from routine paper reimbursements toward cashless treatment at empanelled network hospitals (114 Govt + ~800–950+ private, dynamically updated). Non-empanelled private claims are generally restricted except under rare extraordinary emergency approvals by EHCT.',
    aTe: 'NEHS ప్రధానంగా ఎంప్యానెల్ చేసిన ఆసుపత్రులలో క్యాష్‌లెస్ వైద్యానికే ప్రాధాన్యత ఇస్తుంది. నెట్‌వర్క్ బయటి క్లెయిమ్‌లు ప్రత్యేక అత్యవసర పరిస్థితులలో ట్రస్ట్ పరిశీలనకే పరిమితం.',
  },
  {
    qEn: 'How accurate is the PIN code hospital finder on this page?',
    qTe: 'ఈ పేజీలోని పిన్ కోడ్ ఆసుపత్రి ఫైండర్ ఎంత ఖచ్చితమైనది?',
    aEn: 'It is a free, browser-side support guide only. Postal prefixes (500xxx–509xxx) map to Telangana districts and Wellness Centres locally, and institutional records (when loaded) come from EHCT public lists with personal phone numbers removed. Because empanelment changes dynamically, always confirm live status on nehs.telangana.gov.in or call 104 / 7042420033 (Press 5) before non-emergency admission.',
    aTe: 'ఇది ఉచిత సహాయక గైడ్ మాత్రమే. 500xxx–509xxx పిన్ ప్రిఫిక్స్‌లను స్థానికంగా జిల్లాలు & వెల్‌నెస్ సెంటర్లకు మ్యాప్ చేస్తుంది. ఎంప్యానెల్‌మెంట్ ఎప్పుడైనా మారవచ్చు కాబట్టి చికిత్సకు ముందు nehs.telangana.gov.in లేదా 104 / 7042420033 (Press 5) లో తప్పకుండా నిర్ధారించుకోండి.',
  },
];

export default function NehsGuideClient({ embedded = false }: { embedded?: boolean } = {}) {
  const { lang } = useLanguage();
  const [role, setRole] = useState<'employee' | 'pensioner'>('employee');
  const [basic, setBasic] = useState(45960);
  const [exempt, setExempt] = useState(false);
  const [slabIdx, setSlabIdx] = useState<number>(1); // Slab B default

  const monthlyDed = calcNehsMonthly(basic, exempt);
  const annualDed = monthlyDed * 12;
  const govtMatchMonthly = exempt ? 0 : calcNehsMonthly(basic, false);
  const selectedSlab = NEHS_ROOM_SLABS[slabIdx] ?? NEHS_ROOM_SLABS[1];

  const Wrapper = embedded ? 'div' : 'main';
  const wrapperClass = embedded ? 'space-y-6' : 'mx-auto max-w-[1440px] px-4 sm:px-6 py-6 space-y-6';

  return (
    <Wrapper className={wrapperClass}>
      {!embedded && <BackHomeButton />}
      {!embedded && <AdSenseUnit slotId="workspace-top-ad" format="leaderboard" />}

      {/* Header */}
      <header className="neu-raised rounded-3xl p-5 sm:p-7 space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 text-emerald-900 px-3 py-1 text-[11px] font-extrabold">
          <HeartPulse className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {lang === 'te' ? '2026 NEHS మార్గదర్శకం • nehs.telangana.gov.in' : '2026 NEHS Guide • Official Portal: nehs.telangana.gov.in'}
          </span>
        </div>
        <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
          {lang === 'te'
            ? 'తెలంగాణ కొత్త ఉద్యోగుల ఆరోగ్య పథకం (NEHS) — పూర్తి గైడ్'
            : 'Telangana New Employees Health Scheme (NEHS) — Complete 2026 Guide'}
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed">
          {lang === 'te'
            ? 'Employee Health Care Trust (EHCT) ఆధ్వర్యంలో అమలవుతున్న కొత్త 1.5% NEHS నిబంధనలు, ₹3 లక్షల క్యాష్‌లెస్ వైద్యం, గది అర్హత, దంపతుల డబుల్-కట్ రిఫండ్ & "Contact DDO/STO" పరిష్కారాలు ఒకే చోట. లాగిన్ అవసరం లేదు.'
            : 'Everything Telangana state employees and pensioners need about NEHS under the Employee Health Care Trust (EHCT): G.O.Ms.No.79 1.5% contribution, single-cut double-deduction refund rules, ₹3L/episode cashless care, room entitlement slabs, dependent rules, and digital health card troubleshooting. 100% anonymous.'}
        </p>

        {/* Key Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          {[
            {
              val: '1.5%',
              labelEn: 'Basic Pay / Pension (+1.5% Govt)',
              labelTe: 'బేసిక్ పే / పెన్షన్ (+1.5% ప్రభుత్వం)',
            },
            {
              val: '₹3 Lakh',
              labelEn: 'Per Episode • Unlimited Episodes',
              labelTe: 'ఒక్కో ఎపిసోడ్‌కు • అపరిమిత ఎపిసోడ్‌లు',
            },
            {
              val: '1,816+',
              labelEn: 'Approved Medical & Surgical Packages',
              labelTe: 'ఆమోదించిన మెడికల్ & సర్జికల్ ప్యాకేజీలు',
            },
            {
              val: '114 + ~800–950+',
              labelEn: 'Govt + Private Hospitals (live list)',
              labelTe: 'ప్రభుత్వ + ప్రైవేట్ నెట్‌వర్క్ ఆసుపత్రులు',
            },
          ].map((m) => (
            <div key={m.val} className="neu-inset-sm rounded-2xl p-3.5 space-y-0.5">
              <p className="text-lg sm:text-xl font-extrabold text-emerald-800">{m.val}</p>
              <p className="text-[11px] font-semibold text-slate-600">{lang === 'te' ? m.labelTe : m.labelEn}</p>
            </div>
          ))}
        </div>
      </header>

      {/* Interactive NEHS Quick Checker */}
      <section className="neu-raised rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Calculator className="h-5 w-5 text-emerald-700" aria-hidden="true" />
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
              {lang === 'te'
                ? '1.5% NEHS వాటా & ఆసుపత్రి గది అర్హత త్వరిత లెక్క'
                : 'NEHS 1.5% Contribution & Room Eligibility Quick Checker'}
            </h2>
          </div>
          <div className="inline-flex rounded-xl bg-slate-200/70 p-1 text-xs font-bold">
            {([
              { id: 'employee', en: 'Serving Employee', te: 'ఉద్యోగి' },
              { id: 'pensioner', en: 'Pensioner', te: 'పెన్షనర్' },
            ] as const).map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  setRole(r.id);
                  setBasic(r.id === 'employee' ? 45960 : 36425);
                }}
                className={`rounded-lg px-3 py-1.5 cursor-pointer transition ${
                  role === r.id ? 'bg-slate-900 text-white' : 'text-slate-700'
                }`}
              >
                {lang === 'te' ? r.te : r.en}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start text-xs sm:text-sm">
          <div className="space-y-3">
            <label className="block">
              <span className="font-bold text-slate-700">
                {role === 'employee'
                  ? (lang === 'te' ? 'ప్రస్తుత బేసిక్ పే (₹)' : 'Current Basic Pay (₹)')
                  : (lang === 'te' ? 'బేసిక్ పెన్షన్ (₹)' : 'Basic Pension (₹)')}
              </span>
              <input
                type="number"
                value={basic}
                onChange={(e) => setBasic(Math.max(0, Number(e.target.value) || 0))}
                className="neu-inset mt-1 w-full rounded-xl px-3 py-2.5 min-h-[42px] text-sm font-bold"
              />
            </label>

            <label className="block">
              <span className="font-bold text-slate-700">
                {lang === 'te'
                  ? 'RPS పే గ్రేడ్ (పెన్షనర్లకు రిటైర్ అయిన పోస్టు)'
                  : 'RPS Pay Grade (post retired from for pensioners)'}
              </span>
              <select
                value={slabIdx}
                onChange={(e) => setSlabIdx(Number(e.target.value))}
                className="neu-inset mt-1 w-full rounded-xl px-3 py-2.5 min-h-[42px] text-sm font-semibold"
              >
                {NEHS_ROOM_SLABS.map((s, i) => (
                  <option key={s.id} value={i}>
                    {`Slab ${s.id} — ${s.gradesLabel}`}
                  </option>
                ))}
              </select>
            </label>

            <label className="inline-flex items-center gap-2 font-bold text-slate-700 cursor-pointer text-xs">
              <input
                type="checkbox"
                checked={exempt}
                onChange={(e) => setExempt(e.target.checked)}
                className="h-4 w-4 accent-emerald-600 cursor-pointer"
              />
              <span>
                {lang === 'te'
                  ? 'మినహాయింపు (దంపతులు / డ్యూయల్ పెన్షన్ సింగిల్-కట్)'
                  : 'Exempt (Spouse / Dual Pension Single-Cut Rule)'}
              </span>
            </label>
          </div>

          <div className="bg-slate-900 text-white rounded-2xl p-4 space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
              {lang === 'te' ? 'నెలవారీ NEHS తగ్గింపు (G.O.Ms.No.79)' : 'Monthly NEHS Deduction (G.O.Ms.No.79)'}
            </p>
            <p className="text-3xl font-extrabold">{fmtRs(monthlyDed)}<span className="text-sm font-semibold text-slate-300"> / mo</span></p>
            <p className="text-xs text-slate-300">
              {exempt
                ? (lang === 'te' ? 'మరొక ఖాతా నుండి కట్ అవుతున్నందున ₹0.' : '₹0 — covered under spouse or primary pension source.')
                : `${lang === 'te' ? 'ఏడాదికి' : 'Annual'}: ${fmtRs(annualDed)} • ${lang === 'te' ? 'ప్రభుత్వ వాటా' : 'Govt Match'}: ${fmtRs(govtMatchMonthly)}/mo`}
            </p>
            {!exempt && (
              <p className="text-[11px] text-emerald-200 font-semibold">
                {lang === 'te'
                  ? `పాత పన్ను విధానం Sec 80D కింద ${fmtRs(annualDed)}/ఏడాది చూపవచ్చు.`
                  : `Old Tax Regime Sec 80D eligible: ${fmtRs(annualDed)}/yr`}
              </p>
            )}
          </div>

          <div className="neu-inset-sm rounded-2xl p-4 space-y-1.5">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-sky-800">
              {`Slab ${selectedSlab.id} • ${selectedSlab.gradesLabel}`}
            </p>
            <p className="text-xl font-extrabold text-slate-900">
              {lang === 'te' ? selectedSlab.wardTe : selectedSlab.wardEn}
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              {lang === 'te' ? selectedSlab.noteTe : selectedSlab.noteEn}
            </p>
          </div>
        </div>
      </section>

      <NehsHospitalFinder />

      {!embedded && <AdSenseUnit slotId="workspace-mid-ad" format="in-feed" />}

      {/* 2026 G.O. Timeline */}
      <section className="neu-raised rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-emerald-700" aria-hidden="true" />
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
            {lang === 'te' ? 'ముఖ్యమైన NEHS ప్రభుత్వ ఉత్తర్వులు (G.O.s)' : 'Key NEHS Government Orders (G.O. Timeline)'}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-300 text-slate-700">
                <th className="py-2 pr-4 font-extrabold">G.O. Number</th>
                <th className="py-2 pr-4 font-extrabold">Date</th>
                <th className="py-2 pr-4 font-extrabold">Dept</th>
                <th className="py-2 font-extrabold">Summary</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/80 text-slate-700">
              {NEHS_GO_TIMELINE.map((g) => (
                <tr key={g.go}>
                  <td className="py-2.5 pr-4 font-extrabold text-slate-900 whitespace-nowrap">{g.go}</td>
                  <td className="py-2.5 pr-4 whitespace-nowrap font-semibold">{g.date}</td>
                  <td className="py-2.5 pr-4 whitespace-nowrap text-emerald-800 font-bold">{g.dept}</td>
                  <td className="py-2.5">{lang === 'te' ? g.summaryTe : g.summaryEn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Dependent Eligibility & Single-Cut Protection */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <section className="neu-raised rounded-3xl p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-sky-700" aria-hidden="true" />
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
              {lang === 'te' ? 'కుటుంబ సభ్యుల (Dependents) అర్హత' : 'Eligible Family Dependents'}
            </h2>
          </div>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
            {[
              {
                en: 'Spouse: One legally wedded wife (male employee/pensioner) or husband (female employee/pensioner).',
                te: 'భార్య/భర్త: పురుష ఉద్యోగికి చట్టబద్ధమైన ఒక భార్య లేదా మహిళా ఉద్యోగికి భర్త.',
              },
              {
                en: 'Parents: Either biological OR adoptive parents (not both), financially dependent without independent regular income.',
                te: 'తల్లిదండ్రులు: జన్మనిచ్చిన లేదా దత్తత తీసుకున్న తల్లిదండ్రులు (ఇద్దరిలో ఒక జత మాత్రమే), ఆర్థికంగా ఆధారపడి ఉండాలి.',
              },
              {
                en: 'Sons: Unemployed and fully dependent sons up to age 25 years.',
                te: 'కుమారులు: 25 ఏళ్ల వయస్సు వరకు నిరుద్యోగులు & ఆధారపడి ఉన్న కుమారులు.',
              },
              {
                en: 'Daughters: Unmarried, widowed, divorced, or deserted daughters who remain unemployed.',
                te: 'కుమార్తెలు: అవివాహిత, వితంతువు, విడాకులు పొందిన లేదా విడిచిపెట్టిన, నిరుద్యోగ కుమార్తెలు.',
              },
              {
                en: 'Disabled Children: Any age if permanently disabled & unfit for employment (with valid certificate).',
                te: 'దివ్యాంగ పిల్లలు: శాశ్వత వైకల్యం ఉన్న పిల్లలకు వయోపరిమితి లేదు (సర్టిఫికెట్ తప్పనిసరి).',
              },
            ].map((row, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{lang === 'te' ? row.te : row.en}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="neu-raised rounded-3xl p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-amber-600" aria-hidden="true" />
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
              {lang === 'te' ? 'డబుల్ కట్ నివారణ & రిఫండ్ (G.O.Ms.No.79)' : 'Double-Deduction Prevention & Refund'}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {lang === 'te'
              ? 'ఈ 3 పరిస్థితులలో ఒకేసారి 1.5% NEHS కట్ ఉండాలి. పొరపాటున రెండుసార్లు కట్ అయితే DDO/STO ద్వారా IFMIS రిఫండ్ దరఖాస్తు ఇవ్వవచ్చు:'
              : 'Deduction must be restricted to only ONE source in these three overlapping cases. If already deducted twice, apply via DDO/STO for IFMIS refund:'}
          </p>
          <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-slate-800 font-semibold">
            <li>{lang === 'te' ? 'దంపతులిద్దరూ రాష్ట్ర ప్రభుత్వ ఉద్యోగులు అయినప్పుడు' : 'Both spouses are state government employees'}</li>
            <li>{lang === 'te' ? 'ఒకరు ఉద్యోగి మరియు మరొకరు పెన్షనర్ అయినప్పుడు' : 'One spouse is an employee and the other a pensioner'}</li>
            <li>{lang === 'te' ? 'ఒకే పెన్షనర్ సర్వీస్ పెన్షన్ & ఫ్యామిలీ పెన్షన్ రెండూ తీసుకుంటున్నప్పుడు' : 'One pensioner draws both service & family pension'}</li>
          </ol>
          <div className="neu-inset-sm rounded-2xl p-3 text-xs text-slate-600 space-y-1">
            <p className="font-bold text-slate-900">
              {lang === 'te' ? 'జత చేయాల్సిన పత్రాలు:' : 'Required Refund Documents:'}
            </p>
            <p>
              {lang === 'te'
                ? 'పే-స్లిప్‌లు/పెన్షన్ స్లిప్‌లు, జీవిత భాగస్వామి ID / రెండవ PPO కాపీ, DDO/STO ధృవీకరించిన SR ఎక్స్ట్రాక్ట్.'
                : 'Salary/pension slips showing duplicate cuts, spouse ID or second PPO proof, and DDO/STO certified SR extract.'}
            </p>
          </div>
        </section>
      </div>

      {/* How-To & Helplines */}
      <section className="neu-raised rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-emerald-700" aria-hidden="true" />
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
            {lang === 'te'
              ? 'NEHS పోర్టల్ సేవలు & ముఖ్య హెల్ప్‌లైన్‌లు'
              : 'Portal How-To Guide & Official Helplines'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
          <div className="neu-inset-sm rounded-2xl p-4 space-y-1.5">
            <h3 className="font-extrabold text-slate-900">
              {lang === 'te' ? '1. డిజిటల్ హెల్త్ కార్డ్ డౌన్‌లోడ్' : '1. Download Digital Health Card'}
            </h3>
            <p className="text-slate-600 leading-relaxed">
              {lang === 'te'
                ? 'nehs.telangana.gov.in లో Employee/Pensioner Login ఎంచుకుని Employee ID లేదా PPO ID తో OTP / Password ద్వారా లాగిన్ అయి PDF కార్డ్ డౌన్‌లోడ్ చేయండి.'
                : 'Visit nehs.telangana.gov.in → Employee/Pensioner Login → sign in with Employee ID or PPO ID (Password or OTP) → view family cards and download PDF.'}
            </p>
          </div>
          <div className="neu-inset-sm rounded-2xl p-4 space-y-1.5">
            <h3 className="font-extrabold text-slate-900">
              {lang === 'te' ? '2. ఎమర్జెన్సీ అడ్మిషన్ (48 గంటల రూల్)' : '2. Emergency Admission (48-Hr Rule)'}
            </h3>
            <p className="text-slate-600 leading-relaxed">
              {lang === 'te'
                ? 'అత్యవసర పరిస్థితిలో రిఫరల్ లేకుండానే నెట్‌వర్క్ ఆసుపత్రిలో చేరవచ్చు. 48 గంటల్లో EHCT కి సమాచారం ఇవ్వాలి. ప్యాకేజీలో మందులు/ఇంప్లాంట్లు ఉచితంగా ఉంటాయి.'
                : 'Walk directly into any empanelled network hospital without referral during emergencies. Intimate EHCT within 48 hours; medicines, consumables & implants are included in approved packages.'}
            </p>
          </div>
          <div className="neu-inset-sm rounded-2xl p-4 space-y-1.5">
            <h3 className="font-extrabold text-slate-900 flex items-center gap-1.5">
              <PhoneCall className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              <span>{lang === 'te' ? '3. హెల్ప్‌లైన్ & ఫిర్యాదులు' : '3. Helplines & Grievances'}</span>
            </h3>
            <p className="text-slate-600 leading-relaxed">
              {lang === 'te'
                ? 'IFMIS / NEHS టెక్నికల్ సహాయం: 7042420033 (Press 5). జనరల్ హెల్త్ స్కీమ్ హెల్ప్‌లైన్: 104. పోర్టల్ లాగిన్ లోపల "Raise Grievance" ఉపయోగించండి.'
                : 'IFMIS / NEHS Technical Support: 7042420033 (Press 5). General Health Helpline: 104. Track complaints inside Employee Login → "Raise Grievance".'}
            </p>
          </div>
        </div>

        {/* Wellness Centres */}
        <div className="pt-2 space-y-2">
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-sky-700" aria-hidden="true" />
            <h3 className="text-sm font-extrabold text-slate-900">
              {lang === 'te'
                ? '12 కార్యనిర్వహణ Wellness Centres (OP & దీర్ఘకాలిక మందులు)'
                : '12 Operational Wellness Centres (OP & Chronic Care)'}
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {NEHS_WELLNESS_CENTRES.map((city) => (
              <span
                key={city}
                className="rounded-lg bg-white/70 border border-slate-200/80 px-2.5 py-1 text-xs font-semibold text-slate-700"
              >
                {city}
              </span>
            ))}
          </div>
          <p className="text-[11px] text-slate-500">
            {lang === 'te'
              ? 'చిరునామాలు, మెడికల్ ఆఫీసర్ నంబర్లు & కొత్త కేంద్రాల వివరాల కోసం nehs.telangana.gov.in చూడండి.'
              : 'Live addresses, medical officer contacts, and newly added centres/hospitals update dynamically on nehs.telangana.gov.in.'}
          </p>
        </div>

        {/* Internal Cross-Links */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-300/60">
          {[
            { href: '/salary-calculator', en: 'Open Salary Calculator', te: 'సాలరీ క్యాలిక్యులేటర్' },
            { href: '/pension-calculator', en: 'Open Pension Calculator', te: 'పెన్షన్ క్యాలిక్యులేటర్' },
            { href: '/leave-applications', en: 'NEHS Refund & DDO Letter Formats', te: 'NEHS రిఫండ్ & DDO లెటర్లు' },
            { href: '/income-tax-calculator', en: 'Sec 80D Tax Calculator', te: 'Sec 80D టాక్స్ క్యాలిక్యులేటర్' },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="neu-btn rounded-xl px-3.5 py-2 text-xs font-extrabold text-emerald-800 inline-flex items-center"
            >
              {lang === 'te' ? item.te : item.en}
            </Link>
          ))}
        </div>
      </section>

      <ToolFaqBlock
        titleEn="Frequently Asked Questions — Telangana NEHS (2026)"
        titleTe="సాధారణ ప్రశ్నలు — తెలంగాణ NEHS (2026)"
        items={NEHS_FAQS}
      />
      {!embedded && <AdSenseUnit slotId="workspace-bottom-ad" format="leaderboard" />}
    </Wrapper>
  );
}
