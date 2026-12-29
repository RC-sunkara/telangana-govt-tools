'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Clipboard, ExternalLink, FileSearch, ListChecks, Search, ShieldAlert } from 'lucide-react';
import { GO_INTELLIGENCE_ENTRIES, type GoStatus } from '@/data/goIntelligenceData';
import { useLanguage } from '@/context/LanguageContext';

const SERIES_OPTIONS = ['G.O.Ms.No.', 'G.O.Rt.No.'] as const;
type GoSeries = (typeof SERIES_OPTIONS)[number];

const SERIES_LABELS: Record<GoSeries, [string, string]> = {
  'G.O.Ms.No.': ['G.O.Ms.No. (Memorandum series)', 'G.O.Ms.No. (మెమో సిరీస్)'],
  'G.O.Rt.No.': ['G.O.Rt.No. (Routine series)', 'G.O.Rt.No. (రొటీన్ సిరీస్)'],
};

const STATUS_TE: Record<GoStatus, string> = {
  Active: 'అమల్లో ఉంది',
  Amended: 'సవరించబడింది',
  Superseded: 'భర్తీ చేయబడింది',
};

const STATUS_CLASSES: Record<GoStatus, string> = {
  Active: 'bg-emerald-100 text-emerald-800 ring-emerald-200',
  Amended: 'bg-amber-100 text-amber-800 ring-amber-200',
  Superseded: 'bg-rose-100 text-rose-800 ring-rose-200',
};

const LOOKUP_STEPS: { en: string; te: string }[] = [
  {
    en: 'Open the official GOIR portal in a normal browser (not a WhatsApp preview).',
    te: 'సాధారణ బ్రౌజర్‌లో అధికారిక GOIR పోర్టల్‌ను తెరవండి (WhatsApp ప్రివ్యూ ద్వారా కాదు).',
  },
  {
    en: 'Select the series exactly as printed on the order: G.O.Ms.No. or G.O.Rt.No.',
    te: 'ఉత్తర్వుపై ముద్రించిన విధంగానే సిరీస్ ఎంచుకోండి: G.O.Ms.No. లేదా G.O.Rt.No.',
  },
  {
    en: 'Enter the G.O. number, department and year from the order. Solve the CAPTCHA.',
    te: 'ఉత్తర్వులోని G.O. నంబర్, శాఖ మరియు సంవత్సరం నమోదు చేయండి. CAPTCHA పూర్తి చేయండి.',
  },
  {
    en: 'Compare the date, department and subject line with the forwarded copy, word by word.',
    te: 'తేదీ, శాఖ మరియు విషయం పంక్తిని ఫార్వర్డ్ చేసిన కాపీతో పదం పదం సరిపోల్చండి.',
  },
  {
    en: 'If you see "no record found", re-check the series (Ms vs Rt) before concluding the order is fake.',
    te: '"రికార్డ్ కనుగొనబడలేదు" వస్తే, ఉత్తర్వు నకిలీ అని నిర్ణయించే ముందు సిరీస్ (Ms / Rt) మళ్లీ చూడండి.',
  },
  {
    en: 'Save a PDF or screenshot of the official result for your file. Never enter your login or OTP on any helper site.',
    te: 'మీ ఫైల్ కోసం అధికారిక ఫలితాన్ని PDF లేదా స్క్రీన్‌షాట్‌గా భద్రపరచండి. ఏ హెల్పర్ సైట్‌లోనూ లాగిన్ లేదా OTP ఇవ్వకండి.',
  },
];

