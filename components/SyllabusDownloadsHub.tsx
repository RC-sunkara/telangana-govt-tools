'use client';

import { useState, useMemo, useSyncExternalStore } from 'react';

const SAVED_MANUALS_KEY = 'tg_saved_manuals_v1';
const manualBookmarkListeners = new Set<() => void>();
function subscribeManualBookmarks(cb: () => void) {
  manualBookmarkListeners.add(cb);
  const onStorage = (e: StorageEvent) => { if (e.key === SAVED_MANUALS_KEY) cb(); };
  window.addEventListener('storage', onStorage);
  return () => {
    manualBookmarkListeners.delete(cb);
    window.removeEventListener('storage', onStorage);
  };
}
function getManualBookmarksSnapshot() {
  try { return window.localStorage.getItem(SAVED_MANUALS_KEY) || '[]'; } catch { return '[]'; }
}
import {
  Eye,
  Search,
  BookOpen,
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  FileText,
  X,
  Bookmark,
} from 'lucide-react';
import PdfReaderModal from '@/components/PdfReaderModal';
import {
  OFFICIAL_PDF_CATEGORIES,
  OFFICIAL_TG_PDFS,
  type OfficialGovtPdf,
  type OfficialPdfCategory,
} from '@/data/officialPdfs';
import {
  BOOK_CATEGORIES,
  TEST_CATEGORIES,
  TG_EMPLOYEE_BOOKS,
  TGPSC_DEPARTMENTAL_TESTS,
  type BookCategory,
  type TestCategory,
} from '@/data/tgKnowledgeBaseData';
import { useLanguage } from '@/context/LanguageContext';

type DlView = 'manuals' | 'dept-tests' | 'guides';
type BookModeFilter = 'all' | 'with-books' | 'without-books';

function getSourceShort(sourceOrg: string): { label: string; isTreasury: boolean } {
  const lower = sourceOrg.toLowerCase();
  if (lower.includes('treasury') || lower.includes('dta')) {
    return { label: 'DTA Treasury', isTreasury: true };
  }
  return { label: 'MCRHRD Institute', isTreasury: false };
}

/**
 * Departmental Tests & Office Manuals Hub (Read-Only Mode).
 *  - Office Manuals (40 official DTA & MCRHRD PDFs — Read online ONLY, no downloads, zero video links)
 *  - TGPSC Departmental Tests (17 exam sheets with With/Without Books filter — Read online ONLY)
 *  - Quick-Study Guides (16 rule summaries with expandable chapters & exam tips — Read online ONLY)
 */
