'use client';

import { useMemo, useState } from 'react';
import {
  ExternalLink,
  FilterX,
  Search,
  ShieldCheck,
} from 'lucide-react';
import {
  OFFICIAL_SOURCES,
  PORTAL_CATEGORIES,
  PORTAL_ROLES,
  type OfficialSourceEntry,
  type PortalCategory,
  type PortalRole,
} from '@/data/officialSources';
import { useLanguage } from '@/context/LanguageContext';

type CategoryFilter = PortalCategory | 'All';

const CATEGORY_TRANSLATIONS: Record<PortalCategory, string> = {
  'State & Admin': 'రాష్ట్రం & పరిపాలన',
  'Finance & Treasury': 'ఆర్థికం & ట్రెజరీ',
  'Audit, GPF & Pension': 'ఆడిట్, GPF & పెన్షన్',
  'Health & NEHS': 'ఆరోగ్యం & NEHS',
  'Education & Training': 'విద్య & శిక్షణ',
  'Recruitment & Tests': 'నియామకాలు & పరీక్షలు',
  'Police, PR & Municipal': 'పోలీస్, PR & పురపాలక',
  'Revenue, RTI & e-Services': 'రెవెన్యూ, RTI & ఇ-సేవలు',
  'Central Companion': 'కేంద్ర అనుబంధ పోర్టల్‌లు',
};

const ROLE_TRANSLATIONS: Record<PortalRole, string> = {
  All: 'అందరూ',
  'Clerks / DDO': 'క్లర్కులు / DDO',
  Teachers: 'ఉపాధ్యాయులు',
  Employees: 'ఉద్యోగులు',
  Pensioners: 'పెన్షనర్లు',
  Citizens: 'పౌరులు',
};

function OfficialBadge({ entry }: { entry: OfficialSourceEntry }) {
  const { t } = useLanguage();
  const isGovernment = entry.badge === 'gov-in';

  return (
    <div className="flex min-w-0 flex-wrap items-center gap-2">
      <span
        className={`inline-flex max-w-full items-center rounded-full px-2.5 py-1 text-xs font-bold ${
          isGovernment
            ? 'bg-emerald-100 text-emerald-800 ring-1 ring-emerald-200'
            : 'bg-sky-100 text-sky-800 ring-1 ring-sky-200'
        }`}
      >
        {isGovernment ? 'Official .gov.in ↗' : 'Official Partner ↗'}
      </span>
      <code className="min-w-0 break-all text-xs font-semibold text-slate-700">
        {entry.hostname}
      </code>
      {!isGovernment && entry.partnerNoteEn && entry.partnerNoteTe ? (
        <p className="w-full break-words text-xs leading-5 text-sky-900">
          {t(entry.partnerNoteEn, entry.partnerNoteTe)}
        </p>
      ) : null}
    </div>
  );
}