const RED_FLAGS: { titleEn: string; titleTe: string; bodyEn: string; bodyTe: string }[] = [
  {
    titleEn: 'Cropped signature or date',
    titleTe: 'సంతకం లేదా తేదీ కత్తిరించబడింది',
    bodyEn: 'Edges are cut off, or the signing officer, signature block or issue date is missing.',
    bodyTe: 'అంచులు కట్ అయ్యాయి, లేదా సంతకం చేసిన అధికారి, సంతకం భాగం లేదా జారీ తేదీ కనిపించవు.',
  },
  {
    titleEn: 'Missing GOIR reference',
    titleTe: 'GOIR రిఫరెన్స్ లేదు',
    bodyEn: 'No G.O. number is printed, or the number does not show up on goir.telangana.gov.in.',
    bodyTe: 'G.O. నంబర్ ముద్రించలేదు, లేదా goir.telangana.gov.in లో ఆ నంబర్ కనిపించదు.',
  },
  {
    titleEn: 'Ms vs Rt mismatch',
    titleTe: 'Ms / Rt తికమక',
    bodyEn: 'The series in the message (G.O.Ms.No. or G.O.Rt.No.) differs from the official record for that number.',
    bodyTe: 'సందేశంలోని సిరీస్ (G.O.Ms.No. లేదా G.O.Rt.No.) ఆ నంబర్ అధికారిక రికార్డుతో సరిపోలదు.',
  },
  {
    titleEn: 'URL shortener or APK download',
    titleTe: 'URL షార్ట్‌నర్ లేదా APK డౌన్‌లోడ్',
    bodyEn: 'Links such as bit.ly or tinyurl, or any .apk file asking you to install an "order viewer" or "DA app".',
    bodyTe: 'bit.ly లేదా tinyurl వంటి లింకులు, లేదా "ఆర్డర్ వ్యూయర్" / "DA యాప్" ఇన్‌స్టాల్ చేయమని అడిగే .apk ఫైల్.',
  },
  {
    titleEn: 'Old PRC / DA order shared as new',
    titleTe: 'పాత PRC / DA ఉత్తర్వు కొత్తదిగా',
    bodyEn: 'An older DA % or pay-revision order is forwarded as a fresh announcement. Check its date against the latest entries above.',
    bodyTe: 'పాత DA % లేదా వేతన సవరణ ఉత్తర్వును తాజా ప్రకటనగా ఫార్వర్డ్ చేస్తున్నారు. తేదీని పైన ఉన్న తాజా ఎంట్రీలతో పోల్చండి.',
  },
];

