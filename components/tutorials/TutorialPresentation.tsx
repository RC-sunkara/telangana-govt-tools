'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Printer,
  Share2,
  MessageSquareText,
  AlertTriangle,
  Lightbulb,
  CheckSquare,
  Square,
  ArrowRight,
  Monitor,
  Clock,
  Shield,
  FileSpreadsheet,
  RotateCcw,
  BookOpen,
  PlaySquare,
  List,
  Type,
} from 'lucide-react';
import { IfmsTutorial, SlideFlowNode, TutorialSlide } from '@/data/ifmsTutorialTypes';
import VimeoPlayerModal, { type VimeoModalVideo } from '@/components/VimeoPlayerModal';
import { useLanguage } from '@/context/LanguageContext';

interface TutorialPresentationProps {
  tutorial: IfmsTutorial;
  relatedVideo?: VimeoModalVideo | null;
}

const FLOW_TONE_CLASSES: Record<NonNullable<SlideFlowNode['tone']>, string> = {
  slate: 'bg-slate-800 text-white border-slate-700',
  emerald: 'bg-emerald-50 text-emerald-950 border-emerald-300',
  amber: 'bg-amber-50 text-amber-950 border-amber-300',
  sky: 'bg-sky-50 text-sky-950 border-sky-300',
  purple: 'bg-purple-50 text-purple-950 border-purple-300',
};

const BADGE_TONE_CLASSES: Record<'emerald' | 'amber' | 'sky' | 'purple', string> = {
  emerald: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  amber: 'bg-amber-100 text-amber-800 border-amber-300',
  sky: 'bg-sky-100 text-sky-800 border-sky-300',
  purple: 'bg-purple-100 text-purple-800 border-purple-300',
};

const KIND_LABELS: Record<TutorialSlide['kind'], { en: string; te: string }> = {
  overview: { en: 'Big Picture', te: 'సులభ పరిచయం' },
  steps: { en: 'Step-by-Step', te: 'దశలవారీగా' },
  screen: { en: 'IFMIS Screen', te: 'IFMIS స్క్రీన్' },
  alerts: { en: 'Watch Out', te: 'జాగ్రత్తలు' },
  checklist: { en: 'Final Checklist', te: 'చివరి చెక్‌లిస్ట్' },
};

function buildSimpleExplanation(slide: TutorialSlide, tutorial: IfmsTutorial, lang: 'en' | 'te'): string {
  if (slide.speakerNotes) {
    return lang === 'te' ? slide.speakerNotes.te : slide.speakerNotes.en;
  }
  if (lang === 'te') {
    if (slide.kind === 'overview') {
      return `ఈ స్లైడ్ "${tutorial.title.te}" బిల్లు యొక్క మొత్తం విధానాన్ని చాలా సులువుగా చూపిస్తుంది. మొదట ఏయే దశలు పూర్తి చేయాలో ఒకసారి చూసుకుని, ఆపై ముందుకు వెళ్ళండి.`;
    }
    if (slide.kind === 'screen' && slide.navPath) {
      return `మీరు IFMIS లో లాగిన్ అయ్యాక ఈ మార్గంలో వెళ్ళండి: ${slide.navPath}. స్క్రీన్ నమూనాలో పసుపు రంగులో చూపిన బాక్స్‌లను మాత్రం జాగ్రత్తగా తనిఖీ చేసి సేవ్ చేయండి.`;
    }
    if (slide.kind === 'checklist') {
      return `బిల్లును ట్రెజరీకి పంపే ముందు పై ప్రతి పాయింట్‌ను టిక్ చేసి సరిచూసుకోండి. దీనివల్ల అభ్యంతరాలు (objections) రాకుండా బిల్లు త్వరగా పాస్ అవుతుంది.`;
    }
    if (slide.kind === 'alerts') {
      return `చాలామంది ఈ దశలో చిన్న తప్పులు చేయడం వల్ల బిల్లు రిటర్న్ అవుతుంది. పైన ఉన్న హెచ్చరికలను ఒకసారి చదువుకుని ఫైనల్ సబ్మిట్ చేయండి.`;
    }
    return `పై పాయింట్లను వరుసగా ఒక్కొక్కటిగా ఫాలో అవుతే ${tutorial.formCode} బిల్లు ఎలాంటి తప్పు లేకుండా సులువుగా పూర్తవుతుంది.`;
  }
  if (slide.kind === 'overview') {
    return `In simple terms: this slide shows you the big picture for "${tutorial.title.en}". Read the flow left-to-right so you know who prepares, verifies, and signs the bill before touching IFMIS.`;
  }
  if (slide.kind === 'screen' && slide.navPath) {
    return `In simple terms: log in to official IFMIS and follow the exact menu path (${slide.navPath}). Pay extra attention to the highlighted yellow fields inside the preview screen before saving.`;
  }
  if (slide.kind === 'checklist') {
    return `In simple terms: treat this like your pre-flight check. Tick every line before submitting the bill to Treasury so it gets passed smoothly without objections.`;
  }
  if (slide.kind === 'alerts') {
    return `In simple terms: these are the most common mistakes that get ${tutorial.formCode} bills sent back or blocked. Double-check them once before you hit Submit.`;
  }
  return `In simple terms: follow these steps in order from 1 to the end — each step prepares the data needed for the next screen inside ${tutorial.formCode}.`;
}

