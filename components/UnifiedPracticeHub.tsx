'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import {
  Shuffle,
  Award,
  RotateCcw,
  AlertCircle,
  BookOpen,
  Timer,
  FileText,
  CheckCircle2,
  XCircle,
  GraduationCap,
} from 'lucide-react';
import {
  MOCK_TEST_SETS,
  PDF_MOCK_QUESTIONS,
  type MockTestSetId,
  type PdfMockQuestion,
} from '@/data/pdfMockTestsData';
import { RULE_ASSIGNMENT_MODULES } from '@/data/ruleAssignmentsData';
import { OFFICIAL_TG_PDFS, type OfficialGovtPdf } from '@/data/officialPdfs';
import PdfReaderModal from '@/components/PdfReaderModal';
import { useLanguage } from '@/context/LanguageContext';

interface ShuffledQuestion extends PdfMockQuestion {
  optionOrder: number[];
}

function fisherYates<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function UnifiedPracticeHub() {
  const { lang } = useLanguage();
  const [subMode, setSubMode] = useState<'mock' | 'assignments'>('mock');
  const [activeSet, setActiveSet] = useState<MockTestSetId>('all');
  const [roundSeed, setRoundSeed] = useState(0);
  const [shuffledQs, setShuffledQs] = useState<ShuffledQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [timerOn, setTimerOn] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(MOCK_TEST_SETS[0].durationMins * 60);
  const [readerPdf, setReaderPdf] = useState<OfficialGovtPdf | null>(null);

  // Shuffled Scenario Assignments
  const [assignmentOrder, setAssignmentOrder] = useState(() =>
    RULE_ASSIGNMENT_MODULES.map((m) => m.id)
  );
  const [assignAnswers, setAssignAnswers] = useState<Record<string, number>>({});

  const setMeta = useMemo(
    () => MOCK_TEST_SETS.find((s) => s.id === activeSet) ?? MOCK_TEST_SETS[0],
    [activeSet]
  );

  // Shuffle questions & answer options on every mount (page reload) AND on every set/shuffle click
  const buildShuffled = useCallback((setId: MockTestSetId) => {
    const pool =
      setId === 'all'
        ? PDF_MOCK_QUESTIONS
        : PDF_MOCK_QUESTIONS.filter((q) => q.setId === setId);
    const ordered = fisherYates(pool).map((q) => ({
      ...q,
      optionOrder: fisherYates(q.optionsEn.map((_, i) => i)),
    }));
    return ordered;
  }, []);

  useEffect(() => {
    // Runs client-side after hydration so every page reload gets a fresh randomized set without SSR mismatch
    const id = window.setTimeout(() => {
      setShuffledQs(buildShuffled(activeSet));
      setAssignmentOrder(fisherYates(RULE_ASSIGNMENT_MODULES.map((m) => m.id)));
    }, 0);
    return () => window.clearTimeout(id);
  }, [activeSet, roundSeed, buildShuffled]);

  useEffect(() => {
    if (!timerOn || submitted) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setSubmitted(true);
          setTimerOn(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerOn, submitted]);

  const displayedQs: ShuffledQuestion[] =
    shuffledQs.length > 0
      ? shuffledQs
      : (activeSet === 'all'
          ? PDF_MOCK_QUESTIONS
          : PDF_MOCK_QUESTIONS.filter((q) => q.setId === activeSet)
        ).map((q) => ({
          ...q,
          optionOrder: q.optionsEn.map((_, i) => i),
        }));

  const orderedAssignments = assignmentOrder
    .map((id) => RULE_ASSIGNMENT_MODULES.find((m) => m.id === id))
    .filter((m): m is (typeof RULE_ASSIGNMENT_MODULES)[number] => Boolean(m));

  const switchSet = (next: MockTestSetId) => {
    const meta = MOCK_TEST_SETS.find((s) => s.id === next) ?? MOCK_TEST_SETS[0];
    setActiveSet(next);
    setAnswers({});
    setSubmitted(false);
    setTimerOn(false);
    setSecondsLeft(meta.durationMins * 60);
    setRoundSeed((s) => s + 1);
  };

  const shuffleFreshRound = () => {
    setAnswers({});
    setAssignAnswers({});
    setSubmitted(false);
    setTimerOn(false);
    setSecondsLeft(setMeta.durationMins * 60);
    setRoundSeed((s) => s + 1);
  };

  const answeredCount = Object.keys(answers).length;
  const score = displayedQs.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );
  const pct = displayedQs.length > 0 ? Math.round((score / displayedQs.length) * 100) : 0;

  const assignMastered = orderedAssignments.filter(
    (m) => assignAnswers[m.id] === m.correctIndex
  ).length;

  const weakTopics = Array.from(
    new Set(
      displayedQs
        .filter((q) => answers[q.id] !== q.correctIndex)
        .map((q) => (lang === 'te' ? q.topicTe : q.topic))
    )
  );

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="space-y-6">
      {/* Unified Header Card */}
      <div className="neu-raised rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="neu-btn-slate flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-amber-300">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                {lang === 'te'
                  ? 'అసైన్‌మెంట్స్ & PDF మాక్ టెస్ట్‌లు (ప్రతిసారి కొత్త క్రమం!)'
                  : 'Unified Assignments & Rotating PDF Mock Tests'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                {lang === 'te'
                  ? 'పేజీ రీలోడ్ చేసిన ప్రతిసారీ ప్రశ్నల క్రమం మరియు ఆప్షన్లు మారుతాయి — 30 PDF ప్రశ్నలు + 5 ఆఫీస్ కేస్ అసైన్‌మెంట్స్ ఒకే చోట!'
                  : 'Every page reload automatically shuffles question order & answer choices across 30 PDF-grounded questions and 5 practical case assignments.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={shuffleFreshRound}
            className="neu-btn-emerald inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-extrabold shrink-0 cursor-pointer"
          >
            <Shuffle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{lang === 'te' ? 'ప్రశ్నలు మళ్ళీ మార్చు' : 'Shuffle New Set'}</span>
          </button>
        </div>

        {/* Sub-Mode Toggle: Mock Tests vs Case Assignments */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={subMode === 'mock'}
            onClick={() => setSubMode('mock')}
            className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-bold cursor-pointer ${
              subMode === 'mock' ? 'neu-btn-slate text-white' : 'neu-btn text-slate-800'
            }`}
          >
            <Award className="h-4 w-4" aria-hidden="true" />
            <span>
              {lang === 'te'
                ? `PDF మాక్ టెస్ట్‌లు (${PDF_MOCK_QUESTIONS.length})`
                : `PDF Mock Tests (${PDF_MOCK_QUESTIONS.length})`}
            </span>
          </button>
          <button
            type="button"
            aria-pressed={subMode === 'assignments'}
            onClick={() => setSubMode('assignments')}
            className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-bold cursor-pointer ${
              subMode === 'assignments' ? 'neu-btn-slate text-white' : 'neu-btn text-slate-800'
            }`}
          >
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            <span>
              {lang === 'te'
                ? `కేస్ అసైన్‌మెంట్స్ (${RULE_ASSIGNMENT_MODULES.length})`
                : `Scenario Assignments (${RULE_ASSIGNMENT_MODULES.length})`}
            </span>
          </button>
        </div>
      </div>

      {/* MOCK TESTS VIEW */}
      {subMode === 'mock' && (
        <div className="neu-raised rounded-3xl p-5 sm:p-6 space-y-5">
          {/* Set Picker */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {MOCK_TEST_SETS.map((s) => {
              const active = activeSet === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => switchSet(s.id)}
                  className={`text-left rounded-2xl px-4 py-3 min-h-[44px] cursor-pointer transition ${
                    active ? 'neu-btn-emerald' : 'neu-btn text-slate-800'
                  }`}
                >
                  <div className="text-xs sm:text-sm font-extrabold leading-snug">
                    {lang === 'te' ? s.labelTe : s.labelEn}
                  </div>
                  <div
                    className={`mt-0.5 text-[11px] font-medium ${
                      active ? 'text-emerald-100' : 'text-slate-500'
                    }`}
                  >
                    {lang === 'te' ? s.subTe : s.subEn} • {s.durationMins}m
                  </div>
                </button>
              );
            })}
          </div>

          {/* Controls + Progress */}
          <div className="neu-inset-sm rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-bold text-slate-700">
            <span>
              {lang === 'te'
                ? `రాసినవి: ${answeredCount} / ${displayedQs.length}`
                : `Answered: ${answeredCount} / ${displayedQs.length}`}
            </span>

            <div
              role="progressbar"
              aria-label={lang === 'te' ? 'సమాధానమిచ్చిన ప్రశ్నలు' : 'Questions answered'}
              aria-valuemin={0}
              aria-valuemax={displayedQs.length}
              aria-valuenow={answeredCount}
              className="flex-1 min-w-[120px] max-w-xs h-2.5 rounded-full neu-inset overflow-hidden"
            >
              <div
                className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                style={{
                  width: `${Math.round((answeredCount / Math.max(displayedQs.length, 1)) * 100)}%`,
                }}
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={submitted}
                aria-pressed={timerOn}
                aria-label={
                  timerOn
                    ? (lang === 'te' ? `టైమర్ ఆపు (${mins}:${secs})` : `Pause timer (${mins}:${secs})`)
                    : (lang === 'te' ? `టైమర్ ప్రారంభించు (${mins}:${secs})` : `Start timer (${mins}:${secs})`)
                }
                onClick={() => setTimerOn((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 min-h-[38px] text-xs font-bold cursor-pointer disabled:opacity-50 ${
                  timerOn ? 'neu-btn-slate text-amber-300' : 'neu-btn text-slate-800'
                }`}
              >
                <Timer className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="font-mono">
                  {mins}:{secs}
                </span>
              </button>

              {submitted && (
                <span className="rounded-xl bg-emerald-600 text-white px-3 py-1.5 text-xs font-extrabold">
                  {score}/{displayedQs.length} ({pct}%)
                </span>
              )}
            </div>
          </div>

          {/* Randomized Questions */}
          <div className="space-y-4">
            {displayedQs.map((q, index) => {
              const hasPdf = OFFICIAL_TG_PDFS.some((p) => p.fileName === q.sourcePdf);
              const opts = lang === 'te' ? q.optionsTe : q.optionsEn;
              return (
                <div key={q.id} className="neu-raised-sm rounded-2xl p-4 sm:p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="neu-inset-sm rounded-lg px-2.5 py-0.5 text-slate-700">
                        {lang === 'te' ? q.paperTe : q.paper}
                      </span>
                      <span className="text-slate-600">{lang === 'te' ? q.topicTe : q.topic}</span>
                    </div>

                    {hasPdf && (
                      <button
                        type="button"
                        onClick={() => {
                          const found = OFFICIAL_TG_PDFS.find((p) => p.fileName === q.sourcePdf);
                          if (found) setReaderPdf(found);
                        }}
                        className="neu-btn inline-flex items-center gap-1 rounded-lg px-2.5 py-1 min-h-[32px] text-[11px] font-bold text-emerald-800 cursor-pointer"
                      >
                        <FileText className="h-3 w-3 shrink-0" aria-hidden="true" />
                        <span className="truncate max-w-[170px] sm:max-w-none">{q.sourcePdf}</span>
                      </button>
                    )}
                  </div>

                  <p className="text-sm sm:text-base font-extrabold text-slate-900 leading-snug">
                    {index + 1}. {lang === 'te' ? q.questionTe : q.questionEn}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.optionOrder.map((origIdx) => {
                      const opt = opts[origIdx];
                      const isSelected = answers[q.id] === origIdx;
                      const isCorrect = q.correctIndex === origIdx;
                      let cls = 'neu-btn text-slate-800';
                      if (submitted) {
                        if (isCorrect) cls = 'neu-btn-emerald font-bold';
                        else if (isSelected)
                          cls =
                            'bg-rose-100 border border-rose-400 text-rose-900 font-semibold shadow-inner';
                      } else if (isSelected) {
                        cls = 'neu-btn-slate text-white font-bold';
                      }
                      return (
                        <button
                          key={`${q.id}-${origIdx}`}
                          type="button"
                          disabled={submitted}
                          aria-pressed={isSelected}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: origIdx }))}
                          className={`flex items-center justify-between gap-2 text-left text-xs sm:text-sm px-4 py-3 min-h-[44px] rounded-xl cursor-pointer disabled:cursor-default ${cls}`}
                        >
                          <span>{opt}</span>
                          {submitted && isCorrect && (
                            <>
                              <span className="sr-only"> (Correct)</span>
                              <CheckCircle2 className="h-4 w-4 text-white shrink-0" aria-hidden="true" />
                            </>
                          )}
                          {submitted && isSelected && !isCorrect && (
                            <>
                              <span className="sr-only"> (Incorrect)</span>
                              <XCircle className="h-4 w-4 text-rose-600 shrink-0" aria-hidden="true" />
                            </>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <div className="neu-inset-sm rounded-xl p-3 text-xs sm:text-sm text-slate-800 leading-relaxed">
                      <strong className="text-emerald-800">
                        {lang === 'te' ? 'సులభ వివరణ: ' : 'Simple Explanation: '}
                      </strong>
                      {lang === 'te' ? q.explanationTe : q.explanationEn}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {submitted && weakTopics.length > 0 && (
            <div className="neu-inset rounded-2xl p-4 flex items-start gap-2.5 text-xs sm:text-sm text-amber-950">
              <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <strong>
                  {lang === 'te' ? 'మళ్ళీ చూసుకోవాల్సిన అంశాలు:' : 'Weak-Topic Radar:'}
                </strong>{' '}
                {weakTopics.join(', ')}
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-3 justify-end">
            <button
              type="button"
              onClick={shuffleFreshRound}
              className="neu-btn inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl text-xs sm:text-sm font-bold text-slate-800 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{lang === 'te' ? 'కొత్త సెట్‌తో మళ్ళీ రాయి' : 'Retake Shuffled Set'}</span>
            </button>

            {!submitted && (
              <button
                type="button"
                onClick={() => {
                  setSubmitted(true);
                  setTimerOn(false);
                }}
                className="neu-btn-emerald px-6 py-2.5 min-h-[44px] rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer"
              >
                {lang === 'te' ? 'సబ్మిట్ చేసి స్కోర్ చూడండి' : 'Submit Mock Test'}
              </button>
            )}
          </div>
        </div>
      )}

      {/* SCENARIO CASE ASSIGNMENTS VIEW */}
      {subMode === 'assignments' && (
        <div className="neu-raised rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              {lang === 'te'
                ? 'ప్రతిసారీ అసైన్‌మెంట్ల క్రమం మారుతుంది. నిజమైన ఆఫీస్ పరిస్థితులతో మీ రూల్ నాలెడ్జ్ చెక్ చేసుకోండి.'
                : 'Practical Telangana office scenarios — shuffled automatically on every reload.'}
            </p>
            <span className="neu-inset-sm inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-emerald-800 text-xs font-extrabold">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              {lang === 'te' ? 'పూర్తి' : 'Mastered'}: {assignMastered} / {orderedAssignments.length}
            </span>
          </div>

          <div className="space-y-4">
            {orderedAssignments.map((mod, idx) => {
              const picked = assignAnswers[mod.id];
              return (
                <div key={mod.id} className="neu-raised-sm rounded-2xl p-4 sm:p-5 space-y-3">
                  <div className="flex flex-wrap justify-between gap-2 text-xs">
                    <span className="font-extrabold text-slate-900">
                      {idx + 1}. {lang === 'te' ? mod.titleTE : mod.title}
                    </span>
                    <span className="text-slate-500 font-semibold">
                      {mod.ruleRef} • {mod.durationMins} mins
                    </span>
                  </div>
                  <p className="neu-inset-sm rounded-xl p-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {lang === 'te' ? mod.scenarioTE : mod.scenario}
                  </p>
                  <p className="text-sm font-extrabold text-slate-900">
                    {lang === 'te' ? mod.questionTE : mod.question}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {(lang === 'te' ? mod.optionsTE : mod.options).map((opt, optIdx) => {
                      const isPicked = picked === optIdx;
                      const isRight = mod.correctIndex === optIdx;
                      let cls = 'neu-btn text-slate-800';
                      if (picked !== undefined) {
                        if (isRight) cls = 'neu-btn-emerald font-bold';
                        else if (isPicked)
                          cls =
                            'bg-rose-100 border border-rose-400 text-rose-900 font-semibold shadow-inner';
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          aria-pressed={isPicked}
                          onClick={() =>
                            setAssignAnswers((prev) => ({ ...prev, [mod.id]: optIdx }))
                          }
                          className={`text-left text-xs sm:text-sm px-4 py-3 min-h-[44px] rounded-xl cursor-pointer ${cls}`}
                        >
                          {opt}
                          {picked !== undefined && isRight && <span className="sr-only"> (Correct)</span>}
                          {picked !== undefined && isPicked && !isRight && <span className="sr-only"> (Incorrect)</span>}
                        </button>
                      );
                    })}
                  </div>
                  {picked !== undefined && (
                    <p className="neu-inset-sm rounded-xl p-3 text-xs sm:text-sm text-emerald-900 font-medium">
                      {lang === 'te' ? mod.takeawayTE : mod.takeaway}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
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