function hostnameOf(url: string) {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

export default function GoVerifyHelper() {
  const { t } = useLanguage();
  const [series, setSeries] = useState<GoSeries>('G.O.Ms.No.');
  const [number, setNumber] = useState('');
  const [dept, setDept] = useState('');
  const [year, setYear] = useState('');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'ok' | 'fail'>('idle');
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const cleanNumber = number.trim();
  const cleanDept = dept.trim();
  const yearTerm = year.length === 4 ? year : '';
  const hasQuery = cleanNumber !== '' || cleanDept !== '' || yearTerm !== '';
  const otherSeries: GoSeries = series === 'G.O.Ms.No.' ? 'G.O.Rt.No.' : 'G.O.Ms.No.';

  const matches = useMemo(() => {
    if (!hasQuery) return [];
    const deptTerm = cleanDept.toLocaleLowerCase();
    return GO_INTELLIGENCE_ENTRIES.filter(
      (entry) =>
        entry.goNumber.startsWith(series) &&
        (cleanNumber === '' || entry.goNumber === `${series}${cleanNumber}`) &&
        (deptTerm === '' || entry.dept.toLocaleLowerCase().includes(deptTerm)) &&
        (yearTerm === '' || entry.date.endsWith(`-${yearTerm}`))
    );
  }, [cleanDept, cleanNumber, hasQuery, series, yearTerm]);

  const otherSeriesHits = useMemo(() => {
    if (cleanNumber === '' || matches.length > 0) return [];
    return GO_INTELLIGENCE_ENTRIES.filter((entry) => entry.goNumber === `${otherSeries}${cleanNumber}`);
  }, [cleanNumber, matches.length, otherSeries]);

  const citation = useMemo(() => {
    if (cleanNumber === '') return '';
    const parts = [`${series}${cleanNumber}`];
    if (cleanDept !== '') parts.push(`Dept: ${cleanDept}`);
    if (yearTerm !== '') parts.push(`Year: ${yearTerm}`);
    return `Govt. of Telangana — ${parts.join(', ')}`;
  }, [cleanDept, cleanNumber, series, yearTerm]);

  const copyCitation = async () => {
    if (citation === '') return;
    try {
      await navigator.clipboard.writeText(citation);
      setCopyStatus('ok');
    } catch {
      setCopyStatus('fail');
    }
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopyStatus('idle'), 2200);
  };

  const resetAll = () => {
    setSeries('G.O.Ms.No.');
    setNumber('');
    setDept('');
    setYear('');
    setCopyStatus('idle');
  };

  const pillClass = (selected: boolean) =>
    `rounded-full px-3 py-2 text-xs font-semibold leading-tight transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-600/30 sm:text-sm ${
      selected ? 'neu-btn-slate' : 'neu-btn text-slate-700'
    }`;

  const inputClass =
    'neu-inset min-w-0 w-full rounded-xl px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-emerald-600/30';

  return (
    <div className="w-full min-w-0 space-y-6 text-slate-800">
      <header className="space-y-4">
        <div className="neu-raised min-w-0 rounded-3xl p-5 sm:p-7">
          <div className="flex items-start gap-3">
            <div className="neu-inset-sm mt-0.5 shrink-0 rounded-2xl p-3 text-emerald-700" aria-hidden="true">
              <FileSearch className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
                {t('G.O. citation checker • independent tool', 'G.O. ఉదహరణ తనిఖీ • స్వతంత్ర సాధనం')}
              </p>
              <h2 className="mt-1 break-words text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                {t('G.O. Verification Helper', 'G.O. ధృవీకరణ సహాయకం')}
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
                {t(
                  'Build a clean G.O. citation, check it against the local guide, and follow the official lookup steps before you act on any forwarded order.',
                  'ఏదైనా ఫార్వర్డ్ ఉత్తర్వు ఆధారంగా చర్య తీసుకునే ముందు, స్పష్టమైన G.O. ఉదహరణను తయారు చేసి, స్థానిక గైడ్‌తో సరిచూసి, అధికారిక నిర్ధారణ దశలను అనుసరించండి.'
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
              'Unofficial, independent helper. Not affiliated with the Government of Telangana. The final word is always the official order on goir.telangana.gov.in.',
              'ఇది అనధికారిక, స్వతంత్ర సహాయకం. తెలంగాణ ప్రభుత్వంతో అనుబంధం లేదు. తుది నిర్ణయం ఎల్లప్పుడూ goir.telangana.gov.in లోని అధికారిక ఉత్తర్వే.'
            )}
          </p>
        </aside>
      </header>

      <section className="neu-raised min-w-0 rounded-3xl p-4 sm:p-6" aria-labelledby="go-builder-heading">
        <h3 id="go-builder-heading" className="text-lg font-extrabold text-slate-900">
          {t('1. Build the citation', '1. ఉదహరణను తయారు చేయండి')}
        </h3>

        <div className="mt-4 space-y-5">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-600">{t('Series', 'సిరీస్')}</p>
            <div className="flex flex-wrap gap-2" role="group" aria-label={t('Select G.O. series', 'G.O. సిరీస్ ఎంచుకోండి')}>
              {SERIES_OPTIONS.map((item) => (
                <button
                  type="button"
                  key={item}
                  className={pillClass(series === item)}
                  aria-pressed={series === item}
                  onClick={() => setSeries(item)}
                >
                  {t(...SERIES_LABELS[item])}
                </button>
              ))}
            </div>
          </div>

          <div className="grid min-w-0 gap-4 sm:grid-cols-3">
            <div className="min-w-0">
              <label htmlFor="go-verify-number" className="mb-2 block text-sm font-bold text-slate-800">
                {t('G.O. number (digits)', 'G.O. నంబర్ (అంకెలు)')}
              </label>
              <input
                id="go-verify-number"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                value={number}
                onChange={(event) => setNumber(event.target.value.replace(/\D/g, '').slice(0, 5))}
                placeholder="130"
                className={inputClass}
              />
            </div>
            <div className="min-w-0">
              <label htmlFor="go-verify-dept" className="mb-2 block text-sm font-bold text-slate-800">
                {t('Dept keyword (optional)', 'శాఖ కీవర్డ్ (ఐచ్ఛికం)')}
              </label>
              <input
                id="go-verify-dept"
                type="text"
                autoComplete="off"
                value={dept}
                onChange={(event) => setDept(event.target.value)}
                placeholder={t('e.g. Finance', 'ఉదా. Finance')}
                className={inputClass}
              />
            </div>
            <div className="min-w-0">
              <label htmlFor="go-verify-year" className="mb-2 block text-sm font-bold text-slate-800">
                {t('Year (optional)', 'సంవత్సరం (ఐచ్ఛికం)')}
              </label>
              <input
                id="go-verify-year"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                value={year}
                onChange={(event) => setYear(event.target.value.replace(/\D/g, '').slice(0, 4))}
                placeholder="2026"
                className={inputClass}
              />
            </div>
          </div>

          <div className="neu-inset-sm min-w-0 rounded-2xl p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {t('Formatted citation', 'ఫార్మాట్ చేసిన ఉదహరణ')}
            </p>
            <p className="mt-2 min-h-6 break-words font-mono text-sm font-semibold text-slate-900" aria-live="polite">
              {citation !== '' ? citation : t('Enter a G.O. number to generate a citation.', 'ఉదహరణ తయారు చేయడానికి G.O. నంబర్ నమోదు చేయండి.')}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => void copyCitation()}
                disabled={citation === ''}
                className="neu-btn neu-btn-emerald inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-emerald-600/30 disabled:cursor-not-allowed disabled:opacity-50"
                aria-label={t('Copy citation to clipboard', 'ఉదహరణను క్లిప్‌బోర్డ్‌కు కాపీ చేయండి')}
              >
                {copyStatus === 'ok' ? (
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <Clipboard className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                {copyStatus === 'ok'
                  ? t('Copied', 'కాపీ అయింది')
                  : copyStatus === 'fail'
                    ? t('Copy unavailable', 'కాపీ చేయడం సాధ్యం కాలేదు')
                    : t('Copy Citation', 'ఉదహరణను కాపీ చేయండి')}
              </button>
              <button
                type="button"
                onClick={resetAll}
                className="neu-btn-slate rounded-xl px-4 py-2 text-sm font-semibold cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
              >
                {t('Reset', 'రీసెట్')}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="neu-raised min-w-0 rounded-3xl p-4 sm:p-6" aria-labelledby="go-local-heading">
        <div className="flex min-w-0 items-center gap-2">
          <Search className="h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
          <h3 id="go-local-heading" className="text-lg font-extrabold text-slate-900">
            {t('2. Check the local guide', '2. స్థానిక గైడ్‌ను తనిఖీ చేయండి')}
          </h3>
        </div>

        {!hasQuery && (
          <p className="mt-4 text-sm leading-6 text-slate-600">
            {t(
              'Enter a G.O. number, department keyword or year to search the local guide. This search runs entirely in your browser.',
              'స్థానిక గైడ్‌లో వెతకడానికి G.O. నంబర్, శాఖ కీవర్డ్ లేదా సంవత్సరం నమోదు చేయండి. ఈ శోధన పూర్తిగా మీ బ్రౌజర్‌లోనే జరుగుతుంది.'
            )}
          </p>
        )}

        {hasQuery && matches.length === 0 && (
          <div className="mt-4 space-y-3">
            <p className="rounded-xl bg-slate-100 px-4 py-3 text-sm font-semibold leading-6 text-slate-700" aria-live="polite">
              {t(
                'No matching entry in the local guide. This does not prove the order is fake: the guide covers only selected orders.',
                'స్థానిక గైడ్‌లో సరిపోలే ఎంట్రీ లేదు. ఇది ఉత్తర్వు నకిలీ అని రుజువు కాదు: ఈ గైడ్ ఎంపిక చేసిన ఉత్తర్వులను మాత్రమే కలిగి ఉంటుంది.'
              )}
            </p>
            {otherSeriesHits.length > 0 && (
              <p className="break-words rounded-xl bg-rose-50 px-4 py-3 text-sm font-semibold leading-6 text-rose-800">
                {t(
                  `Series mismatch: a local entry exists for this number under ${otherSeries} (${otherSeriesHits[0].goNumber}). Re-check the series printed on the order.`,
                  `సిరీస్ తేడా: ఈ నంబర్‌కు ${otherSeries} కింద స్థానిక ఎంట్రీ ఉంది (${otherSeriesHits[0].goNumber}). ఉత్తర్వుపై ముద్రించిన సిరీస్‌ను మళ్లీ చూడండి.`
                )}
              </p>
            )}
          </div>
        )}

        {matches.length > 0 && (
          <ul className="mt-4 grid min-w-0 gap-4" aria-label={t('Matching local entries', 'సరిపోలే స్థానిక ఎంట్రీలు')}>
            {matches.map((entry) => {
              const hostname = hostnameOf(entry.officialPortalUrl);
              return (
                <li key={entry.id} className="neu-inset-sm min-w-0 rounded-2xl p-4 sm:p-5">
                  <div className="flex min-w-0 flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="break-words text-sm font-extrabold text-emerald-800">{entry.goNumber}</p>
                      <p className="mt-1 text-xs font-medium text-slate-500">
                        <time dateTime={entry.date}>{entry.date}</time> <span aria-hidden="true">·</span> {entry.dept}
                      </p>
                    </div>
                    <span
                      className={`inline-flex shrink-0 rounded-full px-3 py-1 text-xs font-bold ring-1 ring-inset ${STATUS_CLASSES[entry.status]}`}
                    >
                      {t(entry.status, STATUS_TE[entry.status])}
                    </span>
                  </div>

                  {entry.supersededBy && (
                    <p className="mt-3 break-words rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold leading-5 text-rose-800">
                      <span className="font-extrabold">{t('Warning, superseded by:', 'హెచ్చరిక, దీని ద్వారా భర్తీ చేయబడింది:')}</span>{' '}
                      {entry.supersededBy}
                    </p>
                  )}

                  <h4 className="mt-3 break-words text-base font-extrabold leading-snug text-slate-900">{entry.titleEn}</h4>
                  <p className="mt-1 break-words text-sm font-semibold leading-relaxed text-slate-700" lang="te">
                    {entry.titleTe}
                  </p>

                  <div className="mt-3 space-y-2">
                    <p className="break-words text-sm leading-6 text-slate-700">{entry.summaryEn}</p>
                    <p className="break-words text-sm leading-6 text-slate-700" lang="te">
                      {entry.summaryTe}
                    </p>
                  </div>

                  <div className="mt-4 flex min-w-0 flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-3">
                    <p className="min-w-0 break-words text-xs text-slate-500">
                      {t('Official source', 'అధికారిక మూలం')}:{' '}
                      <span className="font-semibold text-slate-700">{hostname}</span>
                    </p>
                    <a
                      href={entry.officialPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex max-w-full items-center gap-1.5 break-all text-sm font-bold text-emerald-800 underline decoration-emerald-300 underline-offset-4 focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
                    >
                      <span className="break-all">{hostname}</span>
                      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="neu-raised min-w-0 rounded-3xl p-4 sm:p-6" aria-labelledby="go-manual-heading">
        <div className="flex min-w-0 items-center gap-2">
          <ListChecks className="h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
          <h3 id="go-manual-heading" className="text-lg font-extrabold text-slate-900">
            {t('3. Official manual lookup', '3. అధికారిక మాన్యువల్ నిర్ధారణ')}
          </h3>
        </div>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          {t(
            'The local guide is not a substitute for the official register. Confirm the order yourself:',
            'స్థానిక గైడ్ అధికారిక రిజిస్టర్‌కు ప్రత్యామ్నాయం కాదు. ఉత్తర్వును మీరే నిర్ధారించుకోండి:'
          )}
        </p>

        <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-slate-700 marker:font-bold marker:text-emerald-700">
          {LOOKUP_STEPS.map((step) => (
            <li key={step.en} className="min-w-0 break-words pl-1">
              {t(step.en, step.te)}
            </li>
          ))}
        </ol>

        <a
          href="https://goir.telangana.gov.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="neu-btn neu-btn-emerald mt-5 inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
        >
          <span className="break-all">{t('Open', 'తెరవండి')} goir.telangana.gov.in</span>
          <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
      </section>

      <section className="neu-raised min-w-0 rounded-3xl p-4 sm:p-6" aria-labelledby="go-redflags-heading">
        <div className="flex min-w-0 items-center gap-2">
          <ShieldAlert className="h-5 w-5 shrink-0 text-rose-700" aria-hidden="true" />
          <h3 id="go-redflags-heading" className="text-lg font-extrabold text-slate-900">
            {t('WhatsApp Fake-Forward Red Flags', 'వాట్సాప్ నకిలీ ఫార్వర్డ్ ప్రమాద సూచనలు')}
          </h3>
        </div>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          {t(
            'If a forwarded order shows any one of these, do not act on it. Verify on the official portal first.',
            'ఫార్వర్డ్ ఉత్తర్వులో ఇవి ఏవైనా ఉంటే, దాని ఆధారంగా చర్య తీసుకోకండి. ముందుగా అధికారిక పోర్టల్‌లో నిర్ధారించండి.'
          )}
        </p>

        <ul className="mt-4 grid min-w-0 gap-3">
          {RED_FLAGS.map((flag) => (
            <li key={flag.titleEn} className="neu-inset-sm flex min-w-0 items-start gap-3 rounded-2xl p-4">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-rose-700" aria-hidden="true" />
              <div className="min-w-0">
                <p className="break-words text-sm font-extrabold text-slate-900">{t(flag.titleEn, flag.titleTe)}</p>
                <p className="mt-1 break-words text-sm leading-6 text-slate-700">{t(flag.bodyEn, flag.bodyTe)}</p>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-4 break-words rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold leading-6 text-emerald-900">
          {t(
            'Never share OTPs, passwords or Aadhaar details in reply to a forwarded message, and never pay through a link you did not open yourself.',
            'ఫార్వర్డ్ మెసేజ్‌కు సమాధానంగా OTP, పాస్‌వర్డ్ లేదా ఆధార్ వివరాలు ఇవ్వకండి; మీరు స్వయంగా తెరవని లింక్ ద్వారా చెల్లింపు చేయకండి.'
          )}
        </p>
      </section>
    </div>
  );
}
