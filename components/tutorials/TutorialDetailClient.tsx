'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { IfmsTutorial } from '@/data/ifmsTutorialTypes';
import TutorialPresentation from '@/components/tutorials/TutorialPresentation';
import AdSenseUnit from '@/components/AdSenseUnit';
import { getVideoForTutorial } from '@/data/vimeoCatalog';
import { useLanguage } from '@/context/LanguageContext';

interface TutorialDetailClientProps {
  tutorial: IfmsTutorial;
  totalDecks: number;
  prevTutorial: Pick<IfmsTutorial, 'slug' | 'number' | 'title'> | null;
  nextTutorial: Pick<IfmsTutorial, 'slug' | 'number' | 'title'> | null;
}

export default function TutorialDetailClient({
  tutorial,
  totalDecks,
  prevTutorial,
  nextTutorial,
}: TutorialDetailClientProps) {
  const { lang } = useLanguage();
  const router = useRouter();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => router.push('/')}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-800 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-colors min-h-[44px] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{lang === 'te' ? 'వర్క్‌స్పేస్‌కు తిరిగి' : 'Back to Workspace'}</span>
        </button>
        <span className="text-xs font-semibold text-slate-500">
          Deck {tutorial.number} / {totalDecks} •{' '}
          {lang === 'te' ? '100% ఉచితం & అనామకం' : '100% Free & Anonymous'}
        </span>
      </div>

      <TutorialPresentation
        key={tutorial.slug}
        tutorial={tutorial}
        relatedVideo={getVideoForTutorial(tutorial.slug) ?? null}
      />

      <AdSenseUnit slotId="tutorial-detail-bottom" format="in-feed" />

      <nav
        aria-label="Adjacent presentations"
        className="no-print grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2"
      >
        {prevTutorial ? (
          <button
            type="button"
            onClick={() => router.push(`/tutorials/${prevTutorial.slug}`)}
            className="flex items-center gap-3 text-left rounded-2xl border border-slate-200 bg-white p-4 shadow-sm hover:border-emerald-500 transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5 text-emerald-600 shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <div className="text-xs font-bold uppercase text-slate-500">
                {lang === 'te' ? `మునుపటి డెక్ (${prevTutorial.number})` : `Previous Deck (${prevTutorial.number})`}
              </div>
              <div className="text-sm font-extrabold text-slate-900 truncate">
                {lang === 'te' ? prevTutorial.title.te : prevTutorial.title.en}
              </div>
            </div>
          </button>
        ) : (
          <div />
        )}

        {nextTutorial ? (
          <button
            type="button"
            onClick={() => router.push(`/tutorials/${nextTutorial.slug}`)}
            className="flex items-center justify-end gap-3 text-right rounded-2xl border border-slate-200 bg-white p-4 shadow-sm hover:border-emerald-500 transition-colors cursor-pointer"
          >
            <div className="min-w-0">
              <div className="text-xs font-bold uppercase text-slate-500">
                {lang === 'te' ? `తదుపరి డెక్ (${nextTutorial.number})` : `Next Deck (${nextTutorial.number})`}
              </div>
              <div className="text-sm font-extrabold text-slate-900 truncate">
                {lang === 'te' ? nextTutorial.title.te : nextTutorial.title.en}
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-emerald-600 shrink-0" aria-hidden="true" />
          </button>
        ) : (
          <div />
        )}
      </nav>
    </div>
  );
}
