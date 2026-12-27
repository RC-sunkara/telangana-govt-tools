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

const LEAVE_FAQS: FaqItem[] = [
  {
    qEn: 'Which leave applications are included here?',
    qTe: 'ఇక్కడ ఏయే సెలవు దరఖాస్తులు అందుబాటులో ఉన్నాయి?',
    aEn: '13 ready A4 Word (.docx) formats: Casual Leave (CL), Optional Holiday (OH), Earned Leave (EL), Surrender of EL (15/30 days), Medical / Commuted Leave, HPL, Maternity (180d), Paternity (15d), CCL, SCL, EOL, Passport NOC & SR Entry request.',
    aTe: '13 A4 Word (.docx) ఫార్మాట్లు: CL, OH, EL, EL సరెండర్, మెడికల్ లీవ్, HPL, మెటర్నిటీ (180 రోజులు), పెటర్నిటీ (15 రోజులు), CCL, SCL, EOL, పాస్‌పోర్ట్ NOC & SR ఎంట్రీ.',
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
            ? 'సెలవు దరఖాస్తుల ఫార్మాట్లు (13 A4 Word .docx)'
            : 'TG Govt Leave Applications — 13 Ready A4 Word (.docx) Formats'}
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          {lang === 'te'
            ? 'CL, OH, EL, సరెండర్, మెడికల్, HPL, మెటర్నిటీ, పెటర్నిటీ, CCL, SCL & EOL — AO రూల్ సూచనలతో ఉచిత .docx డౌన్‌లోడ్.'
            : 'Casual Leave, Optional Holiday, EL, Surrender, Medical, HPL, Maternity, Paternity, CCL, SCL, EOL & NOC formats with AO desk tips.'}
        </p>
      </div>
      <div className="neu-raised rounded-3xl p-5 sm:p-6">
        <ServiceLetterGenerator />
      </div>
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
