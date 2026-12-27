'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { useRouter } from 'next/navigation';
import { Building2, Globe } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

type FontScaleKey = 'sm' | 'md' | 'lg';
const SCALE_PCT: Record<FontScaleKey, string> = { sm: '94%', md: '100%', lg: '112%' };
const SCALE_STORAGE_KEY = 'tg_font_scale_v1';
const scaleListeners = new Set<() => void>();

function subscribeScale(cb: () => void) {
  scaleListeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === SCALE_STORAGE_KEY) cb();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    scaleListeners.delete(cb);
    window.removeEventListener('storage', onStorage);
  };
}
function getScaleSnapshot(): FontScaleKey {
  try {
    const s = window.localStorage.getItem(SCALE_STORAGE_KEY);
    return s === 'sm' || s === 'lg' ? s : 'md';
  } catch {
    return 'md';
  }
}
function getScaleServerSnapshot(): FontScaleKey {
  return 'md';
}

/**
 * Clean minimal 60px header — Rebranded to TG Employee Services Hub.
 * Includes pensioner-friendly A- / A / A+ font size toggle & EN / తెలుగు switcher.
 */
export default function TopNavbar() {
  const { lang, toggleLang } = useLanguage();
  const router = useRouter();
  const fontScale = useSyncExternalStore(subscribeScale, getScaleSnapshot, getScaleServerSnapshot);

  useEffect(() => {
    document.documentElement.style.fontSize = SCALE_PCT[fontScale];
  }, [fontScale]);

  const applyScale = (next: FontScaleKey) => {
    try {
      window.localStorage.setItem(SCALE_STORAGE_KEY, next);
    } catch {}
    scaleListeners.forEach((fn) => fn());
  };

  return (
    <header className="no-print sticky top-0 z-40 w-full bg-[#edf1f6]/95 backdrop-blur border-b border-white/80 shadow-[0_2px_10px_rgba(163,177,198,0.22)]">
      <div className="mx-auto max-w-[1440px] px-3 sm:px-6 h-[60px] flex items-center justify-between gap-2">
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

        <div className="flex items-center gap-2 shrink-0">
          {/* Pensioner-friendly Font Scale Toggle */}
          <div
            role="group"
            aria-label={lang === 'te' ? 'అక్షర పరిమాణం' : 'Text size'}
            className="hidden sm:inline-flex items-center rounded-xl bg-slate-200/75 p-0.5 text-[11px] font-extrabold"
          >
            {([
              { id: 'sm', label: 'A-' },
              { id: 'md', label: 'A' },
              { id: 'lg', label: 'A+' },
            ] as const).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => applyScale(btn.id)}
                aria-pressed={fontScale === btn.id}
                className={`rounded-lg px-2 py-1.5 min-h-[32px] cursor-pointer transition ${
                  fontScale === btn.id
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-700 hover:bg-white/70'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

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
      </div>
    </header>
  );
}
