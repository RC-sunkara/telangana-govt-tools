'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Clipboard, ExternalLink, FilterX, Phone, RotateCcw, Search, ShieldAlert } from 'lucide-react';
import {
  HELPLINE_ROLES,
  HELPLINE_TRIAGE_ITEMS,
  type HelplineRole,
} from '@/data/helplineTriageData';
import { OFFICIAL_SOURCE_BY_ID } from '@/data/officialSources';
import { useLanguage } from '@/context/LanguageContext';

type RoleFilter = 'All' | HelplineRole;

const ROLE_LABELS: Record<RoleFilter, [string, string]> = {
  All: ['All', 'అన్నీ'],
  Employee: ['Employee', 'ఉద్యోగి'],
  Pensioner: ['Pensioner', 'పెన్షనర్'],
  'DDO / Clerk': ['DDO / Clerk', 'DDO / క్లర్క్'],
  'Applicant / Citizen': ['Applicant / Citizen', 'దరఖాస్తుదారు / పౌరుడు'],
};

function splitEscalationStep(step: string) {
  const match = step.match(/^(L\d+):\s*(.*)$/);
  return match ? { level: match[1], text: match[2] } : { level: '', text: step };
}

export default function HelplinesTriageHub() {
  const { lang, t } = useLanguage();
  const [role, setRole] = useState<RoleFilter>('All');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [copyOk, setCopyOk] = useState<boolean | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const roleLabel = (value: RoleFilter) => t(ROLE_LABELS[value][0], ROLE_LABELS[value][1]);

  const filteredItems = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    return HELPLINE_TRIAGE_ITEMS.filter((item) => {
      if (role !== 'All' && !item.role.includes(role)) return false;
      if (!term) return true;
      const source = OFFICIAL_SOURCE_BY_ID[item.officialSourceId];
      return [
        item.issueEn,
        item.issueTe,
        ...item.docsChecklistEn,
        ...item.docsChecklistTe,
        ...item.escalationEn,
        ...item.escalationTe,
        item.publicHelpline ?? '',
        source?.hostname ?? '',
        source?.nameEn ?? '',
        source?.nameTe ?? '',
      ]
        .join(' ')
        .toLocaleLowerCase()
        .includes(term);
    });
  }, [query, role]);

  const activeItem = filteredItems.find((item) => item.id === selectedId) ?? filteredItems[0] ?? null;
  const activeSource = activeItem ? OFFICIAL_SOURCE_BY_ID[activeItem.officialSourceId] : undefined;
  const checkedCount = activeItem
    ? activeItem.docsChecklistEn.filter((_, index) => checked[`${activeItem.id}-doc-${index}`]).length
    : 0;

  const resetFilters = () => {
    setQuery('');
    setRole('All');
  };

  const toggleDoc = (key: string) => {
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetChecklist = () => {
    if (!activeItem) return;
    const prefix = `${activeItem.id}-doc-`;
    setChecked((prev) => Object.fromEntries(Object.entries(prev).filter(([key]) => !key.startsWith(prefix))));
  };

  const copyEscalation = async () => {
    if (!activeItem) return;

    const text = [
      `Helpline triage — ${activeItem.issueEn}`,
      ...activeItem.escalationEn.map((step) => `- ${step}`),
      '',
      `సమస్య — ${activeItem.issueTe}`,
      ...activeItem.escalationTe.map((step) => `- ${step}`),
      '',
      `Official portal: ${activeSource?.url ?? 'verify on the official government website'}`,
      'Unofficial anonymous triage guide. Verify live contact details on the official portal before calling.',
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopyOk(true);
    } catch {
      setCopyOk(false);
    }

    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopyOk(null), 2200);
  };

  const pillClass = (selected: boolean) =>
    `min-h-[38px] rounded-full px-3 py-2 text-xs font-semibold leading-tight transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-600/30 sm:text-sm ${
      selected ? 'neu-btn-slate' : 'neu-btn text-slate-700'
    }`;

  const escalationSteps = activeItem ? (lang === 'te' ? activeItem.escalationTe : activeItem.escalationEn) : [];

  return (
    <div className="w-full min-w-0 space-y-4 sm:space-y-5 text-slate-800">
      <header className="space-y-4">
        <div className="neu-raised min-w-0 rounded-3xl p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <div className="neu-inset-sm mt-0.5 shrink-0 rounded-2xl p-3 text-emerald-700" aria-hidden="true">
              <Phone className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
                {t('Unofficial anonymous triage guide', 'అనధికారిక, అనామక మార్గదర్శిని')}
              </p>
              <h1 className="mt-1 break-words text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                {t('Helplines Triage Hub', 'హెల్ప్‌లైన్ triage కేంద్రం')}
              </h1>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
                {t(
                  'Pick your issue to see what to keep ready, who to approach first, and where to verify.',
                  'మీ సమస్యను ఎంచుకుని ఏ పత్రాలు సిద్ధం చేయాలి, ముందు ఎవరిని సంప్రదించాలి, ఎక్కడ నిర్ధారించాలి అని చూడండి.'
                )}
              </p>
            </div>
          </div>
          <aside
            className="mt-3 rounded-xl border border-amber-200/80 bg-amber-50/90 px-3 py-2 text-xs font-semibold text-amber-950"
            aria-label={t('Before you call any helpline', 'ఏ హెల్ప్‌లైన్‌కు కాల్ చేసే ముందు')}
          >
            <h3 className="font-extrabold">{t('Before You Call Any Helpline', 'ఏ హెల్ప్‌లైన్‌కు కాల్ చేసే ముందు')}</h3>
            <ul className="mt-1.5 grid gap-1.5 sm:grid-cols-2">
              <li>
                {t(
                  'This is an independent, unofficial triage guide — not an official government service.',
                  'ఇది స్వతంత్ర, అనధికారిక మార్గదర్శిని మాత్రమే — ఇది అధికారిక ప్రభుత్వ సేవ కాదు.'
                )}
              </li>
              <li>
                {t(
                  'Anonymous: nothing you tick or type is sent or saved. No personal numbers are stored here.',
                  'అనామకం: మీరు టిక్ చేసేది లేదా టైప్ చేసేది ఏదీ పంపబడదు లేదా భద్రపరచబడదు. ఇక్కడ వ్యక్తిగత నంబర్లు నిల్వ చేయబడవు.'
                )}
              </li>
              <li>
                {t(
                  'Verify live contact details, timings and office names on the official portal before calling.',
                  'కాల్ చేసే ముందు అధికారిక పోర్టల్‌లో ప్రత్యక్ష సంప్రదింపు వివరాలు, సమయాలు మరియు కార్యాలయ పేర్లను నిర్ధారించుకోండి.'
                )}
              </li>
              <li>
                {t(
                  'Never share OTPs, passwords or bank details with anyone who calls you.',
                  'మీకు కాల్ చేసిన ఎవరితోనూ OTP, పాస్‌వర్డ్ లేదా బ్యాంక్ వివరాలు పంచుకోవద్దు.'
                )}
              </li>
            </ul>
          </aside>
        </div>
      </header>

      <section className="neu-raised min-w-0 rounded-3xl p-4 sm:p-6" aria-label={t('Search and role filters', 'శోధన మరియు పాత్ర ఫిల్టర్లు')}>
        <label htmlFor="helplines-triage-search" className="mb-2 block text-sm font-bold text-slate-800">
          {t('Search issues, documents or portals', 'సమస్యలు, పత్రాలు లేదా పోర్టళ్లను వెతకండి')}
        </label>
        <div className="neu-inset flex min-w-0 items-center gap-3 rounded-2xl px-3 py-2.5">
          <Search className="h-5 w-5 shrink-0 text-slate-500" aria-hidden="true" />
          <input
            id="helplines-triage-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('e.g. salary, NEHS, pension, RTI…', 'ఉదా: జీతం, NEHS, పెన్షన్, RTI…')}
            className="min-w-0 flex-1 rounded-md bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
          />
        </div>

        <div className="mt-5">
          <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-600">{t('Your role', 'మీ పాత్ర')}</h3>
          <div className="flex flex-wrap gap-2" role="group" aria-label={t('Filter by role', 'పాత్ర ప్రకారం ఫిల్టర్ చేయండి')}>
            {HELPLINE_ROLES.map((item) => (
              <button
                type="button"
                key={item}
                className={pillClass(role === item)}
                aria-pressed={role === item}
                onClick={() => setRole(item)}
              >
                {roleLabel(item)}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 flex min-w-0 flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4">
          <p className="text-sm font-bold text-slate-700" aria-live="polite">
            {filteredItems.length} {t('issues shown', 'సమస్యలు చూపబడుతున్నాయి')}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="neu-btn neu-btn-slate inline-flex min-h-[38px] items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
          >
            <FilterX className="h-4 w-4" aria-hidden="true" />
            {t('Reset filters', 'ఫిల్టర్లను రీసెట్ చేయండి')}
          </button>
        </div>
      </section>

      <div className="grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="min-w-0 space-y-3 lg:col-span-5">
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => {
              const selected = activeItem?.id === item.id;
              return (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  aria-pressed={selected}
                  className={`block min-h-[38px] w-full min-w-0 rounded-2xl p-4 text-left transition focus:outline-none focus:ring-2 focus:ring-emerald-600/30 ${
                    selected ? 'neu-inset border-l-4 border-emerald-600' : 'neu-raised'
                  }`}
                >
                  <div className="flex min-w-0 flex-wrap gap-1.5">
                    {item.role.map((value) => (
                      <span
                        key={value}
                        className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700 ring-1 ring-inset ring-slate-200"
                      >
                        {roleLabel(value)}
                      </span>
                    ))}
                  </div>
                  <p className="mt-2 break-words text-sm font-extrabold leading-snug text-slate-900">{item.issueEn}</p>
                  <p className="mt-1 break-words text-xs font-semibold leading-relaxed text-slate-600" lang="te">
                    {item.issueTe}
                  </p>
                  {item.publicHelpline && (
                    <span className="mt-2 inline-flex max-w-full items-center gap-1.5 break-all rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-900 ring-1 ring-inset ring-emerald-200">
                      <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {item.publicHelpline}
                    </span>
                  )}
                </button>
              );
            })
          ) : (
            <div className="neu-raised rounded-3xl px-5 py-10 text-center">
              <p className="font-semibold text-slate-700">{t('No matching issues found.', 'సరిపోలే సమస్యలు కనుగొనబడలేదు.')}</p>
              <button
                type="button"
                onClick={resetFilters}
                className="neu-btn-slate mt-4 min-h-[38px] cursor-pointer rounded-xl px-4 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
              >
                {t('Clear filters', 'ఫిల్టర్లను తొలగించండి')}
              </button>
            </div>
          )}
        </div>

        <div className="min-w-0 lg:col-span-7">
          {activeItem ? (
            <article className="neu-raised min-w-0 space-y-6 rounded-3xl p-4 sm:p-6" aria-label={t('Selected issue details', 'ఎంచుకున్న సమస్య వివరాలు')}>
              <div className="min-w-0">
                <div className="flex min-w-0 flex-wrap gap-1.5">
                  {activeItem.role.map((value) => (
                    <span
                      key={value}
                      className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700 ring-1 ring-inset ring-slate-200"
                    >
                      {roleLabel(value)}
                    </span>
                  ))}
                </div>
                <h3 className="mt-3 break-words text-lg font-extrabold leading-snug text-slate-900 sm:text-xl">
                  {activeItem.issueEn}
                </h3>
                <p className="mt-1 break-words text-base font-semibold leading-relaxed text-slate-700" lang="te">
                  {activeItem.issueTe}
                </p>
              </div>

              {activeItem.publicHelpline && (
                <div className="neu-inset-sm min-w-0 rounded-2xl p-4">
                  <span className="inline-flex max-w-full items-center gap-2 break-all rounded-full bg-emerald-100 px-4 py-2 text-base font-extrabold text-emerald-900 ring-1 ring-inset ring-emerald-200 select-all">
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {activeItem.publicHelpline}
                  </span>
                  <p className="mt-2 break-words text-xs leading-5 text-slate-600">
                    {`Public Helpline: ${activeItem.publicHelpline} — ${t(
                      'confirm timings on official portal',
                      'సమయాలను అధికారిక పోర్టల్‌లో నిర్ధారించుకోండి'
                    )}`}
                  </p>
                </div>
              )}

              <section className="min-w-0" aria-labelledby="helplines-docs-title">
                <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h4 id="helplines-docs-title" className="text-xs font-bold uppercase tracking-wider text-slate-600">
                      {t('Documents to keep ready', 'సిద్ధంగా ఉంచుకోవాల్సిన పత్రాలు')}
                    </h4>
                    <p className="mt-1 text-xs font-semibold text-slate-500" aria-live="polite">
                      {checkedCount} / {activeItem.docsChecklistEn.length} {t('ready', 'సిద్ధం')}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={resetChecklist}
                    className="neu-btn neu-btn-slate inline-flex min-h-[38px] items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    {t('Reset checklist', 'చెక్‌లిస్ట్ రీసెట్')}
                  </button>
                </div>
                <ul className="mt-3 space-y-2">
                  {activeItem.docsChecklistEn.map((docEn, index) => {
                    const key = `${activeItem.id}-doc-${index}`;
                    const docText = lang === 'te' ? activeItem.docsChecklistTe[index] : docEn;
                    return (
                      <li key={key}>
                        <label className="neu-inset-sm flex min-h-[38px] cursor-pointer items-start gap-3 rounded-xl p-3 text-sm leading-6 text-slate-700">
                          <input
                            type="checkbox"
                            checked={!!checked[key]}
                            onChange={() => toggleDoc(key)}
                            className="mt-1 h-4 w-4 shrink-0 accent-emerald-600"
                          />
                          <span className="min-w-0 break-words" lang={lang}>
                            {docText}
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-2 text-xs text-slate-500">
                  {t(
                    'Ticks stay only in this open page and are cleared on reload.',
                    'టిక్‌లు ఈ పేజీలోనే ఉంటాయి; పేజీ రీలోడ్ చేస్తే తొలగిపోతాయి.'
                  )}
                </p>
              </section>

              <section className="min-w-0" aria-labelledby="helplines-escalation-title">
                <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
                  <h4 id="helplines-escalation-title" className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    {t('Escalation ladder (L1 → L2 → L3)', 'ఎస్కలేషన్ నిచ్చెన (L1 → L2 → L3)')}
                  </h4>
                  <button
                    type="button"
                    onClick={() => void copyEscalation()}
                    className="inline-flex min-h-[38px] items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-emerald-800 underline decoration-emerald-300 underline-offset-4 focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
                  >
                    {copyOk === true ? (
                      <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <Clipboard className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    )}
                    <span>
                      {copyOk === true
                        ? t('Copied!', 'కాపీ అయింది!')
                        : copyOk === false
                          ? t('Copy unavailable', 'కాపీ చేయడం సాధ్యం కాలేదు')
                          : t('Copy Escalation Checklist', 'ఎస్కలేషన్ చెక్‌లిస్ట్ కాపీ చేయండి')}
                    </span>
                  </button>
                </div>
                <ol className="mt-3 space-y-3">
                  {escalationSteps.map((step, index) => {
                    const { level, text } = splitEscalationStep(step);
                    return (
                      <li key={`${activeItem.id}-esc-${index}`} className="flex min-w-0 items-start gap-3">
                        <span className="mt-0.5 inline-flex min-h-[28px] min-w-[28px] shrink-0 items-center justify-center rounded-full bg-emerald-600 px-2 text-xs font-extrabold text-white">
                          {level || index + 1}
                        </span>
                        <p className="min-w-0 break-words text-sm leading-6 text-slate-700" lang={lang}>
                          {text}
                        </p>
                      </li>
                    );
                  })}
                </ol>
              </section>

              <div className="rounded-2xl border-l-4 border-amber-500 bg-amber-50/80 p-4 text-sm leading-6 text-amber-950">
                <p className="flex items-center gap-2 font-bold">
                  <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {t('Caution — anti-scam', 'జాగ్రత్త — మోసాల నుండి రక్షణ')}
                </p>
                <p className="mt-1 break-words" lang={lang}>
                  {lang === 'te' ? activeItem.cautionTe : activeItem.cautionEn}
                </p>
              </div>

              <section className="neu-inset-sm min-w-0 rounded-2xl p-4" aria-labelledby="helplines-portal-title">
                <h4 id="helplines-portal-title" className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {t('Linked Official Portal', 'అనుసంధానించిన అధికారిక పోర్టల్')}
                </h4>
                {activeSource ? (
                  <div className="mt-2 min-w-0 space-y-2">
                    <span
                      className={`inline-flex max-w-full rounded-full px-3 py-1 text-xs font-bold ring-1 ring-inset ${
                        activeSource.badge === 'gov-in'
                          ? 'bg-emerald-100 text-emerald-800 ring-emerald-200'
                          : 'bg-amber-100 text-amber-800 ring-amber-200'
                      }`}
                    >
                      {activeSource.badge === 'gov-in'
                        ? t('Official .gov.in ↗', 'అధికారిక .gov.in ↗')
                        : t('Official Partner ↗', 'అధికారిక భాగస్వామి ↗')}
                    </span>
                    <p className="break-words text-sm font-extrabold text-slate-900">
                      {t(activeSource.nameEn, activeSource.nameTe)}
                    </p>
                    <p className="break-all font-mono text-xs text-slate-600">{activeSource.hostname}</p>
                    {activeSource.badge === 'partner' && (activeSource.partnerNoteEn || activeSource.partnerNoteTe) && (
                      <p className="break-words text-xs leading-5 text-slate-600">
                        {t(activeSource.partnerNoteEn ?? '', activeSource.partnerNoteTe ?? '')}
                      </p>
                    )}
                    {activeSource.needsManualCheck && (
                      <p className="break-words rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold leading-5 text-amber-900 ring-1 ring-inset ring-amber-200">
                        {t(
                          'Manual check needed: open this portal directly in your regular browser — automated checks may time out.',
                          'మాన్యువల్ తనిఖీ అవసరం: ఈ పోర్టల్‌ను మీ సాధారణ బ్రౌజర్‌లో నేరుగా తెరవండి — ఆటోమేటెడ్ తనిఖీలు టైమౌట్ కావచ్చు.'
                        )}
                      </p>
                    )}
                    <p className="text-xs text-slate-500">
                      {t('Last verified', 'చివరిగా నిర్ధారించిన తేదీ')}:{' '}
                      <time dateTime={activeSource.lastVerified}>{activeSource.lastVerified}</time>
                    </p>
                    <a
                      href={activeSource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neu-btn neu-btn-emerald mt-1 inline-flex min-h-[38px] max-w-full items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
                    >
                      <span className="min-w-0 break-words">{t(activeSource.nameEn, activeSource.nameTe)}</span>
                      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                ) : (
                  <p className="mt-2 text-sm text-slate-600">
                    {t(
                      'Portal link unavailable — search the official department website yourself.',
                      'పోర్టల్ లింక్ అందుబాటులో లేదు — అధికారిక శాఖ వెబ్‌సైట్‌ను మీరే వెతకండి.'
                    )}
                  </p>
                )}
              </section>
            </article>
          ) : (
            <div className="neu-raised rounded-3xl px-5 py-10 text-center text-sm text-slate-600">
              {t('Select an issue to see its checklist, escalation ladder and official portal.', 'చెక్‌లిస్ట్, ఎస్కలేషన్ నిచ్చెన మరియు అధికారిక పోర్టల్ చూడటానికి ఒక సమస్యను ఎంచుకోండి.')}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
