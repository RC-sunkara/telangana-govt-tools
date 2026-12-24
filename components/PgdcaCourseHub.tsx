'use client';

import { useState } from 'react';
import {
  Monitor,
  Download,
  CheckSquare,
  Square,
  Keyboard,
  FlaskConical,
  CheckCircle2,
  XCircle,
  Clock,
  Image as ImageIcon,
  LayoutTemplate,
} from 'lucide-react';
import { PGDCA_MODULES } from '@/data/pgdcaCourseData';
import { downloadPgdcaHandbookDocx } from '@/lib/exportPgdcaDocx';
import MsOfficeMockup from '@/components/pgdca/MsOfficeMockups';
import { useLanguage } from '@/context/LanguageContext';

export default function PgdcaCourseHub() {
  const { lang } = useLanguage();
  const [activeId, setActiveId] = useState(PGDCA_MODULES[0].id);
  const [visualMode, setVisualMode] = useState<'office' | 'diagram'>('office');
  const [doneMap, setDoneMap] = useState<Record<string, boolean>>({});
  const [quizPick, setQuizPick] = useState<Record<string, number>>({});
  const [downloading, setDownloading] = useState(false);

  const activeMod = PGDCA_MODULES.find((m) => m.id === activeId) ?? PGDCA_MODULES[0];
  const completedCount = PGDCA_MODULES.filter((m) => doneMap[m.id]).length;
  const totalHrs = PGDCA_MODULES.reduce((s, m) => s + m.durationHrs, 0);
  const progressPct = Math.round((completedCount / PGDCA_MODULES.length) * 100);
  const picked = quizPick[activeMod.id];
  const isAnswered = picked !== undefined;
  const isCorrect = picked === activeMod.quiz.correctIndex;

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await downloadPgdcaHandbookDocx(lang);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Calm Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            {lang === 'te' ? 'PGDCA & MS Office కోర్సు' : 'PGDCA & MS Office Course'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            {lang === 'te'
              ? `నిజమైన Word, Excel, PowerPoint మెనూలతో స్వీయ శిక్షణ • ${completedCount}/${PGDCA_MODULES.length} పూర్తి (~${totalHrs} గం.)`
              : `Self-paced training with real Microsoft Office menus & diagrams • ${completedCount}/${PGDCA_MODULES.length} done (~${totalHrs} hrs)`}
          </p>
        </div>

        <button
          type="button"
          disabled={downloading}
          onClick={handleDownload}
          className="neu-btn-emerald inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 min-h-[42px] text-xs sm:text-sm font-bold shrink-0 cursor-pointer disabled:opacity-60"
        >
          <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            {downloading
              ? lang === 'te'
                ? 'తయారవుతోంది...'
                : 'Preparing...'
              : lang === 'te'
              ? 'కోర్సు పుస్తకం (.docx)'
              : 'Course Handbook (.docx)'}
          </span>
        </button>
      </div>

      {/* Slim Progress */}
      <div className="h-2 w-full rounded-full neu-inset overflow-hidden">
        <div
          className="h-full rounded-full bg-emerald-600 transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Clean 6-Module Picker */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2.5">
        {PGDCA_MODULES.map((m) => {
          const active = m.id === activeMod.id;
          const done = Boolean(doneMap[m.id]);
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setActiveId(m.id)}
              className={`text-left rounded-2xl px-4 py-3 min-h-[44px] cursor-pointer ${
                active ? 'neu-btn-emerald' : 'neu-btn text-slate-800'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-bold">
                <span className={active ? 'text-emerald-100' : 'text-slate-500'}>
                  {m.number} • {m.durationHrs}h
                </span>
                {done && <span>✓ {lang === 'te' ? 'పూర్తి' : 'Done'}</span>}
              </div>
              <div className="mt-0.5 text-xs sm:text-sm font-extrabold leading-snug">
                {lang === 'te' ? m.titleTe : m.titleEn}
              </div>
            </button>
          );
        })}
      </div>

      {/* Focused Module Card */}
      <article className="neu-raised rounded-3xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
              <span>Module {activeMod.number}</span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />~{activeMod.durationHrs}h
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
              {lang === 'te' ? activeMod.titleTe : activeMod.titleEn}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              {lang === 'te' ? activeMod.summaryTe : activeMod.summaryEn}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              setDoneMap((prev) => ({ ...prev, [activeMod.id]: !prev[activeMod.id] }))
            }
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 min-h-[40px] text-xs font-bold cursor-pointer ${
              doneMap[activeMod.id] ? 'neu-btn-emerald' : 'neu-btn text-slate-800'
            }`}
          >
            {doneMap[activeMod.id] ? (
              <CheckSquare className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Square className="h-4 w-4" aria-hidden="true" />
            )}
            <span>
              {doneMap[activeMod.id]
                ? lang === 'te'
                  ? 'పూర్తయింది'
                  : 'Done'
                : lang === 'te'
                ? 'పూర్తిగా టిక్ చేయండి'
                : 'Mark Done'}
            </span>
          </button>
        </div>

        {/* Toggle: Real MS Office Menu Demo vs Visual Concept Diagram */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setVisualMode('office')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 min-h-[40px] text-xs font-bold cursor-pointer ${
                visualMode === 'office' ? 'neu-btn-slate text-white' : 'neu-btn text-slate-700'
              }`}
            >
              <LayoutTemplate className="h-4 w-4" aria-hidden="true" />
              <span>
                {lang === 'te' ? 'నిజమైన MS Office మెనూ' : 'Real MS Office Menu Demo'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setVisualMode('diagram')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 min-h-[40px] text-xs font-bold cursor-pointer ${
                visualMode === 'diagram' ? 'neu-btn-slate text-white' : 'neu-btn text-slate-700'
              }`}
            >
              <ImageIcon className="h-4 w-4" aria-hidden="true" />
              <span>{lang === 'te' ? 'బొమ్మ వివరణ' : 'Visual Diagram'}</span>
            </button>
          </div>

          {visualMode === 'office' ? (
            <MsOfficeMockup moduleId={activeMod.id} />
          ) : (
            <figure className="neu-inset rounded-2xl p-2.5 space-y-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeMod.imagePath}
                alt={lang === 'te' ? activeMod.imageCaptionTe : activeMod.imageCaptionEn}
                className="w-full h-auto rounded-xl object-cover"
                loading="lazy"
              />
              <figcaption className="text-center text-xs font-semibold text-slate-600 pb-1">
                {lang === 'te' ? activeMod.imageCaptionTe : activeMod.imageCaptionEn}
              </figcaption>
            </figure>
          )}
        </div>

        {/* Lessons & Shortcuts */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
          <div className="xl:col-span-7 space-y-2">
            <h3 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-600">
              <Monitor className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              <span>{lang === 'te' ? 'పాఠ్యాంశాలు' : 'Lessons'}</span>
            </h3>
            <ul className="space-y-2">
              {(lang === 'te' ? activeMod.lessonsTe : activeMod.lessonsEn).map((lesson, idx) => (
                <li
                  key={lesson}
                  className="neu-inset-sm rounded-xl px-3.5 py-2.5 flex items-start gap-2.5 text-sm text-slate-800"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-[11px] font-bold text-white">
                    {idx + 1}
                  </span>
                  <span>{lesson}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="xl:col-span-5 space-y-4">
            <div className="space-y-2">
              <h3 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-600">
                <Keyboard className="h-4 w-4 text-amber-600" aria-hidden="true" />
                <span>{lang === 'te' ? 'షార్ట్‌కట్స్' : 'Shortcuts'}</span>
              </h3>
              <div className="space-y-1.5">
                {activeMod.shortcuts.map((sc) => (
                  <div
                    key={sc.keys}
                    className="neu-inset-sm rounded-xl px-3 py-2 flex items-center justify-between gap-2 text-xs"
                  >
                    <kbd className="rounded bg-slate-900 px-2 py-0.5 font-mono font-bold text-amber-300 shrink-0">
                      {sc.keys}
                    </kbd>
                    <span className="text-right font-medium text-slate-700">
                      {lang === 'te' ? sc.actionTe : sc.actionEn}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="neu-inset-sm rounded-xl p-3.5 space-y-1 border-l-4 border-emerald-600">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-800">
                <FlaskConical className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'te' ? 'ప్రాక్టికల్ ల్యాబ్' : 'Practice Task'}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700">
                {lang === 'te' ? activeMod.labTaskTe : activeMod.labTaskEn}
              </p>
            </div>
          </div>
        </div>

        {/* Mini Quiz */}
        <div className="pt-4 border-t border-slate-300/60 space-y-3">
          <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">
            {lang === 'te' ? 'త్వరిత చెక్' : 'Quick Check'}
          </p>
          <p className="text-sm font-bold text-slate-900">
            {lang === 'te' ? activeMod.quiz.questionTe : activeMod.quiz.questionEn}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {(lang === 'te' ? activeMod.quiz.optionsTe : activeMod.quiz.optionsEn).map(
              (opt, idx) => {
                const chosen = picked === idx;
                const right = idx === activeMod.quiz.correctIndex;
                let cls = 'neu-btn text-slate-800';
                if (isAnswered) {
                  if (right) cls = 'neu-btn-emerald font-bold';
                  else if (chosen) cls = 'bg-rose-100 border border-rose-400 text-rose-900';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => setQuizPick((p) => ({ ...p, [activeMod.id]: idx }))}
                    className={`flex items-center justify-between gap-2 text-left text-xs sm:text-sm px-3.5 py-2.5 min-h-[42px] rounded-xl cursor-pointer disabled:cursor-default ${cls}`}
                  >
                    <span>{opt}</span>
                    {isAnswered && right && (
                      <CheckCircle2 className="h-4 w-4 text-white shrink-0" aria-hidden="true" />
                    )}
                    {isAnswered && chosen && !right && (
                      <XCircle className="h-4 w-4 text-rose-600 shrink-0" aria-hidden="true" />
                    )}
                  </button>
                );
              }
            )}
          </div>
          {isAnswered && (
            <p className="text-xs sm:text-sm text-slate-700">
              <strong className={isCorrect ? 'text-emerald-700' : 'text-amber-700'}>
                {isCorrect
                  ? lang === 'te'
                    ? 'సరిగ్గా చెప్పారు: '
                    : 'Correct: '
                  : lang === 'te'
                  ? 'వివరణ: '
                  : 'Explanation: '}
              </strong>
              {lang === 'te' ? activeMod.quiz.explanationTe : activeMod.quiz.explanationEn}
            </p>
          )}
        </div>
      </article>
    </div>
  );
}
