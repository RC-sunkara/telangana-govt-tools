'use client';

import { useMemo, useState } from 'react';
import { Cookie, ExternalLink, Info, Lock, Search, ShieldCheck } from 'lucide-react';
import { OFFICIAL_SOURCES, type OfficialSourceEntry } from '@/data/officialSources';
import { useLanguage } from '@/context/LanguageContext';

const BADGE_LABELS: Record<OfficialSourceEntry['badge'], [string, string]> = {
  'gov-in': ['Official .gov.in', 'అధికారిక .gov.in'],
  partner: ['Official Partner', 'అధికారిక భాగస్వామి'],
};

const BADGE_CLASSES: Record<OfficialSourceEntry['badge'], string> = {
  'gov-in': 'bg-emerald-100 text-emerald-800 ring-emerald-200',
  partner: 'bg-sky-100 text-sky-800 ring-sky-200',
};

const STATUS_CLASSES: Record<OfficialSourceEntry['httpStatus'], string> = {
  '200 OK': 'bg-emerald-100 text-emerald-800 ring-emerald-200',
  'Manual Check': 'bg-amber-100 text-amber-800 ring-amber-200',
};

const STATUS_LABELS: Record<OfficialSourceEntry['httpStatus'], [string, string]> = {
  '200 OK': ['200 OK', '200 OK'],
  'Manual Check': ['Manual Check', 'మాన్యువల్ తనిఖీ'],
};

type SourceFilter = 'all' | 'gov-in' | 'partner' | 'manual';

