'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const { lang } = useLanguage();

  return (
    <footer className="no-print mt-10 pb-24 lg:pb-8 px-4 sm:px-6">
      <div className="mx-auto max-w-[1440px] border-t border-slate-300/70 pt-5 space-y-4 text-xs text-slate-600">
        <nav aria-label="Tool pages" className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
          {[
            { path: '/salary-calculator', en: 'Salary Calculator', te: 'సాలరీ క్యాలిక్యులేటర్' },
            { path: '/income-tax-calculator', en: 'Income Tax', te: 'ఆదాయపు పన్ను' },
            { path: '/pension-calculator', en: 'Pension', te: 'పెన్షన్' },
            { path: '/nehs-guide', en: 'NEHS Health Guide', te: 'NEHS హెల్త్ గైడ్' },
            { path: '/leave-applications', en: 'Leave Formats', te: 'సెలవు దరఖాస్తులు' },
            { path: '/departmental-tests', en: 'Dept Tests & Manuals', te: 'డిపార్ట్‌మెంటల్ టెస్ట్' },
            { path: '/guides', en: 'IFMIS Guides', te: 'IFMIS గైడ్‌లు' },
            { path: '/go-hub', en: 'G.O. Hub', te: 'G.O. హబ్' },
            { path: '/bill-objections', en: 'Bill Objections', te: 'బిల్ ఆబ్జెక్షన్లు' },
            { path: '/pay-fixation', en: 'FR 22-B / DA Ledger', te: 'FR 22-B / DA లెడ్జర్' },
            { path: '/portals', en: 'Official Portals', te: 'అధికారిక పోర్టల్స్' },
            { path: '/url-check', en: 'URL Safety Check', te: 'URL సేఫ్టీ చెక్' },
            { path: '/go-verify', en: 'G.O. Verify Helper', te: 'G.O. తనిఖీ సహాయకుడు' },
            { path: '/helplines', en: 'Helplines Triage', te: 'హెల్ప్‌లైన్ గైడ్' },
            { path: '/sources', en: 'Sources Ledger', te: 'మూలాల పట్టిక' },
            { path: '/typing-master', en: 'Typing Master', te: 'టైపింగ్ మాస్టర్' },
          ].map((tool) => (
            <Link
              key={tool.path}
              href={tool.path}
              className="rounded-lg bg-white/50 hover:bg-white px-3 py-1.5 min-h-[36px] inline-flex items-center text-xs font-semibold text-slate-700 border border-slate-200/80 transition"
            >
              {lang === 'te' ? tool.te : tool.en}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-center sm:text-left">
            {lang === 'te'
              ? '© 2026 TG Employee Services Hub (tgdesk.in) • ఉచితం • లాగిన్ లేదు • అధికారిక బిల్లుల కోసం: ifmis.telangana.gov.in'
              : '© 2026 TG Employee Services Hub (tgdesk.in) • Free & anonymous • Official bills: ifmis.telangana.gov.in'}
          </p>

          <nav aria-label="About and policies" className="flex flex-wrap items-center justify-center gap-2">
            {[
              { path: '/about', en: 'About', te: 'మా గురించి' },
              { path: '/contact', en: 'Contact', te: 'సంప్రదించండి' },
              { path: '/privacy-policy', en: 'Privacy', te: 'ప్రైవసీ' },
              { path: '/terms', en: 'Terms', te: 'నిబంధనలు' },
              { path: '/disclaimer', en: 'Disclaimer', te: 'గమనిక' },
            ].map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className="neu-btn rounded-lg px-3 py-1.5 min-h-[34px] inline-flex items-center text-xs font-semibold text-slate-700"
              >
                {lang === 'te' ? item.te : item.en}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
