'use client';

import Link from 'next/link';
import { GOV_NEWS_TICKER_ITEMS, GovNewsItem } from '@/data/govNewsTicker';

const BADGE_STYLES: Record<GovNewsItem['badge'], string> = {
  'TG FINANCE G.O.': 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
  'DA / DR 40.04%': 'bg-amber-500/20 text-amber-300 border-amber-500/40',
  PENSIONERS: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
  'LEAVE / BILLS': 'bg-purple-500/20 text-purple-300 border-purple-500/40',
};

export default function GovNewsBanner() {
  const loopedItems = [...GOV_NEWS_TICKER_ITEMS, ...GOV_NEWS_TICKER_ITEMS];

  return (
    <div className="w-full bg-slate-950 text-white border-b border-slate-800 overflow-hidden select-none">
      <div className="max-w-7xl mx-auto flex items-center">
        {/* Fixed Left Label */}
        <div className="z-10 flex shrink-0 items-center gap-2 bg-red-600 px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider">
          <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
          <span>Telangana G.O. Live</span>
        </div>

        {/* Scrolling Ticker Track */}
        <div className="relative flex-1 overflow-hidden py-2 group">
          <div className="flex w-max animate-gov-marquee group-hover:[animation-play-state:paused]">
            {loopedItems.map((item, index) => (
              <div key={`${item.id}-${index}`} className="flex items-center gap-2.5 px-6 text-xs sm:text-sm whitespace-nowrap">
                <span className={`px-2 py-0.5 text-[10px] font-bold rounded border ${BADGE_STYLES[item.badge]}`}>
                  {item.badge}
                </span>
                <span className="text-slate-200 font-medium">{item.headline}</span>
                <Link
                  href={item.targetUrl}
                  className="text-amber-400 hover:text-amber-300 font-semibold underline underline-offset-2"
                >
                  {item.ctaLabel}
                </Link>
                <span className="text-slate-600 ml-3">|</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