function hostnameOf(url: string) {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

export default function SourcesLedgerView() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<SourceFilter>('all');
  const [query, setQuery] = useState('');

  const metrics = useMemo(() => {
    const total = OFFICIAL_SOURCES.length;
    const govIn = OFFICIAL_SOURCES.filter((entry) => entry.badge === 'gov-in').length;
    const partner = OFFICIAL_SOURCES.filter((entry) => entry.badge === 'partner').length;
    const live = OFFICIAL_SOURCES.filter((entry) => entry.httpStatus === '200 OK').length;
    const manual = OFFICIAL_SOURCES.filter((entry) => entry.httpStatus === 'Manual Check').length;
    return [
      { key: 'total', label: t('Total portals', 'మొత్తం పోర్టల్‌లు'), value: total },
      { key: 'gov', label: t('.gov.in portals', '.gov.in పోర్టల్‌లు'), value: govIn },
      { key: 'partner', label: t('Official Partner', 'అధికారిక భాగస్వామి'), value: partner },
      { key: 'live', label: t('200 OK (live)', '200 OK (లైవ్)'), value: live },
      { key: 'manual', label: t('Manual Check', 'మాన్యువల్ తనిఖీ'), value: manual },
    ];
  }, [t]);

  const filterCounts = useMemo(
    () => ({
      all: OFFICIAL_SOURCES.length,
      'gov-in': OFFICIAL_SOURCES.filter((entry) => entry.badge === 'gov-in').length,
      partner: OFFICIAL_SOURCES.filter((entry) => entry.badge === 'partner').length,
      manual: OFFICIAL_SOURCES.filter(
        (entry) => entry.httpStatus === 'Manual Check' || entry.needsManualCheck
      ).length,
    }),
    []
  );

  const filteredSources = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    return OFFICIAL_SOURCES.filter((entry) => {
      const matchesFilter =
        filter === 'all' ||
        (filter === 'gov-in' && entry.badge === 'gov-in') ||
        (filter === 'partner' && entry.badge === 'partner') ||
        (filter === 'manual' &&
          (entry.httpStatus === 'Manual Check' || entry.needsManualCheck));
      const matchesSearch =
        !term ||
        [entry.nameEn, entry.nameTe, entry.deptEn, entry.deptTe, hostnameOf(entry.url)]
          .join(' ')
          .toLocaleLowerCase()
          .includes(term);
      return matchesFilter && matchesSearch;
    });
  }, [filter, query]);

  const resetFilters = () => {
    setFilter('all');
    setQuery('');
  };

  const filters: { id: SourceFilter; label: [string, string] }[] = [
    { id: 'all', label: ['All', 'అన్నీ'] },
    { id: 'gov-in', label: ['Official .gov.in', 'అధికారిక .gov.in'] },
    { id: 'partner', label: ['Official Partner', 'అధికారిక భాగస్వామి'] },
    { id: 'manual', label: ['Manual Check', 'మాన్యువల్ తనిఖీ'] },
  ];

  return (
    <div className="w-full min-w-0 space-y-4 sm:space-y-5 text-slate-800">
      <header className="neu-raised min-w-0 rounded-3xl p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <div className="neu-inset-sm mt-0.5 shrink-0 rounded-2xl p-3 text-emerald-700" aria-hidden="true">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
              {t('Sources ledger • independent directory', 'మూలాల జాబితా • స్వతంత్ర డైరెక్టరీ')}
            </p>
            <h1 className="mt-1 break-words text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              {t('Official Sources Ledger', 'అధికారిక మూలాల జాబితా')}
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
              {t(
                'Every portal listed here, with its hostname, status from our last manual check and the date it was last verified.',
                'ఇక్కడ జాబితా చేసిన ప్రతి పోర్టల్, దాని హోస్ట్‌నేమ్, చివరి మాన్యువల్ తనిఖీ స్థితి మరియు చివరిగా నిర్ధారించిన తేదీ.'
              )}
            </p>
          </div>
        </div>
        <aside
          className="mt-3 rounded-xl border border-amber-200/80 bg-amber-50/90 px-3 py-2 text-xs font-semibold text-amber-950"
          aria-label={t('Important unofficial-directory disclaimer', 'అనధికారిక డైరెక్టరీ నిరాకరణ')}
        >
          {t(
            'Independent, unofficial directory — not run by, endorsed by, or affiliated with the Government of Telangana or India. Verify the destination hostname before sharing information.',
            'స్వతంత్ర, అనధికారిక డైరెక్టరీ — తెలంగాణ లేదా భారత ప్రభుత్వాలు దీన్ని నిర్వహించడం, ఆమోదించడం లేదా దీనితో అనుబంధం కలిగి ఉండటం లేదు. సమాచారం పంచుకునే ముందు గమ్య హోస్ట్‌నేమ్‌ను నిర్ధారించండి.'
          )}
        </aside>
      </header>

      <section className="grid min-w-0 grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-5" aria-label={t('Summary metrics', 'సారాంశ గణాంకాలు')}>
        {metrics.map((metric) => (
          <div key={metric.key} className="neu-raised min-w-0 rounded-2xl p-4 text-center">
            <p className="tabular-nums text-2xl font-extrabold text-slate-900">{metric.value}</p>
            <p className="mt-1 break-words text-xs font-semibold leading-tight text-slate-600">{metric.label}</p>
          </div>
        ))}
      </section>

      <section className="neu-raised min-w-0 rounded-3xl p-4 sm:p-6" aria-label={t('Portal list', 'పోర్టల్ జాబితా')}>
        <div className="mb-4 flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 flex-wrap gap-2" role="group" aria-label={t('Quick source filters', 'మూలాల త్వరిత వడపోతలు')}>
            {filters.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={filter === id}
                onClick={() => setFilter(id)}
                className={`min-h-10 rounded-full px-3 py-2 text-xs font-semibold leading-tight transition focus:outline-none focus:ring-2 focus:ring-emerald-600/50 focus:ring-offset-2 sm:text-sm ${
                  filter === id ? 'neu-btn-emerald' : 'neu-btn text-slate-700'
                }`}
              >
                {t(`${label[0]} (${filterCounts[id]})`, `${label[1]} (${filterCounts[id]})`)}
              </button>
            ))}
          </div>
          <label className="neu-inset flex min-h-10 min-w-0 items-center gap-2 rounded-xl px-3 py-2 sm:w-64 sm:shrink-0">
            <Search className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t('Search sources…', 'మూలాలను వెతకండి…')}
              aria-label={t('Search by name, department or hostname', 'పేరు, శాఖ లేదా హోస్ట్‌నేమ్ ద్వారా వెతకండి')}
              className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-600/40"
            />
          </label>
        </div>
        {filteredSources.length === 0 ? (
          <div className="neu-inset-sm rounded-2xl px-4 py-8 text-center">
            <p className="font-semibold text-slate-700">
              {t('No sources match your search and filter.', 'మీ శోధన మరియు వడపోతకు మూలాలు సరిపోలలేదు.')}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="neu-btn-slate mt-3 min-h-10 rounded-xl px-4 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600/50"
            >
              {t('Reset', 'రీసెట్')}
            </button>
          </div>
        ) : (
        <>
        <div className="space-y-4 md:hidden">
          {filteredSources.map((entry) => {
            const hostname = hostnameOf(entry.url);
            return (
              <article key={entry.id} className="neu-inset-sm min-w-0 rounded-2xl p-4">
                <h3 className="break-words text-base font-extrabold leading-snug text-slate-900">{entry.nameEn}</h3>
                <p className="mt-1 break-words text-sm font-semibold text-slate-700" lang="te">
                  {entry.nameTe}
                </p>
                <p className="mt-2 break-words text-xs text-slate-600">
                  {t('Department', 'శాఖ')}: {entry.deptEn}
                </p>
                <p className="mt-1 break-words text-xs text-slate-500" lang="te">
                  {entry.deptTe}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ring-1 ring-inset ${BADGE_CLASSES[entry.badge]}`}>
                    {t(...BADGE_LABELS[entry.badge])}
                  </span>
                  <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ring-1 ring-inset ${STATUS_CLASSES[entry.httpStatus]}`}>
                    {t(...STATUS_LABELS[entry.httpStatus])}
                  </span>
                </div>
                <p className="mt-3 text-xs text-slate-500">
                  {t('Last verified', 'చివరిగా నిర్ధారించిన తేదీ')}:{' '}
                  <time dateTime={entry.lastVerified}>{entry.lastVerified}</time>
                </p>
                <a
                  href={entry.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex max-w-full items-center gap-1.5 break-all text-sm font-bold text-emerald-800 underline decoration-emerald-300 underline-offset-4 focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
                >
                  <span className="break-all">{hostname}</span>
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>

        <div className="hidden min-w-0 overflow-x-auto md:block">
          <table className="w-full min-w-[960px] border-separate border-spacing-y-2 text-left text-sm">
            <thead>
              <tr className="text-xs font-bold uppercase tracking-wider text-slate-600">
                <th scope="col" className="px-3 py-2">{t('Portal name', 'పోర్టల్ పేరు')}</th>
                <th scope="col" className="px-3 py-2">{t('Department', 'శాఖ')}</th>
                <th scope="col" className="px-3 py-2">{t('Badge', 'బ్యాడ్జ్')}</th>
                <th scope="col" className="px-3 py-2">{t('Hostname', 'హోస్ట్‌నేమ్')}</th>
                <th scope="col" className="px-3 py-2">{t('HTTP Status', 'HTTP స్థితి')}</th>
                <th scope="col" className="px-3 py-2">{t('Last Verified', 'చివరిగా నిర్ధారించిన తేదీ')}</th>
                <th scope="col" className="px-3 py-2">{t('Link', 'లింక్')}</th>
              </tr>
            </thead>
            <tbody>
              {filteredSources.map((entry) => {
                const hostname = hostnameOf(entry.url);
                return (
                  <tr key={entry.id} className="neu-inset-sm align-top">
                    <td className="min-w-[220px] rounded-l-2xl px-3 py-3">
                      <p className="font-bold text-slate-900">{entry.nameEn}</p>
                      <p className="mt-1 text-xs font-semibold text-slate-600" lang="te">
                        {entry.nameTe}
                      </p>
                      {entry.partnerNoteEn && (
                        <p className="mt-2 text-xs leading-5 text-sky-900">{t(entry.partnerNoteEn, entry.partnerNoteTe ?? entry.partnerNoteEn)}</p>
                      )}
                    </td>
                    <td className="min-w-[180px] px-3 py-3">
                      <p className="text-slate-800">{entry.deptEn}</p>
                      <p className="mt-1 text-xs text-slate-500" lang="te">
                        {entry.deptTe}
                      </p>
                    </td>
                    <td className="px-3 py-3">
                      <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ring-1 ring-inset ${BADGE_CLASSES[entry.badge]}`}>
                        {t(...BADGE_LABELS[entry.badge])}
                      </span>
                    </td>
                    <td className="px-3 py-3 whitespace-nowrap">
                      <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-semibold text-slate-800">{hostname}</code>
                    </td>
                    <td className="px-3 py-3">
                      <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ring-1 ring-inset ${STATUS_CLASSES[entry.httpStatus]}`}>
                        {t(...STATUS_LABELS[entry.httpStatus])}
                      </span>
                    </td>
                    <td className="px-3 py-3 whitespace-nowrap text-slate-700">
                      <time dateTime={entry.lastVerified}>{entry.lastVerified}</time>
                    </td>
                    <td className="rounded-r-2xl px-3 py-3 whitespace-nowrap">
                      <a
                        href={entry.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t(`Open ${hostname} in new tab`, `${hostname} ను కొత్త ట్యాబ్‌లో తెరవండి`)}
                        className="neu-btn inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold text-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
                      >
                        <span>{t('Open', 'తెరవండి')}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        </>
        )}
      </section>

      <section className="neu-raised min-w-0 rounded-3xl p-5 sm:p-7" aria-labelledby="sources-editorial-heading">
        <div className="flex min-w-0 items-center gap-2">
          <Info className="h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
          <h3 id="sources-editorial-heading" className="text-lg font-extrabold text-slate-900">
            {t('Editorial Verification & Privacy Note', 'ఎడిటోరియల్ ధృవీకరణ & గోప్యతా గమనిక')}
          </h3>
        </div>

        <div className="mt-4 grid min-w-0 gap-4 md:grid-cols-2">
          <div className="neu-inset-sm min-w-0 rounded-2xl p-4">
            <p className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
              {t('How "Last Verified" is set', '"చివరిగా నిర్ధారించిన తేదీ" ఎలా సెట్ అవుతుంది')}
            </p>
            <p className="mt-2 break-words text-sm leading-6 text-slate-700">
              {t(
                'The date changes only after we actually check a portal for reachability and official ownership. Loading this page never updates it, and it is not refreshed on a timer.',
                'ఒక పోర్టల్‌ను నిజంగా తనిఖీ చేసి, అది అందుబాటులో ఉందా మరియు అధికారికమా అని నిర్ధారించిన తర్వాతే ఈ తేదీ మారుతుంది. ఈ పేజీ తెరవడం వల్ల ఇది మారదు; ఇది టైమర్‌పై రిఫ్రెష్ కాదు.'
              )}
            </p>
            <p className="mt-2 break-words text-sm leading-6 text-slate-700">
              {t(
                'HTTP Status is the result of our last manual check. "Manual Check" means the portal blocks automated checks or needs a login or CAPTCHA, so open it in your normal browser.',
                'HTTP స్థితి మా చివరి మాన్యువల్ తనిఖీ ఫలితం. "మాన్యువల్ తనిఖీ" అంటే పోర్టల్ ఆటోమేటెడ్ తనిఖీలను అడ్డుకుంటుంది లేదా లాగిన్/CAPTCHA అవసరం; కాబట్టి మీ సాధారణ బ్రౌజర్‌లో తెరవండి.'
              )}
            </p>
          </div>

          <div className="neu-inset-sm min-w-0 rounded-2xl p-4">
            <p className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
              <Info className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
              {t('Independent, unofficial tool', 'స్వతంత్ర, అనధికారిక సాధనం')}
            </p>
            <p className="mt-2 break-words text-sm leading-6 text-slate-700">
              {t(
                'This is an independent directory. It is not run by, endorsed by, or affiliated with the Government of Telangana or the Government of India. Every link goes only to the official site, and we do not host PDFs, iframes, scraped copies or login proxies.',
                'ఇది స్వతంత్ర డైరెక్టరీ. తెలంగాణ ప్రభుత్వం లేదా భారత ప్రభుత్వం దీనిని నడపడం, ఆమోదించడం లేదా దీనితో అనుబంధం కలిగి ఉండటం లేదు. ప్రతి లింక్ అధికారిక సైట్‌కే వెళ్తుంది; మేము PDFలు, iframeలు, స్క్రాప్ చేసిన కాపీలు లేదా లాగిన్ ప్రాక్సీలను హోస్ట్ చేయము.'
              )}
            </p>
          </div>

          <div className="neu-inset-sm min-w-0 rounded-2xl p-4">
            <p className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
              <Lock className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
              {t('Zero login, zero PII', 'లాగిన్ లేదు, వ్యక్తిగత సమాచారం సేకరణ లేదు')}
            </p>
            <p className="mt-2 break-words text-sm leading-6 text-slate-700">
              {t(
                'This page asks for no login, and never asks for Aadhaar, PAN, PRAN, mobile numbers or email addresses. Enter your credentials only on the official portal itself.',
                'ఈ పేజీ లాగిన్ అడగదు; ఆధార్, PAN, PRAN, మొబైల్ నంబర్లు లేదా ఇమెయిల్ చిరునామాలను ఎప్పుడూ అడగదు. మీ లాగిన్ వివరాలను అధికారిక పోర్టల్‌లోనే నమోదు చేయండి.'
              )}
            </p>
          </div>

          <div className="neu-inset-sm min-w-0 rounded-2xl p-4">
            <p className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
              <Cookie className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
              {t('Advertising & cookies (Google AdSense)', 'ప్రకటనలు & కుకీలు (Google AdSense)')}
            </p>
            <p className="mt-2 break-words text-sm leading-6 text-slate-700">
              {t(
                'This site may show Google AdSense advertisements. Google and its partners use cookies, including advertising cookies, to serve ads based on your prior visits to this and other websites.',
                'ఈ సైట్ Google AdSense ప్రకటనలను చూపవచ్చు. Google మరియు దాని భాగస్వాములు ఈ మరియు ఇతర వెబ్‌సైట్లకు మీ గత సందర్శనల ఆధారంగా ప్రకటనలు చూపడానికి, ప్రకటన కుకీలతో సహా, కుకీలను ఉపయోగిస్తారు.'
              )}
            </p>
            <p className="mt-2 break-words text-sm leading-6 text-slate-700">
              {t('You can opt out of personalised ads at', 'వ్యక్తిగతీకరించిన ప్రకటనల నుండి వైదొలగడానికి')}{' '}
              <a
                href="https://adssettings.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex max-w-full items-center gap-1 break-all font-bold text-emerald-800 underline decoration-emerald-300 underline-offset-4 focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
              >
                <span className="break-all">adssettings.google.com</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
              {t('. See the Privacy Policy for full details.', '. పూర్తి వివరాల కోసం గోప్యతా విధానాన్ని చూడండి.')}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
