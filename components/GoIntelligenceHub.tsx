'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Clipboard,
  ExternalLink,
  FilterX,
  Search,
  ShieldAlert,
} from 'lucide-react';
import {
  GO_INTELLIGENCE_ENTRIES,
  type GoAudience,
  type GoCategory,
  type GoStatus,
} from '@/data/goIntelligenceData';
import { useLanguage } from '@/context/LanguageContext';

const CATEGORIES: GoCategory[] = [
  'Pay & DA',
  'HRA & CCA',
  'Pension & Age',
  'NEHS / Health',
  'Leave & Service',
  'Rules & Fixation',
];

const STATUSES: GoStatus[] = ['Active', 'Amended', 'Superseded'];
const AUDIENCES: Exclude<GoAudience, 'All'>[] = [
  'Employees',
  'Teachers',
  'Clerks / DDO',
  'Pensioners',
];

const CATEGORY_LABELS: Record<GoCategory, [string, string]> = {
  'Pay & DA': ['Pay & DA', 'వేతనం & డీఏ'],
  'HRA & CCA': ['HRA & CCA', 'హెచ్‌ఆర్‌ఏ & సీసీఏ'],
  'Pension & Age': ['Pension & Age', 'పెన్షన్ & వయస్సు'],
  'NEHS / Health': ['NEHS / Health', 'ఎన్‌ఈహెచ్‌ఎస్ / ఆరోగ్యం'],
  'Leave & Service': ['Leave & Service', 'సెలవు & సర్వీస్'],
  'Rules & Fixation': ['Rules & Fixation', 'నిబంధనలు & ఫిక్సేషన్'],
};

const STATUS_CLASSES: Record<GoStatus, string> = {
  Active: 'bg-emerald-100 text-emerald-800 ring-emerald-200',
  Amended: 'bg-amber-100 text-amber-800 ring-amber-200',
  Superseded: 'bg-rose-100 text-rose-800 ring-rose-200',
};

function shortRuleSummary(summary: string, limit = 220) {
  const clean = summary.replace(/\s+/g, ' ').trim();
  if (clean.length <= limit) return clean;
  return `${clean.slice(0, limit - 1).trimEnd()}…`;
}

