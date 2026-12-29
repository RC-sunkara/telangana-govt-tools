'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import {
  MapPin,
  Search,
  Building2,
  ShieldAlert,
  PhoneCall,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Navigation,
  X,
  Copy,
  Check,
} from 'lucide-react';
import {
  TG_ALL_DISTRICTS,
  resolveTgPincode,
} from '@/data/telanganaPincodes';
import { useLanguage } from '@/context/LanguageContext';

function buildGoogleMapsUrl(name: string, district?: string) {
  const q = district ? `${name}, ${district}, Telangana` : `${name}, Telangana`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

export interface NehsHospitalRecord {
  id: number;
  name: string;
  type: 'Govt' | 'Private';
  nabh: boolean;
  district: string;
  address?: string;
  pincode?: string;
  specialties?: string;
  sourceTag?: 'govt-reference';
}

interface NehsDirectoryPayload {
  source: string;
  lastUpdated: string | null;
  count: number;
  hospitals: NehsHospitalRecord[];
}

const PAGE_SIZE = 20;

export default function NehsHospitalFinder() {
  const { lang } = useLanguage();
  const [pinInput, setPinInput] = useState('');
  const [districtFilter, setDistrictFilter] = useState('ALL');
  const [typeFilter, setTypeFilter] = useState<'ALL' | 'Govt' | 'Private'>('ALL');
  const [nabhOnly, setNabhOnly] = useState(false);
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Lazy-loaded static directory JSON (served free on Cloudflare Pages; zero backend)
  const [directory, setDirectory] = useState<NehsDirectoryPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);
  const [autoDistrictPrefix, setAutoDistrictPrefix] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const copyHelpline = async (num: string) => {
    try {
      await navigator.clipboard.writeText(num);
      setCopiedPhone(num);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedPhone(null), 1800);
    } catch {}
  };

  useEffect(() => {
    let active = true;
    const loadDirectory = async () => {
      setLoading(true);
      try {
        const res = await fetch('/data/nehs-hospitals.json?v=2026-12-29-847', {
          cache: 'no-cache',
        });
        if (!res.ok) return;
        const json = (await res.json()) as NehsDirectoryPayload;
        if (active && Array.isArray(json.hospitals)) {
          setDirectory(json);
        }
      } catch {
        // Gracefully remain in Pincode -> District & Wellness Centre mode
      } finally {
        if (active) setLoading(false);
      }
    };
    loadDirectory();
    return () => {
      active = false;
    };
  }, []);

  const pinLookup = useMemo(() => resolveTgPincode(pinInput), [pinInput]);
  const hasDirectoryData = (directory?.hospitals?.length ?? 0) > 0;
  const hasStandalonePincodes = useMemo(
    () => !!directory?.hospitals?.some((h) => !!h.pincode),
    [directory]
  );

  // Live hospital counts per district for dropdown & sibling zone chips
  const districtCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const h of directory?.hospitals ?? []) {
      const key = h.district.toLowerCase();
      counts[key] = (counts[key] ?? 0) + 1;
    }
    return counts;
  }, [directory]);

  // User-friendly 2-way PIN <-> District sync (100% local, zero external API calls)
  const handlePinChange = (raw: string) => {
    const cleaned = raw.replace(/\D/g, '').slice(0, 6);
    setPinInput(cleaned);
    setVisibleCount(PAGE_SIZE);

    const nextLookup = resolveTgPincode(cleaned);
    if (cleaned.length === 0) {
      setDistrictFilter('ALL');
      setAutoDistrictPrefix(null);
      return;
    }
    if (nextLookup.status === 'matched' && nextLookup.info) {
      const validDistricts = nextLookup.info.districts;
      const alreadyInZone =
        districtFilter !== 'ALL' &&
        validDistricts.some((d) => d.toLowerCase() === districtFilter.toLowerCase());
      if (!alreadyInZone || autoDistrictPrefix !== nextLookup.info.prefix) {
        setDistrictFilter(validDistricts[0]);
      }
      setAutoDistrictPrefix(nextLookup.info.prefix);
    } else {
      setAutoDistrictPrefix(null);
    }
  };

  const handleDistrictChange = (nextDistrict: string) => {
    setDistrictFilter(nextDistrict);
    setVisibleCount(PAGE_SIZE);
    setAutoDistrictPrefix(null);
    if (nextDistrict === 'ALL') {
      setPinInput('');
      return;
    }
    if (
      pinLookup.status === 'matched' &&
      pinLookup.info &&
      !pinLookup.info.districts.includes(nextDistrict)
    ) {
      setPinInput('');
    }
  };

  const scopedHospitals = useMemo(() => {
    if (!hasDirectoryData || !directory) return [] as NehsHospitalRecord[];
    const normQuery = query.trim().toLowerCase();
    return directory.hospitals.filter((h) => {
      if (districtFilter !== 'ALL') {
        if (h.district.toLowerCase() !== districtFilter.toLowerCase()) return false;
      } else if (pinLookup.status === 'matched' && pinLookup.info) {
        if (!pinLookup.info.districts.some((d) => d.toLowerCase() === h.district.toLowerCase())) {
          return false;
        }
      }
      if (normQuery) {
        const hay = `${h.name} ${h.district} ${h.address ?? ''} ${h.specialties ?? ''}`.toLowerCase();
        if (!hay.includes(normQuery)) return false;
      }
      return true;
    });
  }, [directory, hasDirectoryData, districtFilter, pinLookup, query]);

  const filterPillCounts = useMemo(() => {
    const all = scopedHospitals.length;
    const priv = scopedHospitals.filter((h) => h.type === 'Private').length;
    const govt = scopedHospitals.filter((h) => h.type === 'Govt').length;
    const nabhBase = typeFilter === 'ALL' ? scopedHospitals : scopedHospitals.filter((h) => h.type === typeFilter);
    const nabh = nabhBase.filter((h) => h.nabh).length;
    return { all, priv, govt, nabh };
  }, [scopedHospitals, typeFilter]);

  const totalNabhStatewide = useMemo(
    () => (directory?.hospitals ?? []).filter((h) => h.nabh).length,
    [directory]
  );

  const totalGovtStatewide = useMemo(
    () => (directory?.hospitals ?? []).filter((h) => h.type === 'Govt').length,
    [directory]
  );

  const nabhDistrictSummary = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const h of directory?.hospitals ?? []) {
      if (h.nabh) counts[h.district] = (counts[h.district] ?? 0) + 1;
    }
    const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    return {
      districtCount: entries.length,
      text: entries.map(([d, c]) => `${d} (${c})`).join(', '),
    };
  }, [directory]);

  const hasActiveFilters =
    pinInput.length > 0 ||
    districtFilter !== 'ALL' ||
    typeFilter !== 'ALL' ||
    nabhOnly ||
    query.trim().length > 0;

  const resetAllFilters = () => {
    setPinInput('');
    setDistrictFilter('ALL');
    setAutoDistrictPrefix(null);
    setTypeFilter('ALL');
    setNabhOnly(false);
    setQuery('');
    setVisibleCount(PAGE_SIZE);
  };

  const filteredResults = useMemo(() => {
    if (!hasDirectoryData || !directory) {
      return { exactPin: [] as NehsHospitalRecord[], districtFallback: [] as NehsHospitalRecord[] };
    }
    const cleanPin = pinLookup.pin;
    const passesTypeNabh = (h: NehsHospitalRecord) => {
      if (typeFilter !== 'ALL' && h.type !== typeFilter) return false;
      if (nabhOnly && !h.nabh) return false;
      return true;
    };

    const matching = scopedHospitals.filter(passesTypeNabh);
    if (cleanPin.length === 6 && pinLookup.status === 'matched' && hasStandalonePincodes) {
      const exactPin = matching.filter((h) => h.pincode === cleanPin);
      const exactIds = new Set(exactPin.map((h) => h.id));
      const districtFallback = matching.filter((h) => !exactIds.has(h.id));
      return { exactPin, districtFallback };
    }
    return { exactPin: [], districtFallback: matching };
  }, [directory, hasDirectoryData, scopedHospitals, pinLookup, typeFilter, nabhOnly, hasStandalonePincodes]);

  const totalMatches = filteredResults.exactPin.length + filteredResults.districtFallback.length;
  const shownFallback = filteredResults.districtFallback.slice(
    0,
    Math.max(0, visibleCount - filteredResults.exactPin.length)
  );

  return (
    <section className="neu-raised rounded-3xl p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="space-y-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-emerald-700 shrink-0" aria-hidden="true" />
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
              {lang === 'te'
                ? 'పిన్ కోడ్ లేదా జిల్లా ద్వారా NEHS ఆసుపత్రులు వెతకండి'
                : 'NEHS Network Hospital Finder (PIN Code or District)'}
            </h2>
          </div>
          {hasDirectoryData && directory?.lastUpdated && (
            <span className="rounded-full bg-amber-100 text-amber-950 border border-amber-300/70 px-3 py-1 text-[11px] font-bold">
              {lang === 'te' ? `స్నాప్‌షాట్: ${directory.lastUpdated} — లైవ్ తనిఖీ చేయండి` : `Snapshot: ${directory.lastUpdated} — Verify Live`}
            </span>
          )}
        </div>
        <p className="text-xs sm:text-sm text-slate-600">
          {lang === 'te'
            ? '6-అంకెల పిన్ కోడ్ (500001–509999) నమోదు చేయగానే జిల్లా ఆటోమేటిక్‌గా ఎంపికై ఆసుపత్రులు వెంటనే చూపిస్తాయి — లేదా నేరుగా జిల్లా ఎంచుకోండి. 100% మీ బ్రౌజర్‌లోనే.'
            : 'Enter any Telangana 6-digit PIN code (500001–509999) to auto-select its district and search hospitals instantly — or pick any district directly. 100% local in your browser.'}
        </p>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs sm:text-sm">
        <label className="block">
          <span className="font-bold text-slate-700">
            {lang === 'te' ? '6-అంకెల పిన్ కోడ్' : '6-Digit PIN Code'}
          </span>
          <div className="relative mt-1">
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={pinInput}
              onChange={(e) => handlePinChange(e.target.value)}
              placeholder="e.g., 500081"
              className="neu-inset w-full rounded-xl pl-3 pr-9 py-2.5 min-h-[42px] text-sm font-extrabold tracking-wider focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
              aria-label="Enter 6-digit Telangana PIN code"
            />
            {pinInput ? (
              <button
                type="button"
                onClick={() => handlePinChange('')}
                aria-label="Clear PIN code"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <Search className="h-4 w-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            )}
          </div>
        </label>

        <label className="block">
          <div className="flex items-center justify-between gap-1">
            <span className="font-bold text-slate-700">
              {lang === 'te' ? 'జిల్లా (33 జిల్లాలు)' : 'District (33 Districts)'}
            </span>
            {autoDistrictPrefix && districtFilter !== 'ALL' && (
              <span className="rounded-full bg-emerald-100 text-emerald-800 px-1.5 py-0.5 text-[10px] font-extrabold">
                {lang === 'te' ? `పిన్ ${autoDistrictPrefix}xxx నుండి ఆటో` : `Auto: ${autoDistrictPrefix}xxx`}
              </span>
            )}
          </div>
          <select
            value={districtFilter}
            onChange={(e) => handleDistrictChange(e.target.value)}
            className="neu-inset mt-1 w-full rounded-xl px-3 py-2.5 min-h-[42px] text-sm font-semibold"
          >
            <option value="ALL">
              {lang === 'te'
                ? `అన్ని జిల్లాలు (${directory?.hospitals?.length ?? 0})`
                : `All Telangana Districts (${directory?.hospitals?.length ?? 0})`}
            </option>
            {TG_ALL_DISTRICTS.map((d) => {
              const cnt = districtCounts[d.toLowerCase()];
              return (
                <option key={d} value={d}>
                  {cnt !== undefined ? `${d} (${cnt})` : d}
                </option>
              );
            })}
          </select>
        </label>

        <label className="block">
          <span className="font-bold text-slate-700">
            {lang === 'te' ? 'ఆసుపత్రి పేరు వెతకండి' : 'Hospital Name'}
          </span>
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder={lang === 'te' ? 'ఉదా: Apollo, Care, Eye, Dental...' : 'e.g., Apollo, Care, Eye, Dental...'}
            disabled={!hasDirectoryData}
            className={`neu-inset mt-1 w-full rounded-xl px-3 py-2.5 min-h-[42px] text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600/30 ${
              !hasDirectoryData ? 'opacity-60 cursor-not-allowed' : ''
            }`}
          />
        </label>

        <div className="space-y-1">
          <span className="font-bold text-slate-700 block">
            {lang === 'te' ? 'రకం & NABH (లైవ్ సంఖ్య)' : 'Type & NABH (Live Count)'}
          </span>
          <div className="flex flex-wrap items-center gap-1 pt-0.5">
            {([
              { id: 'ALL' as const, label: lang === 'te' ? 'అన్నీ' : 'All', count: filterPillCounts.all },
              { id: 'Private' as const, label: 'Private', count: filterPillCounts.priv },
              { id: 'Govt' as const, label: 'Govt', count: filterPillCounts.govt },
            ]).map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={typeFilter === opt.id}
                onClick={() => {
                  setTypeFilter(opt.id);
                  setVisibleCount(PAGE_SIZE);
                }}
                disabled={!hasDirectoryData}
                className={`rounded-lg px-2 py-2 min-h-[38px] text-[11px] font-bold transition ${
                  !hasDirectoryData
                    ? 'bg-slate-200/70 text-slate-400 cursor-not-allowed'
                    : typeFilter === opt.id
                      ? 'bg-slate-900 text-white cursor-pointer'
                      : opt.id === 'Govt' && opt.count === 0
                        ? 'bg-sky-50 border border-sky-200 text-sky-800 hover:bg-sky-100 cursor-pointer'
                        : 'neu-btn text-slate-700 cursor-pointer'
                }`}
              >
                {hasDirectoryData ? `${opt.label} (${opt.count})` : opt.label}
              </button>
            ))}
            <button
              type="button"
              aria-pressed={nabhOnly}
              onClick={() => {
                setNabhOnly((prev) => !prev);
                setVisibleCount(PAGE_SIZE);
              }}
              disabled={!hasDirectoryData}
              className={`rounded-lg px-2.5 py-2 min-h-[38px] text-[11px] font-bold transition ${
                !hasDirectoryData
                  ? 'bg-slate-200/70 text-slate-400 cursor-not-allowed'
                  : nabhOnly
                    ? 'bg-emerald-700 text-white cursor-pointer'
                    : 'neu-btn text-slate-700 cursor-pointer'
              }`}
            >
              {hasDirectoryData ? `NABH (${filterPillCounts.nabh})` : 'NABH'}
            </button>
          </div>
        </div>
      </div>

      {/* Quick PIN Sample Pills */}
      <div className="flex flex-wrap items-center gap-2 text-[11px]">
        <span className="font-bold text-slate-500">
          {lang === 'te' ? 'త్వరిత ఉదాహరణలు:' : 'Quick PINs:'}
        </span>
        {[
          { pin: '500081', label: '500081 (Hyderabad)' },
          { pin: '506001', label: '506001 (Hanumakonda)' },
          { pin: '505001', label: '505001 (Karimnagar)' },
          { pin: '507001', label: '507001 (Khammam)' },
          { pin: '509001', label: '509001 (Mahabubnagar)' },
        ].map((sample) => (
          <button
            key={sample.pin}
            type="button"
            onClick={() => handlePinChange(sample.pin)}
            className={`rounded-lg border px-2.5 py-1 font-semibold cursor-pointer transition ${
              pinInput === sample.pin
                ? 'bg-emerald-700 border-emerald-700 text-white'
                : 'bg-white/70 hover:bg-white border-slate-200/90 text-slate-700'
            }`}
          >
            {sample.label}
          </button>
        ))}
      </div>

      {/* PIN Lookup Result Banner */}
      {pinLookup.status === 'outside_tg' && (
        <div className="rounded-2xl bg-amber-50 border border-amber-300/80 p-4 text-xs sm:text-sm text-amber-900">
          <p className="font-bold">
            {lang === 'te'
              ? `"${pinLookup.pin}" తెలంగాణ పోస్టల్ పరిధి (500xxx–509xxx) లో లేదు.`
              : `PIN "${pinLookup.pin}" is outside the Telangana postal region (500xxx–509xxx).`}
          </p>
          <p className="mt-1 text-xs">
            {lang === 'te'
              ? 'ఇతర రాష్ట్రాలలో ఎమర్జెన్సీ లేదా ప్రత్యేక ఆసుపత్రుల కోసం nehs.telangana.gov.in లో తనిఖీ చేయండి లేదా 104 కు కాల్ చేయండి.'
              : 'For out-of-state treatment or referrals, verify eligibility directly on nehs.telangana.gov.in or call 104.'}
          </p>
        </div>
      )}

      {pinLookup.status === 'matched' && pinLookup.info && (
        <div className="neu-inset-sm rounded-2xl p-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="space-y-2">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800">
              {lang === 'te'
                ? `పిన్ ప్రిఫిక్స్ ${pinLookup.info.prefix}xxx • ${pinLookup.info.regionTe}`
                : `PIN Prefix ${pinLookup.info.prefix}xxx • ${pinLookup.info.regionEn}`}
            </p>
            <p className="text-[11px] font-semibold text-slate-700">
              {lang === 'te'
                ? 'ఆటోమేటిక్‌గా జిల్లా ఎంపికైంది — పక్క జిల్లాకు మారడానికి క్లిక్ చేయండి:'
                : 'Auto-assigned district — tap any sibling district in this PIN zone:'}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {pinLookup.info.districts.map((dist) => {
                const cnt = districtCounts[dist.toLowerCase()] ?? 0;
                const active = districtFilter === dist;
                return (
                  <button
                    key={dist}
                    type="button"
                    onClick={() => {
                      setDistrictFilter(dist);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    className={`rounded-lg px-2.5 py-1 text-xs font-bold cursor-pointer transition border ${
                      active
                        ? 'bg-emerald-700 text-white border-emerald-700'
                        : 'bg-white text-slate-800 border-slate-300 hover:bg-emerald-50'
                    }`}
                  >
                    {hasDirectoryData ? `${dist} (${cnt})` : dist}
                  </button>
                );
              })}
              {pinLookup.info.districts.length > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    setDistrictFilter('ALL');
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold cursor-pointer transition border ${
                    districtFilter === 'ALL'
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {lang === 'te'
                    ? `అన్నీ (${pinLookup.info.prefix}xxx)`
                    : `All in ${pinLookup.info.prefix}xxx`}
                </button>
              )}
            </div>
            <p className="text-[11px] text-slate-500">
              {lang === 'te'
                ? 'సరిహద్దు మండలాలలో పక్క జిల్లాల పిన్ కోడ్ ఓవర్‌ల్యాప్ ఉండవచ్చు.'
                : 'Minor overlaps can occur along border mandals sharing the same 3-digit postal prefix.'}
            </p>
          </div>

          <div className="space-y-1.5">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-sky-800 flex items-center gap-1">
              <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'te' ? 'దగ్గరలోని వెల్‌నెస్ సెంటర్లు (OP & మందులు)' : 'Nearest Operational Wellness Centres'}</span>
            </p>
            <div className="flex flex-wrap gap-1.5">
              {pinLookup.info.wellnessCentres.map((wc) => (
                <a
                  key={wc}
                  href={buildGoogleMapsUrl(`NEHS Wellness Centre ${wc}`, wc)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg bg-white hover:bg-sky-50 border border-sky-200 px-2.5 py-1 text-xs font-bold text-sky-900 transition"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  <span>{wc}</span>
                  <Navigation className="h-3 w-3 text-sky-600" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Hospital Directory Results OR Live Official Lookup Guide */}
      {loading && (
        <p className="text-xs text-slate-500">
          {lang === 'te' ? 'ఆసుపత్రి డేటా లోడ్ అవుతోంది...' : 'Checking local institutional directory…'}
        </p>
      )}

      {!loading && hasDirectoryData && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-700">
            <span>
              {hasStandalonePincodes
                ? (lang === 'te'
                  ? `మొత్తం ${totalMatches} ఆసుపత్రులు దొరికాయి (ఖచ్చితమైన పిన్: ${filteredResults.exactPin.length})`
                  : `Found ${totalMatches} institutional hospital(s) (${filteredResults.exactPin.length} exact PIN match${filteredResults.exactPin.length === 1 ? '' : 'es'})`)
                : districtFilter !== 'ALL'
                  ? (lang === 'te'
                    ? `${districtFilter} జిల్లాలో ${totalMatches}${nabhOnly ? ' NABH' : ''}${typeFilter !== 'ALL' ? ` ${typeFilter}` : ''} ఆసుపత్రులు${pinLookup.pin ? ` (పిన్ ${pinLookup.pin} నుండి ఆటో)` : ''}`
                    : `Showing ${totalMatches}${nabhOnly ? ' NABH' : ''}${typeFilter !== 'ALL' ? ` ${typeFilter}` : ''} hospital(s) in ${districtFilter}${pinLookup.pin ? ` (auto-assigned from PIN ${pinLookup.pin})` : ''}`)
                  : pinLookup.status === 'matched' && pinLookup.info
                    ? (lang === 'te'
                      ? `పిన్ ${pinLookup.info.prefix}xxx జిల్లాలన్నింటిలో ${totalMatches}${nabhOnly ? ' NABH' : ''} ఆసుపత్రులు`
                      : `Showing ${totalMatches}${nabhOnly ? ' NABH' : ''}${typeFilter !== 'ALL' ? ` ${typeFilter}` : ''} hospital(s) across all ${pinLookup.info.prefix}xxx districts`)
                    : (lang === 'te'
                      ? `మొత్తం ${totalMatches}${nabhOnly ? ' NABH' : ''}${typeFilter !== 'ALL' ? ` ${typeFilter}` : ''} ఆసుపత్రులు (వ్యక్తిగత వివరాలు లేవు)`
                      : `Showing ${totalMatches}${nabhOnly ? ' NABH' : ''}${typeFilter !== 'ALL' ? ` ${typeFilter}` : ''} hospital(s) (zero personal staff data)`)}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="neu-btn rounded-lg px-2.5 py-1 text-[11px] font-bold text-slate-700 cursor-pointer"
              >
                {lang === 'te' ? 'ఫిల్టర్లు రీసెట్' : 'Reset Filters'}
              </button>
            )}
          </div>

          {typeFilter === 'Govt' && totalMatches > 0 && (
            <div className="rounded-2xl bg-sky-50 border border-sky-200 px-4 py-2.5 text-xs text-sky-950 flex flex-wrap items-center justify-between gap-2">
              <span>
                {lang === 'te'
                  ? 'తెలంగాణ ప్రభుత్వ ఆసుపత్రులు (DME/TVVP రిఫరెన్స్ — 33 జిల్లాలు). అడ్మిషన్ ముందు NEHS క్యాష్‌లెస్ డెస్క్ ఉన్నదో లేదో నిర్ధారించుకోండి లేదా 104 కు కాల్ చేయండి.'
                  : 'Telangana Govt public hospitals (DME/TVVP reference across 33 districts; nehs.telangana.gov.in lists Private rows separately). Confirm active NEHS desk on arrival or call 104.'}
              </span>
              <a
                href="https://nehs.telangana.gov.in/hospitals/empanelled-list"
                target="_blank"
                rel="noopener noreferrer"
                className="font-extrabold text-sky-900 underline underline-offset-2 shrink-0"
              >
                {lang === 'te' ? 'అధికారిక పోర్టల్ ↗' : 'Official Portal ↗'}
              </a>
            </div>
          )}

          {filteredResults.exactPin.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                {lang === 'te' ? `ఖచ్చితమైన పిన్ కోడ్ ${pinLookup.pin} ఆసుపత్రులు` : `Exact PIN ${pinLookup.pin} Matches`}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredResults.exactPin.map((h) => (
                  <article key={h.id} className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-3.5 space-y-1.5 text-xs">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h4 className="font-extrabold text-slate-900">{h.name}</h4>
                      <div className="flex gap-1 shrink-0">
                        <span className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${h.type === 'Govt' ? 'bg-sky-100 text-sky-900' : 'bg-slate-200 text-slate-800'}`}>
                          {h.type}
                        </span>
                        {h.nabh && (
                          <span className="rounded-md bg-emerald-700 text-white px-2 py-0.5 text-[10px] font-bold">
                            NABH
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                      <p className="text-slate-600">
                        {h.district}
                        {h.pincode ? ` • PIN ${h.pincode}` : ''}
                      </p>
                      <a
                        href={buildGoogleMapsUrl(h.name, h.district)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-white hover:bg-emerald-100 border border-emerald-300 px-2.5 py-1 text-[11px] font-bold text-emerald-900 transition shrink-0"
                      >
                        <Navigation className="h-3 w-3" aria-hidden="true" />
                        <span>{lang === 'te' ? 'గూగుల్ మ్యాప్స్' : 'Google Maps'}</span>
                      </a>
                    </div>
                    {h.address && <p className="text-[11px] text-slate-500">{h.address}</p>}
                    {h.specialties && <p className="text-[11px] font-semibold text-emerald-900">{h.specialties}</p>}
                  </article>
                ))}
              </div>
            </div>
          )}

          {shownFallback.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                {pinLookup.status === 'matched'
                  ? (lang === 'te' ? 'సరిపోయే జిల్లాలలోని ఆసుపత్రులు' : 'Hospitals in Matching District(s)')
                  : (lang === 'te' ? 'ఎంప్యానెల్ ఆసుపత్రుల జాబితా' : 'Empanelled Hospital Listings')}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {shownFallback.map((h) => (
                  <article key={h.id} className="neu-inset-sm rounded-2xl p-3.5 space-y-1.5 text-xs">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h4 className="font-extrabold text-slate-900">{h.name}</h4>
                      <div className="flex gap-1 shrink-0">
                        <span className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${h.type === 'Govt' ? 'bg-sky-100 text-sky-900' : 'bg-slate-200 text-slate-800'}`}>
                          {h.type}
                        </span>
                        {h.nabh && (
                          <span className="rounded-md bg-emerald-700 text-white px-2 py-0.5 text-[10px] font-bold">
                            NABH
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                      <p className="text-slate-600">
                        {h.district}
                        {h.pincode ? ` • PIN ${h.pincode}` : ''}
                      </p>
                      <a
                        href={buildGoogleMapsUrl(h.name, h.district)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-white hover:bg-sky-50 border border-slate-300/90 px-2.5 py-1 text-[11px] font-bold text-slate-800 transition shrink-0"
                      >
                        <Navigation className="h-3 w-3 text-emerald-700" aria-hidden="true" />
                        <span>{lang === 'te' ? 'గూగుల్ మ్యాప్స్' : 'Google Maps'}</span>
                      </a>
                    </div>
                    {h.address && <p className="text-[11px] text-slate-500">{h.address}</p>}
                    {h.specialties && <p className="text-[11px] font-semibold text-emerald-900">{h.specialties}</p>}
                  </article>
                ))}
              </div>
            </div>
          )}

          {totalMatches === 0 && (
            <div className={`rounded-2xl border p-4 space-y-2.5 text-xs sm:text-sm ${
              typeFilter === 'Govt'
                ? 'bg-sky-50 border-sky-200 text-sky-950'
                : 'bg-amber-50/80 border-amber-200 text-amber-950'
            }`}>
              {typeFilter === 'Govt' ? (
                <>
                  <p className="font-extrabold">
                    {lang === 'te'
                      ? `ప్రస్తుత ఫిల్టర్లకు 0 ప్రభుత్వ ఆసుపత్రులు సరిపోలాయి (డైరెక్టరీలో మొత్తం ${totalGovtStatewide} ఉన్నాయి)`
                      : `0 Government hospital(s) match your current filters (${totalGovtStatewide} total across 33 districts)`}
                  </p>
                  <p className="text-xs leading-relaxed">
                    {lang === 'te'
                      ? `ఈ జాబితాలో NIMS, Gandhi, Osmania, MGM, జిల్లా & ఏరియా ఆసుపత్రులతో కలిపి ${totalGovtStatewide} తెలంగాణ ప్రభుత్వ ఆసుపత్రులు ఉన్నాయి (ప్రస్తుత శోధన పదం లేదా NABH ఫిల్టర్ వల్ల 0 ఫలితాలు వచ్చాయి).`
                      : `This directory includes ${totalGovtStatewide} Telangana Government hospital reference entries (NIMS, Gandhi, Osmania, MGM, District & Area Hospitals). Your current search term, district, or NABH filter excluded them — clear the filters to view all Govt entries.`}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        setDistrictFilter('ALL');
                        setPinInput('');
                        setAutoDistrictPrefix(null);
                        setNabhOnly(false);
                        setQuery('');
                        setTypeFilter('Govt');
                        setVisibleCount(PAGE_SIZE);
                      }}
                      className="neu-btn-emerald rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer"
                    >
                      {lang === 'te'
                        ? `అన్ని ${totalGovtStatewide} ప్రభుత్వ ఆసుపత్రులు చూపించు`
                        : `Show All ${totalGovtStatewide} Govt Hospitals`}
                    </button>
                    {filterPillCounts.priv > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setTypeFilter('Private');
                          setVisibleCount(PAGE_SIZE);
                        }}
                        className="neu-btn rounded-xl px-3.5 py-2 text-xs font-bold text-slate-800 cursor-pointer"
                      >
                        {lang === 'te'
                          ? `ప్రైవేట్ ఆసుపత్రులు చూపించు (${filterPillCounts.priv})`
                          : `Show Private Hospitals (${filterPillCounts.priv})`}
                      </button>
                    )}
                    <a
                      href="https://nehs.telangana.gov.in/hospitals/empanelled-list"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neu-btn rounded-xl px-3.5 py-2 text-xs font-bold text-slate-800 inline-flex items-center"
                    >
                      {lang === 'te' ? 'అధికారిక NEHS పోర్టల్ ↗' : 'Check Official NEHS Portal ↗'}
                    </a>
                  </div>
                </>
              ) : nabhOnly ? (
                <>
                  <p className="font-extrabold">
                    {lang === 'te'
                      ? `${districtFilter !== 'ALL' ? `${districtFilter} జిల్లాలో ` : ''}NABH ఆసుపత్రులు 0 ఉన్నాయి (రాష్ట్రవ్యాప్తంగా మొత్తం ${totalNabhStatewide} మాత్రమే)`
                      : `0 NABH-accredited listings${districtFilter !== 'ALL' ? ` in ${districtFilter}` : ''} (${totalNabhStatewide} statewide)`}
                  </p>
                  <p className="text-xs leading-relaxed">
                    {lang === 'te'
                      ? `ప్రస్తుత జాబితాలో NABH ఆసుపత్రులు ${nabhDistrictSummary.districtCount} జిల్లాల్లో మాత్రమే ఉన్నాయి: ${nabhDistrictSummary.text}.`
                      : `In the current list, NABH hospitals appear in ${nabhDistrictSummary.districtCount} districts: ${nabhDistrictSummary.text}.`}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        setDistrictFilter('ALL');
                        setPinInput('');
                        setAutoDistrictPrefix(null);
                        setTypeFilter('ALL');
                        setQuery('');
                        setVisibleCount(PAGE_SIZE);
                      }}
                      className="neu-btn-emerald rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer"
                    >
                      {lang === 'te'
                        ? `అన్ని ${totalNabhStatewide} NABH ఆసుపత్రులు చూపించు`
                        : `Show all ${totalNabhStatewide} NABH hospitals`}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setNabhOnly(false);
                        setVisibleCount(PAGE_SIZE);
                      }}
                      className="neu-btn rounded-xl px-3.5 py-2 text-xs font-bold text-slate-800 cursor-pointer"
                    >
                      {lang === 'te' ? 'NABH ఫిల్టర్ తీసివేయి' : 'Clear NABH Filter'}
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs">
                    {lang === 'te'
                      ? 'ఈ ఫిల్టర్లకు సరిపోయే ఆసుపత్రులు లేవు.'
                      : 'No matching entries for these filters.'}
                  </p>
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="neu-btn rounded-lg px-3 py-1.5 text-xs font-bold text-slate-800 cursor-pointer"
                  >
                    {lang === 'te' ? 'అన్నీ రీసెట్' : 'Reset All Filters'}
                  </button>
                </div>
              )}
            </div>
          )}

          {(totalMatches > visibleCount || (visibleCount > PAGE_SIZE && totalMatches > PAGE_SIZE)) && (
            <div className="flex justify-center gap-2 pt-1">
              {totalMatches > visibleCount && (
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  className="neu-btn inline-flex items-center gap-1 rounded-xl px-4 py-2 text-xs font-extrabold text-slate-800 cursor-pointer"
                >
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  <span>{lang === 'te' ? 'మరిన్ని చూపించు' : `Show More (${totalMatches - visibleCount} left)`}</span>
                </button>
              )}
              {visibleCount > PAGE_SIZE && (
                <button
                  type="button"
                  onClick={() => setVisibleCount(PAGE_SIZE)}
                  className="neu-btn inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-bold text-slate-600 cursor-pointer"
                >
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  <span>{lang === 'te' ? 'కుదించు' : 'Collapse'}</span>
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {!loading && !hasDirectoryData && (
        <div className="rounded-2xl bg-sky-50/80 border border-sky-200 p-4 space-y-2 text-xs sm:text-sm text-slate-800">
          <p className="font-extrabold text-sky-950">
            {lang === 'te'
              ? 'లైవ్ ఆసుపత్రి ఎంప్యానెల్‌మెంట్ జాబితా కోసం అధికారిక దశలు:'
              : 'How to Verify Live Empanelled Hospitals Right Now:'}
          </p>
          <ol className="list-decimal list-inside space-y-1 text-xs text-slate-700">
            <li>
              {lang === 'te'
                ? 'అధికారిక పోర్టల్ తెరవండి: nehs.telangana.gov.in → Network Hospitals.'
                : 'Open the official portal: nehs.telangana.gov.in → Network Hospitals Directory.'}
            </li>
            <li>
              {pinLookup.status === 'matched' && pinLookup.info
                ? (lang === 'te'
                  ? `District డ్రాప్‌డౌన్‌లో "${pinLookup.info.districts.join(' / ')}" ఎంచుకోండి.`
                  : `Select "${pinLookup.info.districts.join(' / ')}" in the District filter dropdown.`)
                : districtFilter !== 'ALL'
                  ? (lang === 'te'
                    ? `District డ్రాప్‌డౌన్‌లో "${districtFilter}" ఎంచుకోండి.`
                    : `Select "${districtFilter}" in the District filter dropdown.`)
                  : (lang === 'te'
                    ? 'మీ జిల్లా మరియు Govt / Private (NABH / Non-NABH) ఫిల్టర్ ఎంచుకోండి.'
                    : 'Choose your District and Hospital Type (Govt / Private / NABH).')}
            </li>
            <li>
              {lang === 'te'
                ? 'అడ్మిషన్ ముందు ఆసుపత్రి NEHS డెస్క్ లేదా 104 / 7042420033 (Press 5) ద్వారా క్యాష్‌లెస్ స్థితిని నిర్ధారించుకోండి.'
                : 'Confirm active cashless status at the hospital NEHS desk or call 104 / 7042420033 (Press 5) before non-emergency admission.'}
            </li>
          </ol>
        </div>
      )}

      {/* Prominent Legal Disclaimer & Source Attribution (Mandatory Safeguard) */}
      <div className="rounded-2xl bg-amber-50/90 border border-amber-300/90 p-4 space-y-2 text-[11px] sm:text-xs text-amber-950 leading-relaxed">
        <p className="font-extrabold flex items-center gap-1.5 text-amber-900">
          <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            {lang === 'te'
              ? 'ముఖ్య గమనిక / చట్టపరమైన డిస్‌క్లెయిమర్ — సపోర్ట్ గైడ్ మాత్రమే'
              : 'Important Legal Disclaimer — Independent Support Guide Only'}
          </span>
        </p>
        {lang === 'te' ? (
          <p>
            <strong>TG Employee Services Hub (tgdesk.in)</strong> ఒక స్వతంత్ర విద్యా/సమాచార <strong>సహాయక గైడ్ మాత్రమే</strong>. ఇది తెలంగాణ ప్రభుత్వం, Employee Health Care Trust (EHCT) లేదా <strong>nehs.telangana.gov.in</strong> యొక్క అధికారిక వెబ్‌సైట్ కాదు. ఆసుపత్రుల ఎంప్యానెల్‌మెంట్, NABH హోదా, స్పెషాలిటీలు &amp; క్యాష్‌లెస్ ప్యాకేజీ అర్హతలు ముందస్తు సమాచారం లేకుండా మారవచ్చు. అత్యవసరం కాని అడ్మిషన్ లేదా చికిత్సకు ముందు తప్పకుండా అధికారిక పోర్టల్ (<strong>nehs.telangana.gov.in</strong>) లో, ఆసుపత్రి రిసెప్షన్/డెస్క్‌లో లేదా <strong>104 / 7042420033 (Press 5)</strong> ద్వారా నిర్ధారించుకోండి. ఈ సపోర్ట్ గైడ్ ఆధారంగా తీసుకునే నిర్ణయాలు, ఖర్చులు లేదా నష్టాలకు ఈ పోర్టల్ ఎలాంటి చట్టపరమైన బాధ్యత వహించదు. మూలం (జాబితా చూపినచోట): Employee Health Care Trust, Govt. of Telangana (nehs.telangana.gov.in). వ్యక్తిగత సిబ్బంది పేర్లు, మొబైల్ నంబర్లు ప్రైవసీ కోసం పూర్తిగా మినహాయించబడ్డాయి. గూగుల్ మ్యాప్స్ బటన్ పేరు &amp; జిల్లా ఆధారంగా శోధనను తెరుస్తుంది — ప్రయాణించే ముందు సరైన బ్రాంచ్‌ను నిర్ధారించుకోండి.
          </p>
        ) : (
          <p>
            <strong>TG Employee Services Hub (tgdesk.in)</strong> is an independent, private informational <strong>support guide only</strong> and is <strong>not</strong> affiliated with or endorsed by the Government of Telangana, the Employee Health Care Trust (EHCT), or <strong>nehs.telangana.gov.in</strong>. Hospital empanelment status, NABH accreditation, specialties, and cashless package eligibility change dynamically without prior notice. Always verify live status directly on the official website (<strong>nehs.telangana.gov.in</strong>), at the hospital helpdesk, or via helpline <strong>104 / 7042420033 (Press 5)</strong> before any non-emergency admission or treatment. This website makes no warranty of completeness or accuracy and accepts no liability for any decision, expense, or loss arising from reliance on this support guide. Source attribution (where institutional records are displayed): <em>Employee Health Care Trust, Govt. of Telangana (nehs.telangana.gov.in)</em>. Individual coordinator names and personal mobile numbers are intentionally excluded for privacy. Google Maps links open a search by hospital name &amp; district — confirm the exact branch before travelling.
          </p>
        )}
        <div className="flex flex-wrap items-center gap-2 font-bold text-amber-900">
          <span className="inline-flex items-center gap-1.5">
            <PhoneCall className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{lang === 'te' ? 'అధికారిక హెల్ప్‌లైన్‌లు:' : 'Official Helplines:'}</span>
          </span>
          {(['104', '7042420033'] as const).map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => copyHelpline(num)}
              className="inline-flex items-center gap-1 rounded-lg bg-white/90 hover:bg-white border border-amber-300 px-2.5 py-1 text-[11px] font-extrabold text-amber-950 cursor-pointer"
            >
              {copiedPhone === num ? <Check className="h-3 w-3 text-emerald-700" aria-hidden="true" /> : <Copy className="h-3 w-3" aria-hidden="true" />}
              <span>{copiedPhone === num ? (lang === 'te' ? `${num} కాపీ అయింది` : `${num} Copied`) : num === '7042420033' ? '7042420033 (Press 5)' : '104'}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
