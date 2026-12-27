'use client';

import dynamic from 'next/dynamic';
import BackHomeButton from '@/components/layout/BackHomeButton';
import AdSenseUnit from '@/components/AdSenseUnit';
import ToolFaqBlock, { type FaqItem } from '@/components/seo/ToolFaqBlock';
import { useLanguage } from '@/context/LanguageContext';

const ServiceLetterGenerator = dynamic(
  () => import('@/components/ServiceLetterGenerator'),
  {
    ssr: false,
    loading: () => (
      <div className="neu-raised rounded-2xl p-8 text-center text-sm text-slate-600">
        Loading Leave Application Builder…
      </div>
    ),
  }
);

const LEAVE_RULES_ROWS = [
  ['Casual Leave (CL)', '15 / yr (20 women)', 'Max 7 days stretch incl. holidays; not combined with EL/HPL.'],
  ['Optional Holiday (OH)', '5 / yr (State list)', 'Can be prefixed/suffixed with CL or public holidays.'],
  ['Earned Leave (EL)', '30 / yr (15 per half-yr)', 'Accumulates up to 300 days; encashable on retirement.'],
  ['Surrender of EL', '15 or 30 days', 'As per G.O./fiscal year eligibility; SR entry mandatory.'],
  ['Half Pay Leave (HPL)', '20 / yr', 'Earned per completed year of service; medical or private affairs.'],
  ['Medical / Commuted Leave', 'Against HPL (2:1)', 'Requires Medical Certificate (apply) & Fitness Certificate (rejoin).'],
  ['Joining Report', 'After Medical / EL', 'Mandatory before salary release; attach original Fitness Certificate.'],
  ['Maternity Leave', '180 days', 'Up to 2 surviving children; attach medical certificate.'],
  ['Paternity Leave', '15 days', 'Within 6 months of childbirth (up to 2 surviving children).'],
  ['Child Care Leave (CCL)', '180 days in service', 'Subject to TG eligibility & sanction rules; up to child age 18.'],
  ['Special Casual Leave (SCL)', 'As per event', 'Family planning, blood donation, sports, elections, etc.'],
  ['Extraordinary Leave (EOL)', 'Loss of pay', 'When no other leave stands at credit; verify increment effect.'],
  ['NEHS Double-Cut Refund', 'G.O.Ms.No.79', 'Stop duplicate 1.5% NEHS cut & claim IFMIS refund (both spouses / dual pension).'],
  ['NEHS DDO / STO Update', 'Health Card Fix', 'Update mobile or dependent details in IFMIS to clear "Contact DDO/STO".'],
];

const LEAVE_FAQS: FaqItem[] = [
  {
    qEn: 'Which leave applications are included here?',
    qTe: 'ఇక్కడ ఏయే సెలవు దరఖాస్తులు అందుబాటులో ఉన్నాయి?',
    aEn: '16 ready A4 Word (.docx) formats: Casual Leave (CL), Optional Holiday (OH), Earned Leave (EL), Surrender of EL (15/30 days), Medical / Commuted Leave, HPL, Joining Report, Maternity (180d), Paternity (15d), CCL, SCL, EOL, Passport NOC, SR Entry, NEHS Double-Deduction Refund & NEHS DDO/STO Data Update.',
    aTe: '16 A4 Word (.docx) ఫార్మాట్లు: CL, OH, EL, EL సరెండర్, మెడికల్ లీవ్, HPL, జాయినింగ్ రిపోర్ట్, మెటర్నిటీ, పెటర్నిటీ, CCL, SCL, EOL, పాస్‌పోర్ట్ NOC, SR ఎంట్రీ, NEHS డబుల్ కట్ రిఫండ్ & NEHS DDO/STO అప్‌డేట్.',
  },
  {
    qEn: 'What documents are needed for Medical / Commuted Leave?',
    qTe: 'మెడికల్ లీవ్‌కు ఏ పత్రాలు జత చేయాలి?',
    aEn: 'Attach a Medical Certificate from an authorized doctor while applying, and a Medical Fitness Certificate + Joining Report when rejoining duty.',
    aTe: 'దరఖాస్తుతో మెడికల్ సర్టిఫికెట్, డ్యూటీలో చేరేటప్పుడు ఫిట్‌నెస్ సర్టిఫికెట్ & జాయినింగ్ రిపోర్ట్ జత చేయాలి.',
  },
  {
    qEn: 'Are my typed employee details saved anywhere?',
    qTe: 'నేను టైప్ చేసిన వివరాలు ఎక్కడైనా సేవ్ అవుతాయా?',
    aEn: 'No. Every .docx file is generated strictly inside your browser memory—no login, no database, zero tracking.',
    aTe: 'కాదు. .docx ఫైల్ మీ బ్రౌజర్‌లోనే తయారవుతుంది — ఎక్కడా సేవ్ కాదు.',
  },
  {
    qEn: 'Can I edit the downloaded Word file before printing?',
    qTe: 'డౌన్‌లోడ్ చేసిన Word ఫైల్‌ను ప్రింట్ ముందు మార్చుకోవచ్చా?',
    aEn: 'Yes. It downloads in standard A4 ISO layout ready to open and tweak in MS Word, LibreOffice, or Google Docs.',
    aTe: 'అవును. MS Word, LibreOffice లేదా Google Docs లో సులువుగా ఎడిట్ చేసి ప్రింట్ తీసుకోవచ్చు.',
  },
];

