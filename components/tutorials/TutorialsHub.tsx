'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  Play,
  ArrowUpRight,
  Clock,
  FileSpreadsheet,
  Compass,
  X,
  Presentation,
} from 'lucide-react';
import {
  ALL_IFMS_TUTORIALS,
  BILL_TYPE_FINDER,
  TUTORIAL_CATEGORIES,
  TutorialCategory,
  IfmsTutorial,
} from '@/data/ifmsTutorials';
import { useLanguage } from '@/context/LanguageContext';
import { getVideoForTutorial } from '@/data/vimeoCatalog';
import TutorialPresentation from './TutorialPresentation';

const DIFFICULTY_STYLES: Record<IfmsTutorial['difficulty'], string> = {
  Beginner: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Intermediate: 'bg-amber-50 text-amber-800 border-amber-200',
  Advanced: 'bg-rose-50 text-rose-700 border-rose-200',
};

export default function TutorialsHub() {
  const { lang } = useLanguage();
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState<TutorialCategory | 'all'>('all');
  const [query, setQuery] = useState('');
  const [activeDeckSlug, setActiveDeckSlug] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_IFMS_TUTORIALS.filter((item) => {
      const catOk = activeCategory === 'all' || item.category === activeCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        item.title.en.toLowerCase().includes(q) ||
        item.title.te.toLowerCase().includes(q) ||
        item.summary.en.toLowerCase().includes(q) ||
        item.summary.te.toLowerCase().includes(q) ||
        item.formCode.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, query]);

  const activeDeck = useMemo(
    () => ALL_IFMS_TUTORIALS.find((t) => t.slug === activeDeckSlug) ?? null,
    [activeDeckSlug]
  );

  const handleOpenDeck = (slug: string) => {
    setActiveDeckSlug(slug);
    window.setTimeout(() => {
      document.getElementById('inline-presentation-stage')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 60);
  };

  return (
    <div className="space-y-8">
      {/* Inline Presentation Stage */}
      {activeDeck && (
        <section
          id="inline-presentation-stage"
          className="neu-raised rounded-2xl border-2 border-emerald-500/50 p-4 sm:p-6 space-y-4 scroll-mt-24"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 text-sm font-bold text-emerald-800">
              <Presentation className="h-4 w-4" aria-hidden="true" />
              <span>{lang === 'te' ? 'ఇంటరాక్టివ్ ప్రెజెంటేషన్ మోడ్' : 'Now Presenting'}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => router.push(`/tutorials/${activeDeck.slug}`)}
                className="neu-btn inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors min-h-[38px] cursor-pointer"
              >
                <span>{lang === 'te' ? 'ప్రత్యేక పేజీ' : 'Full Page View'}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setActiveDeckSlug(null)}
                className="neu-btn-slate inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold min-h-[38px] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'te' ? 'మూసివేయండి' : 'Close'}</span>
              </button>
            </div>
          </div>
          <TutorialPresentation
            key={activeDeck.slug}
            tutorial={activeDeck}
            relatedVideo={getVideoForTutorial(activeDeck.slug) ?? null}
          />
        </section>
      )}

      {/* Quick Bill-Type Finder */}
      <section className="neu-raised rounded-2xl p-5 sm:p-6">
        <div className="flex items-center gap-2.5 mb-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
              {lang === 'te'
                ? 'త్వరిత బిల్-టైప్ ఫైండర్ (మీ అవసరాన్ని ఎంచుకోండి)'
                : 'Quick Bill-Type Finder'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              {lang === 'te'
                ? 'ఏ బిల్లు వేయాలో సందేహంగా ఉందా? పరిస్థితిని క్లిక్ చేసి వెంటనే ప్రెజెంటేషన్ చూడండి.'
                : 'Not sure which IFMIS bill to pick? Tap your scenario to jump straight into the right slide deck.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {BILL_TYPE_FINDER.map((opt) => (
            <button
              key={opt.slug}
              type="button"
              onClick={() => handleOpenDeck(opt.slug)}
              className="neu-raised-sm group text-left rounded-xl p-3 hover:border-emerald-500 transition-colors min-h-[44px] cursor-pointer"
            >
              <div className="text-xs font-bold text-slate-900 group-hover:text-emerald-900 leading-snug">
                {lang === 'te' ? opt.situationTe : opt.situationEn}
              </div>
              <div className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                <span>{opt.billType}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Search & Category Filters */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between">
          <div className="relative flex-1 max-w-xl">
            <Search
              className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === 'te'
                  ? 'శోధించండి: Form-47, e-Sign, AAS, Legal Heir, Works, Pension...'
                  : 'Search decks: Form-47, e-Sign, AAS, Legal Heir, Works, Pension...'
              }
              className="neu-inset w-full rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/30 min-h-[44px]"
            />
          </div>
          <div className="text-sm font-semibold text-slate-600">
            {lang === 'te'
              ? `${filtered.length} / ${ALL_IFMS_TUTORIALS.length} ప్రెజెంటేషన్‌లు`
              : `Showing ${filtered.length} of ${ALL_IFMS_TUTORIALS.length} presentations`}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {TUTORIAL_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-colors min-h-[44px] cursor-pointer ${
                  active
                    ? 'neu-btn-slate text-white'
                    : 'neu-chip text-slate-800'
                }`}
              >
                {lang === 'te' ? cat.labelTe : cat.labelEn}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tutorials Grid (Zero Hyperlinks) */}
      {filtered.length === 0 ? (
        <div className="neu-raised rounded-2xl p-10 text-center text-slate-700">
          <p className="text-base font-bold text-slate-800">
            {lang === 'te' ? 'సరిపోయే ట్యుటోరియల్స్ కనిపించలేదు.' : 'No matching presentations found.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveCategory('all');
            }}
            className="neu-btn-emerald mt-3 inline-flex items-center rounded-xl px-4 py-2 text-sm font-bold min-h-[44px] cursor-pointer"
          >
            {lang === 'te' ? 'ఫిల్టర్లు క్లియర్ చేయండి' : 'Clear Filters'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <article
              key={item.slug}
              className="neu-raised flex flex-col justify-between rounded-2xl p-5 hover:border-emerald-400 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-extrabold text-white">
                    {item.number}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[11px] font-bold ${DIFFICULTY_STYLES[item.difficulty]}`}
                    >
                      {item.difficulty}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500 font-medium">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.durationMin}m
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                    {lang === 'te' ? item.title.te : item.title.en}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {lang === 'te' ? item.summary.te : item.summary.en}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 pt-1 text-xs font-semibold text-slate-600">
                  <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-emerald-800">
                    <FileSpreadsheet className="h-3 w-3" aria-hidden="true" />
                    {item.formCode}
                  </span>
                  <span className="neu-inset-sm rounded-md px-2 py-0.5 text-slate-800">
                    {item.slides.length} {lang === 'te' ? 'స్లైడ్‌లు' : 'slides'}
                  </span>
                  <span className="rounded-md bg-amber-50 border border-amber-200 px-2 py-0.5 text-amber-800">
                    {item.role}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => handleOpenDeck(item.slug)}
                  className="neu-btn-emerald flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-bold transition-colors min-h-[44px] cursor-pointer"
                >
                  <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{lang === 'te' ? 'ఇక్కడే చూడండి' : 'Present Here'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => router.push(`/tutorials/${item.slug}`)}
                  className="neu-btn inline-flex items-center justify-center gap-1 rounded-xl px-3 py-2.5 text-sm font-bold text-slate-800 transition-colors min-h-[44px] cursor-pointer"
                  title={lang === 'te' ? 'ప్రత్యేక పేజీలో తెరవండి' : 'Open full page'}
                >
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only">Open {item.title.en}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