export default function OfficialPortalsHub() {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [role, setRole] = useState<PortalRole>('All');

  const filteredSources = useMemo(() => {
    const searchTerm = query.trim().toLocaleLowerCase();
    return OFFICIAL_SOURCES.filter((entry) => {
      const matchesSearch =
        !searchTerm ||
        [
          entry.nameEn,
          entry.nameTe,
          entry.deptEn,
          entry.deptTe,
          entry.hostname,
          entry.whenToUseEn,
          entry.whenToUseTe,
        ]
          .join(' ')
          .toLocaleLowerCase()
          .includes(searchTerm);

      return (
        matchesSearch &&
        (category === 'All' || entry.category === category) &&
        (role === 'All' || entry.roles.includes(role))
      );
    });
  }, [category, query, role]);

  const resetFilters = () => {
    setQuery('');
    setCategory('All');
    setRole('All');
  };

  const categoryLabel = (value: CategoryFilter) =>
    value === 'All' ? t('All', 'అన్నీ') : t(value, CATEGORY_TRANSLATIONS[value]);
  const roleLabel = (value: PortalRole) =>
    value === 'All' ? t('All roles', 'అన్ని పాత్రలు') : t(value, ROLE_TRANSLATIONS[value]);
  const pillClass = (selected: boolean) =>
    `min-h-10 rounded-full px-3 py-2 text-xs font-semibold leading-tight transition focus:outline-none focus:ring-2 focus:ring-emerald-600/50 focus:ring-offset-2 sm:text-sm ${
      selected ? 'neu-btn-emerald' : 'neu-btn text-slate-700'
    }`;

  return (
    <div className="w-full min-w-0 space-y-5 text-slate-800">
      <header className="space-y-4">
        <div className="neu-raised min-w-0 rounded-3xl p-5 sm:p-7">
          <div className="flex min-w-0 items-start gap-3">
            <div className="neu-inset-sm shrink-0 rounded-2xl p-3 text-emerald-700" aria-hidden="true">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-700">
                {t('Verified source directory', 'ధృవీకరించిన అధికారిక పోర్టల్‌లు')}
              </p>
              <h2 className="mt-1 break-words text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                {t('Official Portals Hub', 'అధికారిక పోర్టల్‌ల కేంద్రం')}
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
                {t(
                  'Find the right government portal and check its exact hostname before you sign in.',
                  'సరైన ప్రభుత్వ పోర్టల్‌ను కనుగొని, లాగిన్‌కు ముందు ఖచ్చితమైన హోస్ట్‌నేమ్‌ను తనిఖీ చేయండి.'
                )}
              </p>
            </div>
          </div>
        </div>
        <aside
          className="neu-raised min-w-0 rounded-2xl border-l-4 border-amber-500 bg-amber-50/90 p-4 text-sm leading-6 text-amber-950 sm:px-5"
          aria-label={t('Important unofficial-directory disclaimer', 'అనధికారిక డైరెక్టరీ నిరాకరణ')}
        >
          <p className="font-bold">
            {t(
              'Independent unofficial guide — NOT affiliated with Govt of Telangana. Always check the browser address bar before signing in.',
              'స్వతంత్ర అనధికారిక మార్గదర్శి — తెలంగాణ ప్రభుత్వంతో అనుబంధం లేదు. లాగిన్‌కు ముందు బ్రౌజర్ అడ్రస్ బార్‌ను తప్పనిసరిగా తనిఖీ చేయండి.'
            )}
          </p>
        </aside>
      </header>

      <section
        className="neu-raised min-w-0 space-y-5 rounded-3xl p-4 sm:p-6"
        aria-label={t('Portal search and filters', 'పోర్టల్ శోధన మరియు ఫిల్టర్లు')}
      >
        <div>
          <label htmlFor="official-portals-search" className="mb-2 block text-sm font-bold text-slate-800">
            {t('Search portals', 'పోర్టల్‌లను వెతకండి')}
          </label>
          <div className="neu-inset flex min-w-0 items-center gap-3 rounded-2xl px-3 py-2.5">
            <Search className="h-5 w-5 shrink-0 text-slate-500" aria-hidden="true" />
            <input
              id="official-portals-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t('Name, department, hostname or when to use…', 'పేరు, శాఖ, హోస్ట్‌నేమ్ లేదా ఉపయోగం…')}
              className="min-h-8 min-w-0 flex-1 rounded-md bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-600/40"
              aria-label={t(
                'Search by portal name, department, hostname or use',
                'పోర్టల్ పేరు, శాఖ, హోస్ట్‌నేమ్ లేదా ఉపయోగం ద్వారా వెతకండి'
              )}
            />
          </div>
        </div>

        <div className="min-w-0 space-y-2">
          <h3 className="text-sm font-bold text-slate-800">{t('Category', 'వర్గం')}</h3>
          <div className="flex min-w-0 flex-wrap gap-2">
            {(['All', ...PORTAL_CATEGORIES] as CategoryFilter[]).map((value) => (
              <button
                key={value}
                type="button"
                className={pillClass(category === value)}
                aria-pressed={category === value}
                aria-label={t(`Filter category: ${categoryLabel(value)}`, `వర్గం వడపోత: ${categoryLabel(value)}`)}
                onClick={() => setCategory(value)}
              >
                {categoryLabel(value)}
              </button>
            ))}
          </div>
        </div>

        <div className="min-w-0 space-y-2">
          <h3 className="text-sm font-bold text-slate-800">{t('Role', 'పాత్ర')}</h3>
          <div className="flex min-w-0 flex-wrap gap-2">
            {PORTAL_ROLES.map((value) => (
              <button
                key={value}
                type="button"
                className={pillClass(role === value)}
                aria-pressed={role === value}
                aria-label={t(`Filter role: ${roleLabel(value)}`, `పాత్ర వడపోత: ${roleLabel(value)}`)}
                onClick={() => setRole(value)}
              >
                {roleLabel(value)}
              </button>
            ))}
          </div>
        </div>

        <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-4">
          <p className="text-sm font-bold text-slate-700" aria-live="polite">
            {t(
              `${filteredSources.length} portal${filteredSources.length === 1 ? '' : 's'} found`,
              `${filteredSources.length} పోర్టల్‌లు కనిపించాయి`
            )}
          </p>
          <button
            type="button"
            className="neu-btn-slate inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-slate-600/50 focus:ring-offset-2"
            onClick={resetFilters}
            aria-label={t('Reset all portal filters', 'అన్ని పోర్టల్ వడపోతలను రీసెట్ చేయండి')}
          >
            <FilterX className="h-4 w-4" aria-hidden="true" />
            {t('Reset Filters', 'వడపోతలు రీసెట్')}
          </button>
        </div>
      </section>

      {filteredSources.length > 0 ? (
        <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-2">
          {filteredSources.map((entry) => (
            <article key={entry.id} className="neu-raised min-w-0 rounded-3xl p-4 sm:p-5">
              <div className="flex min-w-0 flex-col gap-4">
                <div className="min-w-0">
                  <p className="mb-1 text-xs font-bold uppercase tracking-wide text-slate-500">
                    {entry.category}
                  </p>
                  <h3 className="break-words text-lg font-extrabold leading-snug text-slate-900">
                    {t(entry.nameEn, entry.nameTe)}
                  </h3>
                  <p className="mt-1 break-words text-sm font-semibold text-slate-700">
                    {t(entry.deptEn, entry.deptTe)}
                  </p>
                  <div className="mt-3 min-w-0">
                    <OfficialBadge entry={entry} />
                  </div>
                </div>

                <dl className="grid min-w-0 gap-3 text-sm sm:grid-cols-2">
                  <div className="neu-inset-sm min-w-0 rounded-2xl p-3">
                    <dt className="font-bold text-slate-800">{t('When to use', 'ఎప్పుడు ఉపయోగించాలి')}</dt>
                    <dd className="mt-1 break-words leading-5 text-slate-700">
                      {t(entry.whenToUseEn, entry.whenToUseTe)}
                    </dd>
                  </div>
                  <div className="neu-inset-sm min-w-0 rounded-2xl p-3">
                    <dt className="font-bold text-slate-800">{t('Keep ready offline', 'ఆఫ్‌లైన్‌లో సిద్ధం ఉంచండి')}</dt>
                    <dd className="mt-1 break-words leading-5 text-slate-700">
                      {t(entry.keepReadyEn, entry.keepReadyTe)}
                    </dd>
                  </div>
                  <div className="neu-inset-sm min-w-0 rounded-2xl p-3 sm:col-span-2">
                    <dt className="font-bold text-slate-800">{t('Common trap', 'సాధారణ పొరపాటు')}</dt>
                    <dd className="mt-1 break-words leading-5 text-slate-700">
                      {t(entry.trapEn, entry.trapTe)}
                    </dd>
                  </div>
                </dl>

                <div className="flex min-w-0 flex-wrap items-center gap-2">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${entry.loginRequired ? 'bg-violet-100 text-violet-800' : 'bg-slate-100 text-slate-700'}`}>
                    {entry.loginRequired ? t('Login required', 'లాగిన్ అవసరం') : t('No login', 'లాగిన్ అవసరం లేదు')}
                  </span>
                  <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${entry.hasCaptcha ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-700'}`}>
                    {entry.hasCaptcha ? t('CAPTCHA', 'CAPTCHA') : t('No CAPTCHA noted', 'CAPTCHA లేదు')}
                  </span>
                  {entry.needsManualCheck || entry.httpStatus === 'Manual Check' ? (
                    <span className="rounded-full bg-rose-100 px-2.5 py-1 text-xs font-bold text-rose-800">
                      {t('Manual Check', 'మాన్యువల్‌గా తనిఖీ చేయండి')}
                    </span>
                  ) : null}
                </div>

                <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-3">
                  <p className="text-xs text-slate-600">
                    <span className="font-bold">{t('Last verified:', 'చివరిగా ధృవీకరించిన తేదీ:')}</span>{' '}
                    <time dateTime={entry.lastVerified}>{entry.lastVerified}</time>
                  </p>
                  <a
                    href={entry.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neu-btn-emerald inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-xl px-3 py-2 text-center text-sm font-bold focus:outline-none focus:ring-2 focus:ring-emerald-700/50 focus:ring-offset-2"
                    aria-label={t(`Open official portal: ${entry.hostname}`, `అధికారిక పోర్టల్ తెరవండి: ${entry.hostname}`)}
                  >
                    <span>{t('Open Official Portal ↗', 'అధికారిక పోర్టల్ తెరవండి ↗')}</span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="neu-raised min-w-0 rounded-3xl p-8 text-center">
          <h3 className="text-lg font-bold text-slate-900">
            {t('No portals match those filters', 'ఈ వడపోతలకు పోర్టల్‌లు లేవు')}
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            {t('Try a different search or reset the filters.', 'మరొక పదంతో వెతకండి లేదా వడపోతలను రీసెట్ చేయండి.')}
          </p>
        </div>
      )}
    </div>
  );
}
