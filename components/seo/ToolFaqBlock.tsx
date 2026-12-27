'use client';

import { HelpCircle } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export interface FaqItem {
  qEn: string;
  qTe: string;
  aEn: string;
  aTe: string;
}

export default function ToolFaqBlock({
  titleEn,
  titleTe,
  items,
}: {
  titleEn: string;
  titleTe: string;
  items: FaqItem[];
}) {
  const { lang } = useLanguage();

  return (
    <section className="neu-raised rounded-3xl p-5 sm:p-6 space-y-4">
      <div className="flex items-center gap-2">
        <HelpCircle className="h-5 w-5 text-emerald-700 shrink-0" aria-hidden="true" />
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
          {lang === 'te' ? titleTe : titleEn}
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {items.map((f) => (
          <article key={f.qEn} className="neu-inset-sm rounded-2xl p-4 space-y-1.5">
            <h3 className="text-sm font-extrabold text-slate-900">
              {lang === 'te' ? f.qTe : f.qEn}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {lang === 'te' ? f.aTe : f.aEn}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
