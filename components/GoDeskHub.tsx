'use client';

import { useState } from 'react';
import { Scale, FileWarning, Sparkles } from 'lucide-react';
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

      {subTab === 'go' && <GoIntelligenceHub embedded />}
      {subTab === 'objections' && <BillObjectionDoctor />}
      {subTab === 'daily' && <DailyEngagementHub />}
    </div>
  );
}