export default function TutorialPresentation({
  tutorial,
  relatedVideo = null,
}: TutorialPresentationProps) {
  const { lang } = useLanguage();
  const [slideIndex, setSlideIndex] = useState(0);
  const [showIndex, setShowIndex] = useState(true);
  const [showSimple, setShowSimple] = useState(true);
  const [fontScale, setFontScale] = useState<'sm' | 'md' | 'lg'>('md');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const stageRef = useRef<HTMLDivElement>(null);

  const totalSlides = tutorial.slides.length;
  const currentSlide = tutorial.slides[slideIndex] ?? tutorial.slides[0];
  const progressPct = totalSlides > 0 ? Math.round(((slideIndex + 1) / totalSlides) * 100) : 0;

  const textSizeClass =
    fontScale === 'sm' ? 'text-xs sm:text-sm' : fontScale === 'lg' ? 'text-base sm:text-lg' : 'text-sm sm:text-base';

  const goPrev = useCallback(() => {
    setSlideIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const goNext = useCallback(() => {
    setSlideIndex((prev) => Math.min(totalSlides - 1, prev + 1));
  }, [totalSlides]);

  const toggleFullscreen = useCallback(() => {
    if (typeof document === 'undefined') return;
    if (!document.fullscreenElement && stageRef.current) {
      stageRef.current.requestFullscreen?.().catch(() => {});
    } else if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (videoOpen) return;
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key.toLowerCase() === 'f' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        toggleFullscreen();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, toggleFullscreen, videoOpen]);

  const toggleCheck = (key: string) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleShareWhatsApp = () => {
    const url =
      typeof window !== 'undefined'
        ? new URL(`/tutorials/${tutorial.slug}`, window.location.origin).href
        : '';
    const title = lang === 'te' ? tutorial.title.te : tutorial.title.en;
    const text =
      lang === 'te'
        ? `ఉచిత TG IFMIS స్లైడ్ ప్రెజెంటేషన్: ${title} (${tutorial.formCode}) ${url}`
        : `Free TG IFMIS Presentation: ${title} (${tutorial.formCode}) ${url}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      ref={stageRef}
      className={`space-y-4 ${isFullscreen ? 'neu-surface p-4 sm:p-6 overflow-y-auto' : ''}`}
    >
      {/* Top Deck Toolbar */}
      <div className="no-print neu-raised rounded-3xl p-4 sm:p-5 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-3">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="neu-btn-slate rounded-full px-3 py-1 text-white">
              Deck {tutorial.number}
            </span>
            <span className="neu-inset-sm rounded-full px-3 py-1 text-emerald-800 inline-flex items-center gap-1">
              <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
              {tutorial.formCode}
            </span>
            <span className="neu-inset-sm rounded-full px-3 py-1 text-amber-800 inline-flex items-center gap-1">
              <Shield className="h-3.5 w-3.5" aria-hidden="true" />
              {tutorial.role}
            </span>
            <span className="neu-inset-sm rounded-full px-3 py-1 text-slate-700 inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />~{tutorial.durationMin} min
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-snug">
            {lang === 'te' ? tutorial.title.te : tutorial.title.en}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {relatedVideo && (
            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              className="neu-btn-emerald inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-extrabold min-h-[44px] cursor-pointer"
            >
              <PlaySquare className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{lang === 'te' ? 'వీడియో చూడండి' : 'Watch Video'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowIndex((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold min-h-[44px] cursor-pointer ${
              showIndex ? 'neu-btn-slate text-white' : 'neu-btn text-slate-800'
            }`}
            aria-pressed={showIndex}
          >
            <List className="h-4 w-4" aria-hidden="true" />
            <span>{lang === 'te' ? 'ఇండెక్స్' : 'Index'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowSimple((v) => !v)}
            aria-pressed={showSimple}
            aria-label={lang === 'te' ? 'సులభ వివరణ చూపించు/దాచు' : 'Toggle simple view'}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold min-h-[44px] cursor-pointer ${
              showSimple ? 'neu-btn-slate text-amber-300' : 'neu-btn text-slate-800'
            }`}
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">
              {lang === 'te' ? 'సులభ వివరణ' : 'Simple View'}
            </span>
          </button>

          <button
            type="button"
            onClick={() =>
              setFontScale((prev) => (prev === 'sm' ? 'md' : prev === 'md' ? 'lg' : 'sm'))
            }
            className="neu-btn inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 min-h-[44px] cursor-pointer"
            aria-label={lang === 'te' ? 'అక్షరాల సైజ్ మార్చండి' : 'Adjust reading size'}
            title={lang === 'te' ? 'అక్షరాల సైజ్ మార్చండి' : 'Adjust reading size'}
          >
            <Type className="h-4 w-4" aria-hidden="true" />
            <span className="uppercase">{fontScale}</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-pressed={isFullscreen}
            aria-label={isFullscreen ? (lang === 'te' ? 'ఫుల్‌స్క్రీన్ మూసివేయి' : 'Exit fullscreen') : (lang === 'te' ? 'ఫుల్‌స్క్రీన్' : 'Enter fullscreen')}
            className="neu-btn hidden sm:inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 min-h-[44px] cursor-pointer"
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            aria-label={lang === 'te' ? 'స్లైడ్ ప్రింట్ చేయండి' : 'Print handout'}
            className="neu-btn inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 min-h-[44px] cursor-pointer"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleShareWhatsApp}
            aria-label={lang === 'te' ? 'WhatsApp లో షేర్ చేయండి' : 'Share presentation on WhatsApp'}
            className="neu-btn-emerald inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold min-h-[44px] cursor-pointer"
          >
            <Share2 className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{lang === 'te' ? 'షేర్' : 'Share'}</span>
          </button>
        </div>
      </div>

      {/* Main Split Stage: Optional Slide Index Rail + Modern Slide Canvas */}
      <div className="no-print grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {showIndex && (
          <aside className="lg:col-span-3 neu-raised rounded-3xl p-3.5 space-y-2 lg:sticky lg:top-24">
            <div className="flex items-center justify-between px-1 pb-1">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600">
                {lang === 'te' ? 'స్లైడ్ సూచిక' : 'Slide Index'}
              </span>
              <span className="text-[11px] font-bold text-emerald-700">{progressPct}%</span>
            </div>
            <div className="flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-y-auto lg:max-h-[540px] pb-1 lg:pb-0 no-scrollbar">
              {tutorial.slides.map((s, idx) => {
                const active = idx === slideIndex;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    className={`shrink-0 lg:shrink text-left rounded-2xl px-3 py-2.5 min-h-[44px] flex items-center gap-2.5 text-xs font-bold transition cursor-pointer ${
                      active ? 'neu-btn-emerald' : 'neu-btn text-slate-700'
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold ${
                        active ? 'bg-emerald-900/60 text-white' : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span className="truncate max-w-[160px] lg:max-w-none">
                      {lang === 'te' ? s.title.te : s.title.en}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>
        )}

        {/* Active Slide Column */}
        <div className={`${showIndex ? 'lg:col-span-9' : 'lg:col-span-12'} space-y-4`}>
          <div className="neu-raised rounded-3xl overflow-hidden">
            {/* Progress Track */}
            <div
              role="progressbar"
              aria-label={lang === 'te' ? 'స్లైడ్ పురోగతి' : 'Slide progress'}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progressPct}
              className="h-2 w-full neu-inset"
            >
              <div
                className="h-full bg-gradient-to-r from-emerald-600 to-amber-500 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {/* Slide Body */}
            <div key={currentSlide.id} className="slide-enter p-5 sm:p-8 space-y-5">
              {/* Slide Top Badges */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="neu-btn-slate rounded-full px-3 py-1 text-xs font-bold text-white">
                    {lang === 'te'
                      ? `స్లైడ్ ${slideIndex + 1} / ${totalSlides}`
                      : `Slide ${slideIndex + 1} of ${totalSlides}`}
                  </span>
                  <span className="neu-inset-sm rounded-full px-3 py-1 text-xs font-bold text-emerald-800">
                    {lang === 'te'
                      ? KIND_LABELS[currentSlide.kind].te
                      : KIND_LABELS[currentSlide.kind].en}
                  </span>
                </div>

                {currentSlide.navPath && (
                  <div className="neu-inset-sm inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[11px] sm:text-xs font-mono font-bold text-sky-900 max-w-full break-words">
                    <Monitor className="h-3.5 w-3.5 shrink-0 text-sky-600" aria-hidden="true" />
                    <span className="break-all sm:break-normal">{currentSlide.navPath}</span>
                  </div>
                )}
              </div>

              {/* Slide Title */}
              <div>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
                  {lang === 'te' ? currentSlide.title.te : currentSlide.title.en}
                </h3>
                {currentSlide.subtitle && (
                  <p className={`mt-2 text-slate-600 leading-relaxed ${textSizeClass}`}>
                    {lang === 'te' ? currentSlide.subtitle.te : currentSlide.subtitle.en}
                  </p>
                )}
              </div>

              {/* Process Flow */}
              {currentSlide.flow && currentSlide.flow.length > 0 && (
                <div className="neu-inset rounded-2xl p-4 space-y-3">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600">
                    {lang === 'te' ? 'ప్రాసెస్ క్రమం (Step Flow)' : 'Visual Step Flow'}
                  </p>
                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2">
                    {currentSlide.flow.map((node, i) => (
                      <div key={`${node.labelEn}-${i}`} className="flex items-center gap-2">
                        <div
                          className={`flex-1 sm:flex-initial rounded-2xl border px-3.5 py-2.5 text-center shadow-sm ${
                            FLOW_TONE_CLASSES[node.tone ?? 'slate']
                          }`}
                        >
                          <div className="text-xs sm:text-sm font-bold leading-snug">
                            {lang === 'te' ? node.labelTe : node.labelEn}
                          </div>
                          {node.role && (
                            <div className="mt-0.5 text-[11px] opacity-80 font-medium">
                              {node.role}
                            </div>
                          )}
                        </div>
                        {i < currentSlide.flow!.length - 1 && (
                          <ArrowRight
                            className="hidden sm:block h-4 w-4 text-slate-400 shrink-0"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Mock Screen + Bullets / Checklist */}
              <div
                className={`grid gap-5 ${
                  currentSlide.mockScreen ? 'grid-cols-1 xl:grid-cols-12' : 'grid-cols-1'
                }`}
              >
                {currentSlide.mockScreen && (
                  <div className="xl:col-span-6 rounded-2xl border border-slate-300 bg-white shadow-md overflow-hidden">
                    <div className="flex items-center justify-between gap-2 bg-slate-900 px-3.5 py-2.5 text-white">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="flex gap-1 shrink-0" aria-hidden="true">
                          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                        </div>
                        <span className="text-xs font-semibold truncate">
                          {currentSlide.mockScreen.windowTitle}
                        </span>
                      </div>
                      {currentSlide.mockScreen.statusBadge && (
                        <span
                          className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                            BADGE_TONE_CLASSES[currentSlide.mockScreen.statusBadge.tone]
                          }`}
                        >
                          {currentSlide.mockScreen.statusBadge.text}
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 min-h-[190px]">
                      <div className="sm:col-span-4 bg-slate-100 border-b sm:border-b-0 sm:border-r border-slate-200 p-2.5 flex sm:flex-col gap-1 overflow-x-auto">
                        {currentSlide.mockScreen.sidebarItems.map((item) => {
                          const active = item === currentSlide.mockScreen?.sidebarActive;
                          return (
                            <div
                              key={item}
                              className={`rounded-lg px-2 py-1.5 text-[11px] font-semibold shrink-0 sm:shrink sm:truncate ${
                                active ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600'
                              }`}
                            >
                              {item}
                            </div>
                          );
                        })}
                      </div>
                      <div className="sm:col-span-8 p-3 space-y-2">
                        {currentSlide.mockScreen.fields.map((field) => (
                          <div
                            key={field.label}
                            className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 rounded-lg border px-2.5 py-1.5 text-xs ${
                              field.highlight
                                ? 'border-amber-300 bg-amber-50'
                                : 'border-slate-200 bg-slate-50'
                            }`}
                          >
                            <span className="font-semibold text-slate-600">{field.label}</span>
                            <span className="font-bold text-slate-900 sm:text-right">
                              {field.value}
                            </span>
                          </div>
                        ))}
                        {currentSlide.mockScreen.ctaButton && (
                          <div className="pt-1 flex justify-end">
                            <span className="inline-flex items-center rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm">
                              {currentSlide.mockScreen.ctaButton}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {currentSlide.bullets && currentSlide.bullets.length > 0 && (
                  <ul className={`${currentSlide.mockScreen ? 'xl:col-span-6' : ''} space-y-2.5`}>
                    {currentSlide.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className={`neu-raised-sm flex items-start gap-3 rounded-2xl px-4 py-3 text-slate-800 leading-relaxed ${textSizeClass}`}
                      >
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                          {idx + 1}
                        </span>
                        <span>{lang === 'te' ? bullet.te : bullet.en}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {currentSlide.checklist && currentSlide.checklist.length > 0 && (
                  <div className={`${currentSlide.mockScreen ? 'xl:col-span-6' : ''} space-y-2.5`}>
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600">
                        {lang === 'te'
                          ? 'తనిఖీ చెక్‌లిస్ట్ (ఈ ట్యాబ్‌లో మాత్రమే)'
                          : 'Practice Checklist (Session only)'}
                      </p>
                      <button
                        type="button"
                        onClick={() => setCheckedItems({})}
                        className="neu-btn inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold text-slate-700 cursor-pointer"
                      >
                        <RotateCcw className="h-3 w-3" aria-hidden="true" />
                        <span>{lang === 'te' ? 'రీసెట్' : 'Reset'}</span>
                      </button>
                    </div>
                    {currentSlide.checklist.map((item, idx) => {
                      const key = `${currentSlide.id}-${idx}`;
                      const checked = Boolean(checkedItems[key]);
                      return (
                        <button
                          key={key}
                          type="button"
                          role="checkbox"
                          aria-checked={checked}
                          onClick={() => toggleCheck(key)}
                          className={`w-full flex items-start gap-3 rounded-2xl px-4 py-3 text-left min-h-[44px] transition cursor-pointer ${textSizeClass} ${
                            checked ? 'neu-btn-emerald' : 'neu-btn text-slate-800'
                          }`}
                        >
                          {checked ? (
                            <CheckSquare className="h-5 w-5 shrink-0 text-white mt-0.5" aria-hidden="true" />
                          ) : (
                            <Square className="h-5 w-5 shrink-0 text-slate-400 mt-0.5" aria-hidden="true" />
                          )}
                          <span className={checked ? 'line-through opacity-90' : ''}>
                            {lang === 'te' ? item.te : item.en}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Pro Tip / Watch Out */}
              {(currentSlide.tip || currentSlide.warning) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {currentSlide.tip && (
                    <div className="neu-inset-sm flex items-start gap-2.5 rounded-2xl px-4 py-3 text-xs sm:text-sm text-emerald-950 border-l-4 border-emerald-600">
                      <Lightbulb className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" aria-hidden="true" />
                      <div>
                        <span className="font-extrabold text-emerald-800">
                          {lang === 'te' ? 'సులభ చిట్కా: ' : 'Easy Tip: '}
                        </span>
                        <span>{lang === 'te' ? currentSlide.tip.te : currentSlide.tip.en}</span>
                      </div>
                    </div>
                  )}
                  {currentSlide.warning && (
                    <div className="neu-inset-sm flex items-start gap-2.5 rounded-2xl px-4 py-3 text-xs sm:text-sm text-amber-950 border-l-4 border-amber-500">
                      <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600 mt-0.5" aria-hidden="true" />
                      <div>
                        <span className="font-extrabold text-amber-800">
                          {lang === 'te' ? 'జాగ్రత్త: ' : 'Watch Out: '}
                        </span>
                        <span>
                          {lang === 'te' ? currentSlide.warning.te : currentSlide.warning.en}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Bottom Slide Nav Bar */}
              <div className="pt-4 border-t border-slate-300/60 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={slideIndex === 0}
                  className="neu-btn inline-flex items-center gap-1.5 rounded-2xl px-4 py-2.5 text-sm font-bold text-slate-900 disabled:opacity-40 min-h-[44px] cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>{lang === 'te' ? 'మునుపటి' : 'Previous'}</span>
                </button>

                <span className="text-xs font-extrabold text-slate-600">
                  {slideIndex + 1} / {totalSlides}
                </span>

                <button
                  type="button"
                  onClick={goNext}
                  disabled={slideIndex === totalSlides - 1}
                  className="neu-btn-emerald inline-flex items-center gap-1.5 rounded-2xl px-5 py-2.5 text-sm font-extrabold disabled:opacity-40 min-h-[44px] cursor-pointer disabled:cursor-not-allowed"
                >
                  <span>{lang === 'te' ? 'తదుపరి' : 'Next'}</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Dedicated Simple Plain-Language Explanation Card */}
          {showSimple && (
            <div className="neu-raised rounded-3xl p-5 sm:p-6 border-l-4 border-emerald-600 space-y-2">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                <MessageSquareText className="h-4 w-4" aria-hidden="true" />
                <span>
                  {lang === 'te'
                    ? 'సాధారణ భాషలో వివరణ (కొత్తవారికి కూడా అర్థమయ్యేలా)'
                    : 'Plain-Language Explanation (In Simple Terms)'}
                </span>
              </div>
              <p className={`text-slate-800 leading-relaxed ${textSizeClass}`}>
                {buildSimpleExplanation(currentSlide, tutorial, lang)}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Print-Only Handout */}
      <div className="hidden print:block space-y-5">
        <div className="border-b-2 border-slate-900 pb-3">
          <p className="text-xs font-bold uppercase text-emerald-700">
            TG Employee Services Hub — Deck {tutorial.number} • {tutorial.formCode} • {tutorial.role}
          </p>
          <h1 className="text-2xl font-extrabold text-slate-900">
            {lang === 'te' ? tutorial.title.te : tutorial.title.en}
          </h1>
        </div>
        {tutorial.slides.map((s, idx) => (
          <div key={s.id} className="print-avoid-break rounded-xl border border-slate-300 p-4 space-y-2">
            <h2 className="text-base font-bold text-slate-900">
              {idx + 1}. {lang === 'te' ? s.title.te : s.title.en}
            </h2>
            {s.flow && s.flow.length > 0 && (
              <p className="text-xs font-semibold text-slate-700">
                {s.flow.map((n) => (lang === 'te' ? n.labelTe : n.labelEn)).join(' → ')}
              </p>
            )}
            {s.mockScreen && (
              <div className="text-xs border border-slate-200 rounded-lg p-2 space-y-1">
                <p className="font-bold text-slate-900">{s.mockScreen.windowTitle}</p>
                {s.mockScreen.fields.map((f) => (
                  <p key={f.label} className="text-slate-700">
                    <strong>{f.label}:</strong> {f.value}
                  </p>
                ))}
              </div>
            )}
            {s.bullets && (
              <ul className="list-disc pl-5 text-sm space-y-1">
                {s.bullets.map((b, i) => (
                  <li key={i}>{lang === 'te' ? b.te : b.en}</li>
                ))}
              </ul>
            )}
            {s.checklist && s.checklist.length > 0 && (
              <ul className="list-none pl-1 text-sm space-y-1">
                {s.checklist.map((item, i) => (
                  <li key={i}>☐ {lang === 'te' ? item.te : item.en}</li>
                ))}
              </ul>
            )}
            {s.tip && (
              <p className="text-xs text-emerald-900">
                <strong>{lang === 'te' ? 'చిట్కా: ' : 'Tip: '}</strong>
                {lang === 'te' ? s.tip.te : s.tip.en}
              </p>
            )}
            {s.warning && (
              <p className="text-xs text-amber-900">
                <strong>{lang === 'te' ? 'జాగ్రత్త: ' : 'Watch Out: '}</strong>
                {lang === 'te' ? s.warning.te : s.warning.en}
              </p>
            )}
            <p className="text-xs italic text-slate-700 pt-1">
              {buildSimpleExplanation(s, tutorial, lang)}
            </p>
          </div>
        ))}
      </div>

      <VimeoPlayerModal video={videoOpen ? relatedVideo : null} onClose={() => setVideoOpen(false)} />
    </div>
  );
}
