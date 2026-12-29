'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Scale, FileWarning, Sparkles, ExternalLink, ShieldCheck, SearchCheck, PhoneCall, BookMarked } from 'lucide-react';
import GoIntelligenceHub from '@/components/GoIntelligenceHub';
import BillObjectionDoctor from '@/components/BillObjectionDoctor';
import DailyEngagementHub from '@/components/DailyEngagementHub';
import { useLanguage } from '@/context/LanguageContext';

export type GoDeskSubTab = 'go' | 'objections' | 'daily';

export default function GoDeskHub({
  initialTab = 'go',
}: {
  initialTab?: GoDeskSubTab;
} = {}) {
  const { lang } = useLanguage();
  const [subTab, setSubTab] = useState<GoDeskSubTab>(initialTab);

  const tabs: { id: GoDeskSubTab; icon: typeof Scale; en: string; te: string }[] = [
    { id: 'go', icon: Scale, en: 'G.O. Intelligence Hub (14)', te: 'G.O. సమాచార కేంద్రం (14)' },
    { id: 'objections', icon: FileWarning, en: 'Bill Return Doctor & Checklists (10)', te: 'బిల్ రిటర్న్ డాక్టర్ & చెక్‌లిస్ట్‌లు (10)' },
    { id: 'daily', icon: Sparkles, en: 'Daily Note, SR Audit, Calendar & Glossary', te: 'డైలీ నోట్, SR ఆడిట్, క్యాలెండర్ & పదకోశం' },
  ];

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
          {lang === 'te' ? 'G.O. హబ్ & ఆఫీస్ డెస్క్ టూల్స్' : 'G.O. Hub & Office Desk Tools'}
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          {lang === 'te'
            ? 'పూర్తిగా అనామకం (లాగిన్/వ్యక్తిగత వివరాలు లేవు) — ధృవీకరించిన G.O. సారాంశాలు, ట్రెజరీ ఆబ్జెక్షన్ పరిష్కారాలు, SR ఆడిట్ & తెలుగు పదకోశం.'
            : '100% anonymous (zero login, zero personal details stored) — plain-language G.O. summaries, Treasury objection fixes, 10 bill checklists, SR self-audit, daily rule note & glossary.'}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = subTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              aria-pressed={active}
              onClick={() => setSubTab(t.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 min-h-[42px] text-xs sm:text-sm font-bold cursor-pointer ${
                active ? 'neu-btn-emerald' : 'neu-btn text-slate-800'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{lang === 'te' ? t.te : t.en}</span>
            </button>
          );
        })}
      </div>

      <nav
        aria-label={lang === 'te' ? 'అధికారిక పోర్టల్ మరియు భద్రతా లింకులు' : 'Official directory and safety tools'}
        className="flex flex-wrap items-center gap-2 rounded-2xl border border-emerald-200/70 bg-emerald-50/50 p-2.5"
      >
        <span className="px-2 text-[11px] font-bold uppercase tracking-wide text-emerald-900">
          {lang === 'te' ? 'డైరెక్టరీ & భద్రత:' : 'Directory & Safety:'}
        </span>
        {[
          { href: '/portals', icon: ExternalLink, en: 'Official Portals', te: 'అధికారిక పోర్టల్స్' },
          { href: '/url-check', icon: ShieldCheck, en: 'URL Safety Check', te: 'URL సేఫ్టీ చెక్' },
          { href: '/go-verify', icon: SearchCheck, en: 'G.O. Verify Helper', te: 'G.O. తనిఖీ' },
          { href: '/helplines', icon: PhoneCall, en: 'Helplines Triage', te: 'హెల్ప్‌లైన్ గైడ్' },
          { href: '/sources', icon: BookMarked, en: 'Sources Ledger', te: 'మూలాల పట్టిక' },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 min-h-[36px] text-xs font-bold text-slate-800 border border-slate-200 hover:border-emerald-400 hover:text-emerald-900 transition"
            >
              <Icon className="h-3.5 w-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
              <span>{lang === 'te' ? item.te : item.en}</span>
            </Link>
          );
        })}
      </nav>

      {subTab === 'go' && <GoIntelligenceHub embedded />}
      {subTab === 'objections' && <BillObjectionDoctor />}
      {subTab === 'daily' && <DailyEngagementHub />}
    </div>
  );
}
