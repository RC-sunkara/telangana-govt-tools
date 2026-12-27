'use client';

import { useRouter } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const { lang } = useLanguage();
  const router = useRouter();

  return (
    <footer className="no-print mt-10 pb-24 lg:pb-8 px-4 sm:px-6">
      <div className="mx-auto max-w-[1440px] border-t border-slate-300/70 pt-5 space-y-4 text-xs text-slate-600">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
          {[
            { path: '/salary-calculator', en: 'Salary Calculator', te: 'సాలరీ క్యాలిక్యులేటర్' },
            { path: '/income-tax-calculator', en: 'Income Tax', te: 'ఆదాయపు పన్ను' },
            { path: '/pension-calculator', en: 'Pension', te: 'పెన్షన్' },
            { path: '/leave-applications', en: 'Leave Formats', te: 'సెలవు దరఖాస్తులు' },
            { path: '/departmental-tests', en: 'Dept Tests & Manuals', te: 'డిపార్ట్‌మెంటల్ టెస్ట్' },
            { path: '/typing-master', en: 'Typing Master', te: 'టైపింగ్ మాస్టర్' },
          ].map((tool) => (
            <button
              key={tool.path}
              type="button"
              onClick={() => router.push(tool.path)}
              className="rounded-lg bg-white/50 hover:bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 cursor-pointer border border-slate-200/80"
            >
              {lang === 'te' ? tool.te : tool.en}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-center sm:text-left">
          {lang === 'te'
            ? '© 2026 TG Employee Services Hub (tgdesk.in) • ఉచితం • లాగిన్ లేదు • అధికారిక బిల్లుల కోసం: ifmis.telangana.gov.in'
            : '© 2026 TG Employee Services Hub (tgdesk.in) • Free & anonymous • Official bills: ifmis.telangana.gov.in'}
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
      </div>
    </footer>
  );
}
