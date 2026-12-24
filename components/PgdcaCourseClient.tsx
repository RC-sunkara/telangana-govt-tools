'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import PgdcaCourseHub from '@/components/PgdcaCourseHub';
import AdSenseUnit from '@/components/AdSenseUnit';
import { useLanguage } from '@/context/LanguageContext';

export default function PgdcaCourseClient() {
  const { lang } = useLanguage();
  const router = useRouter();

  return (
    <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => router.push('/')}
          className="neu-btn inline-flex items-center gap-2 rounded-2xl px-4 py-2 min-h-[44px] text-sm font-bold text-slate-800 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{lang === 'te' ? 'హోమ్‌కు తిరిగి' : 'Back to Workspace'}</span>
        </button>
        <span className="neu-inset-sm rounded-full px-3.5 py-1.5 text-xs font-bold text-emerald-800">
          {lang === 'te' ? 'ఉచిత స్వీయ శిక్షణ • లాగిన్ లేదు' : 'Free Self-Training • Zero Login'}
        </span>
      </div>

      <AdSenseUnit slotId="pgdca-top-leaderboard" format="leaderboard" />
      <PgdcaCourseHub />
      <AdSenseUnit slotId="pgdca-bottom-rectangle" format="rectangle" />
    </div>
  );
}
