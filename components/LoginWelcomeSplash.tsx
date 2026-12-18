'use client';

import { useEffect } from 'react';
import { getRespectfulTimeGreeting } from '@/lib/timeGreeting';
import { useLanguage } from '@/context/LanguageContext';

interface Props {
  visible: boolean;
  employeeName?: string;
  onDismiss: () => void;
}

export default function LoginWelcomeSplash({ visible, employeeName, onDismiss }: Props) {
  const { lang } = useLanguage();

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => {
      onDismiss();
    }, 1800);
    return () => clearTimeout(timer);
  }, [visible, onDismiss]);

  if (!visible) return null;
  const greeting = getRespectfulTimeGreeting(employeeName, lang);

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 backdrop-blur-[2px] px-4 pointer-events-none"
    >
      <div className="bg-white border-2 border-emerald-600 rounded-3xl px-7 py-6 shadow-2xl text-center max-w-sm w-full">
        <div className="text-5xl mb-2.5 leading-none select-none" aria-hidden="true">
          {greeting.gesture}
        </div>
        <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
          {greeting.headline}
        </h2>
        <p className="text-xs text-slate-600 mt-1 font-medium">{greeting.subtext}</p>
      </div>
    </div>
  );
}
