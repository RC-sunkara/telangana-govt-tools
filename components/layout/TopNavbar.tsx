'use client';

import { useRouter } from 'next/navigation';
import { Building2, Globe } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

/**
 * Clean minimal 60px header — Rebranded to TG Employee Services Hub.
 * Zero clutter, zero hyperlinks.
 */
export default function TopNavbar() {
  const { lang, toggleLang } = useLanguage();
  const router = useRouter();

  return (
    <header className="no-print sticky top-0 z-40 w-full bg-[#edf1f6]/95 backdrop-blur border-b border-white/80 shadow-[0_2px_10px_rgba(163,177,198,0.22)]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 h-[60px] flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => router.push('/')}
          className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
        >
          <span className="neu-btn-slate flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-emerald-400">
            <Building2 className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="text-sm sm:text-base font-extrabold tracking-tight text-slate-900 truncate">
            {lang === 'te' ? 'TG ఉద్యోగుల సేవల హబ్' : 'TG Employee Services Hub'}
          </span>
        </button>

        <button
          type="button"
          onClick={toggleLang}
          className="neu-btn inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold text-slate-900 min-h-[40px] cursor-pointer shrink-0"
          aria-label={lang === 'en' ? 'Switch language to Telugu' : 'Switch language to English'}
        >
          <Globe className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
          <span>{lang === 'en' ? 'తెలుగు' : 'English'}</span>
        </button>
      </div>
    </header>
  );
}
