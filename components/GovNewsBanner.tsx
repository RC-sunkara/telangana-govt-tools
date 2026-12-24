'use client';

import { GOV_NEWS_TICKER_ITEMS, type GovNewsItem } from '@/data/govNewsTicker';
import { useLanguage } from '@/context/LanguageContext';

const BADGE_STYLES: Record<GovNewsItem['badge'], string> = {
  'IFMIS E-SIGN': 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40',
  'BILL TUTORIALS': 'bg-amber-500/20 text-amber-200 border-amber-400/40',
  'ANONYMOUS & FREE': 'bg-sky-500/20 text-sky-200 border-sky-400/40',
  'TG TREASURY': 'bg-teal-500/20 text-teal-200 border-teal-400/40',
};

/**
 * Pure informational scrolling ticker — NO hyperlinks anywhere.
 */
export default function GovNewsBanner() {
  const { lang } = useLanguage();
  const loopItems = [...GOV_NEWS_TICKER_ITEMS, ...GOV_NEWS_TICKER_ITEMS];

  return (
    <div
      className="no-print w-full bg-slate-950 text-slate-100 border-b border-slate-800 overflow-hidden"
      role="region"
      aria-label={lang === 'te' ? 'TG పోర్టల్ ముఖ్యాంశాలు' : 'TG Portal Highlights'}
    >
      <div className="flex items-center h-10">
        <div className="shrink-0 h-full flex items-center gap-2 px-3 sm:px-4 bg-emerald-700 text-white text-xs font-bold tracking-wider uppercase z-10 shadow-md">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-300 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-300" />
          </span>
          <span className="hidden sm:inline">
            {lang === 'te' ? 'TG అప్‌డేట్స్' : 'TG Updates'}
          </span>
          <span className="sm:hidden">TG</span>
        </div>

        <div className="relative flex-1 overflow-hidden">
          <div className="animate-marquee flex items-center gap-10 whitespace-nowrap py-2 hover:[animation-play-state:paused]">
            {loopItems.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="inline-flex items-center gap-2.5 text-xs sm:text-sm text-slate-100 shrink-0"
              >
                <span
                  className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold tracking-wide ${BADGE_STYLES[item.badge]}`}
                >
                  {item.badge}
                </span>
                <span>{lang === 'te' ? item.headlineTe : item.headlineEn}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
