'use client';

import { useState, useEffect, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import {
  Building2,
  FileText,
  Presentation,
  Keyboard,
  Library,
  BookOpen,
  HeartPulse,
  Scale,
  ShieldCheck,
  Menu,
  X,
  ArrowUp,
  Globe,
  Link2,
  FileSearch,
  LifeBuoy,
  ClipboardList,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import AdSenseUnit from '@/components/AdSenseUnit';
import SalaryCalculatorSuite from '@/components/SalaryCalculatorSuite';
import IfmisTutorialsHub from '@/components/IfmisTutorialsHub';
import TypingMasterArena from '@/components/TypingMasterArena';
import SyllabusDownloadsHub from '@/components/SyllabusDownloadsHub';
import UnifiedPracticeHub from '@/components/UnifiedPracticeHub';
import NehsGuideClient from '@/components/seo/NehsGuideClient';
import GoDeskHub from '@/components/GoDeskHub';
import QuickJumpSearch from '@/components/QuickJumpSearch';

const ServiceLetterGenerator = dynamic(
  () => import('@/components/ServiceLetterGenerator'),
  {
    ssr: false,
    loading: () => (
      <div className="neu-raised rounded-2xl p-8 text-center text-sm text-slate-600">
        Loading Leave Application Builder…
      </div>
    ),
  }
);

export type HubTabId =
  | 'tax-office'
  | 'govt-letters'
  | 'ifmis-tutorials'
  | 'typing'
  | 'syllabus'
  | 'tests'
  | 'nehs-guide'
  | 'go-desk';

/**
 * Single Unified App Shell — ZERO duplicate menus, ZERO Hero splash,
 * ZERO TG Updates ticker, ZERO Daily 1-Question bar.
 *
 * Exact tab order:
 *  1. Salary Calculator (PRIMARY DEFAULT)
 *  2. Leave Applications
 *  3. IFMIS Tutorials (62 IFMIS Tutorial Videos + 16 slide guides + checklists)
 *  4. Typing Master
 *  5. Departmental Tests & Office Manuals (40 office manuals + 17 TGPSC departmental tests + 16 study guides)
 *  6. Tests & Assignments (merged auto-rotating 30-Q PDF Mocks + 5 Cases)
 *  7. NEHS Health Guide (2026 1.5% contribution, room slabs, health card & double-cut refund guide)
 */
const VALID_TABS: HubTabId[] = [
  'tax-office',
  'govt-letters',
  'ifmis-tutorials',
  'typing',
  'syllabus',
  'tests',
  'nehs-guide',
  'go-desk',
];

type FontScaleKey = 'sm' | 'md' | 'lg';
const FONT_SCALE_KEY = 'tg_font_scale_v1';

function subscribeFontScale(cb: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === FONT_SCALE_KEY) cb();
  };
  window.addEventListener('storage', onStorage);
  return () => window.removeEventListener('storage', onStorage);
}

function getFontScaleSnapshot(): FontScaleKey {
  try {
    const s = window.localStorage.getItem(FONT_SCALE_KEY);
    return s === 'sm' || s === 'lg' ? s : 'md';
  } catch {
    return 'md';
  }
}

function getFontScaleServerSnapshot(): FontScaleKey {
  return 'md';
}

const DIRECTORY_LINKS: { href: string; icon: typeof Globe; labelEn: string; labelTe: string }[] = [
  { href: '/portals', icon: Globe, labelEn: 'Official Portals', labelTe: 'అధికారిక పోర్టల్స్' },
  { href: '/url-check', icon: Link2, labelEn: 'URL Safety Check', labelTe: 'URL సేఫ్టీ చెక్' },
  { href: '/go-verify', icon: FileSearch, labelEn: 'G.O. Verify', labelTe: 'G.O. తనిఖీ' },
  { href: '/helplines', icon: LifeBuoy, labelEn: 'Helplines Triage', labelTe: 'హెల్ప్‌లైన్ గైడ్' },
  { href: '/sources', icon: ClipboardList, labelEn: 'Sources Ledger', labelTe: 'మూలాల పట్టిక' },
];

