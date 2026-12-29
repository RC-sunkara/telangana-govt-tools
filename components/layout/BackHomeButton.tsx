'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function BackHomeButton() {
  const { lang } = useLanguage();

  return (
    <Link
      href="/"
      className="neu-btn inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold text-slate-800 hover:text-emerald-900"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      <span>{lang === 'te' ? 'వర్క్‌స్పేస్‌కు తిరిగి' : 'Back to Workspace'}</span>
    </Link>
  );
}
