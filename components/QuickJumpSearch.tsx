'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, ArrowRight, X } from 'lucide-react';
import type { HubTabId } from '@/components/PortalShell';
import { useLanguage } from '@/context/LanguageContext';

interface QuickJumpItem {
  id: string;
  tab?: HubTabId;
  href?: string;
  en: string;
  te: string;
  keywords: string;
}

const QUICK_JUMP_ITEMS: QuickJumpItem[] = [
  { id: 'salary', tab: 'tax-office', en: 'Salary & Payslip (RPS 2020 & UGC 2016)', te: 'జీతం & పే-స్లిప్ (RPS 2020 & UGC)', keywords: 'salary payslip basic da hra pt cps gpf tsgli gis gross net rps 2020 ugc 2016 7th cpc lecturer professor academic level 10 11 12 13a 14 15 57700 131400 144200' },
  { id: 'pension', tab: 'tax-office', en: 'Increment / DA / PRC & Pension', te: 'ఇంక్రిమెంట్ / PRC & పెన్షన్', keywords: 'increment prc fitment arrears pension gratuity dcrg commutation family pension 75' },
  { id: 'tax', tab: 'tax-office', en: 'Income Tax & Sections (80C / 80D)', te: 'ఆదాయపు పన్ను & సెక్షన్లు', keywords: 'income tax tds 80c 80d 80ccd 10e hra new regime old regime form 16' },
  { id: 'leave', tab: 'govt-letters', en: 'Leave Formats (CL, EL, Medical, CCL)', te: 'సెలవు దరఖాస్తులు (16 ఫార్మాట్లు)', keywords: 'leave cl el oh medical hpl maternity paternity ccl scl eol joining report noc sr' },
  { id: 'nehs-refund', tab: 'govt-letters', en: 'NEHS Double-Cut Refund Letter', te: 'NEHS డబుల్-కట్ రిఫండ్ లేఖ', keywords: 'nehs ehs refund double deduction go 79 spouse dual pension ddo sto update mobile' },
  { id: 'ifmis', tab: 'ifmis-tutorials', en: 'IFMIS Videos (62) & Slide Guides (16)', te: 'IFMIS వీడియోలు & గైడ్‌లు', keywords: 'ifmis video bill form 47 hoa esign treasury checklist ddo contingent works' },
  { id: 'typing', tab: 'typing', en: 'Typing Master (EN / తెలుగు)', te: 'టైపింగ్ మాస్టర్', keywords: 'typing speed wpm practice accuracy telugu english keyboard' },
  { id: 'manuals', tab: 'syllabus', en: 'Office Manuals (40) & Dept Tests (17)', te: 'ఆఫీస్ మాన్యువల్స్ & డిపార్ట్‌మెంటల్ టెస్ట్', keywords: 'manual pdf tgpsc departmental test code pc 008 141 financial code treasury code dom mcrhrd' },
  { id: 'tests', tab: 'tests', en: 'Mock Tests & Assignments', te: 'మాక్ టెస్ట్ & అసైన్‌మెంట్', keywords: 'mock test quiz assignment practice exam questions' },
  { id: 'nehs', tab: 'nehs-guide', en: 'NEHS 1.5% Guide & Hospital Finder', te: 'NEHS 1.5% గైడ్ & ఆసుపత్రులు', keywords: 'nehs ehs health card hospital pincode 500081 506001 nabh wellness room slab helpline 104 7042420033' },
  { id: 'go-hub', tab: 'go-desk', en: 'G.O. Hub, Objection Doctor & Glossary', te: 'G.O. హబ్, ఆబ్జెక్షన్లు & పదకోశం', keywords: 'go order 130 128 51 53 54 55 56 45 79 145 153 bill objection hoa lpc sr audit ddo calendar leave bridge glossary daily note' },
  { id: 'fr22b', tab: 'tax-office', en: 'FR 22-B Fixation, DA Ledger & CSV Diff', te: 'FR 22-B ఫిక్సేషన్ & DA లెడ్జర్', keywords: 'fr 22b promotion fixation dni option da arrear ledger csv diff salary drop' },
  { id: 'portals', href: '/portals', en: 'Official Telangana Portals Launchpad', te: 'అధికారిక తెలంగాణ పోర్టల్స్', keywords: 'portals official gov.in ifmis goir tgpsc ag ae treasury bhubharati meeseva tsgli nps protean digilocker' },
  { id: 'url-check', href: '/url-check', en: 'Local .gov.in URL Safety Checker', te: '.gov.in URL సేఫ్టీ చెకర్', keywords: 'url check scam fake link phishing apk shortener bit.ly whatsapp link verify safety' },
  { id: 'go-verify', href: '/go-verify', en: 'G.O. Citation Builder & Fake-Forward Check', te: 'G.O. తనిఖీ & ఫేక్ ఫార్వర్డ్ చెక్', keywords: 'go verify citation goir whatsapp forward fake order check number year' },
  { id: 'helplines', href: '/helplines', en: 'Helplines Triage & Escalation Ladder', te: 'హెల్ప్‌లైన్ ట్రయాజ్ & L1-L3 గైడ్', keywords: 'helpline call 104 7042420033 complaint escalation ddo sto dto dta gpf pension nehs rti' },
  { id: 'sources', href: '/sources', en: 'Sources Ledger & Freshness Audit', te: 'మూలాల పట్టిక & అప్‌డేట్ వివరాలు', keywords: 'sources ledger verified disclosure adsense cookies freshness links official' },
];

export default function QuickJumpSearch({
  onSelectTab,
}: {
  onSelectTab: (tab: HubTabId) => void;
}) {
  const { lang } = useLanguage();
  const [query, setQuery] = useState('');

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return QUICK_JUMP_ITEMS.filter(
      (item) =>
        item.en.toLowerCase().includes(q) ||
        item.te.toLowerCase().includes(q) ||
        item.keywords.includes(q)
    ).slice(0, 6);
  }, [query]);

  return (
    <div className="relative mb-1">
      <div className="relative">
        <Search
          className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={lang === 'te' ? 'త్వరిత శోధన...' : 'Quick jump...'}
          aria-label="Quick jump to tool or guide"
          className="neu-inset w-full rounded-xl pl-8 pr-7 py-2 text-[11px] font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear quick jump"
            className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-900 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {query.trim().length > 0 && (
        <div className="mt-1.5 rounded-2xl bg-white border border-slate-200 shadow-lg p-1.5 space-y-0.5 max-h-60 overflow-y-auto">
          {matches.length === 0 ? (
            <p className="px-2.5 py-2 text-[11px] text-slate-500">
              {lang === 'te' ? 'ఫలితాలు లేవు.' : 'No quick matches.'}
            </p>
          ) : (
            matches.map((item) =>
              item.href ? (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setQuery('')}
                  className="w-full flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-[11px] font-bold text-slate-800 hover:bg-emerald-50 hover:text-emerald-900 transition"
                >
                  <span className="truncate">{lang === 'te' ? item.te : item.en}</span>
                  <ArrowRight className="h-3 w-3 shrink-0 text-emerald-600" aria-hidden="true" />
                </Link>
              ) : (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (item.tab) onSelectTab(item.tab);
                    setQuery('');
                  }}
                  className="w-full flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-[11px] font-bold text-slate-800 hover:bg-emerald-50 hover:text-emerald-900 cursor-pointer transition"
                >
                  <span className="truncate">{lang === 'te' ? item.te : item.en}</span>
                  <ArrowRight className="h-3 w-3 shrink-0 text-emerald-600" aria-hidden="true" />
                </button>
              )
            )
          )}
        </div>
      )}
    </div>
  );
}
