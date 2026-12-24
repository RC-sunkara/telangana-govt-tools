'use client';

import { useEffect, useState, useMemo } from 'react';
import {
  Award,
  RotateCcw,
  AlertCircle,
  BookOpen,
  Timer,
  FileText,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import {
  MOCK_TEST_SETS,
  PDF_MOCK_QUESTIONS,
  type MockTestSetId,
} from '@/data/pdfMockTestsData';
import { OFFICIAL_TG_PDFS, type OfficialGovtPdf } from '@/data/officialPdfs';
import PdfReaderModal from '@/components/PdfReaderModal';
import { useLanguage } from '@/context/LanguageContext';

function triggerLocalPdfDownload(fileName: string) {
  const a = document.createElement('a');
  a.href = `/official-pdfs/${fileName}`;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export default function DeptTestSimulator() {
  const { lang } = useLanguage();
  const [activeSet, setActiveSet] = useState<MockTestSetId>('fr-leave');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [timerOn, setTimerOn] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(8 * 60);
  const [readerPdf, setReaderPdf] = useState<OfficialGovtPdf | null>(null);

  const setMeta = useMemo(
    () => MOCK_TEST_SETS.find((s) => s.id === activeSet) ?? MOCK_TEST_SETS[0],
    [activeSet]
  );

  const questions = useMemo(
    () =>
      activeSet === 'all'
        ? PDF_MOCK_QUESTIONS
        : PDF_MOCK_QUESTIONS.filter((q) => q.setId === activeSet),
    [activeSet]
  );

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

  const switchSet = (next: MockTestSetId) => {
    const meta = MOCK_TEST_SETS.find((s) => s.id === next) ?? MOCK_TEST_SETS[0];
    setActiveSet(next);
    setAnswers({});
    setSubmitted(false);
    setTimerOn(false);
    setSecondsLeft(meta.durationMins * 60);
  };

  const resetCurrent = () => {
    setAnswers({});
    setSubmitted(false);
    setTimerOn(false);
    setSecondsLeft(setMeta.durationMins * 60);
  };

  const answeredCount = Object.keys(answers).length;
  const score = questions.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );
  const pct = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;

  const weakTopics = Array.from(
    new Set(
      questions
        .filter((q) => answers[q.id] !== q.correctIndex)
        .map((q) => (lang === 'te' ? q.topicTe : q.topic))
    )
  );

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const openSourcePdf = (fileName: string) => {
    const found = OFFICIAL_TG_PDFS.find((p) => p.fileName === fileName);
    if (found) setReaderPdf(found);
  };

  return (
    <div className="neu-raised rounded-3xl p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="neu-btn-slate flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-amber-300">
            <BookOpen className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
              {lang === 'te'
                ? 'PDF ఆధారిత TGPSC మాక్ టెస్ట్‌లు (30 ప్రశ్నలు)'
                : 'PDF-Grounded TGPSC Mock Tests (30 Questions)'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              {lang === 'te'
                ? '40 అధికారిక ప్రభుత్వ PDFల ఆధారంగా 5 అంశాలవారీ టెస్ట్‌లు + పూర్తి గ్రాండ్ మాక్. ప్రతి ప్రశ్నకు సంబంధిత PDF రిఫరెన్స్ ఉంది — లాగిన్ అక్కర్లేదు.'
                : '5 topic mocks + a 30-question Grand Mock built directly from the official DTA & MCRHRD PDFs — tap any source PDF badge to open and verify the rule.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={submitted}
            onClick={() => setTimerOn((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 min-h-[44px] text-xs font-bold cursor-pointer disabled:opacity-50 ${
              timerOn ? 'neu-btn-slate text-amber-300' : 'neu-btn text-slate-800'
            }`}
          >
            <Timer className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="font-mono">
              {mins}:{secs}
            </span>
            <span>{timerOn ? (lang === 'te' ? 'ఆపు' : 'Pause') : lang === 'te' ? 'టైమర్' : 'Start Timer'}</span>
          </button>

          {submitted && (
            <span className="neu-inset-sm inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-xl text-emerald-800 text-xs sm:text-sm font-extrabold">
              <Award className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              {lang === 'te' ? 'స్కోర్' : 'Score'}: {score}/{questions.length} ({pct}%)
            </span>
          )}
        </div>
      </div>

      {/* Topic Set Picker */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {MOCK_TEST_SETS.map((s) => {
          const active = activeSet === s.id;
          return (
            <button
              key={s.id}
              type="button"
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

      {/* Progress Strip */}
      <div className="neu-inset-sm rounded-2xl p-3 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-700">
        <span>
          {lang === 'te'
            ? `సమాధానాలు ఇచ్చినవి: ${answeredCount} / ${questions.length}`
            : `Answered: ${answeredCount} / ${questions.length}`}
        </span>
        <div className="flex-1 min-w-[140px] max-w-sm h-2.5 rounded-full neu-inset overflow-hidden">
          <div
            className="h-full rounded-full bg-emerald-600 transition-all duration-300"
            style={{ width: `${Math.round((answeredCount / Math.max(questions.length, 1)) * 100)}%` }}
          />
        </div>
        <span>
          {lang === 'te' ? '100% అనామక ప్రాక్టీస్' : 'Session-only • Private'}
        </span>
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {questions.map((q, index) => {
          const hasPdf = OFFICIAL_TG_PDFS.some((p) => p.fileName === q.sourcePdf);
          return (
            <div key={q.id} className="neu-raised-sm rounded-2xl p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="neu-inset-sm rounded-lg px-2.5 py-0.5 text-slate-700">
                    {lang === 'te' ? q.paperTe : q.paper}
                  </span>
                  <span className="text-slate-600">{lang === 'te' ? q.topicTe : q.topic}</span>
                </div>

                {hasPdf ? (
                  <button
                    type="button"
                    onClick={() => openSourcePdf(q.sourcePdf)}
                    className="neu-btn inline-flex items-center gap-1 rounded-lg px-2.5 py-1 min-h-[32px] text-[11px] font-bold text-emerald-800 cursor-pointer"
                    title={lang === 'te' ? 'మూల PDF ని ఇక్కడే తెరవండి' : 'Open source PDF right here'}
                  >
                    <FileText className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span className="truncate max-w-[180px] sm:max-w-none">{q.sourcePdf}</span>
                  </button>
                ) : (
                  <span className="font-mono text-slate-500">{q.sourcePdf}</span>
                )}
              </div>

              <p className="text-sm sm:text-base font-extrabold text-slate-900 leading-snug">
                {index + 1}. {lang === 'te' ? q.questionTe : q.questionEn}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(lang === 'te' ? q.optionsTe : q.optionsEn).map((opt, optIdx) => {
                  const isSelected = answers[q.id] === optIdx;
                  const isCorrect = q.correctIndex === optIdx;
                  let cls = 'neu-btn text-slate-800';
                  if (submitted) {
                    if (isCorrect) cls = 'neu-btn-emerald font-bold';
                    else if (isSelected)
                      cls = 'bg-rose-100 border border-rose-400 text-rose-900 font-semibold shadow-inner';
                  } else if (isSelected) {
                    cls = 'neu-btn-slate text-white font-bold';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={submitted}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                      className={`flex items-center justify-between gap-2 text-left text-xs sm:text-sm px-4 py-3 min-h-[44px] rounded-xl transition cursor-pointer disabled:cursor-default ${cls}`}
                    >
                      <span>{opt}</span>
                      {submitted && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 text-white shrink-0" aria-hidden="true" />
                      )}
                      {submitted && isSelected && !isCorrect && (
                        <XCircle className="h-4 w-4 text-rose-600 shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="neu-inset-sm rounded-xl p-3 text-xs sm:text-sm text-slate-800 leading-relaxed">
                  <strong className="text-emerald-800">
                    {lang === 'te' ? 'వివరణ: ' : 'Explanation: '}
                  </strong>
                  {lang === 'te' ? q.explanationTe : q.explanationEn}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Weak-Topic Radar */}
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

      {/* Actions */}
      <div className="flex flex-wrap gap-3 justify-end">
        <button
          type="button"
          onClick={resetCurrent}
          className="neu-btn inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl text-xs sm:text-sm font-bold text-slate-800 cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>{lang === 'te' ? 'మళ్ళీ ప్రారంభించు' : 'Reset Test'}</span>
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
            {lang === 'te' ? 'టెస్ట్ సబ్మిట్ చేసి స్కోర్ చూడండి' : 'Submit Mock Test'}
          </button>
        )}
      </div>

      <PdfReaderModal
        pdf={readerPdf}
        onClose={() => setReaderPdf(null)}
        onDownload={triggerLocalPdfDownload}
      />
    </div>
  );
}
