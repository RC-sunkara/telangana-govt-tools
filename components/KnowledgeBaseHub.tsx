'use client';

import { useState, useMemo } from 'react';
import {
  BookOpen,
  Download,
  FileSpreadsheet,
  Search,
  ChevronDown,
  ChevronUp,
  Award,
  CheckCircle2,
  Info,
  Library,
  Eye,
  PlaySquare,
} from 'lucide-react';
import PdfReaderModal from '@/components/PdfReaderModal';
import VimeoPlayerModal, { type VimeoModalVideo } from '@/components/VimeoPlayerModal';
import {
  VIMEO_VIDEOS,
  VIMEO_CATEGORIES,
  getVideosForPdf,
  type VimeoCategory,
} from '@/data/vimeoCatalog';
import {
  BOOK_CATEGORIES,
  TEST_CATEGORIES,
  TG_EMPLOYEE_BOOKS,
  TGPSC_DEPARTMENTAL_TESTS,
  type BookCategory,
  type TestCategory,
} from '@/data/tgKnowledgeBaseData';
import {
  OFFICIAL_PDF_CATEGORIES,
  OFFICIAL_TG_PDFS,
  type OfficialGovtPdf,
  type OfficialPdfCategory,
} from '@/data/officialPdfs';
import {
  downloadBookStudyGuideDocx,
  downloadDeptTestSyllabusDocx,
  downloadCompleteHandbookDocx,
  downloadFullKnowledgeBaseExcel,
} from '@/lib/exportKnowledgeBase';
import { useLanguage } from '@/context/LanguageContext';

type KbView = 'pdfs' | 'videos' | 'books' | 'tests';
type BooksModeFilter = 'all' | 'with' | 'without';

