'use client';

import Link from 'next/link';
import { BookOpen, ArrowRight, Clock } from 'lucide-react';
import BackHomeButton from '@/components/layout/BackHomeButton';
import AdSenseUnit from '@/components/AdSenseUnit';
import { ALL_IFMS_TUTORIALS } from '@/data/ifmsTutorials';
import { useLanguage } from '@/context/LanguageContext';

const CATEGORY_LABELS: Record<string, { en: string; te: string }> = {
  foundations: { en: 'IFMIS Basics & Setup', te: 'IFMIS ప్రాథమిక అంశాలు' },
  'salary-arrears': { en: 'Salary & Arrear Bills', te: 'జీతం & బకాయి బిల్లులు' },
  'retirement-heir': { en: 'Retirement, GPF & Legal Heir', te: 'రిటైర్‌మెంట్, GPF & వారసుల బిల్లులు' },
  'works-sanctions': { en: 'e-Sanction, Works & Reconciliation', te: 'e-Sanction, వర్క్స్ & రికన్సిలియేషన్' },
};

export default function GuidesHubClient() {
  const { lang } = useLanguage();

  return (
    <main className="mx-auto max-w-[1440px] px-4 sm:px-6 py-6 space-y-6">
      <BackHomeButton />
      <AdSenseUnit slotId="workspace-top-ad" format="leaderboard" />

      <header className="neu-raised rounded-3xl p-5 sm:p-7 space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          <span>{lang === 'te' ? '16 పూర్తి IFMIS గైడ్‌లు' : '16 Step-by-Step IFMIS Guides'}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          {lang === 'te'
            ? 'తెలంగాణ IFMIS బిల్లుల శిక్షణ గైడ్‌లు'
            : 'Telangana IFMIS Bill Preparation Guides'}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          {lang === 'te'
            ? 'Form-47 నెలవారీ జీతం బిల్లు, ఇంక్రిమెంట్ / పే ఫిక్సేషన్ బకాయిలు, e-Sign, EL ఎన్‌క్యాష్‌మెంట్, e-Pension, e-GPF, e-SR & వర్క్స్ బిల్లులపై సులువైన తెలుగు & ఇంగ్లీష్ దశలవారీ గైడ్‌లు. ట్రెజరీ ఆబ్జెక్షన్లు రాకుండా బిల్లు వేసే విధానం నేర్చుకోండి.'
            : 'Clear, step-by-step walkthroughs covering Form-47 salary bills, increment and pay-fixation arrears, e-Sign submission, final EL encashment, e-Pension, e-GPF, e-SR, e-Sanction, and Maker–Verifier–Approver workflows—written to help TG offices submit objection-free Treasury bills.'}
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {ALL_IFMS_TUTORIALS.map((t) => {
          const cat = CATEGORY_LABELS[t.category] ?? { en: t.category, te: t.category };
          return (
            <Link
              key={t.slug}
              href={`/tutorials/${t.slug}`}
              className="neu-raised rounded-2xl p-5 flex flex-col justify-between gap-3 hover:bg-white/70 transition border-l-4 border-emerald-600"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
                  <span className="rounded-md bg-slate-900 text-white px-2 py-0.5">
                    #{t.number} • {t.formCode}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.durationMin} min
                  </span>
                </div>
                <p className="text-[11px] font-bold text-emerald-700">
                  {lang === 'te' ? cat.te : cat.en} • {t.difficulty}
                </p>
                <h2 className="text-base font-extrabold text-slate-900 leading-snug">
                  {lang === 'te' ? t.title.te : t.title.en}
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {lang === 'te' ? t.summary.te : t.summary.en}
                </p>
              </div>
              <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between text-xs font-extrabold text-emerald-800">
                <span>{lang === 'te' ? 'గైడ్ చదవండి' : 'Open Full Guide'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </div>
            </Link>
          );
        })}
      </div>

      <AdSenseUnit slotId="workspace-bottom-ad" format="leaderboard" />
    </main>
  );
}