export default function SyllabusDownloadsHub() {
  const { lang } = useLanguage();
  const [view, setView] = useState<DlView>('manuals');
  const [pdfCat, setPdfCat] = useState<OfficialPdfCategory | 'all'>('all');
  const [bookCat, setBookCat] = useState<BookCategory | 'all'>('all');
  const [testCat, setTestCat] = useState<TestCategory | 'all'>('all');
  const [bookMode, setBookMode] = useState<BookModeFilter>('all');
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [readerPdf, setReaderPdf] = useState<OfficialGovtPdf | null>(null);
  const [savedManualOnly, setSavedManualOnly] = useState(false);
  const savedManualRaw = useSyncExternalStore(subscribeManualBookmarks, getManualBookmarksSnapshot, () => '[]');
  const savedManualIds = useMemo<string[]>(() => {
    try {
      const parsed = JSON.parse(savedManualRaw);
      return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
    } catch {
      return [];
    }
  }, [savedManualRaw]);

  const toggleSaveManual = (id: string) => {
    const next = savedManualIds.includes(id)
      ? savedManualIds.filter((x) => x !== id)
      : [...savedManualIds, id];
    try { window.localStorage.setItem(SAVED_MANUALS_KEY, JSON.stringify(next)); } catch {}
    manualBookmarkListeners.forEach((fn) => fn());
  };

  const filteredManuals = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OFFICIAL_TG_PDFS.filter((p) => {
      if (savedManualOnly && !savedManualIds.includes(p.id)) return false;
      if (pdfCat !== 'all' && p.category !== pdfCat) return false;
      if (!q) return true;
      return (
        p.titleEn.toLowerCase().includes(q) ||
        p.titleTe.toLowerCase().includes(q) ||
        p.usedForTests.toLowerCase().includes(q) ||
        p.sourceOrg.toLowerCase().includes(q) ||
        p.noteEn.toLowerCase().includes(q) ||
        p.fileName.toLowerCase().includes(q)
      );
    });
  }, [pdfCat, query, savedManualOnly, savedManualIds]);

  const filteredTests = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TGPSC_DEPARTMENTAL_TESTS.filter((t) => {
      if (testCat !== 'all' && t.category !== testCat) return false;
      if (bookMode === 'with-books' && !t.withBooks) return false;
      if (bookMode === 'without-books' && t.withBooks) return false;
      if (!q) return true;
      return (
        t.nameEn.toLowerCase().includes(q) ||
        t.nameTe.toLowerCase().includes(q) ||
        t.paperCodes.toLowerCase().includes(q) ||
        t.applicableToEn.toLowerCase().includes(q) ||
        t.allowedBooksEn.some((b) => b.toLowerCase().includes(q))
      );
    });
  }, [testCat, bookMode, query]);

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TG_EMPLOYEE_BOOKS.filter((b) => {
      if (bookCat !== 'all' && b.category !== bookCat) return false;
      if (!q) return true;
      return (
        b.titleEn.toLowerCase().includes(q) ||
        b.titleTe.toLowerCase().includes(q) ||
        b.citation.toLowerCase().includes(q) ||
        b.usedInTests.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [bookCat, query]);

  const activeCount =
    view === 'manuals'
      ? filteredManuals.length
      : view === 'dept-tests'
        ? filteredTests.length
        : filteredBooks.length;
  const totalCount =
    view === 'manuals'
      ? OFFICIAL_TG_PDFS.length
      : view === 'dept-tests'
        ? TGPSC_DEPARTMENTAL_TESTS.length
        : TG_EMPLOYEE_BOOKS.length;

  const hasFilters =
    query.trim().length > 0 ||
    (view === 'manuals' && (pdfCat !== 'all' || savedManualOnly)) ||
    (view === 'dept-tests' && (testCat !== 'all' || bookMode !== 'all')) ||
    (view === 'guides' && bookCat !== 'all');

  const resetFilters = () => {
    setQuery('');
    setPdfCat('all');
    setTestCat('all');
    setBookCat('all');
    setBookMode('all');
    setSavedManualOnly(false);
    setExpandedId(null);
  };

  const summaryTiles: {
    id: DlView;
    icon: typeof FileText;
    count: number;
    titleEn: string;
    titleTe: string;
    subEn: string;
    subTe: string;
  }[] = [
    {
      id: 'manuals',
      icon: FileText,
      count: OFFICIAL_TG_PDFS.length,
      titleEn: 'Office Manuals',
      titleTe: 'ఆఫీస్ మాన్యువల్స్',
      subEn: 'Summaries + official .gov.in links',
      subTe: 'సారాంశం + అధికారిక .gov.in లింకులు',
    },
    {
      id: 'dept-tests',
      icon: Award,
      count: TGPSC_DEPARTMENTAL_TESTS.length,
      titleEn: 'TGPSC Departmental Tests',
      titleTe: 'TGPSC డిపార్ట్‌మెంటల్ టెస్ట్‌లు',
      subEn: 'Paper Codes • With / Without Books',
      subTe: 'పేపర్ కోడ్‌లు • పుస్తకాలతో / లేకుండా',
    },
    {
      id: 'guides',
      icon: BookOpen,
      count: TG_EMPLOYEE_BOOKS.length,
      titleEn: 'Study Guides',
      titleTe: 'స్టడీ గైడ్‌లు',
      subEn: 'Key rules, chapters & exam tips',
      subTe: 'ముఖ్య రూల్స్ & పరీక్ష టిప్స్',
    },
  ];

  return (
    <div className="space-y-5">
      {/* Header (Read-Only Notice — Zero Download Buttons) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            {lang === 'te'
              ? 'డిపార్ట్‌మెంటల్ టెస్ట్ & ఆఫీస్ మాన్యువల్స్'
              : 'Departmental Tests & Office Manuals'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            {lang === 'te'
              ? '40 ఆఫీస్ మాన్యువల్స్ (సారాంశం & అధికారిక .gov.in లింకులు), 17 TGPSC డిపార్ట్‌మెంటల్ టెస్ట్ షీట్లు & 16 స్టడీ గైడ్‌లు.'
              : '40 Office Manual summaries (with direct official .gov.in links), 17 TGPSC Departmental Test sheets & 16 Quick-Study Guides.'}
          </p>
        </div>

        <span className="self-start sm:self-center inline-flex items-center gap-1.5 rounded-full bg-emerald-100 text-emerald-800 px-3 py-1.5 text-xs font-extrabold shrink-0">
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{lang === 'te' ? 'సారాంశం + అధికారిక లింక్' : 'Official .gov.in Links'}</span>
        </span>
      </div>

      {/* 3 Primary Switch Tiles (Sole Clean View Switch) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {summaryTiles.map((tile) => {
          const Icon = tile.icon;
          const active = view === tile.id;
          return (
            <button
              key={tile.id}
              type="button"
              onClick={() => {
                setView(tile.id);
                setQuery('');
                setExpandedId(null);
              }}
              aria-pressed={active}
              className={`rounded-2xl p-4 text-left flex items-start justify-between gap-3 cursor-pointer transition-all ${
                active ? 'neu-btn-emerald' : 'neu-raised hover:bg-white/60 text-slate-800'
              }`}
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2">
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="text-sm font-extrabold leading-snug">
                    {lang === 'te' ? tile.titleTe : tile.titleEn}
                  </span>
                </div>
                <p
                  className={`text-[11px] font-medium ${
                    active ? 'text-emerald-50/95' : 'text-slate-600'
                  }`}
                >
                  {lang === 'te' ? tile.subTe : tile.subEn}
                </p>
              </div>
              <span
                className={`rounded-xl px-2.5 py-1 text-base font-extrabold shrink-0 ${
                  active ? 'bg-white/20 text-white' : 'neu-inset-sm text-emerald-800'
                }`}
              >
                {tile.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Unified Search & Filter Toolbar */}
      <div className="neu-raised rounded-2xl p-4 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-xl">
            <Search
              className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                view === 'manuals'
                  ? lang === 'te'
                    ? 'మాన్యువల్, కోడ్ లేదా అంశం వెతకండి (ఉదా: PC-008, Pension)...'
                    : 'Search manual, paper code (e.g. PC-008) or rule...'
                  : view === 'dept-tests'
                    ? lang === 'te'
                      ? 'టెస్ట్ పేరు, కోడ్ లేదా పుస్తకం వెతకండి...'
                      : 'Search test name, paper code or allowed book...'
                    : lang === 'te'
                      ? 'స్టడీ గైడ్ లేదా కోడ్ వెతకండి...'
                      : 'Search study guide, rule citation or code...'
              }
              className="neu-inset w-full rounded-xl pl-9 pr-9 py-2.5 min-h-[42px] text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5 text-xs font-bold text-slate-600 shrink-0">
            <span>
              {lang === 'te'
                ? `${activeCount} / ${totalCount} చూపిస్తున్నాయి`
                : `Showing ${activeCount} of ${totalCount}`}
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="neu-btn inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-bold text-slate-700 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'te' ? 'రీసెట్' : 'Reset'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-1.5">
          {view === 'manuals' && (
            <>
              {OFFICIAL_PDF_CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setPdfCat(c.id)}
                  className={`rounded-full px-3 py-1.5 min-h-[34px] text-xs font-bold cursor-pointer ${
                    pdfCat === c.id ? 'neu-btn-slate text-white' : 'neu-btn text-slate-700'
                  }`}
                >
                  {lang === 'te' ? c.labelTe : c.labelEn}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setSavedManualOnly((s) => !s)}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 min-h-[34px] text-xs font-bold cursor-pointer ${
                  savedManualOnly ? 'bg-amber-500 text-white' : 'neu-btn text-amber-800'
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'te' ? `సేవ్ (${savedManualIds.length})` : `Saved (${savedManualIds.length})`}</span>
              </button>
            </>
          )}

          {view === 'dept-tests' && (
            <>
              {TEST_CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setTestCat(c.id)}
                  className={`rounded-full px-3 py-1.5 min-h-[34px] text-xs font-bold cursor-pointer ${
                    testCat === c.id ? 'neu-btn-slate text-white' : 'neu-btn text-slate-700'
                  }`}
                >
                  {lang === 'te' ? c.labelTe : c.labelEn}
                </button>
              ))}
              <div className="w-full pt-2 mt-1 border-t border-slate-300/50 flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-extrabold text-slate-500 mr-1">
                  {lang === 'te' ? 'పరీక్ష విధానం:' : 'Exam Mode:'}
                </span>
                {[
                  { id: 'all' as const, en: 'All Tests', te: 'అన్నీ' },
                  { id: 'with-books' as const, en: 'With Books', te: 'పుస్తకాలతో' },
                  { id: 'without-books' as const, en: 'Without Books', te: 'పుస్తకాలు లేకుండా' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setBookMode(m.id)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                      bookMode === m.id ? 'neu-btn-emerald' : 'neu-btn text-slate-700'
                    }`}
                  >
                    {lang === 'te' ? m.te : m.en}
                  </button>
                ))}
              </div>
            </>
          )}

          {view === 'guides' &&
            BOOK_CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setBookCat(c.id)}
                className={`rounded-full px-3 py-1.5 min-h-[34px] text-xs font-bold cursor-pointer ${
                  bookCat === c.id ? 'neu-btn-slate text-white' : 'neu-btn text-slate-700'
                }`}
              >
                {lang === 'te' ? c.labelTe : c.labelEn}
              </button>
            ))}
        </div>
      </div>

      {/* Empty Search Result State */}
      {activeCount === 0 && (
        <div className="neu-raised rounded-2xl p-8 text-center space-y-3">
          <p className="text-sm font-bold text-slate-700">
            {lang === 'te'
              ? 'మీ సెర్చ్‌కు సరిపోయే ఫలితాలు దొరకలేదు.'
              : 'No matching manuals, tests, or guides found.'}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="neu-btn-emerald inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{lang === 'te' ? 'అన్నీ చూపించు' : 'Show All'}</span>
          </button>
        </div>
      )}

      {/* === 1. OFFICE MANUALS (Read Only — Zero Downloads, Zero Video Links) === */}
      {view === 'manuals' && activeCount > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredManuals.map((pdf) => {
            const src = getSourceShort(pdf.sourceOrg);
            const highlights = lang === 'te' ? pdf.highlightsTe : pdf.highlightsEn;
            const isOpen = expandedId === pdf.id;
            return (
              <article
                key={pdf.id}
                className={`neu-raised rounded-2xl p-4 flex flex-col justify-between gap-3 border-l-4 ${
                  src.isTreasury ? 'border-emerald-600' : 'border-slate-500'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] font-bold">
                    <span
                      className={`rounded-md px-2 py-0.5 ${
                        src.isTreasury
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {src.label}
                    </span>
                    <div className="flex items-center gap-2 text-slate-600">
                      <span>
                        {pdf.yearTag ? `${pdf.yearTag} • ` : ''}
                        {pdf.sizeMb}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleSaveManual(pdf.id)}
                        aria-label={savedManualIds.includes(pdf.id) ? 'Remove bookmark' : 'Save manual'}
                        className={`p-1 rounded-lg cursor-pointer transition ${
                          savedManualIds.includes(pdf.id) ? 'text-amber-500 bg-amber-50' : 'text-slate-400 hover:text-amber-600'
                        }`}
                      >
                        <Bookmark className="h-3.5 w-3.5" fill={savedManualIds.includes(pdf.id) ? 'currentColor' : 'none'} aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <h3 className="text-sm sm:text-base font-extrabold text-slate-900 leading-snug">
                    {lang === 'te' ? pdf.titleTe : pdf.titleEn}
                  </h3>

                  <p className="text-[11px] font-bold text-emerald-700">
                    {lang === 'te' ? 'పరీక్ష కోడ్‌లు: ' : 'Paper Codes: '}
                    {pdf.usedForTests}
                  </p>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {lang === 'te' ? pdf.noteTe : pdf.noteEn}
                  </p>

                  {isOpen && highlights && highlights.length > 0 && (
                    <ul className="pt-2 space-y-1 text-xs text-slate-700 border-t border-slate-200">
                      {highlights.map((h) => (
                        <li key={h} className="flex items-start gap-1.5">
                          <CheckCircle2
                            className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="flex gap-2 pt-2 border-t border-slate-300/50">
                  {highlights && highlights.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : pdf.id)}
                      className="neu-btn inline-flex items-center justify-center gap-1 rounded-xl px-3 py-2 min-h-[40px] text-xs font-bold text-slate-700 cursor-pointer"
                    >
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      )}
                      <span>
                        {isOpen
                          ? lang === 'te'
                            ? 'దాచు'
                            : 'Hide'
                          : lang === 'te'
                            ? 'అంశాలు'
                            : 'Key Points'}
                      </span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setReaderPdf(pdf)}
                    className="neu-btn-emerald flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 min-h-[40px] text-xs font-bold cursor-pointer"
                  >
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    <span>{lang === 'te' ? 'సారాంశం & లింక్' : 'Summary & Link'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* === 2. TGPSC DEPARTMENTAL TESTS (Read Only) === */}
      {view === 'dept-tests' && activeCount > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredTests.map((t) => (
            <article
              key={t.id}
              className={`neu-raised rounded-2xl p-5 flex flex-col justify-between gap-3 border-l-4 ${
                t.withBooks ? 'border-emerald-600' : 'border-amber-500'
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
                  <span className="neu-btn-slate rounded-md px-2.5 py-0.5 text-white">
                    {t.paperCodes}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 ${
                      t.withBooks
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {t.withBooks
                      ? lang === 'te'
                        ? 'పుస్తకాలతో (WITH BOOKS)'
                        : 'WITH BOOKS'
                      : lang === 'te'
                        ? 'పుస్తకాలు లేకుండా (WITHOUT BOOKS)'
                        : 'WITHOUT BOOKS'}
                  </span>
                </div>

                <div>
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                    {lang === 'te' ? t.nameTe : t.nameEn}
                  </h3>
                  <p className="text-[11px] font-semibold text-slate-500 mt-0.5">
                    {t.pattern} • {lang === 'te' ? t.applicableToTe : t.applicableToEn}
                  </p>
                </div>

                <div className="neu-inset-sm rounded-xl p-3 space-y-1.5">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                    {lang === 'te' ? 'అనుమతించబడిన పుస్తకాలు' : 'Prescribed Books / Bare Acts'}
                  </p>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {(lang === 'te' ? t.allowedBooksTe : t.allowedBooksEn).map((bk) => (
                      <li key={bk} className="flex items-start gap-1.5">
                        <CheckCircle2
                          className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{bk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="text-xs text-slate-600">
                  <span className="font-bold text-slate-800">
                    {lang === 'te' ? 'ముఖ్య ఫోకస్: ' : 'Key Focus: '}
                  </span>
                  {lang === 'te' ? t.keyFocusTe : t.keyFocusEn}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* === 3. STUDY GUIDES (Read Only — Expandable Chapters & Exam Tip) === */}
      {view === 'guides' && activeCount > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredBooks.map((book) => {
            const isOpen = expandedId === book.id;
            return (
              <article
                key={book.id}
                className="neu-raised rounded-2xl p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                    <span className="rounded-md bg-slate-200 px-2 py-0.5 text-slate-700">
                      {book.code}
                    </span>
                    <span className="text-emerald-700 truncate">
                      {book.usedInTests.join(', ')}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-900 leading-snug">
                    {lang === 'te' ? book.titleTe : book.titleEn}
                  </h3>
                  <p className="text-[11px] font-semibold text-slate-500">{book.citation}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {lang === 'te' ? book.summaryTe : book.summaryEn}
                  </p>

                  {isOpen && (
                    <div className="pt-2 space-y-2 border-t border-slate-200">
                      <ul className="space-y-1 text-xs text-slate-700">
                        {(lang === 'te' ? book.keyChaptersTe : book.keyChaptersEn).map((ch) => (
                          <li key={ch} className="flex items-start gap-1.5">
                            <CheckCircle2
                              className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{ch}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="neu-inset-sm rounded-xl p-2.5 text-[11px] text-emerald-900 font-medium">
                        <strong>{lang === 'te' ? 'పరీక్ష టిప్: ' : 'Exam Tip: '}</strong>
                        {lang === 'te' ? book.examTipsTe : book.examTipsEn}
                      </p>
                    </div>
                  )}
                </div>

                <div className="pt-2 border-t border-slate-300/50">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : book.id)}
                    className="neu-btn-emerald w-full inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 min-h-[40px] text-xs font-bold cursor-pointer"
                  >
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>
                      {isOpen
                        ? lang === 'te'
                          ? 'నోట్స్ దాచు'
                          : 'Hide Notes'
                        : lang === 'te'
                          ? 'రూల్స్ & టిప్స్ చదవండి'
                          : 'Read Rules & Tip'}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <PdfReaderModal
        pdf={readerPdf}
        onClose={() => setReaderPdf(null)}
        readOnly
      />
    </div>
  );
}