export default function LeaveSeoClient() {
  const { lang } = useLanguage();

  return (
    <main className="mx-auto max-w-[1440px] px-4 sm:px-6 py-6 space-y-6">
      <BackHomeButton />
      <AdSenseUnit slotId="workspace-top-ad" format="leaderboard" />
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
          {lang === 'te'
            ? 'సెలవు & NEHS దరఖాస్తుల ఫార్మాట్లు (16 A4 Word .docx)'
            : 'TG Govt Leave & NEHS Letters — 16 Ready A4 Word (.docx) Formats'}
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          {lang === 'te'
            ? 'CL, OH, EL, సరెండర్, మెడికల్, HPL, జాయినింగ్ రిపోర్ట్, మెటర్నిటీ, పెటర్నిటీ, CCL, SCL, EOL, NEHS రిఫండ్ & DDO/STO అప్‌డేట్.'
            : 'Casual Leave, Optional Holiday, EL, Surrender, Medical, HPL, Joining Report, Maternity, Paternity, CCL, SCL, EOL, NOC & NEHS refund/update formats.'}
        </p>
      </div>
      <div className="neu-raised rounded-3xl p-5 sm:p-6">
        <ServiceLetterGenerator />
      </div>

      {/* Comprehensive Leave Rules Reference Table */}
      <section className="neu-raised rounded-3xl p-5 sm:p-6 space-y-4">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
          {lang === 'te'
            ? 'తెలంగాణ ప్రభుత్వ సెలవు అర్హత & జత చేయాల్సిన పత్రాలు'
            : 'Telangana Leave Eligibility & Required Enclosures Quick Table'}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          {lang === 'te'
            ? 'బిల్లులు లేదా సర్వీస్ రిజిస్టర్ (SR) ఎంట్రీలో ఆలస్యం రాకుండా, దరఖాస్తుతో పాటు సరైన సర్టిఫికెట్లు జత చేయడం చాలా ముఖ్యం. ట్రెజరీలో ఎక్కువగా ఆబ్జెక్షన్ వచ్చేది మెడికల్/EL తర్వాత జాయినింగ్ రిపోర్ట్ & ఫిట్‌నెస్ సర్టిఫికెట్ లేకపోవడం వల్లే.'
            : 'Keep your Service Register leave account updated and submit the exact supporting document with each leave letter. In Telangana Treasury practice, the most frequent objection on leave/pay bills is a missing Joining Report or original Medical Fitness Certificate after Medical or Commuted Leave.'}
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-300 text-slate-700">
                <th className="py-2 pr-4 font-extrabold">Leave Type</th>
                <th className="py-2 pr-4 font-extrabold">Standard Limit</th>
                <th className="py-2 font-extrabold">Key Desk Rule / Enclosure</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/80 text-slate-700">
              {LEAVE_RULES_ROWS.map(([type, limit, note]) => (
                <tr key={type}>
                  <td className="py-2 pr-4 font-semibold whitespace-nowrap">{type}</td>
                  <td className="py-2 pr-4 font-bold text-emerald-800 whitespace-nowrap">{limit}</td>
                  <td className="py-2">{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <AdSenseUnit slotId="workspace-mid-ad" format="in-feed" />
      <ToolFaqBlock
        titleEn="Leave Rules & Application FAQs"
        titleTe="సెలవు నియమాలు & సాధారణ ప్రశ్నలు"
        items={LEAVE_FAQS}
      />
      <AdSenseUnit slotId="workspace-bottom-ad" format="leaderboard" />
    </main>
  );
}
