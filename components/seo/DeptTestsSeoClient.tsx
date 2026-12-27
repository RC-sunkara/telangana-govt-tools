'use client';

import BackHomeButton from '@/components/layout/BackHomeButton';
import AdSenseUnit from '@/components/AdSenseUnit';
import SyllabusDownloadsHub from '@/components/SyllabusDownloadsHub';
import ToolFaqBlock, { type FaqItem } from '@/components/seo/ToolFaqBlock';

const DEPT_FAQS: FaqItem[] = [
  {
    qEn: 'How many office manuals and TGPSC tests are covered?',
    qTe: 'ఎన్ని ఆఫీస్ మాన్యువల్స్ & TGPSC టెస్ట్‌లు అందుబాటులో ఉన్నాయి?',
    aEn: '40 verified DTA Treasury & MCRHRD office manuals, 17 TGPSC Departmental Test sheets (paper codes PC-001 to 162), and 16 concise study guides — all readable online.',
    aTe: '40 DTA ట్రెజరీ & MCRHRD ఆఫీస్ మాన్యువల్స్, 17 TGPSC డిపార్ట్‌మెంటల్ టెస్ట్ షీట్లు (PC-001–162) & 16 స్టడీ గైడ్‌లు ఆన్‌లైన్‌లో చదవవచ్చు.',
  },
  {
    qEn: 'What is the difference between With Books and Without Books papers?',
    qTe: 'పుస్తకాలతో (With Books) vs పుస్తకాలు లేకుండా పరీక్షల మధ్య తేడా ఏమిటి?',
    aEn: 'In With Books papers, unannotated prescribed bare acts/manuals are allowed inside the exam hall (use the index & flag important chapters early). Use our Exam Mode filter to sort them immediately.',
    aTe: 'With Books పేపర్లలో గమనికలు లేని అధికారిక పుస్తకాలు అనుమతిస్తారు. మా Exam Mode ఫిల్టర్ ద్వారా వెంటనే వేరు చేసి చూడవచ్చు.',
  },
  {
    qEn: 'Can I read manuals without logging in?',
    qTe: 'లాగిన్ లేకుండా మాన్యువల్స్ చదవవచ్చా?',
    aEn: 'Yes. All 40 manuals, syllabus sheets, and quick-study rules open directly in Read-Only mode with zero sign-up.',
    aTe: 'అవును. లాగిన్ లేకుండానే అన్ని 40 మాన్యువల్స్ & గైడ్‌లు నేరుగా ఆన్‌లైన్‌లో చదవవచ్చు.',
  },
  {
    qEn: 'Where can I practice MCQs from these manuals?',
    qTe: 'ఈ మాన్యువల్స్ ఆధారంగా మాక్ టెస్ట్‌లు ఎక్కడ రాయాలి?',
    aEn: 'Return to the home hub and open the Tests & Assignments tab for 30 auto-shuffling PDF mock questions and 5 practical office case scenarios.',
    aTe: 'హోమ్ పేజీలోని Tests & Assignments ట్యాబ్‌లో ప్రతిసారి మారే 30 PDF మాక్ ప్రశ్నలు & 5 ఆఫీస్ కేస్ అసైన్‌మెంట్స్ రాయవచ్చు.',
  },
];

export default function DeptTestsSeoClient() {
  return (
    <main className="mx-auto max-w-[1440px] px-4 sm:px-6 py-6 space-y-6">
      <BackHomeButton />
      <AdSenseUnit slotId="workspace-top-ad" format="leaderboard" />
      <SyllabusDownloadsHub />
      <AdSenseUnit slotId="workspace-mid-ad" format="in-feed" />
      <ToolFaqBlock
        titleEn="TGPSC Departmental Tests & Office Manuals FAQs"
        titleTe="TGPSC డిపార్ట్‌మెంటల్ టెస్ట్ & మాన్యువల్స్ ప్రశ్నలు"
        items={DEPT_FAQS}
      />
      <AdSenseUnit slotId="workspace-bottom-ad" format="leaderboard" />
    </main>
  );
}