export default function PortalShell() {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<HubTabId>('tax-office');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const drawerFontScale = useSyncExternalStore(subscribeFontScale, getFontScaleSnapshot, getFontScaleServerSnapshot);

  // Sync active tab with URL hash so refresh (F5), browser Back/Forward & shared links keep tab state
  useEffect(() => {
    const syncFromHash = () => {
      const h = window.location.hash.replace(/^#/, '') as HubTabId;
      if (VALID_TABS.includes(h)) setActiveTab(h);
      setDrawerOpen(false);
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, []);

  // Mobile drawer accessibility: Escape close, body scroll lock, release on >= lg resize
  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setDrawerOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [drawerOpen]);

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 500);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems: { id: HubTabId; num: string; labelEn: string; labelTe: string; icon: typeof Building2 }[] = [
    { id: 'tax-office', num: '01', labelEn: 'Salary Calculator', labelTe: 'సాలరీ క్యాలిక్యులేటర్', icon: Building2 },
    { id: 'govt-letters', num: '02', labelEn: 'Leave Applications', labelTe: 'సెలవు దరఖాస్తులు', icon: FileText },
    { id: 'ifmis-tutorials', num: '03', labelEn: 'IFMIS Tutorials', labelTe: 'IFMIS ట్యుటోరియల్స్', icon: Presentation },
    { id: 'typing', num: '04', labelEn: 'Typing Master', labelTe: 'టైపింగ్ మాస్టర్', icon: Keyboard },
    { id: 'syllabus', num: '05', labelEn: 'Departmental Tests & Office Manuals', labelTe: 'డిపార్ట్‌మెంటల్ టెస్ట్ & ఆఫీస్ మాన్యువల్స్', icon: Library },
    { id: 'tests', num: '06', labelEn: 'Tests & Assignments', labelTe: 'టెస్ట్ & అసైన్‌మెంట్', icon: BookOpen },
    { id: 'nehs-guide', num: '07', labelEn: 'NEHS Health Guide', labelTe: 'NEHS హెల్త్ గైడ్', icon: HeartPulse },
    { id: 'go-desk', num: '08', labelEn: 'G.O. Hub & Desk Tools', labelTe: 'G.O. హబ్ & డెస్క్ టూల్స్', icon: Scale },
  ];

  const selectTab = (id: HubTabId) => {
    setActiveTab(id);
    setDrawerOpen(false);
    if (typeof window !== 'undefined' && window.location.hash !== `#${id}`) {
      window.history.pushState(window.history.state, '', `#${id}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const applyDrawerFontScale = (next: 'sm' | 'md' | 'lg') => {
    try {
      window.localStorage.setItem('tg_font_scale_v1', next);
      window.dispatchEvent(new StorageEvent('storage', { key: 'tg_font_scale_v1', newValue: next }));
    } catch {}
  };

  return (
    <div className="mx-auto max-w-[1440px] px-3 sm:px-6 py-4 sm:py-6">
      {/* Mobile Single Menu Bar (Zero duplicate bars) */}
      <div className="no-print lg:hidden mb-4 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="neu-btn inline-flex items-center gap-2 rounded-xl px-3.5 py-2 min-h-[42px] text-xs font-extrabold text-slate-900 cursor-pointer shrink-0"
        >
          <Menu className="h-4 w-4 text-emerald-700" aria-hidden="true" />
          <span>{lang === 'te' ? 'మెనూ ఇండెక్స్' : 'Menu Index'}</span>
        </button>

        <span className="text-xs font-extrabold text-emerald-800 truncate">
          {lang === 'te'
            ? navItems.find((n) => n.id === activeTab)?.labelTe
            : navItems.find((n) => n.id === activeTab)?.labelEn}
        </span>
      </div>

      {/* Mobile Slide-Over Index Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'te' ? 'పోర్టల్ ఇండెక్స్' : 'Portal Index'}
        >
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px]"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] neu-surface p-5 flex flex-col justify-between shadow-2xl overflow-y-auto">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  {lang === 'te' ? 'పోర్టల్ ఇండెక్స్' : 'Portal Index'}
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="neu-btn rounded-xl p-2 cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className="flex items-center justify-between gap-2 rounded-xl bg-slate-200/60 px-2.5 py-1.5">
                <span className="text-[11px] font-bold text-slate-600">
                  {lang === 'te' ? 'అక్షర పరిమాణం' : 'Text size'}
                </span>
                <div role="group" aria-label={lang === 'te' ? 'అక్షర పరిమాణం' : 'Text size'} className="inline-flex items-center gap-1 text-[11px] font-extrabold">
                  {([
                    { id: 'sm', label: 'A-' },
                    { id: 'md', label: 'A' },
                    { id: 'lg', label: 'A+' },
                  ] as const).map((btn) => {
                    const active = drawerFontScale === btn.id;
                    return (
                      <button
                        key={btn.id}
                        type="button"
                        onClick={() => applyDrawerFontScale(btn.id)}
                        aria-pressed={active}
                        className={`rounded-lg px-2.5 py-1 min-h-[32px] cursor-pointer transition ${
                          active ? 'bg-slate-900 text-white' : 'bg-white/80 text-slate-800 hover:bg-slate-900 hover:text-white'
                        }`}
                      >
                        {btn.label}
                      </button>
                    );
                  })}
                </div>
              </div>
              <QuickJumpSearch onSelectTab={selectTab} />
              <nav className="space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectTab(item.id)}
                      className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-3 min-h-[44px] text-left text-sm font-bold cursor-pointer ${
                        active ? 'neu-btn-emerald' : 'neu-btn text-slate-800'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="leading-snug">
                        {lang === 'te' ? item.labelTe : item.labelEn}
                      </span>
                    </button>
                  );
                })}
              </nav>
              <nav
                aria-label={lang === 'te' ? 'డైరెక్టరీ & భద్రత' : 'Directory & Safety'}
                className="space-y-2 pt-2 border-t border-slate-300/60"
              >
                <p className="px-1 pt-1 text-[10px] font-extrabold uppercase tracking-widest text-slate-500">
                  {lang === 'te' ? 'డైరెక్టరీ & భద్రత' : 'Directory & Safety'}
                </p>
                {DIRECTORY_LINKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className="w-full flex items-center gap-3 rounded-xl px-3.5 py-3 min-h-[42px] text-left text-sm font-bold text-slate-800 neu-btn hover:bg-white hover:text-emerald-800"
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="leading-snug">{lang === 'te' ? item.labelTe : item.labelEn}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
            <div className="pt-4 mt-6 border-t border-slate-300/60 flex items-center gap-2 text-xs font-semibold text-emerald-800">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{lang === 'te' ? 'ఉచితం • లాగిన్ లేదు' : 'Free • Zero Login'}</span>
            </div>
          </aside>
        </div>
      )}

      {/* Main Two-Column Calm App Layout: Persistent Master Index Sidebar + Focused Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Desktop Persistent Master Portal Index Sidebar */}
        <aside
          aria-label={lang === 'te' ? 'పోర్టల్ ఇండెక్స్ మెనూ' : 'Master Portal Index'}
          className="no-print hidden lg:flex lg:col-span-3 xl:col-span-2 flex-col gap-2 sticky top-[80px] max-h-[calc(100vh-96px)] overflow-y-auto no-scrollbar"
        >
          <div className="neu-raised rounded-3xl p-3 space-y-1.5">
            <p className="px-3 pt-1 pb-1.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-500">
              {lang === 'te' ? 'పోర్టల్ ఇండెక్స్' : 'Portal Index'}
            </p>
            <QuickJumpSearch onSelectTab={selectTab} />
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectTab(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`w-full flex items-center gap-2.5 rounded-2xl px-3 py-2.5 min-h-[44px] text-left text-xs font-bold cursor-pointer ${
                    active ? 'neu-btn-emerald' : 'hover:bg-white/60 text-slate-700'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="leading-snug flex-1">
                    {lang === 'te' ? item.labelTe : item.labelEn}
                  </span>
                </button>
              );
            })}

            <nav
              aria-label={lang === 'te' ? 'డైరెక్టరీ & భద్రత' : 'Directory & Safety'}
              className="mt-2 pt-2 border-t border-slate-300/50 space-y-0.5"
            >
              <p className="px-3 pt-1 pb-1 text-[10px] font-extrabold uppercase tracking-widest text-slate-500">
                {lang === 'te' ? 'డైరెక్టరీ & భద్రత' : 'Directory & Safety'}
              </p>
              {DIRECTORY_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="w-full flex items-center gap-2.5 rounded-2xl px-3 py-2 min-h-[38px] text-xs font-bold text-slate-700 hover:bg-white/60 hover:text-emerald-800"
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="leading-snug flex-1">{lang === 'te' ? item.labelTe : item.labelEn}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="mt-2 pt-3 border-t border-slate-300/50 px-2 pb-1 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-800">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{lang === 'te' ? 'ఉచితం • లాగిన్ లేదు' : 'Free • Anonymous'}</span>
            </div>
          </div>

          <AdSenseUnit slotId="sidebar-slim-ad" format="rectangle" />
        </aside>

        {/* Focused Workspace Column */}
        <main className="lg:col-span-9 xl:col-span-10 space-y-6 min-w-0">
          {/* Calm Slim Top Ad */}
          <AdSenseUnit slotId="workspace-top-ad" format="leaderboard" />

          {activeTab === 'tax-office' && <SalaryCalculatorSuite />}

          {activeTab === 'govt-letters' && (
            <section className="space-y-4">
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  {lang === 'te' ? 'సెలవు దరఖాస్తులు (Leave Applications)' : 'Leave Applications'}
                </h1>
                <p className="text-xs sm:text-sm text-slate-600">
                  {lang === 'te'
                    ? 'CL, OH, EL, సరెండర్, మెడికల్, HPL, జాయినింగ్ రిపోర్ట్, మెటర్నిటీ, పెటర్నిటీ, CCL, SCL, EOL & NEHS రిఫండ్/అప్‌డేట్ — A4 Word (.docx).'
                    : 'CL, Optional Holiday, EL, Surrender, Medical, HPL, Joining Report, Maternity, Paternity, CCL, SCL, EOL & NEHS refund/update — instant A4 Word (.docx).'}
                </p>
              </div>
              <div className="neu-raised rounded-3xl p-5 sm:p-6">
                <ServiceLetterGenerator />
              </div>
            </section>
          )}

          {activeTab === 'ifmis-tutorials' && <IfmisTutorialsHub />}

          {activeTab === 'typing' && <TypingMasterArena />}

          {activeTab === 'syllabus' && <SyllabusDownloadsHub />}

          {activeTab === 'tests' && <UnifiedPracticeHub />}

          {activeTab === 'nehs-guide' && <NehsGuideClient embedded />}

          {activeTab === 'go-desk' && <GoDeskHub />}

          {/* Balanced Slim Bottom Ads */}
          <AdSenseUnit slotId="workspace-mid-ad" format="in-feed" />
          <AdSenseUnit slotId="workspace-bottom-ad" format="leaderboard" />
        </main>
      </div>

      {/* Floating Back-to-Top Button (appears after scrolling > 500px) */}
      {showTopBtn && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={lang === 'te' ? 'పైకి వెళ్ళండి' : 'Back to top'}
          className="no-print fixed bottom-36 lg:bottom-22 right-4 z-30 neu-btn-slate flex h-11 w-11 items-center justify-center rounded-full shadow-lg cursor-pointer"
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </button>
      )}

      {/* Mobile Sticky Bottom Quick Bar (uses footer pb-24 space cleanly) */}
      <nav
        aria-label={lang === 'te' ? 'త్వరిత మొబైల్ నావిగేషన్' : 'Quick mobile navigation'}
        className="no-print fixed bottom-0 left-0 right-0 z-30 lg:hidden bg-[#edf1f6]/95 backdrop-blur border-t border-white/80 shadow-[0_-4px_14px_rgba(163,177,198,0.28)] px-2 py-1.5"
      >
        <div className="grid grid-cols-4 gap-1">
          {[
            { id: 'tax-office' as HubTabId, icon: Building2, en: 'Salary', te: 'జీతం' },
            { id: 'govt-letters' as HubTabId, icon: FileText, en: 'Leave', te: 'సెలవు' },
            { id: 'nehs-guide' as HubTabId, icon: HeartPulse, en: 'NEHS', te: 'NEHS' },
          ].map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectTab(item.id)}
                className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 min-h-[48px] text-[10px] font-bold cursor-pointer ${
                  active ? 'bg-emerald-700 text-white' : 'text-slate-700'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'te' ? item.te : item.en}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 min-h-[48px] text-[10px] font-bold text-slate-700 cursor-pointer"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
            <span>{lang === 'te' ? 'మెనూ' : 'Menu'}</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
