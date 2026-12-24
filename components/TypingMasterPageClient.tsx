'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import TypingMasterArena from '@/components/TypingMasterArena';
import AdSenseUnit from '@/components/AdSenseUnit';
import { useLanguage } from '@/context/LanguageContext';

export default function TypingMasterPageClient() {
  const { lang } = useLanguage();
  const router = useRouter();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => router.push('/')}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 min-h-[44px] text-sm font-bold text-slate-800 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{lang === 'te' ? 'పోర్టల్ హోమ్‌కు తిరిగి' : 'Back to Workspace'}</span>
        </button>
        <span className="inline-flex items-center rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-800">
          {lang === 'te' ? 'రోజువారీ ఉచిత ప్రాక్టీస్ • లాగిన్ లేదు' : '100% Free & Anonymous Daily Practice'}
        </span>
      </div>

      <AdSenseUnit slotId="typing-master-top" format="leaderboard" />
      <TypingMasterArena />
      <AdSenseUnit slotId="typing-master-mid" format="in-feed" />
      <AdSenseUnit slotId="typing-master-bottom" format="rectangle" />
    </div>
  );
}
