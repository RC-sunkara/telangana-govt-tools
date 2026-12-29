'use client';

import { useState, useMemo, useSyncExternalStore } from 'react';
import { Presentation, PlaySquare, ClipboardCheck, Search, Bookmark, X } from 'lucide-react';
import { VIMEO_VIDEOS, VIMEO_CATEGORIES, type VimeoCategory } from '@/data/vimeoCatalog';
import VimeoPlayerModal, { type VimeoModalVideo } from '@/components/VimeoPlayerModal';
import TutorialsHub from '@/components/tutorials/TutorialsHub';
import TreasuryChecklistsPanel from '@/components/tabs/TreasuryChecklistsPanel';
import { useLanguage } from '@/context/LanguageContext';

const SAVED_VIDEOS_KEY = 'tg_saved_videos_v1';
const videoBookmarkListeners = new Set<() => void>();
function subscribeVideoBookmarks(cb: () => void) {
  videoBookmarkListeners.add(cb);
  const onStorage = (e: StorageEvent) => { if (e.key === SAVED_VIDEOS_KEY) cb(); };
  window.addEventListener('storage', onStorage);
  return () => {
    videoBookmarkListeners.delete(cb);
    window.removeEventListener('storage', onStorage);
  };
}
function getVideoBookmarksSnapshot() {
  try { return window.localStorage.getItem(SAVED_VIDEOS_KEY) || '[]'; } catch { return '[]'; }
}

type IfmisSubTab = 'videos' | 'decks' | 'checklists';

/**
 * Merged IFMIS Tutorials Hub:
 *  - IFMIS Tutorial Videos (first / default)
 *  - 16 Interactive Slide Guides (with plain-language explanations)
 *  - Treasury Bill Checklists
 */
export default function IfmisTutorialsHub() {
  const { lang } = useLanguage();
  const [sub, setSub] = useState<IfmisSubTab>('videos');
  const [videoCat, setVideoCat] = useState<VimeoCategory | 'all'>('all');
  const [query, setQuery] = useState('');
  const [activeVideo, setActiveVideo] = useState<VimeoModalVideo | null>(null);
  const [savedOnly, setSavedOnly] = useState(false);
  const savedRaw = useSyncExternalStore(subscribeVideoBookmarks, getVideoBookmarksSnapshot, () => '[]');
  const savedIds = useMemo<string[]>(() => {
    try {
      const parsed = JSON.parse(savedRaw);
      return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
    } catch {
      return [];
    }
  }, [savedRaw]);

  const toggleSaveVideo = (id: string) => {
    const next = savedIds.includes(id) ? savedIds.filter((x) => x !== id) : [...savedIds, id];
    try { window.localStorage.setItem(SAVED_VIDEOS_KEY, JSON.stringify(next)); } catch {}
    videoBookmarkListeners.forEach((fn) => fn());
  };

  const filteredVideos = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VIMEO_VIDEOS.filter((v) => {
      if (savedOnly && !savedIds.includes(v.id)) return false;
      if (videoCat !== 'all' && v.category !== videoCat) return false;
      if (!q) return true;
      return v.title.toLowerCase().includes(q) || v.id.includes(q);
    });
  }, [videoCat, query, savedOnly, savedIds]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            {lang === 'te' ? 'IFMIS ట్యుటోరియల్స్' : 'IFMIS Tutorials'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            {lang === 'te'
              ? `${VIMEO_VIDEOS.length} IFMIS ట్రైనింగ్ వీడియోలు (క్రెడిట్: Pixelvide / Vimeo), 16 సులువైన స్లైడ్ గైడ్‌లు & చెక్‌లిస్ట్‌లు ఒకే చోట.`
              : `${VIMEO_VIDEOS.length} embedded IFMIS training videos (credit: Pixelvide / Vimeo), 16 simple slide guides & treasury checklists in one calm catalogue.`}
          </p>
        </div>
      </div>

      {/* Clean 3-Way Catalogue Switch */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'videos' as const, icon: PlaySquare, en: `IFMIS Tutorial Videos (${VIMEO_VIDEOS.length})`, te: `IFMIS వీడియోలు (${VIMEO_VIDEOS.length})` },
          { id: 'decks' as const, icon: Presentation, en: 'Slide Guides (16)', te: 'స్లైడ్ గైడ్‌లు (16)' },
          { id: 'checklists' as const, icon: ClipboardCheck, en: 'Checklists', te: 'చెక్‌లిస్ట్‌లు' },
        ].map((t) => {
          const Icon = t.icon;
          const active = sub === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSub(t.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 min-h-[42px] text-xs sm:text-sm font-bold cursor-pointer ${
                active ? 'neu-btn-emerald' : 'neu-btn text-slate-800'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{lang === 'te' ? t.te : t.en}</span>
            </button>
          );
        })}
      </div>

      {sub === 'decks' && <TutorialsHub />}

      {sub === 'videos' && (
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between">
            <div className="flex flex-wrap gap-1.5 items-center">
              {VIMEO_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setVideoCat(cat.id)}
                  className={`rounded-full px-3 py-1.5 min-h-[36px] text-xs font-bold cursor-pointer ${
                    videoCat === cat.id ? 'neu-btn-slate text-white' : 'neu-btn text-slate-700'
                  }`}
                >
                  {lang === 'te' ? cat.labelTe : cat.labelEn}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setSavedOnly((s) => !s)}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 min-h-[36px] text-xs font-bold cursor-pointer ${
                  savedOnly ? 'bg-amber-500 text-white' : 'neu-btn text-amber-800'
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === 'te' ? `సేవ్ (${savedIds.length})` : `Saved (${savedIds.length})`}</span>
              </button>
            </div>
            <div className="flex items-center gap-2 w-full md:w-auto">
              <div className="relative flex-1 md:w-64">
                <Search
                  className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={lang === 'te' ? 'వీడియో వెతకండి...' : 'Search videos...'}
                  className="neu-inset w-full rounded-xl pl-9 pr-8 py-2 min-h-[40px] text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-900 cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
              <span className="text-[11px] font-bold text-slate-500 whitespace-nowrap">
                {filteredVideos.length}/{VIMEO_VIDEOS.length}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredVideos.map((v) => {
              const isSaved = savedIds.includes(v.id);
              return (
                <article
                  key={v.id}
                  className="neu-raised rounded-2xl p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                      <span className="text-emerald-700">IFMIS Video</span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-slate-500">{v.durationLabel}</span>
                        <button
                          type="button"
                          onClick={() => toggleSaveVideo(v.id)}
                          aria-label={isSaved ? 'Remove bookmark' : 'Save video'}
                          className={`p-1 rounded-lg cursor-pointer transition ${
                            isSaved ? 'text-amber-500 bg-amber-50' : 'text-slate-400 hover:text-amber-600'
                          }`}
                        >
                          <Bookmark className="h-3.5 w-3.5" fill={isSaved ? 'currentColor' : 'none'} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                    <h3 className="text-sm font-extrabold text-slate-900 leading-snug">{v.title}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveVideo({ id: v.id, title: v.title, durationLabel: v.durationLabel })
                    }
                    className="neu-btn-emerald w-full inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 min-h-[40px] text-xs font-bold cursor-pointer"
                  >
                    <PlaySquare className="h-4 w-4" aria-hidden="true" />
                    <span>{lang === 'te' ? 'ప్లే చేయండి' : 'Play Video'}</span>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {sub === 'checklists' && <TreasuryChecklistsPanel />}

      <VimeoPlayerModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </div>
  );
}