export default function GoIntelligenceHub({
  embedded = false,
}: {
  embedded?: boolean;
} = {}) {
  const { lang, t } = useLanguage();
  const Heading = embedded ? 'h2' : 'h1';
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<GoCategory | 'All'>('All');
  const [status, setStatus] = useState<GoStatus | 'All'>('All');
  const [audience, setAudience] = useState<GoAudience | 'All'>('All');
  const [copyState, setCopyState] = useState<{ id: string; ok: boolean } | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const filteredEntries = useMemo(() => {
    const searchTerm = query.trim().toLocaleLowerCase();
    return GO_INTELLIGENCE_ENTRIES.filter((entry) => {
      const matchesSearch =
        !searchTerm ||
        [
          entry.goNumber,
          entry.titleEn,
          entry.titleTe,
          entry.dept,
          entry.summaryEn,
          entry.summaryTe,
        ]
          .join(' ')
          .toLocaleLowerCase()
          .includes(searchTerm);

      return (
        matchesSearch &&
        (category === 'All' || entry.category === category) &&
        (status === 'All' || entry.status === status) &&
        (audience === 'All' || entry.audiences.includes(audience))
      );
    });
  }, [audience, category, query, status]);

  const resetFilters = () => {
    setQuery('');
    setCategory('All');
    setStatus('All');
    setAudience('All');
  };

  const copySummary = async (entryId: string) => {
    const entry = GO_INTELLIGENCE_ENTRIES.find((item) => item.id === entryId);
    if (!entry) return;

    const text = [
      `G.O. Intelligence — ${entry.goNumber} (${entry.date})`,
      `Rule (EN): ${shortRuleSummary(entry.summaryEn)}`,
      `నియమం (తెలుగు): ${shortRuleSummary(entry.summaryTe)}`,
      `Official source: ${entry.officialPortalUrl}`,
      'Independent informational summary only. Verify the current official order before acting.',
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopyState({ id: entry.id, ok: true });
    } catch {
      setCopyState({ id: entry.id, ok: false });
    }

    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopyState(null), 2200);
  };

  const pillClass = (selected: boolean) =>
    `rounded-full px-3 py-2 text-xs font-semibold leading-tight transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-600/30 sm:text-sm ${
      selected ? 'neu-btn-slate' : 'neu-btn text-slate-700'
    }`;

  return (
    <div className={embedded ? 'w-full min-w-0 space-y-6 text-slate-800' : 'mx-auto w-full max-w-7xl min-w-0 space-y-6 px-3 py-5 text-slate-800 sm:px-6 sm:py-8'}>
      <header className="space-y-4">
        <div className="neu-raised min-w-0 rounded-3xl p-5 sm:p-7">
          <div className="flex items-start gap-3">
            <div className="neu-inset-sm mt-0.5 shrink-0 rounded-2xl p-3 text-emerald-700" aria-hidden="true">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
                {t('Public orders • plain-language guide', 'ప్రభుత్వ ఉత్తర్వులు • సరళమైన వివరణ')}
              </p>
              <Heading className="mt-1 break-words text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                {t('G.O. Intelligence Hub', 'G.O. సమాచార కేంద్రం')}
              </Heading>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
                {t(
                  'Search and review bilingual summaries of selected Telangana Government Orders.',
                  'ఎంపిక చేసిన తెలంగాణ ప్రభుత్వ ఉత్తర్వుల ద్విభాషా సారాంశాలను వెతికి చదవండి.'
                )}
              </p>
            </div>
          </div>
        </div>

        <aside
          className="neu-raised min-w-0 rounded-2xl border-l-4 border-amber-500 bg-amber-50/80 p-4 text-sm leading-6 text-amber-950 sm:px-5"
          aria-label={t('Important disclaimer', 'ముఖ్యమైన నిరాకరణ')}
        >
          <p className="font-bold">
            {t(
              'Independent informational summary only — not affiliated with Govt of Telangana; always verify official orders on goir.telangana.gov.in before raising bills.',
              'ఇది స్వతంత్ర సమాచార సారాంశం మాత్రమే — తెలంగాణ ప్రభుత్వంతో అనుబంధం లేదు; బిల్లులు సమర్పించే ముందు goir.telangana.gov.in లో అధికారిక ఉత్తర్వులను తప్పనిసరిగా నిర్ధారించండి.'
            )}
          </p>
        </aside>
      </header>

      <section className="neu-raised min-w-0 rounded-3xl p-4 sm:p-6" aria-label={t('Search and filters', 'శోధన మరియు ఫిల్టర్లు')}>
        <label htmlFor="go-intelligence-search" className="mb-2 block text-sm font-bold text-slate-800">
          {t('Search orders', 'ఉత్తర్వులను వెతకండి')}
        </label>
        <div className="neu-inset flex min-w-0 items-center gap-3 rounded-2xl px-3 py-2.5">
          <Search className="h-5 w-5 shrink-0 text-slate-500" aria-hidden="true" />
          <input
            id="go-intelligence-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('G.O. number, title, department or summary…', 'G.O. నంబర్, శీర్షిక, శాఖ లేదా సారాంశం…')}
            className="min-w-0 flex-1 rounded-md bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
            aria-label={t('Search G.O. number, title, department or summary', 'G.O. నంబర్, శీర్షిక, శాఖ లేదా సారాంశం ద్వారా వెతకండి')}
          />
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-600">
              {t('Category', 'వర్గం')}
            </h2>
            <div className="flex flex-wrap gap-2" role="group" aria-label={t('Filter by category', 'వర్గం ప్రకారం ఫిల్టర్ చేయండి')}>
              <button type="button" className={pillClass(category === 'All')} aria-label={t('Filter: all categories', 'ఫిల్టర్: అన్ని వర్గాలు')} aria-pressed={category === 'All'} onClick={() => setCategory('All')}>
                {t('All', 'అన్నీ')}
              </button>
              {CATEGORIES.map((item) => (
                <button
                  type="button"
                  key={item}
                  className={pillClass(category === item)}
                  aria-label={t(`Filter category: ${item}`, `వర్గం ఫిల్టర్: ${CATEGORY_LABELS[item][1]}`)}
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                >
                  {CATEGORY_LABELS[item][lang === 'te' ? 1 : 0]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-600">
              {t('Status', 'స్థితి')}
            </h2>
            <div className="flex flex-wrap gap-2" role="group" aria-label={t('Filter by status', 'స్థితి ప్రకారం ఫిల్టర్ చేయండి')}>
              <button type="button" className={pillClass(status === 'All')} aria-label={t('Filter: all statuses', 'ఫిల్టర్: అన్ని స్థితులు')} aria-pressed={status === 'All'} onClick={() => setStatus('All')}>
                {t('All', 'అన్నీ')}
              </button>
              {STATUSES.map((item) => (
                <button
                  type="button"
                  key={item}
                  className={pillClass(status === item)}
                  aria-label={t(`Filter status: ${item}`, `స్థితి ఫిల్టర్: ${item === 'Active' ? 'అమల్లో ఉంది' : item === 'Amended' ? 'సవరించబడింది' : 'భర్తీ చేయబడింది'}`)}
                  aria-pressed={status === item}
                  onClick={() => setStatus(item)}
                >
                  {t(item, item === 'Active' ? 'అమల్లో ఉంది' : item === 'Amended' ? 'సవరించబడింది' : 'భర్తీ చేయబడింది')}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-600">
              {t('Audience', 'ఎవరికి')}
            </h2>
            <div className="flex flex-wrap gap-2" role="group" aria-label={t('Filter by audience', 'లక్ష్య వర్గం ప్రకారం ఫిల్టర్ చేయండి')}>
              <button type="button" className={pillClass(audience === 'All')} aria-label={t('Filter: all audiences', 'ఫిల్టర్: అందరూ')} aria-pressed={audience === 'All'} onClick={() => setAudience('All')}>
                {t('All', 'అందరూ')}
              </button>
              {AUDIENCES.map((item) => (
                <button
                  type="button"
                  key={item}
                  className={pillClass(audience === item)}
                  aria-label={t(`Filter audience: ${item}`, `లక్ష్య వర్గం ఫిల్టర్: ${item}`)}
                  aria-pressed={audience === item}
                  onClick={() => setAudience(item)}
                >
                  {t(
                    item,
                    item === 'Employees'
                      ? 'ఉద్యోగులు'
                      : item === 'Teachers'
                        ? 'ఉపాధ్యాయులు'
                        : item === 'Clerks / DDO'
                          ? 'క్లర్కులు / DDO'
                          : 'పెన్షనర్లు'
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5 flex min-w-0 flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4">
          <p className="text-sm font-bold text-slate-700" aria-live="polite">
            {filteredEntries.length} {t('orders shown', 'ఉత్తర్వులు చూపబడుతున్నాయి')}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="neu-btn neu-btn-slate inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
            aria-label={t('Reset all search filters', 'అన్ని శోధన ఫిల్టర్లను రీసెట్ చేయండి')}
          >
            <FilterX className="h-4 w-4" aria-hidden="true" />
            {t('Reset filters', 'ఫిల్టర్లను రీసెట్ చేయండి')}
          </button>
        </div>
      </section>

      {filteredEntries.length > 0 ? (
        <section className="grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-2" aria-label={t('Government Order results', 'ప్రభుత్వ ఉత్తర్వుల ఫలితాలు')}>
          {filteredEntries.map((entry) => {
            const currentCopyState = copyState?.id === entry.id ? copyState : null;
            return (
              <article key={entry.id} className="neu-raised min-w-0 rounded-3xl p-4 sm:p-6">
                <div className="flex min-w-0 flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="break-words text-sm font-extrabold text-emerald-800">{entry.goNumber}</p>
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      {entry.date} <span aria-hidden="true">·</span> {entry.dept}
                    </p>
                  </div>
                  <span className={`inline-flex shrink-0 rounded-full px-3 py-1 text-xs font-bold ring-1 ring-inset ${STATUS_CLASSES[entry.status]}`}>
                    {t(
                      entry.status,
                      entry.status === 'Active' ? 'అమల్లో ఉంది' : entry.status === 'Amended' ? 'సవరించబడింది' : 'భర్తీ చేయబడింది'
                    )}
                  </span>
                </div>

                {entry.supersededBy && (
                  <p className="mt-3 break-words rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold leading-5 text-rose-800">
                    {t('Related order:', 'సంబంధిత ఉత్తర్వు:')} {entry.supersededBy}
                  </p>
                )}

                <div className="mt-4 min-w-0">
                  <h2 className="break-words text-lg font-extrabold leading-snug text-slate-900">{entry.titleEn}</h2>
                  <p className="mt-1 break-words text-base font-semibold leading-relaxed text-slate-700" lang="te">
                    {entry.titleTe}
                  </p>
                </div>

                <div className="neu-inset-sm mt-4 min-w-0 rounded-2xl p-4">
                  <p className="break-words text-sm leading-6 text-slate-700">{entry.summaryEn}</p>
                  <p className="mt-2 break-words text-sm leading-6 text-slate-700" lang="te">{entry.summaryTe}</p>
                </div>

                <div className="mt-4 min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {t('What to check', 'ఏమి తనిఖీ చేయాలి')}
                  </p>
                  <p className="mt-1 break-words text-sm leading-6 text-slate-700">{entry.employeeActionEn}</p>
                  <p className="mt-1 break-words text-sm leading-6 text-slate-700" lang="te">{entry.employeeActionTe}</p>
                </div>

                <div className="mt-4 flex min-w-0 flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4">
                  <p className="text-xs text-slate-500">
                    {t('Last verified', 'చివరిగా నిర్ధారించిన తేదీ')}: <time dateTime={entry.lastVerified}>{entry.lastVerified}</time>
                  </p>
                  <a
                    href={entry.officialPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex max-w-full items-center gap-1.5 break-all text-sm font-bold text-emerald-800 underline decoration-emerald-300 underline-offset-4 focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
                    aria-label={`${t('Open official source', 'అధికారిక మూలాన్ని తెరవండి')}: ${entry.officialPortalLabel}`}
                  >
                    <span className="break-all">{entry.officialPortalLabel}</span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => void copySummary(entry.id)}
                  className="neu-btn neu-btn-emerald mt-4 inline-flex min-h-11 w-full min-w-0 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-center text-sm font-bold focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
                  aria-label={t(
                    `Copy WhatsApp summary for ${entry.goNumber} in English and Telugu`,
                    `${entry.goNumber} సారాంశాన్ని ఇంగ్లీష్ మరియు తెలుగులో కాపీ చేయండి`
                  )}
                >
                  {currentCopyState?.ok ? (
                    <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <Clipboard className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span className="min-w-0 break-words">
                    {currentCopyState
                      ? currentCopyState.ok
                        ? t('Copied', 'కాపీ అయింది')
                        : t('Copy unavailable', 'కాపీ చేయడం సాధ్యం కాలేదు')
                      : t('Copy WhatsApp Summary (EN+TE)', 'వాట్సాప్ సారాంశం కాపీ (EN+TE)')}
                  </span>
                </button>
              </article>
            );
          })}
        </section>
      ) : (
        <div className="neu-raised rounded-3xl px-5 py-10 text-center">
          <p className="font-semibold text-slate-700">{t('No matching orders found.', 'సరిపోలే ఉత్తర్వులు కనుగొనబడలేదు.')}</p>
          <button
            type="button"
            onClick={resetFilters}
            className="neu-btn-slate mt-4 rounded-xl px-4 py-2 text-sm font-semibold cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
            aria-label={t('Clear all filters', 'అన్ని ఫిల్టర్లను తొలగించండి')}
          >
            {t('Clear filters', 'ఫిల్టర్లను తొలగించండి')}
          </button>
        </div>
      )}
    </div>
  );
}