function triggerLocalPdfDownload(fileName: string) {
  const url = `/official-pdfs/${fileName}`;
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export default function KnowledgeBaseHub() {
  const { lang } = useLanguage();
  const [view, setView] = useState<KbView>('pdfs');
  const [pdfCat, setPdfCat] = useState<OfficialPdfCategory | 'all'>('all');
  const [bookCat, setBookCat] = useState<BookCategory | 'all'>('all');
  const [testCat, setTestCat] = useState<TestCategory | 'all'>('all');
  const [booksMode, setBooksMode] = useState<BooksModeFilter>('all');
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [readerPdf, setReaderPdf] = useState<OfficialGovtPdf | null>(null);
  const [videoCat, setVideoCat] = useState<VimeoCategory | 'all'>('all');
  const [activeVideo, setActiveVideo] = useState<VimeoModalVideo | null>(null);

  const filteredVideos = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VIMEO_VIDEOS.filter((v) => {
      if (videoCat !== 'all' && v.category !== videoCat) return false;
      if (!q) return true;
      return v.title.toLowerCase().includes(q) || v.id.includes(q);
    });
  }, [videoCat, query]);

  const filteredPdfs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OFFICIAL_TG_PDFS.filter((p) => {
      if (pdfCat !== 'all' && p.category !== pdfCat) return false;
      if (!q) return true;
      return (
        p.titleEn.toLowerCase().includes(q) ||
        p.titleTe.toLowerCase().includes(q) ||
        p.noteEn.toLowerCase().includes(q) ||
        p.noteTe.toLowerCase().includes(q) ||
        p.usedForTests.toLowerCase().includes(q) ||
        p.fileName.toLowerCase().includes(q)
      );
    });
  }, [pdfCat, query]);

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TG_EMPLOYEE_BOOKS.filter((b) => {
      if (bookCat !== 'all' && b.category !== bookCat) return false;
      if (!q) return true;
      return (
        b.titleEn.toLowerCase().includes(q) ||
        b.titleTe.toLowerCase().includes(q) ||
        b.summaryEn.toLowerCase().includes(q) ||
        b.summaryTe.toLowerCase().includes(q) ||
        b.citation.toLowerCase().includes(q) ||
        b.usedInTests.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [bookCat, query]);

  const filteredTests = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TGPSC_DEPARTMENTAL_TESTS.filter((t) => {
      if (testCat !== 'all' && t.category !== testCat) return false;
      if (booksMode === 'with' && !t.withBooks) return false;
      if (booksMode === 'without' && t.withBooks) return false;
      if (!q) return true;
      return (
        t.nameEn.toLowerCase().includes(q) ||
        t.nameTe.toLowerCase().includes(q) ||
        t.paperCodes.toLowerCase().includes(q) ||
        t.applicableToEn.toLowerCase().includes(q) ||
        t.applicableToTe.toLowerCase().includes(q) ||
        t.allowedBooksEn.some((bk) => bk.toLowerCase().includes(q))
      );
    });
  }, [testCat, booksMode, query]);

  const runAsyncDownload = async (key: string, fn: () => Promise<void>) => {
    setBusyKey(key);
    try {
      await fn();
    } finally {
      setBusyKey(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Master Download Hero Strip */}
      <section className="neu-hero-dark rounded-3xl p-5 sm:p-6 text-white space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 px-3 py-1 text-xs font-bold text-emerald-200">
              <Library className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {lang === 'te'
                  ? 'తెలంగాణ ఉద్యోగుల నాలెడ్జ్ బేస్ • అన్నీ ఉచితంగా డౌన్‌లోడ్'
                  : 'TG Govt Employees Knowledge Base • Free Offline Downloads'}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              {lang === 'te'
                ? '40 అధికారిక ప్రభుత్వ PDFలు (DTA + MCRHRD), 16 స్టడీ గైడ్‌లు & TGPSC టెస్టులు'
                : '40 Official TG Govt PDFs (DTA + MCRHRD), 16 Handbooks & TGPSC Tests'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {lang === 'te'
                ? 'ప్రతి పుస్తకానికి, ప్రతి డిపార్ట్‌మెంటల్ టెస్టుకు సంక్షిప్త రూల్స్ & సిలబస్ Word (.docx) గా, లేదా మొత్తం జాబితాను Excel (.xlsx) గా ఒకే క్లిక్‌తో మీ ఫోన్/కంప్యూటర్‌లో సేవ్ చేసుకోండి.'
                : 'Download print-ready A4 Word (.docx) quick-study handbooks for every rule book, syllabus sheets for every TGPSC Departmental Test, or the full master Excel (.xlsx) catalog directly to your device.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
            <button
              type="button"
              disabled={busyKey === 'master-docx'}
              onClick={() =>
                runAsyncDownload('master-docx', () => downloadCompleteHandbookDocx(lang))
              }
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-4 py-3 min-h-[44px] text-xs sm:text-sm font-extrabold transition cursor-pointer disabled:opacity-60"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {busyKey === 'master-docx'
                  ? lang === 'te'
                    ? 'తయారవుతోంది...'
                    : 'Preparing...'
                  : lang === 'te'
                  ? 'పూర్తి హ్యాండ్‌బుక్ (.docx)'
                  : 'Complete Handbook (.docx)'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => downloadFullKnowledgeBaseExcel(lang)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 px-4 py-3 min-h-[44px] text-xs sm:text-sm font-extrabold transition cursor-pointer"
            >
              <FileSpreadsheet className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {lang === 'te' ? 'మొత్తం లిస్ట్ (.xlsx)' : 'Master Catalog (.xlsx)'}
              </span>
            </button>
          </div>
        </div>

        {/* Honest Official Bare-Act Notice (Plain text, NO hyperlinks) */}
        <div className="flex items-start gap-2 rounded-xl bg-white/10 border border-white/15 px-3.5 py-2.5 text-xs text-slate-200 leading-relaxed">
          <Info className="h-4 w-4 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            {lang === 'te'
              ? 'ఇక్కడి PDFలన్నీ అధికారిక DTA (treasury.telangana.gov.in) & Dr. MCR HRD Institute (mcrhrdi.gov.in) నుండి తీసుకున్నవి. ఏ PDF అయినా "ఇక్కడే చదవండి" నొక్కి పేజీలోనే చదవచ్చు లేదా డౌన్‌లోడ్ చేసుకోవచ్చు. పెద్ద ఫైళ్లు (MS Office Tools 54.9 MB, Local Fund Audit 23.3 MB, PR Accounts 19.7 MB, NPS Compendium 37.7 MB) నేరుగా ఆయా అధికారిక సైట్లలో అందుబాటులో ఉంటాయి.'
              : 'All 40 PDFs are sourced directly from DTA Telangana (treasury.telangana.gov.in) and Dr. MCR HRD Institute (mcrhrdi.gov.in). Tap "Read Here" to read inside the optimized viewer or "Download" for offline study. Larger manuals (MS Office Tools 54.9 MB, Local Fund Audit 23.3 MB, PR Accounts 19.7 MB, NPS Compendium 37.7 MB) remain directly on the official portals.'}
          </span>
        </div>
      </section>

      {/* Primary View Switch: Official PDFs vs Books Library vs TGPSC Dept Tests */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setView('pdfs');
              setQuery('');
              setExpandedId(null);
            }}
            className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-bold cursor-pointer ${
              view === 'pdfs' ? 'neu-btn-slate text-white' : 'neu-btn text-slate-700'
            }`}
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {lang === 'te'
                ? `అధికారిక PDFలు (${OFFICIAL_TG_PDFS.length})`
                : `Official Govt PDFs (${OFFICIAL_TG_PDFS.length})`}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setView('books');
              setQuery('');
              setExpandedId(null);
            }}
            className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-bold cursor-pointer ${
              view === 'books' ? 'neu-btn-slate text-white' : 'neu-btn text-slate-700'
            }`}
          >
            <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {lang === 'te'
                ? `సర్వీస్ పుస్తకాలు (${TG_EMPLOYEE_BOOKS.length})`
                : `Service Books Library (${TG_EMPLOYEE_BOOKS.length})`}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setView('videos');
              setQuery('');
              setExpandedId(null);
            }}
            className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-bold cursor-pointer ${
              view === 'videos' ? 'neu-btn-slate text-white' : 'neu-btn text-slate-700'
            }`}
          >
            <PlaySquare className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {lang === 'te'
                ? `Vimeo వీడియోలు (${VIMEO_VIDEOS.length})`
                : `Vimeo Videos (${VIMEO_VIDEOS.length})`}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setView('tests');
              setQuery('');
              setExpandedId(null);
            }}
            className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-bold cursor-pointer ${
              view === 'tests' ? 'neu-btn-slate text-white' : 'neu-btn text-slate-700'
            }`}
          >
            <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {lang === 'te'
                ? `TGPSC డిపార్ట్‌మెంటల్ టెస్టులు (${TGPSC_DEPARTMENTAL_TESTS.length})`
                : `TGPSC Departmental Tests (${TGPSC_DEPARTMENTAL_TESTS.length})`}
            </span>
          </button>
        </div>

        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search
            className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              view === 'pdfs'
                ? lang === 'te'
                  ? 'PDF వెతకండి: Treasury, Financial, Pension, GST, EHS, Telugu...'
                  : 'Search PDFs: Treasury, Financial, Pension, GST, EHS, Telugu...'
                : view === 'books'
                ? lang === 'te'
                  ? 'పుస్తకం వెతకండి: FR, Leave, CCA, Treasury, DOM...'
                  : 'Search books: FR, Leave, CCA, Treasury, DOM...'
                : lang === 'te'
                ? 'కోడ్/టెస్ట్ వెతకండి: 008, 141, 162, EOT, GOT, PWD...'
                : 'Search tests: 008, 141, 162, EOT, GOT, PWD...'
            }
            className="neu-inset w-full rounded-2xl pl-10 pr-4 py-2.5 min-h-[44px] text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      {view === 'pdfs' ? (
        <div className="flex flex-wrap gap-2">
          {OFFICIAL_PDF_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setPdfCat(cat.id)}
              className={`rounded-full px-3.5 py-2 min-h-[40px] text-xs font-bold cursor-pointer ${
                pdfCat === cat.id ? 'neu-btn-emerald' : 'neu-btn text-slate-700'
              }`}
            >
              {lang === 'te' ? cat.labelTe : cat.labelEn}
            </button>
          ))}
        </div>
      ) : view === 'videos' ? (
        <div className="flex flex-wrap gap-2">
          {VIMEO_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setVideoCat(cat.id)}
              className={`rounded-full px-3.5 py-2 min-h-[40px] text-xs font-bold cursor-pointer ${
                videoCat === cat.id ? 'neu-btn-emerald' : 'neu-btn text-slate-700'
              }`}
            >
              {lang === 'te' ? cat.labelTe : cat.labelEn}
            </button>
          ))}
        </div>
      ) : view === 'books' ? (
        <div className="flex flex-wrap gap-2">
          {BOOK_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setBookCat(cat.id)}
              className={`rounded-full px-3.5 py-2 min-h-[40px] text-xs font-bold border transition cursor-pointer ${
                bookCat === cat.id
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white text-slate-700 border-slate-300 hover:border-emerald-500'
              }`}
            >
              {lang === 'te' ? cat.labelTe : cat.labelEn}
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {TEST_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setTestCat(cat.id)}
                className={`rounded-full px-3.5 py-2 min-h-[40px] text-xs font-bold border transition cursor-pointer ${
                  testCat === cat.id
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-white text-slate-700 border-slate-300 hover:border-emerald-500'
                }`}
              >
                {lang === 'te' ? cat.labelTe : cat.labelEn}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all' as const, en: 'All Modes', te: 'అన్నీ' },
              { id: 'with' as const, en: 'With Books Only', te: 'With Books మాత్రమే' },
              { id: 'without' as const, en: 'Without Books Only', te: 'Without Books మాత్రమే' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setBooksMode(m.id)}
                className={`rounded-lg px-3 py-1.5 min-h-[38px] text-xs font-bold border transition cursor-pointer ${
                  booksMode === m.id
                    ? 'bg-amber-400 text-slate-950 border-amber-500'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400'
                }`}
              >
                {lang === 'te' ? m.te : m.en}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* OFFICIAL VERIFIED TG GOVT PDFs GRID */}
      {view === 'pdfs' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPdfs.map((pdf) => (
            <article
              key={pdf.id}
              className="neu-raised flex flex-col justify-between rounded-3xl p-5"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="inline-flex items-center rounded-lg bg-rose-600 px-2.5 py-1 text-[11px] font-extrabold text-white">
                      PDF • {pdf.sizeMb}
                    </span>
                    {pdf.yearTag && (
                      <span className="rounded-md bg-amber-100 border border-amber-200 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                        {pdf.yearTag}
                      </span>
                    )}
                  </div>
                  <span className="rounded-md bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                    {pdf.usedForTests}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                    {lang === 'te' ? pdf.titleTe : pdf.titleEn}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {lang === 'te' ? pdf.noteTe : pdf.noteEn}
                  </p>
                </div>

                <p className="text-[11px] font-mono text-slate-500">
                  {pdf.sourceOrg}
                </p>

                {getVideosForPdf(pdf.id).length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      const v = getVideosForPdf(pdf.id)[0];
                      setActiveVideo({
                        id: v.id,
                        title: v.title,
                        durationLabel: v.durationLabel,
                      });
                    }}
                    className="neu-inset-sm w-full inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 min-h-[38px] text-[11px] font-bold text-emerald-800 hover:text-emerald-950 cursor-pointer"
                  >
                    <PlaySquare className="h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                    <span className="truncate">
                      {lang === 'te' ? 'సంబంధిత వీడియో: ' : 'Watch Video: '}
                      {getVideosForPdf(pdf.id)[0].title} ({getVideosForPdf(pdf.id)[0].durationLabel})
                    </span>
                  </button>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-slate-300/60 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setReaderPdf(pdf)}
                  className="neu-btn flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl text-slate-900 px-3 py-2.5 min-h-[44px] text-xs font-bold cursor-pointer"
                >
                  <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{lang === 'te' ? 'ఇక్కడే చదవండి' : 'Read Here'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => triggerLocalPdfDownload(pdf.fileName)}
                  className="neu-btn-emerald flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 min-h-[44px] text-xs font-bold cursor-pointer"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{lang === 'te' ? 'డౌన్‌లోడ్' : 'Download'}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* OFFICIAL PIXELVIDE VIMEO VIDEOS GRID */}
      {view === 'videos' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredVideos.map((v) => (
            <article
              key={v.id}
              className="neu-raised flex flex-col justify-between rounded-3xl p-5 space-y-3"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                  <span className="neu-btn-slate rounded-lg px-2.5 py-1 text-emerald-300 inline-flex items-center gap-1">
                    <PlaySquare className="h-3.5 w-3.5" aria-hidden="true" />
                    Vimeo
                  </span>
                  <span className="neu-inset-sm rounded-lg px-2.5 py-0.5 text-slate-700 font-mono">
                    {v.durationLabel}
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-slate-900 leading-snug">{v.title}</h3>
                <p className="text-[11px] font-mono text-slate-500">
                  vimeo.com/{v.id}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setActiveVideo({
                    id: v.id,
                    title: v.title,
                    durationLabel: v.durationLabel,
                  })
                }
                className="neu-btn-emerald w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-bold cursor-pointer"
              >
                <PlaySquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{lang === 'te' ? 'ఇక్కడే ప్లే చేయండి' : 'Play Video Here'}</span>
              </button>
            </article>
          ))}
        </div>
      )}

      {/* BOOKS GRID */}
      {view === 'books' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredBooks.map((book) => {
            const isOpen = expandedId === book.id;
            return (
              <article
                key={book.id}
                className="neu-raised flex flex-col justify-between rounded-3xl p-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-extrabold text-white">
                      {book.code}
                    </span>
                    <div className="flex flex-wrap gap-1 justify-end">
                      {book.usedInTests.slice(0, 3).map((code) => (
                        <span
                          key={code}
                          className="rounded-md bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800"
                        >
                          {code}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                      {lang === 'te' ? book.titleTe : book.titleEn}
                    </h3>
                    <p className="mt-1 text-[11px] font-semibold text-slate-500">
                      {book.citation}
                    </p>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {lang === 'te' ? book.summaryTe : book.summaryEn}
                    </p>
                  </div>

                  {isOpen && (
                    <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-2 text-xs">
                      <p className="font-bold text-slate-800">
                        {lang === 'te' ? 'ముఖ్యమైన పాయింట్లు:' : 'Key Chapters / Rules:'}
                      </p>
                      <ul className="space-y-1 text-slate-700">
                        {(lang === 'te' ? book.keyChaptersTe : book.keyChaptersEn).map((ch) => (
                          <li key={ch} className="flex items-start gap-1.5">
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{ch}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="pt-1 text-[11px] font-semibold text-amber-800">
                        {lang === 'te' ? 'చిట్కా: ' : 'Tip: '}
                        {lang === 'te' ? book.examTipsTe : book.examTipsEn}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {lang === 'te' ? 'అధికారిక సోర్స్: ' : 'Official Source: '}
                        <span className="font-mono">{book.officialSourceText}</span>
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : book.id)}
                    className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 min-h-[44px] text-xs font-bold text-slate-800 hover:bg-slate-100 cursor-pointer"
                  >
                    {isOpen ? (
                      <>
                        <ChevronUp className="h-4 w-4" aria-hidden="true" />
                        <span>{lang === 'te' ? 'తగ్గించు' : 'Hide'}</span>
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        <span>{lang === 'te' ? 'ముఖ్య అంశాలు' : 'Key Rules'}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    disabled={busyKey === book.id}
                    onClick={() =>
                      runAsyncDownload(book.id, () => downloadBookStudyGuideDocx(book, lang))
                    }
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-2 min-h-[44px] text-xs font-bold transition cursor-pointer disabled:opacity-60"
                  >
                    <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {busyKey === book.id
                        ? lang === 'te'
                          ? 'డౌన్‌లోడ్...'
                          : 'Saving...'
                        : lang === 'te'
                        ? '.docx గైడ్'
                        : 'Download .docx'}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* TGPSC TESTS GRID */}
      {view === 'tests' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredTests.map((test) => (
            <article
              key={test.id}
              className="neu-raised flex flex-col justify-between rounded-3xl p-5 space-y-4"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-extrabold text-white">
                    {test.paperCodes}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                      test.withBooks
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                        : 'bg-amber-50 border-amber-200 text-amber-800'
                    }`}
                  >
                    {test.withBooks ? 'WITH BOOKS' : 'WITHOUT BOOKS'}
                  </span>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                    {lang === 'te' ? test.nameTe : test.nameEn}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-emerald-700">
                    {lang === 'te' ? test.applicableToTe : test.applicableToEn}
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {lang === 'te' ? test.keyFocusTe : test.keyFocusEn}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {test.withBooks
                      ? lang === 'te'
                        ? 'అనుమతించే పుస్తకాలు (Bare Acts Only):'
                        : 'Allowed Books (Bare Acts Only):'
                      : lang === 'te'
                      ? 'సిలబస్ (పుస్తకాలు అనుమతించరు):'
                      : 'Syllabus Scope (No Books):'}
                  </p>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {(lang === 'te' ? test.allowedBooksTe : test.allowedBooksEn).map((bk) => (
                      <li key={bk} className="flex items-start gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{bk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
                <span className="text-[11px] font-semibold text-slate-500">{test.pattern}</span>
                <button
                  type="button"
                  disabled={busyKey === test.id}
                  onClick={() =>
                    runAsyncDownload(test.id, () => downloadDeptTestSyllabusDocx(test, lang))
                  }
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 min-h-[44px] text-xs font-bold transition cursor-pointer disabled:opacity-60 shrink-0"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {busyKey === test.id
                      ? lang === 'te'
                        ? 'తయారవుతోంది...'
                        : 'Saving...'
                      : lang === 'te'
                      ? 'సిలబస్ .docx'
                      : 'Syllabus .docx'}
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Optimized In-Page PDF Reader & Quick Study Notes Modal */}
      <PdfReaderModal
        pdf={readerPdf}
        onClose={() => setReaderPdf(null)}
        onDownload={triggerLocalPdfDownload}
      />

      {/* In-Page Official Pixelvide Vimeo Player Modal */}
      <VimeoPlayerModal
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
      />
    </div>
  );
}
