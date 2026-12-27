'use client';

import { useRouter } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const { lang } = useLanguage();
  const router = useRouter();

  return (
    <footer className="no-print mt-10 pb-24 lg:pb-8 px-4 sm:px-6">
      <div className="mx-auto max-w-[1440px] border-t border-slate-300/70 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
        <p className="text-center sm:text-left">
          {lang === 'te'
            ? '© 2026 TG Employee Services Hub • ఉచితం • లాగిన్ లేదు • అధికారిక బిల్లుల కోసం: ifmis.telangana.gov.in'
            : '© 2026 TG Employee Services Hub • Free & anonymous • Official bills: ifmis.telangana.gov.in'}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {[
            { path: '/about', en: 'About', te: 'మా గురించి' },
            { path: '/contact', en: 'Contact', te: 'సంప్రదించండి' },
            { path: '/privacy-policy', en: 'Privacy', te: 'ప్రైవసీ' },
            { path: '/terms', en: 'Terms', te: 'నిబంధనలు' },
            { path: '/disclaimer', en: 'Disclaimer', te: 'గమనిక' },
          ].map((item) => (
            <button
              key={item.path}
              type="button"
              onClick={() => router.push(item.path)}
              className="neu-btn rounded-lg px-3 py-1.5 min-h-[34px] text-xs font-semibold text-slate-700 cursor-pointer"
            >
              {lang === 'te' ? item.te : item.en}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}
