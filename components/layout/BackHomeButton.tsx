'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function BackHomeButton() {
  const router = useRouter();
  const { lang } = useLanguage();

  return (
    <button
      type="button"
      onClick={() => router.push('/')}
      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-800 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition cursor-pointer"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      <span>{lang === 'te' ? 'వర్క్‌స్పేస్‌కు తిరిగి' : 'Back to Workspace'}</span>
    </button>
  );
}
